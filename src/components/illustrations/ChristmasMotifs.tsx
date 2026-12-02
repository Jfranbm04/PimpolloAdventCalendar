import type { SVGProps } from 'react';

export function HollyBranchSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 60" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 44C32 36 56 26 104 16"
        stroke="#D4A84B"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M28 38C22 25 32 14 46 18C41 29 38 35 28 38Z"
        fill="#28513C"
        stroke="#D4A84B"
        strokeWidth="1.2"
      />
      <path
        d="M52 29C48 16 60 8 72 14C66 24 62 28 52 29Z"
        fill="#1D3B2C"
        stroke="#D4A84B"
        strokeWidth="1.2"
      />
      <path
        d="M44 34C50 47 64 49 71 39C61 34 54 32 44 34Z"
        fill="#28513C"
        stroke="#D4A84B"
        strokeWidth="1.2"
      />
      <circle cx="44" cy="30" r="4" fill="#9D2B3E" />
      <circle cx="51" cy="34" r="3.4" fill="#7F1F30" />
      <circle cx="48" cy="25" r="3" fill="#B5384D" />
    </svg>
  );
}

export function WaxSealSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path
        d="M32 6C38 6 41 10 46 11C51 12 55 17 55 23C55 28 59 31 58 37C57 43 52 46 49 51C46 56 39 58 32 57C25 58 18 56 15 51C12 46 7 43 6 37C5 31 9 28 9 23C9 17 13 12 18 11C23 10 26 6 32 6Z"
        fill="#7F1F30"
        stroke="#D4A84B"
        strokeWidth="1.5"
      />
      <circle cx="32" cy="32" r="17" stroke="#EDD082" strokeWidth="1.2" strokeDasharray="3 3" />
      <path
        d="M32 41.5C32 41.5 22 35.2 22 28.4C22 25.1 24.6 22.5 27.8 22.5C29.7 22.5 31.3 23.5 32 25C32.7 23.5 34.3 22.5 36.2 22.5C39.4 22.5 42 25.1 42 28.4C42 35.2 32 41.5 32 41.5Z"
        fill="#FAF4E6"
      />
    </svg>
  );
}

export function StarBurstSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20 3L23.2 15.1L35 20L23.2 24.9L20 37L16.8 24.9L5 20L16.8 15.1L20 3Z"
        fill="#DFB456"
      />
    </svg>
  );
}

export function LockedChestSvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 100" fill="none" aria-hidden="true" {...props}>
      <rect x="18" y="38" width="84" height="48" rx="10" fill="#1D3B2C" stroke="#D4A84B" strokeWidth="2.2" />
      <path
        d="M18 48C18 32 32 22 60 22C88 22 102 32 102 48H18Z"
        fill="#7F1F30"
        stroke="#D4A84B"
        strokeWidth="2.2"
      />
      <path d="M18 52H102" stroke="#D4A84B" strokeWidth="2" />
      <rect x="50" y="44" width="20" height="22" rx="5" fill="#DFB456" />
      <circle cx="60" cy="53" r="3" fill="#142B20" />
      <path d="M60 55V61" stroke="#142B20" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M46 22C46 14 52 10 60 10C68 10 74 14 74 22"
        stroke="#EDD082"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
    </svg>
  );
}
