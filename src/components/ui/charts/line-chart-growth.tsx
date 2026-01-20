"use client";

import { motion } from "framer-motion";

export function LineChartGrowth() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-24 opacity-20 pointer-events-none">
      <svg
        className="h-full w-full"
        viewBox="0 0 300 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0df2f2" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0df2f2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 100 C 100 80, 150 60, 300 10"
          fill="none"
          stroke="#0df2f2"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] }}
          style={{ filter: "drop-shadow(0 0 8px #0df2f2)" }}
        />
        <motion.path
          d="M0 100 C 100 80, 150 60, 300 10 L 300 100 L 0 100 Z"
          fill="url(#glowGradient)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.3 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
      </svg>
    </div>
  );
}
