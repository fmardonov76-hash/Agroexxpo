import React, { useState } from 'react';
import { X, Upload, Check, Plus, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';
import { IMAGES } from '../assets/images';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Product) => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  onAddProduct,
}) => {
  const [name, setName] = useState('');
  const [variety, setVariety] = useState('');
  const [category, setCategory] = useState<'fruits' | 'vegetables' | 'cotton' | 'dried_fruits' | 'nuts'>('fruits');
  const [quantityKg, setQuantityKg] = useState('10000');
  const [pricePerKgUsd, setPricePerKgUsd] = useState('1.20');
  const [region, setRegion] = useState('Samarqand viloyati, Ishtixon');
  const [harvestDate, setHarvestDate] = useState('2026-10-15');
  const [description, setDescription] = useState('');
  const [packaging, setPackaging] = useState('5 kg karton quti');
  const [selectedCerts, setSelectedCerts] = useState<string[]>(['Fitometrologik sertifikat']);

  const availableCerts = [
    'GlobalG.A.P',
    'Fitometrologik sertifikat',
    'Halol',
    'Organic Certificate',
    'ISO 22000',
    'ST-1 Kelib chiqish sertifikati',
  ];

  const handleToggleCert = (cert: string) => {
    if (selectedCerts.includes(cert)) {
      setSelectedCerts(selectedCerts.filter((c) => c !== cert));
    } else {
      setSelectedCerts([...selectedCerts, cert]);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    // Default image based on category
    let defaultImg = IMAGES.grapes;
    if (category === 'vegetables') defaultImg = IMAGES.tomatoes;
    if (category === 'cotton') defaultImg = IMAGES.cotton;
    if (category === 'dried_fruits') defaultImg = IMAGES.apricots;

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      name,
      variety: variety || 'Standart eksport navi',
      category,
      quantityKg: parseFloat(quantityKg) || 5000,
      availableKg: parseFloat(quantityKg) || 5000,
      pricePerKgUsd: parseFloat(pricePerKgUsd) || 1.0,
      marketPriceUsd: parseFloat(pricePerKgUsd) * 0.95,
      harvestDate,
      region,
      status: 'Faol',
      imageUrl: defaultImg,
      certificates: selectedCerts,
      description: description || 'Yuqori sifatli O‘zbekiston hosili, eksport talablariga muvofiq.',
      minOrderKg: 1000,
      packaging,
      storageTemp: '+2°C ... +4°C',
    };

    onAddProduct(newProd);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-[#093527] to-[#125841] text-white flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold tracking-tight">
              Yangi hosil / mahsulot qo‘shish
            </h3>
            <p className="text-xs text-emerald-200 mt-0.5">
              Mahsulotingizni xalqaro xaridorlar va AI bozor tahliliga joylang
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Mahsulot nomi *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masalan: Uzum, Pomidor, Qovun..."
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Navi / Turi
              </label>
              <input
                type="text"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                placeholder="Masalan: Qora Kishmish, Pink Paradise..."
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Kategoriya
              </label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="fruits">Mevalar</option>
                <option value="vegetables">Sabzavotlar</option>
                <option value="cotton">Paxta va tolalar</option>
                <option value="dried_fruits">Quritilgan mevalar</option>
                <option value="nuts">Yong‘oqlar</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Hosil hajmi (kg) *
              </label>
              <input
                type="number"
                required
                value={quantityKg}
                onChange={(e) => setQuantityKg(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Taklif narxi ($/kg) *
              </label>
              <input
                type="number"
                step="0.05"
                required
                value={pricePerKgUsd}
                onChange={(e) => setPricePerKgUsd(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Yetishtirilgan hudud
              </label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                placeholder="Samarqand, Farg‘ona, Surxondaryo..."
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Qadoqlash turi
              </label>
              <input
                type="text"
                value={packaging}
                onChange={(e) => setPackaging(e.target.value)}
                placeholder="5 kg gofro-karton, yog‘och yashik..."
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Mavjud xalqaro sertifikatlar
            </label>
            <div className="flex flex-wrap gap-2">
              {availableCerts.map((cert) => {
                const isSelected = selectedCerts.includes(cert);
                return (
                  <button
                    key={cert}
                    type="button"
                    onClick={() => handleToggleCert(cert)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    <span>{cert}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Qisqacha ta’rif va sifat ko‘rsatkichlari
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Qandlilik darajasi (Brix), kalibri, terim davri haqida ma’lumot..."
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
            />
          </div>

          {/* Form Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-sm font-bold text-white bg-emerald-800 hover:bg-emerald-900 rounded-xl shadow-md transition-colors cursor-pointer"
            >
              Hosilni e’lon qilish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
