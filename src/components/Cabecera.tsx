import { useEffect, useRef, useState } from 'react';
import { NEGOCIO } from '../data/lomos';
import { Flecha, Icono } from './ui';

const NAV = [
  { href: '#carta', t: 'Carta' },
  { href: '#ambiente', t: 'Ambiente' },
  { href: '#ubicacion', t: 'Ubicación' },
  { href: '#pedido', t: 'Pedido' },
];

export function Franja() {
  return (
    <div className="franja" role="note">
      <p className="t-franja">Demo de diseño por <a href="https://frank-abanto.pages.dev/" target="_blank" rel="noopener">abanto.dev</a> · no es el sitio oficial</p>
    </div>
  );
}

export function Cabecera() {
  const [oculta, setOculta] = useState(false);
  const [menu, setMenu] = useState(false);
  const ultimo = useRef(0);
  const botonMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - ultimo.current;
      if (Math.abs(d) > 6) {
        setOculta(d > 0 && y > 320);
        ultimo.current = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-abierto', menu);
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (setMenu(false), botonMenu.current?.focus());
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  return (
    <>
      <header className={`cab${oculta && !menu ? ' is-oculta' : ''}`}>
        <div className="wrap cab__in">
          <a href="#inicio" className="cab__marca t-h3 ext" aria-label="Lomos Libres, inicio">LOMOS LIBRES</a>
          <nav className="cab__nav t-nav" aria-label="Secciones">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="cab__link">{n.t}</a>
            ))}
          </nav>
          <div className="cab__acc">
            <a href="#ubicacion" className="btn btn--sec t-boton">Ubicación</a>
            <a href="#pedido" className="btn btn--pri t-boton">Pedir <Flecha /></a>
          </div>
          <button
            ref={botonMenu}
            type="button"
            className="cab__menu"
            aria-expanded={menu}
            aria-controls="menu-movil"
            aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenu((m) => !m)}
          >
            <Icono nombre={menu ? 'cerrar' : 'menu'} />
          </button>
        </div>
      </header>
      <div id="menu-movil" className={`menu${menu ? ' is-abierto' : ''}`} hidden={!menu}>
        <nav className="menu__nav" aria-label="Menú">
          {NAV.map((n, i) => (
            <a key={n.href} href={n.href} className="menu__link t-h1m ext" style={{ transitionDelay: `${60 + i * 50}ms` }} onClick={() => setMenu(false)}>
              {n.t}
            </a>
          ))}
        </nav>
        <div className="menu__pie">
          <a href={NEGOCIO.tel} className="btn btn--pri t-boton btn--ancho">Pedir por teléfono <Flecha /></a>
          <p className="t-mono-s menu__dato">{NEGOCIO.direccion}</p>
        </div>
      </div>
    </>
  );
}
