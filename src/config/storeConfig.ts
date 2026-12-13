export type CameraZone =
  | 'overview'
  | 'yogures'
  | 'quesos'
  | 'queso-crema'
  | 'derivados'
  | 'combos'
  | 'checkout';

export type StationZone = Exclude<CameraZone, 'overview' | 'checkout'>;

export interface ProductVariant {
  id: string;
  label: string;
  image: string;
}

export interface ProductSize {
  id: string;
  label: string;
  price: number;
  variantOverride?: string;
  image?: string;
  spotlight?: { x: string; y: string };
}

export interface ProductItem {
  id: string;
  tabLabel?: string;
  name: string;
  badge?: string;
  spotlight?: { x: string; y: string };
  description: string;
  variantsLabel: string;
  variants: ProductVariant[];
  sizesLabel: string;
  sizes: ProductSize[];
}

export interface ZoneCatalogEntry {
  zoneTitle: string;
  scene: string;
  sceneOpen?: string;
  objectPosition: string;
  mobileObjectPosition: string;
  products: ProductItem[];
}

export interface Hotspot3D {
  id: string;
  zone: StationZone;
  label: string;
  position: [number, number, number];
}

export const STORE_CONFIG = {
  BUSINESS_NAME: 'Casa Quesera',
  TAGLINE: 'Quesos • Lácteos • Más',
  SLOGAN: 'Precio, sabor y calidad',
  WHATSAPP_NUMBER: '59176264631',
  CURRENCY: 'Bs.',
  DELIVERY_FEE: 10,
  LOGO_URL: '/images/logo-casa-quesera.jpg',
};

export const SCENES = {
  panorama360: '/assets/scenes/casa-quesera-360.webp',
  overview: '/assets/scenes/wall-norte-quesos.webp',
  yoguresClosed: '/assets/scenes/wall-oeste-yogures.webp',
  yoguresOpen: '/assets/scenes/wall-oeste-yogures.webp',
  quesos: '/assets/scenes/wall-norte-quesos.webp',
  quesoCrema: '/assets/scenes/wall-sur-queso-crema.webp',
  derivados: '/assets/scenes/wall-este-derivados.webp',
  combos: '/assets/scenes/wall-este-derivados.webp',
  ceiling: '/assets/scenes/room-ceiling.webp',
  floor: '/assets/scenes/room-floor.webp',
};

export interface CubeWallTarget {
  lookDir: [number, number, number];
  tangentRight: [number, number, number];
  desktopShiftU: number;
  desktopShiftV: number;
  mobileShiftU: number;
  mobileShiftV: number;
}

// 4 Hotspots anclados directamente sobre la cara interior frontal de cada pared (±7.6)
export const CUBE_HOTSPOTS_3D: Hotspot3D[] = [
  {
    id: 'hs-quesos',
    zone: 'quesos',
    label: 'Quesos',
    position: [0, -0.5, -7.6],
  },
  {
    id: 'hs-yogures',
    zone: 'yogures',
    label: 'Yogures',
    position: [-7.6, -0.35, 0],
  },
  {
    id: 'hs-queso-crema',
    zone: 'queso-crema',
    label: 'Queso Crema',
    position: [0, -0.45, 7.6],
  },
  {
    id: 'hs-derivados',
    zone: 'derivados',
    label: 'Derivados & Combos',
    position: [7.6, -0.35, 0],
  },
];

// Orientación perpendicular por pared + desplazamiento lateral para librar el panel izquierdo
export const CUBE_WALL_TARGETS: Record<StationZone, CubeWallTarget> = {
  quesos: {
    lookDir: [0, 0, -1],
    tangentRight: [1, 0, 0],
    desktopShiftU: -1.35,
    desktopShiftV: -0.15,
    mobileShiftU: 0,
    mobileShiftV: -0.85,
  },
  yogures: {
    lookDir: [-1, 0, 0],
    tangentRight: [0, 0, -1],
    desktopShiftU: -1.15,
    desktopShiftV: -0.1,
    mobileShiftU: 0.75,
    mobileShiftV: -0.75,
  },
  'queso-crema': {
    lookDir: [0, 0, 1],
    tangentRight: [-1, 0, 0],
    desktopShiftU: -1.35,
    desktopShiftV: -0.15,
    mobileShiftU: 0,
    mobileShiftV: -0.85,
  },
  derivados: {
    lookDir: [1, 0, 0],
    tangentRight: [0, 0, 1],
    desktopShiftU: -1.35,
    desktopShiftV: -0.1,
    mobileShiftU: 0,
    mobileShiftV: -0.7,
  },
  combos: {
    lookDir: [1, 0, 0],
    tangentRight: [0, 0, 1],
    desktopShiftU: -1.1,
    desktopShiftV: -0.55,
    mobileShiftU: 0,
    mobileShiftV: -1.05,
  },
};

export const YOGURT_DOOR_VIDEO_URL = '/assets/videos/yogurt-door-open.mp4';

/**
 * Convierte coordenadas UV equirectangulares (u horizontal 0..1, v_img vertical 0..1)
 * a coordenadas cartesianas 3D sobre la esfera de radio r=42.
 * Mantiene el anclaje exacto cuando la esfera gira con rotation={[0, -Math.PI/2, 0]}.
 */
function uvToSphereCartesian(u: number, vImg: number, radius = 42): [number, number, number] {
  const alpha = (u - 0.5) * Math.PI * 2;
  const beta = (0.5 - vImg) * Math.PI;
  const x = radius * Math.sin(alpha) * Math.cos(beta);
  const y = radius * Math.sin(beta);
  const z = -radius * Math.cos(alpha) * Math.cos(beta);
  return [Number(x.toFixed(2)), Number(y.toFixed(2)), Number(z.toFixed(2))];
}

// Coordenadas 3D exactas (r = 42) alineadas a cada mostrador de casa-quesera-360.webp
export const HOTSPOTS_3D: Hotspot3D[] = [
  {
    id: 'hs-yogures',
    zone: 'yogures',
    label: 'Yogures',
    position: uvToSphereCartesian(0.312, 0.51),
  },
  {
    id: 'hs-quesos',
    zone: 'quesos',
    label: 'Quesos',
    position: uvToSphereCartesian(0.428, 0.54),
  },
  {
    id: 'hs-queso-crema',
    zone: 'queso-crema',
    label: 'Queso Crema',
    position: uvToSphereCartesian(0.575, 0.51),
  },
  {
    id: 'hs-derivados',
    zone: 'derivados',
    label: 'Dulces & Derivados',
    position: uvToSphereCartesian(0.715, 0.50),
  },
];

// Destinos de vuelo 3D (incluye 'combos' apuntando a la zona de canastas inferiores en derivados)
export const ZONE_FLIGHT_TARGETS: Record<StationZone, [number, number, number]> = {
  yogures: uvToSphereCartesian(0.312, 0.51),
  quesos: uvToSphereCartesian(0.428, 0.54),
  'queso-crema': uvToSphereCartesian(0.575, 0.51),
  derivados: uvToSphereCartesian(0.715, 0.50),
  combos: uvToSphereCartesian(0.715, 0.57),
};

export const NAV_ZONES: Array<{
  id: StationZone;
  label: string;
  icon: 'cheese' | 'milk' | 'cup' | 'jar' | 'cart';
  next: StationZone | 'checkout';
  nextLabel: string;
}> = [
  { id: 'quesos', label: 'Quesos', icon: 'cheese', next: 'derivados', nextLabel: 'Derivados & Dulces' },
  { id: 'yogures', label: 'Yogures', icon: 'milk', next: 'queso-crema', nextLabel: 'Queso Crema' },
  { id: 'queso-crema', label: 'Queso Crema', icon: 'cup', next: 'quesos', nextLabel: 'Quesos Artesanales' },
  { id: 'derivados', label: 'Derivados', icon: 'jar', next: 'combos', nextLabel: 'Combos Especiales' },
  { id: 'combos', label: 'Combos', icon: 'cart', next: 'checkout', nextLabel: 'Confirmar Pedido' },
];

export const ZONES_CATALOG: Record<StationZone, ZoneCatalogEntry> = {
  yogures: {
    zoneTitle: 'Yogures Artesanales',
    scene: SCENES.yoguresClosed,
    sceneOpen: SCENES.yoguresOpen,
    objectPosition: '76% center',
    mobileObjectPosition: '82% 18%',
    products: [
      {
        id: 'yogur-artesanal',
        name: 'Yogur Artesanal Casa Quesera',
        badge: 'EL MÁS PEDIDO',
        description:
          'Fermentado lentamente con leche fresca seleccionada. Textura espesa, cremosa y fruta real en cada sorbo.',
        variantsLabel: 'Sabores',
        variants: [
          { id: 'frutilla', label: 'Frutilla', image: '/assets/products/yogur-frutilla.webp' },
          { id: 'durazno', label: 'Durazno', image: '/assets/products/yogur-durazno.webp' },
          { id: 'natural', label: 'Natural', image: '/assets/products/yogur-natural.webp' },
          { id: 'coco', label: 'Coco', image: '/assets/products/yogur-coco.webp' },
        ],
        sizesLabel: 'Tamaño',
        sizes: [
          { id: '1l', label: '1 Litro', price: 18 },
          { id: '500ml', label: '500 ml', price: 10 },
          { id: '250ml', label: '250 ml', price: 6 },
        ],
      },
    ],
  },

  quesos: {
    zoneTitle: 'Zona de Quesos',
    scene: SCENES.quesos,
    objectPosition: '66% center',
    mobileObjectPosition: 'center 76%',
    products: [
      {
        id: 'queso-criollo',
        tabLabel: 'Criollo',
        name: 'Queso Criollo Artesanal',
        badge: 'TRADICIONAL',
        spotlight: { x: '27%', y: '70%' },
        description:
          'Elaborado con leche 100% fresca de campo, sabor tradicional lácteo, textura firme y corte húmedo irresistible.',
        variantsLabel: 'Tipo de queso',
        variants: [
          { id: 'criollo', label: 'Queso Criollo', image: '/assets/products/queso-criollo.webp' },
        ],
        sizesLabel: 'Presentación',
        sizes: [
          { id: '500g', label: 'Porción ~500g', price: 19 },
          { id: '1kg', label: 'Horma Entera (~1 kg)', price: 38 },
        ],
      },
      {
        id: 'queso-mozzarella',
        tabLabel: 'Mozzarella',
        name: 'Queso Mozzarella Artesanal',
        badge: 'FUNDENTE',
        spotlight: { x: '45%', y: '72%' },
        description:
          'Suave, elástico y jugoso al derretir. Se estira en hilos dorados sobre pizzas, empanadas y tostadas.',
        variantsLabel: 'Corte',
        variants: [
          { id: 'mozzarella', label: 'Mozzarella Fresca', image: '/assets/products/queso-mozzarella.webp' },
        ],
        sizesLabel: 'Presentación',
        sizes: [
          { id: '500g', label: 'Bloque 500g', price: 23 },
          { id: '1kg', label: 'Familiar 1 kg', price: 44 },
        ],
      },
      {
        id: 'queso-maduro',
        tabLabel: 'Maduro Reserva',
        name: 'Queso Maduro Reserva',
        badge: 'RESERVA',
        spotlight: { x: '66%', y: '66%' },
        description:
          'Maduración lenta con notas lácteas intensas y corte firme aromático. Ideal para tablas y maridajes.',
        variantsLabel: 'Curación',
        variants: [
          { id: 'maduro', label: 'Maduro Reserva', image: '/assets/products/queso-maduro.webp' },
        ],
        sizesLabel: 'Presentación',
        sizes: [
          { id: '350g', label: 'Porción ~350g', price: 22 },
          { id: '800g', label: 'Horma Reserva ~800g', price: 45 },
        ],
      },
    ],
  },

  'queso-crema': {
    zoneTitle: 'Queso Crema',
    scene: SCENES.quesoCrema,
    objectPosition: '68% center',
    mobileObjectPosition: 'center 64%',
    products: [
      {
        id: 'queso-crema-tradicional',
        tabLabel: 'Queso Crema',
        name: 'Queso Crema Tradicional Casa Quesera',
        badge: 'ULTRA UNTABLE',
        spotlight: { x: '42%', y: '62%' },
        description:
          'Suave, untable y 100% natural, ideal para desayunos tibios, bagels, tostadas y repostería fina.',
        variantsLabel: 'Variedad',
        variants: [
          {
            id: 'tradicional',
            label: 'Tradicional',
            image: '/assets/products/queso-crema-tradicional.webp',
          },
        ],
        sizesLabel: 'Presentación y variedad',
        sizes: [
          {
            id: '250g',
            label: 'Pote Mediano 250g',
            price: 20,
            image: '/assets/products/queso-crema-tradicional.webp',
            spotlight: { x: '36%', y: '62%' },
          },
          {
            id: '500g',
            label: 'Pote Familiar 500g',
            price: 35,
            image: '/assets/products/queso-crema-tradicional.webp',
            spotlight: { x: '52%', y: '62%' },
          },
          {
            id: 'hierbas-250g',
            label: 'Con Finas Hierbas 250g',
            price: 22,
            variantOverride: 'Con Finas Hierbas',
            image: '/assets/products/queso-crema-hierbas.webp',
            spotlight: { x: '76%', y: '62%' },
          },
        ],
      },
    ],
  },

  derivados: {
    zoneTitle: 'Derivados & Dulces',
    scene: SCENES.derivados,
    objectPosition: '78% center',
    mobileObjectPosition: '78% 36%',
    products: [
      {
        id: 'dulce-de-leche',
        tabLabel: 'Dulce de Leche',
        name: 'Dulce de Leche Casero',
        badge: 'TRADICIONAL',
        spotlight: { x: '52%', y: '44%' },
        description:
          'Cocido lentamente en paila hasta lograr un caramelo profundo, brillante y textura firme de cuchara.',
        variantsLabel: 'Estilo',
        variants: [
          { id: 'clasico', label: 'Tradicional de Cuchara', image: '/assets/products/dulce-de-leche.webp' },
        ],
        sizesLabel: 'Frasco',
        sizes: [
          { id: '500g', label: 'Frasco 500g', price: 22 },
          { id: '250g', label: 'Frasco 250g', price: 13 },
        ],
      },
      {
        id: 'leche-condensada',
        tabLabel: 'Leche Condensada',
        name: 'Leche Condensada Artesanal',
        badge: 'SEDOSA',
        spotlight: { x: '68%', y: '58%' },
        description:
          'Brillante, densa y con dulzor lácteo equilibrado. Perfecta para postres, café y frutas frescas.',
        variantsLabel: 'Presentación',
        variants: [
          { id: 'clasica', label: 'Cremosa Original', image: '/assets/products/leche-condensada.webp' },
        ],
        sizesLabel: 'Tamaño',
        sizes: [
          { id: '380g', label: 'Frasco 380g', price: 20 },
          { id: 'pack2', label: 'Pack x2 Frascos', price: 37 },
        ],
      },
    ],
  },

  combos: {
    zoneTitle: 'Combos Especiales',
    scene: SCENES.combos,
    objectPosition: '78% center',
    mobileObjectPosition: '78% 58%',
    products: [
      {
        id: 'combo-dulce-cremoso',
        tabLabel: 'Dulce & Cremoso',
        name: 'Combo Dulce & Cremoso',
        badge: 'EL MÁS PEDIDO',
        spotlight: { x: '65%', y: '70%' },
        description:
          'Queso Crema (250g) + Dulce de Leche (500g) + Leche Condensada (380g) en canasta artesanal. Ahorro 15%.',
        variantsLabel: 'Incluye',
        variants: [
          {
            id: 'canasta',
            label: 'Canasta Completa (Ahorro 15%)',
            image: '/assets/products/combo-dulce-cremoso.webp',
          },
        ],
        sizesLabel: 'Precio Especial Combo',
        sizes: [{ id: 'combo', label: 'Canasta x3 Productos', price: 65 }],
      },
      {
        id: 'combo-desayuno',
        tabLabel: 'Desayuno',
        name: 'Combo Desayuno Perfecto',
        badge: 'AHORRO 12%',
        spotlight: { x: '78%', y: '72%' },
        description:
          'Yogur Artesanal (1 Litro) + Queso Criollo (500g) + Dulce de Leche (250g) para empezar el día fresco.',
        variantsLabel: 'Incluye',
        variants: [
          {
            id: 'desayuno',
            label: 'Pack Mañanas Frescas',
            image: '/assets/products/combo-desayuno.webp',
          },
        ],
        sizesLabel: 'Precio Especial Combo',
        sizes: [{ id: 'combo', label: 'Pack x3 Productos', price: 46 }],
      },
      {
        id: 'combo-quesero',
        tabLabel: 'Quesero Full',
        name: 'Combo Quesero Full',
        badge: 'PARA COMPARTIR',
        spotlight: { x: '55%', y: '68%' },
        description:
          'Selección de Quesos (Criollo + Mozzarella + Maduro) + Queso Crema + Dulce de Leche tradicional.',
        variantsLabel: 'Incluye',
        variants: [
          {
            id: 'full',
            label: 'Tabla & Dulce Premium',
            image: '/assets/products/combo-quesero.webp',
          },
        ],
        sizesLabel: 'Precio Especial Combo',
        sizes: [{ id: 'combo', label: 'Caja x5 Productos', price: 92 }],
      },
    ],
  },
};

export interface CartEntry {
  key: string;
  productId: string;
  name: string;
  variantLabel?: string;
  sizeLabel?: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export function buildWhatsAppOrderUrl({
  items,
  customer,
  deliveryFee,
}: {
  items: CartEntry[];
  customer?: { name?: string; address?: string; phone?: string };
  deliveryFee: number;
}) {
  if (!items || items.length === 0) {
    const fallback = `¡Hola ${STORE_CONFIG.BUSINESS_NAME}! 🧀 Estoy recorriendo su Showroom Virtual 360° y quiero consultar disponibilidad para hoy.`;
    return `https://wa.me/${STORE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(fallback)}`;
  }

  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const total = subtotal + deliveryFee;

  const lines = [
    `*NUEVO PEDIDO — ${STORE_CONFIG.BUSINESS_NAME.toUpperCase()}* 🧀`,
    '',
    '*Detalle del pedido:*',
    ...items.map(
      (it) =>
        `• ${it.quantity}x ${it.name}${it.variantLabel ? ` (${it.variantLabel})` : ''}${it.sizeLabel ? ` - ${it.sizeLabel}` : ''} — ${STORE_CONFIG.CURRENCY} ${it.unitPrice * it.quantity}`
    ),
    '',
    `Subtotal: ${STORE_CONFIG.CURRENCY} ${subtotal}`,
    `Envío a domicilio: ${STORE_CONFIG.CURRENCY} ${deliveryFee}`,
    `*TOTAL A PAGAR: ${STORE_CONFIG.CURRENCY} ${total}*`,
  ];

  if (customer?.name || customer?.address || customer?.phone) {
    lines.push('', '*Datos de entrega:*');
    if (customer.name) lines.push(`Nombre: ${customer.name}`);
    if (customer.address) lines.push(`Dirección: ${customer.address}`);
    if (customer.phone) lines.push(`Teléfono: ${customer.phone}`);
  }

  lines.push('', '¡Gracias! Espero confirmación para coordinar el envío.');
  return `https://wa.me/${STORE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
