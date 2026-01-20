'use client';

import { motion } from 'framer-motion';
import {
  MessageSquare,
  ClipboardCheck,
  CalendarPlus,
  Users,
  Bell,
  TrendingUp,
} from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: MessageSquare,
    title: 'Lead entra pelo WhatsApp',
    description: 'Resposta em',
    highlight: 'segundos',
    suffix: ', com follow-up automático.',
    color: 'from-green-500 to-green-600',
  },
  {
    number: 2,
    icon: ClipboardCheck,
    title: 'Triagem FUE/FUT com dados essenciais',
    description: 'Perguntas e',
    highlight: 'regras',
    suffix: ' definidas pela sua clínica.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    number: 3,
    icon: CalendarPlus,
    title: 'Agendamento no seu calendário',
    description: 'Solen fecha na sua',
    highlight: 'agenda',
    suffix: ' e confirma o horário.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    number: 4,
    icon: Users,
    title: 'Follow-up contínuo',
    description: 'Nutrição e respostas',
    highlight: '24/7',
    suffix: ' até o lead estar pronto.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    number: 5,
    icon: Bell,
    title: 'Anti-no-show ativado',
    description: 'Confirmações e lembretes',
    highlight: 'anti-no-show',
    suffix: ' automáticos.',
    color: 'from-cyan-500 to-cyan-600',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-16 md:py-24"
    >
      <div className="mb-12 text-center">
        <span className="mb-4 inline-block rounded-full border border-[#0df2f2]/30 bg-[#0df2f2]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0df2f2]">
          O Processo
        </span>
        <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Como funciona
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          Do primeiro contato até a consulta confirmada, sem sobrecarregar sua
          recepção.
        </p>
      </div>

      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={containerVariants}
      >
        {steps.map((step) => (
          <motion.div
            key={step.number}
            variants={itemVariants}
            className="group relative rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-all duration-300 hover:border-[#0df2f2]/30 hover:bg-slate-900/80"
          >
            <div
              className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r ${step.color} text-lg font-bold text-white shadow-lg`}
            >
              {step.number}
            </div>

            <div className="absolute right-4 top-4 opacity-10 transition-opacity group-hover:opacity-20">
              <step.icon className="h-12 w-12 text-white" />
            </div>

            <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
            <p className="text-sm text-gray-400">
              {step.description}
              {step.highlight && (
                <span className="font-semibold text-[#0df2f2]">
                  {' '}
                  {step.highlight}
                </span>
              )}
              {step.suffix}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-950/80 to-[#2a0b1a]/70 p-6 md:p-8"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/20">
                <TrendingUp className="h-6 w-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white md:text-xl">
                  Dinheiro na mesa
                </h3>
                <p className="text-sm text-gray-400">
                  O custo de não automatizar
                </p>
              </div>
            </div>
            <p className="text-gray-300">
              Se você perde{' '}
              <span className="font-bold text-red-400">10 pacientes/mês</span>,
              pode estar deixando{' '}
              <span className="font-bold text-red-400">R$ 1.800.000/ano</span> na
              mesa.
            </p>
            <p className="text-sm text-gray-400">
              A Solen é o{' '}
              <span className="font-semibold text-[#0df2f2]">
                remédio operacional
              </span>
              : velocidade + follow-up + agenda confirmada.
            </p>
          </div>

          <div className="w-full rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-center lg:w-[40%]">
            <p className="text-xs uppercase tracking-[0.3em] text-gray-400">
              Potencial de recuperação anual
            </p>
            <p className="mt-3 text-3xl font-black text-red-400 md:text-4xl">
              R$ 1.800.000
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Baseado em ticket médio de R$ 15.000
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-white/5 pt-4 text-xs text-gray-500">
          Simulação. Ajuste o ticket médio e a conversão da sua clínica para
          resultados precisos.
        </div>
      </motion.div>
    </section>
  );
}
