import fs from "node:fs";
import path from "node:path";

const EXTENSIONES = ["svg", "png", "webp"];

/**
 * Imagen propia del mapa de un circuito: public/img/circuitos/<slug>.(svg|png|webp).
 * Si existe, la presentación la usa en lugar de la silueta generada.
 * Solo para componentes de servidor (usa el sistema de archivos).
 */
export function imagenPropia(slug: string): string | null {
  for (const ext of EXTENSIONES) {
    const ruta = path.join(process.cwd(), "public", "img", "circuitos", `${slug}.${ext}`);
    if (fs.existsSync(ruta)) return `/img/circuitos/${slug}.${ext}`;
  }
  return null;
}
