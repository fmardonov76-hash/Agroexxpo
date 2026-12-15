import React, { useState } from 'react';
import {
  Truck,
  Plane,
  Train,
  MapPin,
  Calendar,
  DollarSign,
  ShieldCheck,
  Thermometer,
  Clock,
  ArrowRight,
  FileText,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { Language, RouteOption } from '../types';
import { SAMPLE_ROUTES } from '../data/mockData';

interface LogisticsViewProps {
  lang: Language;
}

export const LogisticsView: React.FC<LogisticsViewProps> = ({ lang }) => {
  const [origin, setOrigin] = useState('Samarqand AgroXab');
  const [destination, setDestination] = useState('Dubay (DXB / Jebel Ali)');
  const [transportType, setTransportType] = useState<'air' | 'reefer_tir' | 'rail' | 'multimodal'>('reefer_tir');
  const [weightKg, setWeightKg] = useState('10000');
  const [tempMin, setTempMin] = useState('+2');
  const [tempMax, setTempMax] = useState('+4');

  // Interactive calculations
  const weight = parseFloat(weightKg) || 10000;
  let ratePerKg = 0.28;
  let transitDays = '4-6 kun';

  if (transportType === 'air') {
    ratePerKg = 1.35;
    transitDays = '1 kun (4 soat parvoz)';
  } else if (transportType === 'reefer_tir') {
    ratePerKg = destination.includes('Dubay') ? 0.42 : destination.includes('Moskva') ? 0.28 : 0.38;
    transitDays = destination.includes('Dubay') ? '7-8 kun' : destination.includes('Moskva') ? '4-5 kun' : '6-7 kun';
  } else if (transportType === 'rail') {
    ratePerKg = 0.16;
    transitDays = '10-12 kun';
  } else if (transportType === 'multimodal') {
    ratePerKg = 0.35;
    transitDays = '6-8 kun';
  }

  const baseFreight = Math.round(weight * ratePerKg);
  const customsFee = 160;
  const cargoInsurance = Math.round(baseFreight * 0.02);
  const totalCost = baseFreight + customsFee + cargoInsurance;

  const customsChecklist = [
    { title: 'Fitometrologik sertifikat (Karantin inspeksiyasi)', status: 'Tayyor', authority: 'O‘zbekiston O‘simliklar karantini agentligi' },
    { title: 'ST-1 / EUR.1 Kelib chiqish sertifikati', status: 'Tayyor', authority: 'Savdo-sanoat palatasi' },
    { title: 'Bojxona yuk deklaratsiyasi (BYD)', status: 'Avtomatik rasmiylashtiriladi', authority: 'Yagona bojxona darchasi (customs.uz)' },
    { title: 'Tijorat invoysi va Spetsifikatsiya (Invoice & Packing List)', status: 'Generatsiya qilingan', authority: 'AgroExport platformasi' },
    { title: 'CMR xalqaro tovar-transport yuk xati', status: 'Tayyorlanmoqda', authority: 'Ekspeditor / Haydovchi' },
    { title: 'Sovitish zanjiri monitoring hujjati (Data logger)', status: 'Majburiy (+2°C...+4°C)', authority: 'Muzlatkichli ref-fura datchigi' }
  ];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#093527] to-[#14533d] text-white rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Truck className="w-3.5 h-3.5" />
            <span>Multimodal AgroLogistika va Sovitish Zanjiri</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Eksport logistika va yuk xarajatlari kalkulyatori
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            O‘zbekistondan xorijiy bozorlarga (Dubay, Moskva, Berlin, Istanbul) yuk yetkazish narxlarini hisoblang, ref-kameralar haroratini nazorat qiling va barcha bojxona hujjatlarini bir darchada tayyorlang.
          </p>
        </div>
      </div>

      {/* Interactive Route & Cost Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input parameters */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-700" />
            Marshrut va transport parametrlarini belgilang
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Chiqish punkti (O‘zbekiston)
              </label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="Samarqand AgroXab">Samarqand AgroLogistika Xabi</option>
                <option value="Toshkent Xalqaro Terminali">Toshkent (TAS Kargo Terminali)</option>
                <option value="Farg‘ona Logistika Markazi">Farg‘ona vodiysi (Qo‘qon)</option>
                <option value="Surxondaryo (Termiz)">Surxondaryo (Termiz kargo)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Yetib borish manzili
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="Dubay (DXB / Jebel Ali)">Dubay, BAA (DXB / Jebel Ali)</option>
                <option value="Moskva, Rossiya (Food City)">Moskva, Rossiya ("Food City")</option>
                <option value="Berlin / Frankfurt, Germaniya">Berlin / Frankfurt, Germaniya</option>
                <option value="Istanbul, Turkiya">Istanbul, Turkiya (Bayrampasha)</option>
                <option value="Ar-Riyod, Saudiya Arabistoni">Ar-Riyod, Saudiya Arabistoni</option>
              </select>
            </div>
          </div>

          {/* Transport Mode Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Transport turi
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setTransportType('reefer_tir')}
                className={`p-3 rounded-2xl border text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  transportType === 'reefer_tir'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Truck className="w-5 h-5 text-emerald-700" />
                <span>Ref-TIR Fura</span>
                <span className="text-[10px] text-slate-400 font-normal">Optimal harorat</span>
              </button>

              <button
                type="button"
                onClick={() => setTransportType('air')}
                className={`p-3 rounded-2xl border text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  transportType === 'air'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Plane className="w-5 h-5 text-emerald-700" />
                <span>Avia Kargo</span>
                <span className="text-[10px] text-slate-400 font-normal">Eng tezkor (24s)</span>
              </button>

              <button
                type="button"
                onClick={() => setTransportType('multimodal')}
                className={`p-3 rounded-2xl border text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  transportType === 'multimodal'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Truck className="w-5 h-5 text-emerald-700" />
                <span>Multimodal</span>
                <span className="text-[10px] text-slate-400 font-normal">Quruqlik + Kema</span>
              </button>

              <button
                type="button"
                onClick={() => setTransportType('rail')}
                className={`p-3 rounded-2xl border text-xs flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                  transportType === 'rail'
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold shadow-xs'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Train className="w-5 h-5 text-emerald-700" />
                <span>Temir yo‘l</span>
                <span className="text-[10px] text-slate-400 font-normal">Yirik partiyalar</span>
              </button>
            </div>
          </div>

          {/* Weight & Temperature Control */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Yuk og‘irligi (kg)
              </label>
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Thermometer className="w-3.5 h-3.5 text-blue-500" />
                <span>Sovitish harorati oralig‘i</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={tempMin}
                  onChange={(e) => setTempMin(e.target.value)}
                  className="w-1/2 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-center font-mono"
                  placeholder="+2°C"
                />
                <span className="text-slate-400">dan</span>
                <input
                  type="text"
                  value={tempMax}
                  onChange={(e) => setTempMax(e.target.value)}
                  className="w-1/2 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-center font-mono"
                  placeholder="+4°C"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Cost Calculation Breakdown */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Logistika xarajatlari smetasi
              </h3>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
                {transitDays}
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Asosiy fraxt (transport narxi):</span>
                <span className="font-bold text-slate-900 font-mono tabular-nums">
                  ${baseFreight.toLocaleString('uz-UZ')} (${ratePerKg}/kg)
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Bojxona brokeri va deklaratsiyalash:</span>
                <span className="font-bold text-slate-900 font-mono tabular-nums">
                  ${customsFee}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Yuk sug‘urtasi (All Risks Cargo Insurance):</span>
                <span className="font-bold text-slate-900 font-mono tabular-nums">
                  ${cargoInsurance}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Harorat monitoringi (GPS Data Logger):</span>
                <span className="font-bold text-emerald-600">Tekin (Platforma kafolati)</span>
              </div>

              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200/60 mt-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-bold text-emerald-900 uppercase">Jami xarajat:</span>
                  <span className="text-2xl font-extrabold text-emerald-900 font-mono tabular-nums">
                    ${totalCost.toLocaleString('uz-UZ')}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-emerald-700 mt-1">
                  <span>1 kg uchun yakuniy tannarx:</span>
                  <span className="font-bold font-mono">${(totalCost / weight).toFixed(2)} / kg</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-100">
            <button
              onClick={() => alert(`Yuk tashuvchiga so‘rov yuborildi! Marshrut: ${origin} -> ${destination}, ${weight} kg.`)}
              className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>Yuk tashuvchi kompaniyani bron qilish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Customs & Export Documentation Checklist */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Bojxona va eksport hujjatlari nazorati
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              O‘zbekiston Respublikasi Bojxona qo‘mitasi va xalqaro karantin talablari
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
            Avtomatlashtirilgan tekshiruv
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {customsChecklist.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-bold text-slate-900 leading-snug">
                    {item.title}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                </div>
                <p className="text-[11px] text-slate-500">
                  Idora: {item.authority}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                  {item.status}
                </span>
                <span className="text-[10px] text-slate-400 hover:text-emerald-700 cursor-pointer">
                  Namunani ko‘rish
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
