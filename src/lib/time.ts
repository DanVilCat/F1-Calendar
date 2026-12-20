/**
 * Conversión horaria basada en zonas IANA (sin desfases fijos).
 * Los horarios se guardan como hora local del circuito + zona IANA y se
 * convierten a Europe/Madrid, que aplica sola el horario de verano/invierno.
 */

export const MADRID_TZ = "Europe/Madrid";

const partsCache = new Map<string, Intl.DateTimeFormat>();

function getPartsFormatter(timeZone: string): Intl.DateTimeFormat {
  let f = partsCache.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    partsCache.set(timeZone, f);
  }
  return f;
}

/** Diferencia (ms) entre la hora local de `timeZone` y UTC en el instante dado. */
function tzOffsetMs(utcMs: number, timeZone: string): number {
  const base = Math.floor(utcMs / 1000) * 1000;
  const parts = getPartsFormatter(timeZone).formatToParts(new Date(base));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return asUtc - base;
}

/**
 * Convierte una fecha/hora local de un circuito (p. ej. "2027-03-14" "18:00"
 * en "Asia/Bahrain") al instante UTC real.
 */
export function zonedTimeToUtc(date: string, time: string, timeZone: string): Date {
  const [y, mo, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  if ([y, mo, d, h, mi].some((n) => Number.isNaN(n))) {
    throw new Error(`Fecha u hora no válida: ${date} ${time}`);
  }
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  // Dos pasadas para resolver correctamente los cambios de horario de verano.
  let utc = guess - tzOffsetMs(guess, timeZone);
  utc = guess - tzOffsetMs(utc, timeZone);
  return new Date(utc);
}

const madridTime = new Intl.DateTimeFormat("es-ES", {
  timeZone: MADRID_TZ,
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const madridDayKey = new Intl.DateTimeFormat("en-CA", {
  timeZone: MADRID_TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const madridDayLabel = new Intl.DateTimeFormat("es-ES", {
  timeZone: MADRID_TZ,
  weekday: "long",
  day: "numeric",
  month: "short",
});

/** "16:00" en hora peninsular española. */
export const formatMadridTime = (d: Date | string) => madridTime.format(new Date(d));

/** Clave del día en Madrid: "2027-03-14". */
export const madridDay = (d: Date | string) => madridDayKey.format(new Date(d));

/** Partes del día en Madrid: { weekday: "Viernes", day: "12", month: "mar" }. */
export function madridDayParts(d: Date | string) {
  const parts = madridDayLabel.formatToParts(new Date(d));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const weekday = get("weekday");
  return {
    weekday: weekday.charAt(0).toUpperCase() + weekday.slice(1),
    day: get("day"),
    month: get("month").replace(".", ""),
  };
}

/** Etiqueta de la zona de Madrid en ese instante: "CET" o "CEST". */
export function madridZoneLabel(d: Date | string): string {
  const parts = new Intl.DateTimeFormat("es-ES", { timeZone: MADRID_TZ, timeZoneName: "short" }).formatToParts(new Date(d));
  return parts.find((p) => p.type === "timeZoneName")?.value ?? "";
}
