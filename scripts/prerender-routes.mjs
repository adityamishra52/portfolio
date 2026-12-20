// Generates a static index.html per route inside dist/ so crawlers get the
// correct <title>, description, canonical, OG/Twitter tags, and JSON-LD in the
// raw HTML response instead of relying on client-side JS to patch them in.
// This is what fixes the GSC "Alternate page with proper canonical tag" issue:
// previously every route served the same shell whose static canonical always
// pointed at "/", so Google treated sub-pages as duplicates of the homepage.
//
// Metadata below mirrors the <SEO ...> props used in src/pages/*.js and the
// arrays in src/data/portfolio.js / src/data/projects.js. Keep them in sync
// if the page copy changes.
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
const { education, experiences, navItems, professionalProfile, profile, skills } = await loadData("portfolio.js");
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
const linkedinUrl = "https://www.linkedin.com/in/aditayaKumarMishra";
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
  "https://www.linkedin.com/in/aditaya-kumar-mishra",
  githubUrl,
  scholarProfileUrl,
  "https://scholar.google.com/citations?hl=en&user=rSF1vJkAAAAJ",
  "https://orcid.org/0009-0004-9922-6946",
  amazonAuthorUrl,
  publynkUrl,
  "https://www.amazon.in/dp/B0H4WSLB1D",
  `${siteUrl}/`,
];
const personAliases = [
  "Aditaya", "Aditya", "Aditaya Mishra", "Aditya Mishra", "Aditaya Kumar", "Aditya Kumar", "Aditaya Kumar Mishra",
  "Aditya Kumar Mishra", "adityamishra52", "Aditaya K. Mishra", "Aditaya K Mishra", "Aditaya Kr Mishra", "Aditaya Kr. Mishra",
  "A. K. Mishra", "A. Mishra", "Aaditya Mishra", "Aditaya Mishra Web Developer", "Aditaya Mishra Full Stack Developer",
  "aditayakumarmishra", "AditayaKumarMishra",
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
  alternateName: personAliases,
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

const baseKeywords = [
  "Aditaya",
  "Aditya",
  "Aditaya Kumar Mishra",
  "Aditya Kumar Mishra",
  "Aditaya Mishra",
  "Aditya Mishra",
  "Aditaya Portfolio",
  "Aditya Portfolio",
  "Aditaya Kumar Mishra Portfolio",
  "Aditya Kumar Mishra Portfolio",
  "Aditaya Developer Portfolio",
  "Aditaya Full Stack Developer",
  "Aditaya MERN Developer",
  "Aditaya React Developer",
  "Aditaya Web Developer",
  "adityamishra52",
  "adityamishra52 portfolio",
  "adityamishra5214352",
  "Aditaya Bangalore Developer",
  "Aditaya Kumar Mishra Bangalore",
  "Full Stack Developer",
  "MERN Stack Developer",
  "React Developer",
  "Node.js Developer",
  "MongoDB Developer",
  "JavaScript Developer",
  "Frontend Developer",
  "Backend Developer",
  "Web Developer India",
  "SEO Expert",
  "Website Tester",
  "Portfolio Developer",
  "AI Web Developer",
  "Machine Learning Developer",
  "Data Analyst",
  "Python Developer",
  "Docker Developer",
  "AWS SES",
  "Polystore Architecture",
  "Vite Developer",
  "Tailwind CSS Developer",
  "Web Developer",
  "Full Stack Web Developer",
  "Aditaya Kumar",
  "Aditaya K Mishra",
  "Aditaya Kr Mishra",
  "aditayakumarmishra",
  "Aditaya Kumar Mishra Web Developer",
  "Aditaya Kumar Mishra Full Stack Developer",
  "Aditaya Mishra Web Developer",
  "Aditaya Mishra Full Stack Developer",
  "Aditaya Kumar Web Developer",
  "Aditaya Kumar Full Stack Developer",
  "Web Developer Bangalore",
  "Full Stack Developer Bangalore",
  "Full Stack Developer India",
  "Aditaya Kumar Mishra LinkedIn",
  "Aditaya Kumar Mishra GitHub",
  "Aditaya Kumar Mishra Google Scholar",
  "Aditaya Kumar Mishra ORCID",
  "Aditaya Kumar Mishra Amazon author",
  "Aditaya Kumar Mishra Publynk",
];

const alternateNames = [
  `${authorName} Portfolio`,
  "Aditaya Portfolio",
  "Aditya Portfolio",
  "Aditaya Mishra Portfolio",
  "adityamishra52 portfolio",
  "Aditaya Kumar Mishra Web Developer Portfolio",
  "Aditaya Kumar Mishra Full Stack Developer Portfolio",
];

const projectMeta = [
  {
    slug: "boostpilot-ai",
    title: "BoostPilot AI",
    category: "AI Creator Platform",
    description:
      "AI-powered content optimization platform for creators. It analyzes images and videos, then generates captions, hooks, hashtags, platform suggestions, thumbnail ideas, and export-ready insight reports.",
    tech: ["React", "Vite", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "GridFS", "JWT", "AI API", "Vercel", "Render"],
    image: "/projects/boostpilot-ai-dashboard.png",
    imageAlt: "BoostPilot AI content analysis dashboard",
  },
  {
    slug: "shopease",
    title: "ShopEase",
    category: "E-commerce Platform",
    description:
      "Full-stack e-commerce store for shirts and jeans across India, with delivery checks by state and district, Razorpay online payments and Pay on Delivery, order tracking emails, a PIN-protected admin panel, and search-engine-ready pages.",
    tech: ["Next.js 16", "React 19", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose", "Razorpay", "Google Sign-In", "JWT", "Brevo Email", "Schema.org SEO", "Vercel", "Render"],
    image: "/projects/shopease-home.png",
    imageAlt: "ShopEase online store home page with shirts and jeans banner",
  },
  {
    slug: "socialbot",
    title: "SocialBot",
    category: "AI Social Media Platform",
    description: "AI social media studio that writes a separate post for LinkedIn, Facebook and Instagram, publishes it, and also makes reels, banners, email campaigns, manuscripts and books from one dashboard.",
    tech: [
      "React",
      "TanStack Start",
      "Vite",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Google Gemini API",
      "LinkedIn API",
      "Meta Graph API",
      "Three.js",
      "Nodemailer",
      "Vitest",
      "Vercel",
    ],
    image: "/projects/socialbot-compose.png",
    imageAlt: "SocialBot review screen with separate LinkedIn, Facebook and Instagram posts",
  },
  {
    slug: "optiresume",
    title: "OptiResume",
    category: "AI Resume Builder",
    description:
      "OptiResume is an AI-powered resume builder and resume optimization platform that helps users create professional resumes, upload existing resumes, edit content, preview templates, and export resumes in multiple formats.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT Authentication", "PDF Generation", "DOCX Generation"],
    image: "/projects/fallback.svg",
    imageAlt: "OptiResume live product screenshot placeholder",
  },
  {
    slug: "portfolio-builder",
    title: "Portfolio Builder",
    category: "AI Portfolio Builder",
    description:
      "AI-powered portfolio builder that turns a resume into a polished, responsive professional website with guided setup, template selection, dashboard management, and no-code publishing.",
    tech: ["React", "Vite", "Tailwind CSS", "JavaScript", "Responsive Design", "Dashboard UI", "Template System", "Vercel"],
    image: "/projects/portfolio-builder-home.png",
    imageAlt: "Portfolio Builder AI portfolio maker landing page",
  },
  {
    slug: "support-kindness",
    title: "Care Contribution",
    category: "Community Impact Platform",
    description:
      "Community kindness platform for animal feeding, poor people help, tree plantation, food distribution, transparency reports, gallery, contact, and admin dashboard.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Admin Dashboard", "Image Upload", "Vercel", "Render"],
    image: "/projects/support-kindness-homepage.png",
    imageAlt: "Care Contribution community support homepage",
  },
  {
    slug: "charityvibe",
    title: "CharityVibe",
    category: "Donation Platform",
    description:
      "Donation and charity support platform with donation flow, volunteer and support pages, responsive UI, and community-focused design.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Donation Flow", "Email/OTP", "Vercel", "Render"],
    image: "/projects/charityvibe-donation-page.png",
    imageAlt: "CharityVibe donation platform page",
  },
  {
    slug: "stock-market-prediction-ml",
    title: "Stock Market Prediction ML",
    category: "Machine Learning",
    description:
      "Machine learning-based stock market prediction project that analyzes historical market data and generates predictive insights using data science and forecasting techniques.",
    tech: ["Python", "Machine Learning", "Pandas", "NumPy", "Scikit-learn", "Data Analysis", "Predictive Modeling"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    imageAlt: "Stock market prediction project visual",
  },
];

const projectRoutes = projectMeta.map((project) => ({
  path: `/projects/${project.slug}`,
  title: `${project.title} by Aditaya`,
  description: `${project.title} case study by Aditaya Kumar Mishra, Web Developer and Full Stack Developer. ${project.description}`,
  keywords: [
    `${project.title} Aditaya`,
    `${project.title} Aditaya Kumar Mishra`,
    `Aditaya ${project.category}`,
    "Aditaya project",
    "Aditaya portfolio project",
    project.title,
    project.category,
    ...project.tech,
  ],
  image: project.image,
  imageAlt: project.imageAlt,
  schemaType: "WebPage",
}));

const routes = [
  {
    path: "/",
    title: "Aditaya Kumar Mishra Portfolio",
    fullTitle: "Aditaya Kumar Mishra Portfolio | Web Developer & Full Stack MERN Developer",
    description:
      "Aditaya Kumar Mishra portfolio, also searchable as Aditaya, Aditya, Aditaya Mishra, Aditaya Kumar, and adityamishra52. Web Developer and Full Stack MERN Developer building React, Vite, Node.js, MongoDB, AI web apps, SEO-ready websites, and modern web products.",
    keywords: ["Aditaya", "Aditya", "Aditaya portfolio", "Aditaya Kumar Mishra portfolio", "Aditaya full stack developer", "adityamishra52 portfolio", "Aditaya web developer", "Aditaya Kumar Mishra web developer", "Aditaya Kumar Mishra full stack developer", "Aditaya Mishra", "Aditaya Kumar"],
    schemaType: ["WebPage", "ProfilePage"],
    mainEntity: personEntity,
  },
  {
    path: "/about",
    title: "About Aditaya Kumar Mishra",
    description:
      "About Aditaya Kumar Mishra, also known as Aditaya, Aditaya Mishra, Aditaya Kumar and Aditya Mishra. Web Developer and Full Stack Developer focused on React, TanStack Query, Node.js, Python, FastAPI, MongoDB, Supabase, AI web apps, SEO, testing, and modern product delivery.",
    keywords: ["About Aditaya", "Aditaya Mishra about", "Aditya Mishra about", "Aditaya Kumar Mishra bio", "Aditaya developer profile", "Who is Aditaya Kumar Mishra", "Aditaya Kumar Mishra web developer", "Aditaya Kumar Mishra full stack developer", "Aditaya Kumar Mishra profiles"],
    schemaType: ["AboutPage", "ProfilePage"],
    mainEntity: personEntity,
    noscriptBody: `
        <h2>Who is Aditaya Kumar Mishra?</h2>
        <p>Aditaya Kumar Mishra (also written Aditaya Mishra, Aditaya Kumar, Aditaya K. Mishra, A. K. Mishra; GitHub: adityamishra52) is a Web Developer and Full Stack Developer (MERN: MongoDB, Express.js, React, Node.js) from Bangalore, Karnataka, India. Website Testing &amp; SEO Executive at Manuscript Technomedia LLP, B.Tech in Computer Science &amp; Engineering from Jharkhand University of Technology, Editor-in-Chief of the Journal of AI, Software &amp; Web Technologies (JAISW), and author of the novel The Thread Between Us.</p>`,
  },
  {
    path: "/skills",
    title: "Aditaya Skills",
    description:
      "Skills of Aditaya Kumar Mishra, Web Developer and Full Stack Developer, across React, Vite, TanStack Query, Tailwind CSS, Node.js, Express, Python, FastAPI, MongoDB, Supabase, Docker, AWS SES, polystore architecture, SEO, deployment, AI web app development, testing, and MERN projects.",
    keywords: ["Aditaya skills", "Aditaya developer skills", "Aditaya React skills", "Aditaya MERN skills", "Aditaya SEO skills"],
    schemaType: "WebPage",
  },
  {
    path: "/projects",
    title: "Aditaya Projects",
    description:
      "Featured projects by Aditaya Kumar Mishra, Web Developer and Full Stack Developer, including BoostPilot AI, ShopEase, SocialBot, OptiResume, Portfolio Builder, Care Contribution, CharityVibe, and Stock Market Prediction ML.",
    keywords: ["Aditaya projects", "Aditaya portfolio projects", "Aditaya Kumar Mishra projects", "Aditaya MERN projects", "Aditaya AI projects"],
    schemaType: "WebPage",
  },
  ...projectRoutes,
  {
    path: "/gallery",
    title: "Aditaya Project Gallery",
    description:
      "Aditaya Kumar Mishra (Web Developer and Full Stack Developer) project gallery with screenshots and previews from full stack MERN, AI, portfolio builder, donation, dashboard, and machine learning projects.",
    keywords: ["Aditaya gallery", "Aditaya project screenshots", "Aditaya portfolio gallery", "Aditaya Kumar Mishra gallery", "adityamishra52 gallery"],
    schemaType: "WebPage",
  },
  {
    path: "/experience",
    title: "Aditaya Experience",
    description:
      "Work experience of Aditaya Kumar Mishra, Web Developer and Full Stack Developer, including Manuscript Technomedia LLP, website testing, SEO, React, Vite, Node.js, MongoDB, Vercel, and Render.",
    keywords: ["Aditaya experience", "Aditaya work experience", "Aditaya Kumar Mishra experience", "Aditaya SEO executive", "Aditaya web developer experience"],
    schemaType: "WebPage",
  },
  {
    path: "/education",
    title: "Aditaya Education",
    description:
      "Education details for Aditaya Kumar Mishra, Web Developer and Full Stack Developer: Computer Science and Engineering graduate with hands-on MERN, AI, SEO, and web development project experience.",
    keywords: ["Aditaya education", "Aditaya Kumar Mishra education", "Aditaya computer science", "Aditaya CSE", "Aditaya academic profile"],
    schemaType: "WebPage",
  },
  {
    path: "/publications",
    title: "Publications, Editorial Board & Books",
    description:
      "Aditaya Kumar Mishra (ORCID 0009-0004-9922-6946), Web Developer and Full Stack Developer, is Editor-in-Chief of the Journal of AI, Software & Web Technologies (JAISW), a published researcher on Google Scholar, and Amazon author of the novel The Thread Between Us.",
    keywords: [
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
    ],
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
    title: "Contact Aditaya",
    description:
      "Contact Aditaya Kumar Mishra (Aditaya Mishra, adityamishra52), Web Developer and Full Stack Developer, for messages, collaboration ideas, portfolio questions, web development, SEO, and project discussions. LinkedIn, GitHub, Google Scholar, ORCID, Amazon Author and Publynk profiles.",
    keywords: ["Contact Aditaya", "Aditaya contact", "Aditaya Kumar Mishra contact", "Aditaya email", "adityamishra52 contact", "Aditaya Kumar Mishra LinkedIn", "Aditaya Kumar Mishra profiles", "Contact web developer", "Contact full stack developer"],
    schemaType: "ContactPage",
  },
  {
    path: "/hire-me",
    title: "Hire Aditaya",
    description:
      "Hire Aditaya Kumar Mishra, Web Developer and Full Stack MERN Developer, to build fast, modern, SEO-ready web apps, dashboards, portfolio websites, AI tools, and premium business websites.",
    keywords: ["Hire Aditaya", "Hire Aditaya Kumar Mishra", "Aditaya freelance developer", "Aditaya MERN developer hire", "Aditaya web developer hire"],
    schemaType: "WebPage",
  },
];

routes.push(
  {
    path: "/articles",
    title: "Articles on Web Development and SEO",
    description:
      "Practical articles by Aditaya Kumar Mishra, Web Developer and Full Stack Developer, on React, Vite, technical SEO and getting found online.",
    keywords: ["Aditaya Kumar Mishra articles", "Aditaya Kumar Mishra blog", "React SEO", "Vite SEO", "technical SEO"],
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

const buildBreadcrumb = (routePath, url) => {
  const segments = routePath === "/" ? [] : routePath.split("/").filter(Boolean);
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
    ...segments.map((segment, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name: routeLabel(segment),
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

const pageText = {
  "/": `<p>${escapeHtml(profile.intro)}</p><h2>Projects</h2>${projectList}<h2>Articles</h2>${articleList}`,
  "/about": `<h2>Professional timeline</h2>${professionalProfile.timeline
    .map((item) => `<p>${escapeHtml(`${item.period}: ${item.title}, ${item.company}. ${item.detail}`)}</p>`)
    .join("")}`,
  "/skills": skills.map((group) => `<h2>${escapeHtml(group.group)}</h2><p>${escapeHtml(group.summary)}</p>${listHtml(group.items)}`).join(""),
  "/projects": projectList,
  "/experience": experienceHtml,
  "/education": education.map((item) => `<h2>${escapeHtml(item.degree)}</h2><p>${escapeHtml(item.school)}, ${escapeHtml(item.detail)}</p>`).join(""),
  "/articles": articleList,
  "/hire-me": `<h2>What I build</h2>${listHtml(projectTypes.map((type) => `${type.label}: ${type.hint}`))}<h2>What happens after you send a request</h2>${listHtml(
    nextSteps.map((item) => `${item.title}. ${item.text}`),
    "ol"
  )}`,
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
  const keywordText = [...new Set([...baseKeywords, ...(route.keywords || [])])].join(", ");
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
        alternateName: alternateNames,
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
      buildBreadcrumb(route.path, url),
      ...(route.extraSchema || []),
    ],
  };

  const jsonLdScript = `<script type="application/ld+json" id="route-json-ld">${JSON.stringify(routeSchema)}</script>`;
  html = html.replace("</head>", `  ${jsonLdScript}\n  </head>`);

  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <main>
        <h1>${escapeHtml(fullTitle)}</h1>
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
