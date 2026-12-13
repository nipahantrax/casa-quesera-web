import React from 'react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { href: '#quesos', label: 'Quesos' },
  { href: '#yogures', label: 'Yogures' },
  { href: '#leches', label: 'Leches' },
  { href: '#derivados', label: 'Derivados' },
  { href: '#combos', label: 'Combos' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDFBF6]/95 backdrop-blur-sm border-b border-[#D8B982]/80 shadow-sm">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-3 sm:px-6 lg:px-8 py-2"
      >
        {/* Logo izquierdo */}
        <a
          href="#inicio"
          aria-label={STORE_CONFIG.BUSINESS_NAME}
          className="flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8D4B20] rounded-full"
        >
          <img
            src={STORE_CONFIG.LOGO_URL}
            alt={`Logo de ${STORE_CONFIG.BUSINESS_NAME}`}
            width={48}
            height={48}
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover border border-[#8D4B20]/20"
          />
          <span className="hidden xl:inline font-serif-hero text-base font-extrabold text-[#2B1810]">
            {STORE_CONFIG.BUSINESS_NAME}
          </span>
        </a>

        {/* Enlaces en Desktop (lg+) */}
        <ul className="hidden lg:flex items-center text-sm font-semibold text-[#2B1810]">
          {NAV_LINKS.map((link, idx) => (
            <li key={link.href} className="flex items-center">
              {idx > 0 && (
                <span aria-hidden="true" className="mx-2.5 text-[#C2934A] text-xs select-none">
                  •
                </span>
              )}
              <a
                href={link.href}
                className="whitespace-nowrap py-1 text-[#2B1810]/90 transition-colors hover:text-[#8D4B20] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8D4B20] rounded"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Acciones derechas en todos los tamaños */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/"
            title="Entrar al Supermercado Virtual 3D (V2)"
            className="inline-flex items-center gap-1 rounded-full bg-[#3B1E0E] px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-extrabold text-[#F7B538] whitespace-nowrap border border-[#F7B538]/60 transition-colors hover:bg-[#5C2E0E]"
          >
            <span>V2</span>
            <span className="hidden sm:inline text-[#FFFDF7]/90 font-bold">Tienda 3D</span>
            <span className="sm:hidden text-[#FFFDF7]/90 font-bold">3D</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#24B858] px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white whitespace-nowrap shadow-sm transition-[background-color,transform] duration-200 hover:bg-[#1D9E4A] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
          >
            <span className="hidden sm:inline">Pedir por WhatsApp</span>
            <span className="sm:hidden">Pedir</span>
            <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </a>
        </div>
      </nav>

      {/* Barra rápida deslizable de secciones para Móvil y Tablet (< lg) */}
      <div className="lg:hidden border-t border-[#D8B982]/45 bg-[#FAF3E0]/90 px-3 py-1.5">
        <div className="no-scrollbar flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={`mob-${link.href}`}
              href={link.href}
              className="rounded-full bg-[#FFFDF7] border border-[#D8B982]/75 px-3 py-1 text-xs font-bold text-[#2B1810] hover:bg-[#F7B538]/25 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
