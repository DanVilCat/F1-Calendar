"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

const useEfectoTemprano = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Pantalla de carga al entrar en la página de un circuito: mismo diseño que la
 * pantalla principal, con el nombre del circuito debajo del logo.
 *
 * - En la primera carga de la web no se muestra: ya la cubre la pantalla principal,
 *   que en las páginas de circuito también lleva el nombre.
 * - No se muestra si el sistema pide "reducir movimiento".
 * - Se pinta en <body> (portal) para que ninguna transición de la página la desplace.
 */
export function CircuitLoader({ nombre }: { nombre: string }) {
  const [visible, setVisible] = useState(false);

  useEfectoTemprano(() => {
    const raiz = document.documentElement;
    if (raiz.dataset.intro === "mostrar") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setVisible(true);
    raiz.dataset.carga = "1";
    return () => {
      delete raiz.dataset.carga;
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const raiz = document.documentElement;
    const capa = document.getElementById("carga-circuito");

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
    <div id="carga-circuito" className="carga-circuito" aria-hidden="true">
      <div className="carga-bloque">
        <Image className="carga-logo" src="/img/f1-logo-blanco.png" alt="" width={773} height={256} priority />
        <p className="carga-nombre">{nombre}</p>
      </div>
      <div className="carga-linea" />
    </div>,
    document.body,
  );
}
