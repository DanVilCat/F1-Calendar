import Link from "next/link";
import type { GrandPrix } from "@/data/calendar2027";
import { formatDateRange } from "@/data/calendar2027";
import { CIRCUIT_DETAILS } from "@/data/circuitDetails";
import { TrackSilhouette } from "./TrackSilhouette";

export function CircuitCard({ gp }: { gp: GrandPrix }) {
  // Solo los circuitos con datos en circuitDetails.ts tienen página propia.
  const tieneFicha = gp.slug in CIRCUIT_DETAILS;
  const etiqueta = `Ronda ${gp.round}: Gran Premio de ${gp.name}`;

  const contenido = (
    <>
      <div className="circuito-cabecera">
        <TrackSilhouette trackId={gp.trackId} />
        <span className="circuito-ronda">RONDA {gp.round}</span>
      </div>

      <div className="circuito-cuerpo">
        <h3 className="circuito-nombre">{gp.name}</h3>
        <p className="circuito-lugar">{gp.location}</p>
        <p className="circuito-fechas">{formatDateRange(gp.start, gp.end)}</p>
      </div>

      <div className="circuito-pie">
        <div>
          <span className="circuito-dato-etiqueta">FORMATO</span>
          <span className={`circuito-dato-valor${gp.sprint ? " es-sprint" : ""}`}>
            {gp.sprint ? "Sprint" : "Estándar"}
          </span>
        </div>
        {tieneFicha && (
          <svg className="circuito-flecha" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        )}
      </div>
    </>
  );

  if (tieneFicha) {
    return (
      <Link
        href={`/circuitos/${gp.slug}`}
        className="circuito circuito-enlace"
        data-slug={gp.slug}
        aria-label={`${etiqueta}. Ver horarios y datos del circuito`}
      >
        {contenido}
      </Link>
    );
  }

  return (
    <article className="circuito" data-slug={gp.slug} aria-label={etiqueta}>
      {contenido}
    </article>
  );
}
