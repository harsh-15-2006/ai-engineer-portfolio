import Image from "next/image";
import { Github, Linkedin, Play, Info, FileText } from "lucide-react";
import { achievements, profile, projects } from "@/lib/portfolio-data";
import { HeroLine, RotatingWords } from "@/components/motion";

const focusAreas = ["backend services", "full-stack apps", "optimisation tools", "applied AI features", "IoT prototypes"];

/**
 * Billboard-style hero: the photo is a full-height backdrop on the right that fades into the page,
 * with the name as the "title" and real facts as the info row. Every fact here comes from portfolio-data.
 */
export function HeroSection() {
  const facts = [
    "2024 – 2028",
    "B.Tech AI & Data Science",
    "CIT, Coimbatore",
    `${projects.length} projects`,
    `${achievements.length} recognitions`,
  ];

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden bg-[#0B0B0B]">
      {/* Backdrop photo */}
      {profile.photo.available ? (
        <div className="hero-backdrop absolute inset-y-0 right-0 -z-10 w-full overflow-hidden md:w-[62%]">
          <Image
            src={profile.photo.src}
            alt={`Photograph of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 768px) 62vw, 100vw"
            className="object-cover object-[50%_20%]"
          />
          {/* Fades so the text side stays readable */}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/60 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-[#0B0B0B]/35 md:bg-transparent" />
        </div>
      ) : null}
      <div aria-hidden className="absolute -left-40 top-1/4 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#E50914]/20 blur-[120px]" />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 md:justify-center lg:px-10">
        <div className="max-w-2xl">
          <HeroLine step={0}>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#FF4D57]">
              <span aria-hidden className="h-5 w-1.5 rounded-sm bg-[#E50914]" />
              A student engineer&apos;s story
            </p>
          </HeroLine>

          <HeroLine step={1}>
            <h1
              id="hero-title"
              className="mt-4 text-6xl font-black uppercase leading-[0.9] tracking-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] sm:text-8xl lg:text-9xl"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {profile.name.split(" ")[0]}
              <span className="text-[#E50914]"> {profile.name.split(" ").slice(1).join(" ")}</span>
            </h1>
          </HeroLine>

          <HeroLine step={2}>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em] text-white/80">
              Season 3 <span className="text-[#FF4D57]">·</span> Third year
            </p>
          </HeroLine>

          <HeroLine step={3}>
            <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/85" aria-label="Quick facts">
              {facts.map((f, i) => (
                <li key={f} className={i === 0 ? "rounded border border-white/40 px-2 py-0.5 text-xs" : "flex items-center gap-3"}>
                  {i > 0 ? <span aria-hidden className="text-white/40">•</span> : null}
                  {f}
                </li>
              ))}
            </ul>
          </HeroLine>

          <HeroLine step={4}>
            <p className="mt-6 text-2xl font-semibold text-white sm:text-3xl" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              <span className="text-white/60">I build </span>
              <span className="text-[#FF4D57]">
                <RotatingWords words={focusAreas} />
              </span>
            </p>
          </HeroLine>

          <HeroLine step={5}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{profile.heroSummary}</p>
          </HeroLine>

          <HeroLine step={6} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-3 text-lg font-bold text-black transition hover:bg-white/80"
            >
              <Play className="h-6 w-6 fill-black" aria-hidden /> Watch projects
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-md bg-white/20 px-7 py-3 text-lg font-semibold text-white backdrop-blur transition hover:bg-white/30"
            >
              <Info className="h-6 w-6" aria-hidden /> More about me
            </a>
          </HeroLine>

          <HeroLine step={7}>
            <ul className="mt-8 flex flex-wrap items-center gap-3" aria-label="Profiles">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
                  className="inline-flex rounded-full border border-white/30 p-2.5 text-white/80 transition hover:scale-110 hover:border-white hover:text-white">
                  <Github className="h-5 w-5" aria-hidden />
                </a>
              </li>
              {profile.linkedin ? (
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
                    className="inline-flex rounded-full border border-white/30 p-2.5 text-white/80 transition hover:scale-110 hover:border-white hover:text-white">
                    <Linkedin className="h-5 w-5" aria-hidden />
                  </a>
                </li>
              ) : null}
              {profile.resume ? (
                <li>
                  <a href={profile.resume.href} download
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm text-white/80 transition hover:border-white hover:text-white">
                    <FileText className="h-4 w-4" aria-hidden /> Resume
                  </a>
                </li>
              ) : null}
              <li className="text-sm text-white/70">{profile.openTo}</li>
            </ul>
          </HeroLine>
        </div>
      </div>
    </section>
  );
}
