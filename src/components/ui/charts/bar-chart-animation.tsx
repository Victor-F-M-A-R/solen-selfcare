"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function BarChartAnimation() {
  const bars = [30, 45, 40, 75, 90];

  return (
    <div className="relative flex h-32 w-full items-end justify-between gap-2 rounded-lg border border-white/5 bg-slate-900/50 p-4">
      {/* Grid lines */}
      <div className="absolute inset-0 top-1/4 border-b border-white/5"></div>
      <div className="absolute inset-0 top-2/4 border-b border-white/5"></div>
      <div className="absolute inset-0 top-3/4 border-b border-white/5"></div>
      
      {/* Bars */}
      {bars.map((height, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${height}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: i * 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={cn(
            "w-full rounded-t-sm bg-gradient-to-t",
            i >= 3
              ? "from-[#0df2f2]/50 to-[#0df2f2] shadow-[0_0_10px_rgba(13,242,242,0.5)]"
              : "from-gray-700 to-gray-600 opacity-40"
          )}
        />
      ))}
    </div>
  );
}
