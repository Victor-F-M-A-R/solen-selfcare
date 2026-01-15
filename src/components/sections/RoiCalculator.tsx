'use client';

import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedCounter } from '@/components/ui/animated-counter';

export function RoiCalculator() {
  const [patients, setPatients] = useState(15);
  // Simple math logic: 1 patient = 15k value
  const potentialRevenue = patients * 15000;

  return (
    <section className="mx-auto mb-10 w-full max-w-7xl px-4 py-12">
      <div className="glass-card relative overflow-hidden rounded-3xl border border-[#0df2f2]/20 bg-slate-950/40 p-6 md:p-10">
        {/* Decorative Glow inside card */}
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0df2f2]/10 blur-3xl"></div>

        <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex w-full flex-col gap-6 md:w-1/2">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-white">
                Calculadora de ROI
              </h2>
              <p className="text-gray-400">
                Veja quanto dinheiro sua clínica está deixando na mesa por não
                automatizar o atendimento.
              </p>
            </div>
            {/* Slider Component */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white">
                  Pacientes perdidos/mês
                </label>
                <span className="rounded bg-[#0df2f2]/10 px-2 py-1 text-sm font-bold text-[#0df2f2]">
                  {patients}
                </span>
              </div>
              <input
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-[#0df2f2] hover:accent-cyan-300"
                max="50"
                min="0"
                type="range"
                value={patients}
                onChange={(e) => setPatients(Number(e.target.value))}
              />
              <div className="flex justify-between font-mono text-[10px] text-gray-500">
                <span>0</span>
                <span>25</span>
                <span>50+</span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="group relative overflow-hidden rounded-xl border border-white/5 bg-slate-900/80 p-6 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <p className="relative z-10 mb-1 text-sm uppercase tracking-wider text-gray-400">
                Potencial de Receita
              </p>
              <div
                className={cn(
                  'relative z-10 flex items-center justify-center bg-clip-text text-3xl font-black tracking-tight text-transparent transition-all sm:text-4xl md:text-5xl',
                  patients < 5
                    ? 'bg-gradient-to-b from-red-400 to-red-600'
                    : 'bg-gradient-to-b from-[#0df2f2] to-cyan-600'
                )}
              >
                <AnimatedCounter
                  value={potentialRevenue}
                  prefix="R$ "
                  decimals={2}
                />
              </div>
              <p className="relative z-10 mt-2 flex items-center justify-center gap-1 text-xs text-green-400">
                <ArrowUp className="text-sm" />
                Recuperável anualmente
              </p>
            </div>
            <div className="mt-4 text-center">
              <button className="text-sm text-white underline decoration-[#0df2f2]/50 underline-offset-4 transition-colors hover:text-[#0df2f2]">
                Personalizar cálculo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
