import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { AkhadaLogo } from './AkhadaLogo';

interface InstallHelpSheetProps {
  open: boolean;
  onClose: () => void;
}

export const InstallHelpSheet: React.FC<InstallHelpSheetProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-help-title"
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
          <div className="flex items-center gap-3">
            <AkhadaLogo size={38} />
            <div>
              <h2
                id="install-help-title"
                className="font-display text-2xl font-bold uppercase tracking-wide text-[var(--ink)]"
              >
                How to install
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">Add Akhada to your home screen</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install guide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--card-border)] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink)]">
          Open your browser’s <strong>Share</strong> or <strong>Menu</strong> button, then choose{' '}
          <strong>Add to Home Screen</strong> (or <strong>Install app</strong>).
        </p>

        {/* Visual icon cues: Share icon & Three-dots Menu icon */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--input-bg)] p-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4285F4]/15 text-[#4285F4]">
              {/* Share icon (box with upward arrow) */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12" />
                <path d="M7.5 7.5 12 3l4.5 4.5" />
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--ink)]">Share button</div>
              <div className="text-[11px] text-[var(--ink-muted)]">Add to Home Screen</div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[var(--card-border)] bg-[var(--input-bg)] p-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#34A853]/15 text-[#34A853]">
              {/* Three-dots Menu icon */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="12" cy="5" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="12" cy="19" r="2" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--ink)]">Menu button</div>
              <div className="text-[11px] text-[var(--ink-muted)]">Install app</div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[var(--day-accent)] px-4 py-3 text-[15px] font-semibold transition-transform active:scale-[0.98]"
          style={{ color: 'var(--day-accent-ink)' }}
        >
          Got it
        </button>
      </div>
    </div>
  );
};
