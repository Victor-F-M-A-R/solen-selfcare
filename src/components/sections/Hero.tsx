'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  RefreshCcw,
  MessageCircle,
  Calendar,
} from 'lucide-react';
import { CustomMockup } from '@/components/ui/custom-mockup';
import { StitchChatDemo } from '@/components/ui/stitch-chat-demo';
import { SchedulingModal } from '@/components/ui/scheduling-modal';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { trackLead } from '@/lib/analytics';

const heroBullets = [
  {
    icon: Clock,
    text: 'Respostas em segundos (24/7) + handoff para sua recepção quando necessário',
  },
  {
    icon: Check,
    text: 'Anti-no-show com confirmações automáticas e lembretes',
  },
  {
    icon: RefreshCcw,
    text: "Reativação de leads 'mortos' sem tomar tempo da sua equipe",
  },
];

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScheduleClick = () => {
    trackLead({ source: 'hero' });
    setIsModalOpen(true);
  };

  return (
    <>
      <section
        id="hero"
        className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 lg:flex-row lg:items-center lg:gap-16 lg:py-12"
      >
        <div className="z-10 flex flex-1 flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#0df2f2]/30 bg-[#0df2f2]/10 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0df2f2] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0df2f2]" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0df2f2]">
              NOVA TECNOLOGIA • PILOTO FUNDADOR (vagas limitadas)
            </span>
          </div>

          <h1 className="text-2xl font-black leading-[1.1] tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Atendimento e Agendamento no{' '}
            <span className="bg-gradient-to-r from-[#0df2f2] to-cyan-200 bg-clip-text text-transparent">
              Piloto Automático
            </span>
            <span className="block mt-2 text-xl font-bold text-gray-300 sm:text-2xl md:text-3xl lg:text-4xl">
              — direto no WhatsApp.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
            A Solen qualifica seus leads de transplante capilar, responde dúvidas,
            coleta informações essenciais e agenda no seu calendário.
            <span className="font-medium text-white">
              {' '}
              Sua equipe só entra quando o lead está pronto para consulta.
            </span>
          </p>

          <ul className="space-y-3">
            {heroBullets.map((bullet, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#0df2f2]/20 text-[#0df2f2]">
                  <bullet.icon className="h-3.5 w-3.5" />
                </div>
                <span className="text-sm text-gray-300 sm:text-base">
                  {bullet.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
            <button
              onClick={handleScheduleClick}
              className="group relative flex items-center justify-center gap-2 rounded-xl bg-[#0df2f2] px-4 py-4 text-sm font-bold text-slate-950 shadow-[0_0_20px_rgba(13,242,242,0.3)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(13,242,242,0.5)] sm:px-6 sm:text-base"
            >
              <Calendar className="h-5 w-5" />
              <span className="whitespace-nowrap">
                Agendar demonstração (15 min)
              </span>
              <ArrowRight className="hidden h-5 w-5 transition-transform group-hover:translate-x-1 sm:block" />
            </button>
            <WhatsAppButton variant="outline" trackingSource="hero-whatsapp" />
          </div>

          <div className="flex flex-col gap-1">
            <p className="flex items-center gap-2 text-xs text-gray-500">
              <MessageCircle className="h-3.5 w-3.5 text-green-500" />
              Próximos 7 dias disponíveis • Resposta no WhatsApp em até 5 min
              (horário comercial)
            </p>
          </div>

          <div className="mt-2 rounded-lg border border-white/5 bg-white/5 px-4 py-3">
            <p className="text-xs text-gray-400">
              <span className="font-semibold text-white">Sem trocar seu sistema.</span>{' '}
              Você mantém seu processo — a Solen só acelera.
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 items-center justify-center overflow-visible">
          <div className="absolute h-[300px] w-[300px] rounded-full bg-[#0df2f2]/10 blur-[100px] md:h-[500px] md:w-[500px]" />
          <CustomMockup>
            <StitchChatDemo />
          </CustomMockup>
        </div>
      </section>

      <SchedulingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
