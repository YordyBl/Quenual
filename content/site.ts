export type NavItem = {
  label: string;
  href: string;
};

export type ServiceGroup = {
  slug: "build" | "optimize" | "validate";
  title: string;
  shortLabel: string;
  description: string;
  services: string[];
  ctaLabel: string;
};

export type ContactChannels = {
  whatsappHref: string;
  emailHref: string;
  emailLabel: string;
};

export type SiteConfig = {
  brand: {
    name: string;
    tagline: string;
    description: string;
    thesis: string;
    proofPoints: { label: string; detail: string }[];
  };
  nav: NavItem[];
  contact: ContactChannels;
  services: ServiceGroup[];
};

export const siteConfig: SiteConfig = {
  brand: {
    name: "Quenual",
    tagline: "Digital Solutions for Startups & Founders",
    description:
      "We partner with startups and founders to build, optimize, and validate digital products that drive real impact. From MVP development to technical audits, Quenual delivers corporate and social digital solutions with precision.",
    thesis:
      "We are not a dev shop. Quenual is a disciplined engineering partner that helps founders ship digital products on time, scale with intention, and prove value before capital runs dry.",
    proofPoints: [
      {
        label: "Build",
        detail: "MVP to production, timeline-aware scoping",
      },
      {
        label: "Optimize",
        detail: "Automation, AI, and technical audits",
      },
      {
        label: "Validate",
        detail: "Data-backed impact and acceptance studies",
      },
    ],
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  contact: {
    whatsappHref: "https://wa.me/51916998856",
    emailHref: "mailto:jordy_benites@hotmail.com",
    emailLabel: "jordy_benites@hotmail.com",
  },
  services: [
    {
      slug: "build",
      title: "Build",
      shortLabel: "01",
      description:
        "From zero to launch — we design and develop digital products that are ready to ship.",
      services: ["MVP Development", "Web Development"],
      ctaLabel: "Start Building",
    },
    {
      slug: "optimize",
      title: "Optimize",
      shortLabel: "02",
      description:
        "Improve performance, automate workflows, and refine what already exists.",
      services: [
        "Automation",
        "Technical Consulting",
        "Technical Audits",
        "AI Services",
      ],
      ctaLabel: "Optimize Now",
    },
    {
      slug: "validate",
      title: "Validate",
      shortLabel: "03",
      description:
        "Make informed decisions with data-backed studies that de-risk your next move.",
      services: ["Impact Studies", "Product Acceptance Studies"],
      ctaLabel: "Validate Your Idea",
    },
  ],
};
