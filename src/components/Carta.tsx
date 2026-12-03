import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { FILTROS, LOMO_SALTAO, PLATOS_REJILLA, PROTEINAS, soles, type Plato, type ProteinaId } from '../data/lomos';
import { esEscritorio, usePedido } from '../lib/pedido';
import { prefersReducedMotion } from '../lib/motion';
import { EncabezadoSeccion, Flecha } from './ui';

export function SelectorProteina({ plato, valor, onCambio, nombreGrupo }: { plato: Plato; valor: ProteinaId; onCambio: (p: ProteinaId) => void; nombreGrupo: string }) {
  return (
    <div className="prots" role="radiogroup" aria-label={nombreGrupo}>
      {PROTEINAS.map((p) => (
        <button
          key={p.id}
          type="button"
          role="radio"
          aria-checked={valor === p.id}
          className={`prot${valor === p.id ? ' is-sel' : ''}`}
          onClick={() => onCambio(p.id)}
        >
          <span className="t-mono-s prot__et">{p.etiqueta}</span>
          <span className="prot__corte">{p.corte}</span>
          <span className="t-precio-m prot__precio">{soles(plato.precios[p.id])}</span>
        </button>
      ))}
    </div>
  );
}

function Destacado() {
  const { s, despachar, avisar } = usePedido();
  const [prot, setProt] = useState<ProteinaId>('finura');
  const enPedido = s.plato === LOMO_SALTAO.id;
  return (
    <article className={`dest caja-ext${enPedido ? ' is-sel' : ''}`} data-reveal>
      <div className="dest__foto" data-reveal-foto>
        <img src={LOMO_SALTAO.foto} width="1200" height="900" alt={LOMO_SALTAO.alt} loading="lazy" decoding="async" />
        {enPedido && <span className="etq etq--azul dest__etq">En tu pedido</span>}
      </div>
      <div className="dest__panel">
        <p className="t-mono dest__cat">Lomos saltados</p>
        <h3 className="dest__h ext">{LOMO_SALTAO.nombre}</h3>
        <p className="dest__desc">{LOMO_SALTAO.descripcion}</p>
        <SelectorProteina plato={LOMO_SALTAO} valor={prot} onCambio={setProt} nombreGrupo="Proteína del lomo saltao" />
        <button
          type="button"
          className="btn btn--azul t-boton dest__btn"
          onClick={() => {
            despachar({ t: 'plato', id: LOMO_SALTAO.id, proteina: prot });
            if (esEscritorio()) avisar('Lomo saltao en tu pedido · ajústalo en «Arma tu pedido»');
          }}
        >
          Armar este plato <Flecha />
        </button>
      </div>
    </article>
  );
}

function Tarjeta({ plato, estilo, medio }: { plato: Plato; estilo: CSSProperties; medio: boolean }) {
  const { s, despachar, avisar } = usePedido();
  const sel = s.plato === plato.id;
  return (
    <li className={`tarj-cel${medio ? ' is-medio' : ''}`} style={estilo} data-tarjeta>
      <button
        type="button"
        className={`tarj caja-ext${sel ? ' is-sel' : ''}`}
        aria-pressed={sel}
        onClick={() => {
          if (sel) return despachar({ t: 'quitarPlato' });
          despachar({ t: 'plato', id: plato.id });
          if (esEscritorio()) avisar(`${plato.etiqueta} en tu pedido · ajústalo en «Arma tu pedido»`);
        }}
      >
        <span className="tarj__foto">
          <img src={plato.foto} width="900" height="675" alt={plato.alt} loading="lazy" decoding="async" />
          {sel && <span className="etq etq--azul tarj__etq">En tu pedido</span>}
        </span>
        <span className="tarj__cuerpo">
          <span className="tarj__h">{plato.nombre}</span>
          <span className="tarj__desc">{plato.descripcion}</span>
          <span className="filete" aria-hidden="true" />
          <span className="tarj__precios">
            {PROTEINAS.map((p) => (
              <span key={p.id} className="tarj__precio">
                <span className="t-mono-s">{p.etiqueta}</span>
                <span className={`t-precio-m${p.id === 'finura' ? ' is-azul' : ''}`}>{soles(plato.precios[p.id])}</span>
              </span>
            ))}
          </span>
          <span className="accion t-nav">
            {sel ? 'Quitar del pedido' : 'Armar este plato'} <Flecha />
          </span>
        </span>
      </button>
    </li>
  );
}

export function Carta() {
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]['id']>('todos');
  const rejilla = useRef<HTMLUListElement>(null);
  const primera = useRef(true);

  const visibles = PLATOS_REJILLA.filter((p) => filtro === 'todos' || p.categoria === filtro);
  // Orden visual de escritorio (rejilla de 3 columnas del Figma; columna central desplazada 48 px).
  const porOrden = [...visibles].sort((a, b) => (a.ordenEscritorio ?? 0) - (b.ordenEscritorio ?? 0));

  useLayoutEffect(() => {
    if (primera.current) {
      primera.current = false;
      return;
    }
    if (prefersReducedMotion() || !rejilla.current) return;
    const items = rejilla.current.querySelectorAll('[data-tarjeta]');
    gsap.fromTo(items, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.42, ease: 'power3.out', stagger: 0.05, overwrite: true });
  }, [filtro]);

  return (
    <section className="sec sec--papel carta" id="carta" aria-labelledby="carta-h">
      <div className="wrap sec__in">
        <EncabezadoSeccion num="01 — La carta" titulo="LA CARTA" id="carta-h" bajada="Cada plato se pide con tres proteínas: pollo (pechuga), clásico (cadera) o finura (lomo fino)." />
        <Destacado />
        <div className="filtro" data-reveal>
          <p className="t-mono-s filtro__et" id="filtro-et">Filtrar la carta</p>
          <div className="filtro__chips" role="group" aria-labelledby="filtro-et">
            {FILTROS.map((f) => (
              <button key={f.id} type="button" className={`chip${filtro === f.id ? ' is-sel' : ''}`} aria-pressed={filtro === f.id} onClick={() => setFiltro(f.id)}>
                <span className="t-nav">{f.etiqueta}</span>
                <span className="t-precio-s chip__n">{f.id === 'todos' ? PLATOS_REJILLA.length : PLATOS_REJILLA.filter((p) => p.categoria === f.id).length}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="rejilla" ref={rejilla} aria-live="polite">
          {visibles.map((p) => {
            const i = porOrden.indexOf(p);
            return <Tarjeta key={p.id} plato={p} medio={i % 3 === 1} estilo={{ ['--orden' as string]: i }} />;
          })}
        </ul>
        <p className="t-cuerpo-s nota" data-reveal>Precios en soles según la carta publicada. Confirmar vigencia en el local.</p>
      </div>
    </section>
  );
}
