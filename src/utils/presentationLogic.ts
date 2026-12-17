import type {
  AiQueryIntent,
  ApartmentUnit,
  MortgageInput,
  MortgageResult,
  UnitStatus,
} from '../types/presentation';

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(totalSlides - 1, Math.trunc(index)));
}

export function getSlideProgressPercent(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 1) return 100;
  const clamped = clampSlideIndex(currentIndex, totalSlides);
  return Math.round(((clamped + 1) / totalSlides) * 100);
}

export function getUnitStatusCounts(units: ApartmentUnit[]): Record<UnitStatus | 'total', number> {
  const counts: Record<UnitStatus | 'total', number> = {
    available: 0,
    reserved: 0,
    sold: 0,
    unavailable: 0,
    total: units.length,
  };
  for (const unit of units) {
    counts[unit.status] += 1;
  }
  return counts;
}

export interface ApartmentFilterCriteria {
  district?: string;
  rooms?: number;
  maxPriceUsd?: number;
  maxAreaSqm?: number;
  minAreaSqm?: number;
  status?: UnitStatus | 'all';
  onlyBalcony?: boolean;
  onlyParking?: boolean;
}

export function filterApartments(
  units: ApartmentUnit[],
  criteria: ApartmentFilterCriteria,
): ApartmentUnit[] {
  return units.filter((unit) => {
    if (criteria.district && criteria.district !== 'All') {
      if (unit.district.toLowerCase() !== criteria.district.toLowerCase()) {
        return false;
      }
    }
    if (criteria.rooms !== undefined && criteria.rooms > 0) {
      if (unit.rooms !== criteria.rooms) return false;
    }
    if (criteria.maxPriceUsd !== undefined && criteria.maxPriceUsd > 0) {
      if (unit.priceUsd > criteria.maxPriceUsd) return false;
    }
    if (criteria.maxAreaSqm !== undefined && criteria.maxAreaSqm > 0) {
      if (unit.areaSqm > criteria.maxAreaSqm) return false;
    }
    if (criteria.minAreaSqm !== undefined && criteria.minAreaSqm > 0) {
      if (unit.areaSqm < criteria.minAreaSqm) return false;
    }
    if (criteria.status && criteria.status !== 'all') {
      if (unit.status !== criteria.status) return false;
    }
    if (criteria.onlyBalcony && !unit.hasBalcony) {
      return false;
    }
    if (criteria.onlyParking && !unit.hasParking) {
      return false;
    }
    return true;
  });
}

export function calculateMortgage(input: MortgageInput): MortgageResult {
  const safePrice = Math.max(0, input.propertyPrice);
  const safeDownPct = Math.max(0, Math.min(90, input.downPaymentPercent));
  const safeRate = Math.max(0, input.annualInterestRate);
  const safeYears = Math.max(1, Math.min(40, input.termYears));

  const downPaymentAmount = Math.round(safePrice * (safeDownPct / 100));
  const loanAmount = Math.max(0, safePrice - downPaymentAmount);
  const months = safeYears * 12;

  if (loanAmount === 0) {
    return {
      downPaymentAmount,
      loanAmount: 0,
      monthlyPayment: 0,
      totalInterest: 0,
      totalPayable: downPaymentAmount,
    };
  }

  const monthlyRate = safeRate / 100 / 12;
  let monthlyPayment: number;

  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    monthlyPayment = (loanAmount * (monthlyRate * factor)) / (factor - 1);
  }

  const totalLoanPayments = monthlyPayment * months;
  const totalInterest = Math.max(0, totalLoanPayments - loanAmount);
  const totalPayable = downPaymentAmount + totalLoanPayments;

  return {
    downPaymentAmount,
    loanAmount,
    monthlyPayment: Math.round(monthlyPayment),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
  };
}

export function parseAiPropertyQuery(rawQuery: string): AiQueryIntent {
  const q = rawQuery.trim().toLowerCase();

  let detectedLanguage: 'en' | 'ka' | 'ru' = 'en';
  if (/[\u10A0-\u10FF]/.test(rawQuery)) {
    detectedLanguage = 'ka';
  } else if (/[\u0400-\u04FF]/.test(rawQuery)) {
    detectedLanguage = 'ru';
  }

  let rooms: number | undefined;
  const roomMatch =
    q.match(/(\d+)\s*[- ]?(?:room|rooms|bed|bedroom|br|ოთახ|комнат)/i) ??
    q.match(/(\d+)[- ]?კომნ|(\d+)[- ]?ოთახ/);
  if (roomMatch) {
    const num = Number(roomMatch[1] || roomMatch[2] || roomMatch[3]);
    if (Number.isFinite(num) && num > 0 && num <= 10) {
      rooms = num;
    }
  }

  let maxAreaSqm: number | undefined;
  const areaMatch = q.match(/(?:under|up to|max|<=|<|მდე|до)\s*(\d+)\s*(?:m2|m²|sqm|კვ|м²|м2)?/i);
  if (areaMatch) {
    const area = Number(areaMatch[1]);
    if (Number.isFinite(area) && area >= 20 && area <= 1000) {
      maxAreaSqm = area;
    }
  } else {
    const standaloneArea = q.match(/(\d+)\s*(?:m2|m²|sqm|კვადრატ|м²|м2)/i);
    if (standaloneArea) {
      const area = Number(standaloneArea[1]);
      if (Number.isFinite(area) && area >= 20 && area <= 1000) {
        maxAreaSqm = area;
      }
    }
  }

  let district: string | undefined;
  if (q.includes('saburtalo') || q.includes('საბურთალო') || q.includes('сабуртало')) {
    district = 'Saburtalo';
  } else if (q.includes('vake') || q.includes('ვაკე') || q.includes('ваке')) {
    district = 'Vake';
  } else if (q.includes('ortachala') || q.includes('ორთაჭალა') || q.includes('ортачала')) {
    district = 'Ortachala';
  } else if (q.includes('dighomi') || q.includes('დიღომ') || q.includes('дигоми')) {
    district = 'Dighomi';
  }

  const requiresBalcony =
    q.includes('balcony') ||
    q.includes('terrace') ||
    q.includes('აივნ') ||
    q.includes('балкон') ||
    q.includes('террас');

  const requiresParking =
    q.includes('parking') ||
    q.includes('garage') ||
    q.includes('პარკინგ') ||
    q.includes('паркинг') ||
    q.includes('парковк');

  const parts: string[] = [];
  if (rooms) parts.push(`${rooms}-room`);
  if (district) parts.push(`in ${district}`);
  if (maxAreaSqm) parts.push(`≤ ${maxAreaSqm} m²`);
  if (requiresBalcony) parts.push('with balcony');
  if (requiresParking) parts.push('with underground parking');

  return {
    rooms,
    maxAreaSqm,
    district,
    requiresBalcony,
    requiresParking,
    detectedLanguage,
    summaryLabel: parts.length > 0 ? parts.join(' · ') : 'All available properties',
  };
}
