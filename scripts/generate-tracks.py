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

URL = "https://raw.githubusercontent.com/bacinger/f1-circuits/master/f1-circuits.geojson"
OUT = "src/data/trackPaths.ts"
OUT_DETAIL = "src/data/trackDetailPaths.ts"
W, H, PAD = 120, 80, 5

# Tamaño de la silueta grande y circuitos que ya tienen página propia.
DW, DH, DPAD = 800, 480, 36
DETAIL_IDS = ["bh-2002"]

# Identificadores del repositorio de trazados para los 24 circuitos de 2027.
IDS = [
    "bh-2002", "sa-2021", "au-1953", "jp-1962", "cn-2004", "us-2022",
    "ca-1978", "mc-1929", "pt-2008", "gb-1948", "at-1969", "be-1925",
    "hu-1986", "it-1922", "es-2026", "az-2016", "tr-2005", "sg-2008",
    "us-2012", "mx-1962", "br-1940", "us-2023", "qa-2004", "ae-2009",
]


def rdp(points, eps):
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy)
    best, idx = 0.0, 0
    for i in range(1, len(points) - 1):
        px, py = points[i]
        d = (math.hypot(px - x1, py - y1) if norm == 0
             else abs(dy * px - dx * py + x2 * y1 - y2 * x1) / norm)
        if d > best:
            best, idx = d, i
    if best > eps:
        return rdp(points[: idx + 1], eps)[:-1] + rdp(points[idx:], eps)
    return [points[0], points[-1]]


def catmull_path(pts, closed, decimals=1):
    n = len(pts)

    def p(i):
        return pts[i % n] if closed else pts[max(0, min(n - 1, i))]

    f = lambda v: f"{v:.{decimals}f}"
    d = f"M{f(pts[0][0])} {f(pts[0][1])}"
    segs = n if closed else n - 1
    for i in range(segs):
        p0, p1, p2, p3 = p(i - 1), p(i), p(i + 1), p(i + 2)
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{f(c1[0])} {f(c1[1])} {f(c2[0])} {f(c2[1])} {f(p2[0])} {f(p2[1])}"
    return d + ("Z" if closed else "")


def build(coords, w=W, h=H, pad=PAD, eps=0.22, decimals=1):
    lat0 = sum(c[1] for c in coords) / len(coords)
    k = math.cos(math.radians(lat0))
    pts = [(lon * k, -lat) for lon, lat in coords]

    def bbox(ps):
        xs, ys = [q[0] for q in ps], [q[1] for q in ps]
        return min(xs), min(ys), max(xs), max(ys)

    x0, y0, x1, y1 = bbox(pts)
    # Si el circuito es "alto", se gira 90° para aprovechar el cuadro apaisado.
    if (y1 - y0) > (x1 - x0) * 1.15:
        pts = [(-y, x) for x, y in pts]
        x0, y0, x1, y1 = bbox(pts)

    diag = math.hypot(x1 - x0, y1 - y0)
    closed = math.hypot(pts[0][0] - pts[-1][0], pts[0][1] - pts[-1][1]) < diag * 0.04
    if closed:
        pts = pts[:-1]

    s = min((w - 2 * pad) / (x1 - x0), (h - 2 * pad) / (y1 - y0))
    ox = (w - (x1 - x0) * s) / 2
    oy = (h - (y1 - y0) * s) / 2
    pts = [((x - x0) * s + ox, (y - y0) * s + oy) for x, y in pts]
    pts = rdp(pts + ([pts[0]] if closed else []), eps)
    if closed:
        pts = pts[:-1]
    return catmull_path(pts, closed, decimals)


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
        d = build(by_id[cid]["geometry"]["coordinates"])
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
    for cid in DETAIL_IDS:
        d = build(by_id[cid]["geometry"]["coordinates"], DW, DH, DPAD, eps=0.9, decimals=1)
        detail.append(f'  "{cid}": "{d}",')
    detail.append("};")
    open(OUT_DETAIL, "w", encoding="utf-8").write("\n".join(detail) + "\n")
    print("escrito", OUT_DETAIL, len(DETAIL_IDS), "circuitos")


if __name__ == "__main__":
    main()
