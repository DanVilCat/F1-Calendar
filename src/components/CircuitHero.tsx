import type { CSSProperties } from "react";
import Link from "next/link";
import { formatDateRange, type GrandPrix } from "@/data/calendar2027";
import { TRACK_DETAIL_PATHS, TRACK_DETAIL_VIEWBOX } from "@/data/trackDetailPaths";

/** Presentación a pantalla completa: nombre gigante, silueta roja, fechas y ronda. */
export function CircuitHero({ gp }: { gp: GrandPrix }) {
  const d = TRACK_DETAIL_PATHS[gp.trackId];

  return (
    <section className="hero-circuito" aria-labelledby="hero-titulo">
      <nav className="hero-migas" aria-label="Navegación">
        <Link href="/#calendario" className="hero-migas-volver">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          CALENDARIO
        </Link>
        <span className="hero-migas-sep" aria-hidden="true" />
        <span aria-current="page">{gp.name.toUpperCase()}</span>
      </nav>

      <div className="hero-fila">
        <span>{formatDateRange(gp.start, gp.end)}</span>
        <span className="hero-linea" aria-hidden="true" />
        <span>RONDA {gp.round}</span>
      </div>

      <div className="hero-escena" style={{ "--n": gp.name.length } as CSSProperties}>
        <h1 id="hero-titulo" className="hero-nombre">
          <span className="solo-lectores">Gran Premio de </span>
          {gp.name}
        </h1>
        {d && (
          <svg className="hero-pista" viewBox={TRACK_DETAIL_VIEWBOX} aria-hidden="true" focusable="false">
            <path d={d} />
          </svg>
        )}
      </div>

      <a href="#informacion" className="hero-explorar">
        DESLIZA PARA EXPLORAR
      </a>
    </section>
  );
}
