'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqItems = [
  {
    question: 'Como funciona o piloto fundador?',
    answer:
      'Vagas limitadas para clínicas de transplante capilar. Configuramos a Triagem de Leads FUE/FUT, regras de resposta e integração com calendário em até 48h. Você valida o fluxo antes de escalar.',
  },
  {
    question: 'A Solen substitui minha recepcionista?',
    answer:
      'Não. A Solen faz o primeiro contato, qualifica e agenda. Quando precisa, faz escalonamento humano com contexto completo. Sua equipe assume só no momento certo.',
  },
  {
    question: 'Preciso trocar meu sistema atual?',
    answer:
      'Não. A Solen opera via WhatsApp e integra com sua agenda (Cal.com, Calendly, Google ou Outlook) e webhooks. Seu processo continua o mesmo.',
  },
  {
    question: 'Como vocês lidam com LGPD?',
    answer:
      'Minimização de dados, controle de acesso e logs de auditoria. Você define o que a IA pode responder e tem termos/política prontos para o paciente.',
  },
  {
    question: 'Como a Solen reduz no-show?',
    answer:
      'Confirmações automáticas, lembretes e follow-up até o comparecimento. O resultado é aumento da Taxa de Comparecimento (Show-rate) e menos ociosidade de centro cirúrgico.',
  },
  {
    question: 'Quanto tempo leva para implementar?',
    answer:
      'Onboarding e ajustes em 24–48h. Mapeamos CAC, ticket médio e regras para ativar a automação sem impactar sua operação.',
  },
];

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#0df2f2]"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-white sm:text-lg">
          {question}
        </span>
        <ChevronDown
          className={cn(
            'h-5 w-5 flex-shrink-0 text-[#0df2f2] transition-transform duration-300',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-gray-400 sm:text-base">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative mx-auto w-full max-w-4xl scroll-mt-24 px-4 py-16 md:py-24"
    >
      <div className="mb-12 text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#0df2f2]/30 bg-[#0df2f2]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0df2f2]">
          <HelpCircle className="h-3.5 w-3.5" />
          Dúvidas
        </span>
        <h2 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Perguntas frequentes
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          Respostas objetivas para clínicas de transplante capilar.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-white/10 bg-slate-900/50 px-6"
      >
        {faqItems.map((item, index) => (
          <FAQItem
            key={index}
            question={item.question}
            answer={item.answer}
            isOpen={openIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </motion.div>

      <p className="mt-8 text-center text-sm text-gray-500">
        Não encontrou o que procura?{' '}
        <a
          href="mailto:contato@solencorp.com.br"
          className="text-[#0df2f2] hover:underline"
        >
          Fale com a gente
        </a>
      </p>
    </section>
  );
}
