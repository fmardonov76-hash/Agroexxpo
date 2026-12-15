/**
 * AgroExport — fermerlar bazasi, eksportga tayyorlik va Smart Matching mantig'i.
 * Sof funksiyalar (React'siz): brauzerda ham, Node test skriptida ham ishlaydi.
 * Prototipda holat xotirada turadi; ishlab chiqarishda xuddi shu qoidalar
 * db/migrations/001_agroexport.sql dagi tranzaksiya funksiyasi bilan bajariladi.
 */

export type Grade = 'export' | 'first' | 'second';

export interface Farmer {
  id: number;
  code: string; // F-0001
  fullName: string;
  phone?: string;
  region: string;
  district: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  certificates: string[];
  updatedAt: string; // ISO
}

export interface FarmerProduct {
  id: number;
  farmerId: number;
  name: string;
  variety?: string;
  qualityGrade?: Grade;
  harvestYear?: number;
  totalQty: number; // tonna
  reservedQty: number;
  exportQty: number; // eksportga ajratilgan umumiy miqdor
  price?: number; // USD / tonna
  storage?: 'bor' | 'yoq';
}

export interface FarmerLogistics {
  farmerId: number;
  warehouseAddress?: string;
  transportType?: string;
  deliveryAvailable?: boolean;
  estDays?: number;
  notes?: string;
}

export interface ExportRequest {
  id: number;
  buyer: string;
  productName: string;
  quantity: number;
  country: string;
  minGrade?: Grade;
  certRequired: boolean;
  maxPrice?: number;
  status: 'open' | 'confirmed';
  picks: { productId: number; farmerId: number; qty: number; score: number }[];
}

export const GRADE_RANK: Record<Grade, number> = { second: 1, first: 2, export: 3 };
export const GRADE_LABEL: Record<Grade, string> = {
  export: 'Eksport talablariga mos',
  first: '1-nav',
  second: '2-nav',
};

/** Mavjud (rezervsiz) va eksportga ajratilgan chegaradan oshmaydigan miqdor. */
export const selectable = (p: FarmerProduct) =>
  Math.max(0, Math.min(p.totalQty - p.reservedQty, p.exportQty - p.reservedQty));

/* ───────────── Eksportga tayyorlik ───────────── */

export const FULL_VOLUME_T = 20; // shuncha va undan ko'p tonna → hajm bo'yicha to'liq ball
export const FRESH_DAYS = 90;

export interface ScorePart {
  key: string;
  label: string;
  max: number;
  points: number;
  note: string;
  missing: string[]; // yetishmayotgan ma'lumot — taxminiy to'ldirilmaydi
}

export interface Readiness {
  total: number; // 0–100
  label: 'Eksportga tayyor' | 'Deyarli tayyor' | "Qo'shimcha tayyorgarlik kerak" | 'Hozircha tayyor emas';
  parts: ScorePart[];
  missing: string[];
}

export const readinessLabel = (s: number): Readiness['label'] =>
  s >= 90 ? 'Eksportga tayyor' : s >= 70 ? 'Deyarli tayyor' : s >= 40 ? "Qo'shimcha tayyorgarlik kerak" : 'Hozircha tayyor emas';

export function computeReadiness(
  f: Farmer,
  prods: FarmerProduct[],
  lg: FarmerLogistics | undefined,
  now = Date.now(),
): Readiness {
  const parts: ScorePart[] = [];

  // 1) Mahsulot mavjudligi va hajmi — 25
  const sel = prods.reduce((s, p) => s + selectable(p), 0);
  parts.push({
    key: 'volume', label: 'Mahsulot mavjudligi va hajmi', max: 25,
    points: round1(25 * Math.min(1, sel / FULL_VOLUME_T)),
    note: `Eksportga ajratilgan mavjud hajm: ${sel} t (to'liq ball: ≥ ${FULL_VOLUME_T} t)`,
    missing: prods.length ? [] : ['mahsulot kiritilmagan'],
  });

  // 2) Sifat — 20
  const grades = prods.map((p) => p.qualityGrade).filter((g): g is Grade => !!g);
  const best = grades.sort((a, b) => GRADE_RANK[b] - GRADE_RANK[a])[0];
  parts.push({
    key: 'quality', label: 'Sifat talablariga mosligi', max: 20,
    points: best ? { export: 20, first: 14, second: 8 }[best] : 0,
    note: best ? `Eng yaxshi nav: ${GRADE_LABEL[best]}` : "Sifat/nav ma'lumoti yo'q — 0 ball",
    missing: best ? [] : ['sifat/nav'],
  });

  // 3) Sertifikatlar — 20
  const c = f.certificates.length;
  parts.push({
    key: 'certs', label: 'Sertifikatlar mavjudligi', max: 20,
    points: c === 0 ? 0 : c === 1 ? 10 : c === 2 ? 15 : 20,
    note: c ? `${c} ta sertifikat: ${f.certificates.join(', ')}` : "Sertifikat yo'q (1 ta = 10, 2 ta = 15, 3+ = 20)",
    missing: c ? [] : ['sertifikat'],
  });

  // 4) Logistika — 20 (4 band × 5)
  const lgChecks: [string, boolean][] = [
    ['ombor manzili', !!lg?.warehouseAddress],
    ['transport turi', !!lg?.transportType],
    ['yetkazib berish imkoniyati', lg?.deliveryAvailable === true],
    ['yetkazib berish muddati', typeof lg?.estDays === 'number'],
  ];
  parts.push({
    key: 'logistics', label: 'Logistika va yetkazib berish', max: 20,
    points: lgChecks.filter(([, ok]) => ok).length * 5,
    note: 'Ombor, transport, yetkazib berish imkoniyati va muddati — har biri 5 ball',
    missing: lgChecks.filter(([, ok]) => !ok).map(([n]) => n),
  });

  // 5) To'liqlik va yangilik — 15 (10 to'liqlik + 5 yangilik)
  const p0 = prods[0];
  const fields: [string, boolean][] = [
    ['telefon', !!f.phone], ['manzil', !!f.address],
    ['GPS', f.latitude != null && f.longitude != null],
    ['hosil yili', !!p0?.harvestYear], ['navi', !!p0?.variety], ['narx', p0?.price != null],
    ['ombor holati', !!p0?.storage],
  ];
  const filled = fields.filter(([, ok]) => ok).length;
  const ageDays = (now - new Date(f.updatedAt).getTime()) / 864e5;
  const fresh = ageDays <= FRESH_DAYS ? 5 : ageDays <= 2 * FRESH_DAYS ? 2.5 : 0;
  parts.push({
    key: 'data', label: "Ma'lumotlar to'liqligi va yangiligi", max: 15,
    points: round1((10 * filled) / fields.length + fresh),
    note: `${filled}/${fields.length} maydon to'ldirilgan; oxirgi yangilanish ${Math.round(ageDays)} kun oldin`,
    missing: fields.filter(([, ok]) => !ok).map(([n]) => n),
  });

  const total = Math.round(parts.reduce((s, p) => s + p.points, 0));
  return {
    total, label: readinessLabel(total), parts,
    missing: parts.flatMap((p) => p.missing),
  };
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/* ───────────── Smart Matching ───────────── */

export interface Candidate {
  farmer: Farmer;
  product: FarmerProduct;
  available: number;
  readiness: Readiness;
}
export interface Excluded { farmer: Farmer; product: FarmerProduct; reason: string }
export interface MatchResult {
  picks: { candidate: Candidate; qty: number }[];
  excluded: Excluded[];
  candidates: Candidate[];
  totalCandidateQty: number;
  selected: number;
  shortage: number;
  fullyCovered: boolean;
  districts: { region: string; district: string; available: number; selected: number }[];
}

/**
 * holds — boshqa faol so'rovlarga allaqachon taklif qilingan miqdorlar (productId → t),
 * shu orqali bir xil mahsulot ikki marta hisoblanmaydi.
 */
export function findMatches(
  req: Pick<ExportRequest, 'productName' | 'quantity' | 'minGrade' | 'certRequired' | 'maxPrice'>,
  farmers: Farmer[],
  products: FarmerProduct[],
  logistics: FarmerLogistics[],
  holds: Map<number, number> = new Map(),
  now = Date.now(),
): MatchResult {
  const byId = new Map(farmers.map((f) => [f.id, f]));
  const candidates: Candidate[] = [];
  const excluded: Excluded[] = [];

  for (const p of products) {
    if (p.name.trim().toLowerCase() !== req.productName.trim().toLowerCase()) continue;
    const f = byId.get(p.farmerId);
    if (!f) continue;
    const avail = selectable(p) - (holds.get(p.id) ?? 0);
    const why =
      avail <= 0 ? "Eksportga ajratilgan bo'sh miqdor yo'q (rezerv/boshqa so'rov)"
      : req.minGrade && !p.qualityGrade ? "Sifat ma'lumoti yo'q — tekshirib bo'lmaydi"
      : req.minGrade && GRADE_RANK[p.qualityGrade!] < GRADE_RANK[req.minGrade] ? 'Sifat talabdan past'
      : req.certRequired && f.certificates.length === 0 ? 'Sertifikat yo‘q'
      : req.maxPrice != null && p.price == null ? 'Narx ma’lumoti yo‘q — narx chegarasiga mosligi tekshirilmaydi'
      : req.maxPrice != null && p.price! > req.maxPrice ? 'Narx chegaradan yuqori'
      : '';
    if (why) { excluded.push({ farmer: f, product: p, reason: why }); continue; }
    const prods = products.filter((x) => x.farmerId === f.id);
    candidates.push({
      farmer: f, product: p, available: avail,
      readiness: computeReadiness(f, prods, logistics.find((l) => l.farmerId === f.id), now),
    });
  }

  // Tayyorlik bali bo'yicha kamayish, teng bo'lsa — hajmi katta birinchi
  candidates.sort((a, b) => b.readiness.total - a.readiness.total || b.available - a.available);

  let left = req.quantity;
  const picks: MatchResult['picks'] = [];
  for (const c of candidates) {
    if (left <= 0) break;
    const qty = Math.min(left, c.available);
    picks.push({ candidate: c, qty });
    left -= qty;
  }
  const selected = req.quantity - left;

  const map = new Map<string, MatchResult['districts'][number]>();
  for (const c of candidates) {
    const k = `${c.farmer.region}|${c.farmer.district}`;
    const row = map.get(k) ?? { region: c.farmer.region, district: c.farmer.district, available: 0, selected: 0 };
    row.available += c.available;
    row.selected += picks.find((x) => x.candidate === c)?.qty ?? 0;
    map.set(k, row);
  }

  return {
    picks, excluded, candidates, selected,
    totalCandidateQty: candidates.reduce((s, c) => s + c.available, 0),
    shortage: Math.max(0, left),
    fullyCovered: left <= 0,
    districts: [...map.values()].sort((a, b) => b.selected - a.selected),
  };
}

/**
 * Rezerv qilish — "hammasi yoki hech narsa". Joriy holatni qayta tekshiradi
 * (SQL'dagi SELECT … FOR UPDATE ekvivalenti): bo'sh miqdor yetmasa, hech narsa o'zgarmaydi.
 */
export function reserve(
  products: FarmerProduct[],
  picks: { productId: number; qty: number }[],
): { ok: true; products: FarmerProduct[] } | { ok: false; error: string } {
  const need = new Map<number, number>();
  for (const k of picks) need.set(k.productId, (need.get(k.productId) ?? 0) + k.qty);
  for (const [id, qty] of need) {
    const p = products.find((x) => x.id === id);
    if (!p) return { ok: false, error: `Mahsulot #${id} topilmadi` };
    if (qty <= 0 || qty > selectable(p))
      return { ok: false, error: `Mahsulot #${id}: so'ralgan ${qty} t, bo'sh ${selectable(p)} t — rezerv rad etildi` };
  }
  return { ok: true, products: products.map((p) => (need.has(p.id) ? { ...p, reservedQty: p.reservedQty + need.get(p.id)! } : p)) };
}

/* ───────────── Demo ma'lumotlar (real emas) ───────────── */

const ago = (d: number) => new Date(Date.now() - d * 864e5).toISOString();

export const DEMO_FARMERS: Farmer[] = [
  { id: 1, code: 'F-0001', fullName: 'Chimboy Mosh Agro', phone: '+998 61 555 01 01', region: "Qoraqalpog'iston", district: 'Chimboy', address: 'Chimboy tumani, Oq Oltin MFY', latitude: 42.94, longitude: 59.77, certificates: ['GlobalG.A.P.', 'Fitosanitar'], updatedAt: ago(12) },
  { id: 2, code: 'F-0002', fullName: 'Beruniy Dehqon Xo‘jaligi', phone: '+998 61 555 02 02', region: "Qoraqalpog'iston", district: 'Beruniy', address: 'Beruniy tumani, Yangiobod MFY', latitude: 41.69, longitude: 60.75, certificates: ['GlobalG.A.P.', 'Fitosanitar', 'ISO 22000'], updatedAt: ago(5) },
  { id: 3, code: 'F-0003', fullName: 'Qo‘ng‘irot Agro Servis', phone: '+998 61 555 03 03', region: "Qoraqalpog'iston", district: "Qo'ng'irot", address: "Qo'ng'irot tumani", certificates: ['Fitosanitar'], updatedAt: ago(40) },
  { id: 4, code: 'F-0004', fullName: 'Nukus Fermer Birlashmasi', region: "Qoraqalpog'iston", district: 'Nukus', certificates: ['Fitosanitar'], updatedAt: ago(130) },
  { id: 5, code: 'F-0005', fullName: 'Samarqand Dukkakli Agro', phone: '+998 66 555 05 05', region: 'Samarqand', district: "Kattaqo'rg'on", address: "Kattaqo'rg'on tumani", certificates: [], updatedAt: ago(20) },
];

export const DEMO_PRODUCTS: FarmerProduct[] = [
  { id: 1, farmerId: 1, name: 'Mosh', variety: 'Durdona', qualityGrade: 'export', harvestYear: 2026, totalQty: 25, reservedQty: 0, exportQty: 25, price: 1150, storage: 'bor' },
  { id: 2, farmerId: 2, name: 'Mosh', variety: 'Marjon', qualityGrade: 'export', harvestYear: 2026, totalQty: 40, reservedQty: 0, exportQty: 40, price: 1120, storage: 'bor' },
  { id: 3, farmerId: 3, name: 'Mosh', variety: 'Durdona', qualityGrade: 'first', harvestYear: 2026, totalQty: 20, reservedQty: 0, exportQty: 20, price: 1100, storage: 'bor' },
  { id: 4, farmerId: 4, name: 'Mosh', qualityGrade: 'first', totalQty: 35, reservedQty: 0, exportQty: 35 },
  { id: 5, farmerId: 5, name: 'Nut', variety: 'Xalqaro', qualityGrade: 'first', harvestYear: 2026, totalQty: 18, reservedQty: 0, exportQty: 10, price: 640, storage: 'bor' },
];

export const DEMO_LOGISTICS: FarmerLogistics[] = [
  { farmerId: 1, warehouseAddress: 'Chimboy, Sanoat zonasi', transportType: 'Yuk mashinasi', deliveryAvailable: true, estDays: 3 },
  { farmerId: 2, warehouseAddress: 'Beruniy, temir yo‘l stansiyasi yaqinida', transportType: 'Yuk mashinasi / vagon', deliveryAvailable: true, estDays: 2 },
  { farmerId: 3, warehouseAddress: "Qo'ng'irot, markaziy ombor", transportType: 'Yuk mashinasi', deliveryAvailable: true },
  { farmerId: 4, transportType: 'Yuk mashinasi' },
  { farmerId: 5, warehouseAddress: "Kattaqo'rg'on ombori", deliveryAvailable: false },
];

export const DEMO_REQUESTS: ExportRequest[] = [
  { id: 1, buyer: 'Xitoy importyori (demo)', productName: 'Mosh', quantity: 100, country: 'Xitoy', minGrade: 'first', certRequired: true, status: 'open', picks: [] },
];
