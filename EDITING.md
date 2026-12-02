# How to edit your site

**Almost everything lives in one file: `site.config.ts`** (project root). Open it, change the text,
save. Run `npm run dev` to preview, or just push to GitHub and Cloudflare redeploys.

| I want to change…                         | Edit this in `site.config.ts`                      |
|-------------------------------------------|----------------------------------------------------|
| My name, tagline, location, email         | `profile`                                          |
| The intro paragraph under my name         | `profile.intro` (supports `**bold**`, `__underline__`, `[link](url)`) |
| The info rows (location, email, school…)  | `heroInfo`                                         |
| GitHub / Instagram / Discord              | `social`                                           |
| Avatars (click-to-change) and their style | `avatars`, `avatarStyle`                           |
| The globe: city, timezone, pin, the Moon  | `globe` (`enabled: false` hides it, `moon: false` hides the Moon) |
| Stack pills                               | `stack.items` (icon = name from simpleicons.org)   |
| About Me box                              | `about`                                            |
| Experience / education                    | `experience`, `education`                          |
| Projects (and the featured one)           | `projects` (`featured`, `links`, `image`, plus `overview`, `features`, `howItWorks`, `quickStart`, `specs`, `gallery`, `principles` for the project page) |
| **Cool friends**                          | `friends.list` (just a GitHub username works)      |
| Gallery page (the "cats" page)            | `gallery.items` (photos in `public/gallery/`)      |
| Navigation links                          | `nav`                                              |
| Footer line                               | `footer.tagline`                                   |
| Intro screen, page transitions, hover scramble, click effect, grain, scanlines | `effects` |
| The typed lines in the Stack terminal     | `stack.terminal.lines`                             |

## Tips
- **Images** go in the `public/` folder and are referenced like `"/friends/ayush.webp"`.
  Prefer `.webp`, 800px wide or less, to keep the site fast.
- **Friends / gallery empty?** Their sections and nav links hide themselves automatically.
- **Project buttons** appear when you add links, e.g.
  `links: [{ label: "GitHub", href: "https://github.com/…" }, { label: "Live Demo", href: "https://…" }]`.
- After real content changes, bump `profile.updated` (helps search engines and AI assistants).
- The domain for links/SEO also comes from `.env.example` -> `NEXT_PUBLIC_SITE_URL`
  (copy to `.env.local`, or set it in Cloudflare under Variables).

## Guestbook: one-time database update
The guestbook now has an optional **Website** field. On your existing database run this once
(the site keeps working without it, but links will not be saved):

```bash
npx wrangler d1 execute portfolio-guestbook --remote --file=migrations/0002_add_website.sql
```

## Credits
Pixel effects: [pixelfx](https://github.com/patch-gg/pixelfx) (MIT, in `src/vendor/pixelfx`).
Text/hover animations (decrypt, typing, glitch, count-up, noise, spotlight) are small
re-implementations in the spirit of [React Bits](https://reactbits.dev) with no extra dependencies.

## Effects, in plain words
- **Intro screen** (`effects.intro`): a black boot screen on the first visit of each browser session. Click or press a key to skip it.
- **Page transitions** (`effects.pageTransition`): the old page's text turns into noise, your name is written, and the new page decrypts into place.
- **Hover scramble** (`effects.hoverScramble`): hover over text and it re-scrambles into place.
- **The Moon** (`globe.moon`): the real Moon around the globe, at its real position right now, with its real phase and where it is in the sky above your city.
- Everything switches off automatically for visitors who prefer reduced motion.
