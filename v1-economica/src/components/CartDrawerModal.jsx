import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG, buildCartWhatsAppUrl } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CartDrawerModal({
  isOpen,
  cart,
  onUpdateQty,
  onRemoveItem,
  onAddQuickItem,
  onClose,
}) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, it) => acc + it.unitPrice * it.quantity, 0);
  const delivery = cart.length > 0 ? STORE_CONFIG.DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  const whatsappUrl = buildCartWhatsAppUrl({
    items: cart,
    customer: { name, address, phone },
    deliveryFee: delivery,
  });

  const handleSend = () => {
    setSent(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#2B1810]/60 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="v1-cart-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-[#FFFDF7] border border-[#D8B982] shadow-2xl p-4 sm:p-6 text-[#2B1810] max-h-[92dvh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar carrito"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF3E0] text-[#2B1810] hover:bg-[#F7B538]/40 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Cabecera */}
        <div className="flex items-center gap-3 pb-3.5 pr-9 border-b border-[#D8B982]/60">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#24B858]/15 text-[#1D9E4A] shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h2
              id="v1-cart-title"
              className="font-serif-hero text-lg sm:text-xl font-extrabold text-[#2B1810]"
            >
              Tu Carrito • {STORE_CONFIG.BUSINESS_NAME}
            </h2>
            <p className="text-xs text-[#7C4823] font-medium">
              Arma tu pedido y envíalo completo por WhatsApp
            </p>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="py-7 text-center space-y-4">
            <p className="text-sm font-semibold text-[#5A4030]">
              Tu carrito aún está vacío. Elige productos de los estantes o agrega un favorito:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onAddQuickItem({
                    key: 'yogur-frutilla-default-1l',
                    productId: 'yogur-frutilla',
                    name: 'Yogur de Frutilla',
                    variantLabel: null,
                    sizeLabel: 'Botella 1 Litro',
                    unitPrice: 18,
                    quantity: 1,
                    image: '/assets/cutouts/yogur-frutilla.png',
                  })
                }
                className="rounded-full bg-[#FAF3E0] hover:bg-[#F7B538]/30 border border-[#D8B982] px-3.5 py-1.5 text-xs font-bold text-[#2B1810] cursor-pointer"
              >
                + Yogur de Frutilla 1L (Bs. 18)
              </button>
              <button
                type="button"
                onClick={() =>
                  onAddQuickItem({
                    key: 'combo-dulce-cremoso-default-clasica',
                    productId: 'combo-dulce-cremoso',
                    name: 'Combo Dulce & Cremoso',
                    variantLabel: null,
                    sizeLabel: 'Canasta Clásica (3 und)',
                    unitPrice: 65,
                    quantity: 1,
                    image: '/assets/cutouts/combo-dulce.png',
                  })
                }
                className="rounded-full bg-[#F7B538]/30 hover:bg-[#F7B538]/45 border border-[#F4A236] px-3.5 py-1.5 text-xs font-bold text-[#2B1810] cursor-pointer"
              >
                + Combo Dulce &amp; Cremoso (Bs. 65)
              </button>
            </div>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-[#D8B982]/45 py-2">
              {cart.map((item) => (
                <li key={item.key} className="py-2.5 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-[#FAF3E0] border border-[#D8B982]/50 p-1 flex items-center justify-center shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-[#2B1810] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#7C4823] truncate">
                      {item.variantLabel ? `${item.variantLabel} • ` : ''}
                      {item.sizeLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                      aria-label="Restar unidad"
                      className="h-6 w-6 rounded-full bg-[#FAF3E0] border border-[#D8B982] flex items-center justify-center hover:bg-[#F7B538]/35 cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-extrabold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                      aria-label="Sumar unidad"
                      className="h-6 w-6 rounded-full bg-[#FAF3E0] border border-[#D8B982] flex items-center justify-center hover:bg-[#F7B538]/35 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label="Quitar producto"
                      className="h-6 w-6 rounded-full text-[#7C4823]/75 hover:text-red-700 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-xs sm:text-sm font-extrabold tabular-nums w-14 text-right shrink-0">
                    {STORE_CONFIG.CURRENCY} {item.unitPrice * item.quantity}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#D8B982]/60 pt-3 space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between text-[#5A4030]">
                <span>Subtotal:</span>
                <span className="font-bold tabular-nums">
                  {STORE_CONFIG.CURRENCY} {subtotal}
                </span>
              </div>
              <div className="flex justify-between text-[#5A4030]">
                <span>Envío a domicilio:</span>
                <span className="font-bold tabular-nums">
                  {STORE_CONFIG.CURRENCY} {delivery}
                </span>
              </div>
              <div className="flex justify-between text-base sm:text-lg font-extrabold text-[#2B1810] pt-1">
                <span>TOTAL A PAGAR:</span>
                <span className="tabular-nums">
                  {STORE_CONFIG.CURRENCY} {total}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-[#7C4823] mb-1">
                  Tu nombre
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full rounded-xl border border-[#D8B982] bg-white px-3 py-2 text-base sm:text-xs text-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#F4A236]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#7C4823] mb-1">
                  Dirección
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ej. Av. América #1420"
                  className="w-full rounded-xl border border-[#D8B982] bg-white px-3 py-2 text-base sm:text-xs text-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#F4A236]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-[#7C4823] mb-1">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ej. 76264631"
                  className="w-full rounded-xl border border-[#D8B982] bg-white px-3 py-2 text-base sm:text-xs text-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#F4A236]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSend}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#24B858] hover:bg-[#1D9E4A] px-5 py-3 text-sm font-extrabold text-white shadow-md transition-colors active:scale-[0.98] cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>
                Enviar pedido por WhatsApp ({STORE_CONFIG.CURRENCY} {total})
              </span>
            </button>

            {sent && (
              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#24B858]/15 border border-[#24B858]/40 px-3 py-2 text-xs font-bold text-[#113D20]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1D9E4A]" />
                  <span>Pedido listo en WhatsApp</span>
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-extrabold"
                >
                  Reabrir
                </a>
              </div>
            )}
          </>
        )}

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF3E0] hover:bg-[#F7B538]/25 border border-[#D8B982] px-4 py-1.5 text-xs font-bold text-[#2B1810] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Seguir viendo estantes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
