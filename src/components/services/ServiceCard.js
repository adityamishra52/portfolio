import { Link } from "react-router-dom";
import { FiArrowRight, FiCpu, FiGlobe, FiShoppingBag, FiTool } from "react-icons/fi";
import { formatPrice, servicePath } from "../../data/services";
import { trackEvent } from "../../lib/analytics";

const icons = { website: FiGlobe, store: FiShoppingBag, software: FiTool, ai: FiCpu };

function ServiceCard({ service, source, showPrice = false }) {
  const Icon = icons[service.icon];
  const price = showPrice && formatPrice(service);

  return (
    <article className="glass-card flex h-full flex-col p-6">
      <div className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-teal-500/10 text-xl text-teal-700 dark:text-teal-300">
        <Icon aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-black leading-snug text-slate-950 dark:text-white">{service.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300">{service.card}</p>
      {price && (
        <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-white/10">
          <p className="text-2xl font-black text-slate-950 dark:text-white">{price}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{service.priceCovers}</p>
        </div>
      )}
      {/* The link covers the whole card, and its text names the service for screen readers and search engines. */}
      <Link
        className="mt-5 inline-flex items-center gap-2 text-sm font-black text-teal-700 after:absolute after:inset-0 after:rounded-3xl hover:underline focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-teal-400/40 dark:text-teal-300"
        to={servicePath(service)}
        onClick={() => trackEvent("Services", "Service Click", `${source}:${service.slug}`)}
      >
        <span>
          See details<span className="sr-only">: {service.name}</span>
        </span>
        <FiArrowRight aria-hidden="true" />
      </Link>
    </article>
  );
}

export default ServiceCard;
