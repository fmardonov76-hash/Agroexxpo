import React from 'react';
import { Compass, CheckCircle2, Clock, Truck, ShieldCheck, Wallet, ArrowRight, ExternalLink } from 'lucide-react';
import { Language } from '../types';

interface ExportPipelineViewProps {
  lang: Language;
  onNavigateTab: (tab: string) => void;
}

export const ExportPipelineView: React.FC<ExportPipelineViewProps> = ({ lang, onNavigateTab }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Faol eksport partiyasi #AGX-2026-089</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Eksport jarayoni va yetkazib berish nazorati
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Samarqand ➔ BAA (Dubay) yo‘nalishidagi 5,000 kg Kishmish uzumining bosqichma-bosqich harakati
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full">
            Umumiy qiymat: $6,000 USD
          </span>
        </div>
      </div>

      {/* Stepper Timeline Deep-Dive */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-8">
        <div className="space-y-6">
          {/* Step 1 */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex-1 pb-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm">
                  1-bosqich: Mahsulot tayyorlash va sifat nazorati
                </h4>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  15-oktabr, 2026 (Bajarildi)
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Samarqand Ishtixon uzumzorlaridan 5,000 kg kishmish yig‘ildi. Laboratoriya xulosasi: Brix 23.5%, pestitsid qoldiqlari me’yorda (GlobalG.A.P standarti). 5 kg ventilyatsiyali qutilarga joylandi.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0 shadow-sm">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex-1 pb-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm">
                  2-bosqich: Xalqaro xaridor bilan shartnoma va akkreditiv
                </h4>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  24-oktabr, 2026 (Bajarildi)
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Dubaydagi "Gulf Fresh Fruits LLC" bilan CIP Dubai shartlarida eksport shartnomasi tuzildi. To‘lov xalqaro bank akkreditivi orqali bloklandi.
              </p>
            </div>
          </div>

          {/* Step 3 (Active) */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-100 border-2 border-emerald-600 text-emerald-800 flex items-center justify-center font-bold shrink-0 shadow-md animate-pulse">
              <Truck className="w-5 h-5" />
            </div>
            <div className="flex-1 pb-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-emerald-950 text-sm flex items-center gap-2">
                  <span>3-bosqich: Sovitish zanjirli ref-logistika (Yo‘lda)</span>
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                </h4>
                <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                  Hozirgi joy: Turkmanboshi dengiz porti
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Muzlatkichli ref-konteyner harorati: <strong>+2.4°C</strong> (Optimal). Haydovchi GPS koordinatalari faol. Eron Bandar-Abbos orqali Dubay Jebel Ali portiga kema bilan jo‘natilmoqda.
              </p>
              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => onNavigateTab('logistics')}
                  className="text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Logistika datchiklarini ko‘rish</span>
                </button>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center font-bold shrink-0 border border-slate-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex-1 pb-6 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-500 text-sm">
                  4-bosqich: Dubay portida bojxona va karantin ko‘rigi
                </h4>
                <span className="text-[11px] text-slate-400">
                  Kutilmoqda (4-noyabr)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Dubai Customs va BAA Iqlim o‘zgarishi va atrof-muhit vazirligi (MOCCAE) tomonidan fitosanitariya inspeksiyasi o‘tkaziladi.
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center font-bold shrink-0 border border-slate-200">
              <Wallet className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-500 text-sm">
                  5-bosqich: Mablag‘ni fermer hisobiga o‘tkazish (Escrow)
                </h4>
                <span className="text-[11px] text-slate-400">
                  Kutilmoqda ($6,000 USD)
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Yuk qabul qilingandan so‘ng, bank akkreditivi ochiladi va 1 ish kuni ichida fermerning O‘zbekistondagi valyuta hisobiga to‘liq tushadi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
