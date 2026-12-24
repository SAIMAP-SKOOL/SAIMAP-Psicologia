"""Figuras propias del temario de Psicología Positiva. python3 tools/figuras.py → img/*"""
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


if want('tres-pilares'):
    fig, ax = canvas(7.2, 3.7, 12, 6.2)
    for x, c, t, e in ((2, G, 'Experiencias', 'emociones agradables\nsatisfacción\ninterés'), (6, P, 'Rasgos', 'fortalezas\ntalentos\nintereses'), (10, V, 'Instituciones', 'familia\nescuela\ntrabajo')):
        box(ax, x, 5.3, 3.4, 1, t, c, 11)
        box(ax, x, 3.35, 3.4, 2.4, e, SOFT, 9.6, INK, False)
    box(ax, 6, 1.1, 11.4, 1.1, 'Relaciones: el tejido que une los tres pilares', A, 10.5)
    save(fig, 'tres-pilares.png')

if want('linea-tiempo-pp'):
    ev = [('s. IV a. C.', 'Aristóteles', 'eudaimonía', V), ('finales s. XIX', 'James', 'experiencia\nsubjetiva', V), ('1954', 'Maslow', 'autorrealización', V),
          ('1958', 'Jahoda', 'salud mental\npositiva', T), ('1989', 'Ryff', 'bienestar\npsicológico', T), ('1998', 'Seligman', 'preside\nla APA', P),
          ('2000', 'Número especial', 'American\nPsychologist', P), ('2004', 'Fortalezas', '24 fortalezas,\n6 virtudes', P), ('2011', 'PERMA', 'teoría del\nbienestar', P), ('2013–2024', 'Revisión', 'críticas y\nréplicas', A)]
    fig, ax = canvas(9.6, 3.6, 21, 7); ax.plot([.3, 20.7], [3.5, 3.5], color=MUTE, lw=2, zorder=0)
    for k, (y, n, d, c) in enumerate(ev):
        x = 1.35 + 2.03 * k; up = k % 2 == 0; s = 1 if up else -1
        ax.plot([x, x], [3.5, 3.5 + s * .8], color=c, lw=1.4); ax.add_patch(Circle((x, 3.5), .16, color=c, zorder=3))
        txt(ax, x, 3.5 + s * 1.15, y, 9.2, c, weight='bold'); txt(ax, x, 3.5 + s * 1.72, n, 9.4, INK, weight='bold'); txt(ax, x, 3.5 + s * 2.6, d, 8.6, MUTE)
    save(fig, 'linea-tiempo-pp.png')

if want('indefension-triadico'):
    fig, ax = canvas(9, 4.9, 15, 8.6)
    for x, t in ((5, 'Fase 1: arnés'), (10.6, 'Fase 2: caja de lanzadera')): txt(ax, x, 8.2, t, 10.4, MUTE, weight='bold')
    for y, c, a, b, d in ((7.1, G, 'Con control', 'puede detener\nla descarga', 'aprende a escapar'), (5.4, A, 'Sin control', 'misma descarga,\nnada la detiene', 'muchos no intentan escapar'), (3.7, P, 'Sin descarga', 'solo arnés', 'aprende a escapar')):
        box(ax, 1.6, y, 2.8, 1.1, a, c, 10); box(ax, 5.6, y, 3.6, 1.1, b, SOFT, 9.4, INK, False); box(ax, 11.6, y, 5, 1.1, d, c, 9.8)
        arr(ax, (7.6, y), (8.9, y))
    box(ax, 3.7, 1.3, 7, 1.9, 'Lectura de 1967\n«Aprende que nada de lo\nque hace sirve»', SOFT, 9.6, INK, True, MUTE); box(ax, 11.3, 1.3, 7, 1.9, 'Lectura de 2016\nLa pasividad es la respuesta por\ndefecto; se aprende el control', '#E6EEF4', 9.6, INK, True, P); arr(ax, (7.3, 1.3), (7.7, 1.3))
    save(fig, 'indefension-triadico.png')

if want('criticas-balanza'):
    table('criticas-balanza.png', ['La crítica', 'La respuesta', 'Veredicto'],
          [['Separa lo positivo\nde lo negativo', 'La «segunda ola» estudia\nlos dos juntos', 'Acertó en parte'],
           ['Promete felicidad\nsin límites', 'La investigación no;\nalgunos libros y cursos, sí', 'Acierta con la\nautoayuda'],
           ['Es individualista', 'También estudia instituciones\ny políticas', 'Acierta en el énfasis'],
           ['No aporta nada nuevo', 'Agenda común, instrumentos\ny ensayos', 'Exagerada'],
           ['Sus estudios\nson frágiles', 'Se piden muestras amplias\ny prerregistro', 'La mejor respaldada\npor los datos']],
          [3.8, 4.8, 4], [A, P, G], w=8, rh=.74, fs=9.6, hfs=10.6)

if want('valencia-activacion'):
    fig, ax = canvas(6.4, 5, 10, 8)
    ax.add_patch(Rectangle((.6, .8), 4.4, 3.2, color='#EAF0F5', zorder=0)); ax.add_patch(Rectangle((.6, 4), 4.4, 3.2, color='#F8E9E5', zorder=0))
    ax.add_patch(Rectangle((5, .8), 4.4, 3.2, color='#E8F3EC', zorder=0)); ax.add_patch(Rectangle((5, 4), 4.4, 3.2, color='#FBF3E1', zorder=0))
    arr(ax, (.5, 4), (9.6, 4)); arr(ax, (5, .7), (5, 7.4))
    txt(ax, 5, 7.65, 'activación alta', 9, MUTE); txt(ax, 5, .4, 'activación baja', 9, MUTE); txt(ax, 1.4, 4.25, 'desagradable', 9, MUTE); txt(ax, 8.8, 4.25, 'agradable', 9, MUTE)
    for x, y, t, c in ((1.9, 6.7, 'miedo', A), (2.9, 6, 'ira', A), (1.6, 5.2, 'asco', A), (7.7, 6.8, 'euforia', '#A8741A'), (6.7, 6, 'entusiasmo', '#A8741A'), (8.2, 5.2, 'alegría', '#A8741A'),
                       (1.8, 3, 'tristeza', P), (3.7, 2.3, 'aburrimiento', P), (2, 1.5, 'abatimiento', P), (8, 3.1, 'ternura', '#357A50'), (6.6, 2.2, 'serenidad', '#357A50'), (8.1, 1.4, 'calma', '#357A50')): txt(ax, x, y, t, 11, c, weight='bold')
    save(fig, 'valencia-activacion.png')

if want('ocho-familias'):
    fam = [('Ensalzan a uno mismo', 'orgullo auténtico, fiero,\nnaches, sentirse respetado', P), ('Ensalzan a otros', 'admiración, elevación,\ngratitud, inspiración', G), ('Miran al pasado', 'perdón, nostalgia,\nalivio', V), ('Miran al futuro', 'entusiasmo, coraje,\ndeterminación, esperanza', T),
           ('Peligrosas', 'lujuria, schadenfreude,\narrogancia', A), ('Afectuosas', 'amor, apego, ternura,\nempatía positiva', G), ('Por activación', 'euforia,\ncalma', Y), ('Rompen lo esperado', 'diversión, asombro,\ncuriosidad, sorpresa positiva', P)]
    fig, ax = canvas(9, 6, 14, 10.4)
    for k, (t, e, c) in enumerate(fam):
        x, y = (3.5, 10.5)[k % 2], 9.1 - 2.55 * (k // 2)
        box(ax, x, y + .55, 6.4, .85, t, c, 11.2); box(ax, x, y - .55, 6.4, 1.2, e, SOFT, 10.4, INK, False)
    save(fig, 'ocho-familias.png')

if want('global-local'):
    fig, ax = canvas(6.6, 4.6, 12, 8.4)
    TR = [(0, 1.3), (-.45, .65), (.45, .65), (-.9, 0), (0, 0), (.9, 0)]; SQ = [(a, b) for a in (-.8, 0, .8) for b in (-.1, .6, 1.3)]
    def small(cx, cy, pts, kind, c):
        for a, b in pts:
            if kind == 's': ax.add_patch(Rectangle((cx + a - .17, cy + b - .17), .34, .34, color=c))
            else: ax.add_patch(plt.Polygon([(cx + a - .21, cy + b - .18), (cx + a + .21, cy + b - .18), (cx + a, cy + b + .22)], color=c))
    small(6, 6.1, TR, 's', INK); txt(ax, 6, 8, 'Modelo', 10.4, INK, weight='bold')
    small(2.8, 2.6, TR, 't', P); small(9.2, 2.6, SQ, 's', A)
    arr(ax, (5, 5.5), (3.5, 4.5), MUTE); arr(ax, (7, 5.5), (8.5, 4.5), MUTE); txt(ax, 6, 4.9, '¿cuál se parece más?', 9.4, MUTE)
    txt(ax, 2.8, 1.5, 'Misma forma de conjunto', 10, P, weight='bold'); txt(ax, 2.8, .9, 'mirada global', 9.4, MUTE); txt(ax, 9.2, 1.5, 'Mismos detalles', 10, A, weight='bold'); txt(ax, 9.2, .9, 'mirada local', 9.4, MUTE)
    save(fig, 'global-local.png')

if want('ampliar-construir'):
    cycle('ampliar-construir.png', [('Emoción\nagradable', Y), ('Se amplían atención\ne ideas', G), ('Se prueban cosas\ny se crean vínculos', T), ('Quedan recursos\nduraderos', P), ('Más ocasiones\nde sentirse bien', V)], 'espiral\nascendente', w=7, h=4.9, bw=3.5, bh=1.15, fs=9.6, R=(4, 3))

if want('cociente'):
    fig, ax = canvas(9, 4.3, 15, 7.4)
    for x, c, y, t in ((2.6, A, '2005', 'Fredrickson y Losada\nproponen el 2,9013'), (7.5, P, '2013', 'Brown, Sokal y Friedman\nrefutan las ecuaciones'), (12.4, V, '2013', 'Se retira el\nmodelo matemático')):
        txt(ax, x, 7, y, 12, c, weight='bold'); box(ax, x, 5.7, 4.2, 1.4, t, c, 9.8)
    arr(ax, (4.8, 5.7), (5.3, 5.7)); arr(ax, (9.7, 5.7), (10.2, 5.7))
    box(ax, 3.8, 3.7, 6.8, .85, 'Cae', A, 11); box(ax, 3.8, 1.8, 6.8, 2.5, 'El número exacto\nEl modelo de ecuaciones\nEl «tres a uno» como receta', SOFT, 10.2, INK, False)
    box(ax, 11.2, 3.7, 6.8, .85, 'Sigue a prueba', G, 11); box(ax, 11.2, 1.8, 6.8, 2.5, 'La hipótesis de ampliar y construir\nLa frecuencia de emociones\nagradables como dato útil', SOFT, 10.2, INK, False)
    save(fig, 'cociente-31-caida.png')

if want('monjas'):
    table('monjas-dos-estudios.png', ['', 'Snowdon et al. (1996)', 'Danner et al. (2001)'],
          [['Qué midió', 'Densidad de ideas en la\nautobiografía juvenil', 'Emociones positivas en la\nautobiografía juvenil'],
           ['Con qué lo\nrelacionó', 'Rendimiento cognitivo\ny alzhéimer en la vejez', 'Mortalidad entre los\n75 y los 95 años'],
           ['Muestra', '93 evaluadas;\n14 fallecidas estudiadas', '180 autobiografías'],
           ['Qué halló', 'Baja densidad: alzhéimer\nconfirmado en las fallecidas', 'Más emociones positivas,\nmenos mortalidad'],
           ['Qué no\ndemuestra', 'Que la alegría proteja\ndel alzhéimer', 'Que estar alegre\nalargue la vida']],
          [2.4, 5, 5], [MUTE, V, G], w=8.4, rh=.78, fs=9.8, hfs=10.8)

if want('dinero'):
    fig, ax = plt.subplots(figsize=(6.4, 4)); clean(ax); x = np.linspace(0, 10, 200)
    for y, c, t, ty in ((6.3 + .28 * x + .012 * x ** 2.1, G, 'el grupo más feliz: acelera', 10.4), (4 + .3 * x, P, 'la mayoría: sube sin parar', 4.3), (1.2 + 2 * (1 - np.exp(-.5 * x)), A, 'el menos feliz: se aplana', 1.9)):
        ax.plot(x, y, color=c, lw=3)
        ax.text({G: 2.2, P: 5.2, A: 4.6}[c], ty, t, color=c, fontsize=10.4, weight='bold', ha='left')
    ax.set_ylim(0, 12.5); ax.set_xlim(0, 10.2); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('ingresos (escala logarítmica)', fontsize=10); ax.set_ylabel('felicidad', fontsize=10)
    note(ax, 'Curvas esquemáticas, sin escala, a partir de Killingsworth et al. (2023)', -.17); save(fig, 'dinero-felicidad.png')

if want('bienestar-subjetivo'):
    fig, ax = canvas(7.2, 3.8, 13, 6.8)
    box(ax, 6.5, 6, 7.2, 1.1, 'Bienestar subjetivo', P, 12.5)
    for x, c, t, e in ((2.2, V, 'Satisfacción vital', 'un juicio sobre\nla propia vida'), (6.5, G, 'Afecto agradable', 'frecuente'), (10.8, A, 'Afecto desagradable', 'poco frecuente')):
        box(ax, x, 3.5, 3.9, 1.1, t, c, 10); txt(ax, x, 2.2, e, 10, INK); arr(ax, (x, 4.15), (6.5 + (x - 6.5) * .55, 5.35))
    txt(ax, 2.2, .8, 'componente cognitivo', 9.6, V, weight='bold'); txt(ax, 8.65, .8, 'componente afectivo', 9.6, INK, weight='bold'); ax.plot([4.8, 12.5], [1.35, 1.35], color=MUTE, lw=1.2)
    save(fig, 'bienestar-subjetivo.png')

if want('adaptacion'):
    fig, axs = plt.subplots(1, 4, figsize=(9.6, 3), sharey=True); x = np.linspace(-3, 8, 300); d = x >= 0
    ys = [('Matrimonio', G, np.where(d, 1.1 * np.exp(-.8 * np.clip(x, 0, None)), .25 * np.exp(x))), ('Viudedad', V, np.where(d, -2.4 * np.exp(-.38 * np.clip(x, 0, None)), 0)),
          ('Desempleo', Y, np.where(d, -.65 - 1.2 * np.exp(-.9 * np.clip(x, 0, None)), 0)), ('Discapacidad grave', A, np.where(d, -1.35 - .9 * np.exp(-.7 * np.clip(x, 0, None)), 0))]
    for ax, (t, c, y) in zip(axs, ys):
        clean(ax); ax.axhline(0, color=MUTE, ls=':', lw=1.3); ax.axvline(0, color=MUTE, ls='--', lw=1); ax.plot(x, y, color=c, lw=3); ax.set_title(t, weight='bold', fontsize=11); ax.set_xticks([0]); ax.set_xticklabels(['suceso'], fontsize=9.4); ax.set_yticks([]); ax.set_ylim(-2.8, 1.6)
    axs[0].set_ylabel('satisfacción vital', fontsize=10); axs[0].text(-2.9, -.3, 'nivel previo', fontsize=8.4, color=MUTE); axs[0].set_xlabel(' ')
    fig.text(.02, .02, 'Curvas esquemáticas, sin escala', fontsize=8, color=MUTE); save(fig, 'adaptacion-sucesos.png')

if want('continuo'):
    st = [('Desmotivación', '«No sé para qué\nestudio esto»', MUTE), ('Externa', '«Si apruebo, me\npagan el viaje»', A), ('Introyectada', '«Me sentiría\nculpable si no»', '#D98B3A'), ('Identificada', '«Me importa para\nejercer bien»', T), ('Integrada', '«Encaja con quien\nquiero ser»', P), ('Intrínseca', '«Me encanta\nleer sobre esto»', G)]
    fig, ax = canvas(9.8, 4.2, 19.2, 7.6)
    for k, (t, e, c) in enumerate(st):
        x = 1.6 + 3.2 * k; y = 2.2 + .5 * k; box(ax, x, y + .75, 2.95, .85, t, c, 9.6); box(ax, x, y - .55, 2.95, 1.45, e, SOFT, 8.8, INK, False)
    ax.plot([3.3, 3.3, 15.9, 15.9], [6.1, 6.4, 6.4, 6.1], color=INK, lw=1.2); txt(ax, 9.6, 6.85, 'motivación extrínseca', 10.4, INK, weight='bold')
    arr(ax, (.4, .4), (18.8, .4), MUTE); txt(ax, 9.6, .02, 'más autodeterminación', 9.6, MUTE, va='top')
    save(fig, 'continuo-regulacion.png')

if want('ryff'):
    fig, ax = canvas(7, 5.2, 14, 10); cx, cy = 7, 5
    it = [('Autoaceptación', '¿Me acepto\ncomo soy?', V), ('Relaciones positivas', '¿Tengo vínculos\nde confianza?', G), ('Autonomía', '¿Decido yo, pese\na la presión?', A), ('Dominio del entorno', '¿Manejo mi\nvida diaria?', T), ('Crecimiento personal', '¿Sigo\ncambiando?', Y), ('Propósito en la vida', '¿Hacia dónde\nvoy?', P)]
    pos = [(3.1, 8.4), (10.9, 8.4), (11.7, 5), (10.9, 1.6), (3.1, 1.6), (2.3, 5)]
    ax.add_patch(plt.Polygon([(5.6, 7), (8.4, 7), (9.3, 5), (8.4, 3), (5.6, 3), (4.7, 5)], fc='#E6EEF4', ec=P, lw=1.4)); txt(ax, cx, cy, 'Bienestar\npsicológico', 11.4, P, weight='bold')
    for (x, y), (t, e, c) in zip(pos, it): box(ax, x, y + .55, 4.3, .85, t, c, 9.8); txt(ax, x, y - .6, e, 9.6)
    save(fig, 'ryff-seis.png')

if want('uno-o-dos'):
    fig, ax = canvas(7, 3.8, 14, 7.4)
    for cx, d, a, b, r, s in ((3.5, .3, 'Diener', 'Ryff', ',96', 'Disabato et al. (2016)'), (10.5, .2, 'Bienestar\nsubjetivo', 'PERMA', ',98', 'Goodman et al. (2018)')):
        ax.add_patch(Circle((cx - d, 3.7), 2, fc=P, alpha=.38, ec=P, lw=2)); ax.add_patch(Circle((cx + d, 3.7), 2, fc=G, alpha=.38, ec=G, lw=2))
        txt(ax, cx, 3.7, r, 22, INK, weight='bold'); txt(ax, cx - 1.9, 6.5, a, 10.2, P, weight='bold'); txt(ax, cx + 1.9, 6.5, b, 10.2, '#357A50', weight='bold'); txt(ax, cx, .9, s, 9.6, MUTE)
    txt(ax, 7, .15, 'Correlación entre los factores latentes', 9.2, MUTE); save(fig, 'uno-o-dos-bienestares.png')

if want('keyes-prevalencia'):
    bars('keyes-prevalencia.png', ['Florecimiento', 'Salud mental\nmoderada', 'Languidecimiento', 'Episodio\ndepresivo mayor'], [17.2, 56.6, 12.1, 14.1], [G, P, Y, A], 'adultos de EE. UU.', w=6.6, h=3.8, mx=65, src='Keyes (2002), N = 3.032, 25–74 años')

if want('flujo'):
    fig, ax = canvas(6, 4.8, 10, 8.2)
    for x, y, t, c in ((3, 6, 'Ansiedad', A), (7.2, 6, 'Flujo', G), (3, 2.7, 'Apatía', MUTE), (7.2, 2.7, 'Aburrimiento\no relajación', Y)): box(ax, x, y, 3.9, 3, t, c, 13)
    arr(ax, (.75, 1.1), (.75, 7.7)); arr(ax, (.75, 1.1), (9.5, 1.1)); txt(ax, .3, 4.4, 'reto', 11, INK, rotation=90, weight='bold'); txt(ax, 5.1, .6, 'habilidad', 11, INK, weight='bold')
    txt(ax, .85, 7.95, 'alto', 9, MUTE, ha='left'); txt(ax, 9.3, .6, 'alta', 9, MUTE); save(fig, 'flujo-canales.png')

if want('perma'):
    it = [('P', 'Emociones\npositivas', 'reírse en una\ncena larga', Y), ('E', 'Implicación', 'tocar la guitarra\ny perder la hora', G), ('R', 'Relaciones', 'tener a quién\nllamar', A), ('M', 'Sentido', 'cuidar un huerto\ndel barrio', V), ('A', 'Logro', 'acabar un\nmedio maratón', P)]
    fig, ax = canvas(9.2, 3.6, 17, 6.4)
    for k, (l, t, e, c) in enumerate(it):
        x = 1.7 + 3.4 * k; ax.add_patch(Circle((x, 5.3), .85, color=c)); txt(ax, x, 5.27, l, 22, 'white', weight='bold'); box(ax, x, 3.3, 3.15, 1.3, t, c, 10.6); box(ax, x, 1.5, 3.15, 1.5, e, SOFT, 9.4, INK, False)
    save(fig, 'perma-prisma.png')

if want('via-24'):
    it = [('Sabiduría', ['creatividad', 'curiosidad', 'juicio', 'amor por\naprender', 'perspectiva'], P), ('Coraje', ['valentía', 'perseverancia', 'honestidad', 'vitalidad'], A), ('Humanidad', ['amor', 'bondad', 'inteligencia\nsocial'], G), ('Justicia', ['ciudadanía', 'equidad', 'liderazgo'], T), ('Templanza', ['perdón', 'humildad', 'prudencia', 'autorregulación'], V), ('Trascendencia', ['belleza y\nexcelencia', 'gratitud', 'esperanza', 'humor', 'espiritualidad'], '#B9801F')]
    fig, ax = canvas(9.6, 4.6, 18, 8.4)
    for k, (t, l, c) in enumerate(it):
        x = 1.5 + 3 * k; box(ax, x, 7.7, 2.8, .95, t, c, 10.6)
        for j, e in enumerate(l): box(ax, x, 6.3 - 1.3 * j, 2.8, 1.05, e, SOFT, 9.4, INK, False, c)
    save(fig, 'via-24.png')

if want('fortalezas-satisfaccion'):
    fig, ax = canvas(6.6, 4.4, 12, 8)
    for x, c, t, l in ((3, G, 'Las más asociadas', ['esperanza', 'vitalidad', 'gratitud', 'amor', 'curiosidad']), (9, MUTE, 'Las menos asociadas', ['modestia', 'belleza', 'creatividad', 'juicio', 'amor por aprender'])):
        box(ax, x, 7.4, 5.4, .95, t, c, 11.4)
        for j, e in enumerate(l): box(ax, x, 6 - 1.15 * j, 5.4, .9, e, SOFT, 10.6, INK, False)
    txt(ax, 6, .45, 'Park, Peterson y Seligman (2004), 5.299 adultos. Sin orden de magnitud', 8.6, MUTE); save(fig, 'fortalezas-satisfaccion.png')

if want('malvavisco'):
    fig, ax = canvas(9.2, 3.7, 17, 6.6)
    for x, c, y, t in ((2.7, Y, 'Estudios originales', 'Esperar más de niño se\nasocia a mejores notas\ny adaptación después'), (8.5, P, '2018 · Watts et al.', 'La asociación es la mitad.\nCon familia y capacidad\ntemprana, dos tercios menos'), (14.3, A, '2024 · Sperber et al.', '702 personas a los 26 años:\nno predice de forma fiable\nla vida adulta')):
        box(ax, x, 5.6, 5.1, .95, y, c, 10.8); box(ax, x, 3.6, 5.1, 2.4, t, SOFT, 9.8, INK, False)
    for x in (5.6, 11.4): arr(ax, (x - .3, 5.6), (x + .3, 5.6))
    ax.text(0, 1.35, 'Tamaño de la asociación (orientativo)', fontsize=9, color=MUTE)
    for x, w, c in ((2.7, 4.8, Y), (8.5, 2.4, P)): ax.add_patch(Rectangle((x - 2.5, .5), w, .5, color=c))
    ax.add_patch(Rectangle((6, -.15), .8, .5, color=V)); txt(ax, 6.95, .1, 'con controles', 8.8, MUTE, ha='left'); ax.add_patch(Rectangle((11.8, .5), .08, .5, color=A)); txt(ax, 12.05, .75, 'sin predicción fiable', 8.8, MUTE, ha='left'); ax.set_ylim(-.4, 6.6)
    save(fig, 'malvavisco-replica.png')

if want('esperanza'):
    fig, ax = canvas(7, 4.2, 14, 8)
    box(ax, 1.9, 4, 2.9, 1.4, 'Yo, hoy', P, 11); box(ax, 12.1, 4, 2.9, 1.4, 'Meta', G, 12)
    ax.plot([3.4, 5, 6.5], [4.6, 6.2, 6.2], color=A, lw=2.4); txt(ax, 7, 6.2, '✕', 20, A, weight='bold'); ax.plot([7.5, 9, 10.6], [6.2, 6.2, 4.7], color=MUTE, lw=1.6, ls=':'); txt(ax, 7, 7.2, 'ruta A: cortada', 10.4, A, weight='bold')
    ax.plot([3.4, 5, 9], [3.4, 1.9, 1.9], color=G, lw=3); arr(ax, (9, 1.9), (10.7, 3.3), G, lw=3, ms=18); txt(ax, 7, 2.5, 'ruta B: alternativa', 10.4, '#357A50', weight='bold')
    txt(ax, 7, 4.3, 'Vías: «sé por dónde ir»', 10.4, INK, weight='bold'); txt(ax, 7, 1.0, 'Agencia: «puedo y quiero recorrerla»', 10.4, INK, weight='bold'); save(fig, 'esperanza-snyder.png')

if want('humor'):
    fig, ax = canvas(6.8, 4.5, 12, 8)
    txt(ax, 4.4, 7.6, 'Mira a los demás', 10.6, INK, weight='bold'); txt(ax, 9.2, 7.6, 'Mira a uno mismo', 10.6, INK, weight='bold'); txt(ax, .7, 5.5, 'Benigno', 10.6, '#357A50', weight='bold', rotation=90); txt(ax, .7, 2, 'Dañino', 10.6, A, weight='bold', rotation=90)
    for x, y, t, e, c in ((4.4, 5.5, 'Afiliativo', 'bromear para\nestar a gusto juntos', G), (9.2, 5.5, 'De automejora', 'verle la gracia\na un mal día', T), (4.4, 2, 'Agresivo', 'ridiculizar\na otra persona', A), (9.2, 2, 'Autodescalificador', 'humillarse para\ncaer bien', '#B9801F')):
        box(ax, x, y + .85, 4.5, .95, t, c, 11.2); box(ax, x, y - .6, 4.5, 1.6, e, SOFT, 10, INK, False)
    save(fig, 'humor-estilos.png')

if want('coherencia'):
    fig, ax = canvas(7.2, 4.4, 14, 8.4); x = np.linspace(0, 14, 300)
    ax.fill_between(x, .2, 3.1 + .18 * np.sin(2 * x), color='#CFE2EE', zorder=0)
    for k in (0.9, 1.7): ax.plot(x, k + .15 * np.sin(2 * x + k * 3), color='white', lw=2)
    ax.add_patch(Circle((7.6, 3.65), .42, color=A)); ax.plot([7.3, 6, 4.9], [3.2, 2.95, 3.0], color=A, lw=7, solid_capstyle='round'); ax.plot([7.4, 8.5, 9.4], [3.1, 3.5, 3.0], color=A, lw=5, solid_capstyle='round')
    for xx, t, e, c in ((2.4, 'Comprender', 'lo que pasa\ntiene explicación', P), (7, 'Manejar', 'tengo con\nqué responder', G), (11.6, 'Dar sentido', 'merece la pena\nel esfuerzo', V)): box(ax, xx, 7.6, 4.2, .95, t, c, 11.2); txt(ax, xx, 6.3, e, 10)
    txt(ax, 7, .55, 'el río: las exigencias de la vida', 9.8, P); arr(ax, (2.4, 5.6), (5.6, 4.3), MUTE); arr(ax, (7, 5.6), (7.4, 4.4), MUTE); arr(ax, (11.6, 5.6), (9, 4.3), MUTE); save(fig, 'coherencia-antonovsky.png')

if want('felicidad-mortalidad'):
    fig, ax = plt.subplots(figsize=(6.8, 3)); clean(ax); ax.axvline(1, color=INK, ls='--', lw=1.3)
    for y, m, lo, hi, c, t in ((1, .82, .76, .89, G, 'Bienestar alto\nChida y Steptoe (2008)\n35 estudios'), (0, .98, .94, 1.01, A, 'Infelicidad, con ajuste\npor salud. Liu et al. (2016)\n719.671 mujeres')):
        ax.plot([lo, hi], [y, y], color=c, lw=4); ax.plot(m, y, 'o', color=c, ms=12); ax.text(m, y + .2, dec(m), ha='center', fontsize=11, weight='bold', color=c)
    ax.set_yticks([0, 1]); ax.set_yticklabels(['Infelicidad, ajustada por salud\nLiu et al. (2016)\n719.671 mujeres', 'Bienestar alto\nChida y Steptoe (2008)\n35 estudios'], fontsize=9.4, color=INK); ax.set_ylim(-.5, 1.6); ax.set_xlim(.7, 1.08); ax.set_xticks([.7, .8, .9, 1]); comma(ax.xaxis); ax.set_xlabel('riesgo relativo de mortalidad (1 = sin diferencia)', fontsize=9.6)
    ax.text(-.42, -.36, 'Miden exposiciones opuestas: lo que importa es si el intervalo incluye el 1', transform=ax.transAxes, fontsize=8, color=MUTE); save(fig, 'felicidad-mortalidad.png')

if want('keyes-dos-ejes'):
    fig, ax = canvas(7.2, 5, 13, 9)
    txt(ax, 4.2, 8.6, 'Sin trastorno', 11, INK, weight='bold'); txt(ax, 9.8, 8.6, 'Con trastorno', 11, INK, weight='bold'); txt(ax, .6, 6.1, 'Bienestar alto', 11, INK, weight='bold', rotation=90); txt(ax, .6, 2.2, 'Bienestar bajo', 11, INK, weight='bold', rotation=90)
    for x, y, t, e, c in ((4.2, 6.1, 'Florecer', 'Nerea cuida sus amistades\ny le gusta el rumbo que lleva', G), (9.8, 6.1, 'Trastorno con bienestar', 'Yolanda, con trastorno bipolar\nestable, dirige un coro', T), (4.2, 2.2, 'Languidecer', 'Tomás no tiene diagnóstico,\npero vive en piloto automático', Y), (9.8, 2.2, 'Trastorno y languidez', 'Iván tiene depresión, se ha\naislado y no ve sentido', A)):
        box(ax, x, y + 1.1, 5.3, 1, t, c, 11); box(ax, x, y - .6, 5.3, 2, e, SOFT, 9.6, INK, False)
    save(fig, 'keyes-dos-ejes.png')

if want('mapa-instrumentos'):
    table('mapa-instrumentos.png', ['Qué quiero saber', 'Con qué se mide', 'Ítems'],
          [['¿Cómo está de ánimo?', 'PANAS · EVEA', '20 · 16'], ['¿Está satisfecho\ncon su vida?', 'SWLS', '5'], ['¿Crece y tiene rumbo?', 'PWBS de Ryff', '29 (versión española)'],
           ['¿Cómo va el bienestar\nen conjunto?', 'MHC-SF · PHI ·\nFlourishing Scale', '14 · 21 · 8'], ['¿Qué fortalezas usa?', 'VIA-IS', '240 (hay breves)'], ['¿Qué espera del futuro?', 'Escala de esperanza ·\nLOT-R', '12 · 10'], ['¿Agradece?\n¿Saborea?', 'GQ-6 · SBI', '6 · 24']],
          [4.6, 4.4, 3.8], [P, G, V], w=8.2, rh=.66, fs=9.8, hfs=10.8)

def hb(name, labs, vals, cols, xl, src, w=6.8, h=3.2, lim=None):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); n = len(vals); ax.barh(range(n)[::-1], vals, color=cols, height=.58); ax.axvline(0, color=INK, lw=1)
    for i, v in enumerate(vals): ax.text(max(v, 0) + .01, n - 1 - i, dec(v, 3 if round(v, 2) != v else 2).replace('-', '−'), va='center', fontsize=11, weight='bold', color=INK)
    ax.set_yticks(range(n)[::-1]); ax.set_yticklabels(labs, fontsize=10, color=INK); ax.set_xlabel(xl, fontsize=9.6); comma(ax.xaxis); ax.set_xlim(*lim); note(ax, src, -.3); save(fig, name)

if want('gratitud-comparador'):
    hb('gratitud-comparador.png', ['Frente a solo medir', 'Frente a otra actividad', 'Frente a una técnica\npsicológica activa'], [.31, .17, -.03], [G, Y, A], 'efecto en el bienestar (d)', 'Davis et al. (2016). El último valor no es significativo', h=3, lim=(-.06, .4))
if want('ipp-tamanos'):
    hb('ipp-tamanos.png', ['Gratitud (Choi et al., 2025)', 'Amabilidad (Curry et al., 2018)', 'Mejor yo posible (Carrillo et al., 2019)', 'Programas positivos (Carr et al., 2021)', 'Saboreo (Chen et al., 2026)'], [.19, .28, .325, .39, .51], [Y, G, T, P, V], 'tamaño del efecto', 'Distintos comparadores, muestras y medidas: no es una clasificación', w=8.4, h=3.5, lim=(0, .6))

if want('cuando-usar'):
    fig, ax = canvas(7.4, 5.6, 14, 10.8)
    qs = [('¿Hay crisis o ideas de suicidio?', 'Atención urgente: 024 o 112', A), ('¿Depresión grave o trauma\nsin estabilizar?', 'Primero, el tratamiento indicado.\nEsto, como mucho, complementa', '#B9801F'), ('¿El ejercicio aumenta la culpa\no la presión?', 'Parar y cambiar de actividad', V)]
    for k, (q, r, c) in enumerate(qs):
        y = 9.8 - 2.9 * k; box(ax, 3.4, y, 6.4, 1.5, q, P, 10); box(ax, 11, y, 5.8, 1.5, r, c, 9.4); arr(ax, (6.75, y), (7.95, y)); txt(ax, 7.3, y + .38, 'sí', 10, INK, weight='bold'); arr(ax, (3.4, y - .85), (3.4, y - 2.05)); txt(ax, 3.85, y - 1.45, 'no', 10, INK, weight='bold')
    box(ax, 3.4, 1.05, 6.4, 1.4, 'Probar, medir y ajustar', G, 11); save(fig, 'cuando-usar-ipp.png')

if want('fava'):
    fig, ax = plt.subplots(figsize=(6.4, 3.9)); clean(ax); X = np.array([0, 1])
    for off, v, c, l in ((-.19, [25, 40], G, 'TCC de síntomas residuales + estilo de vida + terapia del bienestar'), (.19, [80, 90], MUTE, 'Manejo clínico')):
        ax.bar(X + off, v, .34, color=c, label=l)
        for x, q in zip(X, v): ax.text(x + off, q + 2, f'{q} %', ha='center', fontsize=12, weight='bold')
    ax.set_xticks(X); ax.set_xticklabels(['A los 2 años', 'A los 6 años'], fontsize=11, color=INK); ax.set_ylim(0, 105); ax.set_ylabel('personas que recaen (%)', fontsize=10); ax.legend(frameon=False, fontsize=9, loc='upper center', bbox_to_anchor=(.5, 1.2)); note(ax, 'Fava et al. (1998, 2004). N = 40. Tratamiento combinado', -.18); save(fig, 'fava-recaidas.png')

if want('escuela-trabajo'):
    fig, ax = canvas(9.4, 4, 17.4, 7.2)
    for x, c, t, n, e in ((2.9, P, 'Programa Penn\n(escuela)', '2.498 jóvenes', 'Frente a nada: d de 0,11 a 0,21.\nSin prueba de que supere\na otras actividades'), (8.7, G, 'MYRIAD\n(escuela)', '8.376 adolescentes', 'Mindfulness para todos:\nno superó a la enseñanza\nhabitual (bienestar 0,02)'), (14.5, A, 'Programas individuales\n(trabajo)', '46.336 trabajadores', 'Quien participa no está mejor.\nExcepción: el voluntariado.\nEstudio transversal')):
        box(ax, x, 6.3, 5.4, 1.5, t, c, 10.8); txt(ax, x, 4.8, n, 12, c, weight='bold'); box(ax, x, 2.8, 5.4, 2.6, e, SOFT, 9.6, INK, False)
    txt(ax, 8.7, .9, 'Brunwasser et al. (2009) · Kuyken et al. (2022) · Fleming (2024)', 8.8, MUTE); save(fig, 'escuela-trabajo.png')
