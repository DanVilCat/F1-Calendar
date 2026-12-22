/**
 * Marca "se ha pulsado el logo para volver a la portada".
 * Sirve para que la portada muestre su pantalla de carga solo en ese caso
 * (y no al llegar desde otros enlaces como "Calendario").
 */
let marcadoEn = 0;

export function marcarCargaInicio() {
  marcadoEn = Date.now();
}

/** Devuelve true una sola vez, si la marca es reciente. */
export function consumirMarcaCargaInicio(): boolean {
  const valida = marcadoEn > 0 && Date.now() - marcadoEn < 5000;
  marcadoEn = 0;
  return valida;
}
