"""Figuras propias del temario de Inteligencia Emocional. python3 tools/figuras.py → img/*"""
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


def bars(name, labs, vals, cols, ylab, w=6.4, h=3.6, src='', mx=None, title=None, fig=None, ax=None):
    own = ax is None
    if own: fig, ax = plt.subplots(figsize=(w, h))
    clean(ax); b = ax.bar(range(len(vals)), vals, color=cols, width=.62)
    for i, v in enumerate(vals): ax.text(i, v + (mx or max(vals)) * .02, pct(v), ha='center', fontsize=10, weight='bold', color=INK)
    ax.set_xticks(range(len(labs))); ax.set_xticklabels(labs, fontsize=8.8, color=INK); ax.set_ylabel(ylab, fontsize=8.6); ax.set_ylim(0, mx or max(vals) * 1.18)
    ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:.0f} %'))
    if title: ax.set_title(title, weight='bold')
    if (mx or 0) == 20: ax.set_yticks([0, 5, 10, 15, 20])
    if own:
        note(ax, src, -.24); save(fig, name)


def cycle(name, items, center, exit_=None, w=6.6, h=4.6, R=(3.7, 2.25), bw=2.9, bh=.95, fs=8.2, extra=None):
    """Círculo de cajas con flechas (sentido horario) y, si se pide, una salida."""
    fig, ax = canvas(w, h, 12, 8); cx, cy = 6, 4.3 if exit_ else 4
    n = len(items); pos = [(cx + R[0] * np.sin(2 * np.pi * k / n), cy + R[1] * np.cos(2 * np.pi * k / n)) for k in range(n)]
    for k in range(n):
        a, b = np.array(pos[k]), np.array(pos[(k + 1) % n]); d = b - a
        def edge(p, u):   # punto donde la recta sale de la caja
            s = min((bw / 2 + .12) / (abs(u[0]) + 1e-9), (bh / 2 + .12) / (abs(u[1]) + 1e-9)); return p + u * s
        arr(ax, tuple(edge(a, d)), tuple(edge(b, -d)), INK, lw=1.6)
    for (x, y), (t, c) in zip(pos, items): box(ax, x, y, bw, bh, t, c, fs)
    txt(ax, cx, cy, center, 8.6, MUTE, weight='bold')
    if exit_: box(ax, cx, .55, 10.6, .75, exit_, G, 8.4)
    save(fig, name)


LEAD = 'Esquema ilustrativo, no datos'



def corr(name, labs, vals, cols, ylab, src, w=6.2, h=3.7, mx=None):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); ax.bar(range(len(vals)), vals, color=cols, width=.58)
    m = mx or max(vals) * 1.22
    for i, v in enumerate(vals): ax.text(i, v + m * .02, dec(v).lstrip('0'), ha='center', fontsize=12, weight='bold', color=INK)
    ax.set_xticks(range(len(labs))); ax.set_xticklabels(labs, fontsize=10, color=INK); ax.set_ylabel(ylab, fontsize=9.4); ax.set_ylim(0, m)
    ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: '0' if v == 0 else dec(v, 1).lstrip('0'))); ax.set_yticks(np.arange(0, m, .1))
    note(ax, src, -.27); save(fig, name)


if want('dos-usos-ie'):
    fig, ax = canvas(7, 4, 12, 7)
    for x, c, t, ls in ((3, P, 'Capacidad', ('Se mide con problemas', 'Hay respuestas mejores\ny peores', 'Se parece a\nuna inteligencia')), (9, A, 'Rasgo', ('Se mide preguntando', 'No hay respuestas\ncorrectas', 'Se parece a la\npersonalidad'))):
        box(ax, x, 6.2, 5.5, 1.1, t, c, 13)
        for k, l in enumerate(ls): box(ax, x, 4.75 - 1.5 * k, 5.5, 1.25, l, SOFT, 10.4, INK, False)
    txt(ax, 6, .35, 'Mismo nombre, dos objetos de estudio', 10, MUTE, weight='bold')
    save(fig, 'dos-usos-ie.png')

if want('linea-tiempo-ie'):
    ev = [('1920', 'Thorndike', 'inteligencia\nsocial', V), ('1966', 'Leuner', 'uso temprano\ndel término', V), ('1983', 'Gardner', 'inteligencias\nmúltiples', V),
          ('1990', 'Salovey y Mayer', 'primer modelo', P), ('1995', 'Goleman', 'el superventas', A), ('1997', 'Cuatro ramas', 'y EQ-i de\nBar-On', P),
          ('2001', 'Petrides y Furnham', 'IE como rasgo', T), ('2002', 'MSCEIT', 'prueba de\nhabilidad', G), ('2016', 'Revisión', 'siete principios', P), ('2025', 'MSCEIT 2', '83 ítems', G)]
    fig, ax = canvas(9.8, 3.7, 21.6, 7); ax.plot([.3, 21.3], [3.5, 3.5], color=MUTE, lw=2, zorder=0)
    for k, (y, n, d, c) in enumerate(ev):
        x = 1.5 + 2.06 * k; s = 1 if k % 2 == 0 else -1
        ax.plot([x, x], [3.5, 3.5 + s * .8], color=c, lw=1.4); ax.add_patch(Circle((x, 3.5), .16, color=c, zorder=3))
        txt(ax, x, 3.5 + s * 1.15, y, 10, c, weight='bold'); txt(ax, x, 3.5 + s * 1.75, n, 9.6, INK, weight='bold'); txt(ax, x, 3.5 + s * 2.6, d, 8.8, MUTE)
    save(fig, 'linea-tiempo-ie.png')

if want('solapamiento-personalidad'):
    fig, ax = canvas(7.4, 3.6, 14, 6.6); ax.set_aspect('equal')
    for cx, d, c, t, r in ((3.6, .65, A, 'IE como rasgo', 'r ≈ ,85'), (10.4, 2.1, P, 'IE como capacidad', 'r ≈ ,28')):
        ax.add_patch(Circle((cx - d / 2, 3.2), 1.6, color=c, alpha=.45, lw=0)); ax.add_patch(Circle((cx + d / 2, 3.2), 1.6, color=Y, alpha=.45, lw=0))
        txt(ax, cx, 6.1, t, 11.4, c, weight='bold'); txt(ax, cx, 3.2, r, 12.5, INK, weight='bold')
    for x, c, t in ((3.2, A, 'IE rasgo'), (6, P, 'IE capacidad'), (9.6, Y, 'factor general de personalidad')):
        ax.add_patch(Circle((x - .3, .55), .17, color=c, alpha=.6)); txt(ax, x, .55, t, 9, INK, ha='left')
    save(fig, 'solapamiento-personalidad.png')

if want('falacia-80'):
    fig, ax = canvas(7.8, 3.6, 15, 6.6)
    ax.add_patch(Rectangle((.3, 3.4), 2.8, 1.7, color=P)); txt(ax, 1.7, 4.25, 'CI\n20 %', 12, 'white', weight='bold')
    parts = [('familia', G), ('salud', T), ('suerte', MUTE), ('formación', V), ('personalidad', Y), ('IE', A)]
    for k, (n, c) in enumerate(parts):
        x = 3.2 + k * 1.93; ax.add_patch(Rectangle((x, 3.4), 1.86, 1.7, color=c)); txt(ax, x + .93, 4.45, n, 8.2, 'white', weight='bold'); txt(ax, x + .93, 3.85, '¿?', 11, 'white', weight='bold')
    ax.plot([3.2, 14.7], [5.4, 5.4], color=INK, lw=1.2); txt(ax, 8.9, 5.85, '80 % sin explicar por el CI', 11, INK, weight='bold')
    box(ax, 7.5, 1.5, 14.2, 1.7, 'Lo que el CI no explica no pertenece a la inteligencia emocional:\nse reparte entre muchas causas, conocidas y desconocidas', SOFT, 10.4, INK, True)
    note(ax, 'Esquema ilustrativo. El 20 % es el supuesto del argumento popular, no una medida', -.04); save(fig, 'falacia-80.png')

if want('funciones-emocion'):
    table('funciones-emocion.png', ['Emoción', 'De qué avisa', 'Para qué sirve', 'A qué empuja'],
          [['Miedo', 'hay un peligro', 'protegerse', 'huir, quedarse quieto'], ['Ira', 'un obstáculo\no una injusticia', 'defenderse', 'encararse, reclamar'], ['Asco', 'algo puede\nser dañino', 'evitar el contacto', 'apartar, rechazar'],
           ['Tristeza', 'una pérdida', 'pedir apoyo, parar', 'retirarse, llorar'], ['Alegría', 'algo va bien', 'crear vínculos', 'acercarse, compartir'], ['Sorpresa', 'algo inesperado', 'orientarse', 'mirar, explorar']],
          [2.4, 3.6, 3.7, 3.9], [P, V, G, A], w=8.6, rh=.68, fs=10, hfs=10.8)

if want('desarrollo-emocional'):
    ev = [('≈ 2 meses', 'Sonrisa social', 'responde a otras\npersonas', G), ('≈ 12 meses', 'Referencia social', 'mira al adulto antes\nde decidir', T), ('2–3 años', 'Vergüenza, orgullo', 'se compara con\nuna norma', P),
          ('≈ 3–5 años', 'Comprensión externa', 'causas visibles\ny expresiones', V), ('≈ 7 años', 'Comprensión mental', 'deseos, creencias,\nemoción oculta', V), ('≈ 9–11 años', 'Comprensión reflexiva', 'emociones mezcladas,\ncambiar la mirada', V), ('Adolescencia', 'Más intensidad', 'los iguales\npesan más', A)]
    fig, ax = canvas(9.8, 3.6, 21, 7); ax.plot([.3, 20.4], [3.5, 3.5], color=MUTE, lw=2, zorder=0)
    for k, (y, n, d, c) in enumerate(ev):
        x = 1.9 + 2.85 * k; s = 1 if k % 2 == 0 else -1
        ax.plot([x, x], [3.5, 3.5 + s * .8], color=c, lw=1.4); ax.add_patch(Circle((x, 3.5), .16, color=c, zorder=3))
        txt(ax, x, 3.5 + s * 1.15, y, 10, c, weight='bold'); txt(ax, x, 3.5 + s * 1.75, n, 10, INK, weight='bold'); txt(ax, x, 3.5 + s * 2.6, d, 9, MUTE)
    save(fig, 'desarrollo-emocional.png')

if want('ie-edad'):
    fig, ax = plt.subplots(figsize=(6.2, 3.6)); clean(ax); x = np.linspace(17, 76, 200)
    ax.plot(x, 1 - ((x - 46) / 38) ** 2 * .6, color=P, lw=3); ax.set_ylim(0, 1.25); ax.set_yticks([]); ax.set_xticks([17, 30, 45, 60, 76]); ax.tick_params(labelsize=10)
    ax.set_xlabel('Edad (años)', fontsize=10); ax.set_ylabel('IE como capacidad', fontsize=10); ax.text(46, 1.07, 'máximo en la mediana edad', ha='center', fontsize=10.4, color=P, weight='bold')
    ax.text(46, .2, 'Personas distintas en cada edad:\npuede reflejar edad o generación', ha='center', fontsize=9.4, color=MUTE); note(ax, 'Curva esquemática sin escala, a partir de Cabello et al. (2016)', -.27); save(fig, 'ie-edad.png')

if want('reglas-expresion'):
    fig, ax = canvas(8, 3.9, 16, 7.8); ax.set_aspect('equal')
    from matplotlib.patches import Arc
    def face(x, y, r, m, c):
        ax.add_patch(Circle((x, y), r, fc='#FBF3E1', ec=c, lw=2.2))
        for s in (-1, 1): ax.add_patch(Circle((x + s * r * .35, y + r * .25), r * .08, color=INK))
        if m == 0: ax.plot([x - r * .35, x + r * .35], [y - r * .35] * 2, color=INK, lw=2.4)
        elif m > 0: ax.add_patch(Arc((x, y - r * .1), r * (.6 + .5 * m), r * (.35 + .85 * m), theta1=200, theta2=340, color=INK, lw=2.4))
        else: ax.add_patch(Arc((x, y - r * .62), r * .8, r * .55, theta1=20, theta2=160, color=INK, lw=2.4))
    txt(ax, 8, 7.35, 'Se alegra de que le hayan dado el puesto. ¿Qué muestra?', 11, INK, weight='bold')
    for k, (t, d, m, c) in enumerate((('Exagerar', 'más de lo\nque siente', 1, G), ('Atenuar', 'menos de lo\nque siente', .25, P), ('Neutralizar', 'cara de\nnada', 0, MUTE), ('Enmascarar', 'otra emoción\ndistinta', -1, A))):
        x = 2 + 4 * k; face(x, 4.7, 1.45, m, c); txt(ax, x, 2.4, t, 11.6, c if c != MUTE else INK, weight='bold'); txt(ax, x, 1.25, d, 9.8, INK)
    save(fig, 'reglas-expresion.png')

if want('genero-solapamiento'):
    fig, ax = plt.subplots(figsize=(6.4, 3.5)); clean(ax); x = np.linspace(-3.6, 3.7, 400); f = lambda m: np.exp(-(x - m) ** 2 / 2)
    for m, c, t in ((0, P, 'grupo A'), (.1, A, 'grupo B')): ax.fill_between(x, f(m), color=c, alpha=.32, lw=0); ax.plot(x, f(m), color=c, lw=2, label=t)
    ax.set_yticks([]); ax.set_xticks([]); ax.set_xlabel('Expresión emocional', fontsize=10); ax.legend(frameon=False, fontsize=10, loc='upper right'); ax.set_ylim(0, 1.2)
    ax.text(-3.5, 1.02, 'g = 0,10\nse solapan en\ntorno al 96 %', fontsize=11, weight='bold', color=INK, va='top'); note(ax, 'Curvas calculadas para ilustrar un tamaño del efecto, no datos de una muestra', -.17); save(fig, 'genero-solapamiento.png')

if want('ira-estatus'):
    fig, ax = canvas(7.4, 3.8, 14, 7.2)
    for y, c, a, b in ((5.9, P, 'Un hombre\nse enfada', 'se le atribuye más estatus'), (3.9, A, 'Una mujer\nse enfada', 'se le atribuye menos estatus')):
        box(ax, 2.4, y, 4.2, 1.5, a, c, 11); box(ax, 10.1, y, 7.2, 1.5, b, SOFT, 11, INK); arr(ax, (4.7, y), (6.3, y), c, lw=2.2, ms=16)
    box(ax, 7, 1.4, 13.4, 1.6, 'Si se explica una causa externa del enfado,\nel sesgo contra ella desaparece', G, 11)
    save(fig, 'ira-estatus.png')

if want('componentes-emocion'):
    fig, ax = canvas(9, 4.3, 18, 8.6)
    box(ax, 2, 4.6, 3.4, 1.6, 'Situación\n«Te toca exponer»', INK, 9.8); box(ax, 6.2, 4.6, 3.4, 1.6, 'Valoración\n«Me importa»', V, 9.8); arr(ax, (3.8, 4.6), (4.4, 4.6))
    txt(ax, 10.8, 8.2, 'Respuesta', 11, MUTE, weight='bold'); txt(ax, 15.8, 8.2, 'Puerta de regulación', 11, MUTE, weight='bold')
    for y, c, t, d in ((7, A, 'Cuerpo\npulso rápido, sudor', 'Respirar,\nrelajarse'), (4.6, P, 'Conducta\nvoz tensa, ganas de irse', 'Actuar: ensayar,\nafrontar'), (2.2, G, 'Vivencia\nsentir nervios', 'Pensar: reinterpretar,\nponer nombre')):
        box(ax, 11, y, 4.6, 1.6, t, c, 9.8); box(ax, 15.9, y, 3.9, 1.6, d, SOFT, 9.6, INK, True, c); arr(ax, (8, 4.6), (8.6, y), c); arr(ax, (13.8, y), (13.4, y), c)
    txt(ax, 9, .5, 'Los frentes se influyen entre sí y no siempre van al mismo ritmo', 9.8, MUTE)
    save(fig, 'componentes-emocion.png')

if want('fenomenos-duracion'):
    fig, ax = canvas(7.8, 3.6, 15, 6.8); arr(ax, (.4, .9), (14.7, .9), MUTE, lw=2); txt(ax, 7.5, .3, 'duración', 9.6, MUTE)
    for x, c, t, d, e in ((2.6, A, 'Emoción', 'segundos o minutos', 'susto por un frenazo'), (7.5, P, 'Estado de ánimo', 'horas o días', 'dos días de desánimo\nsin saber por qué'), (12.4, G, 'Rasgo afectivo', 'años', 'tendencia a preocuparse\ncon facilidad')):
        box(ax, x, 5.8, 4.5, 1.2, t, c, 11.6); txt(ax, x, 4.55, d, 10.4, INK, weight='bold'); box(ax, x, 2.75, 4.5, 2, e, SOFT, 9.8, INK, False)
    note(ax, 'Esquema ilustrativo; duraciones orientativas', -.04); save(fig, 'fenomenos-duracion.png')

if want('circumplejo'):
    fig, ax = canvas(7.6, 5.4, 12, 8.6)
    for x, y, c in ((.5, .8, '#EAF0F5'), (.5, 4.3, '#F8E9E5'), (6, .8, '#E8F3EC'), (6, 4.3, '#FBF3E1')): ax.add_patch(Rectangle((x, y), 5.5, 3.5, color=c, zorder=0))
    arr(ax, (.4, 4.3), (11.7, 4.3)); arr(ax, (6, .7), (6, 8))
    txt(ax, 6, 8.3, 'activación alta', 9.8, MUTE); txt(ax, 6, .4, 'activación baja', 9.8, MUTE); txt(ax, 1.6, 4.55, 'desagradable', 9.8, MUTE); txt(ax, 10.6, 4.55, 'agradable', 9.8, MUTE)
    for x, y, t, c in ((3, 7.15, 'miedo', A), (2.3, 6.4, 'ira', A), (4.4, 5.6, 'nervios', INK), (1.7, 5.3, 'asco', INK), (8.2, 7.1, 'euforia', INK), (9.6, 6.3, 'entusiasmo', INK), (10, 5.3, 'alegría', INK),
                       (2, 3.2, 'tristeza', INK), (3.4, 1.7, 'abatimiento', INK), (4.8, 2.5, 'aburrimiento', INK), (9.7, 3.1, 'satisfacción', INK), (8.6, 1.8, 'calma', INK)):
        txt(ax, x, y, t, 11.4, c, weight='bold')
    from matplotlib.patches import Ellipse
    ax.add_patch(Ellipse((2.7, 6.78), 2.7, 1.8, fill=False, ec=A, lw=1.8, ls='--')); txt(ax, 4.95, 6.95, 'vecinas,\npero una huye\ny otra encara', 8.8, A)
    save(fig, 'circumplejo.png')

if want('asimetria-hedonica'):
    fig, ax = plt.subplots(figsize=(6.4, 3.7)); clean(ax); x = np.linspace(0, 10, 200)
    ax.plot(x, .9 * np.exp(-.45 * x) + .08, color=G, lw=3); ax.plot(x, -.85 * np.exp(-.05 * x), color=A, lw=3); ax.axhline(0, color=MUTE, lw=1)
    ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Tiempo, mientras la causa continúa', fontsize=10); ax.set_ylabel('Intensidad', fontsize=10); ax.set_ylim(-1.12, 1.12)
    ax.text(3.2, .5, 'El placer repetido se apaga', color=G, fontsize=11, weight='bold'); ax.text(3.2, -.95, 'El malestar puede persistir', color=A, fontsize=11, weight='bold'); note(ax, 'Curvas esquemáticas, a partir de Frijda (1988)', -.17); save(fig, 'asimetria-hedonica.png')

if want('teorias-perro'):
    fig, ax = canvas(9.6, 5.6, 20, 11.4)
    txt(ax, 10, 11, 'Un perro suelto se acerca corriendo', 12, INK, weight='bold')
    rows = [('James-Lange', P, ['Perro', 'Tiembla el cuerpo', 'Miedo']), ('Cannon-Bard', T, ['Perro', 'Cuerpo y miedo,\na la vez']), ('Schachter-Singer', V, ['Perro', 'Activación', '«Es por el perro»', 'Miedo']),
            ('Lazarus', G, ['Perro', '¿Me afecta?\n¿Puedo con ello?', 'Miedo o calma,\ny cuerpo']), ('Barrett', A, ['Señales del cuerpo\ny contexto', 'Predicción con el\nconcepto «miedo»', 'Vivencia\nde miedo'])]
    for k, (n, c, st) in enumerate(rows):
        y = 9.7 - 2.05 * k; box(ax, 2.1, y, 3.9, 1.5, n, c, 10.6); x = 4.6
        ws = {2: [3.2, 5.4], 3: [4.3, 4.6, 4.3], 4: [2.6, 3.2, 3.9, 2.4]}[len(st)]
        for j, (s, w) in enumerate(zip(st, ws)):
            box(ax, x + w / 2, y, w, 1.5, s, SOFT, 9.8, INK, True, c)
            if j < len(st) - 1: arr(ax, (x + w + .05, y), (x + w + .85, y), c, lw=1.8)
            x += w + .9
    save(fig, 'teorias-perro.png')

if want('triuno-red'):
    fig, ax = canvas(7.8, 4, 15.6, 8); ax.set_aspect('equal'); from matplotlib.patches import Ellipse
    for w, h, c in ((6.2, 5.4, '#D8E4EC'), (4.2, 3.6, '#EFD3CB'), (2.2, 1.8, '#D3E6D9')): ax.add_patch(Ellipse((3.6, 3.7), w, h, fc=c, ec=MUTE, lw=1))
    txt(ax, 3.6, 5.95, '«racional»', 9.2); txt(ax, 3.6, 5.02, '«emocional»', 9.2); txt(ax, 3.6, 4.12, '«reptil»', 8.2)
    ax.plot([.7, 6.5], [1.2, 6.2], color=A, lw=4, alpha=.85); ax.plot([.7, 6.5], [6.2, 1.2], color=A, lw=4, alpha=.85)
    txt(ax, 3.6, 7.5, 'Tres capas apiladas', 11, A, weight='bold'); txt(ax, 11.6, 7.5, 'Una red', 11, P, weight='bold')
    N = {'prefrontal': (9.4, 5.7), 'parietal': (13.8, 5.7), 'ínsula': (11.6, 3.9), 'amígdala': (9.4, 2), 'tronco del\nencéfalo': (13.8, 2)}
    for a, b in (('prefrontal', 'parietal'), ('prefrontal', 'ínsula'), ('prefrontal', 'amígdala'), ('ínsula', 'amígdala'), ('ínsula', 'parietal'), ('amígdala', 'tronco del\nencéfalo'), ('ínsula', 'tronco del\nencéfalo')):
        (x1, y1), (x2, y2) = N[a], N[b]; dx, dy = x2 - x1, y2 - y1
        k = min(1.42 / abs(dx) if dx else 9, .7 / abs(dy) if dy else 9)  # hasta el borde de la caja
        ax.add_patch(FancyArrowPatch((x1 + dx * k, y1 + dy * k), (x2 - dx * k, y2 - dy * k), arrowstyle='<|-|>', mutation_scale=10, color=MUTE, lw=1.6, shrinkA=0, shrinkB=0))
    for n, (x, y) in N.items(): box(ax, x, y, 2.5, 1.05, n, P, 9)
    txt(ax, 3.6, .4, 'modelo descartado', 9.8, MUTE); txt(ax, 11.6, .4, 'conexiones en ambos sentidos', 9.8, MUTE); save(fig, 'triuno-red.png')

if want('cuatro-ramas'):
    fig, ax = canvas(9, 4.8, 18, 9.6)
    for k, (t, q, c) in enumerate((('1 Percibir', '¿Qué siente?\n¿Qué siento?', G), ('2 Facilitar', '¿Me ayuda este\nánimo a pensar?', T), ('3 Comprender', '¿De dónde viene\ny en qué cambiará?', V), ('4 Manejar', '¿Qué hago\ncon ello?', P))):
        x = 2.3 + 4.45 * k; h = 1.9 + 1.35 * k
        ax.add_patch(Rectangle((x - 2.15, 1.5), 4.3, h, color=c)); txt(ax, x, 1.5 + h - .6, t, 12, 'white', weight='bold'); txt(ax, x, 1.5 + h + .8, q, 10, INK)
    for x, t, c in ((4.5, 'Área experiencial', T), (13.4, 'Área estratégica', P)): ax.plot([x - 4.2, x + 4.2], [1.15, 1.15], color=c, lw=3); txt(ax, x, .55, t, 11.4, c, weight='bold')
    save(fig, 'cuatro-ramas.png')

if want('cascada'):
    fig, ax = canvas(8.4, 3.2, 17, 6.2)
    for k, (t, d, c) in enumerate((('Percibir', 'responsabilidad', G), ('Comprender', 'capacidad\ncognitiva', V), ('Regular', 'neuroticismo\n(relación inversa)', P), ('Desempeño', None, A))):
        x = 2.1 + 4.25 * k; box(ax, x, 4.8, 3.3, 1.5, t, c, 11.4)
        if k < 3: arr(ax, (x + 1.75, 4.8), (x + 2.5, 4.8), INK, lw=2.2, ms=15); box(ax, x, 1.5, 3.5, 1.5, d, SOFT, 9.8, INK, False, c); arr(ax, (x, 2.35), (x, 3.95), c, ls='--')
    save(fig, 'cascada.png')

if want('ramas-inteligencia'):
    corr('ramas-inteligencia.png', ['Percibir', 'Facilitar', 'Comprender', 'Manejar'], [.20, .19, .43, .20], [G, T, V, P], 'Correlación corregida (ρ)', 'Olderbak et al. (2019): 352 efectos, n = 15.333', mx=.54)

if want('teique-factores'):
    fig, ax = canvas(7, 4.2, 14, 8)
    for x, y, c, t, d in ((3.1, 6.3, G, 'Bienestar', 'optimismo'), (10.9, 6.3, P, 'Autocontrol', 'manejo del estrés'), (3.1, 1.7, V, 'Emocionalidad', 'empatía'), (10.9, 1.7, A, 'Sociabilidad', 'asertividad')):
        box(ax, x, y, 5.6, 1.9, f'{t}\nej.: {d}', c, 10.8); arr(ax, (x + (1.2 if x < 7 else -1.2), y + (-1.05 if y > 4 else 1.05)), (7 + (-1.3 if x < 7 else 1.3), 4 + (.75 if y > 4 else -.75)), c)
    box(ax, 7, 4, 5.4, 1.4, 'IE como rasgo: cómo te ves', INK, 10.8); save(fig, 'teique-factores.png')

if want('tres-niveles'):
    fig, ax = canvas(7.4, 4, 14, 7.6)
    txt(ax, 7, 7.2, 'Una discusión con tu hermana', 11.4, INK, weight='bold')
    for k, (t, d, c) in enumerate((('Lo que sé', '«Gritar empeora las cosas»', G), ('Lo que puedo hacer', 'Hablar bajo si me lo propongo', P), ('Lo que suelo hacer', 'Subir la voz a los dos minutos', A))):
        y = 5.8 - 2.15 * k; box(ax, 2.9, y, 5.2, 1.6, t, c, 11.4); box(ax, 9.9, y, 7.6, 1.6, d, SOFT, 11, INK, False, c)
    save(fig, 'tres-niveles.png')

if want('tmms-perfiles'):
    fig, ax = plt.subplots(figsize=(7, 3.8)); clean(ax); D = [(3, 1, 1), (2, 3, 3), (1, 2, 2)]
    for j, (n, c) in enumerate((('atención', A), ('claridad', P), ('reparación', G))): ax.bar(np.arange(3) + (j - 1) * .26, [d[j] for d in D], .24, color=c, label=n)
    ax.set_xticks(range(3)); ax.set_xticklabels(['Perfil A\nda vueltas y no\nsabe salir', 'Perfil B\nse atiende\ny se entiende', 'Perfil C\npresta poca\natención'], fontsize=10, color=INK)
    ax.set_yticks([1, 2, 3]); ax.set_yticklabels(['bajo', 'medio', 'alto'], fontsize=10); ax.set_ylim(0, 3.9); ax.legend(frameon=False, ncol=3, fontsize=10, loc='upper center'); note(ax, 'Perfiles inventados para practicar la lectura', -.36); save(fig, 'tmms-perfiles.png')

if want('mismo-metodo'):
    corr('mismo-metodo.png', ['La misma persona\nvalora IE y liderazgo', 'Los valoran\npersonas distintas'], [.59, .12], [A, P], 'Relación entre IE y liderazgo', 'Harms y Credé (2010): 62 muestras', w=5.8, mx=.72)

if want('quien-puntua'):
    table('quien-puntua.png', ['Criterio', '¿A quién se pregunta?', 'Ventaja', 'Riesgo'],
          [['Consenso', 'a la mayoría de\nla muestra', 'fácil de obtener', 'premia la norma y no\nreconoce al que sabe más'], ['Expertos', 'a especialistas\nen emoción', 'más fundado que\nel voto popular', 'los expertos comparten\ncultura y teoría'],
           ['Respuesta\nverídica', 'a los estudios\npublicados', 'se puede justificar\ncada acierto', 'depende de lo que la\ninvestigación sepa hoy']],
          [2.6, 3.8, 3.8, 4.6], [P, V, G, A], w=9, rh=.95, fs=10.2, hfs=10.8)

if want('proceso-gross'):
    fig, ax = canvas(9.8, 3.9, 21, 8)
    for k, (t, d, c) in enumerate((('Elegir la\nsituación', 'apuntarse a\nexponer primero', G), ('Modificarla', 'llevar un guion\ny probar la sala', T), ('Dirigir la\natención', 'mirar a una\ncara amable', V), ('Cambiar la\ninterpretación', '«los nervios me\npreparan»', P), ('Modular la\nrespuesta', 'respirar despacio,\nbajar los hombros', A))):
        x = 2.2 + 4.15 * k; box(ax, x, 6.3, 3.5, 1.7, t, c, 11); box(ax, x, 3.7, 3.7, 1.9, d, SOFT, 9.8, INK, False, c)
        if k < 4: arr(ax, (x + 1.8, 6.3), (x + 2.35, 6.3), INK, lw=2)
    ax.plot([.4, 16.4], [2, 2], color=G, lw=3); ax.plot([16.9, 20.6], [2, 2], color=A, lw=3); txt(ax, 8.4, 1.3, 'antes de que la emoción se despliegue del todo', 10.4, G, weight='bold'); txt(ax, 18.75, 1.3, 'cuando ya está aquí', 10.4, A, weight='bold')
    save(fig, 'proceso-gross.png')

if want('estrategias-efecto'):
    L = ['Reinterpretar', 'Ocultar la expresión', 'Distraerse', 'Suprimir la vivencia', 'Concentrarse en la emoción']; D = [.36, .32, .27, -.04, -.26]
    fig, ax = plt.subplots(figsize=(7, 3.7)); clean(ax); ax.spines['left'].set_visible(False); y = np.arange(5)[::-1]; ax.barh(y, D, color=[P, V, G, MUTE, A], height=.6); ax.axvline(0, color=INK, lw=1)
    for yy, l, d in zip(y, L, D):
        ax.text(d + (.012 if d > 0 else -.012), yy, dec(d).replace('-', '−'), ha='left' if d > 0 else 'right', va='center', fontsize=11, weight='bold', color=INK)
        ax.text(-.012 if d > 0 else .012, yy, l, ha='right' if d > 0 else 'left', va='center', fontsize=10.4, color=INK)
    ax.set_yticks([]); ax.set_xlim(-.42, .46); comma(ax.xaxis); ax.set_xlabel('Efecto sobre la emoción (d); a la derecha, funciona', fontsize=9.8); note(ax, 'Webb et al. (2012): 306 comparaciones experimentales', -.28); save(fig, 'estrategias-efecto.png')

if want('satisfaccion-ie'):
    corr('satisfaccion-ie.png', ['Capacidad', 'Autoinforme', 'Mixta'], [.08, .32, .39], [P, V, A], 'Relación con la satisfacción', 'Miao et al. (2017), metaanálisis', mx=.5)

if want('notas-ie'):
    corr('notas-ie.png', ['Capacidad', 'Autoevaluada', 'Mixta'], [.24, .12, .19], [P, V, A], 'Relación con las notas (ρ)', 'MacCann et al. (2020): N = 42.529', mx=.34)

if want('percentil-sel'):
    fig, ax = plt.subplots(figsize=(6.4, 3.6)); clean(ax); x = np.linspace(-3.4, 3.4, 400); f = np.exp(-x ** 2 / 2); z = .279
    ax.fill_between(x, f, color='#D8E4EC', lw=0); ax.plot(x, f, color=P, lw=2); m = (x >= 0) & (x <= z); ax.fill_between(x[m], f[m], color=G, lw=0)
    for v, c in ((0, MUTE), (z, G)): ax.plot([v, v], [0, 1.08], color=c, lw=2)
    ax.text(-.12, 1.1, 'percentil 50\nsin programa', ha='right', fontsize=10.4, color=INK); ax.text(z + .12, 1.1, 'percentil 61\ncon programa', ha='left', fontsize=10.4, color='#2F6E48', weight='bold')
    ax.set_ylim(0, 1.42); ax.set_yticks([]); ax.set_xticks([]); ax.set_xlabel('Rendimiento académico', fontsize=10); note(ax, 'Durlak et al. (2011): ganancia media de 11 puntos percentiles, sobre una curva normal', -.17); save(fig, 'percentil-sel.png')

if want('lado-oscuro'):
    fig, ax = canvas(7.6, 3.8, 15, 7.4); box(ax, 2.6, 3.9, 4.6, 2, 'Sabe regular\nemociones', P, 11.6)
    for y, c, a, b in ((5.9, G, 'con identidad\nmoral', 'más conducta\nprosocial'), (1.9, A, 'con rasgos\nmaquiavélicos', 'más conducta\ndañina')):
        box(ax, 7.9, y, 3.8, 1.8, a, SOFT, 10.6, INK, True, c); box(ax, 12.7, y, 4, 1.8, b, c, 11); arr(ax, (5, 3.9), (5.9, y), c, lw=2); arr(ax, (9.9, y), (10.6, y), c, lw=2)
    save(fig, 'lado-oscuro.png')

if want('ia-test'):
    bars('ia-test.png', ['Seis modelos\nde lenguaje', 'Personas'], [81, 56], [V, G], 'Aciertos medios', w=5.6, h=3.7, src='Schlegel et al. (2025): cinco pruebas de IE. Acertar no demuestra sentir', mx=100)
