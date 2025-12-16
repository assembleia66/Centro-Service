import React from 'react';
import { Button } from '../components/Button';

interface WelcomeProps {
  onStart: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="relative h-full min-h-screen w-full flex flex-col bg-background-dark overflow-hidden animate-fade-in">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: "url('/hero3_opt.jpg')" }}
      ></div>

      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent"></div>

      <div className="relative z-10 flex-1 flex flex-col justify-end p-6 pb-10 items-center text-center">
        <div className="flex items-center gap-2 mb-6 animate-slide-up">
          <div className="bg-primary/20 p-2 rounded-full backdrop-blur-sm border border-primary/30">
            <span className="material-symbols-outlined text-primary text-4xl">ac_unit</span>
          </div>
        </div>

        <h1 className="text-white text-4xl font-bold mb-4 leading-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
          A solução inteligente <br />
          <span className="text-primary">para seu conforto</span>
        </h1>

        <p className="text-gray-300 text-base mb-10 max-w-xs mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Diagnóstico rápido com IA, suporte via chat e os melhores especialistas para seu equipamento.
        </p>

        <div className="w-full max-w-sm animate-slide-up space-y-3" style={{ animationDelay: '0.3s' }}>
          <Button fullWidth onClick={onStart}>
            Vamos Começar
          </Button>
          <p className="text-xs text-gray-500 mt-4">
            Ao continuar, você aceita nossos termos de serviço.
          </p>
        </div>
      </div>
    </div>
  );
};
