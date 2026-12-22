"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { irA } from "./SmoothScroll";
import { marcarCargaInicio } from "@/lib/carga";
import { GRANDS_PRIX_2027 } from "@/data/calendar2027";
import { CIRCUIT_DETAILS } from "@/data/circuitDetails";

/**
 * Cabecera fija.
 * - Arriba del todo: sin fondo.
 * - Al bajar: te sigue y toma un fondo semitransparente.
 * - Al subir: se desvanece (en ese momento aparece la barra inferior).
 * - En las páginas de circuito añade a la derecha "‹ CALENDARIO | CIRCUITO".
 */
export function Header() {
  const [conFondo, setConFondo] = useState(false);
  const [oculta, setOculta] = useState(false);
  const pathname = usePathname();
  const gp = GRANDS_PRIX_2027.find((g) => g.slug in CIRCUIT_DETAILS && pathname === `/circuitos/${g.slug}`);

  useEffect(() => {
    let ultimo = window.scrollY;
    let pendiente = false;

    const actualizar = () => {
      pendiente = false;
      const y = window.scrollY;
      const delta = y - ultimo;

      setConFondo(y > 24);

      if (y <= 24) {
        setOculta(false);
        ultimo = y;
      } else if (delta > 6) {
        setOculta(false);
        ultimo = y;
      } else if (delta < -6) {
        setOculta(true);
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
    <header
      className={`barra-superior${conFondo ? " barra-con-fondo" : ""}${oculta ? " barra-superior-oculta" : ""}`}
      inert={oculta}
    >
      <div className="barra-izquierda">
        <Link
          className="marca"
          href="/"
          aria-label="Motor Calendar, inicio"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              irA(0);
            } else {
              // Al volver a la portada desde otra página se muestra la pantalla de carga.
              marcarCargaInicio();
            }
          }}
        >
          <Image src="/img/f1-logo-blanco.png" alt="Fórmula 1" width={773} height={256} priority />
          <span>
            CALENDAR<span className="marca-punto">.</span>
          </span>
        </Link>

        <nav className="menu-principal" aria-label="Principal">
          <button type="button">FORMULA 1</button>
          <button type="button">MOTO GP</button>
        </nav>
      </div>

      {gp && (
        <nav className="barra-migas" aria-label="Navegación">
          <Link href="/#calendario" className="hero-migas-volver" onClick={() => marcarCargaInicio()}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            CALENDARIO
          </Link>
          <span className="hero-migas-sep" aria-hidden="true" />
          <span aria-current="page">{gp.name.toUpperCase()}</span>
        </nav>
      )}
    </header>
  );
}
