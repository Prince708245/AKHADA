import React, { useEffect, useRef } from 'react';
import { Download, HelpCircle, Smartphone, Upload, X } from 'lucide-react';
import { ThemePreference } from '../lib/nativeFeel';

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
  themePref: ThemePreference;
  onChangeTheme: (pref: ThemePreference) => void;
  isInstalled: boolean;
  canPromptInstall: boolean;
  onInstallApp: () => void;
  onOpenInstallHelp: () => void;
  onExportBackup: () => void;
  onImportBackupFile: (file: File) => void;
}

export const SettingsSheet: React.FC<SettingsSheetProps> = ({
  open,
  onClose,
  themePref,
  onChangeTheme,
  isInstalled,
  canPromptInstall,
  onInstallApp,
  onOpenInstallHelp,
  onExportBackup,
  onImportBackupFile,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const themeOptions: { value: ThemePreference; label: string }[] = [
    { value: 'dark', label: 'Dark' },
    { value: 'light', label: 'Light' },
    { value: 'auto', label: 'Auto' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="stealth-card animate-sheet-up w-full max-w-md rounded-3xl p-5 sm:p-6"
        style={{
          marginBottom: 'env(safe-area-inset-bottom, 0px)',
          backgroundColor: 'var(--bg-elevated)',
        }}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--ink-muted)]/30 sm:hidden" />

        <div className="flex items-center justify-between gap-3">
          <h2
            id="settings-sheet-title"
            className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink)]"
          >
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--card-border)] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Theme mode */}
        <div className="mt-5">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Theme
          </div>
          <div
            role="radiogroup"
            aria-label="Theme preference"
            className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[var(--card-border)] bg-[var(--input-bg)] p-1"
          >
            {themeOptions.map((opt) => {
              const active = themePref === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChangeTheme(opt.value)}
                  className="min-h-[44px] rounded-xl text-sm font-semibold transition-colors"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--day-accent)',
                          color: 'var(--day-accent-ink)',
                        }
                      : {
                          color: 'var(--ink-muted)',
                        }
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* App install option (hidden when already installed standalone) */}
        {!isInstalled && (
          <div className="mt-5">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              App
            </div>
            {canPromptInstall ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInstallApp();
                }}
                className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl bg-[var(--day-accent)] px-4 py-3 text-[15px] font-semibold transition-transform active:scale-[0.98]"
                style={{ color: 'var(--day-accent-ink)' }}
              >
                <span className="flex items-center gap-3">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                  <span>Install app</span>
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInstallHelp();
                }}
                className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--input-bg)] px-4 py-3 text-[15px] font-medium text-[var(--ink)] transition-colors"
              >
                <span className="flex items-center gap-3">
                  <HelpCircle className="h-5 w-5 text-[var(--ink-muted)]" aria-hidden="true" />
                  <span>How to install</span>
                </span>
              </button>
            )}
          </div>
        )}

        {/* Data backup */}
        <div className="mt-5">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Backup
          </div>
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onExportBackup}
              className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--input-bg)] px-4 py-3 text-[15px] font-medium text-[var(--ink)] transition-transform active:scale-[0.99]"
            >
              <span className="flex items-center gap-3">
                <Download className="h-5 w-5 text-[var(--ink-muted)]" aria-hidden="true" />
                <span>Export backup</span>
              </span>
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">JSON</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--input-bg)] px-4 py-3 text-[15px] font-medium text-[var(--ink)] transition-transform active:scale-[0.99]"
            >
              <span className="flex items-center gap-3">
                <Upload className="h-5 w-5 text-[var(--ink-muted)]" aria-hidden="true" />
                <span>Import backup</span>
              </span>
              <span className="font-mono-num text-xs text-[var(--ink-muted)]">Restore</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  onImportBackupFile(file);
                }
                e.target.value = '';
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
