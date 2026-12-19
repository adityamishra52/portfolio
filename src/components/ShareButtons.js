import { useState } from "react";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiCheck, FiLink } from "react-icons/fi";
import { trackEvent } from "../lib/analytics";

const buttonClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200/80 bg-white/75 px-4 text-sm font-bold text-slate-700 transition hover:border-teal-400/60 hover:text-teal-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-teal-300";

function ShareButtons({ url, title, className = "" }) {
  const [copyState, setCopyState] = useState("Copy link");
  const link = encodeURIComponent(url);

  const targets = [
    { label: "LinkedIn", icon: FaLinkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}` },
    { label: "WhatsApp", icon: FaWhatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { label: "X", icon: FaXTwitter, href: `https://twitter.com/intent/tweet?url=${link}&text=${encodeURIComponent(title)}` },
  ];

  const copyLink = async () => {
    trackEvent("Share", "Copy Link", url);
    try {
      await navigator.clipboard.writeText(url);
      setCopyState("Link copied");
    } catch {
      setCopyState("Could not copy");
    }
    window.setTimeout(() => setCopyState("Copy link"), 2500);
  };

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <span className="mr-1 text-sm font-black text-slate-950 dark:text-white">Share</span>
      {targets.map(({ label, icon: Icon, href }) => (
        <a
          key={label}
          className={buttonClass}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${label}`}
          onClick={() => trackEvent("Share", `${label} Share`, url)}
        >
          <Icon aria-hidden="true" /> {label}
        </a>
      ))}
      <button className={buttonClass} type="button" onClick={copyLink}>
        {copyState === "Link copied" ? <FiCheck aria-hidden="true" /> : <FiLink aria-hidden="true" />}
        <span aria-live="polite">{copyState}</span>
      </button>
    </div>
  );
}

export default ShareButtons;
