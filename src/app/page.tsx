import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Features } from '@/components/sections/Features';
import { RoiCalculator } from '@/components/sections/RoiCalculator';
import { RevenueComparisonChart } from '@/components/sections/revenue-comparison-chart';

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 pt-16">
      {/* Ambient Glow - contained to prevent horizontal scroll */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[300px] w-[300px] rounded-full bg-[#0df2f2]/15 blur-[100px]" />
        <div className="absolute right-0 top-[20%] h-[400px] w-[400px] translate-x-1/2 rounded-full bg-[#0df2f2]/10 blur-[100px] opacity-60" />
      </div>

      <Navbar />
      <Hero />
      <Features />
      <RoiCalculator />
      
      <div className="w-full max-w-7xl mx-auto px-4 mt-12 mb-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Veja a Diferença no Faturamento Acumulado em 6 Meses
        </h2>
      </div>
      <RevenueComparisonChart />

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 bg-slate-950 py-8 relative z-10">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <div className="mb-4 flex items-center justify-center gap-2 opacity-50">
            <div className="flex items-center justify-center rounded bg-[#0df2f2]/20 p-1">
              {/* Simple Bolt Icon replacement for Footer */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-zap"
              >
                <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              SOLEN
            </span>
          </div>
          <p className="text-xs text-gray-600">
            © 2024 Solen AI. Todos os direitos reservados. <br />
            Designed for High-Performance Clinics.
          </p>
        </div>
      </footer>
    </main>
  );
}
