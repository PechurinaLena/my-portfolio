export const person = {
  name: "Elena Pechurina",
  monogram: "Elena Pechurina Portfolio",
} as const;

export const aboutBody = `Hi, I'm Elena. I started in code, moved to web design, and never fully left either world.
2.5 years as a frontend dev.
1.5 years designing web — landing pages, dashboards, mobile apps, e-commerce, multi-page sites. All with adaptive layouts.
Now I combine both: design in Figma, deploy on Vercel. 3 products live. Looking for projects with personality.`;

export const contactContent = {
  heading: "Got a project with personality?",
  subtext: "Let's talk",
  ctaLabel: "Get In Touch",
  discordHref: "https://discord.com/users/elenapechurina.",
  telegramHref: "https://t.me/elena_pechurina",
  githubHref: "https://github.com/PechurinaLena",
  linkedinHref: "https://www.linkedin.com/in/elena-pechurina/", 
  behanceHref: "https://www.behance.net/elenapechurina",
  quote:
    "Design is not just what it looks like and feels like. Design is how it works.",
  quoteAuthor: "Steve Jobs",
} as const;

export type Project = {
  id: string;
  image: string;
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
    name: "SoAir",
    description: "Hot air balloon booking app — smooth UX for a sky-high experience.",
    tags: ["Mobile", "UX", "Figma"],
    tagColors: ["bg-sticker-pink/90", "bg-olive-gold/90", "bg-dark-purple/90"],
    liveHref: "https://soair-showcase.vercel.app/",
    placeholderBg: "#D4C5E2",
    image: "/images/soair-project.png",
  },
  {
    id: "2",
    name: "WorldWave Dashboard", 
    description: "Internal dashboard for cruise customer service — clear data, calm density.",
    tags: ["Dashboard", "UI", "Dual Mode"],
    tagColors: ["bg-dark-purple/90", "bg-burgundy/90", "bg-olive-gold/90"],
    liveHref: "https://worldwave-dashboard.vercel.app/",
    placeholderBg: "#C5D4C2",
    image: "/images/worldwave-project.png",
  },
  {
    id: "3",
    name: "WR Universal",
    description: "Full brand redesign of a live Hollywood-era entertainment company.",
    tags: ["Web Design", "Branding", "Live", "Production"],
    tagColors: ["bg-olive-gold/90", "bg-sticker-pink/90", "bg-burgundy/85"],
    liveHref: "https://wruniversal-website.vercel.app/",
    placeholderBg: "#E2D4C5",
    image: "/images/wruniversal-project.png",
  },
  {
    id: "4",
    name: "Job Games",
    description: "Product launch experience with scroll-led storytelling.",
    tags: ["Tilda", "Brand", "Landing", "Production"],
    tagColors: ["bg-burgundy/90", "bg-sticker-pink/90", "bg-dark-purple/90"],
    liveHref: "https://job.games/en",
    placeholderBg: "#C5C8D4",
    image: "/images/jobgames-project.png",
  },
  {
    id: "5",
    name: "Fieldwork App",
    description: "Mobile-first field service flows with chunky tap targets.",
    tags: ["Mobile", "App", "UX"],
    tagColors: ["bg-dark-purple/90", "bg-olive-gold/90", "bg-sticker-pink/90"],
    liveHref: "#",
    placeholderBg: "#D4C5C5",
    image: "/images/fieldwork-project.png",
  },
  {
    id: "6",
    name: "Atlas Internal",
    description: "Admin surface for teams — permissions, tables, and calm density.",
    tags: ["Admin", "Design system", "Web"],
    tagColors: ["bg-olive-gold/90", "bg-burgundy/85", "bg-dark-purple/90"],
    liveHref: "#",
    placeholderBg: "#C8D4C5",
    image: "/images/atlas-project.png",
  },
];
