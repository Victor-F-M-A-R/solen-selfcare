'use client';

import { useState } from 'react';
import { Calendar, MessageCircle } from 'lucide-react';
import { SchedulingModal } from '@/components/ui/scheduling-modal';
import { getWhatsAppUrl } from '@/lib/contact';
import { trackLead } from '@/lib/analytics';

export function MobileBottomBar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center gap-2 border-t border-white/10 bg-slate-950/95 p-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur-lg lg:hidden">
        <button
          onClick={() => {
            trackLead({ source: 'bottom-bar' });
            setIsModalOpen(true);
          }}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#0df2f2] py-3 text-slate-950 font-semibold hover:bg-cyan-300 transition-colors"
        >
          <Calendar className="h-5 w-5" />
          Agendar demonstração
        </button>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackLead({ source: 'bottom-bar-whatsapp' })}
          className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3 text-white font-semibold hover:bg-green-500 transition-colors"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
      </div>

      <SchedulingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
