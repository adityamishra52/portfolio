import { Link } from "react-router-dom";
import { FiArrowRight, FiMail } from "react-icons/fi";
import Reveal from "../Reveal";
import { profile } from "../../data/portfolio";
import { QUOTE_NOTE } from "../../data/services";
import { trackEvent } from "../../lib/analytics";

// The closing "get a quote" band on the homepage and the service pages.
function ServiceCta({ title, source }) {
  return (
    <section className="page-section !pt-0">
      <Reveal className="rounded-[2rem] bg-gradient-to-br from-teal-700 via-cyan-700 to-sky-800 p-8 text-white shadow-soft lg:p-10">
        <h2 className="text-3xl font-black sm:text-4xl">{title}</h2>
        <p className="mt-4 max-w-2xl leading-7 text-white/90 dark:text-white/90">
          Answer a few short questions, which takes about 2 minutes. I reply within 24 hours, and asking is free. {QUOTE_NOTE}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-slate-950 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
            to="/hire-me"
            onClick={() => trackEvent("Navigation", "Menu Click", `${source} Closing Quote`)}
          >
            Get a free quote <FiArrowRight aria-hidden="true" />
          </Link>
          <a
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
            href={`mailto:${profile.email}`}
            onClick={() => trackEvent("Social", "Email Click", source)}
          >
            Email me instead <FiMail aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export default ServiceCta;
