import type { IconName } from "@/components/icons";

export type Link = { label: string; href: string };

export type Experience = {
  org: string;
  role: string;
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  tags: string[];
  href?: string;
  logo: string;
  logoTone: string;
  logoImage?: string;
};

export type Education = {
  school: string;
  program: string;
  period: string;
  note: string;
  logo: string;
  logoTone: string;
  logoImage?: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[];
  /** Card icon (see IconName in src/components/icons.tsx) */
  icon: IconName;
  /** Shown big at the top of the Projects page */
  featured?: boolean;
  /** Buttons on the card, e.g. GitHub / Live Demo. Empty = no buttons. */
  links: Link[];
  /** Optional screenshot, e.g. "/projects/veyra.webp" */
  image?: string;
  imageAlt?: string;
  // ── project page (all optional; each one adds a section) ──
  status?: string;
  overview?: string[];
  features?: { title: string; text: string }[];
  howItWorks?: string[];
  quickStart?: { title: string; code: string }[];
  specs?: { label: string; value: string }[];
  gallery?: { src: string; alt: string; caption?: string }[];
  principles?: string[];
};

export type StackItem = { name: string; icon?: string; invertOnDark?: boolean };

export type HeroInfo = { icon: IconName; text: string; href?: string };

export type Friend = {
  name: string;
  /** GitHub username: the avatar is pulled from GitHub automatically */
  github?: string;
  /** Or your own image: "/friends/name.webp" or a full URL */
  image?: string;
  /** Where the card links to (defaults to their GitHub profile) */
  href?: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  /** Optional caption shown under the photo. Defaults to `alt`. */
  caption?: string;
};

export type SiteConfig = {
  profile: {
    name: string;
    shortName: string;
    role: string;
    headline: string;
    age: number;
    location: string;
    email: string;
    url: string;
    updated: string;
    description: string;
    intro: string[];
  };
  social: {
    github: { handle: string; url: string };
    instagram: { handle: string; url: string };
    discord: string;
  };
  heroInfo: HeroInfo[];
  avatars: { src: string; alt: string }[];
  /** "halftone" = black & white print look (colour on hover), "original" = your photo as is */
  avatarStyle: "halftone" | "original";
  globe: {
    enabled: boolean;
    caption: string;
    city: string;
    timezone: string;
    timezoneLabel: string;
    lat: number;
    lon: number;
    /** show the real-time Moon around the globe */
    moon: boolean;
  };
  stack: { title: string; subtitle: string; items: StackItem[]; terminal: { lines: string[] } };
  about: { title: string; text: string; signature: string };
  experienceTitle: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  commits: { title: string; subtitle: string };
  friends: { title: string; subtitle: string; list: Friend[] };
  gallery: { navLabel: string; title: string; subtitle: string; emoji: string; items: GalleryItem[] };
  nowItems: string[];
  tinkering: { title: string; description: string; icon: IconName }[];
  nav: { label: string; href: string }[];
  footer: { tagline: string };
  effects: {
    /** Black intro screen on the first visit of each browser session */
    intro: boolean;
    /** Text turns to noise and the name is written when you change pages */
    pageTransition: boolean;
    /** Hovering text re-scrambles it */
    hoverScramble: boolean;
    /** What happens when you click empty space */
    clickEffect: "blackhole" | "spark" | "none";
    grain: boolean;
    scanlines: boolean;
  };
};
