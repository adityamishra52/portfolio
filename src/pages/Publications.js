import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiBookOpen, FiExternalLink, FiFileText, FiFeather, FiGlobe, FiHash, FiMail } from "react-icons/fi";
import { FaAmazon } from "react-icons/fa";
import SEO from "../components/SEO";
import Reveal, { EASE_OUT } from "../components/Reveal";
import { profile, sameAsProfiles, scholarlyProfile, siteUrl } from "../data/portfolio";
import { trackEvent } from "../lib/analytics";

const { editorial, publications, books, googleScholar, googleScholarId, orcid, orcidUrl, academicEmail } = scholarlyProfile;

const academicDetails = [
  { icon: FiAward, label: "Position", value: `${editorial.role}, ${editorial.journalShort}`, href: editorial.url },
  { icon: FiHash, label: "ORCID iD", value: orcid, href: orcidUrl },
  { icon: FiBookOpen, label: "Google Scholar ID", value: googleScholarId, href: googleScholar },
  { icon: FiMail, label: "Academic Email", value: academicEmail, href: `mailto:${academicEmail}` },
  { icon: FaAmazon, label: "Amazon Author Page", value: "amazon.com/author/aditayakumarmishra", href: profile.amazonAuthor, me: true },
  { icon: FiGlobe, label: "Publynk", value: "publynk.com/aditayakumarmishra", href: profile.publynk, me: true },
];

const staggerCard = (index) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay: index * 0.08, ease: EASE_OUT },
});

const highlights = [
  { icon: FiAward, value: editorial.role, label: editorial.journal },
  { icon: FiFileText, value: `${publications.length} Peer-reviewed`, label: "research article" },
  { icon: FiBookOpen, value: "Published Author", label: "Kindle fiction" },
];

const personRef = { "@id": `${siteUrl}/#person` };

const publicationsJsonLd = [
  {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    sameAs: sameAsProfiles,
    jobTitle: profile.jobTitles,
    identifier: [
      { "@type": "PropertyValue", propertyID: "ORCID", value: orcid, url: orcidUrl },
      { "@type": "PropertyValue", propertyID: "Google Scholar", value: googleScholarId, url: googleScholar },
    ],
    hasOccupation: [
      {
        "@type": "Occupation",
        name: `${editorial.role}, ${editorial.journal}`,
        occupationalCategory: "Editor-in-Chief",
      },
      { "@type": "Occupation", name: "Author" },
      { "@type": "Occupation", name: "Researcher" },
    ],
    memberOf: {
      "@type": "OrganizationRole",
      roleName: editorial.role,
      memberOf: {
        "@type": "Periodical",
        name: editorial.journal,
        alternateName: editorial.journalShort,
        url: editorial.url,
        editor: { "@id": `${siteUrl}/#person` },
        email: academicEmail,
      },
    },
  },
  ...publications.map((paper) => ({
    "@type": "ScholarlyArticle",
    headline: paper.title,
    name: paper.title,
    author: personRef,
    datePublished: String(paper.year),
    pagination: paper.pages,
    abstract: paper.summary,
    keywords: paper.topics.join(", "),
    url: paper.url,
    isPartOf: {
      "@type": "PublicationIssue",
      issueNumber: paper.issue,
      isPartOf: {
        "@type": "PublicationVolume",
        volumeNumber: paper.volume,
        isPartOf: { "@type": "Periodical", name: paper.journal },
      },
    },
  })),
  ...books.map((book) => ({
    "@type": "Book",
    name: `${book.title}: ${book.subtitle}`,
    author: personRef,
    bookFormat: "https://schema.org/EBook",
    genre: book.genre,
    inLanguage: "en",
    description: book.summary,
    url: book.url,
    image: `${siteUrl}${book.cover}`,
    isPartOf: { "@type": "BookSeries", name: book.series },
    position: book.position,
  })),
];

function Publications() {
  return (
    <>
      <SEO
        title="Publications, Editorial Board & Books"
        path="/publications"
        description="Aditaya Kumar Mishra (ORCID 0009-0004-9922-6946), Web Developer and Full Stack Developer, is Editor-in-Chief of the Journal of AI, Software & Web Technologies (JAISW), a published researcher on Google Scholar, and Amazon author of the novel The Thread Between Us."
        keywords={[
          "Aditaya publications",
          "Aditaya Kumar Mishra publications",
          "Aditaya Kumar Mishra Editor-in-Chief",
          "JAISW Editor-in-Chief",
          "Aditaya Kumar Mishra ORCID",
          "0009-0004-9922-6946",
          "Aditaya Kumar Mishra JAISW",
          "Aditaya Kumar Mishra research paper",
          "Aditaya Kumar Mishra book",
          "Aditaya Kumar Mishra author",
          "The Thread Between Us Aditaya Kumar Mishra",
          "Browser-First E-mail Extraction Service",
          "Aditaya Kumar Mishra Amazon author",
          "Aditaya Kumar Mishra author page",
          "Aditaya Kumar Mishra Publynk",
          "Aditaya Mishra Google Scholar",
          "Aditaya Mishra ORCID",
        ]}
        jsonLd={publicationsJsonLd}
      />

      <section className="page-section text-slate-950 dark:text-white">
        <Reveal className="section-heading">
          <span className="eyebrow">Research, Editorial &amp; Writing</span>
          <h1 className="page-title">Aditaya Kumar Mishra: Editor-in-Chief, researcher, and author</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{scholarlyProfile.intro}</p>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div className="hero-signal spotlight" key={item.value} {...staggerCard(index)}>
                <Icon />
                <span>
                  <strong>{item.value}</strong>
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Academic details */}
        <section aria-labelledby="academic-details-heading" className="mt-14">
          <Reveal className="glass-card p-6 md:p-8">
            <h2 id="academic-details-heading" className="text-2xl font-black text-slate-950 dark:text-white">
              Academic details
            </h2>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {academicDetails.map((item) => {
                const Icon = item.icon;
                const external = item.href.startsWith("http");
                return (
                  <div
                    className="flex min-w-0 items-start gap-4 rounded-2xl border border-slate-200/60 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5"
                    key={item.label}
                  >
                    <span className="inline-grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-500/10 text-lg text-teal-700 dark:text-teal-300">
                      <Icon aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.label}</dt>
                      <dd className="mt-1 break-words text-base font-bold">
                        <a
                          className="text-slate-950 hover:text-teal-700 hover:underline dark:text-white dark:hover:text-teal-300"
                          href={item.href}
                          {...(external ? { target: "_blank", rel: item.me || item.label === "ORCID iD" || item.label === "Google Scholar ID" ? "me noopener" : "noopener" } : {})}
                          onClick={() => trackEvent("Scholarly", "Academic Detail Click", item.label)}
                        >
                          {item.value}
                        </a>
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </section>

        {/* Editorial board */}
        <section aria-labelledby="editorial-heading" className="mt-14">
          <Reveal className="relative overflow-hidden rounded-[2rem] border border-teal-200/70 bg-gradient-to-br from-teal-500 via-cyan-500 to-sky-600 bg-[length:200%_200%] p-8 text-white shadow-soft animate-gradient-shift lg:p-10">
            <span className="text-sm font-black uppercase tracking-[0.2em] text-white/80">Editorial Leadership</span>
            <h2 id="editorial-heading" className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
              {editorial.role}, {editorial.journal}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-white/90">{editorial.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {editorial.focus.map((item) => (
                <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-bold" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-7">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-slate-950 transition hover:-translate-y-0.5"
                href={editorial.url}
                target="_blank"
                rel="noopener"
                onClick={() => trackEvent("Scholarly", "Editorial Board Click", editorial.journalShort)}
              >
                View {editorial.journalShort} Editorial Board <FiExternalLink />
              </a>
            </div>
          </Reveal>
        </section>

        {/* Publications */}
        <section aria-labelledby="publications-heading" className="mt-16">
          <Reveal className="section-heading">
            <span className="eyebrow">Peer-reviewed Research</span>
            <h2 id="publications-heading">Published manuscripts</h2>
          </Reveal>
          <div className="grid gap-6">
            {publications.map((paper, index) => (
              <motion.article className="glass-card p-6 md:p-8" key={paper.title} {...staggerCard(index)}>
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">
                  Journal Article
                  <span aria-hidden="true">&middot;</span>
                  {paper.year}
                </span>
                <h3 className="mt-4 text-2xl font-black leading-snug text-slate-950 dark:text-white">{paper.title}</h3>
                <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {paper.authors} &middot; <em>{paper.journal}</em>, Vol. {paper.volume}, Issue {paper.issue}, pp. {paper.pages}
                </p>
                <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600 dark:text-slate-300">{paper.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {paper.topics.map((topic) => (
                    <span className="tag" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>
                <div className="mt-6">
                  <a
                    className="btn-secondary"
                    href={paper.url}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackEvent("Scholarly", "Publication Click", paper.title)}
                  >
                    View on Google Scholar <FiExternalLink />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Books */}
        <section aria-labelledby="books-heading" className="mt-16">
          <Reveal className="section-heading">
            <span className="eyebrow">Fiction</span>
            <h2 id="books-heading">Books by Aditaya Kumar Mishra</h2>
          </Reveal>
          {books.map((book, index) => (
            <motion.article
              className="glass-card grid gap-8 overflow-hidden p-6 md:grid-cols-[220px_1fr] md:p-8"
              key={book.title}
              {...staggerCard(index)}
            >
              <a
                className="group relative mx-auto block w-full max-w-[220px] self-start"
                href={book.url}
                target="_blank"
                rel="noopener"
                onClick={() => trackEvent("Scholarly", "Book Cover Click", book.title)}
              >
                <img
                  src={book.cover}
                  alt={book.coverAlt}
                  width="938"
                  height="1500"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[938/1500] w-full rounded-r-xl rounded-l-sm object-cover shadow-2xl ring-1 ring-black/10 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-glow"
                />
                <span className="pointer-events-none absolute inset-y-0 left-0 w-2 rounded-l-sm bg-gradient-to-r from-black/40 to-transparent" aria-hidden="true" />
              </a>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">
                  {book.format}
                  <span aria-hidden="true">&middot;</span>
                  {book.genre}
                </span>
                <h3 className="mt-4 text-3xl font-black leading-tight text-slate-950 dark:text-white">{book.title}</h3>
                <p className="mt-1 text-base font-bold text-teal-700 dark:text-teal-300">{book.subtitle}</p>
                <blockquote className="mt-5 flex gap-3 border-l-4 border-teal-500 pl-4 text-lg font-semibold italic text-slate-700 dark:text-slate-200">
                  <FiFeather className="mt-1 shrink-0 text-teal-500" aria-hidden="true" />
                  {book.tagline}
                </blockquote>
                <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">{book.summary}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    className="btn-primary"
                    href={book.url}
                    target="_blank"
                    rel="noopener"
                    onClick={() => trackEvent("Scholarly", "Book Click", book.title)}
                  >
                    Read on Amazon Kindle <FiExternalLink />
                  </a>
                  <a
                    className="btn-secondary"
                    href={profile.amazonAuthor}
                    target="_blank"
                    rel="me noopener"
                    onClick={() => trackEvent("Scholarly", "Amazon Author Click", book.title)}
                  >
                    Amazon Author Page <FiExternalLink />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        <Reveal className="mt-16 glass-card flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <h2 className="text-2xl font-black text-slate-950 dark:text-white">Full academic profile</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Follow new papers and citations on Google Scholar, or get in touch about reviewing, research, or collaboration.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              className="btn-primary"
              href={googleScholar}
              target="_blank"
              rel="noopener"
              onClick={() => trackEvent("Scholarly", "Google Scholar Click", "publications-cta")}
            >
              Google Scholar <FiExternalLink />
            </a>
            <Link className="btn-secondary" to="/contact">
              Contact <FiArrowRight />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export default Publications;
