'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AnimatedCounter } from '@/components/ui/animated-counter';

const sliderClassName =
  'h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-[#0df2f2] hover:accent-cyan-300 ' +
  'focus-visible:outline-none ' +
  '[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#0df2f2] [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-cyan-50/40 [&::-webkit-slider-thumb]:shadow-[0_0_0_3px_rgba(13,242,242,0.18),0_0_18px_rgba(13,242,242,0.65)] ' +
  'hover:[&::-webkit-slider-thumb]:shadow-[0_0_0_3px_rgba(13,242,242,0.25),0_0_24px_rgba(13,242,242,0.85)] ' +
  'focus-visible:[&::-webkit-slider-thumb]:shadow-[0_0_0_4px_rgba(13,242,242,0.28),0_0_28px_rgba(13,242,242,0.9)] ' +
  '[&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-[#0df2f2] [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-cyan-50/40 [&::-moz-range-thumb]:shadow-[0_0_0_3px_rgba(13,242,242,0.18),0_0_18px_rgba(13,242,242,0.65)] ' +
  'hover:[&::-moz-range-thumb]:shadow-[0_0_0_3px_rgba(13,242,242,0.25),0_0_24px_rgba(13,242,242,0.85)] ' +
  'focus-visible:[&::-moz-range-thumb]:shadow-[0_0_0_4px_rgba(13,242,242,0.28),0_0_28px_rgba(13,242,242,0.9)]';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export function RoiCalculator() {
  const [rawPatients, setRawPatients] = useState(15);
  const [ticketValue, setTicketValue] = useState(15000);

  const patients = useDebounce(rawPatients, 200);
  const debouncedTicket = useDebounce(ticketValue, 200);

  const calculations = useMemo(() => {
    const monthlyRevenue = patients * debouncedTicket;
    const yearlyRevenue = monthlyRevenue * 12;
    return {
      monthly: monthlyRevenue,
      yearly: yearlyRevenue,
    };
  }, [patients, debouncedTicket]);

  const formattedTicket = useMemo(
    () => ticketValue.toLocaleString('pt-BR'),
    [ticketValue]
  );

  const handlePatientChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setRawPatients(Number(e.target.value));
    },
    []
  );

  const handleTicketChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setTicketValue(Number(e.target.value));
    },
    []
  );

  return (
    <section
      id="roi"
      className="mx-auto mb-10 w-full max-w-7xl scroll-mt-24 px-4 py-12"
    >
      <div className="glass-card relative overflow-hidden rounded-3xl border border-[#0df2f2]/20 bg-slate-950/40 p-6 md:p-10">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0df2f2]/10 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex w-full flex-col gap-6 md:w-1/2">
            <div>
              <h2 className="mb-2 text-2xl font-bold text-white">
                Calculadora de ROI
              </h2>
              <p className="text-gray-400">
                Calcule o impacto da ociosidade de centro cirúrgico e o ganho com
                mais Taxa de Comparecimento (Show-rate).
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white">
                  Pacientes perdidos/mês
                </label>
                <span className="rounded bg-[#0df2f2]/10 px-2 py-1 text-sm font-bold text-[#0df2f2]">
                  {rawPatients}
                </span>
              </div>
              <input
                className={sliderClassName}
                max="50"
                min="0"
                type="range"
                value={rawPatients}
                onChange={handlePatientChange}
              />
              <div className="flex justify-between font-mono text-[10px] text-gray-500">
                <span>0</span>
                <span>25</span>
                <span>50+</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-white">
                  Ticket médio (R$)
                </label>
                <span className="rounded bg-[#0df2f2]/10 px-2 py-1 text-sm font-bold text-[#0df2f2]">
                  R$ {formattedTicket}
                </span>
              </div>
              <input
                className={sliderClassName}
                max="50000"
                min="5000"
                step="1000"
                type="range"
                value={ticketValue}
                onChange={handleTicketChange}
              />
              <div className="flex justify-between font-mono text-[10px] text-gray-500">
                <span>R$ 5k</span>
                <span>R$ 25k</span>
                <span>R$ 50k</span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="group relative overflow-hidden rounded-xl border border-white/5 bg-slate-900/80 p-6 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="relative z-10 mb-1 text-sm uppercase tracking-wider text-gray-400">
                Potencial de Receita Anual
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
                  value={calculations.yearly}
                  prefix="R$ "
                  decimals={0}
                />
              </div>
              <p className="relative z-10 mt-2 flex items-center justify-center gap-1 text-xs text-green-400">
                <ArrowUp className="text-sm" />
                Recuperável anualmente
              </p>
            </div>

            <p className="mt-4 text-center text-xs text-gray-500 italic">
              Simulação. Ajuste ticket e conversão para sua clínica.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
