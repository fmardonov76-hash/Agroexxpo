import React, { useState } from 'react';
import { Award, ShieldCheck, CheckCircle2, AlertCircle, FileText, Download, Plus, ExternalLink } from 'lucide-react';
import { Language } from '../types';

interface CertificatesViewProps {
  lang: Language;
}

export const CertificatesView: React.FC<CertificatesViewProps> = ({ lang }) => {
  const certificates = [
    {
      id: 'cert-1',
      name: 'GlobalG.A.P IFA v6 (Good Agricultural Practices)',
      authority: 'FoodPLUS GmbH / SGS Uzbekistan',
      status: 'Faol',
      validUntil: '2027-08-30',
      applicableCrops: 'Uzum, Pomidor, Gilos',
      description: 'Yevropa va BAA bozorlariga meva-sabzavot eksporti uchun xalqaro xavfsizlik va barqaror qishloq xo‘jaligi standarti.',
      badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      id: 'cert-2',
      name: 'Xalqaro Fitometrologik Sertifikat (Phytosanitary)',
      authority: 'O‘zbekiston Respublikasi O‘simliklar karantini va himoyasi agentligi',
      status: 'Tasdiqlangan',
      validUntil: 'Har bir eksport partiyasi uchun',
      applicableCrops: 'Barcha qishloq xo‘jaligi hosili',
      description: 'Zararkunandalar va karantin organizmlardan xolilik to‘g‘risida rasmiy davlat hujjati.',
      badgeColor: 'bg-blue-50 text-blue-800 border-blue-200'
    },
    {
      id: 'cert-3',
      name: 'Halol (Halal Export Certification)',
      authority: 'O‘zbekiston Musulmonlari idorasi & GCC Accreditation Center (GAC)',
      status: 'Faol',
      validUntil: '2027-05-14',
      applicableCrops: 'Quritilgan mevalar, yong‘oqlar, qayta ishlangan mahsulotlar',
      description: 'Fors ko‘rfazi davlatlari (BAA, Saudiya Arabistoni, Qatar) uchun majburiy diniy-gigiyenik talab.',
      badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      id: 'cert-4',
      name: 'ISO 22000 / HACCP Oziq-ovqat xavfsizligi',
      authority: 'Cert International',
      status: 'Faol',
      validUntil: '2026-12-10',
      applicableCrops: 'Issiqxona pomidorlari va saqlash omborlari',
      description: 'Oziq-ovqat mahsulotlarini yetishtirish, saqlash va qadoqlashda xavfsizlik nazorati tizimi.',
      badgeColor: 'bg-purple-50 text-purple-800 border-purple-200'
    },
    {
      id: 'cert-5',
      name: 'ST-1 / EUR.1 Tovarning kelib chiqish sertifikati',
      authority: 'O‘zbekiston Savdo-sanoat palatasi',
      status: 'Avtomatik rasmiylashtiriladi',
      validUntil: 'Bitim asosida',
      applicableCrops: 'Barcha O‘zbekiston hosili',
      description: 'MDH mamlakatlariga (ST-1) va Yevropa Ittifoqiga GSP+ (EUR.1) orqali bojsiz import uchun asosiy hujjat.',
      badgeColor: 'bg-slate-100 text-slate-800 border-slate-200'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Xalqaro eksport sertifikatlari
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Fermer xo‘jaligingizning xalqaro standartlarga muvofiqligi va laboratoriya sinov xulosalari
          </p>
        </div>

        <button
          onClick={() => alert("Sertifikatlash agentligiga audit so‘rovi yuborildi.")}
          className="py-2.5 px-4 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Yangi sertifikatga ariza topshirish</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certificates.map((cert) => (
          <div
            key={cert.id}
            className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between hover:border-emerald-300 transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {cert.name}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {cert.authority}
                    </p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${cert.badgeColor}`}>
                  {cert.status}
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                {cert.description}
              </p>

              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs space-y-1 text-slate-600">
                <p>
                  <strong className="text-slate-800">Qo‘llaniladigan hosil:</strong> {cert.applicableCrops}
                </p>
                <p>
                  <strong className="text-slate-800">Amal qilish muddati:</strong> {cert.validUntil}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Verifikatsiyalangan
              </span>
              <button
                onClick={() => alert(`"${cert.name}" sertifikati PDF nusxasi yuklanmoqda.`)}
                className="text-slate-600 hover:text-slate-900 font-medium flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF yuklab olish</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
