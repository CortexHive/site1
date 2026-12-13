export interface WorkflowStage {
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  outputBadge: string;
}

export interface Pathway2Solution {
  slug: string;
  title: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  imagePath: string;
  imageAlt: string;
  defaultConsultationService: string;
  liveProof: {
    name: string;
    desc: string;
    href: string;
  };
  deliverables: string[];
  techStack: string[];
  workflowStages: WorkflowStage[];
}

export const PATHWAY2_SOLUTIONS: Pathway2Solution[] = [
  {
    slug: "custom-saas",
    title: "Software Built Around Your Business",
    shortLabel: "Your Own Software",
    eyebrow: "Made for the way you work",
    headline: "Your own system, built around your business — not the other way round.",
    summary:
      "Off-the-shelf software never quite fits. Our team builds you a simple system for your customers, your team and your payments — all in one place, easy to use on any phone.",
    imagePath: "/solutions/custom-saas.webp",
    imageAlt: "Illustration of a simple business system built by CortexHive",
    defaultConsultationService: "Custom Software / SaaS",
    liveProof: {
      name: "MarkScheme — built and run by our team",
      desc: "250+ online 11+ exam papers with student, parent and moderator portals.",
      href: "/our-products",
    },
    deliverables: [
      "Separate logins for you, your team and your customers",
      "Card payments and monthly plans handled automatically",
      "Everything stored safely online — nothing lost, nothing to install",
      "A clear written plan before we start, and the finished system is yours",
    ],
    techStack: ["Secure logins", "Card payments", "Works on phones", "You own it"],
    workflowStages: [
      {
        step: "01",
        title: "Your customers log in",
        subtitle: "Simple, secure sign-up",
        detail:
          "Customers create an account in minutes and only ever see their own bookings, orders and details. Your team sees what they need to do the job.",
        outputBadge: "Private & secure",
      },
      {
        step: "02",
        title: "The system does the work",
        subtitle: "Built for your daily jobs",
        detail:
          "Bookings, quotes, orders, paperwork — whatever your business runs on, it happens in one simple place, on computer or phone.",
        outputBadge: "One simple system",
      },
      {
        step: "03",
        title: "Payments sort themselves",
        subtitle: "No chasing invoices",
        detail:
          "Customers pay by card, monthly plans renew on their own, and receipts go out automatically. You stop chasing payments.",
        outputBadge: "Paid on time",
      },
      {
        step: "04",
        title: "You see the full picture",
        subtitle: "Know how business is doing",
        detail:
          "See sales, customers and busy periods at a glance, from anywhere. As you grow, the system grows with you — no rebuild needed.",
        outputBadge: "Ready to grow",
      },
    ],
  },
  {
    slug: "ai-agents",
    title: "AI That Handles Your Admin",
    shortLabel: "AI Does the Admin",
    eyebrow: "Less paperwork, more paid work",
    headline: "Never miss an enquiry — even when you're on a job.",
    summary:
      "Our AI receptionist answers your calls day and night, takes the details, and sends them straight to your WhatsApp. Setup from £499 — you keep your existing number.",
    imagePath: "/solutions/ai-agents.webp",
    imageAlt: "Illustration of AI answering calls and sending summaries",
    defaultConsultationService: "Business Automation",
    liveProof: {
      name: "CortexHive AI Receptionist",
      desc: "24/7 UK call handling, lead qualification and instant WhatsApp routing.",
      href: "/ai-receptionist",
    },
    deliverables: [
      "Trained on your services, prices and areas you cover",
      "Every enquiry sent to your WhatsApp or email in seconds",
      "Details saved for you — no copying names and numbers by hand",
      "Anything unusual is flagged to you, and every call is logged",
    ],
    techStack: ["Answers 24/7", "Your number", "WhatsApp summaries", "Setup from £499"],
    workflowStages: [
      {
        step: "01",
        title: "A customer gets in touch",
        subtitle: "Call, form or WhatsApp",
        detail:
          "A customer calls your number, fills in your website form, or messages you — at 2pm or 2am, it gets answered.",
        outputBadge: "Answered day & night",
      },
      {
        step: "02",
        title: "It asks the right questions",
        subtitle: "Name, postcode, job, urgency",
        detail:
          "In clear British English, it collects their name, postcode, what they need and how urgent it is — just like a good receptionist would.",
        outputBadge: "Knows your business",
      },
      {
        step: "03",
        title: "Details saved automatically",
        subtitle: "No paperwork for you",
        detail:
          "The enquiry is saved and organised for you, ready to quote or book in. Nothing gets lost on a scrap of paper.",
        outputBadge: "Nothing lost",
      },
      {
        step: "04",
        title: "You get the summary",
        subtitle: "Straight to your phone",
        detail:
          "Within seconds you get a clear WhatsApp or email: who called, what they need, and the number to call back. You just ring them and win the job.",
        outputBadge: "Call back & win it",
      },
    ],
  },
  {
    slug: "dashboards-portals",
    title: "One Screen for Every Job",
    shortLabel: "Jobs Dashboard",
    eyebrow: "Your whole business at a glance",
    headline: "Every job, customer and payment — one clear screen.",
    summary:
      "No more scattered spreadsheets, lost texts and 'what stage is that job at?' calls. Your team updates jobs in one place and customers can check progress themselves.",
    imagePath: "/solutions/dashboards-portals.webp",
    imageAlt: "Illustration of a jobs dashboard on phone and computer",
    defaultConsultationService: "Custom Software / SaaS",
    liveProof: {
      name: "Rydigo — bookings & dispatch",
      desc: "Live booking queues, fleet coordination and customer journey tracking.",
      href: "/our-products",
    },
    deliverables: [
      "See today's jobs, money owed and busy weeks at a glance",
      "Customers log in to see their booking, files and progress",
      "Your team sees exactly what's on today — nothing missed",
      "Check everything from your phone, wherever you are",
    ],
    techStack: ["Jobs & customers", "Money owed", "Team view", "Phone-friendly"],
    workflowStages: [
      {
        step: "01",
        title: "Everything in one place",
        subtitle: "Jobs, enquiries, payments",
        detail:
          "Enquiries from your website, calls and messages all land in one tidy list — no hunting through texts and emails.",
        outputBadge: "One tidy list",
      },
      {
        step: "02",
        title: "Everyone sees their bit",
        subtitle: "You, your team, customers",
        detail:
          "You see everything. Your team sees their jobs. Customers only see their own booking. Simple and private.",
        outputBadge: "Private by design",
      },
      {
        step: "03",
        title: "Update jobs in one tap",
        subtitle: "Booked, done, paid",
        detail:
          "Approve a quote, assign the job, mark it done — and the customer gets an update automatically. No extra phone calls.",
        outputBadge: "Customers kept informed",
      },
      {
        step: "04",
        title: "Know your numbers",
        subtitle: "Without the spreadsheet",
        detail:
          "Weekly totals for jobs and money, ready when you need them — no Sunday-night spreadsheet sessions.",
        outputBadge: "Totals done for you",
      },
    ],
  },
  {
    slug: "api-document-systems",
    title: "Your Tools, Connected",
    shortLabel: "Connect Your Tools",
    eyebrow: "Stop typing the same thing twice",
    headline: "Your website, accounts and paperwork — talking to each other.",
    summary:
      "If you copy details between your website, invoices and spreadsheets by hand, we connect them so it happens automatically — and make paperwork like quotes and contracts quick and painless.",
    imagePath: "/solutions/api-document-systems.webp",
    imageAlt: "Illustration of business tools connected together",
    defaultConsultationService: "Custom Software / SaaS",
    liveProof: {
      name: "AuraPDF — paperwork made simple",
      desc: "Client-side PDF viewing, digital signatures and permanent redaction.",
      href: "/our-products",
    },
    deliverables: [
      "Your existing tools connected — details flow between them",
      "Quotes and contracts customers can sign on their phone",
      "Paperwork with your logo and branding throughout",
      "Private documents stay private — checked and protected",
    ],
    techStack: ["No double-typing", "Phone signing", "Your branding", "Private & safe"],
    workflowStages: [
      {
        step: "01",
        title: "Details come in once",
        subtitle: "Form, invoice or contract",
        detail:
          "A customer fills in a form or signs a quote once — the details are checked and saved properly first time.",
        outputBadge: "Right first time",
      },
      {
        step: "02",
        title: "Kept private",
        subtitle: "Your customers' details safe",
        detail:
          "Sensitive paperwork is handled securely, so customer details stay protected at every step.",
        outputBadge: "Protected",
      },
      {
        step: "03",
        title: "Signed in minutes",
        subtitle: "No printing or scanning",
        detail:
          "Customers sign quotes and contracts on their phone. No printing, scanning or waiting for the post.",
        outputBadge: "Done in minutes",
      },
      {
        step: "04",
        title: "Everything updates itself",
        subtitle: "Accounts, files, customers",
        detail:
          "Signed paperwork and customer details appear in your accounts and files automatically. You do the job, not the admin.",
        outputBadge: "Admin handled",
      },
    ],
  },
];

export function getPathway2Solution(slug: string): Pathway2Solution | undefined {
  return PATHWAY2_SOLUTIONS.find((s) => s.slug === slug);
}
