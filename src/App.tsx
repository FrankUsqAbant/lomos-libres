import { useEffect } from 'react';
import { Ambiente } from './components/Ambiente';
import { Aviso } from './components/Aviso';
import { BarraMovil } from './components/BarraMovil';
import { Cabecera, Franja } from './components/Cabecera';
import { Carta } from './components/Carta';
import { Cinta } from './components/Cinta';
import { Hero } from './components/Hero';
import { MasCarta } from './components/MasCarta';
import { Pedido } from './components/Pedido';
import { Pie } from './components/Pie';
import { Ubicacion } from './components/Ubicacion';
import { abrirEnlace } from './lib/enlace';
import { initMotion } from './lib/motion';
import { PedidoProvider } from './lib/pedido';

export default function App() {
  useEffect(() => initMotion(), []);
  useEffect(() => abrirEnlace(), []);
  return (
    <PedidoProvider>
      <a className="saltar" href="#carta">Saltar a la carta</a>
      <Franja />
      <Cabecera />
      <main>
        <Hero />
        <Cinta />
        <Carta />
        <MasCarta />
        <Ambiente />
        <Ubicacion />
        <Pedido />
      </main>
      <Pie />
      <BarraMovil />
      <Aviso />
    </PedidoProvider>
  );
}
