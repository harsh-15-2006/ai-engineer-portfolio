"use client";

import { motion } from "framer-motion";
import { Sparkles, Eye, Cpu, Cog, Layers } from "lucide-react";

const exploringItems = [
  { name: "Edge AI", icon: Sparkles, color: "cyan" },
  { name: "Computer Vision", icon: Eye, color: "violet" },
  { name: "Embedded Intelligence", icon: Cpu, color: "mint" },
  { name: "AI Automation", icon: Cog, color: "cyan" },
  { name: "Full Stack AI Applications", icon: Layers, color: "violet" },
];

const colorClasses = {
  cyan: {
    bg: "bg-[rgba(0,212,255,0.1)]",
    border: "border-[rgba(0,212,255,0.2)]",
    text: "text-[#00D4FF]",
    glow: "hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]",
  },
  violet: {
    bg: "bg-[rgba(123,47,255,0.1)]",
    border: "border-[rgba(123,47,255,0.2)]",
    text: "text-[#7B2FFF]",
    glow: "hover:shadow-[0_0_20px_rgba(123,47,255,0.2)]",
  },
  mint: {
    bg: "bg-[rgba(0,255,179,0.1)]",
    border: "border-[rgba(0,255,179,0.2)]",
    text: "text-[#00FFB3]",
    glow: "hover:shadow-[0_0_20px_rgba(0,255,179,0.2)]",
  },
};

export function ExploringSection() {
  return (
    <section className="relative py-16 bg-[#050508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#F0F4FF]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Currently Exploring
          </h2>
          <p className="mt-3 text-[#6B7280] max-w-2xl mx-auto">
            Areas of active learning and development focus.
          </p>
        </motion.div>

        {/* Exploring items */}
        <div className="flex flex-wrap justify-center gap-4">
          {exploringItems.map((item, i) => {
            const colors = colorClasses[item.color as keyof typeof colorClasses];

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`flex items-center gap-3 px-5 py-3 ${colors.bg} border ${colors.border} rounded-xl ${colors.glow} transition-all duration-300`}
              >
                <item.icon className={`w-5 h-5 ${colors.text}`} />
                <span className="text-sm font-medium text-[#F0F4FF]">
                  {item.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
