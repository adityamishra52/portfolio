// Questions and choices for the step-by-step Hire Me page.
// Plain data with no imports: scripts/prerender-routes.mjs loads this file too.

// `proof` is the slug of a real project in src/data/projects.js that shows similar work.
export const projectTypes = [
  {
    id: "website",
    label: "Website",
    hint: "Business site, landing page or portfolio",
    proof: "portfolio-builder",
    questions: [
      { id: "pages", label: "How many pages?", options: ["One page", "2 to 5", "6 to 15", "More than 15"] },
      { id: "content", label: "Who updates the content?", options: ["Me, from an admin panel", "You, when I ask", "It rarely changes"] },
    ],
    features: ["content", "seo", "forms", "languages", "analytics"],
  },
  {
    id: "webapp",
    label: "Web app or SaaS",
    hint: "Logins, portals and online platforms",
    proof: "socialbot",
    questions: [
      { id: "stage", label: "What stage is it at?", options: ["First version", "Replacing an old system", "Growing a live product"] },
      { id: "roles", label: "Who signs in?", options: ["Only my team", "Customers", "Both"] },
    ],
    features: ["accounts", "admin", "payments", "alerts", "analytics", "files"],
  },
  {
    id: "store",
    label: "Online store",
    hint: "Products, cart, payments and orders",
    proof: "shopease",
    questions: [
      { id: "products", label: "How many products?", options: ["Under 50", "50 to 500", "More than 500"] },
      { id: "delivery", label: "Where do you deliver?", options: ["One city", "Across India", "Worldwide", "Digital products"] },
    ],
    features: ["payments", "admin", "accounts", "search", "alerts", "seo"],
  },
  {
    id: "mobile",
    label: "Mobile app",
    hint: "For Android and iPhone",
    questions: [
      { id: "platforms", label: "Which phones?", multiple: true, options: ["Android", "iPhone", "Works in the browser too"] },
      { id: "publishing", label: "Do you have store accounts?", options: ["Yes", "No, help me set them up", "Not publishing yet"] },
    ],
    features: ["accounts", "alerts", "payments", "chat", "admin", "maps"],
  },
  {
    id: "software",
    label: "Custom software or tool",
    hint: "Internal systems, desktop tools, extensions",
    questions: [
      { id: "runs", label: "Where should it run?", multiple: true, options: ["In the browser", "Windows", "Mac", "Browser extension"] },
      { id: "users", label: "How many people will use it?", options: ["Just me", "2 to 20", "20 to 100", "More than 100"] },
    ],
    features: ["accounts", "files", "analytics", "integrations", "admin"],
  },
  {
    id: "dashboard",
    label: "Dashboard or business system",
    hint: "CRM, inventory, billing and reports",
    proof: "shopease",
    questions: [
      { id: "manages", label: "What should it manage?", multiple: true, options: ["Customers", "Orders or stock", "Billing", "Staff", "Reports"] },
      { id: "source", label: "Where is the data now?", options: ["Excel or Sheets", "Another system", "On paper", "Starting fresh"] },
    ],
    features: ["admin", "analytics", "accounts", "files", "integrations", "alerts"],
  },
  {
    id: "ai",
    label: "AI feature or chatbot",
    hint: "Assistants, content tools, document AI",
    proof: "boostpilot-ai",
    questions: [
      { id: "job", label: "What should the AI do?", multiple: true, options: ["Answer questions", "Write content", "Read documents", "Predict or score"] },
      { id: "place", label: "Where will people use it?", options: ["On my website", "Inside my app", "WhatsApp or Telegram", "A new product"] },
    ],
    features: ["ai", "chat", "files", "accounts", "integrations"],
  },
  {
    id: "automation",
    label: "Automation",
    hint: "Emails, reports, posting and data entry",
    proof: "socialbot",
    questions: [
      { id: "tasks", label: "What takes up the time today?", multiple: true, options: ["Emails", "Reports", "Social posts", "Copying data", "Follow-ups"] },
      { id: "often", label: "How often does it happen?", options: ["All day", "Daily", "Weekly", "Monthly"] },
    ],
    features: ["integrations", "alerts", "analytics", "files", "ai"],
  },
  {
    id: "fix",
    label: "Fix or improve what I have",
    hint: "Bugs, speed, SEO or a redesign",
    questions: [
      { id: "problem", label: "What needs work?", multiple: true, options: ["Bugs", "Slow loading", "Google ranking", "Old design", "New features"] },
      { id: "access", label: "Can you share the code?", options: ["Yes", "No", "Not sure"] },
    ],
    features: ["seo", "analytics", "content", "integrations"],
  },
  {
    id: "other",
    label: "Something else",
    hint: "Describe it and I will suggest the approach",
    questions: [],
    features: [],
  },
];

export const features = [
  { id: "accounts", label: "Sign-up and login" },
  { id: "admin", label: "Admin panel" },
  { id: "payments", label: "Online payments" },
  { id: "booking", label: "Booking and appointments" },
  { id: "search", label: "Search and filters" },
  { id: "alerts", label: "Email, SMS or WhatsApp alerts" },
  { id: "content", label: "Blog or editable content" },
  { id: "forms", label: "Enquiry forms" },
  { id: "analytics", label: "Reports and analytics" },
  { id: "ai", label: "AI features" },
  { id: "chat", label: "Chat and messaging" },
  { id: "files", label: "File uploads" },
  { id: "maps", label: "Maps and location" },
  { id: "integrations", label: "Connect to other tools" },
  { id: "languages", label: "More than one language" },
  { id: "seo", label: "Google SEO and fast loading" },
];

export const startingPoints = ["Just an idea", "Written requirements", "Designs", "Existing site or app", "Text and images", "Domain or hosting"];

export const NOT_SURE_BUDGET = "Not sure yet, help me plan";
export const budgets = {
  INR: ["Under ₹25,000", "₹25,000 to ₹60,000", "₹60,000 to ₹1.5 lakh", "₹1.5 to ₹3 lakh", "Above ₹3 lakh"],
  USD: ["Under $500", "$500 to $1,000", "$1,000 to $2,500", "$2,500 to $5,000", "Above $5,000"],
};

export const timelines = ["As soon as possible", "Within 1 month", "1 to 3 months", "More than 3 months", "No fixed date"];
export const supportOptions = ["Build it and hand it over", "Build it and look after it", "Not sure yet"];
export const contactMethods = ["Email", "Phone call", "WhatsApp", "Video meeting"];

export const roleQuestions = [
  { id: "kind", label: "What kind of role?", options: ["Full-time", "Part-time", "Contract", "Internship"], required: true },
  { id: "mode", label: "Where is the work?", options: ["Remote", "Hybrid", "On-site"] },
  { id: "start", label: "When does it start?", options: ["Immediately", "Within 1 month", "1 to 3 months", "Flexible"] },
];

export const nextSteps = [
  { title: "You get a reference ID", text: "It appears as soon as your request is saved." },
  { title: "I read it and reply", text: "Within 24 hours, with questions or first ideas." },
  { title: "We talk it through", text: "By email, phone, WhatsApp or video, as you prefer." },
  { title: "You get a written proposal", text: "Scope, price and timeline, before any work starts." },
];

export const MIN_DESCRIPTION = 20;
export const MAX_DESCRIPTION = 3000;

export const emptyAnswers = {
  isRole: false,
  types: [],
  projectName: "",
  details: {},
  description: "",
  links: "",
  features: [],
  have: [],
  currency: "INR",
  budget: "",
  timeline: "",
  support: "",
  role: { title: "", pay: "" },
};

export const emptyContact = { name: "", email: "", phone: "", company: "", method: "Email", website: "" };

const PROJECT_STEPS = [
  { id: "project", label: "Project" },
  { id: "details", label: "Details" },
  { id: "features", label: "Features" },
  { id: "plan", label: "Budget" },
  { id: "contact", label: "Contact" },
  { id: "review", label: "Review" },
];
const ROLE_STEPS = [
  { id: "project", label: "Project" },
  { id: "role", label: "The role" },
  { id: "contact", label: "Contact" },
  { id: "review", label: "Review" },
];
export const getSteps = (answers) => (answers.isRole ? ROLE_STEPS : PROJECT_STEPS);

export const getTypes = (answers) => projectTypes.filter((type) => answers.types.includes(type.id));
export const detailKey = (typeId, questionId) => `${typeId}.${questionId}`;
const featureLabels = (ids) => features.filter((item) => ids.includes(item.id)).map((item) => item.label);

export const needsPhone = (contact) => contact.method === "Phone call" || contact.method === "WhatsApp";

// Returns { field: message } for one step. An empty object means the step is complete.
export const validateStep = (stepId, answers, contact) => {
  const errors = {};

  if (stepId === "project" && !answers.isRole && !getTypes(answers).length) errors.types = "Choose at least one to continue.";
  if (stepId === "role") {
    if (!answers.role.title.trim()) errors.roleTitle = "Enter the job title.";
    if (!answers.role.kind) errors.kind = "Choose the kind of role.";
  }
  if ((stepId === "details" || stepId === "role") && answers.description.trim().length < MIN_DESCRIPTION) {
    errors.description = `Write a little more, at least ${MIN_DESCRIPTION} characters.`;
  }
  if (stepId === "plan") {
    if (!answers.budget) errors.budget = `Choose a range, or pick “${NOT_SURE_BUDGET}”.`;
    if (!answers.timeline) errors.timeline = "Choose a timeline, or pick “No fixed date”.";
  }
  if (stepId === "contact") {
    if (!contact.name.trim()) errors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) errors.email = "Enter an email like name@example.com.";
    const digits = contact.phone.replace(/\D/g, "");
    if (needsPhone(contact) && !digits) errors.phone = `Add a number so I can reach you by ${contact.method === "WhatsApp" ? "WhatsApp" : "phone"}.`;
    else if (contact.phone.trim() && (digits.length < 7 || digits.length > 15)) errors.phone = "Check the number. It should have 7 to 15 digits.";
  }
  return errors;
};

// The answers as label/value rows, each tagged with the step that edits it.
export const getBriefRows = (answers) => {
  const rows = [];
  const add = (step, label, value) => {
    const text = Array.isArray(value) ? value.join(", ") : String(value || "").trim();
    if (text) rows.push({ step, label: label.replace("?", ""), value: text });
  };

  if (answers.isRole) {
    add("project", "Request", "Job or internship");
    add("role", "Job title", answers.role.title);
    roleQuestions.forEach((question) => add("role", question.label, answers.role[question.id]));
    add("role", "Pay", answers.role.pay);
    add("role", "Description", answers.description);
    add("role", "Links", answers.links);
    return rows;
  }

  const types = getTypes(answers);
  add("project", "Building", types.map((type) => type.label));
  add("details", "Name", answers.projectName);
  types.forEach((type) => type.questions.forEach((question) => add("details", question.label, answers.details[detailKey(type.id, question.id)])));
  add("details", "Description", answers.description);
  add("details", "Links", answers.links);
  add("features", "Features", featureLabels(answers.features));
  add("features", "Already have", answers.have);
  add("plan", "Budget", answers.budget);
  add("plan", "Timeline", answers.timeline);
  add("plan", "After launch", answers.support);
  return rows;
};

// What /api/hire stores. The description comes first because the admin list previews the start of the message.
export const buildPayload = (answers, contact) => {
  const otherRows = getBriefRows(answers)
    .filter((row) => row.label !== "Description")
    .map((row) => `${row.label}: ${row.value}`);
  const projectType = answers.isRole
    ? `Job: ${answers.role.kind}`
    : getTypes(answers).map((type) => type.label).join(", ");

  return {
    name: contact.name.trim(),
    email: contact.email.trim(),
    phone: contact.phone.trim(),
    company: contact.company.trim(),
    website: contact.website,
    subject: (answers.isRole ? answers.role.title : answers.projectName).trim() || projectType,
    projectType,
    budget: answers.isRole ? answers.role.pay.trim() || "Not stated" : answers.budget,
    timeline: answers.isRole ? answers.role.start || "Not stated" : answers.timeline,
    message: [answers.description.trim(), "", ...otherRows, `Contact by: ${contact.method}`].join("\n"),
  };
};
