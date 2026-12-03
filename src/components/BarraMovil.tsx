import { useEffect, useRef, useState } from 'react';
import { NEGOCIO, soles } from '../data/lomos';
import { usePedido } from '../lib/pedido';
import { BotonTelefono } from './BotonTelefono';
import { LineasPedido, Total } from './Pedido';
import { Flecha, Icono } from './ui';

/** Barra fija inferior (solo móvil): Vacío → Con ítems → Expandido (hoja), según 04 Interacciones. */
export function BarraMovil() {
  const { items, total, lineas } = usePedido();
  const [abierta, setAbierta] = useState(false);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const abrirRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!lineas.length) setAbierta(false);
  }, [lineas.length]);

  useEffect(() => {
    document.documentElement.classList.toggle('hoja-abierta', abierta);
    if (!abierta) return;
    cerrarRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierta(false);
        abrirRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [abierta]);

  const conItems = lineas.length > 0;

  return (
    <div className="barra-movil">
      <div className={`velo${abierta ? ' is-on' : ''}`} onClick={() => setAbierta(false)} aria-hidden="true" />
      <div className={`hoja${abierta ? ' is-on' : ''}`} role="dialog" aria-modal="true" aria-labelledby="hoja-h" hidden={!abierta}>
        <div className="hoja__cab">
          <h2 id="hoja-h" className="t-boton hoja__h">Tu pedido</h2>
          <button ref={cerrarRef} type="button" className="hoja__cerrar" onClick={() => setAbierta(false)} aria-label="Cerrar pedido">
            <Icono nombre="cerrar" />
          </button>
        </div>
        <LineasPedido />
        <div className="total total--hoja">
          <span className="t-boton">Total</span>
          <Total />
        </div>
        <p className="t-cuerpo-s hoja__nota">Precios en soles según la carta publicada. Confirma el pedido y la vigencia al llamar.</p>
        <BotonTelefono className="btn btn--azul t-boton btn--ancho" etiqueta="Pedir por teléfono" conResumen />
        <a className="btn btn--borde t-boton btn--ancho" href={NEGOCIO.deliver.url} target="_blank" rel="noopener noreferrer">Pedir por Deliver Cajamarca</a>
      </div>
      <div className={`barra${conItems ? ' is-items' : ''}`} aria-label="Acciones rápidas">
        {conItems ? (
          <>
            <button ref={abrirRef} type="button" className="barra__resumen" onClick={() => setAbierta(true)} aria-label={`Ver pedido: ${items} ítems, ${soles(total)}`}>
              <span className="t-mono-s barra__n">{items} {items === 1 ? 'ítem' : 'ítems'}</span>
              <span className="t-precio-l barra__t">{soles(total)}</span>
            </button>
            <button type="button" className="btn btn--pri t-boton" onClick={() => setAbierta(true)} aria-expanded={abierta}>
              Ver pedido <Flecha />
            </button>
          </>
        ) : (
          <>
            <a className="barra__pin" href={NEGOCIO.comoLlegar} target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar (abre Google Maps)">
              <Icono nombre="pin" />
            </a>
            <BotonTelefono className="btn btn--pri t-boton barra__pedir" etiqueta="Pedir por teléfono" flecha={false} />
          </>
        )}
      </div>
    </div>
  );
}
