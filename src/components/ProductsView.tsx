import React, { useState } from 'react';
import {
  Package,
  Plus,
  Search,
  Filter,
  Sparkles,
  MapPin,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  X
} from 'lucide-react';
import { Product, Language } from '../types';
import { translations } from '../i18n/translations';

interface ProductsViewProps {
  products: Product[];
  lang: Language;
  onAddProduct: () => void;
  onSelectProduct: (p: Product) => void;
  onOpenAiAnalysis: (productName: string) => void;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  products,
  lang,
  onAddProduct,
  onSelectProduct,
  onOpenAiAnalysis
}) => {
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);

  const categories = [
    { id: 'all', label: 'Barchasi' },
    { id: 'fruits', label: 'Mevalar' },
    { id: 'vegetables', label: 'Sabzavotlar' },
    { id: 'cotton', label: 'Paxta va sanoat' },
    { id: 'dried_fruits', label: 'Quritilgan mevalar' },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.variety.toLowerCase().includes(search.toLowerCase()) ||
      p.region.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalVolume = products.reduce((sum, p) => sum + p.quantityKg, 0);
  const totalValue = products.reduce((sum, p) => sum + p.quantityKg * p.pricePerKgUsd, 0);

  return (
    <div className="space-y-6">
      {/* Top Bar with Stats & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Mahsulotlar katalogi
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Fermer xo‘jaligining eksportga tayyor hosil partiyalari va sertifikatlari
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-6 px-4 py-2 bg-slate-50 border border-slate-200 rounded-2xl text-xs">
            <div>
              <span className="text-slate-400">Jami hajm:</span>{' '}
              <span className="font-bold text-slate-800 font-mono">
                {totalVolume.toLocaleString('uz-UZ')} kg
              </span>
            </div>
            <div className="w-px h-4 bg-slate-200" />
            <div>
              <span className="text-slate-400">Umumiy qiymat:</span>{' '}
              <span className="font-bold text-emerald-700 font-mono">
                ${totalValue.toLocaleString('uz-UZ')}
              </span>
            </div>
          </div>

          <button
            onClick={onAddProduct}
            className="py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Yangi hosil kiritish</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Categories Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-2xl overflow-x-auto w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mahsulot yoki nav bo‘yicha..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col justify-between hover:border-emerald-400 hover:shadow-md transition-all group"
          >
            <div>
              {/* Product Image */}
              <div className="h-48 overflow-hidden relative bg-slate-100">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-[11px] font-bold text-slate-800 border border-slate-200/60 shadow-xs">
                  {p.variety}
                </div>
                <div className="absolute top-3 right-3 bg-emerald-600 text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-xs">
                  {p.status}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{p.region}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-extrabold text-slate-900 font-mono tabular-nums">
                      ${p.pricePerKgUsd.toFixed(2)}
                    </p>
                    <span className="text-[10px] text-slate-400 block -mt-0.5">1 kg uchun</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Mavjud hajm</span>
                    <span className="font-bold text-slate-800 font-mono tabular-nums">
                      {p.quantityKg.toLocaleString('uz-UZ')} kg
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Qadoqlash</span>
                    <span className="font-medium text-slate-700 truncate block">
                      {p.packaging}
                    </span>
                  </div>
                </div>

                {/* Certificates */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.certificates.map((cert, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[10px] font-semibold flex items-center gap-1"
                    >
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>{cert}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-4 bg-slate-50/70 border-t border-slate-100 flex items-center gap-2">
              <button
                onClick={() => setSelectedProductModal(p)}
                className="flex-1 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                Tafsilotlar
              </button>
              <button
                onClick={() => onOpenAiAnalysis(p.name)}
                className="py-2 px-3 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                title="AI Bozor tahlilini ko‘rish"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Tahlil</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Product Detail Modal */}
      {selectedProductModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="relative h-56 bg-slate-100">
              <img
                src={selectedProductModal.imageUrl}
                alt={selectedProductModal.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedProductModal(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-4 bg-white/95 px-3 py-1 rounded-xl text-xs font-bold text-slate-900">
                {selectedProductModal.region}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {selectedProductModal.name} — {selectedProductModal.variety}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Yig‘im sanasi: {selectedProductModal.harvestDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-emerald-800 font-mono">
                    ${selectedProductModal.pricePerKgUsd.toFixed(2)}
                  </p>
                  <span className="text-xs text-slate-400">1 kg uchun FOB</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                {selectedProductModal.description}
              </p>

              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl text-xs">
                <div>
                  <span className="text-slate-400 block">Jami hajm:</span>
                  <span className="font-bold text-slate-900 font-mono">
                    {selectedProductModal.quantityKg.toLocaleString('uz-UZ')} kg
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Saqlash harorati:</span>
                  <span className="font-bold text-slate-900">
                    {selectedProductModal.storageTemp}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Minimal buyurtma:</span>
                  <span className="font-bold text-slate-900 font-mono">
                    {selectedProductModal.minOrderKg.toLocaleString('uz-UZ')} kg
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Qadoqlash standarti:</span>
                  <span className="font-bold text-slate-900">
                    {selectedProductModal.packaging}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Eksport sertifikatlari
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProductModal.certificates.map((cert, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-emerald-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{cert}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <button
                  onClick={() => setSelectedProductModal(null)}
                  className="flex-1 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Yopish
                </button>
                <button
                  onClick={() => {
                    const name = selectedProductModal.name;
                    setSelectedProductModal(null);
                    onOpenAiAnalysis(name);
                  }}
                  className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>AI Bozor Tahlili</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
