export default function Portada({ cat, canal, verPaquetes, verProducto }) {
  return (
    <header className="hero" data-tema={canal.tema}>
      <div className="in">
        <div>
          <h1>{canal.titulo}</h1>
          <p>{canal.texto}</p>
          <button className="cta" onClick={verPaquetes}>{canal.boton}</button>
        </div>
        <div className="pile">
          {canal.portada.map((id) => (
            <button key={id} onClick={() => verProducto(id)} aria-label={`Ver ${cat.porId[id].nombre}`}>
              <img src={cat.porId[id].foto} alt="" />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
