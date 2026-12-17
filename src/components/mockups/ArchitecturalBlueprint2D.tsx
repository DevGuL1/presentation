import { useState } from 'react';
import { FEATURED_UNIT_ROOMS } from '../../data/mockRealEstate';
import { Download, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';

interface ArchitecturalBlueprint2DProps {
  compact?: boolean;
  onSwitchTo3D?: () => void;
}

export function ArchitecturalBlueprint2D({
  compact = false,
  onSwitchTo3D,
}: ArchitecturalBlueprint2DProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('living');
  const [zoom, setZoom] = useState<number>(1);
  const [pdfToast, setPdfToast] = useState(false);

  const selectedRoom =
    FEATURED_UNIT_ROOMS.find((r) => r.id === selectedRoomId) ?? FEATURED_UNIT_ROOMS[0];

  const handleExportPdf = () => {
    setPdfToast(true);
    window.setTimeout(() => setPdfToast(false), 2200);
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* CAD Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-200 bg-slate-50 text-xs gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-slate-900 whitespace-nowrap">
            {compact ? 'Apt 1204 · 2D CAD' : 'Apt 1204 · 2D CAD Blueprint'}
          </span>
          <span className="text-slate-400" aria-hidden="true">
            |
          </span>
          <span className="font-mono tabular-nums text-slate-600 truncate">
            {compact ? '106.0 m² Total' : 'Total: 106.0 m² (94.6 m² Net + 11.4 m² Terrace)'}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out blueprint"
            className="p-1 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono tabular-nums text-slate-700 w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in blueprint"
            className="p-1 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          {!compact && (
            <button
              type="button"
              onClick={handleExportPdf}
              className="ml-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 font-medium whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{pdfToast ? 'PDF Ready' : 'Export PDF'}</span>
            </button>
          )}
          {onSwitchTo3D && (
            <button
              type="button"
              onClick={onSwitchTo3D}
              className="ml-1 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-sky-600 text-white hover:bg-sky-700 font-medium whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>3D View</span>
            </button>
          )}
        </div>
      </div>

      {/* Main CAD Canvas + Room Inspector */}
      <div className="flex-1 grid grid-cols-12 min-h-0">
        <div className={`${compact ? 'col-span-7' : 'col-span-8'} relative bg-[#fafcff] overflow-hidden flex items-center justify-center p-2.5`}>
          {/* Blueprint engineering grid */}
          <svg
            viewBox="0 0 600 325"
            className="w-full h-full max-h-full transition-transform duration-200"
            style={{ transform: `scale(${zoom})` }}
            role="img"
            aria-label="Interactive 2D apartment architectural floor plan"
          >
            <defs>
              <pattern id="cadGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="0.6"
                />
              </pattern>
            </defs>
            <rect width="600" height="325" fill="url(#cadGrid)" />

            {/* Dimension lines top & left */}
            <line x1="20" y1="9" x2="580" y2="9" stroke="#64748b" strokeWidth="1" />
            <text x="300" y="7" textAnchor="middle" fontSize="9" fill="#475569" fontFamily="monospace">
              14.80 m Overall Span
            </text>

            {/* Clickable Rooms */}
            {FEATURED_UNIT_ROOMS.map((room) => {
              const isSelected = room.id === selectedRoomId;
              const fill =
                room.type === 'balcony'
                  ? isSelected
                    ? '#bae6fd'
                    : '#f0f9ff'
                  : isSelected
                    ? '#dbeafe'
                    : '#ffffff';
              return (
                <g
                  key={room.id}
                  onClick={() => setSelectedRoomId(room.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x={room.x}
                    y={room.y}
                    width={room.width}
                    height={room.height}
                    fill={fill}
                    stroke={isSelected ? '#0284c7' : '#0f172a'}
                    strokeWidth={isSelected ? 2.5 : 1.8}
                  />
                  {/* Subtle furniture CAD outlines */}
                  {room.id === 'living' && (
                    <g stroke="#94a3b8" strokeWidth="1" fill="none">
                      <rect x={room.x + 28} y={room.y + 34} width="120" height="38" rx="3" />
                      <rect x={room.x + 56} y={room.y + 90} width="64" height="32" rx="2" />
                    </g>
                  )}
                  {room.id === 'kitchen' && (
                    <g stroke="#94a3b8" strokeWidth="1" fill="none">
                      <rect x={room.x + 24} y={room.y + 18} width="102" height="22" />
                      <rect x={room.x + 36} y={room.y + 62} width="78" height="28" rx="2" />
                    </g>
                  )}
                  {room.id === 'master' && (
                    <rect
                      x={room.x + 42}
                      y={room.y + 24}
                      width="86"
                      height="76"
                      rx="2"
                      stroke="#94a3b8"
                      strokeWidth="1"
                      fill="none"
                    />
                  )}

                  {/* Room Title + Area */}
                  <text
                    x={room.x + room.width / 2}
                    y={room.y + room.height / 2 - 4}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fill="#0f172a"
                  >
                    {room.name}
                  </text>
                  <text
                    x={room.x + room.width / 2}
                    y={room.y + room.height / 2 + 11}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fill="#0284c7"
                  >
                    {room.areaSqm.toFixed(1)} m²
                  </text>
                </g>
              );
            })}

            {/* Glazing Window Indicators (South facade) */}
            <line x1="40" y1="195" x2="240" y2="195" stroke="#0284c7" strokeWidth="4" />
            <line x1="280" y1="20" x2="390" y2="20" stroke="#0284c7" strokeWidth="4" />

            {/* Door Swing Arcs */}
            <path d="M 260 185 A 24 24 0 0 1 284 161" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M 410 110 A 24 24 0 0 0 386 134" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
            <path d="M 410 195 A 24 24 0 0 0 386 219" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 2" />
          </svg>
        </div>

        {/* Right Room Schedule */}
        <div className={`${compact ? 'col-span-5 p-2.5' : 'col-span-4 p-3'} border-l border-slate-200 bg-white flex flex-col justify-between overflow-y-auto deck-scroll`}>
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Selected Zone
            </div>
            <div className={`mt-0.5 font-bold text-slate-900 ${compact ? 'text-xs' : 'text-sm'}`}>
              {selectedRoom.name}
            </div>
            <div className={`mt-1.5 grid ${compact ? 'grid-cols-1 gap-1' : 'grid-cols-2 gap-2'} text-[11px]`}>
              <div className="px-2 py-1.5 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-500">Area</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {selectedRoom.areaSqm} m²
                </span>
              </div>
              <div className="px-2 py-1.5 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-slate-500">Dim</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {selectedRoom.dimensions}
                </span>
              </div>
            </div>
            <div className="mt-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Room Schedule
            </div>
            <div className="mt-1 space-y-0.5">
              {FEATURED_UNIT_ROOMS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRoomId(r.id)}
                  className={`w-full flex items-center justify-between px-2 py-1 rounded text-[11px] transition-colors ${
                    r.id === selectedRoomId
                      ? 'bg-sky-50 text-sky-900 font-semibold border border-sky-200'
                      : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <span className="truncate">{r.name}</span>
                  <span className="font-mono tabular-nums shrink-0 ml-1.5">{r.areaSqm} m²</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
            <span>Ceiling</span>
            <span className="font-mono tabular-nums font-semibold text-slate-900">3.10 m</span>
          </div>
        </div>
      </div>
    </div>
  );
}
