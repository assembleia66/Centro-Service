import React, { useState } from 'react';
import { Button } from '../components/Button';

interface ScheduleProps {
  onBack: () => void;
  onConfirm: () => void;
}

export const Schedule: React.FC<ScheduleProps> = ({ onBack, onConfirm }) => {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [details, setDetails] = useState('');
  const [monthOffset, setMonthOffset] = useState(0); // 0 = mês atual, 1 = próximo mês

  // New personal info states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [equip, setEquip] = useState('Ar Condicionado');

  // Calendar - Mês com navegação
  const currentDate = new Date();
  const baseMonth = currentDate.getMonth();
  const baseYear = currentDate.getFullYear();

  // Calcular mês e ano exibido baseado no offset
  const displayMonth = (baseMonth + monthOffset) % 12;
  const displayYear = baseYear + Math.floor((baseMonth + monthOffset) / 12);
  const daysInMonth = new Date(displayYear, displayMonth + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const times = ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  const displayMonthName = `${monthNames[displayMonth]} ${displayYear}`;

  // Limpar seleção de data ao trocar de mês
  const handleMonthChange = (offset: number) => {
    setMonthOffset(offset);
    setSelectedDate(null);
  };

  const isFormValid = selectedDate && selectedTime && name.trim() && phone.trim() && address.trim();

  const handleConfirm = () => {
    const message = `Olá! Gostaria de agendar uma visita técnica.
    
*Equipamento:* ${equip}
*Data:* ${selectedDate} de ${monthNames[displayMonth]} de ${displayYear} às ${selectedTime}
*Nome:* ${name}
*Telefone:* ${phone}
*Endereço:* ${address}
*Detalhes:* ${details || 'Não informado'}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5521960154135?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    onConfirm();
  };

  return (
    <div className="flex flex-col h-full bg-background-light animate-fade-in">
      {/* Header */}
      <div className="flex items-center bg-white p-4 border-b border-gray-200">
        <button onClick={onBack} className="text-gray-600 hover:bg-gray-100 p-2 rounded-full mr-2">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold text-gray-800 flex-1 text-center pr-10">Agendar Serviço</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {/* Service Type Selection */}
        <div>
          <label className="block text-gray-700 font-bold mb-3">Qual equipamento?</label>
          <div className="flex gap-3">
            <label className="flex-1 cursor-pointer">
              <input
                type="radio"
                name="equip"
                className="peer sr-only"
                checked={equip === 'Ar Condicionado'}
                onChange={() => setEquip('Ar Condicionado')}
              />
              <div className="p-3 rounded-xl bg-white border border-gray-200 peer-checked:border-primary peer-checked:bg-primary/5 text-center transition-all shadow-sm">
                <p className="font-semibold text-gray-800 peer-checked:text-primary">Ar Condicionado</p>
              </div>
            </label>
            <label className="flex-1 cursor-pointer">
              <input
                type="radio"
                name="equip"
                className="peer sr-only"
                checked={equip === 'Geladeira'}
                onChange={() => setEquip('Geladeira')}
              />
              <div className="p-3 rounded-xl bg-white border border-gray-200 peer-checked:border-primary peer-checked:bg-primary/5 text-center transition-all shadow-sm">
                <p className="font-semibold text-gray-800 peer-checked:text-primary">Geladeira</p>
              </div>
            </label>
          </div>
        </div>

        {/* Personal Info Section */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h3 className="text-gray-800 font-bold text-base border-b border-gray-100 pb-2 mb-2">Seus Dados</h3>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Nome Completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border-gray-300 bg-gray-50 h-11 px-4 text-sm focus:bg-white focus:ring-primary focus:border-primary transition-colors"
              placeholder="Como devemos te chamar?"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Telefone / WhatsApp</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border-gray-300 bg-gray-50 h-11 px-4 text-sm focus:bg-white focus:ring-primary focus:border-primary transition-colors"
              placeholder="(00) 90000-0000"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Endereço da Visita</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-xl border-gray-300 bg-gray-50 h-11 px-4 text-sm focus:bg-white focus:ring-primary focus:border-primary transition-colors"
              placeholder="Rua, Número, Bairro..."
            />
          </div>
        </div>

        {/* Date Selection */}
        <div>
          <label className="block text-gray-700 font-bold mb-3">Selecione uma data</label>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={() => handleMonthChange(0)}
                disabled={monthOffset === 0}
                className={`p-1 rounded-full ${monthOffset === 0 ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-100 text-gray-600'}`}
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <span className="font-bold text-gray-800">{displayMonthName}</span>
              <button
                onClick={() => handleMonthChange(1)}
                disabled={monthOffset === 1}
                className={`p-1 rounded-full ${monthOffset === 1 ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-100 text-gray-600'}`}
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
            <div className="grid grid-cols-7 gap-2 text-center text-sm">
              {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => <span key={d} className="text-gray-400 text-xs font-medium">{d}</span>)}
              {days.map(d => (
                <button
                  key={d}
                  onClick={() => setSelectedDate(d)}
                  className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${selectedDate === d
                    ? 'bg-primary text-white font-bold shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                    }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Time Selection */}
        <div>
          <label className="block text-gray-700 font-bold mb-3">Horário disponível</label>
          <div className="grid grid-cols-3 gap-3">
            {times.map(t => (
              <button
                key={t}
                onClick={() => setSelectedTime(t)}
                className={`py-2 px-3 rounded-lg text-sm font-medium border transition-all ${selectedTime === t
                  ? 'bg-primary text-white border-primary shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-primary/50'
                  }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <label className="block text-gray-700 font-bold mb-3">Detalhes do problema</label>
          <textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Descreva brevemente o que está acontecendo..."
            className="w-full rounded-xl border-gray-200 bg-white p-3 text-sm focus:border-primary focus:ring-primary"
          ></textarea>
        </div>

      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <Button
          fullWidth
          onClick={handleConfirm}
          disabled={!isFormValid}
        >
          Confirmar Agendamento
        </Button>
      </div>
    </div>
  );
};