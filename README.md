# princesahani.site

Source code for my personal portfolio at [princesahani.site](https://princesahani.site) — an interactive, scroll-driven site about my work, stack and projects.

![Opening screen of princesahani.site: “Hey, you.” over anime art](docs/screenshot.jpg)

Plain HTML, CSS and JavaScript on Cloudflare Pages, with D1 for the guestbook. Built with some AI help. There’s a fake cookie popup, and typing `reze` does something.

## What's here

| Path | Purpose |
| --- | --- |
| `index.html` | Main portfolio page |
| `styles.css`, `main.js` | Styling, scroll scenes, media and interactive behaviour |
| `guestbook.html` | Guestbook page |
| `404.html` | Custom not-found page |
| `functions/api/` | Cloudflare Pages Functions for guestbook and visit counting |
| `assets/` | Local fonts, images and media |
| `wrangler.toml` | Cloudflare Pages + D1 binding configuration |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Crawler metadata |

## Run locally

Static preview:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Full preview with Cloudflare Pages Functions and the D1 guestbook binding:

```bash
npx wrangler pages dev .
```

## Deploy

The site is deployed on Cloudflare Pages. `wrangler.toml` defines the `portfolio-guestbook` D1 database binding used by the Functions in `functions/api/`.

## Related

- [GitHub profile](https://github.com/Prince-Sahani137)
- [Veyra](https://github.com/Prince-Sahani137/Veyra) · [Kelmis](https://github.com/Prince-Sahani137/Kelmis) · [PalmForge](https://github.com/Prince-Sahani137/PalmForge)
