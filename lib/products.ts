import type { Product } from '@/types/product';

// Precios internos en pesos argentinos (ARS). No se muestran públicamente hasta que la tienda esté disponible.
export const products: Product[] = [
  {
    id: '1',
    slug: 'ventana-corrediza-a40',
    name: 'Ventana Corrediza A40',
    category: 'ventanas',
    material: 'aluminio',
    description: 'Ventana Corrediza A40 de aluminio · DVH',
    longDescription:
      'Ventana Corrediza A40 de aluminio pensada para obras residenciales y comerciales que buscan terminaciones premium, buena prestación térmica y una resolución prolija lista para coordinar con el equipo de BMR Group.',
    // TODO verificar que exista /productos/ventana-corrediza-a40-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/ventana-corrediza-a40-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/ventana-corrediza-a40-portada.webp',
      '/productos/ventana-corrediza-a40-1.webp',
      '/productos/ventana-corrediza-a40-2.webp',
      '/productos/ventana-corrediza-a40-3.webp'
    ],
    imagenAlt: 'Ventana Corrediza A40 de aluminio instalada en living',
    medidas: [
      { id: '200x200', label: '200 × 200 cm', precio: 2264000 },
      { id: 'a-medida', label: 'A medida', precio: null, esPersonalizada: true }
    ],
    opcionales: [
      { id: 'premarco', nombre: 'Premarco', precio: 55000 },
      { id: 'tapajuntas', nombre: 'Tapa Juntas', precio: 40000 },
      { id: 'mosquitero', nombre: 'Mosquitero', precio: 179000 }
    ],
    priceFrom: 2264000,
    priceUnit: 'unidad',
    disponibleParaCompra: true,
    image: '/products/bmr-product-placeholder.svg',
    featured: true,
    variants: [
      { id: '200x200', label: '200 × 200 cm', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'a-medida', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '9',
    slug: 'puerta-rebatible-a40',
    name: 'Puerta Rebatible A40',
    category: 'puertas',
    material: 'aluminio',
    description: 'Aluminio · DVH',
    longDescription:
      'Puerta rebatible de aluminio línea A40 con doble vidriado hermético (DVH), pensada para obras residenciales y comerciales que buscan terminaciones premium, buena prestación térmica y acústica, y una resolución prolija lista para coordinar con el equipo de BMR Group.',
    imagenPortada: '/productos/puerta-rebatible-a40-portada.webp',
    imagenes: [
      '/productos/puerta-rebatible-a40-portada.webp',
      '/productos/puerta-rebatible-a40-1.webp',
      '/productos/puerta-rebatible-a40-2.webp'
    ],
    imagenAlt: 'Puerta Rebatible A40 de aluminio con DVH',
    medidas: [
      { id: '850x2100', label: '0,85 × 2,10 m', precio: 1980794 },
      { id: 'a-medida', label: 'A medida', precio: null, esPersonalizada: true }
    ],
    opcionales: [
      { id: 'tapajuntas', nombre: 'Tapa Juntas', precio: 20000 },
      { id: 'premarco', nombre: 'Premarco', precio: 47000 }
    ],
    incluye: [
      'Perfilería de aluminio línea A40',
      'Doble vidriado hermético (DVH)',
      'Herrajes y sistema de cierre de fábrica',
      'Burletes de sellado perimetral',
      'Asesoramiento técnico de medición e instalación'
      // TODO: si BMR ofrece garantía, agregar el ítem con su plazo real.
    ],
    especificaciones: [
      { label: 'Material', value: 'Aluminio' },
      { label: 'Vidrio', value: 'DVH (doble vidriado hermético)' },
      { label: 'Apertura', value: 'Rebatible — mano izquierda / derecha (configurable)' },
      { label: 'Medida estándar', value: '0,85 × 2,10 m' }
      // TODO confirmar antes de publicar como definitivo: Sistema / línea: A40.
      // TODO confirmar antes de publicar como definitivo: Aislación: térmica y acústica.
      // TODO confirmar/definir antes de publicar como definitivo: Terminación: anodizado o pintado RAL.
      // TODO confirmar antes de publicar como definitivo: Tipo: puerta rebatible de una hoja.
    ],
    priceFrom: 1980794,
    priceUnit: 'unidad',
    disponibleParaCompra: true,
    image: '/products/bmr-product-placeholder.svg',
    featured: true,
    variants: [
      { id: '850x2100', label: '0,85 × 2,10 m', type: 'standard', dimensions: { width: 85, height: 210, unit: 'cm' } },
      { id: 'a-medida', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '2',
    slug: 'puerta-pivot',
    name: 'Puerta Pivot',
    category: 'puertas',
    material: 'madera',
    description: 'Madera maciza',
    // TODO verificar que exista /productos/puerta-pivot-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/puerta-pivot-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/puerta-pivot-portada.webp',
      '/productos/puerta-pivot-1.webp',
      '/productos/puerta-pivot-2.webp',
      '/productos/puerta-pivot-3.webp'
    ],
    imagenAlt: 'Puerta Pivot de madera maciza instalada en acceso principal',
    priceFrom: null,
    priceUnit: 'consultar',
    disponibleParaCompra: false,
    image: '/products/bmr-product-placeholder.svg',
    variants: [
      { id: '200x200', label: '200 × 200', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'custom', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '3',
    slug: 'oscilobatiente',
    name: 'Oscilobatiente',
    category: 'ventanas',
    material: 'pvc',
    description: 'PVC reforzado',
    // TODO verificar que exista /productos/oscilobatiente-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/oscilobatiente-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/oscilobatiente-portada.webp',
      '/productos/oscilobatiente-1.webp',
      '/productos/oscilobatiente-2.webp',
      '/productos/oscilobatiente-3.webp'
    ],
    imagenAlt: 'Ventana oscilobatiente de PVC reforzado instalada en ambiente interior',
    priceFrom: null,
    priceUnit: 'consultar',
    disponibleParaCompra: false,
    image: '/products/bmr-product-placeholder.svg',
    variants: [
      { id: '200x200', label: '200 × 200', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'custom', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '4',
    slug: 'frente-integral',
    name: 'Frente integral',
    category: 'frentes',
    material: 'aluminio',
    description: 'Vidrio templado',
    // TODO verificar que exista /productos/frente-integral-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/frente-integral-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/frente-integral-portada.webp',
      '/productos/frente-integral-1.webp',
      '/productos/frente-integral-2.webp',
      '/productos/frente-integral-3.webp'
    ],
    imagenAlt: 'Frente integral de aluminio y vidrio templado en fachada comercial',
    priceFrom: null,
    priceUnit: 'consultar',
    disponibleParaCompra: false,
    image: '/products/bmr-product-placeholder.svg',
    variants: [
      { id: '200x200', label: '200 × 200', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'custom', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '5',
    slug: 'puerta-entrada',
    name: 'Puerta entrada',
    category: 'puertas',
    material: 'mixto',
    description: 'Madera + acero',
    // TODO verificar que exista /productos/puerta-entrada-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/puerta-entrada-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/puerta-entrada-portada.webp',
      '/productos/puerta-entrada-1.webp',
      '/productos/puerta-entrada-2.webp',
      '/productos/puerta-entrada-3.webp'
    ],
    imagenAlt: 'Puerta de entrada de madera y acero instalada en vivienda',
    priceFrom: null,
    priceUnit: 'consultar',
    disponibleParaCompra: false,
    image: '/products/bmr-product-placeholder.svg',
    variants: [
      { id: '200x200', label: '200 × 200', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'custom', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '6',
    slug: 'mosquitero',
    name: 'Mosquitero',
    category: 'accesorios',
    material: 'aluminio',
    description: 'Aluminio + tela',
    // TODO verificar que exista /productos/mosquitero-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/mosquitero-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/mosquitero-portada.webp',
      '/productos/mosquitero-1.webp',
      '/productos/mosquitero-2.webp',
      '/productos/mosquitero-3.webp'
    ],
    imagenAlt: 'Mosquitero de aluminio con tela instalado en ventana',
    priceFrom: null,
    priceUnit: 'consultar',
    disponibleParaCompra: false,
    image: '/products/bmr-product-placeholder.svg',
    variants: [
      { id: '200x200', label: '200 × 200', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'custom', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '7',
    slug: 'ventana-minimal',
    name: 'Ventana Minimal',
    category: 'ventanas',
    material: 'mixto',
    description: 'Perfil ultrafino',
    // TODO verificar que exista /productos/ventana-minimal-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/ventana-minimal-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/ventana-minimal-portada.webp',
      '/productos/ventana-minimal-1.webp',
      '/productos/ventana-minimal-2.webp',
      '/productos/ventana-minimal-3.webp'
    ],
    imagenAlt: 'Ventana Minimal de perfil ultrafino instalada en obra contemporánea',
    priceFrom: null,
    priceUnit: 'consultar',
    disponibleParaCompra: false,
    image: '/products/bmr-product-placeholder.svg',
    variants: [
      { id: '200x200', label: '200 × 200', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'custom', label: 'A medida', type: 'custom' }
    ]
  },
  {
    id: '8',
    slug: 'puerta-balcon',
    name: 'Puerta Balcón',
    category: 'puertas',
    material: 'pvc',
    description: 'Hermeticidad superior',
    // TODO verificar que exista /productos/puerta-balcon-portada.webp; si falta, la UI conserva el placeholder navy.
    imagenPortada: '/productos/puerta-balcon-portada.webp',
    // TODO verificar que existan las imágenes de galería; las rutas faltantes caen al placeholder navy.
    imagenes: [
      '/productos/puerta-balcon-portada.webp',
      '/productos/puerta-balcon-1.webp',
      '/productos/puerta-balcon-2.webp',
      '/productos/puerta-balcon-3.webp'
    ],
    imagenAlt: 'Puerta Balcón de PVC con hermeticidad superior instalada en living',
    priceFrom: null,
    priceUnit: 'consultar',
    disponibleParaCompra: false,
    image: '/products/bmr-product-placeholder.svg',
    variants: [
      { id: '200x200', label: '200 × 200', type: 'standard', dimensions: { width: 200, height: 200, unit: 'cm' } },
      { id: 'custom', label: 'A medida', type: 'custom' }
    ]
  }
];
