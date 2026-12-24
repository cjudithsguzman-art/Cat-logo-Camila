import { useState } from 'react';
import { pesos, piezas, plural, suma } from '../lib/util.js';

export default function Paquetes({ cat, canal, alAgregar, refSeccion }) {
  const [margen, setMargen] = useState(40);
  return (
    <section className="sec in" ref={refSeccion}>
      <div className="top">
        <div><h2>{canal.tituloPaquetes}</h2><p>{canal.textoPaquetes}</p></div>
        {canal.calculadora && (
          <div className="gan">
            <label htmlFor="margen"><span>¿Cuánto le quieres ganar?</span><output>{margen}%</output></label>
            <input id="margen" type="range" min="10" max="100" step="5" value={margen} onChange={(e) => setMargen(+e.target.value)} />
            <small>Mueve la barra. Tú pones tu precio de venta.</small>
          </div>
        )}
      </div>
      <div className="packs">
        {canal.paquetes.map((paq) => {
          const ids = Object.keys(paq.piezas);
          const total = suma(paq.piezas, cat.porId);
          return (
            <article className="pack" key={paq.nombre}>
              <div className="mos">{ids.slice(0, 3).map((id) => <img key={id} src={cat.porId[id].foto} alt="" loading="lazy" />)}</div>
              <div className="pb">
                <h3>{paq.nombre}</h3>
                <ul>{ids.map((id) => <li key={id}><b>{paq.piezas[id]} ×</b>{cat.porId[id].nombre}</li>)}</ul>
                <div className="tot"><strong>{pesos(total)}</strong><span>{plural(piezas(paq.piezas), 'pieza', 'piezas')}</span></div>
                {canal.calculadora && (
                  <div className="win">Vendes en {pesos(Math.round(total * (1 + margen / 100)))} y ganas {pesos(Math.round((total * margen) / 100))}</div>
                )}
                <button className="add" onClick={() => alAgregar(paq.piezas)}>Agregar {canal.tipoPaquete}</button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
