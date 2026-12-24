import { catalogos, principal } from './catalogos/index.js';
import Catalogo from './componentes/Catalogo.jsx';
import { preparar } from './lib/util.js';

// tusitio.com            -> catálogo principal
// tusitio.com/camila     -> catálogo con slug "camila"
const slug = location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
const elegido = slug ? catalogos.find((c) => c.slug === slug) : principal;
const cat = elegido && preparar(elegido);

export default function App() {
  if (cat) return <Catalogo cat={cat} />;
  return (
    <main className="sec in none">
      <h1>No encontramos este catálogo</h1>
      <p>Revisa que el enlace esté completo.</p>
      <a className="cta" href="/">Ir al inicio</a>
    </main>
  );
}
