import { useEffect, useState } from 'react';

const leer = (canales) => canales.find((c) => '#' + c.id === location.hash);

// Canal activo según el enlace: /camila#negocios
export function useCanal(canales) {
  const [canal, setCanal] = useState(() => leer(canales) || canales[0]);
  useEffect(() => {
    const cambiar = () => {
      setCanal((actual) => leer(canales) || actual);
      window.scrollTo(0, 0);
    };
    addEventListener('hashchange', cambiar);
    return () => removeEventListener('hashchange', cambiar);
  }, [canales]);
  return canal;
}
