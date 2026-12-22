import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import SEO from "../components/SEO";
import ProcessSteps from "../components/services/ProcessSteps";
import ServiceCard from "../components/services/ServiceCard";
import ServiceCta from "../components/services/ServiceCta";
import { pageMeta } from "../data/pageMeta";
import { siteUrl } from "../data/portfolio";
import { PRICE_NOTE, QUOTE_NOTE, getServiceBySlug, serviceListSchema, servicePath, services, servicesPage } from "../data/services";
import { trackEvent } from "../lib/analytics";

// Module-level so SEO does not rebuild the structured data on every render.
const jsonLd = serviceListSchema(siteUrl);
const hasPrices = services.some((service) => service.startingPrice);

function Services() {
  return (
    <>
      <SEO {...pageMeta["/services"]} path="/services" jsonLd={jsonLd} />
      <section className="page-section !pb-16">
        <header className="max-w-4xl">
          <span className="eyebrow">Services</span>
          <h1 className="page-title">{servicesPage.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8">{servicesPage.summary}</p>
          <Link className="btn-primary mt-8" to="/hire-me" onClick={() => trackEvent("Navigation", "Menu Click", "Services Get Quote")}>
            Get a free quote <FiArrowRight aria-hidden="true" />
          </Link>
        </header>

        <section className="mt-14" aria-labelledby="services-list-heading">
          <h2 id="services-list-heading" className="text-3xl font-bold leading-tight text-slate-950 dark:text-white">
            {hasPrices ? "Services and starting prices" : "Services"}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} source="Services" showPrice />
            ))}
          </div>
          <p className="mt-5 max-w-3xl">{hasPrices ? PRICE_NOTE : QUOTE_NOTE}</p>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-bold leading-tight text-slate-950 dark:text-white">{servicesPage.chooserTitle}</h2>
          <ul className="m-0 mt-6 list-none divide-y divide-slate-300 border-y border-slate-300 p-0 dark:divide-white/20 dark:border-white/20">
            {servicesPage.chooser.map((item) => {
              const service = getServiceBySlug(item.slug);
              return (
                <li key={item.slug} className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between md:gap-8">
                  <span className="text-slate-700 dark:text-slate-200">{item.need}</span>
                  <Link
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
                    to={servicePath(service)}
                    onClick={() => trackEvent("Services", "Service Click", `Chooser:${service.slug}`)}
                  >
                    {service.name} <FiArrowRight aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <ProcessSteps title="How it works, whichever you choose" />
      </section>
      <ServiceCta source="Services" title="Describe the problem, and I will suggest an approach" />
    </>
  );
}

export default Services;
