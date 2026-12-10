import { profile } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0B0B0B]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm text-[#9CA3AF] sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <ul className="flex gap-6">
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-[#FF4D57]">Email</a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4D57]">GitHub</a>
          </li>
          {profile.linkedin ? (
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4D57]">LinkedIn</a>
            </li>
          ) : null}
        </ul>
      </div>
    </footer>
  );
}
