import { copiarTexto, mensaje, pesos, piezas, plural, suma } from '../lib/util.js';
import Cantidad from './Cantidad.jsx';
import Dialogo from './Dialogo.jsx';

export default function Pedido({ cat, canal, tienda, abierto, alCerrar, aviso, avisar }) {
  const { pedido, vaciar } = tienda;
  const ids = Object.keys(pedido);
  const texto = mensaje(pedido, cat, canal);
  const falta = ids.some((id) => !cat.porId[id].precio);

  const copiar = async (e) => {
    if (!ids.length) return avisar('Primero agrega algo a tu lista.');
    const listo = await copiarTexto(texto, e.currentTarget.parentElement);
    avisar(listo ? 'Pedido copiado. Pégalo en el chat.' : 'No se pudo copiar. Usa el botón de WhatsApp.');
  };

  return (
    <Dialogo id="car" abierto={abierto} alCerrar={alCerrar} aria-label="Tu pedido">
      <div className="hd"><h2>Tu pedido</h2><button className="x" onClick={alCerrar} aria-label="Cerrar">×</button></div>
      <div className="lin">
        {ids.map((id) => {
          const p = cat.porId[id];
          return (
            <div className="ln" key={id}>
              <img src={p.foto} alt="" />
              <div>{p.nombre}<small>{p.precio ? `${pesos(p.precio)} c/u` : 'Precio por confirmar'}</small></div>
              <Cantidad producto={p} tienda={tienda} />
            </div>
          );
        })}
        {!ids.length && <p className="none">Tu lista está vacía. Agrega un paquete o una pieza.</p>}
      </div>
      <div className="ft">
        <div className="tot"><span>{plural(piezas(pedido), 'pieza', 'piezas')}</span><strong>{pesos(suma(pedido, cat.porId))}</strong></div>
        <small aria-live="polite">{aviso || (falta ? 'Falta sumar los productos con precio por confirmar.' : '')}</small>
        <a className={ids.length ? 'cta' : 'cta no'} href={ids.length ? `https://wa.me/${cat.whatsapp}?text=${encodeURIComponent(texto)}` : undefined} target="_blank" rel="noopener">Enviar por WhatsApp</a>
        <button className="cp" onClick={copiar}>Copiar pedido</button>
        <button className="cl" onClick={vaciar}>Vaciar lista</button>
      </div>
    </Dialogo>
  );
}
