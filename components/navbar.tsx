"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

// Absolute "/#..." links so the menu also works from project detail pages.
export const navLinks = [
  { name: "Projects", href: "/#projects" },
  { name: "Journey", href: "/#journey" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Achievements", href: "/#achievements" },
  { name: "Education", href: "/#education" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();

  // Highlight the menu item for the section currently on screen.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.split("#")[1]);
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    setActive("");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header>
      <nav
        aria-label="Main"
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isScrolled || open ? "bg-[#0B0B0B]/95 py-3 backdrop-blur-xl" : "bg-gradient-to-b from-black/80 to-transparent py-5"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10">
          <a href="/#home" className="font-mono text-xl font-medium tracking-wider" aria-label={`${profile.name}, home`}>
            <span className="text-2xl font-black uppercase tracking-tight text-[#E50914]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Harshini
            </span>
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {navLinks.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  aria-current={active === l.href.split("#")[1] ? "true" : undefined}
                  className={`relative text-sm transition-colors hover:text-[#FF4D57] ${
                    active === l.href.split("#")[1] ? "text-[#FF4D57]" : "text-[#9CA3AF]"
                  }`}
                >
                  {l.name}
                  <span
                    aria-hidden
                    className={`absolute -bottom-1.5 left-0 h-px bg-[#E50914] transition-all duration-300 ${
                      active === l.href.split("#")[1] ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {profile.resume ? (
              <a
                href={profile.resume.href}
                download
                className="hidden items-center gap-2 rounded-lg border border-[#E50914] px-4 py-2 text-sm text-[#FF4D57] hover:bg-[#E50914]/10 sm:flex"
              >
                <Download className="h-4 w-4" aria-hidden /> Resume
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 text-[#F0F4FF] hover:text-[#FF4D57] lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
            </button>
          </div>
        </div>

        {open ? (
          <ul id="mobile-menu" className="mx-auto max-w-6xl px-4 pb-6 pt-4 sm:px-6 lg:hidden">
            {navLinks.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-[#E50914]/10 py-3 text-lg text-[#F0F4FF] hover:text-[#FF4D57]"
                >
                  {l.name}
                </a>
              </li>
            ))}
            {profile.resume ? (
              <li>
                <a href={profile.resume.href} download
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[#E50914] py-3 text-[#FF4D57]">
                  <Download className="h-5 w-5" aria-hidden /> Download resume
                </a>
              </li>
            ) : null}
          </ul>
        ) : null}
      </nav>
    </header>
  );
}
