import { quedan } from '../lib/util.js';
import Cantidad from './Cantidad.jsx';
import Dialogo from './Dialogo.jsx';
import Precio from './Precio.jsx';

export default function Detalle({ cat, producto: p, tienda, alCerrar }) {
  return (
    <Dialogo id="zoom" abierto={!!p} alCerrar={alCerrar} aria-label="Producto">
      <button className="x" onClick={alCerrar} aria-label="Cerrar">×</button>
      {p && (
        <>
          <img src={p.foto} alt={p.nombre} />
          <div className="pb">
            <h3>{p.nombre}</h3>
            <small>{cat.categorias[p.categoria]}. {quedan(p)}. Clave {p.id.toUpperCase()}</small>
            <div className="row"><Precio producto={p} /><Cantidad producto={p} tienda={tienda} /></div>
          </div>
        </>
      )}
    </Dialogo>
  );
}
