import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { STORE_CONFIG } from '../config';

export function FloatingWhatsApp({ cartCount = 0, subtotal = 0, onOpenCart }) {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30">
      <button
        type="button"
        onClick={onOpenCart}
        aria-label={`Abrir carrito (${cartCount} productos)`}
        className="inline-flex items-center gap-2.5 rounded-full bg-[#24B858] px-4 py-2.5 text-white shadow-md transition-[background-color,transform] duration-200 hover:bg-[#1D9E4A] hover:scale-[1.03] active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
      >
        <ShoppingBag className="w-5 h-5 shrink-0" />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-bold">
            {cartCount > 0
              ? `${STORE_CONFIG.CURRENCY} ${subtotal} en carrito`
              : STORE_CONFIG.FLOATING_LINE_1}
          </span>
          <span className="text-xs font-extrabold">
            {STORE_CONFIG.FLOATING_LINE_2} ({cartCount})
          </span>
        </span>
      </button>
    </div>
  );
}
