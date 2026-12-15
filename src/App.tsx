/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LoginPage } from './components/LoginPage';
import { DashboardView } from './components/DashboardView';
import { ProductsView } from './components/ProductsView';
import { OrdersView } from './components/OrdersView';
import { AIMarketIntelligenceView } from './components/AIMarketIntelligenceView';
import { LogisticsView } from './components/LogisticsView';
import { CertificatesView } from './components/CertificatesView';
import { FinancialView } from './components/FinancialView';
import { MessagesView } from './components/MessagesView';
import { SettingsView } from './components/SettingsView';
import { AddProductModal } from './components/AddProductModal';
import { AgroExportView } from './components/AgroExportView';
import { ExportPipelineView } from './components/ExportPipelineView';
import { Product, Order, Language, UserRole } from './types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data/mockData';
import {
  LayoutDashboard,
  Package,
  Sparkles,
  FileText,
  Menu,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [lang, setLang] = useState<Language>('uz');
  const [role, setRole] = useState<UserRole>('exporter');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [selectedAiProduct, setSelectedAiProduct] = useState<string>('Uzum');
  const [activeMessageTarget, setActiveMessageTarget] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAddProduct = (newProd: Product) => {
    setProducts([newProd, ...products]);
  };

  const handleOpenAiAnalysis = (productName?: string) => {
    if (productName) setSelectedAiProduct(productName);
    setActiveTab('market-ai');
  };

  const handleOpenMessages = (buyerName: string) => {
    setActiveMessageTarget(buyerName);
    setActiveTab('messages');
  };

  const handleSelectProduct = (product: Product) => {
    handleOpenAiAnalysis(product.name);
  };

  const handleInitiateExport = (product: string, country: string) => {
    setActiveTab('export');
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={(selectedRole) => { setRole(selectedRole); setIsAuthenticated(true); }} />;
  }

  return (
    <div className="min-h-screen bg-[#f5f7f5] text-slate-800 flex flex-col md:flex-row antialiased selection:bg-emerald-800 selection:text-white">
      {/* 1. Left Sidebar (Persistent on desktop, Drawer on mobile) */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* 2. Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen pb-16 md:pb-0">
        {/* Sticky Top Bar */}
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          lang={lang}
          setLang={setLang}
          role={role}
          onAddProduct={() => setIsAddProductOpen(true)}
          onToggleMobileMenu={() => setMobileMenuOpen(true)}
        />

        {/* Viewport Content */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-[1500px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              products={products}
              lang={lang}
              onAddProduct={() => setIsAddProductOpen(true)}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onSelectProduct={handleSelectProduct}
              onOpenAiAnalysis={handleOpenAiAnalysis}
            />
          )}

          {activeTab === 'products' && (
            <ProductsView
              products={products}
              lang={lang}
              onAddProduct={() => setIsAddProductOpen(true)}
              onSelectProduct={handleSelectProduct}
              onOpenAiAnalysis={handleOpenAiAnalysis}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView
              orders={orders}
              lang={lang}
              onOpenMessages={handleOpenMessages}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'market-ai' && (
            <AIMarketIntelligenceView
              lang={lang}
              initialProduct={selectedAiProduct}
              onInitiateExport={handleInitiateExport}
            />
          )}

          {activeTab === 'export' && (
            <ExportPipelineView
              lang={lang}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'agroexport' && <AgroExportView role={role} />}

          {activeTab === 'logistics' && (
            <LogisticsView lang={lang} />
          )}

          {activeTab === 'certificates' && (
            <CertificatesView lang={lang} />
          )}

          {activeTab === 'financial' && (
            <FinancialView lang={lang} />
          )}

          {activeTab === 'messages' && (
            <MessagesView
              lang={lang}
              initialChatTarget={activeMessageTarget}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView lang={lang} />
          )}
        </main>
      </div>

      {/* 3. Mobile Bottom Navigation Bar (Fixed for quick 1-thumb thumb access on phones) */}
      <nav
        aria-label="Mobil navigatsiya"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-3 py-1.5 flex items-center justify-around shadow-lg"
      >
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-colors min-w-[56px] min-h-[44px] cursor-pointer ${
            activeTab === 'dashboard'
              ? 'text-emerald-800 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 leading-tight">Asosiy</span>
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-colors min-w-[56px] min-h-[44px] cursor-pointer ${
            activeTab === 'products'
              ? 'text-emerald-800 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Package className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 leading-tight">Mahsulot</span>
        </button>

        <button
          onClick={() => setActiveTab('market-ai')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-colors min-w-[56px] min-h-[44px] cursor-pointer ${
            activeTab === 'market-ai'
              ? 'text-purple-700 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
          </div>
          <span className="text-[10px] mt-0.5 leading-tight">AI Bozor</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-colors min-w-[56px] min-h-[44px] cursor-pointer ${
            activeTab === 'orders'
              ? 'text-emerald-800 font-bold'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 leading-tight">Buyurtma</span>
        </button>

        <button
          onClick={() => setMobileMenuOpen(true)}
          className="flex flex-col items-center justify-center p-1.5 rounded-xl text-slate-500 hover:text-emerald-800 transition-colors min-w-[56px] min-h-[44px] cursor-pointer"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 leading-tight">Barchasi</span>
        </button>
      </nav>

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={() => setIsAddProductOpen(false)}
        onAddProduct={handleAddProduct}
      />
    </div>
  );
}
