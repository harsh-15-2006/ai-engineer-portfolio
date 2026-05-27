"use client";

import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative bg-[#050508] border-t border-transparent">
      {/* Gradient border */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #00D4FF, #7B2FFF, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo and name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span className="font-mono text-xl font-medium tracking-wider">
              <span className="text-[#F0F4FF]">H</span>
              <span className="text-[#00D4FF]">·</span>
              <span className="text-[#F0F4FF]">A</span>
            </span>
            <span className="text-[#6B7280]">|</span>
            <span className="text-[#6B7280]">AI & IoT Engineering Student</span>
          </motion.div>

          {/* Nav links */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-[#6B7280] hover:text-[#00D4FF] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.nav>

          {/* Built with */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-sm text-[#6B7280]"
          >
            Designed & Developed by Harshini A · AI & Intelligent Systems
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
