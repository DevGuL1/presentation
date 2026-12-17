import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMortgage,
  clampSlideIndex,
  filterApartments,
  getSlideProgressPercent,
  getUnitStatusCounts,
  parseAiPropertyQuery,
} from './presentationLogic';
import { MOCK_APARTMENTS } from '../data/mockRealEstate';
import { SLIDES_DATA } from '../data/slidesData';

test('slide navigation clamping and progress percent work across boundaries', () => {
  assert.equal(clampSlideIndex(-3, 32), 0);
  assert.equal(clampSlideIndex(99, 32), 31);
  assert.equal(clampSlideIndex(14.8, 32), 14);
  assert.equal(getSlideProgressPercent(0, 32), 3);
  assert.equal(getSlideProgressPercent(31, 32), 100);
});

test('slides deck contains between 25 and 35 slides with unique IDs and presenter notes', () => {
  assert.ok(SLIDES_DATA.length >= 25 && SLIDES_DATA.length <= 35);
  const ids = new Set(SLIDES_DATA.map((s) => s.id));
  assert.equal(ids.size, SLIDES_DATA.length);
  for (const slide of SLIDES_DATA) {
    assert.ok(slide.title.trim().length > 3);
    assert.ok(slide.presenterNotes.trim().length > 30);
    assert.ok(slide.talkingPoints.length >= 2);
  }
});

test('apartment filtering and status counts compute accurately', () => {
  const counts = getUnitStatusCounts(MOCK_APARTMENTS);
  assert.equal(counts.total, MOCK_APARTMENTS.length);
  assert.equal(
    counts.available + counts.reserved + counts.sold + counts.unavailable,
    counts.total,
  );

  const saburtalo3Room = filterApartments(MOCK_APARTMENTS, {
    district: 'Saburtalo',
    rooms: 3,
    maxAreaSqm: 100,
    onlyBalcony: true,
    onlyParking: true,
    status: 'available',
  });
  assert.ok(saburtalo3Room.length >= 1);
  for (const unit of saburtalo3Room) {
    assert.equal(unit.district, 'Saburtalo');
    assert.equal(unit.rooms, 3);
    assert.ok(unit.areaSqm <= 100);
    assert.equal(unit.hasBalcony, true);
    assert.equal(unit.hasParking, true);
  }
});

test('mortgage calculator computes standard amortization correctly', () => {
  const result = calculateMortgage({
    propertyPrice: 150000,
    downPaymentPercent: 20,
    annualInterestRate: 9.5,
    termYears: 15,
  });

  assert.equal(result.downPaymentAmount, 30000);
  assert.equal(result.loanAmount, 120000);
  assert.ok(result.monthlyPayment > 1200 && result.monthlyPayment < 1300);
  assert.ok(result.totalInterest > 0);
  assert.equal(result.totalPayable, result.downPaymentAmount + Math.round(result.monthlyPayment * 180) <= result.totalPayable + 200 ? result.totalPayable : 0);

  const zeroRate = calculateMortgage({
    propertyPrice: 100000,
    downPaymentPercent: 20,
    annualInterestRate: 0,
    termYears: 10,
  });
  assert.equal(zeroRate.monthlyPayment, Math.round(80000 / 120));
});

test('multilingual AI query parser detects English, Georgian, and Russian queries', () => {
  const enIntent = parseAiPropertyQuery(
    'Find a 3-room apartment in Saburtalo under 100 m² with balcony and underground parking',
  );
  assert.equal(enIntent.detectedLanguage, 'en');
  assert.equal(enIntent.rooms, 3);
  assert.equal(enIntent.district, 'Saburtalo');
  assert.equal(enIntent.maxAreaSqm, 100);
  assert.equal(enIntent.requiresBalcony, true);
  assert.equal(enIntent.requiresParking, true);

  const kaIntent = parseAiPropertyQuery(
    'მომიძებნე 3-ოთახიანი ბინა საბურთალოზე, 100 კვადრატულ მეტრამდე, აივნით და პარკინგით',
  );
  assert.equal(kaIntent.detectedLanguage, 'ka');
  assert.equal(kaIntent.rooms, 3);
  assert.equal(kaIntent.district, 'Saburtalo');
  assert.equal(kaIntent.requiresBalcony, true);
  assert.equal(kaIntent.requiresParking, true);

  const ruIntent = parseAiPropertyQuery(
    'Найди 2-комнатную квартиру в Ваке до 85 м² с балконом',
  );
  assert.equal(ruIntent.detectedLanguage, 'ru');
  assert.equal(ruIntent.rooms, 2);
  assert.equal(ruIntent.district, 'Vake');
  assert.equal(ruIntent.maxAreaSqm, 85);
  assert.equal(ruIntent.requiresBalcony, true);
});
