import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface CollapsibleCardProps {
  title: string;
  items: readonly string[];
  accentHex?: string;
}

export const CollapsibleCard: React.FC<CollapsibleCardProps> = ({ title, items, accentHex }) => {
  const [open, setOpen] = useState(false);

  return (
    <section className="stealth-card rounded-3xl">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-3xl px-5 py-3.5 text-left"
      >
        <span className="text-[15.5px] font-semibold text-[var(--ink)]">{title}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-250 ${
            open ? 'rotate-180' : ''
          }`}
          style={open && accentHex ? { color: accentHex } : undefined}
          aria-hidden="true"
        />
      </button>
      <div className="accordion-panel" data-open={open}>
        <div>
          <ul className="space-y-2 border-t border-[var(--card-border)] px-5 pb-4 pt-3 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-muted)]/60"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
