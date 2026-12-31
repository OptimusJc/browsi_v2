import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={cn(
      "mb-4 overflow-hidden transition-all duration-300 rounded-[2rem]",
      isOpen ? "bg-overlay/10" : "bg-overlay/5 hover:bg-overlay/10"
    )}>
      <button
        onClick={onClick}
        className="w-full p-8 flex items-center justify-between text-left group"
      >
        <span className={cn(
          "text-xl md:text-2xl font-bold tracking-tight pr-8 transition-colors",
          isOpen ? "text-accent" : "text-foreground"
        )}>
          {question}
        </span>
        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300",
          isOpen ? "bg-primary rotate-45" : "bg-overlay/10 group-hover:bg-primary/20"
        )}>
          <ArrowUpRight className={cn(
            "w-5 h-5 transition-colors",
            isOpen ? "text-on-primary" : "text-foreground group-hover:text-accent"
          )} />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="px-8 pb-8 text-neutral-400 text-lg leading-relaxed">
              {answer.split('**').map((part, i) => 
                i % 2 === 1 ? <strong key={i} className="text-accent">{part}</strong> : part
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface AccordionProps {
  items: { question: string; answer: string }[];
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="w-full">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  );
};
