"use client";

import { AiChatDemo } from "@/components/ui/ai-chat-demo";

export function PhoneFrame() {
  return (
    <div
      className="relative mx-auto w-full max-w-[280px] md:max-w-[320px]"
      style={{
        perspective: "1000px",
      }}
    >
      {/* 3D Transformation Wrapper */}
      <div
        className="relative transition-transform duration-500 ease-out hover:scale-105"
        style={{
          transform: "rotateY(-8deg) rotateX(3deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Phone Frame */}
        <div className="relative overflow-hidden rounded-[3rem] border-[8px] border-slate-800 bg-black shadow-2xl shadow-cyan-500/20">
          {/* Dynamic Island (Notch) */}
          <div className="absolute left-1/2 top-2 z-20 h-7 w-28 -translate-x-1/2 rounded-b-3xl rounded-t-2xl bg-black" />

          {/* Screen Bezel Glow */}
          <div className="absolute inset-0 rounded-[2.5rem] shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]" />

          {/* Screen Content */}
          <div className="relative z-10 overflow-hidden rounded-[2.5rem] bg-slate-950">
            {/* Status Bar */}
            <div className="flex items-center justify-between bg-black/50 px-6 py-2 text-[10px] text-white">
              <span className="font-medium">9:41</span>
              <div className="flex items-center gap-1">
                <svg
                  className="h-3 w-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3C8.5 3 5.5 5 4 8l1.5 1c1.2-2.4 3.5-4 6.5-4s5.3 1.6 6.5 4L20 8c-1.5-3-4.5-5-8-5z" />
                  <path d="M12 7c-2.5 0-4.5 1.5-5.5 3.5L8 11.5c.7-1.5 2-2.5 4-2.5s3.3 1 4 2.5l1.5-1C16.5 8.5 14.5 7 12 7z" />
                  <path d="M12 11c-1.5 0-2.5 1-3 2l1.5 1c.3-.6.8-1 1.5-1s1.2.4 1.5 1l1.5-1c-.5-1-1.5-2-3-2z" />
                  <circle cx="12" cy="16" r="1.5" />
                </svg>
                <svg
                  className="h-3 w-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M2 11h2v6H2v-6zm4-2h2v8H6V9zm4-2h2v10h-2V7zm4-2h2v12h-2V5zm4-2h2v14h-2V3z" />
                </svg>
                <div className="flex h-3 w-6 items-center rounded-sm border border-white/50 px-0.5">
                  <div className="h-1.5 w-4 rounded-sm bg-[#0df2f2]" />
                </div>
              </div>
            </div>

            {/* Chat Demo Content */}
            <div className="p-2">
              <AiChatDemo />
            </div>

            {/* Home Indicator */}
            <div className="flex justify-center pb-2 pt-4">
              <div className="h-1 w-28 rounded-full bg-white/20" />
            </div>
          </div>
        </div>

        {/* Reflection/Shadow on "floor" */}
        <div
          className="absolute -bottom-8 left-1/2 h-16 w-4/5 -translate-x-1/2 rounded-full bg-[#0df2f2]/10 blur-xl"
          style={{ transform: "translateX(-50%) rotateX(90deg)" }}
        />
      </div>
    </div>
  );
}
