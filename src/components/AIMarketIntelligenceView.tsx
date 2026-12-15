import React, { useState } from 'react';
import {
  Sparkles,
  TrendingUp,
  Globe,
  ShieldCheck,
  Search,
  ArrowRight,
  ExternalLink,
  RefreshCw,
  BarChart2,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Language, MarketDestination } from '../types';
import { translations } from '../i18n/translations';
import { MARKET_DESTINATIONS } from '../data/mockData';
import { PRODUCT_PROFILES, resolveProduct, runMarketAnalysis } from '../lib/marketEngine';

interface AIMarketIntelligenceViewProps {
  lang: Language;
  initialProduct?: string;
  onInitiateExport?: (product: string, country: string) => void;
}

export const AIMarketIntelligenceView: React.FC<AIMarketIntelligenceViewProps> = ({
  lang,
  initialProduct = 'Uzum',
  onInitiateExport
}) => {
  const t = translations[lang];
  const [selectedProduct, setSelectedProduct] = useState(resolveProduct(initialProduct).id);
  const [selectedCountry, setSelectedCountry] = useState<MarketDestination>(MARKET_DESTINATIONS[0]);
  const [volumeKg, setVolumeKg] = useState('10000');
  const [loading, setLoading] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [sourceType, setSourceType] = useState<string>('Mahalliy tahlil dvigateli (offline)');

  const productsList = PRODUCT_PROFILES.map((p) => ({ id: p.id, name: p.name, category: p.category, defaultPrice: '$' + p.farmPriceUsd.toFixed(2) }));
  const product = resolveProduct(selectedProduct);
  const live = runMarketAnalysis(selectedProduct, selectedCountry, volumeKg, MARKET_DESTINATIONS);

  const handleRunAnalysis = () => {
    setLoading(true);
    setAiReport(null);
    // Server chaqiruvi yo'q: tahlil brauzerning o'zida hisoblanadi
    window.setTimeout(() => {
      const result = runMarketAnalysis(selectedProduct, selectedCountry, volumeKg, MARKET_DESTINATIONS);
      setAiReport(result.report);
      setSourceType('Mahalliy tahlil dvigateli (offline)');
      setLoading(false);
    }, 700);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#093527] to-[#125841] text-white rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Offline tahlil dvigateli • ITC Trade Map namunaviy ma’lumotlari</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            AI Market Intelligence — Xalqaro Bozor Tahlili
          </h2>
          <p className="text-sm text-emerald-100/90 leading-relaxed">
            Tahlil dvigateli xalqaro savdo namunaviy ma’lumotlari (UN Comtrade, FAOSTAT, ITC Trade Map) asosida O‘zbekiston hosili uchun eng yuqori marjali davlatlar, mavsumiy narxlar va sertifikatlash talablarini hisoblab beradi.
          </p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-80 opacity-10 uzbek-ornament-bg pointer-events-none" />
      </div>

      {/* Input Controls: Select Product & Target Country */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Mahsulotni tanlang
          </label>
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
          >
            {productsList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.defaultPrice}/kg)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Eksport davlati
          </label>
          <select
            value={selectedCountry.countryCode}
            onChange={(e) => {
              const c = MARKET_DESTINATIONS.find((d) => d.countryCode === e.target.value);
              if (c) setSelectedCountry(c);
            }}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
          >
            {MARKET_DESTINATIONS.map((c) => (
              <option key={c.countryCode} value={c.countryCode}>
                {c.flag} {c.country} ({c.pricePremium})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Hosil hajmi (kg)
          </label>
          <input
            type="number"
            value={volumeKg}
            onChange={(e) => setVolumeKg(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-mono"
            placeholder="10000"
          />
        </div>

        <div>
          <button
            onClick={handleRunAnalysis}
            disabled={loading}
            className="w-full py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>AI tahlil qilmoqda...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>AI Tahlilni Ishga Tushirish</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Selected Country In-Depth Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Country Metrics & Trade Rules */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{selectedCountry.flag}</span>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedCountry.country}
                </h3>
                <p className="text-xs text-slate-500">
                  Bozor kodi: {selectedCountry.countryCode} • Bojxona burchagi: {selectedCountry.tariffRate}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                Ishonchlilik: {selectedCountry.confidence}
              </span>
              <p className="text-[11px] text-slate-400 mt-1">
                Manba: {selectedCountry.source}
              </p>
            </div>
          </div>

          {/* Pricing & Margin Benchmarks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 font-semibold uppercase">
                O‘rtacha sotish narxi
              </span>
              <p className="text-lg font-bold text-slate-900 font-mono mt-1">
                ~${live.exportPriceMid.toFixed(2)} / kg
              </p>
              <span className="text-[11px] text-emerald-600 font-medium">
                {selectedCountry.pricePremium} ustama
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-[11px] text-slate-500 font-semibold uppercase">
                O‘zbekistondagi tan narx
              </span>
              <p className="text-lg font-bold text-slate-900 font-mono mt-1">
                ${live.farmPrice.toFixed(2)} / kg
              </p>
              <span className="text-[11px] text-slate-400">
                Fermerdan to‘g‘ridan-to‘g‘ri
              </span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
              <span className="text-[11px] text-emerald-800 font-semibold uppercase">
                Kutilayotgan tushum
              </span>
              <p className="text-lg font-bold text-emerald-800 font-mono mt-1 tabular-nums">
                ${Math.round(live.revenue).toLocaleString('en-US')}
              </p>
              <span className="text-[11px] text-emerald-700 font-semibold">
                {volumeKg} kg • sof foyda ${Math.round(live.netProfit).toLocaleString('en-US')} ({live.marginPct.toFixed(0)}%)
              </span>
            </div>
          </div>

          {/* Required Quality Standards & Phytosanitary Certificates */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Talab qilinadigan xalqaro sertifikatlar
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedCountry.requiredCertificates.map((cert, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5 border border-slate-200"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Retail Buyers in this Destination */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-emerald-600" />
              Eng yirik importyor tarmoqlar
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {selectedCountry.topBuyerCompanies.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 flex items-center justify-between"
                >
                  <span>{comp}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Logistics recommendation */}
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Logistika va sovitish zanjiri:</span> Yetkazib berish muddati {selectedCountry.transitTime}. Harorat nazorati +2°C dan +4°C gacha bo‘lishi majburiy.
            </div>
          </div>
        </div>

        {/* AI Detailed Report & Recommendations */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <h3 className="text-base font-bold text-slate-900">
                  AI Ekspert Xulosasi
                </h3>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">
                {sourceType}
              </span>
            </div>

            <div className="mt-4 text-xs text-slate-700 leading-relaxed space-y-3 font-sans max-h-96 overflow-y-auto pr-1">
              {loading ? (
                <div className="py-12 text-center text-slate-400 space-y-2">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto text-emerald-600" />
                  <p>Xalqaro bozor tahlili yuklanmoqda...</p>
                </div>
              ) : aiReport ? (
                <div className="whitespace-pre-line bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-slate-800 leading-relaxed font-sans">
                  {aiReport}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-900">
                    <p className="font-bold">
                      {product.name} uchun {selectedCountry.country} bozori:
                    </p>
                    <p className="mt-1">
                      {selectedCountry.demandTrend} kuzatilmoqda. Mahalliy bozor narxiga nisbatan {selectedCountry.pricePremium} yuqoriroq daromad olish imkoniyati mavjud.
                    </p>
                  </div>
                  <p className="text-slate-600">
                    Ushbu davlatga eksport qilish uchun fermer xo‘jaligingiz fitosanitariya xulosasiga ega bo‘lishi va qadoqlash xalqaro qonunchilikka muvofiq bo‘lishi lozim.
                  </p>
                  <p className="text-slate-500 text-[11px] italic">
                    To‘liq hisobotni ko‘rish uchun yuqoridagi "AI Tahlilni Ishga Tushirish" tugmasini bosing.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100">
            <button
              onClick={() => onInitiateExport && onInitiateExport(product.name, selectedCountry.country)}
              className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>Ushbu davlatga eksport shartnomasini boshlash</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
