import { useMemo, useState } from 'react';
import {
  AI_LUXURY_DARK_IMG,
  AI_SCANDI_IMG,
  MOCK_APARTMENTS,
  WALKTHROUGH_LIVING_IMG,
} from '../../data/mockRealEstate';
import {
  calculateMortgage,
  filterApartments,
  parseAiPropertyQuery,
} from '../../utils/presentationLogic';
import {
  Bell,
  Check,
  CreditCard,
  FileText,
  Lock,
  MessageSquare,
  Send,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

/* Slide 13: Multilingual AI Real Estate Consultant */
export function AiAssistantMockup() {
  const presets = [
    {
      lang: 'EN',
      text: 'Find a 3-room apartment in Saburtalo under 100 m² with balcony and underground parking',
    },
    {
      lang: 'KA',
      text: 'მომიძებნე 3-ოთახიანი ბინა საბურთალოზე, 100 კვადრატულ მეტრამდე, აივნით და პარკინგით',
    },
    {
      lang: 'RU',
      text: 'Найди 2-комнатную квартиру в Ваке до 85 м² с балконом',
    },
  ];

  const [query, setQuery] = useState(presets[0].text);

  const intent = useMemo(() => parseAiPropertyQuery(query), [query]);
  const matches = useMemo(
    () =>
      filterApartments(MOCK_APARTMENTS, {
        district: intent.district,
        rooms: intent.rooms,
        maxAreaSqm: intent.maxAreaSqm,
        onlyBalcony: intent.requiresBalcony,
        onlyParking: intent.requiresParking,
        status: 'available',
      }),
    [intent],
  );

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      {/* Chat Interface */}
      <div className="col-span-7 bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden">
        <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>ATRIUM AI Real Estate Consultant</span>
          </div>
          <span className="font-mono text-slate-500">EN · KA · RU</span>
        </div>

        <div className="flex-1 p-4 space-y-3 overflow-y-auto deck-scroll text-xs">
          <div className="flex flex-wrap gap-1.5">
            {presets.map((p) => (
              <button
                key={p.lang}
                type="button"
                onClick={() => setQuery(p.text)}
                className={`px-2.5 py-1 rounded-md border font-medium transition-colors ${
                  query === p.text
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Try {p.lang} Query
              </button>
            ))}
          </div>

          <div className="ml-auto max-w-[85%] bg-sky-600 text-white p-3 rounded-xl rounded-tr-xs">
            {query}
          </div>

          <div className="mr-auto max-w-[92%] bg-slate-100 text-slate-900 p-3 rounded-xl rounded-tl-xs space-y-2 border border-slate-200">
            <div className="font-semibold text-slate-900">
              Detected Intent ({intent.detectedLanguage.toUpperCase()}): {intent.summaryLabel}
            </div>
            <p className="text-slate-600 leading-relaxed">
              I queried the live inventory and found <strong className="text-slate-900">{matches.length} available unit(s)</strong> matching your exact parameters. Both feature verified developer escrow and 3D tours.
            </p>
          </div>

          <div className="mr-auto max-w-[92%] bg-sky-50 text-slate-800 p-3 rounded-xl rounded-tl-xs space-y-1.5 border border-sky-200">
            <div className="font-semibold text-sky-900">Developer &amp; Acquisition Summary</div>
            <p className="text-slate-700 leading-relaxed">
              <strong>Developer Track Record:</strong> Axis Architecture Group (11 completed residential projects, 98% on-time delivery).
            </p>
            <p className="text-slate-700 leading-relaxed">
              <strong>Booking Terms:</strong> 48-hour unit hold with $1,500 refundable deposit; 0% developer installment until Q4 2026 or 8.5% partner mortgage.
            </p>
          </div>
        </div>

        <div className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
          <input
            type="text"
            aria-label="Ask AI property assistant"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-sky-500"
          />
          <button
            type="button"
            aria-label="Run AI search"
            onClick={() => setQuery((q) => q.trim())}
            className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Live Database Results */}
      <div className="col-span-5 bg-white border border-slate-200 rounded-xl p-4 flex flex-col">
        <div className="text-xs font-bold text-slate-900 mb-3">
          Live Matched Inventory ({matches.length})
        </div>
        <div className="space-y-2.5 flex-1 overflow-y-auto deck-scroll">
          {matches.length === 0 ? (
            <div className="p-4 text-xs text-slate-500 border border-dashed border-slate-300 rounded-lg text-center">
              No exact matches. Try one of the EN / KA / RU query buttons to test live filtering.
            </div>
          ) : (
            matches.map((u) => (
              <div key={u.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{u.unitNumber} · {u.complexName}</span>
                  <span className="font-semibold text-emerald-700 capitalize">{u.status}</span>
                </div>
                <div className="mt-1 text-[11px] text-slate-600">
                  {u.district} · Floor {u.floor} · {u.rooms} Rooms · {u.areaSqm} m²
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="font-mono tabular-nums font-bold text-slate-900">
                    ${u.priceUsd.toLocaleString()}
                  </span>
                  <span className="text-sky-700 font-medium">Open 3D Twin →</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* Slide 15: AI Interior Design Studio */
export function AiInteriorDesignMockup() {
  const [style, setStyle] = useState<'Scandinavian' | 'Luxury Dark' | 'Modern'>('Scandinavian');

  const styleData = {
    Scandinavian: {
      img: AI_SCANDI_IMG,
      palette: ['#F5F5F4', '#D6B89C', '#57534E', '#3F6212'],
      notes: 'Pale birch millwork, boucle L-sofa, diffused morning daylight optimization.',
    },
    'Luxury Dark': {
      img: AI_LUXURY_DARK_IMG,
      palette: ['#1E293B', '#78350F', '#D4AF37', '#E2E8F0'],
      notes: 'Smoked oak wall paneling, travertine plinth table, warm recessed cove LEDs.',
    },
    Modern: {
      img: WALKTHROUGH_LIVING_IMG,
      palette: ['#F8FAFC', '#334155', '#CBD5E1', '#B45309'],
      notes: 'Minimalist monolithic kitchen island, open horizon sightlines, wide oak planks.',
    },
  }[style];

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      <div className="col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
        <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
          <span className="font-bold text-slate-900">Apt 1204 · Living Zone AI Concept Render</span>
          <div className="flex items-center gap-1">
            {(['Scandinavian', 'Luxury Dark', 'Modern'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                className={`px-2.5 py-1 rounded-md font-medium ${
                  style === s ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 relative min-h-0 bg-slate-900">
          <img
            src={styleData.img}
            alt={`${style} AI interior design concept`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="col-span-4 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <div className="text-xs font-bold text-slate-900">AI Design Specification</div>
          <div className="mt-2 text-xs text-slate-600 leading-relaxed">{styleData.notes}</div>

          <div className="mt-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Recommended Palette
            </div>
            <div className="mt-2 flex items-center gap-2">
              {styleData.palette.map((hex) => (
                <div key={hex} className="flex-1">
                  <div
                    className="h-8 rounded-md border border-slate-200"
                    style={{ backgroundColor: hex }}
                  />
                  <div className="mt-1 font-mono text-[10px] text-slate-500 text-center">{hex}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5 text-xs text-slate-700 border-t border-slate-100 pt-3">
            <div className="font-semibold text-slate-900">Included Outputs:</div>
            <div>· Furniture layout matched to 31.4 m² floorplan</div>
            <div>· Lighting mood & material finish pairing</div>
            <div>· Estimated turnkey fit-out budget range</div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-relaxed">
          <strong>Architectural Disclaimer:</strong> AI visualizations are conceptual interior previews only and do not represent approved structural or MEP modifications.
        </div>
      </div>
    </div>
  );
}

/* Slide 16: Apartment Comparison Matrix */
export function ApartmentComparisonMockup() {
  const units = MOCK_APARTMENTS.slice(0, 3);

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      <div className="col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
        <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-900">
          Side-by-Side Technical & Financial Comparison
        </div>
        <div className="flex-1 overflow-auto p-3">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3 font-medium">Parameter</th>
                {units.map((u) => (
                  <th key={u.id} className="py-2 px-3 font-bold text-slate-900">
                    {u.unitNumber} ({u.complexName.split(' ')[1]})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2 pr-3 text-slate-500">Price</td>
                {units.map((u) => (
                  <td key={u.id} className="py-2 px-3 font-mono tabular-nums font-bold text-slate-900">
                    ${u.priceUsd.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-slate-500">Total Area</td>
                {units.map((u) => (
                  <td key={u.id} className="py-2 px-3 font-mono tabular-nums text-slate-800">
                    {u.areaSqm} m²
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-slate-500">Floor / Rooms</td>
                {units.map((u) => (
                  <td key={u.id} className="py-2 px-3 font-mono tabular-nums text-slate-800">
                    F{u.floor} · {u.rooms} Rooms
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-slate-500">Balcony / Parking</td>
                {units.map((u) => (
                  <td key={u.id} className="py-2 px-3 text-slate-800">
                    {u.balconySqm} m² · {u.hasParking ? 'Underground' : 'None'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-slate-500">Exposure</td>
                {units.map((u) => (
                  <td key={u.id} className="py-2 px-3 text-slate-800">{u.orientation}</td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-slate-500">Delivery</td>
                {units.map((u) => (
                  <td key={u.id} className="py-2 px-3 text-slate-800">{u.deliveryQuarter}</td>
                ))}
              </tr>
              <tr>
                <td className="py-2 pr-3 text-slate-500">2D & 3D Views</td>
                {units.map((u) => (
                  <td key={u.id} className="py-2 px-3 font-semibold text-sky-700">
                    CAD + Dollhouse Ready
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Executive Verdict */}
      <div className="col-span-4 bg-slate-900 text-white rounded-xl p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-400">
            <Sparkles className="w-4 h-4" />
            <span>AI Comparison Brief</span>
          </div>
          <h4 className="mt-2 text-sm font-bold">Recommendation: Apt 1204</h4>
          <div className="mt-3 space-y-2.5 text-xs text-slate-300">
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
              <div className="font-semibold text-emerald-400">Best Value / m² · Apt 1204</div>
              <p className="mt-1">Lowest price per m² ($1,780/m²) with direct South sunlight and immediate availability.</p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
              <div className="font-semibold text-amber-300">Largest Terrace · Apt 1206</div>
              <p className="mt-1">+1.4 m² extra terrace and dual-aspect view, at +$7,800 premium.</p>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
              <div className="font-semibold text-slate-200">Compact Option · Apt 1205</div>
              <p className="mt-1">Currently Reserved; 2-room efficiency layout suited for rental yield.</p>
            </div>
          </div>
        </div>
        <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-2">
          Synced directly with live pricing & availability locks
        </div>
      </div>
    </div>
  );
}

/* Slide 18: 8-Step Online Reservation & Purchase Workflow */
export function OnlineBookingMockup() {
  const [activeStep, setActiveStep] = useState<number>(5);
  const steps = [
    'Select Unit',
    'Verify Price & Lock',
    'KYC Registration',
    'Buyer Details',
    'Reservation Terms',
    'Deposit Payment',
    'Digital Confirmation',
    'Contract & Handover',
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between h-full">
      <div className="grid grid-cols-4 gap-2.5">
        {steps.map((label, i) => {
          const num = i + 1;
          const active = num === activeStep;
          const done = num < activeStep;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setActiveStep(num)}
              className={`p-3 rounded-lg border text-left transition-all ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : done
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                <span>STEP 0{num}</span>
                {done && <Check className="w-3.5 h-3.5 text-emerald-600" />}
              </div>
              <div className="mt-1 text-xs font-bold">{label}</div>
            </button>
          );
        })}
      </div>

      {/* Active Step Workspace Preview */}
      <div className="grid grid-cols-12 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 items-center">
        <div className="col-span-7 space-y-2 text-xs">
          <div className="font-bold text-slate-900 text-sm">
            Step 0{activeStep}: {steps[activeStep - 1]}
          </div>
          <p className="text-slate-600 leading-relaxed">
            Escrow-compliant reservation flow locks <strong className="text-slate-900">Apt 1204 ($168,400)</strong> for 48 hours, validates buyer identity, generates a bilingual SPA contract draft, and logs milestone payments inside the Customer Dashboard.
          </p>
          <div className="flex items-center gap-4 pt-1 text-[11px] font-medium text-slate-700">
            <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-sky-600" /> Redis Atomic Hold</span>
            <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-sky-600" /> E-Signature Vault</span>
            <span className="flex items-center gap-1"><CreditCard className="w-3.5 h-3.5 text-sky-600" /> PCI-DSS Payment</span>
          </div>
        </div>
        <div className="col-span-5 bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-500">Booking Deposit</span>
            <span className="font-mono tabular-nums font-bold text-slate-900">$1,500 (Refundable)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Hold Duration</span>
            <span className="font-mono tabular-nums text-slate-800">48 Hours</span>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
            Final title deed & ownership registration executed per national real estate registry law.
          </div>
        </div>
      </div>
    </div>
  );
}

/* Slide 23: Live Interactive Mortgage & Installment Calculator */
export function MortgageCalculatorMockup() {
  const [price, setPrice] = useState(168400);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(15);

  const result = useMemo(
    () =>
      calculateMortgage({
        propertyPrice: price,
        downPaymentPercent: downPct,
        annualInterestRate: rate,
        termYears: years,
      }),
    [price, downPct, rate, years],
  );

  const banks = [
    { name: 'TBC Partner Mortgage', apr: 8.5, maxTerm: '20 yrs', note: 'Digital pre-approval in 24h' },
    { name: 'BOG Green Housing', apr: 8.2, maxTerm: '15 yrs', note: '-0.3% for A-class energy towers' },
    { name: 'Developer 0% Installment', apr: 0.0, maxTerm: '24 mos', note: '30% down · Zero interest until Q4 2026' },
  ];

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      {/* Controls */}
      <div className="col-span-6 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <Sliders className="w-4 h-4 text-sky-600" />
          <span>Interactive Financing Parameters</span>
        </div>

        <div className="space-y-3 my-2 text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="calc-price" className="text-slate-600">Property Price</label>
              <span className="font-mono tabular-nums font-bold text-slate-900">${price.toLocaleString()}</span>
            </div>
            <input
              id="calc-price"
              type="range"
              min={60000}
              max={400000}
              step={2000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="calc-down" className="text-slate-600">Down Payment (%)</label>
              <span className="font-mono tabular-nums font-bold text-slate-900">
                {downPct}% (${result.downPaymentAmount.toLocaleString()})
              </span>
            </div>
            <input
              id="calc-down"
              type="range"
              min={10}
              max={60}
              step={5}
              value={downPct}
              onChange={(e) => setDownPct(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="calc-rate" className="text-slate-600">Annual Interest Rate (%)</label>
              <span className="font-mono tabular-nums font-bold text-slate-900">{rate.toFixed(1)}%</span>
            </div>
            <input
              id="calc-rate"
              type="range"
              min={0}
              max={14}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <label htmlFor="calc-years" className="text-slate-600">Loan Term (Years)</label>
              <span className="font-mono tabular-nums font-bold text-slate-900">{years} Years</span>
            </div>
            <input
              id="calc-years"
              type="range"
              min={2}
              max={25}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-500 border-t border-slate-100 pt-2">
          Assumptions: Standard fixed-rate monthly annuity; excludes notary/registry fees (~0.2%).
        </div>
      </div>

      {/* Results & Bank Comparison */}
      <div className="col-span-6 flex flex-col gap-3">
        <div className="bg-slate-900 text-white rounded-xl p-4">
          <div className="text-xs text-sky-300">Estimated Monthly Payment</div>
          <div data-testid="mortgage-monthly-output" className="mt-1 text-3xl font-bold font-mono tabular-nums">
            ${result.monthlyPayment.toLocaleString()}
            <span className="text-sm font-normal text-slate-400"> / month</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-slate-800 text-xs">
            <div>
              <div className="text-slate-400">Loan Principal</div>
              <div className="font-mono tabular-nums font-semibold">${result.loanAmount.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-slate-400">Total Interest</div>
              <div className="font-mono tabular-nums font-semibold">${result.totalInterest.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-slate-400">Total Payable</div>
              <div className="font-mono tabular-nums font-semibold">${result.totalPayable.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
          <div className="text-xs font-bold text-slate-900 mb-2">Partner Bank & Installment Offers</div>
          <div className="space-y-2">
            {banks.map((b) => (
              <button
                key={b.name}
                type="button"
                onClick={() => setRate(b.apr)}
                className="w-full flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:border-sky-400 text-left text-xs transition-colors"
              >
                <div>
                  <div className="font-bold text-slate-900">{b.name}</div>
                  <div className="text-[11px] text-slate-500">{b.note}</div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="font-bold text-sky-700">{b.apr.toFixed(1)}% APR</div>
                  <div className="text-[11px] text-slate-500">{b.maxTerm}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Unused icons kept cleanly exported */
export const _MockupBIcons = {
  Bell,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  TrendingUp,
};
