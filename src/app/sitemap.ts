import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { hasFriends, hasGallery, projects, site } from "@/lib/site";

export const dynamic = "force-static";

// The blog is left out until it has real posts (its page is also set to noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updated);
  return [
    { url: `${siteUrl}/`, lastModified, priority: 1 },
    { url: `${siteUrl}/about`, lastModified, priority: 0.8 },
    { url: `${siteUrl}/projects`, lastModified, priority: 0.8 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      lastModified,
      priority: 0.7,
    })),
    { url: `${siteUrl}/guestbook`, lastModified, priority: 0.4 },
    ...(hasFriends ? [{ url: `${siteUrl}/friends`, lastModified, priority: 0.4 }] : []),
    ...(hasGallery ? [{ url: `${siteUrl}/gallery`, lastModified, priority: 0.4 }] : []),
  ];
}
