import { GRANDS_PRIX_2027, raceStartUtc } from "@/data/calendar2027";
import { CIRCUIT_DETAILS } from "@/data/circuitDetails";
import { CircuitCard } from "./CircuitCard";
import { NextRaceWidget, type CarreraWidget } from "./NextRaceWidget";
import { RevelarTarjetas } from "./RevelarTarjetas";

export function CircuitsSection() {
  // Datos de las 24 carreras para la cuenta atrás (se calcula la hora real de salida de cada una).
  const carreras: CarreraWidget[] = GRANDS_PRIX_2027.map((gp) => ({
    round: gp.round,
    slug: gp.slug,
    name: gp.name,
    circuitName: gp.circuitName,
    startsAt: raceStartUtc(gp).toISOString(),
    enlace: gp.slug in CIRCUIT_DETAILS,
  }));

  return (
    <section className="circuitos" id="calendario" aria-labelledby="circuitos-titulo">
      <div className="circuitos-contenido">
        <header className="circuitos-cabecera">
          <div className="circuitos-intro">
            <p className="etiqueta">
              <span></span> CALENDARIO 2027
            </p>
            <h2 id="circuitos-titulo">24 circuitos,<br />una temporada.</h2>
            <p className="circuitos-texto">
              Los horarios de cada sesión, en hora peninsular española, estarán en la ficha de cada circuito.
            </p>
          </div>

          <NextRaceWidget carreras={carreras} />
        </header>

        <RevelarTarjetas />
        <div className="circuitos-rejilla">
          {GRANDS_PRIX_2027.map((gp) => (
            <CircuitCard key={gp.slug} gp={gp} />
          ))}
        </div>

        <p className="circuitos-fuente">
          Fechas oficiales de Formula 1 y la FIA. Trazados de{" "}
          <a href="https://github.com/bacinger/f1-circuits" target="_blank" rel="noopener noreferrer">
            bacinger/f1-circuits
          </a>{" "}
          (licencia MIT, no oficiales).
        </p>
      </div>
    </section>
  );
}
