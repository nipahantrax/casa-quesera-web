# Manifiesto de Activos Visuales — Casa Quesera V2 (Supermercado Virtual Sensorial)

Todos los archivos requeridos por la arquitectura espacial están estructurados en `/public/assets/scenes/` y `/public/assets/products/` en formato `.webp` de alta resolución.

## Escenas Espaciales (`/public/assets/scenes/`, 1600×900 · 16:9)

| Archivo | Estado | Prompt de Referencia / Sustitución |
| --- | --- | --- |
| `/assets/scenes/casa-quesera-360.webp` | Panorámica equirectangular 2:1 (`4096×2048`) | Textura equirectangular 360° completa del interior de *Casa Quesera* con vigas de madera, piso terracota, las 4 estaciones distribuidas alrededor y puerta de entrada trasera. |
| `/assets/scenes/market-overview.webp` | Generado nativo (IA) | Vista panorámica interior de la tienda boutique *Casa Quesera* con vigas de madera, piso de cerámica cálida terracota e iluminación arquitectónica dorada. Izquierda: refrigerador de acero y puertas de vidrio `YOGURES ARTESANALES`; centro-izquierda: isla de madera y mármol `ZONA DE QUESOS`; centro-derecha: vitrina curva `QUESO CREMA` con logotipo luminoso *Casa Quesera* detrás; derecha: estantería alta `DERIVADOS & DULCES`. |
| `/assets/scenes/zone-yogurt-closed.webp` | Derivado en alta resolución desde `market-overview` | Acercamiento frontal al refrigerador comercial `YOGURES ARTESANALES` con las puertas de vidrio cerradas mostrando filas de botellas de vidrio y envases de yogur artesanal con etiquetas de *Casa Quesera*. |
| `/assets/scenes/zone-yogurt-open.webp` | Derivado iluminado + puerta 3D física interactiva | Acercamiento frontal al refrigerador `YOGURES ARTESANALES` con iluminación interior fría y filas nítidas de yogur de frutilla, durazno, natural y coco con gotas de condensación y etiquetas *Casa Quesera*. |
| `/assets/scenes/zone-cheese-island.webp` | Generado nativo (IA) | Acercamiento cinematográfico en ángulo tres cuartos a la isla de mármol y madera `ZONA DE QUESOS` con queso criollo, mozzarella artesanal, queso maduro reserva y hormas enteras sobre tablas de madera con pequeños carteles de pizarra. |
| `/assets/scenes/zone-cream-cheese.webp` | Generado nativo (IA) | Acercamiento frontal a la vitrina refrigerada curva de `QUESO CREMA`, exhibiendo potes medianos, familiares y variedades con finas hierbas etiquetados con la marca *Casa Quesera* y el letrero luminoso detrás. |
| `/assets/scenes/zone-derivatives-combos.webp` | Derivado en alta resolución desde `market-overview` | Acercamiento cálido a los estantes de `DERIVADOS & DULCES`, destacando frascos brillantes de dulce de leche casero, leche condensada cremosa y canastas de mimbre armadas del *Combo Dulce & Cremoso*. |

## Packshots de Producto (`/public/assets/products/`, 800×600 · 4:3)

| Archivo | Estado | Prompt de Referencia / Sustitución |
| --- | --- | --- |
| `/assets/products/yogur-frutilla.webp` | Generado nativo (IA) | Botella de vidrio transparente de yogur artesanal de frutilla etiquetada *Casa Quesera* sobre tabla de madera y mármol junto a fresas frescas y vaso degustación. |
| `/assets/products/yogur-durazno.webp` | Derivado calibrado | Botella de vidrio transparente de yogur artesanal de durazno etiquetada *Casa Quesera* sobre tabla de madera con láminas de durazno fresco. |
| `/assets/products/yogur-natural.webp` | Generado nativo (V1 estudio) | Envase/botella de vidrio con yogur natural espeso artesanal *Casa Quesera* y frutos frescos en iluminación cálida. |
| `/assets/products/yogur-coco.webp` | Derivado calibrado | Botella de vidrio de yogur artesanal de coco *Casa Quesera* junto a ralladura de coco fresca y cuenco cerámico. |
| `/assets/products/queso-crema-tradicional.webp` | Generado nativo (V1 estudio) | Pote y cuenco cerámico de queso crema tradicional untable *Casa Quesera* junto a pan artesanal sobre tabla de madera. |
| `/assets/products/queso-crema-hierbas.webp` | Generado nativo (IA) | Pote artesanal y cuenco de queso crema con finas hierbas (ciboulette, eneldo, tomillo), galletas con semillas y cuchillo untador sobre tabla de madera. |
| `/assets/products/queso-criollo.webp` | Derivado de `zone-cheese-island` | Horma de queso criollo artesanal semiblando con cuña recién cortada sobre tabla de madera. |
| `/assets/products/queso-mozzarella.webp` | Derivado de `zone-cheese-island` | Mozzarella artesanal fresca sobre plato de mármol con hojas aromáticas. |
| `/assets/products/queso-maduro.webp` | Generado nativo (V1 estudio) | Queso maduro reserva dorado con corte en cuña y cubos sobre tabla redonda de roble. |
| `/assets/products/dulce-de-leche.webp` | Generado nativo (V1 estudio) | Frasco de vidrio con dulce de leche casero brillante y cuchara de madera goteando caramelo. |
| `/assets/products/leche-condensada.webp` | Generado nativo (IA) | Frasco de vidrio etiquetado *Casa Quesera - Leche Condensada* con cuchara metálica goteando leche condensada cremosa sobre losa de mármol y madera. |
| `/assets/products/combo-dulce-cremoso.webp` | Generado nativo (V1 estudio) | Tabla/canasta artesanal con queso crema, frasco de dulce de leche casero y frasco de leche condensada *Casa Quesera*. |
| `/assets/products/combo-desayuno.webp` | Derivado de escena artesanal | Conjunto de desayuno con yogur artesanal, queso criollo fresco, pan rústico y dulce de leche *Casa Quesera*. |
| `/assets/products/combo-quesero.webp` | Derivado de `zone-cheese-island` | Tabla/caja gourmet con selección de quesos artesanales (criollo, mozzarella y maduro reserva) *Casa Quesera*. |
