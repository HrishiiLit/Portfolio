import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ExternalLink from "@/components/ui/ExternalLink";
import PreviewImage from "@/components/ui/PreviewImage";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import { getProject, projects } from "@/data/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    notFound();
    return null;
  }

  return (
    <Section id={`project-${project.slug}`} className="border-b border-hairline">
      <div className="space-y-8">
        <div>
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors duration-150 hover:text-ink"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:-translate-x-1"
            >
              ←
            </span>
            <span>Back to projects</span>
          </Link>
        </div>

        <SectionHead
          index="Case Study /"
          eyebrow={project.category}
          title={project.name}
          description={project.summary}
          tone="paper"
        />

        <div className="flex flex-wrap items-center gap-2 border-y border-hairline py-4">
          <Badge tone={project.status?.tone === "live" ? "live" : "neutral"}>
            {project.status?.label}
          </Badge>
          {project.stack?.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {project.ownership && (
            <span className="font-mono text-xs text-muted sm:ml-auto">
              {project.ownership}
            </span>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Left: Project Narrative */}
          <div className="space-y-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                The Problem
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink">
                {project.problem}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                Target Users
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink">
                {project.users}
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                Key Features
              </h3>
              <ul className="mt-3 space-y-2 border-t border-hairline pt-3 text-sm sm:text-base">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-body">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                Role &amp; Contribution
              </h3>
              <p className="mt-2 text-base leading-relaxed text-body">
                {project.role}
              </p>
            </div>

            {project.decisions && project.decisions.length > 0 && (
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  Key Technical Decisions
                </h3>
                <dl className="mt-3 space-y-4 border-t border-hairline pt-3">
                  {project.decisions.map((d) => (
                    <div key={d.title} className="text-sm sm:text-base">
                      <dt className="font-medium text-ink">
                        {d.title}
                      </dt>
                      <dd className="mt-1 text-muted">
                        {d.body}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 border-t border-hairline pt-6">
              <Button href={project.repo} variant="secondary" size="sm">
                Repository
              </Button>
              {project.demo && (
                <Button href={project.demo} variant="primary" size="sm">
                  Live Demo
                </Button>
              )}
            </div>
          </div>

          {/* Right: Preview & Meta */}
          <div className="space-y-6">
            <div className="overflow-hidden border border-hairline bg-surface shadow-lg">
              <PreviewImage
                src={project.preview?.src}
                alt={project.preview?.alt}
                width={880}
                height={495}
                priority
                className={
                  project.preview?.isDiagram
                    ? "aspect-[16/9] bg-paper object-contain p-4"
                    : "aspect-[16/9]"
                }
              />
            </div>
            {project.statusNote && (
              <div className="border border-hairline bg-surface/50 p-4 font-mono text-xs leading-relaxed text-muted">
                <span className="font-semibold text-accent-text">Status: </span>
                {project.statusNote}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
