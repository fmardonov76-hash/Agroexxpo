import React, { useState } from 'react';
import { FileText, Truck, CheckCircle2, Clock, ShieldCheck, MessageSquare, X, Download } from 'lucide-react';
import { Order, Language } from '../types';
import { translations } from '../i18n/translations';

interface OrdersViewProps {
  orders: Order[];
  lang: Language;
  onOpenMessages?: (buyerName: string) => void;
  onNavigateTab?: (tab: string) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ orders, lang, onOpenMessages }) => {
  const t = translations[lang];
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  const status = (order: Order) => {
    const map = {
      yangi: { label: 'Yangi so‘rov', Icon: Clock, style: 'bg-blue-50 text-blue-700 border-blue-200' },
      shartnoma: { label: 'Shartnoma jarayonida', Icon: FileText, style: 'bg-amber-50 text-amber-700 border-amber-200' },
      logistika: { label: 'Logistika / Yo‘lda', Icon: Truck, style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
      bojxona: { label: 'Bojxona rasmiylashtiruvi', Icon: ShieldCheck, style: 'bg-purple-50 text-purple-700 border-purple-200' },
      yakunlangan: { label: 'Bajarildi', Icon: CheckCircle2, style: 'bg-slate-100 text-slate-700 border-slate-200' }
    }[order.status];
    return <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold ${map.style}`}><map.Icon className="h-3 w-3"/>{map.label}</span>;
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div><h2 className="text-2xl font-bold tracking-tight text-slate-900">Xalqaro buyurtmalar va shartnomalar</h2><p className="mt-1 text-xs text-slate-500">Xaridor so‘rovlari, eksport bitimlari va yetkazib berish holati</p></div>
        <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">Jami: {orders.length} ta bitim</span>
      </header>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><tr>{['Buyurtma №','Xaridor','Mahsulot / hajm','Qiymati','Yetkazish','Holati','Amallar'].map(v=><th key={v} className="px-4 py-4">{v}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map(o=><tr key={o.id} className="cursor-pointer hover:bg-emerald-50/30" onClick={()=>setSelectedOrder(o)}>
                <td className="whitespace-nowrap px-4 py-4 font-mono font-bold">{o.orderNumber}</td>
                <td className="px-4 py-4"><b className="block text-slate-900">{o.buyerFlag} {o.buyerCompany}</b><span className="text-slate-500">{o.buyerName}</span></td>
                <td className="px-4 py-4"><b>{o.productName}</b><span className="block text-slate-500">{o.quantityKg.toLocaleString('uz-UZ')} kg</span></td>
                <td className="px-4 py-4 font-mono font-bold text-emerald-800">${o.totalAmountUsd.toLocaleString('uz-UZ')}</td>
                <td className="px-4 py-4"><b>{o.incoterms}</b><span className="block max-w-40 truncate text-slate-500">{o.destinationPort}</span></td>
                <td className="px-4 py-4">{status(o)}</td>
                <td className="px-4 py-4"><div className="flex gap-1" onClick={e=>e.stopPropagation()}><button onClick={()=>setInvoiceOrder(o)} className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50" title="Invoys"><FileText className="h-4 w-4"/></button><button onClick={()=>onOpenMessages?.(o.buyerName)} className="rounded-lg border border-slate-200 p-2 hover:bg-emerald-50" title="Xabar"><MessageSquare className="h-4 w-4"/></button></div></td>
              </tr>)}
              {!orders.length && <tr><td colSpan={7} className="p-8 text-center text-slate-500">Buyurtmalar mavjud emas.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"><div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl"><div className="flex items-start justify-between"><div><p className="font-mono text-xs text-slate-500">{selectedOrder.orderNumber}</p><h3 className="mt-1 text-xl font-bold">{selectedOrder.buyerCompany}</h3><p className="text-xs text-slate-500">{selectedOrder.buyerCountry}</p></div><button onClick={()=>setSelectedOrder(null)} className="rounded-lg p-2 hover:bg-slate-100"><X className="h-4 w-4"/></button></div><div className="my-5 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-3"><small className="text-slate-500">Mahsulot</small><p className="font-bold">{selectedOrder.productName}</p></div><div className="rounded-xl bg-slate-50 p-3"><small className="text-slate-500">Miqdor</small><p className="font-bold">{selectedOrder.quantityKg.toLocaleString('uz-UZ')} kg</p></div><div className="rounded-xl bg-slate-50 p-3"><small className="text-slate-500">Qiymati</small><p className="font-bold text-emerald-800">${selectedOrder.totalAmountUsd.toLocaleString('uz-UZ')}</p></div><div className="rounded-xl bg-slate-50 p-3"><small className="text-slate-500">Incoterms</small><p className="font-bold">{selectedOrder.incoterms}</p></div></div><div className="mb-4">{status(selectedOrder)}</div><p className="text-xs text-slate-600">Yetkazish manzili: {selectedOrder.destinationPort}</p><p className="mt-1 text-xs text-slate-600">To‘lov shartlari: {selectedOrder.paymentMethod}</p><div className="mt-5 flex gap-2"><button onClick={()=>{setInvoiceOrder(selectedOrder);setSelectedOrder(null)}} className="flex-1 rounded-xl bg-slate-100 px-4 py-3 text-xs font-bold"><FileText className="mr-1 inline h-4 w-4"/>Invoys</button><button onClick={()=>{const buyer=selectedOrder.buyerName;setSelectedOrder(null);onOpenMessages?.(buyer)}} className="flex-1 rounded-xl bg-emerald-800 px-4 py-3 text-xs font-bold text-white"><MessageSquare className="mr-1 inline h-4 w-4"/>Xabar yuborish</button></div></div></div>}

      {invoiceOrder && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"><div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"><div className="flex items-center justify-between border-b pb-4"><div><h3 className="text-2xl font-black">PROFORMA INVOICE</h3><p className="font-mono text-xs text-slate-500">{invoiceOrder.orderNumber} · {invoiceOrder.createdAt}</p></div><button onClick={()=>setInvoiceOrder(null)} className="rounded-lg p-2 hover:bg-slate-100"><X className="h-4 w-4"/></button></div><div className="my-5 text-xs"><p><b>Eksportyor:</b> AgroExport platformasi</p><p className="mt-1"><b>Xaridor:</b> {invoiceOrder.buyerCompany} ({invoiceOrder.buyerCountry})</p><p className="mt-1"><b>Mahsulot:</b> {invoiceOrder.productName}</p><p className="mt-1"><b>Miqdor:</b> {invoiceOrder.quantityKg.toLocaleString('uz-UZ')} kg</p><p className="mt-1"><b>Birlik narxi:</b> ${invoiceOrder.unitPriceUsd}/kg</p><p className="mt-1 text-lg font-bold text-emerald-800">Jami: ${invoiceOrder.totalAmountUsd.toLocaleString('uz-UZ')}</p></div><button onClick={()=>window.print()} className="w-full rounded-xl bg-emerald-800 py-3 text-xs font-bold text-white"><Download className="mr-1 inline h-4 w-4"/>PDF / Chop etish</button><p className="mt-3 text-[10px] text-slate-400">Demo invoice — haqiqiy tijorat hujjati emas.</p></div></div>}
    </div>
  );
};
