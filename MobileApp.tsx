import React, { useState } from 'react';
import { ViewState } from './types';
import { Welcome } from './views/Welcome';
import { Home } from './views/Home';
import { Chat } from './views/Chat';
import { Schedule } from './views/Schedule';
import { FAQ } from './views/FAQ';
import { Contact } from './views/Contact';

const MobileApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('WELCOME');
  const [history, setHistory] = useState<ViewState[]>([]);

  // Simple Router Navigation
  const navigateTo = (view: ViewState) => {
    setHistory([...history, currentView]);
    setCurrentView(view);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(history.slice(0, -1));
      setCurrentView(prev);
    } else {
      setCurrentView('HOME');
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/5521960154135', '_blank');
  };

  const renderView = () => {
    switch (currentView) {
      case 'WELCOME':
        return <Welcome onStart={() => navigateTo('HOME')} />;
      case 'HOME':
        return <Home onNavigate={(v) => navigateTo(v as ViewState)} />;
      case 'CHAT':
        return <Chat onBack={goBack} onSchedule={() => navigateTo('SCHEDULE')} />;
      case 'SCHEDULE':
        return <Schedule onBack={goBack} onConfirm={() => {
          alert('Agendamento realizado com sucesso!');
          navigateTo('HOME');
        }} />;
      case 'FAQ':
        return <FAQ onBack={goBack} onContact={() => navigateTo('CONTACT')} />;
      case 'CONTACT':
        return <Contact onBack={goBack} />;
      default:
        return <Welcome onStart={() => navigateTo('HOME')} />;
    }
  };

  return (
    <div className="mx-auto max-w-md w-full bg-white min-h-screen shadow-2xl overflow-hidden relative">
      {renderView()}

      {/* Global Bottom Navigation (Visible on Home) */}
      {currentView === 'HOME' && (
        <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 py-2 px-2 flex justify-around items-end z-50 h-[65px]">
          <button onClick={() => { }} className="flex flex-col items-center text-primary gap-1 w-16 mb-1">
            <span className="material-symbols-outlined text-2xl">home</span>
            <span className="text-[10px] font-medium">Início</span>
          </button>

          <button onClick={() => navigateTo('CHAT')} className="flex flex-col items-center text-gray-400 gap-1 hover:text-primary transition-colors w-16 mb-1">
            <span className="material-symbols-outlined text-2xl">smart_toy</span>
            <span className="text-[10px] font-medium">IA</span>
          </button>

          {/* WhatsApp Button (Center/Floating Effect) */}
          <button onClick={openWhatsApp} className="flex flex-col items-center gap-1 group relative top-1 w-20">
            <div className="bg-[#25D366] rounded-full p-4 shadow-xl group-active:scale-95 transition-transform border-[6px] border-white flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </div>
            <span className="text-[10px] font-bold text-[#25D366] mt-1">WhatsApp</span>
          </button>

          <button onClick={() => navigateTo('SCHEDULE')} className="flex flex-col items-center text-gray-400 gap-1 hover:text-primary transition-colors w-16 mb-1">
            <span className="material-symbols-outlined text-2xl">calendar_month</span>
            <span className="text-[10px] font-medium">Agenda</span>
          </button>
          <button onClick={() => navigateTo('CONTACT')} className="flex flex-col items-center text-gray-400 gap-1 hover:text-primary transition-colors w-16 mb-1">
            <span className="material-symbols-outlined text-2xl">person</span>
            <span className="text-[10px] font-medium">Perfil</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileApp;