"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

/**
 * Fondo de líneas inclinadas con efecto de profundidad: tres capas con distinto
 * espaciado se desplazan a distinta velocidad al hacer scroll.
 * - Solo usa transform (no repinta): va fluido junto con el scroll suave.
 * - Con "reducir movimiento" se queda estático.
 */
const ANGULO = 8; // grados respecto a la vertical
const COS = Math.cos((ANGULO * Math.PI) / 180);

const CAPAS = [
  { periodo: 97, velocidad: 0.06, opacidad: 0.06 },
  { periodo: 163, velocidad: 0.14, opacidad: 0.045 },
  { periodo: 241, velocidad: 0.26, opacidad: 0.04 },
] as const;

export function FondoLineas() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pendiente = false;
    const pintar = () => {
      pendiente = false;
      const y = window.scrollY;
      CAPAS.forEach((capa, i) => {
        const el = refs.current[i];
        if (!el) return;
        // El patrón se repite cada periodo/cos(ángulo) en horizontal: el módulo evita saltos.
        const paso = capa.periodo / COS;
        const x = -((y * capa.velocidad) % paso);
        el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      });
    };
    const alScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(pintar);
    };

    pintar();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <div className="fondo-lineas" aria-hidden="true">
      {CAPAS.map((capa, i) => (
        <div
          key={capa.periodo}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="fondo-capa"
          style={
            {
              "--periodo": `${capa.periodo}px`,
              "--paso": `${(capa.periodo / COS).toFixed(2)}px`,
              "--opacidad": capa.opacidad,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
