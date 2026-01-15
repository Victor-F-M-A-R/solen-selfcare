"use client";

import { ReactNode } from "react";

interface CustomMockupProps {
  children: ReactNode;
}

export function CustomMockup({ children }: CustomMockupProps) {
  return (
    <div className="relative mx-auto w-full max-w-[320px] transition-transform duration-500 hover:-translate-y-2">
      {/* Sombra de Chão (Profundidade 3D - Mais escura e distante) */}
      <div className="absolute -bottom-14 left-1/2 h-10 w-3/4 -translate-x-1/2 rounded-full bg-black/60 blur-2xl" />
      
      {/* Moldura do iPhone (Flutuando mais alto) */}
      <div 
        className="relative z-10 -translate-y-6 overflow-hidden rounded-[45px] border-[8px] border-gray-800 bg-black shadow-[0_40px_80px_-15px_rgba(0,0,0,0.7)] ring-4 ring-gray-700/50"
      >
        {/* Dynamic Island / Notch */}
        <div className="absolute left-1/2 top-0 z-50 flex h-[28px] w-[100px] -translate-x-1/2 items-center justify-center rounded-b-2xl bg-black">
          <div className="flex h-3 w-14 items-center justify-center rounded-full bg-black">
            <div className="h-1.5 w-1.5 rounded-full bg-gray-800/50" />
          </div>
        </div>

        {/* Conteúdo da Tela (Children Injetado) */}
        <div className="relative flex h-[650px] w-full flex-col bg-slate-950">
          {/* Background Pattern (Opcional) */}
          <div className="pointer-events-none absolute inset-0 z-0 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat opacity-5" />
          
          {/* Status Bar do iPhone - Authentic iOS Style */}
          <div className="z-40 flex w-full items-center justify-between bg-transparent px-5 pb-1 pt-8 text-white">
            {/* Time - Left side */}
            <span className="text-[14px] font-semibold tracking-tight">7:07</span>
            
            {/* Icons - Right side */}
            <div className="flex items-center space-x-1.5">
              {/* Cellular Signal - 4 bars with oscillating 4th bar */}
              <svg className="h-[11px] w-[17px]" viewBox="0 0 17 11" fill="currentColor">
                <rect x="0" y="7" width="3" height="4" rx="0.5"/>
                <rect x="4.5" y="5" width="3" height="6" rx="0.5"/>
                <rect x="9" y="3" width="3" height="8" rx="0.5"/>
                <rect x="13.5" y="0" width="3" height="11" rx="0.5" className="animate-pulse" style={{ animationDuration: '120s' }}/>
              </svg>
              
              {/* WiFi Icon - Authentic iOS arcs */}
              <svg className="h-[11px] w-[15px]" viewBox="0 0 15 11" fill="currentColor">
                <path d="M7.5 2C4.8 2 2.4 3.1 0.7 4.9L1.9 6.1C3.3 4.6 5.3 3.7 7.5 3.7C9.7 3.7 11.7 4.6 13.1 6.1L14.3 4.9C12.6 3.1 10.2 2 7.5 2Z" fillOpacity="0.3"/>
                <path d="M7.5 5C5.6 5 3.9 5.8 2.7 7L3.9 8.3C4.8 7.4 6.1 6.8 7.5 6.8C8.9 6.8 10.2 7.4 11.1 8.3L12.3 7C11.1 5.8 9.4 5 7.5 5Z"/>
                <circle cx="7.5" cy="10" r="1.5"/>
              </svg>
              
              {/* Battery Icon - Authentic iPhone style with tip */}
              <div className="flex items-center">
                <div className="relative flex h-[11px] w-[22px] items-center rounded-[3px] border-[1.5px] border-white/40 px-[2px]">
                  <div className="h-[6px] w-full rounded-[1.5px] bg-[#0df2f2]" />
                </div>
                {/* Battery tip (positive terminal) */}
                <div className="h-[4px] w-[1.5px] rounded-r-[1px] bg-white/40" />
              </div>
            </div>
          </div>

          {/* Conteúdo Principal (Injetado via Children) */}
          <div className="relative z-10 flex-1 overflow-hidden">
            {children}
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-1 left-1/2 z-50 h-1 w-[120px] -translate-x-1/2 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}
