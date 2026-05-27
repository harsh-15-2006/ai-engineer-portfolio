"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const timelineItems = [
  {
    id: 1,
    type: "education",
    title: "B.Tech — Artificial Intelligence & Data Science",
    subtitle: "Coimbatore Institute of Technology",
    institution: "",
    description:
      "Focused on Artificial Intelligence, Machine Learning, IoT systems, embedded technologies, and software engineering.",
    date: "2024 - Present",
    icon: GraduationCap,
  },
];

export function TimelineSection() {
  return (
    <section className="relative py-24 bg-[#050508]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#F0F4FF]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Journey
          </h2>
          <p className="mt-4 text-[#6B7280]">
            Education and academic focus in AI, IoT, and intelligent systems development.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D4FF] via-[#7B2FFF] to-transparent md:-translate-x-px" />

          {/* Timeline items */}
          <div className="space-y-12">
            {timelineItems.map((item, i) => {
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex items-start gap-8 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ml-12 md:ml-0 ${
                      isLeft ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                    }`}
                  >
                    <span className="inline-block px-3 py-1 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.2)] rounded-full text-xs font-mono text-[#00D4FF] mb-3">
                      {item.date}
                    </span>
                    <h3
                      className="text-xl font-bold text-[#F0F4FF]"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#00D4FF] mt-1">{item.subtitle}</p>
                    <p className="text-xs text-[#6B7280] mt-1">{item.institution}</p>
                    <p className="text-sm text-[#9CA3AF] mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 flex items-center justify-center">
                    <div className="w-8 h-8 bg-[#050508] border-2 border-[#00D4FF] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,212,255,0.3)]">
                      <item.icon className="w-4 h-4 text-[#00D4FF]" />
                    </div>
                  </div>

                  {/* Empty space for opposite side */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
