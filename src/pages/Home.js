import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiArrowRight, FiAward, FiBookOpen, FiCheckCircle, FiDownload, FiExternalLink, FiFileText, FiGlobe, FiLayers, FiMapPin, FiZap } from "react-icons/fi";
import SEO from "../components/SEO";
import ProjectCard from "../components/ProjectCard";
import ResumeModal from "../components/ResumeModal";
import Reveal, { EASE_OUT } from "../components/Reveal";
import AnimatedWords from "../components/AnimatedWords";
import CountUp from "../components/CountUp";
import TiltCard from "../components/TiltCard";
import HeroPortraitCarousel from "../components/HeroPortraitCarousel";
import { pageMeta } from "../data/pageMeta";
import { deliveryHighlights, portfolioProof, professionalProfile, profile, scholarlyProfile, skills, techMarquee } from "../data/portfolio";
import { projects } from "../data/projects";
import { services } from "../data/services";
import ServiceCard from "../components/services/ServiceCard";
import ServiceCta from "../components/services/ServiceCta";
import useImagePreload from "../utils/useImagePreload";
import { trackEvent } from "../lib/analytics";

const typedRoles = [
  "a business website with an enquiry form",
  "an online store with Razorpay",
  "a dashboard to replace a spreadsheet",
  "an AI tool that drafts your posts",
];
// Module-level so the memoized TypeAnimation never sees a new sequence and restarts.
const typedSequence = typedRoles.flatMap((role) => [role, 1800]);

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const heroStats = [
  { value: <CountUp to={projects.length} />, label: "of my own projects to look through" },
  { value: "24 hours", label: "or less to reply to your request" },
  { value: "Free quote", label: "in writing, before any work starts" },
];

const staggerCard = (index) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay: index * 0.08, ease: EASE_OUT },
});

function LiveDot() {
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
    </span>
  );
}

function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  useImagePreload(projects.slice(0, 3).map((project) => project.preview).filter(Boolean));

  return (
    <>
      <SEO {...pageMeta["/"]} path="/" />

      <div className="text-slate-950 dark:text-white">
        <section className="relative overflow-hidden">
          <div className="hero-aurora" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pb-20 lg:pt-24">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <motion.div variants={heroContainer} initial="hidden" animate="visible">
                <motion.span variants={heroItem} className="eyebrow items-center gap-2">
                  <LiveDot />
                  Available for freelance projects
                </motion.span>
                <h1 className="fluid-title mt-6 text-balance font-black text-slate-950 dark:text-white">
                  <AnimatedWords text={profile.name} />
                </h1>
                <motion.p variants={heroItem} className="mt-5 text-2xl font-black">
                  <span className="text-gradient-animated">I build websites, online stores and custom software for businesses</span>
                </motion.p>
                <motion.p
                  variants={heroItem}
                  className="mt-3 min-h-[3.5rem] text-lg font-bold text-slate-700 dark:text-slate-200 sm:min-h-[1.75rem]"
                >
                  For example,{" "}
                  {reduceMotion ? (
                    <span className="text-teal-600 dark:text-teal-300">{typedRoles[0]}</span>
                  ) : (
                    <TypeAnimation
                      sequence={typedSequence}
                      wrapper="span"
                      speed={50}
                      deletionSpeed={65}
                      repeat={Infinity}
                      preRenderFirstString
                      className="text-teal-600 dark:text-teal-300"
                    />
                  )}
                </motion.p>
                <motion.p variants={heroItem} className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                  {profile.intro}
                </motion.p>

                <motion.div variants={heroItem} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link className="btn-primary" to="/hire-me" onClick={() => trackEvent("Navigation", "Menu Click", "Home Get Quote")}>
                    Get a free quote <FiArrowRight />
                  </Link>
                  <Link className="btn-secondary" to="/projects" onClick={() => trackEvent("Navigation", "Menu Click", "Home View Projects")}>
                    View projects <FiLayers />
                  </Link>
                  {/* The popup shows the CV and has its own download button. */}
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={() => {
                      setResumeOpen(true);
                      trackEvent("Resume", "CV Popup Open", "Home Hero Preview");
                    }}
                  >
                    View CV <FiDownload />
                  </button>
                </motion.div>

                <motion.div variants={heroItem} className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    { label: "Open to", value: "Freelance and full-time work", icon: FiZap },
                    { label: "Based in", value: "Bangalore, India", icon: FiMapPin },
                    { label: "Work mode", value: professionalProfile.workMode, icon: FiGlobe },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div className="hero-signal spotlight" key={item.label}>
                        <Icon />
                        <span>
                          <strong>{item.label}</strong>
                          {item.value}
                        </span>
                      </div>
                    );
                  })}
                </motion.div>
              </motion.div>

              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
              >
                <TiltCard>
                  <div className="hero-profile glass-panel">
                    <div className="absolute inset-8 rounded-3xl border border-slate-200/70 bg-grid opacity-70 dark:border-white/10" />
                    <div className="profile-ring">
                      <HeroPortraitCarousel />
                    </div>
                    <div className="hero-availability-badge float-soft absolute right-6 top-6 inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/70 px-4 py-3 text-sm font-black text-teal-700 shadow-soft backdrop-blur dark:bg-slate-950/70 dark:text-teal-300">
                      <LiveDot />
                      Open to work
                    </div>
                    <div className="hero-stack-card absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/75 p-4 backdrop-blur dark:bg-slate-950/75">
                      <span className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Core stack
                      </span>
                      <strong className="mt-1 block text-slate-950 dark:text-white">
                        React, TanStack, Node.js, FastAPI, MongoDB, Supabase, AI APIs
                      </strong>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat, index) => (
                <motion.div
                  className="spotlight rounded-3xl border border-slate-200/70 bg-white/82 p-4 text-slate-900 shadow-soft backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-white"
                  key={stat.label}
                  {...staggerCard(index)}
                >
                  <strong className="block text-2xl font-black text-slate-950 dark:text-white">{stat.value}</strong>
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">{stat.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="tech-marquee mt-8" aria-label="Core technologies">
              <div className="tech-marquee-track">
                {[...techMarquee, ...techMarquee].map((tech, index) => (
                  <span key={`${tech}-${index}`}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden" aria-labelledby="home-services-heading">
          <div className="page-section pt-8 sm:pt-10 lg:pt-12">
            <Reveal className="section-heading">
              <span className="eyebrow">Services</span>
              <h2 id="home-services-heading">What I can build for your business</h2>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((service, index) => (
                <motion.div key={service.slug} {...staggerCard(index)}>
                  <ServiceCard service={service} source="Home" />
                </motion.div>
              ))}
            </div>
            <div className="mt-6">
              <Link className="btn-secondary" to="/services" onClick={() => trackEvent("Navigation", "Menu Click", "Home Services")}>
                Compare services <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="page-section">
            <Reveal className="section-heading">
              <span className="eyebrow">Featured Projects</span>
              <h2>Projects you can open and explore</h2>
              <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">These are my own projects, built to work like real products.</p>
            </Reveal>
            <div className="grid items-stretch gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {projects.slice(0, 3).map((project, index) => (
                <motion.div key={project.slug} className={index === 0 ? "lg:col-span-2" : ""} {...staggerCard(index)}>
                  <ProjectCard project={project} featured={index === 0} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="page-section">
            <Reveal className="section-heading">
              <span className="eyebrow">How I work</span>
              <h2>One developer, from the first conversation to launch</h2>
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-3">
              {deliveryHighlights.map((item, index) => (
                <motion.div className="feature-card h-full p-6" key={item.title} {...staggerCard(index)}>
                  <span className="feature-index">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-2xl font-black leading-tight text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="page-section">
            <Reveal className="section-heading">
              <span className="eyebrow">For clients and hiring teams</span>
              <h2>Check the work before you contact me</h2>
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-3">
              {portfolioProof.map((item, index) => (
                <motion.div className="glass-card flex h-full flex-col p-6" key={item.title} {...staggerCard(index)}>
                  <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-teal-500/10 text-xl text-teal-700 dark:text-teal-300">
                    <FiCheckCircle />
                  </div>
                  <h3 className="mt-5 text-2xl font-black leading-tight text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.points.map((point) => (
                      <span className="tag" key={point}>
                        {point}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-6">
              <Link className="btn-secondary" to="/experience" onClick={() => trackEvent("Navigation", "Menu Click", "Home Experience")}>
                View work experience <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="page-section">
            <Reveal className="grid overflow-hidden rounded-[2rem] border border-blue-200/70 bg-gradient-to-br from-blue-600 via-violet-600 to-fuchsia-600 bg-[length:200%_200%] text-white shadow-soft animate-gradient-shift lg:grid-cols-[1fr_.85fr]">
              <div className="p-8 lg:p-10">
                <span className="text-sm font-black uppercase tracking-[0.2em] text-white/80">Website builder</span>
                <h2 className="mt-4 text-3xl font-black sm:text-4xl">Portfolio Builder turns a resume into a website</h2>
                <p className="mt-4 max-w-3xl text-base leading-7 text-white/90">
                  My tool for people who need a personal website but do not write code: guided steps, ready-made
                  templates and a dashboard for publishing.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-slate-950 transition hover:-translate-y-0.5"
                    to="/projects/portfolio-builder"
                    onClick={() => trackEvent("Projects", "View Portfolio Builder Click", "home-cta")}
                  >
                    View Case Study <FiArrowRight />
                  </Link>
                  <a
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-black text-white transition hover:-translate-y-0.5"
                    href="https://portfolios-rho-six.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackEvent("Projects", "Launch Portfolio Builder Click", "home-cta")}
                  >
                    Open Live Site <FiExternalLink />
                  </a>
                </div>
              </div>
              <div className="relative min-h-64 bg-slate-950/20 p-5 lg:p-6">
                <img
                  src="/projects/portfolio-builder-dashboard.webp"
                  alt="Portfolio Builder dashboard preview"
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-60 w-full rounded-[1.5rem] border border-white/20 object-cover shadow-2xl"
                />
              </div>
            </Reveal>
            <Reveal className="mt-6 rounded-[2rem] border border-teal-200/70 bg-gradient-to-br from-teal-500 via-cyan-500 to-sky-600 bg-[length:200%_200%] p-8 text-white shadow-soft animate-gradient-shift lg:p-10">
              <span className="text-sm font-black uppercase tracking-[0.2em] text-white/80">AI Resume Product</span>
              <h2 className="mt-4 text-3xl font-black sm:text-4xl">Build your professional resume with OptiResume</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-white/90">
                My AI resume builder: upload or start a resume, edit it with a live preview, then export it to PDF, Word or HTML.
              </p>
              <div className="mt-6">
                <a
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-slate-950 transition hover:-translate-y-0.5"
                  href="https://optiresume-one.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("Projects", "Launch OptiResume Click", "home-cta")}
                >
                  Launch OptiResume <FiArrowRight />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden" aria-labelledby="home-scholarly-heading">
          <div className="page-section">
            <Reveal className="section-heading">
              <span className="eyebrow">Research, Editorial &amp; Writing</span>
              <h2 id="home-scholarly-heading">I also edit a journal, publish research and write fiction</h2>
              <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">{scholarlyProfile.intro}</p>
            </Reveal>
            <div className="grid gap-5 lg:grid-cols-3">
              {[
                {
                  icon: FiAward,
                  eyebrow: "Editor-in-Chief",
                  title: scholarlyProfile.editorial.journal,
                  text: "Leading an international, peer-reviewed, open access journal on AI, software engineering, and web technologies.",
                  href: scholarlyProfile.editorial.url,
                  cta: "Editorial board",
                },
                {
                  icon: FiFileText,
                  eyebrow: `Research Article · ${scholarlyProfile.publications[0].year}`,
                  title: scholarlyProfile.publications[0].title,
                  text: `${scholarlyProfile.publications[0].journal}, Vol. ${scholarlyProfile.publications[0].volume} (${scholarlyProfile.publications[0].issue}).`,
                  href: scholarlyProfile.googleScholar,
                  cta: "Google Scholar",
                },
                {
                  icon: FiBookOpen,
                  eyebrow: "Published Novel",
                  title: `${scholarlyProfile.books[0].title}`,
                  text: `${scholarlyProfile.books[0].subtitle}. "${scholarlyProfile.books[0].tagline}"`,
                  href: scholarlyProfile.books[0].url,
                  cta: "Amazon Kindle",
                  image: scholarlyProfile.books[0].cover,
                  imageAlt: scholarlyProfile.books[0].coverAlt,
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div className="glass-card flex h-full flex-col p-6" key={item.eyebrow} {...staggerCard(index)}>
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        width="938"
                        height="1500"
                        loading="lazy"
                        decoding="async"
                        className="h-28 w-auto self-start rounded-r-md rounded-l-sm object-cover shadow-soft ring-1 ring-black/10"
                      />
                    ) : (
                      <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-teal-500/10 text-xl text-teal-700 dark:text-teal-300">
                        <Icon />
                      </div>
                    )}
                    <span className="mt-5 text-xs font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">{item.eyebrow}</span>
                    <h3 className="mt-2 text-xl font-black leading-snug text-slate-950 dark:text-white">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.text}</p>
                    <a
                      className="mt-5 inline-flex items-center gap-2 text-sm font-black text-teal-700 hover:underline dark:text-teal-300"
                      href={item.href}
                      target="_blank"
                      rel="noopener"
                      onClick={() => trackEvent("Scholarly", "Home Card Click", item.cta)}
                    >
                      {item.cta} <FiExternalLink />
                    </a>
                  </motion.div>
                );
              })}
            </div>
            <div className="mt-6">
              <Link className="btn-secondary" to="/publications" onClick={() => trackEvent("Navigation", "Menu Click", "Home Publications")}>
                View publications &amp; books <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="page-section">
            <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
              <Reveal className="section-heading">
                <span className="eyebrow">Skills</span>
                <h2>The technology behind the work</h2>
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {skills.map((skill, index) => (
                  <motion.div className="glass-card p-5" key={skill.group} {...staggerCard(index % 2)}>
                    <h3 className="text-xl font-black text-slate-950 dark:text-white">{skill.group}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{skill.summary}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ServiceCta source="Home" title="Tell me what you want to build" />
      </div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default Home;
