export type MarketingLink = {
  label: string;
  href: string;
};

export type InfoPageContent = {
  eyebrow: string;
  title: string;
  description: string;
  body: string[];
  highlights: string[];
  primaryCta: MarketingLink;
  secondaryCta?: MarketingLink;
};

export const infoPages: Record<string, InfoPageContent> = {
  "help-center": {
    eyebrow: "Support",
    title: "Find answers before your next drop.",
    description:
      "Everything the current experience can explain about fitting, care, shipping, and how to navigate the printed-footwear workflow.",
    body: [
      "The current storefront is intentionally non-transactional, so support starts with clarity. Use the catalog to discover collections, creator pages to understand the design context, and the FAQ to answer the most common questions about fit and material.",
      "If you want release updates, product availability alerts, or onboarding details for future commerce features, subscribe through the newsletter forms placed across the site.",
    ],
    highlights: ["FAQ-backed guidance", "Shipping and care notes", "Newsletter-based updates"],
    primaryCta: { label: "Read the FAQ", href: "/#faq" },
    secondaryCta: { label: "Contact the team", href: "/contact" },
  },
  contact: {
    eyebrow: "Contact",
    title: "Talk to the team shaping the next generation of footwear.",
    description:
      "Use this route as the central handoff for design questions, product feedback, and collaboration inquiries while the full support stack is still being built.",
    body: [
      "The fastest path today is through the newsletter and creator community entry points. Those flows already exist in the current application and keep the experience within the available backend scope.",
      "For collaboration or creator participation, the product encourages visitors to move through the submit-design and scan-your-feet flows first so the conversation starts with concrete intent.",
    ],
    highlights: ["Creator collaborations", "Product feedback", "Support routing"],
    primaryCta: { label: "Submit your design", href: "/submit-design" },
    secondaryCta: { label: "Join the community", href: "/#community" },
  },
  careers: {
    eyebrow: "Careers",
    title: "Join the teams building future-native footwear.",
    description:
      "This placeholder route keeps the careers entry point alive without inventing a backend that does not yet exist.",
    body: [
      "The live product focus is on catalog exploration, creator storytelling, and operational content management. Hiring and application workflows are intentionally left outside this version.",
      "Use this page as a branded holding area that keeps the experience coherent and lets interested visitors stay close through community and newsletter channels.",
    ],
    highlights: ["Engineering and design talent", "Community-first recruiting", "No broken nav paths"],
    primaryCta: { label: "Join the community", href: "/#community" },
    secondaryCta: { label: "Stay updated", href: "/#newsletter" },
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms for using the current storefront experience.",
    description:
      "This route stands in for full legal copy while keeping the footer and newsletter consent language connected to a real page.",
    body: [
      "The application currently offers browsing, creator discovery, newsletter subscription, account access, wishlist persistence, and admin-managed catalog content. It does not process orders, payments, or account-based purchases in this phase.",
      "Any future transactional behavior should replace this placeholder with policy text that matches the final commerce implementation.",
    ],
    highlights: ["Account and wishlist support", "Newsletter consent", "No order processing in v1"],
    primaryCta: { label: "Read privacy overview", href: "/privacy" },
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy posture for the current product phase.",
    description:
      "The live data flows here are intentionally narrow: newsletter submission, account sessions, wishlist persistence, and secret-gated admin requests.",
    body: [
      "The main user-submitted data paths today are newsletter subscription plus basic account and wishlist storage. Those flows work against the database when configured and fall back to local persistent storage when the site runs standalone.",
      "Admin access is still protected by a shared secret in this phase. As the product moves beyond the current lightweight account model, this route should evolve alongside the authentication and authorization stack.",
    ],
    highlights: ["Newsletter email storage", "Account and wishlist persistence", "Secret-gated admin access"],
    primaryCta: { label: "View support guidance", href: "/help-center" },
  },
  "shipping-info": {
    eyebrow: "Logistics",
    title: "Shipping guidance for a product that is still pre-commerce.",
    description:
      "This placeholder keeps the footer and support flows coherent while checkout and order systems remain explicitly out of scope.",
    body: [
      "The current implementation is designed to showcase products, creators, category structure, and lightweight account state. It does not yet calculate shipping rates, track orders, or handle returns through software.",
      "Use this route to explain the product state clearly and direct visitors to FAQ or newsletter flows rather than pretending order infrastructure exists.",
    ],
    highlights: ["No checkout yet", "No shipment tracking yet", "Clear customer expectation setting"],
    primaryCta: { label: "Browse the catalog", href: "/shop" },
    secondaryCta: { label: "Read the FAQ", href: "/#faq" },
  },
  "submit-design": {
    eyebrow: "Creators",
    title: "Bring your footwear idea into the printed future.",
    description:
      "This route turns a dead navigation item into a coherent creator acquisition page using the current frontend and newsletter infrastructure.",
    body: [
      "The current product already supports creator storytelling and community positioning. This page extends that by explaining what a strong submission looks like and where creators should go next.",
      "Until a dedicated application backend exists, the call to action stays intentionally lightweight: learn the workflow, scan your feet, and subscribe for collaboration updates.",
    ],
    highlights: ["Creator-first positioning", "Design workflow guidance", "Reusable newsletter CTA"],
    primaryCta: { label: "Scan your feet", href: "/scan-your-feet" },
    secondaryCta: { label: "Join the community", href: "/#community" },
  },
  "scan-your-feet": {
    eyebrow: "Fit",
    title: "Scanning is the bridge between design and made-for-you comfort.",
    description:
      "This page reframes the missing purchase flow into a clear pre-commerce action: understand the scan process and get ready for personalized footwear.",
    body: [
      "The current product can store account identity and wishlist state, but it does not yet ingest scan files or connect scans to production workflows. This route focuses on education instead of pretending the flow is completed end to end.",
      "It explains the value of scanning, connects the action to comfort and fit, and gives users a path to stay informed while scan-enabled flows remain out of scope.",
    ],
    highlights: ["Fit education", "Account-ready but scan-light", "Newsletter fallback"],
    primaryCta: { label: "Browse the catalog", href: "/shop" },
    secondaryCta: { label: "Read why it matters", href: "/#why-zellerfeld" },
  },
  "gift-cards": {
    eyebrow: "Drops",
    title: "Gift cards are coming after the core storefront solidifies.",
    description:
      "This route preserves the nav structure without implying that unsupported purchase infrastructure already exists.",
    body: [
      "Gift cards depend on the same systems as payments, order history, and fulfillment. Those are intentionally not part of the current backend scope.",
      "For now, use the page to keep the information architecture stable and redirect users toward live catalog and community experiences.",
    ],
    highlights: ["Future commerce surface", "No fake checkout", "Preserved information architecture"],
    primaryCta: { label: "Browse live products", href: "/shop" },
    secondaryCta: { label: "Stay updated", href: "/#newsletter" },
  },
};
