import React from 'react';
import { DAY_ACCENTS, DOCK_DAYS } from '../data/workoutData';

interface BottomDockProps {
  activeDay: number;
  todayIndex: number;
  isDark: boolean;
  onSelectDay: (index: number) => void;
}

export const BottomDock: React.FC<BottomDockProps> = ({
  activeDay,
  todayIndex,
  isDark,
  onSelectDay,
}) => {
  const activeAccent = DAY_ACCENTS[activeDay];

  return (
    <nav
      aria-label="Workout days"
      className="akhada-dock-wrap pointer-events-none absolute bottom-0 left-0 right-0 z-30 flex justify-center pt-2"
    >
      <div
        role="tablist"
        aria-label="Days of the week"
        className="akhada-dock pointer-events-auto relative grid w-full max-w-[460px] grid-cols-7 items-center rounded-full px-1.5 py-1"
      >
        {/* Smoothly sliding glowing underline indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 right-1.5 h-[3px]"
        >
          <div
            className="h-full w-[calc(100%/7)] px-2.5"
            style={{
              transform: `translateX(${activeDay * 100}%)`,
              transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                backgroundColor: activeAccent.hex,
                boxShadow: `0 0 12px rgba(${activeAccent.rgb}, 0.9), 0 0 4px rgba(${activeAccent.rgb}, 0.7)`,
              }}
            />
          </div>
        </div>

        {DOCK_DAYS.map((day) => {
          const isSelected = activeDay === day.index;
          const isToday = todayIndex === day.index;
          const dayColor = DAY_ACCENTS[day.index];
          const activeLabelColor = isDark ? dayColor.hex : dayColor.lightTextHex;

          return (
            <button
              key={day.index}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`${day.short}, ${day.tag}${isToday ? ', today' : ''}`}
              onClick={() => onSelectDay(day.index)}
              className="relative flex min-h-[48px] flex-col items-center justify-center rounded-full px-0.5 pb-1.5 pt-1 text-center transition-colors"
            >
              {/* Small indicator dot for today's day */}
              <span
                aria-hidden="true"
                className={`mb-0.5 h-1.5 w-1.5 rounded-full transition-opacity ${
                  isToday ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  backgroundColor: isSelected ? dayColor.hex : 'var(--ink-muted)',
                }}
              />
              <span
                className="font-display text-[15px] font-bold uppercase leading-none tracking-wide transition-colors"
                style={{
                  color: isSelected ? activeLabelColor : 'var(--ink-muted)',
                }}
              >
                {day.short}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
