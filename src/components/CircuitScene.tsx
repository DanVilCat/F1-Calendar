"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { marcarCargaInicio } from "@/lib/carga";

type Props = {
  nombre: string;
  fechas: string;
  ronda: number;
  pathD: string | null;
  viewBox: string;
  imagen: string | null;
  etiquetaMapa: string;
};

const acotar = (v: number) => Math.min(1, Math.max(0, v));
const suave = (t: number) => t * t * (3 - 2 * t);

/**
 * Escena de presentación. Al hacer scroll se queda fija en pantalla y:
 *   1) las letras del nombre se desvanecen una a una,
 *   2) la silueta del circuito se dibuja.
 * Cuando termina, se suelta y la página continúa con su scroll normal.
 * Con "reducir movimiento" no hay escena fija: se ven el nombre y el mapa uno tras otro.
 */
export function CircuitScene({ nombre, fechas, ronda, pathD, viewBox, imagen, etiquetaMapa }: Props) {
  const raiz = useRef<HTMLElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const letras = useRef<(HTMLSpanElement | null)[]>([]);
  const mapa = useRef<HTMLDivElement>(null);
  const explorar = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const contenedor = raiz.current;
    const fija = escena.current;
    if (!contenedor || !fija) return;
    const trazos = mapa.current?.querySelectorAll<SVGPathElement>("path") ?? [];
    const letrasEl = letras.current.filter((l): l is HTMLSpanElement => l !== null);

    // Acerca la información a la silueta: elimina el espacio vacío que queda bajo el mapa.
    const siguiente = contenedor.nextElementSibling as HTMLElement | null;
    const ajustarHueco = () => {
      const cajaMapa = mapa.current;
      const escenaEl = cajaMapa?.offsetParent as HTMLElement | null;
      if (!cajaMapa || !escenaEl) return;

      // Parte baja del dibujo (no de su caja): los circuitos bajos y alargados, como Jeddah,
      // dejan mucho aire dentro de la caja del mapa.
      let bajoMapa = cajaMapa.offsetHeight;
      const svg = cajaMapa.querySelector("svg");
      const trazo = svg?.querySelector<SVGPathElement>("path");
      if (svg && trazo && svg.viewBox.baseVal.width > 0) {
        const escala = cajaMapa.offsetWidth / svg.viewBox.baseVal.width;
        const caja = trazo.getBBox();
        bajoMapa = Math.min(bajoMapa, (caja.y + caja.height + 10) * escala); // +10: mitad del borde
      }

      const finMapa = escenaEl.offsetTop + cajaMapa.offsetTop + bajoMapa;
      const relleno = siguiente ? parseFloat(getComputedStyle(siguiente).paddingTop) || 0 : 0;
      const distancia = window.innerWidth < 700 ? 70 : 110; // del trazo al primer dato
      const subir = Math.max(0, fija.offsetHeight - finMapa + relleno - distancia);
      contenedor.style.marginBottom = `-${Math.round(subir)}px`;
    };

    let pendiente = false;
    const pintar = () => {
      pendiente = false;
      const caja = contenedor.getBoundingClientRect();
      const total = caja.height - fija.offsetHeight;
      const p = total > 0 ? acotar(-caja.top / total) : 0;

      // Fase 1 (0 a 0,5): las letras se desvanecen, de izquierda a derecha.
      const n = letrasEl.length;
      letrasEl.forEach((el, i) => {
        const inicio = n > 1 ? (i / (n - 1)) * 0.2 : 0;
        const t = suave(acotar((p - inicio) / 0.3));
        el.style.opacity = String(1 - t);
        el.style.transform = `translate3d(0, ${(-t * 56).toFixed(1)}px, 0) scale(${(1 + t * 0.08).toFixed(3)})`;
        el.style.filter = t > 0.001 ? `blur(${(t * 10).toFixed(1)}px)` : "none";
      });

      // Fase 2 (0,3 a 0,92): la silueta se dibuja.
      const q = acotar((p - 0.3) / 0.62);
      const dibujo = suave(q);
      if (mapa.current) {
        mapa.current.style.opacity = String(Math.min(1, q * 6));
        mapa.current.style.transform = `scale(${(0.94 + 0.06 * dibujo).toFixed(3)})`;
      }
      trazos.forEach((trazo) => {
        trazo.style.strokeDashoffset = String(1 - dibujo);
      });

      if (explorar.current) {
        const o = 1 - acotar(p * 8);
        explorar.current.style.opacity = String(o);
        explorar.current.style.pointerEvents = o < 0.05 ? "none" : "auto";
      }
    };

    const alScroll = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(pintar);
    };

    ajustarHueco();
    pintar();
    const observador = new ResizeObserver(() => {
      ajustarHueco();
      alScroll();
    });
    observador.observe(fija);
    if (mapa.current) observador.observe(mapa.current);
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);
    return () => {
      observador.disconnect();
      contenedor.style.marginBottom = "";
      window.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
    };
  }, []);

  const caracteres = Array.from(nombre.toUpperCase());

  return (
    <section ref={raiz} className="hero-circuito" aria-labelledby="hero-titulo">
      <div ref={escena} className="escena-stage">
        <nav className="hero-migas" aria-label="Navegación">
          <Link href="/#calendario" className="hero-migas-volver" onClick={() => marcarCargaInicio()}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            CALENDARIO
          </Link>
          <span className="hero-migas-sep" aria-hidden="true" />
          <span aria-current="page">{nombre.toUpperCase()}</span>
        </nav>

        <div className="hero-fila">
          <span>{fechas}</span>
          <span className="hero-linea" aria-hidden="true" />
          <span>RONDA {ronda}</span>
        </div>

        <div className="hero-escena" style={{ "--n": nombre.length } as CSSProperties}>
          <h1 id="hero-titulo" className="hero-nombre">
            <span className="solo-lectores">Gran Premio de {nombre}</span>
            <span aria-hidden="true">
              {caracteres.map((c, i) => (
                <span
                  key={i}
                  className="letra"
                  ref={(el) => {
                    letras.current[i] = el;
                  }}
                >
                  {c === " " ? "\u00A0" : c}
                </span>
              ))}
            </span>
          </h1>

          <div ref={mapa} className="escena-mapa">
            {imagen ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="mapa mapa-imagen" src={imagen} alt={etiquetaMapa} />
            ) : (
              pathD && (
                <svg className="mapa" viewBox={viewBox} role="img" aria-label={etiquetaMapa}>
                  <path className="mapa-borde" d={pathD} pathLength={1} />
                  <path className="mapa-pista" d={pathD} pathLength={1} />
                </svg>
              )
            )}
          </div>
        </div>

        <a ref={explorar} href="#informacion" className="hero-explorar">
          DESLIZA PARA EXPLORAR
        </a>
      </div>
    </section>
  );
}
