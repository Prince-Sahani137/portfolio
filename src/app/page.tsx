import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { Hatch } from "@/components/bracket-heading";
import { DecryptedText } from "@/components/decrypted-text";
import { Globe } from "@/components/globe";
import {
  AboutBox,
  CommitsBox,
  ExperienceBox,
  FriendsBox,
  StackBox,
} from "@/components/home-sections";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { TerminalPrompt } from "@/components/terminal-prompt";
import { pageMetadata, siteJsonLd } from "@/lib/seo";
import { globe, hasFriends, heroInfo, site } from "@/lib/site";

export const metadata = pageMetadata({ path: "/", description: site.description });

export default function Home() {
  return (
    <>
      <JsonLd data={siteJsonLd()} />
      <main className="flex flex-col gap-5">
        <section
          id="hero"
          className="grid items-center gap-8 py-4 lg:grid-cols-[auto_minmax(0,1fr)_minmax(280px,500px)] lg:gap-10 lg:py-8"
        >
          <Avatar className="mx-auto lg:mx-0" />

          <div className="flex min-w-0 flex-col gap-4">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h1 className="font-space text-4xl font-bold tracking-tight sm:text-5xl">
                  <DecryptedText text={site.name} animateOn="mount" duration={900} />
                </h1>
                <TerminalPrompt />
              </div>
              <p className="mt-3 text-sm sm:text-base">
                <span className="type-in">{site.tagline}</span>
              </p>
            </div>

            <p className="max-w-xl text-xs leading-[1.9] text-muted-foreground sm:text-[13px]">
              {site.intro.map((line, i) => (
                <span key={i} className="block">
                  <RichText text={line} />
                </span>
              ))}
            </p>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
              {heroInfo.map((row) => (
                <li key={row.text} className="inline-flex items-center gap-2">
                  <Icon name={row.icon} className="size-3.5 shrink-0" />
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      data-sfx="tap"
                      data-sfx-hover="tick"
                      className="text-foreground underline decoration-line-strong underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
                    >
                      {row.text}
                    </a>
                  ) : (
                    <span className="text-foreground">{row.text}</span>
                  )}
                </li>
              ))}
            </ul>

            <div>
              <Link
                href="/about"
                data-sfx="tap"
                data-sfx-hover="tick"
                className="inline-flex items-center gap-2 border border-line-strong px-4 py-2.5 text-xs transition-colors hover:border-brand hover:text-brand"
              >
                [ More about me <Icon name="arrow-right" className="size-3.5" /> ]
              </Link>
            </div>
          </div>

          {globe.enabled ? <Globe /> : null}
        </section>

        <Hatch />

        <div className={`home-grid ${hasFriends ? "" : "no-friends"}`}>
          <StackBox />
          <AboutBox />
          <ExperienceBox />
          <CommitsBox />
          {hasFriends ? <FriendsBox /> : null}
        </div>
      </main>
    </>
  );
}
