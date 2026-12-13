import React, { useEffect, useId, useRef, useState } from 'react';

/**
 * Cascadas de queso derretido 1:1 sincronizadas exactamente con la geometría
 * de los estantes (Hero Countertop -> Estante 1 -> Estante 2 -> Mesón Base),
 * con física elástica sutil al hacer scroll a 60 FPS.
 */
export function CheeseCascades({ containerRef }) {
  const svgRef = useRef(null);
  const [coords, setCoords] = useState(null);
  const poolGradId = useId();
  const streamGradId = useId();
  const shadowFilterId = useId();

  useEffect(() => {
    const measure = () => {
      const root = containerRef.current;
      if (!root) return;

      const rootRect = root.getBoundingClientRect();
      // En móvil (md:hidden) el bloque de repisas desktop tiene height === 0
      if (rootRect.width === 0) return;

      const heroEl = document.querySelector('[data-cheese-anchor="hero"]');
      const shelf1El = root.querySelector('[data-cheese-anchor="shelf1"]');
      const shelf2El = root.querySelector('[data-cheese-anchor="shelf2"]');
      const bottomEl = document.querySelector('[data-cheese-anchor="bottom"]');

      if (!heroEl || !shelf1El || !shelf2El || !bottomEl) return;

      const hRect = heroEl.getBoundingClientRect();
      const s1 = shelf1El.getBoundingClientRect();
      const s2 = shelf2El.getBoundingClientRect();
      const bot = bottomEl.getBoundingClientRect();

      if (s1.height === 0 || s2.height === 0) return;

      setCoords({
        width: rootRect.width,
        height: Math.max(bot.top - rootRect.top + 32, 420),
        heroTop: hRect.top - rootRect.top + 6,
        shelf1Y: s1.top - rootRect.top + 6,
        shelf2Y: s2.top - rootRect.top + 6,
        bottomY: bot.top - rootRect.top + 6,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', measure, { passive: true });
    const t1 = setTimeout(measure, 250);
    const t2 = setTimeout(measure, 800);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [containerRef]);

  // Micro-elasticidad 60 FPS vinculada al scroll (sin re-renders de React)
  useEffect(() => {
    if (!coords) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;
    let lastScrollY = window.scrollY;
    let stretch = 0;
    let velocity = 0;

    const applyElasticity = () => {
      const svg = svgRef.current;
      if (!svg) return;
      const strands = svg.querySelectorAll('[data-cheese-elastic="true"]');
      const sy = 1 + stretch * 0.0024;
      const sx = 1 - Math.abs(stretch) * 0.002;
      strands.forEach((node) => {
        node.style.transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      });
    };

    const tick = () => {
      velocity = (velocity + -stretch * 0.16) * 0.78;
      stretch += velocity;
      applyElasticity();

      if (Math.abs(stretch) > 0.04 || Math.abs(velocity) > 0.04) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        stretch = 0;
        velocity = 0;
        applyElasticity();
        rafId = null;
      }
    };

    const onScroll = () => {
      const nowY = window.scrollY;
      const delta = nowY - lastScrollY;
      lastScrollY = nowY;
      velocity += Math.max(-14, Math.min(14, delta * 0.25));
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [coords]);

  if (!coords) return null;

  const { width, height, heroTop, shelf1Y, shelf2Y, bottomY } = coords;
  // Alineado exactamente entre las columnas de la repisa (max-w-5xl = 1024px centrado)
  const shelfWidth = Math.min(width, 1024);
  const shelfLeft = (width - shelfWidth) / 2;
  const rightX = shelfLeft + shelfWidth * 0.655;
  const leftX = shelfLeft + shelfWidth * 0.352;

  const buildCascadeSegment = (x, yStart, yEnd, topW = 34, waistW = 7, botW = 24) => {
    const h = yEnd - yStart;
    const c1 = yStart + h * 0.26;
    const mid = yStart + h * 0.56;
    const c2 = yStart + h * 0.82;
    return [
      `M ${x - topW} ${yStart}`,
      `L ${x + topW} ${yStart}`,
      `C ${x + topW * 0.65} ${c1}, ${x + waistW} ${mid - 16}, ${x + waistW} ${mid}`,
      `C ${x + waistW} ${mid + 24}, ${x + botW * 0.72} ${c2}, ${x + botW} ${yEnd}`,
      `L ${x - botW} ${yEnd}`,
      `C ${x - botW * 0.72} ${c2}, ${x - waistW} ${mid + 24}, ${x - waistW} ${mid}`,
      `C ${x - waistW} ${mid - 16}, ${x - topW * 0.65} ${c1}, ${x - topW} ${yStart}`,
      'Z',
    ].join(' ');
  };

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      className="hidden md:block pointer-events-none absolute inset-x-0 top-0 w-full z-20 overflow-visible"
      style={{ height: `${height}px` }}
    >
      <defs>
        <linearGradient id={poolGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5C3" />
          <stop offset="45%" stopColor="#FFE082" />
          <stop offset="85%" stopColor="#F5BD4E" />
          <stop offset="100%" stopColor="#E19A28" />
        </linearGradient>

        <linearGradient id={streamGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2B2" />
          <stop offset="45%" stopColor="#F8D26A" />
          <stop offset="100%" stopColor="#E5A232" />
        </linearGradient>

        <filter id={shadowFilterId} x="-25%" y="-10%" width="150%" height="130%">
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="3.5"
            floodColor="#5B3618"
            floodOpacity="0.24"
          />
        </filter>
      </defs>

      {/* ====================================================================
          CASCADA DERECHA PRINCIPAL (Hero -> Estante 1 -> Estante 2 -> Mesón)
         ==================================================================== */}
      <ellipse
        cx={rightX - 18}
        cy={heroTop + 2}
        rx="74"
        ry="14"
        fill={`url(#${poolGradId})`}
        filter={`url(#${shadowFilterId})`}
      />

      <g
        data-cheese-elastic="true"
        style={{ transformOrigin: `${rightX}px ${heroTop}px` }}
        filter={`url(#${shadowFilterId})`}
      >
        <path
          d={buildCascadeSegment(rightX, heroTop + 6, shelf1Y, 44, 11, 30)}
          fill={`url(#${streamGradId})`}
        />
        <path
          d={`M ${rightX - 10} ${heroTop + 18} Q ${rightX - 3} ${(heroTop + shelf1Y) / 2} ${rightX - 5} ${shelf1Y - 12}`}
          fill="none"
          stroke="rgba(255,253,247,0.72)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d={`M ${rightX + 26} ${heroTop + 8} Q ${rightX + 16} ${(heroTop + shelf1Y) / 2} ${rightX + 18} ${shelf1Y - 6}`}
          fill="none"
          stroke="#F3BE52"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      <ellipse
        cx={rightX}
        cy={shelf1Y + 2}
        rx="54"
        ry="10"
        fill={`url(#${poolGradId})`}
        filter={`url(#${shadowFilterId})`}
      />

      <g
        data-cheese-elastic="true"
        style={{ transformOrigin: `${rightX}px ${shelf1Y}px` }}
        filter={`url(#${shadowFilterId})`}
      >
        <path
          d={buildCascadeSegment(rightX, shelf1Y + 8, shelf2Y, 26, 6.5, 22)}
          fill={`url(#${streamGradId})`}
        />
        <path
          d={`M ${rightX - 3} ${shelf1Y + 20} L ${rightX - 2} ${shelf2Y - 14}`}
          fill="none"
          stroke="rgba(255,253,247,0.7)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      <ellipse
        cx={rightX}
        cy={shelf2Y + 2}
        rx="38"
        ry="9"
        fill={`url(#${poolGradId})`}
        filter={`url(#${shadowFilterId})`}
      />

      <g
        data-cheese-elastic="true"
        style={{ transformOrigin: `${rightX}px ${shelf2Y}px` }}
        filter={`url(#${shadowFilterId})`}
      >
        <path
          d={buildCascadeSegment(rightX, shelf2Y + 8, bottomY, 22, 6, 36)}
          fill={`url(#${streamGradId})`}
        />
        <path
          d={`M ${rightX - 2} ${shelf2Y + 18} L ${rightX - 3} ${bottomY - 10}`}
          fill="none"
          stroke="rgba(255,253,247,0.68)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      <ellipse
        cx={rightX}
        cy={bottomY + 3}
        rx="68"
        ry="11"
        fill={`url(#${poolGradId})`}
        filter={`url(#${shadowFilterId})`}
      />

      {/* ====================================================================
          CASCADA IZQUIERDA SECUNDARIA (Estante 1 -> Estante 2 -> Mesón)
         ==================================================================== */}
      <ellipse
        cx={leftX}
        cy={shelf1Y + 2}
        rx="44"
        ry="9"
        fill={`url(#${poolGradId})`}
        filter={`url(#${shadowFilterId})`}
      />

      <g
        data-cheese-elastic="true"
        style={{ transformOrigin: `${leftX}px ${shelf1Y}px` }}
        filter={`url(#${shadowFilterId})`}
      >
        <path
          d={buildCascadeSegment(leftX, shelf1Y + 6, shelf2Y, 22, 5, 18)}
          fill={`url(#${streamGradId})`}
        />
        <path
          d={`M ${leftX - 2} ${shelf1Y + 18} L ${leftX - 1.5} ${shelf2Y - 12}`}
          fill="none"
          stroke="rgba(255,253,247,0.7)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <ellipse
        cx={leftX}
        cy={shelf2Y + 2}
        rx="32"
        ry="8.5"
        fill={`url(#${poolGradId})`}
        filter={`url(#${shadowFilterId})`}
      />

      <g
        data-cheese-elastic="true"
        style={{ transformOrigin: `${leftX}px ${shelf2Y}px` }}
        filter={`url(#${shadowFilterId})`}
      >
        <path
          d={buildCascadeSegment(leftX, shelf2Y + 7, bottomY, 18, 5, 28)}
          fill={`url(#${streamGradId})`}
        />
      </g>

      <ellipse
        cx={leftX}
        cy={bottomY + 3}
        rx="54"
        ry="10"
        fill={`url(#${poolGradId})`}
        filter={`url(#${shadowFilterId})`}
      />
    </svg>
  );
}
