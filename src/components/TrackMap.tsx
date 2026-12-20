import fs from "node:fs";
import path from "node:path";
import { TRACK_DETAIL_PATHS, TRACK_DETAIL_VIEWBOX } from "@/data/trackDetailPaths";

const EXTENSIONES = ["svg", "png", "webp"];

/** Busca una imagen propia en public/img/circuitos/<slug>.(svg|png|webp). */
function imagenPropia(slug: string): string | null {
  for (const ext of EXTENSIONES) {
    const ruta = path.join(process.cwd(), "public", "img", "circuitos", `${slug}.${ext}`);
    if (fs.existsSync(ruta)) return `/img/circuitos/${slug}.${ext}`;
  }
  return null;
}

/**
 * Mapa del circuito para su página de detalle.
 * Si existe una imagen propia en public/img/circuitos, se usa esa; si no, la silueta generada.
 */
export function TrackMap({ slug, trackId, label }: { slug: string; trackId: string; label: string }) {
  const imagen = imagenPropia(slug);
  if (imagen) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="mapa mapa-imagen" src={imagen} alt={label} loading="lazy" />;
  }

  const d = TRACK_DETAIL_PATHS[trackId];
  if (!d) return null;
  return (
    <svg className="mapa" viewBox={TRACK_DETAIL_VIEWBOX} role="img" aria-label={label}>
      <path className="mapa-borde" d={d} />
      <path className="mapa-pista" d={d} />
    </svg>
  );
}
