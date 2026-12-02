# Prince Sahani — Portfolio

Cyberpunk-terminal portfolio: Next.js 16 + React 19 + Tailwind v4, built as a static site (`out/`)
and served by a Cloudflare Worker with static assets. The guestbook API (`worker/index.ts`) uses Cloudflare D1.

- **Edit content:** `site.config.ts` — see **EDITING.md**
- **Deploy:** see **DEPLOY.md**, search/AI setup in **SEO.md**

```bash
npm install
npm run dev            # http://localhost:3000 (no guestbook API)
npm run db:init:local  # once, after D1 is configured
npm run worker:dev     # full site + guestbook at http://localhost:8787
```

## What's inside
- Spinning globe with a pin on your city, live clock, time-on-site counter and the real Moon in its real position (drag the globe)
- Black boot-screen intro, text-scramble page transitions and hover-scramble text
- Click-to-change framed avatar, dark / light mode, interface sound effects (mute button in the header)
- Pixel effects (pixelfx) from the terminal, card tilt
- Scroll reveal, page transitions, decrypt/typing/glitch text animations (all respect reduced-motion)
- Terminal easter egg: press the backtick key, use `>_ terminal` in the footer, or the Konami code
- Guestbook with optional website field, SEO (sitemap, canonical URLs, JSON-LD, llms.txt)
