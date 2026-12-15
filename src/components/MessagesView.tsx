import React, { useState } from 'react';
import { MessageSquare, Send, CheckCheck, Paperclip, Building, User, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface MessagesViewProps {
  lang: Language;
  initialChatTarget?: string;
}

export const MessagesView: React.FC<MessagesViewProps> = ({ lang, initialChatTarget }) => {
  const [activeContactId, setActiveContactId] = useState('tariq');
  const [inputText, setInputText] = useState('');

  const [chats, setChats] = useState({
    tariq: [
      { sender: 'buyer', text: 'Assalomu alaykum, Hurmatli Mirzayev. Dubay Carrefour tarmoqlari uchun 5 tonna qora kishmish uzumiga qiziqyapmiz. Laboratoriya xulosasi (Brix darajasi) bormi?', time: '09:30' },
      { sender: 'me', text: 'Va alaykum assalom, janob Tariq! Ha, Samarqand Ishtixon tumanidagi uzumzorimizdan yangi hosil terildi. Brix qandliligi 23.5%. GlobalG.A.P sertifikati ilova qilindi.', time: '09:42' },
      { sender: 'buyer', text: 'Juda yaxshi! Biz 1 kg uchun $1.20 narxda CIP Dubai shartlarida shartnoma tuzishga tayyormiz. Birinchi partiyani kelasi hafta jo‘nata olasizmi?', time: '10:05' },
    ],
    aleksey: [
      { sender: 'buyer', text: 'Добрый день, господин Мирзаев! Нам нужны 10 тонн розовых томатов для Food City Москва. Калибр 65-75 мм.', time: 'Kecha' },
      { sender: 'me', text: 'Здравствуйте, Алексей! Томаты отличного качества, гидропоника, плотные. Готовы упаковать в ящики по 6 кг.', time: 'Kecha' },
    ],
    hans: [
      { sender: 'buyer', text: 'Hello Mr. Mirzayev. BioFruit Germany is interested in certified organic dried apricots (Kuraga). Do you have EU organic residue test?', time: '29-okt' },
      { sender: 'me', text: 'Hello Hans! Yes, our kuraga is naturally sun-dried without sulfur. Lab report is verified under GSP+ standards.', time: '29-okt' },
    ]
  });

  const contacts = [
    {
      id: 'tariq',
      name: 'Tariq Al-Mansoor',
      company: 'Gulf Fresh Fruits LLC (Dubay)',
      flag: '🇦🇪',
      lastMsg: 'Birinchi partiyani kelasi hafta jo‘nata olasizmi?',
      time: '10:05',
      unread: 1,
    },
    {
      id: 'aleksey',
      name: 'Aleksey Smirnov',
      company: 'OOO "Agro-Treyd Moskva"',
      flag: '🇷🇺',
      lastMsg: 'Томаты отличного качества...',
      time: 'Kecha',
      unread: 0,
    },
    {
      id: 'hans',
      name: 'Hans Weber',
      company: 'BioFruit Deutschland GmbH',
      flag: '🇩🇪',
      lastMsg: 'Lab report is verified under GSP+...',
      time: '29-okt',
      unread: 0,
    },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      sender: 'me',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChats({
      ...chats,
      [activeContactId as keyof typeof chats]: [
        ...(chats[activeContactId as keyof typeof chats] || []),
        newMsg,
      ],
    });

    setInputText('');
  };

  const currentMessages = chats[activeContactId as keyof typeof chats] || [];
  const currentContact = contacts.find((c) => c.id === activeContactId) || contacts[0];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden h-[640px] flex flex-col md:flex-row">
      {/* Left Contacts Sidebar */}
      <div className="w-full md:w-80 border-r border-slate-200/80 flex flex-col bg-slate-50/50">
        <div className="p-4 border-b border-slate-200/80">
          <h3 className="font-bold text-slate-900 text-sm">
            Xaridorlar bilan muloqot
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Xalqaro savdo muzokaralari
          </p>
        </div>

        <div className="divide-y divide-slate-100 overflow-y-auto flex-1">
          {contacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => setActiveContactId(contact.id)}
              className={`w-full p-3.5 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                activeContactId === contact.id ? 'bg-emerald-50/80 border-l-4 border-emerald-600' : 'hover:bg-slate-100/60'
              }`}
            >
              <span className="text-2xl shrink-0">{contact.flag}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-xs truncate">
                    {contact.name}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">{contact.time}</span>
                </div>
                <p className="text-[11px] text-slate-500 truncate">{contact.company}</p>
                <p className="text-xs text-slate-600 truncate mt-1">{contact.lastMsg}</p>
              </div>
              {contact.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  {contact.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Right Chat Conversation Area */}
      <div className="flex-1 flex flex-col justify-between bg-white">
        {/* Contact Header */}
        <div className="p-4 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/30">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{currentContact.flag}</span>
            <div>
              <h3 className="font-bold text-slate-900 text-sm leading-tight">
                {currentContact.name}
              </h3>
              <p className="text-xs text-slate-500">{currentContact.company}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Onlayn • Verifikatsiyalangan
            </span>
          </div>
        </div>

        {/* Message Thread */}
        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {currentMessages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'me'
                    ? 'bg-emerald-800 text-white rounded-br-xs shadow-xs'
                    : 'bg-slate-100 text-slate-800 rounded-bl-xs'
                }`}
              >
                {msg.text}
              </div>
              <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400">
                <span>{msg.time}</span>
                {msg.sender === 'me' && <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />}
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200/80 flex items-center gap-2 bg-slate-50/50">
          <button
            type="button"
            onClick={() => alert("Laboratoriya xulosasi hujjati chatga biriktirildi.")}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-200/60 transition-colors"
            title="Hujjat biriktirish"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Xabaringizni yozing yoki taklif bildiring..."
            className="flex-1 px-3.5 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
          />

          <button
            type="submit"
            className="p-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
