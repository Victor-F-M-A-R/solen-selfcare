'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, X, Zap } from 'lucide-react';

const INITIAL_FORM_STATE = {
  name: '',
  clinic: '',
  whatsapp: '',
  email: '',
  instagram: '',
};

const columns = [
  {
    label: 'Disponível Agora',
    icon: Check,
    accent: 'text-emerald-300',
    badge: 'bg-emerald-500/15',
    items: [
      {
        title: 'WhatsApp Business API',
        description: 'Integração nativa com API oficial',
      },
      {
        title: 'Google Calendar',
        description: 'Sincronização automática de agendamentos',
      },
      {
        title: 'Cal.com / Calendly',
        description: 'Conexão direta com calendários populares',
      },
    ],
  },
  {
    label: 'Sob Demanda no Piloto',
    icon: Clock,
    accent: 'text-amber-300',
    badge: 'bg-amber-500/15',
    items: [
      {
        title: 'Doctoralia / Doctoralia Pro',
        description: 'Integração em fase piloto',
      },
      {
        title: 'Feegow',
        description: 'Conexão em teste',
      },
      {
        title: 'HiDoctor',
        description: 'Integração sob demanda',
      },
    ],
  },
  {
    label: 'Roadmap',
    icon: Zap,
    accent: 'text-purple-300',
    badge: 'bg-purple-500/15',
    items: [
      {
        title: 'CRM Personalizado',
        description: 'API para integrações customizadas',
      },
      {
        title: 'Sistemas Legados',
        description: 'Conector universal em desenvolvimento',
      },
      {
        title: 'Telemedicina',
        description: 'Plataformas de consulta remota',
      },
    ],
    footer: 'Em desenvolvimento',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export function Integrations() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  const isFormValid =
    formData.name.trim() &&
    formData.clinic.trim() &&
    formData.whatsapp.trim() &&
    formData.email.trim();

  const handleClose = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [handleClose, isModalOpen]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid) return;

    const targetNumber = '11996548758';
    const normalizedNumber = targetNumber.startsWith('55')
      ? targetNumber
      : `55${targetNumber}`;
    const message = 'olá, gostaria de solicitar uma integração';
    const url = `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    setIsModalOpen(false);
    setFormData(INITIAL_FORM_STATE);
  };

  return (
    <section
      id="integracoes"
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-16 md:py-24"
    >
      <div className="mb-12 text-center">
        <span className="mb-4 inline-block rounded-full border border-[#0df2f2]/30 bg-[#0df2f2]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0df2f2]">
          Ecossistema
        </span>
        <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Integrações
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          A Solen se conecta às ferramentas que sua clínica já usa, sem trocar
          seu sistema.
        </p>
      </div>

      <motion.div
        className="grid gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
      >
        {columns.map((column) => (
          <motion.div
            key={column.label}
            variants={itemVariants}
            className="glass-card flex h-full flex-col gap-5 rounded-2xl border border-white/10 bg-slate-950/40 p-6"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${column.badge}`}
              >
                <column.icon className={`h-5 w-5 ${column.accent}`} />
              </div>
              <h3 className="text-lg font-bold text-white">{column.label}</h3>
            </div>

            <div className="space-y-3">
              {column.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/5 bg-slate-900/50 px-4 py-3"
                >
                  <p className="text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>

            {column.footer ? (
              <div className="mt-auto border-t border-white/5 pt-3 text-xs text-gray-500">
                {column.footer}
              </div>
            ) : null}
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/40 px-6 py-5 text-center md:flex-row md:justify-between md:px-8">
        <p className="text-sm text-gray-300">
          Não encontrou sua ferramenta? Entre em contato para discutir
          integrações personalizadas.
        </p>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center rounded-xl bg-[#0df2f2] px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(13,242,242,0.3)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(13,242,242,0.45)]"
        >
          Solicitar integração
        </button>
      </div>

      {isModalOpen ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={handleClose}
            aria-hidden="true"
          />
          <div
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-2xl animate-in zoom-in-95 fade-in duration-300"
            role="dialog"
            aria-modal="true"
            aria-labelledby="integration-modal-title"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <h3
                  id="integration-modal-title"
                  className="text-lg font-bold text-white"
                >
                  Solicitar integração
                </h3>
                <p className="text-sm text-gray-400">
                  Preencha os campos para continuar no WhatsApp.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg border border-white/10 bg-white/5 p-2 text-gray-300 transition hover:border-white/20 hover:text-white"
                aria-label="Fechar modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form className="flex flex-col gap-4 p-6" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm text-gray-300">
                  Nome completo *
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-[#0df2f2]/60 focus:outline-none focus:ring-2 focus:ring-[#0df2f2]/20"
                    placeholder="Seu nome"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm text-gray-300">
                  Nome da clínica *
                  <input
                    name="clinic"
                    value={formData.clinic}
                    onChange={handleInputChange}
                    required
                    className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-[#0df2f2]/60 focus:outline-none focus:ring-2 focus:ring-[#0df2f2]/20"
                    placeholder="Nome da clínica"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm text-gray-300">
                  WhatsApp *
                  <input
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleInputChange}
                    required
                    className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-[#0df2f2]/60 focus:outline-none focus:ring-2 focus:ring-[#0df2f2]/20"
                    placeholder="(11) 99999-9999"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm text-gray-300">
                  Email principal *
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-[#0df2f2]/60 focus:outline-none focus:ring-2 focus:ring-[#0df2f2]/20"
                    placeholder="email@clinica.com"
                  />
                </label>
                <label className="flex flex-col gap-2 text-sm text-gray-300 sm:col-span-2">
                  Instagram (opcional)
                  <input
                    name="instagram"
                    value={formData.instagram}
                    onChange={handleInputChange}
                    className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-[#0df2f2]/60 focus:outline-none focus:ring-2 focus:ring-[#0df2f2]/20"
                    placeholder="@sua_clinica"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={!isFormValid}
                className="inline-flex items-center justify-center rounded-xl bg-[#0df2f2] px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(13,242,242,0.3)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(13,242,242,0.45)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continuar no WhatsApp
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </section>
  );
}
