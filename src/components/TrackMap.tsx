import { TRACK_DETAIL_PATHS, TRACK_DETAIL_VIEWBOX } from "@/data/trackDetailPaths";

/** Silueta grande del circuito para su página de detalle. */
export function TrackMap({ trackId, label }: { trackId: string; label: string }) {
  const d = TRACK_DETAIL_PATHS[trackId];
  if (!d) return null;
  return (
    <svg className="mapa" viewBox={TRACK_DETAIL_VIEWBOX} role="img" aria-label={label}>
      <path className="mapa-borde" d={d} />
      <path className="mapa-pista" d={d} />
    </svg>
  );
}
