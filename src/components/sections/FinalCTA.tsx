'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { SchedulingModal } from '@/components/ui/scheduling-modal';
import { WhatsAppButton } from '@/components/ui/whatsapp-button';
import { trackLead } from '@/lib/analytics';

export function FinalCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScheduleClick = () => {
    trackLead({ source: 'final-cta' });
    setIsModalOpen(true);
  };

  return (
    <>
      <section className="relative mx-auto w-full max-w-7xl px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-[#0df2f2]/20 bg-gradient-to-br from-slate-900 to-slate-950 p-8 md:p-12 lg:p-16"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full bg-[#0df2f2]/10 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full bg-cyan-700/10 blur-[100px]" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0df2f2]/30 bg-[#0df2f2]/10 px-4 py-1.5">
              <Sparkles className="h-4 w-4 text-[#0df2f2]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0df2f2]">
                PILOTO FUNDADOR • vagas limitadas
              </span>
            </div>

            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl lg:text-5xl">
              Agende sua demonstração e valide o piloto na sua{' '}
              <span className="bg-gradient-to-r from-[#0df2f2] to-cyan-200 bg-clip-text text-transparent">
                agenda cirúrgica
              </span>
            </h2>

            <p className="mb-8 max-w-xl text-gray-400">
              Em 15 minutos, mapeamos sua triagem de leads FUE/FUT, regras de
              resposta e integração com calendário. Sem trocar seu sistema.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handleScheduleClick}
                className="group flex items-center justify-center gap-2 rounded-xl bg-[#0df2f2] px-8 py-4 text-base font-bold text-slate-950 shadow-[0_0_30px_rgba(13,242,242,0.4)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(13,242,242,0.6)]"
              >
                <Calendar className="h-5 w-5" />
                <span>Agendar demonstração</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <WhatsAppButton variant="outline" trackingSource="final-cta-whatsapp" />
            </div>

            <p className="mt-6 flex items-center gap-2 text-xs text-gray-500">
              <MessageCircle className="h-3.5 w-3.5 text-green-500" />
              Resposta no WhatsApp em até 5 min (horário comercial)
            </p>
          </div>
        </motion.div>
      </section>

      <SchedulingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
