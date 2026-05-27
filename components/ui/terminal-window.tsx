"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TerminalLine {
  command: string;
  output: string;
  delay: number;
}

const terminalLines: TerminalLine[] = [
  { command: "whoami", output: "harshini_a", delay: 0 },
  {
    command: "cat focus.txt",
    output: "AI Engineering\nIoT Systems\nEmbedded Intelligence\nAutomation\nComputer Vision",
    delay: 1500,
  },
  { command: 'echo "$MISSION"', output: '"Build intelligent systems that solve real-world problems"', delay: 4000 },
];

export function TerminalWindow() {
  const [currentLine, setCurrentLine] = useState(0);
  const [displayedCommand, setDisplayedCommand] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [completedLines, setCompletedLines] = useState<number[]>([]);

  useEffect(() => {
    if (currentLine >= terminalLines.length) return;

    const line = terminalLines[currentLine];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= line.command.length) {
        setDisplayedCommand(line.command.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setShowOutput(true);
          setTimeout(() => {
            setCompletedLines((prev) => [...prev, currentLine]);
            setDisplayedCommand("");
            setShowOutput(false);
            setCurrentLine((prev) => prev + 1);
          }, 1000);
        }, 300);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentLine]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full max-w-lg"
    >
      <div className="bg-[#0a0a12] border border-[rgba(0,212,255,0.1)] rounded-lg overflow-hidden shadow-2xl">
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[rgba(255,255,255,0.03)] border-b border-[rgba(0,212,255,0.1)]">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27ca40]" />
          <span className="ml-2 text-xs text-[#6B7280] font-mono">
            harshini@portfolio ~ zsh
          </span>
        </div>

        {/* Terminal body */}
        <div className="p-4 font-mono text-sm min-h-[280px]">
          {/* Completed lines */}
          {completedLines.map((lineIndex) => (
            <div key={lineIndex} className="mb-3">
              <div className="flex items-center gap-2">
                <span className="text-[#00D4FF]">$</span>
                <span className="text-[#F0F4FF]">
                  {terminalLines[lineIndex].command}
                </span>
              </div>
              <div className="ml-4 mt-1 text-[#00FFB3] whitespace-pre-line">
                {terminalLines[lineIndex].output}
              </div>
            </div>
          ))}

          {/* Current typing line */}
          {currentLine < terminalLines.length && (
            <div className="mb-3">
              <div className="flex items-center gap-2">
                <span className="text-[#00D4FF]">$</span>
                <span className="text-[#F0F4FF]">{displayedCommand}</span>
                {!showOutput && (
                  <span className="w-2 h-5 bg-[#00D4FF] animate-blink" />
                )}
              </div>
              {showOutput && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ml-4 mt-1 text-[#00FFB3] whitespace-pre-line"
                >
                  {terminalLines[currentLine].output}
                </motion.div>
              )}
            </div>
          )}

          {/* Final cursor */}
          {currentLine >= terminalLines.length && (
            <div className="flex items-center gap-2">
              <span className="text-[#00D4FF]">$</span>
              <span className="w-2 h-5 bg-[#00D4FF] animate-blink" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
