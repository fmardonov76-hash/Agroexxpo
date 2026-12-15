export type Language = 'uz' | 'ru' | 'en';

export type UserRole = 'admin' | 'exporter' | 'buyer';

export interface Product {
  id: string;
  name: string;
  variety: string;
  category: 'fruits' | 'vegetables' | 'cotton' | 'dried_fruits' | 'nuts';
  quantityKg: number;
  availableKg: number;
  pricePerKgUsd: number;
  marketPriceUsd: number;
  harvestDate: string;
  region: string;
  status: 'Faol' | 'Kutilmoqda' | 'Sotildi';
  imageUrl: string;
  certificates: string[];
  description: string;
  minOrderKg: number;
  packaging: string;
  storageTemp: string;
}

export interface MarketDestination {
  country: string;
  countryCode: string;
  flag: string;
  demandTrend: string;
  pricePremium: string;
  avgPriceUsd: string;
  localPriceUsd: string;
  tariffRate: string;
  transitTime: string;
  topBuyerCompanies: string[];
  requiredCertificates: string[];
  source: string;
  confidence: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerName: string;
  buyerCompany: string;
  buyerCountry: string;
  buyerFlag: string;
  productName: string;
  quantityKg: number;
  totalAmountUsd: number;
  unitPriceUsd: number;
  status: 'yangi' | 'shartnoma' | 'logistika' | 'bojxona' | 'yakunlangan';
  statusLabelUz: string;
  createdAt: string;
  destinationPort: string;
  incoterms: 'FOB' | 'CIF' | 'DAP' | 'CIP';
  paymentMethod: 'Akkreditiv (L/C)' | 'Bank kafolati' | '30% Avans + 70% BL';
}

export interface RouteOption {
  id: string;
  name: string;
  origin: string;
  destination: string;
  transportType: 'air' | 'reefer_tir' | 'rail' | 'multimodal';
  transitDays: string;
  costPerKgUsd: number;
  totalCostUsd: number;
  carbonScore: string;
  reliability: string;
  keyTransitHubs: string[];
}
