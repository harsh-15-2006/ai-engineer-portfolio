"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Cpu, Blocks } from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "Patent Published",
    subtitle: "Mine Sense Intelligent Safety Helmet",
    description:
      "Published intellectual property work focused on industrial worker safety using AI, IoT sensing, and intelligent monitoring technologies.",
    icon: Award,
    featured: true,
    badge: "Intellectual Property",
    year: "2024",
  },
  {
    id: 2,
    title: "Smart India Hackathon",
    subtitle: "AI Innovation",
    description:
      "Participated in Smart India Hackathon and received institutional recognition for project presentation and engineering problem-solving approach.",
    icon: Trophy,
    featured: false,
    year: "2023",
  },
  {
    id: 3,
    title: "GPTthon — First Prize Winner",
    subtitle: "AI Innovation",
    description:
      "Won first prize in GPTthon for developing innovative AI-driven solutions focused on practical real-world applications and intelligent system design.",
    icon: Cpu,
    featured: false,
    year: "2023",
  },
  {
    id: 4,
    title: "Cryptra Hackathon — Third Prize Winner",
    subtitle: "AI Innovation",
    description:
      "Secured third prize in Cryptra Hackathon for developing Hydro Hub, an AI-powered environmental monitoring and coastal risk prediction platform.",
    icon: Blocks,
    featured: false,
    year: "2023",
  },
];

export function AchievementsSection() {
  const featuredAchievement = achievements.find((a) => a.featured);
  const otherAchievements = achievements.filter((a) => !a.featured);

  return (
    <section id="achievements" className="relative py-24 bg-[#0a0a12]">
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
            Recognition & Milestones
          </h2>
          <p className="mt-4 text-[#6B7280] max-w-2xl mx-auto">
            Achievements that validate the journey of building impactful technology.
          </p>
        </motion.div>

        {/* Featured achievement - Patent */}
        {featuredAchievement && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="relative p-8 rounded-2xl overflow-hidden border-gradient">
              {/* Gradient border effect */}
              <div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(123,47,255,0.1))",
                }}
              />

              <div className="relative grid md:grid-cols-[auto_1fr_auto] gap-8 items-center">
                {/* Icon */}
                <div className="flex justify-center md:justify-start">
                  <div className="p-6 bg-gradient-to-br from-[#F59E0B]/20 to-[#F59E0B]/5 rounded-2xl">
                    <Award className="w-12 h-12 text-[#F59E0B] drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center md:text-left">
                  <span className="text-sm font-mono text-[#00D4FF]">
                    {featuredAchievement.year}
                  </span>
                  <h3
                    className="mt-2 text-2xl sm:text-3xl font-bold text-[#F0F4FF]"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {featuredAchievement.title} — {featuredAchievement.subtitle}
                  </h3>
                  <p className="mt-3 text-[#9CA3AF] max-w-2xl">
                    {featuredAchievement.description}
                  </p>
                </div>

                {/* Badge */}
                <div className="flex justify-center md:justify-end">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.3)] rounded-full text-sm text-[#F59E0B]">
                    🏅 {featuredAchievement.badge}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other achievements grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {otherAchievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-2xl hover:border-[rgba(0,212,255,0.2)] transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[rgba(0,212,255,0.05)] rounded-xl group-hover:bg-[rgba(0,212,255,0.1)] transition-colors">
                  <achievement.icon className="w-6 h-6 text-[#00D4FF]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#00D4FF]">
                      {achievement.subtitle}
                    </span>
                    <span className="text-xs text-[#6B7280]">{achievement.year}</span>
                  </div>
                  <h3
                    className="mt-2 text-lg font-bold text-[#F0F4FF]"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {achievement.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B7280]">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
