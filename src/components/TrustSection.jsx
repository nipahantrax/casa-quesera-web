import React from 'react';
import { Milk, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { STORE_CONFIG, TRUST_PILLARS } from '../config';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PILLAR_ICONS = {
  milk: Milk,
  sparkles: Sparkles,
  shield: ShieldCheck,
  truck: Truck,
};

export function TrustSection() {
  const [bannerRef, bannerVisible] = useScrollReveal(0.12);

  return (
    <section id="nosotros" className="relative py-16 sm:py-24">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
          <p className="text-sm font-bold text-[#B5651D]">Confianza y textura</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-[#2B1810]">
            Hecho para disfrutar sin culpa
          </h2>
          <p className="text-base sm:text-lg text-[#2B1810]/78 leading-relaxed">
            Cuidamos cada paso desde el origen de la leche hasta el envase que llega a tu cocina,
            sin atajos ni rellenos.
          </p>
        </div>

        {/* Banner oficial de la marca "Precio, sabor y calidad" */}
        <div
          ref={bannerRef}
          className={`reveal-item ${bannerVisible ? 'is-visible' : ''} mb-10 sm:mb-14 overflow-hidden rounded-[32px] border border-[#F4A236]/35 bg-[#FAF3E0] p-2.5 sm:p-3 shadow-warm`}
        >
          <img
            src={STORE_CONFIG.BANNER_URL}
            alt={`${STORE_CONFIG.BUSINESS_NAME}: ${STORE_CONFIG.SLOGAN}`}
            loading="lazy"
            className="w-full h-auto max-h-[420px] object-cover rounded-[24px]"
          />
        </div>

        {/* 4 Pilares visuales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon] || Sparkles;
            return (
              <div
                key={pillar.id}
                className="rounded-[26px] border border-[#8D4B20]/12 bg-[#FAF3E0]/65 p-6 transition-[transform,background-color] duration-200 ease-artisan hover:-translate-y-1 hover:bg-[#FAF3E0]"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD166]/45 text-[#8D4B20]">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#2B1810] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#2B1810]/78">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
