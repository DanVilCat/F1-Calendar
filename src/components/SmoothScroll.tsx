"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let instancia: Lenis | null = null;

/** Desplaza la página con suavidad hasta arriba (0), un selector (#calendario) o un elemento. */
export function irA(destino: number | string | HTMLElement) {
  if (instancia) {
    instancia.scrollTo(destino);
    return;
  }
  if (typeof destino === "number") {
    window.scrollTo({ top: destino, behavior: "smooth" });
    return;
  }
  const el = typeof destino === "string" ? document.querySelector(destino) : destino;
  el?.scrollIntoView({ behavior: "smooth" });
}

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

    instancia = lenis;
    let frame = 0;
    const bucle = (tiempo: number) => {
      lenis.raf(tiempo);
      frame = requestAnimationFrame(bucle);
    };
    frame = requestAnimationFrame(bucle);

    // Mientras se muestra una pantalla de carga, la página no debe moverse.
    const sincronizar = () => {
      if (raiz.dataset.intro === "mostrar" || raiz.dataset.carga) lenis.stop();
      else lenis.start();
    };
    sincronizar();
    const observador = new MutationObserver(sincronizar);
    observador.observe(raiz, { attributes: true, attributeFilter: ["data-intro", "data-carga"] });

    return () => {
      observador.disconnect();
      cancelAnimationFrame(frame);
      lenis.destroy();
      instancia = null;
    };
  }, []);

  return null;
}
