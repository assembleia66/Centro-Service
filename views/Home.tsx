import React from 'react';
import { Button } from '../components/Button';
import { ServiceOption } from '../types';

interface HomeProps {
  onNavigate: (view: string) => void;
}

const services: ServiceOption[] = [
  {
    id: 'ac',
    title: 'Ar Condicionado',
    description: 'Não gela, faz barulho ou vazamento? Resolvemos rápido.',
    image: '/img_a_opt.jpg',
    icon: 'ac_unit'
  },
  {
    id: 'fridge',
    title: 'Geladeiras',
    description: 'Problemas de refrigeração ou motor? Temos especialistas.',
    image: '/gela_opt.jpg',
    icon: 'kitchen'
  }
];

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full bg-background-light animate-fade-in pb-24">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 bg-white shadow-sm border-b border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-gray-500 text-sm font-medium">Bem-vindo de volta!</p>
            <h2 className="text-gray-900 text-2xl font-bold">Qual o problema hoje?</h2>
          </div>
          <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-md">
            <img src="https://picsum.photos/100/100" alt="User" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {/* Banner */}
        <div
          onClick={() => onNavigate('CHAT')}
          className="bg-background-dark rounded-2xl p-6 text-white relative overflow-hidden shadow-lg cursor-pointer group"
        >
          <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-primary rounded-full blur-[50px] opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative z-10 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              <span className="material-symbols-outlined text-primary text-sm">smart_toy</span>
              <span className="text-xs font-semibold tracking-wide">NOVO DIAGNÓSTICO IA</span>
            </div>
            <h3 className="text-xl font-bold mb-2">Não sabe o defeito?</h3>
            <p className="text-gray-300 text-sm mb-4 max-w-[80%]">Converse com nosso assistente virtual para descobrir o problema agora.</p>
            <button className="text-primary font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Iniciar Chat <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-gray-800 font-bold text-lg mb-4">Serviços Especializados</h3>
          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-32 w-full relative">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-3 left-4 text-white font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined">{service.icon}</span>
                    {service.title}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <Button variant="outline" fullWidth onClick={() => onNavigate('SCHEDULE')}>
                    Agendar Visita
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4">
          <div onClick={() => onNavigate('FAQ')} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50">
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">help</span>
            </div>
            <span className="font-semibold text-gray-700 text-sm">Dúvidas</span>
          </div>
          <div onClick={() => onNavigate('CONTACT')} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-50">
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <span className="material-symbols-outlined">support_agent</span>
            </div>
            <span className="font-semibold text-gray-700 text-sm">Contato</span>
          </div>
        </div>

      </div>
    </div>
  );
};
