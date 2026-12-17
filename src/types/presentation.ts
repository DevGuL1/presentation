export type UnitStatus = 'available' | 'reserved' | 'sold' | 'unavailable';

export type SlideChapter =
  | 'Vision & Opportunity'
  | 'Discovery & Mapping'
  | '2D, 3D & Walkthrough'
  | 'AI Intelligence'
  | 'Booking & Portals'
  | 'FinTech & Mobile'
  | 'Engineering & 3D Pipeline'
  | 'Business & Roadmap';

export interface RoomSpec {
  id: string;
  name: string;
  areaSqm: number;
  dimensions: string;
  orientation: 'North' | 'South' | 'East' | 'West';
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'living' | 'kitchen' | 'bedroom' | 'bath' | 'balcony' | 'hall';
}

export interface ApartmentUnit {
  id: string;
  unitNumber: string;
  complexId: string;
  complexName: string;
  developer: string;
  district: string;
  city: string;
  tower: string;
  entrance: string;
  floor: number;
  rooms: number;
  areaSqm: number;
  balconySqm: number;
  priceUsd: number;
  pricePerSqm: number;
  status: UnitStatus;
  hasBalcony: boolean;
  hasParking: boolean;
  orientation: 'South' | 'East' | 'West' | 'North-East' | 'South-West';
  deliveryQuarter: string;
  constructionProgress: number;
  highlights: string[];
  floorPositionIndex: number; // 0..3 around tower perimeter
}

export interface ResidentialComplex {
  id: string;
  name: string;
  developer: string;
  city: string;
  district: string;
  priceFromUsd: number;
  deliveryQuarter: string;
  status: 'Under Construction' | 'Ready to Move' | 'Pre-Sale';
  availableUnits: number;
  has3D: boolean;
  mapX: number; // percentage 0-100
  mapY: number; // percentage 0-100
  nearbyTransitMin: number;
  nearbyParkMin: number;
  nearbySchoolMin: number;
}

export interface SlideDefinition {
  id: number;
  slug: string;
  chapter: SlideChapter;
  title: string;
  subtitle: string;
  theme: 'dark' | 'light';
  mockupTag?: string;
  presenterNotes: string;
  talkingPoints: string[];
  durationSec: number;
}

export interface MortgageInput {
  propertyPrice: number;
  downPaymentPercent: number;
  annualInterestRate: number;
  termYears: number;
}

export interface MortgageResult {
  downPaymentAmount: number;
  loanAmount: number;
  monthlyPayment: number;
  totalInterest: number;
  totalPayable: number;
}

export interface AiQueryIntent {
  rooms?: number;
  maxAreaSqm?: number;
  minAreaSqm?: number;
  district?: string;
  requiresBalcony: boolean;
  requiresParking: boolean;
  detectedLanguage: 'en' | 'ka' | 'ru';
  summaryLabel: string;
}
