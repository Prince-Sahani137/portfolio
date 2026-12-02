# Search & AI visibility checklist

What the code already does (nothing to configure):
- Sitemap at /sitemap.xml, robots.txt (all search engines and AI crawlers allowed), and /llms.txt
  (a plain-text summary of the site written for AI assistants; regenerated from `src/lib/site.ts`).
- Each page has its own canonical URL, title, description and social preview.
- schema.org structured data (WebSite + Person on Home and About, SoftwareSourceCode on project pages)
  so search engines and AI can tie "Prince Sahani" to this site, GitHub and Instagram.
- The blog is noindex until it has real posts (see src/app/blog/page.tsx and src/app/sitemap.ts).
- When you change real content, bump `updated` in `src/lib/site.ts` (feeds sitemap and llms.txt).

What only you can do (needs your accounts):
1. Cloudflare: Security -> Bots -> make sure "Block AI bots" is OFF, and the managed robots.txt /
   AI Crawl Control is not blocking crawlers. Then open https://princesahani.site/robots.txt and
   check it matches the file in this repo.
2. Google Search Console: add `princesahani.site` as a Domain property, verify with the DNS TXT record
   (Cloudflare DNS), then Sitemaps -> submit `sitemap.xml`, and use URL Inspection -> Request indexing on the home page.
3. Bing Webmaster Tools: sign in, "Import from Google Search Console", then submit the sitemap.
   (Bing's index also feeds ChatGPT search, Copilot and DuckDuckGo.)
