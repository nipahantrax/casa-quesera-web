// =============================================================================
// CONFIGURACIÓN CENTRALIZADA DE LA TIENDA - CASA QUESERA
// Edita nombres, precios, mensajes o número de WhatsApp desde aquí.
// =============================================================================

export const STORE_CONFIG = {
  BUSINESS_NAME: 'Casa Quesera',
  HERO_TITLE: 'EL AUTÉNTICO SABOR DEL QUESO ARTESANAL',
  SLOGAN: 'Precio, sabor y calidad',
  HERO_SUBTITLE: 'Directo de Casa Quesera a tu mesa • Haz tu pedido por WhatsApp',

  WHATSAPP_NUMBER: '59176264631', // Formato internacional sin '+' ni espacios
  CURRENCY: 'Bs.',

  LOGO_URL: '/images/logo-casa-quesera.jpg',
  HERO_SCENE_URL: '/images/hero-scene.jpg',

  DEFAULT_WHATSAPP_MESSAGE:
    '¡Hola Casa Quesera! 🧀 Vi su página web y quiero hacer un pedido para hoy.',
  FLOATING_LINE_1: '¿Con antojo?',
  FLOATING_LINE_2: 'Escríbenos',
  FOOTER_TEXT_ITEMS: [
    'Casa Quesera',
    'Pedidos directos por WhatsApp',
    'Entregas a domicilio',
    'Precio, sabor y calidad',
  ],
};

// Estante 1 (Superior): 3 productos exactos en orden izquierda -> centro -> derecha
export const SHELF_ONE_ITEMS = [
  {
    id: 'queso-crema-artesanal',
    sectionAnchor: 'lacteos',
    name: 'Queso Crema Artesanal',
    price: 25,
    image: '/images/prod-queso-crema.jpg',
    buttonLabel: 'Pedir por WhatsApp',
    whatsappMessage:
      '¡Hola Casa Quesera! 🧈 Quiero pedir *Queso Crema Artesanal* (Bs. 25). ¿Tienen disponible para hoy?',
  },
  {
    id: 'dulce-de-leche-casero',
    sectionAnchor: 'lacteos',
    name: 'Dulce de Leche Casero',
    price: 22,
    image: '/images/prod-dulce-leche.jpg',
    buttonLabel: 'Pedir por WhatsApp',
    whatsappMessage:
      '¡Hola Casa Quesera! 🤎 Quiero pedir *Dulce de Leche Casero* (Bs. 22). ¿Cómo coordinamos el envío?',
  },
  {
    id: 'leche-condensada',
    sectionAnchor: 'lacteos',
    name: 'Leche Condensada',
    price: 20,
    image: '/images/prod-leche-condensada.jpg',
    buttonLabel: 'Pedir por WhatsApp',
    whatsappMessage:
      '¡Hola Casa Quesera! 🍯 Quiero pedir *Leche Condensada* artesanal (Bs. 20).',
  },
];

// Estante 2 (Inferior): Yogur + Combo Destacado + Quesos Artesanales
export const SHELF_TWO_ITEMS = [
  {
    id: 'yogur-natural-cremoso',
    sectionAnchor: 'lacteos',
    name: 'Yogur Natural Cremoso',
    price: 18,
    image: '/images/prod-yogur.jpg',
    buttonLabel: 'Pedir por WhatsApp',
    whatsappMessage:
      '¡Hola Casa Quesera! 🥛 Quiero pedir *Yogur Natural Cremoso* (Bs. 18).',
  },
  {
    id: 'combo-dulce-cremoso',
    sectionAnchor: 'combos',
    name: 'Combo Dulce & Cremoso',
    subtitle: 'Queso Crema + Dulce de Leche + Leche Condensada',
    badge: 'EL MÁS VENDIDO',
    price: 65,
    image: '/images/prod-combo-dulce.jpg',
    buttonLabel: 'Pedir Combo por WhatsApp',
    whatsappMessage:
      '¡Hola Casa Quesera! ⭐ Quiero pedir el *Combo Dulce & Cremoso* (Queso Crema + Dulce de Leche + Leche Condensada) a Bs. 65.',
  },
  {
    id: 'quesos-artesanales',
    sectionAnchor: 'nuestros-quesos',
    name: 'Quesos Artesanales',
    price: 45,
    image: '/images/prod-quesos-artesanales.jpg',
    buttonLabel: 'Pedir por WhatsApp',
    whatsappMessage:
      '¡Hola Casa Quesera! 🧀 Quiero pedir *Quesos Artesanales* (Bs. 45). ¿Qué variedades tienen hoy?',
  },
];

export function buildWhatsAppUrl(message = STORE_CONFIG.DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${STORE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
