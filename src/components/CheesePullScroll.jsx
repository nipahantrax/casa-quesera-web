import React, { useEffect, useRef } from 'react';

/**
 * Efecto Estrella: "Cheese Pull" vinculado al scroll (60 FPS).
 * - Actualiza atributos SVG directamente vía refs sin re-renders por frame.
 * - Simula elasticidad real al frenar el scroll (spring physics + necking).
 * - Se detiene automáticamente cuando la velocidad y deformación llegan a reposo.
 * - Respeta prefers-reduced-motion.
 */
export function CheesePullScroll() {
  const mainStrandRef = useRef(null);
  const glossStrandRef = useRef(null);
  const thinStrandLeftRef = useRef(null);
  const thinStrandRightRef = useRef(null);
  const dripHeadRef = useRef(null);
  const progressGlowRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = null;
    let lastScrollY = window.scrollY;
    let currentProgress = 0;
    let targetProgress = 0;
    let springStretch = 0;
    let springVelocity = 0;

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      return Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const drawPaths = (progress, elasticOffset) => {
      // Altura total del hilo en coordenadas del viewBox (0..1000)
      // Arranca visible desde el Hero (min 155) y se estira hasta 935 al bajar
      const baseLength = 155 + progress * 765;
      const tipY = Math.max(120, Math.min(965, baseLength + elasticOffset * 2.4));

      // "Necking" físico: mientras más se estira el queso, más fino y tenso se vuelve en el centro
      const tension = Math.min(1, progress * 0.85 + Math.abs(elasticOffset) * 0.015);
      const neckWaist = 16 - tension * 7.5; // de 16 a ~8.5 unidades de ancho medio
      const sway = Math.sin(progress * Math.PI * 3.2) * (10 - tension * 4) + elasticOffset * 0.45;
      const centerX = 64;

      const mid1Y = tipY * 0.34;
      const mid2Y = tipY * 0.68;

      // Hilo principal grueso y cremoso (forma cerrada con cintura elástica y punta redondeada)
      const topHalfW = 28;
      const tipRadius = Math.max(6.5, 13 - tension * 4.5);

      const mainD = [
        `M ${centerX - topHalfW} 0`,
        `L ${centerX + topHalfW} 0`,
        `C ${centerX + topHalfW * 0.72} ${mid1Y * 0.55}, ${centerX + neckWaist + sway * 0.4} ${mid1Y}, ${centerX + neckWaist * 0.85 + sway} ${mid2Y}`,
        `C ${centerX + neckWaist * 0.65 + sway * 0.7} ${tipY - tipRadius * 2.2}, ${centerX + tipRadius + sway * 0.2} ${tipY - tipRadius}, ${centerX + sway * 0.2} ${tipY}`,
        `C ${centerX - tipRadius + sway * 0.2} ${tipY - tipRadius}, ${centerX - neckWaist * 0.65 + sway * 0.7} ${tipY - tipRadius * 2.2}, ${centerX - neckWaist * 0.85 + sway} ${mid2Y}`,
        `C ${centerX - neckWaist + sway * 0.4} ${mid1Y}, ${centerX - topHalfW * 0.72} ${mid1Y * 0.55}, ${centerX - topHalfW} 0`,
        'Z',
      ].join(' ');

      // Brillo especular cremoso a lo largo del hilo principal
      const glossD = [
        `M ${centerX - 8} 10`,
        `C ${centerX - 5} ${mid1Y * 0.7}, ${centerX - 3 + sway * 0.5} ${mid1Y}, ${centerX - 2 + sway * 0.88} ${mid2Y}`,
        `Q ${centerX - 1 + sway * 0.45} ${tipY - 24}, ${centerX + sway * 0.18} ${tipY - 10}`,
      ].join(' ');

      // Hebra secundaria izquierda (se separa suavemente del cuerpo principal)
      const leftSpread = 18 + Math.sin(progress * Math.PI * 2) * 8 + Math.abs(elasticOffset) * 0.3;
      const leftEnd = Math.max(95, tipY * 0.78);
      const thinLeftD = [
        `M ${centerX - 22} 0`,
        `C ${centerX - 24 - leftSpread * 0.4} ${leftEnd * 0.35}, ${centerX - 12 - leftSpread + sway * 0.6} ${leftEnd * 0.65}, ${centerX - 7 + sway * 0.3} ${leftEnd}`,
      ].join(' ');

      // Hebra secundaria derecha
      const rightSpread = 15 + Math.cos(progress * Math.PI * 2.4) * 7 + Math.abs(elasticOffset) * 0.25;
      const rightEnd = Math.max(110, tipY * 0.86);
      const thinRightD = [
        `M ${centerX + 21} 0`,
        `C ${centerX + 23 + rightSpread * 0.45} ${rightEnd * 0.38}, ${centerX + 10 + rightSpread + sway * 0.5} ${rightEnd * 0.7}, ${centerX + 6 + sway * 0.25} ${rightEnd}`,
      ].join(' ');

      if (mainStrandRef.current) mainStrandRef.current.setAttribute('d', mainD);
      if (glossStrandRef.current) glossStrandRef.current.setAttribute('d', glossD);
      if (thinStrandLeftRef.current) thinStrandLeftRef.current.setAttribute('d', thinLeftD);
      if (thinStrandRightRef.current) thinStrandRightRef.current.setAttribute('d', thinRightD);

      if (dripHeadRef.current) {
        dripHeadRef.current.setAttribute('cx', String(centerX + sway * 0.2));
        dripHeadRef.current.setAttribute('cy', String(tipY + 2));
        dripHeadRef.current.setAttribute('rx', String(tipRadius * 0.95));
        dripHeadRef.current.setAttribute(
          'ry',
          String(tipRadius * (1.22 + Math.min(0.45, Math.abs(elasticOffset) * 0.02)))
        );
      }

      if (progressGlowRef.current) {
        progressGlowRef.current.setAttribute('cy', String(tipY - 4));
        progressGlowRef.current.setAttribute('cx', String(centerX + sway * 0.2));
      }
    };

    targetProgress = getScrollProgress();
    currentProgress = targetProgress;
    drawPaths(currentProgress, 0);

    if (prefersReducedMotion) {
      const onReducedScroll = () => {
        drawPaths(getScrollProgress(), 0);
      };
      window.addEventListener('scroll', onReducedScroll, { passive: true });
      return () => window.removeEventListener('scroll', onReducedScroll);
    }

    const tick = () => {
      // Interpolación suave hacia el progreso objetivo
      currentProgress += (targetProgress - currentProgress) * 0.18;

      // Física de resorte elástico para el rebote del queso al frenar
      const stiffness = 0.14;
      const damping = 0.78;
      springVelocity = (springVelocity + -springStretch * stiffness) * damping;
      springStretch += springVelocity;

      drawPaths(currentProgress, springStretch);

      const isSettled =
        Math.abs(targetProgress - currentProgress) < 0.0006 &&
        Math.abs(springStretch) < 0.05 &&
        Math.abs(springVelocity) < 0.05;

      if (!isSettled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const nowY = window.scrollY;
      const deltaY = nowY - lastScrollY;
      lastScrollY = nowY;

      targetProgress = getScrollProgress();
      // Impulso elástico proporcional a la velocidad del scroll (limitado para evitar deformación extrema)
      const impulse = Math.max(-18, Math.min(18, deltaY * 0.22));
      springVelocity += impulse * 0.45;
      startLoop();
    };

    const onResize = () => {
      targetProgress = getScrollProgress();
      startLoop();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 right-0 sm:right-2 lg:right-4 z-[5] w-12 sm:w-16 lg:w-24 opacity-85 sm:opacity-95"
    >
      <svg
        viewBox="0 0 128 1000"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="cheeseMeltGrad" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#FFE28A" />
            <stop offset="32%" stopColor="#FFD166" />
            <stop offset="72%" stopColor="#F4A236" />
            <stop offset="100%" stopColor="#DF8317" />
          </linearGradient>

          <linearGradient id="cheeseStrandSub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD166" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#F4A236" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#B5651D" stopOpacity="0.55" />
          </linearGradient>

          <radialGradient id="cheeseDropGlow" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#FFD166" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F4A236" stopOpacity="0" />
          </radialGradient>

          <filter id="cheeseSoftShadow" x="-30%" y="-10%" width="160%" height="120%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="5"
              floodColor="#8D4B20"
              floodOpacity="0.22"
            />
          </filter>
        </defs>

        {/* Halo suave detrás de la gota */}
        <circle
          ref={progressGlowRef}
          cx="64"
          cy="150"
          r="26"
          fill="url(#cheeseDropGlow)"
        />

        {/* Hebras finas secundarias */}
        <path
          ref={thinStrandLeftRef}
          d="M 42 0 L 42 120"
          fill="none"
          stroke="url(#cheeseStrandSub)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          ref={thinStrandRightRef}
          d="M 85 0 L 85 130"
          fill="none"
          stroke="url(#cheeseStrandSub)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Hilo principal de queso fundido */}
        <path
          ref={mainStrandRef}
          d="M 36 0 L 92 0 L 64 155 Z"
          fill="url(#cheeseMeltGrad)"
          filter="url(#cheeseSoftShadow)"
        />

        {/* Gota elástica en la punta */}
        <ellipse
          ref={dripHeadRef}
          cx="64"
          cy="155"
          rx="11"
          ry="14"
          fill="url(#cheeseMeltGrad)"
        />

        {/* Brillo especular cremoso */}
        <path
          ref={glossStrandRef}
          d="M 56 10 L 62 145"
          fill="none"
          stroke="rgba(255, 253, 247, 0.72)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
