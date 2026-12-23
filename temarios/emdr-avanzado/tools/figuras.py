"""Figuras propias del temario de EMDR en casos complejos. python3 tools/figuras.py → img/*"""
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

# ---------- U1 ----------
if want('fig-complejidad'):
    fig, ax = canvas(7.4, 5.4, 14.8, 10.8)
    for x, y, c, t, d, tx, ty in [(5.2, 6.7, A, 'HISTORIA', 'trauma repetido,\ntemprano,\ninterpersonal', 4.0, 7.5), (9.6, 6.7, V, 'PRESENTACIÓN', 'disociación,\ndesregulación,\ncomorbilidad', 10.8, 7.5), (7.4, 3.7, P, 'CONTEXTO', 'suceso reciente, hospital,\ngrupo, infancia,\namenaza actual', 7.4, 2.5)]:
        ax.add_patch(Circle((x, y), 3.3, color=c, alpha=.2)); ax.add_patch(Circle((x, y), 3.3, fill=False, ec=c, lw=1.6))
        txt(ax, tx, ty + 1.0, t, 10, c, weight='bold'); txt(ax, tx, ty - .25, d, 8.6)
    txt(ax, 7.4, 5.75, 'Caso\ncomplejo', 11, INK, weight='bold'); ax.set_aspect('equal')
    note(ax, y=-.03); save(fig, 'fig-complejidad.png')
if want('fig-escalera'):
    fig, ax = canvas(10, 5.1, 20, 10.2)
    L = [('5 · Descripción clínica', 'Trauma transgeneracional, crecimiento, niños preverbales', MUTE), ('4 · Sobre todo estudios sin control', 'EMDR en grupo, trastornos disociativos', Y),
         ('3 · Un ensayo o ensayos pequeños', 'Personalidad, duelo, bipolar, suceso reciente con síntomas', T), ('2 · Varios ensayos aleatorizados', 'Trauma infantil en adultos, TEPT con psicosis', G), ('1 · Metaanálisis de ensayos', 'TEPT en adultos y en menores', P)]
    for i, (a, b, c) in enumerate(L):
        y = .5 + i * 1.75; x = i * 1.5
        ax.add_patch(Rectangle((x, y), 20 - x - .2, 1.6, color=c)); tc = INK if c == Y else 'white'
        txt(ax, x + .4, y + 1.08, a, 10.4, tc, ha='left', weight='bold'); txt(ax, x + .4, y + .48, b, 9, tc, ha='left')
    ax.annotate('', xy=(.7, 9.7), xytext=(.7, 3.2), arrowprops=dict(arrowstyle='-|>', color=INK, lw=1.6)); txt(ax, .25, 6.4, 'más certeza', 9, rotation=90)
    note(ax, 'Clasificación propia a partir de los estudios citados en el texto (diciembre de 2026)', -.02); save(fig, 'fig-escalera.png')
# ---------- U2 ----------
if want('fig-primer-metodo'):
    fig, ax = canvas(10.4, 3.1, 21, 6.2)
    st = [('Síntomas\nactuales', P), ('Grupo\nprioritario', P), ('Origen y\nagravantes', A), ('Orden de\ntrabajo', A), ('Diana y\nprotocolo', G), ('Reevaluar', V)]
    for i, (t, c) in enumerate(st):
        x = 1.8 + i * 3.48; box(ax, x, 4.2, 2.75, 1.7, t, c, 9.4)
        if i < 5: arr(ax, (x + 1.4, 4.2), (x + 2.08, 4.2))
    ax.plot([19.2, 19.2, 1.8], [3.3, 1.5, 1.5], color=INK, lw=1.4); arr(ax, (1.8, 1.5), (1.8, 3.3)); txt(ax, 10.5, 1.0, 'si quedan síntomas, se revisa la hipótesis y se vuelve a empezar', 9, MUTE, style='italic')
    note(ax, 'Esquema a partir de de Jongh, ten Broeke y Meijer (2010)', -.02); save(fig, 'fig-primer-metodo.png')
if want('fig-codos'):
    fig, ax = plt.subplots(figsize=(7.4, 3.9)); clean(ax)
    x = [2018, 2019, 2019.3, 2022, 2022.25, 2024, 2024.3, 2026]; y = [.6, .7, 4, 3.4, 6, 5.6, 8, 8.1]
    ax.plot(x, y, color=P, lw=2.6)
    for a, b, t, c, dx, dy in [(2019, .7, 'Accidente\n(origen)', A, .55, 1.0), (2022, 3.4, 'Frenazo en\nun túnel\n(agravante 1)', Y, .75, -1.6), (2024, 5.6, 'Ascenso con viajes\n(agravante 2)', Y, .95, -1.5)]:
        ax.plot(a, b, 'o', color=c, ms=10, zorder=4); ax.text(a + dx, b + dy if dy < 0 else b, t, fontsize=8.4, va='center', ha='left' if dy > 0 else 'center', color=INK)
    ax.set_ylim(0, 10); ax.set_xlim(2017.8, 2026.4); ax.set_xticks(range(2018, 2027)); ax.set_ylabel('Gravedad del miedo (0–10)')
    note(ax, 'Caso ficticio. Esquema ilustrativo, no datos', -.17); save(fig, 'fig-codos.png')
# ---------- U3 ----------
if want('fig-tept-complejo'):
    fig, ax = canvas(8.4, 4.1, 17, 8.2)
    for x, t, c, l in [(4, 'TEPT', P, ['Reexperimentación en el presente', 'Evitación', 'Sensación de amenaza actual']), (13, 'Autoorganización alterada', V, ['Regulación del afecto', 'Autoconcepto negativo', 'Dificultad en las relaciones'])]:
        box(ax, x, 7.4, 7.2, 1, t, c, 10.4)
        for i, s in enumerate(l): box(ax, x, 6.1 - i * 1.05, 7.0, .85, s, SOFT, 9, tc=INK, bold=False)
    txt(ax, 8.5, 5, '+', 22, INK, weight='bold'); arr(ax, (4, 3.4), (6.6, 1.9)); arr(ax, (13, 3.4), (10.4, 1.9))
    box(ax, 8.5, 1.2, 8, 1.2, 'TEPT complejo (CIE-11, 6B41)', A, 11)
    note(ax, 'Requiere además deterioro del funcionamiento', -.03); save(fig, 'fig-tept-complejo.png')
if want('fig-karatzias'):
    forest('fig-karatzias.png', [('TCC (k = 27)', -.90, -1.11, -.68, P), ('EMDR (k = 4)', -1.26, -2.01, -.51, A)], 'g frente a atención habitual (valores negativos: mejor la terapia)', 'Datos de Karatzias et al. (2019). k: número de ensayos', (-2.3, .4), '', '')
if want('fig-van-vliet'):
    fig, ax = canvas(10, 3.9, 20, 7.8)
    box(ax, 2.6, 4, 4.4, 1.9, '121 personas con\nTEPT por abuso\ninfantil', INK, 9)
    for y, t, n, ab, c in [(6, '8 sesiones de STAIR\n+ 16 de EMDR', 'n = 57', '22,8 %', V), (2, '16 sesiones\nde EMDR', 'n = 64', '17,2 %', A)]:
        arr(ax, (4.9, 4), (6.3, y)); box(ax, 8.9, y, 5, 1.7, t, c, 9.4); txt(ax, 8.9, y - 1.2, f'{n} · abandono {ab}', 8.8); arr(ax, (11.5, y), (14, 4 + (.5 if y > 4 else -.5)))
    box(ax, 16.9, 4, 5.5, 2.6, 'Sin diferencias\nsignificativas\n68,8 % del conjunto\nsin diagnóstico al terminar', G, 9)
    note(ax, 'Datos de van Vliet et al. (2021)', -.02); save(fig, 'fig-van-vliet.png')
if want('fig-decision'):
    fig, ax = canvas(8.4, 4.9, 17, 9.8)
    box(ax, 8.5, 8.7, 12.5, 1.6, '¿Hay amenaza actual, riesgo agudo o una desconexión\nque impide estar presente?', INK, 9.6)
    for x, l, t, c in [(4, 'Sí', 'Atender eso primero\ny adaptar el plan', A), (13, 'No', 'Preparación breve\ny procesar', G)]:
        arr(ax, (8.5, 7.8), (x, 6.2)); txt(ax, x + (1.5 if x < 8 else -1.5), 7.25, l, 10.5, c, weight='bold'); box(ax, x, 5.2, 6.6, 1.7, t, c, 10); arr(ax, (x, 4.3), (8.5 + (-1.5 if x < 8 else 1.5), 2.8))
    box(ax, 8.5, 1.9, 11, 1.6, 'Medir, revisar y decidir de nuevo\ncon la persona', P, 10)
    note(ax, 'Propuesta de decisión clínica. Esquema ilustrativo, no datos', -.02); save(fig, 'fig-decision.png')
# ---------- U4 ----------
if want('fig-embudo'):
    from matplotlib.patches import Polygon
    fig, ax = canvas(7.6, 4.3, 15, 8.6)
    for i, (w1, w2, t, d, c) in enumerate([(13, 10, 'Cuestionario (DES)', 'criba: ¿merece una evaluación?', P), (9.6, 7.4, 'Entrevista clínica', 'amnesias, vida diaria, contexto', T), (7.0, 5.4, 'SCID-D', 'diagnóstico', A)]):
        y = 8.2 - i * 2.75; ax.add_patch(Polygon([(7.5 - w1 / 2, y), (7.5 + w1 / 2, y), (7.5 + w2 / 2, y - 2.4), (7.5 - w2 / 2, y - 2.4)], color=c))
        txt(ax, 7.5, y - .85, t, 11, 'white', weight='bold'); txt(ax, 7.5, y - 1.6, d, 9, 'white')
    note(ax, y=-.02); save(fig, 'fig-embudo.png')
if want('fig-senales'):
    fig, ax = canvas(9.8, 4.3, 20, 8.6)
    box(ax, 5, 7.8, 9, 1, 'Señal de desconexión', A, 10.4); box(ax, 15, 7.8, 9, 1, 'Respuesta del terapeuta', G, 10.4)
    for i, (a, b) in enumerate([('Mirada fija, silencio prolongado', 'Parar la tanda y hablar con calma'), ('Cambian la voz o la edad con que habla', 'Orientar: lugar, fecha, lo que ve y oye'), ('No recuerda lo hablado hace un momento', 'Resumir, anotar y no seguir ese día'), ('No siente el cuerpo', 'Reducir la dosis y revisar el plan')]):
        y = 6.3 - i * 1.55; box(ax, 5, y, 8.8, 1.2, a, SOFT, 9, tc=INK, bold=False); box(ax, 15, y, 8.8, 1.2, b, SOFT, 9, tc=INK, bold=False); arr(ax, (9.5, y), (10.5, y))
    note(ax, 'Las respuestas valen para cualquiera de las señales. Esquema ilustrativo, no datos', -.02); save(fig, 'fig-senales.png')
# ---------- U5 ----------
if want('fig-dosis'):
    fig, ax = canvas(8, 3.9, 16, 7.8)
    txt(ax, 7.2, 7.3, 'menos carga', 9, G, weight='bold'); txt(ax, 14.4, 7.3, 'más carga', 9, A, weight='bold')
    for i, (l, a, b, v) in enumerate([('Tamaño del fragmento', 'un detalle', 'todo el suceso', .25), ('Duración de la tanda', 'corta', 'larga', .35), ('Asociación', 'restringida', 'libre', .2), ('Distancia con la imagen', 'lejana', 'cercana', .45)]):
        y = 6 - i * 1.65; txt(ax, 5.6, y, l, 9.6, INK, ha='right', weight='bold'); ax.plot([6.4, 15.2], [y, y], color='#D5DBD8', lw=6, solid_capstyle='round'); ax.plot([6.4, 6.4 + 8.8 * v], [y, y], color=P, lw=6, solid_capstyle='round')
        ax.add_patch(Circle((6.4 + 8.8 * v, y), .3, color=P, zorder=4)); txt(ax, 6.4, y - .58, a, 8.2, MUTE, ha='left'); txt(ax, 15.2, y - .58, b, 8.2, MUTE, ha='right')
    note(ax, y=-.02); save(fig, 'fig-dosis.png')
if want('fig-cipos'):
    fig, ax = plt.subplots(figsize=(8, 3.3)); clean(ax); t = [0]; y = [0]
    for k in range(4): t += [k * 3 + 1.8, k * 3 + 2.0, k * 3 + 2.8, k * 3 + 3.0]; y += [0, 1, 1, 0]
    t += [14.4]; y += [0]; ax.plot(t, y, color=P, lw=2.6); ax.axhspan(-.35, .3, color=G, alpha=.13); ax.axhspan(.7, 1.35, color=A, alpha=.13)
    ax.set_yticks([0, 1]); ax.set_yticklabels(['Presente', 'Recuerdo'], fontsize=10, color=INK); ax.set_xticks([]); ax.set_xlabel('Tiempo de sesión'); ax.set_ylim(-.35, 1.35); ax.set_xlim(0, 14.4)
    for k in range(4): ax.text(k * 3 + 3.85, -.18, '¿dónde estás?', fontsize=8, ha='center', color='#2F6E48')
    note(ax, 'A partir del método CIPOS de Jim Knipe. Esquema ilustrativo, no datos', -.2); save(fig, 'fig-cipos.png')
# ---------- U6 ----------
if want('fig-pruebas'):
    fig, ax = canvas(8.2, 4.7, 17, 9.4)
    for x, y, t, s in [(3.6, 7.7, 'Discusión oída a los 8 años:\n«sin ella nos iría mejor»', 1), (13.4, 7.7, 'A los 12: nadie la recoge\nde una excursión', 0), (3.6, 1.7, 'A los 19: comentario de una\ncompañera de piso', 0), (13.4, 1.7, 'A los 33: su jefe resopla al\npedir menos jornada', 0)]:
        arr(ax, (x + (2.2 if x < 8 else -2.2), y + (-.9 if y > 5 else .9)), (8.5 + (-1.6 if x < 8 else 1.6), 4.7 + (.9 if y > 5 else -.9)), c=A if s else MUTE, lw=2.4 if s else 1.3)
        box(ax, x, y, 6.5, 1.7, t, A if s else SOFT, 9, tc='white' if s else INK, bold=bool(s))
    box(ax, 8.5, 4.7, 5.4, 1.7, '«Soy un estorbo»', P, 12); txt(ax, 3.6, 6.4, 'la prueba más fuerte', 8.4, A, style='italic')
    note(ax, 'Caso ficticio. Esquema a partir de de Jongh, ten Broeke y Meijer (2010)', -.02); save(fig, 'fig-pruebas.png')
if want('fig-dos-metodos'):
    table('fig-dos-metodos.png', ['', 'Primer método', 'Segundo método'], [('Pregunta clave', '¿Cuándo empezó o empeoró?', '¿Qué experiencias «prueban» hoy\nque eso es verdad?'), ('Inicio típico', 'Edad adulta', 'Infancia o adolescencia'), ('Recuerdos', 'Pocos, ordenables en el tiempo', 'Muchos, difíciles de ordenar'), ('Creencias', 'Control, peligro', 'Autoestima, responsabilidad'), ('Apoyo', 'Encaja con los ensayos en TEPT', 'Experiencia clínica; sin ensayos propios\nen 2010')], [3.6, 7, 7.6], [INK, P, V], w=9.6, rh=.72, fs=8.8, hfs=10)
if want('fig-hofman'):
    fig, ax = plt.subplots(figsize=(6.8, 3.8)); clean(ax); x = np.arange(2)
    for d, v, c, l in [(-.19, [33.3, 44.1], A, 'EMDR'), (.19, [7.8, 15.8], MUTE, 'Lista de espera')]:
        ax.bar(x + d, v, .36, color=c, label=l)
        for i, q in enumerate(v): ax.text(i + d, q + 1, pct(q), ha='center', fontsize=10, weight='bold')
    ax.set_xticks(x); ax.set_xticklabels(['Al terminar', 'Seguimiento'], fontsize=9.6, color=INK); ax.set_ylim(0, 55); ax.set_ylabel('En remisión (SCID-5-PD)'); ax.legend(frameon=False, loc='upper left'); ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:.0f} %'))
    note(ax, 'Datos de Hofman et al. (2025); N = 159', -.17); save(fig, 'fig-hofman.png')
# ---------- U7 ----------
if want('fig-linea-temprana'):
    fig, ax = canvas(10.4, 3.5, 21, 7)
    for i, (h, t, c) in enumerate([('Primeros días', 'Seguridad, necesidades\nbásicas, información\ny apoyo', T), ('Primer mes', 'Espera vigilante y apoyo;\ntratar ya si los\nsíntomas son graves', P), ('Del 1.º al 3.er mes', 'Tratar a quien tiene\nsíntomas importantes', A), ('Más de 3 meses', 'Evaluar y tratar\nel TEPT', V)]):
        x = 2.7 + i * 5.2; box(ax, x, 5.5, 4.7, 1.1, h, c, 10.2); box(ax, x, 3, 4.7, 2.9, t, SOFT, 9.2, tc=INK, bold=False)
    ax.annotate('', xy=(20.8, .8), xytext=(.3, .8), arrowprops=dict(arrowstyle='-|>', color=MUTE, lw=1.6)); txt(ax, 10.5, .35, 'tiempo desde el suceso', 8.6, MUTE)
    note(ax, y=-.03); save(fig, 'fig-linea-temprana.png')
if want('fig-foco'):
    fig, ax = canvas(8.4, 4.9, 17, 9.8)
    for r, c, al in [(4.6, P, .18), (3.1, T, .3), (1.6, A, .85)]: ax.add_patch(Circle((5, 4.9), r, color=c, alpha=al))
    ax.set_aspect('equal')
    for y, t, d, c, ex in [(8, 'EMDR', 'asociación libre con toda la historia', P, (6.6, 8.6)), (5.8, 'EMDr', 'el episodio reciente completo', T, (7.6, 5.9)), (3.4, 'EMD', 'un solo fragmento', A, (6.3, 4.3))]:
        ax.plot([ex[0], 10], [ex[1], y], color=c, lw=1.2); txt(ax, 10.2, y + .1, t, 11.5, c, ha='left', weight='bold'); txt(ax, 10.2, y - .65, d, 9, INK, ha='left')
    note(ax, 'Amplitud del foco en el R-TEP. Esquema ilustrativo, no datos', -.02); save(fig, 'fig-foco.png')
# ---------- U8 ----------
if want('fig-softer'):
    fig, (a, b) = plt.subplots(1, 2, figsize=(9.8, 4), gridspec_kw={'width_ratios': [3, 2.2]})
    bars(None, ['EMDR', 'Conversación\nde apoyo', 'Atención\nhabitual'], [18, 37, 65], [A, Y, MUTE], 'Con síntomas a los 3 meses', mx=80, title='SOFTER 2 (2018), N = 130', ax=a, fig=fig)
    bars(None, ['EMDR', 'Atención\nhabitual'], [53.8, 49.6], [A, MUTE], '', mx=80, title='SOFTER 3 (2023), 219 seguidos', ax=b, fig=fig)
    note(a, 'Datos de Gil-Jardiné et al. (2018, 2023; el segundo, preprint). Síntomas tipo posconmocional', -.24); save(fig, 'fig-softer.png')
if want('fig-circuito'):
    fig, ax = canvas(10.4, 3.7, 21, 7.4)
    for x, t, c in [(2.5, 'Ingreso:\napoyo, dolor,\ninformación', T), (7.4, 'Alta con pautas\ny teléfono', P), (12.3, 'Cribado a las\n4 semanas', INK)]: box(ax, x, 3.8, 4.1, 2.1, t, c, 9.4)
    arr(ax, (4.6, 3.8), (5.3, 3.8)); arr(ax, (9.5, 3.8), (10.2, 3.8)); arr(ax, (14.4, 4.2), (16.2, 5.6)); arr(ax, (14.4, 3.4), (16.2, 2))
    box(ax, 18.5, 5.8, 4.5, 1.7, 'Con síntomas:\nderivar y tratar', A, 9.4); box(ax, 18.5, 1.8, 4.5, 1.7, 'Sin síntomas:\nalta e información', G, 9.4)
    note(ax, y=-.02); save(fig, 'fig-circuito.png')
# ---------- U9 ----------
if want('fig-mariposa'):
    fig, axs = plt.subplots(1, 3, figsize=(9, 4))
    from matplotlib.patches import Ellipse
    for k, (ax, t) in enumerate(zip(axs, ['1. Cruzar los brazos,\nmanos bajo las clavículas', '2. Golpear suave,\nalternando los lados', '3. Parar cuando se quiera,\nobservar y respirar'])):
        ax.set_xlim(0, 10); ax.set_ylim(-1.8, 11); ax.set_aspect('equal'); ax.axis('off')
        ax.add_patch(FancyBboxPatch((2.2, .3), 5.6, 5.6, boxstyle='round,pad=0,rounding_size=1.5', fc=P, ec='none')); ax.add_patch(Rectangle((4.4, 5.6), 1.2, 1.2, color='#E8C3A5')); ax.add_patch(Circle((5, 8.1), 1.65, color='#E8C3A5'))
        ax.add_patch(matplotlib.patches.Wedge((5, 8.35), 1.75, 5, 175, color=INK))
        ax.plot([4.3, 4.7], [7.9, 7.9], color=INK, lw=1.6); ax.plot([5.3, 5.7], [7.9, 7.9], color=INK, lw=1.6); ax.add_patch(matplotlib.patches.Arc((5, 7.4), 1, .6, theta1=200, theta2=340, color=INK, lw=1.4))
        for s in (1, -1):
            X = lambda v: 5 + s * v
            ax.plot([X(-2.6), X(-1.9), X(1.35)], [5.0, 1.9, 4.5], color='#1F425C', lw=13, solid_capstyle='round', solid_joinstyle='round', zorder=3 if s == 1 else 4)
            ax.add_patch(Ellipse((X(1.55), 4.75), 1.15, .8, angle=s * 35, color='#E8C3A5', zorder=5))
        if k == 1:
            for s in (1, -1):
                for r in (.75, 1.15): ax.add_patch(matplotlib.patches.Arc((5 + s * 1.75, 5.0), r * 2, r * 2, theta1=20 if s == 1 else 100, theta2=80 if s == 1 else 160, color=A, lw=2, zorder=6))
        if k == 2:
            for r in (.5, .9, 1.3): ax.add_patch(matplotlib.patches.Arc((8.0, 7.3), r * 2, r * 2, theta1=-40, theta2=40, color=T, lw=2))
        ax.text(5, -1.0, t, ha='center', va='center', fontsize=9.6, color=INK, weight='bold')
    save(fig, 'fig-mariposa.png')
if want('fig-protocolos-grupo'):
    table('fig-protocolos-grupo.png', ['', 'IGTP', 'IGTP-OTS', 'G-TEP'], [('Para qué', 'Catástrofes, atención\nrápida a muchas personas', 'Estrés traumático que\nsigue en curso', 'Suceso reciente o periodo\ntraumático prolongado'), ('Sesiones', '1–2, de 90–120 min', 'Breves y repetidas', 'Variable'), ('Material', 'Dibujos', '«Película mental»\ndel periodo', 'Hoja estructurada'), ('Cognición positiva', 'No', 'No', 'Frase positiva\nsencilla')], [3.6, 5.6, 5.4, 5.8], [INK, A, V, P], w=10, rh=.78, fs=8.8, hfs=10)
# ---------- U10 ----------
if want('fig-tiempos-duelo'):
    fig, ax = plt.subplots(figsize=(7.2, 2.9)); clean(ax)
    for i, (l, v, c) in enumerate([('DSM-5-TR, menores', 6, T), ('DSM-5-TR, adultos', 12, P), ('CIE-11', 6, A)]):
        ax.barh(i, v, color=c, height=.56); ax.text(v + .2, i, f'{v} meses', va='center', fontsize=10, weight='bold')
    ax.set_yticks(range(3)); ax.set_yticklabels(['DSM-5-TR, menores', 'DSM-5-TR, adultos', 'CIE-11'], fontsize=9.4, color=INK); ax.set_xlim(0, 14.4); ax.set_xticks([0, 3, 6, 9, 12]); ax.set_xlabel('Tiempo mínimo desde la muerte (meses)')
    save(fig, 'fig-tiempos-duelo.png')
if want('fig-dianas-duelo'):
    fig, ax = canvas(10.4, 3.4, 21, 6.8); ax.plot([.6, 20.4], [3.4, 3.4], color=MUTE, lw=2)
    for i, (h, d, c) in enumerate([('Antes', 'discusiones,\nenfermedad', T), ('La noticia', 'llamada,\npalabras, lugar', A), ('La muerte', 'vista o\nimaginada', A), ('Despedida', 'funeral, o no\nhaber podido ir', V), ('Fechas', 'cumpleaños,\naniversarios', P), ('Futuro', 'vivir sin\nla persona', G)]):
        x = 1.9 + i * 3.45; ax.add_patch(Circle((x, 3.4), .2, color=c, zorder=4)); box(ax, x, 4.9, 3.1, 1.1, h, c, 9.8); txt(ax, x, 2.1, d, 9)
    note(ax, 'Ejemplos de recuerdos y anticipaciones que pueden bloquear el duelo. Esquema ilustrativo', -.02); save(fig, 'fig-dianas-duelo.png')
if want('fig-bryant'):
    bars('fig-bryant.png', ['TCC + exposición', 'TCC sola'], [14.8, 37.9], [G, MUTE], 'Con criterios de duelo prolongado', w=5.6, src='Datos de Bryant et al. (2014), entre quienes completaron el tratamiento', mx=46)
# ---------- U11 ----------
if want('fig-ciclo'):
    bars('fig-ciclo.png', ['Lo mantienen', 'Lo rompen', 'Lo inician'], [17.1, 23.6, 11.4], [A, G, Y], 'Porcentaje de familias', w=6.2, src='Datos de Madigan et al. (2025), 65 estudios. El resto no presenta maltrato en ninguna generación', mx=29)
if want('fig-generaciones'):
    fig, ax = canvas(8.4, 4.2, 17, 8.4)
    ax.add_patch(FancyBboxPatch((.4, .9), 10.6, 7, boxstyle='round,pad=0,rounding_size=.5', fc='#FBEDEA', ec=A, lw=1.4)); txt(ax, 5.7, 7.3, 'Expuestas a la vez en un embarazo', 9.6, A, weight='bold')
    ax.add_patch(Circle((4, 3.8), 2.7, color=P, alpha=.85)); ax.add_patch(Circle((4.2, 3.3), 1.55, color=Y)); ax.add_patch(Circle((4.4, 2.85), .55, color=A))
    for y, t, ex, c in [(5.8, 'F0 · madre', (5.6, 5.6), P), (3.7, 'F1 · feto', (5.6, 3.7), '#9A6E12'), (1.7, 'F2 · células\ngerminales', (4.85, 2.6), A)]: ax.plot([ex[0], 7.3], [ex[1], y], color=c, lw=1.2); txt(ax, 7.4, y, t, 9.6, c, ha='left', weight='bold')
    arr(ax, (11.2, 4.4), (12.4, 4.4)); box(ax, 14.7, 4.4, 4.3, 2.4, 'F3 · bisnieta\nprimera generación\nno expuesta', G, 9.4); txt(ax, 14.7, 2.4, 'solo aquí el efecto es\n«transgeneracional»', 8.8, '#2F6E48', style='italic')
    note(ax, y=-.02); save(fig, 'fig-generaciones.png')
# ---------- U12 ----------
if want('fig-percibido'):
    fig, ax = canvas(8.8, 3.9, 18, 7.8)
    for x, h, a, b, r, c in [(4.5, 'Crecimiento percibido', 'Se pregunta una vez,\ndespués del suceso', '«¿Cuánto has cambiado?»', 'Refleja memoria, afrontamiento\ny expectativas culturales', Y), (13.5, 'Cambio medido', 'Se mide antes y\ndespués del suceso', 'La misma escala, dos veces', 'Refleja el cambio real,\npero es más difícil de estudiar', P)]:
        box(ax, x, 7, 8.2, 1.1, h, c, 10.6, tc=INK if c == Y else 'white')
        for i, s in enumerate([a, b, r]): box(ax, x, 5.35 - i * 1.65, 8, 1.4, s, SOFT, 9, tc=INK, bold=False)
    txt(ax, 9, 5.35, '≠', 20, A, weight='bold'); note(ax, y=-.04); save(fig, 'fig-percibido.png')
# ---------- U13 ----------
if want('fig-orden-infancia'):
    from matplotlib.patches import Polygon
    fig, ax = canvas(7.8, 4.5, 15.6, 9)
    L = [('Protección', 'sin violencia ni amenaza actual', P), ('Cuidado estable', 'adultos y rutinas previsibles', T), ('Bienestar del cuidador', 'apoyo y tratamiento', V), ('Trauma del niño', '', A)]
    H = 2.1; half = lambda y: 7.4 * (1 - y / 10.6)
    for i, (t, d, c) in enumerate(L):
        y0, y1 = .2 + i * H, .2 + (i + 1) * H - .1; ax.add_patch(Polygon([(7.8 - half(y0), y0), (7.8 + half(y0), y0), (7.8 + half(y1), y1), (7.8 - half(y1), y1)], color=c))
        txt(ax, 7.8, (y0 + y1) / 2 + (.32 if d else 0), t if i < 3 else 'Trauma\ndel niño', 10.4 if i < 3 else 9.4, 'white', weight='bold')
        if d: txt(ax, 7.8, (y0 + y1) / 2 - .4, d, 8.6, 'white')
    note(ax, 'Se construye desde la base. Esquema ilustrativo, no datos', -.02); save(fig, 'fig-orden-infancia.png')
# ---------- U14 ----------
if want('fig-edades'):
    table('fig-edades.png', ['Edad', 'Cómo se trae el recuerdo', 'Medida', 'Estimulación', 'Cuidador'], [('0–3 años', 'Relato breve preparado\ncon los padres', 'Observación', 'Táctil, suave', 'Presente;\nayuda a narrar'), ('4–5 años', 'Dibujo, muñecos,\nrelato', 'Caras o gestos\ncon las manos', 'Táctil o con\njuego', 'Presente o\ncerca'), ('6–12 años', 'Imagen o dibujo y una\nfrase sencilla', 'Escala visual', 'Táctil, mariposa\no movimientos\noculares', 'Informado;\nentra si ayuda'), ('Adolescencia', 'Protocolo casi estándar', 'SUD y VOC', 'La que prefiera', 'Confidencialidad\npactada')], [3.2, 5.2, 3.8, 4, 3.8], [INK, A, P, T, V], w=10.4, rh=.86, fs=8.6, hfs=9)
# ---------- U15 ----------
if want('fig-hoppen'):
    forest('fig-hoppen.png', [('TCC centrada\nen el trauma', 1.06, .86, 1.26, P), ('EMDR', .86, .54, 1.18, A), ('No centradas\nen el trauma', .95, .62, 1.28, MUTE)], 'g frente a controles pasivos (valores positivos: mejor la terapia)', 'Datos de Hoppen et al. (2025), 70 ensayos, N = 5528', (-.15, 1.5), '', '', h=3.4)
# ---------- U16 ----------
if want('fig-semaforo'):
    fig, ax = canvas(10, 4.7, 20, 9.4)
    for i, (h, l, c, tc) in enumerate([('Bien apoyado', ['TEPT en adultos', 'TEPT en menores'], G, 'white'), ('Prometedor, con ensayos', ['TEPT con psicosis', 'Trastornos de la personalidad', 'Depresión'], Y, INK), ('Preliminar o sin ventaja\ndemostrada', ['Bipolar (recaídas)', 'Adicciones', 'Dolor crónico', 'Duelo', 'Flash y EMDR 2.0'], MUTE, 'white')]):
        x = 3.4 + i * 6.6; box(ax, x, 8.3, 6.2, 1.5, h, c, 10.4, tc=tc)
        for j, s in enumerate(l): box(ax, x, 6.6 - j * 1.35, 6, 1.1, s, SOFT, 9.4, tc=INK, bold=False)
    note(ax, 'Valoración propia a partir de los estudios citados (diciembre de 2026)', -.02); save(fig, 'fig-semaforo.png')
