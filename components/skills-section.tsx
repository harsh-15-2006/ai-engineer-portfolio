"use client";

import { motion } from "framer-motion";
import { Brain, Cpu, Code } from "lucide-react";
import { SkillDots } from "@/components/ui/skill-dots";
import { Marquee } from "@/components/ui/marquee";

const skillCategories = [
  {
    title: "AI / ML",
    icon: Brain,
    accent: "cyan" as const,
    skills: [
      { name: "Machine Learning", level: 4 },
      { name: "Computer Vision", level: 3 },
      { name: "TensorFlow", level: 4 },
      { name: "Artificial Intelligence", level: 4 },
    ],
  },
  {
    title: "Hardware / IoT",
    icon: Cpu,
    accent: "violet" as const,
    skills: [
      { name: "Embedded Systems", level: 4 },
      { name: "Sensor Integration", level: 5 },
      { name: "LoRa Communication", level: 3 },
      { name: "IoT Systems", level: 4 },
      { name: "Automation", level: 3 },
    ],
  },
  {
    title: "Development",
    icon: Code,
    accent: "mint" as const,
    skills: [
      { name: "Python", level: 5 },
      { name: "React.js", level: 4 },
      { name: "FastAPI", level: 4 },
      { name: "Git", level: 4 },
    ],
  },
];

const tools = [
  { name: "Git", icon: "🔧" },
  { name: "Postman", icon: "📮" },
  { name: "Jupyter", icon: "📓" },
  { name: "VS Code", icon: "💻" },
  { name: "Figma", icon: "🎨" },
];

const accentColors = {
  cyan: {
    border: "border-[rgba(0,212,255,0.2)]",
    bg: "bg-[rgba(0,212,255,0.05)]",
    text: "text-[#00D4FF]",
    iconBg: "bg-[rgba(0,212,255,0.1)]",
  },
  violet: {
    border: "border-[rgba(123,47,255,0.2)]",
    bg: "bg-[rgba(123,47,255,0.05)]",
    text: "text-[#7B2FFF]",
    iconBg: "bg-[rgba(123,47,255,0.1)]",
  },
  mint: {
    border: "border-[rgba(0,255,179,0.2)]",
    bg: "bg-[rgba(0,255,179,0.05)]",
    text: "text-[#00FFB3]",
    iconBg: "bg-[rgba(0,255,179,0.1)]",
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 bg-[#050508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Technology Stack
          </h2>
          <p className="mt-4 text-[#6B7280] max-w-2xl mx-auto">
            A growing toolkit built through hands-on experience in AI, IoT, and intelligent system development.
          </p>
        </motion.div>

        {/* Skill cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, i) => {
            const colors = accentColors[category.accent];

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative p-6 ${colors.bg} border ${colors.border} rounded-2xl hover:border-opacity-50 transition-all duration-300`}
              >
                {/* Hexagonal background pattern (simplified) */}
                <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden rounded-2xl">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%23fff' stroke-width='0.5'/%3E%3C/svg%3E")`,
                      backgroundSize: "30px 30px",
                    }}
                  />
                </div>

                {/* Card header */}
                <div className="relative flex items-center gap-3 mb-6">
                  <div className={`p-3 ${colors.iconBg} rounded-xl`}>
                    <category.icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h3
                    className={`text-xl font-bold ${colors.text}`}
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skills list */}
                <div className="relative space-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-[#9CA3AF]">{skill.name}</span>
                      <SkillDots level={skill.level} color={category.accent} />
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tools marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050508] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050508] to-transparent z-10 pointer-events-none" />

          <Marquee className="py-6">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-3 px-6 py-3 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-xl"
              >
                <span className="text-xl">{tool.icon}</span>
                <span className="text-sm text-[#9CA3AF] whitespace-nowrap">
                  {tool.name}
                </span>
              </div>
            ))}
          </Marquee>
        </motion.div>
      </div>
    </section>
  );
}
