export const siteUrl = "https://aditaya-portfolio.vercel.app";

export const profile = {
  name: "Aditaya Kumar Mishra",
  aliases: [
    "Aditaya",
    "Aditya",
    "Aditaya Mishra",
    "Aditya Mishra",
    "Aditaya Kumar",
    "Aditya Kumar",
    "Aditaya Kumar Mishra",
    "Aditya Kumar Mishra",
    "adityamishra52",
    "Aditaya K. Mishra",
    "Aditaya K Mishra",
    "Aditaya Kr Mishra",
    "Aditaya Kr. Mishra",
    "A. K. Mishra",
    "A. Mishra",
    "Aaditya Mishra",
    "Aditaya Mishra Web Developer",
    "Aditaya Mishra Full Stack Developer",
    "aditayakumarmishra",
    "AditayaKumarMishra",
  ],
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
  linkedin: "https://www.linkedin.com/in/aditayaKumarMishra",
  // Earlier LinkedIn address, kept so old links and search results still connect to this profile.
  linkedinPrevious: "https://www.linkedin.com/in/aditaya-kumar-mishra",
  publynk: "https://www.publynk.com/aditayakumarmishra",
  amazonAuthor: "https://www.amazon.com/author/aditayakumarmishra",
  googleScholar: "https://scholar.google.com/citations?user=rSF1vJkAAAAJ",
  orcid: "https://orcid.org/0009-0004-9922-6946",
  intro:
    "I build premium React, Vite, Node.js, MongoDB, AI-powered, and SEO-ready web apps with clean UI, strong routing, reliable deployment, and recruiter/client-friendly product thinking.",
};

// Official profiles of Aditaya Kumar Mishra on other sites. Shown in the footer, Contact,
// About and Publications pages (with rel="me"), and used as schema.org "sameAs", so search
// engines and AI assistants know these accounts belong to the same person as this portfolio.
// Keep in sync with index.html, scripts/prerender-routes.mjs, public/llms.txt and public/humans.txt.
export const socialProfiles = [
  { key: "linkedin", label: "LinkedIn", handle: "linkedin.com/in/aditayaKumarMishra", url: profile.linkedin, description: "Professional profile: Web Developer and Full Stack Developer" },
  { key: "github", label: "GitHub", handle: "github.com/adityamishra52", url: profile.github, description: "Source code and open projects" },
  { key: "scholar", label: "Google Scholar", handle: "Google Scholar: rSF1vJkAAAAJ", url: profile.googleScholar, description: "Research articles and citations" },
  { key: "orcid", label: "ORCID", handle: "ORCID iD: 0009-0004-9922-6946", url: profile.orcid, description: "Researcher identifier" },
  { key: "amazon", label: "Amazon Author", handle: "amazon.com/author/aditayakumarmishra", url: profile.amazonAuthor, description: "Books by Aditaya Kumar Mishra" },
  { key: "publynk", label: "Publynk", handle: "publynk.com/aditayakumarmishra", url: profile.publynk, description: "Author and publishing profile" },
];

export const sameAsProfiles = [
  profile.linkedin,
  profile.linkedinPrevious,
  profile.github,
  profile.googleScholar,
  "https://scholar.google.com/citations?hl=en&user=rSF1vJkAAAAJ",
  profile.orcid,
  profile.amazonAuthor,
  profile.publynk,
  "https://www.amazon.in/dp/B0H4WSLB1D",
  "https://aditaya-portfolio.vercel.app/",
];

export const professionalProfile = {
  availability: "Open to Full-Time, Internship, Freelance & Contract Opportunities",
  workMode: "Remote, Hybrid, On-Site",
  currentRole: "Website Testing & SEO Executive",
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
      title: "Website Testing & SEO Executive",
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
    title: "Live Product Delivery",
    summary:
      "Built and deployed full-stack products across AI tools, SaaS dashboards, donation platforms, and community systems.",
    points: ["React/Vite frontends", "Node and MongoDB workflows", "Vercel and Render deployments"],
  },
  {
    title: "Recruiter-Friendly Case Studies",
    summary:
      "Projects are written with clear problem, solution, stack, screenshots, and outcomes so reviewers can understand the value quickly.",
    points: ["Detailed project pages", "Visual galleries", "Clear technology grouping"],
  },
  {
    title: "SEO and Testing Mindset",
    summary:
      "Experience in technical SEO, web testing, metadata quality, route checks, and release-readiness helps projects feel more production-ready.",
    points: ["Meta and sitemap work", "Cross-browser checking", "Console and routing fixes"],
  },
];

export const deliveryHighlights = [
  {
    title: "Discovery to Launch",
    description: "I shape requirements, build the interface, connect backend workflows, test edge cases, and prepare projects for deployment.",
    tags: ["Planning", "Frontend", "Backend", "Deploy"],
  },
  {
    title: "Clean Product UX",
    description: "Layouts are designed for scanning, trust, and conversion with responsive cards, clear CTAs, and readable case-study flow.",
    tags: ["Responsive UI", "Dashboards", "Case Studies", "CTAs"],
  },
  {
    title: "Quality and SEO",
    description: "I care about metadata, routing, console errors, mobile fit, cross-browser behavior, and the details that make a site feel finished.",
    tags: ["SEO", "Testing", "Performance", "Polish"],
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

export const seoKeywords = [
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
  "FastAPI Developer",
  "Supabase Developer",
  "TanStack Query Developer",
  "Vite Developer",
  "Tailwind CSS Developer",
  "TypeScript Developer",
  "Docker Developer",
  "AWS SES",
  "Polystore Architecture",
  "Express.js Developer",
  "MySQL Developer",
  "AI Web App Developer",
  "Portfolio",
  "Developer Portfolio",
  "Full Stack Developer Portfolio",
  "MERN Developer Portfolio",
  "React Developer Portfolio",
  "Node.js Developer Portfolio",
  "MongoDB Developer Portfolio",
  "Personal Portfolio",
  "Professional Portfolio",
  "BoostPilot AI",
  "ShopEase",
  "E-commerce Developer",
  "Support Kindness",
  "Care Contribution",
  "CharityVibe",
  "SocialBot",
  "AI Social Media Tool",
  "OptiResume",
  "Portfolio Builder",
  "Stock Market Prediction ML",
  "Vercel Developer",
  "SEO Executive",
  "Website Testing",
  "Google Scholar Meta Tags",
  "REST APIs",
  "Data Analysis",
  "Machine Learning",
  "Aditaya Kumar Mishra Editor-in-Chief",
  "JAISW Editor-in-Chief",
  "Aditaya Kumar Mishra ORCID",
  "Aditaya Kumar Mishra researcher",
  "Aditaya Kumar Mishra author",
  "Aditaya Kumar Mishra Google Scholar",
  "Journal of AI, Software and Web Technologies",
  "JAISW editorial board",
  "The Thread Between Us",
  "The Loomlight Trilogy",
  "Web Developer",
  "Full Stack Web Developer",
  "Aditaya Kumar Mishra Web Developer",
  "Aditaya Kumar Mishra Full Stack Developer",
  "Aditaya Mishra Web Developer",
  "Aditaya Mishra Full Stack Developer",
  "Aditaya Kumar",
  "Aditaya Kumar Web Developer",
  "Aditaya Kumar Full Stack Developer",
  "Aditya Mishra Web Developer",
  "Aditya Mishra Full Stack Developer",
  "Aditaya K Mishra",
  "Aditaya Kr Mishra",
  "aditayakumarmishra",
  "Web Developer Bangalore",
  "Full Stack Developer Bangalore",
  "Full Stack Developer India",
  "Aditaya Kumar Mishra LinkedIn",
  "Aditaya Mishra LinkedIn",
  "Aditaya Kumar Mishra GitHub",
  "Aditaya Kumar Mishra Amazon author",
  "Aditaya Kumar Mishra books",
  "Aditaya Kumar Mishra Publynk",
  "Aditaya Mishra ORCID",
  "Aditaya Mishra Google Scholar",
  "Who is Aditaya Kumar Mishra",
];
