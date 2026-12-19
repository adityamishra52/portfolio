import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import SEO from "../components/SEO";
import { articles, readingMinutes } from "../data/articles";
import { trackEvent } from "../lib/analytics";

export const formatDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Articles() {
  return (
    <>
      <SEO
        title="Articles on Web Development and SEO"
        path="/articles"
        description="Practical articles by Aditaya Kumar Mishra, Web Developer and Full Stack Developer, on React, Vite, technical SEO and getting found online."
        keywords={["Aditaya Kumar Mishra articles", "Aditaya Kumar Mishra blog", "React SEO", "Vite SEO", "technical SEO"]}
      />
      <section className="page-section">
        <div className="section-heading">
          <span className="eyebrow">Articles</span>
          <h1 className="page-title">Notes on web development and SEO</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            What I learned building this portfolio, with code you can copy.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {articles.map((article) => (
            <article className="glass-card flex h-full flex-col overflow-hidden" key={article.slug}>
              <img
                src={article.image}
                alt=""
                width="1200"
                height="630"
                loading="lazy"
                decoding="async"
                className="aspect-[1200/630] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  <time dateTime={article.date}>{formatDate(article.date)}</time>, {readingMinutes(article)} min read
                </p>
                <h2 className="mt-3 text-2xl font-black leading-snug text-slate-950 dark:text-white">
                  <Link className="hover:text-teal-700 dark:hover:text-teal-300" to={`/articles/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 leading-7 text-slate-600 dark:text-slate-300">{article.description}</p>
                <div className="mt-6">
                  <Link
                    className="btn-secondary"
                    to={`/articles/${article.slug}`}
                    aria-label={`Read: ${article.title}`}
                    onClick={() => trackEvent("Articles", "Article Click", article.slug)}
                  >
                    Read article <FiArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Articles;
