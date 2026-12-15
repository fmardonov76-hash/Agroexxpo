import React, { useState } from 'react';
import { Wallet, DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight, ShieldCheck, RefreshCw, CreditCard } from 'lucide-react';
import { Language } from '../types';

interface FinancialViewProps {
  lang: Language;
}

export const FinancialView: React.FC<FinancialViewProps> = ({ lang }) => {
  const [convertAmountUsd, setConvertAmountUsd] = useState('6000');
  const usdRateUzs = 12850;
  const aedRateUzs = 3500;
  const eurRateUzs = 13900;

  const convertedUzs = (parseFloat(convertAmountUsd) || 0) * usdRateUzs;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Moliyaviy hisobotlar va eksport tushumlari
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Xalqaro akkreditiv, valyuta hisobvaraqlari va to‘lov xavfsizligi kafolati
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
            Escrow Himoyasi: 100% Kafolatlangan
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Yil boshidan jami eksport tushumi
          </span>
          <p className="text-3xl font-extrabold text-slate-900 font-mono mt-2 tabular-nums">
            $148,200
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <ArrowUpRight className="w-4 h-4" />
            <span>O‘tgan yilga nisbatan +34% o‘sish</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Escrow bloklangan mablag‘lar
          </span>
          <p className="text-3xl font-extrabold text-emerald-800 font-mono mt-2 tabular-nums">
            $24,500
          </p>
          <p className="mt-2 text-xs text-slate-500">
            3 ta faol shartnoma bo‘yicha yo‘ldagi mablag‘
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Qaytarilgan 0% QQS (Subsidiyalar)
          </span>
          <p className="text-3xl font-extrabold text-slate-900 font-mono mt-2 tabular-nums">
            182.4 mln so‘m
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Soliq qo‘mitasi tomonidan to‘liq qaytarildi
          </p>
        </div>
      </div>

      {/* Currency Converter & Transaction Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Converter */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-emerald-700" />
              Markaziy Bank valyuta konvertori
            </h3>
            <span className="text-[10px] text-slate-400 font-mono">Rasmiy kurs</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-500 font-semibold mb-1">
                Eksport summasi (USD):
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={convertAmountUsd}
                  onChange={(e) => setConvertAmountUsd(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base font-bold font-mono bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  USD
                </span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-100 space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="text-slate-600 font-medium">O‘zbekiston so‘mida (UZS):</span>
                <span className="text-lg font-bold text-emerald-900 font-mono tabular-nums">
                  {convertedUzs.toLocaleString('uz-UZ')} UZS
                </span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 pt-1 border-t border-emerald-200/50">
                <span>1 USD kursi:</span>
                <span className="font-mono">{usdRateUzs.toLocaleString('uz-UZ')} UZS</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>1 AED (Dubay dirhami):</span>
                <span className="font-mono">{aedRateUzs.toLocaleString('uz-UZ')} UZS</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              O‘zbekiston qonunchiligiga ko‘ra, eksport tushumlari erkin konvertatsiya qilinadi va fermer hisobiga to‘liq valyutada tushadi.
            </p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 mb-4">
            Oxirgi eksport to‘lovlari va bitimlar tarixi
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900">Gulf Fresh Fruits LLC (Dubay)</p>
                <p className="text-slate-400 text-[11px]">Akkreditiv to‘lovi #LC-449102 • 28-okt</p>
              </div>
              <span className="font-bold font-mono text-emerald-700 text-sm">+$6,000.00</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900">OOO "Agro-Treyd Moskva"</p>
                <p className="text-slate-400 text-[11px]">30% Avans to‘lovi (Pomidor partiyasi) • 25-okt</p>
              </div>
              <span className="font-bold font-mono text-emerald-700 text-sm">+$2,700.00</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900">Trans-Central Ref-Logistika</p>
                <p className="text-slate-400 text-[11px]">Fura fraxti to‘lovi (Toshkent-Moskva) • 22-okt</p>
              </div>
              <span className="font-bold font-mono text-slate-700 text-sm">-$1,400.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
