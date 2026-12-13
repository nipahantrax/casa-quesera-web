import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  DoorOpen,
  ShoppingBag,
  Smartphone,
  X,
} from 'lucide-react';
import {
  NAV_ZONES,
  StationZone,
  STORE_CONFIG,
  ZONES_CATALOG,
} from '../config/storeConfig';
import { useMarketStore } from '../store/useMarketStore';
import { TopMarketNav } from './TopMarketNav';
import { MarketCubeStage } from './MarketCubeStage';
import { ProductSelectorPanel } from './ProductSelectorPanel';
import { CheckoutGlassModal } from './CheckoutGlassModal';

export type LayoutMode = 'desktop' | 'compact-landscape' | 'tablet-portrait' | 'mobile';

function computeViewportLayout(): {
  width: number;
  height: number;
  aspect: number;
  layoutMode: LayoutMode;
} {
  if (typeof window === 'undefined') {
    return { width: 1280, height: 800, aspect: 1.6, layoutMode: 'desktop' };
  }
  const width = window.innerWidth;
  const height = window.innerHeight;
  const aspect = width / Math.max(1, height);

  let layoutMode: LayoutMode = 'desktop';
  if (width < 600 && aspect < 1.05) {
    layoutMode = 'mobile';
  } else if (height < 560 && aspect >= 1.05) {
    layoutMode = 'compact-landscape';
  } else if (width < 960 || aspect < 1.05) {
    layoutMode = 'tablet-portrait';
  }

  return { width, height, aspect, layoutMode };
}
export function MarketStage() {
  const cameraState = useMarketStore((s) => s.cameraState);
  const flyingToZone = useMarketStore((s) => s.flyingToZone);
  const selectedProductIndex = useMarketStore((s) => s.selectedProductIndex);
  const fridgeOpen = useMarketStore((s) => s.fridgeOpen);
  const gyroEnabled = useMarketStore((s) => s.gyroEnabled);
  const showWelcome = useMarketStore((s) => s.showWelcome);
  const cart = useMarketStore((s) => s.cart);
  const cartBounceKey = useMarketStore((s) => s.cartBounceKey);

  const startZoneFlight = useMarketStore((s) => s.startZoneFlight);
  const returnToOverview = useMarketStore((s) => s.returnToOverview);
  const openCheckout = useMarketStore((s) => s.openCheckout);
  const closeCheckout = useMarketStore((s) => s.closeCheckout);
  const setSelectedProductIndex = useMarketStore((s) => s.setSelectedProductIndex);
  const setActiveSpotlight = useMarketStore((s) => s.setActiveSpotlight);
  const setFridgeOpen = useMarketStore((s) => s.setFridgeOpen);
  const toggleFridge = useMarketStore((s) => s.toggleFridge);
  const setGyroEnabled = useMarketStore((s) => s.setGyroEnabled);
  const dismissWelcome = useMarketStore((s) => s.dismissWelcome);
  const addToCart = useMarketStore((s) => s.addToCart);
  const updateQty = useMarketStore((s) => s.updateQty);
  const removeItem = useMarketStore((s) => s.removeItem);

  const [viewport, setViewport] = useState(computeViewportLayout);

  useEffect(() => {
    const onResize = () => setViewport(computeViewportLayout());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { layoutMode } = viewport;
  const isBottomSheet = layoutMode === 'mobile' || layoutMode === 'tablet-portrait';

  // Abre la puerta de vidrio 3D 250ms después de entrar a Yogures
  useEffect(() => {
    if (cameraState === 'yogures') {
      setFridgeOpen(false);
      const t = setTimeout(() => {
        setFridgeOpen(true);
      }, 250);
      return () => clearTimeout(t);
    }
    setFridgeOpen(false);
  }, [cameraState, setFridgeOpen]);

  const handleNavSelect = useCallback(
    (target: string) => {
      if (target === 'overview') {
        returnToOverview();
      } else if (target === 'checkout') {
        openCheckout();
      } else {
        startZoneFlight(target as StationZone);
      }
    },
    [returnToOverview, openCheckout, startZoneFlight]
  );

  const handleToggleGyro = async () => {
    if (!gyroEnabled && typeof (DeviceOrientationEvent as any)?.requestPermission === 'function') {
      try {
        const perm = await (DeviceOrientationEvent as any).requestPermission();
        if (perm !== 'granted') return;
      } catch {
        return;
      }
    }
    setGyroEnabled(!gyroEnabled);
  };

  const isStation =
    cameraState !== 'overview' && cameraState !== 'checkout' && !flyingToZone;
  const activeZoneKey = isStation ? (cameraState as StationZone) : null;
  const activeZoneData = activeZoneKey ? ZONES_CATALOG[activeZoneKey] : null;
  const activeNavMeta = NAV_ZONES.find((z) => z.id === activeZoneKey);
  const totalCount = cart.reduce((acc, it) => acc + it.quantity, 0);

  return (
    <div className="fixed inset-0 h-[100dvh] w-full overflow-hidden bg-[#2B1810] select-none">
      {/* ====================================================================
          CAPA BASE 0: HABITACIÓN CÚBICA 3D DE 4 PAREDES (CON PUERTA FÍSICA 3D)
         ==================================================================== */}
      <MarketCubeStage viewport={viewport} />

      {/* Viñeta editorial sutil detrás del panel izquierdo al entrar a una estación */}
      {activeZoneKey && !isBottomSheet && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-0 w-[390px] xl:w-[430px] z-10 bg-gradient-to-r from-[#2B1810]/34 via-[#2B1810]/12 to-transparent"
        />
      )}

      {/* Barra flotante superior Glassmorphism */}
      <TopMarketNav
        activeZone={flyingToZone || cameraState}
        onSelectZone={handleNavSelect}
        onOpenCheckout={openCheckout}
        cartCount={totalCount}
      />

      {/* Banner de bienvenida sutil en 360° overview */}
      <AnimatePresence>
        {cameraState === 'overview' && !flyingToZone && showWelcome && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 z-30 w-[90%] max-w-md glass-warm rounded-2xl px-7 py-2 text-center"
          >
            <button
              type="button"
              onClick={dismissWelcome}
              aria-label="Cerrar bienvenida"
              className="absolute right-2.5 top-2 text-[#3B1E0E]/55 hover:text-[#3B1E0E] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-[#3B1E0E]">
              ¡BIENVENIDO AL SHOWROOM 360° DE {STORE_CONFIG.BUSINESS_NAME.toUpperCase()}!
            </p>
            <p className="text-[11px] sm:text-xs text-[#8D4B20] font-medium">
              Gira la tienda a tu alrededor o toca una sección para acercarte
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Panel selector Glassmorphism (izquierda en md+, hoja inferior en móvil) */}
      <AnimatePresence mode="wait">
        {activeZoneData && (
          <ProductSelectorPanel
            key={activeZoneKey}
            zoneData={activeZoneData}
            selectedProductIndex={selectedProductIndex}
            onSelectProductIndex={setSelectedProductIndex}
            onSpotlightChange={setActiveSpotlight}
            onClose={returnToOverview}
            onAddToCart={addToCart}
            onOpenCheckout={openCheckout}
            layoutMode={layoutMode}
          />
        )}
      </AnimatePresence>

      {/* Controles flotantes derechos dentro de cada estación (desktop y móvil horizontal) */}
      <AnimatePresence>
        {activeZoneKey && !isBottomSheet && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.28 }}
            className="fixed right-3 lg:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-end gap-2"
          >
            <button
              type="button"
              onClick={returnToOverview}
              className="inline-flex items-center gap-2 rounded-full bg-[#3B1E0E]/90 hover:bg-[#3B1E0E] border border-[#F7B538]/45 px-4 py-2 text-xs font-bold text-[#FFFDF7] transition-transform hover:-translate-x-0.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al 360°</span>
            </button>

            {activeNavMeta && (
              <button
                type="button"
                onClick={() => handleNavSelect(activeNavMeta.next)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#F7B538] hover:bg-[#F4A236] border border-[#FFFDF7]/60 px-4 py-2.5 text-left text-xs font-extrabold text-[#3B1E0E] transition-transform hover:-translate-x-0.5 cursor-pointer"
              >
                <div>
                  <span className="block text-[10px] font-bold text-[#5C2E0E]">
                    Siguiente sección:
                  </span>
                  <span>{activeNavMeta.nextLabel}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#3B1E0E]" />
              </button>
            )}

            {activeZoneKey === 'yogures' && (
              <button
                type="button"
                onClick={toggleFridge}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-[#3B1E0E] hover:bg-[#FFFDF7] cursor-pointer"
              >
                <DoorOpen className="w-3.5 h-3.5 text-[#8D4B20]" />
                <span>{fridgeOpen ? 'Cerrar heladera' : 'Abrir heladera'}</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          FILA INFERIOR ÚNICA FLEX (0 COLISIONES EN MÓVIL, TABLET Y DESKTOP)
         ==================================================================== */}
      <div className="pointer-events-none fixed bottom-2.5 sm:bottom-4 inset-x-2.5 sm:inset-x-5 z-40 pb-[env(safe-area-inset-bottom,0px)] flex items-end justify-between gap-2 sm:gap-4">
        {/* Izquierda: Giroscopio en móvil/tablet portrait (overview) o controles móviles/tablet dentro de estación */}
        {cameraState === 'overview' ? (
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleToggleGyro}
              className={`pointer-events-auto lg:hidden inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-bold cursor-pointer ${
                gyroEnabled
                  ? 'bg-[#F7B538] text-[#3B1E0E] border border-[#FFFDF7]/60'
                  : 'glass-pill text-[#3B1E0E]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Giroscopio</span>
            </button>
            <div className="hidden lg:block w-36" />
          </div>
        ) : activeZoneKey && isBottomSheet ? (
          <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={returnToOverview}
              className="inline-flex items-center gap-1 rounded-full bg-[#3B1E0E]/92 border border-[#F7B538]/45 px-3 py-2 text-[11px] font-bold text-[#FFFDF7] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>360°</span>
            </button>
            {activeZoneKey === 'yogures' && (
              <button
                type="button"
                onClick={toggleFridge}
                aria-label={fridgeOpen ? 'Cerrar heladera' : 'Abrir heladera'}
                className="glass-pill inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-bold text-[#3B1E0E] cursor-pointer"
              >
                <DoorOpen className="w-3.5 h-3.5 text-[#8D4B20]" />
                {layoutMode === 'tablet-portrait' && (
                  <span>{fridgeOpen ? 'Cerrar' : 'Abrir'}</span>
                )}
              </button>
            )}
            {activeNavMeta && (
              <button
                type="button"
                onClick={() => handleNavSelect(activeNavMeta.next)}
                className="inline-flex items-center gap-1 rounded-full bg-[#F7B538] border border-[#FFFDF7]/60 px-3 py-2 text-[11px] font-extrabold text-[#3B1E0E] cursor-pointer"
              >
                <span>
                  {layoutMode === 'tablet-portrait'
                    ? activeNavMeta.nextLabel
                    : activeNavMeta.nextLabel.split(' ')[0]}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div />
        )}

        {/* Centro: Indicador sutil de recorrido 360° */}
        {cameraState === 'overview' && !flyingToZone ? (
          <div className="flex-1 flex justify-center min-w-0">
            <div className="pointer-events-auto glass-pill rounded-full px-3 sm:px-4 py-1.5 flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-[#3B1E0E] whitespace-nowrap overflow-hidden">
              <Compass className="w-3.5 h-3.5 text-[#8D4B20] shrink-0" />
              <span className="md:hidden">Gira 360°</span>
              <span className="hidden md:inline">
                Arrastra 360° para recorrer Casa Quesera • Toca una sección para acercarte
              </span>
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* Derecha: Tu pedido (N) */}
        <motion.button
          key={cartBounceKey}
          type="button"
          onClick={openCheckout}
          initial={cartBounceKey > 0 ? { scale: 1.15 } : false}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 16 }}
          className="pointer-events-auto shrink-0 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] border border-[#199E4B] px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold text-[#082613] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF7]"
        >
          <span>Tu pedido ({totalCount})</span>
          <ShoppingBag className="w-4 h-4 shrink-0" />
        </motion.button>
      </div>

      {/* Modal de Checkout (desenfoca el showroom 360° detrás) */}
      <AnimatePresence>
        {cameraState === 'checkout' && (
          <CheckoutGlassModal
            cart={cart}
            onUpdateQty={updateQty}
            onRemoveItem={removeItem}
            onAddSuggested={addToCart}
            onClose={closeCheckout}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
