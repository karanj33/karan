import {
  ArrowUpRight,
  BarChart3,
  Database,
  Leaf,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionIntro } from "@/components/SectionIntro";
import { buildProject, projects, type Project } from "@/data/portfolio";
import { cn } from "@/utils/cn";

const projectIcons: Record<string, LucideIcon> = {
  telco: Database,
  "retail-margin": BarChart3,
  rfm: Users,
  "kisan-sahayak": Leaf,
};

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-auto flex flex-wrap gap-3 pt-7">
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title} on GitHub`}
        className="btn btn-primary group/link px-5 py-3 text-[13.5px]"
      >
        View on GitHub
        <ArrowUpRight
          className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const Icon = projectIcons[project.id] ?? BarChart3;
  return (
    <Reveal className={cn(wide && "lg:col-span-2")}>
      <article className="card-lift group relative h-full overflow-hidden rounded-[32px] border border-violet/12 bg-ivory p-6 md:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 size-60 rounded-full bg-[radial-gradient(circle_at_center,rgba(138,99,255,0.22),transparent_65%)] opacity-70 transition-opacity group-hover:opacity-100"
        />
        <div
          className={cn(
            "relative flex h-full flex-col",
            wide && "md:grid md:grid-cols-2 md:gap-x-12",
          )}
        >
          <div>
            <div className="flex items-center gap-3">
              <span
                className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet to-violet-2 text-white shadow-[0_14px_28px_-12px_rgba(91,52,232,0.85)] transition-transform duration-500 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-105"
                aria-hidden="true"
              >
                <Icon className="size-5" />
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-violet">
                {project.kicker}
              </p>
            </div>
            <h3 className="mt-6 font-display text-[clamp(1.7rem,3vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.025em] text-ink">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-2 font-display text-[1.1rem] italic leading-snug text-violet md:text-[1.3rem]">
                {project.subtitle}
              </p>
            )}
            <p
              className={cn(
                "text-[14.5px] leading-[1.75] text-muted",
                project.subtitle ? "mt-3" : "mt-4",
              )}
            >
              {project.summary}
            </p>
          </div>
          <ul
            className={cn(
              "mt-6 space-y-3 border-t border-violet/10 pt-5",
              wide &&
                "md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:self-center md:border-l md:border-t-0 md:pl-9 md:pt-0",
            )}
          >
            {project.findings.map((finding) => (
              <li
                key={finding}
                className="flex items-start gap-3 text-sm leading-[1.7] text-ink/80"
              >
                <span
                  aria-hidden="true"
                  className="mt-[8px] size-1.5 shrink-0 rounded-full bg-violet-2 shadow-[0_0_9px_rgba(124,77,255,0.6)]"
                />
                {finding}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  const allProjects = [...projects, buildProject];

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative overflow-hidden bg-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="float-slower absolute -left-40 top-1/4 size-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(240,166,255,0.2),transparent_66%)]" />
        <div className="float-slow absolute -right-40 bottom-1/4 size-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(124,77,255,0.2),transparent_66%)]" />
      </div>
      <div className="shell relative py-20 md:py-24 lg:py-28">
        <SectionIntro
          kicker="Selected work"
          title={<span id="projects-title">Featured Projects</span>}
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {allProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              wide={index === 0 || index === allProjects.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
