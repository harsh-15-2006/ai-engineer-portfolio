"use client";

import { motion } from "framer-motion";
import { Brain, Waves, Recycle, Users, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    number: "01",
    title: "Mine Sense",
    tag: "Patent Published · AI + IoT",
    description:
      "AI + IoT based industrial safety helmet integrating intelligent sensing, LoRa communication, and real-time monitoring to improve worker safety in hazardous industrial environments.",
    impact: "Developed to explore intelligent industrial safety and real-time monitoring systems.",
    tech: ["Python", "LoRa", "TensorFlow", "Edge AI", "Sensor Fusion"],
    icon: Brain,
    accent: "cyan",
    featured: true,
  },
  {
    id: 2,
    number: "02",
    title: "Hydro Hub",
    tag: "AI Prediction · FastAPI",
    description:
      "An AI-powered coastal risk prediction platform that analyzes environmental and weather-related data to support early warning and disaster awareness systems.",
    impact: "Developed during Cryptra Hackathon for AI-driven environmental monitoring and predictive analytics.",
    tech: ["Python", "FastAPI", "Machine Learning", "Data Analytics", "React.js"],
    icon: Waves,
    accent: "violet",
    featured: true,
  },
  {
    id: 3,
    number: "03",
    title: "GreenChain",
    tag: "Blockchain · Web3",
    description:
      "A blockchain-based platform focused on secure IT asset recycling and transparent electronic waste management solutions.",
    impact: "Exploring sustainable technology solutions and responsible electronic waste management.",
    tech: ["Blockchain", "React.js", "Web Technologies"],
    icon: Recycle,
    accent: "mint",
    featured: false,
  },
  {
    id: 4,
    number: "04",
    title: "RuralHire",
    tag: "Social Impact · Maps",
    description:
      "A platform designed to improve rural employment accessibility through location-based opportunity discovery and digital connectivity.",
    impact: "Bridging the employment gap in rural communities.",
    tech: ["React.js", "Maps API", "Node.js"],
    icon: Users,
    accent: "amber",
    featured: false,
  },
];

const accentColors = {
  cyan: {
    border: "border-l-[#00D4FF]",
    bg: "bg-[rgba(0,212,255,0.05)]",
    text: "text-[#00D4FF]",
    glow: "hover:shadow-[0_0_30px_rgba(0,212,255,0.2)]",
  },
  violet: {
    border: "border-l-[#7B2FFF]",
    bg: "bg-[rgba(123,47,255,0.05)]",
    text: "text-[#7B2FFF]",
    glow: "hover:shadow-[0_0_30px_rgba(123,47,255,0.2)]",
  },
  mint: {
    border: "border-l-[#00FFB3]",
    bg: "bg-[rgba(0,255,179,0.05)]",
    text: "text-[#00FFB3]",
    glow: "hover:shadow-[0_0_30px_rgba(0,255,179,0.2)]",
  },
  amber: {
    border: "border-l-[#F59E0B]",
    bg: "bg-[rgba(245,158,11,0.05)]",
    text: "text-[#F59E0B]",
    glow: "hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]",
  },
};

export function ProjectsSection() {
  const featuredProjects = projects.filter((p) => p.featured);
  const smallerProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-24 bg-[#0a0a12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-16"
        >
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#F0F4FF]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Selected Work
          </h2>
          <span className="px-4 py-2 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.2)] rounded-full text-sm text-[#00D4FF] font-mono">
            Featured Projects
          </span>
        </motion.div>

        {/* Featured projects - full width alternating */}
        <div className="space-y-16 mb-16">
          {featuredProjects.map((project, i) => {
            const colors = accentColors[project.accent as keyof typeof accentColors];
            const isReversed = i % 2 === 1;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative grid lg:grid-cols-2 gap-8 items-center ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Icon side */}
                <div
                  className={`relative ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="relative flex items-center justify-center py-16">
                    {/* Large faded number */}
                    <span
                      className="absolute text-[180px] font-bold text-[rgba(255,255,255,0.02)] select-none"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {project.number}
                    </span>
                    {/* Icon */}
                    <div
                      className={`relative p-8 rounded-2xl ${colors.bg} border border-[rgba(255,255,255,0.05)]`}
                    >
                      <project.icon className={`w-16 h-16 ${colors.text}`} />
                    </div>
                  </div>
                </div>

                {/* Content side */}
                <div
                  className={`${isReversed ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div
                    className={`p-8 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-2xl border-l-4 ${colors.border} ${colors.glow} transition-all duration-300`}
                  >
                    {/* Tag */}
                    <span className={`text-sm font-mono ${colors.text}`}>
                      {project.tag}
                    </span>

                    {/* Title */}
                    <h3
                      className="mt-3 text-3xl sm:text-4xl font-bold text-[#F0F4FF]"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-4 text-[#9CA3AF] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-xs text-[#6B7280]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Impact statement */}
                    <p className={`mt-6 text-sm ${colors.text} font-medium`}>
                      ↳ {project.impact}
                    </p>

                    {/* Buttons */}
                    <div className="mt-6 flex gap-4">
                      <motion.a
                        href="#"
                        className="flex items-center gap-2 px-4 py-2 border border-[rgba(255,255,255,0.1)] rounded-lg text-sm text-[#F0F4FF] hover:border-[#00D4FF] hover:text-[#00D4FF] transition-all duration-200"
                        whileHover={{ scale: 1.02 }}
                      >
                        <Github className="w-4 h-4" />
                        View on GitHub
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Smaller projects - 2 column grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {smallerProjects.map((project, i) => {
            const colors = accentColors[project.accent as keyof typeof accentColors];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-2xl border-l-4 ${colors.border} ${colors.glow} transition-all duration-300`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${colors.bg}`}>
                    <project.icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <div className="flex-1">
                    <span className={`text-xs font-mono ${colors.text}`}>
                      {project.tag}
                    </span>
                    <h3
                      className="mt-1 text-xl font-bold text-[#F0F4FF]"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#9CA3AF]">
                      {project.description}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded text-xs text-[#6B7280]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
