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

Abre http://localhost:3000.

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
