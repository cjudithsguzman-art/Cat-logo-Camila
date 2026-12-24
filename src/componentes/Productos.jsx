import { useMemo, useState } from 'react';
import { normal, plural, quedan } from '../lib/util.js';
import Cantidad from './Cantidad.jsx';
import Precio from './Precio.jsx';

const ORDEN = {
  b: (a, b) => (a.precio || 1e9) - (b.precio || 1e9),
  a: (a, b) => b.precio - a.precio,
  s: (a, b) => b.stock - a.stock,
};

export default function Productos({ cat, canal, tienda, orden, setOrden, verProducto }) {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [limite, setLimite] = useState(24);

  const lista = useMemo(() => {
    const cs = canal.categorias;
    const palabras = normal(busca).split(/\s+/).filter(Boolean);
    // Al buscar se revisa todo el catálogo; sin buscar, solo las categorías del canal
    return cat.lista
      .filter((p) => (palabras.length
        ? palabras.every((w) => normal(`${p.nombre} ${cat.categorias[p.categoria]}`).includes(w)) && (!categoria || p.categoria === categoria)
        : categoria ? p.categoria === categoria : cs.includes(p.categoria)))
      .sort(ORDEN[orden] || ((a, b) => cs.indexOf(a.categoria) - cs.indexOf(b.categoria)));
  }, [cat, canal, busca, categoria, orden]);

  return (
    <section className="sec in prod">
      <div className="top"><div><h2>{canal.tituloProductos}</h2><p aria-live="polite">{plural(lista.length, 'producto', 'productos')}</p></div></div>
      <div className="tools">
        <input id="buscar" type="search" value={busca} placeholder={cat.buscador} aria-label="Buscar productos" onChange={(e) => { setBusca(e.target.value); setLimite(24); }} />
        <select id="orden" value={orden} aria-label="Ordenar" onChange={(e) => setOrden(e.target.value)}>
          <option value="">Orden del catálogo</option>
          <option value="b">Menor precio</option>
          <option value="a">Mayor precio</option>
          <option value="s">Más piezas</option>
        </select>
      </div>
      <div className="chips">
        {['', ...canal.categorias].map((c) => (
          <button key={c} aria-pressed={c === categoria} onClick={() => { setCategoria(c); setLimite(24); }}>{c ? cat.categorias[c] : 'Todo'}</button>
        ))}
      </div>
      <div className="grid">
        {lista.slice(0, limite).map((p) => (
          <article className="it" key={p.id}>
            <button className="ph" onClick={() => verProducto(p.id)} aria-label={`Ver ${p.nombre}`}>
              <img src={p.foto} alt={p.nombre} loading="lazy" />
              {p.stock === 1 && <span className="tag">Última pieza</span>}
            </button>
            <h3>{p.nombre}</h3>
            <small>{p.stock === 1 ? cat.categorias[p.categoria] : quedan(p)}</small>
            <div className="row"><Precio producto={p} /><Cantidad producto={p} tienda={tienda} /></div>
          </article>
        ))}
        {!lista.length && <p className="none">No encontramos eso. Prueba con otra palabra.</p>}
      </div>
      {lista.length > limite && <button className="more" onClick={() => setLimite(limite + 48)}>Ver más productos</button>}
    </section>
  );
}
