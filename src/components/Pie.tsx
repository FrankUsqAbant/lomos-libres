import { NEGOCIO } from '../data/lomos';
import { Friso, Wordmark } from './ui';

export function Pie() {
  return (
    <footer className="pie">
      <div className="wrap pie__in">
        <div className="pie__cols">
          <div className="pie__marca">
            <Wordmark tam="m" />
            <p className="t-cuerpo-m">Lomos saltados y sus variantes. Cajamarca, desde {NEGOCIO.desde}.</p>
          </div>
          <div className="pie__col">
            <p className="t-mono pie__et">Contacto</p>
            <a href={NEGOCIO.comoLlegar} target="_blank" rel="noopener noreferrer">{NEGOCIO.direccion}</a>
            <a href={NEGOCIO.tel}>{NEGOCIO.telefono}</a>
            <a href={`mailto:${NEGOCIO.correo}`}>{NEGOCIO.correo}</a>
          </div>
          <div className="pie__col">
            <p className="t-mono pie__et">Síguenos y pide</p>
            <a href={NEGOCIO.instagram.url} target="_blank" rel="noopener noreferrer">Instagram · {NEGOCIO.instagram.usuario}</a>
            <a href={NEGOCIO.deliver.url} target="_blank" rel="noopener noreferrer">Deliver Cajamarca · {NEGOCIO.deliver.etiqueta}</a>
          </div>
        </div>
        <span className="linea-clara" aria-hidden="true" />
        <p className="t-mono-s pie__legal">Demo de diseño por <a href="https://frank-abanto.pages.dev/" target="_blank" rel="noopener">abanto.dev</a> · no es el sitio oficial. {NEGOCIO.razonSocial} · RUC {NEGOCIO.ruc}.</p>
      </div>
      <Friso tema="tinta" n={3} vivos={[1]} className="friso--banda solo-movil" />
      <Friso tema="tinta" n={10} vivos={[2, 6]} className="friso--banda friso--escritorio" />
    </footer>
  );
}
