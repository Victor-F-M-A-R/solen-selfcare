'use client';

import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { getWhatsAppUrl } from '@/lib/contact';
import { trackLead } from '@/lib/analytics';

interface WhatsAppButtonProps {
  variant?: 'primary' | 'outline' | 'compact';
  className?: string;
  showIcon?: boolean;
  children?: React.ReactNode;
  trackingSource?: string;
}

export function WhatsAppButton({
  variant = 'primary',
  className,
  showIcon = true,
  children = 'Falar no WhatsApp',
  trackingSource,
}: WhatsAppButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-200 rounded-xl';

  const variants = {
    primary:
      'bg-green-600 text-white hover:bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] px-6 py-3',
    outline:
      'border-2 border-green-600 text-green-500 hover:bg-green-600 hover:text-white px-6 py-3',
    compact: 'bg-green-600 text-white hover:bg-green-500 px-4 py-2 text-sm',
  };

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLead({ source: trackingSource ?? 'whatsapp' })}
      className={cn(baseStyles, variants[variant], className)}
    >
      {showIcon && <MessageCircle className="h-5 w-5" />}
      {children}
    </a>
  );
}
