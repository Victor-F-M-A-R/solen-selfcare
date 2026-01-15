"use client";

import { ArrowRight } from "lucide-react";
import { CustomMockup } from "@/components/ui/custom-mockup";
import { StitchChatDemo } from "@/components/ui/stitch-chat-demo";

export function Hero() {
  return (
    <section className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-6 lg:flex-row lg:items-center lg:gap-16">
      {/* Left Column - Text Content */}
      <div className="z-10 flex flex-1 flex-col gap-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0df2f2] opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0df2f2]"></span>
          </span>
          <span className="text-xs font-medium uppercase tracking-wider text-[#0df2f2]">
            Nova Tecnologia V2.0
          </span>
        </div>
        <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl">
          Sua Clínica Operando no{" "}
          <span className="bg-gradient-to-r from-[#0df2f2] to-cyan-200 bg-clip-text text-transparent">
            Piloto Automático
          </span>
        </h1>
        <p className="max-w-lg text-lg leading-relaxed text-gray-400">
          A primeira IA generativa especializada em transplante capilar. Agende,
          trie e recupere pacientes 24/7 sem intervenção humana.
        </p>
        <div className="flex flex-col gap-4 pt-2 sm:flex-row">
          <button className="group relative flex items-center justify-center gap-2 rounded-xl bg-[#0df2f2] px-8 py-4 text-base font-bold text-slate-950 shadow-[0_0_20px_rgba(13,242,242,0.3)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(13,242,242,0.5)]">
            <span>Ver Demonstração</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Right Column - Phone Mockup */}
      <div className="relative z-10 flex flex-1 items-center justify-center overflow-visible">
        {/* Ambient Glow behind phone - contained */}
        <div className="absolute h-[300px] w-[300px] md:h-[500px] md:w-[500px] rounded-full bg-[#0df2f2]/10 blur-[100px]" />
        <CustomMockup>
          <StitchChatDemo />
        </CustomMockup>
      </div>
    </section>
  );
}
