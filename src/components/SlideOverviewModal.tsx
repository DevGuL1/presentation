import { SLIDES_DATA } from '../data/slidesData';
import type { SlideChapter } from '../types/presentation';
import { X } from 'lucide-react';

interface SlideOverviewModalProps {
  isOpen: boolean;
  currentIndex: number;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function SlideOverviewModal({
  isOpen,
  currentIndex,
  onSelectSlide,
  onClose,
}: SlideOverviewModalProps) {
  if (!isOpen) return null;

  const chapters: SlideChapter[] = [
    'Vision & Opportunity',
    'Discovery & Mapping',
    '2D, 3D & Walkthrough',
    'AI Intelligence',
    'Booking & Portals',
    'FinTech & Mobile',
    'Engineering & 3D Pipeline',
    'Business & Roadmap',
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Slide deck overview"
      className="fixed inset-0 z-50 bg-slate-950/90 flex flex-col p-6 overflow-hidden"
    >
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 max-w-7xl w-full mx-auto">
        <div>
          <h2 className="text-lg font-bold text-white">Deck Overview · All 32 Slides</h2>
          <p className="text-xs text-slate-400">Select any slide to jump directly</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close slide overview"
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto deck-scroll py-5 max-w-7xl w-full mx-auto space-y-6">
        {chapters.map((chapter) => {
          const chapterSlides = SLIDES_DATA.filter((s) => s.chapter === chapter);
          return (
            <div key={chapter}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-2.5">
                {chapter}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {chapterSlides.map((s) => {
                  const idx = s.id - 1;
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        onSelectSlide(idx);
                        onClose();
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        active
                          ? 'bg-sky-950 border-sky-400 ring-2 ring-sky-400/40'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                        <span className="text-sky-400 font-bold">
                          SLIDE {String(s.id).padStart(2, '0')}
                        </span>
                        <span className="text-slate-400">{s.theme === 'dark' ? 'Dark' : 'Light'}</span>
                      </div>
                      <div className="mt-1.5 text-xs font-bold text-white line-clamp-2">
                        {s.title}
                      </div>
                      {s.mockupTag && (
                        <div className="mt-1.5 text-[10px] text-slate-400 truncate">
                          {s.mockupTag}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
