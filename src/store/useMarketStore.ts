import { create } from 'zustand';
import {
  CameraZone,
  CartEntry,
  StationZone,
  ZONES_CATALOG,
} from '../config/storeConfig';

interface SpotlightCoords {
  x: string;
  y: string;
}

interface MarketState {
  cameraState: CameraZone;
  flyingToZone: StationZone | null;
  lastZoneBeforeCheckout: CameraZone;
  selectedProductIndex: number;
  activeSpotlight: SpotlightCoords | null;

  fridgeOpen: boolean;
  mistBurstKey: number;
  gyroEnabled: boolean;
  showWelcome: boolean;

  cart: CartEntry[];
  cartBounceKey: number;

  startZoneFlight: (zone: StationZone) => void;
  finishZoneFlight: (zone: StationZone) => void;
  returnToOverview: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  setSelectedProductIndex: (idx: number) => void;
  setActiveSpotlight: (spot: SpotlightCoords | null) => void;
  setFridgeOpen: (open: boolean) => void;
  toggleFridge: () => void;
  setGyroEnabled: (enabled: boolean) => void;
  dismissWelcome: () => void;
  addToCart: (entry: CartEntry) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
}

export const useMarketStore = create<MarketState>((set, get) => ({
  cameraState: 'overview',
  flyingToZone: null,
  lastZoneBeforeCheckout: 'overview',
  selectedProductIndex: 0,
  activeSpotlight: null,

  fridgeOpen: false,
  mistBurstKey: 0,
  gyroEnabled: false,
  showWelcome: true,

  cart: [],
  cartBounceKey: 0,

  startZoneFlight: (zone) => {
    set({
      showWelcome: false,
      selectedProductIndex: 0,
      activeSpotlight: ZONES_CATALOG[zone]?.products?.[0]?.spotlight || null,
      cameraState: 'overview',
      flyingToZone: zone,
      fridgeOpen: false,
    });
  },

  finishZoneFlight: (zone) => {
    if (get().flyingToZone !== zone) return;
    set({
      cameraState: zone,
      flyingToZone: null,
    });
  },

  returnToOverview: () =>
    set({
      cameraState: 'overview',
      flyingToZone: null,
      fridgeOpen: false,
      activeSpotlight: null,
    }),

  openCheckout: () => {
    const cur = get().cameraState;
    set({
      lastZoneBeforeCheckout: cur !== 'checkout' ? cur : 'overview',
      cameraState: 'checkout',
      flyingToZone: null,
    });
  },

  closeCheckout: () =>
    set((s) => ({
      cameraState: s.lastZoneBeforeCheckout || 'overview',
    })),

  setSelectedProductIndex: (idx) => set({ selectedProductIndex: idx }),
  setActiveSpotlight: (spot) => set({ activeSpotlight: spot }),

  setFridgeOpen: (open) =>
    set((s) => ({
      fridgeOpen: open,
      mistBurstKey: open ? s.mistBurstKey + 1 : s.mistBurstKey,
    })),

  toggleFridge: () =>
    set((s) => {
      const next = !s.fridgeOpen;
      return {
        fridgeOpen: next,
        mistBurstKey: next ? s.mistBurstKey + 1 : s.mistBurstKey,
      };
    }),

  setGyroEnabled: (enabled) => set({ gyroEnabled: enabled }),
  dismissWelcome: () => set({ showWelcome: false }),

  addToCart: (entry) =>
    set((s) => {
      const existing = s.cart.find((it) => it.key === entry.key);
      const nextCart = existing
        ? s.cart.map((it) =>
            it.key === entry.key ? { ...it, quantity: it.quantity + entry.quantity } : it
          )
        : [...s.cart, entry];
      return {
        cart: nextCart,
        cartBounceKey: s.cartBounceKey + 1,
      };
    }),

  updateQty: (key, qty) =>
    set((s) => ({
      cart:
        qty <= 0
          ? s.cart.filter((it) => it.key !== key)
          : s.cart.map((it) => (it.key === key ? { ...it, quantity: qty } : it)),
    })),

  removeItem: (key) =>
    set((s) => ({
      cart: s.cart.filter((it) => it.key !== key),
    })),
}));
