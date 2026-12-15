import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Globe2, LockKeyhole, Mail, ShieldCheck, Sprout, Sparkles } from 'lucide-react';
import type { UserRole } from '../types';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [email, setEmail] = useState('demo@agroexport.uz');
  const [password, setPassword] = useState('demo1234');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('exporter');

  const roles: { id: UserRole; title: string; subtitle: string; initials: string }[] = [
    { id: 'exporter', title: 'Eksportchi / Fermer', subtitle: 'Mahsulot va eksport jarayonlari', initials: 'EF' },
    { id: 'buyer', title: 'Xalqaro xaridor', subtitle: 'Takliflar va buyurtmalar', initials: 'XA' },
    { id: 'admin', title: 'Administrator', subtitle: 'Platformani boshqarish', initials: 'AD' },
  ];

  const submitDemo = (event: React.FormEvent) => {
    event.preventDefault();
    setFormError('');
    if (mode === 'register') {
      if (!fullName.trim()) { setFormError('Ism-familiyangizni kiriting.'); return; }
      if (password.length < 8) { setFormError('Parol kamida 8 ta belgidan iborat bo‘lishi kerak.'); return; }
      if (password !== confirmPassword) { setFormError('Parollar bir-biriga mos kelmadi.'); return; }
    }
    onLogin(selectedRole);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f4f7f3] text-slate-900">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-lime-200/30 blur-3xl" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-2 lg:px-10">
        <section className="hidden lg:flex lg:flex-col lg:justify-between lg:self-stretch lg:py-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b3d2e] text-emerald-300 shadow-lg shadow-emerald-950/15"><Sprout className="h-7 w-7" /></div>
            <div><p className="text-xl font-extrabold tracking-tight">Agro<span className="text-emerald-700">Export</span></p><p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">O‘zbekiston AgroTech</p></div>
          </div>
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-emerald-800"><Sparkles className="h-3.5 w-3.5" /> Yangi avlod agro-eksport platformasi</div>
            <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-[#0b3025] xl:text-6xl">Mahsulotingizni <span className="text-emerald-700">jahon bozoriga</span> olib chiqing.</h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-600">Eksport imkoniyatlari, xalqaro xaridorlar, bozor tahlili va logistika — yagona raqamli ekotizimda.</p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[['01','Bozor tahlili'],['02','Xaridorlar bilan aloqa'],['03','Eksport boshqaruvi']].map(([n,label]) => <div key={n} className="rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur"><p className="text-xs font-bold text-emerald-700">{n}</p><p className="mt-2 text-sm font-semibold text-slate-700">{label}</p></div>)}
            </div>
          </div>
          <p className="text-xs text-slate-500">© 2026 AgroExport · O‘zbekiston qishloq xo‘jaligi mahsulotlari uchun</p>
        </section>

        <section className="mx-auto w-full max-w-md">
          <div className="mb-7 flex items-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0b3d2e] text-emerald-300"><Sprout className="h-6 w-6" /></div>
            <div><p className="text-lg font-extrabold">Agro<span className="text-emerald-700">Export</span></p><p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">O‘zbekiston AgroTech</p></div>
          </div>
          <div className="rounded-[2rem] border border-white bg-white/90 p-6 shadow-[0_24px_80px_-28px_rgba(6,55,37,0.28)] backdrop-blur sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">AgroExport platformasi</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#102f25]">{mode === 'login' ? 'Hisobingizga kiring' : 'Yangi hisob yarating'}</h2>
              <p className="mt-2 text-sm text-slate-500">{mode === 'login' ? 'Platformani davom ettirish uchun tizimga kiring.' : 'AgroExport imkoniyatlaridan foydalanish uchun ro‘yxatdan o‘ting.'}</p>
            </div>
            <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button type="button" onClick={() => {setMode('login');setFormError('');}} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${mode === 'login' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-500'}`}>Kirish</button>
              <button type="button" onClick={() => {setMode('register');setFormError('');}} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${mode === 'register' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-500'}`}>Ro‘yxatdan o‘tish</button>
            </div>
            <form onSubmit={submitDemo} className="space-y-4">
              {mode === 'register' && <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-700">Ism va familiya</span><input type="text" required value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Ism Familiya" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10"/></label>}
              <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-700">Elektron pochta</span><span className="relative block"><Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10"/></span></label>
              <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-700">Parol</span><span className="relative block"><LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/><input type={showPassword?'text':'password'} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Parolingiz" className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-11 text-sm outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10"/><button type="button" onClick={()=>setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700" aria-label="Parolni ko‘rsatish">{showPassword?<EyeOff className="h-4 w-4"/>:<Eye className="h-4 w-4"/>}</button></span></label>
              {mode === 'register' && <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-700">Parolni tasdiqlang</span><input type="password" required value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Parolni qayta kiriting" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10"/></label>}
              <div><div className="mb-2 flex items-center justify-between"><span className="text-xs font-semibold text-slate-700">{mode === 'login' ? 'Demo profilni tanlang' : 'Hisob turi'}</span><span className="text-[10px] font-semibold text-emerald-700">DEMO MODE</span></div><div className="space-y-2">{roles.map(role=><button type="button" key={role.id} onClick={()=>setSelectedRole(role.id)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${selectedRole===role.id?'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-600/10':'border-slate-200 bg-white hover:border-emerald-300'}`}><span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-extrabold ${selectedRole===role.id?'bg-[#0b3d2e] text-white':'bg-slate-100 text-slate-600'}`}>{role.initials}</span><span className="min-w-0 flex-1"><span className="block text-sm font-bold text-slate-800">{role.title}</span><span className="mt-0.5 block text-xs text-slate-500">{role.subtitle}</span></span><span className={`h-4 w-4 rounded-full border-2 ${selectedRole===role.id?'border-emerald-700 bg-emerald-600 ring-2 ring-emerald-200':'border-slate-300'}`}/></button>)}</div></div>
              {formError && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">{formError}</p>}
              <button type="submit" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b3d2e] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-[#072a1f]">{mode === 'login' ? 'Demo sifatida kirish' : 'Demo hisob yaratish'} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></button>
            </form>
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2.5 text-[11px] leading-5 text-amber-800"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0"/><span>Kirish va ro‘yxatdan o‘tish hozircha demo rejimida. Ma’lumotlar serverda saqlanmaydi va parol haqiqiy autentifikatsiya orqali tekshirilmaydi. Backend va ma’lumotlar bazasi ulanishi kerak.</span></div>
          </div>
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500"><Globe2 className="h-3.5 w-3.5"/> O‘zbekistondan jahon bozoriga</div>
        </section>
      </div>
    </main>
  );
};
