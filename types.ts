export type ViewState = 'WELCOME' | 'HOME' | 'CHAT' | 'SCHEDULE' | 'FAQ' | 'CONTACT';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isTyping?: boolean;
  suggestions?: string[];
}

export interface ServiceOption {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
