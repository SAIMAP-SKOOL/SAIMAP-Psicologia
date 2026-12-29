"""Figuras propias del temario de Tratamientos Cognitivo-Conductuales. python tools/figuras.py → img/*"""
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

def ln(ax, xs, ys, c=INK, lw=1.4, ls='-', z=1): ax.plot(xs, ys, c=c, lw=lw, ls=ls, zorder=z, solid_capstyle='round')
def person(ax, x, y, c, s=1, face=None):
    ax.add_patch(Circle((x, y + .42 * s), .15 * s, fc=c, ec='none', zorder=3))
    ax.add_patch(FancyBboxPatch((x - .15 * s, y - .28 * s), .3 * s, .5 * s, boxstyle=f'round,pad=0.02,rounding_size={.1 * s}', fc=c, ec='none', zorder=3))
    if face: ax.add_patch(FancyArrowPatch((x + face[0] * .24 * s, y + .42 * s + face[1] * .1), (x + face[0] * .48 * s, y + .42 * s + face[1] * .3), arrowstyle='-|>', mutation_scale=8, color=c, lw=1.4, zorder=3))
def panel(ax, x, y, w, h, c=SOFT): ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0.02,rounding_size=.12', fc=c, ec='none', zorder=0))


def ring(ax, cx, cy, rx, ry, items, c, w=1.9, h=.75, fs=8.4, start=90, rad=-.22):
    """Cajas en círculo, en el sentido de las agujas del reloj, unidas por flechas."""
    n = len(items); cs = c if isinstance(c, list) else [c] * n
    pos = [(cx + rx * np.cos(np.radians(start - 360 * i / n)), cy + ry * np.sin(np.radians(start - 360 * i / n))) for i in range(n)]
    for (x, y), t, col in zip(pos, items, cs): box(ax, x, y, w, h, t, col, fs)
    def edge(p, q):
        d = np.array(q) - np.array(p); k = min((w / 2 + .06) / (abs(d[0]) + 1e-9), (h / 2 + .06) / (abs(d[1]) + 1e-9)); return tuple(np.array(p) + d * k)
    for i in range(n):
        p, q = pos[i], pos[(i + 1) % n]; arr(ax, edge(p, q), edge(q, p), INK, rad=rad)
    return pos
def hbars(name, labs, vals, cols, xmax, w=5.8, h=2.6, fmt=pct, src=None):
    fig, ax = plt.subplots(figsize=(w, h)); y = np.arange(len(vals))[::-1]
    ax.barh(y, vals, color=cols, height=.62); ax.set_yticks(y); ax.set_yticklabels(labs, color=INK, fontsize=9.2); ax.set_xlim(0, xmax)
    for a, b in zip(y, vals): ax.text(b + xmax * .012, a, fmt(b), va='center', fontsize=9.6, color=INK, weight='bold')
    clean(ax); ax.spines['bottom'].set_visible(False); ax.set_xticks([]); ax.tick_params(length=0); save(fig, name)

# ---------- Unidad 1
if want('cuatro'):
    fig, ax = canvas(5.8, 3.9, 8, 5.4)
    txt(ax, 3.1, 5.1, 'Sube la conducta', 10, G, weight='bold'); txt(ax, 6.4, 5.1, 'Baja la conducta', 10, A, weight='bold')
    txt(ax, .95, 3.6, 'Aparece\nalgo', 9.6, INK, weight='bold'); txt(ax, .95, 1.4, 'Se retira\nalgo', 9.6, INK, weight='bold')
    for x, y, c, t, e in ((3.1, 3.6, G, 'Refuerzo positivo', 'Ordena su cuarto\ny le dan las gracias'), (6.4, 3.6, A, 'Castigo positivo', 'Toca la sartén\ny se quema'),
                          (3.1, 1.4, G, 'Refuerzo negativo', 'Evita la reunión\ny se le pasa el miedo'), (6.4, 1.4, A, 'Castigo negativo', 'Llega tarde y pierde\nel rato de consola')):
        panel(ax, x - 1.5, y - .95, 3.0, 1.9); box(ax, x, y + .5, 2.7, .6, t, c, 9.4); txt(ax, x, y - .35, e, 8.8)
    save(fig, 'cuatro-consecuencias.png')
if want('trampa'):
    fig, ax = canvas(5.6, 3.6, 8, 5.1)
    ring(ax, 4, 2.55, 2.75, 1.9, ['Miedo', 'Evitar\no huir', 'Alivio\ninmediato', 'Más miedo\nla próxima vez'], [A, P, G, A], 2.2, .95, 10)
    txt(ax, 4, 2.55, 'No se comprueba\nqué habría pasado', 9, INK, style='italic'); save(fig, 'trampa-evitacion.png')
if want('linea'):
    ev = [(1920, 'Watson\ny Rayner'), (1924, 'Jones:\nel caso Peter'), (1947, 'Mowrer: dos\nfactores'), (1953, 'Skinner: ciencia\ny conducta'), (1958, 'Wolpe:\ndesensibilización'), (1963, 'Beck: ideas en\nla depresión'),
          (1971, "D'Zurilla y Goldfried:\nresolver problemas"), (1977, 'Bandura y\nMeichenbaum'), (1979, 'Beck: manual\nde la depresión'), (1996, 'Jacobson:\ncomponentes'), (2004, 'Hayes: «tercera\ngeneración»'), (2014, 'Craske: aprender\nseguridad')]
    fig, ax = canvas(7.7, 3.1, 12.4, 4.4); ln(ax, [.2, 12.2], [2.3, 2.3], MUTE, 3)
    for i, (y, t) in enumerate(ev):
        x = .75 + i * .99; c = [P, G, A][0 if i < 5 else 1 if i < 9 else 2]; up = i % 2 == 0
        ax.add_patch(Circle((x, 2.3), .1, fc=c, ec='white', zorder=4)); ln(ax, [x, x], [2.3, 2.8 if up else 1.8], c, 1.3)
        txt(ax, x, 3.0 if up else 1.6, str(y), 9.8, c, weight='bold'); txt(ax, x, 3.22 if up else 1.4, t, 7.8, INK, va='bottom' if up else 'top')
    for x, c, t in ((2.4, P, 'Conducta'), (5.2, G, 'Pensamiento'), (8.4, A, 'Procesos y revisión')): ax.add_patch(Circle((x - .22, .2), .09, fc=c)); txt(ax, x, .2, t, 8.8, INK, ha='left')
    save(fig, 'linea-tiempo-tcc.png')
if want('tres'):
    fig, ax = canvas(5.6, 4.5, 8, 6.4); ax.set_aspect('equal')
    for x, y, c in ((2.8, 4.0, P), (5.2, 4.0, G), (4.0, 2.1, A)): ax.add_patch(Circle((x, y), 1.95, fc=c, alpha=.22, ec=c, lw=1.6))
    for x, y, c, t, s in ((2.05, 4.55, P, 'Conducta', 'Wolpe\nSkinner'), (5.95, 4.55, G, 'Contenido del\npensamiento', 'Ellis\nBeck'), (4.0, 1.25, A, 'Relación con el\npensamiento', 'Hayes · Linehan')):
        txt(ax, x, y + .25, t, 9, c, weight='bold'); txt(ax, x, y - .5, s, 8.4)
    txt(ax, 4, 3.4, 'Medir,\npracticar,\nacordar', 8.2, INK, style='italic'); save(fig, 'tres-generaciones.png')
# ---------- Unidad 2
if want('niveles'):
    fig, ax = canvas(5.8, 4, 8, 5.6)
    for i, (t, q, d, c, w) in enumerate((('Pensamiento automático', '«No me quieren aquí»', 'Rápido, ligado a una situación', '#5E8DAE', 5.0), ('Creencia intermedia', '«Si no destaco, sobro»', 'Reglas y supuestos', '#4F7FA3', 6.3), ('Creencia nuclear', '«No valgo lo suficiente»', 'Global y estable', P, 7.6))):
        y = 4.7 - i * 1.85; ax.add_patch(FancyBboxPatch((4 - w / 2, y - .75), w, 1.5, boxstyle='round,pad=0.02,rounding_size=.12', fc=c, ec='none'))
        txt(ax, 4, y + .4, t, 10.4, 'white', weight='bold'); txt(ax, 4, y - .03, q, 10, 'white', style='italic'); txt(ax, 4, y - .45, d, 8.6, 'white')
    save(fig, 'niveles-pensamiento.png')
if want('hugo'):
    fig, ax = canvas(8.2, 3.2, 12, 4.6); C = [(MUTE, 'Situación', 'Expone un\ntrabajo en clase'), (V, 'Creencia', '«Se nota que\ntiemblo»'), (P, 'Atención', 'Sus manos y la\núnica cara seria'), (T, 'Conducta', 'Habla deprisa,\nno mira a nadie'), (A, 'Conclusión', '«Ha ido fatal»')]
    for i, (c, t, s) in enumerate(C):
        x = 1.15 + i * 2.42; box(ax, x, 3.7, 2.05, .62, t, c, 9.8); panel(ax, x - 1.02, 2.0, 2.04, 1.25); txt(ax, x, 2.62, s, 8.8)
        if i < 4: arr(ax, (x + 1.05, 3.7), (x + 1.38, 3.7))
    ln(ax, [10.83, 10.83], [1.95, 1.0], A, 1.6); ln(ax, [10.83, 3.57], [1.0, 1.0], A, 1.6); arr(ax, (3.57, 1.0), (3.57, 1.95), A)
    txt(ax, 7.2, .68, 'El final parece confirmar la creencia', 9.4, A, weight='bold'); save(fig, 'modelo-cognitivo-hugo.png')
# ---------- Unidad 3
if want('tecnica'):
    fig, ax = canvas(8.2, 3.4, 12, 5)
    for x, t, s, c in ((1.45, 'Técnica', 'Lo que se hace:\nexposición', P), (4.45, 'Proceso', 'Lo que pasa en sesión:\nse sorprende', T), (7.45, 'Mecanismo', 'Lo que cambia:\naprende seguridad', V), (10.5, 'Resultado', 'Menos miedo\ny más vida', G)):
        box(ax, x, 2.55, 2.3, .7, t, c, 10.6); txt(ax, x, 1.75, s, 8.8)
    for x in (2.65, 5.65, 8.65): arr(ax, (x, 2.55), (x + .6, 2.55))
    ln(ax, [3.3, 3.3, 8.6, 8.6], [1.2, 1.0, 1.0, 1.2], MUTE); txt(ax, 5.95, .7, 'Aquí se buscan los mediadores', 9.2, INK, style='italic')
    box(ax, 5.95, 4.45, 4.6, .7, 'Moderador: gravedad, edad, contexto', Y, 9.4, INK); arr(ax, (5.95, 4.05), (5.95, 2.72), Y, '--'); txt(ax, 6.2, 3.45, 'cambia para quién o cuándo funciona', 8.8, INK, ha='left')
    save(fig, 'tecnica-proceso-mecanismo.png')
if want('jacobson'):
    fig, ax = canvas(5.8, 3.7, 8.4, 5.3); B = [('Activación', P), ('Pensamientos\nautomáticos', T), ('Creencias\nprofundas', V)]
    for j, x in enumerate((1.3, 4.2, 7.1)):
        for i in range(j + 1): box(ax, x, 1.15 + i * 1.05, 2.1, .9, B[i][0], B[i][1], 9.4)
        txt(ax, x, .3, ('Grupo 1', 'Grupo 2', 'Grupo 3\n(paquete completo)')[j], 9, INK, weight='bold', va='center')
        if j < 2: txt(ax, x + 1.45, 1.15, '=', 20, A, weight='bold')
    txt(ax, 2.4, 4.6, 'Resultados similares\nal terminar y a los seis meses', 9.6, A, weight='bold'); save(fig, 'jacobson-1996.png')
if want('icbt'):
    fig, ax = plt.subplots(figsize=(5.8, 2.5))
    for y, m, a, b, c, t in ((1, -1.83, -2.90, -.80, G, 'Activación\nconductual'), (0, 1.20, .17, 2.27, A, 'Relajación')):
        ax.plot([a, b], [y, y], c=c, lw=3); ax.plot(m, y, 'o', c=c, ms=10); ax.text(m, y + .2, f'{m:+.2f}'.replace('.', ',').replace('-', '−'), ha='center', fontsize=10.5, weight='bold', color=c)
    ax.axvline(0, c=INK, lw=1); ax.set_yticks([1, 0]); ax.set_yticklabels(['Activación\nconductual', 'Relajación'], color=INK, fontsize=9.6); ax.set_ylim(-.5, 1.6); ax.set_xlim(-3.4, 3.4)
    ax.set_xticks(range(-3, 4)); ax.set_xticklabels([str(v).replace('-', '−') for v in range(-3, 4)]); ax.set_xlabel('Puntos en el PHQ-9:  ← menos síntomas   ·   más síntomas →', fontsize=9); clean(ax); ax.spines['left'].set_visible(False); ax.tick_params(axis='y', length=0)
    save(fig, 'componentes-icbt.png')
# ---------- Unidad 4
if want('alianza'):
    fig, ax = canvas(4, 4.5, 10, 11.6); ax.set_aspect('equal')
    for i in range(100): ax.add_patch(Rectangle((i % 10 + .06, 9 - i // 10 + .06), .88, .88, fc=A if i < 8 else '#D5DDE3', ec='none'))
    ax.add_patch(Rectangle((.06, 10.55), .6, .6, fc=A)); txt(ax, .85, 10.85, 'Alianza', 10, INK, ha='left'); ax.add_patch(Rectangle((3.7, 10.55), .6, .6, fc='#D5DDE3')); txt(ax, 4.5, 10.85, 'Todo lo demás', 10, INK, ha='left')
    save(fig, 'alianza-varianza.png')
if want('ruptura'):
    fig, ax = canvas(8.2, 2.6, 12, 3.8)
    for i, (t, s, c) in enumerate((('Notar', '«Hoy estás\nmás callado»', MUTE), ('Nombrar\nsin culpar', '«Puede que\nme equivoque»', T), ('Escuchar', '«¿Cómo lo\nviviste?»', P), ('Asumir la\nparte propia', '«Tienes razón,\nno te pregunté»', V), ('Acordar\nun cambio', '«¿Qué paso ves\nposible?»', G))):
        x = 1.15 + i * 2.42; box(ax, x, 2.8, 2.0, 1.0, t, c, 10); txt(ax, x, 1.35, s, 9, INK, style='italic'); txt(ax, x, 3.6, str(i + 1), 10, c, weight='bold')
        if i < 4: arr(ax, (x + 1.03, 2.8), (x + 1.4, 2.8))
    save(fig, 'ruptura-reparacion.png')
# ---------- Unidad 5
if want('embudo'):
    from matplotlib.patches import Polygon
    fig, ax = canvas(5.8, 4.2, 8, 6)
    W = [7.8, 6.6, 5.4, 4.2, 3.2]; L = [('Motivo de consulta', '«Me pongo nervioso con la gente»', '#5E8DAE'), ('Un ejemplo concreto', 'El martes, en el seminario', '#4F7FA3'), ('Una medida', 'Veces que habla en clase', P), ('Una hipótesis', '«Evitar le alivia»', A)]
    for i, (t, s, c) in enumerate(L):
        y = 5.9 - i * 1.48; ax.add_patch(Polygon([(4 - W[i] / 2, y), (4 + W[i] / 2, y), (4 + W[i + 1] / 2, y - 1.36), (4 - W[i + 1] / 2, y - 1.36)], fc=c, ec='none'))
        txt(ax, 4, y - .45, t, 10.6, 'white', weight='bold'); txt(ax, 4, y - .93, s, 9, 'white')
    save(fig, 'embudo-evaluacion.png')
if want('perfiles'):
    fig, ax = canvas(5.8, 3.5, 8, 5); 
    for x, n, t in ((2, '3.703', 'personas con depresión'), (6, '1.030', 'perfiles distintos de síntomas')): txt(ax, x, 4.4, n, 23, P, weight='bold'); txt(ax, x, 3.7, t, 9.4)
    txt(ax, .1, 2.95, 'De cada 100 perfiles…', 9.4, INK, ha='left', weight='bold')
    ax.add_patch(Rectangle((.1, 1.95), 7.8 * .486, .7, fc=A)); ax.add_patch(Rectangle((.1 + 7.8 * .486, 1.95), 7.8 * .514, .7, fc='#D5DDE3'))
    txt(ax, .1 + 3.9 * .486, 2.3, '48,6: una sola persona', 9.2, 'white', weight='bold'); txt(ax, .1 + 7.8 * .743, 2.3, 'dos o más personas', 9.2)
    txt(ax, 4, 1.1, 'El perfil más frecuente reunía solo al 1,8 % de las personas', 9.8, INK, weight='bold'); save(fig, 'perfiles-depresion.png')
# ---------- Unidad 6
if want('sorkc'):
    fig, ax = canvas(8.2, 2.9, 12, 4.2)
    for i, (l, t, s, c) in enumerate((('S', 'Situación', 'El profesor pregunta\na la clase', P), ('O', 'Organismo', 'Ha dormido poco;\ncorazón rápido', T), ('R', 'Respuesta', 'Mira la libreta', V), ('K', 'Contingencia', 'El alivio llega\nsiempre y enseguida', Y), ('C', 'Consecuencia', 'Se libra de hablar;\nbaja la ansiedad', G))):
        x = 1.15 + i * 2.42; box(ax, x, 3.35, 1.0, 1.0, l, c, 19); txt(ax, x, 2.45, t, 10.4, INK, weight='bold'); txt(ax, x, 1.75, s, 8.8)
        if i < 4: arr(ax, (x + .6, 3.35), (x + 1.8, 3.35), MUTE)
    txt(ax, 6, .55, 'A la larga: menos práctica y más miedo a hablar', 9.8, A, weight='bold'); save(fig, 'sorkc.png')
if want('nora'):
    fig, ax = canvas(8.2, 5.2, 12, 7.6)
    def P5(x, y, w, h, t, s, c, fs=9): panel(ax, x, y, w, h); box(ax, x + w / 2, y + h - .32, w - .2, .55, t, c, 9.8); txt(ax, x + w / 2, y + (h - .6) / 2, s, fs)
    P5(.1, 5.5, 3.7, 2.0, 'Predisponen', 'Exigencia alta desde siempre\nDepresión de su padre', MUTE)
    P5(4.15, 5.5, 3.7, 2.0, 'Precipitan', 'Cambio de trabajo y mudanza\nen el mismo mes', Y)
    P5(8.2, 5.5, 3.7, 2.0, 'Protegen', 'Una hermana cercana\nMuchos años pintando', G)
    P5(.1, 1.3, 4.5, 2.9, 'Problema presente', 'Ánimo bajo\nCansancio\nSueño desordenado\nPoco interés', P, 9.4)
    P5(7.4, 1.3, 4.5, 2.9, 'Mantienen', 'Deja de quedar\nDuerme de día\nSe compara con\nsus compañeras', A, 9.4)
    arr(ax, (4.75, 3.3), (7.25, 3.3), A, lw=2.4, ms=18, rad=-.25); arr(ax, (7.25, 2.2), (4.75, 2.2), A, lw=2.4, ms=18, rad=-.25)
    txt(ax, 6, 2.75, 'círculo de\nmantenimiento', 9, A, weight='bold')
    arr(ax, (1.95, 5.4), (1.95, 4.3), MUTE); arr(ax, (5.0, 5.4), (3.6, 4.3), MUTE)
    txt(ax, 6, .6, 'Hipótesis: menos actividades con sentido → menos ánimo → menos actividades', 9.8, INK, weight='bold'); save(fig, 'formulacion-nora.png')
if want('ciclo-h'):
    fig, ax = canvas(5.6, 4.3, 8, 6.2)
    ring(ax, 4, 3.1, 2.85, 2.45, ['Datos', 'Hipótesis', 'Prueba', 'Medida', 'Confirmar\no corregir'], [P, V, T, Y, A], 2.0, .9, 10.4)
    txt(ax, 4, 3.05, '¿Qué me haría\ncambiar de idea?', 9.6, INK, style='italic'); save(fig, 'ciclo-hipotesis.png')
# ---------- Unidad 7
if want('sesion'):
    fig, ax = canvas(8.2, 2.7, 52, 4); x = 1
    S = [(4, 'Cómo estás', MUTE), (3, 'Puente', T), (3, 'Agenda', P), (5, 'Revisar la tarea', V), (25, 'Trabajo sobre uno o dos temas', A), (3, 'Resumen', T), (4, 'Nueva tarea', V), (3, 'Opinión', G)]
    for i, (d, t, c) in enumerate(S):
        ax.add_patch(Rectangle((x + .08, 1.5), d - .16, 1.1, fc=c, ec='none')); txt(ax, x + d / 2, 2.05, f'{d}', 11 if d < 20 else 14, 'white', weight='bold')
        if d > 20: txt(ax, x + d / 2, 2.95, t, 10.4, INK, weight='bold')
        else:
            up = i in (0, 2, 5, 7); txt(ax, x + d / 2, 3.0 if up else 1.1, t.replace(' ', '\n') if len(t) < 13 else 'Revisar\nla tarea', 8.8, INK, va='bottom' if up else 'top')
            ln(ax, [x + d / 2] * 2, [2.62, 2.92] if up else [1.48, 1.18], c, 1)
        x += d
    txt(ax, 26, .15, 'Minutos orientativos', 8.8, MUTE); save(fig, 'sesion-por-dentro.png')
# ---------- Unidad 8
if want('registro'):
    fig, ax = canvas(8.4, 2.9, 14.4, 4.6); W = [2.0, 1.55, 2.1, 2.0, 2.4, 2.4, 1.95]; x = 0
    H = ['Situación', 'Emoción', 'Pensamiento', 'A favor', 'En contra', 'Alternativa', 'Resultado']; C = [MUTE, A, V, Y, T, P, G]
    R = ['Mensaje de\nsu jefa:\n«hablamos\nmañana»', 'Miedo\n85', '«Me va a\ndespedir»\n(80 %)', 'El tono\nes seco', 'Escribe así\na todo el mundo.\nLa última\nevaluación\nfue buena', '«No sé de qué es;\npuede ser\nel informe»', 'Miedo\n45']
    for w, h, r, c in zip(W, H, R, C):
        box(ax, x + w / 2, 4.05, w - .12, .75, h, c, 9); panel(ax, x + .08, .3, w - .16, 3.15); txt(ax, x + w / 2, 1.88, r, 8.6 if c not in (A, G) else 11, INK, weight='bold' if c in (A, G) else 'normal'); x += w
    save(fig, 'registro-siete-columnas.png')
if want('experimento'):
    fig, ax = canvas(5.8, 4.1, 8, 5.8)
    for i, (t, s, c) in enumerate((('Predicción', '«Si hago una pausa de tres segundos,\nse reirán». Lo creo un 70 %', V), ('Prueba', 'Ante dos compañeros,\nmirándolos', P), ('Resultado', 'Nadie se ríe.\nUno aprovecha para tomar notas', T), ('Conclusión', '«Una pausa no es un desastre;\nquizá hasta ayuda»', G))):
        y = 5.05 - i * 1.45; panel(ax, .1, y - .62, 7.8, 1.24); box(ax, 1.35, y, 2.3, .9, t, c, 10.4); txt(ax, 5.25, y, s, 9.2)
    save(fig, 'experimento-conductual.png')
# ---------- Unidad 9
if want('mapa'):
    table('mapa-exposicion.png', ['Forma', 'Se teme…', 'Ejemplo'], [
        ['En vivo', 'Una situación', 'Subir al ascensor y quedarse tres pisos'],
        ['En imaginación', 'Un recuerdo o una preocupación', 'Escribir la escena temida y leerla'],
        ['Interoceptiva', 'Una sensación del cuerpo', 'Girar en una silla para notar mareo'],
        ['Realidad virtual', 'Algo caro o difícil de repetir', 'Practicar un despegue con gafas'],
        ['Con prevención de respuesta', 'Una duda que pide un ritual', 'Tocar el pomo y no lavarse']], [3.3, 3.5, 4.4], [P, A, G], 8.2, .52, 9, 10.4)
if want('memorias'):
    fig, ax = canvas(5.8, 4, 8, 5.7)
    box(ax, 1.9, 4.6, 3.4, 1.4, 'Memoria de miedo\n«Esto es peligroso»', A, 10); box(ax, 6.1, 4.6, 3.4, 1.4, 'Memoria nueva\n«Suele ser seguro»', G, 10)
    arr(ax, (3.68, 4.75), (4.32, 4.75)); arr(ax, (4.32, 4.45), (3.68, 4.45)); txt(ax, 4, 5.5, 'compiten', 9, INK, style='italic')
    txt(ax, 4, 3.3, 'Qué puede devolver el miedo', 10, INK, weight='bold')
    for i, (t, s) in enumerate((('Pasa el tiempo', 'recuperación espontánea'), ('Cambia el contexto', 'renovación'), ('Ocurre algo malo', 'restablecimiento'), ('Se repite el daño', 'readquisición rápida'))):
        x, y = 2.05 + (i % 2) * 3.9, 2.35 - (i // 2) * 1.35; panel(ax, x - 1.85, y - .55, 3.7, 1.1); txt(ax, x, y + .2, t, 9.6, INK, weight='bold'); txt(ax, x, y - .22, s, 9, A)
    save(fig, 'memorias-miedo.png')
if want('curva'):
    fig, ax = plt.subplots(figsize=(5.8, 3)); x = np.linspace(0, 10, 200); up = 1 / (1 + np.exp(-3 * (x - 1.2)))
    y1 = up * (28 + 57 * np.exp(-.32 * np.clip(x - 2, 0, None))); y2 = up * (74 + 4 * np.sin(x * 1.1))
    ax.plot(x, y1, c=G, lw=2.6); ax.plot(x, y2, c=A, lw=2.6); ax.text(6.2, 36, 'La ansiedad baja', color=G, fontsize=10, weight='bold', ha='right', va='top'); ax.text(6.2, 86, 'La ansiedad se mantiene', color=A, fontsize=10, weight='bold', ha='center')
    ax.text(6.2, 9, 'En las dos: «no pasó lo que temía»', fontsize=9.4, color=INK, ha='center', style='italic'); ax.set_xlim(0, 10); ax.set_ylim(0, 100); ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlabel('Tiempo de exposición'); ax.set_ylabel('Ansiedad'); clean(ax); save(fig, 'curva-exposicion.png')
# ---------- Unidad 10
if want('espiral'):
    fig, ax = canvas(5.8, 4.2, 8, 6)
    for x, c, tt, it in ((2, A, 'Hacia abajo', ['Me quedo en casa', 'Menos agrado, logros\ny compañía', 'Peor ánimo', 'Menos ganas aún']), (6, G, 'Hacia arriba', ['Un paso pequeño,\nsin ganas', 'Algo de agrado,\nlogro o compañía', 'Mejor ánimo', 'Más fácil el\nsiguiente paso'])):
        txt(ax, x, 5.7, tt, 11, c, weight='bold')
        for i, t in enumerate(it):
            k = i if c == A else 3 - i; y = 4.8 - k * 1.4; box(ax, x, y, 3.2, .95, t, c, 9.4)
            if i < 3: arr(ax, (x, y - .52), (x, y - .88)) if c == A else arr(ax, (x, y + .52), (x, y + .88))
    save(fig, 'espiral-activacion.png')
if want('problemas'):
    fig, ax = canvas(8.2, 3.2, 12, 4.7)
    for i, (t, s, c) in enumerate((('Definir', '«Me faltan 120 euros\nantes del día 5»', P), ('Generar\nalternativas', 'Casero, adelanto,\nvender la bicicleta,\npedir una ayuda', T), ('Decidir', 'Pros, contras, plazo\ny qué depende de mí', V), ('Aplicar y\ncomprobar', '¿Ha llegado el dinero\na tiempo?', G))):
        x = 1.5 + i * 3.0; box(ax, x, 3.9, 2.4, 1.05, f'{i + 1}. {t}', c, 10.4); panel(ax, x - 1.3, 1.75, 2.6, 1.35); txt(ax, x, 2.42, s, 8.8)
        if i < 3: arr(ax, (x + 1.23, 3.9), (x + 1.77, 3.9))
    ln(ax, [10.5, 10.5, 4.5], [1.65, 1.0, 1.0], A, 1.5); arr(ax, (4.5, 1.0), (4.5, 1.7), A); txt(ax, 7.5, .65, 'Si no funciona, se vuelve al paso 2', 9.4, A, weight='bold'); save(fig, 'solucion-problemas.png')
# ---------- Unidad 11
if want('nueve'):
    fig, ax = canvas(8.2, 4, 12, 5.9)
    for i, t in enumerate(('Entrenar y esperar', 'Modificación secuencial', 'Contingencias naturales', 'Ejemplos suficientes', 'Entrenar con flexibilidad', 'Contingencias\nindiscriminables', 'Estímulos comunes', 'Mediar la generalización', 'Entrenar «a generalizar»')):
        x, y = 2 + (i % 3) * 4, 4.95 - (i // 3) * 1.95; c = '#B9C1C7' if i == 0 else [P, T, V][i % 3]
        box(ax, x, y, 3.8, 1.7, '', c); txt(ax, x, y + .42, str(i + 1), 16, 'white' if i else INK, weight='bold'); txt(ax, x, y - .3, t, 10, 'white' if i else INK, weight='bold')
    save(fig, 'nueve-generalizacion.png')
# ---------- Unidad 12
if want('escalera'):
    fig, ax = canvas(5.8, 3.7, 8, 5.2); ln(ax, [2.75, 2.75], [.3, 4.75], MUTE, 1)
    for i, (t, w, c) in enumerate((('Lista de espera', 4.7, A), ('No tratar', 4.0, '#D98468'), ('Placebo\npsicológico', 3.2, Y), ('Pastilla placebo', 2.4, T), ('Terapia activa', .8, P))):
        y = 4.3 - i * .9; ax.add_patch(Rectangle((2.8, y - .3), w, .6, fc=c)); txt(ax, 2.6, y, t, 9.6, INK, ha='right')
    txt(ax, 5.2, .1, 'Efecto aparente del mismo tratamiento →', 9.2, INK); save(fig, 'escalera-comparadores.png')
if want('eficacia'):
    v = [42, 38, 38, 38, 36, 32, 32, 24]
    hbars('eficacia-por-trastorno.png', ['Depresión', 'Estrés postraumático', 'Obsesivo-compulsivo', 'Pánico', 'Ansiedad generalizada', 'Ansiedad social', 'Fobia específica', 'Personalidad límite'], v, [P] * 7 + [MUTE], 50, 5.8, 3.4)
# ---------- Unidad 13
if want('combinado'): hbars('combinado-hollon-2014.png', ['Fármaco y terapia\ncognitiva', 'Solo fármaco'], [81.3, 51.7], [P, MUTE], 100, 5.8, 1.9)
if want('recaida'): hbars('recaida-hollon.png', ['Terapia cognitiva,\nya terminada', 'Fármaco, se sigue\ntomando', 'Fármaco, retirado'], [30.8, 47.2, 76.2], [P, T, A], 92, 5.8, 2.5)
# ---------- Unidad 14
if want('panico'):
    fig, ax = canvas(5.6, 3.8, 8, 5.4)
    ring(ax, 4, 2.7, 2.7, 2.05, ['Sensación corriente:\nel corazón se acelera', 'Interpretación:\n«es un infarto»', 'Miedo intenso', 'Más sensaciones:\nahogo, mareo'], [T, V, A, P], 2.55, 1.0, 8.8)
    txt(ax, 4, 2.7, 'cada vuelta,\nmás fuerte', 9.4, INK, style='italic'); save(fig, 'circulo-panico.png')
if want('barlow'): hbars('barlow-2000.png', ['TCC y placebo', 'TCC', 'TCC e imipramina', 'Imipramina', 'Placebo'], [41.0, 31.9, 26.3, 19.7, 13], [P, P, V, A, MUTE], 50, 5.8, 2.9)
# ---------- Unidad 15
if want('decidir'):
    fig, ax = canvas(5.8, 3.9, 8, 5.5)
    box(ax, 4, 4.95, 5.6, .85, '¿Es un problema de ahora\ny puedo hacer algo?', INK, 10)
    for x, l, c, b, s in ((2, 'Sí', G, 'Resolver', '«Mañana vence la factura»:\nun paso y una fecha'), (6, 'No', V, 'Convivir con la duda', '«¿Y si enfermo dentro\nde diez años?»: no buscar\nmás certeza')):
        arr(ax, (4 + (x - 4) * .5, 4.48), (x, 3.2)); txt(ax, x + (-.55 if x < 4 else .55), 3.95, l, 12, c, weight='bold'); box(ax, x, 2.7, 3.6, .85, b, c, 10.6); panel(ax, x - 1.8, .5, 3.6, 1.6); txt(ax, x, 1.3, s, 9.2)
    save(fig, 'decidir-preocupacion.png')
if want('insomnio'):
    fig, ax = plt.subplots(figsize=(5.8, 2.9))
    D = [('En persona, con terapeuta', 1.83, G), ('Trabajar pensamientos', 1.68, G), ('Restringir tiempo en cama', 1.49, G), ('Control de estímulos', 1.43, G), ('Higiene del sueño', 1.01, MUTE), ('Relajación', .81, A)]
    for i, (t, v, c) in enumerate(D[::-1]): ax.barh(i, v - 1, left=1, color=c, height=.6); ax.text(max(v, 1) + .02, i, dec(v), va='center', fontsize=9.8, weight='bold', color=INK)
    ax.axvline(1, c=INK, lw=1); ax.set_yticks(range(6)); ax.set_yticklabels([d[0] for d in D[::-1]], color=INK, fontsize=9.4); ax.set_xlim(.7, 2); ax.set_xticks([.8, 1, 1.2, 1.4, 1.6, 1.8]); comma(ax.xaxis); ax.set_xlabel('Razón de probabilidades de remisión (1 = no aporta)', fontsize=9); clean(ax); ax.spines['left'].set_visible(False); ax.tick_params(axis='y', length=0); save(fig, 'insomnio-componentes.png')
# ---------- Unidad 16
if want('cams'):
    fig, axs = plt.subplots(1, 2, figsize=(8.2, 3))
    for ax, tt, f, v in ((axs[0], 'CAMS: ansiedad', 'Sertralina', [80.7, 59.7, 54.9, 23.7]), (axs[1], 'TADS: depresión', 'Fluoxetina', [71.0, 43.2, 60.6, 34.8])):
        b = ax.bar(range(4), v, color=[P, G, V, MUTE], width=.66); ax.set_xticks(range(4)); ax.set_xticklabels([f'TCC y\n{f.lower()}', 'TCC', f, 'Placebo'], color=INK, fontsize=9.4); ax.set_ylim(0, 95); ax.set_yticks([])
        for i, x in enumerate(v): ax.text(i, x + 2, f'{dec(x, 1)} %', ha='center', fontsize=10, weight='bold', color=INK)
        ax.set_title(tt, fontsize=11, weight='bold'); clean(ax); ax.spines['left'].set_visible(False); ax.tick_params(length=0)
    save(fig, 'cams-tads.png')
if want('coercitivo'):
    fig, ax = canvas(5.8, 4.2, 8, 6.1)
    ring(ax, 4, 3.8, 2.7, 1.75, ['El niño grita:\nquiere un dulce', 'El adulto\ndice que no', 'Grita más', 'El adulto cede'], [A, P, A, P], 2.5, .95, 9.4)
    for x, c, t, s in ((2, A, 'El niño aprende a gritar', 'consigue el dulce:\nrefuerzo positivo'), (6, P, 'El adulto aprende a ceder', 'cesan los gritos:\nrefuerzo negativo')): panel(ax, x - 1.9, .08, 3.8, 1.3); txt(ax, x, 1.1, t, 8.8, c, weight='bold'); txt(ax, x, .5, s, 8.8)
    save(fig, 'ciclo-coercitivo.png')
