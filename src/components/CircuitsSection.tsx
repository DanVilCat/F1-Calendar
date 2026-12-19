import { GRANDS_PRIX_2027 } from "@/data/calendar2027";
import { CircuitCard } from "./CircuitCard";

export function CircuitsSection() {
  return (
    <section className="circuitos" id="calendario" aria-labelledby="circuitos-titulo">
      <div className="circuitos-contenido">
        <header className="circuitos-cabecera">
          <p className="etiqueta">
            <span></span> CALENDARIO 2027
          </p>
          <h2 id="circuitos-titulo">24 circuitos,<br />una temporada.</h2>
          <p className="circuitos-texto">
            Los horarios de cada sesión, en hora peninsular española, estarán en la ficha de cada circuito.
          </p>
        </header>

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
