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
      "A cleaner guide to fit, care, shipping expectations, and the easiest next steps inside the Zellerfeld experience.",
    body: [
      "Start here if you want the quickest path to understanding how printed footwear feels, how to care for it, and where to go when you are comparing categories or creators.",
      "If a pair catches your attention, use the product pages and newsletter sign-up points across the site to stay close to release updates, restocks, and future drop announcements.",
    ],
    highlights: ["FAQ-backed guidance", "Shipping and care notes", "Newsletter-based updates"],
    primaryCta: { label: "Read the FAQ", href: "/#faq" },
    secondaryCta: { label: "Contact the team", href: "/contact" },
  },
  contact: {
    eyebrow: "Contact",
    title: "Talk to the team shaping the next generation of footwear.",
    description:
      "The best starting point for product questions, creator interest, and broader conversations around printed footwear.",
    body: [
      "For general questions, the quickest route is still through the live sign-up and community entry points already built into the site. They keep you close to updates without adding friction.",
      "If you want to collaborate, submit a design, or understand the scanning process before a future launch, start with the dedicated creator and fit pages so the conversation begins with clear intent.",
    ],
    highlights: ["Creator collaborations", "Product feedback", "Support routing"],
    primaryCta: { label: "Submit your design", href: "/submit-design" },
    secondaryCta: { label: "Join the community", href: "/#community" },
  },
  careers: {
    eyebrow: "Careers",
    title: "Join the teams building future-native footwear.",
    description:
      "A simple home for people who want to keep up with future roles across design, engineering, and creative operations.",
    body: [
      "Zellerfeld sits at the intersection of product design, additive manufacturing, brand, and software. That means future opportunities will likely span multiple disciplines rather than one narrow hiring lane.",
      "Until role pages open up, the most useful move is to stay close through the community and newsletter so you hear about new openings as the team grows.",
    ],
    highlights: ["Engineering and design talent", "Community-first recruiting", "No broken nav paths"],
    primaryCta: { label: "Join the community", href: "/#community" },
    secondaryCta: { label: "Stay updated", href: "/#newsletter" },
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms for using the current storefront experience.",
    description:
      "A short overview of how this storefront experience is intended to be used right now.",
    body: [
      "This site currently focuses on browsing, creator discovery, account access, wishlist saving, and newsletter sign-ups. Those are the main actions visitors can expect today.",
      "As the storefront expands into a fuller buying journey, the legal details here should grow with it so the experience stays clear and accurate.",
    ],
    highlights: ["Account and wishlist support", "Newsletter consent", "No order processing in v1"],
    primaryCta: { label: "Read privacy overview", href: "/privacy" },
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy posture for the current product phase.",
    description:
      "A plain-language summary of the data flows currently visible in the Zellerfeld storefront.",
    body: [
      "The main personal data surfaces here are newsletter sign-up, lightweight account access, and wishlist storage. Those are the areas visitors interact with most directly today.",
      "As the product grows into a more complete shopping journey, the privacy language should expand alongside new features so expectations remain clear at every step.",
    ],
    highlights: ["Newsletter email storage", "Account and wishlist persistence", "Signed admin access"],
    primaryCta: { label: "View support guidance", href: "/help-center" },
  },
  "shipping-info": {
    eyebrow: "Logistics",
    title: "Shipping guidance for a product that is still pre-commerce.",
    description:
      "What visitors should expect around shipping and delivery timing while the storefront remains focused on discovery and launch updates.",
    body: [
      "This experience is built around product discovery, creator storytelling, and release interest rather than a fully expanded shipping workflow. That means checkout-specific logistics are still intentionally light.",
      "If you want the earliest notice when a pair becomes available or when new release information lands, the best move is to follow the product pages and join the drop or newsletter lists.",
    ],
    highlights: ["No checkout yet", "No shipment tracking yet", "Clear customer expectation setting"],
    primaryCta: { label: "Browse the catalog", href: "/shop" },
    secondaryCta: { label: "Read the FAQ", href: "/#faq" },
  },
  "submit-design": {
    eyebrow: "Creators",
    title: "Bring your footwear idea into the printed future.",
    description:
      "A clearer starting point for creators who want to shape their own footwear concepts with Zellerfeld.",
    body: [
      "Strong submissions usually begin with a clear point of view: what the silhouette should feel like, who it is for, and why it deserves to exist as a printed object rather than a standard shoe.",
      "Use this page to move into the creator flow, understand how scanning fits into the process, and stay close to future collaboration updates.",
    ],
    highlights: ["Creator-first positioning", "Design workflow guidance", "Reusable newsletter CTA"],
    primaryCta: { label: "Scan your feet", href: "/scan-your-feet" },
    secondaryCta: { label: "Join the community", href: "/#community" },
  },
  "scan-your-feet": {
    eyebrow: "Fit",
    title: "Scanning is the bridge between design and made-for-you comfort.",
    description:
      "A clearer explanation of why scanning matters and how it connects the digital design process to a more personal fit.",
    body: [
      "Scanning helps turn an expressive piece of footwear into something that also feels personal underfoot. It is the step that links design ambition to comfort and repeatable fit.",
      "If you are exploring the catalog today, use this page to understand the value of the scan first, then stay close to future releases and fit-related updates through the live sign-up flows.",
    ],
    highlights: ["Fit education", "Account-ready but scan-light", "Newsletter fallback"],
    primaryCta: { label: "Browse the catalog", href: "/shop" },
    secondaryCta: { label: "Read why it matters", href: "/#why-zellerfeld" },
  },
  "gift-cards": {
    eyebrow: "Drops",
    title: "Gift cards are coming after the core storefront solidifies.",
    description:
      "A quick note on where gift cards fit into the broader rollout of the Zellerfeld storefront.",
    body: [
      "Gift cards make the most sense once the full purchase and fulfillment flow is ready to support them. Until then, the focus stays on discovery, creator storytelling, and release interest.",
      "If you are looking for something to share right now, browsing the live catalog and following upcoming drops is still the best way to stay involved.",
    ],
    highlights: ["Future commerce surface", "No fake checkout", "Preserved information architecture"],
    primaryCta: { label: "Browse live products", href: "/shop" },
    secondaryCta: { label: "Stay updated", href: "/#newsletter" },
  },
};
