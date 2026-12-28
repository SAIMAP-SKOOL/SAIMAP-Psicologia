"""Figuras propias del temario de Neuropsicología Clínica en Adultos. python tools/figuras.py [nombre…] → img/*"""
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

GR = '#D9DEE2'
def foot(ax, x, y, t='Esquema ilustrativo, no datos'): txt(ax, x, y, t, 7.2, MUTE, ha='left')
def hbars(name, labs, vals, cols, xmax, w=7, h=2.4, lab=None, xlabel='', fs=9):
    fig, ax = plt.subplots(figsize=(w, h)); y = range(len(vals))[::-1]
    ax.barh(list(y), vals, color=cols, height=.62); ax.set_yticks(list(y)); ax.set_yticklabels(labs, fontsize=fs, color=INK)
    for yy, v in zip(y, vals): ax.text(v + xmax * .012, yy, pct(v), va='center', fontsize=fs + .5, weight='bold', color=INK)
    ax.set_xlim(0, xmax); ax.set_xlabel(xlabel, fontsize=8.6); clean(ax); ax.tick_params(axis='y', length=0); save(fig, name)

if want('linea-tiempo-neuropsicologia'):
    fig, ax = canvas(8.6, 3.9, 20, 9); ln(ax, [.5, 19.5], [4.5, 4.5], MUTE, 2)
    ev = [('1861', 'Broca\ncaso Leborgne', P), ('1874', 'Wernicke\notra afasia', P), ('1885', 'Lichtheim\nmodelo', P), ('1900', 'Liepmann\napraxia', P), ('1929', 'Lashley\nacción de masa', A),
          ('1957', 'Scoville\ny Milner: H. M.', G), ('1965', 'Geschwind\ndesconexión', G), ('1970', 'Shallice y\nWarrington: K. F.', G), ('2003', 'Bates et al.\nlesión y síntoma', V), ('2015', 'Boes et al.\nredes de lesión', V)]
    for i, (a, t, c) in enumerate(ev):
        x = 1.4 + i * 1.92; up = i % 2 == 0; y = 6.9 if up else 2.1
        ln(ax, [x, x], [4.5, 5.9 if up else 3.1], c, 1.3); ax.add_patch(Circle((x, 4.5), .16, fc=c, ec='white', zorder=3))
        txt(ax, x, y + (.95 if up else -1.05), a, 10, c, weight='bold'); txt(ax, x, y, t, 7.6)
    foot(ax, .4, .1, 'Selección de hitos; la separación entre ellos no está a escala'); save(fig, 'linea-tiempo-neuropsicologia.png')

if want('unidades-luria'):
    fig, ax = canvas(8, 3.5, 18, 8)
    for x, n, t, z, e, c in ((3, '1', 'Activar', 'Tronco, sistema\nreticular y límbico', 'Tono y vigilia', Y), (9, '2', 'Recibir y guardar', 'Parietal, temporal\ny occipital', 'Analizar la información', P), (15, '3', 'Programar y verificar', 'Frontal', 'Planear, regular y corregir', A)):
        panel(ax, x - 2.75, 1.3, 5.5, 6.3); box(ax, x, 6.7, 5, 1.1, f'{n}. {t}', c, 10); txt(ax, x, 5, z, 9.2); ln(ax, [x - 1.6, x + 1.6], [3.9, 3.9], c, 1); txt(ax, x, 3, e, 9.2, c, weight='bold')
    arr(ax, (5.85, 4.5), (6.2, 4.5), ms=14); arr(ax, (11.85, 4.5), (12.2, 4.5), ms=14); foot(ax, .3, .5); save(fig, 'unidades-luria.png')

if want('doble-disociacion'):
    fig, axs = plt.subplots(1, 2, figsize=(7.4, 2.9), sharey=True)
    for ax, n, v in zip(axs, ('H. M.', 'K. F.'), ((.95, .12), (.2, .9))):
        ax.bar([0, 1], v, color=[P, A], width=.55); ax.axhline(1, c=MUTE, ls='--', lw=1); ax.set_xticks([0, 1]); ax.set_xticklabels(['Corto plazo\nverbal', 'Largo plazo'], color=INK, fontsize=9)
        ax.set_title(n, weight='bold'); ax.set_ylim(0, 1.18); ax.set_yticks([]); clean(ax)
    axs[0].set_ylabel('Rendimiento'); axs[1].text(1.45, 1.04, 'esperable', ha='right', fontsize=7.6, color=MUTE)
    fig.text(.02, .03, 'Esquema ilustrativo, no datos', fontsize=7.2, color=MUTE); fig.subplots_adjust(bottom=.25); fig.tight_layout(rect=(0, .09, 1, 1)); fig.savefig(f'{OUT}/doble-disociacion.png', dpi=200); plt.close(fig); print('ok doble')

if want('resolucion-tecnicas'):
    fig, ax = plt.subplots(figsize=(7.2, 3.9))
    for x, y, w, h, t, c in ((.5, .75, 1.5, .9, 'EEG', G), (.5, 1.95, 1.5, .9, 'MEG', T), (3.1, 3.1, 1.6, .9, 'fMRI', P), (3.1, .75, 1.6, .9, 'fNIRS', V), (5.5, 1.95, 1.7, .9, 'PET y SPECT', A)):
        ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=.02,rounding_size=.15', fc=c, ec='none')); ax.text(x + w / 2, y + h / 2, t, ha='center', va='center', color='white', weight='bold', fontsize=9.5)
    ax.set_xlim(0, 7.8); ax.set_ylim(0, 4.6); ax.set_xticks([1.25, 3.9, 6.35]); ax.set_xticklabels(['Milisegundos', 'Segundos', 'Minutos'], fontsize=9, color=INK)
    ax.set_yticks([1.2, 2.4, 3.55]); ax.set_yticklabels(['Bajo', 'Medio', 'Alto\n(milímetros)'], fontsize=9, color=INK); ax.set_xlabel('Detalle en el tiempo'); ax.set_ylabel('Detalle en el espacio'); clean(ax); note(ax, 'Esquema orientativo: las posiciones son aproximadas', -.27); save(fig, 'resolucion-tecnicas.png')

if want('setenta-equipos'):
    fig, ax = canvas(7.6, 3.1, 16, 7); box(ax, 2, 3.8, 3.2, 1.7, 'Los mismos datos\n9 hipótesis', P, 9.5); rng = np.random.default_rng(4); ys = np.linspace(.9, 6.7, 14)
    for i, y in enumerate(ys):
        c = [G, A, Y, V, T][i % 5]; k = 3.8 + (y - 3.8) * .75; xs = np.linspace(3.7, 11.3, 60); ax.plot(xs, 3.8 + (y - 3.8) * np.sin(np.linspace(0, np.pi / 2, 60)) + .18 * np.sin(xs * (1.5 + i * .17)) * (xs > 4.2), c=c, lw=1.3)
    txt(ax, 7.5, 7.05, '70 equipos, ningún procedimiento repetido', 9, INK, weight='bold'); box(ax, 13.7, 3.8, 3.6, 1.7, 'Conclusiones que\nno siempre coinciden', A, 9.2)
    foot(ax, .3, .1, 'Las líneas representan caminos de análisis; no son datos'); save(fig, 'setenta-equipos.png')

if want('ictus-tipos'): hbars('ictus-tipos.png', ['Infarto', 'Hemorragia intracerebral', 'Hemorragia subaracnoidea'], [81, 16, 3], [P, A, Y], 100, h=2, xlabel='Porcentaje de 2.257 primeros ictus')
if want('demencia-tras-ictus'): hbars('demencia-tras-ictus.png', ['Ictus grave (NIHSS > 10)', 'Ictus menor (NIHSS < 3)', 'AIT'], [34.4, 8.2, 5.2], [A, P, G], 42, h=2, xlabel='Personas con demencia nueva al cabo de un año')

if want('glasgow'):
    fig, ax = canvas(8.2, 4.2, 18, 9.4)
    for x, t, c, it in ((3, 'Ojos (1–4)', P, ['4  Abre solo', '3  A la voz', '2  A la presión', '1  No abre']), (9, 'Palabra (1–5)', G, ['5  Orientada', '4  Confusa', '3  Palabras sueltas', '2  Sonidos', '1  Nada']), (15, 'Movimiento (1–6)', A, ['6  Obedece', '5  Localiza', '4  Flexión normal', '3  Flexión anormal', '2  Extensión', '1  Nada'])):
        panel(ax, x - 2.75, 2.5, 5.5, 6.7); box(ax, x, 8.6, 5, .9, t, c, 9.8)
        for i, s in enumerate(it): txt(ax, x - 2.2, 7.5 - i * .85, s, 9, ha='left')
    txt(ax, 9, 1.95, 'Se suman las tres respuestas (de 3 a 15)', 9.2, INK, weight='bold')
    for x, w, t, c in ((3.1, 5.4, 'Grave: 3–8', A), (9, 5.4, 'Moderado: 9–12', Y), (14.9, 5.4, 'Leve: 13–15', G)): box(ax, x, .9, w, .9, t, c, 10)
    save(fig, 'glasgow.png')

if want('tce-leve-dos-verdades'):
    fig, (a, b) = plt.subplots(1, 2, figsize=(7.8, 2.9)); x = np.linspace(0, 12, 100); a.plot(x, 1 - .55 * np.exp(-x / 1.0), c=P, lw=2.4); a.axhline(1, c=MUTE, ls='--', lw=1); a.set_ylim(.3, 1.12); a.set_yticks([]); a.set_xticks([0, 3, 6, 12]); a.set_xlabel('Meses', fontsize=8.6)
    a.set_title('Los tests se recuperan\n(esquema)', weight='bold'); a.text(12, 1.03, 'nivel de partida', ha='right', fontsize=7.6, color=MUTE); clean(a)
    b.bar([0, 1], [53, 38], color=[A, GR], width=.55); b.set_xticks([0, 1]); b.set_xticklabels(['TCE leve', 'Lesión ortopédica'], color=INK); b.set_ylim(0, 65); b.set_yticks([]); b.set_title('Con limitaciones a los 12 meses\n(datos)', weight='bold'); clean(b)
    for i, v in enumerate((53, 38)): b.text(i, v + 1.5, f'{v} %', ha='center', weight='bold', color=INK)
    save(fig, 'tce-leve-dos-verdades.png')

if want('cirugia-temporal'): hbars('cirugia-temporal.png', ['Memoria verbal, cirugía izquierda', 'Memoria verbal, cirugía derecha', 'Denominación, cirugía izquierda'], [44, 20, 34], [A, P, Y], 55, h=2, xlabel='Personas que empeoran tras la cirugía')

if want('embudo-evaluacion-neuro'):
    fig, ax = canvas(7, 4, 14, 10)
    for i, (t, d, c, w) in enumerate((('Pregunta', '¿Qué quiere saber quien consulta?', P, 12.6), ('Hipótesis', '¿Qué funciones pueden fallar?', T, 10.8), ('Pruebas', '¿Con qué lo compruebo o lo descarto?', G, 9), ('Patrón', '¿Encaja con historia e imagen?', Y, 7.8), ('Vida diaria', '¿Qué cambia y qué se puede hacer?', A, 7.8))):
        y = 9 - i * 1.95; box(ax, 7, y, w, 1.5, '', c); txt(ax, 7, y + .3, t, 10.5, 'white', weight='bold'); txt(ax, 7, y - .35, d, 8.6, 'white')
        if i < 4: arr(ax, (7, y - .78), (7, y - 1.18), ms=10)
    save(fig, 'embudo-evaluacion-neuro.png')

if want('puntuaciones-bajas'):
    fig, ax = plt.subplots(figsize=(7.4, 2.9)); v = np.array([.3, -.4, .9, .1, -1.3, .6, -.2, 1.1, .4, -.7, .2, -1.1, .8, 0, .5, -.3, 1.3, -.6, .7, -1.5]); ax.axhspan(-2.1, -1, color='#F7E4DF', zorder=0); ax.axhline(0, c=MUTE, lw=1); ax.axhline(-1, c=A, ls='--', lw=1.2)
    ax.scatter(range(1, 21), v, s=58, c=[A if q < -1 else P for q in v], zorder=3); ax.set_ylim(-2.1, 1.9); ax.set_yticks([-2, -1, 0, 1]); ax.set_yticklabels(['−2', '−1', '0', '+1']); ax.set_xticks([1, 5, 10, 15, 20]); ax.set_xlabel('Veinte pruebas de una misma persona sana', fontsize=8.8); ax.set_ylabel('Desviaciones\nestándar', fontsize=8.8); ax.text(20.3, -1.93, 'por debajo de 1 DE', ha='right', fontsize=8, color=A); clean(ax); note(ax, 'Perfil inventado para ilustrar la idea', -.36); save(fig, 'puntuaciones-bajas.png')

if want('mano-lenguaje'): hbars('mano-lenguaje.png', ['Diestros marcados', 'Ambidiestros', 'Zurdos marcados'], [4, 15, 27], [P, T, A], 100, h=2, xlabel='Personas con el lenguaje dominante en el hemisferio derecho')

if want('cerebro-dividido'):
    fig, ax = canvas(7.6, 4.6, 16, 10.4); panel(ax, .6, 7.7, 14.8, 2.5)
    txt(ax, 3.7, 9.7, 'Campo visual izquierdo', 8.6, A, weight='bold'); txt(ax, 12.3, 9.7, 'Campo visual derecho', 8.6, P, weight='bold'); txt(ax, 3.7, 8.6, 'LLAVE', 15, A, weight='bold'); txt(ax, 12.3, 8.6, 'TAZA', 15, P, weight='bold'); txt(ax, 8, 8.7, '+', 16)
    arr(ax, (4.7, 7.9), (10.4, 5.9), A, lw=2); arr(ax, (11.3, 7.9), (5.6, 5.9), P, lw=2)
    box(ax, 4.6, 4.8, 4.8, 1.9, 'Hemisferio izquierdo\nhabla', P, 9.6); box(ax, 11.4, 4.8, 4.8, 1.9, 'Hemisferio derecho\nno suele hablar', A, 9.6); ln(ax, [8, 8], [3.5, 6.1], INK, 2, '--'); txt(ax, 8, 3.15, 'conexión cortada', 7.6, INK)
    arr(ax, (4.6, 3.8), (4.6, 2.6), P); arr(ax, (11.4, 3.8), (11.4, 2.6), A); txt(ax, 4.6, 1.9, 'Dice: «taza»', 10.5, P, weight='bold'); txt(ax, 11.4, 1.7, 'La mano izquierda\nelige la llave', 10.5, A, weight='bold'); foot(ax, .5, .3); save(fig, 'cerebro-dividido.png')

if want('arbol-afasias'):
    fig, ax = canvas(9, 4.6, 24, 12); box(ax, 12, 11, 4.6, 1.2, '¿Habla fluida?', INK, 10)
    leaf = ['Global', 'Transcortical\nmixta', 'Broca', 'Transcortical\nmotora', 'Wernicke', 'Transcortical\nsensorial', 'Conducción', 'Anómica']
    for k, (x, l, c) in enumerate(((6, 'No', A), (18, 'Sí', P))):
        arr(ax, (12 + (-1.8 if k == 0 else 1.8), 10.4), (x, 8.75), c); txt(ax, 12 + (-4.3 if k == 0 else 4.3), 9.95, l, 9.5, c, weight='bold'); box(ax, x, 8.1, 4.6, 1.2, '¿Comprende?', c, 9.6)
        for j, (dx, l2) in enumerate(((-3, 'No'), (3, 'Sí'))):
            arr(ax, (x + dx * .3, 7.5), (x + dx, 5.95), c); txt(ax, x + dx * .85 + (-.55 if j == 0 else .55), 7, l2, 9, c, weight='bold'); box(ax, x + dx, 5.3, 3.4, 1.1, '¿Repite?', GR, 9.2, INK)
            for m, (d2, l3) in enumerate(((-1.45, 'No'), (1.45, 'Sí'))):
                xx = x + dx + d2; arr(ax, (x + dx + d2 * .4, 4.75), (xx, 3.3), MUTE); txt(ax, xx + (-.25 if m == 0 else .25), 4.3, l3, 8.6, INK, weight='bold'); box(ax, xx, 2.4, 2.75, 1.6, leaf[k * 4 + j * 2 + m], G if m else c, 7.9)
    txt(ax, 12, .75, 'En verde, las que conservan la repetición', 8.6, G, weight='bold'); save(fig, 'arbol-afasias.png')

if want('doble-via-lenguaje'):
    fig, ax = canvas(7.8, 3.5, 17, 8); box(ax, 2.4, 4, 3.6, 1.6, 'Sonidos\ndel habla', INK, 10); box(ax, 9, 6.4, 5.2, 1.5, 'Vía dorsal\nsobre todo izquierda', A, 9.4); box(ax, 9, 1.8, 5.2, 1.5, 'Vía ventral\nbastante bilateral', P, 9.4); box(ax, 15, 6.4, 3, 1.5, 'Articular\ny repetir', A, 9.4); box(ax, 15, 1.8, 3, 1.5, 'Significado', P, 9.4)
    arr(ax, (3.8, 4.9), (6.3, 6.2), A, lw=2); arr(ax, (3.8, 3.1), (6.3, 1.9), P, lw=2); arr(ax, (11.7, 6.4), (13.4, 6.4), A, lw=2); arr(ax, (11.7, 1.8), (13.4, 1.8), P, lw=2); txt(ax, 11, 4.1, '«¿Cómo se dice?»  arriba\n«¿Qué quiere decir?»  abajo', 8.8, MUTE); foot(ax, .3, .1); save(fig, 'doble-via-lenguaje.png')

if want('rutas-lectura'):
    fig, ax = canvas(8, 3.8, 18, 9); box(ax, 2.1, 4.8, 3.2, 1.5, 'Palabra\nescrita', INK, 9.6); box(ax, 8.3, 7.3, 4.4, 1.4, 'Ruta léxica\npalabra entera', P, 9.2); box(ax, 8.3, 2.3, 4.4, 1.4, 'Ruta subléxica\nletra a sonido', G, 9.2); box(ax, 15.6, 4.8, 3.2, 1.5, 'Voz y\nsignificado', INK, 9.6)
    arr(ax, (3.8, 5.4), (6, 7.1), P, lw=2); arr(ax, (3.8, 4.2), (6, 2.5), G, lw=2); arr(ax, (10.6, 7.1), (13.9, 5.4), P, lw=2); arr(ax, (10.6, 2.5), (13.9, 4.2), G, lw=2)
    for x, y, t in ((4.0, 8.3, 'Alexia superficial'), (4.0, 1.0, 'Alexia fonológica'), (2.1, 6.9, 'Alexia pura')): pass
    txt(ax, 8.3, 8.6, '✕ si falla: alexia superficial', 8.8, A, weight='bold'); txt(ax, 8.3, 1.05, '✕ si falla: alexia fonológica', 8.8, A, weight='bold'); txt(ax, 2.1, 6.35, '✕ alexia pura', 8.8, A, weight='bold'); txt(ax, 8.3, 4.8, '✕ si fallan ambas en parte:\nalexia profunda', 8.8, A, weight='bold'); foot(ax, .3, .1); save(fig, 'rutas-lectura.png')

if want('alexia-pura'):
    fig, ax = canvas(7.4, 3.9, 16, 9); box(ax, 3, 2, 4, 1.4, 'Visual izquierda', A, 9.4); box(ax, 13, 2, 4, 1.4, 'Visual derecha', G, 9.4); box(ax, 3, 6.6, 4.6, 1.5, 'Forma de las palabras\ny lenguaje', P, 9.2)
    arr(ax, (3, 2.8), (3, 5.75), MUTE, '--', lw=1.6); arr(ax, (12, 2.8), (5.4, 6.2), MUTE, '--', lw=1.6)
    txt(ax, 3, 2.02 - 1.2, 'lesionada: no ve a la derecha', 8.4, A); txt(ax, 13, .82, 've las letras', 8.4, G); txt(ax, 3.1, 4.25, '✕', 17, A, weight='bold'); txt(ax, 8.6, 4.55, '✕', 17, A, weight='bold'); txt(ax, 11.3, 5.5, 'esplenio lesionado:\nla letra vista no llega', 8.6, A); box(ax, 10.7, 7.9, 6, 1.1, 'La escritura sigue intacta', INK, 9.2); arr(ax, (5.4, 7.2), (7.6, 7.8), INK); save(fig, 'alexia-pura.png')

if want('mapa-amnesias'):
    fig, ax = canvas(8, 3, 18, 7); ln(ax, [.6, 17.4], [3.5, 3.5], MUTE, 2)
    for x0, x1, a0, a1 in ((1, 8.6, .08, .75),):
        for i in range(60): ax.add_patch(Rectangle((x0 + (x1 - x0) * i / 60, 3.6), (x1 - x0) / 60 + .01, 1.5, fc=A, ec='none', alpha=a0 + (a1 - a0) * (i / 60) ** 2))
    ax.add_patch(Rectangle((9.4, 3.6), 7.6, 1.5, fc=P, ec='none', alpha=.8)); ln(ax, [9, 9], [2.6, 6.2], INK, 3); txt(ax, 9, 6.6, 'Lesión', 11, INK, weight='bold'); txt(ax, 4.8, 5.7, 'Amnesia retrógrada', 10.5, A, weight='bold'); txt(ax, 13.2, 5.7, 'Amnesia anterógrada', 10.5, P, weight='bold')
    txt(ax, 1.9, 2.8, 'recuerdos\nantiguos', 8.6); txt(ax, 7.4, 2.8, 'recuerdos\nrecientes', 8.6); txt(ax, 13.2, 2.8, 'lo que ocurre después no se fija', 8.8); txt(ax, 4.8, 1.3, 'Ley de Ribot: lo reciente es más frágil', 8.8, A); foot(ax, .5, .3); save(fig, 'mapa-amnesias.png')

if want('circuito-papez'):
    fig, ax = canvas(7, 4.4, 15, 10); it = [('Hipocampo', 7.5, 8.6, P), ('Fórnix', 12.4, 6.6, MUTE), ('Cuerpos\nmamilares', 11.2, 3.0, A), ('Tálamo\nanterior', 3.8, 3.0, A), ('Cíngulo', 2.6, 6.6, MUTE)]
    for i, (t, x, y, c) in enumerate(it): box(ax, x, y, 3.4, 1.4, t, c, 9.8)
    for a, b in (((9.3, 8.3), (11.5, 7.4)), ((12.2, 5.8), (11.6, 3.8)), ((9.4, 3), (5.6, 3)), ((3.3, 3.8), (2.8, 5.8)), ((3.5, 7.4), (5.7, 8.3))): arr(ax, a, b, lw=1.8)
    txt(ax, 7.5, 3.4, 'tracto mamilotalámico', 7.8, MUTE); txt(ax, 7.5, 7.4, 'H. M., anoxia, herpes', 9, P, weight='bold'); txt(ax, 7.5, 1.5, 'Síndrome de Korsakoff', 9, A, weight='bold'); foot(ax, .3, .3); save(fig, 'circuito-papez.png')

def pot(ax, x, y, s, broken=False):
    c = INK; lw = 1.8; th = np.linspace(0, 2 * np.pi, 80)
    if not broken:
        ax.plot(x + 1.3 * s * np.cos(th), y + s * np.sin(th), c=c, lw=lw); ax.plot([x + 1.2 * s, x + 2.1 * s, x + 2.3 * s, x + 1.25 * s], [y - .3 * s, y + .7 * s, y + .55 * s, y - .5 * s][::1], c=c, lw=lw)
        t = np.linspace(.55 * np.pi, 1.45 * np.pi, 40); ax.plot(x - 1.2 * s + .8 * s * np.cos(t), y + .65 * s * np.sin(t), c=c, lw=lw); ax.plot([x - .6 * s, x + .6 * s], [y + .88 * s] * 2, c=c, lw=lw); ax.add_patch(Circle((x, y + 1.15 * s), .15 * s, fc='none', ec=c, lw=lw))
    else:
        for a, b, dx, dy in ((0, 1.3, .2, .1), (1.9, 3.3, -.35, .25), (3.9, 5.2, .1, -.35)):
            t = np.linspace(a, b, 25); ax.plot(x + dx * s + 1.2 * s * np.cos(t), y + dy * s + s * np.sin(t), c=c, lw=lw)
        ax.plot([x - 1.9 * s, x - 1.3 * s, x - 1.7 * s], [y + 1.1 * s, y + .5 * s, y - .1 * s], c=c, lw=lw); ax.plot([x + 1.5 * s, x + 2.2 * s], [y - .9 * s, y - .5 * s], c=c, lw=lw); ax.add_patch(Circle((x + .1 * s, y - .1 * s), .18 * s, fc='none', ec=c, lw=lw))
if want('aperceptiva-asociativa'):
    fig, ax = canvas(8, 3.4, 18, 8)
    for x, t in ((3, 'Modelo'), (9, 'Copia, aperceptiva'), (15, 'Copia, asociativa')): panel(ax, x - 2.75, 1.9, 5.5, 5.8); txt(ax, x, 7.1, t, 9.6, INK, weight='bold')
    pot(ax, 2.8, 4.4, 1.05); pot(ax, 9, 4.4, 1.05, True); pot(ax, 14.8, 4.4, 1.05); txt(ax, 9, 2.4, 'No construye la forma', 8.6, A, weight='bold'); txt(ax, 15, 2.4, '«No sé qué es»', 8.6, A, weight='bold'); foot(ax, .3, 1.1, 'Dibujos inventados; no proceden de pacientes ni de ningún test'); save(fig, 'aperceptiva-asociativa.png')

if want('vias-que-como'):
    fig, ax = canvas(7.8, 3.6, 17, 8.2); box(ax, 2.4, 4.2, 3.4, 1.5, 'Corteza\nvisual', INK, 9.8); box(ax, 8.6, 6.5, 4.8, 1.5, 'Vía dorsal: cómo\nhacia el parietal', A, 9.2); box(ax, 8.6, 1.9, 4.8, 1.5, 'Vía ventral: qué\nhacia el temporal', P, 9.2); arr(ax, (3.9, 5), (6.1, 6.3), A, lw=2); arr(ax, (3.9, 3.4), (6.1, 2.1), P, lw=2)
    txt(ax, 14.1, 6.5, 'Si falla: ataxia óptica\nreconoce, no atina', 8.8, A); txt(ax, 14.1, 1.9, 'Si falla: agnosia de la forma\natina, no reconoce (D. F.)', 8.8, P); foot(ax, .3, .2); save(fig, 'vias-que-como.png')

if want('negligencia-plato-reloj'):
    fig, ax = canvas(7, 3.2, 15, 7); ax.add_patch(Circle((3.8, 3.9), 2.6, fc='white', ec=INK, lw=2)); ax.add_patch(Circle((3.8, 3.9), 2, fc=SOFT, ec=MUTE, lw=1)); rng = np.random.default_rng(3)
    for _ in range(300):
        a, b = rng.uniform(-1.8, -.05), rng.uniform(-1.8, 1.8)
        if a * a + b * b < 3.1: ax.add_patch(Circle((3.8 + a, 3.9 + b), .1, fc=Y if _ % 3 else G, ec='none'))
    ax.add_patch(Circle((11.2, 3.9), 2.6, fc='white', ec=INK, lw=2))
    for i in range(12): an = np.pi / 2 - (i + .3) * np.pi / 12.4; txt(ax, 11.2 + 2.12 * np.cos(an), 3.9 + 2.12 * np.sin(an), str(i + 1) if i else '12', 7.6) if False else txt(ax, 11.2 + 2.12 * np.cos(an), 3.9 + 2.12 * np.sin(an), str([12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11][i]), 8)
    txt(ax, 3.8, .75, 'Deja la mitad izquierda', 9.2, A, weight='bold'); txt(ax, 11.2, .75, 'Agrupa los números a la derecha', 9.2, A, weight='bold'); foot(ax, .3, .05, 'Dibujos inventados'); ax.set_aspect('equal'); save(fig, 'negligencia-plato-reloj.png')

if want('negligencia-prevalencia'):
    fig, (a, b) = plt.subplots(1, 2, figsize=(7.4, 2.7), sharey=True)
    for ax, t, l, v, c in ((a, 'Según el lado de la lesión', ['Derecha', 'Izquierda'], (38, 18), (A, P)), (b, 'Según cómo se busque', ['Vida diaria', 'Lápiz y papel'], (53, 24), (G, Y))):
        ax.bar([0, 1], v, color=c, width=.55); ax.set_xticks([0, 1]); ax.set_xticklabels(l, color=INK); ax.set_ylim(0, 65); ax.set_yticks([]); ax.set_title(t, weight='bold'); clean(ax); ax.spines['left'].set_visible(False)
        for i, q in enumerate(v): ax.text(i, q + 1.5, f'{q} %', ha='center', weight='bold', color=INK)
    save(fig, 'negligencia-prevalencia.png')

if want('sindromes-frontales'):
    fig, ax = canvas(8.2, 3.9, 18, 9)
    for x, t, n, d, e, c in ((3, 'Dorsolateral', 'Disejecutivo', 'Rígido, sin plan,\nrepite el error', 'Los tests suelen\nsalir bajos', P), (9, 'Orbitofrontal y\nventromedial', 'Desinhibido', 'Impulsivo, sin tacto,\ndecide mal', 'Los tests pueden\nsalir normales', A), (15, 'Medial y cíngulo\nanterior', 'Apático', 'Sin iniciativa,\nhabla poco', 'Lento y con\nfluidez baja', V)):
        panel(ax, x - 2.8, .5, 5.6, 8.2); box(ax, x, 7.7, 5.1, 1.5, t, c, 9.6); txt(ax, x, 6.05, n, 11, c, weight='bold'); txt(ax, x, 4.4, d, 9.2); ln(ax, [x - 1.5, x + 1.5], [3.1, 3.1], c, 1); txt(ax, x, 1.9, e, 8.8, INK, style='italic')
    save(fig, 'sindromes-frontales.png')

if want('dcl-por-edad'):
    fig, ax = plt.subplots(figsize=(6.6, 2.8)); v = [6.7, 8.4, 10.1, 14.8, 25.2]; ax.bar(range(5), v, color=[P] * 4 + [A], width=.6); ax.set_xticks(range(5)); ax.set_xticklabels(['60–64', '65–69', '70–74', '75–79', '80–84'], color=INK); ax.set_xlabel('Edad (años)'); ax.set_yticks([]); ax.set_ylim(0, 30); clean(ax); ax.spines['left'].set_visible(False)
    for i, q in enumerate(v): ax.text(i, q + .6, pct(q), ha='center', weight='bold', color=INK)
    save(fig, 'dcl-por-edad.png')

if want('quien-tiene-alzheimer'):
    fig, ax = canvas(8, 3.9, 18, 9); txt(ax, 7, 8.4, 'Biomarcador positivo', 10, INK, weight='bold'); txt(ax, 14, 8.4, 'Biomarcador negativo', 10, INK, weight='bold'); txt(ax, 1.7, 5.9, 'Sin\nsíntomas', 10, INK, weight='bold'); txt(ax, 1.7, 2.3, 'Con\nsíntomas', 10, INK, weight='bold')
    box(ax, 7, 5.9, 6.6, 3.1, 'AA 2024: tiene la enfermedad\nIWG 2024: está en riesgo', A, 9.4); box(ax, 14, 5.9, 6.6, 3.1, 'Sin indicios de\nenfermedad de Alzheimer', G, 9.4); box(ax, 7, 2.3, 6.6, 3.1, 'AA 2024: tiene la enfermedad\nIWG 2024: la tiene, si el\ncuadro clínico encaja', P, 9.4); box(ax, 14, 2.3, 6.6, 3.1, 'Buscar otra causa', MUTE, 9.4); save(fig, 'quien-tiene-alzheimer.png')

if want('lecanemab-absoluto-relativo'):
    fig, ax = plt.subplots(figsize=(7.4, 2.1)); ax.barh([1, 0], [1.66, 1.21], color=[GR, P], height=.55); ax.set_xlim(0, 18); ax.set_yticks([1, 0]); ax.set_yticklabels(['Placebo', 'Lecanemab'], color=INK); ax.set_xticks([0, 3, 6, 9, 12, 15, 18]); ax.set_xlabel('Empeoramiento a los 18 meses en la CDR-SB (escala de 0 a 18)', fontsize=8.8); clean(ax)
    for y, v in ((1, 1.66), (0, 1.21)): ax.text(v + .2, y, dec(v), va='center', weight='bold', color=INK)
    ax.text(9.5, .5, 'Diferencia: 0,45 puntos\n(27 % en términos relativos)', va='center', fontsize=9.4, color=A, weight='bold'); save(fig, 'lecanemab-absoluto-relativo.png')

if want('demencias-comparadas'):
    fig, ax = canvas(8.6, 4.2, 21, 9.4); cols = ['Alzheimer\ntípico', 'DFT\nconductual', 'Cuerpos\nde Lewy', 'Vascular\n(pequeño vaso)', 'Subcortical']; rows = ['Atención', 'Memoria', 'Lenguaje', 'Visoespacial', 'Ejecutivo', 'Conducta', 'Movimiento']
    M = [[1, 1, 2, 2, 2], [2, 0, 1, 1, 1], [1, 1, 0, 0, 0], [1, 0, 2, 0, 1], [1, 2, 2, 2, 2], [0, 2, 1, 1, 1], [0, 0, 2, 2, 2]]
    for j, c in enumerate(cols): txt(ax, 5.6 + j * 3.4, 8.7, c, 8.8, INK, weight='bold')
    for i, r in enumerate(rows):
        y = 7.4 - i * 1.0; txt(ax, .3, y, r, 9.4, INK, weight='bold', ha='left')
        for j in range(5): k = M[i][j]; box(ax, 5.6 + j * 3.4, y, 3.1, .78, ['Suele conservarse', 'Variable o leve', 'Déficit claro'][k], [GR, Y, A][k], 7.7, INK if k == 0 else 'white')
    foot(ax, .3, .5, 'Orientación para las fases iniciales; hay muchas excepciones'); save(fig, 'demencias-comparadas.png')

if want('patologia-mixta'): hbars('patologia-mixta.png', ['Alzheimer e infartos', 'Solo Alzheimer', 'Solo vascular', 'Alzheimer y Lewy o Parkinson', 'Otras'], [38, 30, 12, 12, 8], [A, P, G, Y, GR], 50, h=2.7, xlabel='Porcentaje de 50 personas con demencia')

if want('lewy-parkinson-un-anio'):
    fig, ax = canvas(8, 2.9, 18, 6.6)
    for x, w, c, s, q in ((4.9, 7.8, A, 'Demencia con\ncuerpos de Lewy', 'La demencia llega antes o\ndurante el primer año'), (13.5, 8.2, P, 'Demencia asociada\na Parkinson', 'La demencia llega\nmás tarde')):
        box(ax, x, 3.1, w, 1.3, s, c, 10); txt(ax, x, 1.6, q, 9.2, INK)
    for x, l, c in ((5.6, 'Empieza el\nparkinsonismo', INK), (9.05, 'Un año\ndespués', '#A8741A')): ln(ax, [x, x], [3.8, 4.7], c, 2); txt(ax, x, 5.35, l, 9.2, c, weight='bold')
    foot(ax, .3, .2); save(fig, 'lewy-parkinson-un-anio.png')

if want('tres-intervenciones-demencia'):
    fig, ax = canvas(8.2, 3.5, 18, 8)
    for x, t, d, e, c in ((3, 'Estimular', 'Grupo, conversación\ny actividades', 'Mejora pequeña\nen cognición', G), (9, 'Entrenar', 'Repetir tareas de\nuna función', 'Supera al control;\nno claramente a\notra actividad', Y), (15, 'Rehabilitar', 'Metas propias de\nla vida diaria', 'Mejora grande en\nlas metas elegidas', P)):
        panel(ax, x - 2.8, .4, 5.6, 7.3); box(ax, x, 6.8, 5.1, 1.2, t, c, 11); txt(ax, x, 4.8, d, 9.2); ln(ax, [x - 1.5, x + 1.5], [3.5, 3.5], c, 1); txt(ax, x, 2, e, 9.2, INK, weight='bold')
    save(fig, 'tres-intervenciones-demencia.png')
