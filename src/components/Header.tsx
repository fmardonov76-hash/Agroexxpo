import React, { useState } from 'react';
import { Search, Globe, Bell, ChevronDown, Check, Menu, X } from 'lucide-react';
import { Language, UserRole } from '../types';
import { translations } from '../i18n/translations';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  role: UserRole;
  onOpenNotifications?: () => void;
  onAddProduct: () => void;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  lang,
  setLang,
  role,
  onAddProduct,
  onToggleMobileMenu
}) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const t = translations[lang];

  const languages = [
    { code: 'uz' as Language, label: 'O‘zbekcha', short: 'UZ', flag: '🇺🇿' },
    { code: 'ru' as Language, label: 'Русский', short: 'RU', flag: '🇷🇺' },
    { code: 'en' as Language, label: 'English', short: 'EN', flag: '🇬🇧' },
  ];

  const currentRole = {
    name: role === 'admin' ? 'Administrator' : role === 'buyer' ? t.roles.buyer : t.roles.farmer,
    title: role === 'admin' ? 'AgroExport admin' : role === 'buyer' ? t.roles.buyerRole : t.roles.farmerRole,
    initials: role === 'admin' ? 'AD' : role === 'buyer' ? 'DM' : 'FM',
    color: role === 'admin' ? 'bg-slate-800 text-white' : role === 'buyer' ? 'bg-blue-800 text-white' : 'bg-emerald-800 text-white',
  };
  const currentLangObj = languages.find((l) => l.code === lang) || languages[0];

  const recentNotifications = [
    {
      id: 1,
      title: 'Yangi eksport so‘rovi: BAA (Dubay)',
      desc: 'Gulf Fresh Fruits 5,000 kg Kishmish uzumiga $1.20/kg narxda xarid taklifini yubordi.',
      time: '12 daqiqa oldin',
      unread: true,
    },
    {
      id: 2,
      title: 'Fitometrologik sertifikat tasdiqlandi',
      desc: 'Samarqand karantin inspeksiyasi #UZ-88421 sertifikatini eksportga muvofiq deb topdi.',
      time: '1 soat oldin',
      unread: true,
    },
    {
      id: 3,
      title: 'AI Bozor prognozi yangilandi',
      desc: 'Germaniyada organik quritilgan o‘rikka talab +22% ga ko‘tarildi.',
      time: '3 soat oldin',
      unread: false,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
      {/* Mobile Hamburger Button + Brand on Mobile */}
      <div className="flex items-center gap-2 md:hidden">
        <button
          onClick={onToggleMobileMenu}
          className="p-2 text-slate-700 hover:text-emerald-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          aria-label="Menyu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <span className="font-bold text-base text-slate-900 tracking-tight sm:hidden font-sans">
          Agro<span className="text-emerald-700">Export</span>
        </span>
      </div>

      {/* Desktop Search Input */}
      <div className="hidden sm:flex flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Search Toggle Icon */}
      <div className="flex sm:hidden">
        <button
          onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
          className="p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100"
          aria-label="Qidiruv"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {/* Right Controls: Language, Notifications, User Profile */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setLangMenuOpen(!langMenuOpen);
              setUserMenuOpen(false);
              setNotifOpen(false);
            }}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer"
            aria-label="Tilni tanlash"
          >
            <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500" />
            <span>{currentLangObj.short}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {langMenuOpen && (
            <div className="absolute right-0 mt-2 w-40 sm:w-44 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLang(l.code);
                    setLangMenuOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between hover:bg-emerald-50 transition-colors ${
                    lang === l.code ? 'font-semibold text-emerald-700 bg-emerald-50/50' : 'text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </div>
                  {lang === l.code && <Check className="w-4 h-4 text-emerald-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setLangMenuOpen(false);
              setUserMenuOpen(false);
            }}
            className="relative p-2 text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer"
            aria-label="Bildirishnomalar"
          >
            <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-semibold text-slate-900 text-xs sm:text-sm">Bildirishnomalar</h3>
                <span className="text-[10px] sm:text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  2 yangi
                </span>
              </div>
              <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto">
                {recentNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-2.5 rounded-xl border text-[11px] sm:text-xs transition-colors ${
                      n.unread ? 'bg-emerald-50/40 border-emerald-100' : 'bg-slate-50/60 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900">{n.title}</span>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-slate-600 mt-1 leading-relaxed">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile & Role Switcher */}
        <div className="relative">
          <button
            onClick={() => {
              setUserMenuOpen(!userMenuOpen);
              setLangMenuOpen(false);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 pl-1 pr-1.5 sm:pr-2 py-1 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer text-left border border-transparent hover:border-slate-200"
          >
            <div
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${currentRole.color} flex items-center justify-center font-bold text-xs shadow-sm`}
            >
              {currentRole.initials}
            </div>
            <div className="hidden lg:block leading-tight">
              <p className="text-xs sm:text-sm font-bold text-slate-900">{currentRole.name}</p>
              <p className="text-[11px] text-slate-500 font-medium">{currentRole.title}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-60 sm:w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className={`w-10 h-10 rounded-full ${currentRole.color} flex items-center justify-center font-bold text-xs`}>
                  {currentRole.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900">{currentRole.name}</p>
                  <p className="text-xs text-slate-500">{currentRole.title}</p>
                </div>
              </div>
              <div className="pt-3">
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Demo profil: Exporter. Haqiqiy akkauntga bog‘lash uchun backend autentifikatsiyasi ulanishi kerak.
                </p>
                <button
                  onClick={() => { setUserMenuOpen(false); onAddProduct(); }}
                  className="w-full mt-3 text-center py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-xl transition-colors"
                >
                  + Yangi mahsulot e’lon qilish
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Collapsible Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-3 sm:hidden shadow-lg animate-in fade-in duration-150">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-9 pr-8 py-2 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            />
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
