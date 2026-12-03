import type { MouseEvent, ReactNode } from 'react';
import { NEGOCIO } from '../data/lomos';
import { copiar, esEscritorio, usePedido } from '../lib/pedido';
import { Flecha } from './ui';

/**
 * CTA «Pedir por teléfono»: en móvil sigue el enlace tel:; en escritorio
 * (puntero fino) copia el número o el resumen del pedido y avisa discretamente.
 * No hay WhatsApp confirmado: no se usa.
 */
export function BotonTelefono({ className, etiqueta, conResumen = false, flecha = true, children }: { className: string; etiqueta: string; conResumen?: boolean; flecha?: boolean; children?: ReactNode }) {
  const { resumenTexto, lineas, avisar } = usePedido();
  const onClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (!esEscritorio()) return; // móvil: marcar
    e.preventDefault();
    const conPedido = conResumen && lineas.length > 0;
    const ok = await copiar(conPedido ? resumenTexto : NEGOCIO.telefono);
    avisar(
      ok
        ? conPedido
          ? `Resumen copiado · llama al ${NEGOCIO.telefono}`
          : `Número copiado · ${NEGOCIO.telefono}`
        : `Llama al ${NEGOCIO.telefono}`,
    );
  };
  return (
    <a href={NEGOCIO.tel} className={className} onClick={onClick} aria-label={`${etiqueta}: ${NEGOCIO.telefono}`}>
      {children ?? etiqueta} {flecha && <Flecha />}
    </a>
  );
}
