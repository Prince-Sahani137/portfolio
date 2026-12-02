/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR SITE, IN ONE FILE
 *  Edit the text below, save, and run `npm run dev` (or push to GitHub) to see it.
 *  Every section is commented. You never have to touch the components.
 *
 *  Small markup you can use in `intro` lines:
 *     **bold**     __underlined__     [link text](https://example.com or /projects/taildeck)
 *  Images go in the `public/` folder, and you refer to them like "/friends/ayush.webp".
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { SiteConfig } from "./src/lib/types";

const github = { handle: "Prince-Sahani137", url: "https://github.com/Prince-Sahani137" };
const instagram = { handle: "@prince_sahani137", url: "https://www.instagram.com/prince_sahani137" };
const email = "contact@princesahani.site";
const location = "Mau, Uttar Pradesh, India";

export const config: SiteConfig = {
  // ── 1. You ────────────────────────────────────────────────────────────────
  profile: {
    name: "Prince Sahani",
    shortName: "Prince",
    role: "Student & Developer",
    headline: "19 y/o student · developer · tech enthusiast",
    age: 19,
    location,
    email,
    url: "https://princesahani.site",
    // Change this date whenever you change real content (used by the sitemap and llms.txt).
    updated: "2026-12-01",
    // Used by Google / AI assistants / link previews:
    description:
      "Prince Sahani is a 19-year-old student and self-taught developer from Mau, Uttar Pradesh. He builds agentic AI tools, home-lab projects and embedded devices.",
    // The paragraph under your name. One entry = one line.
    intro: [
      "__Student__ and self-taught __developer__ from Mau, Uttar Pradesh.",
      "I love __home-labbing__, building things and poking at the codebase.",
      "Currently in 12th standard, learning by shipping — most recently [**TailDeck**](/projects/taildeck) and [**StickChat**](/projects/m5stickchat).",
    ],
  },

  // ── 2. Links ──────────────────────────────────────────────────────────────
  social: { github, instagram, discord: "sub4ru13" },

  // The little info rows under the intro. Icons: github, instagram, discord, mail, map-pin,
  // graduation-cap, user, briefcase, home, terminal, code, sparkles, server, cpu
  heroInfo: [
    { icon: "user", text: "Student & Developer" },
    { icon: "map-pin", text: location },
    { icon: "mail", text: email, href: `mailto:${email}` },
    { icon: "github", text: github.handle, href: github.url },
    { icon: "instagram", text: instagram.handle, href: instagram.url },
    { icon: "graduation-cap", text: "12th standard @ Amrit Public School" },
  ],

  // Click your avatar to cycle through these. Put the files in public/avatars/.
  avatars: [
    { src: "/avatars/pfp-1.webp", alt: "Prince Sahani" },
    { src: "/avatars/pfp-2.webp", alt: "Prince Sahani, illustrated avatar" },
    { src: "/avatars/pfp-3.webp", alt: "Prince Sahani wearing sunglasses" },
    { src: "/avatars/pfp-4.webp", alt: "Prince Sahani, anime-style avatar" },
  ],
  // "halftone" = black & white print look (full colour on hover). "original" = untouched.
  avatarStyle: "halftone",

  // ── 3. The globe (top right of the home page) ────────────────────────────
  globe: {
    enabled: true,
    caption: "build · learn · grow",
    city: "Mau, India",
    timezone: "Asia/Kolkata", // any IANA timezone name
    timezoneLabel: "IST",
    lat: 25.94, // where the pin sits on the globe
    lon: 83.56,
    moon: true, // the real Moon, in its real position right now
  },

  // ── 4. Stack box ──────────────────────────────────────────────────────────
  // `icon` is the logo name from https://simpleicons.org (lowercase). No icon = text only.
  stack: {
    title: "Stack",
    subtitle: "The tools I reach for, from the terminal to the tiny screen.",
    // Typed one after another in the little terminal inside the Stack box
    terminal: {
      lines: [
        "$ build --dream",
        "Building something cool...",
        "$ docker compose up -d",
        "$ git commit -m \"ship it\"",
        "$ tailscale serve status",
        "$ ollama run agent",
      ],
    },
    items: [
      { name: "Linux", icon: "linux" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css" },
      { name: "C++", icon: "cplusplus" },
      { name: "Bash", icon: "gnubash" },
      { name: "Git", icon: "git" },
      { name: "Python", icon: "python" },
      { name: "React", icon: "react" },
      { name: "Tailwind", icon: "tailwindcss" },
      { name: "Docker", icon: "docker" },
      { name: "Cloudflare", icon: "cloudflare" },
      { name: "Arduino", icon: "arduino" },
      { name: "Home Lab" },
      { name: "Self-hosting" },
      { name: "Networking" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Ubuntu", icon: "ubuntu" },
      { name: "Tailscale", icon: "tailscale", invertOnDark: true },
      { name: "GitHub", icon: "github", invertOnDark: true },
      { name: "Ollama", icon: "ollama", invertOnDark: true },
      { name: "PlatformIO", icon: "platformio" },
      { name: "ESP32", icon: "espressif" },
      { name: "Agentic AI" },
    ],
  },

  // ── 5. About Me box ───────────────────────────────────────────────────────
  about: {
    title: "About Me",
    text: "I'm a passionate developer who loves building, learning and exploring new technologies. I enjoy working with Linux, open source and creating beautiful, functional projects.",
    signature: "— Prince Sahani",
  },

  // ── 6. Experience box ─────────────────────────────────────────────────────
  experienceTitle: "Experience",
  experience: [
    {
      org: "Independent",
      role: "Agentic AI Developer",
      start: "Ongoing",
      end: "",
      summary: "Building agentic workflows and local AI tooling.",
      highlights: [
        "Building tool-using AI agents and automation pipelines around local models",
        "Shipping agentic experiments end to end, from prompt design to the interface that drives them",
        "Running models locally with Ollama and wiring them into embedded and web projects",
      ],
      tags: ["Agentic AI", "Ollama", "Python", "Automation"],
      href: github.url,
      logo: "AI",
      logoTone: "from-emerald-500 to-teal-600",
      logoImage: "/logos/agentic-ai.webp",
    },
    {
      org: "Home Lab",
      role: "Self-hosted infrastructure",
      start: "Ongoing",
      end: "",
      summary: "Linux boxes, containers and a tailnet-only network.",
      highlights: [
        "Running Ubuntu and Kali machines, Docker containers and a Tailscale-only network",
        "Self-hosting dashboards, file transfer and remote access for my own hardware",
        "Learning Linux, networking and Cloudflare the practical way: break it, then fix it",
      ],
      tags: ["Linux", "Docker", "Tailscale", "Cloudflare"],
      href: "/projects/home-lab",
      logo: "HL",
      logoTone: "from-sky-500 to-indigo-600",
      logoImage: "/logos/home-lab.webp",
    },
  ],

  // Shown on the About page.
  education: [
    {
      school: "Amrit Public School",
      program: "Class 12 · Science",
      period: "Pursuing",
      note: "Currently in 12th standard, Mau, Uttar Pradesh",
      logo: "AP",
      logoTone: "from-amber-500 to-orange-600",
      logoImage: "/logos/amrit-public-school.webp",
    },
    {
      school: "Dawn Washco School",
      program: "Schooling",
      period: "Completed",
      note: "Mau, Uttar Pradesh",
      logo: "DW",
      logoTone: "from-violet-500 to-fuchsia-600",
      logoImage: "/logos/dawn-washco-school.webp",
    },
  ],

  // ── 7. Projects ───────────────────────────────────────────────────────────
  // `featured: true` makes it the big card at the top (use it on one project).
  // `links` become the buttons on the card. Add { label: "Live Demo", href: "https://…" } etc.
  // `image` is an optional screenshot in public/projects/. Without one you get a styled panel.
  // `icon` is one of: terminal, message-square, home, music, server, cpu, code, sparkles, zap
  projects: [
    {
      slug: "veyra",
      title: "Veyra – Music Player",
      subtitle: "Desktop music player",
      tagline: "A premium, native-feeling music player for Linux, built with Tauri 2, React and Rust.",
      description:
        "Veyra is a premium, native-feeling music player for Linux. Tauri 2 + React + Rust, with a real audio engine, a provider-agnostic music layer and Discord Rich Presence.",
      highlights: [],
      tags: ["Tauri", "Rust", "React", "TypeScript"],
      icon: "music",
      featured: true,
      links: [{ label: "GitHub", href: "https://github.com/Prince-Sahani137/veyra" }],
      status: "In development · Milestone 1 complete",
      overview: [
        "Veyra is a premium, native-feeling music player for Linux. The shell is Tauri 2 with a React front end, and the heavy lifting lives in Rust: a real audio engine, a provider-agnostic music layer and Discord Rich Presence.",
        "Milestone 1 is done: the shell runs, every route renders and the typed IPC bridge round-trips. Playback is the next milestone, and the player bar says so honestly instead of pretending.",
      ],
      features: [
        { title: "Native-feeling shell", text: "Tauri 2 + React with a glass design system: glass on three surfaces per view, never on scrolling content." },
        { title: "Audio engine in Rust", text: "Playback lives in Rust. The UI is only a projection of PlayerState." },
        { title: "Provider-agnostic music layer", text: "A provider can only stream audio if it is licensed to. Everything else is labelled honestly." },
        { title: "Discord Rich Presence", text: "Presence mapping over Discord's IPC protocol, with a documented state machine." },
        { title: "Typed IPC bridge", text: "A typed contract between the React UI and the Rust core, covered by tests." },
        { title: "Documented from day one", text: "Architecture, design system, screens, providers, Discord, Linux build and roadmap docs live in the repo." },
      ],
      quickStart: [
        { title: "Run the app", code: "npm install\nnpm run tauri dev      # desktop app\nnpm run dev            # browser preview at http://localhost:1420" },
        { title: "Test and build", code: "npm test               # Vitest\nnpm run build          # tsc --noEmit + vite build\ncd src-tauri && cargo test && cargo clippy --all-targets -- -D warnings" },
      ],
      specs: [
        { label: "Stack", value: "Tauri 2 · React · Rust" },
        { label: "Platform", value: "Linux" },
        { label: "Status", value: "Milestone 1 complete" },
        { label: "Docs", value: "architecture, design system, screens, providers, Discord, roadmap" },
      ],
      principles: [
        "Playback lives in Rust. The UI is a projection of PlayerState.",
        "A provider can only stream audio if it is licensed to. Everything else is labelled honestly.",
        "Glass is used on three surfaces per view, never on scrolling content.",
        "No button ships that does nothing.",
        "Every feature has an error path, and every error has a human sentence.",
      ],
    },
    {
      slug: "taildeck",
      title: "TailDeck",
      subtitle: "Self-hosted control deck",
      tagline:
        "A lightweight, self-hosted control deck for your own Linux or Windows machine, reachable only over Tailscale.",
      description:
        "TailDeck puts your desktop, a full terminal, live hardware charts, file transfer and service logs behind one password-protected web page on your tailnet. It is plain Python (standard library + psutil) with a dependency-free vanilla JS UI: no build step, no framework, no external requests.",
      highlights: [],
      tags: ["Python", "Vanilla JS", "Linux", "Tailscale", "noVNC"],
      icon: "terminal",
      links: [{ label: "GitHub", href: "https://github.com/Prince-Sahani137/taildeck" }],
      image: "/projects/taildeck-dashboard.webp",
      imageAlt: "TailDeck dashboard with live CPU, memory and GPU charts",
      status: "Open source · MIT",
      overview: [
        "TailDeck puts your desktop, a full terminal, live hardware charts, file transfer and service logs behind one password-protected web page on your tailnet. On Linux that means your Hyprland session and a persistent XFCE desktop; on Windows it is your real Windows desktop. Nothing is exposed to your LAN or the internet.",
        "It is plain Python (standard library + psutil) and a dependency-free vanilla JS UI. There is no build step, no bundler, no framework and no external requests: you clone it, run it and open it in a browser.",
      ],
      features: [
        { title: "Hyprland console", text: "Mirrors your real screen through wayvnc + noVNC. Same keyboard, same windows." },
        { title: "XFCE console", text: "A separate virtual desktop (TigerVNC) that stays logged in even when you disconnect." },
        { title: "Browser terminal", text: "A real shell over ttyd, no SSH client required." },
        { title: "Live metrics", text: "CPU, RAM, swap, disk, temperature, NVIDIA GPU, battery, load and uptime, with 20 minutes of sparkline history." },
        { title: "Files", text: "Drag-and-drop upload and download in a shared folder, up to 512 MB per file." },
        { title: "Logs and restarts", text: "Live service logs streamed to the browser, plus buttons to bounce one console or the whole stack." },
        { title: "Windows support", text: "Runs natively on Windows 10/11 with a built-in service manager. No WSL, no systemd." },
        { title: "Tailnet-only security", text: "Loopback by default, HTTP Basic Auth everywhere, and same-origin checks on every mutating request and WebSocket upgrade." },
        { title: "Installable", text: "A web manifest and icons, so the panel can live on your phone's home screen." },
      ],
      howItWorks: [
        "Tailscale (WireGuard) carries every request. Nothing is opened to the LAN or the internet.",
        "tailscale serve adds HTTPS and mounts the panel, because noVNC and the terminal need a secure context.",
        "TailDeck (:6100) handles auth, CSRF checks, metric history and file transfer.",
        "It proxies /hypr, /xfce and /term to loopback backends: websockify → wayvnc (Hyprland), websockify → TigerVNC (XFCE) and ttyd (your shell).",
      ],
      quickStart: [
        {
          title: "Install and run",
          code: "git clone https://github.com/Prince-Sahani137/taildeck.git ~/taildeck\ncd ~/taildeck\n\npython3 -m venv .venv\n.venv/bin/pip install -r requirements.txt\n\ncp .env.example .env\nchmod 600 .env\n$EDITOR .env        # set PANEL_USER and a long random PANEL_PASSWORD\n\nscripts/run-taildeck.sh    # panel on http://127.0.0.1:6100",
        },
        { title: "Expose it on your tailnet (HTTPS)", code: "tailscale serve --bg --set-path /vnc http://127.0.0.1:6100\ntailscale serve status          # shows the exact URL" },
        { title: "Check your setup", code: "python taildeck.py --doctor" },
      ],
      specs: [
        { label: "Language", value: "Python 3.9+ (standard library + psutil)" },
        { label: "Front end", value: "Vanilla JS, no build step" },
        { label: "Platforms", value: "Linux, Windows 10/11" },
        { label: "Network", value: "Tailscale only" },
        { label: "License", value: "MIT" },
      ],
      gallery: [
        { src: "/projects/taildeck-dashboard.webp", alt: "TailDeck dashboard: CPU, memory, temperature and GPU charts", caption: "Dashboard: live charts and hardware panel" },
        { src: "/projects/taildeck-hyprland.webp", alt: "Hyprland console mirrored inside noVNC", caption: "Hyprland: mirrors your real screen" },
        { src: "/projects/taildeck-xfce.webp", alt: "XFCE virtual desktop inside the TailDeck console", caption: "XFCE: a separate desktop that stays logged in" },
        { src: "/projects/taildeck-terminal.webp", alt: "Browser terminal running a shell inside TailDeck", caption: "Terminal: a full shell in the browser" },
      ],
    },
    {
      slug: "m5stickchat",
      title: "StickChat",
      subtitle: "M5StickChat",
      tagline: "A tiny Wi-Fi AI chat client for the M5StickC Plus2, powered by Ollama.",
      description:
        "StickChat turns the M5StickC Plus2 into a pocket-sized interface for chatting with an Ollama model running on your laptop, or with a model from the Ollama cloud API. It uses the device's 240 × 135 display and three-button controls with a compact, menu-driven interface.",
      highlights: [],
      tags: ["C++", "ESP32", "PlatformIO", "Ollama", "Wi-Fi"],
      icon: "message-square",
      links: [{ label: "GitHub", href: "https://github.com/Prince-Sahani137/M5StickChat" }],
      image: "/projects/m5stickchat-logo.webp",
      imageAlt: "StickChat logo",
      status: "Open source · v1.1",
      overview: [
        "StickChat turns the M5StickC Plus2 into a pocket-sized interface for chatting with an Ollama model running on your laptop or with a model available through the Ollama cloud API. It uses the device's 240 × 135 display and three-button controls, with a compact menu-driven interface.",
        "It was my first-ever build, and the interface is inspired by the menu style of ESP32 Marauder.",
      ],
      features: [
        { title: "On-device chat", text: "Type prompts with a three-button on-screen keyboard (lowercase, uppercase and symbol layers)." },
        { title: "Local and cloud Ollama", text: "Use a model on your laptop, or Ollama Cloud with an API key, with automatic fallback to the other when one is unreachable." },
        { title: "Streaming replies", text: "Text appears as it is generated. Hold A to stop a reply early." },
        { title: "Model browser", text: "Pick a model on the device, and scan cloud models for the ones your plan allows (rate-limit aware)." },
        { title: "Conversation memory", text: "A rolling history of the last 8 messages, plus re-send any of your last 10 prompts or start from a preset." },
        { title: "Clock, timer, stopwatch, alarm", text: "NTP time sync, RTC persistence, 14 timezones, a countdown timer, a stopwatch with laps and a daily alarm with snooze." },
        { title: "Sleep and power", text: "Screen-off and deep sleep that still wake for alarms, a low-battery warning, and frequency scaling to save power." },
        { title: "Security and reliability", text: "Verified HTTPS with a pinned root CA, validated settings, rate-limit handling and memory guards." },
      ],
      howItWorks: [
        "The StickC joins the configured Wi-Fi network.",
        "Local mode: it sends POST http://HOST:PORT/api/chat to your Ollama server.",
        "Cloud mode: it sends POST https://ollama.com/api/chat with a bearer API key over verified TLS.",
        "The reply is streamed back line by line and drawn on the display as it arrives.",
      ],
      quickStart: [
        { title: "Clone and install PlatformIO", code: "git clone https://github.com/Prince-Sahani137/M5StickChat.git\ncd M5StickChat\n\npython3 -m venv ~/.venvs/platformio\nsource ~/.venvs/platformio/bin/activate\npip install -U platformio" },
        { title: "Build and flash", code: "pio run -e m5stickc-plus2 -t upload" },
      ],
      specs: [
        { label: "Hardware", value: "M5Stack M5StickC Plus2 (240 × 135 display, 3 buttons)" },
        { label: "Framework", value: "Arduino on ESP32, built with PlatformIO" },
        { label: "Libraries", value: "M5Unified, ArduinoJson 7" },
        { label: "AI", value: "Ollama on your laptop, or Ollama Cloud" },
        { label: "Controls", value: "A = select, B = down/next, PWR = up" },
      ],
    },
    {
      slug: "home-lab",
      title: "Home Lab",
      subtitle: "Self-hosted infrastructure",
      tagline: "My homelab setup & configs.",
      description:
        "Linux boxes, Docker containers and a Tailscale-only network that I use to self-host dashboards, file transfer and remote access for my own hardware.",
      highlights: [],
      tags: ["Linux", "Self-hosting", "Docker", "Tailscale"],
      icon: "home",
      links: [],
      status: "Ongoing",
      overview: [
        "My home lab is where I learn Linux, networking and Cloudflare the practical way: break it, then fix it. It runs Ubuntu and Kali machines, Docker containers and a Tailscale-only network.",
        "I use it to self-host dashboards, file transfer and remote access for my own hardware, and it is where projects like TailDeck started.",
      ],
      features: [
        { title: "Ubuntu and Kali machines", text: "Real Linux boxes to experiment on, break and rebuild." },
        { title: "Docker services", text: "Containers for the tools and dashboards I actually use." },
        { title: "Tailscale-only network", text: "Remote access without opening ports to the LAN or the internet." },
        { title: "Self-hosted tools", text: "Dashboards, file transfer and remote access, including my own TailDeck." },
      ],
      specs: [
        { label: "OS", value: "Ubuntu, Kali" },
        { label: "Containers", value: "Docker" },
        { label: "Network", value: "Tailscale, Cloudflare" },
      ],
    },
  ],

  // ── 8. "A year in commits" box ────────────────────────────────────────────
  commits: {
    title: "A year in commits.",
    subtitle: "Proof I ship. The grey squares are me touching grass.",
  },

  // ── 9. Cool friends ───────────────────────────────────────────────────────
  // Leave `list` empty to hide the whole section (and the nav link).
  // Easiest: just give a GitHub username and the avatar is fetched for you.
  friends: {
    title: "Cool friends",
    subtitle: "People I vibe with.",
    list: [
       { name: "Lazy", image: "/friends/lazy.jpg" },
       { name: "Rizz", image: "/friends/rizz.jpg" },
       { name: "Dakar", image: "/friends/dakar.jpeg" },
       { name: "Tsunfy", image: "/friends/tsunfy.png" },
       { name: "Larry", image: "/friends/larry.jpeg" },
      // { name: "karshTD", image: "/friends/karshtd.webp", href: "https://example.com" },
    ],
  },

  // ── 10. Gallery page (the "cats" page in your mockup) ─────────────────────
  // Add photos to public/gallery/ and list them here. No photos = the page and nav link stay hidden.
  gallery: {
    navLabel: "cats",
    title: "Cats",
    subtitle: "A small gallery of my cats and other animals.",
    emoji: "🐈",
    items: [
      { src: "/gallery/1.jpg", alt: "Baby rizzcar with rizz" },
      { src: "/gallery/2.jpg", alt: "Baby rizzcar eeping" },
      { src: "/gallery/3.jpg", alt: "Rizzcar ah biting" },
      { src: "/gallery/4.jpg", alt: "BIG ah rizzcar" },
      { src: "/gallery/5.jpg", alt: "Rizzcar in a nest being a bird" },
      { src: "/gallery/6.jpg", alt: "Lazy's lil car" },
      { src: "/gallery/7.jpg", alt: "holy cute lil car" },
      { src: "/gallery/8.jpg", alt: "catto ying and yang" },
      { src: "/gallery/9.jpg", alt: "my car eeping peacefully unfortunately passed on 22 November 2026" },
      { src: "/gallery/10.jpg", alt: "Ayush's ah car" },
      { src: "/gallery/11.jpg", alt: "Mogging Rizzcar" },
      { src: "/gallery/12.jpg", alt: "Vishal's catto" },
      { src: "/gallery/13.jpg", alt: "My car just after her rescue" },
      { src: "/gallery/14.jpg", alt: "Vishal's car burrito" },
      { src: "/gallery/15.jpg", alt: "My old dog montey unfortunately he also passed away" },
      { src: "/gallery/16.jpg", alt: "Him eating mithaii ah" },
      { src: "/gallery/17.jpg", alt: "My catto loved my laptop </3" },
      { src: "/gallery/18.jpg", alt: "Found this cute lil ah mouse" },
      { src: "/gallery/19.jpg", alt: "This catto visited me when i was in delhi" },
      { src: "/gallery/20.jpg", alt: "My catto just after rescue" },
      { src: "/gallery/21.jpg", alt: "Wanted to buy this catto but too expensive" },
      { src: "/gallery/22.jpg", alt: "Holy lazy's catto family" },

    ],
  },

  // ── 11. About page extras ─────────────────────────────────────────────────
  nowItems: [
    "Finished 12th standard at Amrit Public School, Mau",
    "Building agentic AI tools and local-model workflows with Ollama",
    "Growing my home lab: Ubuntu, Docker, Tailscale and Cloudflare",
    "Shipping small projects to learn faster — like TailDeck and StickChat",
  ],
  tinkering: [
    {
      title: "Home lab",
      description:
        "An Ubuntu and Kali setup with Docker services, a Tailscale-only network and dashboards I actually use.",
      icon: "server",
    },
    {
      title: "Agentic AI",
      description:
        "Tool-calling agents, prompt pipelines and local models. If it can be automated, I will probably try.",
      icon: "sparkles",
    },
    {
      title: "Embedded things",
      description:
        "ESP32 boards, tiny screens and three-button UIs. StickChat started as a 'can this run on a watch?' experiment.",
      icon: "cpu",
    },
  ],

  // ── 12. Navigation ────────────────────────────────────────────────────────
  // "friends" and your gallery link are added automatically when you fill them in.
  nav: [
    { label: "home", href: "/" },
    { label: "about", href: "/about" },
    { label: "stack", href: "/#stack" },
    { label: "projects", href: "/projects" },
    { label: "guestbook", href: "/guestbook" },
    // { label: "blog", href: "/blog" },
  ],

  footer: { tagline: "Linux · Open Source · Forever" },

  // ── 13. Effects ───────────────────────────────────────────────────────────
  effects: {
    intro: false, // black boot screen on the first visit of a session
    pageTransition: false, // text scrambles and your name is written when changing pages
    hoverScramble: true, // hovering text scrambles it
    clickEffect: "none", // "none" | "spark" | "blackhole"
    grain: true, // film grain over the page
    scanlines: true, // faint CRT lines
  },
};
