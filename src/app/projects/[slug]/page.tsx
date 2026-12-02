import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BracketHeading } from "@/components/bracket-heading";
import { Icon, StackIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { ContactCta, btn } from "@/components/sections";
import { pageMetadata, projectJsonLd } from "@/lib/seo";
import { projects, site, stack } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata({
    title: project.title,
    path: `/projects/${project.slug}`,
    description: `${project.tagline} ${project.description}`.slice(0, 300),
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const overview = project.overview?.length ? project.overview : [project.description];

  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10">
        <p className="text-xs text-brand">
          root@{site.host}:~$ <span className="text-foreground">cat projects/{project.slug}</span>
          <span className="cursor-block" aria-hidden="true" />
        </p>

        <section className="box flex flex-col gap-5 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-start gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center border border-brand bg-brand/10 text-brand">
                <Icon name={project.icon} className="size-6" />
              </span>
              <div className="min-w-0">
                <h1 className="font-space text-2xl font-bold tracking-tight sm:text-3xl">
                  [ {project.title} ]
                </h1>
                <p className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {project.subtitle}
                  {project.status ? <span className="text-brand"> · {project.status}</span> : null}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-sfx="tap"
                  data-sfx-hover="tick"
                  className={btn}
                >
                  [ {link.label} <Icon name="arrow-up-right" className="size-3" /> ]
                </a>
              ))}
            </div>
          </div>
          <p className="max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li key={tag} className="border border-line-strong px-2 py-0.5 text-[11px]">
                {tag}
              </li>
            ))}
          </ul>
        </section>

        {project.image ? (
          <div className="relative overflow-hidden border border-line-strong bg-neutral-950">
            <div aria-hidden="true" className="hatch absolute inset-0 opacity-40" />
            <div className="relative flex items-center justify-center p-4 sm:p-8">
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.title}
                width={1514}
                height={924}
                sizes="(min-width: 1024px) 900px, 100vw"
                className="h-auto max-h-[520px] w-auto max-w-full object-contain"
                loading="eager"
              />
            </div>
          </div>
        ) : null}

        <section data-reveal className="flex flex-col gap-4">
          <BracketHeading title="Overview" />
          <div className="flex max-w-3xl flex-col gap-3 text-[13px] leading-relaxed text-muted-foreground">
            {overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {project.features?.length ? (
          <section data-reveal className="flex flex-col gap-4">
            <BracketHeading title="Features" subtitle={`What ${project.title} does.`} />
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature.title} className="box-soft lift flex flex-col gap-1.5 p-4">
                  <h3 className="flex items-center gap-2 text-xs font-bold">
                    <span aria-hidden="true" className="size-1.5 bg-brand" />
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{feature.text}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.howItWorks?.length ? (
          <section data-reveal className="flex flex-col gap-4">
            <BracketHeading title="How it works" />
            <ol className="flex flex-col gap-2">
              {project.howItWorks.map((step, i) => (
                <li key={step} className="box-soft flex gap-4 p-3 text-xs leading-relaxed">
                  <span className="shrink-0 font-bold text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {project.gallery?.length ? (
          <section data-reveal className="flex flex-col gap-4">
            <BracketHeading title="Screenshots" />
            <div className="grid gap-4 sm:grid-cols-2">
              {project.gallery.map((shot) => (
                <figure key={shot.src} className="box spotlight flex flex-col gap-2 p-1.5">
                  <div className="relative aspect-[1514/924] w-full overflow-hidden bg-neutral-950">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(min-width: 640px) 480px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {shot.caption ? (
                    <figcaption className="border-t border-line px-1 pb-1 pt-1.5 text-[11px] text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {project.quickStart?.length ? (
          <section data-reveal className="flex flex-col gap-4">
            <BracketHeading title="Quick start" />
            <div className="flex flex-col gap-4">
              {project.quickStart.map((block) => (
                <div key={block.title} className="flex flex-col gap-1.5">
                  <p className="text-xs text-brand">$ {block.title.toLowerCase()}</p>
                  <pre className="box-soft overflow-x-auto bg-background/60 p-4 text-[11.5px] leading-relaxed">
                    <code>{block.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {project.specs?.length ? (
          <section data-reveal className="flex flex-col gap-4">
            <BracketHeading title="At a glance" />
            <dl className="box divide-y divide-line text-xs">
              {project.specs.map((spec) => (
                <div key={spec.label} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[160px_1fr]">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        {project.principles?.length ? (
          <section data-reveal className="flex flex-col gap-4">
            <BracketHeading title="Principles" />
            <ol className="flex flex-col gap-2 text-xs leading-relaxed text-muted-foreground">
              {project.principles.map((line, i) => (
                <li key={line} className="flex gap-3">
                  <span className="font-bold text-brand">{i + 1}.</span>
                  {line}
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section data-reveal className="flex flex-col gap-4">
          <BracketHeading title="Stack" />
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => {
              const icon = stack.items.find((i) => i.name.toLowerCase() === tag.toLowerCase())?.icon;
              return (
                <li
                  key={tag}
                  className="flex h-8 items-center gap-2 border border-line-strong px-2.5 text-[11px]"
                >
                  {icon ? <StackIcon slug={icon} name={tag} className="size-3.5" /> : null}
                  {tag}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
          <Link
            href="/projects"
            data-sfx="tap"
            data-sfx-hover="tick"
            className="inline-flex items-center gap-2 transition-colors hover:text-brand"
          >
            <Icon name="arrow-right" className="size-3.5 rotate-180" /> All projects
          </Link>
          {next && next.slug !== project.slug ? (
            <Link
              href={`/projects/${next.slug}`}
              data-sfx="tap"
              data-sfx-hover="tick"
              className="inline-flex items-center gap-2 transition-colors hover:text-brand"
            >
              Next: {next.title} <Icon name="arrow-right" className="size-3.5" />
            </Link>
          ) : null}
        </div>

        <ContactCta />
      </main>
    </>
  );
}
