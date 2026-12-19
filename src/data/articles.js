// Articles on /articles. Used by the React pages and by scripts/prerender-routes.mjs, so keep this
// file free of imports and JSX. After adding one: add its card in scripts/generate_share_cards.py
// and its address in public/sitemap.xml.
//
// Block types: p, h2, ul, ol, code. Text can use `code` and [link text](address).
export const articles = [
  {
    slug: "make-google-recognise-your-name",
    title: "How to get Google to recognise your name",
    description:
      "A checklist for developers whose name is common or often misspelled: one home page, plain facts, profiles that link both ways, and Person structured data.",
    date: "2026-12-19",
    image: "/articles/make-google-recognise-your-name.jpg",
    topics: ["SEO", "Structured data", "Personal branding"],
    blocks: [
      {
        type: "p",
        text: "My first name is spelled Aditaya. Search tools tend to read it as Aditya, a far more common name, and show other people instead. If you share your name with someone, or it keeps getting \"corrected\", you have the same problem.",
      },
      {
        type: "p",
        text: "You can't fix this with more keywords. A search engine has to work out that your website, your GitHub and your LinkedIn all belong to one person. Here is how I set that up on this site.",
      },
      { type: "h2", text: "1. Choose one page as your home" },
      {
        type: "p",
        text: "Pick a single address that represents you, ideally your own website, and use it everywhere. Put your full name in the page title and in the main heading, spelled the same way each time.",
      },
      { type: "h2", text: "2. Say who you are in plain text" },
      {
        type: "p",
        text: "Write two or three sentences a stranger could quote: your name, what you do, where you are and what you have made. Mine are on the [About page](/about) under \"Who is Aditaya Kumar Mishra?\". Keep this as text on the page, not as words inside an image.",
      },
      { type: "h2", text: "3. Link your profiles in both directions" },
      {
        type: "p",
        text: "Linking from your site to your profiles is only a claim. When each profile links back to your site, the claim is confirmed. These places all have a field for a website:",
      },
      {
        type: "ul",
        items: [
          "GitHub: the Website field on your profile, and your profile README",
          "LinkedIn: Contact info, and the Featured section",
          "Google Scholar: the Homepage field",
          "ORCID: Websites and social links",
        ],
      },
      {
        type: "p",
        text: "Use the same name and the same photo on all of them. On your own site, add `rel=\"me\"` to those links to say that the page on the other end is also you.",
      },
      { type: "h2", text: "4. Add Person structured data" },
      {
        type: "p",
        text: "Structured data repeats those facts in a form machines can read without guessing. `sameAs` is the important part: it lists the other addresses that are about the same person.",
      },
      {
        type: "code",
        text: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@type": "Person",
    "name": "Your Full Name",
    "alternateName": ["A spelling people also use"],
    "jobTitle": "Full Stack Developer",
    "url": "https://your-site.com/",
    "image": "https://your-site.com/your-full-name.jpg",
    "sameAs": [
      "https://github.com/your-username",
      "https://www.linkedin.com/in/your-username"
    ]
  }
}
</script>`,
      },
      {
        type: "p",
        text: "Check it with Google's [Rich Results Test](https://search.google.com/test/rich-results) before you move on. One missing comma makes the whole block unreadable.",
      },
      { type: "h2", text: "5. Ask to be indexed" },
      {
        type: "p",
        text: "Add your site to [Google Search Console](https://search.google.com/search-console), submit your sitemap, and request indexing for your home page and About page. Then do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters), which can import your site from Search Console.",
      },
      { type: "h2", text: "What won't help" },
      {
        type: "ul",
        items: [
          "The keywords meta tag. Google ignores it. This site still has one, and it does nothing for my Google ranking.",
          "Repeating your name in every sentence. It reads badly, and it can count as keyword stuffing.",
          "Buying links. It breaks Google's spam policies and can get your pages demoted.",
        ],
      },
      { type: "h2", text: "How to tell if it's working" },
      {
        type: "p",
        text: "Search for your full name in quotation marks once a week. In Search Console, open Performance and look for your name under Queries. Expect weeks, not days: your profiles have to be crawled again before the links between them count.",
      },
    ],
  },
  {
    slug: "react-vite-seo-prerender-meta-tags",
    title: "Why Google treats every page of your React app as the homepage",
    description:
      "A React and Vite single-page app sends the same HTML for every address, so canonical tags and link previews go wrong. A short post-build script fixes it without moving to a server-rendered framework.",
    date: "2026-12-19",
    image: "/articles/react-vite-seo-prerender-meta-tags.jpg",
    topics: ["React", "Vite", "Technical SEO"],
    blocks: [
      {
        type: "p",
        text: "Google Search Console told me that pages on this portfolio were an \"Alternate page with proper canonical tag\". It sounds harmless. It meant Google saw my About and Projects pages as copies of the homepage, and left them out of search.",
      },
      { type: "h2", text: "The cause" },
      {
        type: "p",
        text: "A React app built with Vite has one HTML file. The server sends that same file for `/`, `/about` and `/projects`, and JavaScript changes the title and tags afterwards. So the first thing a crawler receives for every address is the homepage's title and, worse, the homepage's canonical tag:",
      },
      { type: "code", text: `<link rel="canonical" href="https://example.com/" />` },
      {
        type: "p",
        text: "That line says \"the real version of this page is the homepage\". Link previews break too, because the crawlers behind them usually don't run JavaScript. Every page you share shows the homepage's title and picture.",
      },
      { type: "h2", text: "Check whether you have it" },
      { type: "p", text: "Ask for an inner page without running any JavaScript:" },
      { type: "code", text: `curl -s https://example.com/about | grep -E "<title>|canonical"` },
      { type: "p", text: "If you see your homepage's title and address, you have the problem." },
      { type: "h2", text: "The fix: one HTML file per page" },
      {
        type: "p",
        text: "You don't need to move to a server-rendered framework for this. After the build, copy the HTML file once for each page and write the right tags into each copy:",
      },
      {
        type: "code",
        text: `// scripts/prerender.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const site = "https://example.com";
const shell = readFileSync("dist/index.html", "utf8");

// Write & as &amp; and " as &quot; in these values.
const routes = [
  { path: "/about", title: "About | Example", description: "Who we are." },
  { path: "/projects", title: "Projects | Example", description: "What we built." },
];

const fill = (html, pattern, value) =>
  html.replace(pattern, (match, start) => start + value);

for (const route of routes) {
  let html = shell;
  html = fill(html, /(<title>)[^<]*/, route.title);
  html = fill(html, /(<meta name="description" content=")[^"]*/, route.description);
  html = fill(html, /(<link rel="canonical" href=")[^"]*/, site + route.path);

  mkdirSync("dist" + route.path, { recursive: true });
  writeFileSync("dist" + route.path + "/index.html", html);
}`,
      },
      { type: "p", text: "Run it as part of the build in `package.json`:" },
      { type: "code", text: `"build": "vite build && node scripts/prerender.mjs"` },
      {
        type: "p",
        text: "Do the same for the `og:title`, `og:description`, `og:url` and `og:image` tags, and shared links get the right preview as well. React still takes over in the browser exactly as before.",
      },
      { type: "h2", text: "Fix your 404s at the same time" },
      {
        type: "p",
        text: "Most single-page apps send every unknown address to `index.html` with a 200 status. A mistyped link then looks like one more copy of the homepage. Once each page has its own file, you can drop that catch-all rule and let the host return a real 404. On Vercel, add a `404.html` file and keep rewrites only for pages you did not generate:",
      },
      {
        type: "code",
        text: `{
  "rewrites": [
    { "source": "/dashboard", "destination": "/index.html" }
  ]
}`,
      },
      { type: "h2", text: "When this isn't enough" },
      {
        type: "p",
        text: "This works when you know your pages at build time: portfolios, documentation, small company sites. If pages come from a database and change all day, such as a shop with thousands of products, use a framework that renders on the server.",
      },
    ],
  },
];

export const getArticleBySlug = (slug) => articles.find((article) => article.slug === slug);

// Splits text into plain, `code` and [link](address) parts.
export const parseInline = (text) =>
  text
    .split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/)
    .filter(Boolean)
    .map((part) => {
      if (part.startsWith("`")) return { type: "code", text: part.slice(1, -1) };
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      return link ? { type: "link", text: link[1], href: link[2] } : { type: "text", text: part };
    });

export const readingMinutes = (article) => {
  const words = article.blocks.map((block) => block.text || block.items.join(" ")).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
