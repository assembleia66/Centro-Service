import React, { useState } from 'react';
import { FAQItem } from '../types';

interface FAQProps {
  onBack: () => void;
  onContact: () => void;
}

const faqs: FAQItem[] = [
  { question: "Como agendar uma visita técnica?", answer: "Você pode agendar diretamente pelo aplicativo na aba 'Agendar' ou conversar com nosso assistente virtual." },
  { question: "Quais os horários de atendimento?", answer: "Atendemos de segunda a sexta das 08:00 às 18:00 e sábados até as 12:00." },
  { question: "A visita técnica tem custo?", answer: "Sim, cobramos uma taxa de visita que é abatida caso o serviço seja aprovado." },
  { question: "Aceitam quais formas de pagamento?", answer: "Aceitamos cartões de crédito, débito, PIX e dinheiro." },
  { question: "Os serviços tem garantia?", answer: "Sim! Todos os nossos serviços possuem garantia de 90 dias para mão de obra e peças." },
];

export const FAQ: React.FC<FAQProps> = ({ onBack, onContact }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col h-full bg-background-light animate-fade-in">
      <div className="flex items-center bg-white p-4 border-b border-gray-200">
        <button onClick={onBack} className="text-gray-600 hover:bg-gray-100 p-2 rounded-full mr-2">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold text-gray-800 flex-1 text-center pr-10">Perguntas Frequentes</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300"
          >
            <button 
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-4 text-left font-medium text-gray-800"
            >
              {faq.question}
              <span className={`material-symbols-outlined transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-primary' : 'text-gray-400'}`}>
                expand_more
              </span>
            </button>
            <div 
              className={`px-4 bg-gray-50 text-gray-600 text-sm leading-relaxed overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'max-h-40 py-4 border-t border-gray-100' : 'max-h-0 py-0'
              }`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-white border-t border-gray-200 text-center">
        <p className="text-gray-500 text-sm mb-4">Ainda tem dúvidas?</p>
        <button 
          onClick={onContact}
          className="w-full bg-[#25D366] text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 hover:bg-[#20bd5a] transition-colors"
        >
           <span className="material-symbols-outlined">chat</span>
           Falar no WhatsApp
        </button>
      </div>
    </div>
  );
};
