import { createContext, useCallback, useContext, useMemo, useReducer, useRef, useState, type ReactNode } from 'react';
import { AJIS, BEBIDAS_ARMADOR, NEGOCIO, PLATOS_ARMADOR, PROTEINAS, type AjiId, type ProteinaId } from '../data/lomos';

/**
 * Pedido de un plato + una bebida, como el armador del Figma (04 Interacciones).
 * Los precios salen solo de la carta publicada (data/lomos.ts). No se envía nada:
 * «Pedir por teléfono» llama (móvil) o copia el resumen (escritorio).
 */
type Estado = {
  plato: string | null;
  proteina: ProteinaId;
  aji: AjiId;
  cantPlato: number;
  bebida: string | null;
  cantBebida: number;
};

type Accion =
  | { t: 'plato'; id: string; proteina?: ProteinaId }
  | { t: 'quitarPlato' }
  | { t: 'proteina'; id: ProteinaId }
  | { t: 'aji'; id: AjiId }
  | { t: 'bebida'; id: string | null }
  | { t: 'cantPlato'; d: number }
  | { t: 'cantBebida'; d: number };

const INICIAL: Estado = { plato: null, proteina: 'finura', aji: 'medio', cantPlato: 1, bebida: null, cantBebida: 1 };

function reducir(s: Estado, a: Accion): Estado {
  switch (a.t) {
    case 'plato':
      return { ...s, plato: a.id, proteina: a.proteina ?? s.proteina, cantPlato: s.plato ? s.cantPlato : 1 };
    case 'quitarPlato':
      return { ...s, plato: null, cantPlato: 1 };
    case 'proteina':
      return { ...s, proteina: a.id };
    case 'aji':
      return { ...s, aji: a.id };
    case 'bebida':
      return { ...s, bebida: a.id, cantBebida: 1 };
    case 'cantPlato': {
      const n = s.cantPlato + a.d;
      return n <= 0 ? { ...s, plato: null, cantPlato: 1 } : { ...s, cantPlato: Math.min(n, 20) };
    }
    case 'cantBebida': {
      const n = s.cantBebida + a.d;
      return n <= 0 ? { ...s, bebida: null, cantBebida: 1 } : { ...s, cantBebida: Math.min(n, 20) };
    }
  }
}

export type Linea = { clave: 'plato' | 'bebida'; nombre: string; detalle: string; cantidad: number; subtotal: number };

type Ctx = {
  s: Estado;
  despachar: (a: Accion) => void;
  lineas: Linea[];
  total: number;
  items: number;
  resumenTexto: string;
  aviso: string | null;
  avisar: (t: string) => void;
};

const PedidoCtx = createContext<Ctx | null>(null);

export function PedidoProvider({ children }: { children: ReactNode }) {
  const [s, despachar] = useReducer(reducir, INICIAL);
  const [aviso, setAviso] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const avisar = useCallback((t: string) => {
    setAviso(t);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAviso(null), 3200);
  }, []);

  const valor = useMemo<Ctx>(() => {
    const lineas: Linea[] = [];
    const plato = PLATOS_ARMADOR.find((p) => p.id === s.plato);
    if (plato) {
      const prot = PROTEINAS.find((p) => p.id === s.proteina)!;
      const aji = AJIS.find((a) => a.id === s.aji)!;
      lineas.push({
        clave: 'plato',
        nombre: plato.etiqueta,
        detalle: `${prot.etiqueta} · ${aji.id === 'sin' ? 'sin ají' : `ají ${aji.etiqueta.toLowerCase()}`}`,
        cantidad: s.cantPlato,
        subtotal: plato.precios[s.proteina] * s.cantPlato,
      });
    }
    const bebida = BEBIDAS_ARMADOR.find((b) => b.id === s.bebida);
    if (bebida) lineas.push({ clave: 'bebida', nombre: bebida.etiqueta, detalle: "Pa' la sed", cantidad: s.cantBebida, subtotal: bebida.precio * s.cantBebida });
    const total = lineas.reduce((a, l) => a + l.subtotal, 0);
    const items = lineas.reduce((a, l) => a + l.cantidad, 0);
    const resumenTexto = lineas.length
      ? `Pedido para Lomos Libres:\n${lineas.map((l) => `- ${l.cantidad} × ${l.nombre} (${l.detalle}): S/ ${l.subtotal}`).join('\n')}\nTotal referencial: S/ ${total} (precios de la carta publicada; confirmar al llamar).\nTeléfono: ${NEGOCIO.telefono}`
      : `Lomos Libres · ${NEGOCIO.telefono}`;
    return { s, despachar, lineas, total, items, resumenTexto, aviso, avisar };
  }, [s, aviso, avisar]);

  return <PedidoCtx.Provider value={valor}>{children}</PedidoCtx.Provider>;
}

export function usePedido() {
  const c = useContext(PedidoCtx);
  if (!c) throw new Error('usePedido fuera de PedidoProvider');
  return c;
}

/** Puntero fino + hover = escritorio: copiar en lugar de marcar. */
export function esEscritorio() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = texto;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}
