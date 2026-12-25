export const CONTACT = {
  phone1: "+91 73055 68806",
  phone2: "+91 73056 19548",
  tel1: "+917305568806",
  tel2: "+917305619548",
  email: "sandbox.studio.in@gmail.com",
  location: "Chennai, Tamil Nadu, India",
  whatsapp1: "https://wa.me/917305568806",
};

export type Service = {
  slug: string;
  num: string;
  title: string;
  short: string;
  tagline: string;
  description: string;
  includes: string[];
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "custom-website-development",
    num: "01",
    title: "Custom Website Development",
    short: "Websites built around your brand",
    tagline: "Tailor-made, high-performance websites",
    description:
      "We design and develop tailor-made, high-performance websites built around your brand and business objectives — no template constraints, no dead weight, just a site engineered for speed, search visibility and conversion.",
    includes: [
      "Business websites",
      "Corporate websites",
      "Custom web development",
      "Responsive website design",
      "Landing pages",
      "Marketing websites",
      "Corporate portals",
      "CMS integration",
      "SEO-ready development",
    ],
    deliverables: [
      "A custom design built around your brand",
      "Fast, responsive development tuned for Core Web Vitals",
      "SEO-ready structure with clean URLs and schema",
      "Easy content management",
    ],
  },
  {
    slug: "business-automation",
    num: "02",
    title: "Business Automation",
    short: "Workflows that run themselves",
    tagline: "Eliminate repetitive manual work",
    description:
      "We connect your tools and workflows to eliminate repetitive manual work and improve operational efficiency — from lead capture to invoicing, reporting and follow-ups.",
    includes: [
      "Workflow automation",
      "CRM and ERP integration",
      "API integration",
      "Lead management automation",
      "Automated follow-ups",
      "Reporting automation",
      "Customer support workflows",
      "Human-in-the-loop approval systems",
    ],
    deliverables: [
      "A map of your highest-payback automations",
      "Connected tools with reliable data flow",
      "Human-in-the-loop checkpoints where judgement matters",
      "Measured time saved, workflow by workflow",
    ],
  },
  {
    slug: "ecommerce-development",
    num: "03",
    title: "eCommerce Development",
    short: "Online stores that sell",
    tagline: "Seamless shopping experiences",
    description:
      "We build online stores that provide a seamless shopping experience and support business growth — with payments, inventory, order management and recovery flows handled end to end.",
    includes: [
      "Shopify development",
      "WooCommerce development",
      "Custom eCommerce development",
      "Next.js storefronts",
      "Payment gateway integration",
      "Razorpay and Stripe",
      "UPI and card payments",
      "Product and inventory management",
      "Abandoned-cart recovery",
      "Order management",
    ],
    deliverables: [
      "A storefront designed to convert",
      "Payments, tax and shipping configured",
      "Product, inventory and order management set up",
      "Abandoned-cart recovery and conversion tracking",
    ],
  },
  {
    slug: "seo-services",
    num: "04",
    title: "SEO Services",
    short: "Found on Google",
    tagline: "Visibility that compounds",
    description:
      "We help businesses improve online visibility and attract relevant organic traffic — starting with a technically sound foundation, then local presence, content and authority.",
    includes: [
      "Technical SEO",
      "Local SEO",
      "Keyword research",
      "On-page optimization",
      "Google Business Profile optimization",
      "Content strategy",
      "Structured data",
      "SEO audits",
      "Performance reporting",
    ],
    deliverables: [
      "A technical audit with a prioritised fix list",
      "An optimised Google Business Profile",
      "On-page and structured-data improvements",
      "Monthly reporting on what is moving",
    ],
  },
  {
    slug: "website-maintenance",
    num: "05",
    title: "Website Maintenance",
    short: "Long-term care",
    tagline: "Secure, updated and monitored",
    description:
      "We keep websites secure, updated, monitored and performing reliably — so the site you launched keeps working for your business long after go-live.",
    includes: [
      "Website monitoring",
      "Security updates",
      "Daily backups",
      "Performance optimization",
      "Content updates",
      "Technical support",
      "Ongoing improvements",
    ],
    deliverables: [
      "Uptime monitoring and alerts",
      "Security patches and daily backups",
      "Performance reviews",
      "Priority technical support",
    ],
  },
];

export type ProcessStep = {
  n: number;
  phase: string;
  title: string;
  summary: string;
  detail: string;
  client: string[];
  studio: string[];
  outcome: string;
};

export const PROCESS: ProcessStep[] = [
  { n: 1, phase: "Start", title: "Client Inquiry", summary: "Tell us what you want to build — your idea, requirement, or business need.", detail: "Every project starts with a hello. Share your idea, requirement, or business need — even a rough sketch is enough to begin.", client: ["Share your idea or requirement", "Tell us the goal behind it"], studio: ["Acknowledge and log your inquiry", "Schedule an intro call"], outcome: "Your idea is on our desk" },
  { n: 2, phase: "Plan", title: "Discovery & Consultation", summary: "We get to know your business, goals, and audience.", detail: "We connect on a call, in person, or however suits you — to understand your business, goals, audience, challenges, and what success looks like.", client: ["Walk us through your business", "Share goals and challenges"], studio: ["Run the discovery session", "Probe audience and market", "Map success metrics"], outcome: "A clear picture of the project" },
  { n: 3, phase: "Plan", title: "Requirement Analysis", summary: "Your needs become a clear, documented scope.", detail: "We convert everything from discovery into clear functional and technical requirements — so nothing is lost in translation.", client: ["Provide business requirements", "Confirm priorities and must-haves"], studio: ["Convert into technical specifications", "Define scope, dependencies, and risks"], outcome: "A documented requirement baseline" },
  { n: 4, phase: "Plan", title: "Proposal & Quotation", summary: "A tailored scope, timeline, and transparent pricing.", detail: "We prepare a custom proposal — project scope, features, estimated timeline, technology, and cost. You review it and approve.", client: ["Review the proposal", "Approve scope and budget"], studio: ["Scope, timeline, and pricing", "List deliverables and tech stack"], outcome: "Scope and pricing, agreed" },
  { n: 5, phase: "Design", title: "Strategy & Planning", summary: "We map the roadmap, architecture, and milestones.", detail: "Before pixels or code, we plan the build — technical architecture, roadmap, content structure, and milestones — so everyone knows the route.", client: ["Confirm priorities and deadlines", "Provide content and assets"], studio: ["Technical architecture", "Roadmap and milestones", "Content structure"], outcome: "A build-ready plan" },
  { n: 6, phase: "Design", title: "UI/UX Design", summary: "We design how it looks and behaves — before we build.", detail: "Wireframes, user flows, and visual concepts. You review the showcase and we refine until it is approved.", client: ["Review the design showcase", "Share feedback"], studio: ["Wireframes and user flows", "Prototypes and visual concepts"], outcome: "An approved visual blueprint" },
  { n: 7, phase: "Build", title: "Development", summary: "We build the actual product, clean and to spec.", detail: "Frontend and backend, database, APIs, integrations, and AI — built against the approved scope and design.", client: ["Provide access and inputs as needed", "Review progress milestones"], studio: ["Frontend and backend", "Database, APIs, and integrations", "AI and automation"], outcome: "The product built to spec" },
  { n: 8, phase: "Build", title: "Testing & Refinement", summary: "Thorough testing before you ever see it.", detail: "We test functionality, responsiveness, performance, and compatibility — then polish until it is stable and ready for your review.", client: ["Run user-acceptance checks", "Report any issues"], studio: ["Functionality and UX testing", "Performance and compatibility", "Bug fixes and polish"], outcome: "A stable version for review" },
  { n: 9, phase: "Launch", title: "Deployment", summary: "Your product goes live.", detail: "We deploy to the agreed production environment and complete the launch configuration — so it is truly ready for the world.", client: ["Confirm go-live date and scope"], studio: ["Deploy to production", "Launch configuration and checks"], outcome: "Your site or app goes live" },
  { n: 10, phase: "Launch", title: "Domain & Hosting", summary: "Your domain, hosting, and security are set up right.", detail: "We configure your domain, hosting environment, SSL, and backups — the quiet infrastructure that keeps you online.", client: ["Provide domain and account access"], studio: ["Hosting setup and SSL", "Backups and security", "Domain configuration"], outcome: "A secure, always-on home" },
  { n: 11, phase: "Launch", title: "SEO & Analytics", summary: "Search setup and measurement from day one.", detail: "Technical SEO, Search Console, sitemaps, and analytics — so you are findable and can see what works from launch.", client: ["Verify analytics access"], studio: ["Technical SEO setup", "Sitemaps and Search Console", "Analytics and tracking"], outcome: "Findable and measurable" },
  { n: 12, phase: "Launch", title: "Handover", summary: "The project — and its keys — are handed to you.", detail: "We hand over the completed project with all agreed assets, access, and documentation — plus a walkthrough so you feel confident.", client: ["Receive access and credentials", "Walk through the product"], studio: ["Handover walkthrough", "Documentation and assets", "Transfer admin access"], outcome: "Delivered to the client" },
  { n: 13, phase: "Grow", title: "Maintenance & Growth", summary: "The product keeps improving — on your terms, optionally.", detail: "Your relationship does not have to end at launch. We can keep supporting and improving your digital product through separate, ongoing services.", client: ["Choose services and priorities"], studio: ["Maintenance and updates", "SEO, security, and performance", "New features and AI enhancements"], outcome: "A partner for the long run" },
];

export type Project = {
  slug: string;
  name: string;
  tag: string;
  category: string;
  type: string;
  description: string;
  requirements: string;
  challenges: string;
  approach: string;
  stack: string[];
  image: string;
  placeholder?: boolean;
};

const P = (
  slug: string,
  name: string,
  tag: string,
  category: string,
  description: string,
  requirements: string,
  challenges: string,
  approach: string,
  stack: string[],
): Project => ({ slug, name, tag, category, type: "Custom website", description, requirements, challenges, approach, stack, image: `/work/${slug}.jpg` });

export const PROJECTS: Project[] = [
  P("stackline", "Stackline", "Product studio", "Technology / Product studio", "A sharp, product-led website for a digital product studio — clean sections, confident typography and a layout that puts the work front and centre.", "A website that presents product work with the polish of a studio that ships software, not templates.", "Communicating depth of product craft without overwhelming visitors with dense case-study text.", "An editorial layout with oversized type, generous whitespace and a strong visual rhythm from hero to contact.", ["Custom design", "Responsive build", "CMS-ready structure"]),
  P("peregrine", "Peregrine", "Travel", "Travel & Tourism", "A travel website designed to make destinations feel immediate — immersive imagery, effortless browsing and a clear path from inspiration to enquiry.", "Inspire travellers visually while keeping booking and enquiry paths frictionless.", "Rich imagery can easily slow a travel site down; performance and beauty had to coexist.", "Optimised imagery, a calm visual hierarchy and calls to action placed where intent peaks.", ["Custom design", "Image optimisation", "Responsive build"]),
  P("maple-leaf", "Maple Leaf Vet", "Veterinary care", "Healthcare / Veterinary", "A warm, trustworthy website for a veterinary practice — clear services, easy appointments and reassurance for worried pet owners.", "Make services, team and appointment booking effortless for pet owners on mobile.", "Clinical information can feel cold; the site needed warmth without losing credibility.", "Friendly copy, clear service sections and prominent contact and booking actions throughout.", ["Custom design", "Local SEO structure", "Responsive build"]),
  P("verdant", "Verdant", "Garden design", "Home & Garden", "An elegant website for a garden design studio — lush visuals, portfolio-led storytelling and an enquiry flow that matches the craft of the work.", "Present garden projects as visual stories and convert admirers into enquiries.", "Large imagery is essential to the brand but risky for page speed.", "Compressed, modern-format imagery with a gallery-first layout and a short enquiry form.", ["Custom design", "Gallery build", "Performance tuning"]),
  P("owen", "The Owen", "Boutique hotel", "Hospitality", "A boutique hotel website with a cinematic feel — rich photography, calm typography and a booking path that never interrupts the atmosphere.", "Sell the experience first, then make reservations effortless.", "Hotel sites often bury booking under decoration; clarity and mood had to be balanced.", "Full-bleed imagery, restrained text and a persistent, unobtrusive booking action.", ["Custom design", "Booking integration", "Responsive build"]),
  P("aria-sons", "Aria & Sons", "Bespoke tailoring", "Retail / Fashion", "A refined website for a bespoke tailoring house — heritage storytelling, meticulous detail and appointment booking for consultations.", "Convey craftsmanship and heritage while making appointments simple to request.", "Luxury presentation can easily become slow or inaccessible on mobile.", "Editorial typography, fine detail imagery and a streamlined appointment form.", ["Custom design", "Appointment flow", "Responsive build"]),
  P("morning-loaf", "Morning Loaf", "Bakery", "Food & Bakery", "A cheerful, appetite-first website for a bakery — fresh products, opening hours and online ordering cues that work beautifully on phones.", "Showcase fresh bakes and make ordering and visiting effortless.", "Daily-changing products need a structure that stays fresh without constant redesign.", "A simple product rhythm, prominent hours/location and mobile-first ordering actions.", ["Custom design", "Product sections", "Local SEO structure"]),
  P("northgate", "Northgate", "School", "Education", "A clear, structured website for a school — admissions, academics and community information organised for parents, students and staff.", "Serve three audiences with different needs from one calm, navigable site.", "Schools accumulate information fast; structure had to stay findable as content grows.", "A disciplined information architecture with audience-based navigation and search-friendly pages.", ["Custom design", "CMS integration", "Responsive build"]),
  P("grove-motors", "Grove Motors", "Classic cars", "Automotive", "A characterful website for a classic car specialist — inventory presentation, heritage storytelling and enquiry paths for serious buyers.", "Present classic cars as objects of desire with enough detail for serious enquiries.", "Inventory changes constantly; the layout needed to handle new listings gracefully.", "Large-format vehicle cards, rich detail sections and a direct enquiry flow per car.", ["Custom design", "Inventory presentation", "Responsive build"]),
  P("atelier-north", "Atelier North", "Interiors", "Interiors & Design", "A minimal, gallery-like website for an interiors studio — projects presented like exhibitions, with enquiry focused and uncluttered.", "Let the interiors speak while keeping the studio's process and contact effortless to find.", "Minimal design can hide the conversion path entirely if taken too far.", "Gallery-led pages with quiet but persistent enquiry actions and clear process notes.", ["Custom design", "Gallery build", "Responsive build"]),
  P("halstead", "Halstead & Main", "Real estate", "Real Estate", "A confident real estate website — listings presented clearly, neighbourhood context and enquiry flows built for both buyers and sellers.", "Make listings scannable and enquiries one tap away on mobile.", "Property photography is heavy; listings pages had to stay fast.", "Optimised listing imagery, filter-friendly structure and tap-first enquiry actions.", ["Custom design", "Listing presentation", "Responsive build"]),
  P("stillwater", "Stillwater", "Spa", "Wellness / Spa", "A serene website for a spa — calm pacing, treatment clarity and booking that feels as restorative as the treatments themselves.", "Create calm online while making treatments and booking instantly clear.", "Serenity and sales information often fight each other on spa sites.", "Slow, spacious layouts with treatment details and booking woven in gently.", ["Custom design", "Booking integration", "Responsive build"]),
  P("copper-kettle", "Copper Kettle", "Coffee roastery", "Food & Beverage", "A warm, craft-led website for a coffee roastery — beans, brewing stories and wholesale/retail paths kept beautifully simple.", "Tell the roasting story while making buying beans effortless.", "Retail and wholesale audiences need different paths from the same homepage.", "Split journeys for retail and wholesale with a shared, craft-first visual language.", ["Custom design", "Product sections", "Responsive build"]),
  P("lumen", "Lumen & Co.", "Lighting", "Retail / Lighting", "A luminous website for a lighting brand — products presented in atmospheric settings with specifications kept precise and readable.", "Balance atmosphere with the technical detail lighting buyers need.", "Moody imagery can hide product information if design isn't disciplined.", "Atmospheric imagery paired with clean specification tables and clear enquiry actions.", ["Custom design", "Product presentation", "Responsive build"]),
  P("ironmark", "Ironmark", "Strength coaching", "Fitness / Coaching", "A bold, high-energy website for a strength coaching brand — programmes, coaching credibility and trial bookings front and centre.", "Convert motivation into trial bookings without diluting the brand's edge.", "Bold design can overwhelm; the booking path had to stay obvious.", "Strong typography, programme cards and a persistent trial-booking action.", ["Custom design", "Booking flow", "Responsive build"]),
  P("clearwater", "Clearwater Dental", "Dental practice", "Healthcare / Dental", "A reassuring website for a dental practice — treatments explained plainly, team trust signals and one-tap appointment booking.", "Reduce anxiety with clarity: treatments, pricing signals and easy booking.", "Dental sites often overwhelm with jargon and buried contact details.", "Plain-language treatment pages, visible credentials and mobile-first booking.", ["Custom design", "Local SEO structure", "Responsive build"]),
  P("maison-ember", "Maison Ember", "Restaurant", "Hospitality / Restaurant", "A moody, elegant restaurant website — menus, atmosphere and reservations composed like a menu itself: everything in its place.", "Make reservations effortless while keeping the dining atmosphere intact.", "Restaurant sites frequently sacrifice either mood or usability.", "Cinematic imagery with a reservation action that is always one tap away.", ["Custom design", "Reservation flow", "Responsive build"]),
  P("ridgeline", "Ridgeline Builds", "Construction", "Construction", "A solid, trust-building website for a construction company — projects, capabilities and tender/enquiries structured for serious clients.", "Demonstrate capability and reliability to clients evaluating builders.", "Construction credibility depends on detail; thin content undermines trust.", "Project-led proof, capability sections and a structured enquiry form for briefs.", ["Custom design", "Project presentation", "Responsive build"]),
];

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  displayDate: string;
  readTime: string;
  excerpt: string;
  author: string;
  image: string;
  imageAlt: string;
};

export const ARTICLES: Article[] = [
  { slug: "custom-web-development-vs-template-builders", title: "Custom Website Development vs Template Builders for Enterprises", category: "Web Development", date: "2026-08-12", displayDate: "Aug 12, 2026", readTime: "8 min read", excerpt: "Template builders feel fast and cheap — until they don't. Here is why custom website development outperforms off-the-shelf themes on speed, SEO, security, and long-term cost.", author: "Sandbox Studio — Web Development & SEO Team", image: "/journal/custom-web-development-vs-template-builders.webp", imageAlt: "Custom website development versus template builders" },
  { slug: "complete-guide-to-core-web-vitals-chennai", title: "The Complete Guide to Core Web Vitals for Your Chennai Business", category: "Web Performance", date: "2026-08-19", displayDate: "Aug 19, 2026", readTime: "9 min read", excerpt: "LCP, INP, and CLS are direct Google ranking factors. Here is what Core Web Vitals mean for Chennai businesses and how to improve them in 2026.", author: "Sandbox Studio — Web Development & SEO Team", image: "/journal/complete-guide-to-core-web-vitals-chennai.webp", imageAlt: "Core Web Vitals performance guide for Chennai businesses" },
  { slug: "top-5-business-processes-to-automate", title: "Top 5 Business Processes You Should Automate This Year", category: "Business Automation", date: "2026-08-26", displayDate: "Aug 26, 2026", readTime: "8 min read", excerpt: "From lead capture to invoicing, these five business processes repay automation first. Here is what to automate, in what order, and the ROI to expect.", author: "Sandbox Studio — Business Automation Team", image: "/journal/top-5-business-processes-to-automate.webp", imageAlt: "Business processes to automate this year" },
  { slug: "custom-crm-integrations-save-hours", title: "How Custom CRM Integrations Save Hours of Manual Labor Every Week", category: "Business Automation", date: "2026-09-02", displayDate: "Sep 2, 2026", readTime: "8 min read", excerpt: "Off-the-shelf CRMs still leave the boring work to people. Custom CRM integrations close the gaps — syncing data, routing leads, and updating records automatically.", author: "Sandbox Studio — Business Automation Team", image: "/journal/custom-crm-integrations-save-hours.webp", imageAlt: "Custom CRM integrations saving manual work" },
  { slug: "local-seo-checklist-chennai-google-maps", title: "Local SEO Checklist: How to Rank Your Chennai Business on Google Maps", category: "Local SEO", date: "2026-09-09", displayDate: "Sep 9, 2026", readTime: "9 min read", excerpt: "A practical, step-by-step local SEO checklist for Chennai businesses — from Google Business Profile optimization to reviews and local content. Rank higher on Maps.", author: "Sandbox Studio — Local SEO & Growth Team", image: "/journal/local-seo-checklist-chennai-google-maps.webp", imageAlt: "Local SEO checklist for Chennai businesses on Google Maps" },
  { slug: "roi-technical-seo-vs-paid-advertising", title: "The ROI of Technical SEO vs Paid Advertising for Small Businesses", category: "SEO", date: "2026-09-16", displayDate: "Sep 16, 2026", readTime: "8 min read", excerpt: "Paid ads buy traffic; technical SEO buys a growing asset. Here is how to compare the ROI of both for a small business — and why the answer is usually both.", author: "Sandbox Studio — SEO & Growth Team", image: "/journal/roi-technical-seo-vs-paid-advertising.webp", imageAlt: "Technical SEO versus paid advertising ROI" },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "What services does Sandbox provide?", a: "Sandbox Web Studio offers custom website development, eCommerce development, business automation, SEO services and ongoing website maintenance — everything a business needs to build, operate and grow in the digital world, from one studio in Chennai." },
  { q: "What types of websites do you develop?", a: "Business and corporate websites, custom web applications, eCommerce stores, marketing websites, landing pages, corporate portals and CMS-backed platforms — all tailor-made around your brand and objectives, never from generic templates." },
  { q: "Do you build custom web applications?", a: "Yes. We build custom web applications with frontend and backend development, databases, APIs, integrations and AI/automation — planned against a documented scope before a line of code is written." },
  { q: "Can you build eCommerce stores?", a: "Yes — Shopify, WooCommerce, custom eCommerce and Next.js storefronts, with payment gateways including Razorpay and Stripe, UPI and card payments, product and inventory management, order management and abandoned-cart recovery." },
  { q: "Do you offer business automation?", a: "Yes. We connect your tools and workflows — CRM and ERP integration, lead management automation, automated follow-ups, reporting automation and customer support workflows, with human-in-the-loop approval where judgement matters." },
  { q: "How long does a project take?", a: "It depends on scope. Our process runs through discovery, requirement analysis, a proposal with timeline, design, development, testing and launch — and your proposal will include an estimated timeline before you commit. Use our free project cost estimator for an indicative range." },
  { q: "How much does a website cost?", a: "Every project is scoped individually, so pricing follows your requirements. Our free project cost estimator gives an indicative range instantly, and your formal proposal breaks down scope, timeline and cost transparently — no hidden extras." },
  { q: "Do you provide SEO services?", a: "Yes — technical SEO, local SEO, keyword research, on-page optimization, Google Business Profile optimization, structured data, SEO audits and performance reporting. You can also request a free website SEO audit to see where you stand." },
  { q: "Do you provide ongoing maintenance?", a: "Yes. Our CARE, GROWTH and ENTERPRISE maintenance plans cover uptime monitoring, daily backups, security patches, content updates, performance reviews and tiered support response times." },
  { q: "Can you redesign an existing website?", a: "Absolutely — redesigns are a large part of what we do. We start by auditing your current site's performance, SEO and content, then rebuild around your goals while preserving your existing search equity and URLs where they matter." },
  { q: "How do I get a project estimate?", a: "Use the free project cost estimator on this site for an instant indicative range, or send us your details through the contact form and we'll reply with clear next steps, a rough timeline and an honest estimate." },
  { q: "How can I start working with Sandbox?", a: "Tell us about your project through the contact form, call or WhatsApp us, or email sandbox.studio.in@gmail.com. Every project starts with a hello — even a rough sketch is enough to begin." },
];

export const INDUSTRIES = [
  "Healthcare", "Education", "Retail", "eCommerce", "Real Estate", "Hospitality",
  "Finance", "Professional Services", "Technology", "Startups", "SMBs",
];

export const WHY = [
  { n: "01", t: "Custom-built solutions", d: "Your website is designed and engineered around your business — never fitted into someone else's template." },
  { n: "02", t: "Modern technology", d: "Current stacks, clean architecture and tooling that keeps your product maintainable for years." },
  { n: "03", t: "Performance-focused development", d: "Fast by default: Core Web Vitals budgets, optimised assets and hosting choices that respect mobile users." },
  { n: "04", t: "Conversion-oriented design", d: "Every layout decision answers one question — does this move a visitor closer to becoming a customer?" },
  { n: "05", t: "Business-focused automation", d: "We automate the hand-offs between your tools, measured in hours returned to your team." },
  { n: "06", t: "Transparent communication", d: "Clear proposals, documented scope and honest timelines — you always know where your project stands." },
  { n: "07", t: "Scalable architecture", d: "Built to grow: new pages, products, integrations and markets without rebuilding from scratch." },
  { n: "08", t: "Ongoing technical support", d: "Launch is the start, not the finish. Maintenance plans keep your site secure, updated and improving." },
];

export const CARE_PLANS = [
  {
    name: "CARE", for: "For smaller business websites",
    features: ["Uptime monitoring", "Daily backups", "Security patches", "Next-business-day support", "One content update per month", "Half-yearly performance reviews"],
  },
  {
    name: "GROWTH", for: "For businesses that rely on their website for leads", featured: true,
    features: ["Uptime monitoring", "Daily backups", "Security patches", "Six-hour support response", "Four content updates per month", "Quarterly performance reviews", "SEO and conversion improvements"],
  },
  {
    name: "ENTERPRISE", for: "For mission-critical websites and platforms",
    features: ["Uptime monitoring", "Daily backups", "Security patches", "One-hour priority response", "Unlimited content updates", "Monthly performance reviews", "SEO and conversion improvements", "Dedicated account manager"],
  },
];
