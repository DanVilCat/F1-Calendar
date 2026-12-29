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
  miami: [
    { kind: "FP1", uk: "Fri 30 Apr, 18:30", madrid: "19:30", diaMadrid: "2027-04-30" },
    { kind: "FP2", uk: "Fri 30 Apr, 22:00", madrid: "23:00", diaMadrid: "2027-04-30" },
    { kind: "FP3", uk: "Sat 1 May, 17:30", madrid: "18:30", diaMadrid: "2027-05-01" },
    { kind: "QUALIFYING", uk: "Sat 1 May, 21:00", madrid: "22:00", diaMadrid: "2027-05-01" },
    { kind: "RACE", uk: "Sun 2 May, 21:00", madrid: "22:00", diaMadrid: "2027-05-02" },
  ],
  canada: [
    { kind: "FP1", uk: "Fri 21 May, 17:30", madrid: "18:30", diaMadrid: "2027-05-21" },
    { kind: "SPRINT_QUALIFYING", uk: "Fri 21 May, 21:30", madrid: "22:30", diaMadrid: "2027-05-21" },
    { kind: "SPRINT", uk: "Sat 22 May, 17:00", madrid: "18:00", diaMadrid: "2027-05-22" },
    { kind: "QUALIFYING", uk: "Sat 22 May, 21:00", madrid: "22:00", diaMadrid: "2027-05-22" },
    { kind: "RACE", uk: "Sun 23 May, 20:00", madrid: "21:00", diaMadrid: "2027-05-23" },
  ],
  // Mónaco está en la misma zona horaria que Madrid: la hora local y la española coinciden.
  monaco: [
    { kind: "FP1", uk: "Fri 4 Jun, 11:30", madrid: "12:30", diaMadrid: "2027-06-04" },
    { kind: "SPRINT_QUALIFYING", uk: "Fri 4 Jun, 15:30", madrid: "16:30", diaMadrid: "2027-06-04" },
    { kind: "SPRINT", uk: "Sat 5 Jun, 11:00", madrid: "12:00", diaMadrid: "2027-06-05" },
    { kind: "QUALIFYING", uk: "Sat 5 Jun, 15:00", madrid: "16:00", diaMadrid: "2027-06-05" },
    { kind: "RACE", uk: "Sun 6 Jun, 14:00", madrid: "15:00", diaMadrid: "2027-06-06" },
  ],
  // Portugal va una hora por detrás de España: la hora local coincide con la de Londres.
  portugal: [
    { kind: "FP1", uk: "Fri 18 Jun, 13:30", madrid: "14:30", diaMadrid: "2027-06-18" },
    { kind: "FP2", uk: "Fri 18 Jun, 17:00", madrid: "18:00", diaMadrid: "2027-06-18" },
    { kind: "FP3", uk: "Sat 19 Jun, 12:30", madrid: "13:30", diaMadrid: "2027-06-19" },
    { kind: "QUALIFYING", uk: "Sat 19 Jun, 16:00", madrid: "17:00", diaMadrid: "2027-06-19" },
    { kind: "RACE", uk: "Sun 20 Jun, 15:00", madrid: "16:00", diaMadrid: "2027-06-20" },
  ],
  // Reino Unido va una hora por detrás de España: la hora local coincide con la de Londres.
  "gran-bretana": [
    { kind: "FP1", uk: "Fri 2 Jul, 12:30", madrid: "13:30", diaMadrid: "2027-07-02" },
    { kind: "SPRINT_QUALIFYING", uk: "Fri 2 Jul, 16:30", madrid: "17:30", diaMadrid: "2027-07-02" },
    { kind: "SPRINT", uk: "Sat 3 Jul, 12:00", madrid: "13:00", diaMadrid: "2027-07-03" },
    { kind: "QUALIFYING", uk: "Sat 3 Jul, 16:00", madrid: "17:00", diaMadrid: "2027-07-03" },
    { kind: "RACE", uk: "Sun 4 Jul, 15:00", madrid: "16:00", diaMadrid: "2027-07-04" },
  ],
  // Austria está en la misma zona horaria que Madrid: la hora local y la española coinciden.
  austria: [
    { kind: "FP1", uk: "Fri 9 Jul, 12:30", madrid: "13:30", diaMadrid: "2027-07-09" },
    { kind: "FP2", uk: "Fri 9 Jul, 16:00", madrid: "17:00", diaMadrid: "2027-07-09" },
    { kind: "FP3", uk: "Sat 10 Jul, 11:30", madrid: "12:30", diaMadrid: "2027-07-10" },
    { kind: "QUALIFYING", uk: "Sat 10 Jul, 15:00", madrid: "16:00", diaMadrid: "2027-07-10" },
    { kind: "RACE", uk: "Sun 11 Jul, 14:00", madrid: "15:00", diaMadrid: "2027-07-11" },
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
