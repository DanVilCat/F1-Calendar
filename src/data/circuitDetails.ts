import { zonedTimeToUtc } from "../lib/time";

/**
 * Información detallada de cada circuito y horarios del fin de semana.
 *
 * Los horarios se guardan en HORA LOCAL DEL CIRCUITO junto a su zona IANA y se
 * convierten a hora peninsular española al mostrarse (ver src/lib/time.ts).
 * Una sesión con `localTime: null` aún no tiene horario oficial: se muestra como
 * "pendiente de confirmación". Nunca se inventan horarios.
 */

export type SessionKind = "FP1" | "FP2" | "FP3" | "SPRINT_QUALIFYING" | "SPRINT" | "QUALIFYING" | "RACE";

export const SESSION_LABELS: Record<SessionKind, string> = {
  FP1: "Libres 1",
  FP2: "Libres 2",
  FP3: "Libres 3",
  SPRINT_QUALIFYING: "Clasificación Sprint",
  SPRINT: "Carrera Sprint",
  QUALIFYING: "Clasificación",
  RACE: "Carrera",
};

export interface SessionSchedule {
  kind: SessionKind;
  /** Fecha local del circuito (AAAA-MM-DD). */
  localDate: string;
  /** Hora local del circuito (HH:mm) o null si está pendiente de confirmar. */
  localTime: string | null;
}

export interface CircuitDetail {
  /** Debe coincidir con el slug de calendar2027.ts. */
  slug: string;
  /** Zona horaria IANA del circuito. */
  timeZone: string;
  laps: number;
  lapLengthKm: number;
  raceDistanceKm: number;
  corners: number;
  firstGrandPrix: number;
  sessions: SessionSchedule[];
  /** Procedencia y fecha de la última comprobación de los datos. */
  source: string;
  checkedAt: string;
}

export const CIRCUIT_DETAILS: Record<string, CircuitDetail> = {
  bahrein: {
    slug: "bahrein",
    timeZone: "Asia/Bahrain",
    laps: 57,
    lapLengthKm: 5.412,
    raceDistanceKm: 308.238,
    corners: 15,
    firstGrandPrix: 2004,
    sessions: [
      { kind: "FP1", localDate: "2027-03-12", localTime: "14:30" },
      { kind: "SPRINT_QUALIFYING", localDate: "2027-03-12", localTime: "18:30" },
      { kind: "SPRINT", localDate: "2027-03-13", localTime: "15:00" },
      { kind: "QUALIFYING", localDate: "2027-03-13", localTime: "19:00" },
      { kind: "RACE", localDate: "2027-03-14", localTime: "18:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-20",
  },
  "arabia-saudi": {
    slug: "arabia-saudi",
    timeZone: "Asia/Riyadh",
    laps: 50,
    lapLengthKm: 6.174, // F1 (entradas), Honda y Autosport: 6,174. La ficha 2027 de formula1.com muestra 6,175.
    raceDistanceKm: 308.45,
    corners: 27,
    firstGrandPrix: 2021,
    sessions: [
      { kind: "FP1", localDate: "2027-03-19", localTime: "16:30" },
      { kind: "FP2", localDate: "2027-03-19", localTime: "20:00" },
      { kind: "FP3", localDate: "2027-03-20", localTime: "16:30" },
      { kind: "QUALIFYING", localDate: "2027-03-20", localTime: "20:00" },
      { kind: "RACE", localDate: "2027-03-21", localTime: "21:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-22",
  },
  australia: {
    slug: "australia",
    timeZone: "Australia/Melbourne",
    laps: 58,
    lapLengthKm: 5.278,
    raceDistanceKm: 306.124,
    corners: 14,
    firstGrandPrix: 1996,
    // El horario de verano de Melbourne termina el domingo 4 de abril de 2027 a las 03:00:
    // viernes y sábado son UTC+11 y la carrera del domingo es UTC+10 (lo resuelve la zona IANA).
    sessions: [
      { kind: "FP1", localDate: "2027-04-02", localTime: "12:30" },
      { kind: "SPRINT_QUALIFYING", localDate: "2027-04-02", localTime: "16:30" },
      { kind: "SPRINT", localDate: "2027-04-03", localTime: "12:00" },
      { kind: "QUALIFYING", localDate: "2027-04-03", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-04-04", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-22",
  },
  japon: {
    slug: "japon",
    timeZone: "Asia/Tokyo",
    laps: 53,
    lapLengthKm: 5.807,
    raceDistanceKm: 307.471,
    corners: 18,
    firstGrandPrix: 1987,
    sessions: [
      { kind: "FP1", localDate: "2027-04-09", localTime: "11:30" },
      { kind: "SPRINT_QUALIFYING", localDate: "2027-04-09", localTime: "15:30" },
      { kind: "SPRINT", localDate: "2027-04-10", localTime: "11:00" },
      { kind: "QUALIFYING", localDate: "2027-04-10", localTime: "15:00" },
      { kind: "RACE", localDate: "2027-04-11", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-22",
  },
  china: {
    slug: "china",
    timeZone: "Asia/Shanghai",
    laps: 56,
    lapLengthKm: 5.451,
    raceDistanceKm: 305.066,
    corners: 16, // guía oficial de F1. ESPN cuenta 13 y otras fuentes 14: se cuentan distinto las curvas largas.
    firstGrandPrix: 2004,
    sessions: [
      { kind: "FP1", localDate: "2027-04-16", localTime: "13:30" },
      { kind: "FP2", localDate: "2027-04-16", localTime: "17:00" },
      { kind: "FP3", localDate: "2027-04-17", localTime: "12:30" },
      { kind: "QUALIFYING", localDate: "2027-04-17", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-04-18", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-22",
  },
};

export interface ResolvedSession {
  kind: SessionKind;
  label: string;
  /** Instante UTC real de inicio, o null si está pendiente de confirmar. */
  startsAt: Date | null;
}

/** Convierte los horarios locales del circuito a instantes UTC reales. */
export function resolveSessions(detail: CircuitDetail): ResolvedSession[] {
  return detail.sessions.map((s) => ({
    kind: s.kind,
    label: SESSION_LABELS[s.kind],
    startsAt: s.localTime ? zonedTimeToUtc(s.localDate, s.localTime, detail.timeZone) : null,
  }));
}
