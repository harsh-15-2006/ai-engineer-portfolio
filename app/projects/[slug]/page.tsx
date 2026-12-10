import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { ogImage, projects, profile } from "@/lib/portfolio-data";
import { ConfirmNote } from "@/components/section-heading";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} — case study | ${profile.name}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title, description: project.summary, url: `/projects/${project.slug}`, images: [ogImage] },
  };
}

function Block({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-[#F0F4FF]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
        {title}
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[#C5CAD3] leading-relaxed marker:text-[#FF4D57]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main id="main" className="min-h-screen bg-[#0B0B0B] px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[#9CA3AF] hover:text-[#FF4D57]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> All projects
        </Link>

        <header className="mt-8">
          <p className="font-mono text-sm text-[#FF4D57]">{project.category}</p>
          <h1
            className="mt-2 text-4xl font-bold text-[#F0F4FF] sm:text-5xl"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {project.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-[#46D369]/30 px-3 py-1 text-[#46D369]">{project.status}</span>
            {project.context.map((c) => (
              <span key={c} className="rounded-full border border-white/15 px-3 py-1 text-[#C5CAD3]">{c}</span>
            ))}
            {project.when ? (
              <span className="rounded-full border border-white/15 px-3 py-1 text-[#C5CAD3]">{project.when}</span>
            ) : null}
          </div>
          {project.recognition ? (
            <p className="mt-4 text-[#FBBF24]">Recognition: {project.recognition}</p>
          ) : null}
          <p className="mt-6 text-lg leading-relaxed text-[#C5CAD3]">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repo ? (
              <a href={project.repo} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm text-[#F0F4FF] hover:border-[#E50914] hover:text-[#FF4D57]">
                <Github className="h-4 w-4" aria-hidden /> Source code
              </a>
            ) : null}
            {project.demo ? (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm text-[#F0F4FF] hover:border-[#E50914] hover:text-[#FF4D57]">
                <ExternalLink className="h-4 w-4" aria-hidden /> Live demo
              </a>
            ) : null}
          </div>
          {project.demo?.includes("onrender.com") ? (
            <p className="mt-2 text-xs text-[#6B7280]">The demo runs on a free server and may take up to a minute to wake up.</p>
          ) : null}
        </header>

        {project.images?.length ? (
          <div className="mt-10 grid gap-4">
            {project.images.map((img) => (
              <figure key={img.src} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                <Image src={img.src} alt={img.alt} width={1400} height={800} sizes="(min-width: 768px) 768px, 100vw"
                  className="h-auto w-full" />
                <figcaption className="px-4 py-2 text-xs text-[#9CA3AF]">{img.alt}</figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        <section className="mt-12">
          <h2 className="text-xl font-semibold text-[#F0F4FF]" style={{ fontFamily: "var(--font-space-grotesk)" }}>Problem</h2>
          <p className="mt-3 leading-relaxed text-[#C5CAD3]">{project.problem}</p>
        </section>
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-[#F0F4FF]" style={{ fontFamily: "var(--font-space-grotesk)" }}>Objective</h2>
          <p className="mt-3 leading-relaxed text-[#C5CAD3]">{project.objective}</p>
        </section>

        <Block title="My role" items={project.role} />
        <Block title="Architecture" items={project.architecture} />
        <Block title="Implementation" items={project.implementation} />

        {project.technologies.length ? (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-[#F0F4FF]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Technologies and how they were used
            </h2>
            <dl className="mt-3 divide-y divide-white/5 rounded-xl border border-white/5">
              {project.technologies.map((t) => (
                <div key={t.name} className="grid gap-1 p-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-mono text-sm text-[#FF4D57]">{t.name}</dt>
                  <dd className="text-sm text-[#C5CAD3]">{t.usage}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <Block title="Engineering decisions" items={project.decisions} />

        {project.challenges.length ? (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-[#F0F4FF]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Challenges and solutions
            </h2>
            <ul className="mt-3 space-y-4">
              {project.challenges.map((c) => (
                <li key={c.challenge} className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                  <p className="font-medium text-[#F0F4FF]">{c.challenge}</p>
                  <p className="mt-1 text-sm text-[#C5CAD3]">{c.solution}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <Block title="Outcome" items={project.outcomes} />
        <Block title="Not implemented yet" items={project.notYetImplemented ?? []} />
        <Block title="What I learned" items={project.learned} />
        <Block title="Future improvements" items={project.future} />

        {project.needsConfirmation?.length ? (
          <div className="mt-10">
            {project.needsConfirmation.map((n) => (
              <ConfirmNote key={n}>{n}</ConfirmNote>
            ))}
          </div>
        ) : null}
      </article>
    </main>
  );
}
