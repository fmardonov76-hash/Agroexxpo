import React from 'react';
import {
  LayoutDashboard,
  Package,
  FileText,
  Sparkles,
  Compass,
  Truck,
  Award,
  Wallet,
  MessageSquare,
  Settings,
  Headphones,
  Sprout,
  Network,
  X
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: Language;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  lang,
  isOpenMobile = false,
  onCloseMobile
}) => {
  const t = translations[lang];

  const menuItems = [
    { id: 'dashboard', label: t.menu.home, icon: LayoutDashboard },
    { id: 'products', label: t.menu.products, icon: Package },
    { id: 'orders', label: t.menu.orders, icon: FileText },
    { id: 'market-ai', label: t.menu.marketAi, icon: Sparkles, isAi: true },
    { id: 'export', label: t.menu.export, icon: Compass },
    { id: 'agroexport', label: 'AgroExport (fermerlar)', icon: Network },
    { id: 'logistics', label: t.menu.logistics, icon: Truck },
    { id: 'certificates', label: t.menu.certificates, icon: Award },
    { id: 'financial', label: t.menu.financial, icon: Wallet },
    { id: 'messages', label: t.menu.messages, icon: MessageSquare, badge: 3 },
    { id: 'settings', label: t.menu.settings, icon: Settings },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const sidebarContent = (
    <div className="w-64 h-full bg-[#093527] text-white flex flex-col justify-between shrink-0 select-none relative overflow-y-auto border-r border-[#144737]">
      {/* Top Brand Logo */}
      <div>
        <div className="p-5 pb-4 flex items-center justify-between border-b border-emerald-900/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#10b981] to-[#34d399] flex items-center justify-center shadow-lg shadow-emerald-950/40">
              <Sprout className="w-5 h-5 text-emerald-950 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1 font-sans">
                Agro<span className="text-[#34d399]">Export</span>
              </h1>
              <p className="text-[10px] font-medium text-emerald-300/80 -mt-0.5 tracking-wider uppercase">
                O‘zbekiston AgroTech
              </p>
            </div>
          </div>

          {/* Close button on mobile drawer */}
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="md:hidden p-1.5 text-emerald-300 hover:text-white rounded-lg hover:bg-emerald-900/60 transition-colors"
              aria-label="Menyuni yopish"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="px-3 py-3 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer min-h-[42px] ${
                  isActive
                    ? 'bg-[#e2f3e8] text-[#093527] shadow-sm font-semibold'
                    : 'text-emerald-100/90 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 truncate">
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive
                        ? 'text-[#093527]'
                        : item.isAi
                        ? 'text-emerald-300 animate-pulse'
                        : 'text-emerald-200/80'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold tabular-nums ${
                      isActive ? 'bg-rose-500 text-white' : 'bg-[#e11d48] text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Area: 24/7 Support Center */}
      <div className="p-4 relative z-10">
        <div className="bg-[#114232]/90 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-3 flex items-center gap-3 shadow-lg">
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-400/30">
            <Headphones className="w-4 h-4" />
          </div>
          <div className="truncate">
            <p className="text-[11px] font-semibold text-emerald-200 leading-tight">
              {t.helpCenter}
            </p>
            <a
              href="tel:+998551234567"
              className="text-xs font-mono font-medium text-white hover:text-emerald-300 transition-colors block mt-0.5"
            >
              +998 55 123 45 67
            </a>
          </div>
        </div>

        {/* Status indicator */}
        <div className="mt-2.5 text-[10px] text-emerald-300/60 flex items-center justify-between px-1">
          <span>Global Agri-Trade v2.4</span>
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      {/* Uzbek Traditional Girih/Ornament background overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 h-44 opacity-15 pointer-events-none uzbek-ornament-bg"
        aria-hidden="true"
      />
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden md:flex flex-col shrink-0 sticky top-0 h-screen z-30 shadow-xl">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (Slide-over) with backdrop */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex animate-in fade-in duration-200">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          {/* Slide-in sidebar */}
          <div className="relative z-10 h-full max-w-xs shadow-2xl animate-in slide-in-from-left duration-250">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
