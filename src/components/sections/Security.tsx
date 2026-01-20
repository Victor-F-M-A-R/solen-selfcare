'use client';

import { motion } from 'framer-motion';
import {
  Shield,
  Lock,
  FileText,
  Users,
  ClipboardList,
  AlertCircle,
} from 'lucide-react';

const securityItems = [
  {
    icon: FileText,
    title: 'Minimização de dados',
    description: 'Coletamos apenas o necessário para agendar e qualificar.',
  },
  {
    icon: Lock,
    title: 'Controle de acesso',
    description: 'Acesso restrito por nível de permissão da clínica.',
  },
  {
    icon: ClipboardList,
    title: 'Logs de auditoria',
    description: 'Histórico completo das interações e decisões da IA.',
  },
  {
    icon: Shield,
    title: 'Regras de resposta',
    description: 'Você define o que pode ou não pode ser dito.',
  },
  {
    icon: Users,
    title: 'Escalonamento humano',
    description: 'Casos sensíveis sobem para sua equipe com contexto.',
  },
  {
    icon: AlertCircle,
    title: 'Termos e política',
    description: 'Documentação legal clara e acessível ao paciente.',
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
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4 },
  },
};

export function Security() {
  return (
    <section
      id="seguranca"
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-16 md:py-24"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0df2f2]/5 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0df2f2]/30 bg-[#0df2f2]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0df2f2]">
            <Shield className="h-3.5 w-3.5" />
            Segurança e LGPD
          </span>
          <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            Segurança, LGPD e confiança clínica
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            Dados sensíveis protegidos por design, com governança e rastreio.
          </p>
        </div>

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={containerVariants}
        >
          {securityItems.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="group flex items-start gap-4 rounded-xl border border-white/10 bg-slate-900/50 p-5 transition-all duration-300 hover:border-[#0df2f2]/30 hover:bg-slate-900/80"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#0df2f2]/10 text-[#0df2f2] transition-colors group-hover:bg-[#0df2f2]/20">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="mb-1 font-bold text-white">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-xl border border-white/5 bg-slate-900/30 p-6 text-center sm:flex-row sm:text-left">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-[#0df2f2]/20 to-cyan-700/20">
            <Shield className="h-7 w-7 text-[#0df2f2]" />
          </div>
          <div>
            <h4 className="font-bold text-white">
              Conformidade com a Lei Geral de Proteção de Dados
            </h4>
            <p className="text-sm text-gray-400">
              Privacy by design, termos de uso e política de privacidade prontos
              para seus pacientes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
