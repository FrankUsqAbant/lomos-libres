import { EncabezadoSeccion, Wordmark } from './ui';

/**
 * Sección Ambiente: tratamiento gráfico en la identidad del Figma
 * (patrón chicha, Bungee, azul/rojo). Sin fotos de terceros ni de personas.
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
            <div className="collage__marco caja-ext" aria-hidden="true">
              <div className="cartel cartel--neon">
                <span className="cartel__trama" />
                <Wordmark tam="m" className="cartel__wm" />
                <span className="cartel__chip">Cajamarca · desde 2021</span>
              </div>
            </div>
            <figcaption className="t-mono-s collage__cap">01 — Lomos Libres</figcaption>
          </figure>

          <figure className="collage__f collage__f--pase" data-reveal>
            <div className="collage__marco caja-ext" aria-hidden="true">
              <div className="cartel cartel--pase">
                <span className="cartel__trama" />
                <p className="cartel__rotulo ext">
                  <span>PASE</span>
                  <span>CASERO</span>
                </p>
              </div>
            </div>
            <figcaption className="t-mono-s collage__cap">03 — Pase casero</figcaption>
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
            <div className="collage__marco caja-ext" aria-hidden="true">
              <div className="cartel cartel--cocina">
                <span className="cartel__trama" />
                <p className="cartel__rotulo ext">
                  <span>COCINA</span>
                  <span>ABIERTA</span>
                </p>
              </div>
            </div>
            <figcaption className="t-mono-s collage__cap">02 — Cocina abierta</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
