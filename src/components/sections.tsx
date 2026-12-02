import Link from "next/link";
import { BracketHeading, Hatch } from "./bracket-heading";
import { Icon } from "./icons";
import { site } from "@/lib/site";

export function SectionDivider() {
  return <Hatch />;
}

export function SectionHeading({
  title,
  subtitle,
  href,
  linkLabel,
}: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}) {
  const external = href?.startsWith("http");
  return (
    <BracketHeading
      title={title}
      subtitle={subtitle}
      right={
        href ? (
          external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-sfx="tap"
              data-sfx-hover="tick"
              className="inline-flex items-center gap-1 whitespace-nowrap text-muted-foreground transition-colors hover:text-brand"
            >
              {linkLabel ?? "view"} <Icon name="arrow-up-right" className="size-3" />
            </a>
          ) : (
            <Link
              href={href}
              data-sfx="tap"
              data-sfx-hover="tick"
              className="inline-flex items-center gap-1 whitespace-nowrap text-muted-foreground transition-colors hover:text-brand"
            >
              {linkLabel ?? "view"} <Icon name="arrow-right" className="size-3" />
            </Link>
          )
        ) : null
      }
    />
  );
}

export const btn =
  "inline-flex items-center justify-center gap-2 border border-line-strong px-4 py-2 text-xs transition-colors hover:border-brand hover:text-brand";

export function ContactCta() {
  return (
    <section id="contact" data-reveal className="box spotlight relative overflow-hidden p-6 sm:p-8">
      <div aria-hidden="true" className="hatch absolute inset-y-0 right-0 hidden w-24 opacity-60 sm:block" />
      <p className="text-xs text-brand">
        root@{site.host}:~$ ./contact
      </p>
      <h2 className="mt-3 font-space text-xl font-bold sm:text-2xl">
        [ Building something cool? ]
      </h2>
      <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
        I&apos;m always up for a good idea. Tell me what you&apos;re working on and let&apos;s build
        something great together.
      </p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <a
          href={`mailto:${site.email}?subject=Let%27s%20build%20something`}
          data-sfx="tap"
          data-sfx-hover="tick"
          className={btn}
        >
          [ <Icon name="mail" className="size-3.5" /> Send an email <Icon name="arrow-right" className="size-3.5" /> ]
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          data-sfx="tap"
          data-sfx-hover="tick"
          className={btn}
        >
          [ <Icon name="github" className="size-3.5" /> See my GitHub ]
        </a>
      </div>
      <p className="mt-4 text-[11px] text-muted-foreground">{site.email}</p>
    </section>
  );
}
