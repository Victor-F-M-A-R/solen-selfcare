"use client";

import { Bot, Send } from "lucide-react";

export function PhoneWrapper() {
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      {/* Moldura do iPhone (CSS Puro) */}
      <div className="relative overflow-hidden rounded-[3rem] border-[10px] border-slate-800 bg-black shadow-2xl shadow-cyan-500/20">
        {/* Dynamic Island */}
        <div className="absolute left-1/2 top-3 z-30 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
        
        {/* Tela do iPhone */}
        <div className="relative min-h-[580px] bg-gradient-to-b from-slate-900 to-slate-950">
          {/* Status Bar */}
          <div className="flex items-center justify-between px-6 pb-2 pt-10 text-[10px] font-medium text-white">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3C8.5 3 5.5 5 4 8l1.5 1c1.2-2.4 3.5-4 6.5-4s5.3 1.6 6.5 4L20 8c-1.5-3-4.5-5-8-5z" />
                <path d="M12 7c-2.5 0-4.5 1.5-5.5 3.5L8 11.5c.7-1.5 2-2.5 4-2.5s3.3 1 4 2.5l1.5-1C16.5 8.5 14.5 7 12 7z" />
                <circle cx="12" cy="14" r="2" />
              </svg>
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2 11h2v6H2zm4-2h2v8H6zm4-2h2v10h-2zm4-2h2v12h-2zm4-2h2v14h-2z" />
              </svg>
              <div className="flex h-3 w-6 items-center rounded-sm border border-white/50 px-0.5">
                <div className="h-1.5 w-4 rounded-sm bg-[#0df2f2]" />
              </div>
            </div>
          </div>

          {/* WhatsApp Header */}
          <div className="mx-3 flex items-center gap-3 rounded-t-xl bg-slate-800/80 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0df2f2] to-cyan-600">
              <Bot className="h-5 w-5 text-slate-950" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">Solen AI</p>
              <p className="text-[10px] text-[#0df2f2]">● Online agora</p>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="mx-3 flex flex-col gap-3 bg-slate-900/50 p-4">
            {/* Bot Message 1 */}
            <div className="max-w-[85%] self-start">
              <div className="rounded-2xl rounded-tl-sm bg-slate-700 p-3 text-xs leading-relaxed text-gray-100">
                Olá! 👋 Sou a IA da Clínica Renascer.
                <br />
                Vi que você buscou informações sobre <span className="font-bold text-[#0df2f2]">transplante FUE</span>.
              </div>
              <span className="ml-1 mt-1 text-[9px] text-gray-500">10:42</span>
            </div>

            {/* User Message */}
            <div className="flex max-w-[85%] flex-col items-end self-end">
              <div className="rounded-2xl rounded-tr-sm bg-[#0df2f2] p-3 text-xs font-medium leading-relaxed text-slate-950">
                Sim! Gostaria de saber o preço e se vocês têm horário disponível.
              </div>
              <span className="mr-1 mt-1 text-[9px] text-gray-500">10:43 ✓✓</span>
            </div>

            {/* Bot Message 2 */}
            <div className="max-w-[85%] self-start">
              <div className="rounded-2xl rounded-tl-sm bg-slate-700 p-3 text-xs leading-relaxed text-gray-100">
                Perfeito! 🗓️ Temos vagas para avaliação gratuita na <span className="font-bold">próxima terça às 14h</span>.
                <br /><br />
                Posso reservar para você?
              </div>
              <span className="ml-1 mt-1 text-[9px] text-gray-500">10:43</span>
            </div>

            {/* Typing Indicator */}
            <div className="max-w-[85%] self-start">
              <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-slate-700 px-4 py-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#0df2f2]" style={{ animationDelay: '0ms' }} />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#0df2f2]" style={{ animationDelay: '150ms' }} />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#0df2f2]" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>

          {/* Input Bar */}
          <div className="mx-3 flex items-center gap-2 rounded-b-xl bg-slate-800/80 p-3">
            <div className="flex-1 rounded-full bg-slate-700/50 px-4 py-2 text-xs text-gray-400">
              Digite uma mensagem...
            </div>
            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0df2f2] text-slate-950 transition-transform hover:scale-110">
              <Send className="h-4 w-4" />
            </button>
          </div>

          {/* Home Indicator */}
          <div className="flex justify-center pb-3 pt-4">
            <div className="h-1 w-28 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
