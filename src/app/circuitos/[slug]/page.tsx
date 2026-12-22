import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GRANDS_PRIX_2027, formatDateRange } from "@/data/calendar2027";
import { CIRCUIT_DETAILS, resolveSessions } from "@/data/circuitDetails";
import { CircuitHero } from "@/components/CircuitHero";
import { CircuitLoader } from "@/components/CircuitLoader";
import { FondoLineas } from "@/components/FondoLineas";
import { TrackMap } from "@/components/TrackMap";
import { ScheduleList } from "@/components/ScheduleList";

// Solo existen las páginas de los circuitos que tienen datos en circuitDetails.ts.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CIRCUIT_DETAILS).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const gp = GRANDS_PRIX_2027.find((g) => g.slug === slug);
  if (!gp || !CIRCUIT_DETAILS[slug]) return {};
  return {
    title: `Gran Premio de ${gp.name} 2027`,
    description: `Horarios del Gran Premio de ${gp.name} 2027 en hora peninsular española, trazado y datos del circuito ${gp.circuitName}.`,
  };
}

const km = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 3, maximumFractionDigits: 3 });

const fechaCorta = new Intl.DateTimeFormat("es-ES", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });

export default async function CircuitPage({ params }: Props) {
  const { slug } = await params;
  const gp = GRANDS_PRIX_2027.find((g) => g.slug === slug);
  const detail = CIRCUIT_DETAILS[slug];
  if (!gp || !detail) notFound();

  const sessions = resolveSessions(detail);

  return (
    <main className="pagina-circuito">
      <FondoLineas />
      <CircuitLoader nombre={gp.circuitName} />
      <CircuitHero gp={gp} />

      <div className="detalle" id="informacion">
        <div className="detalle-contenido">
          <header className="detalle-cabecera">
            <p className="etiqueta">
              <span></span> {gp.circuitName.toUpperCase()}
            </p>
            <p className="detalle-sub">
              {gp.location} · {formatDateRange(gp.start, gp.end)}
              {gp.sprint ? " · Fin de semana Sprint" : ""}
            </p>
          </header>

          <div className="mapa-contenedor">
            <TrackMap slug={gp.slug} trackId={gp.trackId} label={`Trazado del circuito ${gp.circuitName}`} />
          </div>

          <section className="datos" aria-label="Datos del circuito">
            <div className="dato dato-circuito">
              <span className="dato-etiqueta">CIRCUITO</span>
              <span className="dato-valor">{gp.circuitName}</span>
            </div>
            <div className="dato">
              <span className="dato-etiqueta">VUELTAS</span>
              <span className="dato-valor">{detail.laps}</span>
            </div>
            <div className="dato">
              <span className="dato-etiqueta">LONGITUD DE VUELTA</span>
              <span className="dato-valor">{km.format(detail.lapLengthKm)} km</span>
            </div>
            <div className="dato">
              <span className="dato-etiqueta">DISTANCIA DE CARRERA</span>
              <span className="dato-valor">{km.format(detail.raceDistanceKm)} km</span>
            </div>
            <div className="dato">
              <span className="dato-etiqueta">INFO DEL CIRCUITO</span>
              <ul className="dato-lista">
                <li>
                  <span className="dato-punto" /> CURVAS <strong>{detail.corners}</strong>
                </li>
                <li>
                  <span className="dato-punto" /> FORMATO <strong>{gp.sprint ? "SPRINT" : "ESTÁNDAR"}</strong>
                </li>
                <li>
                  <span className="dato-punto" /> PRIMER GP <strong>{detail.firstGrandPrix}</strong>
                </li>
              </ul>
            </div>
          </section>

          <section className="horarios" aria-labelledby="horarios-titulo">
            <p className="etiqueta">
              <span></span> HORARIOS 2027
            </p>
            <h2 id="horarios-titulo" className="horarios-titulo">
              El fin de semana,
              <br />
              hora a hora.
            </h2>
            <p className="horarios-nota">Hora peninsular española. Se ajusta sola al horario de verano e invierno.</p>

            <ScheduleList sessions={sessions} />

            <p className="horarios-fuente">
              Fuente: {detail.source}. Comprobado el {fechaCorta.format(new Date(`${detail.checkedAt}T00:00:00Z`))}. Los
              horarios pueden cambiar: consulta siempre la información oficial.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
