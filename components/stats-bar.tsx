"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, FileText, Trophy } from "lucide-react";

const stats = [
  { value: 4, suffix: "", label: "Projects", icon: Briefcase },
  { value: 1, suffix: "", label: "Patent Published", icon: FileText },
  { value: 3, suffix: "+", label: "Hackathons", icon: Trophy },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, isInView]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  return (
    <section className="relative py-16 bg-[#0a0a12] border-y border-[rgba(0,212,255,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative text-center group"
            >
              {/* Separator line (not on last item) */}
              {i < stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-gradient-to-b from-transparent via-[rgba(0,212,255,0.2)] to-transparent" />
              )}

              <div className="flex flex-col items-center gap-3">
                <stat.icon className="w-6 h-6 text-[#00D4FF] opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="text-4xl sm:text-5xl font-bold text-[#00D4FF]" style={{ fontFamily: "var(--font-space-grotesk)" }}>
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-[#6B7280]">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
