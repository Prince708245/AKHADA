import React, { useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { DayAccent, ExerciseTuple, HOW, PALETTE, youtubeSearchUrl } from '../data/workoutData';

interface ExerciseCardProps {
  exercise: ExerciseTuple;
  exerciseKey: string;
  completedSets: boolean[];
  currentWeight: string;
  lastWeight: { w: string; b: number };
  dayAccent: DayAccent;
  isDark: boolean;
  onToggleSet: (key: string, setIndex: number) => void;
  onWeightChange: (key: string, value: string) => void;
  onUseSameWeight: (key: string, weight: string) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  exerciseKey,
  completedSets,
  currentWeight,
  lastWeight,
  dayAccent,
  isDark,
  onToggleSet,
  onWeightChange,
  onUseSameWeight,
}) => {
  const [howOpen, setHowOpen] = useState(false);
  const [poppedSet, setPoppedSet] = useState<number | null>(null);

  const [name, sets, reps, muscle, isAbs] = exercise;
  const chipAccent = isAbs ? PALETTE.red : dayAccent;
  const chipTextColor = isDark ? chipAccent.hex : chipAccent.lightTextHex;
  const instruction = HOW[name] || '';

  const handleSetPress = (setIndex: number) => {
    setPoppedSet(setIndex);
    onToggleSet(exerciseKey, setIndex);
    window.setTimeout(() => {
      setPoppedSet((prev) => (prev === setIndex ? null : prev));
    }, 300);
  };

  const showSameWeightBtn = Boolean(lastWeight.w) && currentWeight !== String(lastWeight.w);

  return (
    <article className="stealth-card rounded-3xl p-4 sm:p-5 transition-colors">
      {/* Header row: exercise name + sets×reps monospace */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-[17px] font-semibold leading-snug text-[var(--ink)]">{name}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium leading-tight"
              style={{
                backgroundColor: `rgba(${chipAccent.rgb}, ${isDark ? 0.14 : 0.11})`,
                color: chipTextColor,
              }}
            >
              {muscle}
            </span>
          </div>
        </div>
        <span className="font-mono-num shrink-0 pt-0.5 text-[18px] font-bold tracking-tight text-[var(--ink)]">
          {sets}×{reps}
        </span>
      </div>

      {/* How to do it + YouTube tutorial row */}
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={() => setHowOpen((v) => !v)}
            aria-expanded={howOpen}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-1 -ml-1 text-[14px] font-medium transition-colors"
            style={{ color: isDark ? dayAccent.hex : dayAccent.lightTextHex }}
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

      {/* Set buttons + Weight glass pill */}
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {Array.from({ length: sets }, (_, s) => {
            const checked = Boolean(completedSets[s]);
            const isPopping = poppedSet === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={checked}
                aria-label={`Set ${s + 1} for ${name}`}
                onClick={() => handleSetPress(s)}
                className={`font-mono-num flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-bold transition-colors ${
                  isPopping ? 'animate-set-pop' : ''
                }`}
                style={
                  checked
                    ? {
                        backgroundColor: dayAccent.hex,
                        color: dayAccent.inkHex,
                        border: `2px solid ${dayAccent.hex}`,
                        boxShadow: `0 6px 16px -4px rgba(${dayAccent.rgb}, 0.55)`,
                      }
                    : {
                        backgroundColor: 'var(--set-idle-bg)',
                        color: 'var(--ink-muted)',
                        border: '1.5px solid var(--set-idle-border)',
                      }
                }
              >
                {s + 1}
              </button>
            );
          })}
        </div>

        {/* Glass pill weight input with floating kg label */}
        <label className="relative ml-auto flex min-h-[48px] items-center rounded-full border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 transition-colors focus-within:border-[var(--day-accent)]">
          <span className="pointer-events-none absolute -top-2 left-3.5 rounded-full bg-[var(--bg-elevated)] px-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            kg
          </span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.5"
            value={currentWeight}
            placeholder={lastWeight.w || '0'}
            aria-label={`Weight in kg for ${name}`}
            onChange={(e) => onWeightChange(exerciseKey, e.target.value)}
            className="font-mono-num w-[68px] bg-transparent py-2 text-center text-[16px] font-semibold text-[var(--ink)] placeholder:text-[var(--ink-muted)]/55 focus:outline-none"
          />
        </label>
      </div>

      {/* Last week weight history + Same weight chip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--card-border)] pt-2.5 text-[13.5px] text-[var(--ink-muted)]">
        {lastWeight.w ? (
          <>
            <span>
              Last week:{' '}
              <strong className="font-mono-num font-semibold text-[var(--ink)]">
                {lastWeight.w} kg
              </strong>{' '}
              <span className="font-mono-num">(best {lastWeight.b} kg)</span>
            </span>
            {showSameWeightBtn && (
              <button
                type="button"
                onClick={() => onUseSameWeight(exerciseKey, lastWeight.w)}
                className="inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-xs font-semibold transition-transform active:scale-95"
                style={{
                  backgroundColor: `rgba(${dayAccent.rgb}, ${isDark ? 0.16 : 0.11})`,
                  color: isDark ? dayAccent.hex : dayAccent.lightTextHex,
                  border: `1px solid rgba(${dayAccent.rgb}, 0.35)`,
                }}
              >
                Same weight
              </button>
            )}
          </>
        ) : (
          <span>No weight saved yet. Enter today’s kg.</span>
        )}
      </div>
    </article>
  );
};
