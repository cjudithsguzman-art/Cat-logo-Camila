import { useEffect, useRef } from 'react';

export default function Dialogo({ abierto, alCerrar, children, ...resto }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);
  return (
    <dialog ref={ref} onClose={alCerrar} onClick={(e) => e.target === ref.current && alCerrar()} {...resto}>
      {children}
    </dialog>
  );
}
