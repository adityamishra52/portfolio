// The services shown on /services, the homepage and the footer.
// Plain data with no imports: scripts/prerender-routes.mjs loads this file too.
//
// Prices and timelines: `startingPrice` is a number in rupees, and `priceCovers` says what that price
// includes. `timeline` is text, for example "3 to 4 weeks". Leave a field empty ("") to hide it. With no
// price, the page only says that a written price and timeline come before any work starts.
//
// After changing a price: also change it in public/llms.txt. After adding a service: add its address to public/sitemap.xml and public/llms.txt.
export const QUOTE_NOTE = "You get a written price and timeline before any work starts.";
export const PRICE_NOTE =
  "The final price depends on your requirements and is agreed in writing before work starts. Domain, hosting, Razorpay fees and paid AI services cost extra where they apply.";

export const services = [
  {
    slug: "business-website-development",
    name: "Business websites",
    icon: "website",
    startingPrice: 4999,
    priceCovers: "Up to 5 simple pages, mobile-friendly, with a contact form",
    timeline: "",
    metaTitle: "Business Website Development in Bangalore",
    metaDescription:
      "Business websites in Bangalore, designed and built by one developer: clear pages, a working enquiry form, fast loading and Google basics. Get a free quote.",
    keywords: ["business website development Bangalore", "website developer in Bangalore", "small business website"],
    title: "Business website development in Bangalore",
    card: "A clear, fast website that explains what you do and makes it easy to contact you.",
    summary:
      "I design and build websites for businesses in Bangalore and across India: clear pages for what you offer, an enquiry form that reaches you, and fast loading on a phone.",
    intro: [
      "Before someone calls you, they often look you up. Your website should answer their first questions: what you do, where you work, and how to reach you. I plan the pages around those questions, then design and build them.",
      "I work on my own, so the person you explain your business to is also the person who builds the site.",
    ],
    includesTitle: "What your website can include",
    includes: [
      { title: "Pages planned around your customers", text: "Usually home, services, about and contact. If one good page is enough, I will say so." },
      { title: "A layout made for phones", text: "Text you can read without zooming, and buttons to call or message you within easy reach." },
      { title: "An enquiry form", text: "Each message is saved and also sent to your email, so nothing depends on one inbox." },
      { title: "Content you can change yourself", text: "An optional admin panel for updating text, photos and news without a developer." },
      { title: "The Google basics", text: "Page titles, descriptions, a sitemap and structured data, so search engines can read every page." },
      { title: "Help with going live", text: "Connecting your domain, then checking links, forms, browsers and screen sizes before launch." },
    ],
    extra: {
      title: "New website, or a better version of the old one?",
      text: "Both are fine. If you already have a site, send its address with your request. It may only need part of this:",
      items: [
        "A redesign, when the content is right but the site looks dated or is hard to use on a phone.",
        "A speed and bug fix, when pages load slowly, break or do not send enquiries.",
        "A search clean-up, when pages are missing from Google or show the wrong title.",
        "A new build, when changing the old site would take longer than replacing it.",
      ],
    },
    proofTitle: "Websites I have built",
    proof: [
      {
        href: "/",
        title: "This portfolio",
        image: "/share-card.jpg",
        imageAlt: "Share card for the Aditaya Kumar Mishra portfolio website",
        text: "The site you are reading is my own work: the design, the project request form, the private admin area behind it and the search setup of each page.",
        link: "See the homepage",
      },
      {
        project: "support-kindness",
        text: "My community support website, with public pages for each initiative, a photo gallery, transparency reports, and an admin dashboard for posting updates and pictures.",
      },
    ],
    faqs: [
      {
        q: "How much does a business website cost?",
        a: "The starting price on this page covers up to 5 simple pages with a contact form. More pages, an admin panel or special features add to it. Send those details through the Hire Me form and I will reply with questions or first ideas, then a written price. Asking is free.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes, if we include an admin panel. Care Contribution works this way: updates and photos are added from a dashboard. If your content rarely changes, leaving it out keeps the project smaller, and you can ask me when something needs editing.",
      },
      {
        q: "Do I need to have the text and photos ready?",
        a: "No, but it helps. The request form asks what you already have, such as text, images, designs or a domain. If you only have an idea, we start by agreeing on the pages and what each one needs to say.",
      },
      {
        q: "Will my website be first on Google?",
        a: "Nobody can honestly promise a position. I make sure Google can find, read and describe each page correctly. After that, your ranking depends on your competition, your content and time.",
      },
      {
        q: "Do you only work with businesses in Bangalore?",
        a: "No. I am based in Bangalore and also work remotely. We can talk by email, phone, WhatsApp or video meeting, whichever suits you.",
      },
    ],
  },
  {
    slug: "online-store-development",
    name: "Online stores",
    icon: "store",
    startingPrice: 14999,
    priceCovers: "Product catalog, cart, Razorpay payments and a basic admin panel",
    timeline: "",
    metaTitle: "Online Store Development with Razorpay",
    metaDescription:
      "Online stores for Indian businesses with Razorpay payments, Pay on Delivery, order emails and an admin panel you run yourself. See ShopEase, then get a quote.",
    keywords: ["online store development", "ecommerce website with Razorpay", "ecommerce developer Bangalore"],
    title: "Online store development with Razorpay payments",
    card: "A shop with Razorpay payments, Pay on Delivery, order emails and an admin panel you run.",
    summary:
      "I build online stores where shoppers can find a product, check that you deliver to them, pay through Razorpay or on delivery, and follow the order by email.",
    intro: [
      "A store is really two things: the shop your customers see, and the screens you use every day to add products, change prices and send out orders. The second part decides whether the store is easy to live with, so I give it the same care as the first.",
      "You can judge this before you contact me. ShopEase is my own clothing store project, and it is live. Browse it, add something to the cart and see how the steps feel.",
    ],
    includesTitle: "What the store can do",
    includes: [
      { title: "Product pages that sell clearly", text: "Categories, search, sorting, sizes, photos, reviews and answers to common questions." },
      { title: "Razorpay checkout", text: "Each payment is verified on the server before the order is marked as paid. Pay on Delivery can sit beside it." },
      { title: "Delivery rules", text: "Choose the states and districts you serve, for the whole store or for one product. Shoppers can check before they buy." },
      { title: "Order emails with tracking", text: "A confirmation, then an update when the status changes, with a private link that opens without signing in." },
      { title: "An admin panel", text: "Orders, products, categories, customers, reviews, homepage banners and sales charts in one place." },
      { title: "Products Google can read", text: "Price and stock in structured data, a sitemap that updates itself, and a Google Shopping feed." },
    ],
    extra: {
      title: "What to have ready before the store opens",
      text: "The building work is mine. These parts come from you, and starting early on them avoids delays:",
      items: [
        "A Razorpay account in your business's name. Razorpay checks your business documents before you can take live payments.",
        "A product list with prices, sizes or variants, stock and clear photos.",
        "Where you deliver, what you charge for it and whether you accept Pay on Delivery.",
        "Your rules for returns, refunds and cancellations, because the store has to show them.",
      ],
    },
    proofTitle: "A working example",
    proof: [
      {
        project: "shopease",
        text: "My own online store project for shirts and jeans, with delivery across India. It covers browsing, cart, Razorpay and Pay on Delivery, order emails with tracking links, and the admin panel that runs it all.",
      },
    ],
    faqs: [
      {
        q: "Which payment methods can my customers use?",
        a: "Through Razorpay they can pay by UPI, card or netbanking. You can also offer Pay on Delivery. Razorpay charges its own fee on payments, so check its current rates when you plan your prices.",
      },
      {
        q: "Can I run the store without a developer?",
        a: "Yes, that is what the admin panel is for. In ShopEase the owner can edit products, change an order's status, update the homepage banner, set delivery rules and change business details without touching code.",
      },
      {
        q: "Should I use a ready-made store platform instead?",
        a: "Sometimes. If a monthly platform already does everything you need, it can be the quicker start. A custom store makes sense when you want your own delivery rules, checkout or admin screens, or do not want to depend on a platform subscription. You still pay for hosting and payment fees.",
      },
      {
        q: "Can the store connect to my courier company?",
        a: "ShopEase does not do this yet: the order status is updated from its admin panel. If your courier offers a way for other software to connect, I can look at it and include it in the written scope.",
      },
      {
        q: "Can I start with only a few products?",
        a: "Yes. A small first version with a few products and one payment method is a sensible way to begin. You can add products from the admin panel at any time, and new features later.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    name: "Custom software and dashboards",
    icon: "software",
    startingPrice: 19999,
    priceCovers: "One small internal tool or dashboard",
    timeline: "",
    metaTitle: "Custom Software and Dashboard Development",
    metaDescription:
      "Custom software, dashboards and internal tools that replace spreadsheets and paper registers. Built around how your team works, with a written quote first.",
    keywords: ["custom software development Bangalore", "business dashboard development", "internal tools developer"],
    title: "Custom software, dashboards and internal tools",
    card: "One place for your orders, customers, stock or reports, in place of scattered spreadsheets.",
    summary:
      "When a spreadsheet or paper register can no longer keep up, I build a tool that fits the way your team works: enter a record once, see what is pending and pull a report when you need it.",
    intro: [
      "Ready-made software asks you to change how you work. Custom software goes the other way. We start from what your team does today, who does it and where time is lost, and build only the screens that help.",
      "It does not have to be big. A first version that does one job well is easier to pay for, quicker to test and simpler to change once people have used it.",
    ],
    includesTitle: "What the tool can include",
    includes: [
      { title: "Sign-in and access", text: "Staff see the screens they need. Sensitive pages stay limited to the people you choose." },
      { title: "Records you can search", text: "Customers, orders, stock, bills or staff details, with filters in place of endless scrolling." },
      { title: "A dashboard", text: "The few numbers you check every day, with charts that come from your live records." },
      { title: "Excel in and out", text: "Bring in the sheets you already have, and export again for your accountant or a meeting." },
      { title: "Alerts", text: "An email when an order arrives, stock runs low or an approval is waiting." },
      { title: "Links to other tools", text: "Payments, email and other services you use, where they allow outside software to connect." },
    ],
    extra: {
      title: "Signs that a spreadsheet is no longer enough",
      text: "If two or three of these sound familiar, a small tool is worth a conversation:",
      items: [
        "People keep separate copies of the same file, and nobody is sure which one is right.",
        "The weekly report means copying numbers by hand from several places.",
        "Only one person understands how the sheet works.",
        "You cannot tell who changed a figure, or when.",
        "Customers wait while someone looks up their order.",
      ],
    },
    proofTitle: "An admin system I have built",
    proof: [
      {
        project: "shopease",
        title: "The ShopEase admin panel",
        text: "Behind my ShopEase store project is a private business system: sales charts, order management, products and categories, customers, reviews, delivery restrictions and business settings. It is built so an owner who does not write code can run the shop. The public pages are open to try; the admin panel is described on the project page.",
      },
    ],
    faqs: [
      {
        q: "Can you move our data from Excel or Google Sheets?",
        a: "Usually, yes. Send a sample with private details removed and I can check how clean it is. Mixed date formats and duplicate rows are common, so cleaning up the data is best planned as part of the work.",
      },
      {
        q: "Will it run in the browser or be installed on our computers?",
        a: "For most teams a browser tool is simpler: nothing to install, and it opens on any computer or phone. If you need something for Windows or Mac, or a browser extension, choose that in the request form and we can discuss it.",
      },
      {
        q: "Can we start with one department or one task?",
        a: "Yes, and I recommend it. Pick the task that wastes the most time, use the tool for a while, then decide what to add. Later parts can be quoted separately.",
      },
      {
        q: "Where is our data stored?",
        a: "In an online database with sign-in protection. My own projects use MongoDB. We agree on where it is hosted, whose name the accounts are in and who has access before anything is built.",
      },
      {
        q: "Can it work with the software we already use?",
        a: "That depends on the software. If it offers a connection for other programs, or can export files, there is normally a way. Name it in your request and I will check before giving you a price.",
      },
      {
        q: "What happens when we need changes later?",
        a: "The request form asks whether you want the project handed over or looked after once it is built. If you choose handover, you can still come back with a new request.",
      },
    ],
  },
  {
    slug: "ai-tools-and-automation",
    name: "AI tools and automation",
    icon: "ai",
    startingPrice: 9999,
    priceCovers: "One simple automation or chatbot",
    timeline: "",
    metaTitle: "AI Tools and Business Automation",
    metaDescription:
      "AI tools and automation that draft posts, read documents and send routine emails, while a person keeps the final say. See SocialBot and OptiResume.",
    keywords: ["AI tools for business", "business automation developer", "AI automation Bangalore"],
    title: "AI tools and automation for everyday work",
    card: "Tools that draft posts, read documents and handle routine steps, with you approving the result.",
    summary:
      "I build tools that take over repeated work, such as drafting posts, reading documents and sending routine emails, and leave the final decision with a person.",
    intro: [
      "Start with the task, not the technology. Tell me what someone on your team does again and again, and how you know when it is done well. Sometimes AI is the right answer. Often a plain automation, with no AI at all, is cheaper and more predictable.",
      "I have built both kinds into my own products, so I can show you what works, what needs checking and what it costs to run.",
    ],
    includesTitle: "What an AI tool or automation can do",
    includes: [
      { title: "Writing assistants", text: "First drafts in the shape you need. SocialBot writes a separate post for each platform, in English, Hinglish or Hindi." },
      { title: "Document tools", text: "Upload a file, pull out what matters, suggest improvements and export it again as PDF or Word." },
      { title: "Scheduled jobs", text: "Posts, reports or reminders that go out at a set time without someone remembering to do it." },
      { title: "Email automation", text: "Templates, sending in batches and unsubscribe links." },
      { title: "An approval step", text: "A review screen where a person can edit or reject a draft before anyone outside sees it." },
      { title: "Visible running costs", text: "A record of what the AI has cost, so the bill is not a surprise." },
    ],
    extra: {
      title: "Where AI helps, and where it should not decide",
      text: "AI is good at first drafts, summaries, sorting messages and pulling details out of documents. I would keep a person or ordinary code in charge of:",
      items: [
        "Totals, taxes and anything else that needs an exact calculation.",
        "Medical, legal or financial decisions about a person.",
        "Messages that go out in your name with nobody checking them.",
        "Tasks where one wrong answer costs more than the time saved.",
      ],
    },
    proofTitle: "AI products I have built",
    proof: [
      {
        project: "socialbot",
        text: "My AI social media studio. It writes, scores and publishes posts for LinkedIn, Facebook and Instagram, runs scheduled bots and email campaigns, and shows the cost of its AI writing. Accounts are created by its admin, so the live app opens on a sign-in page.",
      },
      {
        project: "optiresume",
        text: "My AI resume builder. It reads an uploaded resume, helps rewrite it, shows a live preview and exports to PDF, Word or HTML from a user dashboard.",
      },
    ],
    faqs: [
      {
        q: "Will the AI make things up?",
        a: "It can, so the tool has to be designed for that. SocialBot's manuscript writer, for example, may only cite sources it found in research or that the user added, and any others are removed. For anything that leaves your business, I also recommend a review step.",
      },
      {
        q: "What does an AI tool cost to run each month?",
        a: "AI providers normally charge by usage, and that is separate from the cost of building the tool. It depends on how much text you process and which model you choose. We can test with a few real examples first, so you have an estimate before you decide.",
      },
      {
        q: "Is my business data safe with an AI tool?",
        a: "Text has to be sent to the AI provider to be processed, so we decide first what may be sent and what must stay out. You should also read the provider's data terms. If the data is too sensitive, a plain automation may be the better choice.",
      },
      {
        q: "Can you add a chatbot to my website or WhatsApp?",
        a: "A chatbot can sit on your website, inside your app, or on WhatsApp or Telegram. Messaging apps have their own rules and account setup, so tell me where your customers contact you today and I will check what is possible.",
      },
      {
        q: "Which AI do you use?",
        a: "SocialBot runs on Google Gemini, with a backup model for when one is busy. For your project the choice depends on the task, the languages you need and your running budget.",
      },
    ],
  },
];

export const servicesPage = {
  path: "/services",
  title: "Websites, online stores and custom software for your business",
  summary:
    "I am a full stack developer in Bangalore, working with businesses here and remotely across India. Choose the closest match below, or describe the problem and I will suggest an approach.",
  chooserTitle: "Not sure which one you need?",
  chooser: [
    { need: "People cannot find us online, or our site looks dated.", slug: "business-website-development" },
    { need: "We take orders on WhatsApp or by phone and want customers to pay online.", slug: "online-store-development" },
    { need: "Our records live in spreadsheets and reports take hours.", slug: "custom-software-development" },
    { need: "Someone spends every day on the same writing, sorting or sending.", slug: "ai-tools-and-automation" },
  ],
};

export const servicePath = (service) => `/services/${service.slug}`;
export const getServiceBySlug = (slug) => services.find((service) => service.slug === slug);

export const formatPrice = (service) => (service.startingPrice ? `From ₹${service.startingPrice.toLocaleString("en-IN")}` : "");

// schema.org data. Every value here is also visible on the page.
export const serviceSchema = (service, siteUrl) => ({
  "@type": "Service",
  "@id": `${siteUrl}${servicePath(service)}#service`,
  name: service.title,
  serviceType: service.name,
  description: service.summary,
  url: `${siteUrl}${servicePath(service)}`,
  provider: { "@id": `${siteUrl}/#person` },
  areaServed: [
    { "@type": "City", name: "Bangalore" },
    { "@type": "Country", name: "India" },
  ],
  ...(service.startingPrice
    ? {
        offers: {
          "@type": "Offer",
          description: service.priceCovers,
          url: `${siteUrl}${servicePath(service)}`,
          // minPrice, not price: the page says "From".
          priceSpecification: { "@type": "PriceSpecification", minPrice: service.startingPrice, priceCurrency: "INR" },
        },
      }
    : {}),
});

export const serviceListSchema = (siteUrl) => ({
  "@type": "ItemList",
  "@id": `${siteUrl}/services#list`,
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.name,
    url: `${siteUrl}${servicePath(service)}`,
  })),
});
