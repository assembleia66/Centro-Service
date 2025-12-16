import React from 'react';
import { Button } from '../components/Button';

interface ContactProps {
  onBack: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-background-light animate-fade-in">
      <div className="flex items-center bg-white p-4 border-b border-gray-200">
        <button onClick={onBack} className="text-gray-600 hover:bg-gray-100 p-2 rounded-full mr-2">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold text-gray-800 flex-1 text-center pr-10">Fale Conosco</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-primary text-3xl">headset_mic</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Atendimento Imediato</h3>
          <p className="text-gray-500 text-sm mb-6">Estamos prontos para te ajudar com agilidade.</p>

          <div className="space-y-3">
            <Button fullWidth variant="whatsapp" icon="chat">Conversar no WhatsApp</Button>
            <Button fullWidth variant="secondary" icon="call">Ligar Agora</Button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">Envie uma mensagem</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Nome</label>
              <input type="text" className="w-full rounded-lg border-gray-300 bg-white h-11 px-4 text-sm focus:ring-primary focus:border-primary" placeholder="Seu nome" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Email</label>
              <input type="email" className="w-full rounded-lg border-gray-300 bg-white h-11 px-4 text-sm focus:ring-primary focus:border-primary" placeholder="email@exemplo.com" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Mensagem</label>
              <textarea rows={4} className="w-full rounded-lg border-gray-300 bg-white p-3 text-sm focus:ring-primary focus:border-primary" placeholder="Como podemos ajudar?"></textarea>
            </div>
            <Button fullWidth type="submit">Enviar Mensagem</Button>
          </form>
        </div>

        <div className="text-center pt-4 pb-8">
          <p className="text-gray-400 text-xs">Rua da Assembleia, 66 - Centro - Rio de Janeiro</p>
          <p className="text-gray-400 text-xs mt-1">Tel: (21) 96015-4135</p>
        </div>
      </div>
    </div>
  );
};
