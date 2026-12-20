"use client";

import { useEffect, useState } from "react";

/**
 * Barra inferior fija. Se oculta al bajar y reaparece al subir con el ratón
 * (o el trackpad). Siempre se muestra arriba del todo.
 */
export function BottomBar() {
  const [oculta, setOculta] = useState(false);

  useEffect(() => {
    let ultimo = window.scrollY;
    let pendiente = false;

    const actualizar = () => {
      pendiente = false;
      const y = window.scrollY;
      const delta = y - ultimo;

      if (y <= 40) {
        setOculta(false);
        ultimo = y;
      } else if (delta > 6) {
        setOculta(true);
        ultimo = y;
      } else if (delta < -6) {
        setOculta(false);
        ultimo = y;
      }
    };

    const alScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(actualizar);
    };

    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <div className={`barra-inferior${oculta ? " barra-oculta" : ""}`} inert={oculta}>
      <a className="pie-indicador" href="#calendario">
        <span className="indicador-linea"></span> CALENDARIO 2027
      </a>
      <p>
        PRÓXIMAMENTE <span>·</span> F1 &amp; MOTOGP
      </p>
      <span aria-hidden="true" />
    </div>
  );
}
