/**
 * Datos de Lomos Libres. ÚNICA fuente: /workspace/demos-negocios/lomos-libres/INFO.md
 * (carta publicada en Deliver Cajamarca; investigado el 3-dic-2026).
 * Nada inventado: lo no verificado se marca «por confirmar» / «consultar».
 */

import { asset } from '../lib/asset';

export type ProteinaId = 'pollo' | 'clasico' | 'finura';
export type AjiId = 'sin' | 'suave' | 'medio' | 'fuerte';

export const NEGOCIO = {
  nombre: 'Lomos Libres',
  razonSocial: 'Lomos Libres S.R.L.',
  ruc: '20608664590',
  desde: 2021,
  direccion: 'Jr. Arnaldo Márquez 365, Urb. San Luis, Cajamarca',
  direccionCorta: 'Jr. Arnaldo Márquez 365',
  urbanizacion: 'Urb. San Luis, Cajamarca',
  referencia: 'Cerca de la plazuela La Roja',
  coords: { lat: -7.151451, lng: -78.508601 },
  telefono: '+51 955 206 177',
  tel: 'tel:+51955206177',
  correo: 'lomos.libres@gmail.com',
  instagram: { usuario: '@lomos.libres', url: 'https://www.instagram.com/lomos.libres/' },
  deliver: { etiqueta: 'delivercaj.com/lomoslibres', url: 'https://www.delivercaj.com/lomoslibres', envioDesde: 'S/ 4.90' },
  // Ruta en Google Maps por coordenadas públicas (no se embebe ningún mapa).
  comoLlegar: 'https://www.google.com/maps/dir/?api=1&destination=-7.151451%2C-78.508601',
} as const;

export const PROTEINAS: { id: ProteinaId; etiqueta: string; corte: string }[] = [
  { id: 'pollo', etiqueta: 'Pollo', corte: 'pechuga' },
  { id: 'clasico', etiqueta: 'Clásico', corte: 'cadera' },
  { id: 'finura', etiqueta: 'Finura', corte: 'lomo fino' },
];

export const AJIS: { id: AjiId; etiqueta: string; nivel: number }[] = [
  { id: 'sin', etiqueta: 'Sin ají', nivel: 0 },
  { id: 'suave', etiqueta: 'Suave', nivel: 1 },
  { id: 'medio', etiqueta: 'Medio', nivel: 2 },
  { id: 'fuerte', etiqueta: 'Fuerte', nivel: 3 },
];

export type Categoria = 'arroz' | 'pasta';

export type Plato = {
  id: string;
  nombre: string; // como en la carta
  etiqueta: string; // para chips y líneas de pedido
  descripcion: string;
  precios: Record<ProteinaId, number>;
  foto: string;
  alt: string;
  categoria?: Categoria;
  ordenEscritorio?: number; // orden en la rejilla de 3 columnas del Figma
};

/** Plato destacado y los seis de la rejilla (precios S/ de la carta publicada). */
export const LOMO_SALTAO: Plato = {
  id: 'lomo-saltao',
  nombre: 'LOMO SALTAO',
  etiqueta: 'Lomo saltao',
  descripcion: 'Lomo saltado al wok con arrocito con choclo y papas fritas crocantes.',
  precios: { pollo: 30, clasico: 33, finura: 40 },
  foto: asset('img/dest-lomo-saltao.webp'),
  alt: 'Lomo saltao con papas fritas y arroz con choclo, foto de la carta de Lomos Libres',
};

export const PLATOS_REJILLA: Plato[] = [
  { id: 'lomostro', nombre: 'LOMOSTRO', etiqueta: 'Lomostro', descripcion: 'Lomo saltado + chaufita de pollo + papas fritas.', precios: { pollo: 34, clasico: 36, finura: 43 }, foto: asset('img/card-lomostro.webp'), alt: 'Lomostro: lomo saltado con chaufita y papas fritas', categoria: 'arroz', ordenEscritorio: 1 },
  { id: 'tacu-lomazo', nombre: 'TACU LOMAZO', etiqueta: 'Tacu Lomazo', descripcion: 'Con tacu tacu de frejol canario, huevo frito y plátano.', precios: { pollo: 34, clasico: 37, finura: 44 }, foto: asset('img/card-tacu-lomazo.webp'), alt: 'Tacu lomazo con huevo frito y plátano', categoria: 'arroz', ordenEscritorio: 0 },
  { id: 'tallarin-saltao', nombre: 'TALLARÍN SALTAO', etiqueta: 'Tallarín saltao', descripcion: 'Con linguini, cebolla, tomate, culantro y ají amarillo.', precios: { pollo: 28, clasico: 31, finura: 37 }, foto: asset('img/card-tallarin-saltao.webp'), alt: 'Tallarín saltao con linguini y verduras', categoria: 'pasta', ordenEscritorio: 2 },
  { id: 'blanquilomo', nombre: 'BLANQUILOMO', etiqueta: 'Blanquilomo', descripcion: 'Trozos de lomo + fettuccini en salsa blanca con panceta y queso ahumado.', precios: { pollo: 34, clasico: 37, finura: 44 }, foto: asset('img/card-blanquilomo.webp'), alt: 'Blanquilomo: fettuccini en salsa blanca con trozos de lomo', categoria: 'pasta', ordenEscritorio: 3 },
  { id: 'huancalomo', nombre: 'HUANCALOMO', etiqueta: 'Huancalomo', descripcion: 'Lomo saltado con fettuccini a la huancaína y parmesano.', precios: { pollo: 34, clasico: 37, finura: 44 }, foto: asset('img/card-huancalomo.webp'), alt: 'Huancalomo: lomo saltado con fettuccini a la huancaína', categoria: 'pasta', ordenEscritorio: 4 },
  { id: 'pestolomo', nombre: 'PESTOLOMO', etiqueta: 'Pestolomo', descripcion: 'Lomo con fettuccini al pesto, parmesano y pecanas.', precios: { pollo: 34, clasico: 37, finura: 44 }, foto: asset('img/card-pestolomo.webp'), alt: 'Pestolomo: lomo con fettuccini al pesto', categoria: 'pasta', ordenEscritorio: 5 },
];

/** Orden de los chips del armador (como en el Figma). */
export const PLATOS_ARMADOR: Plato[] = [
  LOMO_SALTAO,
  ...['lomostro', 'tacu-lomazo', 'tallarin-saltao', 'blanquilomo', 'huancalomo', 'pestolomo'].map(
    (id) => PLATOS_REJILLA.find((p) => p.id === id)!,
  ),
];

export const FILTROS: { id: 'todos' | Categoria; etiqueta: string }[] = [
  { id: 'todos', etiqueta: 'Todos' },
  { id: 'arroz', etiqueta: 'Con arroz' },
  { id: 'pasta', etiqueta: 'Con pasta' },
];

export type Fila = { nombre: string; detalle?: string; precio: number };

export const PA_PICARLE: Fila[] = [
  { nombre: 'Causita de pollo', detalle: 'con crema de rocoto', precio: 22 },
  { nombre: 'Papa rellena de carne', detalle: 'rellena de lomo con salsa criolla', precio: 17 },
  { nombre: 'Empanada de carne', detalle: 'relleno de lomito', precio: 9 },
];

export const CHAUFITAS: Fila[] = [
  { nombre: 'Chaufita de pollo', precio: 28 },
  { nombre: 'Chaufita de lomo', precio: 33 },
];

export const TAYPAS: Fila[] = [
  { nombre: 'Lomostro Taypa', detalle: 'cadera', precio: 53 },
  { nombre: 'Lomostro Taypa', detalle: 'lomo fino', precio: 65 },
  { nombre: 'Tacu Lomazo Taypa', detalle: 'cadera', precio: 53 },
  { nombre: 'Tacu Lomazo Taypa', detalle: 'lomo fino', precio: 65 },
];

export const PA_LA_SED: Fila[] = [
  { nombre: 'Gaseosa 290 ml', precio: 3 },
  { nombre: 'Gaseosa 600 ml', precio: 6 },
  { nombre: 'Gaseosa litro V.', precio: 12 }, // «litro V.» tal cual en la carta (significado por confirmar)
  { nombre: 'Gaseosa litro y medio', precio: 15 },
  { nombre: 'Maracuyá', precio: 17 },
  { nombre: 'Chicha morada', precio: 17 },
  { nombre: 'Agua', precio: 3 },
  { nombre: 'Infusión Valentina', precio: 7 },
  { nombre: 'Café', precio: 6 },
];

export const PA_OLVIDAR =
  'Chilcanos afrutados · Pilsen · Heineken · Cusqueña · Artesanal Candelaria · Artesanal La Greenga · Vino Frontera · Vino Sweet · Vino Casillero · Vino Diablo';

/** Bebidas del paso 4 del armador (precios de «Pa' la sed»). */
export const BEBIDAS_ARMADOR: { id: string; etiqueta: string; precio: number }[] = [
  { id: 'maracuya', etiqueta: 'Maracuyá', precio: 17 },
  { id: 'chicha', etiqueta: 'Chicha morada', precio: 17 },
  { id: 'agua', etiqueta: 'Agua', precio: 3 },
];

export const CINTA = ['LOMO SALTAO', 'LOMOSTRO', 'TACU LOMAZO', 'TALLARÍN SALTAO', 'BLANQUILOMO', 'HUANCALOMO', 'PESTOLOMO', 'CHAUFITAS', "TAYPA'S"];

export const soles = (n: number) => `S/ ${n}`;
