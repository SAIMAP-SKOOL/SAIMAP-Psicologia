"""Figuras propias del temario de Apego en la vida adulta. python3 tools/figuras.py → img/*"""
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
    if own:
        note(ax, src, -.24); save(fig, name)

def forest(name, rows, xlab, src, xlim, left, right, w=7.4, h=2.9):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); ax.spines['left'].set_visible(False)
    n = len(rows)
    for i, (l, m, a, b, c) in enumerate(rows):
        y = n - 1 - i; ax.plot([a, b], [y, y], color=c, lw=2.4); ax.plot(m, y, 's', color=c, ms=9)
        ax.text(m, y + .2, f'{dec(m)} ({dec(a)} a {dec(b)})'.replace('-', '−'), ha='center', fontsize=8.6, color=INK)
    ax.axvline(0, color=MUTE, ls='--', lw=1.1); ax.set_yticks(range(n)); ax.set_yticklabels([r[0] for r in rows][::-1], fontsize=9, color=INK); ax.tick_params(axis='y', length=0)
    ax.set_ylim(-.5, n - .35); ax.set_xlim(*xlim); comma(ax.xaxis); ax.set_xlabel(xlab, fontsize=8.6)
    note(ax, src, -.4 if n == 2 else -.3); save(fig, name)

def dot_panel(ax, x, y, w, h, c): ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.4))

# ---------- U1 ----------
if want('fig-sistema'):
    fig, ax = canvas(8.6, 4.9, 17, 9.8)
    box(ax, 8.5, 8.9, 7.4, 1.2, 'Amenaza, dolor, cansancio o separación', INK, 9.6)
    arr(ax, (8.5, 8.2), (8.5, 7.3)); box(ax, 8.5, 6.6, 8.2, 1.2, '¿Hay alguien disponible y sensible?', P, 10)
    arr(ax, (6.5, 5.9), (4, 4.7)); arr(ax, (10.5, 5.9), (13, 4.7)); txt(ax, 4.6, 5.65, 'sí', 10.5, G, weight='bold'); txt(ax, 14.6, 5.4, 'no, o no es seguro', 10, A, weight='bold')
    box(ax, 4, 3.9, 5.8, 1.3, 'Alivio: el refugio\nfunciona', G, 9.8); arr(ax, (4, 3.2), (4, 2.2)); box(ax, 4, 1.4, 5.8, 1.3, 'Volver a explorar\ndesde la base segura', G, 9.8)
    arr(ax, (12, 3.2), (10.9, 2.2)); arr(ax, (14, 3.2), (15, 2.2)); box(ax, 13, 3.9, 5.8, 1.3, 'Estrategia de repuesto', A, 9.8)
    box(ax, 10.7, 1.4, 3.7, 1.3, 'Insistir\n(hiperactivar)', Y, 9.2, tc=INK); box(ax, 15, 1.4, 3.7, 1.3, 'Alejarse\n(desactivar)', V, 9.2)
    note(ax, y=-.03); save(fig, 'fig-sistema.png')
if want('fig-tradiciones'):
    table('fig-tradiciones.png', ['', 'Tradición evolutiva', 'Tradición social'], [
        ('Origen', 'Bowlby, Ainsworth, Main', 'Hazan, Shaver, Mikulincer, Fraley'), ('Instrumento', 'Entrevista (AAI)', 'Cuestionario (ECR)'), ('Se fija en', 'cómo se cuenta la infancia', 'cómo se siente en sus relaciones'),
        ('Relación', 'sobre todo, los padres', 'sobre todo, la pareja'), ('Acceso', 'coherencia del relato', 'lo que la persona dice de sí')], [3, 6, 6], [MUTE, P, A], w=8.6)
# ---------- U2 ----------
if want('fig-mapa'):
    fig, ax = plt.subplots(figsize=(6.4, 6)); rng = np.random.default_rng(7)
    a, e = rng.normal(3.3, 1.25, 420), rng.normal(3.1, 1.2, 420); k = (a > 1) & (a < 7) & (e > 1) & (e < 7)
    ax.scatter(a[k], e[k], s=13, color=MUTE, alpha=.45, lw=0)
    for x, y, t, c in [(1.95, 1.35, 'SEGURO', G), (5.9, 1.35, 'PREOCUPADO', Y), (1.95, 6.65, 'DISTANCIANTE', V), (5.9, 6.65, 'TEMEROSO', A)]:
        ax.text(x, y, t, ha='center', va='center', fontsize=11, weight='bold', color=INK if c == Y else 'white', bbox=dict(boxstyle='round,pad=.35', fc=c, ec='none'))
    ax.axhline(4, color=MUTE, ls=':', lw=1); ax.axvline(4, color=MUTE, ls=':', lw=1); ax.set_xlim(1, 7); ax.set_ylim(1, 7); clean(ax)
    ax.set_xlabel('Ansiedad de apego  →', fontsize=10.5); ax.set_ylabel('Evitación  →', fontsize=10.5); ax.set_xticks([]); ax.set_yticks([])
    note(ax, 'Puntos simulados. Esquema ilustrativo, no datos', -.1); save(fig, 'fig-mapa.png')
if want('fig-equivalencias'):
    table('fig-equivalencias.png', ['Infancia\n(Situación Extraña)', 'Entrevista\n(AAI)', 'Cuestionario\n(cuatro prototipos)'], [
        ('Seguro', 'Seguro-autónomo', 'Seguro'), ('Evitativo', 'Distanciante', 'Distanciante'), ('Ambivalente', 'Preocupado', 'Preocupado'), ('Desorganizado', 'No resuelto (no equivale)', 'Temeroso (no equivale)')], [5, 5, 5], [P, V, A], w=8, rh=.72, fs=9)
if want('fig-estrategias'):
    fig, ax = canvas(9, 4.3, 18, 8.6)
    for x, t, c, tc, l in [(4.3, 'HIPERACTIVAR', Y, INK, ['Vigilar señales de rechazo', 'Pedir confirmación una y otra vez', 'Protestar, insistir', 'Dar vueltas a lo ocurrido']), (13.7, 'DESACTIVAR', V, 'white', ['Restar importancia', 'Apañarse sin pedir ayuda', 'Cambiar de tema, alejarse', 'Suprimir lo que se siente'])]:
        box(ax, x, 6.5, 7.6, 1.1, t, c, 11, tc=tc)
        for i, s in enumerate(l): box(ax, x, 5.2 - i * .98, 7.6, .8, s, SOFT, 9, tc=INK, bold=False)
    box(ax, 9, 8.0, 9, .95, 'La figura de apego no responde como se necesita', INK, 9.4)
    arr(ax, (6.5, 7.5), (4.8, 7.1)); arr(ax, (11.5, 7.5), (13.2, 7.1)); txt(ax, 4.3, .95, 'Meta: que el otro responda', 9, INK, style='italic'); txt(ax, 13.7, .95, 'Meta: no volver a necesitarlo', 9, INK, style='italic')
    note(ax, y=-.02); save(fig, 'fig-estrategias.png')
# ---------- U3 ----------
if want('fig-aai'):
    fig, ax = plt.subplots(figsize=(8, 2.1)); x = 0
    for l, v, c, tc in [('Seguro-autónomo', 53, G, 'white'), ('Distanciante', 22, V, 'white'), ('Preocupado', 8, Y, INK), ('No resuelto', 17, A, 'white')]:
        ax.barh(0, v, left=x, color=c, height=.55, ec='white', lw=2); ax.text(x + v / 2, 0, f'{v} %', ha='center', va='center', color=tc, weight='bold', fontsize=12); ax.text(x + v / 2, .42 , l, ha='center', va='bottom', fontsize=8.6, color=INK); x += v
    ax.set_xlim(0, 100); ax.set_ylim(-.35, .7); ax.axis('off'); note(ax, 'Madres norteamericanas sin riesgo. Datos de Bakermans-Kranenburg et al. (2025)', -.08); save(fig, 'fig-aai.png')
if want('fig-dos-medidas'):
    fig, ax = canvas(7.4, 3.9, 14.8, 7.8)
    for x, c in [(4.1, P), (10.7, A)]: ax.add_patch(Circle((x, 4), 3.4, color=c, alpha=.22)); ax.add_patch(Circle((x, 4), 3.4, fill=False, ec=c, lw=1.8))
    txt(ax, 3.8, 4.6, 'Entrevista (AAI)', 11, P, weight='bold'); txt(ax, 3.8, 3.4, 'coherencia al narrar\nla infancia', 9.2); txt(ax, 11, 4.6, 'Cuestionario', 11, A, weight='bold'); txt(ax, 11, 3.4, 'ansiedad y evitación\nen las relaciones', 9.2)
    txt(ax, 7.4, 7.2, 'r = 0,09', 13, INK, weight='bold'); ax.set_aspect('equal'); note(ax, 'Datos de Roisman et al. (2007). El solape es ilustrativo', -.03); save(fig, 'fig-dos-medidas.png')
# ---------- U4 ----------
if want('fig-tres-revisiones'):
    fig, ax = canvas(10, 3.5, 20, 7)
    ax.plot([1, 19], [5.4, 5.4], color=MUTE, lw=2)
    for x, y, t, c in [(3.6, '2002 · Fraley', 'Estabilidad moderada\nhasta los 19 años', P), (10, '2013 · Pinquart et al.', 'r = 0,39 en conjunto;\nnada significativo en\nintervalos de más de 15 años', Y), (16.4, '2026 · Opie et al.', 'r = 0,08 (−0,02 a 0,17)\nde la primera infancia a\nla AAI: no significativo', A)]:
        ax.plot(x, 5.4, 'o', color=c, ms=15); txt(ax, x, 6.4, y, 10.5, INK, weight='bold'); box(ax, x, 3, 5.9, 2.7, t, SOFT, 9.4, tc=INK, bold=False, ec=c)
    note(ax, 'Tres metaanálisis de la estabilidad del apego', -.02); save(fig, 'fig-tres-revisiones.png')
if want('fig-edad'):
    fig, ax = plt.subplots(figsize=(6.8, 3.7)); clean(ax); x = np.linspace(13, 72, 200)
    an = 3.6 - .35 / (1 + np.exp(-(x - 25) / 12)) - 1.15 / (1 + np.exp(-(x - 52) / 8)); ev = 3.05 - (x - 13) * .012
    ax.plot(x, an, color=A, lw=2.8); ax.plot(x, ev, color=V, lw=2.8); ax.text(30, 3.55, 'Ansiedad', color=A, fontsize=10.5, weight='bold'); ax.text(20, 2.7, 'Evitación', color=V, fontsize=10.5, weight='bold')
    ax.set_ylim(1.8, 3.9); ax.set_yticks([]); ax.set_xlabel('Edad (años)'); ax.set_ylabel('Nivel medio'); note(ax, 'Curvas esquemáticas a partir de Chopik et al. (2019); no son valores exactos', -.24); save(fig, 'fig-edad.png')
if want('fig-rio'):
    fig, ax = canvas(9.4, 3.9, 19, 7.8)
    ax.add_patch(Rectangle((1, 3.3), 14.2, .9, color=P, alpha=.85)); txt(ax, 8.1, 3.75, 'el apego a lo largo de la vida', 9.6, 'white', weight='bold')
    for i, (t, c) in enumerate([('Cuidado\nen la infancia', G), ('Amistades', T), ('Pareja', A), ('Sucesos\nvitales', Y), ('Terapia', V), ('Contexto\nsocial', MUTE)]):
        x = 2.6 + i * 2.2; up = i % 2 == 0; y = 6.3 if up else 1.2; box(ax, x, y, 3, 1.3, t, c, 9, tc=INK if c == Y else 'white'); arr(ax, (x, y - .75 if up else y + .75), (x + .9, 4.25 if up else 3.25), c=c, lw=2.2)
    box(ax, 17, 3.75, 3.2, 1.9, 'Apego\nactual', INK, 11); note(ax, y=-.02); save(fig, 'fig-rio.png')
# ---------- U5 ----------
if want('fig-mano'):
    fig, ax = canvas(9.6, 3.6, 19.2, 7.2)
    for i, (t, d, c, h) in enumerate([('Sin mano', 'respuesta más alta', A, 3.0), ('Mano de un extraño', '2006: reducción parcial\n2017: sin efecto', Y, 2.6), ('Mano de alguien cercano', 'respuesta más baja', G, 1.3)]):
        x = 3.2 + i * 6.4; box(ax, x, 6.5, 5.8, 1, t, c, 10, tc=INK if c == Y else 'white'); ax.add_patch(Rectangle((x - .8, 2), 1.6, h, color=c, alpha=.85)); txt(ax, x, 1.15, d, 9)
    ax.plot([.4, 18.8], [2, 2], color=MUTE, lw=1); txt(ax, .15, 3.6, 'respuesta a\nla amenaza', 8.4, MUTE, rotation=90)
    note(ax, 'Altura ilustrativa. Coan et al. (2006), N = 16; Coan et al. (2017), N = 110', -.02); save(fig, 'fig-mano.png')
if want('fig-oxitocina'):
    fig, ax = canvas(10.4, 3.3, 21, 6.6); ax.plot([1, 20], [4.9, 4.9], color=MUTE, lw=2)
    for i, (y, t, c) in enumerate([('2005', 'Más confianza\ncon oxitocina nasal\n(Kosfeld)', G), ('2011', 'Depende de la persona\ny del contexto\n(Bartz)', Y), ('2016', 'Estudios con muy\npoca potencia\n(Walum)', Y), ('2020', 'Réplica registrada:\nsin efecto\n(Declerck)', A), ('2023', 'Topillos sin receptor\nforman pareja\n(Berendzen)', V)]):
        x = 2.4 + i * 4.05; ax.plot(x, 4.9, 'o', color=c, ms=14); txt(ax, x, 5.85, y, 11, INK, weight='bold'); box(ax, x, 2.7, 3.75, 2.4, t, SOFT, 8.6, tc=INK, bold=False, ec=c)
    note(ax, 'Historia de una hipótesis: de la promesa a la réplica', -.02); save(fig, 'fig-oxitocina.png')
# ---------- U6 ----------
if want('fig-rechazo-dolor'):
    fig, ax = canvas(7.8, 3.6, 15.6, 7.2); rng = np.random.default_rng(3); g = [(i, j) for i in range(7) for j in range(5)]; s1 = set(rng.choice(35, 12, replace=False)); s2 = set(rng.choice(35, 12, replace=False))
    for x0, t, c, s in [(1.2, 'Rechazo', A, s1), (8.6, 'Dolor físico', P, s2)]:
        dot_panel(ax, x0, .9, 5.8, 4.6, c); txt(ax, x0 + 2.9, 6.2, t, 11.5, c, weight='bold')
        for k, (i, j) in enumerate(g): ax.add_patch(Circle((x0 + .65 + i * .75, 1.55 + j * .82), .25, color=c if k in s else '#D8D4CC'))
    ax.set_aspect('equal'); note(ax, 'Misma región, distinto patrón. Esquema a partir de Woo et al. (2014)', -.03); save(fig, 'fig-rechazo-dolor.png')
if want('fig-distinguir'):
    fig, ax = canvas(10, 4.6, 20, 9.2)
    Q_ = [('1  ¿Hay miedo, control o violencia?', 'Valorar maltrato y seguridad', A), ('2  ¿Depende de recursos que no tiene?', 'Apoyo social, jurídico y económico', Y), ('3  ¿Sumisión en casi todas sus relaciones?', 'Evaluar personalidad dependiente', V), ('4  ¿Temor al abandono sobre todo en la pareja?', 'Trabajar la ansiedad de apego', P)]
    for i, (q, r, c) in enumerate(Q_):
        y = 8.1 - i * 2.15; box(ax, 5.2, y, 9.6, 1.35, q, INK, 9.6); arr(ax, (10.1, y), (11.7, y)); txt(ax, 10.85, y + .42, 'sí', 9.6, c, weight='bold'); box(ax, 15.6, y, 7.6, 1.35, r, c, 9.4, tc=INK if c == Y else 'white')
        if i < 3: arr(ax, (5.2, y - .72), (5.2, y - 1.42)); txt(ax, 5.8, y - 1.08, 'no', 9, MUTE, weight='bold')
    note(ax, 'Orden de preguntas orientativo; las respuestas pueden coincidir', -.02); save(fig, 'fig-distinguir.png')
# ---------- U7 ----------
if want('fig-emociones'):
    table('fig-emociones.png', ['Emoción', 'De qué avisa', 'Qué empuja a hacer', 'Qué suele ayudar'], [
        ('Miedo', 'peligro o abandono posible', 'buscar protección o huir', 'comprobar el riesgo real'), ('Soledad', 'falta de conexión', 'buscar compañía o cerrarse', 'un contacto concreto'), ('Rabia', 'límite o necesidad ignorados', 'protestar, atacar', 'pedir con claridad'),
        ('Culpa', 'he podido hacer daño', 'reparar', 'reparar, o devolverla a quien le toca'), ('Vergüenza', 'temo no valer ante otros', 'esconderse o atacar', 'contarlo a alguien seguro')], [2.8, 4.8, 4.8, 4.8], [INK, P, A, G], w=9.6, fs=8.6, hfs=9.2)
if want('fig-hill'):
    fig, ax = plt.subplots(figsize=(6.8, 2.9)); clean(ax); L = [('Evitación', -.280, V), ('Ansiedad', -.282, A), ('Seguridad', .395, G)]
    for i, (l, v, c) in enumerate(L): ax.barh(i, v, color=c, height=.55); ax.text(v + (.015 if v > 0 else -.015), i, dec(v, 2 if abs(v) < 0 else 3).replace('-', '−'), va='center', ha='left' if v > 0 else 'right', fontsize=10, weight='bold', color=INK)
    ax.set_yticks(range(3)); ax.set_yticklabels([l[0] for l in L], fontsize=10, color=INK); ax.axvline(0, color=INK, lw=1); ax.set_xlim(-.45, .55); comma(ax.xaxis); ax.set_xlabel('Correlación (r) con la autocompasión'); note(ax, 'Datos de Hill et al. (2025), 37 estudios', -.33); save(fig, 'fig-hill.png')
# ---------- U8 ----------
if want('fig-actor-pareja'):
    fig, ax = canvas(8.4, 3.8, 17, 7.6)
    for y, n, c in [(6, 'A', P), (1.8, 'B', A)]:
        box(ax, 3.2, y, 5, 1.5, f'Inseguridad de {n}', c, 10); box(ax, 13.8, y, 5, 1.5, f'Satisfacción de {n}', c, 10); arr(ax, (5.8, y), (11.2, y), c=c, lw=4, ms=20)
    arr(ax, (5.8, 5.6), (11.2, 2.3), c=P, lw=1.4, ls='--'); arr(ax, (5.8, 2.2), (11.2, 5.5), c=A, lw=1.4, ls='--')
    txt(ax, 8.5, 6.6, 'efecto actor (mayor)', 9.2, INK, weight='bold'); txt(ax, 8.5, 1.1, 'efecto actor (mayor)', 9.2, INK, weight='bold'); txt(ax, 12.0, 3.9, 'efecto pareja\n(menor)', 9, MUTE, weight='bold'); note(ax, y=-.03); save(fig, 'fig-actor-pareja.png')
if want('fig-apoyo'):
    fig, ax = plt.subplots(figsize=(6.6, 3.8)); clean(ax); x = np.linspace(0, 10, 200)
    ax.plot(x, 3.2 + 3.6 * np.exp(-((x - 4.6) / 2.4) ** 2) - .06 * x, color=V, lw=2.8); ax.plot(x, 2.4 - .05 * x, color=G, lw=2.8)
    ax.text(6.9, 5.7, 'Evitación alta', color=V, fontsize=10.5, weight='bold'); ax.text(6.9, 1.05, 'Evitación baja', color=G, fontsize=10.5, weight='bold'); ax.set_xticks([1, 5, 9]); ax.set_xticklabels(['bajo', 'medio', 'alto'], color=INK); ax.set_yticks([]); ax.set_ylim(0, 8)
    ax.set_xlabel('Apoyo práctico recibido de la pareja'); ax.set_ylabel('Malestar'); note(ax, 'Curvas esquemáticas a partir de Girme et al. (2015)', -.24); save(fig, 'fig-apoyo.png')
if want('fig-ciclo'):
    fig, ax = canvas(8.8, 4.4, 17.6, 8.8)
    box(ax, 4, 5.2, 6, 2.2, 'Insiste, reclama\n«¿por qué no me hablas?»', Y, 9.6, tc=INK); box(ax, 13.6, 5.2, 6, 2.2, 'Calla, se retira\n«ahora no quiero discutir»', V, 9.6)
    arr(ax, (4.8, 6.5), (12.8, 6.5), rad=-.28, lw=2.4, ms=18); arr(ax, (12.8, 3.9), (4.8, 3.9), rad=-.28, lw=2.4, ms=18); txt(ax, 8.8, 8.35, 'más presión, más distancia', 9.4); txt(ax, 8.8, 2.05, 'más distancia, más presión', 9.4)
    txt(ax, 3, 3.3, 'teme que no le\nimporte', 9, INK, style='italic'); txt(ax, 14.7, 3.3, 'teme fallar o\nverse atrapado', 9, INK, style='italic'); box(ax, 8.8, .7, 15, .95, 'No aplicar cuando hay miedo, control o violencia', A, 9.8); note(ax, y=-.04); save(fig, 'fig-ciclo.png')
# ---------- U9 ----------
if want('fig-escalones'):
    fig, ax = canvas(10, 4.5, 20, 9)
    for i, (t, d, q, c) in enumerate([('Relación insatisfactoria', 'aburrimiento, discusiones,\nmetas distintas', 'hablar, terapia de pareja\no separarse', G), ('Dinámica dañina', 'desprecio, chantaje puntual,\ndesequilibrio que se repite', 'poner límites, pedir apoyo,\nvigilar si aumenta', Y), ('Maltrato', 'miedo, control, aislamiento,\nviolencia', 'seguridad y recursos\nespecializados', A)]):
        h = 3.0 + i * 1.5; x = .4 + i * 6.5; ax.add_patch(Rectangle((x, .3), 6.3, h + 1, color=c, alpha=.93)); tc = INK if c == Y else 'white'; top = .3 + h + 1
        txt(ax, x + 3.15, top - .55, t, 10.8, tc, weight='bold'); txt(ax, x + 3.15, top - 1.65, d, 8.8, tc); txt(ax, x + 3.15, 1.15, q, 8.8, tc, style='italic')
    note(ax, 'Los límites entre escalones no son exactos. Esquema ilustrativo, no datos', -.02); save(fig, 'fig-escalones.png')
if want('fig-macroencuesta'):
    fig, ax = plt.subplots(figsize=(7.6, 3.4)); clean(ax); L = [('Sexual', 7.7, A), ('Económica', 11.7, Y), ('Física o sexual', 12.7, A), ('Psicológica emocional', 20.9, V), ('Psicológica de control', 25.1, P)]
    for i, (l, v, c) in enumerate(L): ax.barh(i, v, color=c, height=.6); ax.text(v + .4, i, pct(v), va='center', fontsize=10, weight='bold', color=INK)
    ax.set_yticks(range(5)); ax.set_yticklabels([l[0] for l in L], fontsize=9.6, color=INK); ax.set_xlim(0, 30); ax.xaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:.0f} %')); ax.set_xlabel('Mujeres de 16 o más años, a lo largo de la vida, por una pareja o expareja', fontsize=8.8)
    note(ax, 'Datos de la Macroencuesta 2024 (Ministerio de Igualdad). Las categorías se solapan: no se suman', -.27); save(fig, 'fig-macroencuesta.png')
# ---------- U10 ----------
if want('fig-vinculo-traumatico'):
    fig, ax = canvas(9.4, 3.9, 19, 7.8)
    box(ax, 3.6, 6, 6.2, 1.7, 'Desigualdad\nde poder', V, 10.4); box(ax, 3.6, 2.2, 6.2, 1.7, 'Maltrato y buen trato\nalternados', A, 10.4); txt(ax, 3.6, 4.1, '+', 18, INK, weight='bold')
    arr(ax, (6.9, 5.6), (8.5, 4.6)); arr(ax, (6.9, 2.6), (8.5, 3.6)); box(ax, 11, 4.1, 4.8, 1.9, 'Vínculo intenso\ncon quien daña', INK, 10.4); arr(ax, (13.5, 4.1), (14.5, 4.1))
    box(ax, 16.7, 4.1, 4.2, 3.6, 'A los 6 meses\nde la ruptura:\nel apego había\nbajado ≈ 27 %', SOFT, 9.4, tc=INK, bold=False, ec=MUTE); note(ax, 'A partir de Dutton y Painter (1993), 75 mujeres', -.02); save(fig, 'fig-vinculo-traumatico.png')
if want('fig-barreras'):
    fig, ax = canvas(9.2, 4.4, 18.4, 8.8)
    ax.add_patch(Rectangle((7, .4), 4.4, 7.9, color=P)); ax.add_patch(Rectangle((7.35, .4), 3.7, 7.5, color='#3f7096')); ax.add_patch(Circle((10.6, 4.1), .2, color=Y)); txt(ax, 9.1, 4.9, 'SALIR', 15, 'white', weight='bold')
    for i, t in enumerate(['Miedo a represalias', 'Hijos en común', 'Falta de dinero', 'Vivienda', 'Aislamiento', 'Situación legal', 'Vergüenza', 'Esperanza y cariño']):
        l = i % 2 == 0; x = 3.2 if l else 15.2; y = 7.3 - (i // 2) * 2.05; box(ax, x, y, 5, 1.2, t, SOFT, 9.8, tc=INK, ec=A); arr(ax, (x + (2.6 if l else -2.6), y), (6.95 if l else 11.45, y), c=A)
    note(ax, y=-.03); save(fig, 'fig-barreras.png')
# ---------- U11 ----------
if want('fig-orden'):
    fig, ax = canvas(10, 4.6, 20, 9.2)
    for i, (t, d, c) in enumerate([('1 Seguridad', 'riesgo y plan', A), ('2 Información', 'derechos y recursos', Y), ('3 Red', 'personas de confianza', G), ('4 Síntomas', 'sueño, ansiedad, ánimo', T), ('5 Trauma', 'terapia específica', P), ('6 Futuro', 'relaciones y proyectos', V)]):
        h = 1.7 + i * 1.18; x = .3 + i * 3.25; ax.add_patch(Rectangle((x, .3), 3.1, h, color=c)); tc = INK if c == Y else 'white'; txt(ax, x + 1.55, .3 + h - .5, t, 10, tc, weight='bold'); txt(ax, x + 1.55, .3 + h - 1.12, d, 7.4, tc)
    txt(ax, 6.2, 8.4, 'La seguridad se revisa en todos los escalones', 10, INK, style='italic'); note(ax, y=-.02); save(fig, 'fig-orden.png')
# ---------- U12 ----------
if want('fig-woodhouse'):
    fig, ax = plt.subplots(figsize=(7, 3.2)); clean(ax); L = [('Distanciante', 0, MUTE), ('Temeroso', .44, A), ('Inseguro (conjunto)', .26, Y), ('Seguro', -.27, G)]
    for i, (l, v, c) in enumerate(L):
        if v: ax.barh(i, v, color=c, height=.55); ax.text(v + (.015 if v > 0 else -.015), i, dec(v).replace('-', '−'), va='center', ha='left' if v > 0 else 'right', fontsize=10.5, weight='bold', color=INK)
        else: ax.text(.02, i, 'no significativo', va='center', fontsize=9.6, color=INK, style='italic')
    ax.set_yticks(range(4)); ax.set_yticklabels([l[0] for l in L], fontsize=10, color=INK); ax.axvline(0, color=INK, lw=1); ax.set_ylim(-.6, 3.5); ax.set_xlim(-.4, .58); comma(ax.xaxis); ax.set_xlabel('Correlación (ρ) con los síntomas de TEPT'); note(ax, 'Datos de Woodhouse et al. (2015), 46 estudios, N = 9268', -.3); save(fig, 'fig-woodhouse.png')
if want('fig-direccion'):
    fig, ax = canvas(8.8, 4, 17.6, 8)
    for x, t in [(3.6, '18 años después'), (14, '30 años después')]: txt(ax, x, 7.5, t, 10.4, MUTE, weight='bold'); box(ax, x, 6, 5.4, 1.4, 'Síntomas de TEPT', A, 10); box(ax, x, 2, 5.4, 1.4, 'Ansiedad y evitación\nde apego', P, 10)
    arr(ax, (6.4, 5.6), (11.2, 2.5), c=A, lw=4.5, ms=22); arr(ax, (6.4, 2.4), (11.2, 5.5), c=P, lw=1.3, ls='--'); txt(ax, 7.9, 5.6, 'predice mejor', 9.6, A, weight='bold'); txt(ax, 7.9, 2.35, 'predice peor', 9.2, P)
    note(ax, 'A partir de Solomon et al. (2008): exprisioneros de guerra israelíes y controles', -.03); save(fig, 'fig-direccion.png')
# ---------- U13 ----------
if want('fig-polivagal'):
    table('fig-polivagal.png', ['Qué afirma la teoría', 'Qué objetan sus críticos', 'Qué enseñar'], [
        ('El vago tiene dos ramas con\nfunciones ordenadas por la evolución', 'La anatomía comparada\nno apoya ese relato', 'Simpático y parasimpático,\ncon fisiología estándar'), ('La arritmia respiratoria mide\nel «tono vagal» social', 'Depende de la respiración y la\nactividad; no es un índice directo', 'Es una medida indirecta\ny con límites'),
        ('La inmovilidad es un «colapso\ndorsal vagal»', 'No está demostrado que ese\nnúcleo la cause en humanos', 'Describir lo que se ve:\ninmóvil, ausente, mareado'), ('Sentirse seguro calma\ne invita a conectar', 'Ya se sabía por otras vías\ny no necesita esta teoría', 'La seguridad y la calma\nson útiles en terapia')], [5.4, 5.4, 5.2], [V, A, G], w=9.8, rh=.86, fs=8.5, hfs=9.6)
if want('fig-defensas'):
    table('fig-defensas.png', ['Lo que hace', 'De qué pudo proteger', 'Qué puede costar hoy'], [
        ('Complacer', 'el enfado de otros', 'no saber qué quiere'), ('Controlar', 'lo imprevisible', 'tensión y conflictos'), ('Cuidar en exceso', 'sentirse prescindible', 'agotamiento, resentimiento'), ('Ser perfecto', 'la crítica', 'miedo a intentarlo'), ('Desconectar', 'un dolor inabarcable', 'lagunas, distancia'), ('Atacar primero', 'la humillación', 'quedarse solo')], [4, 5, 5.4], [INK, P, A], w=8.6, fs=9.2, hfs=9.8)
# ---------- U14 ----------
if want('fig-triangulos'):
    from matplotlib.patches import Polygon
    fig, ax = canvas(9.8, 4.2, 19.6, 8.4)
    for x0, t, l, c in [(4.6, 'Triángulo del conflicto', ['Defensa', 'Ansiedad', 'Sentimiento\no impulso'], P), (15, 'Triángulo de las personas', ['Terapeuta', 'Relaciones\nactuales', 'Pasado'], A)]:
        ax.add_patch(Polygon([(x0 - 2.7, 5.9), (x0 + 2.7, 5.9), (x0, 1.7)], closed=True, fc=c, alpha=.13, ec=c, lw=2)); txt(ax, x0, 7.9, t, 11, c, weight='bold')
        for (x, y), s in zip([(x0 - 2.7, 5.9), (x0 + 2.7, 5.9), (x0, 1.5)], l): box(ax, x, y, 3.3, 1.3, s, c, 9.4)
    note(ax, 'Esquemas clásicos de la terapia dinámica breve (Malan). No son el gráfico de PARCUVE', -.02); save(fig, 'fig-triangulos.png')
if want('fig-siete-preguntas'):
    fig, ax = canvas(8.6, 4.9, 17.2, 9.8)
    for i, (t, c) in enumerate([('¿Qué predice, en concreto?', P), ('¿Qué resultado demostraría que se equivoca?', P), ('¿Quién lo ha evaluado, además de su autor?', T), ('¿Frente a qué se comparó?', T), ('¿Se registran abandonos y efectos adversos?', A), ('¿Hay una alternativa probada para este problema?', A), ('¿Se le explica todo esto al paciente?', G)]):
        y = 9.1 - i * 1.32; ax.add_patch(Circle((1, y), .5, color=c)); txt(ax, 1, y, str(i + 1), 11, 'white', weight='bold'); box(ax, 9.4, y, 14.6, 1.0, t, SOFT, 10, tc=INK, bold=False)
    note(ax, 'Lista de elaboración propia', -.02); save(fig, 'fig-siete-preguntas.png')
# ---------- U15 ----------
if want('fig-semaforo'):
    fig, ax = canvas(10, 4.4, 20, 8.8)
    for i, (t, l, c) in enumerate([('Con ensayos a favor', 'Reescritura en imaginación:\nmejor que los controles pasivos; sin\ndiferencias halladas con otras terapias', G), ('Prometedor o desigual', 'Trabajo con sillas\nArteterapia en trauma\nSistemas de la familia interna (IFS)', Y), ('No usar así', 'Interpretar un dibujo como prueba\nBuscar recuerdos «olvidados»\nAbreacción intensa de una sola sesión', A)]):
        y = 7.3 - i * 2.85; ax.add_patch(Circle((1.8, y), 1.1, color=c)); ax.add_patch(FancyBboxPatch((3.6, y - 1.2), 15.9, 2.4, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.6)); txt(ax, 4.2, y, t, 10.8, INK, ha='left', weight='bold'); txt(ax, 10.6, y, l, 9.6, INK, ha='left')
    note(ax, 'Clasificación propia a partir de los estudios citados en el texto (diciembre de 2026)', -.02); save(fig, 'fig-semaforo.png')
if want('fig-seis-pasos'):
    fig, ax = canvas(10.4, 2.9, 21, 5.8)
    for i, (t, c) in enumerate([('Nombrarla\nsin juzgar', P), ('Buscar su\nfunción', P), ('Ver cuándo\naparece', T), ('Medir su\ncoste hoy', Y), ('Pedir permiso\ny probar poco', G), ('Revisar qué\npasó', V)]):
        x = 1.85 + i * 3.46; box(ax, x, 3.3, 2.95, 1.9, t, c, 9.2, tc=INK if c == Y else 'white'); txt(ax, x, 4.9, str(i + 1), 11, INK, weight='bold')
        if i < 5: arr(ax, (x + 1.48, 3.3), (x + 1.98, 3.3), ms=10)
    txt(ax, 10.5, 1.2, 'Si aparece desconexión: orientar al presente, bajar la intensidad y parar', 10, A, style='italic'); note(ax, 'Propuesta propia, no un protocolo validado', -.02); save(fig, 'fig-seis-pasos.png')
# ---------- U16 ----------
if want('fig-distancia'):
    fig, ax = canvas(9.6, 3.8, 19.2, 7.6)
    ax.annotate('', xy=(18.6, 3.8), xytext=(.6, 3.8), arrowprops=dict(arrowstyle='<|-|>', color=INK, lw=2)); txt(ax, 2, 4.6, 'demasiado cerca', 9.4, MUTE); txt(ax, 17.2, 4.6, 'demasiado lejos', 9.4, MUTE); ax.add_patch(Rectangle((8, 3.35), 3.2, .9, color=G, alpha=.9)); txt(ax, 9.6, 4.65, 'zona útil', 9.8, G, weight='bold')
    box(ax, 4.6, 6.6, 7.6, 1.3, 'Evitación alta: siente al\nterapeuta demasiado cerca', V, 9.2); box(ax, 14.6, 6.6, 7.6, 1.3, 'Ansiedad alta: siente al\nterapeuta demasiado lejos', Y, 9.2, tc=INK)
    box(ax, 4.6, 1.3, 7.6, 1.5, 'Empezar con más espacio y\nacercarse poco a poco', SOFT, 9.2, tc=INK, bold=False, ec=V); box(ax, 14.6, 1.3, 7.6, 1.5, 'Empezar con más estructura y\nfavorecer la autonomía', SOFT, 9.2, tc=INK, bold=False, ec=Y); note(ax, 'A partir de Mallinckrodt et al. (2015), N = 47', -.03); save(fig, 'fig-distancia.png')
if want('fig-alianza'):
    fig, ax = plt.subplots(figsize=(6.8, 2.9)); clean(ax); L = [('Ansiedad', -.121, A), ('Evitación', -.137, V), ('Seguridad', .17, G)]
    for i, (l, v, c) in enumerate(L): ax.barh(i, v, color=c, height=.55); ax.text(v + (.012 if v > 0 else -.012), i, dec(v, 2).replace('-', '−'), va='center', ha='left' if v > 0 else 'right', fontsize=10.5, weight='bold', color=INK)
    ax.set_yticks(range(3)); ax.set_yticklabels([l[0] for l in L], fontsize=10, color=INK); ax.axvline(0, color=INK, lw=1); ax.set_xlim(-.5, .5); comma(ax.xaxis); ax.set_xlabel('Correlación (r) con la alianza terapéutica'); note(ax, 'Datos de Diener y Monroe (2011) y Bernecker et al. (2014)', -.33); save(fig, 'fig-alianza.png')
