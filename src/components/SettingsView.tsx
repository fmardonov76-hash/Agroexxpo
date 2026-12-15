import React, { useState } from 'react';
import { Settings, Save, ShieldCheck, Building2, User, Globe, Bell } from 'lucide-react';
import { Language } from '../types';

interface SettingsViewProps {
  lang: Language;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ lang }) => {
  const [farmName, setFarmName] = useState('Fermer Mirzayev AgroXK');
  const [region, setRegion] = useState('Samarqand viloyati, Ishtixon tumani, Odamto‘r QFY');
  const [licenseNumber, setLicenseNumber] = useState('EXP-UZ-2024-8849');
  const [inn, setInn] = useState('309482119');
  const [bankSwift, setBankSwift] = useState('NBFAUZ2X (O‘zmilliybank AJ)');
  const [ibanUsd, setIbanUsd] = useState('UZ84000100021084000000045');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Sozlamalar va fermer xo‘jaligi profili muvaffaqiyatli saqlandi!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Fermer xo‘jaligi profili va eksport sozlamalari
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Xalqaro bitimlar, Bojxona qo‘mitasi va valyuta akkreditivlari uchun yuridik ma’lumotlar
        </p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          <div>
            <label className="block text-slate-700 font-bold uppercase tracking-wider mb-1.5">
              Fermer xo‘jaligi / Kompaniya nomi *
            </label>
            <input
              type="text"
              value={farmName}
              onChange={(e) => setFarmName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-medium"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold uppercase tracking-wider mb-1.5">
              Joylashgan viloyat va tuman *
            </label>
            <input
              type="text"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-medium"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold uppercase tracking-wider mb-1.5">
              Eksportyor reestr kodi (Bojxona ID)
            </label>
            <input
              type="text"
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold uppercase tracking-wider mb-1.5">
              STIR (INN) raqami
            </label>
            <input
              type="text"
              value={inn}
              onChange={(e) => setInn(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold uppercase tracking-wider mb-1.5">
              Xizmat ko‘rsatuvchi bank va SWIFT
            </label>
            <input
              type="text"
              value={bankSwift}
              onChange={(e) => setBankSwift(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-medium"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold uppercase tracking-wider mb-1.5">
              Valyuta hisobvarag‘i (USD IBAN)
            </label>
            <input
              type="text"
              value={ibanUsd}
              onChange={(e) => setIbanUsd(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-mono"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Barcha ma’lumotlar O‘zbekiston davlat xizmatlari bilan sinxronlangan
          </span>
          <button
            type="submit"
            className="py-2.5 px-6 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>O‘zgarishlarni saqlash</span>
          </button>
        </div>
      </form>
    </div>
  );
};
