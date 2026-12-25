"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatMadridTime, madridDayParts, madridZoneLabel } from "@/lib/time";

export type CarreraWidget = {
  round: number;
  slug: string;
  name: string;
  circuitName: string;
  /** Salida de la carrera en UTC (ISO 8601). */
  startsAt: string;
  /** true si ese circuito ya tiene página propia. */
  enlace: boolean;
};

const DURACION_CARRERA_MS = 2 * 60 * 60 * 1000; // margen para marcar "en curso"
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Cuenta atrás a la próxima carrera. Se actualiza sola a lo largo de la temporada:
 * cuando una carrera termina, pasa a la siguiente. Solo este componente se vuelve a
 * pintar cada segundo.
 */
export function NextRaceWidget({ carreras }: { carreras: CarreraWidget[] }) {
  const [ahora, setAhora] = useState<number | null>(null);

  useEffect(() => {
    setAhora(Date.now());
    const id = window.setInterval(() => setAhora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // Antes de montar (y en el servidor) no se conoce la hora del visitante: se reserva el hueco.
  if (ahora === null) {
    return (
      <div className="proxima proxima-cargando" aria-hidden="true">
        <p className="etiqueta">
          <span></span> PRÓXIMA CARRERA
        </p>
        <div className="proxima-hueco" />
      </div>
    );
  }

  const lista = carreras.map((c) => ({ ...c, t: Date.parse(c.startsAt) })).sort((a, b) => a.t - b.t);
  const actual = lista.find((c) => ahora < c.t + DURACION_CARRERA_MS);

  if (!actual) {
    return (
      <div className="proxima">
        <p className="etiqueta">
          <span></span> TEMPORADA 2027
        </p>
        <p className="proxima-nombre">Temporada finalizada</p>
        <p className="proxima-lugar">Gracias por seguir el campeonato.</p>
      </div>
    );
  }

  const enCurso = ahora >= actual.t;
  const falta = Math.max(0, actual.t - ahora);
  const d = Math.floor(falta / 86_400_000);
  const h = Math.floor((falta % 86_400_000) / 3_600_000);
  const m = Math.floor((falta % 3_600_000) / 60_000);
  const s = Math.floor((falta % 60_000) / 1000);
  const unidades: [string, string][] = [
    [String(d), "días"],
    [pad(h), "horas"],
    [pad(m), "min"],
    [pad(s), "seg"],
  ];

  const dia = madridDayParts(actual.startsAt);
  const fecha = `${dia.weekday} ${dia.day} ${dia.month} · ${formatMadridTime(actual.startsAt)} ${madridZoneLabel(actual.startsAt)}`;

  const contenido = (
    <>
      <p className="etiqueta">
        <span></span> {enCurso ? "EN DIRECTO" : "PRÓXIMA CARRERA"} · RONDA {actual.round}
      </p>
      <p className="proxima-nombre">Gran Premio de {actual.name}</p>
      <p className="proxima-lugar">{actual.circuitName}</p>

      {enCurso ? (
        <p className="proxima-curso" role="status">
          Carrera en curso
        </p>
      ) : (
        <div className="proxima-cuenta" role="timer" aria-label="Tiempo que falta para la carrera">
          {unidades.map(([valor, etiqueta]) => (
            <div key={etiqueta}>
              <span className="proxima-numero">{valor}</span>
              <span className="proxima-unidad">{etiqueta}</span>
            </div>
          ))}
        </div>
      )}

      <div className="proxima-pie">
        <span>{fecha}</span>
        {actual.enlace && (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="proxima-flecha">
            <path d="M4 12h15M13 6l6 6-6 6" />
          </svg>
        )}
      </div>
    </>
  );

  return actual.enlace ? (
    <Link href={`/circuitos/${actual.slug}`} className="proxima proxima-enlace">
      {contenido}
    </Link>
  ) : (
    <div className="proxima">{contenido}</div>
  );
}
