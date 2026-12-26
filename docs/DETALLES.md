# Lomos Libres · Detalles del proyecto

[← Volver al inicio](https://github.com/FrankUsqAbant/lomos-libres#readme) · [Abrir la web](https://frankusqabant.github.io/lomos-libres/)

Web para un restaurante de lomos saltados de Cajamarca, con los colores y las letras del cartel chicha. Está hecha con React 19, TypeScript, Tailwind 4 y Vite 6; el movimiento usa GSAP y Lenis. Es una muestra de diseño: no es el sitio oficial del negocio.

## Qué se puede hacer

- **Comparar por carne:** cada plato muestra su precio con pollo, clásico o finura.
- **Armar el pedido:** plato, carne, nivel de ají y bebida, con el total siempre a la vista.
- **Empezar desde la carta:** «Armar este plato» lo lleva al pedido con la carne ya elegida.
- **Pedir por teléfono:** el botón copia el resumen y, en celular, abre la llamada.

El nivel de ají es una propuesta de diseño: no está en su carta y no cambia el precio.

## Qué hay aquí

```
src/components/    cada parte de la página
src/data/          platos, precios y bebidas
src/lib/           pedido y movimiento
src/tokens.css     colores, letras y medidas
public/            fotos y letras
docs/              portada animada, foto y esta página
```

## Verla en tu computadora

```bash
npm install
npm run dev
```

Los precios y las fotos de los platos salen de la carta publicada en Deliver Cajamarca.

El código tiene licencia [MIT](../LICENSE). Las fotos y la marca pertenecen al negocio.
