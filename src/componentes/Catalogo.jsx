import { useEffect, useRef, useState } from 'react';
import { useCanal } from '../lib/useCanal.js';
import { usePedido } from '../lib/usePedido.js';
import { pesos, piezas, plural, suma } from '../lib/util.js';
import Detalle from './Detalle.jsx';
import Paquetes from './Paquetes.jsx';
import Pedido from './Pedido.jsx';
import Portada from './Portada.jsx';
import Productos from './Productos.jsx';

export default function Catalogo({ cat }) {
  const canal = useCanal(cat.canales);
  const tienda = usePedido(cat);
  const [orden, setOrden] = useState('');
  const [verPedido, setVerPedido] = useState(false);
  const [detalle, setDetalle] = useState(null);
  const [aviso, setAviso] = useState('');
  const paquetes = useRef(null);
  const reloj = useRef(0);

  useEffect(() => { document.title = cat.titulo; }, [cat]);

  const avisar = (texto) => {
    setAviso(texto);
    clearTimeout(reloj.current);
    reloj.current = setTimeout(() => setAviso(''), 5000);
  };
  const agregarPaquete = (lista) => {
    if (tienda.agregarPaquete(lista)) avisar('Ajustamos algunas cantidades a lo que hay en existencia.');
    setVerPedido(true);
  };
  const verPaquetes = () => paquetes.current.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
  const total = piezas(tienda.pedido);
  const { principal, acento, oscuro } = cat.colores;

  return (
    <div className="sitio" style={{ '--pink': principal, '--yel': acento, '--cher': oscuro }}>
      <nav aria-label="Tipo de compra">
        <div className="in">
          {cat.canales.map((c) => <a key={c.id} href={`#${c.id}`} aria-current={c === canal ? 'page' : undefined}>{c.nombre}</a>)}
        </div>
      </nav>
      <Portada cat={cat} canal={canal} verPaquetes={verPaquetes} verProducto={setDetalle} />
      <main>
        <Paquetes cat={cat} canal={canal} alAgregar={agregarPaquete} refSeccion={paquetes} />
        <Productos key={canal.id} cat={cat} canal={canal} tienda={tienda} orden={orden} setOrden={setOrden} verProducto={setDetalle} />
      </main>
      <section className="how">
        <div className="sec in">
          <h2>Así haces tu pedido</h2>
          <ol>
            <li><b>Elige</b>Agrega paquetes completos o piezas sueltas a tu lista.</li>
            <li><b>Manda tu lista</b>Se arma sola con cantidades y total, lista para WhatsApp.</li>
            <li><b>Confirma con {cat.vendedora}</b>{cat.confirma}</li>
          </ol>
        </div>
      </section>
      <footer><div className="in">{cat.titulo}. {cat.whatsappVisible && `WhatsApp: ${cat.whatsappVisible}. `}Precios en pesos mexicanos. {cat.existencias}</div></footer>
      {total > 0 && (
        <button className="bar" onClick={() => setVerPedido(true)}>Ver pedido: {plural(total, 'pieza', 'piezas')}, {pesos(suma(tienda.pedido, cat.porId))}</button>
      )}
      <Pedido cat={cat} canal={canal} tienda={tienda} abierto={verPedido} alCerrar={() => setVerPedido(false)} aviso={aviso} avisar={avisar} />
      <Detalle cat={cat} producto={detalle && cat.porId[detalle]} tienda={tienda} alCerrar={() => setDetalle(null)} />
    </div>
  );
}
