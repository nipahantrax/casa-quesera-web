import React from 'react';
import { PRODUCTS, STORE_CONFIG, buildWhatsAppUrl } from '../config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

function ProductCard({ product, index }) {
  const [ref, visible] = useScrollReveal(0.12);
  // Primeros 3 ocupan 2 columnas cada uno en grid de 6; los últimos 2 ocupan 3 columnas cada uno para balance editorial
  const colSpanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
  const imageAspectClass = index < 3 ? 'aspect-[4/3]' : 'aspect-[16/10]';

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${Math.min(index * 55, 220)}ms` }}
      className={`reveal-item ${visible ? 'is-visible' : ''} ${colSpanClass} group flex flex-col justify-between rounded-[28px] border border-[#8D4B20]/12 bg-[#FFFDF7] p-4 sm:p-5 shadow-warm transition-[transform,box-shadow] duration-300 ease-artisan hover:-translate-y-1.5 hover:shadow-warm-lg`}
    >
      <div>
        {/* Imagen gastronómica */}
        <div className={`relative overflow-hidden rounded-[20px] bg-[#FAF3E0] ${imageAspectClass}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-artisan group-hover:scale-[1.04]"
            onError={(e) => {
              e.currentTarget.src = STORE_CONFIG.BANNER_URL;
            }}
          />
          {product.tag && (
            <span className="absolute top-3 left-3 rounded-full bg-[#FFFDF7]/92 backdrop-blur-sm px-3.5 py-1 text-xs font-bold text-[#8D4B20] border border-[#F4A236]/40 shadow-sm">
              {product.tag}
            </span>
          )}
        </div>

        {/* Contenido */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-bold text-[#2B1810] leading-snug">
              {product.name}
            </h3>
            <div className="shrink-0 text-right">
              <span className="text-xl font-extrabold tabular-nums text-[#8D4B20]">
                {STORE_CONFIG.CURRENCY} {product.price}
              </span>
            </div>
          </div>

          <p className="text-xs font-semibold text-[#B5651D]">
            {product.unit} · {product.textureNote}
          </p>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#2B1810]/80">
            {product.description}
          </p>
        </div>
      </div>

      {/* CTA directo por producto */}
      <div className="mt-5 pt-4 border-t border-[#8D4B20]/10">
        <a
          href={buildWhatsAppUrl(product.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#092312] shadow-sm transition-[background-color,transform] duration-200 ease-artisan hover:bg-[#1EBE5D] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Quiero este por WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

export function ProductsSection() {
  return (
    <section id="productos" className="relative py-16 sm:py-24">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
          <p className="text-sm font-bold text-[#B5651D]">Catálogo sensorial</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight text-[#2B1810]">
            Texturas que se disfrutan con los ojos y se piden en un toque
          </h2>
          <p className="text-base sm:text-lg text-[#2B1810]/78 leading-relaxed">
            Elige tu antojo favorito. Cada botón abre WhatsApp con tu producto listo para confirmar
            dirección y entrega.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-7">
          {PRODUCTS.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
