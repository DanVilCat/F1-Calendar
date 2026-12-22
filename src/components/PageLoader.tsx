"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { consumirMarcaCargaInicio } from "@/lib/carga";

const useEfectoTemprano = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Pantalla de carga al cambiar de página: mismo diseño que la pantalla principal.
 *
 * - Con `nombre` (páginas de circuito) lo muestra debajo del logo.
 * - Con `soloTrasMarca` (portada) solo aparece si se llegó pulsando el logo.
 * - En la primera carga de la web no se muestra: ya la cubre la pantalla principal.
 * - No se muestra si el sistema pide "reducir movimiento".
 * - Se pinta en <body> (portal) para que ninguna transición de la página la desplace.
 */
export function PageLoader({ nombre, soloTrasMarca = false }: { nombre?: string; soloTrasMarca?: boolean }) {
  const [visible, setVisible] = useState(false);
  const decision = useRef<boolean | null>(null);

  useEfectoTemprano(() => {
    const raiz = document.documentElement;
    if (raiz.dataset.intro === "mostrar") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Se decide una sola vez (también con el doble montaje de React en desarrollo).
    if (decision.current === null) decision.current = soloTrasMarca ? consumirMarcaCargaInicio() : true;
    if (!decision.current) return;

    setVisible(true);
    raiz.dataset.carga = "1";
    return () => {
      delete raiz.dataset.carga;
    };
  }, [soloTrasMarca]);

  useEffect(() => {
    if (!visible) return;
    const raiz = document.documentElement;
    const capa = document.getElementById("carga-pagina");

    const terminar = () => {
      setVisible(false);
      delete raiz.dataset.carga;
    };
    const alAcabar = (e: AnimationEvent) => {
      if (e.animationName === "intro-salida") terminar();
    };

    capa?.addEventListener("animationend", alAcabar);
    capa?.addEventListener("click", terminar);
    const seguridad = window.setTimeout(terminar, 3500);

    return () => {
      capa?.removeEventListener("animationend", alAcabar);
      capa?.removeEventListener("click", terminar);
      window.clearTimeout(seguridad);
    };
  }, [visible]);

  if (!visible) return null;

  return createPortal(
    <div id="carga-pagina" className={`carga-circuito${nombre ? "" : " carga-sin-nombre"}`} aria-hidden="true">
      <div className="carga-bloque">
        <Image className="carga-logo" src="/img/f1-logo-blanco.png" alt="" width={773} height={256} priority />
        {nombre && <p className="carga-nombre">{nombre}</p>}
      </div>
      <div className="carga-linea" />
    </div>,
    document.body,
  );
}
