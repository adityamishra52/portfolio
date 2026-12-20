import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import ProjectImage from "../ProjectImage";
import { getTypes } from "../../data/hireFlow";
import { projects } from "../../data/projects";
import { trackEvent } from "../../lib/analytics";

// Fills in as the visitor answers.
export function BriefCard({ rows }) {
  return (
    <section className="glass-panel hidden p-6 lg:block" aria-label="Your brief so far">
      <h2 className="text-lg font-bold leading-snug text-slate-950 dark:text-white">Your brief so far</h2>
      {rows.length === 0 ? (
        <p className="mt-2 text-sm leading-6">Your answers collect here, so you can see what I will receive.</p>
      ) : (
        <dl className="m-0 mt-4 grid max-h-80 gap-3 overflow-y-auto [scrollbar-width:thin] dark:[color-scheme:dark]">
          {rows.map((row, index) => (
            <div key={`${row.label}-${index}`}>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{row.label}</dt>
              <dd className="m-0 line-clamp-3 break-words text-sm font-semibold leading-6 text-slate-900 dark:text-slate-100">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

// Real work that matches what the visitor picked.
export function ProofCard({ answers }) {
  const match = getTypes(answers).find((type) => type.proof);
  const project = projects.find((item) => item.slug === (match?.proof || "shopease"));
  if (!project) return null;

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="glass-panel group block overflow-hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/40"
      onClick={() => trackEvent("Hire Me", "Similar Project Opened", project.title)}
    >
      <ProjectImage src={project.preview} alt={project.previewAlt} className="aspect-[16/9]" imageClassName="object-top" />
      <div className="p-5">
        <p className="text-sm text-slate-500 dark:text-slate-400">{match ? "Similar work I have built" : "Something I have built"}</p>
        <p className="mt-1 flex items-center justify-between gap-3 text-base font-bold text-slate-950 dark:text-white">
          <span>{project.title}</span>
          <FiArrowUpRight className="shrink-0" aria-hidden="true" />
        </p>
        <p className="text-sm">{project.category}</p>
      </div>
    </Link>
  );
}
