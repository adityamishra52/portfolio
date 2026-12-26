import { FaAmazon, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaOrcid, FaYoutube } from "react-icons/fa";
import { SiGooglescholar } from "react-icons/si";
import { FiArrowUpRight, FiGlobe } from "react-icons/fi";
import { socialProfiles } from "../data/portfolio";
import { trackEvent } from "../lib/analytics";

export const socialIcons = {
  linkedin: FaLinkedin,
  github: FaGithub,
  scholar: SiGooglescholar,
  orcid: FaOrcid,
  amazon: FaAmazon,
  publynk: FiGlobe,
  youtube: FaYoutube,
  facebook: FaFacebook,
  instagram: FaInstagram,
};

// rel="me" tells search engines and identity checkers that each linked profile belongs to the
// person this site is about (Aditaya Kumar Mishra).
const linkProps = (item, source) => ({
  href: item.url,
  target: "_blank",
  rel: item.rel || "me noopener",
  "aria-label": item.ariaLabel,
  onClick: () => trackEvent("Social", `${item.label} Click`, source),
});

// Text links, for the footer and short "find me online" lines.
export function SocialProfileLinks({ source = "Footer", className = "" }) {
  return (
    <nav aria-label="Aditaya Kumar Mishra profiles on other sites" className={className}>
      <span className="font-black text-slate-700 dark:text-slate-200">Find Aditaya Kumar Mishra online:</span>{" "}
      {socialProfiles.map((item, index) => (
        <span key={item.key}>
          <a className="hover:text-teal-700 hover:underline dark:hover:text-teal-300" {...linkProps(item, source)}>
            {item.label}
          </a>
          {index < socialProfiles.length - 1 ? <span aria-hidden="true"> · </span> : null}
        </span>
      ))}
    </nav>
  );
}

// Cards with icon, name and address, for the About and Contact pages.
export function SocialProfileCards({ source = "About", className = "" }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {socialProfiles.map((item) => {
        const Icon = socialIcons[item.key] || FiGlobe;
        return (
          <li key={item.key}>
            <a
              className="group flex h-full min-w-0 items-center gap-4 rounded-2xl border border-slate-200/70 bg-white/60 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-teal-400/60 dark:border-white/10 dark:bg-white/5"
              {...linkProps(item, source)}
            >
              <span className="inline-grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-500/10 text-xl text-teal-700 dark:text-teal-300">
                <Icon aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <strong className="flex items-center gap-1 text-base font-black text-slate-950 dark:text-white">
                  {item.label}
                  <FiArrowUpRight className="text-sm opacity-60 transition group-hover:opacity-100" aria-hidden="true" />
                </strong>
                <span className="block [overflow-wrap:anywhere] text-xs font-semibold text-slate-500 dark:text-slate-400">{item.handle}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">{item.description}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
