#!/usr/bin/env python3
"""
Genera las siluetas SVG de los circuitos:
  - src/data/trackPaths.ts        (siluetas pequeñas de las tarjetas, 24 circuitos)
  - src/data/trackDetailPaths.ts  (siluetas grandes de las páginas de circuito)

Fuente de los trazados: https://github.com/bacinger/f1-circuits (licencia MIT,
datos no oficiales). Descarga el GeoJSON, lo proyecta, lo simplifica y lo
suaviza para que quepa en un cuadro de 120x80.

Uso:
    python3 scripts/generate-tracks.py
"""
import json
import math
import urllib.request

import numpy as np

URL = "https://raw.githubusercontent.com/bacinger/f1-circuits/master/f1-circuits.geojson"
OUT = "src/data/trackPaths.ts"
OUT_DETAIL = "src/data/trackDetailPaths.ts"
W, H, PAD = 120, 80, 5

# Tamaño de la silueta grande (se genera para los 24 circuitos).
DW, DH, DPAD = 800, 480, 36

# Identificadores del repositorio de trazados para los 24 circuitos de 2027.
IDS = [
    "bh-2002", "sa-2021", "au-1953", "jp-1962", "cn-2004", "us-2022",
    "ca-1978", "mc-1929", "pt-2008", "gb-1948", "at-1969", "be-1925",
    "hu-1986", "it-1922", "es-2026", "az-2016", "tr-2005", "sg-2008",
    "us-2012", "mx-1962", "br-1940", "us-2023", "qa-2004", "ae-2009",
]


def project(coords):
    """Longitud/latitud -> plano (x, y) con el norte arriba."""
    lat0 = sum(c[1] for c in coords) / len(coords)
    k = math.cos(math.radians(lat0))
    return np.array([(lon * k, -lat) for lon, lat in coords], dtype=float)


def resample(pts, step, closed):
    """Vuelve a muestrear el trazado con puntos a distancia uniforme."""
    seg = np.hypot(*np.diff(pts, axis=0).T)
    keep = np.concatenate([[True], seg > 1e-9])
    pts = pts[keep]
    if closed:
        pts = np.vstack([pts, pts[:1]])
    seg = np.hypot(*np.diff(pts, axis=0).T)
    dist = np.concatenate([[0], np.cumsum(seg)])
    total = dist[-1]
    n = max(8, int(round(total / step)))
    t = np.linspace(0, total, n, endpoint=not closed)
    return np.column_stack([np.interp(t, dist, pts[:, 0]), np.interp(t, dist, pts[:, 1])])


def smooth(pts, sigma_samples, closed):
    """Suavizado gaussiano: redondea las esquinas picudas del trazado."""
    radius = max(1, int(3 * sigma_samples))
    x = np.arange(-radius, radius + 1)
    kernel = np.exp(-(x**2) / (2 * sigma_samples**2))
    kernel /= kernel.sum()
    mode = "wrap" if closed else "nearest"
    out = np.empty_like(pts)
    for axis in (0, 1):
        col = pts[:, axis]
        padded = np.concatenate([col[-radius:], col, col[:radius]]) if closed else np.concatenate(
            [np.full(radius, col[0]), col, np.full(radius, col[-1])]
        )
        out[:, axis] = np.convolve(padded, kernel, mode="valid")
    return out


def catmull_path(pts, closed, decimals=1):
    n = len(pts)

    def p(i):
        return pts[i % n] if closed else pts[max(0, min(n - 1, i))]

    f = lambda v: f"{v:.{decimals}f}"
    d = f"M{f(pts[0][0])} {f(pts[0][1])}"
    segs = n if closed else n - 1
    for i in range(segs):
        p0, p1, p2, p3 = p(i - 1), p(i), p(i + 1), p(i + 2)
        c1 = p1 + (p2 - p0) / 6
        c2 = p2 - (p3 - p1) / 6
        d += f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}"
    return d + ("Z" if closed else "")


def build(coords, w=W, h=H, pad=PAD, decimals=1, final_step=0.0125):
    pts = project(coords)

    def bbox(ps):
        return ps[:, 0].min(), ps[:, 1].min(), ps[:, 0].max(), ps[:, 1].max()

    x0, y0, x1, y1 = bbox(pts)
    # Si el circuito es "alto", se gira 90° para aprovechar el cuadro apaisado.
    if (y1 - y0) > (x1 - x0) * 1.15:
        pts = np.column_stack([-pts[:, 1], pts[:, 0]])
        x0, y0, x1, y1 = bbox(pts)

    diag = math.hypot(x1 - x0, y1 - y0)
    closed = math.hypot(*(pts[0] - pts[-1])) < diag * 0.04
    if closed:
        pts = pts[:-1]

    s = min((w - 2 * pad) / (x1 - x0), (h - 2 * pad) / (y1 - y0))
    ox = (w - (x1 - x0) * s) / 2
    oy = (h - (y1 - y0) * s) / 2
    pts = (pts - [x0, y0]) * s + [ox, oy]

    # Se muestrea a distancia uniforme, se suaviza y se dibuja con curvas.
    fine = resample(pts, step=w * 0.004, closed=closed)
    fine = smooth(fine, sigma_samples=2.2, closed=closed)
    final = resample(fine, step=w * final_step, closed=closed)
    return catmull_path(final, closed, decimals)


def main():
    data = json.load(urllib.request.urlopen(URL))
    by_id = {f["properties"]["id"]: f for f in data["features"]}
    lines = [
        "// Archivo generado por scripts/generate-tracks.py. No editar a mano.",
        "// Trazados: https://github.com/bacinger/f1-circuits (MIT, datos no oficiales).",
        "",
        'export const TRACK_VIEWBOX = "0 0 120 80";',
        "",
        "export const TRACK_PATHS: Record<string, string> = {",
    ]
    for cid in IDS:
        d = build(by_id[cid]["geometry"]["coordinates"], final_step=0.03)
        lines.append(f'  "{cid}": "{d}",')
    lines.append("};")
    open(OUT, "w", encoding="utf-8").write("\n".join(lines) + "\n")
    print("escrito", OUT, len(IDS), "circuitos")

    detail = [
        "// Archivo generado por scripts/generate-tracks.py. No editar a mano.",
        "// Trazados: https://github.com/bacinger/f1-circuits (MIT, datos no oficiales).",
        "",
        f'export const TRACK_DETAIL_VIEWBOX = "0 0 {DW} {DH}";',
        "",
        "export const TRACK_DETAIL_PATHS: Record<string, string> = {",
    ]
    for cid in IDS:
        d = build(by_id[cid]["geometry"]["coordinates"], DW, DH, DPAD)
        detail.append(f'  "{cid}": "{d}",')
    detail.append("};")
    open(OUT_DETAIL, "w", encoding="utf-8").write("\n".join(detail) + "\n")
    print("escrito", OUT_DETAIL, len(IDS), "circuitos")


if __name__ == "__main__":
    main()
