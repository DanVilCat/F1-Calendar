import { formatMadridTime, madridDay, madridDayParts, madridZoneLabel } from "@/lib/time";
import type { ResolvedSession } from "@/data/circuitDetails";

type Dia = { key: string; weekday: string; day: string; month: string; zone: string; sessions: (ResolvedSession & { startsAt: Date })[] };

/** Agrupa las sesiones por día en hora de Madrid. Las que no tienen horario oficial van aparte. */
function agrupar(sessions: ResolvedSession[]) {
  const dias: Dia[] = [];
  const pendientes = sessions.filter((s) => s.startsAt === null);
  const confirmadas = sessions
    .filter((s): s is ResolvedSession & { startsAt: Date } => s.startsAt !== null)
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());

  for (const s of confirmadas) {
    const key = madridDay(s.startsAt);
    let dia = dias.find((d) => d.key === key);
    if (!dia) {
      dia = { key, ...madridDayParts(s.startsAt), zone: madridZoneLabel(s.startsAt), sessions: [] };
      dias.push(dia);
    }
    dia.sessions.push(s);
  }
  return { dias, pendientes };
}

export function ScheduleList({ sessions }: { sessions: ResolvedSession[] }) {
  const { dias, pendientes } = agrupar(sessions);

  return (
    <div className="horario">
      {dias.map((dia) => (
        <article className="horario-tarjeta" key={dia.key}>
          <header className="horario-cabecera">
            <div>
              <span className="horario-semana">{dia.weekday}</span>
              <h3 className="horario-fecha">
                {dia.day} {dia.month}
              </h3>
            </div>
            <span className="horario-zona">{dia.zone}</span>
          </header>

          <ol className="horario-lista">
            {dia.sessions.map((s) => (
              <li key={s.kind} className={`horario-fila${s.kind === "RACE" ? " es-carrera" : ""}`}>
                <time className="horario-hora" dateTime={s.startsAt.toISOString()}>
                  {formatMadridTime(s.startsAt)}
                </time>
                <span className="horario-nombre">{s.label}</span>
              </li>
            ))}
          </ol>
        </article>
      ))}

      {pendientes.length > 0 && (
        <article className="horario-tarjeta">
          <header className="horario-cabecera">
            <div>
              <span className="horario-semana">Sin confirmar</span>
              <h3 className="horario-fecha">Pendiente</h3>
            </div>
          </header>

          <ol className="horario-lista">
            {pendientes.map((s) => (
              <li key={s.kind} className="horario-fila">
                <span className="horario-hora horario-hora-pendiente">--:--</span>
                <span className="horario-nombre">{s.label}</span>
              </li>
            ))}
          </ol>
        </article>
      )}
    </div>
  );
}
