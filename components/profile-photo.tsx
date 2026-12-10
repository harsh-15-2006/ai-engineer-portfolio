import Image from "next/image";
import { profile } from "@/lib/portfolio-data";

/**
 * Harshini's real photograph, served from public/images/harshini-profile.jpg.
 * Until that file exists, `profile.photo.available` is false and a plain initials
 * placeholder is shown instead. It is never replaced with a generated or stock image.
 * To add the photo: put the JPG at public/images/harshini-profile.jpg and set
 * photo.available to true in lib/portfolio-data.ts.
 */
export function ProfilePhoto({ className = "" }: { className?: string }) {
  if (profile.photo.available) {
    return (
      <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#141414] ${className}`}>
        <Image
          src={profile.photo.src}
          alt={`Photograph of ${profile.name}`}
          fill
          priority
          sizes="(min-width: 1024px) 320px, 70vw"
          className="object-cover object-[50%_25%]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[4/5] flex-col items-center justify-center rounded-2xl bg-[#141414] bg-[radial-gradient(circle_at_30%_20%,rgba(229, 9, 20,0.18),transparent_60%),radial-gradient(circle_at_80%_90%,rgba(178, 7, 16,0.18),transparent_55%)] ${className}`}
      role="img"
      aria-label={`Placeholder for ${profile.name}'s photograph`}
    >
      <span
        className="text-6xl font-bold tracking-wider text-[#F0F4FF]/80"
        style={{ fontFamily: "var(--font-space-grotesk)" }}
        aria-hidden
      >
        HA
      </span>
      {process.env.NODE_ENV !== "production" ? (
        <span className="mt-4 px-4 text-center text-xs text-[#FBBF24]">
          Placeholder — add public/images/harshini-profile.jpg
        </span>
      ) : null}
    </div>
  );
}
