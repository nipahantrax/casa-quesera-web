import React from 'react';
import { Check, Flame } from 'lucide-react';
import { COMBOS, STORE_CONFIG, buildWhatsAppUrl } from '../config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

const BADGE_STYLES = {
  cheese: 'bg-[#FFD166] text-[#2B1810]',
  caramel: 'bg-[#8D4B20] text-[#FFFDF7]',
  espresso: 'bg-[#2B1810] text-[#FFD166]',
};

function ComboCard({ combo, index }) {
  const [ref, visible] = useScrollReveal(0.12);
  const savings =
    combo.originalPrice && combo.originalPrice > combo.price
      ? combo.originalPrice - combo.price
      : 0;

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${index * 65}ms` }}
      className={`reveal-item ${visible ? 'is-visible' : ''} group flex flex-col justify-between rounded-[30px] border border-[#8D4B20]/15 bg-[#FFFDF7] p-5 sm:p-6 shadow-warm transition-[transform,box-shadow] duration-300 ease-artisan hover:-translate-y-1.5 hover:shadow-warm-lg`}
    >
      <div>
        <div className="relative overflow-hidden rounded-[22px] aspect-[16/10] bg-[#FAF3E0]">
          <img
            src={combo.image}
            alt={combo.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-artisan group-hover:scale-[1.04]"
            onError={(e) => {
              e.currentTarget.src = STORE_CONFIG.BANNER_URL;
            }}
          />
          {combo.badge && (
            <span
              className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold shadow-sm ${
                BADGE_STYLES[combo.badgeTone] || BADGE_STYLES.cheese
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{combo.badge}</span>
            </span>
          )}
        </div>

        <div className="mt-5 space-y-2">
          <h3 className="font-display text-2xl font-bold text-[#2B1810]">
            {combo.name}
          </h3>
          <p className="text-sm text-[#2B1810]/78 leading-relaxed">{combo.subtitle}</p>
        </div>

        {/* Lista de productos incluidos */}
        <ul className="mt-4 space-y-2 rounded-2xl bg-[#FAF3E0]/85 p-4 border border-[#8D4B20]/10">
          {combo.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#2B1810]">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F4A236]/25 text-[#8D4B20]">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Precio + CTA */}
      <div className="mt-6 pt-4 border-t border-[#8D4B20]/10 space-y-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            {combo.originalPrice && (
              <span className="text-xs font-semibold text-[#2B1810]/55 line-through block">
                Antes {STORE_CONFIG.CURRENCY} {combo.originalPrice}
              </span>
            )}
            <span className="font-display text-3xl font-extrabold tabular-nums text-[#8D4B20]">
              {STORE_CONFIG.CURRENCY} {combo.price}
            </span>
          </div>

          {savings > 0 && (
            <span className="rounded-full bg-[#FFD166]/45 px-3 py-1 text-xs font-bold text-[#2B1810]">
              Ahorras {STORE_CONFIG.CURRENCY} {savings}
            </span>
          )}
        </div>

        <a
          href={buildWhatsAppUrl(combo.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#092312] shadow-sm transition-[background-color,transform] duration-200 ease-artisan hover:bg-[#1EBE5D] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Pedir este combo por WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

export function CombosSection() {
  return (
    <section
      id="combos"
      className="relative py-16 sm:py-24 bg-[#FAF3E0] border-y border-[#8D4B20]/10"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-bold text-[#8D4B20]">Selección de la casa</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-[#2B1810]">
              Combos para Antojarse
            </h2>
            <p className="text-base sm:text-lg text-[#2B1810]/80 leading-relaxed">
              Combinaciones armadas para ahorrar y tener el equilibrio perfecto entre queso cremoso
              y dulce tradicional en tu mesa.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {COMBOS.map((combo, idx) => (
            <ComboCard key={combo.id} combo={combo} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
