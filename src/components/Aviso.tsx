import { usePedido } from '../lib/pedido';

/** Aviso discreto (copiado / agregado). */
export function Aviso() {
  const { aviso } = usePedido();
  return (
    <div className={`aviso t-mono${aviso ? ' is-on' : ''}`} role="status" aria-live="polite">
      {aviso ?? ''}
    </div>
  );
}
