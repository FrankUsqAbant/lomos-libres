import { NEGOCIO } from '../data/lomos';
import { asset } from '../lib/asset';
import { Friso, Wordmark } from './ui';
import { BotonTelefono } from './BotonTelefono';

/** Posiciones del patrón «Vivo» en el campo de 4×5 del Figma (diagonal). */
const VIVOS_CAMPO = [3, 6, 9, 12];

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-h">
      <div className="wrap hero__in">
        <div className="hero__texto">
          <p className="t-mono hero__ante" data-hero-in>* Restaurante peruano · Cajamarca *</p>
          <h1 id="hero-h" className="hero__h">
            <Wordmark tam="l" className="hero__wm" />
          </h1>
          <p className="hero__bajada" data-hero-in>
            Lomos saltados y sus variantes: con pasta, chaufa o tacu tacu, y en versión de pollo. Cocina abierta y decoración carnavalesca<span className="solo-escritorio">, en Arnaldo Márquez 365</span>.
          </p>
          <div className="hero__acc" data-hero-in>
            <BotonTelefono className="btn btn--pri t-boton solo-escritorio-flex" etiqueta="Pedir por teléfono" />
            <a href="#carta" className="btn btn--sec t-boton">Ver la carta</a>
          </div>
        </div>
        <div className="hero__campo">
          <div className="hero__trama" aria-hidden="true">
            <Friso tema="azul" n={20} vivos={VIVOS_CAMPO} className="friso--campo" />
          </div>
          <figure className="hero__foto caja-ext" data-hero-foto>
            <img src={asset('img/hero-lomo.webp')} width="840" height="933" alt="Lomo saltao de Lomos Libres con papas fritas, arroz con choclo, cebolla y ají" fetchPriority="high" decoding="async" />
            <figcaption className="etq">Lomo saltao</figcaption>
          </figure>
          <div className="sello" data-hero-sello aria-label={`Desde ${NEGOCIO.desde}, Cajamarca`} role="img">
            <span className="t-mono-s">Desde</span>
            <span className="sello__anio">{NEGOCIO.desde}</span>
            <span className="t-mono-s">Cajamarca</span>
          </div>
        </div>
      </div>
      <Friso tema="azul" n={3} vivos={[1]} className="friso--banda solo-movil" />
    </section>
  );
}
