# F1-Calendar

Portada de la temporada 2027 (F1 y MotoGP) hecha con Next.js (App Router) y TypeScript.

## Requisitos

- Node.js 20 o superior
- npm

## Ejecutar en local

```bash
npm install
npm run dev
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Sirve la compilación de producción |
| `npm run typecheck` | Comprueba los tipos |

## Estructura

- `src/app/page.tsx`: la portada.
- `src/app/globals.css`: todos los estilos, incluida la pantalla de carga.
- `src/app/layout.tsx`: fuentes, metadatos y script que decide si se muestra la pantalla de carga.
- `src/components/Header.tsx`: barra superior y menú.
- `src/components/IntroLoader.tsx`: pantalla de carga con el logo blanco.
- `public/img`: imágenes.

## Pantalla de carga

Se muestra solo la primera visita y se recuerda con `localStorage` (clave `f1calendar:intro-vista`).
No se muestra si el sistema tiene activado "reducir movimiento". Para volver a verla, borra esa clave
o abre el sitio en una ventana de incógnito.

## Calendario y circuitos

- Rondas y fechas 2027: `src/data/calendar2027.ts` (fuente: https://www.formula1.com/en/racing/2027).
- Siluetas: `src/data/trackPaths.ts`, generado con `python3 scripts/generate-tracks.py`.
  Trazados de https://github.com/bacinger/f1-circuits (licencia MIT, datos no oficiales).

## Páginas de circuito

- Cada circuito con datos en `src/data/circuitDetails.ts` tiene su página en `/circuitos/<slug>` y su tarjeta enlazada. De momento solo `bahrein`.
- Los horarios se guardan en hora local del circuito con su zona IANA y se convierten a `Europe/Madrid` (`src/lib/time.ts`). Si una sesión no tiene hora oficial, se pone `localTime: null` y se muestra como pendiente.
- Fuente de Bahréin: formula1.com/en/racing/2027/bahrain y la tabla de la FIA.
- Las siluetas grandes de los 24 circuitos ya están generadas (`src/data/trackDetailPaths.ts`, con `python3 scripts/generate-tracks.py`).
- Para activar otro circuito basta con añadir su entrada en `CIRCUIT_DETAILS`: su tarjeta se enlaza y su página se genera sola.
- Cada página tiene una presentación a pantalla completa (`CircuitHero`) y una pantalla de carga con el nombre del circuito (`PageLoader`). El logo del menú, al volver a la portada desde otra página, también muestra la pantalla de carga.
- Tests de la conversión horaria: `npm test`.
- La presentación (`CircuitScene`) es una escena que se fija al hacer scroll: las letras del nombre se desvanecen y se dibuja la silueta del circuito; después la página continúa con normalidad. Con "reducir movimiento" se ve el nombre y el mapa uno tras otro, sin animación.
- En las páginas de circuito, la cabecera añade a la derecha "‹ CALENDARIO | CIRCUITO". Al pulsar "Calendario" se vuelve al apartado de calendario de la portada con la pantalla de carga.

## Cuenta atrás a la próxima carrera

- `NextRaceWidget` (cabecera de la sección de circuitos de la portada) cuenta hacia la salida de la próxima carrera y avanza sola a lo largo de la temporada. Marca "carrera en curso" durante dos horas y al acabar el campeonato muestra "Temporada finalizada".
- Usa la hora real de salida de las 24 carreras (`raceTime` y `timeZone` en `calendar2027.ts`, fuente: tabla de la FIA). `calendar2027.test.ts` comprueba las 24 contra la hora de Londres de esa tabla.
- Si el circuito de la próxima carrera ya tiene página (`circuitDetails.ts`), el widget enlaza a ella.

## Aparición de las tarjetas

- `RevelarTarjetas` hace que las tarjetas de circuitos (salvo la primera fila) entren escalonadas al hacer scroll, una sola vez por visita (al volver a la portada desde otra página no se repite). Espera a que termine la pantalla de carga.
- Con "reducir movimiento" o sin JavaScript las tarjetas se ven siempre. El script del `<head>` en `layout.tsx` marca `data-js` en `<html>`.
- La cabecera de la sección usa la misma rejilla que las tarjetas: el widget mide exactamente una columna.

## Fondo de la sección de circuitos

- Un brillo suave arriba y un grano fino y quieto (`public/img/grano.png`), fijos a la pantalla; sin líneas ni dirección. Las páginas de circuito conservan sus líneas inclinadas (`--lineas-fondo`).
