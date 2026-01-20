'use client';

import {
  Target,
  TrendingUp,
  Zap,
  MessageCircle,
  BrainCircuit,
  CalendarCheck,
  Bell,
  RotateCcw,
  Database,
  FileText,
  Activity,
} from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const metrics = [
  {
    label: 'Leads qualificados/mês',
    value: '150+',
    icon: Target,
    accent: 'text-[#0df2f2]',
    badge: 'bg-[#0df2f2]/15',
  },
  {
    label: 'Conversão aumentada',
    value: '+35%',
    icon: TrendingUp,
    accent: 'text-emerald-300',
    badge: 'bg-emerald-500/15',
  },
  {
    label: 'Tempo economizado/mês',
    value: '40h',
    icon: Zap,
    accent: 'text-cyan-300',
    badge: 'bg-cyan-500/15',
  },
];

const modules = [
  {
    title: 'Atendimento 24/7',
    description: 'IA responde automaticamente em segundos, dia e noite.',
    icon: MessageCircle,
    accent: 'text-blue-300',
    badge: 'bg-blue-500/15',
  },
  {
    title: 'Triagem Inteligente',
    description: 'Qualifica leads com score preditivo baseado em histórico.',
    icon: BrainCircuit,
    accent: 'text-purple-300',
    badge: 'bg-purple-500/15',
  },
  {
    title: 'Agendamento Automático',
    description: 'Propõe horários e confirma na agenda da sua recepção.',
    icon: CalendarCheck,
    accent: 'text-emerald-300',
    badge: 'bg-emerald-500/15',
  },
  {
    title: 'Confirmações e Lembretes',
    description: 'Sistema anti-no-show com lembretes automáticos.',
    icon: Bell,
    accent: 'text-amber-300',
    badge: 'bg-amber-500/15',
  },
  {
    title: 'Reativação de Leads',
    description: 'Retoma contato com leads que pararam de responder.',
    icon: RotateCcw,
    accent: 'text-rose-300',
    badge: 'bg-rose-500/15',
  },
  {
    title: 'Gestão de Lead',
    description: 'Organiza e segmenta leads automaticamente.',
    icon: Database,
    accent: 'text-cyan-300',
    badge: 'bg-cyan-500/15',
  },
  {
    title: 'Coleta de Dados',
    description: 'Reúne histórico, fotos e informações pré-consulta.',
    icon: FileText,
    accent: 'text-indigo-300',
    badge: 'bg-indigo-500/15',
  },
  {
    title: 'Follow-up Ativo',
    description: 'Acompanha leads até a conversão ou descarte.',
    icon: Activity,
    accent: 'text-orange-300',
    badge: 'bg-orange-500/15',
  },
];

export function Features() {
  return (
    <section
      id="modulos"
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-14 md:py-20"
    >
      <div className="mb-2 text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Módulos que Transformam sua Clínica
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-400">
          Ferramentas completas para cada etapa do funil de transplante capilar.
        </p>
      </div>

      <motion.div
        className="grid gap-4 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
      >
        {metrics.map((metric) => (
          <motion.div
            key={metric.label}
            variants={cardVariants}
            whileHover={{
              scale: 1.02,
              borderColor: 'rgba(34, 211, 238, 0.5)',
              boxShadow: '0 0 30px -5px rgba(6,182,212,0.3)',
            }}
            className="glass-card flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-5 text-center"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${metric.badge}`}
            >
              <metric.icon className={`h-6 w-6 ${metric.accent}`} />
            </div>
            <p className="text-xs uppercase tracking-widest text-gray-400">
              {metric.label}
            </p>
            <p className="text-3xl font-bold text-white md:text-4xl">
              {metric.value}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
      >
        {modules.map((module) => (
          <motion.div
            key={module.title}
            variants={cardVariants}
            whileHover={{
              scale: 1.02,
              borderColor: 'rgba(34, 211, 238, 0.4)',
              boxShadow: '0 0 24px -8px rgba(6,182,212,0.25)',
            }}
            className="glass-card flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${module.badge}`}
            >
              <module.icon className={`h-5 w-5 ${module.accent}`} />
            </div>
            <h3 className="text-base font-semibold text-white">
              {module.title}
            </h3>
            <p className="text-sm text-gray-400">{module.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
