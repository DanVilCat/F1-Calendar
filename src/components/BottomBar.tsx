"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { irA } from "./SmoothScroll";

/**
 * Barra inferior fija + botón de volver arriba.
 * - La barra se oculta al bajar y reaparece al subir (siempre visible arriba del todo).
 * - El botón no se ve arriba del todo; aparece al hacer scroll. Si la barra está
 *   visible, se coloca justo encima de ella; si no, ocupa la esquina.
 */
export function BottomBar() {
  const [barraOculta, setBarraOculta] = useState(false);
  const [botonVisible, setBotonVisible] = useState(false);
  const pathname = usePathname();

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
        <Link
          className="pie-indicador"
          href="/#calendario"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              irA("#calendario");
            }
          }}
        >
          <span className="indicador-linea"></span> CALENDARIO 2027
        </Link>
        <p>
          NEW SEASON <span>·</span> F1 &amp; MOTOGP
        </p>
        <span aria-hidden="true" />
      </div>

      <button
        type="button"
        aria-label="Volver arriba"
        inert={!botonVisible}
        onClick={() => irA(0)}
        className={`scroll-arriba${botonVisible ? " scroll-arriba-visible" : ""}${barraOculta ? "" : " scroll-arriba-sobre-barra"}`}
      >
        ↑
      </button>
    </>
  );
}
