import React from 'react';

interface AkhadaLogoProps {
  size?: number;
  className?: string;
}

export const AkhadaLogo: React.FC<AkhadaLogoProps> = ({ size = 34, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 128 128"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="akhadaTileGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1A1E2B" />
        <stop offset="100%" stopColor="#0E1118" />
      </linearGradient>
      <linearGradient id="akhadaBarGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F2F5FA" />
        <stop offset="100%" stopColor="#98A2B3" />
      </linearGradient>
    </defs>
    <rect
      x="4"
      y="4"
      width="120"
      height="120"
      rx="28"
      fill="url(#akhadaTileGrad)"
      stroke="rgba(255,255,255,0.12)"
      strokeWidth="2"
    />
    {/* Machined steel barbell shaft */}
    <rect x="24" y="59" width="80" height="10" rx="5" fill="url(#akhadaBarGrad)" />
    {/* Inner collars */}
    <rect x="49.5" y="54.5" width="4" height="19" rx="2" fill="#98A2B3" />
    <rect x="74.5" y="54.5" width="4" height="19" rx="2" fill="#98A2B3" />
    {/* Four-colour segmented dumbbell plates */}
    <rect x="20" y="45" width="13.5" height="38" rx="6.75" fill="#4285F4" />
    <rect x="35.5" y="34" width="14.5" height="60" rx="7.25" fill="#EA4335" />
    <rect x="78" y="34" width="14.5" height="60" rx="7.25" fill="#FBBC05" />
    <rect x="94.5" y="45" width="13.5" height="38" rx="6.75" fill="#34A853" />
  </svg>
);
