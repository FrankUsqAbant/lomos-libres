import { NEGOCIO } from '../data/lomos';
import { EncabezadoSeccion, Flecha, Icono } from './ui';

const CONTACTO = [
  { icono: 'pin' as const, et: 'Dirección', v: `${NEGOCIO.direccion}. ${NEGOCIO.referencia}.`, href: NEGOCIO.comoLlegar, ext: true },
  { icono: 'tel' as const, et: 'Teléfono', v: NEGOCIO.telefono, href: NEGOCIO.tel },
  { icono: 'correo' as const, et: 'Correo', v: NEGOCIO.correo, href: `mailto:${NEGOCIO.correo}` },
  { icono: 'ig' as const, et: 'Instagram', v: NEGOCIO.instagram.usuario, href: NEGOCIO.instagram.url, ext: true },
];

export function Ubicacion() {
  return (
    <section className="sec sec--amarillo ubic" id="ubicacion" aria-labelledby="ubic-h">
      <div className="wrap sec__in">
        <EncabezadoSeccion num="04 — Ubicación y horario" titulo="DÓNDE ESTAMOS" id="ubic-h" bajada={`${NEGOCIO.direccion}. ${NEGOCIO.referencia}.`} />
        <div className="ubic__cols">
          <div className="ubic__datos">
            <div className="contacto" data-reveal>
              <h3 className="t-h3 ext">CONTACTO</h3>
              <ul>
                {CONTACTO.map((c) => (
                  <li key={c.et} className="contacto__fila">
                    <Icono nombre={c.icono} />
                    <span className="contacto__txt">
                      <span className="t-mono-s contacto__et">{c.et}</span>
                      <a className="contacto__v" href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {c.v}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="horario" data-reveal>
              <div className="horario__tit">
                <h3 className="t-h3 ext">HORARIO</h3>
                <span className="etq etq--borde">Referencial</span>
              </div>
              {/* Sin días ni horas: las fuentes públicas se contradicen (INFO.md §3). */}
              <div className="horario__fila">
                <span className="t-mono horario__dia">Días y horas</span>
                <span className="etq etq--borde">Por confirmar</span>
              </div>
              <p className="t-cuerpo-s horario__nota">Horario referencial · por confirmar. Las fuentes públicas (Deliver, Google Maps) no coinciden; confirma por teléfono antes de ir.</p>
            </div>
          </div>
          <a className="mapa caja-ext" href={NEGOCIO.comoLlegar} target="_blank" rel="noopener noreferrer" aria-label={`Cómo llegar a ${NEGOCIO.direccion} (abre Google Maps)`} data-reveal>
            <span className="mapa__trama" aria-hidden="true" />
            <span className="mapa__ficha caja-ext">
              <span className="etq etq--tinta">Mapa por integrar</span>
              <span className="t-h3 mapa__h">JR. ARNALDO MÁRQUEZ 365</span>
              <span className="t-cuerpo-m">{NEGOCIO.urbanizacion}</span>
              <span className="t-dato mapa__coords">
                {NEGOCIO.coords.lat}, {NEGOCIO.coords.lng}
              </span>
              <span className="accion t-nav">Cómo llegar <Flecha /></span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
