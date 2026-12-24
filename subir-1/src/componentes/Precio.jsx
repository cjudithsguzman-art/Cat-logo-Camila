import { pesos } from '../lib/util.js';

export default function Precio({ producto: p }) {
  return p.precio ? <strong>{pesos(p.precio)}</strong> : <strong className="ask">Pregunta el precio</strong>;
}
