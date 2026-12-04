export const STORAGE_KEY = 'ppl-lean-v1';

export interface WorkoutState {
  c: Record<string, boolean[]>;
  h: Record<string, Record<string, string>>;
  v: 2;
}

export function createEmptyState(): WorkoutState {
  return { c: {}, h: {}, v: 2 };
}

/**
 * Exact Monday-anchored ISO week identifier from the original Lean Strength PPL app.
 */
export function wkId(date: Date = new Date()): string {
  const d = new Date(date.getTime());
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return (
    d.getFullYear() +
    '-' +
    ('0' + (d.getMonth() + 1)).slice(-2) +
    '-' +
    ('0' + d.getDate()).slice(-2)
  );
}

export function getTodayDayIndex(date: Date = new Date()): number {
  const g = date.getDay();
  return g === 0 ? 6 : g - 1;
}

export function ck(wk: string, key: string): string {
  return `${wk}|${key}`;
}

export function getCurrentWeight(state: WorkoutState, wk: string, key: string): string {
  return (state.h[key] && state.h[key][wk]) || '';
}

export function getLastWeight(
  state: WorkoutState,
  wk: string,
  key: string
): { w: string; b: number } {
  const h = state.h[key] || {};
  const ks = Object.keys(h)
    .filter((w) => w < wk && h[w] !== '')
    .sort();
  let b = 0;
  Object.keys(h).forEach((w) => {
    const n = parseFloat(h[w]);
    if (!Number.isNaN(n) && n > b) b = n;
  });
  return { w: ks.length ? h[ks[ks.length - 1]] : '', b };
}

/**
 * Normalizes and migrates v1 or v2 payloads identically to the original load() function.
 */
export function normalizeWorkoutState(raw: unknown, wk: string): WorkoutState | null {
  if (!raw || typeof raw !== 'object') return null;
  const o = raw as {
    c?: Record<string, boolean[]>;
    h?: Record<string, Record<string, string>>;
    w?: Record<string, string>;
    v?: number;
  };
  if (!o.c || typeof o.c !== 'object' || Array.isArray(o.c)) return null;

  if (o.v === 2 && o.h && typeof o.h === 'object' && !Array.isArray(o.h)) {
    return {
      c: { ...o.c },
      h: { ...o.h },
      v: 2,
    };
  }

  // Legacy v1 migration
  const migrated: WorkoutState = { c: {}, h: {}, v: 2 };
  const legacyWeights = o.w && typeof o.w === 'object' ? o.w : {};
  Object.keys(legacyWeights).forEach((k) => {
    if (legacyWeights[k] !== '') {
      migrated.h[k] = { [wk]: String(legacyWeights[k]) };
    }
  });
  return migrated;
}

export function loadWorkoutState(wk: string): WorkoutState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed: unknown = JSON.parse(raw);
    return normalizeWorkoutState(parsed, wk) ?? createEmptyState();
  } catch {
    return createEmptyState();
  }
}

export function saveWorkoutState(state: WorkoutState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors silently
  }
}

export async function exportWorkoutBackup(state: WorkoutState): Promise<'shared' | 'downloaded'> {
  const payload = JSON.stringify(state, null, 2);
  const today = new Date().toISOString().slice(0, 10);
  const filename = `akhada-backup-${today}.json`;

  // Prefer Web Share API with a file when supported (iOS & Android native share sheet)
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof File !== 'undefined'
  ) {
    try {
      const file = new File([payload], filename, { type: 'application/json' });
      const canShareFiles =
        typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] });
      if (canShareFiles) {
        await navigator.share({
          title: 'Akhada Workout Backup',
          files: [file],
        });
        return 'shared';
      }
    } catch (err) {
      // If user explicitly cancelled the share sheet, treat gracefully without double-downloading
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'shared';
      }
      // Fall through to standard file download on share error
    }
  }

  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return 'downloaded';
}
