import React from 'react';
import { REST_MESSAGE } from '../data/workoutData';

export const RestDayCard: React.FC = () => (
  <section className="stealth-card mx-auto max-w-xl rounded-3xl px-6 py-10 text-center sm:px-10 sm:py-12">
    <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--input-bg)]">
      {/* Calm crescent moon and botanical leaf line-art */}
      <svg
        width="58"
        height="58"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="text-[var(--ink)]"
      >
        {/* Crescent moon */}
        <path
          d="M39.5 14.5C31.2 15.8 25 23 25 31.6C25 41.2 32.8 49 42.4 49C45.3 49 48.1 48.3 50.5 47C46.8 51.8 41 55 34.4 55C23.1 55 14 45.9 14 34.6C14 23.8 22.3 15 32.9 14.1C35.2 13.9 37.4 14.1 39.5 14.5Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.88"
        />
        {/* Delicate leaf curving beside moon */}
        <path
          d="M36 41C36 31.5 42.5 23.5 52 21C51 31 45.5 39.5 36 41Z"
          stroke="#34A853"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M34 43.5C38 38.5 43.5 31.5 49 25"
          stroke="#34A853"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Quiet stars */}
        <circle cx="47" cy="14" r="1.4" fill="#FBBC05" opacity="0.85" />
        <circle cx="22" cy="13" r="1.1" fill="#4285F4" opacity="0.7" />
      </svg>
    </div>

    <h2 className="font-display text-4xl font-bold uppercase tracking-wide text-[var(--ink)]">
      Total rest
    </h2>
    <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
      {REST_MESSAGE}
    </p>
  </section>
);
