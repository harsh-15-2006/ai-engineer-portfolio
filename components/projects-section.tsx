import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink, Play } from "lucide-react";
import { projects } from "@/lib/portfolio-data";
import type { Project } from "@/lib/portfolio-types";
import { PosterRow } from "@/components/poster-row";
import { Reveal } from "@/components/motion";

// Poster backgrounds for projects without a screenshot. Pure CSS art, no stock or generated images.
const posterArt = [
  "radial-gradient(circle at 20% 20%, #ff3d47 0%, transparent 45%), linear-gradient(135deg, #5c0a0f, #141414 70%)",
  "radial-gradient(circle at 80% 30%, #f5a524 0%, transparent 40%), linear-gradient(135deg, #3b1d06, #141414 70%)",
  "radial-gradient(circle at 30% 80%, #2ea8ff 0%, transparent 45%), linear-gradient(135deg, #062a45, #141414 70%)",
  "radial-gradient(circle at 70% 70%, #9d4dff 0%, transparent 45%), linear-gradient(135deg, #24093f, #141414 70%)",
  "radial-gradient(circle at 25% 30%, #2fd47a 0%, transparent 45%), linear-gradient(135deg, #07361f, #141414 70%)",
];

function ProjectPoster({ project, index }: { project: Project; index: number }) {
  const shot = project.images?.[0];
  const short = project.title.split(" — ")[0];
  const subtitle = project.title.split(" — ")[1];
  return (
    <article role="listitem" className="group relative w-[78vw] max-w-[340px] shrink-0 sm:w-[340px]">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-video overflow-hidden rounded-md bg-[#141414] ring-1 ring-white/10 transition duration-300 group-hover:scale-[1.04] group-hover:ring-[#E50914] group-hover:shadow-[0_10px_40px_rgba(229,9,20,0.35)] focus-visible:scale-[1.04]"
        aria-label={`${project.title}: read the case study`}
      >
        {shot ? (
          <>
            <Image src={shot.src} alt="" fill sizes="340px" className="object-cover object-top transition duration-500 group-hover:scale-110" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          </>
        ) : (
          <div aria-hidden className="absolute inset-0 transition duration-500 group-hover:scale-110" style={{ background: posterArt[index % posterArt.length] }} />
        )}
        <span aria-hidden className="absolute left-3 top-2 text-lg font-black text-[#E50914]" style={{ fontFamily: "var(--font-space-grotesk)" }}>H</span>
        {project.badge ? (
          <span className="absolute right-0 top-3 rounded-l bg-[#E50914] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
            {project.badge}
          </span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70">{project.category.split(" · ")[0]}</p>
          <p className="mt-1 text-2xl font-black uppercase leading-none text-white drop-shadow" style={{ fontFamily: "var(--font-space-grotesk)" }}>
            {short}
          </p>
        </div>
        <span aria-hidden className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/90 opacity-0 transition group-hover:opacity-100">
          <Play className="h-6 w-6 fill-black text-black" />
        </span>
      </Link>

      <div className="mt-3 px-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-semibold text-[#46D369]">{project.status}</span>
          {project.context.map((c) => (
            <span key={c} className="rounded border border-white/30 px-1.5 text-white/75">{c}</span>
          ))}
        </div>
        {subtitle ? <p className="mt-2 text-sm font-semibold text-white">{subtitle}</p> : null}
        <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-white/70">{project.summary}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {project.repo ? (
            <a href={project.repo} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-white/20 px-2.5 py-1 text-white/85 hover:border-white hover:text-white">
              <Github className="h-4 w-4" aria-hidden /> Code<span className="sr-only"> for {project.title}</span>
            </a>
          ) : null}
          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-white/20 px-2.5 py-1 text-white/85 hover:border-white hover:text-white">
              <ExternalLink className="h-4 w-4" aria-hidden /> Live demo<span className="sr-only"> of {project.title}</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative -mt-16 bg-gradient-to-b from-transparent to-[#0B0B0B] pb-10 pt-4">
      <h2 id="projects-title" className="sr-only">Projects</h2>
      <Reveal>
        <PosterRow title="Featured projects" id="row-featured">
          {featured.map((p, i) => (
            <ProjectPoster key={p.slug} project={p} index={i} />
          ))}
        </PosterRow>
      </Reveal>
      {others.length ? (
        <Reveal>
          <PosterRow title="Also built" id="row-others">
            {others.map((p, i) => (
              <ProjectPoster key={p.slug} project={p} index={i + featured.length} />
            ))}
          </PosterRow>
        </Reveal>
      ) : null}
      <p className="px-4 text-sm text-white/60 sm:px-6 lg:px-10">
        Each poster opens a full case study: the problem, the architecture, my role and what is still unfinished.
      </p>
    </section>
  );
}
