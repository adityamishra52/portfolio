import { motion } from "framer-motion";
import { FiBriefcase, FiClock, FiGlobe, FiLayers, FiMapPin, FiZap } from "react-icons/fi";
import { FaNode, FaReact } from "react-icons/fa";
import {
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiPython,
  SiReactquery,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import SEO from "../components/SEO";
import CountUp from "../components/CountUp";
import { EASE_OUT } from "../components/Reveal";
import { education, profile, professionalProfile, scholarlyProfile } from "../data/portfolio";
import { SocialProfileCards } from "../components/SocialProfiles";

const aboutStack = [
  { name: "React", icon: FaReact, color: "text-cyan-500" },
  { name: "TanStack Query", icon: SiReactquery, color: "text-rose-500" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Node.js", icon: FaNode, color: "text-green-600" },
  { name: "Express", icon: SiExpress, color: "text-slate-700 dark:text-slate-300" },
  { name: "Python", icon: SiPython, color: "text-blue-500" },
  { name: "FastAPI", icon: SiFastapi, color: "text-teal-500" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
  { name: "Supabase", icon: SiSupabase, color: "text-emerald-500" },
];

const infoCards = [
  { label: "Availability", value: professionalProfile.availability, icon: FiBriefcase },
  { label: "Work Mode", value: professionalProfile.workMode, icon: FiGlobe },
  { label: "Current Role", value: professionalProfile.currentRole, icon: FiZap },
  { label: "Company", value: professionalProfile.company, icon: FiLayers },
  { label: "Duration", value: professionalProfile.duration, icon: FiClock },
  { label: "Location", value: profile.location, icon: FiMapPin },
];

// Plain facts in visible text, so search engines and AI assistants can answer
// "Who is Aditaya Kumar Mishra?" from this page.
const quickFacts = [
  {
    label: "Name",
    value: `${profile.name} (also written Aditaya Mishra, Aditaya Kumar, Aditaya K. Mishra, A. K. Mishra; GitHub: adityamishra52)`,
  },
  {
    label: "Profession",
    value: "Web Developer and Full Stack Developer (MERN: MongoDB, Express.js, React, Node.js), also Python and FastAPI",
  },
  { label: "Current role", value: `${professionalProfile.currentRole} at ${professionalProfile.company}` },
  { label: "Location", value: profile.location },
  { label: "Education", value: `${education[0].degree}, ${education[0].school} (${education[0].detail.split(" |")[0]})` },
  {
    label: "Research",
    value: `${scholarlyProfile.editorial.role}, ${scholarlyProfile.editorial.journal} (${scholarlyProfile.editorial.journalShort}); ORCID ${scholarlyProfile.orcid}`,
  },
  { label: "Author", value: `${scholarlyProfile.books[0].title} (${scholarlyProfile.books[0].subtitle}), on Amazon Kindle` },
];

function Counter({ value, suffix, label }) {
  return (
    <div className="glass-card p-5">
      <strong className="block text-4xl font-black text-slate-950 dark:text-white">
        <CountUp to={value} suffix={suffix} />
      </strong>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}

function About() {
  return (
    <>
      <SEO
        title="About Aditaya Kumar Mishra"
        path="/about"
        description="About Aditaya Kumar Mishra, also known as Aditaya, Aditaya Mishra, Aditaya Kumar and Aditya Mishra. Web Developer and Full Stack Developer focused on React, TanStack Query, Node.js, Python, FastAPI, MongoDB, Supabase, AI web apps, SEO, testing, and modern product delivery."
        keywords={["About Aditaya", "Aditaya Mishra about", "Aditya Mishra about", "Aditaya Kumar Mishra bio", "Aditaya developer profile", "Who is Aditaya Kumar Mishra", "Aditaya Kumar Mishra web developer", "Aditaya Kumar Mishra full stack developer", "Aditaya Kumar Mishra profiles"]}
      />
      <section className="page-section">
        <motion.div
          className="grid gap-8 xl:grid-cols-[0.86fr_1.14fr]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-6">
            <div className="space-y-5">
              <span className="eyebrow">About Me</span>
              <h1 className="page-title">About Aditaya Kumar Mishra, web developer and full-stack developer with product discipline and SEO depth.</h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                I build polished digital experiences that feel credible to recruiters, useful to teams, and trustworthy to clients. My work sits at the intersection of full-stack delivery, technical SEO, testing, and practical product thinking.
              </p>
            </div>

            <div className="glass-panel relative overflow-hidden p-5 sm:p-6">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.16),transparent_34%)]" />
              <img
                src={profile.image}
                alt="Aditaya Kumar Mishra, Web Developer and Full Stack Developer"
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/aditaya-kumar-mishra.jpg";
                }}
                width="700"
                height="700"
                className="aspect-square w-full rounded-[2rem] border border-slate-200/60 object-cover shadow-card dark:border-white/10 dark:shadow-card-dark"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {professionalProfile.counters.map((counter) => (
                <Counter key={counter.label} value={counter.value} suffix={counter.suffix} label={counter.label} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-panel p-6 md:p-8">
              <div className="space-y-6 text-base leading-8 text-slate-600 dark:text-slate-300">
                <p>
                  I&apos;m a Web Developer, Full Stack Developer and MERN specialist building premium web applications with React, Vite, TanStack Query, Node.js, Express, MongoDB, and Tailwind CSS. On the Python side, I build fast REST APIs with FastAPI and ship auth-ready, Postgres-backed apps on Supabase. I care about clean architecture, smooth interactions, and professional product presentation.
                </p>
                <p>
                  My work emphasizes production-ready frontend systems, dependable backend workflows, meaningful dashboards, image handling, routing quality, technical SEO, and cross-browser reliability that teams can trust.
                </p>
                <p>
                  I have hands-on experience across AI-powered creator platforms, community support systems, recruiter-facing product ideas, donation workflows, machine learning projects, journal website testing, metadata optimization, and deployment debugging across Vercel and Render.
                </p>
                <p>
                  Beyond coding, I enjoy solving practical problems through technology, supporting cleaner release quality, and building experiences that feel calm, premium, and easy to understand.
                </p>
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8">
              <span className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Tech I work with</span>
              <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">From React frontends to Python APIs</h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {aboutStack.map((tech, index) => {
                  const Icon = tech.icon;
                  return (
                    <motion.div
                      key={tech.name}
                      className="spotlight flex flex-col items-center gap-2 rounded-2xl border border-slate-200/70 bg-white/60 p-4 text-center dark:border-white/10 dark:bg-white/5"
                      initial={{ opacity: 0, y: 16, scale: 0.92 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      whileHover={{ y: -5 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.45, delay: index * 0.04, ease: EASE_OUT }}
                    >
                      <Icon className={`text-3xl ${tech.color}`} aria-hidden="true" />
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-200">{tech.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {infoCards.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    className="glass-card flex h-full gap-4 p-5"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <div className="inline-grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-teal-500/10 text-lg text-teal-700 dark:text-teal-300">
                      <Icon />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.label}</p>
                      <p className="mt-2 text-base font-semibold leading-7 text-slate-900 dark:text-white">{item.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="glass-panel p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Specialization</span>
                  <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">What I bring to recruiter and client conversations</h2>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {professionalProfile.specialization.map((item) => (
                  <span key={item} className="tag px-4 py-2 text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel p-6 md:p-8">
              <span className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Professional Timeline</span>
              <div className="mt-6 space-y-5">
                {professionalProfile.timeline.map((item, index) => (
                  <div key={`${item.period}-${item.title}`} className="grid gap-4 md:grid-cols-[24px_minmax(0,1fr)]">
                    <div className="relative hidden md:block">
                      <span className="absolute left-1/2 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-teal-500" />
                      {index < professionalProfile.timeline.length - 1 && <span className="absolute left-1/2 top-6 h-[calc(100%+12px)] w-px -translate-x-1/2 bg-slate-200 dark:bg-white/10" />}
                    </div>
                    <div className="rounded-3xl border border-slate-200/70 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
                      <p className="text-xs font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">{item.period}</p>
                      <h3 className="mt-2 text-xl font-black text-slate-950 dark:text-white">{item.title}</h3>
                      <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{item.company}</p>
                      <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-8 xl:grid-cols-2">
          <section className="glass-panel p-6 md:p-8" aria-labelledby="about-facts-heading">
            <figure className="flex items-center gap-5">
              <img
                src="/aditaya-kumar-mishra.jpg"
                alt="Aditaya Kumar Mishra, Web Developer and Full Stack Developer"
                width="512"
                height="512"
                loading="lazy"
                decoding="async"
                className="h-24 w-24 shrink-0 rounded-3xl border border-slate-200/70 object-cover shadow-card sm:h-28 sm:w-28 dark:border-white/10"
              />
              <figcaption>
                <span className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Quick Facts</span>
                <h2 id="about-facts-heading" className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
                  Who is Aditaya Kumar Mishra?
                </h2>
                <span className="mt-1 block text-sm font-semibold text-teal-700 dark:text-teal-300">Web Developer and Full Stack Developer</span>
              </figcaption>
            </figure>
            <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
              Aditaya Kumar Mishra is a Web Developer and Full Stack Developer from Bangalore, India, who builds React,
              Node.js and MongoDB web apps, works on website testing and technical SEO, leads the {scholarlyProfile.editorial.journal} as{" "}
              {scholarlyProfile.editorial.role}, and writes fiction.
            </p>
            <dl className="mt-5 grid gap-3">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-slate-200/70 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                  <dt className="text-xs font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-semibold leading-6 text-slate-900 dark:text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="glass-panel p-6 md:p-8" aria-labelledby="about-profiles-heading">
            <span className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Official Profiles</span>
            <h2 id="about-profiles-heading" className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
              Find Aditaya Kumar Mishra online
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
              LinkedIn for work, GitHub for code, Google Scholar and ORCID for research, Amazon and Publynk for books.
            </p>
            <SocialProfileCards source="About" className="mt-5" />
          </section>
        </div>
      </section>
    </>
  );
}

export default About;
