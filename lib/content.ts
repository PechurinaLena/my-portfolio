export const person = {
  name: "Elena Pechurina",
  monogram: "EP",
} as const;

export const aboutBody = `Hi, I'm Elena. I started in code, moved to web design, and never fully left either world.
2.5 years as a frontend dev.
1.5 years designing web — landing pages, dashboards, mobile apps, e-commerce, multi-page sites. All with adaptive layouts.
Now I combine both: design in Figma, deploy on Vercel. 3 products live. Looking for projects with personality.`;

export const contactContent = {
  heading: "Got a project with personality?",
  subtext: "Let's talk",
  ctaLabel: "Get In Touch",
  discordHref: "https://discord.com/users/elename",
  telegramHref: "https://t.me/elename",
  githubHref: "https://github.com/elename",
  linkedinHref: "https://www.linkedin.com/in/elename",
  behanceHref: "https://www.behance.net/elename",
  quote:
    "Design is not just what it looks like and feels like. Design is how it works.",
  quoteAuthor: "Steve Jobs",
} as const;

export type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  tagColors: readonly string[];
  liveHref: string;
  placeholderBg: string;
};

export const projects: Project[] = [
  {
    id: "1",
    name: "Northwind Analytics",
    description: "Operational dashboard with adaptive layouts and dark tables.",
    tags: ["Dashboard", "UI", "Web"],
    tagColors: ["bg-sticker-pink/90", "bg-olive-gold/90", "bg-dark-purple/90"],
    liveHref: "#",
    placeholderBg: "#D4C5E2",
  },
  {
    id: "2",
    name: "Lumen Retail",
    description: "E-commerce storefront with collage-forward campaign modules.",
    tags: ["Commerce", "Mobile", "Design"],
    tagColors: ["bg-dark-purple/90", "bg-burgundy/90", "bg-olive-gold/90"],
    liveHref: "#",
    placeholderBg: "#C5D4C2",
  },
  {
    id: "3",
    name: "Harbor Notes",
    description: "Multi-page marketing site with editorial typography.",
    tags: ["Landing", "Content", "Figma"],
    tagColors: ["bg-olive-gold/90", "bg-sticker-pink/90", "bg-burgundy/85"],
    liveHref: "#",
    placeholderBg: "#E2D4C5",
  },
  {
    id: "4",
    name: "Studio Orbit",
    description: "Product launch experience with scroll-led storytelling.",
    tags: ["Motion", "Brand", "Next.js"],
    tagColors: ["bg-burgundy/90", "bg-sticker-pink/90", "bg-dark-purple/90"],
    liveHref: "#",
    placeholderBg: "#C5C8D4",
  },
  {
    id: "5",
    name: "Fieldwork App",
    description: "Mobile-first field service flows with chunky tap targets.",
    tags: ["Mobile", "App", "UX"],
    tagColors: ["bg-dark-purple/90", "bg-olive-gold/90", "bg-sticker-pink/90"],
    liveHref: "#",
    placeholderBg: "#D4C5C5",
  },
  {
    id: "6",
    name: "Atlas Internal",
    description: "Admin surface for teams — permissions, tables, and calm density.",
    tags: ["Admin", "Design system", "Web"],
    tagColors: ["bg-olive-gold/90", "bg-burgundy/85", "bg-dark-purple/90"],
    liveHref: "#",
    placeholderBg: "#C8D4C5",
  },
];
