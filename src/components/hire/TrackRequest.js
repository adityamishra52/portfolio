import { useState } from "react";
import { FiCheck, FiSearch } from "react-icons/fi";
import { trackHireRequest } from "../../utils/storage";
import { FieldError, TextField } from "./fields";

const stages = ["Received", "Being reviewed", "Replied"];

function TrackRequest() {
  const [form, setForm] = useState({ referenceId: "", email: "" });
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const change = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;
    setResult(null);
    if (!form.referenceId.trim() || !form.email.trim()) {
      setError("Enter both the reference ID and the email you used.");
      return;
    }

    setError("");
    setIsLoading(true);
    try {
      const data = await trackHireRequest(form);
      setResult(data.request);
    } catch (trackError) {
      setError(trackError.message || "Could not check the request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const reached = result ? stages.indexOf(result.stage) : -1;

  return (
    <section id="track" className="glass-panel p-6 md:p-8">
      <h2 className="text-2xl font-bold leading-snug text-slate-950 dark:text-white">Already sent a request?</h2>
      <p className="mt-2">Check where it stands with your reference ID.</p>
      <form className="mt-6 grid items-start gap-5 md:grid-cols-2" onSubmit={handleSubmit} noValidate>
        <TextField
          field="trackReference"
          label="Reference ID"
          placeholder="HIRE-2026-ABC123"
          autoComplete="off"
          maxLength={40}
          value={form.referenceId}
          onChange={change("referenceId")}
        />
        <TextField field="trackEmail" label="Email you used" type="email" autoComplete="email" maxLength={200} value={form.email} onChange={change("email")} />
        <div className="grid gap-4 md:col-span-2" aria-live="polite">
          <FieldError id="track-error">{error}</FieldError>
          <button className="btn-secondary w-full sm:w-fit" type="submit" disabled={isLoading}>
            <FiSearch aria-hidden="true" /> {isLoading ? "Checking..." : "Check status"}
          </button>
          {result && (
            <div className="border-t border-slate-200/80 pt-5 dark:border-white/10">
              <p className="font-semibold text-slate-950 dark:text-white">
                {result.subject}, sent {new Date(result.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}
              </p>
              {reached === -1 ? (
                <p className="mt-2">This request is closed. Send a new one, or email me, to pick it up again.</p>
              ) : (
                <ol className="m-0 mt-4 flex list-none flex-wrap gap-x-6 gap-y-3 p-0">
                  {stages.map((stage, index) => (
                    <li
                      key={stage}
                      aria-current={index === reached ? "step" : undefined}
                      className={`flex items-center gap-2 text-sm font-semibold ${
                        index <= reached ? "text-teal-700 dark:text-teal-300" : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full border ${
                          index <= reached ? "border-teal-500 bg-teal-500/15" : "border-slate-300 dark:border-white/20"
                        }`}
                      >
                        {index <= reached && <FiCheck aria-hidden="true" />}
                      </span>
                      {stage}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

export default TrackRequest;
