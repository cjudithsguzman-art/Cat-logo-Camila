export default function Cantidad({ producto: p, tienda }) {
  const n = tienda.pedido[p.id] || 0;
  if (!n) return <button className="add" onClick={() => tienda.sumar(p.id)} aria-label={`Agregar ${p.nombre}`}>Agregar</button>;
  return (
    <div className="q">
      <button onClick={() => tienda.restar(p.id)} aria-label={`Quitar uno de ${p.nombre}`}>−</button>
      <span>{n}</span>
      <button onClick={() => tienda.sumar(p.id)} disabled={n >= p.stock} aria-label={`Agregar otro de ${p.nombre}`}>+</button>
    </div>
  );
}
