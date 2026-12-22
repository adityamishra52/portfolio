import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowRight, FiCheck, FiChevronDown } from "react-icons/fi";
import NotFound from "./NotFound";
import ProjectImage from "../components/ProjectImage";
import SEO from "../components/SEO";
import ProcessSteps from "../components/services/ProcessSteps";
import ServiceCta from "../components/services/ServiceCta";
import { siteUrl } from "../data/portfolio";
import { getProjectBySlug } from "../data/projects";
import { PRICE_NOTE, QUOTE_NOTE, formatPrice, getServiceBySlug, serviceSchema, servicePath, services } from "../data/services";
import { trackEvent } from "../lib/analytics";

const headingClass = "text-3xl font-bold leading-tight text-slate-950 dark:text-white";
const linkClass = "font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300";

function Breadcrumbs({ current }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm font-semibold">
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 p-0 text-slate-600 dark:text-slate-300">
        <li>
          <Link className={`inline-flex min-h-11 items-center ${linkClass}`} to="/">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link className={`inline-flex min-h-11 items-center ${linkClass}`} to="/services">
            Services
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">
          {current}
        </li>
      </ol>
    </nav>
  );
}

function QuotePanel({ service }) {
  const price = formatPrice(service);
  return (
    <aside className="glass-panel p-6 sm:p-8" aria-label="Price and timeline">
      {price && (
        <>
          <p className="text-sm font-semibold">Starting price</p>
          <p className="mt-1 text-4xl font-black text-slate-950 dark:text-white">{price}</p>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">{service.priceCovers}</p>
        </>
      )}
      {service.timeline && (
        <p className="mt-4">
          <span className="font-semibold text-slate-900 dark:text-white">Usual timeline:</span> {service.timeline}
        </p>
      )}
      <p className={price || service.timeline ? "mt-4 text-sm leading-6" : "text-lg font-semibold leading-7"}>{price ? PRICE_NOTE : QUOTE_NOTE}</p>
      <Link className="btn-primary mt-6 w-full" to="/hire-me" onClick={() => trackEvent("Navigation", "Menu Click", `Service Quote:${service.slug}`)}>
        Get a free quote <FiArrowRight aria-hidden="true" />
      </Link>
    </aside>
  );
}

function ProofItem({ item }) {
  const project = item.project && getProjectBySlug(item.project);
  const href = project ? `/projects/${project.slug}` : item.href;
  const title = item.title || project.title;
  const image = item.image || project.preview;

  return (
    <article className="glass-card grid overflow-hidden md:grid-cols-[.8fr_1.2fr]">
      {/* A project without a screenshot only has a placeholder graphic, so its colours stand in for it. */}
      {image.endsWith("fallback.svg") ? (
        <div className={`grid min-h-44 place-items-center bg-gradient-to-br ${project.gradient} p-6 text-2xl font-black text-white`} aria-hidden="true">
          {title}
        </div>
      ) : (
        <ProjectImage src={image} alt={item.imageAlt || project.previewAlt} className="aspect-video md:aspect-auto md:min-h-56" imageClassName="object-top md:absolute md:inset-0" />
      )}
      <div className="p-6 md:p-8">
        <h3 className="text-xl font-black leading-snug text-slate-950 dark:text-white">{title}</h3>
        <p className="mt-3 leading-7">{item.text}</p>
        <Link
          className={`mt-4 inline-flex min-h-11 items-center gap-2 ${linkClass}`}
          to={href}
          onClick={() => trackEvent("Services", "Proof Click", title)}
        >
          {item.link || `See the ${project.title} project`} <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function ServiceDetails() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const jsonLd = useMemo(() => service && serviceSchema(service, siteUrl), [service]);

  if (!service) return <NotFound />;

  return (
    <>
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        keywords={service.keywords}
        path={servicePath(service)}
        breadcrumbLabel={service.name}
        jsonLd={jsonLd}
      />
      <article className="page-section !pb-16 !pt-10">
        <Breadcrumbs current={service.name} />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <h1 className="page-title !mt-0 lg:!text-5xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg font-semibold leading-8 text-slate-800 dark:text-slate-100">{service.summary}</p>
            {service.intro.map((text) => (
              <p key={text} className="mt-4 max-w-3xl leading-8">
                {text}
              </p>
            ))}
          </div>
          <QuotePanel service={service} />
        </div>

        <section className="mt-16">
          <h2 className={headingClass}>{service.includesTitle}</h2>
          {service.startingPrice ? (
            <p className="mt-3 max-w-3xl">The starting price covers the basics listed with it. Tell me which of these you need, and I will include them in your quote.</p>
          ) : null}
          <ul className="m-0 mt-6 grid list-none gap-x-10 gap-y-6 p-0 md:grid-cols-2">
            {service.includes.map((item) => (
              <li key={item.title} className="flex gap-4">
                <span className="mt-1 inline-grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  <FiCheck aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold leading-7 text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="leading-7">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass-panel mt-16 p-6 sm:p-8 lg:p-10">
          <h2 className={headingClass}>{service.extra.title}</h2>
          <p className="mt-3 max-w-3xl">{service.extra.text}</p>
          <ul className="mb-0 mt-5 grid max-w-3xl list-disc gap-3 pl-5 leading-7 text-slate-600 marker:text-teal-600 dark:text-slate-300">
            {service.extra.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <h2 className={headingClass}>{service.proofTitle}</h2>
          <p className="mt-3">My own work, not client projects.</p>
          <div className="mt-6 grid gap-6">
            {service.proof.map((item) => (
              <ProofItem key={item.project || item.href} item={item} />
            ))}
          </div>
        </section>

        <ProcessSteps title="How the work starts" />

        <section className="mt-16 max-w-4xl">
          <h2 className={headingClass}>Common questions</h2>
          <div className="mt-6 divide-y divide-slate-300 border-y border-slate-300 dark:divide-white/20 dark:border-white/20">
            {service.faqs.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/40 dark:text-white [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <FiChevronDown className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="pb-5 leading-7">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav className="mt-16" aria-label="Other services">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">Other services</h2>
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-8 p-0">
            {services
              .filter((item) => item !== service)
              .map((item) => (
                <li key={item.slug}>
                  <Link className={`inline-flex min-h-11 items-center ${linkClass}`} to={servicePath(item)}>
                    {item.name}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </article>
      <ServiceCta source={`Service:${service.slug}`} title="Ready to talk about your project?" />
    </>
  );
}

export default ServiceDetails;
