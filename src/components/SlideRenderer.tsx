import { useState } from 'react';
import type { SlideDefinition, UnitStatus } from '../types/presentation';
import { HERO_COMPLEX_IMG, WALKTHROUGH_LIVING_IMG } from '../data/mockRealEstate';
import { Building3DViewport } from './three/Building3DViewport';
import { ApartmentDollhouse3D } from './three/ApartmentDollhouse3D';
import { ArchitecturalBlueprint2D } from './mockups/ArchitecturalBlueprint2D';
import { InteractiveCityMapMockup } from './mockups/InteractiveCityMapMockup';
import {
  FlagshipEcosystemCascade,
  FloorSelectionMockup,
  HomepageConceptMockup,
  VirtualWalkthroughMockup,
} from './mockups/SlideMockupsA';
import {
  AiAssistantMockup,
  AiInteriorDesignMockup,
  ApartmentComparisonMockup,
  MortgageCalculatorMockup,
  OnlineBookingMockup,
} from './mockups/SlideMockupsB';
import {
  AdminConsoleMockup,
  AiAnalyticsMockup,
  CustomerDashboardMockup,
  DeveloperPortalMockup,
  NotificationsAndMobileMockup,
} from './mockups/SlideMockupsDashboards';
import {
  BudgetScenariosVisual,
  BusinessModelVisual,
  CompetitiveMatrixVisual,
  DevelopmentPhasesVisual,
  Pipeline3DVisual,
  RisksAndFutureVisual,
  TechArchitectureVisual,
} from './mockups/SlideMockupsC';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Sparkles,
  Sun,
} from 'lucide-react';

interface SlideRendererProps {
  slide: SlideDefinition;
  onJumpToSlide: (slideIndex: number) => void;
}

export function SlideRenderer({ slide, onJumpToSlide }: SlideRendererProps) {
  const isDark = slide.theme === 'dark';

  return (
    <div
      data-testid={`slide-view-${slide.id}`}
      className={`w-full h-full flex flex-col justify-between p-8 transition-colors duration-200 ${
        isDark ? 'bg-[#091021] text-white' : 'bg-[#f8fafc] text-slate-900'
      }`}
    >
      {/* Slide Header (except full-bleed Cover Slide 1) */}
      {slide.id !== 1 && (
        <div className="flex items-start justify-between gap-6 pb-4 border-b border-slate-200/20 shrink-0">
          <div className="max-w-4xl">
            <div
              className={`text-xs font-medium tracking-wide ${
                isDark ? 'text-sky-400' : 'text-sky-700'
              }`}
            >
              {slide.chapter}
              {slide.mockupTag ? ` · ${slide.mockupTag}` : ''}
            </div>
            <h2
              className={`mt-1 text-2xl font-bold tracking-tight leading-tight ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {slide.title}
            </h2>
            <p
              className={`mt-1 text-sm ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {slide.subtitle}
            </p>
          </div>
          <div
            className={`font-mono tabular-nums text-xs font-semibold shrink-0 pt-1 ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            {String(slide.id).padStart(2, '0')} / 32
          </div>
        </div>
      )}

      {/* Slide Body */}
      <div className={`flex-1 min-h-0 ${slide.id === 1 ? '' : 'pt-4'}`}>
        {renderSlideBody(slide.id, onJumpToSlide)}
      </div>
    </div>
  );
}

function renderSlideBody(slideId: number, onJumpToSlide: (idx: number) => void) {
  switch (slideId) {
    case 1:
      return <Slide1Cover onExplore={() => onJumpToSlide(1)} />;
    case 2:
      return <Slide2Problem />;
    case 3:
      return <Slide3HomesRfEvolution />;
    case 4:
      return <Slide4UserJourney />;
    case 5:
      return <HomepageConceptMockup />;
    case 6:
      return <InteractiveCityMapMockup />;
    case 7:
      return <Slide7Building3DInteractive onJumpToSlide={onJumpToSlide} />;
    case 8:
      return <FloorSelectionMockup />;
    case 9:
      return <ArchitecturalBlueprint2D onSwitchTo3D={() => onJumpToSlide(9)} />;
    case 10:
      return <Slide10DollhouseInteractive />;
    case 11:
      return <VirtualWalkthroughMockup />;
    case 12:
      return <FlagshipEcosystemCascade />;
    case 13:
      return <AiAssistantMockup />;
    case 14:
      return <Slide14EmbeddedAi3D />;
    case 15:
      return <AiInteriorDesignMockup />;
    case 16:
      return <ApartmentComparisonMockup />;
    case 17:
      return <Slide17RealtimeSync />;
    case 18:
      return <OnlineBookingMockup />;
    case 19:
      return <CustomerDashboardMockup />;
    case 20:
      return <DeveloperPortalMockup />;
    case 21:
      return <AdminConsoleMockup />;
    case 22:
      return <AiAnalyticsMockup />;
    case 23:
      return <MortgageCalculatorMockup />;
    case 24:
      return <NotificationsAndMobileMockup />;
    case 25:
      return <Slide25DesignConcept />;
    case 26:
      return <TechArchitectureVisual />;
    case 27:
      return <Pipeline3DVisual />;
    case 28:
      return <BusinessModelVisual />;
    case 29:
      return <CompetitiveMatrixVisual />;
    case 30:
      return <DevelopmentPhasesVisual />;
    case 31:
      return <BudgetScenariosVisual />;
    case 32:
      return <RisksAndFutureVisual />;
    default:
      return null;
  }
}

/* Slide 1: Cover */
function Slide1Cover({ onExplore }: { onExplore: () => void }) {
  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 grid grid-cols-12">
      <div className="col-span-6 p-10 flex flex-col justify-between z-10">
        <div>
          <div className="text-xs font-semibold tracking-widest uppercase text-sky-400">
            Investor &amp; Developer Pitch Deck · 2026
          </div>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white leading-[1.12]">
            ATRIUM 3D: Interactive 3D &amp; AI Real Estate Ecosystem
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-lg">
            Transforming passive property listings into a real-time spatial commerce platform—combining 360° 3D residential towers, floor-by-floor selection, CAD-to-Dollhouse apartments, and multilingual AI advisory.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-5">
            <div>
              <div className="text-xl font-bold tracking-tight text-white">360° 3D</div>
              <div className="text-xs text-slate-400 mt-0.5">Towers &amp; Dollhouse Twins</div>
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-sky-400">EN · KA · RU</div>
              <div className="text-xs text-slate-400 mt-0.5">RAG + 3D AI Co-Pilot</div>
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-emerald-400">8-Step</div>
              <div className="text-xs text-slate-400 mt-0.5">Real-Time Online Booking</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Begin Presentation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-400">
              32 Interactive Slides · Press → or Space to Advance
            </span>
          </div>
        </div>
      </div>

      <div className="col-span-6 relative">
        <img
          src={HERO_COMPLEX_IMG}
          alt="Atrium 3D modern residential complex twilight render"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent" />
      </div>
    </div>
  );
}

/* Slide 2: Market Problem */
function Slide2Problem() {
  const problems = [
    {
      metric: '68%',
      title: 'Remote Buyer Hesitation',
      desc: 'Static photo carousels fail to communicate floor elevation, balcony sightlines, sun exposure, or room scale—forcing unnecessary site visits.',
    },
    {
      metric: '3.4×',
      title: 'Longer Sales Cycles',
      desc: 'Buyers bounce between fragmented portals, PDF floorplans, and slow WhatsApp chats to verify basic unit availability and pricing.',
    },
    {
      metric: '22%',
      title: 'Inventory Desync & Double-Holds',
      desc: 'Developers update spreadsheets manually, causing stale "available" listings that erode marketplace credibility when buyers call.',
    },
    {
      metric: '0%',
      title: 'Interactive Spatial Clarity',
      desc: 'Legacy classifieds treat off-plan apartments like commodity text ads rather than architectural spaces buyers can explore before committing.',
    },
  ];

  return (
    <div className="grid grid-cols-12 gap-5 h-full">
      <div className="col-span-7 grid grid-cols-2 gap-4">
        {problems.map((p) => (
          <div key={p.title} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
            <div className="font-mono tabular-nums text-3xl font-extrabold text-sky-700">
              {p.metric}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="col-span-5 bg-slate-900 text-white rounded-xl p-6 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold text-sky-400">The Strategic Shift</div>
          <h3 className="mt-2 text-xl font-bold leading-snug">
            From Static Classifieds to Full-Stack Digital Property Acquisition
          </h3>
          <p className="mt-3 text-xs text-slate-300 leading-relaxed">
            Modern buyers—especially remote professionals and international investors—expect the same spatial clarity and transactional confidence in real estate that they experience in automotive configurators and fintech apps.
          </p>
        </div>

        <div className="space-y-2.5 border-t border-slate-800 pt-4 text-xs">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Real-time 3D complex &amp; floor availability</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Synchronized 2D CAD + 3D Dollhouse inspection</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>AI-assisted matching, comparison &amp; online deposit</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Slide 3: HomesRF Inspiration & Next-Gen Leap */
function Slide3HomesRfEvolution() {
  const foundations = [
    'Verified Residential Complex Catalog',
    'New-Build Developer Directory',
    'Geographic District Map & Filters',
    'Structured Unit Pricing & Area Search',
    'Buyer Consultation & Purchase Support',
  ];

  const innovations = [
    '1. Interactive 360° 3D Building Models',
    '2. Visual Floor-by-Floor Elevation Picker',
    '3. Color-Coded Live Unit Selection',
    '4. Interactive 2D CAD Blueprints',
    '5. Full 3D Apartment Dollhouse Views',
    '6. First-Person Virtual Walkthroughs',
    '7. Multilingual AI Real Estate Consultant',
    '8. AI-Driven Personalized Recommendations',
    '9. Side-by-Side AI Apartment Comparison',
    '10. Online Reservation & Transaction Portal',
  ];

  return (
    <div className="grid grid-cols-12 gap-5 h-full">
      <div className="col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold text-slate-500">Proven Baseline · Inspired by HomesRF</div>
          <h3 className="mt-1 text-lg font-bold text-slate-900">Marketplace Foundations Retained</h3>
          <p className="mt-2 text-xs text-slate-600 leading-relaxed">
            Centralized developer directories like HomesRF proved strong buyer demand for clean project catalogs, geo-maps, and structured search without chaotic broker duplicates.
          </p>
          <div className="mt-4 space-y-2">
            {foundations.map((f) => (
              <div key={f} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="text-[11px] text-slate-500 pt-3 border-t border-slate-100">
          Provides instant market familiarity for buyers &amp; builders
        </div>
      </div>

      <div className="col-span-7 bg-slate-900 text-white rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold text-sky-400">ATRIUM 3D Leap · 10 Core Differentiators</div>
          <h3 className="mt-1 text-lg font-bold">Next-Generation Spatial &amp; AI Capabilities</h3>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {innovations.map((item) => (
              <div
                key={item}
                className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-medium text-slate-100"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-sky-300">
          <span>Outcome: Complete home inspection &amp; reservation without leaving home</span>
        </div>
      </div>
    </div>
  );
}

/* Slide 4: 15-Step User Journey */
function Slide4UserJourney() {
  const steps = [
    '01. Visit Platform',
    '02. Select City',
    '03. Choose Complex',
    '04. Open 3D Tower',
    '05. Orbit 360° View',
    '06. Pick Target Floor',
    '07. Click Specific Unit',
    '08. Inspect 2D CAD',
    '09. Switch to 3D Model',
    '10. Walk Through Rooms',
    '11. Query AI Co-Pilot',
    '12. Compare Finalists',
    '13. Review Price & Loan',
    '14. Reserve Online',
    '15. Execute Purchase',
  ];

  return (
    <div className="flex flex-col justify-between h-full gap-4">
      <div className="grid grid-cols-5 gap-3 flex-1">
        {steps.map((s, idx) => {
          const isHighlight = idx === 3 || idx === 7 || idx === 10 || idx === 13;
          return (
            <div
              key={s}
              className={`rounded-xl border p-3.5 flex flex-col justify-between ${
                isHighlight
                  ? 'bg-slate-900 text-white border-sky-500'
                  : 'bg-white text-slate-900 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[11px] font-bold ${isHighlight ? 'text-sky-400' : 'text-sky-700'}`}>
                  STEP {String(idx + 1).padStart(2, '0')}
                </span>
                {idx < steps.length - 1 && (
                  <ArrowRight className={`w-3.5 h-3.5 ${isHighlight ? 'text-slate-500' : 'text-slate-300'}`} />
                )}
              </div>
              <div className="text-sm font-bold leading-snug">{s.slice(4)}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-3 gap-4 text-xs">
        <div>
          <span className="font-bold text-slate-900">Discovery Funnel (Steps 1–6): </span>
          <span className="text-slate-600">Geo-map &amp; 3D complex exploration narrows 500+ units down to a single floor.</span>
        </div>
        <div>
          <span className="font-bold text-slate-900">Spatial Validation (Steps 7–12): </span>
          <span className="text-slate-600">2D CAD, 3D dollhouse, walkthrough &amp; AI co-pilot eliminate layout ambiguity.</span>
        </div>
        <div>
          <span className="font-bold text-slate-900">Digital Conversion (Steps 13–15): </span>
          <span className="text-slate-600">Live financing math, atomic hold lock, and digital SPA execution.</span>
        </div>
      </div>
    </div>
  );
}

/* Slide 7: Live Interactive 3D Building & Unit Selector */
function Slide7Building3DInteractive({
  onJumpToSlide,
}: {
  onJumpToSlide: (idx: number) => void;
}) {
  const [statusFilter, setStatusFilter] = useState<UnitStatus | 'all'>('all');
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [cameraPreset, setCameraPreset] = useState<'overview' | 'south' | 'top'>('overview');
  const [selectedUnit, setSelectedUnit] = useState({
    id: 'u-1204',
    unitNumber: 'Apt 1204',
    floor: 12,
    tower: 'Tower A',
    status: 'available' as UnitStatus,
    rooms: 3,
    areaSqm: 94.6,
    priceUsd: 168400,
    orientation: 'South',
  });

  const statusBadge = {
    available: { label: 'Available', cls: 'bg-emerald-600 text-white' },
    reserved: { label: 'Reserved', cls: 'bg-amber-600 text-white' },
    sold: { label: 'Sold', cls: 'bg-rose-600 text-white' },
    unavailable: { label: 'Unavailable', cls: 'bg-slate-600 text-white' },
  }[selectedUnit.status];

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      {/* Left 3D Viewport + Bottom Control Dock (Zero Center Occlusion) */}
      <div className="col-span-8 relative rounded-xl overflow-hidden border border-slate-700 bg-[#0b1324]">
        <Building3DViewport
          selectedUnitId={selectedUnit.id}
          statusFilter={statusFilter}
          selectedFloor={selectedFloor}
          cameraPreset={cameraPreset}
          onSelectUnit={(u) => setSelectedUnit(u)}
        />

        {/* Top-Left Compact Legend (Solid dark surface, no backdrop-blur over WebGL) */}
        <div className="absolute top-3 left-3 bg-slate-950/95 border border-slate-700 rounded-lg px-3 py-2 text-[11px] flex items-center gap-4 text-slate-200">
          <span className="font-semibold text-white">360° Orbit · Click Any Unit</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" /> Available
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-amber-500 inline-block" /> Reserved
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-rose-600 inline-block" /> Sold
          </span>
        </div>

        {/* Bottom Dock Controls */}
        <div className="absolute bottom-3 left-3 right-3 bg-slate-950/95 border border-slate-700 rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'available', label: 'Available' },
                { id: 'reserved', label: 'Reserved' },
                { id: 'sold', label: 'Sold' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-2.5 py-1 rounded font-medium ${
                  statusFilter === f.id
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedFloor((fl) => (fl === 12 ? null : 12))}
              className={`px-2.5 py-1 rounded font-medium ${
                selectedFloor === 12
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {selectedFloor === 12 ? 'Floor 12 Isolated' : 'Isolate Floor 12'}
            </button>
            {(
              [
                { id: 'overview', label: '3/4 Orbit' },
                { id: 'south', label: 'South Facade' },
                { id: 'top', label: 'Aerial' },
              ] as const
            ).map((cam) => (
              <button
                key={cam.id}
                type="button"
                onClick={() => setCameraPreset(cam.id)}
                className={`px-2 py-1 rounded font-medium ${
                  cameraPreset === cam.id
                    ? 'bg-white text-slate-900'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cam.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Selected Apartment Card */}
      <div className="col-span-4 bg-slate-900 border border-slate-700 rounded-xl p-5 flex flex-col justify-between text-white">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-sky-400 font-semibold">{selectedUnit.tower} · Floor {selectedUnit.floor}</span>
            <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${statusBadge.cls}`}>
              {statusBadge.label}
            </span>
          </div>
          <h3 data-testid="selected-3d-unit-title" className="mt-2 text-2xl font-bold">
            {selectedUnit.unitNumber}
          </h3>
          <div className="text-xs text-slate-400 mt-0.5">
            Atrium Saburtalo Terraces · Entrance 1
          </div>

          <div className="mt-4 space-y-2.5 border-t border-slate-800 pt-4 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Rooms</span>
              <span className="font-mono tabular-nums font-semibold">{selectedUnit.rooms} Rooms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Total Area</span>
              <span className="font-mono tabular-nums font-semibold">{selectedUnit.areaSqm} m²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Window Exposure</span>
              <span className="font-semibold flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                {selectedUnit.orientation}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-slate-800">
              <span className="text-slate-400">Unit Price</span>
              <span className="font-mono tabular-nums text-xl font-bold text-sky-300">
                ${selectedUnit.priceUsd.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-slate-800 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onJumpToSlide(8)}
              className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold"
            >
              2D Blueprint
            </button>
            <button
              type="button"
              onClick={() => onJumpToSlide(9)}
              className="py-2 px-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold"
            >
              3D Dollhouse
            </button>
          </div>
          <button
            type="button"
            onClick={() => onJumpToSlide(17)}
            className="w-full py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
          >
            Reserve {selectedUnit.unitNumber} Online →
          </button>
        </div>
      </div>
    </div>
  );
}

/* Slide 10: Live 3D Apartment Dollhouse + 2D Sync */
function Slide10DollhouseInteractive() {
  const [showFurniture, setShowFurniture] = useState(true);
  const [hideWalls, setHideWalls] = useState(false);
  const [viewMode, setViewMode] = useState<'dollhouse' | 'plan3d'>('dollhouse');
  const [showSide2D, setShowSide2D] = useState(true);

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex-1 grid grid-cols-12 gap-4 min-h-0">
        {/* Three.js Dollhouse Viewport */}
        <div
          className={`${
            showSide2D ? 'col-span-7' : 'col-span-12'
          } relative rounded-xl overflow-hidden border border-slate-700 bg-slate-900`}
        >
          <ApartmentDollhouse3D
            showFurniture={showFurniture}
            hideWalls={hideWalls}
            viewMode={viewMode}
          />

          <div className="absolute top-3 left-3 bg-slate-950/95 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white font-semibold">
            Apt 1204 · {viewMode === 'dollhouse' ? '3D Dollhouse View' : '3D Top-Down Plan'} ·{' '}
            {showFurniture ? 'Furnished' : 'Empty Shell'}
          </div>
        </div>

        {/* Synchronized 2D CAD Blueprint Comparison */}
        {showSide2D && (
          <div className="col-span-5 min-h-0">
            <ArchitecturalBlueprint2D compact />
          </div>
        )}
      </div>

      {/* Unified Bottom Control Dock */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-white">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('dollhouse')}
            className={`px-3 py-1.5 rounded-md font-semibold ${
              viewMode === 'dollhouse' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            3D Dollhouse
          </button>
          <button
            type="button"
            onClick={() => setViewMode('plan3d')}
            className={`px-3 py-1.5 rounded-md font-semibold ${
              viewMode === 'plan3d' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            3D Floorplan
          </button>
          <button
            type="button"
            onClick={() => setShowFurniture((v) => !v)}
            className={`px-3 py-1.5 rounded-md font-semibold ${
              showFurniture ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {showFurniture ? 'Furniture: Shown' : 'Empty Shell'}
          </button>
          <button
            type="button"
            onClick={() => setHideWalls((v) => !v)}
            className={`px-3 py-1.5 rounded-md font-semibold flex items-center gap-1.5 ${
              hideWalls ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {hideWalls ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{hideWalls ? 'Walls Lowered' : 'Walls Full'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowSide2D((v) => !v)}
          className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium"
        >
          {showSide2D ? 'Expand 3D Full Width' : 'Show Side-by-Side 2D CAD'}
        </button>
      </div>
    </div>
  );
}

/* Slide 14: Embedded AI Inside 3D Viewer */
function Slide14EmbeddedAi3D() {
  const prompts = [
    { q: 'Show me the living room', a: 'Camera focused on Living & Dining Zone (31.4 m², 6.40 × 4.90 m, 3.1m ceiling).', room: 'living' },
    { q: 'What is the kitchen area?', a: 'Open Kitchen & Island measures 14.8 m² (4.10 × 3.60 m) with plumbed island prep.', room: 'kitchen' },
    { q: 'Which room faces South?', a: 'Living Room, Kitchen window line, and 11.4 m² Terrace face due South for peak daylight.', room: 'living' },
    { q: 'Show apartment without furniture', a: 'Furniture staging layer hidden—displaying raw architectural shell dimensions.', room: 'empty' },
    { q: 'Show master bedroom', a: 'Camera orbited to Master Bedroom (18.2 m², East morning exposure, en-suite access).', room: 'master' },
  ];

  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = prompts[selectedIdx];

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      <div className="col-span-7 relative rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
        <ApartmentDollhouse3D
          showFurniture={active.room !== 'empty'}
          hideWalls={false}
          viewMode="dollhouse"
          focusRoom={active.room === 'empty' ? null : active.room}
        />
        <div className="absolute top-3 left-3 bg-slate-950/95 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-sky-300 font-medium">
          AI Tool Call Active: focusCamera(&ldquo;{active.room}&rdquo;)
        </div>
      </div>

      <div className="col-span-5 bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col justify-between text-xs">
        <div>
          <div className="flex items-center gap-2 font-bold text-sky-400">
            <Sparkles className="w-4 h-4" />
            <span>In-Viewport AI Co-Pilot Commands</span>
          </div>
          <p className="mt-1 text-slate-400">
            Click any command to trigger live 3D camera choreography and BIM metadata lookup:
          </p>

          <div className="mt-3 space-y-1.5">
            {prompts.map((p, idx) => (
              <button
                key={p.q}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left px-3 py-2 rounded-lg border transition-colors ${
                  idx === selectedIdx
                    ? 'bg-sky-600 border-sky-400 text-white font-semibold'
                    : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-800'
                }`}
              >
                &ldquo;{p.q}&rdquo;
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 leading-relaxed">
          <div className="text-[11px] font-mono text-emerald-400 mb-1">AI Grounded Response:</div>
          {active.a}
        </div>
      </div>
    </div>
  );
}

/* Slide 17: Real-Time Inventory Sync & Concurrency Locks */
function Slide17RealtimeSync() {
  const [unitStatus, setUnitStatus] = useState<'Available' | 'Reserved' | 'Sold'>('Available');

  const surfaces = [
    'Main Homepage Catalog',
    'Search & Filter Results',
    '3D Building Tower Mesh',
    'Interactive Floorplate',
    'Apartment Detail Page',
    'Developer Sales Portal',
    'Platform Admin Console',
  ];

  const colorMap = {
    Available: 'bg-emerald-600 text-white',
    Reserved: 'bg-amber-600 text-white',
    Sold: 'bg-rose-600 text-white',
  }[unitStatus];

  return (
    <div className="grid grid-cols-12 gap-5 h-full">
      <div className="col-span-5 bg-slate-900 text-white rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold text-sky-400">Simulate Live State Transition</div>
          <h3 className="mt-1 text-lg font-bold">Apt 1204 Inventory State</h3>
          <p className="mt-1 text-xs text-slate-300">
            Toggle status to verify how one PostgreSQL + Redis event propagates across all 7 platform surfaces:
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {(['Available', 'Reserved', 'Sold'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setUnitStatus(s)}
                className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
                  unitStatus === s
                    ? 'bg-sky-600 border-sky-400 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
          <div className="flex items-center gap-2 font-bold text-emerald-400">
            <Lock className="w-4 h-4" />
            <span>Double-Booking Protection</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            Redis <code className="font-mono text-sky-300">SETNX</code> distributed hold lock + PostgreSQL <code className="font-mono text-sky-300">SELECT FOR UPDATE</code> guarantees two concurrent buyers can never reserve the same unit simultaneously.
          </p>
        </div>
      </div>

      <div className="col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div className="text-xs font-bold text-slate-900">
          Synchronized Platform Surfaces (Sub-Second WebSocket Push)
        </div>
        <div className="grid grid-cols-2 gap-2.5 my-3">
          {surfaces.map((surface) => (
            <div
              key={surface}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between text-xs"
            >
              <span className="font-semibold text-slate-900">{surface}</span>
              <span className={`px-2 py-0.5 rounded font-bold text-[11px] ${colorMap}`}>
                {unitStatus}
              </span>
            </div>
          ))}
          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-900">Temporarily Unavailable</span>
            <span className="px-2 py-0.5 rounded font-bold text-[11px] bg-slate-600 text-white">
              Admin Hold State
            </span>
          </div>
        </div>
        <div className="text-[11px] text-slate-500 border-t border-slate-100 pt-2">
          Zero stale cache: CDN/API invalidation triggers automatically on any unit status mutation.
        </div>
      </div>
    </div>
  );
}

/* Slide 25: Design Concept & Visual Identity */
function Slide25DesignConcept() {
  return (
    <div className="grid grid-cols-12 gap-5 h-full">
      <div className="col-span-6 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold text-sky-400">60-30-10 Architectural Palette</div>
          <div className="mt-3 grid grid-cols-5 gap-2.5 text-center text-[11px]">
            {[
              { hex: '#0F172A', name: 'Deep Navy' },
              { hex: '#F8FAFC', name: 'Crisp Paper' },
              { hex: '#334155', name: 'Cool Slate' },
              { hex: '#0284C7', name: 'Cobalt Sky' },
              { hex: '#16A34A', name: 'Unit Free' },
            ].map((c) => (
              <div key={c.hex}>
                <div
                  className="h-16 rounded-lg border border-slate-700"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="mt-1.5 font-semibold text-white">{c.name}</div>
                <div className="font-mono text-slate-400">{c.hex}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-4 space-y-2 text-xs">
          <div className="text-sky-400 font-semibold">Typographic System (2 + 1 Discipline)</div>
          <div className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
            Plus Jakarta Sans — Architectural Display
          </div>
          <div className="text-sm text-slate-300">
            DM Sans — Crisp legible body copy for specs &amp; AI advisory
          </div>
          <div className="font-mono tabular-nums text-xs text-sky-300">
            JetBrains Mono — $168,400 · 94.6 m² · Floor 12 (Tabular Alignment)
          </div>
        </div>
      </div>

      <div className="col-span-6 rounded-xl overflow-hidden border border-slate-700 relative">
        <img
          src={WALKTHROUGH_LIVING_IMG}
          alt="Premium architectural visual direction"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <div className="text-xs font-semibold text-sky-300">Anti-Template Restraint</div>
          <div className="mt-1 text-base font-bold">
            Minimalist Luxury Framing That Lets 3D Architecture &amp; Photoreal Renders Lead
          </div>
          <div className="mt-1 text-xs text-slate-300">
            Single-elevation hairline borders, zero neon clutter, smooth 150ms compositor transitions.
          </div>
        </div>
      </div>
    </div>
  );
}
