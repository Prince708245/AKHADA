import React from 'react';

interface ProgressRingProps {
  percent: number;
  done: number;
  total: number;
  accentHex: string;
  accentTextHex: string;
  isDark: boolean;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percent,
  done,
  total,
  accentHex,
  accentTextHex,
  isDark,
}) => {
  const size = 94;
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference - (clamped / 100) * circumference;
  const isComplete = total > 0 && clamped === 100;

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center ${
        isComplete ? 'ring-complete-glow' : ''
      }`}
      style={{ width: size, height: size }}
      aria-label={`Workout progress: ${clamped} percent, ${done} of ${total} sets completed`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--ring-track)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={accentHex}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 320ms cubic-bezier(0.22, 1, 0.36, 1), stroke 240ms ease',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="font-mono-num text-[22px] font-bold leading-none tracking-tight"
          style={{ color: isComplete ? (isDark ? accentHex : accentTextHex) : 'var(--ink)' }}
        >
          {clamped}%
        </span>
        <span className="font-mono-num mt-1 text-[11px] text-[var(--ink-muted)]">
          {done}/{total}
        </span>
      </div>
    </div>
  );
};
