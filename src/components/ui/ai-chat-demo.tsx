"use client";

import { Bot, Video, Phone } from "lucide-react";

export function AiChatDemo() {
  return (
    <div className="glass-card relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-4 backdrop-blur-md">
      {/* Header */}
      <div className="mb-4 flex items-center gap-3 border-b border-white/5 pb-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0df2f2]/30 bg-[#0df2f2]/20">
          <Bot className="h-5 w-5 text-[#0df2f2]" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Solen AI Agent</p>
          <p className="text-xs text-[#0df2f2]">Online agora</p>
        </div>
        <div className="ml-auto flex gap-2">
          <Video className="h-4 w-4 text-gray-500" />
          <Phone className="h-4 w-4 text-gray-500" />
        </div>
      </div>

      {/* Chat Body */}
      <div className="flex flex-col gap-3 text-sm">
        <div className="max-w-[85%] self-start">
          <div className="rounded-2xl rounded-tr-none bg-slate-800 p-3 text-gray-200 shadow-sm">
            Olá! Vi que você tem interesse no transplante FUE. Gostaria de
            agendar uma avaliação gratuita?
          </div>
          <span className="ml-1 mt-1 text-[10px] text-gray-500">10:42</span>
        </div>
        <div className="flex max-w-[85%] flex-col items-end self-end">
          <div className="rounded-2xl rounded-tl-none bg-[#0df2f2] p-3 font-medium text-slate-950 shadow-sm">
            Sim, por favor. Tenho disponibilidade na próxima terça.
          </div>
          <span className="mr-1 mt-1 text-[10px] text-gray-500">10:43</span>
        </div>
        <div className="max-w-[85%] self-start">
          <div className="flex items-center gap-2 rounded-2xl rounded-tr-none bg-slate-800 p-3 text-gray-200 shadow-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0df2f2]"></span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0df2f2] delay-200"></span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0df2f2] delay-400"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
