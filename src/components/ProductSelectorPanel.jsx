import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, Minus, Plus, Star, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SafeImage } from './SafeImage';

export function ProductSelectorPanel({
  zoneData,
  selectedProductIndex,
  onSelectProductIndex,
  onSpotlightChange,
  onClose,
  onAddToCart,
  onOpenCheckout,
  layoutMode = 'desktop',
}) {
  const products = zoneData?.products || [];
  const product = products[selectedProductIndex] || products[0];

  const [variantIdx, setVariantIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setVariantIdx(0);
    setSizeIdx(0);
    setQuantity(1);
    setJustAdded(false);
    setCollapsed(false);
  }, [product?.id]);

  const variant = product?.variants?.[variantIdx] || product?.variants?.[0];
  const size = product?.sizes?.[sizeIdx] || product?.sizes?.[0];

  useEffect(() => {
    if (!product) return;
    onSpotlightChange?.(size?.spotlight || product.spotlight || null);
  }, [product, size, onSpotlightChange]);

  if (!product || !variant || !size) return null;

  const activeImage = size.image || variant.image;
  const lineTotal = size.price * quantity;

  const handleAdd = () => {
    onAddToCart({
      key: `${product.id}-${variant.id}-${size.id}`,
      productId: product.id,
      name: product.name,
      variantLabel: size.variantOverride || variant.label,
      sizeLabel: size.label,
      unitPrice: size.price,
      quantity,
      image: activeImage,
    });
    setJustAdded(true);
  };

  const isMobileSheet = layoutMode === 'mobile';
  const isTabletSheet = layoutMode === 'tablet-portrait';
  const isBottomSheet = isMobileSheet || isTabletSheet;
  const isCompactLandscape = layoutMode === 'compact-landscape';

  const containerClasses = isTabletSheet
    ? 'left-1/2 -translate-x-1/2 bottom-16 w-[min(92vw,580px)] max-h-[44dvh] p-4'
    : isMobileSheet
    ? 'inset-x-2.5 bottom-16 max-h-[49dvh] p-2.5'
    : isCompactLandscape
    ? 'left-3 top-[4.25rem] bottom-3 w-[275px] p-3'
    : 'left-4 lg:left-6 top-20 w-[315px] xl:w-[354px] max-h-[calc(100dvh-96px)] p-4';

  return (
    <motion.aside
      aria-label={`Selector de ${zoneData.zoneTitle}`}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 130, damping: 22 }}
      className={`pointer-events-auto fixed z-30 glass-warm rounded-3xl flex flex-col overflow-y-auto thin-scroll ${containerClasses}`}
    >
      {/* Cabecera: Badge + Plegar en móvil/tablet + Cerrar */}
      <div className="flex items-center justify-between gap-2 mb-1.5 shrink-0">
        {product.badge ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F7B538]/40 border border-[#F4A236]/60 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#5B2F0C]">
            <Star className="w-3 h-3 fill-[#F4A236] text-[#8D4B20]" />
            <span>{product.badge}</span>
          </span>
        ) : (
          <span className="text-[11px] font-bold text-[#8D4B20]">{zoneData.zoneTitle}</span>
        )}

        <div className="flex items-center gap-1.5">
          {isBottomSheet && (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expandir producto' : 'Minimizar tarjeta para ver tienda'}
              className="inline-flex items-center gap-1 rounded-full bg-[#FAF0DC] px-2.5 py-1 text-[10px] font-bold text-[#3B1E0E] hover:bg-white cursor-pointer"
            >
              {collapsed ? (
                <>
                  <span>Opciones</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  <span>Ver tienda</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Volver al mercado general"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF0DC] text-[#3B1E0E]/80 hover:bg-white hover:text-[#3B1E0E] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Modo minimizado compacto en móvil / tablet para admirar la pared 3D */}
      {isBottomSheet && collapsed ? (
        <div className="flex items-center justify-between gap-2.5 pt-0.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <SafeImage
              src={activeImage}
              fallbackSrc={zoneData.scene || zoneData.sceneOpen}
              alt={product.name}
              className="h-11 w-14 rounded-lg object-cover border border-[#8D4B20]/15 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-display-serif text-xs font-bold text-[#3B1E0E] truncate">
                {product.name}
              </p>
              <p className="text-[11px] font-semibold text-[#8D4B20] truncate">
                {size.variantOverride || variant.label} • {size.label}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] border border-[#199E4B] px-3 py-2 text-[11px] font-extrabold text-[#082613] cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>{STORE_CONFIG.CURRENCY} {lineTotal}</span>
          </button>
        </div>
      ) : (
        <>
          {/* Selector de productos dentro del mismo pasillo */}
          {products.length > 1 && (
            <div className="no-scrollbar flex flex-nowrap sm:flex-wrap items-center gap-1.5 pb-2 overflow-x-auto shrink-0">
              {products.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectProductIndex(idx)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    idx === selectedProductIndex
                      ? 'bg-[#3B1E0E] text-[#FFFDF7]'
                      : 'bg-[#FAF0DC] text-[#3B1E0E] hover:bg-[#F7B538]/30'
                  }`}
                >
                  {p.tabLabel || p.name}
                </button>
              ))}
            </div>
          )}

          {/* Bloque principal responsivo: 2 columnas horizontales en tablet-portrait para dejar aire vertical */}
          <div className={isTabletSheet ? 'grid grid-cols-2 gap-3.5 items-start' : 'flex flex-col'}>
            {/* Columna A: Imagen + Título + Descripción */}
            <div className="flex sm:block items-center gap-2.5 shrink-0">
              <div
                className={`relative overflow-hidden rounded-xl bg-[#FAF0DC] border border-[#8D4B20]/15 shrink-0 ${
                  isTabletSheet
                    ? 'w-full aspect-[16/9]'
                    : isCompactLandscape
                    ? 'w-16 h-14'
                    : isMobileSheet
                    ? 'w-20 h-16'
                    : 'w-full aspect-[16/9]'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0.45, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.45 }}
                    transition={{ duration: 0.22 }}
                    className="h-full w-full"
                  >
                    <SafeImage
                      src={activeImage}
                      fallbackSrc={zoneData.scene || zoneData.sceneOpen}
                      alt={`${product.name} - ${size.variantOverride || variant.label}`}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={`${isTabletSheet || layoutMode === 'desktop' ? 'mt-2' : ''} space-y-0.5 min-w-0`}>
                <h2 className="font-display-serif text-sm xl:text-lg font-bold leading-snug text-[#3B1E0E]">
                  {product.name}
                </h2>
                <p className="text-[11px] xl:text-xs leading-snug text-[#3B1E0E]/82 line-clamp-2 xl:line-clamp-none">
                  {product.description}
                </p>
              </div>
            </div>

            {/* Columna B: Variantes + Tamaños + Cantidad + CTA */}
            <div className="flex flex-col">
              {/* Selector de Sabores / Variantes */}
              {product.variants.length > 1 && (
                <div className={isTabletSheet ? 'mt-0' : 'mt-1.5 sm:mt-2 shrink-0'}>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[#8D4B20] mb-1">
                    {product.variantsLabel}
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {product.variants.map((v, idx) => {
                      const active = idx === variantIdx;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => {
                            setVariantIdx(idx);
                            setJustAdded(false);
                          }}
                          className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-left text-[11px] font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'border-[#3B1E0E] bg-[#3B1E0E] text-[#FFFDF7]'
                              : 'border-[#8D4B20]/20 bg-white/85 text-[#3B1E0E] hover:bg-white'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full border shrink-0 ${
                              active ? 'bg-[#F7B538] border-[#F7B538]' : 'border-[#8D4B20]/45'
                            }`}
                          />
                          <span className="truncate">{v.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Selector de Tamaño / Presentación */}
              <div className={isTabletSheet && product.variants.length <= 1 ? 'mt-0' : 'mt-1.5 sm:mt-2 shrink-0'}>
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#8D4B20] mb-1">
                  {product.sizesLabel}
                </p>
                <div className="space-y-1">
                  {product.sizes.map((s, idx) => {
                    const active = idx === sizeIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSizeIdx(idx);
                          setJustAdded(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl border px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1EBE5D] bg-[#25D366]/18 text-[#0C351B]'
                            : 'border-[#8D4B20]/18 bg-white/85 text-[#3B1E0E] hover:bg-white'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          <span
                            className={`h-2.5 w-2.5 rounded-full border flex items-center justify-center shrink-0 ${
                              active ? 'border-[#1EBE5D] bg-[#25D366]' : 'border-[#8D4B20]/40'
                            }`}
                          >
                            {active && <span className="h-1 w-1 rounded-full bg-white" />}
                          </span>
                          <span className="truncate">{s.label}</span>
                        </span>
                        <span className="tabular-nums font-extrabold shrink-0 ml-2">
                          {STORE_CONFIG.CURRENCY} {s.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control de Cantidad + Botón principal */}
              <div className="mt-1.5 sm:mt-2 flex items-center justify-between shrink-0">
                <span className="text-xs font-bold text-[#3B1E0E]">Cantidad</span>
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#8D4B20]/20 p-0.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Disminuir cantidad"
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF0DC] text-[#3B1E0E] hover:bg-[#F7B538]/40 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-5 text-center text-xs font-extrabold tabular-nums text-[#3B1E0E]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Aumentar cantidad"
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF0DC] text-[#3B1E0E] hover:bg-[#F7B538]/40 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="mt-2 sm:mt-2.5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] border border-[#199E4B] px-3.5 py-2 text-xs xl:text-sm font-extrabold text-[#082613] transition-colors duration-200 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1E0E]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>
                  Agregar por WhatsApp ({STORE_CONFIG.CURRENCY} {lineTotal})
                </span>
              </button>

              <AnimatePresence>
                {justAdded && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-2 flex shrink-0 items-center justify-between gap-2 rounded-xl bg-[#25D366]/18 border border-[#25D366]/45 px-3 py-1.5 text-[11px] font-bold text-[#0B351A]"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-[#1EBE5D]" />
                      <span>Agregado al carrito</span>
                    </span>
                    <button
                      type="button"
                      onClick={onOpenCheckout}
                      className="underline font-extrabold hover:text-[#3B1E0E] cursor-pointer"
                    >
                      Finalizar pedido →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </>
      )}
    </motion.aside>
  );
}
