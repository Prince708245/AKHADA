export type ThemePreference = 'dark' | 'light' | 'auto';

const THEME_PREF_KEY = 'akhada-theme-pref';

export function getStoredThemePreference(): ThemePreference {
  try {
    const v = localStorage.getItem(THEME_PREF_KEY);
    if (v === 'dark' || v === 'light' || v === 'auto') return v;
  } catch {
    // ignore
  }
  return 'dark';
}

export function saveThemePreference(pref: ThemePreference): void {
  try {
    localStorage.setItem(THEME_PREF_KEY, pref);
  } catch {
    // ignore
  }
}

export function resolveIsDark(pref: ThemePreference): boolean {
  if (pref === 'dark') return true;
  if (pref === 'light') return false;
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return true;
}

export function applyDocumentTheme(isDark: boolean): void {
  const root = document.documentElement;
  root.classList.toggle('dark', isDark);
  root.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', isDark ? '#07080B' : '#F3F5F8');
  }
}

/**
 * Triggers short tactile haptic feedback where supported (silently no-ops on iOS/desktop).
 */
export function triggerHaptic(pattern: number | number[] = 12): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Skip silently where unsupported
    }
  }
}

/**
 * Blocks pinch-zoom across iOS Safari (gesture* events) and touch browsers (multi-touch touchmove).
 * Returns a cleanup function.
 */
export function installZoomGuards(): () => void {
  const preventGesture = (e: Event) => {
    e.preventDefault();
  };

  const preventPinchTouchMove = (e: TouchEvent) => {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  };

  const opts: AddEventListenerOptions = { passive: false };
  document.addEventListener('gesturestart', preventGesture, opts);
  document.addEventListener('gesturechange', preventGesture, opts);
  document.addEventListener('gestureend', preventGesture, opts);
  document.addEventListener('touchmove', preventPinchTouchMove, opts);

  return () => {
    document.removeEventListener('gesturestart', preventGesture);
    document.removeEventListener('gesturechange', preventGesture);
    document.removeEventListener('gestureend', preventGesture);
    document.removeEventListener('touchmove', preventPinchTouchMove);
  };
}
