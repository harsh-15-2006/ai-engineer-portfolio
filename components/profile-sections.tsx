import Link from "next/link";
import { FileText, ExternalLink, Award } from "lucide-react";
import { PosterRow } from "@/components/poster-row";
import { about, achievements, education, experience, profile, skills } from "@/lib/portfolio-data";
import { ConfirmNote, SectionHeading } from "@/components/section-heading";
import { Reveal, SpotlightCard, Stagger, StaggerItem } from "@/components/motion";

const shell = "max-w-[1400px] px-4 sm:px-6 lg:px-10";
const card = "card-glow rounded-md border border-white/10 bg-[#141414] p-6";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24">
      <div className={shell}>
        <SectionHeading id="about-title" eyebrow="01 · About" title="About me" />
        <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <div className="space-y-5 text-lg leading-relaxed text-[#C5CAD3]">
            {about.paragraphs.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="h-fit">
          <dl className={`${card} space-y-4`}>
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs uppercase tracking-wider text-[#6B7280]">{f.label}</dt>
                <dd className="text-[#F0F4FF]">{f.value}</dd>
              </div>
            ))}
          </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24">
      <div className={shell}>
        <SectionHeading id="experience-title" eyebrow="03 · Experience" title="Experience" />
        <Stagger as="ol" className="relative space-y-8 border-l border-[#E50914]/20 pl-6 sm:pl-10">
          {experience.map((e) => (
            <StaggerItem as="li" key={e.organization} className={`${card} relative`}>
              <span aria-hidden className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-[#E50914] shadow-[0_0_12px_#E50914] sm:-left-[47px]" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-[#F0F4FF]">
                  {e.designation} · {e.organization}
                </h3>
                <p className="font-mono text-sm text-[#FF4D57]">{e.period}</p>
              </div>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                {e.location} · {e.duration}
              </p>
              <p className="mt-4 text-[#C5CAD3]">{e.summary}</p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[#C5CAD3] marker:text-[#FF4D57]">
                {e.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              {e.workCompleted.length ? (
                <p className="mt-4 text-sm text-[#9CA3AF]">
                  <span className="text-[#F0F4FF]">Delivered: </span>
                  {e.workCompleted.join(" · ")}
                </p>
              ) : null}
              {e.tools.length ? (
                <p className="mt-2 text-sm text-[#9CA3AF]">
                  <span className="text-[#F0F4FF]">Tools: </span>
                  {e.tools.join(", ")}
                </p>
              ) : null}
              <p className="mt-2 text-sm text-[#9CA3AF]">
                <span className="text-[#F0F4FF]">Skills developed: </span>
                {e.skills.join(", ")}
              </p>
              {e.needsConfirmation?.map((n) => <ConfirmNote key={n}>{n}</ConfirmNote>)}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-[#141414] py-24">
      <div className={shell}>
        <SectionHeading
          id="skills-title"
          eyebrow="04 · Skills"
          title="Skill universe"
          intro="Levels are my own assessment. Where a skill was used in a project, the project is named."
        />
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g) => (
            <StaggerItem key={g.title}>
            <SpotlightCard>
            <div className={`${card} h-full`}>
              <h3 className="font-semibold text-[#F0F4FF]">{g.title}</h3>
              <ul className="mt-4 space-y-3">
                {g.items.map((s) => (
                  <li key={s.name}>
                    <span className="text-[#F0F4FF]">{s.name}</span>
                    {s.level ? <span className="ml-2 text-xs text-[#FF4D57]">{s.level}</span> : null}
                    {s.evidence ? <span className="block text-xs text-[#6B7280]">{s.evidence}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
            </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function AchievementsSection() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="py-16">
      <div className="px-4 sm:px-6 lg:px-10">
        <SectionHeading id="achievements-title" eyebrow="Awards" title="Recognition" />
      </div>
      <PosterRow title="Awards and recognition" id="row-awards">
        {achievements.map((a) => (
          <article
            role="listitem"
            key={a.title}
            className="group relative flex w-[78vw] max-w-[320px] shrink-0 flex-col overflow-hidden rounded-md border border-white/10 bg-gradient-to-br from-[#2a0a0c] via-[#141414] to-[#141414] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#E50914] hover:shadow-[0_10px_40px_rgba(229,9,20,0.3)] sm:w-[320px]"
          >
            <Award className="h-7 w-7 text-[#FBBF24] transition group-hover:scale-110" aria-hidden />
            <p className="mt-3 text-lg font-black uppercase leading-tight text-white" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              {a.award}
            </p>
            <h3 className="mt-1 text-sm font-semibold text-white/85">{a.title}</h3>
            {a.date ? <p className="mt-1 text-xs text-white/55">{a.date}</p> : null}
            <p className="mt-3 text-sm leading-relaxed text-white/70">{a.description}</p>
            <div className="mt-auto flex flex-wrap gap-4 pt-4 text-sm">
              {a.project ? (
                <Link href={`/projects/${a.project.slug}`} className="text-[#FF4D57] hover:underline">
                  {a.project.title} case study →
                </Link>
              ) : null}
              {a.evidence ? (
                <a href={a.evidence.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#FF4D57] hover:underline">
                  {a.evidence.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
            </div>
            {a.needsConfirmation ? <ConfirmNote>{a.needsConfirmation}</ConfirmNote> : null}
          </article>
        ))}
      </PosterRow>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="bg-[#141414] py-24">
      <div className={shell}>
        <SectionHeading id="education-title" eyebrow="06 · Education" title="Education" />
        <Reveal>
        <div className={card}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold text-[#F0F4FF]">{education.degree}</h3>
            <p className="font-mono text-sm text-[#FF4D57]">{education.period}</p>
          </div>
          <p className="mt-1 text-[#C5CAD3]">{education.institution}</p>
          <p className="mt-1 text-[#C5CAD3]">{education.grade}</p>
          <p className="mt-4 text-sm text-[#9CA3AF]">
            <span className="text-[#F0F4FF]">Relevant coursework: </span>
            {education.coursework.join(", ")}
          </p>
          <p className="mt-4 border-t border-white/5 pt-4 text-sm text-[#9CA3AF]">{education.school}</p>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ResumeSection() {
  if (!profile.resume) return null;
  return (
    <section id="resume" aria-labelledby="resume-title" className="py-24">
      <div className={shell}>
        <SectionHeading id="resume-title" eyebrow="07 · Resume" title="Resume" />
        <div className={`${card} flex flex-wrap items-center justify-between gap-4`}>
          <div>
            <p className="text-[#F0F4FF]">{profile.resume.label}</p>
            <p className="text-sm text-[#9CA3AF]">Updated {profile.resume.updated}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={profile.resume.href} target="_blank" rel="noopener noreferrer"
              className="rounded-lg border border-white/15 px-4 py-2 text-sm text-[#F0F4FF] hover:border-[#E50914] hover:text-[#FF4D57]">
              View
            </a>
            <a href={profile.resume.href} download
              className="inline-flex items-center gap-2 rounded-lg bg-[#E50914] px-4 py-2 text-sm font-semibold text-white hover:bg-[#F6121D]">
              <FileText className="h-4 w-4" aria-hidden /> Download PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
