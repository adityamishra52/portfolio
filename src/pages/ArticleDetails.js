import { Link, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import SEO from "../components/SEO";
import ShareButtons from "../components/ShareButtons";
import { articles, getArticleBySlug, parseInline, readingMinutes } from "../data/articles";
import { profile, siteUrl } from "../data/portfolio";
import { formatDate } from "./Articles";
import NotFound from "./NotFound";

const linkClass = "font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300";

function Inline({ text }) {
  return parseInline(text).map((part, index) => {
    if (part.type === "code") {
      return (
        <code className="rounded bg-slate-500/15 px-1.5 py-0.5 font-mono text-[0.9em]" key={index}>
          {part.text}
        </code>
      );
    }
    if (part.type === "link") {
      return part.href.startsWith("/") ? (
        <Link className={linkClass} to={part.href} key={index}>
          {part.text}
        </Link>
      ) : (
        <a className={linkClass} href={part.href} target="_blank" rel="noopener noreferrer" key={index}>
          {part.text}
        </a>
      );
    }
    return <span key={index}>{part.text}</span>;
  });
}

function Block({ block }) {
  if (block.type === "h2") {
    return <h2 className="pt-4 text-2xl font-black leading-snug text-slate-950 dark:text-white">{block.text}</h2>;
  }
  if (block.type === "code") {
    return (
      <pre
        className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-950 p-5 font-mono text-sm leading-6 text-slate-100"
        tabIndex={0}
      >
        <code>{block.text}</code>
      </pre>
    );
  }
  if (block.type === "ul" || block.type === "ol") {
    const List = block.type;
    return (
      <List className={`space-y-2 pl-6 ${block.type === "ul" ? "list-disc" : "list-decimal"} marker:text-teal-500`}>
        {block.items.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </List>
    );
  }
  return (
    <p>
      <Inline text={block.text} />
    </p>
  );
}

function ArticleDetails() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) return <NotFound />;

  const url = `${siteUrl}/articles/${article.slug}`;
  const others = articles.filter((item) => item.slug !== article.slug);

  return (
    <>
      <SEO
        title={article.title}
        path={`/articles/${article.slug}`}
        description={article.description}
        keywords={article.topics}
        image={article.image}
        imageAlt={`${article.title}, by ${profile.name}`}
        type="article"
        jsonLd={{
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: article.title,
          description: article.description,
          image: `${siteUrl}${article.image}`,
          datePublished: article.date,
          dateModified: article.date,
          url,
          mainEntityOfPage: { "@id": `${url}#webpage` },
          author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name, url: `${siteUrl}/about` },
          keywords: article.topics.join(", "),
          inLanguage: "en-IN",
        }}
      />
      <section className="page-section">
        <article className="mx-auto max-w-3xl">
          <Link
            className="-ml-3 mb-8 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-black text-teal-700 transition hover:bg-teal-500/10 dark:text-teal-300"
            to="/articles"
          >
            <FiArrowLeft aria-hidden="true" /> All articles
          </Link>
          <h1 className="text-balance text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl">{article.title}</h1>
          <div className="mt-6 flex items-center gap-3">
            <img
              src="/aditaya-kumar-mishra.jpg"
              alt={`${profile.name}, Web Developer and Full Stack Developer`}
              width="48"
              height="48"
              className="h-12 w-12 rounded-full object-cover"
            />
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
              <Link className="font-black text-slate-950 hover:underline dark:text-white" to="/about">
                {profile.name}
              </Link>
              <br />
              <time dateTime={article.date}>{formatDate(article.date)}</time>, {readingMinutes(article)} min read
            </p>
          </div>

          <div className="mt-10 space-y-6 text-lg leading-8 text-slate-700 dark:text-slate-300">
            {article.blocks.map((block, index) => (
              <Block block={block} key={index} />
            ))}
          </div>

          <ShareButtons className="mt-12 border-t border-slate-200/60 pt-8 dark:border-white/10" url={url} title={article.title} />

          {others.length > 0 && (
            <nav className="mt-10" aria-label="More articles">
              <h2 className="text-xl font-black text-slate-950 dark:text-white">More articles</h2>
              <ul className="mt-3 space-y-2">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link className={linkClass} to={`/articles/${item.slug}`}>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </article>
      </section>
    </>
  );
}

export default ArticleDetails;
