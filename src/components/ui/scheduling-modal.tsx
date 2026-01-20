'use client';

import { useEffect, useCallback, useState } from 'react';
import {
  X,
  Calendar,
  ExternalLink,
  MessageCircle,
  CalendarPlus,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { getWhatsAppUrl } from '@/lib/contact';
import { trackLead, trackSchedule } from '@/lib/analytics';

interface SchedulingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CALENDAR_EMBED_URL =
  process.env.NEXT_PUBLIC_SCHEDULING_URL ?? 'https://cal.com/solen';
const CALENDAR_OPEN_URL =
  process.env.NEXT_PUBLIC_SCHEDULING_OPEN_URL ?? CALENDAR_EMBED_URL;
const CALENDAR_ADD_URL =
  process.env.NEXT_PUBLIC_SCHEDULING_ADD_URL ?? CALENDAR_OPEN_URL;

const ALLOWED_EMBED_ORIGINS = [
  'https://cal.com',
  'https://app.cal.com',
  'https://calendly.com',
];

export function SchedulingModal({ isOpen, onClose }: SchedulingModalProps) {
  const [hasBooked, setHasBooked] = useState(false);

  const handleClose = useCallback(() => {
    setHasBooked(false);
    onClose();
  }, [onClose]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    },
    [handleClose]
  );

  const handleMessage = useCallback(
    (event: MessageEvent) => {
      if (!isOpen || hasBooked) return;

      const isAllowedOrigin = ALLOWED_EMBED_ORIGINS.some((origin) =>
        event.origin.includes(origin)
      );
      if (!isAllowedOrigin) return;

      const data =
        typeof event.data === 'string'
          ? (() => {
              try {
                return JSON.parse(event.data);
              } catch {
                return { event: event.data };
              }
            })()
          : event.data;

      const rawEvent =
        typeof data === 'string'
          ? data
          : data?.event || data?.name || data?.type || '';

      const normalized = String(rawEvent).toLowerCase();
      const isBookingEvent =
        normalized.includes('booking') ||
        normalized.includes('scheduled') ||
        normalized.includes('event_scheduled');

      if (isBookingEvent) {
        setHasBooked(true);
        trackSchedule({ source: 'modal' });
      }
    },
    [hasBooked, isOpen]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      window.addEventListener('message', handleMessage);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('message', handleMessage);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, handleKeyDown, handleMessage]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={handleClose}
        aria-hidden="true"
      />

      <div
        className={cn(
          'relative z-10 flex w-full max-w-3xl flex-col overflow-hidden xl:max-w-4xl h-[min(92vh,780px)]',
          'rounded-2xl border border-white/10 bg-slate-900/95 shadow-2xl',
          'animate-in zoom-in-95 fade-in duration-300'
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0df2f2]/20">
              <Calendar className="h-5 w-5 text-[#0df2f2]" />
            </div>
            <div>
              <h2 id="modal-title" className="text-lg font-bold text-white">
                Agendar demonstração
              </h2>
              <p className="text-sm text-gray-400">
                Próximos 7 dias disponíveis
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="rounded-lg border border-red-500/30 bg-red-500/5 text-gray-300 shadow-[0_0_0_1px_rgba(239,68,68,0.25),0_0_18px_rgba(239,68,68,0.25)] transition-all hover:border-red-400/50 hover:bg-red-500/10 hover:text-white hover:shadow-[0_0_0_1px_rgba(248,113,113,0.35),0_0_22px_rgba(248,113,113,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 focus-visible:ring-offset-0"
            aria-label="Fechar modal"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 min-h-0 p-6">
          {hasBooked ? (
            <div className="flex flex-col items-center gap-4 rounded-xl border border-[#0df2f2]/20 bg-[#0df2f2]/5 p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0df2f2]/20 text-[#0df2f2]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  Agendamento confirmado
                </h3>
                <p className="text-sm text-gray-400">
                  Enviamos os detalhes para o seu e-mail.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row">
                <a
                  href={CALENDAR_ADD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLead({ source: 'schedule-add-calendar' })}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#0df2f2] px-4 py-3 text-slate-950 font-semibold hover:bg-cyan-300 transition-colors"
                >
                  <CalendarPlus className="h-5 w-5" />
                  Adicionar ao calendário
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLead({ source: 'schedule-confirm-whatsapp' })}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-white font-semibold hover:bg-green-500 transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="flex h-full min-h-0 flex-col gap-4">
                <div className="relative w-full flex-1 min-h-0 overflow-hidden rounded-xl border border-white/5 bg-slate-800/50">
                  <iframe
                    src={CALENDAR_EMBED_URL}
                    className="h-full w-full"
                    frameBorder="0"
                    title="Agendar demonstração"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackLead({ source: 'schedule-modal-whatsapp' })
                    }
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-green-500"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Prefiro falar no WhatsApp
                  </a>
                  <a
                    href={CALENDAR_OPEN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#0df2f2] px-4 py-3 font-semibold text-slate-950 shadow-[0_0_20px_rgba(13,242,242,0.3)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(13,242,242,0.45)]"
                  >
                    <CalendarPlus className="h-5 w-5" />
                    Abrir calendário completo
                  </a>
                </div>

                <p className="text-center text-xs text-gray-500">
                  Demonstração gratuita de 15 minutos • Sem compromisso
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
