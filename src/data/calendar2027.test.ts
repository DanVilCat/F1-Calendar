import test from "node:test";
import assert from "node:assert/strict";
import { GRANDS_PRIX_2027, raceStartUtc } from "./calendar2027";
import { CIRCUIT_DETAILS, resolveSessions } from "./circuitDetails";

/** Hora de salida de cada carrera en Londres, según la tabla de la FIA (columna "UK"). */
const UK_CARRERA: Record<string, string> = {
  bahrein: "Sun 14 Mar, 15:00",
  "arabia-saudi": "Sun 21 Mar, 18:00",
  australia: "Sun 4 Apr, 06:00",
  japon: "Sun 11 Apr, 07:00",
  china: "Sun 18 Apr, 08:00",
  miami: "Sun 2 May, 21:00",
  canada: "Sun 23 May, 20:00",
  monaco: "Sun 6 Jun, 14:00",
  portugal: "Sun 20 Jun, 15:00",
  "gran-bretana": "Sun 4 Jul, 15:00",
  austria: "Sun 11 Jul, 14:00",
  belgica: "Sun 25 Jul, 14:00",
  hungria: "Sun 1 Aug, 14:00",
  italia: "Sun 5 Sep, 14:00",
  espana: "Sun 12 Sep, 14:00",
  azerbaiyan: "Sun 26 Sep, 12:00",
  turquia: "Sun 3 Oct, 13:00",
  singapur: "Sun 10 Oct, 13:00",
  "estados-unidos": "Sun 24 Oct, 21:00",
  mexico: "Sun 31 Oct, 20:00",
  brasil: "Sun 7 Nov, 17:00",
  "las-vegas": "Sun 21 Nov, 04:00", // la carrera es el sábado por la noche en Las Vegas
  catar: "Sun 5 Dec, 16:00",
  "abu-dabi": "Sun 12 Dec, 13:00",
};

const londres = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const aTextoUK = (d: Date) => londres.format(d).replace("Sept", "Sep").replace(/^(\w+) (\d+) (\w+) at /, "$1 $2 $3, ").replace(" at ", ", ");

test("Los 24 Grandes Premios tienen la hora de salida de la carrera y coincide con la tabla de la FIA", () => {
  assert.equal(GRANDS_PRIX_2027.length, 24);
  for (const gp of GRANDS_PRIX_2027) {
    assert.ok(UK_CARRERA[gp.slug], `${gp.slug}: falta en la tabla de comprobación`);
    assert.equal(aTextoUK(raceStartUtc(gp)), UK_CARRERA[gp.slug], `${gp.slug}: hora de la carrera (UK)`);
  }
});

test("Las carreras están en orden cronológico", () => {
  const t = GRANDS_PRIX_2027.map((gp) => raceStartUtc(gp).getTime());
  for (let i = 1; i < t.length; i++) assert.ok(t[i] > t[i - 1], `ronda ${i + 1} debe ir después de la ${i}`);
});

test("En los circuitos con ficha, la hora de la carrera coincide con su sesión de carrera", () => {
  for (const [slug, detalle] of Object.entries(CIRCUIT_DETAILS)) {
    const gp = GRANDS_PRIX_2027.find((g) => g.slug === slug)!;
    const carrera = resolveSessions(detalle).find((s) => s.kind === "RACE")!;
    assert.equal(carrera.startsAt!.toISOString(), raceStartUtc(gp).toISOString(), `${slug}: calendario y ficha no coinciden`);
    assert.equal(detalle.timeZone, gp.timeZone, `${slug}: zona horaria distinta`);
  }
});
