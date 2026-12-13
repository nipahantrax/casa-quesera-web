import React, { useEffect, useRef } from 'react';
import {
  Milk,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Utensils,
} from 'lucide-react';
import { NAV_ZONES, STORE_CONFIG } from '../config/storeConfig';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SafeImage } from './SafeImage';

const ZONE_ICONS = {
  cheese: Utensils,
  milk: Milk,
  cup: Sparkles,
  jar: ShoppingBag,
  cart: ShoppingCart,
};

export function TopMarketNav({ activeZone, onSelectZone, onOpenCheckout, cartCount }) {
  const pillRefs = useRef({});

  // Centra suavemente la píldora activa en carrusel horizontal móvil sin cortarla por la mitad
  useEffect(() => {
    const el = pillRefs.current[activeZone];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeZone]);

  return (
    <header className="pointer-events-none fixed top-2 sm:top-3.5 left-0 right-0 z-40 px-2 sm:px-4 md:px-5 pt-[env(safe-area-inset-top,0px)]">
      <nav
        aria-label="Navegación del Supermercado Virtual"
        className="pointer-events-auto mx-auto max-w-6xl glass-pill rounded-full px-1.5 py-1 sm:px-2.5 sm:py-1.5 flex items-center justify-between gap-1 sm:gap-2"
      >
        {/* Logo oficial (clic vuelve a vista panorámica) */}
        <button
          type="button"
          onClick={() => onSelectZone('overview')}
          title="Volver a la vista general de Casa Quesera"
          className="flex items-center gap-2 shrink-0 rounded-full transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A236] cursor-pointer"
        >
          <SafeImage
            src={STORE_CONFIG.LOGO_URL}
            fallbackSrc="/images/logo-casa-quesera.jpg"
            alt={STORE_CONFIG.BUSINESS_NAME}
            className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full object-cover border border-[#8D4B20]/25"
          />
          <span className="hidden xl:inline font-display-serif text-base font-bold text-[#3B1E0E] whitespace-nowrap pr-1">
            {STORE_CONFIG.BUSINESS_NAME}
          </span>
        </button>

        {/* Píldoras interactivas responsivas con desplazamiento automático al ítem activo */}
        <div className="no-scrollbar flex-1 min-w-0 flex items-center justify-start lg:justify-center gap-1 sm:gap-1.5 overflow-x-auto py-0.5 px-1 snap-x">
          {activeZone !== 'overview' && (
            <button
              type="button"
              onClick={() => onSelectZone('overview')}
              className="lg:hidden inline-flex items-center gap-1 rounded-full bg-[#FAF0DC] border border-[#8D4B20]/20 px-2.5 py-1.5 text-[11px] font-bold text-[#3B1E0E] shrink-0 snap-center cursor-pointer"
            >
              <Store className="w-3.5 h-3.5" />
              <span>360°</span>
            </button>
          )}

          {NAV_ZONES.map((zone) => {
            const Icon = ZONE_ICONS[zone.icon] || Sparkles;
            const isActive = activeZone === zone.id;

            return (
              <button
                key={zone.id}
                ref={(el) => {
                  pillRefs.current[zone.id] = el;
                }}
                type="button"
                onClick={() => onSelectZone(zone.id)}
                className={`inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2.5 sm:px-3 lg:px-3.5 py-1.5 text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 snap-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1E0E] ${
                  isActive
                    ? 'bg-[#3B1E0E] text-[#FFFDF7]'
                    : 'bg-[#FAF0DC]/85 text-[#3B1E0E] hover:bg-[#FAF0DC] hover:text-[#8D4B20] border border-[#8D4B20]/12'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#F7B538]' : 'text-[#8D4B20]'}`} />
                <span>{zone.label}</span>
              </button>
            );
          })}
        </div>

        {/* Enlace a la Versión 1 (catálogo clásico) */}
        <a
          href="/v1/"
          title="Ver la versión clásica (V1) de Casa Quesera"
          className="inline-flex items-center gap-1 rounded-full bg-[#3B1E0E] hover:bg-[#5C2E0E] border border-[#F7B538]/60 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-extrabold text-[#F7B538] whitespace-nowrap shrink-0 transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7B538]"
        >
          <span>V1</span>
          <span className="hidden xl:inline text-[#FFFDF7]/85 font-bold">Clásica</span>
        </a>

        {/* Botón directo de pedido / WhatsApp */}
        <button
          type="button"
          onClick={onOpenCheckout}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] border border-[#199E4B] px-2.5 sm:px-3.5 lg:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-extrabold text-[#082613] whitespace-nowrap shrink-0 transition-colors duration-200 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1E0E]"
        >
          <span className="hidden lg:inline">
            {cartCount > 0 ? `Pedir (${cartCount})` : 'Pedir por WhatsApp'}
          </span>
          <span className="lg:hidden">{cartCount > 0 ? `(${cartCount})` : 'Pedir'}</span>
          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        </button>
      </nav>
    </header>
  );
}
