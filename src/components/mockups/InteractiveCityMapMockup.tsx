import { useState } from 'react';
import { MOCK_COMPLEXES } from '../../data/mockRealEstate';
import { GraduationCap, Train, Trees, ShoppingBag, Stethoscope, Navigation } from 'lucide-react';

type InfraLayer = 'schools' | 'transit' | 'parks' | 'malls' | 'medical';

export function InteractiveCityMapMockup() {
  const [selectedComplexId, setSelectedComplexId] = useState<string>('c-1');
  const [districtFilter, setDistrictFilter] = useState<string>('All');
  const [activeLayers, setActiveLayers] = useState<Record<InfraLayer, boolean>>({
    schools: true,
    transit: true,
    parks: true,
    malls: false,
    medical: false,
  });

  const toggleLayer = (layer: InfraLayer) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const filteredComplexes =
    districtFilter === 'All'
      ? MOCK_COMPLEXES
      : MOCK_COMPLEXES.filter((c) => c.district === districtFilter);

  const selectedComplex =
    MOCK_COMPLEXES.find((c) => c.id === selectedComplexId) ?? MOCK_COMPLEXES[0];

  const layerItems: { key: InfraLayer; label: string; icon: typeof GraduationCap; x: number; y: number; name: string }[] = [
    { key: 'schools', label: 'Schools', icon: GraduationCap, x: 42, y: 31, name: 'European School Campus' },
    { key: 'transit', label: 'Transit', icon: Train, x: 30, y: 46, name: 'Medical Univ. Metro' },
    { key: 'parks', label: 'Parks', icon: Trees, x: 20, y: 55, name: 'Central Botanical Park' },
    { key: 'malls', label: 'Malls', icon: ShoppingBag, x: 46, y: 48, name: 'City Mall Saburtalo' },
    { key: 'medical', label: 'Medical', icon: Stethoscope, x: 58, y: 56, name: 'Central Med Clinic' },
  ];

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Top Filter & Layer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center gap-1">
          {['All', 'Saburtalo', 'Vake', 'Ortachala', 'Dighomi'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDistrictFilter(d)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                districtFilter === d
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          {layerItems.map((layer) => {
            const Icon = layer.icon;
            const active = activeLayers[layer.key];
            return (
              <button
                key={layer.key}
                type="button"
                onClick={() => toggleLayer(layer.key)}
                className={`flex items-center gap-1 px-2 py-1 text-xs rounded-md border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-sky-50 border-sky-300 text-sky-900 font-medium'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{layer.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + Selected Complex Inspector */}
      <div className="flex-1 grid grid-cols-12 min-h-0">
        <div className="col-span-8 relative bg-[#e9eff5] overflow-hidden">
          {/* Stylized Vector Urban Map: River, Parks, Major Boulevards */}
          <svg viewBox="0 0 800 420" className="w-full h-full object-cover" aria-label="Interactive city map">
            <rect width="800" height="420" fill="#eef3f8" />
            {/* Urban green park zones */}
            <ellipse cx="170" cy="240" rx="95" ry="58" fill="#d1fae5" stroke="#a7f3d0" strokeWidth="1" />
            <ellipse cx="560" cy="295" rx="80" ry="45" fill="#d1fae5" stroke="#a7f3d0" strokeWidth="1" />
            {/* River */}
            <path
              d="M 480 -10 C 440 110, 520 210, 620 290 C 700 350, 740 400, 780 430"
              fill="none"
              stroke="#bae6fd"
              strokeWidth="36"
              strokeLinecap="round"
            />
            {/* Primary arterial roads */}
            <path d="M 0 165 L 800 185" stroke="#ffffff" strokeWidth="8" />
            <path d="M 240 0 L 310 420" stroke="#ffffff" strokeWidth="8" />
            <path d="M 80 310 L 680 120" stroke="#ffffff" strokeWidth="5" />
            <path d="M 120 80 L 720 340" stroke="#f8fafc" strokeWidth="4" />
            {/* District watermark labels */}
            <text x="275" y="130" fontSize="11" fontWeight="600" fill="#94a3b8" letterSpacing="2">
              SABURTALO
            </text>
            <text x="150" y="290" fontSize="11" fontWeight="600" fill="#94a3b8" letterSpacing="2">
              VAKE
            </text>
            <text x="530" y="340" fontSize="11" fontWeight="600" fill="#94a3b8" letterSpacing="2">
              ORTACHALA
            </text>
            <text x="400" y="70" fontSize="11" fontWeight="600" fill="#94a3b8" letterSpacing="2">
              DIGHOMI
            </text>
          </svg>

          {/* Infrastructure POIs */}
          {layerItems.map((poi) => {
            if (!activeLayers[poi.key]) return null;
            const Icon = poi.icon;
            return (
              <div
                key={poi.key}
                style={{ left: `${poi.x}%`, top: `${poi.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 rounded-md bg-white/95 border border-slate-300 text-[10px] font-medium text-slate-700 shadow-sm pointer-events-none"
              >
                <Icon className="w-3 h-3 text-sky-600" />
                <span className="whitespace-nowrap">{poi.name}</span>
              </div>
            );
          })}

          {/* Residential Complex Cluster Pins */}
          {filteredComplexes.map((complex) => {
            const active = complex.id === selectedComplex.id;
            return (
              <button
                key={complex.id}
                type="button"
                onClick={() => setSelectedComplexId(complex.id)}
                style={{ left: `${complex.mapX}%`, top: `${complex.mapY}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-xs font-semibold font-mono tabular-nums shadow-md transition-transform ${
                  active
                    ? 'bg-sky-600 text-white scale-110 ring-4 ring-sky-500/30 z-10'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                From ${(complex.priceFromUsd / 1000).toFixed(0)}k
              </button>
            );
          })}
        </div>

        {/* Selected Complex Details */}
        <div className="col-span-4 border-l border-slate-200 p-4 flex flex-col justify-between bg-white">
          <div>
            <div className="text-xs text-slate-500">
              {selectedComplex.district} · {selectedComplex.developer}
            </div>
            <h4 className="mt-1 text-base font-bold text-slate-900">
              {selectedComplex.name}
            </h4>
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-600">
              <span>{selectedComplex.status}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-emerald-700 font-semibold">
                {selectedComplex.availableUnits} units free
              </span>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-xs">
              <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-sky-600" />
                <span>Distance Calculator</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Nearest Metro / Transit</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {selectedComplex.nearbyTransitMin} min walk
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Parks & Recreation</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {selectedComplex.nearbyParkMin} min walk
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Schools & Universities</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {selectedComplex.nearbySchoolMin} min drive
                </span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs text-slate-500">Starting Price</span>
              <span className="text-base font-bold font-mono tabular-nums text-slate-900">
                ${selectedComplex.priceFromUsd.toLocaleString()}
              </span>
            </div>
            <div className="w-full py-2 px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold text-center">
              Open 3D Building Model →
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
