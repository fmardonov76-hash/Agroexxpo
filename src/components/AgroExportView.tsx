import React, { useMemo, useState } from 'react';
import { Search, Sprout, MapPin, Package, ClipboardList, Truck, RefreshCcw, CheckCircle2, AlertTriangle, SlidersHorizontal, Lock, Plus } from 'lucide-react';
import type { UserRole } from '../types';
import {
  DEMO_FARMERS, DEMO_PRODUCTS, DEMO_LOGISTICS, DEMO_REQUESTS,
  computeReadiness, findMatches, reserve, selectable, GRADE_LABEL,
  type FarmerProduct, type ExportRequest, type Grade
} from '../lib/agroExport';

type Tab = 'farmers' | 'inventory' | 'requests' | 'matching' | 'readiness' | 'logistics';
const input = 'mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20';
const card = 'rounded-2xl border border-slate-200 bg-white shadow-xs';
const th = 'px-3 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-slate-500';
const td = 'px-3 py-3 text-xs text-slate-700';

export const AgroExportView: React.FC<{ role: UserRole }> = ({ role }) => {
  const [tab, setTab] = useState<Tab>('matching');
  const [products, setProducts] = useState<FarmerProduct[]>(() => {
    try { const v = localStorage.getItem('agroexport-demo-products'); return v ? JSON.parse(v) : DEMO_PRODUCTS; } catch { return DEMO_PRODUCTS; }
  });
  const [requests, setRequests] = useState<ExportRequest[]>(() => {
    try { const v = localStorage.getItem('agroexport-demo-requests'); return v ? JSON.parse(v) : DEMO_REQUESTS; } catch { return DEMO_REQUESTS; }
  });
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ productName: 'Mosh', quantity: 100, country: 'Xitoy', minGrade: 'first' as Grade | '', certRequired: true, maxPrice: '' });
  const [message, setMessage] = useState<{ok:boolean;text:string}|null>(null);
  const [newProduct, setNewProduct] = useState({ farmerId: '1', name: 'Mosh', qty: '10', grade: 'first' as Grade, price: '1100' });

  const farmers = DEMO_FARMERS;
  const logistics = DEMO_LOGISTICS;
  const fById = (id: number) => farmers.find(f => f.id === id) ?? farmers[0];
  const canEdit = (id: number) => role === 'admin' || id === 1;
  const currentMatch = useMemo(() => findMatches({
    productName: form.productName, quantity: Math.max(0, Number(form.quantity)),
    minGrade: form.minGrade || undefined, certRequired: form.certRequired,
    maxPrice: form.maxPrice.trim() ? Number(form.maxPrice) : undefined
  }, farmers, products, logistics), [form, products]);
  const fmt = (n: number) => n.toLocaleString('uz-UZ', { maximumFractionDigits: 2 });
  const statusClass = (score: number) => score >= 90 ? 'bg-emerald-100 text-emerald-800' : score >= 70 ? 'bg-blue-100 text-blue-800' : score >= 40 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800';

  const persistProducts = (next: FarmerProduct[]) => { setProducts(next); localStorage.setItem('agroexport-demo-products', JSON.stringify(next)); };
  const persistRequests = (next: ExportRequest[]) => { setRequests(next); localStorage.setItem('agroexport-demo-requests', JSON.stringify(next)); };
  const confirmRequest = () => {
    const req = requests.find(r => r.status === 'open' && r.productName.toLowerCase() === form.productName.toLowerCase() && r.quantity === Number(form.quantity)) ?? {
      id: Math.max(0, ...requests.map(r => r.id)) + 1, buyer: 'Demo xaridor', productName: form.productName, quantity: Number(form.quantity), country: form.country, minGrade: form.minGrade || undefined, certRequired: form.certRequired, maxPrice: form.maxPrice ? Number(form.maxPrice) : undefined, status: 'open' as const, picks: []
    };
    const allocation = currentMatch.picks.map(p => ({ productId: p.candidate.product.id, qty: p.qty }));
    if (!currentMatch.fullyCovered) { setMessage({ok:false,text:`So‘rovni to‘liq qoplash uchun yana ${fmt(currentMatch.shortage)} tonna kerak.`}); return; }
    const reserved = reserve(products, allocation);
    if (!reserved.ok) { setMessage({ok:false,text:reserved.error}); return; }
    const nextProducts = reserved.products;
    const confirmed: ExportRequest = { ...req, status: 'confirmed', picks: currentMatch.picks.map(p => ({ productId: p.candidate.product.id, farmerId: p.candidate.farmer.id, qty: p.qty, score: p.candidate.readiness.total })) };
    persistProducts(nextProducts);
    persistRequests([...requests.filter(r => r.id !== req.id), confirmed]);
    setMessage({ok:true,text:`Buyurtma tasdiqlandi. ${fmt(currentMatch.selected)} tonna mahsulot demo zaxirasida rezerv qilindi.`});
  };
  const reset = () => {
    persistProducts(DEMO_PRODUCTS); persistRequests(DEMO_REQUESTS); setMessage({ok:true,text:'Demo ma’lumotlar boshlang‘ich holatga qaytarildi.'});
  };
  const addInventory = (e: React.FormEvent) => {
    e.preventDefault();
    const id = Math.max(0, ...products.map(p => p.id)) + 1;
    const farmerId = Number(newProduct.farmerId);
    const qty = Math.max(0, Number(newProduct.qty));
    persistProducts([...products, { id, farmerId, name: newProduct.name.trim(), qualityGrade: newProduct.grade, totalQty: qty, reservedQty: 0, exportQty: qty, price: newProduct.price ? Number(newProduct.price) : undefined }]);
    setMessage({ok:true,text:'Demo inventariga mahsulot qo‘shildi.'});
  };

  const tabs: {id:Tab;label:string;Icon:React.ElementType}[] = [
    {id:'farmers',label:'Fermerlar bazasi',Icon:Sprout},
    {id:'inventory',label:'Mahsulot zaxirasi',Icon:Package},
    {id:'requests',label:'Eksport so‘rovlari',Icon:ClipboardList},
    {id:'matching',label:'Smart Matching',Icon:SlidersHorizontal},
    {id:'readiness',label:'Tayyorlik darajasi',Icon:CheckCircle2},
    {id:'logistics',label:'Logistika',Icon:Truck}
  ];
  const summary = [
    {label:'Fermerlar',value:farmers.length},
    {label:'Jami mahsulot',value:`${fmt(products.reduce((s,p)=>s+p.totalQty,0))} t`},
    {label:'Eksport uchun bo‘sh',value:`${fmt(products.reduce((s,p)=>s+selectable(p),0))} t`},
    {label:'Faol so‘rovlar',value:requests.filter(r=>r.status==='open').length}
  ];
  const Table = ({headers,children}:{headers:string[];children:React.ReactNode}) => <div className={`${card} overflow-hidden`}><div className="overflow-x-auto"><table className="w-full min-w-[740px]"><thead className="bg-slate-50"><tr>{headers.map(h=><th key={h} className={th}>{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{children}</tbody></table></div></div>;

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-gradient-to-r from-[#093527] to-[#14533d] p-6 text-white shadow-sm">
        <div className="flex items-center gap-2 text-emerald-200"><Sprout className="h-5 w-5"/><span className="text-xs font-bold uppercase tracking-wider">AgroExport · Smart supply network</span></div>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Fermerlar bazasi va eksportga tayyorgarlik</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-emerald-100">Xaridor talabi bo‘yicha hududlar, zaxira, sifat, sertifikat va logistika imkoniyatlarini bir joyda tahlil qiling. Ma’lumotlar ushbu versiyada demo hisoblanadi.</p>
        <span className="mt-4 inline-flex rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-100">DEMO MA’LUMOTLAR · Real fermerlar bazasi emas</span>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{summary.map(s=><div key={s.label} className={`${card} p-4`}><p className="text-xs text-slate-500">{s.label}</p><p className="mt-1 text-2xl font-extrabold text-slate-900">{s.value}</p></div>)}</div>

      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2">{tabs.map(({id,label,Icon})=><button key={id} onClick={()=>setTab(id)} className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold ${tab===id?'bg-emerald-800 text-white':'text-slate-600 hover:bg-slate-50'}`}><Icon className="h-4 w-4"/>{label}</button>)}</div>

      {tab === 'farmers' && <>
        <div className={`${card} p-3`}><div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400"/><input className={`${input} mt-0 pl-9`} placeholder="Farmer ID, fermer, viloyat yoki tuman..." value={search} onChange={e=>setSearch(e.target.value)}/></div></div>
        <Table headers={['Farmer ID','Fermer / korxona','Telefon','Viloyat','Tuman','Sertifikat','Tayyorlik']}>{farmers.filter(f=>`${f.code} ${f.fullName} ${f.region} ${f.district}`.toLowerCase().includes(search.toLowerCase())).map(f=>{const r=computeReadiness(f,products.filter(p=>p.farmerId===f.id),logistics.find(l=>l.farmerId===f.id));return <tr key={f.id}><td className={`${td} font-mono font-bold`}>{f.code}</td><td className={td}>{f.fullName}</td><td className={td}>{f.phone??'Ma’lumot yo‘q'}</td><td className={td}>{f.region}</td><td className={td}>{f.district}</td><td className={td}>{f.certificates.length} ta</td><td className={td}><span className={`rounded-full px-2 py-1 text-[11px] font-bold ${statusClass(r.total)}`}>{r.total}/100</span></td></tr>})}</Table>
      </>}

      {tab === 'inventory' && <>
        <form onSubmit={addInventory} className={`${card} grid gap-3 p-4 sm:grid-cols-5`}>
          <label className="text-xs text-slate-600">Fermer<select className={input} value={newProduct.farmerId} onChange={e=>setNewProduct({...newProduct,farmerId:e.target.value})}>{farmers.map(f=><option key={f.id} value={f.id}>{f.code} · {f.district}</option>)}</select></label>
          <label className="text-xs text-slate-600">Mahsulot<input className={input} value={newProduct.name} onChange={e=>setNewProduct({...newProduct,name:e.target.value})}/></label>
          <label className="text-xs text-slate-600">Miqdor (t)<input type="number" min="0.1" step="0.1" className={input} value={newProduct.qty} onChange={e=>setNewProduct({...newProduct,qty:e.target.value})}/></label>
          <label className="text-xs text-slate-600">Sifat<select className={input} value={newProduct.grade} onChange={e=>setNewProduct({...newProduct,grade:e.target.value as Grade})}><option value="export">Eksport</option><option value="first">1-nav</option><option value="second">2-nav</option></select></label>
          <button className="mt-4 flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-800 px-3 text-xs font-bold text-white"><Plus className="h-4 w-4"/>Demo mahsulot qo‘shish</button>
        </form>
        <Table headers={['Farmer ID','Mahsulot','Tuman','Sifat','Jami','Rezerv','Eksportga ajratilgan','Bo‘sh','Narx (USD/t)']}>{products.map(p=><tr key={p.id}><td className={`${td} font-mono font-bold`}>{fById(p.farmerId).code}</td><td className={td}>{p.name}</td><td className={td}>{fById(p.farmerId).district}</td><td className={td}>{p.qualityGrade?GRADE_LABEL[p.qualityGrade]:'Ko‘rsatilmagan'}</td><td className={td}>{p.totalQty} t</td><td className={td}>{p.reservedQty} t</td><td className={td}>{p.exportQty} t</td><td className={`${td} font-bold text-emerald-800`}>{selectable(p)} t</td><td className={td}>{p.price??'—'}</td></tr>)}</Table>
      </>}

      {tab === 'requests' && <Table headers={['Xaridor','Mahsulot','Miqdor','Davlat','Sertifikat','Holati','Tanlangan fermerlar']}>{requests.map(r=><tr key={r.id}><td className={td}>{r.buyer}</td><td className={td}>{r.productName}</td><td className={td}>{r.quantity} t</td><td className={td}>{r.country}</td><td className={td}>{r.certRequired?'Talab qilinadi':'Ixtiyoriy'}</td><td className={td}>{r.status==='confirmed'?'Tasdiqlangan':'Ochiq'}</td><td className={td}>{r.picks.length||'Hali tanlanmagan'}</td></tr>)}</Table>}

      {tab === 'matching' && <div className="space-y-4">
        <div className={`${card} grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5`}>
          <label className="text-xs text-slate-600">Mahsulot<input className={input} value={form.productName} onChange={e=>setForm({...form,productName:e.target.value})}/></label>
          <label className="text-xs text-slate-600">Talab (tonna)<input type="number" min="0.1" step="0.1" className={input} value={form.quantity} onChange={e=>setForm({...form,quantity:Number(e.target.value)})}/></label>
          <label className="text-xs text-slate-600">Davlat<input className={input} value={form.country} onChange={e=>setForm({...form,country:e.target.value})}/></label>
          <label className="text-xs text-slate-600">Minimal sifat<select className={input} value={form.minGrade} onChange={e=>setForm({...form,minGrade:e.target.value as Grade|''})}><option value="">Barcha navlar</option><option value="export">Eksport</option><option value="first">1-nav</option><option value="second">2-nav</option></select></label>
          <label className="text-xs text-slate-600">Maks. narx USD/t<input type="number" className={input} placeholder="Ixtiyoriy" value={form.maxPrice} onChange={e=>setForm({...form,maxPrice:e.target.value})}/></label>
          <label className="flex items-center gap-2 text-xs text-slate-700 sm:col-span-2"><input type="checkbox" checked={form.certRequired} onChange={e=>setForm({...form,certRequired:e.target.checked})}/>Sertifikat talab qilinadi</label>
        </div>
        <div className={`${card} p-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-lg font-bold text-slate-900">Smart Matching natijasi</h3><p className="text-xs text-slate-500">Fermerlar eksportga tayyorlik balli va mavjud hajm bo‘yicha saralangan.</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${currentMatch.fullyCovered?'bg-emerald-100 text-emerald-800':'bg-amber-100 text-amber-800'}`}>{currentMatch.fullyCovered?'Talab qoplanadi':`Yetishmaydi: ${fmt(currentMatch.shortage)} t`}</span></div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center"><div className="rounded-xl bg-slate-50 p-3"><small className="text-slate-500">Mos fermerlar</small><p className="text-xl font-bold">{currentMatch.candidates.length}</p></div><div className="rounded-xl bg-slate-50 p-3"><small className="text-slate-500">Mavjud hajm</small><p className="text-xl font-bold">{fmt(currentMatch.totalCandidateQty)} t</p></div><div className="rounded-xl bg-slate-50 p-3"><small className="text-slate-500">Tanlangan</small><p className="text-xl font-bold text-emerald-800">{fmt(currentMatch.selected)} t</p></div></div>
          <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[650px] text-left text-xs"><thead className="bg-slate-50"><tr>{['Farmer ID','Tuman','Mavjud','Tanlandi','Tayyorlik','Logistika'].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{currentMatch.picks.map(({candidate,qty})=><tr key={candidate.product.id}><td className={`${td} font-mono font-bold`}>{candidate.farmer.code}</td><td className={td}>{candidate.farmer.district}</td><td className={td}>{candidate.available} t</td><td className={`${td} font-bold text-emerald-800`}>{qty} t</td><td className={td}><span className={`rounded-full px-2 py-1 font-bold ${statusClass(candidate.readiness.total)}`}>{candidate.readiness.total}/100</span></td><td className={td}>{logistics.find(l=>l.farmerId===candidate.farmer.id)?.estDays??'—'} kun</td></tr>)}</tbody></table></div>
          <div className="mt-4 flex flex-wrap gap-2"><button onClick={confirmRequest} disabled={!currentMatch.picks.length||role==='exporter'&&!currentMatch.fullyCovered} className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-xs font-bold text-white disabled:opacity-40"><Lock className="h-4 w-4"/>Buyurtmani tasdiqlash va rezerv</button><button onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-700"><RefreshCcw className="h-4 w-4"/>Demo holatni tiklash</button></div>
          {message && <p className={`mt-3 text-xs font-semibold ${message.ok?'text-emerald-700':'text-rose-700'}`}>{message.text}</p>}
          <p className="mt-3 text-[11px] text-slate-500">Taklif bosqichida zaxira o‘zgarmaydi. Tasdiqlash bu versiyada faqat brauzer demo ma’lumotini yangilaydi, server rezervatsiyasi emas.</p>
        </div>
        {currentMatch.excluded.length>0 && <div className={`${card} p-4`}><h4 className="mb-2 text-sm font-bold">Filtrdan o‘tmaganlar</h4>{currentMatch.excluded.map(x=><p key={x.product.id} className="text-xs text-slate-600">{x.farmer.code} · {x.farmer.district}: {x.reason}</p>)}</div>}
      </div>}

      {tab === 'readiness' && <div className="grid gap-4 lg:grid-cols-2">{farmers.map(f=>{const score=computeReadiness(f,products.filter(p=>p.farmerId===f.id),logistics.find(l=>l.farmerId===f.id));return <div key={f.id} className={`${card} p-4`}><div className="mb-3 flex items-center justify-between"><div><p className="font-mono text-xs text-slate-500">{f.code} · {f.district}</p><h3 className="font-bold">{f.fullName}</h3></div><span className={`rounded-full px-3 py-1 text-sm font-bold ${statusClass(score.total)}`}>{score.total}/100</span></div><p className="mb-3 text-xs text-slate-600">{score.label}</p>{score.parts.map(part=><div key={part.key} className="mb-3"><div className="flex justify-between text-xs"><span>{part.label}</span><b>{part.points}/{part.max}</b></div><div className="mt-1 h-1.5 rounded-full bg-slate-100"><div className="h-1.5 rounded-full bg-emerald-600" style={{width:`${part.points/part.max*100}%`}}/></div>{part.missing.length>0&&<p className="mt-1 text-[11px] text-amber-700">Yetishmaydi: {part.missing.join(', ')}</p>}</div>)}</div>})}</div>}

      {tab === 'logistics' && <><Table headers={['Farmer ID','Hudud','Ombor','Transport','Yetkazish','Muddat']}>{farmers.map(f=>{const lg=logistics.find(l=>l.farmerId===f.id);return <tr key={f.id}><td className={`${td} font-mono font-bold`}>{f.code}</td><td className={td}>{f.region}, {f.district}</td><td className={td}>{lg?.warehouseAddress??'Ma’lumot yo‘q'}</td><td className={td}>{lg?.transportType??'Ma’lumot yo‘q'}</td><td className={td}>{lg?.deliveryAvailable==null?'Noma’lum':lg.deliveryAvailable?'Mavjud':'Yo‘q'}</td><td className={td}>{lg?.estDays==null?'—':`${lg.estDays} kun`}</td></tr>})}</Table><p className="text-xs text-slate-500">Masofa va transport xarajatlari uchun haqiqiy marshrut/tarif manbasi ulanmagan. Shu sababli taxminiy qiymat ko‘rsatilmaydi.</p></>}
    </div>
  );
};
