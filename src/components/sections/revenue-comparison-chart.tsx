"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const data = [
  { name: "Jan", tradicional: 150000, solen: 180000 },
  { name: "Fev", tradicional: 155000, solen: 210000 },
  { name: "Mar", tradicional: 160000, solen: 250000 },
  { name: "Abr", tradicional: 165000, solen: 290000 },
  { name: "Mai", tradicional: 170000, solen: 340000 },
  { name: "Jun", tradicional: 175000, solen: 400000 },
];

const formatCurrency = (value: number) => {
  if (value >= 1000) {
    return `R$ ${(value / 1000).toFixed(0)}k`;
  }
  return `R$ ${value}`;
};

const formatTooltipValue = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    dataKey: string;
    color: string;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-white/10 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">
          {label}
        </p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-300">
              {entry.dataKey === "solen" ? "Com IA" : "Tradicional"}:
            </span>
            <span className="text-sm font-bold text-white">
              {formatTooltipValue(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function RevenueComparisonChart() {
  const [isSolenActive, setIsSolenActive] = useState(false);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10">
      <div className="glass-card rounded-3xl border border-white/5 bg-slate-950/40 p-6 md:p-10">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <h2 className="mb-1 text-2xl font-bold text-white">
              Projeção de Faturamento
            </h2>
            <p className="text-sm text-gray-400">
              Comparativo real: Clínica Tradicional vs. Clínica Automatizada
            </p>
          </div>
          <div className="flex items-center space-x-3 rounded-full border border-white/5 bg-slate-900/50 p-3">
            <Label
              htmlFor="mode-toggle"
              className={`cursor-pointer text-xs font-medium ${!isSolenActive ? "text-white" : "text-gray-500"}`}
            >
              Tradicional
            </Label>
            <Switch
              id="mode-toggle"
              checked={isSolenActive}
              onCheckedChange={setIsSolenActive}
            />
            <Label
              htmlFor="mode-toggle"
              className={`cursor-pointer text-xs font-bold transition-colors ${isSolenActive ? "text-[#0df2f2]" : "text-gray-500"}`}
            >
              Com IA
            </Label>
          </div>
        </div>

        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorTradicional" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorSolen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0df2f2" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0df2f2" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
                opacity={0.4}
                vertical={false}
              />

              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 12, fontFamily: "Inter" }}
                dy={10}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 12, fontFamily: "Inter" }}
                tickFormatter={formatCurrency}
                dx={-10}
                width={70}
              />

              <Tooltip content={<CustomTooltip />} />

              {/* Área Tradicional */}
              <Area
                type="monotone"
                dataKey="tradicional"
                stroke={isSolenActive ? "#64748b" : "#f87171"}
                strokeWidth={isSolenActive ? 2 : 3}
                strokeDasharray={isSolenActive ? "5 5" : ""}
                fill={isSolenActive ? "transparent" : "url(#colorTradicional)"}
                fillOpacity={1}
                activeDot={{ r: 6, strokeWidth: 2, stroke: "#fff" }}
                animationDuration={1000}
              />

              {/* Área Solen (só renderiza se active) */}
              {isSolenActive && (
                <Area
                  type="monotone"
                  dataKey="solen"
                  stroke="#0df2f2"
                  strokeWidth={3}
                  fill="url(#colorSolen)"
                  fillOpacity={1}
                  activeDot={{
                    r: 8,
                    stroke: "rgba(13, 242, 242, 0.4)",
                    strokeWidth: 4,
                    fill: "#0df2f2",
                  }}
                  animationDuration={1000}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legenda */}
        <div className="mt-6 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div
              className={`h-3 w-3 rounded-full ${isSolenActive ? "bg-slate-500" : "bg-red-400"}`}
            />
            <span className="text-xs text-gray-400">Clínica Tradicional</span>
          </div>
          {isSolenActive && (
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-[#0df2f2] shadow-[0_0_8px_rgba(13,242,242,0.6)]" />
              <span className="text-xs font-medium text-[#0df2f2]">
                Clínica com IA
              </span>
            </div>
          )}
        </div>

        {isSolenActive && (
          <div className="mt-6 rounded-xl border border-[#0df2f2]/20 bg-[#0df2f2]/5 p-4 text-center">
            <p className="text-sm text-gray-300">
              Diferença acumulada em 6 meses:{" "}
              <span className="font-bold text-[#0df2f2]">
                + R$ 405.000
              </span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
