/**
 * Mahalliy (offline) bozor tahlili dvigateli.
 * Oldingi /api/ai/market-intelligence endpointi o'rniga ishlaydi:
 * server ham, API kalit ham, internet ham talab qilinmaydi.
 */
import { MarketDestination } from '../types';

export interface ProductProfile {
  id: string;
  name: string;
  category: string;
  hsCode: string;
  farmPriceUsd: number; // O'zbekistondagi fermer narxi, $/kg
  shortName: string;
  keywords: string[];
  note: string;
}

export const PRODUCT_PROFILES: ProductProfile[] = [
  { id: 'uzum', name: 'Uzum (Kishmish & Qora)', shortName: 'Uzum', category: 'Meva', hsCode: '0806 10', farmPriceUsd: 1.2, keywords: ['uzum', 'kishmish', 'husayni'], note: "5 kg ventilyatsiyali karton qutilar, sovitish zanjiri +1°C…+3°C. Shakar miqdori kamida 20 Brix." },
  { id: 'pomidor', name: 'Pushti Pomidor', shortName: 'Pomidor', category: 'Sabzavot', hsCode: '0702 00', farmPriceUsd: 0.9, keywords: ['pomidor', 'tomato'], note: "Kalibr 60–75 mm, yog'och yashik, +10°C…+12°C. Mavsumiy talab qish-bahorda eng yuqori." },
  { id: 'paxta', name: 'Paxta tolasi', shortName: 'Paxta', category: 'Sanoat', hsCode: '5201 00', farmPriceUsd: 1.5, keywords: ['paxta', 'cotton'], note: "HVI test xulosasi (uzunlik, mustahkamlik) shart. 200 kg presslangan toylar, quruq ombor." },
  { id: 'kuraga', name: 'Quritilgan o‘rik (Kuraga)', shortName: 'Kuraga', category: 'Quruq meva', hsCode: '0813 10', farmPriceUsd: 3.8, keywords: ['kuraga', "o'rik", 'o‘rik', 'quritilgan'], note: "Oltingugurtsiz navga EI bozorida premium narx. 10 kg vakuumli qutilar, namlik 18–22%." },
  { id: 'gilos', name: 'Gilos (Sweet Cherries)', shortName: 'Gilos', category: 'Meva', hsCode: '0809 29', farmPriceUsd: 3.2, keywords: ['gilos', 'cherr'], note: "Tez buziladigan mahsulot: avia kargo yoki 48 soatlik reefer. 28+ mm kalibr." },
];

export function resolveProduct(input: string | undefined): ProductProfile {
  const q = (input || '').toLowerCase();
  return (
    PRODUCT_PROFILES.find((p) => p.id === q) ||
    PRODUCT_PROFILES.find((p) => p.keywords.some((k) => q.includes(k))) ||
    PRODUCT_PROFILES[0]
  );
}

/** "$1.45 - $1.85 / kg" -> [1.45, 1.85] */
export function parsePriceRange(text: string): [number, number] {
  const nums = (text.match(/\d+(?:[.,]\d+)?/g) || []).map((n) => parseFloat(n.replace(',', '.')));
  if (nums.length >= 2) return [nums[0], nums[1]];
  if (nums.length === 1) return [nums[0], nums[0]];
  return [0, 0];
}

/** Mahsulot tannarxi ($/kg): davlat jadvalidagi ichki narx × mahsulot koeffitsienti */
export function costPerKg(product: ProductProfile, country: MarketDestination): number {
  const [l, h] = parsePriceRange(country.localPriceUsd);
  return ((l + h) / 2) * (product.farmPriceUsd / 1.2);
}

export function parsePremiumPct(text: string): number {
  const m = text.match(/(\d+(?:[.,]\d+)?)/);
  return m ? parseFloat(m[1].replace(',', '.')) : 0;
}

// Davlat bo'yicha taxminiy yuk narxi ($/kg) — logistika kalkulyatori bilan mos
const FREIGHT_PER_KG: Record<string, number> = { AE: 0.42, TR: 0.35, RU: 0.28, DE: 0.55, SA: 1.35 };

// Mahsulot turiga ko'ra narx koeffitsienti (bazaviy jadval uzum uchun)
const PRODUCT_PRICE_FACTOR: Record<string, number> = { uzum: 1, pomidor: 0.75, paxta: 1.1, kuraga: 2.5, gilos: 2.2 };

export interface MarketResult {
  product: ProductProfile;
  country: MarketDestination;
  volumeKg: number;
  exportPriceMid: number;
  farmPrice: number;
  revenue: number;
  freight: number;
  customs: number;
  insurance: number;
  costBasis: number;
  netProfit: number;
  marginPct: number;
  report: string;
}

export function runMarketAnalysis(
  productInput: string,
  country: MarketDestination,
  volumeInput: string | number,
  allCountries: MarketDestination[],
): MarketResult {
  const product = resolveProduct(productInput);
  const volumeKg = Math.max(100, Number(volumeInput) || 10000);
  const factor = PRODUCT_PRICE_FACTOR[product.id] ?? 1;

  const [lo, hi] = parsePriceRange(country.avgPriceUsd);
  const exportPriceMid = ((lo + hi) / 2) * factor;
  const farmPrice = costPerKg(product, country);

  const revenue = volumeKg * exportPriceMid;
  const freightRate = FREIGHT_PER_KG[country.countryCode] ?? 0.4;
  const freight = volumeKg * freightRate;
  const customs = 160;
  const insurance = freight * 0.02;
  const costBasis = volumeKg * farmPrice + freight + customs + insurance;
  const netProfit = revenue - costBasis;
  const marginPct = revenue > 0 ? (netProfit / revenue) * 100 : 0;

  // Davlatlar reytingi (shu mahsulot va hajm uchun)
  const ranking = allCountries
    .map((c) => {
      const [l, h] = parsePriceRange(c.avgPriceUsd);
      const price = ((l + h) / 2) * factor;
      const fr = FREIGHT_PER_KG[c.countryCode] ?? 0.4;
      const profit = volumeKg * (price - costPerKg(product, c) - fr * 1.02) - 160;
      return { c, profit, pct: price > 0 ? (profit / (volumeKg * price)) * 100 : 0 };
    })
    .sort((a, b) => b.profit - a.profit);

  const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

  const verdict =
    marginPct >= 30
      ? "Yuqori rentabellik — shartnoma tuzishni tavsiya etamiz."
      : marginPct >= 15
        ? "O'rtacha rentabellik — logistika xarajatini optimallashtirish kerak."
        : "Past rentabellik — boshqa yo'nalish yoki katta hajm ko'rib chiqing.";

  const report = [
    `📊 ${product.name} ➔ ${country.country}`,
    `Hajm: ${volumeKg.toLocaleString('en-US')} kg  •  HS kod: ${product.hsCode}`,
    '',
    `1) BOZOR HOLATI`,
    `• Talab: ${country.demandTrend} (${country.pricePremium}).`,
    `• Eksport narxi (taxminiy): $${exportPriceMid.toFixed(2)}/kg.`,
    `• Tannarx (fermer): $${farmPrice.toFixed(2)}/kg.`,
    '',
    `2) MOLIYAVIY HISOB (taxminiy)`,
    `• Tushum: ${usd(revenue)}`,
    `• Mahsulot tannarxi: ${usd(volumeKg * farmPrice)}`,
    `• Yuk tashish: ${usd(freight)}  •  Bojxona: ${usd(customs)}  •  Sug'urta: ${usd(insurance)}`,
    `• Sof foyda: ${usd(netProfit)}  (marja ${marginPct.toFixed(1)}%)`,
    `➜ ${verdict}`,
    '',
    `3) DAVLATLAR REYTINGI (shu mahsulot uchun)`,
    ...ranking.slice(0, 4).map((r, i) => `${i + 1}. ${r.c.flag} ${r.c.country} — foyda ${usd(r.profit)} (${r.pct.toFixed(0)}%)`),
    '',
    `4) SERTIFIKATLAR`,
    `• ${country.requiredCertificates.join(', ')}`,
    '',
    `5) LOGISTIKA`,
    `• Yetkazish muddati: ${country.transitTime}`,
    `• ${product.note}`,
    `• Bojxona tarifi: ${country.tariffRate}`,
    '',
    `6) MANBA`,
    `${country.source} (ishonchlilik: ${country.confidence}).`,
    `⚠️ Bu demo prototip: raqamlar namunaviy ma'lumotlarga asoslangan, real shartnoma oldidan tekshiring.`,
  ].join('\n');

  return { product, country, volumeKg, exportPriceMid, farmPrice, revenue, freight, customs, insurance, costBasis, netProfit, marginPct, report };
}
