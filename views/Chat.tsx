import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { sendMessageToAI } from '../services/aiService';

interface ChatProps {
  onBack: () => void;
  onSchedule: () => void;
}

export const Chat: React.FC<ChatProps> = ({ onBack, onSchedule }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model',
      text: 'Olá! Sou seu técnico virtual da Centro Service. Vou te ajudar a identificar o problema. Para começar, qual equipamento está com defeito?',
      suggestions: ['Ar Condicionado', 'Geladeira']
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Call Service
    const response = await sendMessageToAI(messages.concat(userMsg), text);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: response.text,
      suggestions: response.suggestions
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMsg]);
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion.includes("Agendar no App")) {
      onSchedule();
      return;
    }
    handleSend(suggestion);
  };

  return (
    <div className="flex flex-col h-full bg-background-light animate-fade-in relative">
      {/* Header */}
      <div className="flex items-center bg-white/80 backdrop-blur-md p-4 border-b border-gray-200 sticky top-0 z-10">
        <button onClick={onBack} className="text-gray-600 hover:bg-gray-100 p-2 rounded-full mr-2">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div className="flex-1 text-center pr-10">
          <h2 className="text-lg font-bold text-gray-800">Diagnóstico Inteligente</h2>
          <p className="text-xs text-primary font-medium flex items-center justify-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Técnico Virtual
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-40 scroll-smooth">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`flex items-end gap-2 max-w-[90%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'model' ? 'bg-white border border-gray-200' : 'bg-primary'}`}>
                {msg.role === 'model' ? (
                  <img src="/favicon_opt.jpg" alt="Bot" className="w-5 h-5" />
                ) : (
                  <span className="material-symbols-outlined text-white text-sm">person</span>
                )}
              </div>

              {/* Bubble */}
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                ? 'bg-primary text-white rounded-br-none'
                : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                }`}>
                {msg.text}
              </div>
            </div>

            {/* Response Cards (Suggestions) */}
            {msg.role === 'model' && msg.suggestions && msg.suggestions.length > 0 && msg.id === messages[messages.length - 1].id && !isTyping && (
              <div className="mt-3 pl-10 w-full max-w-[90%] animate-fade-in flex flex-col gap-2">
                <p className="text-xs text-gray-400 font-medium ml-1 mb-1">Sugestões de resposta:</p>
                {msg.suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full bg-white border border-gray-200 hover:border-primary hover:bg-primary/5 text-gray-700 hover:text-primary px-4 py-3 rounded-xl text-sm font-medium shadow-sm transition-all duration-200 text-left flex items-center justify-between group active:scale-[0.98]"
                  >
                    {suggestion}
                    <span className="material-symbols-outlined text-gray-300 group-hover:text-primary text-lg">arrow_forward</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-end gap-2">
            <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm">
              <img src="https://cdn-icons-png.flaticon.com/512/4712/4712035.png" alt="Bot" className="w-5 h-5" />
            </div>
            <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none border border-gray-100 flex gap-1 items-center h-10 shadow-sm">
              <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '-0.3s' }}></div>
              <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '-0.15s' }}></div>
              <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 p-4 pb-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">

        {/* Quick Schedule Button (Floating) */}
        {!isTyping && messages.length > 2 && (
          <div className="absolute -top-14 left-0 w-full px-4 flex justify-center pointer-events-none animate-slide-up">
            <button
              onClick={onSchedule}
              className="pointer-events-auto shadow-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-bold px-6 py-2.5 rounded-full flex items-center gap-2 hover:brightness-110 transition-all transform hover:-translate-y-1 active:scale-95"
            >
              <span className="material-symbols-outlined text-lg">calendar_month</span>
              Agendar Visita Técnica
            </button>
          </div>
        )}

        <div className="flex gap-3 items-center">
          <div className="relative flex-1">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
              placeholder="Descreva o problema..."
              className="w-full bg-gray-100 text-gray-900 rounded-2xl pl-4 pr-10 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white border border-transparent focus:border-primary/20 transition-all"
            />
          </div>
          <button
            onClick={() => handleSend(inputText)}
            disabled={!inputText.trim() || isTyping}
            className="w-12 h-12 bg-primary rounded-2xl text-white flex items-center justify-center shadow-lg hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
          >
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};