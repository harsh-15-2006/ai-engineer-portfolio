"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ChevronDown } from "lucide-react";
import { ParticleCanvas } from "@/components/ui/particle-canvas";

const roles = [
  "AI & IoT Engineering Student",
  "Problem Solver",
];

const orbitingSkills = [
  { name: "Python", angle: 0 },
  { name: "TensorFlow", angle: 72 },
  { name: "IoT", angle: 144 },
  { name: "React", angle: 216 },
  { name: "FastAPI", angle: 288 },
];

export function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayedText === role) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setCurrentRole((prev) => (prev + 1) % roles.length);
    } else {
      const delta = isDeleting ? 50 : 100;
      timeout = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? prev.slice(0, -1) : role.slice(0, prev.length + 1)
        );
      }, delta);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRole]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <ParticleCanvas />

      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left side - Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[rgba(255,255,255,0.03)] border border-[rgba(0,212,255,0.1)] rounded-full"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-glow" />
              <span className="text-sm text-[#6B7280]">Open to Internships & Collaboration</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#F0F4FF]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              HARSHINI A
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-10"
            >
              <span className="text-2xl sm:text-3xl text-[#00D4FF] font-mono">
                {displayedText}
                <span className="animate-blink">|</span>
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-[#6B7280] max-w-xl leading-relaxed"
            >
              Building intelligent systems that connect AI research with practical real-world applications.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#projects"
                className="px-6 py-3 bg-[#00D4FF] text-[#050508] font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects →
              </motion.a>
              <motion.a
                href="#contact"
                className="px-6 py-3 border border-[#00D4FF] text-[#00D4FF] font-semibold rounded-lg hover:bg-[#00D4FF]/10 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {"Let's Connect"}
              </motion.a>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-4"
            >
              <motion.a
                href="#"
                className="p-3 border border-[rgba(0,212,255,0.2)] rounded-lg text-[#6B7280] hover:text-[#00D4FF] hover:border-[#00D4FF] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="p-3 border border-[rgba(0,212,255,0.2)] rounded-lg text-[#6B7280] hover:text-[#00D4FF] hover:border-[#00D4FF] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right side - Holographic ID Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-2 relative"
          >
            <div className="relative">
              {/* Orbiting skills */}
              <div className="absolute inset-0 -m-16 hidden lg:block">
                {orbitingSkills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    className="absolute"
                    style={{
                      top: "50%",
                      left: "50%",
                    }}
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.5,
                    }}
                  >
                    <motion.div
                      className="px-3 py-1 bg-[rgba(0,212,255,0.1)] border border-[rgba(0,212,255,0.3)] rounded-full text-xs text-[#00D4FF] whitespace-nowrap"
                      style={{
                        transform: `rotate(${skill.angle}deg) translateX(140px) rotate(-${skill.angle}deg)`,
                      }}
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 0.5,
                      }}
                    >
                      {skill.name}
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* ID Card */}
              <motion.div
                className="relative p-6 bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(123,47,255,0.05)] border border-[rgba(0,212,255,0.2)] rounded-2xl backdrop-blur-sm animate-float"
                whileHover={{ scale: 1.02 }}
              >
                {/* Card header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono text-[#00D4FF] tracking-widest">
                    PROFILE
                  </span>
                </div>

                {/* Card content */}
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-[#6B7280] uppercase tracking-wider">Name</p>
                    <p className="text-xl font-semibold text-[#F0F4FF]">Harshini A</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] uppercase tracking-wider">Role</p>
                    <p className="text-lg text-[#00D4FF]">AI & IoT Engineering Student</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] uppercase tracking-wider">Location</p>
                    <p className="text-sm text-[#F0F4FF]">Tamil Nadu, India 🇮🇳</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#6B7280] uppercase tracking-wider">Status</p>
                    <p className="text-sm text-green-400">Open to Internships & Collaboration</p>
                  </div>
                </div>

                {/* Holographic effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[rgba(0,212,255,0.1)] to-transparent rounded-2xl pointer-events-none" />

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#00D4FF] rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#7B2FFF] rounded-br-2xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[#6B7280] tracking-widest">SCROLL</span>
          <ChevronDown className="w-5 h-5 text-[#00D4FF]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
