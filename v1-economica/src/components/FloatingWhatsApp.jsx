import React from 'react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${STORE_CONFIG.FLOATING_LINE_1} ${STORE_CONFIG.FLOATING_LINE_2} - Abrir WhatsApp`}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#24B858] px-4 py-2.5 text-white shadow-md transition-[background-color,transform] duration-200 hover:bg-[#1D9E4A] hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
      >
        <WhatsAppIcon className="w-6 h-6 shrink-0" />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-bold">{STORE_CONFIG.FLOATING_LINE_1}</span>
          <span className="text-xs font-extrabold">{STORE_CONFIG.FLOATING_LINE_2}</span>
        </span>
      </a>
    </div>
  );
}
