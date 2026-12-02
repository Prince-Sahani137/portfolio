import { JetBrains_Mono, Space_Mono } from "next/font/google";
import type { Metadata, Viewport } from "next";

import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SfxProvider } from "@/components/sfx-provider";
import { FxLayer } from "@/components/fx-layer";
import { PageFx } from "@/components/page-fx";
import { PointerFx } from "@/components/pointer-fx";
import { Terminal } from "@/components/terminal";
import { effects, site } from "@/lib/site";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  keywords: [
    "Prince Sahani",
    "portfolio",
    "developer",
    "student developer",
    "home lab",
    "agentic AI",
    "Linux",
    "Python",
    "Mau",
    "Uttar Pradesh",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: ["/og.png"],
  },
  alternates: { types: { "text/plain": "/llms.txt" } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f2ed" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0a" },
  ],
};

const themeScript = `(function(){var r=document.documentElement;try{var t=localStorage.getItem('theme');var d=t?t==='dark':true;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}var rm=false;try{rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(!rm){r.classList.add('rv');setTimeout(function(){if(!r.dataset.rvReady)r.classList.remove('rv');},4500);}var seen=false;try{seen=!!sessionStorage.getItem('boot')}catch(e){}if(${effects.intro ? "true" : "false"}&&!rm&&!seen){r.classList.add('booting');}else{r.classList.add('no-boot');}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jetbrains.variable} ${spaceMono.variable} bg-canvas font-sans antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`relative min-h-screen bg-canvas text-foreground ${effects.grain ? "fx-grain" : ""} ${effects.scanlines ? "fx-scanlines" : ""}`}
      >
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow-lg"
        >
          Skip to content
        </a>

        <Header />
        <SfxProvider />
        <PointerFx />
        <PageFx />
        <FxLayer />
        <Terminal />

        <div id="content" className="page-wrap relative z-10 min-h-[70vh] pb-4 pt-6">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
