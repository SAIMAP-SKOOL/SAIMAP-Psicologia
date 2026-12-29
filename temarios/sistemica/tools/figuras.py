"""Figuras propias del temario de Psicoterapias Sistémica y de Pareja. python tools/figuras.py → img/*"""
import os, sys, numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch, Circle, Rectangle

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'img')
P, A, G, Y, V, T, INK, MUTE = '#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8', '#3E8E9B', '#26323A', '#8A949B'
SOFT = '#F3F0EA'
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 10, 'axes.edgecolor': MUTE, 'axes.labelcolor': INK,
                     'xtick.color': MUTE, 'ytick.color': MUTE, 'axes.titlesize': 10.5, 'axes.titlecolor': INK})
ONLY = set(sys.argv[1:])


def want(n): return not ONLY or n in ONLY
def clean(ax):
    for sp in ('top', 'right'): ax.spines[sp].set_visible(False)
def save(fig, name):
    fig.tight_layout(); fig.savefig(f'{OUT}/{name}', dpi=200); plt.close(fig)
    from PIL import Image, ImageChops
    im = Image.open(f'{OUT}/{name}').convert('RGB'); bg = Image.new('RGB', im.size, 'white'); bb = ImageChops.difference(im, bg).getbbox()
    if bb: im.crop((max(bb[0] - 30, 0), max(bb[1] - 30, 0), min(bb[2] + 30, im.width), min(bb[3] + 30, im.height))).save(f'{OUT}/{name}')
    print('ok', name)
def canvas(w, h, xl, yl):
    fig, ax = plt.subplots(figsize=(w, h)); ax.set_xlim(0, xl); ax.set_ylim(0, yl); ax.axis('off'); return fig, ax
def box(ax, x, y, w, h, t, c, fs=9, tc='white', bold=True, ec='none', r=0.12):
    ax.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h, boxstyle=f'round,pad=0.02,rounding_size={r}', fc=c, ec=ec, lw=1.2))
    ax.text(x, y, t, ha='center', va='center', color=tc, fontsize=fs, weight='bold' if bold else 'normal', linespacing=1.25)
def arr(ax, a, b, c=INK, ls='-', rad=0, lw=1.4, ms=12):
    ax.add_patch(FancyArrowPatch(a, b, arrowstyle='-|>', mutation_scale=ms, color=c, lw=lw, ls=ls, connectionstyle=f'arc3,rad={rad}', shrinkA=2, shrinkB=2))
def pct(v): return f'{v:.1f}'.replace('.', ',').replace(',0', '') + ' %'


def note(ax, t='Esquema ilustrativo, no datos', y=-.24):
    ax.text(0, y, t, transform=ax.transAxes, fontsize=7.4, color=MUTE)



os.makedirs(OUT, exist_ok=True)

def txt(ax, x, y, t, fs=8.4, c=INK, **k):
    k.setdefault('ha', 'center'); k.setdefault('va', 'center'); ax.text(x, y, t, fontsize=fs, color=c, **k)
from matplotlib.ticker import FuncFormatter
def comma(axis): axis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:.1f}'.replace('.', ',').replace('-', '−')))
def dec(v, d=2): return f'{v:.{d}f}'.replace('.', ',')

def table(name, head, rows, widths, colors, w=8.0, rh=.62, fs=7.6, hfs=8.4):
    n = len(rows); tot = sum(widths)
    fig, ax = canvas(w, (n + 1.3) * rh * 1.05 + .3, tot, n + 1.3)
    x0 = 0
    for j, h in enumerate(head):
        box(ax, x0 + widths[j] / 2, n + .65, widths[j] - .12, .8, h, colors[j], hfs); x0 += widths[j]
    for i, r in enumerate(rows):
        y = n - .5 - i
        if i % 2 == 0: ax.add_patch(Rectangle((0, y - .5), tot, 1, color=SOFT, zorder=0))
        x0 = 0
        for j, c in enumerate(r):
            txt(ax, x0 + widths[j] / 2, y, c, fs, INK, weight='bold' if j == 0 else 'normal'); x0 += widths[j]
    save(fig, name)


os.makedirs(OUT, exist_ok=True)

def man(ax, x, y, s=.5, c=P, t='', fs=9, ip=False, dead=False, fc='white', lw=1.6):
    ax.add_patch(Rectangle((x - s / 2, y - s / 2), s, s, fc=fc, ec=c, lw=lw, zorder=3))
    if ip: ax.add_patch(Rectangle((x - s * .66, y - s * .66), s * 1.32, s * 1.32, fc='none', ec=c, lw=lw, zorder=3))
    if dead: ax.plot([x - s / 2, x + s / 2], [y - s / 2, y + s / 2], c=c, lw=1.2, zorder=4); ax.plot([x - s / 2, x + s / 2], [y + s / 2, y - s / 2], c=c, lw=1.2, zorder=4)
    if t: ax.text(x, y, t, ha='center', va='center', fontsize=fs, color=INK, zorder=5)
def wom(ax, x, y, s=.5, c=A, t='', fs=9, ip=False, dead=False, fc='white', lw=1.6):
    ax.add_patch(Circle((x, y), s / 2, fc=fc, ec=c, lw=lw, zorder=3))
    if ip: ax.add_patch(Circle((x, y), s * .68, fc='none', ec=c, lw=lw, zorder=3))
    if dead: k = s * .35; ax.plot([x - k, x + k], [y - k, y + k], c=c, lw=1.2, zorder=4); ax.plot([x - k, x + k], [y + k, y - k], c=c, lw=1.2, zorder=4)
    if t: ax.text(x, y, t, ha='center', va='center', fontsize=fs, color=INK, zorder=5)
def ln(ax, xs, ys, c=INK, lw=1.4, ls='-', z=1): ax.plot(xs, ys, c=c, lw=lw, ls=ls, zorder=z, solid_capstyle='round')
def rel(ax, a, b, kind, c=INK):
    a, b = np.array(a, float), np.array(b, float); d = b - a; n = np.array([-d[1], d[0]]) / np.hypot(*d)
    def l(o, **k): q = n * o; ln(ax, [a[0] + q[0], b[0] + q[0]], [a[1] + q[1], b[1] + q[1]], c, z=2, **k)
    if kind == 'cercana': l(.045); l(-.045)
    elif kind == 'fusionada': l(.08); l(0); l(-.08)
    elif kind == 'distante': l(0, ls=':', lw=2)
    elif kind == 'ruptura':
        for t0, t1 in ((0, .44), (.56, 1)): p, q = a + d * t0, a + d * t1; ln(ax, [p[0], q[0]], [p[1], q[1]], c)
        for t in (.44, .56): p = a + d * t; ln(ax, [p[0] - n[0] * .13, p[0] + n[0] * .13], [p[1] - n[1] * .13, p[1] + n[1] * .13], c, 1.8)
    elif kind == 'conflictiva':
        k = max(int(np.hypot(*d) / .13), 6); pts = [a] + [a + d * (i / k) + n * (.08 if i % 2 else -.08) for i in range(1, k)] + [b]
        ln(ax, [p[0] for p in pts], [p[1] for p in pts], c, 1.5)
def person(ax, x, y, c, s=1, face=None):
    ax.add_patch(Circle((x, y + .42 * s), .15 * s, fc=c, ec='none', zorder=3))
    ax.add_patch(FancyBboxPatch((x - .15 * s, y - .28 * s), .3 * s, .5 * s, boxstyle=f'round,pad=0.02,rounding_size={.1 * s}', fc=c, ec='none', zorder=3))
    if face: ax.add_patch(FancyArrowPatch((x + face[0] * .24 * s, y + .42 * s + face[1] * .1), (x + face[0] * .48 * s, y + .42 * s + face[1] * .3), arrowstyle='-|>', mutation_scale=8, color=c, lw=1.4, zorder=3))
def panel(ax, x, y, w, h, c=SOFT): ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0.02,rounding_size=.12', fc=c, ec='none', zorder=0))

# ---------- Unidad 1
if want('retro'):
    fig, ax = canvas(8, 3.5, 10, 4.5)
    for x0, c, tt, n in ((0, P, 'Negativa: corrige', ['Baja la\ntemperatura', 'Se enciende\nla calefacción', 'La casa se\ncalienta', 'Se apaga la\ncalefacción']), (5.2, A, 'Positiva: amplifica', ['Un grito', 'Un grito\nmás fuerte', 'Más enfado', 'Se alza más\nla voz'])):
        panel(ax, x0, .1, 4.8, 4.2); txt(ax, x0 + 2.4, 4.0, tt, 11, c, weight='bold')
        pts = [(x0 + 2.4, 3.25), (x0 + 4.0, 2.1), (x0 + 2.4, .95), (x0 + .85, 2.1)]
        for p, t in zip(pts, n): box(ax, *p, 1.45, .72, t, c, 8)
        for i, (a, b) in enumerate((((.8, 0), (.1, .42)), ((-.1, -.42), (.8, 0)), ((-.8, 0), (-.1, -.42)), ((.1, .42), (-.8, 0)))):
            p, q = pts[i], pts[(i + 1) % 4]; arr(ax, (p[0] + a[0], p[1] + a[1]), (q[0] + b[0], q[1] + b[1]), c, rad=-.25)
        txt(ax, x0 + 2.4, 2.1, 'vuelve al\npunto de partida' if c == P else 'cada vuelta,\nmás intensa', 8.4, INK, style='italic')
    save(fig, 'retroalimentacion.png')
if want('dilema'):
    fig, ax = canvas(5.8, 4, 7.7, 5.2)
    txt(ax, 4.75, 4.95, 'Detenido B', 11, A, weight='bold'); txt(ax, .35, 2.1, 'Detenido A', 11, P, weight='bold', rotation=90)
    for j, t in enumerate(('calla', 'delata')): txt(ax, 3.3 + j * 2.9, 4.45, t, 10, A); txt(ax, 1.15, 3.1 - j * 2, t, 10, P)
    for i, j, a, b in ((0, 0, 1, 1), (0, 1, 5, 0), (1, 0, 0, 5), (1, 1, 3, 3)):
        x, y = 3.3 + j * 2.9, 3.1 - i * 2; panel(ax, x - 1.35, y - .9, 2.7, 1.8, '#E3F0E8' if i == j == 0 else SOFT)
        txt(ax, x, y + .35, f'A: {a} año' + ('s' if a != 1 else ''), 10.5, P, weight='bold'); txt(ax, x, y - .3, f'B: {b} año' + ('s' if b != 1 else ''), 10.5, A, weight='bold')
    save(fig, 'dilema-prisionero.png')
if want('linea'):
    ev = [(1952, 'Proyecto\nBateson'), (1956, 'Doble\nvínculo'), ('1958-59', 'MRI'), (1962, 'Family\nProcess'), (1967, 'Teoría de la\ncomunicación\nhumana'), (1974, 'Minuchin:\nescuela\nestructural'), (1975, 'Milán: Paradoja\ny contraparadoja'), (1985, 'De Shazer:\nsoluciones'), (1990, 'White y Epston:\nnarrativa'), (2010, 'Cochrane:\nesquizofrenia'), (2026, 'Ensayo\nODDESSI')]
    fig, ax = canvas(8.4, 3.3, 11.4, 4.4); ln(ax, [.2, 11.2], [2.2, 2.2], MUTE, 3)
    for i, (y, t) in enumerate(ev):
        x = .65 + i * 1.01; c = [P, A, G][0 if i < 5 else 1 if i < 9 else 2]; up = i % 2 == 0
        ax.add_patch(Circle((x, 2.2), .1, fc=c, ec='white', zorder=4)); ln(ax, [x, x], [2.2, 2.75 if up else 1.65], c, 1.3)
        txt(ax, x, 2.93 if up else 1.47, str(y), 9.6, c, weight='bold'); txt(ax, x, 3.13 if up else 1.27, t, 7.8, INK, va='bottom' if up else 'top')
    for x, c, t in ((2.2, P, 'Ideas'), (5.6, A, 'Escuelas'), (9.1, G, 'Ensayos y revisiones')): ax.add_patch(Circle((x - .2, .1), .09, fc=c)); txt(ax, x, .1, t, 8.6, INK, ha='left')
    save(fig, 'linea-historia-familiar.png')
# ---------- Unidad 2
if want('niveles'):
    fig, ax = canvas(5.6, 5, 8, 7)
    for w, h, y, c in ((7.8, 6.8, 3.5, '#E6EEF4'), (6.0, 4.6, 2.75, '#F6E3DE')):
        from matplotlib.patches import Ellipse
        ax.add_patch(Ellipse((4, y), w, h, fc=c, ec='none'))
    txt(ax, 4, 6.25, 'Entorno: barrio, escuela,\nsalud, cultura', 10, P, weight='bold'); txt(ax, 4, 4.45, 'Familia', 11.5, A, weight='bold')
    for x, y, t, s in ((2.55, 3.15, 'Conyugal', 'la pareja'), (5.45, 3.15, 'Parental', 'cuidar y\nponer normas'), (4, 1.55, 'Fraterno', 'los hermanos')):
        ax.add_patch(Circle((x, y), .95, fc=G, ec='white', lw=2)); txt(ax, x, y + .22, t, 9.6, 'white', weight='bold'); txt(ax, x, y - .3, s, 7.8, 'white')
    save(fig, 'niveles-sistema.png')
if want('equi'):
    fig, ax = canvas(8, 3.1, 11, 4.1)
    txt(ax, 2.6, 3.9, 'Equifinalidad', 11, P, weight='bold'); txt(ax, 8.4, 3.9, 'Multifinalidad', 11, A, weight='bold')
    for i, t in enumerate(('Acoso escolar', 'Depresión', 'Cuidar de un\npadre enfermo')): y = 3.05 - i * 1.1; box(ax, 1.05, y, 1.9, .75, t, SOFT, 8.6, INK); arr(ax, (2.05, y), (3.2, 1.95 + (1 - i) * .2), P)
    box(ax, 4.15, 1.95, 1.8, 1.0, 'Deja de ir\na clase', P, 9.6)
    box(ax, 6.75, 1.95, 1.8, 1.0, 'El mismo\ndivorcio', A, 9.6)
    for i, t in enumerate(('Se refugia en\nlos estudios', 'Se enfada\ncon todos', 'Apenas\ncambia')): y = 3.05 - i * 1.1; box(ax, 9.9, y, 1.9, .75, t, SOFT, 8.6, INK); arr(ax, (7.7, 1.95 + (1 - i) * .2), (8.9, y), A)
    ln(ax, [5.45, 5.45], [.4, 3.7], MUTE, 1, '--')
    save(fig, 'equifinalidad-multifinalidad.png')
# ---------- Unidad 3
if want('axiomas'):
    d = [('1', 'No es posible\nno comunicar', 'Callar en la mesa\ntambién se interpreta', P), ('2', 'Contenido\ny relación', '«¿Has cerrado la puerta?»:\npregunta o reproche', A), ('3', 'Puntuación de\nla secuencia', '«Me callo porque\nme riñes»', G), ('4', 'Digital\ny analógica', 'La palabra «gato»\ny el tono de voz', V), ('5', 'Simétrica o\ncomplementaria', 'Dos amigas; quien\nenseña y quien aprende', T)]
    fig, ax = canvas(8.4, 2.7, 12.5, 3.9)
    for i, (n, t, e, c) in enumerate(d):
        x = 1.25 + i * 2.5; panel(ax, x - 1.15, .1, 2.3, 3.6); ax.add_patch(Circle((x, 3.15), .33, fc=c)); txt(ax, x, 3.14, n, 12, 'white', weight='bold')
        txt(ax, x, 2.25, t, 8.8, c, weight='bold'); txt(ax, x, 1.0, e, 7.1)
    save(fig, 'cinco-axiomas.png')
if want('puntuacion'):
    fig, ax = canvas(6.2, 3.5, 9, 5)
    ts = ['él riñe', 'ella calla', 'él riñe', 'ella calla', 'él riñe', 'ella calla']; xs = [.9 + i * 1.44 for i in range(6)]
    for i, (x, t) in enumerate(zip(xs, ts)):
        y = 3.05 if i % 2 == 0 else 1.95; box(ax, x, y, 1.2, .55, t, A if i % 2 == 0 else P, 8.8)
        if i < 5: y2 = 1.95 if i % 2 == 0 else 3.05; arr(ax, (x + .15, y + (-.3 if i % 2 == 0 else .3)), (xs[i + 1] - .15, y2 + (.3 if i % 2 == 0 else -.3)), MUTE)
    def br(a, b, y, c, up):
        k = -.18 if up else .18; ln(ax, [a, a, b, b], [y + k, y, y, y + k], c, 2)
    for i in (0, 2, 4): br(xs[i] - .5, xs[i + 1] + .5, 3.75, P, True)
    for i in (1, 3): br(xs[i] - .5, xs[i + 1] + .5, 1.25, A, False)
    txt(ax, 4.5, 4.3, 'Clara: «me callo porque me riñe»', 10, P, weight='bold'); txt(ax, 4.5, .75, 'Ernesto: «riño porque se calla»', 10, A, weight='bold')
    save(fig, 'puntuacion-secuencia.png')
# ---------- Unidad 4
if want('lineal'):
    fig, ax = canvas(6, 4.4, 9, 6.6)
    txt(ax, 4.5, 6.35, 'Explicación lineal', 10.5, MUTE, weight='bold')
    for y, who, a, b, c in ((5.6, 'Según Inés', 'Él no cuenta nada', 'Yo pregunto', A), (4.6, 'Según Marcos', 'Ella me agobia', 'Yo me cierro', P)):
        txt(ax, .85, y, who, 8.6, c, weight='bold'); box(ax, 3.4, y, 2.7, .62, a, c, 9); arr(ax, (4.85, y), (6.05, y), c); box(ax, 7.35, y, 2.4, .62, b, c, 9)
    ln(ax, [.2, 8.8], [3.95, 3.95], MUTE, 1, '--'); txt(ax, 4.5, 3.6, 'Explicación circular', 10.5, MUTE, weight='bold')
    box(ax, 2.0, 1.7, 2.5, .95, 'Inés pregunta\ncada vez más', A, 9.4); box(ax, 7.0, 1.7, 2.5, .95, 'Marcos contesta\ncada vez menos', P, 9.4)
    arr(ax, (2.4, 2.25), (6.6, 2.25), INK, rad=-.3, lw=1.8); arr(ax, (6.6, 1.15), (2.4, 1.15), INK, rad=-.3, lw=1.8)
    save(fig, 'lineal-circular.png')
# ---------- Unidad 5
if want('doble'):
    d = [('1', 'Dos o más\npersonas', 'con una relación\nimportante'), ('2', 'Experiencia\nrepetida', 'no un trauma\naislado'), ('3', 'Mandato primario\nnegativo', '«No hagas esto,\no te castigaré»'), ('4', 'Mandato\nsecundario', 'lo contradice en otro\nnivel: gesto o tono'), ('5', 'No se puede\nescapar', 'ni comentar lo\nque ocurre'), ('6', 'Aprendizaje', 'basta una parte\npara revivirlo')]
    fig, ax = canvas(8, 3.9, 9.6, 5)
    for i, (n, t, e) in enumerate(d):
        x, y = 1.6 + (i % 3) * 3.2, 3.8 - (i // 3) * 2.5; hot = n == '5'
        ax.add_patch(FancyBboxPatch((x - 1.4, y - 1.02), 2.8, 2.04, boxstyle='round,pad=0.02,rounding_size=.12', fc=A if hot else SOFT, ec='none'))
        c = 'white' if hot else P; txt(ax, x - 1.08, y + .62, n, 15, c, weight='bold'); txt(ax, x + .15, y + .42, t, 10, c, weight='bold'); txt(ax, x, y - .5, e, 8.8, 'white' if hot else INK)
    save(fig, 'doble-vinculo.png')
if want('emocion'):
    fig, ax = plt.subplots(figsize=(6.2, 3.1)); clean(ax)
    l = ['Calidez', 'Comentarios críticos', 'EE alta, más de 12 meses', 'EE alta, hasta 12 meses']; v = [.35, 2.22, 2.13, 4.87]
    b = ax.barh(range(4), [x - 1 for x in v], left=1, color=[G, A, A, A], height=.55); ax.axvline(1, c=INK, lw=1.2)
    for i, x in enumerate(v): ax.text(x + .1 if x > 1 else 1.1, i, dec(x), va='center', ha='left', weight='bold', color=INK)
    ax.set_yticks(range(4)); ax.set_yticklabels(l, color=INK, fontsize=9.4); ax.set_xlim(-.1, 5.6); ax.set_xticks([0, 1, 2, 3, 4, 5]); ax.set_xlabel('Razón de probabilidades (OR) de recaída', fontsize=9)
    save(fig, 'emocion-expresada.png')
# ---------- Unidad 6
if want('ciclo'):
    fig, ax = canvas(8.4, 3.7, 12.6, 5.4)
    st = ['Joven\nadulto', 'Formar\npareja', 'Hijos\npequeños', 'Hijos\nadolescentes', 'Salida de\nlos hijos', 'Madurez\ny vejez']
    xs = [1.1 + i * 2.08 for i in range(6)]
    for i, (x, t) in enumerate(zip(xs, st)):
        box(ax, x, 2.7, 1.62, .95, t, P, 8.8)
        if i < 5: arr(ax, (x + .84, 2.7), (xs[i + 1] - .84, 2.7), P)
    for x, y, t, a in ((3.2, 4.7, 'Criar en solitario', (1.1, 3.2)), (6.3, 4.7, 'Vivir sin hijos', (3.2, 3.2)), (9.6, 4.7, 'Adoptar o acoger', (3.6, 3.2)), (5.3, .65, 'Separarse', (5.26, 2.2)), (9.0, .65, 'Reconstituir una familia', None)):
        w = 2.9 if 'Recons' in t else 2.4; box(ax, x, y, w, .62, t, G if y > 3 else A, 8.8)
        if a: arr(ax, a, (x - .7 if y > 3 else x, y + (-.33 if y > 3 else .33)), G if y > 3 else A, '--')
    arr(ax, (6.55, .65), (7.5, .65), A, '--')
    save(fig, 'ciclo-vital.png')
if want('circumplejo'):
    fig, ax = canvas(5.6, 5, 10, 9); 
    ax.add_patch(Rectangle((1.6, 1.2), 7, 7, fc='#F6E3DE', ec='none')); ax.add_patch(Circle((5.1, 4.7), 2.75, fc='#FBF1DA', ec='none')); ax.add_patch(Circle((5.1, 4.7), 1.55, fc=G, ec='none'))
    ln(ax, [1.6, 8.6], [4.7, 4.7], 'white', 2); ln(ax, [5.1, 5.1], [1.2, 8.2], 'white', 2)
    ax.text(5.1, 4.7, 'Zona\nequilibrada', ha='center', va='center', color='white', fontsize=10.5, weight='bold', bbox=dict(fc=G, ec='none', pad=2), zorder=4)
    for x, y, t, r in ((1.25, 4.7, 'Desligada', 90), (8.95, 4.7, 'Aglutinada', 90), (5.1, 8.45, 'Caótica', 0), (5.1, .95, 'Rígida', 0)): txt(ax, x, y, t, 10.5, A, weight='bold', rotation=r)
    txt(ax, 5.1, .3, 'Cohesión: de desligada a aglutinada', 9.6, P, weight='bold'); txt(ax, .45, 4.7, 'Flexibilidad: de rígida a caótica', 9.6, P, weight='bold', rotation=90)
    for x, y in ((2.5, 7.6), (7.7, 7.6), (2.5, 1.75), (7.7, 1.75)): txt(ax, x, y, 'extremo', 8.6, A, style='italic')
    save(fig, 'circumplejo.png')
# ---------- Unidad 7
if want('simbolos'):
    fig, ax = canvas(8.2, 4.5, 12, 6.6)
    for x, w, t, c in ((0, 3.7, 'Personas', P), (4.0, 3.7, 'Uniones e hijos', G), (8.0, 4.0, 'Relaciones', A)): panel(ax, x, .05, w, 6.4); txt(ax, x + w / 2, 6.1, t, 11, c, weight='bold')
    man(ax, .8, 5.2, .6, INK, '42'); wom(ax, .8, 4.1, .6, INK, '40'); man(ax, .8, 2.9, .5, INK, '15', 8, ip=True); wom(ax, 2.35, 2.9, .5, INK, '15', 8, ip=True); man(ax, .8, 1.45, .6, INK, dead=True); wom(ax, 2.35, 1.45, .6, INK, dead=True)
    txt(ax, 1.4, 5.2, 'Hombre y edad', 9, ha='left'); txt(ax, 1.4, 4.1, 'Mujer y edad', 9, ha='left'); txt(ax, 1.6, 2.22, 'Paciente identificado', 8.6); txt(ax, 1.6, .85, 'Fallecimiento', 8.6)
    for y, t, k in ((5.2, 'Pareja', 0), (4.3, 'Separación', 1), (3.4, 'Divorcio', 2)):
        man(ax, 4.5, y, .42, INK); wom(ax, 6.0, y, .42, INK); ln(ax, [4.71, 5.79], [y, y])
        for j in range(k): ln(ax, [5.15 + j * .16, 5.3 + j * .16], [y - .18, y + .18], INK, 1.8)
        txt(ax, 6.35, y, t, 8.6, ha='left')
    ln(ax, [4.7, 5.8], [2.5, 2.5]); man(ax, 4.5, 2.5, .42, INK); wom(ax, 6.0, 2.5, .42, INK)
    ln(ax, [5.25, 5.25], [2.5, 2.0]); ln(ax, [4.65, 5.85], [2.0, 2.0])
    for x, a, f in ((4.65, '12', wom), (5.25, '9', man), (5.85, '4', wom)): ln(ax, [x, x], [2.0, 1.75]); f(ax, x, 1.55, .4, INK, a, 7.6)
    txt(ax, 6.35, 1.75, 'Hijos, de\nmayor a\nmenor', 8.2, ha='left')
    ax.add_patch(FancyBboxPatch((4.4, .42), .95, .42, boxstyle='round,pad=0.02,rounding_size=.15', fc='none', ec=INK, ls='--', lw=1.3)); txt(ax, 5.6, .63, 'Conviven', 8.6, ha='left')
    for i, (k, t) in enumerate((('cercana', 'Cercana'), ('fusionada', 'Muy fusionada'), ('conflictiva', 'Conflictiva'), ('distante', 'Distante'), ('ruptura', 'Ruptura'))): y = 5.2 - i * .95; rel(ax, (8.35, y), (9.75, y), k, INK); txt(ax, 10.0, y, t, 9, ha='left')
    save(fig, 'genograma-simbolos.png')
if want('genejemplo'):
    fig, axs = plt.subplots(1, 3, figsize=(8.6, 3.9))
    for k, ax in enumerate(axs):
        ax.set_xlim(0, 5); ax.set_ylim(0, 6); ax.axis('off'); panel(ax, .03, .03, 4.94, 5.9)
        txt(ax, 2.5, 5.6, ['1. Estructura', '2. Información', '3. Relaciones'][k], 10.5, [P, G, A][k], weight='bold')
        g = INK if k < 2 else MUTE
        man(ax, 1.3, 4.4, .56, g, '78'); wom(ax, 3.1, 4.4, .56, g, '74'); ln(ax, [1.58, 2.82], [4.4, 4.4], g); ln(ax, [2.2, 2.2], [4.4, 2.95], g)
        man(ax, 2.2, 2.67, .56, g, '48'); wom(ax, 3.9, 2.67, .56, g, '46'); ln(ax, [2.48, 3.62], [2.67, 2.67], g); ln(ax, [3.05, 3.05], [2.67, 1.95], g); ln(ax, [2.4, 3.7], [1.95, 1.95], g)
        ln(ax, [2.4, 2.4], [1.95, 1.45], g); ln(ax, [3.7, 3.7], [1.95, 1.45], g)
        wom(ax, 2.4, 1.05, .52, g, '15', ip=True); man(ax, 3.7, 1.15, .52, g, '10')
        if k < 2: txt(ax, 2.4, .42, 'Vera', 8.6, weight='bold')
        if k == 1:
            for x, y, t in ((1.3, 3.72, 'ingresado\nen marzo'), (3.7, 3.72, 'vive en el\nmismo barrio'), (1.02, 2.67, 'problemas\ncon el alcohol'), (3.95, 2.1, 'enfermera'), (1.12, 1.05, 'no come con\nlos demás\ndesde marzo')): txt(ax, x, y, t, 7, G, weight='bold')
        if k == 2:
            rel(ax, (2.58, 1.4), (3.05, 4.1), 'cercana', G); rel(ax, (2.05, 1.32), (2.05, 2.37), 'conflictiva', A); rel(ax, (2.49, 2.85), (3.61, 2.85), 'distante', P)
            txt(ax, 3.55, 3.55, 'cercana', 7.6, G, weight='bold'); txt(ax, 1.3, 1.85, 'conflictiva', 7.6, A, weight='bold'); txt(ax, 3.95, 3.08, 'distante', 7.6, P, weight='bold'); txt(ax, 2.4, .42, 'Vera', 8.6, weight='bold')
    save(fig, 'genograma-ejemplo.png')
# ---------- Unidad 8
if want('triada'):
    fig, ax = canvas(5.8, 4, 9, 6.2)
    box(ax, 4.5, 5.3, 3.0, 1.1, 'Hipótesis\nrelaciona a todos', P, 9.8); box(ax, 7.2, 1.2, 3.0, 1.1, 'Circularidad\nguiarse por la respuesta', A, 9); box(ax, 1.8, 1.2, 3.0, 1.1, 'Neutralidad\nde parte de todos', G, 9.8)
    arr(ax, (5.9, 4.7), (7.3, 1.85), INK, rad=-.2); arr(ax, (6.3, 1.85), (4.9, 4.65), INK, rad=-.2, ls='--'); arr(ax, (2.3, 1.85), (3.6, 4.65), INK, rad=-.2)
    arr(ax, (3.4, 1.2), (5.6, 1.2), INK)
    txt(ax, 7.75, 3.6, 'orienta las\npreguntas', 8.4); txt(ax, 4.75, 3.2, 'la\ncorrigen', 8.4); txt(ax, 1.5, 3.6, 'nadie se\nsiente juzgado', 8.4); txt(ax, 4.5, .85, 'todos hablan', 8.4)
    save(fig, 'triada-milan.png')
if want('tomm'):
    fig, ax = canvas(8, 4.4, 11, 6)
    for x, t in ((3.6, 'Supuesto lineal'), (8.4, 'Supuesto circular')): txt(ax, x, 5.75, t, 10.5, INK, weight='bold')
    for y, t in ((4.1, 'Orientarse'), (1.4, 'Influir')): txt(ax, .5, y, t, 10.5, INK, weight='bold', rotation=90)
    for x, y, t, s, q, c in ((3.6, 4.1, 'Lineales', 'investigan', '«¿Desde cuándo\nno duerme en su cama?»', P), (8.4, 4.1, 'Circulares', 'exploran conexiones', '«Cuando ella no duerme,\n¿quién se da cuenta primero?»', G), (3.6, 1.4, 'Estratégicas', 'empujan en una dirección', '«¿Por qué no se lo dice a él\nen vez de a mí?»', A), (8.4, 1.4, 'Reflexivas', 'abren posibilidades', '«Si tu padre supiera cuánto te afecta,\n¿qué haría distinto?»', V)):
        panel(ax, x - 2.25, y - 1.22, 4.5, 2.44); box(ax, x, y + .82, 4.3, .62, t, c, 10.5); txt(ax, x, y + .2, s, 9, c, style='italic'); txt(ax, x, y - .55, q, 9)
    save(fig, 'preguntas-tomm.png')
# ---------- Unidad 9
if want('tecnicas'):
    table('tecnicas-significado.png', ['Técnica', 'Qué cambia', 'A quién abarca', 'Tradición'], [['Reencuadre', 'El significado de\nuna conducta', 'Una persona o\nuna situación', 'Palo Alto (MRI)'], ['Connotación\npositiva', 'La intención que se\natribuye a cada uno', 'Todos los miembros\nde la familia', 'Milán'], ['Prescripción\nparadójica', 'El intento de\ncontrolar el síntoma', 'Quien lo tiene o\ntoda la familia', 'Haley, MRI y Milán\n(antecedente: Frankl)']], [2, 2.7, 2.6, 2.1], [P, A, G, V], w=8, rh=.8, fs=9, hfs=9.6)
# ---------- Unidad 10
if want('escultura'):
    fig, ax = canvas(6.4, 4.8, 10, 7.6)
    def P3(x, y, pos, t, c, extra=None):
        panel(ax, x, y, 4.8, 3.6); txt(ax, x + 2.4, y + 3.25, t, 10, c, weight='bold')
        for (px, py, cc, f) in pos: person(ax, x + px, y + py, cc, 1.15, f)
    P3(0, 3.9, [(1.0, 1.2, P, (-1, 0)), (2.4, 1.0, Y, None), (3.8, 1.2, A, (1, 0))], 'Real', P)
    P3(5.1, 3.9, [(1.6, 1.2, P, (1, 0)), (2.45, .85, Y, None), (3.3, 1.2, A, (-1, 0))], 'Deseada', G)
    P3(0, .05, [(.55, 1.2, P, (-1, 0)), (2.4, .9, Y, None), (4.2, 1.2, A, (1, 0))], 'Temida', A); 
    P3(5.1, .05, [(1.1, 1.0, P, (1, 0)), (2.4, .85, Y, None), (3.8, 1.0, A, (-1, 0))], 'Con ausentes', V)
    ax.add_patch(Circle((7.5, 2.52), .17, fc='white', ec=MUTE, ls='--', lw=1.3, zorder=3)); ax.add_patch(FancyBboxPatch((7.33, 1.78), .34, .5, boxstyle='round,pad=0.02,rounding_size=.1', fc='white', ec=MUTE, ls='--', lw=1.3, zorder=2))
    txt(ax, 8.55, 2.4, 'quien falta', 8, MUTE, style='italic')
    for x, y, t in ((2.4, 4.2, 'de espaldas'), (7.5, 4.2, 'cerca y de frente'), (2.4, .32, 'cada vez más lejos')): txt(ax, x, y - .02, t, 8, INK, style='italic')
    save(fig, 'escultura-variantes.png')
if want('escenif'):
    fig, ax = canvas(8.2, 2.9, 12, 4.2)
    for i, (t, s, c) in enumerate((('1. Observar', 'La madre contesta\npor el hijo', P), ('2. Provocar', '«Habladlo aquí,\ncomo en casa»', A), ('3. Alternativa', '«Pregúntale y espera,\naunque tarde»', G))):
        x = 2 + i * 4; panel(ax, x - 1.75, .1, 3.5, 4); txt(ax, x, 3.75, t, 10.5, c, weight='bold'); txt(ax, x, .65, s, 8.8)
        tx, ty = ((x, 2.75), (x + 1.2, 2.55), (x + 1.35, 2.75))[i]
        person(ax, x - .9, 1.65, A, 1.1); person(ax, x + (.9 if i == 0 else .35), 1.65, Y, 1.1)
        if i == 0: person(ax, x, 2.35, MUTE, .9); arr(ax, (x - .62, 2.2), (x - .25, 2.5), A); 
        else: person(ax, x + 1.35, 2.35, MUTE, .8); arr(ax, (x - .6, 1.95), (x + .05, 1.95), A)
        if i == 2: arr(ax, (x + .05, 1.6), (x - .6, 1.6), Y)
        if i < 2: arr(ax, (x + 1.8, 2.1), (x + 2.2, 2.1), INK, lw=2)
    save(fig, 'escenificacion-pasos.png')

# ---------- Unidad 11
if want('solucion'):
    fig, ax = canvas(5.8, 4.4, 9, 6.8)
    n = [(4.5, 5.9, 'Una dificultad:\nPablo está decaído', P), (7.3, 3.4, 'Solución intentada:\nSofía lo anima', A), (4.5, .95, 'Él se siente\nincomprendido', P), (1.7, 3.4, 'Empeora: se\napaga más', A)]
    for x, y, t, c in n: box(ax, x, y, 2.9, 1.05, t, c, 9)
    arr(ax, (6.0, 5.7), (7.4, 4.0), rad=-.25, lw=1.8); arr(ax, (7.3, 2.8), (6.0, 1.1), rad=-.25, lw=1.8); arr(ax, (3.0, 1.1), (1.7, 2.8), rad=-.25, lw=1.8); arr(ax, (3.2, 3.4), (5.8, 3.4), A, lw=2.2)
    txt(ax, 4.5, 3.8, 'más de lo mismo', 10, A, weight='bold')
    save(fig, 'solucion-intentada.png')
if want('limites'):
    fig, ax = canvas(8, 3, 12, 4.4)
    for i, (t, s, ls, c, f) in enumerate((('Difusos', 'Mucho apoyo, poca\nautonomía: familia aglutinada', ':', A, 'Todos opinan de todo'), ('Claros', 'Apoyo y autonomía:\nlos funcionales', '--', G, 'Cada uno en su sitio,\ncon contacto'), ('Rígidos', 'Autonomía, poco apoyo:\nfamilia desligada', '-', P, 'Cada uno por su lado'))):
        x = 2 + i * 4; panel(ax, x - 1.85, .05, 3.7, 4.25); txt(ax, x, 3.95, t, 11, c, weight='bold')
        txt(ax, x, 3.3, 'padres', 9.4); ln(ax, [x - 1.4, x + 1.4], [2.85, 2.85], c, 3.4, ls); txt(ax, x, 2.4, 'hijos', 9.4)
        txt(ax, x, 1.6, f, 8.8, c, style='italic'); txt(ax, x, .65, s, 8.4)
    save(fig, 'limites-minuchin.png')
if want('triangulos'):
    fig, ax = canvas(7, 3, 12, 5.1)
    for i, (t, s, c) in enumerate((('Triangulación', 'cada uno pide\nal hijo que tome partido', P), ('Coalición estable', 'uno y el hijo,\ncontra el otro', A), ('Desviación', 'se ocupan del hijo y\nno de su conflicto', G))):
        x = 2 + i * 4; panel(ax, x - 1.88, .05, 3.76, 4.95); txt(ax, x, 4.6, t, 10, c, weight='bold'); txt(ax, x, .6, s, 8.4)
        a, b, h = (x - 1.15, 3.6), (x + 1.15, 3.6), (x, 1.75)
        for p, l, k in ((a, 'A', P), (b, 'B', P), (h, 'Hijo', Y)): ax.add_patch(Circle(p, .42, fc=k, zorder=4)); ax.text(*p, l, ha='center', va='center', color='white', fontsize=8.6, weight='bold', zorder=5)
        if i == 0: arr(ax, (a[0] + .2, 3.15), (h[0] - .35, 2.15), c); arr(ax, (b[0] - .2, 3.15), (h[0] + .35, 2.15), c); rel(ax, (a[0] + .45, 3.6), (b[0] - .45, 3.6), 'conflictiva', A)
        if i == 1: rel(ax, (a[0] + .22, 3.22), (h[0] - .25, 2.12), 'cercana', INK); arr(ax, (h[0] + .35, 2.15), (b[0] - .2, 3.15), c); arr(ax, (a[0] + .5, 3.6), (b[0] - .5, 3.6), c)
        if i == 2: rel(ax, (a[0] + .45, 3.6), (b[0] - .45, 3.6), 'distante', MUTE); arr(ax, (a[0] + .2, 3.15), (h[0] - .35, 2.15), c); arr(ax, (b[0] - .2, 3.15), (h[0] + .35, 2.15), c); txt(ax, x, 3.95, 'conflicto evitado', 7.6, MUTE, style='italic')
    save(fig, 'triangulos.png')
if want('sesion'):
    fig, ax = canvas(8.4, 2.3, 13, 3.4)
    for i, (t, s, c) in enumerate((('Presesión', 'el equipo prepara\nhipótesis', P), ('Sesión', 'entrevista con\nla familia', A), ('Intersesión', 'el equipo\ndelibera aparte', P), ('Intervención', 'mensaje o tarea\npara la familia', A), ('Postsesión', 'el equipo comenta\nla reacción', P))):
        x = 1.25 + i * 2.62; box(ax, x, 2.4, 2.15, .9, f'{i + 1}. {t}', c, 8.8); txt(ax, x, 1.4, s, 8.4)
        if i < 4: arr(ax, (x + 1.09, 2.4), (x + 1.53, 2.4))
    for x, c, t in ((3.6, P, 'solo el equipo'), (7.6, A, 'con la familia')): ax.add_patch(Circle((x, .3), .12, fc=c)); txt(ax, x + .28, .3, t, 8.6, ha='left')
    save(fig, 'sesion-milan.png')
if want('mapa'):
    table('mapa-escuelas.png', ['Escuela', 'Foco', 'Autores', 'Técnica característica'], [['MRI', 'Solución intentada', 'Watzlawick, Weakland\ny Fisch', 'Frenar «más de\nlo mismo»'], ['Estratégica', 'Poder y jerarquía', 'Haley y Madanes', 'Directivas'], ['Estructural', 'Límites y subsistemas', 'Minuchin', 'Escenificación'], ['Milán', 'Juego familiar', 'Selvini Palazzoli, Boscolo,\nCecchin y Prata', 'Connotación positiva,\npreguntas circulares'], ['Transgeneracional', 'Diferenciación\ny lealtades', 'Bowen,\nBoszormenyi-Nagy', 'Genograma,\ndestriangular'], ['Experiencial', 'Autoestima y emoción', 'Satir y Whitaker', 'Escultura,\ncongruencia']], [2.4, 2.6, 3.2, 2.7], [P, A, G, V], w=8.4, rh=.66, fs=8.4, hfs=9.4)
# ---------- Unidad 12
def hb(name, labs, vals, cols, xl, w=6.4, h=3.0, d=2, mx=None):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); n = len(vals); ax.barh(range(n)[::-1], vals, color=cols, height=.6)
    for i, v in enumerate(vals): ax.text(v + (mx or max(vals)) * .015, n - 1 - i, dec(v, d), va='center', weight='bold', color=INK)
    ax.set_yticks(range(n)[::-1]); ax.set_yticklabels(labs, color=INK, fontsize=9.4); ax.set_xlabel(xl, fontsize=9); ax.set_xlim(0, mx or max(vals) * 1.15); ax.set_xticks([0, .5, 1, 1.5]); comma(ax.xaxis); save(fig, name)
if want('sfbt'):
    hb('sfbt-efectos.png', ['Global (72 estudios)', 'Personas sin problema clínico', 'Muestras clínicas', 'Frente a no hacer nada', 'Frente al tratamiento habitual'], [1.17, 1.50, .78, 1.59, .58], [INK, P, P, A, A], 'Tamaño del efecto (g)')
if want('externalizar'):
    fig, ax = canvas(6.4, 3.3, 10, 5.1)
    for x, t, c in ((0, '«Soy un miedoso»', A), (5.15, '«El Miedo me visita»', G)): panel(ax, x + .05, .05, 4.7, 5); txt(ax, x + 2.4, 4.6, t, 10.4, c, weight='bold')
    person(ax, 2.4, 2.4, A, 2.1); ax.text(2.4, 2.32, 'Miedo', ha='center', va='center', color='white', fontsize=8.4, weight='bold', zorder=5); txt(ax, 2.4, .7, 'la persona es\nel problema', 9)
    for x, k in ((5.85, P), (6.55, G), (7.25, P)): person(ax, x, 2.4, k, 1.5 if k == G else 1.7)
    box(ax, 9.05, 2.5, 1.25, .9, 'Miedo', A, 9.4); arr(ax, (7.6, 2.5), (8.35, 2.5), INK, lw=1.8); txt(ax, 7.55, .7, 'la persona, con apoyo,\nfrente al problema', 9)
    save(fig, 'externalizar.png')
def grp(ax, title, vals, cols, labs, mx):
    clean(ax); ax.bar(range(len(vals)), vals, color=cols, width=.6); ax.set_title(title, weight='bold', fontsize=10); ax.set_ylim(0, mx)
    for i, v in enumerate(vals): ax.text(i, v + mx * .02, pct(v), ha='center', weight='bold', color=INK)
    ax.set_xticks(range(len(vals))); ax.set_xticklabels(labs, color=INK, fontsize=9); ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:.0f} %'))
if want('oddessi'):
    fig, axs = plt.subplots(1, 2, figsize=(7.8, 3.3)); L = ['Diálogo abierto', 'Atención habitual']
    grp(axs[0], 'Principal: sin recaída a 24 meses\n(sin diferencia significativa)', [54, 49], [P, MUTE], L, 70); grp(axs[1], 'Secundario: con ingreso\npsiquiátrico', [21, 44], [P, MUTE], L, 70); save(fig, 'oddessi.png')
# ---------- Unidad 13
if want('nnt'):
    fig, ax = canvas(6.2, 2.1, 8, 2.7)
    for i in range(7): person(ax, 1 + i, 1.55, A if i == 3 else '#B9C7D1', 1.7)
    txt(ax, 4, .55, 'una recaída menos', 10.5, A, weight='bold'); txt(ax, 4, .12, 'por cada siete personas cuya familia recibe ayuda', 9.4)
    save(fig, 'nnt-esquizofrenia.png')
if want('fbt'):
    fig, ax = canvas(8, 2.9, 12, 4.3)
    for i, (t, s, a, b, c) in enumerate((('Fase 1', 'Los padres se hacen\ncargo de la comida', 1, 0, P), ('Fase 2', 'El control vuelve\npoco a poco', .5, .5, V), ('Fase 3', 'La adolescente retoma\nla vida de su edad', 0, 1, G))):
        x = 2 + i * 4; panel(ax, x - 1.8, .05, 3.6, 4.2); txt(ax, x, 3.85, t, 11, c, weight='bold'); txt(ax, x, 2.95, s, 9.2)
        w = 3.0
        if a: ax.add_patch(Rectangle((x - w / 2, 1.2), w * a, .65, fc=P)); txt(ax, x - w / 2 + w * a / 2, 1.52, 'padres', 9, 'white', weight='bold')
        if b: ax.add_patch(Rectangle((x - w / 2 + w * a, 1.2), w * b, .65, fc=Y)); txt(ax, x - w / 2 + w * a + w * b / 2, 1.52, 'ella', 9, 'white', weight='bold')
        txt(ax, x, .7, 'quién decide sobre la comida', 8, MUTE)
        if i < 2: arr(ax, (x + 1.83, 2.2), (x + 2.17, 2.2), lw=2)
    save(fig, 'anorexia-fbt.png')
if want('mst'):
    fig, ax = plt.subplots(figsize=(6, 2.5)); clean(ax); ax.axvline(1, c=INK, lw=1.2, ls='--')
    for y, v, c in ((1, .52, G), (0, 1.14, A)): ax.plot([1, v], [y, y], c=c, lw=4, solid_capstyle='butt'); ax.scatter([v], [y], s=130, c=c, zorder=3); ax.text(v, y + .24, dec(v), ha='center', weight='bold', color=INK)
    ax.set_yticks([0, 1]); ax.set_yticklabels(['Otros países', 'Estados Unidos'], color=INK, fontsize=10); ax.set_ylim(-.5, 1.6); ax.set_xlim(.3, 1.5); comma(ax.xaxis); ax.set_xlabel('Razón de probabilidades (OR) de ingreso fuera del hogar', fontsize=9); save(fig, 'mst-paises.png')
# ---------- Unidad 14
if want('satisf'):
    from scipy.interpolate import PchipInterpolator
    fig, ax = plt.subplots(figsize=(6, 3)); clean(ax); x = np.linspace(20, 80, 200); y = PchipInterpolator([20, 30, 40, 52, 65, 80], [.85, .55, .4, .58, .75, .75])(x)
    ax.plot(x, y, c=P, lw=3); ax.set_ylim(.1, 1); ax.set_yticks([]); ax.set_xlabel('Edad (años)', fontsize=9.4); ax.set_ylabel('Satisfacción media', fontsize=9.4)
    ax.scatter([40, 65], [.4, .75], c=A, s=55, zorder=3); ax.text(40, .27, 'mínimo hacia los 40', ha='center', color=A, weight='bold', fontsize=9.4); ax.text(65, .82, 'sube hasta los 65', ha='center', color=A, weight='bold', fontsize=9.4)
    save(fig, 'satisfaccion-edad.png')
if want('jinetes'):
    table('cuatro-jinetes.png', ['Conducta', 'Suena así', 'Alternativa'], [['Crítica', '«Eres un egoísta»', 'Queja concreta: «ayer me sentí sola\ncon todo; necesito que lo repartamos»'], ['Desprecio', 'Burla, sarcasmo,\nponer los ojos en blanco', 'Decir lo que se necesita;\ncultivar el aprecio'], ['Actitud defensiva', '«¿Y tú qué? Tú más»', 'Asumir una parte:\n«en eso tienes razón»'], ['Evasión', 'Silencio, irse\nsin decir nada', 'Pausa con hora de vuelta:\n«seguimos en media hora»']], [2.2, 3, 4.2], [P, A, G], w=8, rh=.72, fs=9, hfs=9.8)
if want('precision'):
    fig, ax = canvas(6, 2.9, 16.6, 8)
    for i in range(79): r, k = divmod(i, 16); ax.add_patch(Rectangle((.3 + k, 7.1 - r), .82, .82, fc=A if i >= 58 else P))
    for y, c, t in ((1.3, P, '58 no se divorciaron (73,4 %)'), (.35, A, '21 se divorciaron (26,6 %)')): ax.add_patch(Rectangle((.3, y), .5, .5, fc=c)); txt(ax, 1.1, y + .25, t, 9.8, ha='left')
    save(fig, 'precision-divorcio.png')
# ---------- Unidad 15
if want('ibct'):
    fig, axs = plt.subplots(1, 2, figsize=(7.8, 3.2)); L = ['Integradora', 'Conductual clásica']
    grp(axs[0], 'Mejoría clínica', [50, 45.9], [P, Y], L, 65); grp(axs[1], 'Separación o divorcio', [25.7, 27.9], [P, Y], L, 65); save(fig, 'ibct-tbct.png')
if want('ciclonegativo'):
    fig, ax = canvas(6.4, 4.4, 10, 6.9)
    for x, t, r, c in ((2.2, 'Quien persigue', ('Insiste, critica', 'Enfado', 'Miedo a no\nimportar'), A), (7.8, 'Quien se retira', ('Calla, se va', 'Frialdad', 'Miedo a\nfallar'), P)):
        txt(ax, x, 6.6, t, 11, c, weight='bold')
        for y, l, q, f in ((5.5, 'hace', r[0], c), (3.6, 'muestra', r[1], c), (1.3, 'siente debajo', r[2], V)): box(ax, x, y, 3.0, .95, q, f, 9.6); txt(ax, x, y + .72, l, 8.4, MUTE, style='italic')
    ln(ax, [.3, 9.7], [2.6, 2.6], MUTE, 1.1, '--'); txt(ax, 5, 2.78, 'lo que se ve', 8, MUTE); txt(ax, 5, 2.4, 'lo que no se ve', 8, MUTE)
    arr(ax, (3.8, 5.6), (6.25, 1.6), A, rad=-.12, lw=1.8); arr(ax, (6.2, 5.6), (3.75, 1.6), P, rad=.12, lw=1.8)
    save(fig, 'ciclo-negativo-pareja.png')
if want('metaan'):
    fig, ax = plt.subplots(figsize=(7.8, 3.1)); clean(ax)
    d = [('Beasley y Ager (2019), emociones', 2.09, P), ('Roddy et al. (2020), varias terapias', 1.12, A), ('Spengler et al. (2024), emociones', .93, A), ('Rathgeber et al. (2019), conductual y emociones', .60, P), ('Shadish y Baldwin (2005), conductual', .585, P)][::-1]
    for i, (l, v, c) in enumerate(d): ax.plot([0, v], [i, i], c='#D8DEE2', lw=2, zorder=1); ax.scatter([v], [i], s=120, c=c, zorder=3); ax.text(v + .07, i, dec(v, 3 if v == .585 else 2), va='center', weight='bold', color=INK)
    ax.set_yticks(range(5)); ax.set_yticklabels([x[0] for x in d], color=INK, fontsize=9); ax.set_xlim(0, 2.5); ax.set_ylim(-.5, 4.6); comma(ax.xaxis); ax.set_xlabel('Tamaño del efecto (g o d)', fontsize=9)
    for y, c, t in ((1.1, P, 'frente a un grupo de control'), (.4, A, 'antes y después')): ax.scatter([1.5], [y], s=70, c=c); ax.text(1.58, y, t, va='center', fontsize=9, color=INK)
    save(fig, 'metaanalisis-pareja.png')
# ---------- Unidad 16
if want('decidir'):
    fig, ax = canvas(8, 4.3, 12, 6.4)
    for y, q, si, c in ((5.6, '¿Hay miedo, control\no violencia?', 'No hay terapia conjunta: seguridad,\nrecursos especializados, 016 y 112', A), (3.6, '¿Alguien duda\nde seguir?', 'Consejo de discernimiento:\ndecidir antes de tratar', Y), (1.6, '¿Los dos quieren\ntrabajar en la relación?', 'Terapia de pareja con objetivos\ny revisión periódica', G)):
        box(ax, 2.6, y, 4.0, 1.15, q, P, 9.8); arr(ax, (4.7, y), (6.3, y), c, lw=2); txt(ax, 5.45, y + .27, 'sí', 9.6, c, weight='bold'); box(ax, 9.1, y, 5.4, 1.15, si, c, 9.4)
    for y in (4.98, 2.98): arr(ax, (2.6, y), (2.6, y - .78), INK, lw=1.8); txt(ax, 2.95, y - .38, 'no', 9.6, weight='bold')
    arr(ax, (2.6, .98), (2.6, .5), INK, lw=1.8); txt(ax, 2.95, .75, 'no', 9.6, weight='bold'); txt(ax, 2.6, .25, 'Apoyo individual o separación acompañada', 9, weight='bold')
    txt(ax, 9.1, .25, 'La primera pregunta se hace a solas', 9, A, weight='bold')
    save(fig, 'decidir-terapia-pareja.png')
if want('infidelidad'):
    fig, ax = plt.subplots(figsize=(5.4, 3)); grp(ax, '', [1.08, 6.13], [MUTE, P], ['Entrevista\ncara a cara', 'Respuesta en\nun ordenador'], 7.5)
    for t, v in zip(list(ax.texts), (1.08, 6.13)): t.set_text(dec(v) + ' %')
    save(fig, 'infidelidad-metodo.png')
if want('custodia'):
    fig, ax = plt.subplots(figsize=(6, 3.1)); grp(ax, '', [50.8, 45.3, 3.4, .5], [P, A, G, MUTE], ['Compartida', 'Madre', 'Padre', 'Otros'], 60); save(fig, 'custodia-2025.png')
if want('entratamiento'):
    table('pareja-en-tratamiento.png', ['Problema', 'Qué se hace', 'Qué se sabe'], [['Depresión', 'Terapia conductual de pareja,\n15–20 sesiones', 'Parecida a la individual en síntomas;\ncerteza baja o muy baja'], ['Alcohol y\notras drogas', 'Acuerdo diario y refuerzo\nde los avances', 'Supera a los tratamientos individuales,\nsobre todo en el seguimiento'], ['Estrés\npostraumático', 'Terapia cognitivo-conductual\nconjunta', 'Mejora en un ensayo con\n40 parejas']], [2.1, 3.4, 4.1], [P, A, G], w=8.2, rh=.8, fs=9, hfs=9.8)
