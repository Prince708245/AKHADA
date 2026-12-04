import React, { useEffect, useState } from 'react';
import { AkhadaLogo } from './AkhadaLogo';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const quickTimer = window.setTimeout(onFinish, 250);
      return () => window.clearTimeout(quickTimer);
    }

    const fadeTimer = window.setTimeout(() => setFading(true), 820);
    const doneTimer = window.setTimeout(onFinish, 1080);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip intro"
      onClick={onFinish}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          onFinish();
        }
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07080B] text-[#F2F4F8] cursor-pointer transition-opacity duration-250 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="animate-splash-rise flex flex-col items-center gap-4 px-6 text-center">
        <div className="relative">
          <div
            className="absolute -inset-6 rounded-full opacity-30 blur-2xl"
            style={{
              background:
                'conic-gradient(from 45deg, #4285F4, #EA4335, #FBBC05, #34A853, #4285F4)',
            }}
          />
          <AkhadaLogo size={88} className="relative drop-shadow-2xl" />
        </div>
        <div className="space-y-1">
          <div className="font-display text-5xl font-bold uppercase tracking-[0.14em] text-white">
            AKHADA
          </div>
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-[#8F99AD]">
            Lean Strength PPL
          </p>
        </div>
      </div>
    </div>
  );
};
