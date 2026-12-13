import React, { useState } from 'react';
import { STORE_CONFIG, V1_SECTIONS } from '../config';
import {
  BestSellerBadge,
  SlatePriceTag,
  WoodenShelfPlank,
} from './WoodenShelf';
import { ProductOptionsModal } from './ProductOptionsModal';
import { ShoppingBag } from 'lucide-react';

function ShelfProductCard({ item, onSelect }) {
  const minPrice = Math.min(...(item.sizes?.map((s) => s.price) || [item.price || 0]));

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8D4B20] rounded-2xl px-2 pt-2 pb-1 transition-transform duration-200 hover:-translate-y-1"
    >
      {/* Producto silueta limpia apoyado directamente sobre el estante */}
      <div className="relative z-20 flex flex-col items-center w-full">
        {item.badge && (
          <div className="absolute -top-1 right-2 sm:right-3 z-30 transition-transform duration-300 group-hover:scale-105">
            <BestSellerBadge text={item.badge} />
          </div>
        )}

        <div className="relative flex items-end justify-center h-44 sm:h-48 lg:h-52 w-full">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="max-h-full w-auto max-w-[90%] object-contain object-bottom -mb-1.5 drop-shadow-[0_12px_14px_rgba(43,24,16,0.28)] transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <div className="absolute right-2 sm:right-3 -bottom-4 z-30">
          <SlatePriceTag currency={STORE_CONFIG.CURRENCY} price={minPrice} />
        </div>
      </div>

      {/* Repisa individual en móvil/tablet; en desktop se comparte la repisa de fila */}
      <div className="w-full lg:hidden">
        <WoodenShelfPlank anchorName={`shelf-card-${item.id}`} />
      </div>

      {/* Información y botón debajo */}
      <div className="relative z-20 lg:hidden -mt-4 flex flex-col items-center text-center pb-2">
        <h3 className="text-base font-bold text-[#2B1810] leading-snug">{item.name}</h3>
        {item.subtitle && (
          <p className="mt-0.5 text-xs text-[#5A4030] max-w-[240px] leading-snug">
            {item.subtitle}
          </p>
        )}
        <span className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#24B858] px-4 py-2 text-xs font-bold text-white shadow-sm group-hover:bg-[#1D9E4A]">
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>Elegir tamaño</span>
        </span>
      </div>
    </div>
  );
}

export function ShelfCatalog({ cartCount, onAddToCart, onOpenCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section
      aria-label="Catálogo por secciones de Casa Quesera"
      className="relative bg-[#EAE2D5] pt-8 sm:pt-12 pb-12 md:pb-16 space-y-12 sm:space-y-16"
    >
      {V1_SECTIONS.map((section) => (
        <div
          key={section.id}
          id={section.id}
          className="scroll-mt-32 lg:scroll-mt-24 mx-auto max-w-5xl px-3 sm:px-6"
        >
          {/* Encabezado limpio por categoría */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="font-serif-hero text-2xl sm:text-3xl font-extrabold text-[#2B1810] tracking-tight">
              {section.title}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#5A4030] max-w-md mx-auto">
              {section.subtitle}
            </p>
            <div className="mx-auto mt-2.5 h-0.5 w-14 rounded-full bg-[#C2934A]/65" />
          </div>

          {/* Grid responsivo: 1 col móvil, 2 col tablet, 3 col sobre repisa continua en desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-end lg:px-4">
            {section.items.map((item) => (
              <ShelfProductCard
                key={item.id}
                item={item}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>

          {/* Repisa de madera continua y textos en Desktop (lg+) */}
          <div className="hidden lg:block">
            <WoodenShelfPlank anchorName={`desktop-${section.id}`} />
            <div className="relative z-20 -mt-5 grid grid-cols-3 gap-8 px-4 text-center">
              {section.items.map((item) => (
                <div
                  key={`meta-${item.id}`}
                  onClick={() => setSelectedProduct(item)}
                  className="flex flex-col items-center cursor-pointer group"
                >
                  <h3 className="text-lg font-semibold text-[#2B1810] group-hover:text-[#7C4823] leading-snug">
                    {item.name}
                  </h3>
                  {item.subtitle && (
                    <p className="mt-0.5 text-xs text-[#5A4030] leading-snug max-w-[235px]">
                      {item.subtitle}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(item);
                    }}
                    className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#24B858] px-4 py-1.5 text-[13px] font-bold text-white shadow-sm transition-[background-color,transform] duration-200 hover:bg-[#1D9E4A] active:scale-[0.98] cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                    <span>Elegir tamaño y agregar</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      {/* Modal interactivo con tamaños, variedades, cantidad y Carrito */}
      <ProductOptionsModal
        product={selectedProduct}
        cartCount={cartCount}
        onAddToCart={onAddToCart}
        onOpenCart={onOpenCart}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
