// Everything here is derived from /site.config.ts: edit THAT file, not this one.
import { config } from "../../site.config";

export type {
  Education,
  Experience,
  Friend,
  GalleryItem,
  HeroInfo,
  Project,
  StackItem,
} from "./types";

const { profile, social } = config;

export const site = {
  name: profile.name,
  shortName: profile.shortName,
  role: profile.role,
  tagline: profile.headline,
  age: profile.age,
  location: profile.location,
  email: profile.email,
  github: social.github.url,
  githubHandle: social.github.handle,
  instagram: social.instagram.url,
  instagramHandle: social.instagram.handle,
  discord: social.discord,
  url: profile.url,
  updated: profile.updated,
  description: profile.description,
  intro: profile.intro,
  /** "princesahani" from princesahani.site, used in terminal prompts */
  host: new URL(profile.url).hostname.split(".")[0],
};

export const avatars = config.avatars;
export const avatarStyle = config.avatarStyle;
export const heroInfo = config.heroInfo;
export const globe = config.globe;
export const stack = config.stack;
export const about = config.about;
export const experienceTitle = config.experienceTitle;
export const experience = config.experience;
export const education = config.education;
export const projects = config.projects;
export const commits = config.commits;
export const friends = config.friends;
export const gallery = config.gallery;
export const nowItems = config.nowItems;
export const tinkering = config.tinkering;
export const footer = config.footer;
export const effects = config.effects;

export const socials = [
  { label: "GitHub", handle: site.githubHandle, href: site.github, icon: "github" as const },
  { label: "Instagram", handle: site.instagramHandle, href: site.instagram, icon: "instagram" as const },
  { label: "Discord", handle: site.discord, href: undefined, icon: "discord" as const },
  { label: "Email", handle: site.email, href: `mailto:${site.email}`, icon: "mail" as const },
];

/** The stack split into rows (used by the scrolling marquee on the About page). */
export const stackRows = [0, 1, 2].map((row) =>
  stack.items.filter((_, i) => i % 3 === row),
);

export const hasFriends = friends.list.length > 0;
export const hasGallery = gallery.items.length > 0;

/** Navigation = your config list, plus friends / gallery when they have content. */
export const navItems = [
  ...config.nav,
  ...(hasFriends ? [{ label: "friends", href: "/friends" }] : []),
  ...(hasGallery ? [{ label: gallery.navLabel, href: "/gallery" }] : []),
];
