import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import type { Project } from "@/lib/site";

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag} className="border border-line-strong px-2 py-0.5 text-[11px]">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Links({ project }: { project: Project }) {
  const cls =
    "inline-flex items-center gap-1 text-xs transition-colors hover:text-brand";
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {project.links.map((link, i) => (
        <span key={link.href} className="inline-flex items-center gap-3">
          {i > 0 ? <span aria-hidden="true" className="h-3 w-px bg-line-strong" /> : null}
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            data-sfx="tap"
            data-sfx-hover="tick"
            className={cls}
          >
            {link.label} <Icon name="arrow-right" className="size-3" />
          </a>
        </span>
      ))}
      {project.links.length > 0 ? (
        <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
      ) : null}
      <Link
        href={`/projects/${project.slug}`}
        data-sfx="tap"
        data-sfx-hover="tick"
        className={cls}
      >
        Read More <Icon name="arrow-right" className="size-3" />
      </Link>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-reveal className="box spotlight tilt flex min-w-0 flex-col gap-4 p-4">
      <div className="flex items-start gap-4">
        <span className="flex size-16 shrink-0 items-center justify-center border border-brand bg-brand/10 text-brand">
          <Icon name={project.icon} className="size-7" />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-bold">
            <Link
              href={`/projects/${project.slug}`}
              data-sfx="tap"
              data-sfx-hover="hover"
              className="transition-colors hover:text-brand"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
        </div>
      </div>
      <Tags tags={project.tags} />
      <div className="mt-auto">
        <Links project={project} />
      </div>
    </article>
  );
}

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article data-reveal className="box spotlight grid gap-6 p-4 md:grid-cols-[minmax(0,440px)_minmax(0,1fr)] md:p-5">
      <div className="relative aspect-[16/10] overflow-hidden border border-line bg-neutral-950">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.title}
            fill
            sizes="(min-width: 768px) 440px, 100vw"
            className="object-contain"
          />
        ) : (
          <div className="hatch absolute inset-0 flex flex-col items-center justify-center gap-5 text-brand">
            <Icon name={project.icon} className="size-14" />
            {project.icon === "music" ? (
              <div aria-hidden="true" className="flex h-10 items-end gap-1.5">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <span
                    key={i}
                    className="eq-bar w-1.5 bg-brand"
                    style={{ animationDelay: `${i * 0.13}s` }}
                  />
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-col justify-center gap-4">
        <p className="text-xs text-brand">[ Featured ]</p>
        <h2 className="font-space text-2xl font-bold tracking-tight sm:text-3xl">
          <Link
            href={`/projects/${project.slug}`}
            data-sfx="tap"
            className="transition-colors hover:text-brand"
          >
            {project.title}
          </Link>
        </h2>
        <p className="max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
          {project.description}
        </p>
        <Tags tags={project.tags} />
        <Links project={project} />
      </div>
    </article>
  );
}
