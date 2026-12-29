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
  miami: {
    slug: "miami",
    timeZone: "America/New_York",
    laps: 57,
    lapLengthKm: 5.412,
    raceDistanceKm: 308.326,
    corners: 19,
    firstGrandPrix: 2022,
    sessions: [
      { kind: "FP1", localDate: "2027-04-30", localTime: "13:30" },
      { kind: "FP2", localDate: "2027-04-30", localTime: "17:00" },
      { kind: "FP3", localDate: "2027-05-01", localTime: "12:30" },
      { kind: "QUALIFYING", localDate: "2027-05-01", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-05-02", localTime: "16:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-22",
  },
  canada: {
    slug: "canada",
    timeZone: "America/Toronto", // zona IANA de Montreal
    laps: 70,
    lapLengthKm: 4.361,
    raceDistanceKm: 305.27,
    corners: 14,
    firstGrandPrix: 1978,
    sessions: [
      { kind: "FP1", localDate: "2027-05-21", localTime: "12:30" },
      { kind: "SPRINT_QUALIFYING", localDate: "2027-05-21", localTime: "16:30" },
      { kind: "SPRINT", localDate: "2027-05-22", localTime: "12:00" },
      { kind: "QUALIFYING", localDate: "2027-05-22", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-05-23", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-22",
  },
  monaco: {
    slug: "monaco",
    timeZone: "Europe/Monaco",
    laps: 78,
    lapLengthKm: 3.337,
    raceDistanceKm: 260.286, // el único Gran Premio que no llega a los 305 km mínimos
    corners: 19,
    firstGrandPrix: 1950,
    sessions: [
      { kind: "FP1", localDate: "2027-06-04", localTime: "12:30" },
      { kind: "SPRINT_QUALIFYING", localDate: "2027-06-04", localTime: "16:30" },
      { kind: "SPRINT", localDate: "2027-06-05", localTime: "12:00" },
      { kind: "QUALIFYING", localDate: "2027-06-05", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-06-06", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-24",
  },
  portugal: {
    slug: "portugal",
    timeZone: "Europe/Lisbon",
    laps: 66,
    lapLengthKm: 4.653,
    raceDistanceKm: 306.826,
    corners: 15, // Honda y datos del circuito; las fichas de F1 no publican el número de curvas
    firstGrandPrix: 2020, // primer GP en este circuito (el GP de Portugal se disputó antes en Estoril y Boavista)
    sessions: [
      { kind: "FP1", localDate: "2027-06-18", localTime: "13:30" },
      { kind: "FP2", localDate: "2027-06-18", localTime: "17:00" },
      { kind: "FP3", localDate: "2027-06-19", localTime: "12:30" },
      { kind: "QUALIFYING", localDate: "2027-06-19", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-06-20", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-24",
  },
  "gran-bretana": {
    slug: "gran-bretana",
    timeZone: "Europe/London",
    laps: 52,
    lapLengthKm: 5.891,
    raceDistanceKm: 306.198,
    corners: 18,
    firstGrandPrix: 1950, // primera carrera del campeonato del mundo de F1 (13 de mayo de 1950)
    sessions: [
      { kind: "FP1", localDate: "2027-07-02", localTime: "12:30" },
      { kind: "SPRINT_QUALIFYING", localDate: "2027-07-02", localTime: "16:30" },
      { kind: "SPRINT", localDate: "2027-07-03", localTime: "12:00" },
      { kind: "QUALIFYING", localDate: "2027-07-03", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-07-04", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-25",
  },
  austria: {
    slug: "austria",
    timeZone: "Europe/Vienna",
    laps: 71,
    lapLengthKm: 4.326,
    // Dossier de prensa de la FIA (Red Bull Ring) y Honda: 4,326 km x 71 vueltas = 307,146 km.
    // Otras fuentes dan entre 306,452 y 307,020 km porque arrastran la longitud antigua (4,318 km).
    raceDistanceKm: 307.146,
    corners: 10,
    firstGrandPrix: 1970, // primer GP en este emplazamiento (entonces, Österreichring)
    sessions: [
      { kind: "FP1", localDate: "2027-07-09", localTime: "13:30" },
      { kind: "FP2", localDate: "2027-07-09", localTime: "17:00" },
      { kind: "FP3", localDate: "2027-07-10", localTime: "12:30" },
      { kind: "QUALIFYING", localDate: "2027-07-10", localTime: "16:00" },
      { kind: "RACE", localDate: "2027-07-11", localTime: "15:00" },
    ],
    source: "Formula1.com y FIA",
    checkedAt: "2026-12-29",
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
