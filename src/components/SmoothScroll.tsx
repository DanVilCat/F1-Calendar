"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Scroll suave con inercia (rueda del ratón y trackpad). En pantallas táctiles
 * se mantiene el scroll nativo. No se activa si el sistema pide "reducir movimiento".
 * Los enlaces internos (#calendario, #inicio) también se desplazan con suavidad.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raiz = document.documentElement;
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
    });

    let frame = 0;
    const bucle = (tiempo: number) => {
      lenis.raf(tiempo);
      frame = requestAnimationFrame(bucle);
    };
    frame = requestAnimationFrame(bucle);

    // Mientras se muestra la pantalla de carga, la página no debe moverse.
    const sincronizar = () => {
      if (raiz.dataset.intro === "mostrar") lenis.stop();
      else lenis.start();
    };
    sincronizar();
    const observador = new MutationObserver(sincronizar);
    observador.observe(raiz, { attributes: true, attributeFilter: ["data-intro"] });

    return () => {
      observador.disconnect();
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
