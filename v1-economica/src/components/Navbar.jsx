import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../config';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { href: '#nuestros-quesos', label: 'Nuestros Quesos' },
  { href: '#lacteos', label: 'Lácteos' },
  { href: '#combos', label: 'Combos' },
  { href: '#pedidos', label: 'Pedidos' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FDFBF6] border-b border-[#D8B982]/80 shadow-sm">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-8 py-2"
      >
        {/* Logo izquierdo (el emblema ya incluye "Casa Quesera") */}
        <a
          href="#inicio"
          aria-label={STORE_CONFIG.BUSINESS_NAME}
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8D4B20] rounded-full"
        >
          <img
            src={STORE_CONFIG.LOGO_URL}
            alt={`Logo de ${STORE_CONFIG.BUSINESS_NAME}`}
            width={54}
            height={54}
            className="h-11 w-11 sm:h-[54px] sm:w-[54px] rounded-full object-cover border border-[#8D4B20]/20"
          />
        </a>

        {/* Enlaces + Botón WhatsApp derecho (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center text-sm font-medium text-[#2B1810]">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href} className="flex items-center">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-3 text-[#C2934A] text-xs select-none"
                  >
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

          <a
            href="/"
            title="Entrar al Supermercado Virtual 3D (V2)"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3B1E0E] px-3.5 py-2 text-xs sm:text-sm font-extrabold text-[#F7B538] whitespace-nowrap border border-[#F7B538]/60 transition-colors hover:bg-[#5C2E0E]"
          >
            <span>V2</span>
            <span className="text-[#FFFDF7]/90 font-bold">Tienda 3D</span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#24B858] px-4 py-2 text-xs sm:text-sm font-bold text-white whitespace-nowrap shadow-sm transition-[background-color,transform] duration-200 hover:bg-[#1D9E4A] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B1810]"
          >
            <span>Pedir por WhatsApp</span>
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Botón CTA + menú en móvil */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <a
            href="/"
            title="Entrar al Supermercado Virtual 3D (V2)"
            className="inline-flex items-center rounded-full bg-[#3B1E0E] px-3 py-2 text-xs font-extrabold text-[#F7B538] border border-[#F7B538]/60"
          >
            V2 3D
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#24B858] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap shadow-sm transition-colors hover:bg-[#1D9E4A]"
          >
            <span>Pedir por WhatsApp</span>
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
          </a>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg text-[#2B1810] bg-[#FAF3E0] border border-[#D8B982]/70"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D8B982]/50 bg-[#FDFBF6] px-4 py-3">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#2B1810] hover:bg-[#FAF3E0]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
