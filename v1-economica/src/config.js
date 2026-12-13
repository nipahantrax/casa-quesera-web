// =============================================================================
// CONFIGURACIÓN CENTRALIZADA DE LA TIENDA V1 - CASA QUESERA
// Edita secciones, productos, tamaños, precios o número de WhatsApp desde aquí.
// =============================================================================

export const STORE_CONFIG = {
  BUSINESS_NAME: 'Casa Quesera',
  HERO_TITLE: 'EL AUTÉNTICO SABOR DEL QUESO ARTESANAL',
  SLOGAN: 'Precio, sabor y calidad',
  HERO_SUBTITLE: 'Directo de Casa Quesera a tu mesa • Toca cualquier producto para elegir tamaño y agregar al carrito',

  WHATSAPP_NUMBER: '59176264631',
  CURRENCY: 'Bs.',
  DELIVERY_FEE: 10,

  LOGO_URL: '/images/logo-casa-quesera.jpg',
  HERO_SCENE_URL: '/images/hero-scene.jpg',

  DEFAULT_WHATSAPP_MESSAGE:
    '¡Hola Casa Quesera! Vi su catálogo web y quiero hacer un pedido para hoy.',
  FLOATING_LINE_1: '¿Con antojo?',
  FLOATING_LINE_2: 'Tu carrito',
  FOOTER_TEXT_ITEMS: [
    'Casa Quesera',
    'Pedidos directos por WhatsApp',
    'Entregas a domicilio',
    'Precio, sabor y calidad',
  ],
};

export const V1_SECTIONS = [
  {
    id: 'quesos',
    title: 'Quesos Artesanales',
    subtitle: 'Leche fresca seleccionada, corte cremoso y curado artesanal.',
    items: [
      {
        id: 'queso-criollo',
        name: 'Queso Criollo Artesanal',
        subtitle: 'Sabor tradicional de campo y textura firme húmeda',
        image: '/assets/cutouts/queso-criollo.png',
        sizes: [
          { id: '500g', label: 'Porción ~500 g', price: 19 },
          { id: '1kg', label: 'Horma Entera ~1 kg', price: 38 },
        ],
      },
      {
        id: 'queso-mozzarella',
        name: 'Queso Mozzarella',
        subtitle: 'Fundido elástico ideal para pizzas y cocina',
        image: '/assets/cutouts/queso-mozzarella.png',
        sizes: [
          { id: '500g', label: 'Porción 500 g', price: 23 },
          { id: '1kg', label: 'Pieza 1 kg', price: 44 },
        ],
      },
      {
        id: 'queso-maduro',
        name: 'Queso Maduro Reserva',
        subtitle: 'Maduración lenta aromática para tablas y picadas',
        image: '/assets/cutouts/queso-maduro.png',
        badge: 'RESERVA',
        sizes: [
          { id: '350g', label: 'Cuña ~350 g', price: 22 },
          { id: '800g', label: 'Horma Reserva ~800 g', price: 45 },
        ],
      },
    ],
  },
  {
    id: 'yogures',
    title: 'Yogures Artesanales',
    subtitle: 'En botellas de vidrio listas para tu refrigerador.',
    items: [
      {
        id: 'yogur-natural',
        name: 'Yogur Natural Cremoso',
        subtitle: 'Textura suave natural de leche fresca',
        image: '/assets/cutouts/yogur-natural-botella.png',
        sizes: [
          { id: '250ml', label: 'Botella 250 ml', price: 6 },
          { id: '500ml', label: 'Botella 500 ml', price: 10 },
          { id: '1l', label: 'Botella 1 Litro', price: 18 },
        ],
      },
      {
        id: 'yogur-frutilla',
        name: 'Yogur de Frutilla',
        subtitle: 'Con fruta natural de frutilla de temporada',
        image: '/assets/cutouts/yogur-frutilla-botella.png',
        badge: 'MÁS PEDIDO',
        sizes: [
          { id: '250ml', label: 'Botella 250 ml', price: 6 },
          { id: '500ml', label: 'Botella 500 ml', price: 10 },
          { id: '1l', label: 'Botella 1 Litro', price: 18 },
        ],
      },
      {
        id: 'yogur-frutal',
        name: 'Yogur Durazno o Coco',
        subtitle: 'Elige tu sabor favorito entre durazno dulce o coco cremoso',
        image: '/assets/cutouts/yogur-durazno.png',
        variantsLabel: 'Sabor',
        variants: [
          { id: 'durazno', label: 'Durazno', image: '/assets/cutouts/yogur-durazno.png' },
          { id: 'coco', label: 'Coco', image: '/assets/cutouts/yogur-coco.png' },
        ],
        sizes: [
          { id: '250ml', label: 'Botella 250 ml', price: 6 },
          { id: '500ml', label: 'Botella 500 ml', price: 10 },
          { id: '1l', label: 'Botella 1 Litro', price: 18 },
        ],
      },
    ],
  },
  {
    id: 'leches',
    title: 'Leches & Queso Crema',
    subtitle: 'Cremosidad untable y leches preparadas al estilo tradicional.',
    items: [
      {
        id: 'queso-crema',
        name: 'Queso Crema Artesanal',
        subtitle: 'Ultra suave y untable para desayunos y repostería',
        image: '/assets/cutouts/queso-crema.png',
        sizes: [
          { id: '250g', label: 'Pote Mediano 250 g', price: 20 },
          { id: '500g', label: 'Pote Familiar 500 g', price: 35 },
        ],
      },
      {
        id: 'queso-crema-hierbas',
        name: 'Queso Crema Finas Hierbas',
        subtitle: 'Sazonado con hierbas frescas aromáticas',
        image: '/assets/cutouts/queso-crema-hierbas.png',
        sizes: [
          { id: '250g', label: 'Pote 250 g', price: 22 },
          { id: '500g', label: 'Pote Familiar 500 g', price: 38 },
        ],
      },
      {
        id: 'leche-condensada',
        name: 'Leche Condensada Casera',
        subtitle: 'Densa, brillante y dulzor equilibrado de cocción lenta',
        image: '/assets/cutouts/leche-condensada.png',
        sizes: [
          { id: '250g', label: 'Frasco 250 g', price: 12 },
          { id: '500g', label: 'Frasco 500 g', price: 20 },
        ],
      },
    ],
  },
  {
    id: 'derivados',
    title: 'Derivados & Dulces',
    subtitle: 'Frascos caseros en paila y selecciones especiales.',
    items: [
      {
        id: 'dulce-de-leche',
        name: 'Dulce de Leche Casero',
        subtitle: 'Caramelo profundo y textura firme de cuchara',
        image: '/assets/cutouts/dulce-de-leche.png',
        badge: 'TRADICIONAL',
        sizes: [
          { id: '250g', label: 'Frasco 250 g', price: 13 },
          { id: '500g', label: 'Frasco 500 g', price: 22 },
        ],
      },
      {
        id: 'duo-untables',
        name: 'Dúo Dulce & Queso Crema',
        subtitle: 'Combina frascos para tostadas y postres caseros',
        image: '/assets/cutouts/duo-untables.png',
        sizes: [
          { id: 'pack-250', label: 'Dúo 2 x 250 g', price: 32 },
          { id: 'pack-500', label: 'Dúo Familiar 2 x 500 g', price: 54 },
        ],
      },
      {
        id: 'dulce-leche-condensada',
        name: 'Frasco Leche Condensada',
        subtitle: 'Presentación clásica etiquetada lista para postres',
        image: '/assets/cutouts/dulce-leche-pack.png',
        sizes: [
          { id: 'duo-250', label: 'Pack Repostero 250 g', price: 24 },
          { id: 'duo-500', label: 'Pack Repostero 500 g', price: 40 },
        ],
      },
    ],
  },
  {
    id: 'combos',
    title: 'Combos Especiales',
    subtitle: 'Ahorra armando tu canasta Casa Quesera lista para entregar.',
    items: [
      {
        id: 'combo-dulce-cremoso',
        name: 'Combo Dulce & Cremoso',
        subtitle: 'Queso Crema + Dulce de Leche + Leche Condensada',
        badge: 'EL MÁS VENDIDO',
        image: '/assets/cutouts/combo-dulce.png',
        sizes: [
          { id: 'clasica', label: 'Canasta Clásica (3 und)', price: 65 },
          { id: 'familiar', label: 'Canasta Familiar (tamaños 500g)', price: 105 },
        ],
      },
      {
        id: 'combo-desayuno',
        name: 'Combo Desayuno Perfecto',
        subtitle: 'Yogur 1L + Queso Criollo + Dulce de Leche',
        image: '/assets/cutouts/combo-desayuno.png',
        sizes: [
          { id: 'mediano', label: 'Desayuno para 2', price: 48 },
          { id: 'familiar', label: 'Desayuno Familiar', price: 82 },
        ],
      },
      {
        id: 'combo-quesero',
        name: 'Combo Quesero Full',
        subtitle: 'Queso Criollo + Mozzarella + Maduro Reserva',
        image: '/assets/cutouts/combo-quesero.png',
        sizes: [
          { id: 'tabla-m', label: 'Tabla Selección (~1.3 kg)', price: 62 },
          { id: 'tabla-xl', label: 'Tabla Gran Reserva (~2.5 kg)', price: 118 },
        ],
      },
    ],
  },
];

export function buildWhatsAppUrl(message = STORE_CONFIG.DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${STORE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl({ product, variant, size, quantity }) {
  const total = size.price * quantity;
  const variantText = variant ? ` (${variant.label})` : '';
  const msg = `¡Hola ${STORE_CONFIG.BUSINESS_NAME}! Quiero pedir ${quantity}x *${product.name}*${variantText} — ${size.label} (${STORE_CONFIG.CURRENCY} ${total}). ¿Tienen disponible para hoy?`;
  return buildWhatsAppUrl(msg);
}

export function buildCartWhatsAppUrl({ items, customer, deliveryFee }) {
  if (!items || items.length === 0) {
    return buildWhatsAppUrl(STORE_CONFIG.DEFAULT_WHATSAPP_MESSAGE);
  }
  const subtotal = items.reduce((acc, it) => acc + it.unitPrice * it.quantity, 0);
  const total = subtotal + deliveryFee;

  const lines = [
    `*NUEVO PEDIDO — ${STORE_CONFIG.BUSINESS_NAME.toUpperCase()}*`,
    '',
    '*Detalle del pedido:*',
    ...items.map(
      (it) =>
        `• ${it.quantity}x ${it.name}${it.variantLabel ? ` (${it.variantLabel})` : ''} — ${it.sizeLabel} — ${STORE_CONFIG.CURRENCY} ${it.unitPrice * it.quantity}`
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
  return buildWhatsAppUrl(lines.join('\n'));
}
