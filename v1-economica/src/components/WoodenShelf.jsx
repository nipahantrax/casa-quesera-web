import React, { useId } from 'react';

export function SlatePriceTag({ currency, price, prefix = 'Desde' }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-[4px] bg-[#2D2E30] border border-[#685D51] px-2.5 py-1 shadow-md">
      {prefix && (
        <span className="text-[10px] font-semibold uppercase tracking-wide text-[#F7B538]">
          {prefix}
        </span>
      )}
      <span className="text-xs sm:text-sm font-bold tracking-tight text-[#FFFDF7] tabular-nums whitespace-nowrap">
        {currency} {price}
      </span>
    </div>
  );
}

export function BestSellerBadge({ text = 'EL MÁS VENDIDO' }) {
  const gradId = useId();
  return (
    <div
      className="relative inline-flex items-center justify-center w-16 h-16 sm:w-[74px] sm:h-[74px] select-none"
      aria-label={text}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF5BE" />
            <stop offset="45%" stopColor="#F5C451" />
            <stop offset="100%" stopColor="#C48821" />
          </radialGradient>
        </defs>
        <path
          fill={`url(#${gradId})`}
          stroke="#9E6812"
          strokeWidth="1.5"
          d="M50 3 L57 11 L67 6 L71 16 L82 14 L82 25 L93 27 L89 37 L98 43 L91 52 L97 61 L87 67 L90 78 L79 80 L78 91 L67 89 L62 98 L53 92 L45 98 L39 89 L28 92 L26 81 L15 80 L17 69 L7 64 L13 55 L6 46 L14 39 L10 29 L20 26 L20 15 L31 16 L35 6 L44 11 Z"
        />
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="none"
          stroke="#7A4C0B"
          strokeWidth="1.1"
          strokeDasharray="2.5 2"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center px-2 text-center text-[9px] sm:text-[10px] font-extrabold leading-[1.08] tracking-tight text-[#43240A] uppercase">
        {text}
      </span>
    </div>
  );
}

function WoodBracket() {
  const gradId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 38 64"
      className="w-7 sm:w-8 h-12 sm:h-14"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#947F68" />
          <stop offset="50%" stopColor="#5F4C3C" />
          <stop offset="100%" stopColor="#3B2E22" />
        </linearGradient>
      </defs>
      <path
        d="M2 0 H36 V10 H14 C12 22 10 42 10 62 H2 Z"
        fill={`url(#${gradId})`}
      />
      <circle cx="6" cy="48" r="2" fill="#2A1F17" />
      <circle cx="24" cy="5" r="2" fill="#2A1F17" />
    </svg>
  );
}

export function WoodenShelfPlank({ anchorName }) {
  return (
    <div data-cheese-anchor={anchorName} className="relative z-10 w-full">
      <div className="h-3 sm:h-4 w-full wood-plank-top rounded-t-[2px]" />
      <div className="h-5 sm:h-6 w-full wood-plank-front shelf-shadow border-t border-[#D8B282]/35 rounded-b-[3px]" />

      <div className="pointer-events-none flex justify-between px-4 sm:px-8 -mt-0.5">
        <WoodBracket />
        <div className="scale-x-[-1]">
          <WoodBracket />
        </div>
      </div>
    </div>
  );
}
