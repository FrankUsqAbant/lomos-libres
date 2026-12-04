import { asset } from '../lib/asset';
import { EncabezadoSeccion } from './ui';

/**
 * Sección Ambiente: tratamiento gráfico en la identidad del Figma
 * Fotos del Instagram oficial @lomos.libres (sin rostros reconocibles) + placa tipográfica «Jr. Lomos Libres».
 * Los letreros evocado («Pase casero», «Jr. Lomos Libres», cocina abierta)
 * salen de descripciones públicas del local, no de fotografías de creadores.
 */
export function Ambiente() {
  return (
    <section className="sec sec--rojo amb" id="ambiente" aria-labelledby="amb-h">
      <div className="wrap sec__in">
        <EncabezadoSeccion
          num="03 — Ambiente"
          titulo="AMBIENTE"
          id="amb-h"
          bajada="Decoración carnavalesca de cultura chicha, cocina abierta, sillas de colores y letreros pintados a mano."
        />
        <div className="collage">
          <figure className="collage__f collage__f--neon" data-reveal>
            <div className="collage__marco caja-ext">
              <img className="collage__foto" src={asset('img/amb-local.webp')} alt="Salón de Lomos Libres con luces colgantes, mural y un lomo saltado en primer plano" width="1400" height="846" loading="lazy" />
            </div>
            <figcaption className="t-mono-s collage__cap">01 — En el salón</figcaption>
          </figure>

          <figure className="collage__f collage__f--pase" data-reveal>
            <div className="collage__marco caja-ext">
              <img className="collage__foto" src={asset('img/amb-wok2.webp')} alt="Lomo saltándose al wok con llama alta" width="680" height="958" loading="lazy" />
            </div>
            <figcaption className="t-mono-s collage__cap">03 — Al wok</figcaption>
          </figure>

          <figure className="collage__f collage__f--cubierta" data-reveal>
            <div className="collage__marco caja-ext" aria-hidden="true">
              <div className="cartel cartel--jr">
                <span className="cartel__trama" />
                <div className="cartel__placa">
                  <span className="t-mono-s">Jr.</span>
                  <span className="cartel__placa-n ext">
                    LOMOS
                    <br />
                    LIBRES
                  </span>
                  <span className="t-mono-s">Cajamarca</span>
                </div>
              </div>
            </div>
            <figcaption className="t-mono-s collage__cap">04 — Jr. Lomos Libres</figcaption>
          </figure>

          <figure className="collage__f collage__f--fettu" data-reveal>
            <div className="collage__marco caja-ext">
              <img className="collage__foto" src={asset('img/amb-wok.webp')} alt="Fogonazo del wok en la cocina abierta" width="1020" height="762" loading="lazy" />
            </div>
            <figcaption className="t-mono-s collage__cap">02 — Cocina abierta</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
