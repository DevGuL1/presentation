import type { SlideDefinition } from '../types/presentation';
import { Clock, Mic, X } from 'lucide-react';

interface PresenterNotesPanelProps {
  slide: SlideDefinition;
  isOpen: boolean;
  onClose: () => void;
}

export function PresenterNotesPanel({
  slide,
  isOpen,
  onClose,
}: PresenterNotesPanelProps) {
  if (!isOpen) return null;

  return (
    <aside
      aria-label="Presenter speaker notes"
      className="w-full bg-slate-900 border-t border-slate-800 text-slate-200 px-6 py-4 shrink-0"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 items-start">
        <div className="col-span-8">
          <div className="flex items-center gap-3 text-xs font-bold text-sky-400 mb-1.5">
            <Mic className="w-3.5 h-3.5" />
            <span>Presenter Script · Slide {slide.id} of 32</span>
            <span className="text-slate-500" aria-hidden="true">·</span>
            <span className="flex items-center gap-1 text-slate-400 font-mono tabular-nums font-normal">
              <Clock className="w-3 h-3" /> ~{slide.durationSec}s pacing
            </span>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">{slide.presenterNotes}</p>
        </div>

        <div className="col-span-4 border-l border-slate-800 pl-5 flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-slate-300 mb-1.5">Key Talking Points</div>
            <ul className="space-y-1 text-xs text-slate-400">
              {slide.talkingPoints.map((tp) => (
                <li key={tp}>· {tp}</li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close presenter notes"
            className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
