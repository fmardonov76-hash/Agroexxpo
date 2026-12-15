// Ishga tushirish: node --experimental-strip-types scripts/agroexport.test.ts
import { DEMO_FARMERS, DEMO_PRODUCTS, DEMO_LOGISTICS, findMatches, reserve, selectable } from '../src/lib/agroExport.ts';

const eq = (name: string, got: unknown, want: unknown) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  (kutilgan ${want}, olingan ${got})`}`);
  if (!ok) process.exitCode = 1;
};

const req = { productName: 'Mosh', quantity: 100, minGrade: 'first' as const, certRequired: true };
const m = findMatches(req, DEMO_FARMERS, DEMO_PRODUCTS, DEMO_LOGISTICS);
console.table(m.picks.map((p) => ({ id: p.candidate.farmer.code, tuman: p.candidate.farmer.district, ball: p.candidate.readiness.total, mavjud: p.candidate.available, tanlandi: p.qty })));

eq('4 ta fermer aniqlandi', m.candidates.length, 4);
eq('jami mavjud 120 t', m.totalCandidateQty, 120);
eq('4 ta fermer tanlandi', m.picks.length, 4);
eq('4 ta tuman', new Set(m.picks.map((p) => p.candidate.farmer.district)).size, 4);
eq('tanlangan jami 100 t', m.selected, 100);
eq('yetishmovchilik 0', m.shortage, 0);

// Tasdiqlashdan oldin zaxira o'zgarmaydi
eq('rezervdan oldin zaxira 120', DEMO_PRODUCTS.filter((p) => p.name === 'Mosh').reduce((s, p) => s + selectable(p), 0), 120);

const r = reserve(DEMO_PRODUCTS, m.picks.map((p) => ({ productId: p.candidate.product.id, qty: p.qty })));
if (!r.ok) throw new Error(r.error);
eq('rezervdan keyin qolgan 20 t', r.products.filter((p) => p.name === 'Mosh').reduce((s, p) => s + selectable(p), 0), 20);

// Ikkinchi xaridor ortiqcha ajrata olmaydi
const again = reserve(r.products, [{ productId: 4, qty: 25 }]);
eq('ortiqcha rezerv rad etildi', again.ok, false);
eq('rad etilganda holat o‘zgarmadi', r.products.find((p) => p.id === 4)!.reservedQty, 15);

// Boshqa faol so'rovga ajratilgan miqdor qayta taklif qilinmaydi
const holds = new Map(m.picks.map((p) => [p.candidate.product.id, p.qty]));
const m2 = findMatches(req, DEMO_FARMERS, DEMO_PRODUCTS, DEMO_LOGISTICS, holds);
eq('ikkinchi so‘rovga faqat 20 t taklif', m2.selected, 20);
eq('ikkinchi so‘rovda yetishmayotgan 80 t', m2.shortage, 80);

// Narx chegarasi berilganda narxi noma'lum mahsulot avtomatik mos deb olinmasin.
const priceFiltered = findMatches(
  { productName: 'Mosh', quantity: 100, minGrade: 'first', certRequired: true, maxPrice: 1000 },
  DEMO_FARMERS, DEMO_PRODUCTS, DEMO_LOGISTICS,
);
eq('narxi noma’lum mahsulotlar narx filtri bilan chetlatiladi',
  priceFiltered.candidates.some((c) => c.product.id === 4), false);
