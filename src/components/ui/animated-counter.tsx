"use client";

import { useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(value);
    }
  }, [motionValue, value, inView]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        const number = Number(latest.toFixed(decimals));
        const localeString = number.toLocaleString("pt-BR", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });
        ref.current.textContent = `${prefix}${localeString}${suffix}`;
      }
    });
  }, [springValue, decimals, prefix, suffix]);

  return (
    <span
      ref={ref}
      className={`tabular-nums text-center ${className ?? ""}`}
      style={{
        // Herda estilos de texto do pai (incluindo gradiente)
        backgroundImage: "inherit",
        backgroundClip: "inherit",
        WebkitBackgroundClip: "inherit",
        color: "inherit",
      }}
    />
  );
}
