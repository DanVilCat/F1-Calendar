import test from "node:test";
import assert from "node:assert/strict";
import { CIRCUIT_DETAILS, resolveSessions } from "./circuitDetails";
import { GRANDS_PRIX_2027 } from "./calendar2027";
import { formatMadridTime, madridDay } from "../lib/time";

/**
 * Horarios publicados por la FIA (tabla de grandprix.com, columna "UK") y formula1.com.
 * Se comprueba cada sesión contra la hora de Londres y contra su equivalente en Madrid.
 */
const londres = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

type Esperado = { kind: string; uk: string; madrid: string; diaMadrid: string };

const ESPERADO: Record<string, Esperado[]> = {
  bahrein: [
    { kind: "FP1", uk: "Fri 12 Mar, 11:30", madrid: "12:30", diaMadrid: "2027-03-12" },
    { kind: "SPRINT_QUALIFYING", uk: "Fri 12 Mar, 15:30", madrid: "16:30", diaMadrid: "2027-03-12" },
    { kind: "SPRINT", uk: "Sat 13 Mar, 12:00", madrid: "13:00", diaMadrid: "2027-03-13" },
    { kind: "QUALIFYING", uk: "Sat 13 Mar, 16:00", madrid: "17:00", diaMadrid: "2027-03-13" },
    { kind: "RACE", uk: "Sun 14 Mar, 15:00", madrid: "16:00", diaMadrid: "2027-03-14" },
  ],
  // Fin de semana con cambio de hora en Melbourne (el domingo termina el horario de verano).
  australia: [
    { kind: "FP1", uk: "Fri 2 Apr, 02:30", madrid: "03:30", diaMadrid: "2027-04-02" },
    { kind: "SPRINT_QUALIFYING", uk: "Fri 2 Apr, 06:30", madrid: "07:30", diaMadrid: "2027-04-02" },
    { kind: "SPRINT", uk: "Sat 3 Apr, 02:00", madrid: "03:00", diaMadrid: "2027-04-03" },
    { kind: "QUALIFYING", uk: "Sat 3 Apr, 06:00", madrid: "07:00", diaMadrid: "2027-04-03" },
    { kind: "RACE", uk: "Sun 4 Apr, 06:00", madrid: "07:00", diaMadrid: "2027-04-04" },
  ],
  japon: [
    { kind: "FP1", uk: "Fri 9 Apr, 03:30", madrid: "04:30", diaMadrid: "2027-04-09" },
    { kind: "SPRINT_QUALIFYING", uk: "Fri 9 Apr, 07:30", madrid: "08:30", diaMadrid: "2027-04-09" },
    { kind: "SPRINT", uk: "Sat 10 Apr, 03:00", madrid: "04:00", diaMadrid: "2027-04-10" },
    { kind: "QUALIFYING", uk: "Sat 10 Apr, 07:00", madrid: "08:00", diaMadrid: "2027-04-10" },
    { kind: "RACE", uk: "Sun 11 Apr, 07:00", madrid: "08:00", diaMadrid: "2027-04-11" },
  ],
  china: [
    { kind: "FP1", uk: "Fri 16 Apr, 06:30", madrid: "07:30", diaMadrid: "2027-04-16" },
    { kind: "FP2", uk: "Fri 16 Apr, 10:00", madrid: "11:00", diaMadrid: "2027-04-16" },
    { kind: "FP3", uk: "Sat 17 Apr, 05:30", madrid: "06:30", diaMadrid: "2027-04-17" },
    { kind: "QUALIFYING", uk: "Sat 17 Apr, 09:00", madrid: "10:00", diaMadrid: "2027-04-17" },
    { kind: "RACE", uk: "Sun 18 Apr, 08:00", madrid: "09:00", diaMadrid: "2027-04-18" },
  ],
  "arabia-saudi": [
    { kind: "FP1", uk: "Fri 19 Mar, 13:30", madrid: "14:30", diaMadrid: "2027-03-19" },
    { kind: "FP2", uk: "Fri 19 Mar, 17:00", madrid: "18:00", diaMadrid: "2027-03-19" },
    { kind: "FP3", uk: "Sat 20 Mar, 13:30", madrid: "14:30", diaMadrid: "2027-03-20" },
    { kind: "QUALIFYING", uk: "Sat 20 Mar, 17:00", madrid: "18:00", diaMadrid: "2027-03-20" },
    { kind: "RACE", uk: "Sun 21 Mar, 18:00", madrid: "19:00", diaMadrid: "2027-03-21" },
  ],
};

for (const [slug, esperado] of Object.entries(ESPERADO)) {
  test(`${slug}: cada sesión coincide con la hora UK oficial y con su hora en Madrid`, () => {
    const sesiones = resolveSessions(CIRCUIT_DETAILS[slug]);
    assert.equal(sesiones.length, esperado.length);
    sesiones.forEach((s, i) => {
      assert.equal(s.kind, esperado[i].kind);
      assert.ok(s.startsAt);
      const uk = londres.format(s.startsAt!).replace(/^(\w+) (\d+) (\w+) at /, "$1 $2 $3, ").replace(" at ", ", ");
      assert.equal(uk, esperado[i].uk, `${slug} ${s.kind}: hora UK`);
      assert.equal(formatMadridTime(s.startsAt!), esperado[i].madrid, `${slug} ${s.kind}: hora Madrid`);
      assert.equal(madridDay(s.startsAt!), esperado[i].diaMadrid, `${slug} ${s.kind}: día Madrid`);
    });
  });
}

test("Todo circuito con datos existe en el calendario y su formato Sprint coincide con sus sesiones", () => {
  for (const [slug, detalle] of Object.entries(CIRCUIT_DETAILS)) {
    const gp = GRANDS_PRIX_2027.find((g) => g.slug === slug);
    assert.ok(gp, `${slug} no está en calendar2027.ts`);
    const tieneSprint = detalle.sessions.some((s) => s.kind === "SPRINT");
    assert.equal(tieneSprint, gp!.sprint, `${slug}: formato Sprint`);
    assert.ok(detalle.sessions.some((s) => s.kind === "RACE"), `${slug}: falta la carrera`);
  }
});

test("Una sesión sin hora oficial queda pendiente (null) y no se inventa", () => {
  const detalle = { ...CIRCUIT_DETAILS.bahrein, sessions: [{ kind: "FP2" as const, localDate: "2027-03-12", localTime: null }] };
  assert.equal(resolveSessions(detalle)[0].startsAt, null);
});
