"use client";

import { Bot } from "lucide-react";

export function StitchChatDemo() {
  return (
    <div className="flex h-full flex-col bg-[#0b141a] overflow-hidden">
      {/* WhatsApp Header */}
      <div className="z-40 flex w-full items-center justify-between border-b border-gray-700/50 bg-[#1f2c33] px-4 py-2.5 shadow-sm flex-shrink-0">
        <div className="flex items-center space-x-3 flex-1">
          <button className="text-[#0df2f2] hover:opacity-70 -ml-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex items-center space-x-2.5 flex-1 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-600 bg-gradient-to-br from-[#0df2f2] to-cyan-600">
                <Bot className="h-4 w-4 text-slate-950" />
              </div>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#1f2c33] bg-green-500" />
            </div>
            <div className="flex flex-col min-w-0 flex-1">
              <h1 className="text-sm font-semibold leading-tight text-white truncate">SOLEN AI</h1>
              <span className="text-[10px] font-medium text-[#0df2f2]">online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4 text-[#0df2f2] flex-shrink-0">
          <button>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Área de Mensagens */}
      <div
        className="relative z-10 flex-1 overscroll-contain overflow-y-auto overflow-x-hidden space-y-3 p-3 bg-[#0b141a]"
        style={{ scrollbarWidth: 'thin', scrollbarColor: '#374151 transparent' }}
        onWheel={(event) => event.stopPropagation()}
      >
        {/* Data */}
        <div className="my-2 flex justify-center">
          <span className="rounded-lg bg-slate-800/80 px-2.5 py-1 text-[10px] font-medium text-gray-300 shadow-sm">Hoje</span>
        </div>

        {/* Aviso de Criptografia */}
        <div className="mb-3 flex justify-center px-2 text-center">
          <p className="rounded-lg border border-yellow-700/30 bg-yellow-900/20 px-2.5 py-1.5 text-[9px] leading-tight text-gray-400">
            🔒 As mensagens são protegidas com a criptografia de ponta a ponta
          </p>
        </div>

        {/* Bot Mensagem 1 */}
        <div className="flex max-w-[80%] flex-col items-start space-y-1">
          <div className="relative rounded-lg rounded-tl-sm bg-[#202c33] p-2.5 text-[11px] leading-relaxed text-gray-100 shadow-sm">
            <p>Olá! Bem-vindo à <span className="font-semibold text-[#0df2f2]">Clínica SOLEN</span>. 👋</p>
            <p className="mt-1">Sou seu especialista de IA. Posso analisar sua densidade capilar ou agendar uma consulta.</p>
            <div className="mt-1 flex items-end justify-end">
              <span className="text-[9px] text-gray-500">10:00</span>
            </div>
          </div>
        </div>

        {/* User Mensagem 1 */}
        <div className="ml-auto flex max-w-[80%] flex-col items-end space-y-1">
          <div className="relative rounded-lg rounded-tr-sm bg-[#005c4b] p-2.5 text-[11px] leading-relaxed text-white shadow-sm">
            <p>Oi! Tenho interesse em transplante capilar. Noto afinamento há uns 2 anos.</p>
            <div className="mt-1 flex items-end justify-end space-x-1">
              <span className="text-[9px] text-gray-300">10:02</span>
              <span className="text-[9px] text-gray-300">✓✓</span>
            </div>
          </div>
        </div>

        {/* Bot Mensagem 2 */}
        <div className="flex max-w-[85%] flex-col items-start space-y-1">
          <div className="relative rounded-lg rounded-tl-sm bg-[#202c33] p-2.5 text-[11px] leading-relaxed text-gray-100 shadow-sm">
            <p className="mb-2">Qual área te preocupa mais?</p>
            <div className="flex flex-wrap gap-1.5">
              <button className="rounded-full border border-gray-600 bg-slate-700/50 px-2.5 py-1 text-[10px] font-medium text-[#0df2f2]">
                Entradas
              </button>
              <button className="rounded-full border border-gray-600 bg-slate-700/50 px-2.5 py-1 text-[10px] font-medium text-[#0df2f2]">
                Coroa
              </button>
              <button className="rounded-full border border-gray-600 bg-slate-700/50 px-2.5 py-1 text-[10px] font-medium text-[#0df2f2]">
                Densidade
              </button>
            </div>
            <div className="mt-1.5 flex items-end justify-end">
              <span className="text-[9px] text-gray-500">10:03</span>
            </div>
          </div>
        </div>

        {/* User Mensagem 2 */}
        <div className="ml-auto flex max-w-[75%] flex-col items-end space-y-1">
          <div className="relative rounded-lg rounded-tr-sm bg-[#005c4b] p-2.5 text-[11px] leading-relaxed text-white shadow-sm">
            <p>Principalmente as entradas e têmporas.</p>
            <div className="mt-1 flex items-end justify-end space-x-1">
              <span className="text-[9px] text-gray-300">10:04</span>
              <span className="text-[9px] text-gray-300">✓✓</span>
            </div>
          </div>
        </div>

        {/* Bot Mensagem 3 */}
        <div className="flex max-w-[85%] flex-col items-start space-y-1">
          <div className="relative rounded-lg rounded-tl-sm bg-[#202c33] p-2.5 text-[11px] leading-relaxed text-gray-100 shadow-sm">
            <p>Para restauração frontal, nossa técnica <span className="font-bold">Sapphire FUE</span> oferece resultados naturais.</p>
            <p className="mt-1.5">Posso agendar uma avaliação virtual gratuita. A <span className="font-medium text-[#0df2f2]">próxima terça às 14h</span> funciona?</p>
            <div className="mt-1 flex items-end justify-end">
              <span className="text-[9px] text-gray-500">10:04</span>
            </div>
          </div>
        </div>
      </div>

      {/* Input Bar - Compact WhatsApp Style */}
      <div className="flex-shrink-0 z-50 flex items-end gap-1 border-t border-gray-700/50 bg-[#1f2c33] px-1 py-1.5 pb-6">
        {/* + Button */}
        <button className="rounded-full p-1.5 text-[#0df2f2] transition-colors hover:bg-slate-700/50 flex-shrink-0">
          <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </button>
        
        {/* Text Input Container */}
        <div className="flex min-h-[34px] flex-1 items-center rounded-3xl border border-gray-600/40 bg-[#2a3942] pl-2 pr-1 py-1 overflow-hidden">
          <input
            className="flex-1 border-none bg-transparent p-0 text-[12px] text-white placeholder-gray-400 focus:outline-none min-w-0"
            placeholder="Mensagem"
            type="text"
            readOnly
          />
          {/* Sticker/Emoji Icon inside input */}
          <button className="p-1 text-gray-400 hover:text-[#0df2f2] transition-colors flex-shrink-0">
            <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
        
        {/* Camera Icon */}
        <button className="rounded-full p-1.5 text-[#0df2f2] transition-colors hover:bg-slate-700/50 flex-shrink-0">
          <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
        
        {/* Microphone Button - Larger, like WhatsApp */}
        <button className="rounded-full bg-[#0df2f2] p-2 text-slate-950 transition-all hover:bg-cyan-400 flex-shrink-0 mr-0.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
