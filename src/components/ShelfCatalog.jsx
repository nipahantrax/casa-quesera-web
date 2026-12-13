import React, { useRef } from 'react';
import {
  SHELF_ONE_ITEMS,
  SHELF_TWO_ITEMS,
  STORE_CONFIG,
  buildWhatsAppUrl,
} from '../config';
import {
  BestSellerBadge,
  SlatePriceTag,
  WoodenShelfPlank,
} from './WoodenShelf';
import { CheeseCascades } from './CheeseCascades';
import { WhatsAppIcon } from './WhatsAppIcon';

function DesktopShelfRow({ items, anchorName, rowId }) {
  return (
    <div id={rowId} className="relative mx-auto max-w-5xl px-4 lg:px-6">
      {/* z-30 para que los productos y las etiquetas de precio queden DELANTE de la repisa (z-10) y cascadas (z-20) */}
      <div className="relative z-30 grid grid-cols-3 gap-6 lg:gap-10 items-end px-4 lg:px-8">
        {items.map((item) => (
          <div
            key={item.id}
            id={
              item.id === 'combo-dulce-cremoso'
                ? 'combos'
                : item.id === 'quesos-artesanales'
                  ? 'nuestros-quesos'
                  : undefined
            }
            className="group relative flex flex-col items-center justify-end"
          >
            {/* Sello dorado EL MÁS VENDIDO */}
            {item.badge && (
              <div className="absolute -top-2 right-2 lg:right-4 z-30 transition-transform duration-300 group-hover:scale-105">
                <BestSellerBadge text={item.badge} />
              </div>
            )}

            {/* Fotografía integrada al fondo crema */}
            <div className="relative flex items-end justify-center h-44 lg:h-52 w-full">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="studio-blend-mask max-h-full w-auto max-w-[92%] object-contain object-bottom -mb-2.5 transition-transform duration-300 ease-out group-hover:-translate-y-1"
              />
            </div>

            {/* Etiqueta pizarra de precio sobre el borde de la repisa */}
            <div className="absolute right-1 lg:right-3 -bottom-5 z-30">
              <SlatePriceTag currency={STORE_CONFIG.CURRENCY} price={item.price} />
            </div>
          </div>
        ))}
      </div>

      {/* Repisa flotante 3D con ménsulas */}
      <WoodenShelfPlank anchorName={anchorName} />

      {/* Títulos y botones debajo de la repisa */}
      <div className="relative z-30 -mt-6 grid grid-cols-3 gap-6 lg:gap-10 px-4 lg:px-8 text-center">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col items-center">
            <h2 className="text-base lg:text-lg font-semibold text-[#2B1810] leading-snug">
              {item.name}
            </h2>
            {item.subtitle && (
              <p className="mt-0.5 text-[11px] lg:text-xs text-[#5A4030] leading-snug max-w-[230px]">
                {item.subtitle}
              </p>
            )}
            <a
              href={buildWhatsAppUrl(item.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#24B858] px-4 py-1.5 text-xs lg:text-[13px] font-bold text-white shadow-sm transition-[background-color,transform] duration-200 hover:bg-[#1D9E4A] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
            >
              <span>{item.buttonLabel}</span>
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileShelfCard({ item }) {
  return (
    <div
      id={
        item.id === 'combo-dulce-cremoso'
          ? 'combos-mobile'
          : item.id === 'quesos-artesanales'
            ? 'quesos-mobile'
            : undefined
      }
      className="relative px-3 pt-2"
    >
      {/* z-30 para que las etiquetas de precio queden DELANTE de la repisa */}
      <div className="relative z-30 flex flex-col items-center">
        {item.badge && (
          <div className="absolute top-0 right-4 z-30">
            <BestSellerBadge text={item.badge} />
          </div>
        )}
        <div className="relative flex items-end justify-center h-44 w-full">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="studio-blend-mask max-h-full w-auto max-w-[82%] object-contain object-bottom -mb-2"
          />
        </div>
        <div className="absolute right-6 -bottom-5 z-30">
          <SlatePriceTag currency={STORE_CONFIG.CURRENCY} price={item.price} />
        </div>
      </div>

      <WoodenShelfPlank anchorName={`mobile-${item.id}`} />

      <div className="relative z-30 -mt-5 flex flex-col items-center text-center pb-3">
        <h2 className="text-base font-bold text-[#2B1810]">{item.name}</h2>
        {item.subtitle && (
          <p className="mt-0.5 text-xs text-[#5A4030] max-w-xs">{item.subtitle}</p>
        )}
        <a
          href={buildWhatsAppUrl(item.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex items-center justify-center gap-2 rounded-md bg-[#24B858] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#1D9E4A]"
        >
          <span>{item.buttonLabel}</span>
          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </div>
  );
}

export function ShelfCatalog() {
  const wallRef = useRef(null);
  const allItems = [...SHELF_ONE_ITEMS, ...SHELF_TWO_ITEMS];

  return (
    <section
      aria-label="Catálogo de quesos, lácteos y combos"
      ref={wallRef}
      className="relative bg-[#EAE2D5] pt-10 sm:pt-14 pb-12 md:pb-16"
    >
      {/* Cascadas de queso derretido 1:1 en desktop */}
      <CheeseCascades containerRef={wallRef} />

      {/* Layout Desktop 1:1 (dos repisas de 3 productos) */}
      <div className="hidden md:block space-y-12 lg:space-y-14">
        <DesktopShelfRow items={SHELF_ONE_ITEMS} anchorName="shelf1" rowId="lacteos" />
        <DesktopShelfRow items={SHELF_TWO_ITEMS} anchorName="shelf2" />
      </div>

      {/* Layout Móvil responsivo */}
      <div className="md:hidden space-y-6">
        {allItems.map((item) => (
          <MobileShelfCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
