"use client";

import { useEffect, useState } from "react";

/**
 * Barra inferior fija + botón de volver arriba.
 * - La barra se oculta al bajar y reaparece al subir (siempre visible arriba del todo).
 * - El botón no se ve arriba del todo; aparece al hacer scroll. Si la barra está
 *   visible, se coloca justo encima de ella; si no, ocupa la esquina.
 */
export function BottomBar() {
  const [barraOculta, setBarraOculta] = useState(false);
  const [botonVisible, setBotonVisible] = useState(false);

  useEffect(() => {
    let ultimo = window.scrollY;
    let pendiente = false;

    const actualizar = () => {
      pendiente = false;
      const y = window.scrollY;
      const delta = y - ultimo;

      setBotonVisible(y > 40);

      if (y <= 40) {
        setBarraOculta(false);
        ultimo = y;
      } else if (delta > 6) {
        setBarraOculta(true);
        ultimo = y;
      } else if (delta < -6) {
        setBarraOculta(false);
        ultimo = y;
      }
    };

    const alScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(actualizar);
    };

    actualizar();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <>
      <div className={`barra-inferior${barraOculta ? " barra-oculta" : ""}`} inert={barraOculta}>
        <a className="pie-indicador" href="#calendario">
          <span className="indicador-linea"></span> CALENDARIO 2027
        </a>
        <p>
          PRÓXIMAMENTE <span>·</span> F1 &amp; MOTOGP
        </p>
        <span aria-hidden="true" />
      </div>

      <a
        href="#inicio"
        aria-label="Volver arriba"
        inert={!botonVisible}
        className={`scroll-arriba${botonVisible ? " scroll-arriba-visible" : ""}${barraOculta ? "" : " scroll-arriba-sobre-barra"}`}
      >
        ↑
      </a>
    </>
  );
}
