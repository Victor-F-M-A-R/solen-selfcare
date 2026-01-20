import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Features } from '@/components/sections/Features';
import { Integrations } from '@/components/sections/Integrations';
import { Security } from '@/components/sections/Security';
import { RoiAndChartLazy } from '@/components/sections/RoiAndChartLazy';
import { FAQ } from '@/components/sections/FAQ';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { MobileBottomBar } from '@/components/ui/mobile-bottom-bar';

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-slate-950 pb-24 pt-16 lg:pb-0">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[300px] w-[300px] rounded-full bg-[#0df2f2]/15 blur-[100px]" />
        <div className="absolute right-0 top-[20%] h-[400px] w-[400px] translate-x-1/2 rounded-full bg-[#0df2f2]/10 blur-[100px] opacity-60" />
      </div>

      <Navbar />

      <Hero />
      <HowItWorks />
      <RoiAndChartLazy />
      <Features />
      <Integrations />
      <Security />

      <FAQ />
      <FinalCTA />

      <footer className="relative z-10 mt-auto border-t border-white/5 bg-slate-950 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <div className="mb-4 flex items-center justify-center gap-2 opacity-50">
            <div className="flex items-center justify-center rounded bg-[#0df2f2]/20 p-1">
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
                className="lucide lucide-zap text-[#0df2f2]"
              >
                <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              SOLEN
            </span>
          </div>
          <p className="text-xs text-gray-600">
            (c) 2024 Solen AI. Todos os direitos reservados. <br />
            Designed for High-Performance Clinics.
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-500">
            <a
              href="mailto:contato@solencorp.com.br"
              className="transition-colors hover:text-[#0df2f2]"
            >
              contato@solencorp.com.br
            </a>
            <span>|</span>
            <a href="#" className="transition-colors hover:text-[#0df2f2]">
              Termos de Uso
            </a>
            <span>|</span>
            <a href="#" className="transition-colors hover:text-[#0df2f2]">
              Política de Privacidade
            </a>
          </div>
        </div>
      </footer>

      <MobileBottomBar />
    </main>
  );
}
