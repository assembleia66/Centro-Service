import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const whatsappReviews = [
    '/whatsapp_review_1_1764244625643.png',
    '/whatsapp_review_2_1764244654361.png',
    '/whatsapp_review_3_1764244673848.png',
    '/whatsapp_review_4_1764244712570.png',
    '/whatsapp_review_5_1764244739251.png',
];

export const WhatsAppCarousel: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % whatsappReviews.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + whatsappReviews.length) % whatsappReviews.length);
    };

    return (
        <div className="bg-white rounded-xl shadow-lg relative overflow-hidden h-full flex flex-col">
            {/* Carousel Container */}
            <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-white">
                <div className="relative w-full max-w-sm mx-auto">
                    {/* WhatsApp Screenshot */}
                    <img
                        src={whatsappReviews[currentIndex]}
                        alt={`Conversa WhatsApp ${currentIndex + 1}`}
                        className="w-full h-auto rounded-3xl shadow-2xl"
                    />
                </div>
            </div>

            {/* Navigation Controls */}
            <div className="p-6 bg-white border-t border-gray-100">
                <div className="flex items-center justify-between">
                    {/* Previous Button */}
                    <button
                        onClick={prevSlide}
                        className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:bg-brand-orange hover:text-white hover:border-transparent transition-all"
                        aria-label="Anterior"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    {/* Dots Indicator */}
                    <div className="flex gap-2">
                        {whatsappReviews.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                        ? 'bg-brand-orange w-6'
                                        : 'bg-gray-300 hover:bg-gray-400'
                                    }`}
                                aria-label={`Ir para conversa ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={nextSlide}
                        className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-md hover:bg-brand-darkOrange transition-all"
                        aria-label="Próximo"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

                {/* Counter */}
                <div className="text-center mt-4 text-sm text-gray-500">
                    Conversa {currentIndex + 1} de {whatsappReviews.length}
                </div>
            </div>
        </div>
    );
};
