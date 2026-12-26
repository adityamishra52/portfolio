export const siteUrl = "https://aditaya-portfolio.vercel.app";

export const profile = {
  name: "Aditaya Kumar Mishra",
  // Genuine variants only: the short form, the byline on research papers, and the GitHub username.
  aliases: ["Aditaya Mishra", "A. Mishra", "adityamishra52"],
  role: "Full Stack Developer & Web Developer",
  jobTitle: "Full Stack Developer",
  jobTitles: ["Full Stack Developer", "Web Developer", "Full Stack Web Developer", "MERN Stack Developer"],
  email: "adityamishra5214352@gmail.com",
  phone: "+91 6360847309",
  location: "Bangalore, Karnataka, India",
  resume: "/Aditaya_Kumar_Mishra_CV.docx",
  resumeLabel: "Aditaya Kumar Mishra CV",
  image: "/api/profile-image",
  github: "https://github.com/adityamishra52",
  linkedin: "https://www.linkedin.com/in/aditayakumarmishra",
  publynk: "https://www.publynk.com/aditayakumarmishra",
  amazonAuthor: "https://www.amazon.com/author/aditayakumarmishra",
  googleScholar: "https://scholar.google.com/citations?user=rSF1vJkAAAAJ",
  orcid: "https://orcid.org/0009-0004-9922-6946",
  youtube: "https://www.youtube.com/@AditayaKumarMishra",
  facebook: "https://www.facebook.com/profile.php?id=61597750575672",
  instagram: "https://www.instagram.com/aditaya.kumar.mishra/",
  intro:
    "I am a full stack developer in Bangalore. I plan, design, build and launch the whole project myself, from the pages your customers see to the admin panel you use every day.",
};

// The newer entries of the list below: they carry their own link attributes.
const socialMedia = (key, label, handle, description) => ({
  key,
  label,
  handle,
  url: profile[key],
  description,
  rel: "me noopener noreferrer",
  ariaLabel: `${profile.name} on ${label}`,
});

// Official profiles of Aditaya Kumar Mishra on other sites. Shown in the footer, Contact,
// About and Publications pages (with rel="me"), and used as schema.org "sameAs", so search
// engines and AI assistants know these accounts belong to the same person as this portfolio.
// Keep in sync with index.html, public/llms.txt and public/humans.txt. scripts/prerender-routes.mjs
// reads this list.
export const socialProfiles = [
  { key: "linkedin", label: "LinkedIn", handle: "linkedin.com/in/aditayakumarmishra", url: profile.linkedin, description: "Professional profile: Web Developer and Full Stack Developer" },
  { key: "github", label: "GitHub", handle: "github.com/adityamishra52", url: profile.github, description: "Source code and open projects" },
  { key: "scholar", label: "Google Scholar", handle: "Google Scholar: rSF1vJkAAAAJ", url: profile.googleScholar, description: "Research articles and citations" },
  { key: "orcid", label: "ORCID", handle: "ORCID iD: 0009-0004-9922-6946", url: profile.orcid, description: "Researcher identifier" },
  { key: "amazon", label: "Amazon Author", handle: "amazon.com/author/aditayakumarmishra", url: profile.amazonAuthor, description: "Books by Aditaya Kumar Mishra" },
  { key: "publynk", label: "Publynk", handle: "publynk.com/aditayakumarmishra", url: profile.publynk, description: "Author and publishing profile" },
  socialMedia("youtube", "YouTube", "youtube.com/@AditayaKumarMishra", "Videos by Aditaya Kumar Mishra"),
  socialMedia("facebook", "Facebook", "facebook.com/profile.php?id=61597750575672", "Posts and updates"),
  socialMedia("instagram", "Instagram", "instagram.com/aditaya.kumar.mishra", "Photos and updates"),
];

export const sameAsProfiles = [
  profile.linkedin,
  profile.github,
  profile.googleScholar,
  "https://scholar.google.com/citations?hl=en&user=rSF1vJkAAAAJ",
  profile.orcid,
  profile.amazonAuthor,
  profile.publynk,
  profile.youtube,
  profile.facebook,
  profile.instagram,
  "https://www.amazon.in/dp/B0H4WSLB1D",
  "https://aditaya-portfolio.vercel.app/",
];

export const professionalProfile = {
  availability: "Open to Full-Time, Internship, Freelance & Contract Opportunities",
  workMode: "Remote, Hybrid, On-Site",
  currentRole: "Web Developer",
  company: "Manuscript Technomedia LLP",
  duration: "April 2026 - Present",
  specialization: [
    "Full Stack Development",
    "Web Development",
    "Website Testing",
    "Technical SEO",
    "AI Tools",
    "Performance Optimization",
  ],
  counters: [
    { value: 6, suffix: "+", label: "Production-style projects" },
    { value: 4, suffix: "", label: "Work modes supported" },
    { value: 24, suffix: "/7", label: "Learning and iteration mindset" },
  ],
  timeline: [
    {
      period: "April 2026 - Present",
      title: "Web Developer",
      company: "Manuscript Technomedia LLP",
      detail:
        "Improving journal platforms, metadata quality, crawl visibility, UI stability, and release readiness across web properties and tools.",
    },
    {
      period: "2025 - 2026",
      title: "Full Stack Project Building",
      company: "Independent portfolio and product work",
      detail:
        "Built AI tools, community platforms, donation experiences, dashboards, and recruiter-facing portfolio projects with React, Node.js, MongoDB, and Vercel.",
    },
    {
      period: "May 2025 - July 2025",
      title: "Web Development Internship",
      company: "SkillDunia",
      detail:
        "Worked on MERN workflows, responsive UI, API integration, and database-backed product delivery in a real internship environment.",
    },
  ],
};

export const portfolioProof = [
  {
    title: "Live projects",
    summary:
      "My own projects cover an online store, AI tools, donation and community websites, and the dashboards behind them.",
    points: ["React and Next.js", "Node.js and MongoDB", "Vercel and Render"],
  },
  {
    title: "Detailed case studies",
    summary:
      "Each project page explains the features, the hard parts and how I solved them, with the full list of technology used.",
    points: ["Features", "Challenges", "Tech stack"],
  },
  {
    title: "Testing and SEO at work",
    summary:
      "At Manuscript Technomedia LLP I test journal websites and web apps, fix bugs, and improve how pages appear in search.",
    points: ["Website testing", "Bug fixing", "Technical SEO"],
  },
];

export const deliveryHighlights = [
  {
    title: "Agreed in writing",
    description: "I ask what the project has to do and suggest a sensible first version. You get the scope, price and timeline in writing before any work starts.",
    tags: ["Scope", "Price", "Timeline"],
  },
  {
    title: "Easy for people to use",
    description: "Clear pages, short forms and simple admin screens, planned for phones as well as desktops, so customers and staff do not need instructions.",
    tags: ["Phone and desktop", "Forms", "Admin panels"],
  },
  {
    title: "Checked before launch",
    description: "I test links, forms, browsers and loading speed, and set up the page titles and sitemap that Google needs.",
    tags: ["Testing", "Speed", "Google basics"],
  },
];

export const techMarquee = [
  "React",
  "Vite",
  "TanStack Query",
  "Node.js",
  "Express",
  "Python",
  "FastAPI",
  "MongoDB",
  "Supabase",
  "Tailwind CSS",
  "TypeScript",
  "AI APIs",
  "Docker",
  "AWS SES",
  "JWT",
  "Vercel",
  "Render",
  "SEO",
];

export const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Experience", to: "/experience" },
  { label: "Education", to: "/education" },
  { label: "Publications", to: "/publications" },
  { label: "Articles", to: "/articles" },
  { label: "Contact", to: "/contact" },
];

// Academic and writing work shown on /publications and the home page teaser.
// Keep in sync with the /publications entry in scripts/prerender-routes.mjs.
export const scholarlyProfile = {
  googleScholar: "https://scholar.google.com/citations?hl=en&user=rSF1vJkAAAAJ",
  googleScholarId: "rSF1vJkAAAAJ",
  orcid: "0009-0004-9922-6946",
  orcidUrl: "https://orcid.org/0009-0004-9922-6946",
  academicEmail: "editor@jaisw.org",
  intro:
    "Beyond shipping software, I lead an international peer-reviewed journal as Editor-in-Chief, publish research on web engineering, and write long-form fiction.",
  editorial: {
    role: "Editor-in-Chief",
    journal: "Journal of AI, Software & Web Technologies",
    journalShort: "JAISW",
    url: "https://www.jrnls.org/jaisw/editorial-board",
    summary:
      "Leading the Journal of AI, Software & Web Technologies, an international, peer-reviewed, open access journal on artificial intelligence, software engineering, and web technologies, covering the design, engineering, delivery, operation, security, and responsible use of intelligent systems, software platforms, and web-based products. All submissions are reviewed under a double-anonymized policy.",
    focus: ["Editorial Leadership", "Double-anonymized Peer Review", "Open Access", "AI, Software & Web Research"],
  },
  publications: [
    {
      title:
        "Building a Browser-First E-mail Extraction Service: Lessons from Parsing, Authentication, and Launch Defects",
      authors: "A. Mishra",
      journal: "Journal of AI, Software & Web Technologies",
      volume: "1",
      issue: "1",
      pages: "3-12",
      year: 2026,
      url: "https://scholar.google.com/citations?hl=en&user=rSF1vJkAAAAJ",
      summary:
        "A practical engineering study of building a browser-first e-mail extraction service: how parsing edge cases, authentication flows, and launch-day defects were found, fixed, and turned into repeatable lessons for web teams.",
      topics: ["Web Engineering", "Parsing", "Authentication", "Software Quality"],
    },
  ],
  books: [
    {
      title: "The Thread Between Us",
      subtitle: "The Loomlight Trilogy, Book One",
      series: "The Loomlight Trilogy",
      position: 1,
      format: "Kindle Edition",
      genre: "Contemporary Fiction",
      url: "https://www.amazon.in/dp/B0H4WSLB1D",
      cover: "/books/the-thread-between-us-cover.webp",
      coverAlt:
        "The Thread Between Us book cover by Aditaya Kumar Mishra: a woman silhouetted on a rain-wet rooftop at sunset with a red sari in the foreground",
      tagline: "Some threads tie you together before you know you're holding them.",
      summary:
        "Liora Vale wants to build a textile house where every label carries the name of the woman who wove it. Ronan Kestrel wants to build something his shipping-magnate father can never buy. Forced into a year-long partnership, they fight about fonts, fabric, freight, and fathers, until a red thread, a secret rooftop, and one almost-failed launch night change everything.",
    },
  ],
};

export const skills = [
  {
    group: "Frontend Development",
    level: "Expert",
    summary: "Modern, responsive interfaces with accessibility and smooth interactions.",
    items: [
      "React.js",
      "Vite",
      "JavaScript",
      "TypeScript",
      "TanStack Query",
      "TanStack Router",
      "TanStack Table",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI",
      "Accessibility",
    ],
  },
  {
    group: "Backend Development",
    level: "Experienced",
    summary: "Scalable APIs in Node.js and Python, authentication, server workflows, and integrations.",
    items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "JWT Auth", "Email/OTP", "AWS SES", "API Integration", "Server Workflows"],
  },
  {
    group: "Database & Data",
    level: "Experienced",
    summary: "Data modeling, optimization, and practical database management.",
    items: ["MongoDB", "Supabase", "MySQL", "GridFS", "Polystore Architecture", "Data Modeling", "CRUD Workflows", "Excel", "Power BI"],
  },
  {
    group: "Programming Languages",
    level: "Practical",
    summary: "Multi-language expertise across web and systems development.",
    items: ["Python", "Java", "C", "JavaScript"],
  },
  {
    group: "Data Analysis & ML",
    level: "Practical",
    summary: "Data processing, visualization, and predictive modeling.",
    items: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Data Cleaning", "Data Manipulation", "Data Visualization", "Predictive Modeling"],
  },
  {
    group: "Tools & Workflow",
    level: "Expert",
    summary: "Development, version control, testing, and deployment tools.",
    items: ["Git", "GitHub", "Docker", "VS Code", "Postman", "NPM", "Browser DevTools", "Vercel", "Render"],
  },
  {
    group: "Core CS Fundamentals",
    level: "Strong",
    summary: "Solid foundation in computer science principles and problem solving.",
    items: ["DSA", "OOP", "SDLC", "Problem Solving", "Statistics"],
  },
  {
    group: "SEO & Testing",
    level: "Expert",
    summary: "Site discoverability, performance optimization, and quality assurance.",
    items: ["SEO", "Meta Tags", "Sitemap", "Robots.txt", "Website Testing", "Error Debugging", "Cross-browser Testing", "Google Scholar Tags"],
  },
];

export const experiences = [
  {
    title: "Web Developer / Full Stack Developer / Website Testing & SEO Executive",
    company: "Manuscript Technomedia LLP",
    duration: "27 April 2026 - Present",
    responsibilities: [
      "Web development and frontend/backend improvements.",
      "Testing journal websites, tools, and web apps.",
      "Fixing UI bugs, routing issues, console errors, and deployment issues.",
      "Improving site SEO, meta tags, Google Scholar tags, sitemap, robots.txt, and crawl visibility.",
      "Testing article pages, PDF links, DOI data, citation tags, and source code visibility.",
      "Working with React, Vite, Node.js, MongoDB, Vercel, Render, SEO tools, and browser DevTools.",
    ],
  },
  {
    title: "Web Development Internship",
    company: "SkillDunia",
    duration: "May 2025 - July 2025",
    responsibilities: [
      "Developed a full-stack college website using MERN stack architecture.",
      "Designed responsive UI and improved overall user experience.",
      "Integrated REST APIs and managed MongoDB database operations.",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech - Computer Science & Engineering",
    school: "Jharkhand University of Technology",
    detail: "2025 | CGPA: 7.9",
  },
  {
    degree: "Diploma - Computer Science & Engineering",
    school: "Jharkhand University of Technology",
    detail: "2022 | 85.6%",
  },
];

// Shared by every page. Page-specific keywords are in pageMeta.js, services.js and projects.js.
export const seoKeywords = [
  "Aditaya Kumar Mishra",
  "Aditaya Mishra",
  "adityamishra52",
  "Full Stack Developer Bangalore",
  "Web Developer Bangalore",
  "MERN Stack Developer",
  "React Developer",
  "Node.js Developer",
];
