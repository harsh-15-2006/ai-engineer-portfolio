"use client";

import { useState } from "react";
import { Mail, Github, Linkedin, MapPin, Copy, Check, Send } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";

/**
 * There is no mail backend on this site, so the form does not pretend to send anything.
 * It builds a mailto: link and opens the visitor's own email app with the message filled in.
 * The email address is also shown with a copy button for visitors without a mail app.
 */
export function ContactSection() {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const [copied, setCopied] = useState(false);

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject || `Portfolio enquiry from ${form.name || "a visitor"}`
  )}&body=${encodeURIComponent(`${form.message}\n\n— ${form.name}`)}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const field =
    "w-full rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3 text-[#F0F4FF] placeholder-[#6B7280] focus:border-[#E50914] focus:outline-none focus:ring-1 focus:ring-[#E50914]";

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 bg-[#141414]">
      <div className="max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          id="contact-title"
          eyebrow="08 · Contact"
          title="Contact"
          intro="I am looking for internships in software engineering, applied AI/ML or full-stack development. Email is the fastest way to reach me."
        />

        <Reveal className="grid gap-10 lg:grid-cols-2">
          <ul className="space-y-4">
            <li className="flex flex-wrap items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4">
              <Mail className="h-5 w-5 text-[#FF4D57]" aria-hidden />
              <a href={`mailto:${profile.email}`} className="text-[#F0F4FF] hover:text-[#FF4D57] underline-offset-4 hover:underline">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="ml-auto inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-xs text-[#9CA3AF] hover:border-[#E50914] hover:text-[#FF4D57]"
              >
                {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
                {copied ? "Copied" : "Copy"}
              </button>
              <span className="sr-only" aria-live="polite">{copied ? "Email address copied" : ""}</span>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-[#F0F4FF] hover:border-[#E50914]/40 hover:text-[#FF4D57]"
              >
                <Github className="h-5 w-5 text-[#FF4D57]" aria-hidden />
                {profile.github.replace("https://", "")}
              </a>
            </li>
            {profile.linkedin ? (
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-[#F0F4FF] hover:border-[#E50914]/40 hover:text-[#FF4D57]"
                >
                  <Linkedin className="h-5 w-5 text-[#FF4D57]" aria-hidden />
                  LinkedIn
                </a>
              </li>
            ) : null}
            <li className="flex items-center gap-3 p-4 text-[#9CA3AF]">
              <MapPin className="h-5 w-5 text-[#FF4D57]" aria-hidden />
              {profile.location}
            </li>
          </ul>

          <form
            className="space-y-4 rounded-2xl border border-white/5 bg-white/[0.02] p-6"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = mailto;
            }}
          >
            <p className="text-sm text-[#9CA3AF]">
              This form opens your email app with the message filled in. Nothing is sent until you press send there.
            </p>
            <div>
              <label htmlFor="c-name" className="mb-1 block text-sm text-[#9CA3AF]">Your name</label>
              <input id="c-name" required className={field} value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" />
            </div>
            <div>
              <label htmlFor="c-subject" className="mb-1 block text-sm text-[#9CA3AF]">Subject</label>
              <input id="c-subject" className={field} value={form.subject} placeholder="Internship opportunity"
                onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div>
              <label htmlFor="c-message" className="mb-1 block text-sm text-[#9CA3AF]">Message</label>
              <textarea id="c-message" required rows={5} className={`${field} resize-none`} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E50914] py-3 font-semibold text-white hover:bg-[#F6121D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50914]"
            >
              <Send className="h-4 w-4" aria-hidden />
              Open in my email app
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
