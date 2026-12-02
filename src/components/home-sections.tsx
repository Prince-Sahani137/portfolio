import Link from "next/link";
import { BracketHeading } from "./bracket-heading";
import { ExperienceList } from "./experience";
import { FriendCard } from "./friends";
import { Heatmap } from "./heatmap";
import { TypedTerminal } from "./typed-terminal";
import { Icon, StackIcon } from "./icons";
import {
  about,
  commits,
  experience,
  experienceTitle,
  friends,
  site,
  stack,
} from "@/lib/site";

export function StackBox() {
  return (
    <section id="stack" data-reveal className="hg-stack box flex scroll-mt-24 flex-col gap-5 p-5">
      <div className="min-w-0">
        <BracketHeading title={stack.title} subtitle={stack.subtitle} cursor />
        <ul className="mt-4 flex flex-wrap gap-2">
          {stack.items.map((item, i) => (
            <li
              key={item.name}
              data-sfx-note={i % 10}
              style={{ ["--i" as string]: i }}
              className="stack-pill group inline-flex items-center gap-2 border border-line-strong px-2.5 py-1.5 text-xs transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
            >
              {item.icon ? (
                <StackIcon
                  slug={item.icon}
                  name={item.name}
                  invertOnDark={item.invertOnDark}
                  className="size-3.5 transition-transform duration-300 group-hover:rotate-[360deg]"
                />
              ) : null}
              {item.name}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto">
        <TypedTerminal lines={stack.terminal.lines} />
      </div>
    </section>
  );
}

export function AboutBox() {
  return (
    <section data-reveal className="hg-about box relative overflow-hidden p-5">
      <BracketHeading title={about.title} />
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{about.text}</p>
      <p className="mt-4 text-xs">{about.signature}</p>
      <span
        aria-hidden="true"
        className="hatch absolute bottom-0 right-0 h-12 w-20 [clip-path:polygon(100%_0,100%_100%,0_100%)]"
      />
    </section>
  );
}

export function ExperienceBox() {
  return (
    <section data-reveal className="hg-exp box p-5">
      <BracketHeading title={experienceTitle} />
      <div className="mt-4">
        <ExperienceList items={experience} />
      </div>
    </section>
  );
}

export function CommitsBox() {
  return (
    <section data-reveal className="hg-commits box @container min-w-0 p-5">
      <BracketHeading
        title={commits.title}
        subtitle={commits.subtitle}
        right={
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            data-sfx="tap"
            data-sfx-hover="tick"
            className="inline-flex items-center gap-1 whitespace-nowrap hover:text-brand"
          >
            Open GitHub <Icon name="arrow-up-right" className="size-3" />
          </a>
        }
      />
      <div className="mt-4">
        <Heatmap />
      </div>
    </section>
  );
}

export function FriendsBox() {
  return (
    <section data-reveal className="hg-friends box p-5">
      <BracketHeading
        title={friends.title}
        subtitle={friends.subtitle}
        right={
          <Link
            href="/friends"
            data-sfx="tap"
            data-sfx-hover="tick"
            className="inline-flex items-center gap-1 whitespace-nowrap hover:text-brand"
          >
            View all <Icon name="arrow-right" className="size-3" />
          </Link>
        }
      />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {friends.list.slice(0, 3).map((f) => (
          <FriendCard key={f.name} friend={f} />
        ))}
      </div>
    </section>
  );
}
