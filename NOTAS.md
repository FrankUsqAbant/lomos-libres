# Lomos Libres — demo de diseño (abanto.dev)

> Demo de diseño por abanto.dev · **no es el sitio oficial**. El enlace de «abanto.dev» apunta a https://frank-abanto.pages.dev/.

## Stack
- Vite + React 19 + TypeScript + Tailwind v4. Base de GitHub Pages: `/lomos-libres/` (sobreescribible con `VITE_BASE`). En `npm run dev` la base es `/` para servir en :5174.
- `npm run build` genera `dist/` y copia `404.html`. `npm run preview` sirve en :4174 bajo `/lomos-libres/`.
- Tokens en `src/tokens.css`. Datos en `src/data/lomos.ts` (salen de `INFO.md`). Pedido en `src/lib/pedido.tsx`. Rutas de `public/` van con `asset()` y un plugin de Vite que reescribe `url(/fonts|img/…)` en CSS.
- Movimiento: GSAP + ScrollTrigger + Lenis; se apaga con `prefers-reduced-motion`.
- Fuentes self-hosted en `public/fonts/` (Bungee, Archivo, Space Mono). Sin Google Fonts.
- Código bajo licencia MIT (titular Frank Abanto, 2026). Las fotos y la marca pertenecen al negocio.

## Fuente de diseño
Figma de Artemisa: https://www.figma.com/design/rHa4pUkamQdxBvKkhi3xCO
- Móvil 390: frames 10:3 y 27:668 · Escritorio 1440: frame 10:2 · Página «04 Interacciones».
- Breakpoints: móvil < 700 · tablet 700–1099 · escritorio ≥ 1100.

## Datos
Todo sale de `INFO.md` (SUNAT, Deliver Cajamarca, Maps/Cylex/Wanderlog). Precios: carta publicada en Deliver.
Teléfono +51 955 206 177 (tel:). Sin WhatsApp. Sin reseñas, premios, testimonios ni cifras.

### Por confirmar con el negocio
- Horario real (la web dice «Referencial · Días y horas: Por confirmar»).
- Si tiene WhatsApp (no se usa en el demo).
- Vigencia de la carta y precios de bebidas alcohólicas («Precios: consultar»).
- Qué es «Gaseosa litro V.» (texto tal cual de la carta).
- Niveles de ají: propuesta de diseño, no están en su carta; se rotulan «(propuesta)» y no cambian el precio.
- Si hay delivery propio o solo vía Deliver.
- Fotos propias en alta resolución del local.
- Tipografías oficiales y eslogan oficial.

## Fotos (`public/img/`, webp, `object-fit: cover`)
- Platos (hero, destacado, tarjetas, chaufitas, taypa's): recortes de la **carta publicada del negocio** en Deliver Cajamarca (`fotos/platos-recortes`).
- Logo / favicon: `fotos/logo/logo_fb_1500.jpg` (foto de perfil de Facebook del negocio).
- **Ambiente:** las 4 fotos de terceros (creadores de IG) se retiraron del proyecto y no se publican. La sección se resuelve con un tratamiento tipográfico (patrón chicha, Bungee, azul/rojo) que evoca el letrero, «Pase casero», «Jr. Lomos Libres» y «cocina abierta».

## Interacciones
- Armador de pedido (plato → proteína → ají → bebida), total en soles, stepper.
- Filtro de la carta (Todos / Con arroz / Con pasta) con transición GSAP.
- Cinta de platos en loop; se pausa con hover, foco o toque.
- CTA «Pedir por teléfono»: en móvil abre `tel:+51955206177` (barra fija y menú); en el hero de escritorio copia el número o el resumen. En móvil el botón del hero se oculta para no repetir el de la barra.
- Barra fija móvil «Cómo llegar / Pedir por teléfono»; con ítems, «Ver pedido».

## Diferencias con el Figma
- Filtro por categoría (lo pedía el brief).
- Horario sin tabla de días.
- Mapa como tarjeta con «Cómo llegar», no iframe.
- Flecha «→» en SVG.
- Ambiente tipográfico en lugar del collage fotográfico de terceros.
- Pedido arranca vacío.
