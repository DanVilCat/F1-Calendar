import test from "node:test";
import assert from "node:assert/strict";
import { zonedTimeToUtc, formatMadridTime } from "./time";

const madrid = (date: string, time: string, tz: string) => formatMadridTime(zonedTimeToUtc(date, time, tz));

test("Bahréin 14/03/2027 18:00 local -> 16:00 en Madrid (invierno, CET)", () => {
  assert.equal(madrid("2027-03-14", "18:00", "Asia/Bahrain"), "16:00");
});

test("Arabia Saudí 21/03/2027 21:00 local -> 19:00 en Madrid", () => {
  assert.equal(madrid("2027-03-21", "21:00", "Asia/Riyadh"), "19:00");
});

test("Australia 04/04/2027 15:00 local -> 07:00 en Madrid (fin del horario de verano australiano)", () => {
  assert.equal(madrid("2027-04-04", "15:00", "Australia/Melbourne"), "07:00");
});

test("Japón 11/04/2027 15:00 local -> 08:00 en Madrid (verano, CEST)", () => {
  assert.equal(madrid("2027-04-11", "15:00", "Asia/Tokyo"), "08:00");
});

test("Devuelve el instante UTC correcto", () => {
  assert.equal(zonedTimeToUtc("2027-03-14", "18:00", "Asia/Bahrain").toISOString(), "2027-03-14T15:00:00.000Z");
});
