import { useCallback, useEffect, useRef, useState } from 'react';
import { SLIDES_DATA } from './data/slidesData';
import { clampSlideIndex, getSlideProgressPercent } from './utils/presentationLogic';
import { SlideRenderer } from './components/SlideRenderer';
import { SlideOverviewModal } from './components/SlideOverviewModal';
import { PresenterNotesPanel } from './components/PresenterNotesPanel';
import {
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Maximize2,
  Minimize2,
  StickyNote,
} from 'lucide-react';

const STAGE_WIDTH = 1280;
const STAGE_HEIGHT = 720;

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const params = new URLSearchParams(window.location.search);
    const slideParam = Number(params.get('slide'));
    if (Number.isFinite(slideParam) && slideParam >= 1) {
      return clampSlideIndex(slideParam - 1, SLIDES_DATA.length);
    }
    return 0;
  });

  const [notesOpen, setNotesOpen] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('notes') === '1';
  });
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stageScale, setStageScale] = useState(1);

  const stageWrapRef = useRef<HTMLDivElement | null>(null);
  const currentSlide = SLIDES_DATA[currentIndex] ?? SLIDES_DATA[0];
  const progressPct = getSlideProgressPercent(currentIndex, SLIDES_DATA.length);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => clampSlideIndex(prev + 1, SLIDES_DATA.length));
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => clampSlideIndex(prev - 1, SLIDES_DATA.length));
  }, []);

  const jumpToSlide = useCallback((idx: number) => {
    setCurrentIndex(clampSlideIndex(idx, SLIDES_DATA.length));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Measure available stage container and compute exact 16:9 scale
  useEffect(() => {
    const el = stageWrapRef.current;
    if (!el) return;

    const computeScale = () => {
      const padX = window.innerWidth < 640 ? 16 : 40;
      const padY = window.innerWidth < 640 ? 16 : 24;
      const availW = Math.max(el.clientWidth - padX, 240);
      const availH = Math.max(el.clientHeight - padY, 160);
      const scale = Math.min(availW / STAGE_WIDTH, availH / STAGE_HEIGHT, 1.35);
      setStageScale(Number(scale.toFixed(4)));
    };

    computeScale();
    const ro = new ResizeObserver(computeScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [notesOpen]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        if (overviewOpen) return;
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (overviewOpen) return;
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setOverviewOpen((v) => !v);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setNotesOpen((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape' && overviewOpen) {
        setOverviewOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, overviewOpen, toggleFullscreen]);

  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden">
      {/* Top Bar (3-zone contract) */}
      <header className="h-12 px-4 sm:px-6 border-b border-slate-800/90 bg-slate-950 flex items-center justify-between gap-4 shrink-0">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => jumpToSlide(0)}
          className="text-sm font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-sky-300 transition-colors"
        >
          ATRIUM 3D
        </button>

        {/* Zone 2: Slide Navigation & Chapter Context */}
        <nav aria-label="Slide navigation" className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentIndex === 0}
            aria-label="Previous slide"
            className="p-1.5 rounded-md bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 hover:border-slate-600 text-xs font-mono tabular-nums text-slate-200 whitespace-nowrap shrink-0"
          >
            Slide {currentSlide.id} / {SLIDES_DATA.length}
          </button>

          <button
            type="button"
            onClick={goNext}
            disabled={currentIndex === SLIDES_DATA.length - 1}
            aria-label="Next slide"
            className="p-1.5 rounded-md bg-slate-900 border border-slate-800 text-slate-200 hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="hidden md:inline-block text-xs text-slate-400 truncate max-w-[260px]">
            {currentSlide.chapter}
          </span>
        </nav>

        {/* Zone 3: Presentation Utility Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setNotesOpen((v) => !v)}
            aria-expanded={notesOpen}
            aria-label="Toggle presenter notes"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              notesOpen
                ? 'bg-sky-600 border-sky-500 text-white'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes</span>
          </button>

          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            aria-label="Open all slides overview"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Grid2X2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">All Slides</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="hidden sm:flex items-center justify-center p-1.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </header>

      {/* Thin Progress Bar */}
      <div className="h-0.5 w-full bg-slate-900 shrink-0">
        <div
          className="h-full bg-sky-500 transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main 16:9 Presentation Theater */}
      <main
        ref={stageWrapRef}
        className="flex-1 min-h-0 flex items-center justify-center overflow-hidden relative bg-[#040812]"
      >
        <div
          style={{
            width: Math.round(STAGE_WIDTH * stageScale),
            height: Math.round(STAGE_HEIGHT * stageScale),
          }}
          className="relative shrink-0 shadow-2xl rounded-xl overflow-hidden ring-1 ring-slate-800"
        >
          <div
            style={{
              width: STAGE_WIDTH,
              height: STAGE_HEIGHT,
              transform: `scale(${stageScale})`,
              transformOrigin: 'top left',
            }}
          >
            <SlideRenderer slide={currentSlide} onJumpToSlide={jumpToSlide} />
          </div>
        </div>
      </main>

      {/* Collapsible Presenter Notes Drawer */}
      <PresenterNotesPanel
        slide={currentSlide}
        isOpen={notesOpen}
        onClose={() => setNotesOpen(false)}
      />

      {/* Slide Overview Grid Modal */}
      <SlideOverviewModal
        isOpen={overviewOpen}
        currentIndex={currentIndex}
        onSelectSlide={jumpToSlide}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  );
}
