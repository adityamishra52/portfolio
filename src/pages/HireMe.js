import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiCheck, FiCopy, FiMail, FiSend } from "react-icons/fi";
import SEO from "../components/SEO";
import { BriefCard, ProofCard } from "../components/hire/HireAside";
import { ContactStep, DetailsStep, FeaturesStep, PlanStep, ProjectStep, ReviewStep, RoleStep, stepHeadings } from "../components/hire/HireSteps";
import TrackRequest from "../components/hire/TrackRequest";
import { buildPayload, emptyContact, getBriefRows, getSteps, nextSteps, validateStep } from "../data/hireFlow";
import { profile } from "../data/portfolio";
import { trackEvent } from "../lib/analytics";
import { clearDraft, loadDraft, newAnswers, saveDraft } from "../utils/hireDraft";
import { saveHireRequest } from "../utils/storage";

const hasErrors = (errors) => Object.keys(errors).length > 0;

// Long mailto links are cut off by some mail apps, so the body is kept short.
const buildMailto = (payload) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(`Project request: ${payload.subject}`)}&body=${encodeURIComponent(
    `${payload.message.slice(0, 1400)}\n\n${payload.name}\n${payload.phone}`
  )}`;

function Stepper({ steps, currentIndex, reachable, goTo }) {
  return (
    <>
      <div className="md:hidden">
        <p className="text-sm font-bold text-slate-950 dark:text-white">
          Step {currentIndex + 1} of {steps.length}: {steps[currentIndex].label}
        </p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
          <div className="h-full rounded-full bg-teal-500 transition-[width] duration-300" style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }} />
        </div>
      </div>
      <ol className="m-0 hidden list-none gap-2 p-0 md:flex" aria-label="Steps">
        {steps.map((step, index) => {
          const isCurrent = index === currentIndex;
          const isDone = index < currentIndex;
          return (
            <li key={step.id} className="min-w-0 flex-1">
              <button
                type="button"
                disabled={index > reachable}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => goTo(step.id)}
                className={`w-full border-t-4 pb-1 pt-3 text-left text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/40 disabled:cursor-not-allowed ${
                  isCurrent || isDone ? "border-teal-500" : "border-slate-200 dark:border-white/10"
                } ${isCurrent ? "text-slate-950 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}
              >
                <span className="flex items-center gap-1.5">
                  {isDone && <FiCheck className="shrink-0 text-teal-600 dark:text-teal-300" aria-hidden="true" />}
                  {step.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function SuccessPanel({ result, onRestart }) {
  const [copyMessage, setCopyMessage] = useState("");
  const headingRef = useRef(null);
  const panelRef = useRef(null);

  // Runs once the panel is on the page. It is much shorter than the form it replaces.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "start" });
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.referenceId);
      setCopyMessage("Copied.");
    } catch {
      setCopyMessage("Could not copy. Select the ID and copy it yourself.");
    }
  };

  return (
    <div ref={panelRef} className="glass-panel p-6 md:p-10">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-500/15 text-2xl text-teal-700 dark:text-teal-300">
        <FiCheck aria-hidden="true" />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-3xl font-bold leading-tight text-slate-950 outline-none dark:text-white">
        Your request is in
      </h2>
      <p className="mt-3 max-w-xl">
        I will read it and reply to <strong className="break-words text-slate-950 dark:text-white">{result.email}</strong> within 24 hours.
        {result.confirmationSent ? " A copy of your reference ID is on its way to that address." : " Keep the reference ID below to check its status."}
      </p>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Reference ID</p>
          <p className="select-all text-2xl font-bold text-slate-950 dark:text-white">{result.referenceId}</p>
        </div>
        <button className="btn-secondary" type="button" onClick={handleCopy}>
          <FiCopy aria-hidden="true" /> Copy ID
        </button>
        <p className="text-sm" role="status">
          {copyMessage}
        </p>
      </div>
      <button className="btn-secondary mt-8" type="button" onClick={onRestart}>
        Send another request
      </button>
    </div>
  );
}

function HireMe() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [answers, setAnswers] = useState(loadDraft);
  const [contact, setContact] = useState(emptyContact);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const panelRef = useRef(null);
  const headingRef = useRef(null);
  const shownStep = useRef(null);

  const steps = getSteps(answers);
  const firstIncomplete = steps.findIndex((step) => hasErrors(validateStep(step.id, answers, contact)));
  const reachable = firstIncomplete === -1 ? steps.length - 1 : firstIncomplete;

  // The step lives in the address (?step=details), so the browser's Back button goes back one step.
  // A step that is not ready yet falls back to the first one that still needs an answer.
  const requestedIndex = Math.max(steps.findIndex((step) => step.id === searchParams.get("step")), 0);
  const currentIndex = Math.min(requestedIndex, reachable);
  const step = steps[currentIndex];
  const isReview = step.id === "review";
  const rows = useMemo(() => getBriefRows(answers), [answers]);

  useEffect(() => {
    if (!success) saveDraft(answers);
  }, [answers, success]);

  // Bring the new step into view and move focus to its heading, but not on the first page load.
  useEffect(() => {
    if (shownStep.current && shownStep.current !== step.id) {
      headingRef.current?.focus({ preventScroll: true });
      panelRef.current?.scrollIntoView({ block: "start" });
    }
    shownStep.current = step.id;
  }, [step.id]);

  const update = (patch, field) => {
    setAnswers((current) => ({ ...current, ...patch }));
    if (field) setErrors((current) => ({ ...current, [field]: "" }));
  };
  const updateContact = (patch, field) => {
    setContact((current) => ({ ...current, ...patch }));
    if (field) setErrors((current) => ({ ...current, [field]: "" }));
  };

  const goTo = (stepId) => {
    setErrors({});
    setSubmitError("");
    setSearchParams(stepId === steps[0].id ? {} : { step: stepId });
  };

  const restart = () => {
    clearDraft();
    setAnswers(newAnswers());
    setContact(emptyContact);
    setErrors({});
    setSubmitError("");
    setSuccess(null);
    setSearchParams({});
  };

  const send = async () => {
    if (isSubmitting) return;
    setSubmitError("");
    setIsSubmitting(true);
    const payload = buildPayload(answers, contact);

    try {
      trackEvent("Hire Me", "Hire Form Submitted", payload.projectType);
      const response = await saveHireRequest(payload);
      // The dev server answers /api calls with the page itself. Only a reference ID proves the request was saved.
      if (!response.referenceId) throw new Error("The server did not confirm your request.");
      clearDraft();
      setSuccess({ referenceId: response.referenceId, confirmationSent: Boolean(response.confirmationSent), email: payload.email });
      trackEvent("Hire Me", "Hire Form Success", "Hire Me Page");
    } catch (saveError) {
      trackEvent("Hire Me", "Hire Form Error", saveError.message || "Unknown hire error");
      setSubmitError(saveError.message || "Could not save your request.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = (event) => {
    event.preventDefault();
    if (isReview) {
      send();
      return;
    }

    const nextErrors = validateStep(step.id, answers, contact);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      // Focus the first field, in page order, that needs attention.
      const fields = [...event.currentTarget.querySelectorAll("[data-field]")];
      fields.find((element) => nextErrors[element.dataset.field])?.focus();
      return;
    }
    trackEvent("Hire Me", "Step Completed", step.label);
    goTo(steps[currentIndex + 1].id);
  };

  const heading = stepHeadings[step.id];
  const canSkip = step.id === "features" && !answers.features.length && !answers.have.length;

  return (
    <>
      <SEO
        title="Hire Aditaya"
        path="/hire-me"
        description="Hire Aditaya Kumar Mishra, Web Developer and Full Stack MERN Developer, to build fast, modern, SEO-ready web apps, dashboards, portfolio websites, AI tools, and premium business websites."
        keywords={["Hire Aditaya", "Hire Aditaya Kumar Mishra", "Aditaya freelance developer", "Aditaya MERN developer hire", "Aditaya web developer hire"]}
      />
      <section className="mx-auto w-[min(1220px,calc(100%-24px))] min-w-0 pb-20 pt-10 sm:pt-14">
        <header className="max-w-3xl">
          <h1 className="text-balance text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl">Tell me what you want to build</h1>
          <p className="mt-4 text-lg leading-8">
            Answer a few short questions and I will reply within 24 hours. It is free to ask, and you can check{" "}
            <a className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300" href="#track">
              a request you already sent
            </a>
            .
          </p>
        </header>

        <div ref={panelRef} className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          {success ? (
            <SuccessPanel result={success} onRestart={restart} />
          ) : (
            <form className="glass-panel p-5 sm:p-8" onSubmit={handleNext} noValidate aria-label="Project request">
              <Stepper steps={steps} currentIndex={currentIndex} reachable={reachable} goTo={goTo} />

              <motion.div key={step.id} className="mt-8" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
                <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold leading-snug text-slate-950 outline-none dark:text-white sm:text-3xl">
                  {heading.title}
                </h2>
                <p className="mb-7 mt-2">{heading.text}</p>

                {step.id === "project" && <ProjectStep answers={answers} update={update} errors={errors} />}
                {step.id === "details" && <DetailsStep answers={answers} update={update} errors={errors} />}
                {step.id === "features" && <FeaturesStep answers={answers} update={update} />}
                {step.id === "plan" && <PlanStep answers={answers} update={update} errors={errors} />}
                {step.id === "role" && <RoleStep answers={answers} update={update} errors={errors} />}
                {step.id === "contact" && <ContactStep contact={contact} updateContact={updateContact} errors={errors} />}
                {isReview && <ReviewStep rows={rows} contact={contact} steps={steps} goTo={goTo} />}
              </motion.div>

              {submitError && (
                <div className="mt-6 rounded-2xl bg-rose-500/10 p-4" role="alert">
                  <p className="font-semibold text-rose-700 dark:text-rose-300">{submitError}</p>
                  <p className="mt-1 text-sm">Your answers are still here. Try again, or send them to me by email instead.</p>
                  <a className="btn-secondary mt-3" href={buildMailto(buildPayload(answers, contact))}>
                    <FiMail aria-hidden="true" /> Send by email
                  </a>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-6 dark:border-white/10">
                {currentIndex > 0 ? (
                  <button className="btn-secondary !w-auto" type="button" onClick={() => goTo(steps[currentIndex - 1].id)} disabled={isSubmitting}>
                    <FiArrowLeft aria-hidden="true" /> Back
                  </button>
                ) : (
                  <p className="text-sm">About 2 minutes</p>
                )}
                <button className="btn-primary !w-auto" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                  {isReview ? (isSubmitting ? "Sending..." : "Send request") : canSkip ? "Skip" : "Next"}
                  {isReview ? <FiSend aria-hidden="true" /> : <FiArrowRight aria-hidden="true" />}
                </button>
              </div>

              {rows.length > 0 && (
                <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                  Answers are kept in this browser until you send them.{" "}
                  <button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={restart} disabled={isSubmitting}>
                    Start over
                  </button>
                </p>
              )}
            </form>
          )}

          <aside className="grid min-w-0 gap-6 lg:sticky lg:top-28">
            {!isReview && !success && <BriefCard rows={rows} />}
            <ProofCard answers={answers} />
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="text-3xl font-bold leading-tight text-slate-950 dark:text-white">What happens after you send it</h2>
          <ol className="m-0 mt-6 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {nextSteps.map((item, index) => (
              <li key={item.title} className="border-t border-slate-300 pt-4 dark:border-white/20">
                <h3 className="text-base font-bold leading-snug text-slate-950 dark:text-white">
                  {index + 1}. {item.title}
                </h3>
                <p className="mt-1 text-sm leading-6">{item.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8">
            Prefer to talk first? Email{" "}
            <a className="break-words font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>{" "}
            or call{" "}
            <a className="whitespace-nowrap font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              {profile.phone}
            </a>
            .
          </p>
        </section>

        <div className="mt-16">
          <TrackRequest />
        </div>
      </section>
    </>
  );
}

export default HireMe;
