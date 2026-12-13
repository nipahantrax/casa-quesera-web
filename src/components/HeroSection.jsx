import React from 'react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  return (
    <section id="inicio" className="relative bg-[#EAE2D5]">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden">
        {/* Escena de escritorio: imagen panorámica de cocina artesanal con centro limpio */}
        <div className="hidden md:block relative min-h-[430px] lg:min-h-[490px] xl:min-h-[530px]">
          <img
            src={STORE_CONFIG.HERO_SCENE_URL}
            alt="Mesa artesanal de Casa Quesera con quesos frescos y sándwich con queso derretido"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-bottom"
          />

          {/* Halo crema suave en el centro superior para garantizar lectura editorial limpia */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 42% 72% at 50% 42%, rgba(234,226,213,0.92) 48%, rgba(234,226,213,0.42) 76%, rgba(234,226,213,0) 100%)',
            }}
          />

          {/* Bloque tipográfico central exacto 1:1 */}
          <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center px-6 pt-12 pb-28 lg:pt-16 lg:pb-36">
            <h1 className="font-serif-hero text-3xl lg:text-[2.65rem] font-extrabold uppercase leading-[1.12] tracking-tight text-[#2B1810]">
              {STORE_CONFIG.HERO_TITLE}
            </h1>

            <p className="font-script-slogan mt-2 text-2xl lg:text-[2.1rem] text-[#7C4823]">
              {STORE_CONFIG.SLOGAN}
            </p>

            <p className="mt-2.5 text-xs lg:text-sm font-medium text-[#3D2518]">
              {STORE_CONFIG.HERO_SUBTITLE}
            </p>

            <div className="mt-5 flex items-center justify-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#24B858] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-[background-color,transform] duration-200 hover:bg-[#1D9E4A] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
              >
                <span>Pedir por WhatsApp</span>
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#combos"
                className="inline-flex items-center justify-center rounded-lg border border-[#7C4823]/45 bg-[#FBF6EC]/95 px-5 py-2.5 text-sm font-semibold text-[#2B1810] shadow-sm transition-[background-color,border-color,transform] duration-200 hover:bg-white hover:border-[#7C4823] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C4823]"
              >
                Ver Combos Tentadores
              </a>
            </div>
          </div>
        </div>

        {/* Versión Móvil limpia (< md): texto legible arriba + escena completa */}
        <div className="md:hidden">
          <div className="px-4 pt-7 pb-5 text-center bg-gradient-to-b from-[#F2ECE0] to-[#EAE2D5]">
            <h1 className="font-serif-hero text-2xl sm:text-3xl font-extrabold uppercase leading-tight text-[#2B1810]">
              {STORE_CONFIG.HERO_TITLE}
            </h1>
            <p className="font-script-slogan mt-1.5 text-2xl text-[#7C4823]">
              {STORE_CONFIG.SLOGAN}
            </p>
            <p className="mt-2 text-xs font-medium text-[#3D2518]">
              {STORE_CONFIG.HERO_SUBTITLE}
            </p>
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#24B858] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1D9E4A]"
              >
                <span>Pedir por WhatsApp</span>
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#combos-mobile"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg border border-[#7C4823]/45 bg-[#FBF6EC] px-5 py-2.5 text-sm font-semibold text-[#2B1810]"
              >
                Ver Combos Tentadores
              </a>
            </div>
          </div>

          <div className="relative w-full overflow-hidden">
            <img
              src={STORE_CONFIG.HERO_SCENE_URL}
              alt="Tabla de quesos y sándwich con queso fundido de Casa Quesera"
              className="w-full h-48 sm:h-64 object-cover object-bottom"
            />
          </div>
        </div>
      </div>

      {/* Mesón / barra de madera divisoria del Hero (z-[5] para que la cascada z-20 derrame encima) */}
      <div
        data-cheese-anchor="hero"
        className="relative z-[5] w-full"
      >
        <div className="h-2.5 sm:h-3 w-full wood-plank-top" />
        <div className="h-5 sm:h-7 w-full wood-plank-front shelf-shadow border-t border-[#D8B282]/35" />
      </div>
    </section>
  );
}
