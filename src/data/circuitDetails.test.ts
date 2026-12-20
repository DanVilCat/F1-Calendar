import test from "node:test";
import assert from "node:assert/strict";
import { CIRCUIT_DETAILS, resolveSessions } from "./circuitDetails";
import { formatMadridTime, madridDay } from "../lib/time";

// Horarios publicados en formula1.com/en/racing/2027/bahrain (en UTC) y su equivalente en Madrid (CET, UTC+1).
const esperado = [
  { kind: "FP1", utc: "2027-03-12T11:30:00.000Z", madrid: "12:30", dia: "2027-03-12" },
  { kind: "SPRINT_QUALIFYING", utc: "2027-03-12T15:30:00.000Z", madrid: "16:30", dia: "2027-03-12" },
  { kind: "SPRINT", utc: "2027-03-13T12:00:00.000Z", madrid: "13:00", dia: "2027-03-13" },
  { kind: "QUALIFYING", utc: "2027-03-13T16:00:00.000Z", madrid: "17:00", dia: "2027-03-13" },
  { kind: "RACE", utc: "2027-03-14T15:00:00.000Z", madrid: "16:00", dia: "2027-03-14" },
];

test("Bahréin 2027: cada sesión coincide con la hora UTC oficial y con su hora en Madrid", () => {
  const sesiones = resolveSessions(CIRCUIT_DETAILS.bahrein);
  assert.equal(sesiones.length, esperado.length);
  sesiones.forEach((s, i) => {
    assert.equal(s.kind, esperado[i].kind);
    assert.ok(s.startsAt);
    assert.equal(s.startsAt!.toISOString(), esperado[i].utc);
    assert.equal(formatMadridTime(s.startsAt!), esperado[i].madrid);
    assert.equal(madridDay(s.startsAt!), esperado[i].dia);
  });
});

test("Una sesión sin hora oficial queda pendiente (null) y no se inventa", () => {
  const detalle = { ...CIRCUIT_DETAILS.bahrein, sessions: [{ kind: "FP2" as const, localDate: "2027-03-12", localTime: null }] };
  assert.equal(resolveSessions(detalle)[0].startsAt, null);
});
