"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { TerminalWindow } from "@/components/ui/terminal-window";

const techStack = [
  "Python",
  "TensorFlow",
  "React.js",
  "FastAPI",
  "IoT",
  "Computer Vision",
  "LoRa",
  "Blockchain",
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 bg-[#050508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div className="space-y-8">
            {/* Heading with accent */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-4"
            >
              <div className="w-1 h-16 bg-gradient-to-b from-[#00D4FF] to-[#7B2FFF] rounded-full" />
              <h2
                className="text-4xl sm:text-5xl font-bold text-[#F0F4FF]"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                About Me
              </h2>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4 text-[#9CA3AF] leading-relaxed"
            >
              <p className="text-lg">
                {"I'm"} <span className="text-[#F0F4FF] font-semibold">Harshini A</span> — 
                an AI & Data Science student passionate about building intelligent systems through AI, IoT, automation, and embedded technologies.
              </p>
              <p>
                My work focuses on developing practical engineering solutions that solve real-world challenges by combining hardware and software innovation.
              </p>
              <p>
                From intelligent industrial safety systems to AI-powered platforms, I enjoy exploring technologies that create meaningful real-world impact.
              </p>
            </motion.div>

            {/* Currently badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.2)] rounded-full"
            >
              <span className="text-sm text-[#00D4FF]">Currently:</span>
              <span className="text-sm text-[#F0F4FF]">AI & IoT Engineering Focus</span>
            </motion.div>

            {/* Key facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-6 text-sm"
            >
              <div className="flex items-center gap-2 text-[#6B7280]">
                <MapPin className="w-4 h-4 text-[#00D4FF]" />
                Tamil Nadu, India
              </div>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2"
            >
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                  className="px-3 py-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(0,212,255,0.1)] rounded-lg text-sm text-[#9CA3AF] hover:border-[#00D4FF] hover:text-[#00D4FF] transition-all duration-200"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Right - Terminal */}
          <div className="flex justify-center lg:justify-end">
            <TerminalWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
