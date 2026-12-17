import { useState } from 'react';
import {
  AERIAL_DISTRICT_IMG,
  HERO_COMPLEX_IMG,
  MOCK_APARTMENTS,
  MOCK_COMPLEXES,
  WALKTHROUGH_LIVING_IMG,
} from '../../data/mockRealEstate';
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Volume2,
  Maximize,
  Smartphone,
  Glasses,
  CheckCircle2,
  Box,
} from 'lucide-react';

/* Slide 5: Homepage Concept UI Mockup */
export function HomepageConceptMockup() {
  const [city, setCity] = useState('Tbilisi');
  const [rooms, setRooms] = useState<string>('3 Rooms');
  const [status, setStatus] = useState<string>('All Statuses');
  const [activeTab, setActiveTab] = useState<'popular' | 'new' | '3d' | 'developers'>('3d');

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Simulated Browser Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50 text-xs">
        <div className="flex items-center gap-6">
          <span className="font-bold text-slate-900 tracking-tight">ATRIUM 3D</span>
          <div className="hidden sm:flex items-center gap-4 text-slate-600">
            <span>Complexes</span>
            <span>3D Map</span>
            <span>Developers</span>
            <span>AI Advisor</span>
          </div>
        </div>
        <div className="px-2.5 py-1 rounded-md bg-slate-900 text-white font-medium">
          Sign In
        </div>
      </div>

      {/* Hero Banner inside Mockup */}
      <div className="relative h-44 bg-slate-900 overflow-hidden shrink-0">
        <img
          src={HERO_COMPLEX_IMG}
          alt="Atrium 3D luxury architectural complex preview"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/20" />
        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          <div className="max-w-lg">
            <div className="text-[11px] font-medium text-sky-300">
              3D Spatial Real Estate Marketplace
            </div>
            <h4 className="mt-1 text-xl font-bold text-white leading-tight">
              Explore Every Tower, Floor & Apartment in Interactive 3D
            </h4>
          </div>

          {/* Search & AI Quick Bar */}
          <div className="bg-white rounded-lg p-2 shadow-lg grid grid-cols-12 gap-2 items-center text-xs">
            <div className="col-span-3 flex items-center gap-1.5 px-2 border-r border-slate-200">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <select
                aria-label="Select city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-transparent text-slate-900 font-medium focus:outline-none"
              >
                <option>Tbilisi</option>
                <option>Batumi</option>
                <option>Kutaisi</option>
              </select>
            </div>
            <div className="col-span-2 px-2 border-r border-slate-200">
              <select
                aria-label="Select rooms"
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className="w-full bg-transparent text-slate-800 focus:outline-none"
              >
                <option>1 Room</option>
                <option>2 Rooms</option>
                <option>3 Rooms</option>
                <option>4+ Rooms</option>
              </select>
            </div>
            <div className="col-span-3 px-2 border-r border-slate-200">
              <select
                aria-label="Select construction status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-transparent text-slate-800 focus:outline-none"
              >
                <option>All Statuses</option>
                <option>Ready to Move</option>
                <option>Under Construction</option>
              </select>
            </div>
            <div className="col-span-2 text-slate-500 font-mono tabular-nums px-1 truncate">
              $80k – $250k
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('3d')}
              className="col-span-2 flex items-center justify-center gap-1 py-1.5 px-2 rounded-md bg-sky-600 text-white font-semibold hover:bg-sky-700"
            >
              <Search className="w-3 h-3" />
              <span>Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Bar + Cards */}
      <div className="flex-1 p-4 bg-slate-50 flex flex-col justify-between min-h-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-lg text-xs">
            {[
              { id: '3d', label: '3D Ready Complexes' },
              { id: 'popular', label: 'Popular Projects' },
              { id: 'new', label: 'New Launches' },
              { id: 'developers', label: 'Developers' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
                  activeTab === t.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-sky-700 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Quick Search: &ldquo;3-bed under 100 m² in Saburtalo&rdquo;</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {MOCK_COMPLEXES.slice(0, 3).map((c, idx) => (
            <div
              key={c.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
            >
              <div className="h-24 bg-slate-200 relative overflow-hidden">
                <img
                  src={idx === 0 ? HERO_COMPLEX_IMG : idx === 1 ? AERIAL_DISTRICT_IMG : WALKTHROUGH_LIVING_IMG}
                  alt={c.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2.5">
                <div className="text-[11px] text-slate-500">
                  {c.district} · {c.status}
                </div>
                <div className="text-xs font-bold text-slate-900 truncate mt-0.5">{c.name}</div>
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <span className="font-mono tabular-nums font-semibold text-slate-900">
                    From ${(c.priceFromUsd / 1000).toFixed(0)}k
                  </span>
                  <span className="text-[11px] font-medium text-sky-700">
                    3D Tour · {c.availableUnits} free
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Slide 8: Interactive Floor Stack & Floorplate Explorer */
export function FloorSelectionMockup() {
  const [selectedFloor, setSelectedFloor] = useState<number>(12);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('3d');
  const [selectedSlot, setSelectedSlot] = useState<number>(0);

  const floors = [15, 14, 13, 12, 11, 10, 9, 8];
  const floorUnits = [
    { unit: `${selectedFloor}01`, rooms: 3, area: 94.6, price: 158000 + selectedFloor * 900, status: 'available' as const },
    { unit: `${selectedFloor}02`, rooms: 2, area: 68.2, price: 116000 + selectedFloor * 650, status: selectedFloor % 2 === 0 ? ('reserved' as const) : ('available' as const) },
    { unit: `${selectedFloor}03`, rooms: 3, area: 98.4, price: 165000 + selectedFloor * 950, status: 'available' as const },
    { unit: `${selectedFloor}04`, rooms: 1, area: 47.0, price: 82000 + selectedFloor * 450, status: selectedFloor > 12 ? ('available' as const) : ('sold' as const) },
  ];

  const activeUnit = floorUnits[selectedSlot] ?? floorUnits[0];

  return (
    <div className="grid grid-cols-12 gap-4 h-full">
      {/* Left Floor Elevator Selector */}
      <div className="col-span-3 bg-white border border-slate-200 rounded-xl p-3 flex flex-col">
        <div className="text-xs font-bold text-slate-900 mb-2">Tower A · Floor Stack</div>
        <div className="flex-1 space-y-1 overflow-y-auto deck-scroll">
          {floors.map((f) => {
            const freeCount = f > 12 ? 4 : f % 2 === 0 ? 2 : 3;
            const active = f === selectedFloor;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setSelectedFloor(f)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                  active
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span className="font-mono tabular-nums">Floor {f}</span>
                <span className={`font-mono tabular-nums text-[11px] ${active ? 'text-emerald-300' : 'text-emerald-700'}`}>
                  {freeCount} free
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Floorplate 2D / 3D Visualizer */}
      <div className="col-span-6 bg-white border border-slate-200 rounded-xl p-4 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-xs text-slate-500">Atrium Saburtalo · Tower A</div>
            <div className="text-sm font-bold text-slate-900">
              Floor {selectedFloor} Spatial Layout
            </div>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg text-xs">
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className={`px-2.5 py-1 rounded-md font-medium ${
                viewMode === '2d' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              2D Floorplate
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`px-2.5 py-1 rounded-md font-medium ${
                viewMode === '3d' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              3D Floor Slice
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center p-4">
          <div
            className="grid grid-cols-2 gap-3 w-full max-w-md transition-transform duration-300"
            style={{
              transform:
                viewMode === '3d'
                  ? 'perspective(700px) rotateX(26deg) rotateZ(-8deg)'
                  : 'none',
            }}
          >
            {floorUnits.map((u, idx) => {
              const isSelected = idx === selectedSlot;
              const statusStyles =
                u.status === 'available'
                  ? 'border-emerald-500 bg-emerald-50/90 text-emerald-950'
                  : u.status === 'reserved'
                    ? 'border-amber-500 bg-amber-50/90 text-amber-950'
                    : 'border-rose-400 bg-rose-50/80 text-rose-950';
              return (
                <button
                  key={u.unit}
                  type="button"
                  onClick={() => setSelectedSlot(idx)}
                  className={`p-3 rounded-lg border-2 text-left transition-all ${statusStyles} ${
                    isSelected ? 'ring-4 ring-sky-500/35 shadow-md scale-[1.02]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Apt {u.unit}</span>
                    <span className="uppercase text-[10px] tracking-wide">{u.status}</span>
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-xs">
                    {u.rooms}R · {u.area} m²
                  </div>
                  <div className="mt-1 font-mono tabular-nums text-xs font-semibold">
                    ${u.price.toLocaleString()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Selected Apartment Summary */}
      <div className="col-span-3 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <div className="text-xs text-slate-500">Selected on Floor {selectedFloor}</div>
          <div className="mt-1 text-lg font-bold text-slate-900">Apt {activeUnit.unit}</div>
          <div className="mt-3 space-y-2 text-xs border-t border-slate-100 pt-3">
            <div className="flex justify-between">
              <span className="text-slate-500">Status</span>
              <span className="font-semibold capitalize text-slate-900">{activeUnit.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Rooms</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">{activeUnit.rooms} Rooms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Total Area</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">{activeUnit.area} m²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Price</span>
              <span className="font-mono tabular-nums font-bold text-sky-700">${activeUnit.price.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div className="space-y-1.5 pt-3 border-t border-slate-100 text-xs">
          <div className="py-2 px-3 rounded-lg bg-slate-900 text-white font-semibold text-center">
            Inspect 2D & 3D Unit
          </div>
          <div className="py-2 px-3 rounded-lg border border-slate-200 text-slate-700 font-medium text-center">
            Compare Floor {selectedFloor} vs {selectedFloor - 4}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Slide 11: First-Person Virtual Walkthrough HUD */
export function VirtualWalkthroughMockup() {
  const [waypoint, setWaypoint] = useState<'living' | 'kitchen' | 'terrace'>('living');
  const [audioOn, setAudioOn] = useState(true);
  const [interiorPackage, setInteriorPackage] = useState<'Nordic Oak' | 'Warm Travertine'>('Warm Travertine');

  const waypointCaption = {
    living: 'Eye-Level Camera (1.65m) · Living Lounge facing Panoramic South Horizon',
    kitchen: 'Kitchen Island Station · 3.1m Ceiling Height & Integrated Appliances',
    terrace: '11.4 m² Open Terrace · Unobstructed Park & Skyline Exposure',
  }[waypoint];

  return (
    <div className="relative h-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
      <img
        src={WALKTHROUGH_LIVING_IMG}
        alt="First-person virtual apartment walkthrough"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/60" />

      {/* Top HUD Strip */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs">
        <div className="bg-slate-950/85 border border-white/15 rounded-lg px-3 py-2 text-white">
          <div className="font-semibold">Apt 1204 · First-Person Walkthrough</div>
          <div className="text-slate-300 text-[11px] mt-0.5">{waypointCaption}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAudioOn((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium ${
              audioOn
                ? 'bg-sky-600 border-sky-400 text-white'
                : 'bg-slate-950/85 border-white/15 text-slate-200'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>AI Voice Guide: {audioOn ? 'Active' : 'Muted'}</span>
          </button>
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-950/85 border border-white/15 text-slate-200">
            <Glasses className="w-3.5 h-3.5 text-sky-400" />
            <span>WebXR VR Ready</span>
          </div>
        </div>
      </div>

      {/* Interactive Floor Waypoint Hotspots */}
      <div className="absolute inset-x-0 bottom-20 flex items-center justify-center gap-6">
        {(
          [
            { id: 'living', label: '1. Living Lounge (31.4 m²)' },
            { id: 'kitchen', label: '2. Kitchen Island (14.8 m²)' },
            { id: 'terrace', label: '3. South Terrace (11.4 m²)' },
          ] as const
        ).map((wp) => (
          <button
            key={wp.id}
            type="button"
            onClick={() => setWaypoint(wp.id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
              waypoint === wp.id
                ? 'bg-sky-600 text-white shadow-lg ring-4 ring-sky-400/30'
                : 'bg-slate-950/85 text-slate-200 border border-white/20 hover:bg-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{wp.label}</span>
          </button>
        ))}
      </div>

      {/* Bottom Dock */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-slate-950/90 border border-white/15 rounded-lg px-4 py-2.5 text-xs text-slate-200">
        <div className="flex items-center gap-3">
          <Compass className="w-4 h-4 text-sky-400" />
          <span>360° Look · WASD / Drag / Touch Gyro</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Finish Variant:</span>
          {(['Warm Travertine', 'Nordic Oak'] as const).map((pkg) => (
            <button
              key={pkg}
              type="button"
              onClick={() => setInteriorPackage(pkg)}
              className={`px-2.5 py-1 rounded-md font-medium ${
                interiorPackage === pkg
                  ? 'bg-white text-slate-900'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {pkg}
            </button>
          ))}
          <div className="ml-2 flex items-center gap-1 text-slate-300">
            <Smartphone className="w-3.5 h-3.5" />
            <Maximize className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Slide 12: Flagship Centerpiece 9-Stage Technological Cascade */
export function FlagshipEcosystemCascade() {
  const [activeStage, setActiveStage] = useState<number>(5);

  const stages = [
    { step: 1, title: 'Residential Complex', spec: 'City Map & 3D Masterplan', metric: '4 Towers · 320 Units' },
    { step: 2, title: 'Building Selection', spec: '360° WebGL Tower Orbit', metric: 'Green / Yellow / Red' },
    { step: 3, title: 'Floor Selection', spec: 'Interactive Elevation Stack', metric: 'Floor 12 · 3.1m Ceiling' },
    { step: 4, title: 'Apartment Pick', spec: 'Live Unit Metadata Lock', metric: 'Apt 1204 · $168,400' },
    { step: 5, title: '2D CAD Blueprint', spec: 'Vector Plan & Room Dimensions', metric: '94.6 m² + 11.4 m²' },
    { step: 6, title: '3D Dollhouse Model', spec: 'Cutaway Walls & Furniture', metric: 'GLB + Draco · 4.2 MB' },
    { step: 7, title: 'Virtual Walkthrough', spec: 'First-Person Eye-Level & VR', metric: '60 FPS · AI Voice Guide' },
    { step: 8, title: 'AI Assistant', spec: 'RAG Query & 3D Co-Pilot', metric: 'EN · KA · RU Tool Calls' },
    { step: 9, title: 'Booking & Purchase', spec: 'KYC, Deposit & Contract Portal', metric: 'Redis Atomic Hold Lock' },
  ];

  return (
    <div className="flex flex-col justify-between h-full gap-4">
      {/* 9-Stage Visual Pipeline Grid */}
      <div className="grid grid-cols-3 gap-3 flex-1">
        {stages.map((s) => {
          const active = s.step === activeStage;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStage(s.step)}
              className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                active
                  ? 'bg-sky-950/90 border-sky-400 ring-2 ring-sky-400/40'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono tabular-nums text-xs font-bold text-sky-400">
                  STAGE 0{s.step}
                </span>
                {s.step < 9 && <ArrowRight className="w-3.5 h-3.5 text-slate-500" />}
                {s.step === 9 && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
              <div className="mt-2">
                <div className="text-sm font-bold text-white">{s.title}</div>
                <div className="text-xs text-slate-300 mt-0.5">{s.spec}</div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-800 font-mono tabular-nums text-[11px] text-sky-300">
                {s.metric}
              </div>
            </button>
          );
        })}
      </div>

      {/* Unified Data Spine Footer */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3 text-slate-200">
          <Box className="w-4 h-4 text-sky-400 shrink-0" />
          <span>
            <strong className="text-white">Unified Property Graph:</strong> Every visual stage reads from a single authoritative Unit ID (<span className="font-mono text-sky-300">unit_1204</span>) across PostgreSQL, GLB scene nodes, CAD polygons, and AI RAG vectors.
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono tabular-nums text-slate-300 shrink-0 ml-4">
          <span>Active Stage: 0{activeStage}/09</span>
        </div>
      </div>
    </div>
  );
}

/* Unused icons imported cleanly or kept for helper cards */
export const _VisualIconHelpers = { Building2, Layers };
