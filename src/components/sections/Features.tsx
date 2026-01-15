"use client";

import {
  Activity,
  Filter,
  RefreshCcw,
  CalendarCheck,
  CheckCircle,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { BarChartAnimation } from '@/components/ui/charts/bar-chart-animation';
import { LineChartGrowth } from '@/components/ui/charts/line-chart-growth';

export function Features() {
  return (
    <section className="relative mx-auto w-full max-w-7xl space-y-6 px-4 py-10">
      <div className="flex items-end justify-between border-b border-white/5 pb-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          O Ecossistema Solen
        </h2>
        <span className="mb-1 font-mono text-xs text-[#0df2f2]">
          SYS.ACTIVE
        </span>
      </div>
      <motion.div 
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
      >
        {/* Card 1: Triagem */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" }
            }
          }}
          whileHover={{ 
            scale: 1.02,
            borderColor: "rgba(34, 211, 238, 0.5)", // cyan-400/50
            boxShadow: "0 0 30px -5px rgba(6,182,212,0.3)"
          }}
          className="glass-card group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-5 md:col-span-2 lg:col-span-2"
        >
          <div className="absolute right-0 top-0 p-4 opacity-10 transition-opacity group-hover:opacity-20">
            <Filter className="h-16 w-16 text-[#0df2f2]" />
          </div>
          <div className="flex h-full flex-col justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <div className="rounded bg-blue-500/20 p-1.5 text-blue-400">
                  <Activity className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  Triagem FUE/FUT
                </h3>
              </div>
              <p className="text-sm text-gray-400">
                Qualificação automática de leads com score preditivo.
              </p>
            </div>
            {/* Componente Extraído */}
            <BarChartAnimation />
          </div>
        </motion.div>

        {/* Card 2: Reativação */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" }
            }
          }}
          whileHover={{ 
            scale: 1.02,
            borderColor: "rgba(34, 211, 238, 0.5)",
            boxShadow: "0 0 30px -5px rgba(6,182,212,0.3)"
          }}
          className="glass-card relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-5"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white">Reativação</h3>
              <RefreshCcw className="h-5 w-5 animate-[spin_3s_linear_infinite] text-[#0df2f2]" />
            </div>
            <div className="mt-2">
              <p className="mb-1 text-xs uppercase tracking-wider text-gray-400">
                Recuperados este mês
              </p>
              <p className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-2xl font-bold text-transparent">
                <AnimatedCounter value={50000} prefix="R$ " decimals={2} />
              </p>
            </div>
            <div className="mt-2 flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-slate-900 bg-gray-600 bg-cover bg-center"
                />
              ))}
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-[#0df2f2] text-xs font-bold text-slate-950">
                +12
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 3: Anti-No-Show */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" }
            }
          }}
          whileHover={{ 
            scale: 1.02,
            borderColor: "rgba(34, 211, 238, 0.5)",
            boxShadow: "0 0 30px -5px rgba(6,182,212,0.3)"
          }}
          className="glass-card rounded-2xl border border-white/10 bg-slate-950/40 p-5 md:col-span-1"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="rounded bg-green-500/20 p-1.5 text-green-400">
                <CalendarCheck className="h-4 w-4" />
              </div>
              <h3 className="font-bold text-white">Anti-No-Show</h3>
            </div>
            {/* Mini Calendar UI */}
            <div className="rounded-lg border border-white/5 bg-slate-900/60 p-3">
              <div className="mb-2 flex items-center justify-between text-xs text-gray-400">
                <span>Hoje</span>
                <span>3 Confirmados</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <div className="h-8 w-1 rounded-full bg-green-500"></div>
                  <div className="flex-1">
                    <div className="font-medium text-white">Roberto M.</div>
                    <div className="text-gray-500">09:00 - FUE</div>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <div className="flex items-center gap-2 text-xs opacity-60">
                  <div className="h-8 w-1 rounded-full bg-gray-600"></div>
                  <div className="flex-1">
                    <div className="font-medium text-white">Carlos A.</div>
                    <div className="text-gray-500">14:30 - Retorno</div>
                  </div>
                  <Clock className="h-4 w-4 text-gray-500" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Card 4: Stats Summary */}
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { duration: 0.5, ease: "easeOut" }
            }
          }}
          whileHover={{ 
            scale: 1.02,
            borderColor: "rgba(34, 211, 238, 0.5)",
            boxShadow: "0 0 30px -5px rgba(6,182,212,0.3)"
          }}
          className="glass-card relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-5 md:col-span-2"
        >
            {/* Componente Extraído */}
            <LineChartGrowth />

          <div className="relative z-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0df2f2]/10 text-[#0df2f2]">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-white">Crescimento Mensal</h4>
                <p className="text-xs text-gray-400">
                  Baseado nos últimos 30 dias
                </p>
              </div>
            </div>
            <div className="flex items-end gap-1">
              <span className="text-2xl font-bold text-[#0df2f2]">
                  <AnimatedCounter value={127} prefix="+" suffix="%" />
              </span>
              <span className="mb-1.5 text-xs text-gray-400">
                em agendamentos
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
