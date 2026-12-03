import { useState } from 'react';
import { CINTA } from '../data/lomos';

/** Cinta de platos en bucle (translateX 0 → −50 %, 29 s lineal). Pausa con hover, foco o toque mantenido. */
export function Cinta() {
  const [pausa, setPausa] = useState(false);
  const pista = (dup: boolean) => (
    <ul className="cinta__grupo" aria-hidden={dup || undefined}>
      {CINTA.map((p) => (
        <li key={p}>
          <span className="cinta__plato">{p}</span>
          <span className="cinta__ast" aria-hidden="true">*</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={`cinta${pausa ? ' is-pausa' : ''}`}
      role="region"
      aria-label="Platos de la carta"
      tabIndex={0}
      onPointerDown={() => setPausa(true)}
      onPointerUp={() => setPausa(false)}
      onPointerLeave={() => setPausa(false)}
      onPointerCancel={() => setPausa(false)}
    >
      <div className="cinta__pista t-cinta">
        {pista(false)}
        {pista(true)}
      </div>
      <span className="cinta__pausa t-mono-s" aria-hidden="true">II Pausa</span>
    </div>
  );
}
