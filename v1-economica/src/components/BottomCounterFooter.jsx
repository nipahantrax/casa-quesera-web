import React from 'react';
import { STORE_CONFIG } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

export function BottomCounterFooter() {
  return (
    <footer id="pedidos" className="relative z-[5] w-full">
      {/* Mesón inferior de madera donde reposa el queso derretido */}
      <div data-cheese-anchor="bottom" className="w-full">
        <div className="h-3 sm:h-4 w-full wood-plank-top" />
        <div className="h-6 sm:h-8 w-full wood-plank-front border-t border-[#D8B282]/35 shadow-inner" />
      </div>

      {/* Franja de pie de página limpia con aire inferior para el botón flotante en móvil */}
      <div className="bg-[#FDFBF6] border-t border-[#D8B982]/60 px-4 pt-4 pb-24 sm:pb-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-xs sm:text-[13px] font-medium text-[#3D2518]">
          <span>{STORE_CONFIG.FOOTER_TEXT_ITEMS[0]}</span>
          <span aria-hidden="true" className="text-[#8D4B20]">•</span>
          <span className="inline-flex items-center gap-1">
            <span>{STORE_CONFIG.FOOTER_TEXT_ITEMS[1]}</span>
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#24B858] inline shrink-0" />
          </span>
          <span aria-hidden="true" className="text-[#8D4B20]">•</span>
          <span>{STORE_CONFIG.FOOTER_TEXT_ITEMS[2]}</span>
          <span aria-hidden="true" className="text-[#8D4B20]">•</span>
          <span>{STORE_CONFIG.FOOTER_TEXT_ITEMS[3]}</span>
        </div>
      </div>
    </footer>
  );
}
