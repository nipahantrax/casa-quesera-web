import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG, buildProductWhatsAppUrl } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

export function ProductOptionsModal({
  product,
  cartCount = 0,
  onAddToCart,
  onOpenCart,
  onClose,
}) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setVariantIdx(0);
    setSizeIdx(0);
    setQuantity(1);
    setJustAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const variants = product.variants || [];
  const activeVariant = variants[variantIdx] || variants[0] || null;
  const activeSize = product.sizes?.[sizeIdx] || product.sizes?.[0];
  const displayImage = activeVariant?.image || product.image;
  const total = (activeSize?.price || 0) * quantity;

  const waUrl = buildProductWhatsAppUrl({
    product,
    variant: activeVariant,
    size: activeSize,
    quantity,
  });

  const handleAddToCart = () => {
    onAddToCart?.({
      key: `${product.id}-${activeVariant?.id || 'base'}-${activeSize.id}`,
      productId: product.id,
      name: product.name,
      variantLabel: activeVariant?.label || null,
      sizeLabel: activeSize.label,
      unitPrice: activeSize.price,
      quantity,
      image: displayImage,
    });
    setJustAdded(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#2B1810]/60 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="v1-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#FFFDF7] border border-[#D8B982] shadow-2xl p-4 sm:p-6 text-[#2B1810] max-h-[90dvh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar opciones de producto"
          className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF3E0] text-[#2B1810] hover:bg-[#F7B538]/40 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Imagen recorte limpio + Cabecera */}
        <div className="flex items-center gap-3.5 pr-8">
          <div className="h-24 w-24 sm:h-24 sm:w-28 rounded-2xl bg-[#FAF3E0] border border-[#D8B982]/60 p-2 flex items-center justify-center shrink-0">
            <img
              src={displayImage}
              alt={product.name}
              className="max-h-full max-w-full object-contain drop-shadow-[0_4px_8px_rgba(43,24,16,0.22)]"
            />
          </div>
          <div className="min-w-0">
            {product.badge && (
              <span className="inline-block rounded-full bg-[#F7B538]/35 border border-[#F4A236]/60 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#6D3B14] mb-1">
                {product.badge}
              </span>
            )}
            <h3
              id="v1-modal-title"
              className="font-serif-hero text-lg sm:text-xl font-extrabold leading-tight text-[#2B1810]"
            >
              {product.name}
            </h3>
            {product.subtitle && (
              <p className="mt-1 text-xs text-[#5A4030] leading-snug">{product.subtitle}</p>
            )}
          </div>
        </div>

        {/* Variantes / Sabores (si aplica) */}
        {variants.length > 1 && (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-[#8D4B20] mb-1.5">
              {product.variantsLabel || 'Variedad'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {variants.map((v, idx) => {
                const selected = idx === variantIdx;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setVariantIdx(idx);
                      setJustAdded(false);
                    }}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#3B1E0E] bg-[#3B1E0E] text-[#FFFDF7]'
                        : 'border-[#D8B982] bg-[#FAF3E0]/70 text-[#2B1810] hover:bg-[#FAF3E0]'
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tamaños y Precios */}
        <div className="mt-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#8D4B20] mb-1.5">
            Elige tamaño y precio
          </p>
          <div className="space-y-2">
            {product.sizes.map((s, idx) => {
              const selected = idx === sizeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSizeIdx(idx);
                    setJustAdded(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#1D9E4A] bg-[#24B858]/15 text-[#113D20]'
                      : 'border-[#D8B982]/80 bg-white text-[#2B1810] hover:bg-[#FAF3E0]/60'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-3.5 w-3.5 rounded-full border flex items-center justify-center ${
                        selected ? 'border-[#1D9E4A] bg-[#24B858]' : 'border-[#8D4B20]/45'
                      }`}
                    >
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                    <span>{s.label}</span>
                  </span>
                  <span className="tabular-nums font-extrabold text-[#2B1810]">
                    {STORE_CONFIG.CURRENCY} {s.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cantidad */}
        <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FAF3E0]/75 border border-[#D8B982]/60 px-3.5 py-2">
          <span className="text-xs sm:text-sm font-bold text-[#2B1810]">Cantidad</span>
          <div className="inline-flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Disminuir cantidad"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white border border-[#D8B982] text-[#2B1810] hover:bg-[#F7B538]/30 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-extrabold tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Aumentar cantidad"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white border border-[#D8B982] text-[#2B1810] hover:bg-[#F7B538]/30 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Botón principal: Agregar al carrito */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#24B858] hover:bg-[#1D9E4A] px-5 py-3 text-sm font-extrabold text-white shadow-md transition-colors active:scale-[0.98] cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" />
          <span>
            Agregar al carrito ({STORE_CONFIG.CURRENCY} {total})
          </span>
        </button>

        {/* Confirmación agregada + link rápido al carrito */}
        {justAdded && (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-[#24B858]/15 border border-[#24B858]/40 px-3.5 py-2 text-xs font-bold text-[#113D20]">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-4 h-4 text-[#1D9E4A]" />
              <span>Agregado al carrito</span>
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCart?.();
              }}
              className="underline font-extrabold hover:text-[#2B1810] cursor-pointer"
            >
              Ver carrito ({cartCount}) →
            </button>
          </div>
        )}

        {/* Opción secundaria: envío directo inmediato de este único ítem */}
        <div className="mt-2.5 text-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7C4823] hover:text-[#2B1810] underline"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#24B858]" />
            <span>O pedir solo este producto por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
