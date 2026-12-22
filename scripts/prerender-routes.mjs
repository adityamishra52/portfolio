// Generates a static index.html per route inside dist/ so crawlers get the
// correct <title>, description, canonical, OG/Twitter tags, and JSON-LD in the
// raw HTML response instead of relying on client-side JS to patch them in.
// This is what fixes the GSC "Alternate page with proper canonical tag" issue:
// previously every route served the same shell whose static canonical always
// pointed at "/", so Google treated sub-pages as duplicates of the homepage.
//
// Titles, descriptions and keywords come from src/data (pageMeta.js, projects.js,
// services.js, articles.js), the same files the <SEO ...> props in src/pages use.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The data files are plain ES modules without imports. Loading them as data: URLs works on every
// Node version, although package.json does not declare "type": "module".
const loadData = (name) =>
  import(`data:text/javascript;charset=utf-8,${encodeURIComponent(readFileSync(path.join(__dirname, "..", "src", "data", name), "utf8"))}`);
const { articles, parseInline } = await loadData("articles.js");
const { projects } = await loadData("projects.js");
const { nextSteps, projectTypes } = await loadData("hireFlow.js");
const { pageMeta } = await loadData("pageMeta.js");
const { PRICE_NOTE, QUOTE_NOTE, formatPrice, getServiceBySlug, serviceListSchema, servicePath, serviceSchema, services, servicesPage } = await loadData("services.js");
const { education, experiences, navItems, professionalProfile, profile, seoKeywords, skills } = await loadData("portfolio.js");
const distDir = path.join(__dirname, "..", "dist");
const siteUrl = "https://aditaya-portfolio.vercel.app";
const authorName = "Aditaya Kumar Mishra";
const scholarUrl = "https://scholar.google.com/citations?hl=en&user=rSF1vJkAAAAJ";
const bookUrl = "https://www.amazon.in/dp/B0H4WSLB1D";
const editorialUrl = "https://www.jrnls.org/jaisw/editorial-board";
const scholarId = "rSF1vJkAAAAJ";
const orcidId = "0009-0004-9922-6946";
const orcidUrl = `https://orcid.org/${orcidId}`;
const academicEmail = "editor@jaisw.org";
// Official profiles of Aditaya Kumar Mishra (keep in sync with socialProfiles in src/data/portfolio.js).
const linkedinUrl = "https://www.linkedin.com/in/aditayakumarmishra";
const githubUrl = "https://github.com/adityamishra52";
const scholarProfileUrl = "https://scholar.google.com/citations?user=rSF1vJkAAAAJ";
const amazonAuthorUrl = "https://www.amazon.com/author/aditayakumarmishra";
const publynkUrl = "https://www.publynk.com/aditayakumarmishra";
const profileLinks = [
  { label: "LinkedIn", text: "Aditaya Kumar Mishra", url: linkedinUrl },
  { label: "GitHub", text: "adityamishra52", url: githubUrl },
  { label: "Google Scholar", text: "Aditaya Kumar Mishra", url: scholarProfileUrl },
  { label: "ORCID iD", text: "0009-0004-9922-6946", url: "https://orcid.org/0009-0004-9922-6946" },
  { label: "Amazon Author Page", text: "Aditaya Kumar Mishra", url: amazonAuthorUrl },
  { label: "Publynk", text: "Aditaya Kumar Mishra", url: publynkUrl },
];
const sameAsProfiles = [
  linkedinUrl,
  githubUrl,
  scholarProfileUrl,
  "https://scholar.google.com/citations?hl=en&user=rSF1vJkAAAAJ",
  "https://orcid.org/0009-0004-9922-6946",
  amazonAuthorUrl,
  publynkUrl,
  "https://www.amazon.in/dp/B0H4WSLB1D",
  `${siteUrl}/`,
];
const jobTitles = ["Full Stack Developer", "Web Developer", "Full Stack Web Developer", "MERN Stack Developer"];
// The person this site is about, as the main entity of the home and about pages (ProfilePage).
const personEntity = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: authorName,
  givenName: "Aditaya",
  additionalName: "Kumar",
  familyName: "Mishra",
  alternateName: profile.aliases,
  jobTitle: jobTitles,
  description: `${authorName} is a Web Developer and Full Stack Developer (MERN) in Bangalore, India, Editor-in-Chief of the Journal of AI, Software & Web Technologies, and an Amazon author.`,
  url: `${siteUrl}/`,
  image: {
    "@type": "ImageObject",
    "@id": `${siteUrl}/#photo`,
    url: `${siteUrl}/aditaya-kumar-mishra.jpg`,
    contentUrl: `${siteUrl}/aditaya-kumar-mishra.jpg`,
    width: 512,
    height: 512,
    caption: "Aditaya Kumar Mishra, Web Developer and Full Stack Developer",
  },
  sameAs: sameAsProfiles,
};

const paperTitle =
  "Building a Browser-First E-mail Extraction Service: Lessons from Parsing, Authentication, and Launch Defects";

const projectRoutes = projects.map((project) => ({
  path: `/projects/${project.slug}`,
  title: project.metaTitle,
  h1: project.title,
  description: project.metaDescription,
  keywords: [project.title, project.category, ...project.tech],
  image: project.preview,
  imageAlt: project.previewAlt,
  schemaType: "WebPage",
}));

const serviceRoutes = services.map((service) => ({
  path: servicePath(service),
  title: service.metaTitle,
  h1: service.title,
  description: service.metaDescription,
  keywords: service.keywords,
  breadcrumbLabel: service.name,
  schemaType: "WebPage",
  extraSchema: [serviceSchema(service, siteUrl)],
}));

const routes = [
  {
    path: "/",
    ...pageMeta["/"],
    h1: authorName,
    schemaType: ["WebPage", "ProfilePage"],
    mainEntity: personEntity,
  },
  {
    path: "/about",
    ...pageMeta["/about"],
    schemaType: ["AboutPage", "ProfilePage"],
    mainEntity: personEntity,
    noscriptBody: `
        <h2>Who is Aditaya Kumar Mishra?</h2>
        <p>Aditaya Kumar Mishra (A. Mishra on research papers; GitHub: adityamishra52) is a Web Developer and Full Stack Developer (MERN: MongoDB, Express.js, React, Node.js) from Bangalore, Karnataka, India. Website Testing &amp; SEO Executive at Manuscript Technomedia LLP, B.Tech in Computer Science &amp; Engineering from Jharkhand University of Technology, Editor-in-Chief of the Journal of AI, Software &amp; Web Technologies (JAISW), and author of the novel The Thread Between Us.</p>`,
  },
  {
    path: "/skills",
    ...pageMeta["/skills"],
    schemaType: "WebPage",
  },
  {
    path: "/projects",
    ...pageMeta["/projects"],
    schemaType: "WebPage",
  },
  ...projectRoutes,
  {
    path: "/gallery",
    ...pageMeta["/gallery"],
    schemaType: "WebPage",
  },
  {
    path: "/experience",
    ...pageMeta["/experience"],
    schemaType: "WebPage",
  },
  {
    path: "/education",
    ...pageMeta["/education"],
    schemaType: "WebPage",
  },
  {
    path: "/publications",
    ...pageMeta["/publications"],
    schemaType: "CollectionPage",
    extraSchema: [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: authorName,
        sameAs: sameAsProfiles,
        jobTitle: jobTitles,
        identifier: [
          { "@type": "PropertyValue", propertyID: "ORCID", value: orcidId, url: orcidUrl },
          { "@type": "PropertyValue", propertyID: "Google Scholar", value: scholarId, url: scholarUrl },
        ],
        hasOccupation: [
          { "@type": "Occupation", name: "Editor-in-Chief, Journal of AI, Software & Web Technologies", occupationalCategory: "Editor-in-Chief" },
          { "@type": "Occupation", name: "Author" },
          { "@type": "Occupation", name: "Researcher" },
        ],
        memberOf: {
          "@type": "OrganizationRole",
          roleName: "Editor-in-Chief",
          memberOf: {
            "@type": "Periodical",
            name: "Journal of AI, Software & Web Technologies",
            alternateName: "JAISW",
            url: editorialUrl,
            editor: { "@id": `${siteUrl}/#person` },
            email: academicEmail,
          },
        },
      },
      {
        "@type": "ScholarlyArticle",
        headline: paperTitle,
        name: paperTitle,
        author: { "@id": `${siteUrl}/#person` },
        datePublished: "2026",
        pagination: "3-12",
        url: scholarUrl,
        isPartOf: {
          "@type": "PublicationIssue",
          issueNumber: "1",
          isPartOf: {
            "@type": "PublicationVolume",
            volumeNumber: "1",
            isPartOf: { "@type": "Periodical", name: "Journal of AI, Software & Web Technologies" },
          },
        },
      },
      {
        "@type": "Book",
        name: "The Thread Between Us: The Loomlight Trilogy, Book One",
        author: { "@id": `${siteUrl}/#person` },
        bookFormat: "https://schema.org/EBook",
        genre: "Contemporary Fiction",
        inLanguage: "en",
        url: bookUrl,
        image: `${siteUrl}/books/the-thread-between-us-cover.webp`,
        isPartOf: { "@type": "BookSeries", name: "The Loomlight Trilogy" },
        position: 1,
      },
    ],
    // Real content for crawlers that do not run JavaScript.
    noscriptBody: `
        <h2>Academic details</h2>
        <ul>
          <li>Position: Editor-in-Chief, Journal of AI, Software &amp; Web Technologies (JAISW)</li>
          <li>ORCID iD: <a href="${orcidUrl}">${orcidId}</a></li>
          <li>Google Scholar ID: <a href="${scholarUrl.replace(/&/g, "&amp;")}">${scholarId}</a></li>
          <li>Academic email: <a href="mailto:${academicEmail}">${academicEmail}</a></li>
          <li>Amazon Author Page: <a rel="me" href="${amazonAuthorUrl}">amazon.com/author/aditayakumarmishra</a></li>
          <li>Publynk: <a rel="me" href="${publynkUrl}">publynk.com/aditayakumarmishra</a></li>
        </ul>
        <h2>Editor-in-Chief, Journal of AI, Software &amp; Web Technologies (JAISW)</h2>
        <p>Aditaya Kumar Mishra is Editor-in-Chief of the Journal of AI, Software &amp; Web Technologies, an international, peer-reviewed, open access journal on artificial intelligence, software engineering, and web technologies. <a href="${editorialUrl}">View the JAISW editorial board</a>.</p>
        <h2>Published manuscripts</h2>
        <p>${paperTitle}. A. Mishra. Journal of AI, Software &amp; Web Technologies, 1(1), 3-12, 2026. <a href="${scholarUrl.replace(/&/g, "&amp;")}">Google Scholar profile</a>.</p>
        <h2>Books</h2>
        <p><img src="/books/the-thread-between-us-cover.webp" alt="The Thread Between Us book cover by Aditaya Kumar Mishra" width="188" height="300" /></p>
        <p>The Thread Between Us: The Loomlight Trilogy, Book One (Kindle Edition, Contemporary Fiction). <a href="${bookUrl}">Read on Amazon Kindle</a>.</p>`,
  },
  {
    path: "/contact",
    ...pageMeta["/contact"],
    schemaType: "ContactPage",
  },
  {
    path: "/hire-me",
    ...pageMeta["/hire-me"],
    h1: "Tell me what you want to build",
    schemaType: "WebPage",
  },
];

routes.push(
  {
    path: "/services",
    ...pageMeta["/services"],
    h1: servicesPage.title,
    schemaType: "WebPage",
    extraSchema: [serviceListSchema(siteUrl)],
  },
  ...serviceRoutes,
  {
    path: "/articles",
    ...pageMeta["/articles"],
    schemaType: "CollectionPage",
  },
  ...articles.map((article) => ({
    path: `/articles/${article.slug}`,
    title: article.title,
    description: article.description,
    keywords: article.topics,
    image: article.image,
    imageAlt: `${article.title}, by ${authorName}`,
    ogType: "article",
    schemaType: "WebPage",
    extraSchema: [
      {
        "@type": "BlogPosting",
        "@id": `${siteUrl}/articles/${article.slug}#article`,
        headline: article.title,
        description: article.description,
        image: `${siteUrl}${article.image}`,
        datePublished: article.date,
        dateModified: article.date,
        url: `${siteUrl}/articles/${article.slug}`,
        mainEntityOfPage: { "@id": `${siteUrl}/articles/${article.slug}#webpage` },
        author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: authorName, url: `${siteUrl}/about` },
        keywords: article.topics.join(", "),
        inLanguage: "en-IN",
      },
    ],
  }))
);

const absoluteUrl = (value = "/") => {
  if (!value) return `${siteUrl}/`;
  if (value.startsWith("http")) return value;
  return `${siteUrl}${value.startsWith("/") ? value : `/${value}`}`;
};

const routeLabel = (segment) =>
  segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const buildBreadcrumb = (routePath, url, label) => {
  const segments = routePath === "/" ? [] : routePath.split("/").filter(Boolean);
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    ...segments.map((segment, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name: label && index === segments.length - 1 ? label : routeLabel(segment),
      item: `${siteUrl}/${segments.slice(0, index + 1).join("/")}`,
    })),
  ];

  return { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: items };
};

const escapeAttr = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const escapeHtml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// The text each page shows, as plain HTML for crawlers that do not run JavaScript. It comes from the
// same data files as the React pages, so it always says what visitors see.
const inlineHtml = (text) =>
  parseInline(text)
    .map((part) => {
      if (part.type === "code") return `<code>${escapeHtml(part.text)}</code>`;
      if (part.type === "link") return `<a href="${escapeAttr(part.href)}">${escapeHtml(part.text)}</a>`;
      return escapeHtml(part.text);
    })
    .join("");
const listHtml = (items = [], tag = "ul") => `<${tag}>${items.map((item) => `<li>${inlineHtml(item)}</li>`).join("")}</${tag}>`;
const blockHtml = (block) => {
  if (block.type === "h2") return `<h2>${escapeHtml(block.text)}</h2>`;
  if (block.type === "code") return `<pre><code>${escapeHtml(block.text)}</code></pre>`;
  if (block.type === "ul" || block.type === "ol") return listHtml(block.items, block.type);
  return `<p>${inlineHtml(block.text)}</p>`;
};
const linkList = (items) =>
  `<ul>${items.map((item) => `<li><a href="${item.href}">${escapeHtml(item.title)}</a>: ${escapeHtml(item.description)}</li>`).join("")}</ul>`;
const projectList = linkList(projects.map((item) => ({ href: `/projects/${item.slug}`, title: item.title, description: item.description })));
const articleList = linkList(articles.map((item) => ({ href: `/articles/${item.slug}`, title: item.title, description: item.description })));
const experienceHtml = experiences
  .map((job) => `<h2>${escapeHtml(job.title)}, ${escapeHtml(job.company)}</h2><p>${escapeHtml(job.duration)}</p>${listHtml(job.responsibilities)}`)
  .join("");
const section = (title, items) => (items?.length ? `<h2>${title}</h2>${listHtml(items)}` : "");

const nextStepsHtml = listHtml(
  nextSteps.map((item) => `${item.title}. ${item.text}`),
  "ol"
);
const quoteLink = `<p><a href="/hire-me">Get a free quote</a></p>`;
const priceText = (service) => (service.startingPrice ? `${formatPrice(service)}: ${service.priceCovers}` : "");
const serviceList = linkList(services.map((item) => ({ href: servicePath(item), title: item.name, description: item.card })));
const proofHtml = (item) => {
  const project = projects.find((entry) => entry.slug === item.project);
  return `<li><a href="${project ? `/projects/${project.slug}` : item.href}">${escapeHtml(item.title || project.title)}</a>: ${escapeHtml(item.text)}</li>`;
};
const serviceHtml = (service) =>
  [
    `<p>${escapeHtml(service.summary)}</p>`,
    ...service.intro.map((text) => `<p>${escapeHtml(text)}</p>`),
    `<h2>Price</h2>${service.startingPrice ? `<p>${escapeHtml(priceText(service))}</p>` : ""}${service.timeline ? `<p>Usual timeline: ${escapeHtml(service.timeline)}</p>` : ""}<p>${escapeHtml(service.startingPrice ? PRICE_NOTE : QUOTE_NOTE)}</p>${quoteLink}`,
    section(service.includesTitle, service.includes.map((item) => `${item.title}: ${item.text}`)),
    `<h2>${escapeHtml(service.extra.title)}</h2><p>${escapeHtml(service.extra.text)}</p>${listHtml(service.extra.items)}`,
    `<h2>${escapeHtml(service.proofTitle)}</h2><p>My own work, not client projects.</p><ul>${service.proof.map(proofHtml).join("")}</ul>`,
    `<h2>How the work starts</h2>${nextStepsHtml}`,
    `<h2>Common questions</h2>${service.faqs.map((faq) => `<h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p>`).join("")}`,
    `<h2>Other services</h2>${serviceList}`,
  ].join("\n        ");

const pageText = {
  "/": `<p>I build websites, online stores and custom software for businesses.</p><p>${escapeHtml(profile.intro)}</p>${quoteLink}<h2>What I can build for your business</h2>${serviceList}<h2>Projects</h2>${projectList}<h2>Articles</h2>${articleList}`,
  "/about": `<h2>Professional timeline</h2>${professionalProfile.timeline
    .map((item) => `<p>${escapeHtml(`${item.period}: ${item.title}, ${item.company}. ${item.detail}`)}</p>`)
    .join("")}`,
  "/skills": skills.map((group) => `<h2>${escapeHtml(group.group)}</h2><p>${escapeHtml(group.summary)}</p>${listHtml(group.items)}`).join(""),
  "/projects": projectList,
  "/experience": experienceHtml,
  "/education": education.map((item) => `<h2>${escapeHtml(item.degree)}</h2><p>${escapeHtml(item.school)}, ${escapeHtml(item.detail)}</p>`).join(""),
  "/articles": articleList,
  "/hire-me": `<h2>What I build</h2>${listHtml(projectTypes.map((type) => `${type.label}: ${type.hint}`))}<h2>What happens after you send it</h2>${nextStepsHtml}`,
  "/services": `<p>${escapeHtml(servicesPage.summary)}</p><h2>Services</h2>${linkList(
    services.map((item) => ({ href: servicePath(item), title: item.name, description: [item.card, priceText(item)].filter(Boolean).join(" ") }))
  )}<p>${escapeHtml(services.some((item) => item.startingPrice) ? PRICE_NOTE : QUOTE_NOTE)}</p><h2>${escapeHtml(servicesPage.chooserTitle)}</h2>${linkList(
    servicesPage.chooser.map((item) => ({ href: `/services/${item.slug}`, title: getServiceBySlug(item.slug).name, description: item.need }))
  )}<h2>How it works, whichever you choose</h2>${nextStepsHtml}${quoteLink}`,
  ...Object.fromEntries(services.map((item) => [servicePath(item), serviceHtml(item)])),
  ...Object.fromEntries(articles.map((article) => [`/articles/${article.slug}`, article.blocks.map(blockHtml).join("\n        ")])),
  ...Object.fromEntries(
    projects.map((item) => [
      `/projects/${item.slug}`,
      `<p>${escapeHtml(item.summary || "")}</p>${section("Highlights", item.highlights)}${section("Features", item.features)}${section("Challenges", item.challenges)}${section("Solutions", item.solutions)}${section("Results", item.results)}${section("Technology", item.tech)}`,
    ])
  ),
};
const siteLinks = [...navItems, { label: "Project gallery", to: "/gallery" }, { label: "Hire me", to: "/hire-me" }]
  .map((item) => `<a href="${item.to}">${escapeHtml(item.label)}</a>`)
  .join(" | ");

const setMetaContent = (html, attr, value, matchValue) => {
  const tagRegex = new RegExp(`<meta[^>]*${attr}="${matchValue}"[\\s\\S]*?/?>`, "i");
  return html.replace(tagRegex, (tag) => tag.replace(/content="[^"]*"/, `content="${escapeAttr(value)}"`));
};

const setLinkHref = (html, rel, value) => {
  const tagRegex = new RegExp(`<link[^>]*rel="${rel}"[^>]*/?>`, "i");
  return html.replace(tagRegex, (tag) => tag.replace(/href="[^"]*"/, `href="${escapeAttr(value)}"`));
};

// rel="alternate" tags need the hreflang value matched too, since href sits
// between rel and hreflang in attribute order and a plain rel-based match
// would clobber both language-alternate tags with the same href.
const setAlternateHref = (html, hreflangValue, value) => {
  const tagRegex = new RegExp(`<link(?=[^>]*rel="alternate")(?=[^>]*hreflang="${hreflangValue}")[^>]*/?>`, "i");
  return html.replace(tagRegex, (tag) => tag.replace(/href="[^"]*"/, `href="${escapeAttr(value)}"`));
};

function renderRouteHtml(baseHtml, route) {
  const url = absoluteUrl(route.path);
  const fullTitle = route.fullTitle || `${route.title} | ${authorName}`;
  const keywordText = [...new Set([...seoKeywords, ...(route.keywords || [])])].join(", ");
  // Link previews cannot show SVG, so a page that only has the placeholder uses the share card.
  const imageUrl = absoluteUrl(!route.image || route.image.endsWith(".svg") ? "/share-card.jpg" : route.image);
  const imageAlt = route.imageAlt || `${authorName}, Web Developer and Full Stack Developer`;
  const profileList = profileLinks
    .map((item) => `<li>${escapeHtml(item.label)}: <a rel="me" href="${escapeAttr(item.url)}">${escapeHtml(item.text)}</a></li>`)
    .join("\n          ");

  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`);
  html = setMetaContent(html, "name", route.description, "description");
  html = setMetaContent(html, "name", keywordText, "keywords");
  html = setMetaContent(html, "property", fullTitle, "og:title");
  html = setMetaContent(html, "property", route.description, "og:description");
  html = setMetaContent(html, "property", url, "og:url");
  html = setMetaContent(html, "property", imageUrl, "og:image");
  html = setMetaContent(html, "property", imageUrl, "og:image:secure_url");
  html = setMetaContent(html, "property", /\.jpe?g$/i.test(imageUrl) ? "image/jpeg" : "image/png", "og:image:type");
  html = setMetaContent(html, "property", route.ogType || "website", "og:type");
  html = setMetaContent(html, "property", imageAlt, "og:image:alt");
  html = setMetaContent(html, "name", fullTitle, "twitter:title");
  html = setMetaContent(html, "name", route.description, "twitter:description");
  html = setMetaContent(html, "name", imageUrl, "twitter:image");
  html = setMetaContent(html, "name", imageAlt, "twitter:image:alt");

  html = setLinkHref(html, "canonical", url);
  html = setAlternateHref(html, "en-in", url);
  html = setAlternateHref(html, "x-default", url);

  // The homepage hero image preload is dead weight on every other route -
  // each route either has no matching LCP image or (for project pages) a
  // different one, so keep this preload scoped to "/" only.
  if (route.path !== "/") {
    html = html.replace(/\s*<link rel="preload" as="image" href="\/hero-desk\.webp" type="image\/webp" fetchpriority="high" \/>\n?/, "\n");
  }

  // Project pages: start downloading the main screenshot (its WebP copy, which the page shows)
  // while the app's JavaScript is still loading.
  if (route.path.startsWith("/projects/") && /^\/projects\/.+\.(png|jpe?g)$/i.test(route.image || "")) {
    const preview = route.image.replace(/\.(png|jpe?g)$/i, ".webp");
    html = html.replace("</head>", `  <link rel="preload" as="image" href="${preview}" type="image/webp" fetchpriority="high" />\n  </head>`);
  }

  const routeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": route.schemaType || "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: fullTitle,
        headline: fullTitle,
        description: route.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        author: { "@id": `${siteUrl}/#person` },
        creator: { "@id": `${siteUrl}/#person` },
        primaryImageOfPage: { "@type": "ImageObject", url: imageUrl },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        keywords: keywordText,
        inLanguage: "en-IN",
        ...(route.mainEntity ? { mainEntity: route.mainEntity } : {}),
      },
      buildBreadcrumb(route.path, url, route.breadcrumbLabel),
      ...(route.extraSchema || []),
    ],
  };

  const jsonLdScript = `<script type="application/ld+json" id="route-json-ld">${JSON.stringify(routeSchema)}</script>`;
  html = html.replace("</head>", `  ${jsonLdScript}\n  </head>`);

  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <main>
        <h1>${escapeHtml(route.h1 || route.title || fullTitle)}</h1>
        <p>${escapeHtml(route.description)}</p>${route.noscriptBody || ""}
        ${pageText[route.path] || ""}
        <p><img src="/aditaya-kumar-mishra.jpg" alt="Aditaya Kumar Mishra, Web Developer and Full Stack Developer" width="512" height="512" /></p>
        <h2>Official profiles of Aditaya Kumar Mishra, Web Developer and Full Stack Developer</h2>
        <ul>
          ${profileList}
        </ul>
        <nav>${siteLinks}</nav>
        <p><a href="/">Back to the Aditaya Kumar Mishra portfolio home page</a></p>
      </main>
    </noscript>`
  );

  return html;
}

function writeRoute(baseHtml, route) {
  const html = renderRouteHtml(baseHtml, route);
  if (route.path === "/") {
    writeFileSync(path.join(distDir, "index.html"), html);
    return;
  }
  const outDir = path.join(distDir, ...route.path.split("/").filter(Boolean));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(path.join(outDir, "index.html"), html);
}

const baseHtml = readFileSync(path.join(distDir, "index.html"), "utf8");
for (const route of routes) {
  writeRoute(baseHtml, route);
}

console.log(`Prerendered ${routes.length} routes with route-specific canonical/meta tags into dist/.`);
