'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Zap, Menu, X, Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SchedulingModal } from '@/components/ui/scheduling-modal';
import { getWhatsAppUrl } from '@/lib/contact';
import { trackLead } from '@/lib/analytics';

const navLinks = [
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#modulos', label: 'Módulos' },
  { href: '#integracoes', label: 'Integrações' },
  { href: '#seguranca', label: 'Segurança/LGPD' },
  { href: '#roi', label: 'ROI' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleScheduleClick = (source: string, closeMenu = false) => {
    trackLead({ source });
    if (closeMenu) setIsMobileMenuOpen(false);
    setIsModalOpen(true);
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 z-50 w-full transition-all duration-300',
          isScrolled
            ? 'border-b border-white/10 bg-slate-950/80 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex flex-shrink-0 items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0df2f2] to-cyan-700">
                <Zap className="h-5 w-5 text-slate-950" fill="currentColor" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                SOLEN
              </span>
            </Link>

            <div className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-slate-300 transition-colors hover:text-[#0df2f2]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex">
              <Button
                onClick={() => handleScheduleClick('navbar')}
                className="bg-[#0df2f2] text-slate-950 hover:bg-cyan-300 font-semibold shadow-[0_0_15px_rgba(13,242,242,0.3)]"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar demonstração
              </Button>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <Button
                onClick={() => handleScheduleClick('navbar-mobile')}
                size="sm"
                className="bg-[#0df2f2] text-slate-950 hover:bg-cyan-300 font-semibold text-xs px-3"
              >
                Agendar
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white hover:bg-white/10"
                aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <div
          className={cn(
            'fixed inset-0 z-[60] lg:hidden transition-opacity duration-300',
            isMobileMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
          )}
        >
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            className={cn(
              'absolute inset-0 flex flex-col bg-slate-950/95 px-6 pb-6 pt-20',
              'transition-transform duration-300',
              isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            )}
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Menu
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-full border border-white/10 p-2 text-white hover:bg-white/10"
                aria-label="Fechar menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-xl border border-white/5 px-4 py-3 text-lg font-medium text-slate-200 transition-colors hover:border-white/10 hover:text-[#0df2f2]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-auto flex flex-col gap-3">
              <Button
                onClick={() => handleScheduleClick('menu', true)}
                className="w-full bg-[#0df2f2] text-slate-950 hover:bg-cyan-300 font-semibold"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Agendar demonstração
              </Button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackLead({ source: 'menu-whatsapp' });
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-4 text-white font-semibold hover:bg-green-500 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>

      <SchedulingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
