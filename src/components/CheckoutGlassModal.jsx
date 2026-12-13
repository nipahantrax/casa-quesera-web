import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppOrderUrl } from '../config/storeConfig';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SafeImage } from './SafeImage';

export function CheckoutGlassModal({
  cart,
  onUpdateQty,
  onRemoveItem,
  onAddSuggested,
  onClose,
}) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [sentPreview, setSentPreview] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const delivery = cart.length > 0 ? STORE_CONFIG.DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  const whatsappUrl = buildWhatsAppOrderUrl({
    items: cart,
    customer: { name, address, phone },
    deliveryFee: delivery,
  });

  const handleConfirmSend = () => {
    setSentPreview(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1810]/55 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: 'spring', stiffness: 140, damping: 20 }}
        className="relative w-full max-w-lg glass-warm rounded-3xl p-5 sm:p-7 text-[#3B1E0E] my-auto max-h-[92dvh] overflow-y-auto thin-scroll"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar resumen de pedido"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-[#3B1E0E]/75 hover:bg-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Cabecera con Logo Oficial */}
        <div className="flex items-center gap-3 pb-4 pr-9 border-b border-[#8D4B20]/15">
          <SafeImage
            src={STORE_CONFIG.LOGO_URL}
            fallbackSrc="/images/logo-casa-quesera.jpg"
            alt={STORE_CONFIG.BUSINESS_NAME}
            className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover border border-[#8D4B20]/25 shrink-0"
          />
          <div className="min-w-0">
            <h2
              id="checkout-title"
              className="font-display-serif text-base sm:text-xl font-extrabold uppercase tracking-tight text-[#3B1E0E] leading-tight"
            >
              TU PEDIDO • {STORE_CONFIG.BUSINESS_NAME.toUpperCase()}
            </h2>
            <p className="text-xs text-[#8D4B20] font-medium">
              Revisa tu pedido para enviarlo directo a WhatsApp
            </p>
          </div>
        </div>

        {/* Estado vacío vs Carrito con ítems */}
        {cart.length === 0 ? (
          <div className="py-6 text-center space-y-4">
            <p className="text-sm font-semibold text-[#3B1E0E]/80">
              Tu carrito aún está vacío. Elige un pasillo o agrega un favorito rápido:
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onAddSuggested({
                    key: 'yogur-artesanal-frutilla-1l',
                    productId: 'yogur-artesanal',
                    name: 'Yogur Artesanal',
                    variantLabel: 'Frutilla',
                    sizeLabel: '1 Litro',
                    unitPrice: 18,
                    quantity: 1,
                    image: '/assets/products/yogur-frutilla.webp',
                  })
                }
                className="rounded-full bg-white/80 hover:bg-[#FAF0DC] border border-[#8D4B20]/20 px-3 py-1.5 text-xs font-bold cursor-pointer"
              >
                + Yogur Frutilla 1L (Bs. 18)
              </button>
              <button
                type="button"
                onClick={() =>
                  onAddSuggested({
                    key: 'combo-dulce-cremoso-canasta-combo',
                    productId: 'combo-dulce-cremoso',
                    name: 'Combo Dulce & Cremoso',
                    variantLabel: 'Canasta Completa',
                    sizeLabel: 'x3 Productos',
                    unitPrice: 65,
                    quantity: 1,
                    image: '/assets/products/combo-dulce-cremoso.webp',
                  })
                }
                className="rounded-full bg-[#F7B538]/30 hover:bg-[#F7B538]/45 border border-[#F4A236]/50 px-3 py-1.5 text-xs font-bold cursor-pointer"
              >
                + Combo Dulce & Cremoso (Bs. 65)
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Lista de ítems */}
            <ul className="divide-y divide-[#8D4B20]/10 py-2">
              {cart.map((item) => (
                <li key={item.key} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-[#3B1E0E] truncate">
                      {item.quantity}x {item.name}
                    </p>
                    <p className="text-[11px] text-[#8D4B20] truncate">
                      {item.variantLabel} • {item.sizeLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                      aria-label="Restar unidad"
                      className="h-6 w-6 rounded-full bg-white/75 flex items-center justify-center hover:bg-[#FAF0DC] cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                      aria-label="Sumar unidad"
                      className="h-6 w-6 rounded-full bg-white/75 flex items-center justify-center hover:bg-[#FAF0DC] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.key)}
                      aria-label="Eliminar producto"
                      className="h-6 w-6 rounded-full text-[#8D4B20]/70 hover:text-red-700 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="text-xs sm:text-sm font-extrabold tabular-nums text-[#3B1E0E] w-16 text-right shrink-0">
                    — {STORE_CONFIG.CURRENCY} {item.unitPrice * item.quantity}
                  </span>
                </li>
              ))}
            </ul>

            {/* Totales */}
            <div className="border-t border-[#8D4B20]/15 pt-3 space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between text-[#3B1E0E]/80">
                <span>Subtotal:</span>
                <span className="font-bold tabular-nums">
                  {STORE_CONFIG.CURRENCY} {subtotal}
                </span>
              </div>
              <div className="flex justify-between text-[#3B1E0E]/80">
                <span>Envío a Domicilio:</span>
                <span className="font-bold tabular-nums">
                  {STORE_CONFIG.CURRENCY} {delivery}
                </span>
              </div>
              <div className="flex justify-between text-base sm:text-lg font-extrabold text-[#3B1E0E] pt-1">
                <span>TOTAL A PAGAR:</span>
                <span className="tabular-nums">
                  {STORE_CONFIG.CURRENCY} {total}
                </span>
              </div>
            </div>

            {/* Datos de entrega */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-bold text-[#8D4B20] mb-1">
                  Nombre
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full rounded-xl border border-[#8D4B20]/20 bg-white/85 px-3 py-2 text-base sm:text-xs text-[#3B1E0E] placeholder:text-[#3B1E0E]/40 focus:outline-none focus:ring-2 focus:ring-[#F4A236]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#8D4B20] mb-1">
                  Dirección de entrega
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ej. Av. América #1420"
                  className="w-full rounded-xl border border-[#8D4B20]/20 bg-white/85 px-3 py-2 text-base sm:text-xs text-[#3B1E0E] placeholder:text-[#3B1E0E]/40 focus:outline-none focus:ring-2 focus:ring-[#F4A236]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-[#8D4B20] mb-1">
                  Teléfono / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ej. 76264631"
                  className="w-full rounded-xl border border-[#8D4B20]/20 bg-white/85 px-3 py-2 text-base sm:text-xs text-[#3B1E0E] placeholder:text-[#3B1E0E]/40 focus:outline-none focus:ring-2 focus:ring-[#F4A236]"
                />
              </div>
            </div>

            {/* Botón principal de envío */}
            <button
              type="button"
              onClick={handleConfirmSend}
              className="mt-4 flex w-full flex-col items-center justify-center rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] border border-[#199E4B] px-5 py-3 text-[#072612] transition-colors duration-200 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B1E0E]"
            >
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>
                  ENVIAR PEDIDO POR WHATSAPP ({STORE_CONFIG.CURRENCY} {total})
                </span>
              </span>
              <span className="text-[10px] font-semibold opacity-90">
                Se abrirá WhatsApp con el mensaje listo para confirmar
              </span>
            </button>

            {sentPreview && (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#25D366]/18 border border-[#25D366]/45 px-3 py-2 text-xs font-bold text-[#093318]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1EBE5D]" />
                  <span>¡Tu pedido está listo en WhatsApp!</span>
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-extrabold"
                >
                  Reabrir chat
                </a>
              </div>
            )}
          </>
        )}

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/75 hover:bg-white border border-[#8D4B20]/20 px-4 py-1.5 text-xs font-bold text-[#3B1E0E] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a la tienda</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
