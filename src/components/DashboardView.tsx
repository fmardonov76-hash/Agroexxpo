import React from 'react';
import { Plus, BarChart3, Leaf, ClipboardList, TrendingUp, DollarSign, ArrowRight, Truck, Check, FileCheck2, Wallet, ChevronRight } from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../i18n/translations';
import { WORLD_BENCHMARKS } from '../data/mockData';
import { IMAGES } from '../assets/images';

interface DashboardViewProps {
  products: Product[];
  lang: Language;
  onAddProduct: () => void;
  onNavigateTab: (tab: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenAiAnalysis: (productName?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ products, lang, onAddProduct, onNavigateTab, onSelectProduct, onOpenAiAnalysis }) => {
  const t = translations[lang];
  const featuredProducts = products.slice(0, 3);
  const statCards = [
    { label: t.stats.activeProducts, value: String(products.length), Icon: Leaf },
    { label: t.stats.newOrders, value: '3', Icon: ClipboardList },
    { label: t.stats.potentialMarkets, value: t.stats.countriesCount, Icon: TrendingUp },
    { label: t.stats.expectedIncome, value: '$24,500', Icon: DollarSign }
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-r from-[#f0f9f4] via-[#e8f5ee] to-[#d6ede0] p-5 sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#083324] sm:text-4xl">{t.tagline}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">{t.subtagline}</p>
            <div className="flex flex-wrap gap-3">
              <button onClick={onAddProduct} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#0b3d2e] px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#072a1f]"><Plus className="h-4 w-4"/>{t.hero.addProduct}</button>
              <button onClick={() => onNavigateTab('market-ai')} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-[#0b3d2e]"><BarChart3 className="h-4 w-4"/>{t.hero.viewAnalysis}</button>
            </div>
          </div>
          <div className="relative h-48 overflow-hidden rounded-2xl border border-emerald-600/20 shadow-md lg:col-span-5 lg:h-64">
            <img src={IMAGES.registan} alt="Samarqand Registon maydoni" title="Photo: Stomac / Wikimedia Commons (CC BY-SA 2.0 FR)" className="h-full w-full object-cover"/>
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#083324]/80 to-transparent p-4 text-white">
              <div><span className="rounded-md bg-emerald-600 px-2 py-1 text-xs font-bold">Eksport koridori</span><p className="mt-2 text-xs text-emerald-100">Samarqand → BAA, Yevropa, Turkiya va Xitoy</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map(({label,value,Icon}) => <div key={label} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="h-5 w-5"/></div><div className="min-w-0"><p className="truncate text-[10px] font-semibold uppercase tracking-wide text-slate-500">{label}</p><p className="mt-1 text-xl font-bold tabular-nums text-slate-900">{value}</p></div></div>)}
      </section>

      <section className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between"><h3 className="font-bold text-slate-900">{t.aiCard.title}</h3><span className="rounded-lg bg-purple-600 px-2 py-1 text-xs font-bold text-white">AI+</span></div>
          <p className="mt-1 text-xs text-slate-500">{t.aiCard.subtitle}</p>
          <div className="mt-4 space-y-2">
            {[['🇦🇪','Birlashgan Arab Amirliklari','+18% narx','Uzum'],['🇹🇷','Turkiya','+12% narx','Paxta'],['🇷🇺','Rossiya','+9% narx','Pomidor']].map(([flag,country,premium,product]) => <button key={country} onClick={() => onOpenAiAnalysis(product)} className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 text-left hover:bg-emerald-50"><span className="flex items-center gap-3"><span className="text-2xl">{flag}</span><span><b className="block text-xs text-slate-900">{country}</b><small className="text-emerald-700">{premium}</small></span></span><ChevronRight className="h-4 w-4 text-slate-400"/></button>)}
          </div>
          <button onClick={() => onNavigateTab('market-ai')} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-800">{t.aiCard.viewDetails}<ArrowRight className="h-4 w-4"/></button>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="mb-4 flex items-center justify-between"><h3 className="font-bold text-slate-900">{t.myProducts.title}</h3><button onClick={() => onNavigateTab('products')} className="text-xs font-bold text-emerald-700">{t.myProducts.viewAll} →</button></div>
          <div className="grid gap-3 sm:grid-cols-3">
            {featuredProducts.map(p => <button key={p.id} onClick={() => onSelectProduct(p)} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-emerald-500"><img src={p.imageUrl} alt={p.name} className="mb-3 h-24 w-full rounded-lg object-cover"/><b className="text-sm text-slate-900">{p.name}</b><p className="mt-1 text-xs text-slate-500">{p.quantityKg.toLocaleString('uz-UZ')} kg</p><p className="mt-1 text-sm font-bold text-emerald-800">${p.pricePerKgUsd.toFixed(2)} / kg</p></button>)}
            {featuredProducts.length === 0 && <p className="text-sm text-slate-500">Hozircha mahsulot yo‘q.</p>}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500"><span>Jami mahsulotlar: {products.length} ta</span><button onClick={onAddProduct} className="font-semibold text-emerald-700">+ Yangi hosil qo‘shish</button></div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-8">
          <div className="mb-4 flex items-center gap-2"><Truck className="h-5 w-5 text-emerald-700"/><h3 className="font-bold text-slate-900">{t.exportProcess.title}</h3></div>
          <div className="grid grid-cols-5 gap-2 text-center">{[t.exportProcess.step1,t.exportProcess.step2,t.exportProcess.step3,t.exportProcess.step4,t.exportProcess.step5].map((step,i) => {const Icon = i < 2 ? Check : i === 2 ? Truck : i === 3 ? FileCheck2 : Wallet; return <div key={step} className="flex flex-col items-center gap-2"><div className={`flex h-10 w-10 items-center justify-center rounded-full ${i < 2 ? 'bg-emerald-600 text-white' : i === 2 ? 'border-2 border-emerald-600 bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-400'}`}><Icon className="h-5 w-5"/></div><span className="text-[10px] font-semibold text-slate-600 sm:text-xs">{step}</span></div>})}</div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4"><div className="mb-4 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-emerald-700"/><h3 className="text-sm font-bold text-slate-900">{t.worldPrices.title}</h3></div><div className="space-y-3">{WORLD_BENCHMARKS.slice(0,3).map(item=><div key={item.name} className="flex justify-between border-b border-slate-100 pb-2 text-xs"><b>{item.name}</b><span className="font-bold">{item.price} <span className="text-emerald-700">{item.change}</span></span></div>)}</div><button onClick={() => onNavigateTab('market-ai')} className="mt-4 text-xs font-semibold text-emerald-700">Bozor tahliliga o‘tish →</button></div>
      </section>
    </div>
  );
};
