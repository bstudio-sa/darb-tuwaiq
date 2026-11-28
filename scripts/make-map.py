"""
يولّد js/map-geo.js (حدود المملكة ومناطقها والدول المجاورة) من بيانات Natural Earth (ملكية عامة).

الاستخدام (مرة واحدة، أو عند تغيير حجم الخريطة):
  1) نزّلي الملف ne_10m_admin_1_states_provinces.geojson من
     https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
  2) python3 scripts/make-map.py path/to/ne_10m_admin_1_states_provinces.geojson

الناتج: مضلعات مبسّطة بإحداثيات شبكة البكسل (الخريطة تُرسم Pixel Art وقت التشغيل)،
ونقطة داخلية لكل منطقة (أبعد نقطة عن حدودها) لوضع علامة المرحلة.
"""
import json, math, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = sys.argv[1] if len(sys.argv) > 1 else 'ne_10m_admin_1_states_provinces.geojson'

# حدود الخريطة (خط الطول/العرض) ودقة الشبكة
LON0, LON1, LAT0, LAT1 = 27.0, 63.0, 37.5, 10.0
K = 11.0                       # بكسل لكل درجة عرض
COSL = math.cos(math.radians(24))
W = round((LON1 - LON0) * COSL * K)
H = round((LAT0 - LAT1) * K)
NEIGHBOURS = {'YEM', 'OMN', 'ARE', 'QAT', 'BHR', 'KWT', 'IRQ', 'JOR', 'ISR', 'PSE', 'EGY', 'SDN', 'ERI', 'IRN', 'SYR', 'DJI', 'ETH', 'LBN',
              'TUR', 'CYP', 'LBY', 'SOM', 'SOL', 'PAK', 'AFG', 'TKM', 'SSD', 'TCD'}


def proj(lon, lat):
    return ((lon - LON0) * COSL * K, (LAT0 - lat) * K)


def simplify(pts, tol):
    """Douglas-Peucker"""
    if len(pts) < 4:
        return pts
    def rec(a, b):
        (x1, y1), (x2, y2) = pts[a], pts[b]
        dx, dy = x2 - x1, y2 - y1
        L = math.hypot(dx, dy) or 1e-9
        best, idx = -1, -1
        for i in range(a + 1, b):
            x0, y0 = pts[i]
            if L < 1e-6:  # حلقة مغلقة: البداية = النهاية
                d = math.hypot(x0 - x1, y0 - y1)
            else:
                d = abs(dy * x0 - dx * y0 + x2 * y1 - y2 * x1) / L
            if d > best:
                best, idx = d, i
        if best > tol:
            return rec(a, idx)[:-1] + rec(idx, b)
        return [pts[a], pts[b]]
    return rec(0, len(pts) - 1)


def rings(geom):
    polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
    for poly in polys:
        yield poly[0]  # الحدود الخارجية فقط (لا توجد ثقوب مهمة على هذا المقياس)


def pack(geom, tol=0.25, min_area=0.6):
    out = []
    for ring in rings(geom):
        pts = [proj(lon, lat) for lon, lat in ring]
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        if max(xs) < -5 or min(xs) > W + 5 or max(ys) < -5 or min(ys) > H + 5:
            continue
        pts = simplify(pts, tol)
        area = 0.5 * abs(sum(pts[i][0] * pts[i - 1][1] - pts[i - 1][0] * pts[i][1] for i in range(len(pts))))
        if area < min_area or len(pts) < 3:
            continue
        flat = []
        for x, y in pts:
            flat += [round(x, 1), round(y, 1)]
        out.append(flat)
    return out


def inside(x, y, poly):
    n = len(poly) // 2; c = False; j = n - 1
    for i in range(n):
        xi, yi, xj, yj = poly[2 * i], poly[2 * i + 1], poly[2 * j], poly[2 * j + 1]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            c = not c
        j = i
    return c


def seg_dist(px, py, poly):
    best = 1e9; n = len(poly) // 2
    for i in range(n):
        x1, y1 = poly[2 * i], poly[2 * i + 1]
        x2, y2 = poly[2 * ((i + 1) % n)], poly[2 * ((i + 1) % n) + 1]
        dx, dy = x2 - x1, y2 - y1
        t = max(0, min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy or 1e-9)))
        best = min(best, math.hypot(px - x1 - t * dx, py - y1 - t * dy))
    return best


def pole(polys):
    """أبعد نقطة داخل أكبر مضلع عن حدوده (مكان مريح للعلامة)"""
    big = max(polys, key=lambda p: len(p))
    xs, ys = big[0::2], big[1::2]
    best, bp = -1, (sum(xs) / len(xs), sum(ys) / len(ys))
    step = 0.5
    y = min(ys)
    while y <= max(ys):
        x = min(xs)
        while x <= max(xs):
            if inside(x, y, big):
                d = seg_dist(x, y, big)
                if d > best:
                    best, bp = d, (x, y)
            x += step
        y += step
    return [round(bp[0], 1), round(bp[1], 1)]


data = json.load(open(SRC, encoding='utf-8'))
regions, countries = {}, {}
for f in data['features']:
    p = f['properties']; a3 = p.get('adm0_a3')
    if a3 == 'SAU':
        code = p['iso_3166_2']
        polys = pack(f['geometry'])
        regions[code] = {'name': p.get('name_ar'), 'polys': polys, 'pin': pole(polys)}
    elif a3 in NEIGHBOURS:
        polys = pack(f['geometry'], tol=0.35, min_area=1.0)
        if polys:
            countries.setdefault(a3, []).extend(polys)

out = {'w': W, 'h': H, 'k': K, 'lon0': LON0, 'lat0': LAT0, 'cos': round(COSL, 6),
       'source': 'Natural Earth 1:10m admin-1 (public domain)', 'regions': regions, 'countries': countries}
js = ('/* مولَّد بواسطة scripts/make-map.py من بيانات Natural Earth (ملكية عامة). لا تعدّليه يدويًا. */\n'
      'window.SA = window.SA || {};\nSA.MapGeo = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
(ROOT / 'js' / 'map-geo.js').write_text(js, encoding='utf-8')
print(f'map {W}x{H}, regions {len(regions)}, neighbours {len(countries)}, {len(js) // 1024} KB')
for c, r in sorted(regions.items()):
    print(c, r['name'], r['pin'])
