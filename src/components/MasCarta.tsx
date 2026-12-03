import type { ReactNode } from 'react';
import { CHAUFITAS, PA_LA_SED, PA_OLVIDAR, PA_PICARLE, TAYPAS, soles, type Fila } from '../data/lomos';
import { EncabezadoSeccion } from './ui';
import { asset } from '../lib/asset';

function Filas({ filas }: { filas: Fila[] }) {
  return (
    <ul className="filas">
      {filas.map((f, i) => (
        <li key={i} className="fila">
          <span className="fila__txt">
            <span className="fila__n">{f.nombre}</span>
            {f.detalle && <span className="fila__d">{f.detalle}</span>}
          </span>
          <span className="fila__guia" aria-hidden="true" />
          <span className="t-precio-s fila__p">{soles(f.precio)}</span>
        </li>
      ))}
    </ul>
  );
}

function Bloque({ titulo, nota, foto, children }: { titulo: string; nota?: string; foto?: { src: string; w: number; h: number; alt: string; alto: number }; children: ReactNode }) {
  return (
    <div className="bloque" data-reveal>
      <h3 className="t-h3 ext bloque__h">{titulo}</h3>
      {nota && <p className="t-cuerpo-s bloque__nota">{nota}</p>}
      {foto && (
        <div className="bloque__foto caja-ext" style={{ ['--alto' as string]: `${foto.alto}px` }} data-reveal-foto>
          <img src={foto.src} width={foto.w} height={foto.h} alt={foto.alt} loading="lazy" decoding="async" />
        </div>
      )}
      {children}
    </div>
  );
}

export function MasCarta() {
  return (
    <section className="sec sec--tinta mas" aria-labelledby="mas-h">
      <div className="wrap sec__in">
        <EncabezadoSeccion num="02 — Más de la carta" titulo="MÁS DE LA CARTA" id="mas-h" bajada="Para picar, para acompañar y para brindar. Los precios en soles son los de la carta publicada." />
        <div className="mas__cols">
          <div className="mas__col">
            <Bloque titulo="PA' PICARLE">
              <Filas filas={PA_PICARLE} />
            </Bloque>
            <Bloque titulo="CHAUFITAS" nota="Salteadas al wok, con huevito y platanito frito." foto={{ src: asset('img/mas-chaufita.webp'), w: 800, h: 691, alt: 'Chaufita con huevo frito y plátano', alto: 260 }}>
              <Filas filas={CHAUFITAS} />
            </Bloque>
          </div>
          <div className="mas__col">
            <Bloque titulo="TAYPA'S" nota="Para 2 personas. «Ojo, hay personas que lo terminan solas»." foto={{ src: asset('img/mas-taypas.webp'), w: 800, h: 594, alt: "Taypa's: tacu lomazo para dos con huevos fritos", alto: 288 }}>
              <Filas filas={TAYPAS} />
            </Bloque>
          </div>
          <div className="mas__col">
            <Bloque titulo="PA' LA SED">
              <Filas filas={PA_LA_SED} />
            </Bloque>
            <Bloque titulo="PA' OLVIDAR">
              <p className="t-cuerpo-m">{PA_OLVIDAR}</p>
              <span className="etq etq--papel">Precios: consultar</span>
            </Bloque>
          </div>
        </div>
      </div>
    </section>
  );
}
