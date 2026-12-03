import type { ReactNode } from 'react';
import { asset } from '../lib/asset';
import { AJIS, type AjiId } from '../data/lomos';

/** Flecha del Figma (Icono/Flecha). La fuente autoalojada no trae «→», así que va en SVG. */
export function Flecha({ className = '' }: { className?: string }) {
  return (
    <svg className={`flecha ${className}`} width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M2 9h12.5M10 4.5 14.5 9 10 13.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

/** Wordmark de dos líneas: LOMOS / * LIBRES * con extrusión roja. */
export function Wordmark({ tam, className = '' }: { tam: 'l' | 'm'; className?: string }) {
  return (
    <div className={`wordmark wordmark--${tam} ext ${className}`} aria-label="Lomos Libres" role="img">
      <span className="wordmark__l1" data-wm-linea aria-hidden="true">LOMOS</span>
      <span className="wordmark__l2" data-wm-linea aria-hidden="true">
        <span className="wordmark__ast" data-wm-ast>*</span>
        <span>LIBRES</span>
        <span className="wordmark__ast" data-wm-ast>*</span>
      </span>
    </div>
  );
}

export function EncabezadoSeccion({ num, titulo, bajada, id }: { num: string; titulo: ReactNode; bajada: ReactNode; id: string }) {
  return (
    <header className="enc">
      <div className="enc__titulo">
        <p className="t-mono enc__num" data-reveal>{num}</p>
        <h2 className="t-h1 ext enc__h" id={id} data-estampa>{titulo}</h2>
      </div>
      <p className="t-cuerpo-l enc__bajada" data-reveal data-delay="0.1">{bajada}</p>
    </header>
  );
}

/** Medidor de ají: 3 casillas, rellenas según el nivel. */
export function MedidorAji({ nivel }: { nivel: AjiId }) {
  const n = AJIS.find((a) => a.id === nivel)!.nivel;
  return (
    <span className="medidor" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} className={`medidor__p${i < n ? ' is-lleno' : ''}`} />
      ))}
    </span>
  );
}

export function Stepper({ cantidad, nombre, onMenos, onMas }: { cantidad: number; nombre: string; onMenos: () => void; onMas: () => void }) {
  return (
    <div className="stepper" role="group" aria-label={`Cantidad de ${nombre}`}>
      <button type="button" className="stepper__b" onClick={onMenos} aria-label={`Quitar uno de ${nombre}`}>−</button>
      <span className="stepper__v t-precio-m" aria-live="polite">{cantidad}</span>
      <button type="button" className="stepper__b" onClick={onMas} aria-label={`Agregar uno de ${nombre}`}>+</button>
    </div>
  );
}

/** Iconos del Figma (01 Sistema · Icono), con color heredado. */
export function Icono({ nombre }: { nombre: 'pin' | 'tel' | 'correo' | 'ig' | 'menu' | 'cerrar' }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'square' as const };
  return (
    <svg className="icono" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {nombre === 'pin' && (
        <>
          <path {...p} d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle {...p} cx="12" cy="10" r="3" />
        </>
      )}
      {nombre === 'tel' && (
        <path {...p} d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
      )}
      {nombre === 'correo' && (
        <>
          <path {...p} d="M2 4h20v16H2z" />
          <path {...p} d="m22 7-10 6L2 7" />
        </>
      )}
      {nombre === 'ig' && (
        <>
          <path {...p} d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z" />
          <circle {...p} cx="12" cy="12" r="4" />
          <path {...p} d="M17.5 6.5h.01" />
        </>
      )}
      {nombre === 'menu' && <path {...p} d="M4 6h16M4 12h16M4 18h16" />}
      {nombre === 'cerrar' && <path {...p} d="M18 6 6 18M6 6l12 12" />}
    </svg>
  );
}

/** Friso / campo del patrón rombo (01 Sistema · Patrón rombo, variantes Tonal y Vivo). */
export function Friso({ tema, vivos, n, className = '' }: { tema: 'azul' | 'tinta'; vivos: number[]; n: number; className?: string }) {
  return (
    <div className={`friso ${className}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <img key={i} src={asset(`img/rombo-${vivos.includes(i) ? 'vivo' : 'tonal'}-${tema}.svg`)} width="160" height="160" alt="" loading="lazy" decoding="async" />
      ))}
    </div>
  );
}
