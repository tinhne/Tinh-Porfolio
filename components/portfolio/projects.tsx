import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { archive, projects, type Project } from "@/lib/content";
import { clips } from "@/lib/clips";
import { archiveLine, projectLine } from "@/lib/home-copy";
import { cn } from "@/lib/utils";
import { ClipCard, ClipLink } from "./clip";
import { Reveal } from "./reveal";
import { ParallaxImage } from "./parallax-image";
import { ExternalLink, RegMarks, Tag } from "./primitives";
import { SectionHeader } from "./section-header";

export function ProjectStatus({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2">
      {status === "Live demo" ? (
        <span className="pulse-dot size-1.5 rounded-full bg-pulse" />
      ) : (
        <span className="size-1.5 border border-ink-4" />
      )}
      {status}
    </span>
  );
}

/** Links worth a click from the home page: demos first, then the main repository. */
function homeLinks(project: Project) {
  return project.links
    .filter((l) => l.kind !== "github" || l.label === "GitHub" || l.label === "API source")
    .slice(0, 2);
}

function FeaturedProject({ project, flip }: { project: Project; flip: boolean }) {
  const href = `/work/${project.slug}`;
  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8"
    >
      <Reveal className={cn("lg:col-span-7", flip && "lg:order-2")}>
        {clips[project.slug] ? (
          <ClipLink slug={project.slug} href={href} label={`Read the ${project.title} case study`} />
        ) : (
          <Link
            href={href}
            className="group relative block border border-rule bg-panel"
            aria-label={`Read the ${project.title} case study`}
            data-cursor="View"
          >
            <RegMarks />
            <div className="relative aspect-[16/10] overflow-hidden">
              <ParallaxImage shot={project.image} sizes="(min-width: 1024px) 760px, 100vw" />
            </div>
          </Link>
        )}
      </Reveal>

      <Reveal
        delay={0.08}
        className={cn("lg:col-span-5", flip ? "lg:order-1 lg:pr-10" : "lg:pl-6")}
      >
        <div className="label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-brand">P—{project.index}</span>
          <span>{project.year}</span>
          <span aria-hidden className="text-ink-4">/</span>
          <ProjectStatus status={project.status} />
        </div>
        <h3
          id={`project-${project.slug}`}
          className="mt-4 text-[2rem] font-medium leading-[1.05] tracking-[-0.035em] text-ink md:text-[2.75rem]"
        >
          <Link href={href} className="link-draw">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-pretty text-xl leading-snug tracking-[-0.01em] text-ink">
          {project.tagline}
        </p>
        <p className="mt-5 max-w-[56ch] text-pretty text-[15px] leading-relaxed text-ink-3">
          {project.role}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[16px]">
          <Link
            href={href}
            className="group inline-flex h-11 items-center gap-2 rounded-[2px] bg-ink px-4 font-medium text-canvas transition-colors hover:bg-brand hover:text-on-brand"
          >
            View case study
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          {homeLinks(project).map((l) => (
            <ExternalLink key={l.href} href={l.href}>
              {l.kind === "github" ? "GitHub" : l.label}
            </ExternalLink>
          ))}
        </div>
      </Reveal>
    </article>
  );
}

/** Compact entry: the whole card opens the case study. */
function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className="group relative flex flex-col border border-rule bg-panel/40 transition-colors duration-300 hover:border-rule-strong hover:bg-panel"
    >
      {clips[project.slug] ? (
        <ClipCard slug={project.slug} title={project.title} />
      ) : (
        <div className="relative aspect-video overflow-hidden border-b border-rule bg-panel">
          <Image
            src={project.image.src}
            alt=""
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            className="shot h-full w-full object-cover object-left-top group-hover:scale-[1.025]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="label flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-brand">P—{project.index}</span>
          <ProjectStatus status={project.status} />
        </p>
        <h4 className="mt-3 text-[1.375rem] font-medium leading-tight tracking-[-0.025em] text-ink">
          <Link
            href={`/work/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[1.5px] focus-visible:after:outline-brand"
          >
            {project.title}
          </Link>
        </h4>
        <p className="mt-2.5 text-pretty text-[16px] leading-relaxed text-ink-2">
          {projectLine[project.slug] ?? project.tagline}
        </p>
        {/* Solo work is the default here; on team projects, say which part was mine. */}
        {project.role.startsWith("Team") && (
          <p className="mt-3 text-pretty text-[15px] leading-relaxed text-ink-3">{project.role}</p>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[15px] font-medium text-ink-2 transition-colors group-hover:text-ink">
          Case study
          <ArrowRight
            aria-hidden
            className="size-4 text-ink-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 group-hover:text-brand"
          />
        </span>
      </div>
    </Reveal>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 md:py-28">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="03"
          label="Projects"
          title="Selected work."
          muted="Explained end to end."
        />

        <div className="mt-12 space-y-20 md:mt-16 md:space-y-28">
          {featured.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-20 md:mt-28">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-medium tracking-tight text-ink md:text-2xl">
                More case studies
              </h3>
              <span className="label hidden sm:block">Driving data, backend, Android</span>
            </div>
          </Reveal>
          <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {more.map((project, i) => (
              <ProjectCard key={project.slug} project={project} delay={(i % 3) * 0.06} />
            ))}
          </ul>
        </div>

        <div className="mt-20 md:mt-28">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-4">
              <h3 className="text-xl font-medium tracking-tight text-ink md:text-2xl">Archive</h3>
              <span className="label">Earlier builds, smaller scope</span>
            </div>
          </Reveal>
          <ul>
            {archive.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.04}
                className="group grid grid-cols-1 gap-2 border-b border-rule py-5 md:py-6 transition-colors hover:bg-panel/40 md:grid-cols-12 md:gap-6 md:px-3"
              >
                <span className="font-mono text-[13px] text-ink-4 md:col-span-1 md:pt-1">
                  {item.year}
                </span>
                <div className="md:col-span-6">
                  <p className="text-[18px] font-medium tracking-tight text-ink">{item.title}</p>
                  <p className="mt-1.5 text-pretty text-[16px] leading-relaxed text-ink-3">{archiveLine[item.title] ?? item.description}</p>
                </div>
                <div className="hidden flex-wrap content-start gap-1.5 md:col-span-3 md:flex md:pt-1">
                  {item.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] md:col-span-2 md:justify-end md:pt-0.5">
                  {item.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href}>
                      {l.label}
                    </ExternalLink>
                  ))}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
