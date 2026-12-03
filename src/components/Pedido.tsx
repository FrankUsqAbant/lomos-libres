import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AJIS, BEBIDAS_ARMADOR, NEGOCIO, PLATOS_ARMADOR, soles } from '../data/lomos';
import { usePedido } from '../lib/pedido';
import { prefersReducedMotion } from '../lib/motion';
import { BotonTelefono } from './BotonTelefono';
import { SelectorProteina } from './Carta';
import { EncabezadoSeccion, MedidorAji, Stepper } from './ui';

/** Total con fundido y desplazamiento vertical de 4 px (120 ms, lineal), como en 04 Interacciones. */
export function Total({ className = '' }: { className?: string }) {
  const { total } = usePedido();
  const ref = useRef<HTMLSpanElement>(null);
  const previo = useRef(total);
  useEffect(() => {
    if (previo.current === total || !ref.current || prefersReducedMotion()) return;
    gsap.fromTo(ref.current, { autoAlpha: 0.2, y: total > previo.current ? 4 : -4 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: 'none' });
    previo.current = total;
  }, [total]);
  return (
    <span ref={ref} className={`t-precio-l total__v ${className}`} aria-live="polite" aria-atomic="true">
      {soles(total)}
    </span>
  );
}

export function LineasPedido() {
  const { lineas, despachar } = usePedido();
  if (!lineas.length) return <p className="t-cuerpo-s resumen__vacio">Aún no eliges un plato. Empieza en el paso 1 o toca «Armar este plato» en la carta.</p>;
  return (
    <ul className="lineas">
      {lineas.map((l) => (
        <li key={l.clave} className="linea">
          <span className="linea__info">
            <span className="linea__n">{l.nombre}</span>
            <span className="linea__d">{l.detalle}</span>
          </span>
          <Stepper
            cantidad={l.cantidad}
            nombre={l.nombre}
            onMenos={() => despachar({ t: l.clave === 'plato' ? 'cantPlato' : 'cantBebida', d: -1 })}
            onMas={() => despachar({ t: l.clave === 'plato' ? 'cantPlato' : 'cantBebida', d: 1 })}
          />
          <span className="t-precio-s linea__p">{soles(l.subtotal)}</span>
        </li>
      ))}
    </ul>
  );
}

function Resumen() {
  return (
    <aside className="resumen caja-ext" aria-labelledby="resumen-h" data-reveal data-delay="0.1">
      <h3 id="resumen-h" className="t-h3 ext resumen__h">TU PEDIDO</h3>
      <LineasPedido />
      <span className="linea-gruesa" aria-hidden="true" />
      <div className="total">
        <span className="t-mono">Total</span>
        <Total />
      </div>
      <BotonTelefono className="btn btn--azul t-boton btn--ancho" etiqueta="Pedir por teléfono" conResumen />
      <p className="t-mono-s resumen__llama">Llama al {NEGOCIO.telefono}</p>
      <a className="btn btn--borde t-boton btn--ancho" href={NEGOCIO.deliver.url} target="_blank" rel="noopener noreferrer">Pedir por Deliver</a>
      <p className="t-cuerpo-s resumen__nota">Envío por Deliver desde {NEGOCIO.deliver.envioDesde}, no incluido en el total. En este demo, el botón copia el resumen (en el celular abre la llamada); no se envía ningún pedido.</p>
    </aside>
  );
}

export function Pedido() {
  const { s, despachar } = usePedido();
  const plato = PLATOS_ARMADOR.find((p) => p.id === s.plato) ?? PLATOS_ARMADOR[1];
  return (
    <section className="sec sec--azul pedido" id="pedido" aria-labelledby="pedido-h">
      <div className="wrap sec__in">
        <EncabezadoSeccion num="05 — Pedido" titulo="ARMA TU PEDIDO" id="pedido-h" bajada="Elige el plato, la proteína y el ají. El total se calcula con los precios de la carta publicada." />
        <div className="pedido__cols">
          <div className="armador caja-ext" data-reveal>
            <fieldset className="paso">
              <legend className="t-mono paso__et">1 — Elige el plato</legend>
              <div className="paso__platos">
                {PLATOS_ARMADOR.map((p) => (
                  <button key={p.id} type="button" data-id={p.id} className={`chip${s.plato === p.id ? ' is-sel' : ''}`} aria-pressed={s.plato === p.id} onClick={() => despachar(s.plato === p.id ? { t: 'quitarPlato' } : { t: 'plato', id: p.id })}>
                    <span className="t-nav">{p.etiqueta}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="paso">
              <legend className="t-mono paso__et">2 — Elige la proteína</legend>
              <SelectorProteina plato={plato} valor={s.proteina} onCambio={(id) => despachar({ t: 'proteina', id })} nombreGrupo="Proteína" />
            </fieldset>
            <fieldset className="paso">
              <legend className="t-mono paso__et">3 — Nivel de ají (propuesta)</legend>
              <div className="ajis" role="radiogroup" aria-label="Nivel de ají">
                {AJIS.map((a) => (
                  <button key={a.id} type="button" role="radio" aria-checked={s.aji === a.id} className={`aji${s.aji === a.id ? ' is-sel' : ''}`} onClick={() => despachar({ t: 'aji', id: a.id })}>
                    <MedidorAji nivel={a.id} />
                    <span className="t-mono-s">{a.etiqueta}</span>
                  </button>
                ))}
              </div>
              <p className="t-cuerpo-s paso__nota">Niveles propuestos para el demo, aún no confirmados por el local. El ají no cambia el precio.</p>
            </fieldset>
            <fieldset className="paso">
              <legend className="t-mono paso__et">4 — Acompaña</legend>
              <div className="paso__bebidas">
                <button type="button" className={`chip${s.bebida === null ? ' is-sel' : ''}`} aria-pressed={s.bebida === null} onClick={() => despachar({ t: 'bebida', id: null })}>
                  <span className="t-nav">Sin bebida</span>
                </button>
                {BEBIDAS_ARMADOR.map((b) => (
                  <button key={b.id} type="button" className={`chip${s.bebida === b.id ? ' is-sel' : ''}`} aria-pressed={s.bebida === b.id} onClick={() => despachar({ t: 'bebida', id: b.id })}>
                    <span className="t-nav">{b.etiqueta}</span>
                    <span className="t-precio-s chip__n">{soles(b.precio)}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <Resumen />
        </div>
      </div>
    </section>
  );
}
