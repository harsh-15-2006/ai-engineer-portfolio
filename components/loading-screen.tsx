"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-[#050508] flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            {/* Animated logo */}
            <motion.div
              className="font-mono text-5xl font-medium tracking-wider mb-4"
              animate={{
                textShadow: [
                  "0 0 20px rgba(0,212,255,0)",
                  "0 0 40px rgba(0,212,255,0.5)",
                  "0 0 20px rgba(0,212,255,0)",
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span className="text-[#F0F4FF]">H</span>
              <motion.span
                className="text-[#00D4FF]"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                ·
              </motion.span>
              <span className="text-[#F0F4FF]">A</span>
            </motion.div>

            {/* Loading bar */}
            <div className="w-48 h-1 bg-[rgba(0,212,255,0.1)] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00D4FF] to-[#00FFB3]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.3, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
