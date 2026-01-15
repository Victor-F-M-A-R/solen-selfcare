"use client";

import { useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  /** Valor máximo esperado para calcular largura mínima estável */
  maxValue?: number;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
  maxValue,
}: AnimatedCounterProps) {
  // Calcula a largura mínima baseada no valor máximo para evitar layout shift
  const getMinWidth = () => {
    if (!maxValue) return undefined;
    const formattedMax = maxValue.toLocaleString("pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    // Retorna quantidade de caracteres como ch units
    return `${(prefix + formattedMax + suffix).length}ch`;
  };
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
      className={`tabular-nums ${className ?? ""}`}
      style={{
        display: "inline-block",
        minWidth: getMinWidth(),
        // Herda estilos de texto do pai (incluindo gradiente)
        backgroundImage: "inherit",
        backgroundClip: "inherit",
        WebkitBackgroundClip: "inherit",
        color: "inherit",
      }}
    />
  );
}
