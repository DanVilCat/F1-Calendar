import { zonedTimeToUtc } from "../lib/time";

/**
 * Calendario oficial de la temporada 2027 de Fórmula 1.
 * Fuente de rondas y fechas: https://www.formula1.com/en/racing/2027
 * (publicado por Formula 1 y la FIA el 16 de septiembre de 2026).
 *
 * Las fechas son las del circuito (viernes a domingo; en Las Vegas, jueves a sábado).
 * Los horarios de sesión en hora española se añadirán en la ficha de cada circuito.
 */

export interface GrandPrix {
  round: number;
  slug: string;
  /** Nombre grande de la tarjeta. */
  name: string;
  /** Ciudad o localidad del circuito. */
  location: string;
  circuitName: string;
  /** Primer día del fin de semana (AAAA-MM-DD, hora del circuito). */
  start: string;
  /** Día de la carrera (AAAA-MM-DD, hora del circuito). */
  end: string;
  sprint: boolean;
  /** Identificador de la silueta en trackPaths.ts. */
  trackId: string;
  /** Zona horaria IANA del circuito. */
  timeZone: string;
  /** Hora de salida de la carrera, hora local del circuito (HH:mm). Fuente: FIA. */
  raceTime: string;
}

export const GRANDS_PRIX_2027: GrandPrix[] = [
  { round: 1, slug: "bahrein", name: "Bahréin", location: "Sakhir", circuitName: "Bahrain International Circuit", start: "2027-03-12", end: "2027-03-14", sprint: true, trackId: "bh-2002", timeZone: "Asia/Bahrain", raceTime: "18:00" },
  { round: 2, slug: "arabia-saudi", name: "Arabia Saudí", location: "Yeda", circuitName: "Jeddah Corniche Circuit", start: "2027-03-19", end: "2027-03-21", sprint: false, trackId: "sa-2021", timeZone: "Asia/Riyadh", raceTime: "21:00" },
  { round: 3, slug: "australia", name: "Australia", location: "Melbourne", circuitName: "Albert Park Grand Prix Circuit", start: "2027-04-02", end: "2027-04-04", sprint: true, trackId: "au-1953", timeZone: "Australia/Melbourne", raceTime: "15:00" },
  { round: 4, slug: "japon", name: "Japón", location: "Suzuka", circuitName: "Suzuka International Racing Course", start: "2027-04-09", end: "2027-04-11", sprint: true, trackId: "jp-1962", timeZone: "Asia/Tokyo", raceTime: "15:00" },
  { round: 5, slug: "china", name: "China", location: "Shanghái", circuitName: "Shanghai International Circuit", start: "2027-04-16", end: "2027-04-18", sprint: false, trackId: "cn-2004", timeZone: "Asia/Shanghai", raceTime: "15:00" },
  { round: 6, slug: "miami", name: "Miami", location: "Miami", circuitName: "Miami International Autodrome", start: "2027-04-30", end: "2027-05-02", sprint: false, trackId: "us-2022", timeZone: "America/New_York", raceTime: "16:00" },
  { round: 7, slug: "canada", name: "Canadá", location: "Montreal", circuitName: "Circuit Gilles-Villeneuve", start: "2027-05-21", end: "2027-05-23", sprint: true, trackId: "ca-1978", timeZone: "America/Toronto", raceTime: "15:00" },
  { round: 8, slug: "monaco", name: "Mónaco", location: "Montecarlo", circuitName: "Circuit de Monaco", start: "2027-06-04", end: "2027-06-06", sprint: true, trackId: "mc-1929", timeZone: "Europe/Monaco", raceTime: "15:00" },
  { round: 9, slug: "portugal", name: "Portugal", location: "Portimão", circuitName: "Autódromo Internacional do Algarve", start: "2027-06-18", end: "2027-06-20", sprint: false, trackId: "pt-2008", timeZone: "Europe/Lisbon", raceTime: "15:00" },
  { round: 10, slug: "gran-bretana", name: "Gran Bretaña", location: "Silverstone", circuitName: "Silverstone Circuit", start: "2027-07-02", end: "2027-07-04", sprint: true, trackId: "gb-1948", timeZone: "Europe/London", raceTime: "15:00" },
  { round: 11, slug: "austria", name: "Austria", location: "Spielberg", circuitName: "Red Bull Ring", start: "2027-07-09", end: "2027-07-11", sprint: false, trackId: "at-1969", timeZone: "Europe/Vienna", raceTime: "15:00" },
  { round: 12, slug: "belgica", name: "Bélgica", location: "Spa-Francorchamps", circuitName: "Circuit de Spa-Francorchamps", start: "2027-07-23", end: "2027-07-25", sprint: false, trackId: "be-1925", timeZone: "Europe/Brussels", raceTime: "15:00" },
  { round: 13, slug: "hungria", name: "Hungría", location: "Budapest", circuitName: "Hungaroring", start: "2027-07-30", end: "2027-08-01", sprint: false, trackId: "hu-1986", timeZone: "Europe/Budapest", raceTime: "15:00" },
  { round: 14, slug: "italia", name: "Italia", location: "Monza", circuitName: "Autodromo Nazionale Monza", start: "2027-09-03", end: "2027-09-05", sprint: true, trackId: "it-1922", timeZone: "Europe/Rome", raceTime: "15:00" },
  { round: 15, slug: "espana", name: "España", location: "Madrid", circuitName: "Madring", start: "2027-09-10", end: "2027-09-12", sprint: false, trackId: "es-2026", timeZone: "Europe/Madrid", raceTime: "15:00" },
  { round: 16, slug: "azerbaiyan", name: "Azerbaiyán", location: "Bakú", circuitName: "Baku City Circuit", start: "2027-09-24", end: "2027-09-26", sprint: false, trackId: "az-2016", timeZone: "Asia/Baku", raceTime: "15:00" },
  { round: 17, slug: "turquia", name: "Turquía", location: "Estambul", circuitName: "Istanbul Park", start: "2027-10-01", end: "2027-10-03", sprint: false, trackId: "tr-2005", timeZone: "Europe/Istanbul", raceTime: "15:00" },
  { round: 18, slug: "singapur", name: "Singapur", location: "Singapur", circuitName: "Marina Bay Street Circuit", start: "2027-10-08", end: "2027-10-10", sprint: false, trackId: "sg-2008", timeZone: "Asia/Singapore", raceTime: "20:00" },
  { round: 19, slug: "estados-unidos", name: "Estados Unidos", location: "Austin", circuitName: "Circuit of the Americas", start: "2027-10-22", end: "2027-10-24", sprint: false, trackId: "us-2012", timeZone: "America/Chicago", raceTime: "15:00" },
  { round: 20, slug: "mexico", name: "México", location: "Ciudad de México", circuitName: "Autódromo Hermanos Rodríguez", start: "2027-10-29", end: "2027-10-31", sprint: false, trackId: "mx-1962", timeZone: "America/Mexico_City", raceTime: "14:00" },
  { round: 21, slug: "brasil", name: "Brasil", location: "São Paulo", circuitName: "Autódromo José Carlos Pace", start: "2027-11-05", end: "2027-11-07", sprint: true, trackId: "br-1940", timeZone: "America/Sao_Paulo", raceTime: "14:00" },
  { round: 22, slug: "las-vegas", name: "Las Vegas", location: "Las Vegas", circuitName: "Las Vegas Strip Circuit", start: "2027-11-18", end: "2027-11-20", sprint: false, trackId: "us-2023", timeZone: "America/Los_Angeles", raceTime: "20:00" },
  { round: 23, slug: "catar", name: "Catar", location: "Lusail", circuitName: "Lusail International Circuit", start: "2027-12-03", end: "2027-12-05", sprint: true, trackId: "qa-2004", timeZone: "Asia/Qatar", raceTime: "19:00" },
  { round: 24, slug: "abu-dabi", name: "Abu Dabi", location: "Yas Marina", circuitName: "Yas Marina Circuit", start: "2027-12-10", end: "2027-12-12", sprint: true, trackId: "ae-2009", timeZone: "Asia/Dubai", raceTime: "17:00" },
];

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
};
const dd = (n: number) => String(n).padStart(2, "0");

/** "12-14 mar" o, si cruza de mes, "30 abr - 02 may". */
export function formatDateRange(start: string, end: string): string {
  const a = parse(start);
  const b = parse(end);
  if (a.m === b.m) return `${dd(a.d)}-${dd(b.d)} ${MESES[a.m - 1]}`;
  return `${dd(a.d)} ${MESES[a.m - 1]} - ${dd(b.d)} ${MESES[b.m - 1]}`;
}

/** Instante UTC real de la salida de la carrera (día de la carrera + hora local + zona del circuito). */
export function raceStartUtc(gp: GrandPrix): Date {
  return zonedTimeToUtc(gp.end, gp.raceTime, gp.timeZone);
}
