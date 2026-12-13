import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FooterCta() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="pedidos" className="relative pt-8 pb-24 sm:pb-24">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Banner cálido estilo dulce de leche & queso fundido */}
        <div
          className="relative overflow-hidden rounded-[36px] p-8 sm:p-12 lg:p-14 text-[#FFFDF7] shadow-warm-lg"
          style={{
            background:
              'linear-gradient(135deg, #2B1810 0%, #8D4B20 56%, #B5651D 100%)',
          }}
        >
          {/* Glow dorado queso fundido */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#F4A236]/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#FFD166]/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFD166]/18 border border-[#FFD166]/35 px-4 py-1 text-xs font-bold text-[#FFD166]">
                Pedidos directos sin formularios
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-tight text-[#FFFDF7]">
                ¿Se te antojó? Haz tu pedido hoy mismo y recíbelo fresco en casa
              </h2>

              <p className="max-w-xl text-base sm:text-lg text-[#FAF3E0]/88 leading-relaxed">
                Escríbenos por WhatsApp, dinos qué queso, lácteo o combo prefieres y coordinamos la
                entrega al instante.
              </p>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-extrabold text-[#092312] whitespace-nowrap shadow-lg transition-[background-color,transform] duration-200 ease-artisan hover:bg-[#1EBE5D] hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD166]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Hacer pedido por WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Horarios y zonas */}
            <div className="lg:col-span-5 space-y-4 rounded-[26px] bg-[#2B1810]/45 backdrop-blur-sm border border-[#FFD166]/20 p-6">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#FFD166]">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Horarios de atención</span>
                </div>
                <ul className="space-y-1.5 text-sm text-[#FAF3E0]/90">
                  {STORE_CONFIG.HOURS.map((item) => (
                    <li key={item.label} className="flex justify-between gap-4">
                      <span className="text-[#FAF3E0]/75">{item.label}</span>
                      <span className="font-semibold tabular-nums whitespace-nowrap shrink-0">
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="h-px bg-[#FFD166]/15" />

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#FFD166]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Zonas de entrega</span>
                </div>
                <ul className="space-y-1 text-sm text-[#FAF3E0]/88">
                  {STORE_CONFIG.DELIVERY_ZONES.map((zone) => (
                    <li key={zone}>• {zone}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Pie mínimo */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#8D4B20]/12 pt-6 text-sm text-[#2B1810]/70">
          <div className="flex items-center gap-3">
            <img
              src={STORE_CONFIG.LOGO_URL}
              alt={STORE_CONFIG.BUSINESS_NAME}
              className="h-9 w-9 rounded-full object-cover border border-[#F4A236]/40"
            />
            <span className="font-display font-bold text-[#2B1810]">
              {STORE_CONFIG.BUSINESS_NAME}
            </span>
            <span>· {STORE_CONFIG.TAGLINE}</span>
          </div>

          <p>© {currentYear} {STORE_CONFIG.BUSINESS_NAME}. Elaboración artesanal diaria.</p>
        </div>
      </div>
    </footer>
  );
}
