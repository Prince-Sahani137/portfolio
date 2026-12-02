import { BracketHeading } from "@/components/bracket-heading";
import { CountUp } from "@/components/count-up";
import { FeaturedProject, ProjectCard } from "@/components/project-card";
import { ContactCta } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { projects, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects",
  path: "/projects",
  description: `Things ${site.name} has built and shipped: ${projects
    .map((p) => p.title)
    .join(", ")}.`,
});

export default function ProjectsPage() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);

  return (
    <main className="flex flex-col gap-6">
      <p className="text-xs text-brand">
        root@{site.host}:~$ <span className="text-foreground">explore/projects</span>
        <span className="cursor-block" aria-hidden="true" />
      </p>

      <BracketHeading
        as="h1"
        title="Projects"
        subtitle="Some of the things I've built."
        right={
          <span className="text-muted-foreground">
            Total Projects: <CountUp to={projects.length} />
          </span>
        }
      />

      {featured ? <FeaturedProject project={featured} /> : null}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <ContactCta />
    </main>
  );
}
