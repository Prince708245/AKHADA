import React, { useState } from 'react';
import { Check, ChevronDown, Play } from 'lucide-react';
import { PALETTE, StretchTuple, youtubeSearchUrl } from '../data/workoutData';

interface StretchCardProps {
  stretch: StretchTuple;
  stretchKey: string;
  done: boolean;
  isDark: boolean;
  onToggle: (key: string) => void;
}

export const StretchCard: React.FC<StretchCardProps> = ({
  stretch,
  stretchKey,
  done,
  isDark,
  onToggle,
}) => {
  const [howOpen, setHowOpen] = useState(false);
  const [popping, setPopping] = useState(false);

  const [name, duration, muscle, instruction] = stretch;
  const accent = PALETTE.red;

  const handleToggle = () => {
    setPopping(true);
    onToggle(stretchKey);
    window.setTimeout(() => setPopping(false), 300);
  };

  return (
    <article className="stealth-card rounded-3xl p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-[17px] font-semibold leading-snug text-[var(--ink)]">{name}</h3>
          <div className="mt-1.5">
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium leading-tight"
              style={{
                backgroundColor: `rgba(${accent.rgb}, ${isDark ? 0.15 : 0.11})`,
                color: isDark ? accent.hex : accent.lightTextHex,
              }}
            >
              {muscle}
            </span>
          </div>
        </div>
        <span className="font-mono-num shrink-0 pt-0.5 text-right text-[14px] font-bold text-[var(--ink)]">
          {duration}
        </span>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => setHowOpen((v) => !v)}
            aria-expanded={howOpen}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-1 -ml-1 text-[14px] font-medium"
            style={{ color: isDark ? accent.hex : accent.lightTextHex }}
          >
            <span>How to do it</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-250 ${
                howOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <div className="accordion-panel" data-open={howOpen}>
            <div>
              <p className="pb-2 pt-1 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
                {instruction}
              </p>
            </div>
          </div>
        </div>

        <a
          href={youtubeSearchUrl(name)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${name} tutorial on YouTube`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-md transition-transform active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #FF3B30 0%, #D9261C 100%)',
            boxShadow: '0 6px 18px -6px rgba(234, 67, 53, 0.65)',
          }}
        >
          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          aria-pressed={done}
          aria-label={`Mark ${name} done`}
          onClick={handleToggle}
          className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
            popping ? 'animate-set-pop' : ''
          }`}
          style={
            done
              ? {
                  backgroundColor: accent.hex,
                  color: accent.inkHex,
                  border: `2px solid ${accent.hex}`,
                  boxShadow: `0 6px 16px -4px rgba(${accent.rgb}, 0.55)`,
                }
              : {
                  backgroundColor: 'var(--set-idle-bg)',
                  color: 'var(--ink-muted)',
                  border: '1.5px solid var(--set-idle-border)',
                }
          }
        >
          <Check className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
        </button>
        <span className="text-sm font-medium text-[var(--ink-muted)]">
          {done ? 'Completed' : 'Tap when done'}
        </span>
      </div>
    </article>
  );
};
