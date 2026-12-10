import { Reveal } from "@/components/motion";

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
};

/** Shared heading for every home-page section. `id` is used by aria-labelledby on the section. */
export function SectionHeading({ id, eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-3xl">
    <header>
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#FF4D57]">
        <span aria-hidden className="h-5 w-1.5 rounded-sm bg-[#E50914]" />
        {eyebrow.replace(/^\d+\s·\s/, "")}
      </p>
      <h2
        id={id}
        className="mt-2 text-4xl font-black uppercase text-white sm:text-5xl"
        style={{ fontFamily: "var(--font-space-grotesk)" }}
      >
        {title}
      </h2>
      {intro ? <p className="mt-3 text-white/70 leading-relaxed">{intro}</p> : null}
    </header>
    </Reveal>
  );
}

/**
 * Note for anything Harshini still has to confirm.
 * Shown only in local development (`npm run dev`), never on the deployed site,
 * so recruiters never see unfinished notes and unverified claims are simply absent.
 */
export function ConfirmNote({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <p className="mt-3 rounded-lg border border-dashed border-[#F59E0B]/50 bg-[#F59E0B]/5 px-3 py-2 text-xs text-[#FBBF24]">
      <span className="font-semibold">To confirm: </span>
      {children}
    </p>
  );
}
