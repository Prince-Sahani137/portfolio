import type { Metadata } from "next";
import { education, experience, projects, site } from "./site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? site.url).replace(/\/$/, "");

const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.role}`,
};

/** Per-page metadata: a page-specific canonical URL, Open Graph and Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title?: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} — ${site.role}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path, types: { "text/plain": "/llms.txt" } },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      locale: "en_IN",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const personId = `${siteUrl}/#person`;

/** Structured data (schema.org) describing the site and the person behind it. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: site.name,
        description: site.description,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        alternateName: [site.githubHandle, site.instagramHandle.replace(/^@/, "")],
        url: siteUrl,
        image: `${siteUrl}/avatars/pfp-1.webp`,
        description: site.description,
        jobTitle: site.role,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mau",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        sameAs: [site.github, site.instagram],
        knowsAbout: [
          "Agentic AI",
          "Home lab",
          "Self-hosting",
          "Linux",
          "Python",
          "Embedded systems",
          "Ollama",
        ],
      },
    ],
  };
}

export function projectJsonLd(project: (typeof projects)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: [project.description, ...(project.overview ?? [])].join(" ").slice(0, 600),
    url: `${siteUrl}/projects/${project.slug}`,
    ...(project.links[0] ? { codeRepository: project.links[0].href } : {}),
    keywords: project.tags.join(", "),
    author: { "@id": personId },
    ...(project.image ? { image: `${siteUrl}${project.image}` } : {}),
  };
}

/** Plain-text/markdown summary for AI assistants (served at /llms.txt). */
export function llmsText(): string {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a ${site.role.toLowerCase()} based in ${site.location}. This is his personal portfolio website: ${siteUrl}`,
    "",
    "## Pages",
    "",
    `- [Home](${siteUrl}/): overview, experience, education, projects, stack`,
    `- [About](${siteUrl}/about): background, what he is working on now, and how to get in touch`,
    `- [Projects](${siteUrl}/projects): software and hardware projects he has built`,
    `- [Guestbook](${siteUrl}/guestbook): a public guestbook for visitors`,
    "",
    "## Projects",
    "",
    ...projects.map(
      (p) =>
        `- [${p.title}](${siteUrl}/projects/${p.slug}): ${p.tagline}${p.links[0] ? ` Code: ${p.links[0].href}` : ""} (${p.tags.join(", ")})`,
    ),
    "",
    "## Experience",
    "",
    ...experience.map((e) => `- ${e.role}, ${e.org} (${e.end ? `${e.start} – ${e.end}` : e.start})`),
    "",
    "## Education",
    "",
    ...education.map((e) => `- ${e.school}: ${e.program} (${e.period})`),
    "",
    "## Links",
    "",
    `- Website: ${siteUrl}`,
    `- GitHub: ${site.github}`,
    `- Instagram: ${site.instagram}`,
    `- Email: ${site.email}`,
    "",
    `Last updated: ${site.updated}`,
    "",
  ];
  return lines.join("\n");
}
