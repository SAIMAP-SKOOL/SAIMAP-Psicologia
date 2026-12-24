"""Figuras propias del temario de Sexualidad y Sexología Clínica. python tools/figuras.py → img/*"""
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



from matplotlib.patches import Ellipse, Polygon, Wedge
from matplotlib.lines import Line2D
import math
LP, LA, LG, LY, LV = '#E6EEF4', '#F9E9E5', '#EAF4ED', '#FBF1DC', '#EEE8F4'


def vb(name, labs, vals, cols, ylab, src, w=6.6, h=3.7, fmt=pct, top=None, pctax=True, y=-.24):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); m = top or max(vals) * 1.18
    ax.bar(range(len(vals)), vals, color=cols, width=.62)
    for i, v in enumerate(vals): ax.text(i, v + m * .015, fmt(v), ha='center', fontsize=10, weight='bold', color=INK)
    ax.set_xticks(range(len(labs))); ax.set_xticklabels(labs, fontsize=8.6, color=INK); ax.set_ylabel(ylab, fontsize=8.6); ax.set_ylim(0, m)
    ax.yaxis.set_major_formatter(FuncFormatter((lambda v, p: f'{v:.0f} %') if pctax else (lambda v, p: f'{v:.1f}'.replace('.', ','))))
    note(ax, src, y); save(fig, name)


def hb(name, labs, vals, cols, xlab, src, w=6.6, h=3.4, fmt=pct, mx=None, y=-.26, pctax=True):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); L = labs[::-1]; v = vals[::-1]; c = cols[::-1] if isinstance(cols, list) else cols; m = mx or max(vals) * 1.17
    ax.barh(range(len(v)), v, color=c, height=.64)
    for i, a in enumerate(v): ax.text(a + m * .01, i, fmt(a), va='center', fontsize=9, weight='bold', color=INK)
    ax.set_yticks(range(len(v))); ax.set_yticklabels(L, fontsize=8.8, color=INK); ax.set_xlim(0, m); ax.set_xlabel(xlab, fontsize=8.6)
    ax.xaxis.set_major_formatter(FuncFormatter((lambda q, p: f'{q:.0f} %') if pctax else (lambda q, p: f'{q:.1f}'.replace('.', ','))))
    if not pctax: ax.set_xticks([0, .1, .2, .3, .4])
    note(ax, src, y); save(fig, name)


def ring(ax, cx, cy, R, items, cols, w=3.4, h=1.1, fs=9, rx=1.35):
    n = len(items); P_ = [(cx + rx * R * math.sin(2 * math.pi * i / n), cy + R * math.cos(2 * math.pi * i / n)) for i in range(n)]
    for i in range(n):
        a, b = P_[i], P_[(i + 1) % n]; dx, dy = b[0] - a[0], b[1] - a[1]
        def edge(p, dx, dy):
            s = min((w / 2 + .12) / abs(dx) if dx else 9, (h / 2 + .12) / abs(dy) if dy else 9); return (p[0] + dx * s, p[1] + dy * s)
        arr(ax, edge(a, dx, dy), edge(b, -dx, -dy), lw=1.8, ms=14)
    for p, t, c in zip(P_, items, cols): box(ax, p[0], p[1], w, h, t, c, fs)


if want('capas'):
    fig, ax = canvas(7.2, 4, 14, 8)
    for i, (a, b, c, l) in enumerate((('Cuerpo', 'Cromosomas, hormonas, genitales', P, LP), ('Identidad', 'Cómo me vivo: mujer, hombre, no binaria…', V, LV), ('Expresión', 'Cómo me muestro: ropa, gestos, nombre', T, '#E5F1F3'), ('Orientación', 'Quién me atrae, o si nadie me atrae', A, LA), ('Conducta', 'Lo que hago, o decido no hacer', G, LG))):
        y = 7.2 - i * 1.45; ax.add_patch(FancyBboxPatch((.1, y - .55), 13.8, 1.1, boxstyle='round,pad=0.02,rounding_size=.15', fc=l, ec='none'))
        box(ax, 2, y, 3.6, 1.1, a, c, 11); txt(ax, 4.3, y, b, 10, ha='left')
    txt(ax, 7, .35, 'Ninguna capa permite adivinar las demás', 10, INK, weight='bold'); save(fig, 'capas-sexualidad.png')

if want('linea'):
    fig, ax = canvas(9.4, 3.5, 19, 7)
    ev = [('1886', 'Krafft-Ebing\ncataloga\n«desviaciones»', MUTE), ('1905', 'Freud\nsexualidad\ninfantil', V), ('1919', 'Hirschfeld\ninstituto en\nBerlín', T), ('1948\ny 1953', 'Kinsey\nentrevistas', G), ('1966', 'Masters y\nJohnson\nlaboratorio', P), ('1979', 'Kaplan\nel deseo', A), ('2000', 'Basson\nmodelo\ncircular', Y), ('2022', 'CIE-11\nen vigor', P)]
    ax.plot([.4, 18.6], [3.5, 3.5], color=MUTE, lw=3, zorder=0)
    for i, (d, t, c) in enumerate(ev):
        x = 1.4 + i * 2.31; box(ax, x, 3.5, 1.75, 1.15, d, c, 9.5); up = i % 2 == 0; txt(ax, x, 5.5 if up else 1.5, t, 9)
        ax.plot([x, x], [4.1, 4.7] if up else [2.9, 2.35], color=MUTE, lw=1)
    save(fig, 'linea-historia-sexologia.png')

if want('intersex'):
    fig, ax = plt.subplots(figsize=(6.6, 3.2)); clean(ax); ax.barh([1, 0], [1700, 18], color=[P, A], height=.55)
    ax.text(1730, 1, '1.700\n(1,7 %)', va='center', weight='bold', color=INK); ax.text(50, 0, '18 (0,018 %)', va='center', weight='bold', color=INK)
    ax.set_yticks([1, 0]); ax.set_yticklabels(['Definición amplia:\ncualquier variación', 'Definición estricta:\ncromosomas y genitales no\ncoinciden o son ambiguos'], fontsize=8.6, color=INK); ax.set_xlim(0, 2050)
    ax.xaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:,.0f}'.replace(',', '.'))); ax.set_xlabel('Personas por cada 100.000', fontsize=8.6); note(ax, 'Según Sax (2002)', -.3); save(fig, 'intersexualidad-definicion.png')

if want('kinsey'):
    fig, ax = canvas(9.2, 3.8, 20, 8.2)
    txt(ax, 4.6, 7.7, 'Kinsey: una sola línea', 11, P, weight='bold'); txt(ax, 14.8, 7.7, 'Klein: varias dimensiones y momentos', 11, A, weight='bold')
    import matplotlib.colors as mc
    for i in range(7):
        k = i / 6; col = tuple(np.array(mc.to_rgb(P)) * (1 - k) + np.array(mc.to_rgb(A)) * k); box(ax, .9 + i * 1.25, 4.6, 1.1, 1.3, str(i), col, 13)
    txt(ax, .3, 3.2, 'Solo\nheterosexual', 9, ha='left'); txt(ax, 9, 3.2, 'Solo\nhomosexual', 9, ha='right'); txt(ax, 4.65, 3.2, 'Bisexual', 9)
    for j, h in enumerate(('Pasado', 'Presente', 'Ideal')): box(ax, 14 + j * 2.35, 6.3, 2.2, .9, h, A, 9.5)
    for i, r in enumerate(('Atracción', 'Conducta', 'Identidad')):
        y = 5 - i * 1.3; box(ax, 11.4, y, 2.6, 1.1, r, P, 9.5)
        for j in range(3): box(ax, 14 + j * 2.35, y, 2.2, 1.1, '1–7', LA, 9, MUTE, False)
    txt(ax, 14.8, 1.2, 'Versión reducida: la original tiene siete filas', 8.4, MUTE); txt(ax, 4.65, 1.2, 'Mide de 0 a 6', 8.4, MUTE); save(fig, 'escala-kinsey-klein.png')

if want('definiciones'):
    table('definiciones-salud-sexual.png', ['Propuesta', 'Qué añade'], [['OMS, 1975', 'Integra lo físico, lo emocional, lo intelectual y lo social'], ['SIECUS, Lottes, OPS,\nSurgeon General', 'Información, relaciones, responsabilidad y acceso a servicios'], ['Robinson et al., 2002', 'Un modelo práctico de diez componentes'], ['OMS, 2006', 'Bienestar y placer, sin coacción, y respeto de los derechos']], [4.4, 10], [P, A], 8.6, .78, 9.4, 10.5)

if want('frecuencia'):
    hb('frecuencia-sexual-espana.png', ['A diario', 'Cada 2–3 días', 'Una vez por semana', 'Cada 2–3 semanas', 'Una vez al mes', 'Menos de una al mes', 'Ninguna'], [3.0, 19.8, 23.2, 13.3, 9.0, 8.1, 23.1], [P, P, A, P, P, P, MUTE], 'Personas que han tenido relaciones alguna vez', 'ENSS II (2025). Relaciones en los últimos 12 meses', h=3.8, y=-.22)

if want('satisfaccion'):
    v = [88.1, 86.0, 87.6, 84.9, 80.6, 74.7, 69.5, 51.3]; L = SAT_L if 'SAT_L' in globals() else ['16–19', '20–24', '25–34', '35–44', '45–54', '55–64', '65–74', '75+']
    fig, ax = plt.subplots(figsize=(6.8, 3.6)); clean(ax); ax.plot(L, v, color=P, lw=2.6, marker='o', ms=7)
    for i, a in enumerate(v): ax.text(i + (.12 if i == 7 else 0), a + (3 if i < 7 else -8), pct(a), ha='center', fontsize=8.8, weight='bold', color=INK)
    ax.set_ylim(0, 100); ax.set_ylabel('Muy o bastante satisfechas', fontsize=8.6); ax.set_xlabel('Edad', fontsize=8.6); ax.yaxis.set_major_formatter(FuncFormatter(lambda q, p: f'{q:.0f} %')); note(ax, 'ENSS II (2025)', -.24); save(fig, 'satisfaccion-edad-espana.png')

if want('femenino'):
    fig, ax = canvas(7.2, 4.9, 14, 9.6)
    ROSA, RO2, BL = '#E9B7AC', '#C8553D', 'white'
    for s in (-1, 1):
        t_ = np.linspace(0, 1, 60); x = 7 + s * (1.5 + 3.6 * t_); yy = 7.35 + .75 * np.sin(np.pi * t_ * .9) - .55 * t_ ** 3
        for lw, c in ((13, RO2), (10, ROSA), (2, BL)): ax.plot(x, yy, color=c, lw=lw, solid_capstyle='round', zorder=2)
        for k in range(5):
            ax.plot([7 + s * 5.1, 7 + s * (5.35 + .12 * (2 - abs(k - 2)))], [yy[-1], yy[-1] - .75 + k * .22 - .1], color=RO2, lw=3, solid_capstyle='round', zorder=1)
        ax.add_patch(Ellipse((7 + s * 4.3, 5.75), 1.7, 1.15, fc='#F3DDA9', ec=Y, lw=1.8, zorder=3))
        for q in ((-.4, .1), (.05, -.2), (.4, .15)): ax.add_patch(Circle((7 + s * 4.3 + q[0], 5.75 + q[1]), .13, fc=Y, ec='none', zorder=4))
        ax.plot([7 + s * 1.35, 7 + s * 3.45], [6.6, 5.85], color=MUTE, lw=2.2, zorder=1)
    ax.add_patch(Polygon([(5.3, 7.7), (6.1, 8.15), (7.9, 8.15), (8.7, 7.7), (8.5, 6.6), (7.75, 4.6), (7.75, 3.55), (6.25, 3.55), (6.25, 4.6), (5.5, 6.6)], closed=True, fc=ROSA, ec=RO2, lw=1.8, zorder=3, joinstyle='round'))
    ax.add_patch(Polygon([(5.95, 7.4), (8.05, 7.4), (7.18, 4.9), (7.1, 3.55), (6.9, 3.55), (6.82, 4.9)], closed=True, fc=BL, ec=RO2, lw=1.2, zorder=4, joinstyle='round'))
    for s in (-1, 1): ax.add_patch(Polygon([(7 + s * .95, 4.0), (7 + s * 1.3, 3.9), (7 + s * 1.05, .7), (7 + s * .75, .7)], closed=True, fc=ROSA, ec=RO2, lw=1.4, zorder=2))
    def lab(t, xy, to, ha): txt(ax, xy[0], xy[1], t, 10, INK, ha=ha, weight='bold'); ax.plot([xy[0] + (.1 if ha == 'left' else -.1) * -1, to[0]], [xy[1], to[1]], color=INK, lw=.8, zorder=6)
    lab('Trompa', (1.4, 9.1), (3.6, 8.1), 'right'); lab('Ovario', (1.6, 4.3), (2.3, 5.4), 'right'); lab('Útero', (10.6, 9.2), (8.3, 7.8), 'left'); lab('Endometrio', (10.6, 4.3), (7.75, 6.8), 'left'); lab('Cuello', (10.6, 3.3), (7.5, 4), 'left'); lab('Vagina', (10.6, 1.9), (7.3, 2), 'left')
    ax.set_xlim(-.4, 14); save(fig, 'aparato-femenino-interno.png')

if want('clitoris'):
    fig, ax = canvas(6.6, 4.6, 13, 9)
    for s in (-1, 1):
        t_ = np.linspace(0, 1, 60)
        ax.plot(6.5 + s * (.35 + 3.1 * t_ ** .8), 7 - 5.4 * t_ ** 1.25, color=V, lw=13, solid_capstyle='round', zorder=2)
        ax.add_patch(Ellipse((6.5 + s * 1.25, 3.5), 1.15, 3.7, angle=s * 9, fc=G, ec='none', zorder=3))
    ax.plot([6.5, 6.5], [6.9, 7.7], color=P, lw=26, solid_capstyle='round', zorder=4); ax.add_patch(Ellipse((6.5, 6.15), .95, .8, fc=A, ec='none', zorder=5))
    ax.add_patch(Circle((6.5, 4.75), .16, fc='white', ec=INK, lw=1.2, zorder=5)); ax.add_patch(Ellipse((6.5, 3.1), .75, 1.7, fc='white', ec=INK, lw=1.2, zorder=5))
    for t, xy, to, c in (('Glande\n(lo único visible)', (10.4, 6.6), (7, 6.2), A), ('Cuerpo', (10.4, 8.2), (7, 7.6), P), ('Raíces', (1.6, 4.6), (4, 4.3), V), ('Bulbos', (11, 4.2), (8.2, 3.9), G), ('Uretra', (1.6, 6.6), (6.3, 4.8), INK), ('Entrada de\nla vagina', (1.8, 1.2), (6.2, 2.7), INK)):
        txt(ax, *xy, t, 10, c, weight='bold'); s = 1 if xy[0] > 6.5 else -1; ax.plot([xy[0] - s * (1.75 if 'único' in t else 1.05 if 'Entrada' in t else .85), to[0]], [xy[1], to[1]], color=MUTE, lw=.9, zorder=6)
    txt(ax, 6.5, .2, 'Vista de frente. Esquema simplificado, sin escala', 8, MUTE); save(fig, 'clitoris-completo.png')

if want('recorrido'):
    fig, ax = canvas(9.4, 3.4, 20, 7)
    for i, (a, b) in enumerate((('Túbulos\nseminíferos', 'se fabrican'), ('Epidídimo', 'maduran\ny esperan'), ('Conducto\ndeferente', 'suben\n(aquí corta la\nvasectomía)'), ('Conducto\neyaculador', 'se mezclan'), ('Uretra', 'salen'))):
        x = 2 + i * 4; box(ax, x, 3.3, 3, 1.4, a, P, 10); txt(ax, x, 1.4, b, 9.2)
        if i: arr(ax, (x - 2.45, 3.3), (x - 1.55, 3.3), lw=2, ms=15)
    box(ax, 12, 6.1, 4.4, 1.2, 'Vesículas seminales\nunos dos tercios del semen', A, 8.8); arr(ax, (12.6, 5.45), (13.6, 4.1), A, lw=1.8)
    box(ax, 17, 6.1, 4.2, 1.2, 'Próstata\nalrededor de un cuarto', G, 8.8); arr(ax, (17.4, 5.45), (17.9, 4.1), G, lw=1.8)
    box(ax, 18.2, .1, 3.4, .9, 'Glándulas de Cowper', V, 8.8); arr(ax, (19.5, .6), (19.2, 2.5), V, lw=1.8); ax.set_ylim(-.5, 7)
    save(fig, 'recorrido-espermatozoide.png')

if want('homologias'):
    table('homologias.png', ['En la mayoría de mujeres', 'En la mayoría de hombres'], [['Glande del clítoris', 'Glande del pene'], ['Cuerpos del clítoris', 'Cuerpos cavernosos'], ['Bulbos vestibulares', 'Cuerpo esponjoso'], ['Labios mayores', 'Escroto'], ['Glándulas de Skene', 'Próstata']], [6, 6], [A, P], 6.6, .56, 10, 10.5)

if want('modelos-respuesta'):
    fig, axs = plt.subplots(1, 3, figsize=(10.8, 4.4), gridspec_kw=dict(width_ratios=[1, .75, 1.5]))
    ax = axs[0]; x = np.array([0, 1, 2, 3, 4, 4.6, 5, 5.4, 6, 7, 8]); y = np.array([0, 1.2, 3, 4.6, 5.2, 5.6, 7.6, 5.6, 3, 1, .1])
    from scipy.interpolate import PchipInterpolator as Pch
    xs = np.linspace(0, 8, 200); ax.plot(xs, Pch(x, y)(xs), color=P, lw=2.8); ax.set_title('Masters y Johnson (1966)', color=P, weight='bold')
    for a, b, t in ((1.0, 4.3, 'Excitación'), (3.4, 6.1, 'Meseta'), (5, 8.2, 'Orgasmo'), (7, 3.2, 'Resolución')): txt(ax, a, b, t, 9)
    ax.set_xlim(-.4, 8.4); ax.set_ylim(-.3, 9)
    ax = axs[1]; ax.set_title('Kaplan (1979)', color=A, weight='bold'); ax.set_xlim(0, 8); ax.set_ylim(0, 9)
    for i, (t, c) in enumerate((('Deseo', A), ('Excitación', Y), ('Orgasmo', P))):
        box(ax, 4, 7.4 - i * 2.9, 5.6, 1.5, t, c, 11)
        if i: arr(ax, (4, 7.4 - i * 2.9 + 2.05), (4, 7.4 - i * 2.9 + .85), lw=2, ms=15)
    ax = axs[2]; ax.set_title('Basson (2000)', color=V, weight='bold'); ax.set_xlim(0, 15); ax.set_ylim(-.6, 9)
    ring(ax, 7.5, 4.2, 4, ['Neutralidad', 'Búsqueda\nde intimidad', 'Estímulo', 'Excitación', 'Deseo', 'Satisfacción'], [MUTE, V, T, Y, A, G], 3.5, 1.2, 9, 1.5)
    for ax in axs: ax.set_xticks([]); ax.set_yticks([]); [s.set_visible(False) for s in ax.spines.values()]
    save(fig, 'modelos-respuesta.png')

if want('eligen'):
    vb('modelos-que-eligen.png', ['Compuesto', 'Lineal', 'Basson,\nen parte', 'Ninguno'], [40.8, 28.7, 19.5, 10.9], [P, A, V, MUTE], 'Mujeres que eligen cada modelo', 'Nowosielski et al. (2016), Polonia')

if want('dual'):
    fig, ax = canvas(7.2, 3.8, 14, 7.6)
    for x, t, c, l, it in ((3.5, 'Acelerador', G, LG, ('Sentirse deseado', 'Tiempo sin prisa', 'Una caricia que gusta', 'Novedad', 'Confianza')), (10.5, 'Freno', A, LA, ('Cansancio', 'Miedo a no funcionar', 'Dolor', 'Una discusión pendiente', 'Que puedan oírnos'))):
        box(ax, x, 3.7, 6.6, 7, '', l); box(ax, x, 6.5, 6, 1, t, c, 12.5)
        for i, s in enumerate(it): txt(ax, x, 5.2 - i * 1.0, s, 10.2)
    save(fig, 'control-dual.png')

if want('solapado'):
    from scipy.stats import norm
    fig, ax = plt.subplots(figsize=(6.8, 3.6)); clean(ax); x = np.linspace(-3.6, 4.3, 400); f, m = norm.pdf(x), norm.pdf(x, .69)
    ax.plot(x, f, color=A, lw=2.4); ax.plot(x, m, color=P, lw=2.4); ax.fill_between(x, np.minimum(f, m), color=V, alpha=.25)
    ax.text(-1.3, .3, 'Mujeres', color=A, weight='bold', ha='right', fontsize=11); ax.text(2.0, .3, 'Hombres', color=P, weight='bold', fontsize=11); ax.text(.35, .13, 'Zona común\n≈ 73 %', ha='center', weight='bold', color=INK, fontsize=10.5)
    ax.set_yticks([]); ax.spines['left'].set_visible(False); ax.set_xticks([]); ax.set_ylim(0, .45); ax.set_xlabel('Impulso sexual   (menor → mayor)', fontsize=9); note(ax, 'Curvas teóricas calculadas con g = 0,69 (Frankenbach et al., 2022)', -.18); save(fig, 'impulso-solapado.png')

if want('brecha'):
    vb('brecha-orgasmo.png', ['Hombres\nheterosexuales', 'Hombres\ngais', 'Hombres\nbisexuales', 'Mujeres\nlesbianas', 'Mujeres\nbisexuales', 'Mujeres\nheterosexuales'], [95, 89, 88, 86, 66, 65], [P, P, P, A, A, A], 'Orgasmo siempre o casi siempre', 'Frederick et al. (2018), EE. UU.', 8.4, 3.7, y=-.27)

if want('ereccion-mec'):
    fig, ax = canvas(9.6, 3.2, 21, 6.8)
    for i, (t, c) in enumerate((('Estímulo\ntacto o mente', G), ('Nervio\nparasimpático', T), ('Óxido\nnítrico', V), ('GMPc', Y), ('El músculo\nse relaja', P), ('Entra sangre y se\ncierran las venas', A))):
        x = 1.75 + i * 3.5; box(ax, x, 4.8, 2.75, 1.5, t, c, 8.8 if i < 5 else 7.6)
        if i: arr(ax, (x - 2.1, 4.8), (x - 1.42, 4.8), lw=2, ms=14)
    box(ax, 12.25, 1.6, 3.4, 1.2, 'Enzima PDE5\nlo degrada', INK, 9); ax.plot([12.25, 12.25], [2.25, 3.95], color=INK, lw=2); ax.plot([11.7, 12.8], [3.95, 3.95], color=INK, lw=3)
    box(ax, 5.6, 1.6, 5, 1.2, 'Sildenafilo y similares\nfrenan a la enzima', A, 9); ax.plot([8.2, 10.35], [1.6, 1.6], color=A, lw=2.4); ax.plot([10.38, 10.38], [1.15, 2.05], color=A, lw=3)
    save(fig, 'mecanismo-ereccion.png')

if want('point'):
    table('point-and-shoot.png', ['Qué ocurre', 'Qué sistema manda', 'Médula'], [['Erección', 'Parasimpático', 'S2–S4'], ['Emisión', 'Simpático', 'T11–L2'], ['Expulsión', 'Somático (nervio pudendo)', 'S2–S4']], [4, 6, 3.2], [P, A, V], 6.8, .72, 10.5, 10.5)

if want('concordancia'):
    vb('concordancia.png', ['Hombres', 'Mujeres'], [.66, .26], [P, A], 'Correlación (r)', 'Chivers et al. (2010), 132 estudios. Excitación sentida y respuesta genital', 5.6, 3.6, dec, 1, False, -.17)

if want('espectador'):
    fig, ax = canvas(7.2, 4.4, 15, 9.2); ring(ax, 7.5, 4.7, 3.7, ['Un fallo', 'Me vigilo', 'Me excito menos', 'Otro fallo', 'Lo evito'], [A, Y, V, A, MUTE], 3.5, 1.15, 10)
    txt(ax, 7.5, 5.2, 'La terapia actúa aquí:', 9.6, G, weight='bold'); txt(ax, 7.5, 4.1, 'atender a lo que se siente,\nquitar la exigencia\ny dejar de evitar', 9.4); save(fig, 'circulo-espectador.png')

if want('comunicacion'):
    hb('comunicacion-funcion.png', ['Función sexual global', 'Orgasmo', 'Erección', 'Deseo', 'Menos dolor'], [.35, .23, .19, .16, .12], P, 'Correlación con la comunicación sexual (r)', 'Mallory et al. (2019), 48 estudios. Es asociación, no causa', fmt=dec, mx=.42, pctax=False)

if want('posparto'):
    vb('posparto-reanudar.png', ['6 semanas', '8 semanas', '12 semanas', '6 meses'], [41, 65, 78, 94], [Y, P, P, P], 'Ha intentado el sexo vaginal', 'McDonald y Brown (2013), Australia, 1.507 primerizas', top=110, y=-.18)

if want('tres-vias'):
    fig, ax = canvas(7.4, 4, 15, 8.2); box(ax, 7.5, 7.4, 5, 1.1, 'Enfermedad', INK, 12)
    for x, t, c, l, s in ((2.6, 'Cuerpo', P, LP, 'Nervios, vasos,\nhormonas, dolor,\ntratamientos'), (7.5, 'Mente', V, LV, 'Ánimo, miedo,\nimagen corporal'), (12.4, 'Relación', G, LG, 'Cuidador y pareja\na la vez, silencio,\ndistancia')):
        arr(ax, (7.5 + (x - 7.5) * .3, 6.75), (x, 5.75), lw=1.8); box(ax, x, 3.9, 4.6, 3.5, '', l); box(ax, x, 5.1, 4.2, 1, t, c, 11); txt(ax, x, 3.3, s, 10)
        arr(ax, (x, 2.05), (7.5 + (x - 7.5) * .5, 1.3), lw=1.8)
    box(ax, 7.5, .65, 10, 1, 'Vida sexual', A, 12); save(fig, 'tres-vias-enfermedad.png')

if want('dsm4'):
    table('dsm4-dsm5-cie11.png', ['', 'DSM-IV', 'DSM-5-TR', 'CIE-11'], [['Aversión al sexo', 'Diagnóstico propio', 'Desaparece', 'Desaparece'], ['Deseo y excitación\nen la mujer', 'Dos trastornos', 'Uno solo', 'Dos categorías'], ['Dispareunia\ny vaginismo', 'Dos trastornos', 'Uno solo: dolor\ngenitopélvico/penetración', 'Una categoría de dolor en la\npenetración; dispareunia aparte'], ['Duración', 'Sin mínimo', 'Unos 6 meses', 'Varios meses'], ['Personas trans', 'Trastorno de la\nidentidad de género', 'Disforia de género', 'Incongruencia de género,\nfuera de lo mental']], [3.4, 4, 4.4, 5.2], [INK, MUTE, P, G], 9.6, .82, 9, 10.5)

if want('problema'):
    fig, ax = plt.subplots(figsize=(6.6, 3.7)); clean(ax); x = np.arange(2)
    for o, v, c, l in ((-.2, [38.2, 22.8], Y, 'Algún problema'), (.2, [4.2, 3.6], A, 'Cumple criterios (duración, frecuencia, malestar)')):
        ax.bar(x + o, v, .37, color=c, label=l); [ax.text(i + o, a + .7, pct(a), ha='center', weight='bold', color=INK) for i, a in enumerate(v)]
    ax.set_xticks(x); ax.set_xticklabels(['Hombres', 'Mujeres'], fontsize=10, color=INK); ax.set_ylim(0, 50); ax.legend(frameon=False, fontsize=8.6, loc='upper right'); ax.yaxis.set_major_formatter(FuncFormatter(lambda q, p: f'{q:.0f} %')); note(ax, 'Mitchell et al. (2016), Reino Unido, 11.509 personas sexualmente activas', -.17); save(fig, 'de-problema-a-trastorno.png')

if want('placebo'):
    vb('placebo-deseo-femenino.png', ['Placebo', 'Tratamiento'], [3.62, 5.35], [MUTE, A], 'Mejora en el FSFI (puntos)', 'Weinberger et al. (2018). El placebo logra el 67,7 % de la mejora', 5.6, 3.6, dec, 6.4, False, -.17)

if want('corazon'):
    fig, ax = plt.subplots(figsize=(6.6, 3.3)); clean(ax); L = ['Mortalidad por cualquier causa', 'Ictus', 'Infarto', 'Eventos cardiovasculares']; v = [1.25, 1.39, 1.62, 1.44]
    ax.barh(L, [a - 1 for a in v], left=1, color=[MUTE, Y, A, P], height=.6); [ax.text(a + .015, i, dec(a), va='center', weight='bold', color=INK) for i, a in enumerate(v)]
    ax.axvline(1, color=INK, lw=1.2); ax.set_xlim(.95, 1.8); ax.set_xticks([1, 1.2, 1.4, 1.6]); comma(ax.xaxis); ax.tick_params(axis='y', labelcolor=INK); ax.set_xlabel('Riesgo relativo (1 = igual que sin disfunción eréctil)', fontsize=8.6); note(ax, 'Vlachopoulos et al. (2013), 92.757 participantes', -.3); save(fig, 'ereccion-aviso-corazon.png')

if want('tiempos'):
    fig, ax = plt.subplots(figsize=(9, 3.7)); clean(ax); ax.set_xlim(-.8, 31); ax.set_xticks(range(0, 31, 5)); ax.set_ylim(-.2, 5.6)
    for y, (a, b, t, c) in enumerate(((10, 30, 'Demasiado largo', MUTE), (7, 13, 'Deseable', G), (3, 7, 'Adecuado', P), (1, 2, 'Demasiado corto', A))):
        ax.barh(y + .3, b - a, left=a, color=c, height=.55); ax.text(b + .3, y + .3, f'{t}: {a}–{b}', va='center', fontsize=9.4, weight='bold', color=INK, bbox=dict(fc='white', ec='none', pad=1))
    for x, t, xt in ((1, '≈ 1\nprecoz\nprimaria', .4), (3, '≈ 3\nprecoz\nadquirida', 3.05), (5.4, '5,4\nmediana', 6)): ax.plot([x, x], [-.2, 4.25], color=INK, lw=1, ls='--', zorder=0); ax.text(xt, 4.35, t, ha='center', va='bottom', fontsize=8, color=INK, weight='bold')
    ax.set_yticks([]); ax.spines['left'].set_visible(False); ax.set_xlabel('Minutos desde la penetración', fontsize=9); note(ax, 'Barras: opinión de terapeutas (Corty y Guardiani, 2008). Mediana: Waldinger et al. (2005). Umbrales: Serefoglu et al. (2014)', -.24); save(fig, 'tiempos-eyaculacion.png')

if want('dolor'):
    fig, ax = canvas(8, 4.5, 17, 9.4); ring(ax, 6, 4.7, 3.7, ['Dolor', '«Algo va mal»', 'Tensión y\nevitación', 'Menos\nexcitación'], [A, Y, V, MUTE], 3.4, 1.3, 10, 1.05)
    arr(ax, (8.6, 2.6), (11.6, 2.6), G, lw=2.6, ms=18); box(ax, 14.2, 2.6, 4.8, 2.2, 'Salida:\nexposición\nacompañada', G, 10.5); txt(ax, 14.2, .75, 'Coito posible: 89 %\nfrente a 11 % en espera', 9.4, weight='bold'); save(fig, 'circulo-dolor.png')

if want('plissit'):
    fig, ax = canvas(9.2, 3.9, 20, 8.4)
    for i, (l, t, s, c, k) in enumerate((('P', 'Permiso', '«Muchas personas\nlo preguntan»', G, LG), ('LI', 'Información limitada', '«Lo que cuenta es muy\nfrecuente, y le explico\npor qué»', P, LP), ('SS', 'Sugerencias específicas', '«Esta semana, caricias\nsin buscar nada más»', V, LV), ('IT', 'Terapia intensiva', '«Trabajaremos esto\nen varias sesiones»', A, LA))):
        x = 2.5 + i * 5; h = 4.4 + i * 1.15; ax.add_patch(Rectangle((x - 2.4, 0), 4.8, h, fc=k, ec='none')); box(ax, x, h - .55, 4.8, 1.1, t, c, 9.6); txt(ax, x, h - 2.3, s, 9.2); txt(ax, x, .5, l, 13, c, weight='bold')
    txt(ax, .1, 8, 'Se atiende a menos personas en cada peldaño, con más formación', 9.6, INK, ha='left', weight='bold'); save(fig, 'escalera-plissit.png')

if want('focalizacion'):
    fig, ax = canvas(7, 4, 14, 8)
    for i, (t, c) in enumerate((('Caricias sin genitales ni pechos', G), ('Caricias también en genitales, sin buscar el orgasmo', T), ('Contacto genital sin penetración', P), ('Penetración sin movimiento', V), ('Penetración con movimiento', A))):
        y = 7.3 - i * 1.4; box(ax, .8, y, 1.1, 1.1, str(i + 1), c, 13); box(ax, 7.6, y, 12, 1.1, t, c, 10.5)
    txt(ax, 7, .5, 'Solo se avanza cuando el paso resulta cómodo para ambas personas', 9.4, weight='bold'); save(fig, 'focalizacion-pasos.png')

if want('anticonceptivos'):
    L = ['Implante', 'Vasectomía', 'DIU hormonal', 'Ligadura', 'DIU de cobre', 'Inyectable', 'Píldora, parche, anillo', 'Preservativo externo', 'Diafragma', 'Preservativo interno', 'Espermicida', 'Ningún método']; v = [.1, .15, .4, .5, .8, 4, 7, 13, 17, 21, 21, 85]
    F = {.1: '0,1 %', .15: '0,15 %', .4: '0,1–0,4 %'}
    hb('eficacia-anticonceptivos.png', L, v, [G] * 5 + [Y] * 2 + [A] * 4 + [MUTE], 'Embarazos en un año con uso típico', 'CDC (2024). Uso típico: el de la vida real, con olvidos y errores', 6.8, 4.8, lambda a: F.get(a, pct(a)), 97, -.15)

if want('prevencion'):
    fig, ax = canvas(9.4, 3.6, 20, 7.6)
    for i, (t, c, l, s) in enumerate((('Antes', P, LP, 'PrEP\nVacunas\nPrueba'), ('Durante', G, LG, 'Preservativo\nLubricante'), ('Después', A, LA, 'PEP antes\nde 72 horas\nPrueba'), ('Siempre', V, LV, 'Tratamiento:\nindetectable =\nintransmisible'))):
        x = 2.5 + i * 5; box(ax, x, 3.7, 4.6, 6.6, '', l); box(ax, x, 6.2, 4.2, 1.1, t, c, 12); txt(ax, x, 3.1, s, 10.6, linespacing=1.6)
        if 0 < i < 3: arr(ax, (x - 2.95, 6.2), (x - 2.15, 6.2), lw=2)
    save(fig, 'prevencion-combinada-vih.png')
