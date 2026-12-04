import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Moon, RotateCcw, Settings, Smartphone, Sun, X } from 'lucide-react';
import { AkhadaLogo } from './components/AkhadaLogo';
import { BottomDock } from './components/BottomDock';
import { CollapsibleCard } from './components/CollapsibleCard';
import { ExerciseCard } from './components/ExerciseCard';
import { InstallHelpSheet } from './components/InstallHelpSheet';
import { ProgressRing } from './components/ProgressRing';
import { RestDayCard } from './components/RestDayCard';
import { SettingsSheet } from './components/SettingsSheet';
import { SplashScreen } from './components/SplashScreen';
import { StretchCard } from './components/StretchCard';
import {
  DAY_ACCENTS,
  DAYS,
  HOW_TO_TRAIN_NOTES,
  PROGRAM_SUBTITLE,
  RIPPED_NOT_BULKY_NOTES,
  STR,
} from './data/workoutData';
import {
  applyDocumentTheme,
  getStoredThemePreference,
  installZoomGuards,
  resolveIsDark,
  saveThemePreference,
  ThemePreference,
  triggerHaptic,
} from './lib/nativeFeel';
import { usePWAInstall } from './lib/pwa';
import {
  ck,
  exportWorkoutBackup,
  getCurrentWeight,
  getLastWeight,
  getTodayDayIndex,
  loadWorkoutState,
  normalizeWorkoutState,
  saveWorkoutState,
  wkId,
  WorkoutState,
} from './lib/storage';

interface ToastState {
  message: string;
  undoSnapshot?: WorkoutState;
}

export default function App() {
  const currentWeek = useMemo(() => wkId(), []);
  const todayIndex = useMemo(() => getTodayDayIndex(), []);

  const [showSplash, setShowSplash] = useState(true);
  const [activeDay, setActiveDay] = useState<number>(todayIndex);
  const [workout, setWorkout] = useState<WorkoutState>(() => loadWorkoutState(currentWeek));
  const [themePref, setThemePref] = useState<ThemePreference>(() => getStoredThemePreference());
  const [isDark, setIsDark] = useState<boolean>(() => resolveIsDark(getStoredThemePreference()));
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [installHelpOpen, setInstallHelpOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const {
    canPromptInstall,
    isInstalled,
    dismissed: installDismissed,
    readyForFallbackHelp,
    promptInstall,
    dismissInstallCard,
  } = usePWAInstall();

  const dayAccent = DAY_ACCENTS[activeDay];

  const showToast = useCallback((message: string, undoSnapshot?: WorkoutState) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, undoSnapshot });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, undoSnapshot ? 4500 : 2400);
  }, []);

  // Install native pinch-zoom guards once
  useEffect(() => {
    const cleanup = installZoomGuards();
    return () => {
      cleanup();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Keep theme synced with user preference and system prefers-color-scheme
  useEffect(() => {
    const sync = () => {
      const dark = resolveIsDark(themePref);
      setIsDark(dark);
      applyDocumentTheme(dark);
    };
    sync();

    if (themePref !== 'auto' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => sync();
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handler);
      return () => mql.removeEventListener('change', handler);
    }
  }, [themePref]);

  // Apply active day accent CSS variables to document root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--day-accent', dayAccent.hex);
    root.style.setProperty(
      '--day-accent-text',
      isDark ? dayAccent.hex : dayAccent.lightTextHex
    );
    root.style.setProperty('--day-accent-ink', dayAccent.inkHex);
    root.style.setProperty('--day-accent-rgb', dayAccent.rgb);
  }, [dayAccent, isDark]);

  const handleChangeTheme = useCallback((pref: ThemePreference) => {
    setThemePref(pref);
    saveThemePreference(pref);
  }, []);

  const handleQuickThemeToggle = useCallback(() => {
    triggerHaptic(8);
    const next: ThemePreference = isDark ? 'light' : 'dark';
    handleChangeTheme(next);
  }, [isDark, handleChangeTheme]);

  const handleSelectDay = useCallback((index: number) => {
    triggerHaptic(8);
    setActiveDay(index);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const updateWorkout = useCallback((updater: (prev: WorkoutState) => WorkoutState) => {
    setWorkout((prev) => {
      const next = updater(prev);
      saveWorkoutState(next);
      return next;
    });
  }, []);

  const handleToggleSet = useCallback(
    (exerciseKey: string, setIndex: number) => {
      const storageKey = ck(currentWeek, exerciseKey);
      const prevArr = workout.c[storageKey] || [];
      const nextVal = !prevArr[setIndex];

      let completedNow = false;
      if (nextVal && activeDay < DAYS.length) {
        const plan = DAYS[activeDay];
        let tot = 0;
        let done = 0;
        plan.e.forEach((ex, idx) => {
          const k = ck(currentWeek, `${activeDay}-${idx}`);
          const a = k === storageKey ? [...prevArr] : workout.c[k] || [];
          if (k === storageKey) a[setIndex] = true;
          for (let s = 0; s < ex[1]; s++) {
            tot++;
            if (a[s]) done++;
          }
        });
        if (tot > 0 && done === tot) {
          completedNow = true;
        }
      }

      updateWorkout((prev) => {
        const currentArr = prev.c[storageKey] ? [...prev.c[storageKey]] : [];
        currentArr[setIndex] = !currentArr[setIndex];
        return {
          ...prev,
          c: {
            ...prev.c,
            [storageKey]: currentArr,
          },
        };
      });

      if (completedNow) {
        triggerHaptic([14, 45, 20]);
        showToast('Workout complete');
      } else {
        triggerHaptic(14);
      }
    },
    [activeDay, currentWeek, showToast, updateWorkout, workout.c]
  );

  const handleToggleStretch = useCallback(
    (stretchKey: string) => {
      triggerHaptic(12);
      const storageKey = ck(currentWeek, stretchKey);
      updateWorkout((prev) => {
        const currentArr = prev.c[storageKey] ? [...prev.c[storageKey]] : [];
        currentArr[0] = !currentArr[0];
        return {
          ...prev,
          c: {
            ...prev.c,
            [storageKey]: currentArr,
          },
        };
      });
    },
    [currentWeek, updateWorkout]
  );

  const handleWeightChange = useCallback(
    (exerciseKey: string, value: string) => {
      updateWorkout((prev) => ({
        ...prev,
        h: {
          ...prev.h,
          [exerciseKey]: {
            ...(prev.h[exerciseKey] || {}),
            [currentWeek]: value,
          },
        },
      }));
    },
    [currentWeek, updateWorkout]
  );

  const handleUseSameWeight = useCallback(
    (exerciseKey: string, weight: string) => {
      triggerHaptic(10);
      handleWeightChange(exerciseKey, weight);
      showToast(`Set to ${weight} kg`);
    },
    [handleWeightChange, showToast]
  );

  const handleResetDay = useCallback(() => {
    if (activeDay >= DAYS.length) return;
    triggerHaptic(16);
    const snapshot: WorkoutState = {
      c: { ...workout.c },
      h: { ...workout.h },
      v: 2,
    };

    updateWorkout((prev) => {
      const nextC = { ...prev.c };
      DAYS[activeDay].e.forEach((_, idx) => {
        delete nextC[ck(currentWeek, `${activeDay}-${idx}`)];
      });
      if (activeDay === 5) {
        STR.forEach((_, idx) => {
          delete nextC[ck(currentWeek, `6-${idx}`)];
        });
      }
      return { ...prev, c: nextC };
    });

    showToast(`Cleared sets for ${DAYS[activeDay].n}`, snapshot);
  }, [activeDay, currentWeek, showToast, updateWorkout, workout]);

  const handleUndoReset = useCallback(() => {
    if (!toast?.undoSnapshot) return;
    const restored = toast.undoSnapshot;
    saveWorkoutState(restored);
    setWorkout(restored);
    setToast(null);
    triggerHaptic(10);
  }, [toast]);

  const handleInstallApp = useCallback(async () => {
    const result = await promptInstall();
    if (result === 'accepted') {
      showToast('Akhada installed');
    }
  }, [promptInstall, showToast]);

  const handleExportBackup = useCallback(async () => {
    try {
      const mode = await exportWorkoutBackup(workout);
      showToast(mode === 'shared' ? 'Backup ready to share' : 'Backup downloaded');
    } catch {
      showToast('Could not export backup');
    }
  }, [workout, showToast]);

  const handleImportBackupFile = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const parsed: unknown = JSON.parse(text);
        const normalized = normalizeWorkoutState(parsed, currentWeek);
        if (!normalized) {
          showToast('Invalid backup file');
          return;
        }
        saveWorkoutState(normalized);
        setWorkout(normalized);
        setSettingsOpen(false);
        triggerHaptic(15);
        showToast('Backup restored');
      } catch {
        showToast('Invalid backup file');
      }
    },
    [currentWeek, showToast]
  );

  // Compute day completion metrics identically to the original app
  const dayPlan = activeDay < DAYS.length ? DAYS[activeDay] : null;
  const { totalSets, doneSets, percent, isWorkoutComplete } = useMemo(() => {
    if (!dayPlan) {
      return { totalSets: 0, doneSets: 0, percent: 0, isWorkoutComplete: false };
    }
    let tot = 0;
    let done = 0;
    dayPlan.e.forEach((ex, idx) => {
      const k = `${activeDay}-${idx}`;
      const arr = workout.c[ck(currentWeek, k)] || [];
      for (let s = 0; s < ex[1]; s++) {
        tot++;
        if (arr[s]) done++;
      }
    });
    const pct = tot ? Math.round((done / tot) * 100) : 0;
    return {
      totalSets: tot,
      doneSets: done,
      percent: pct,
      isWorkoutComplete: tot > 0 && done === tot,
    };
  }, [dayPlan, activeDay, workout.c, currentWeek]);

  const showInstallBanner =
    !isInstalled && !installDismissed && (canPromptInstall || readyForFallbackHelp);

  return (
    <div className="akhada-shell">
      {/* Matte black Stealth Gym ambient glow & ultra-subtle film grain */}
      <div className="akhada-ambient-glow" aria-hidden="true" />
      <div className="akhada-grain" aria-hidden="true" />

      {/* First-open splash screen (under 1.2s, tap to skip) */}
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}

      {/* Fixed translucent Top Bar */}
      <header className="akhada-topbar relative z-20 shrink-0">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <AkhadaLogo size={34} className="shrink-0" />
            <span className="font-display text-[26px] font-bold uppercase leading-none tracking-[0.06em] text-[var(--ink)]">
              Akhada
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleQuickThemeToggle}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--input-bg)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-transform active:scale-95"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[#FBBC05]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#4285F4]" aria-hidden="true" />
              )}
              <span>Theme</span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Open settings"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--input-bg)] text-[var(--ink)] transition-transform active:scale-95"
            >
              <Settings className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Scrollable Content Area */}
      <main ref={scrollRef} className="akhada-scroll relative z-10">
        <div
          className="mx-auto w-full max-w-5xl px-4 pt-4 sm:px-6 sm:pt-6"
          style={{ paddingBottom: 'calc(96px + env(safe-area-inset-bottom, 0px))' }}
        >
          {/* Dismissible Install Card (feature-detected, never shown when installed) */}
          {showInstallBanner && (
            <div className="stealth-card mb-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `rgba(${dayAccent.rgb}, 0.16)`,
                    color: isDark ? dayAccent.hex : dayAccent.lightTextHex,
                  }}
                >
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[var(--ink)]">Install Akhada</div>
                  <p className="truncate text-xs text-[var(--ink-muted)]">
                    Works offline like a native app
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {canPromptInstall ? (
                  <button
                    type="button"
                    onClick={handleInstallApp}
                    className="min-h-[44px] rounded-full px-3.5 text-xs font-semibold transition-transform active:scale-95"
                    style={{
                      backgroundColor: dayAccent.hex,
                      color: dayAccent.inkHex,
                    }}
                  >
                    Install app
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setInstallHelpOpen(true)}
                    className="min-h-[44px] rounded-full border border-[var(--card-border)] bg-[var(--input-bg)] px-3.5 text-xs font-semibold text-[var(--ink)] transition-transform active:scale-95"
                  >
                    How to install
                  </button>
                )}
                <button
                  type="button"
                  onClick={dismissInstallCard}
                  aria-label="Dismiss install card"
                  className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Sunday Rest View vs Training Day View */}
          {activeDay === 6 || !dayPlan ? (
            <div className="space-y-4">
              <RestDayCard />
            </div>
          ) : (
            <div className="space-y-4">
              {/* Day Hero Header with Circular Progress Ring */}
              <section className="stealth-card rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      <span>{dayPlan.d}</span>
                      <span aria-hidden="true">·</span>
                      <span>Lean Strength PPL</span>
                    </div>
                    <h1 className="font-display mt-1 text-4xl font-bold uppercase leading-[0.98] tracking-wide text-[var(--ink)] sm:text-5xl">
                      {dayPlan.n}
                    </h1>
                    <p className="mt-1.5 text-[15px] text-[var(--ink-muted)]">{dayPlan.f}</p>
                    {isWorkoutComplete && (
                      <p
                        className="mt-2.5 text-sm font-bold tracking-wide"
                        style={{ color: isDark ? dayAccent.hex : dayAccent.lightTextHex }}
                      >
                        Workout complete
                      </p>
                    )}
                  </div>

                  <ProgressRing
                    percent={percent}
                    done={doneSets}
                    total={totalSets}
                    accentHex={dayAccent.hex}
                    accentTextHex={dayAccent.lightTextHex}
                    isDark={isDark}
                  />
                </div>
              </section>

              {/* Warm-up Accordion */}
              <CollapsibleCard
                title="Warm-up, 4 minutes"
                items={dayPlan.w}
                accentHex={isDark ? dayAccent.hex : dayAccent.lightTextHex}
              />

              {/* Exercises Grid */}
              <section
                aria-label={`${dayPlan.n} exercises`}
                className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4"
              >
                {dayPlan.e.map((exercise, idx) => {
                  const key = `${activeDay}-${idx}`;
                  const completedSets = workout.c[ck(currentWeek, key)] || [];
                  const currentWeight = getCurrentWeight(workout, currentWeek, key);
                  const lastWeight = getLastWeight(workout, currentWeek, key);
                  return (
                    <ExerciseCard
                      key={key}
                      exercise={exercise}
                      exerciseKey={key}
                      completedSets={completedSets}
                      currentWeight={currentWeight}
                      lastWeight={lastWeight}
                      dayAccent={dayAccent}
                      isDark={isDark}
                      onToggleSet={handleToggleSet}
                      onWeightChange={handleWeightChange}
                      onUseSameWeight={handleUseSameWeight}
                    />
                  );
                })}
              </section>

              {/* Saturday 10-minute Stretch Section */}
              {activeDay === 5 && (
                <section className="pt-3" aria-label="10-minute stretch">
                  <div className="mb-3 px-1">
                    <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-[var(--ink)]">
                      10-minute stretch
                    </h2>
                    <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                      Do this at the end of Legs B, once a week.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
                    {STR.map((stretch, idx) => {
                      const k = `6-${idx}`;
                      const done = Boolean(workout.c[ck(currentWeek, k)]?.[0]);
                      return (
                        <StretchCard
                          key={k}
                          stretch={stretch}
                          stretchKey={k}
                          done={done}
                          isDark={isDark}
                          onToggle={handleToggleStretch}
                        />
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Reset Day Action */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleResetDay}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl border border-[var(--card-border)] bg-[var(--input-bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] active:scale-[0.99]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Clear sets for this day</span>
                </button>
              </div>
            </div>
          )}

          {/* Program Notes & Collapsible Guides */}
          <div className="mt-6 space-y-3">
            <CollapsibleCard title="How to train" items={HOW_TO_TRAIN_NOTES} />
            <CollapsibleCard title="Ripped, not bulky" items={RIPPED_NOT_BULKY_NOTES} />
            <p className="px-1 pt-2 text-[13px] leading-relaxed text-[var(--ink-muted)]">
              {PROGRAM_SUBTITLE}
            </p>
          </div>
        </div>
      </main>

      {/* Non-blocking Toast Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed left-4 right-4 z-40 flex justify-center"
          style={{
            bottom: 'calc(76px + env(safe-area-inset-bottom, 0px))',
          }}
        >
          <div
            className="stealth-card pointer-events-auto flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--ink)] shadow-xl"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            <span>{toast.message}</span>
            {toast.undoSnapshot && (
              <button
                type="button"
                onClick={handleUndoReset}
                className="min-h-[44px] rounded-full px-3 text-xs font-bold uppercase tracking-wide"
                style={{ color: isDark ? dayAccent.hex : dayAccent.lightTextHex }}
              >
                Undo
              </button>
            )}
          </div>
        </div>
      )}

      {/* Floating Bottom Day Dock */}
      <BottomDock
        activeDay={activeDay}
        todayIndex={todayIndex}
        isDark={isDark}
        onSelectDay={handleSelectDay}
      />

      {/* Settings Sheet */}
      <SettingsSheet
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        themePref={themePref}
        onChangeTheme={handleChangeTheme}
        isInstalled={isInstalled}
        canPromptInstall={canPromptInstall}
        onInstallApp={handleInstallApp}
        onOpenInstallHelp={() => setInstallHelpOpen(true)}
        onExportBackup={handleExportBackup}
        onImportBackupFile={handleImportBackupFile}
      />

      {/* Cross-platform Manual Install Help Sheet */}
      <InstallHelpSheet
        open={installHelpOpen}
        onClose={() => {
          dismissInstallCard();
          setInstallHelpOpen(false);
        }}
      />
    </div>
  );
}
