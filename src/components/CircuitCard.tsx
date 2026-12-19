import type { GrandPrix } from "@/data/calendar2027";
import { formatDateRange } from "@/data/calendar2027";
import { TrackSilhouette } from "./TrackSilhouette";

export function CircuitCard({ gp }: { gp: GrandPrix }) {
  return (
    <article className="circuito" aria-label={`Ronda ${gp.round}: Gran Premio de ${gp.name}`}>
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
        <svg className="circuito-flecha" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 12h15M13 6l6 6-6 6" />
        </svg>
      </div>
    </article>
  );
}
