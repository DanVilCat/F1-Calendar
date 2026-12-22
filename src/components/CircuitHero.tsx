import { formatDateRange, type GrandPrix } from "@/data/calendar2027";
import { TRACK_DETAIL_PATHS, TRACK_DETAIL_VIEWBOX } from "@/data/trackDetailPaths";
import { imagenPropia } from "@/lib/trackVisual";
import { CircuitScene } from "./CircuitScene";

/** Presentación del circuito: prepara los datos de la escena (nombre, fechas, silueta). */
export function CircuitHero({ gp }: { gp: GrandPrix }) {
  return (
    <CircuitScene
      nombre={gp.name}
      fechas={formatDateRange(gp.start, gp.end)}
      ronda={gp.round}
      circuito={gp.circuitName}
      ubicacion={gp.location}
      sprint={gp.sprint}
      pathD={TRACK_DETAIL_PATHS[gp.trackId] ?? null}
      viewBox={TRACK_DETAIL_VIEWBOX}
      imagen={imagenPropia(gp.slug)}
      etiquetaMapa={`Trazado del circuito ${gp.circuitName}`}
    />
  );
}
