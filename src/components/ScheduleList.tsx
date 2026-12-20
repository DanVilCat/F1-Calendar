import { formatMadridTime, madridDay, madridDayParts, madridZoneLabel } from "@/lib/time";
import type { ResolvedSession } from "@/data/circuitDetails";

type Dia = { key: string; weekday: string; day: string; month: string; sessions: (ResolvedSession & { startsAt: Date })[] };

/** Agrupa las sesiones por día en hora de Madrid. Las que no tienen horario oficial van aparte. */
function agrupar(sessions: ResolvedSession[]) {
  const dias: Dia[] = [];
  const pendientes: ResolvedSession[] = [];
  const confirmadas = sessions
    .filter((s): s is ResolvedSession & { startsAt: Date } => s.startsAt !== null)
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());

  for (const s of sessions) if (s.startsAt === null) pendientes.push(s);
  for (const s of confirmadas) {
    const key = madridDay(s.startsAt);
    let dia = dias.find((d) => d.key === key);
    if (!dia) {
      dia = { key, ...madridDayParts(s.startsAt), sessions: [] };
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
        <div className="horario-dia" key={dia.key}>
          <h3 className="horario-dia-titulo">
            <span>{dia.weekday}</span>
            {dia.day} {dia.month}
          </h3>
          <ol className="horario-lista">
            {dia.sessions.map((s) => (
              <li key={s.kind} className={`horario-fila${s.kind === "RACE" ? " es-carrera" : ""}`}>
                <time className="horario-hora" dateTime={s.startsAt.toISOString()}>
                  {formatMadridTime(s.startsAt)}
                </time>
                <span className="horario-nombre">{s.label}</span>
                <span className="horario-zona">{madridZoneLabel(s.startsAt)}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}

      {pendientes.length > 0 && (
        <div className="horario-dia">
          <h3 className="horario-dia-titulo">
            <span>Sin confirmar</span>
            Pendiente
          </h3>
          <ol className="horario-lista">
            {pendientes.map((s) => (
              <li key={s.kind} className="horario-fila">
                <span className="horario-hora horario-hora-pendiente">--:--</span>
                <span className="horario-nombre">{s.label}</span>
                <span className="horario-zona">Pendiente de confirmación</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
