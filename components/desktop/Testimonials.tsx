import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Ricardo Mendes",
        role: "Proprietário de Restaurante",
        content: "A equipe da Centro Service salvou meu negócio! Minha câmara fria parou num sábado à noite e eles chegaram em 40 minutos. Profissionalismo e agilidade impressionantes.",
        rating: 5
    },
    {
        id: 2,
        name: "Juliana Costa",
        role: "Cliente Residencial",
        content: "Já chamei vários técnicos, mas nenhum teve o cuidado que eles tiveram. Usaram protetores nos pés, limparam tudo depois e o ar condicionado ficou gelando como novo. Nota 10!",
        rating: 5
    },
    {
        id: 3,
        name: "Carlos Eduardo",
        role: "Gerente Comercial",
        content: "Fechamos o contrato de manutenção mensal e foi a melhor decisão. Reduzimos o consumo de energia em 20% e nunca mais tivemos paradas inesperadas nos equipamentos.",
        rating: 5
    },
    {
        id: 4,
        name: "Fernanda Oliveira",
        role: "Cliente Residencial",
        content: "Honestidade rara hoje em dia. Outra empresa condenou meu aparelho, mas o técnico da Centro Service identificou que era apenas um sensor. Economizei muito!",
        rating: 5
    }
];

export const Testimonials = () => {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((curr) => (curr + 1) % testimonials.length);
    const prev = () => setCurrent((curr) => (curr - 1 + testimonials.length) % testimonials.length);

    useEffect(() => {
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100 h-full flex flex-col justify-center">
            <div className="absolute top-6 left-8 text-brand-orange opacity-10">
                <Quote size={80} />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                    <div className="flex gap-1 mb-6 text-yellow-400">
                        {[...Array(testimonials[current].rating)].map((_, i) => (
                            <Star key={i} size={20} fill="currentColor" />
                        ))}
                    </div>

                    <p className="text-lg md:text-xl text-gray-600 font-medium italic mb-8 leading-relaxed">
                        "{testimonials[current].content}"
                    </p>
                </div>

                <div className="flex justify-between items-end">
                    <div>
                        <h4 className="text-lg font-bold text-brand-blue">{testimonials[current].name}</h4>
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">{testimonials[current].role}</p>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={prev}
                            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-gray-600 hover:bg-brand-orange hover:text-white transition-all duration-300"
                            aria-label="Depoimento anterior"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={next}
                            className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-gray-600 hover:bg-brand-orange hover:text-white transition-all duration-300"
                            aria-label="Próximo depoimento"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
