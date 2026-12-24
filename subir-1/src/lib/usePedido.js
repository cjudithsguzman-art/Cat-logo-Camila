import { useEffect, useState } from 'react';

// Pedido guardado en el navegador de cada clienta, separado por catálogo
export function usePedido(cat) {
  const llave = `pedido-${cat.slug}`;
  const [pedido, setPedido] = useState(() => {
    const limpio = {};
    try {
      const previo = JSON.parse(localStorage.getItem(llave)) || {};
      for (const id in previo) if (cat.porId[id] && previo[id] > 0) limpio[id] = Math.min(previo[id], cat.porId[id].stock);
    } catch { /* sin almacenamiento: empieza vacío */ }
    return limpio;
  });
  useEffect(() => {
    try { localStorage.setItem(llave, JSON.stringify(pedido)); } catch { /* nada */ }
  }, [llave, pedido]);

  const sumar = (id) => setPedido((p) => ({ ...p, [id]: Math.min((p[id] || 0) + 1, cat.porId[id].stock) }));
  const restar = (id) => setPedido((p) => {
    const { [id]: n = 0, ...resto } = p;
    return n > 1 ? { ...p, [id]: n - 1 } : resto;
  });
  // Devuelve true si tuvo que ajustar cantidades a las existencias
  const agregarPaquete = (lista) => {
    const nuevo = { ...pedido };
    let ajustado = false;
    for (const [id, n] of Object.entries(lista)) {
      const quiere = (nuevo[id] || 0) + n;
      if (quiere > cat.porId[id].stock) ajustado = true;
      nuevo[id] = Math.min(quiere, cat.porId[id].stock);
    }
    setPedido(nuevo);
    return ajustado;
  };
  return { pedido, sumar, restar, agregarPaquete, vaciar: () => setPedido({}) };
}
