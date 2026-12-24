"""Figuras propias del temario de Afrontamiento de la enfermedad. python3 tools/figuras.py → img/*"""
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


if want('ejes'):
    fig, ax = canvas(7.4, 3.7, 14, 7)
    for y, lab, c, steps, t in ((5.2, 'Eje SAM', A, ['Sistema nervioso\nsimpático', 'Médula\nsuprarrenal', 'Adrenalina y\nnoradrenalina'], 'segundos'),
                                (2.2, 'Eje HHA', P, ['Hipotálamo\n(CRH)', 'Hipófisis\n(ACTH)', 'Corteza suprarrenal\n(cortisol)'], 'minutos')):
        txt(ax, .9, y + .25, lab, 10, c, weight='bold'); txt(ax, .9, y - .35, t, 8.4, MUTE)
        for k, s in enumerate(steps):
            box(ax, 3.9 + 4 * k, y, 3, 1.25, s, c, 8.6)
            if k: arr(ax, (3.9 + 4 * (k - 1) + 1.6, y), (3.9 + 4 * k - 1.6, y))
    ax.plot([11.9, 11.9, 3.9], [1.4, .7, .7], color=MUTE, lw=1.3, ls='--'); arr(ax, (3.9, .7), (3.9, 1.5), MUTE, '--')
    txt(ax, 7.9, .32, 'retroalimentación: el cortisol frena el eje', 8, MUTE)
    save(fig, 'ejes-estres-tiempos.png')

if want('polivagal'):
    table('polivagal-a-examen.png', ['Qué propone Porges', 'Qué se le critica', 'Dónde queda el debate'],
          [['Dos ramas del vago con\nfunciones distintas', 'La base anatómica y evolutiva\nno se sostiene (Grossman, 2023)', 'Porges (2026) dice que la\ncrítica no describe bien su teoría'],
           ['Tres estados: conexión,\nmovilización, inmovilización', '39 especialistas la consideran\ninsostenible (2026)', 'Sigue abierto entre sus\ndefensores y sus críticos'],
           ['La seguridad percibida\nregula el cuerpo', 'La variabilidad cardiaca no mide\nlimpiamente el «tono vagal»', 'Dar seguridad ayuda, aunque\nla teoría no fuera cierta']],
          [4, 4.4, 4.4], [V, A, P], w=8, rh=.78, fs=9.6, hfs=10.4)

if want('ajuste'):
    fig, ax = canvas(7, 3.5, 12, 6)
    for x, c, t, e in ((2, V, 'Dar significado', '«Es una enfermedad crónica:\n¿qué sigue importándome?»'), (6, Y, 'Regular la emoción', '«Espero un resultado\nhasta el jueves»'), (10, G, 'Cambiar el problema', '«El dolor está mal tratado:\npido cita y lo cuento»')):
        box(ax, x, 4.6, 3.5, 1, t, c, 9.4); txt(ax, x, 3.1, e, 8.2)
    arr(ax, (.4, 1.6), (11.7, 1.6), P, lw=2.4, ms=16)
    txt(ax, .3, .95, 'Nada controlable', 8.6, P, ha='left', weight='bold'); txt(ax, 11.7, .95, 'Muy controlable', 8.6, P, ha='right', weight='bold')
    save(fig, 'afrontamiento-ajuste.png')

if want('tiempo'):
    fig, ax = plt.subplots(figsize=(5.2, 3.6)); clean(ax); x = np.linspace(0, 10, 200)
    ax.plot(x, 3 + 5 / (1 + np.exp(-(x - 4.5) * .9)), color=A, lw=2.6); ax.plot(x, 8 - 5 / (1 + np.exp(-(x - 4.5) * .9)), color=G, lw=2.6)
    ax.text(9.9, 8.35, 'Evitar', color=A, ha='right', weight='bold'); ax.text(9.9, 2.2, 'Aproximarse', color=G, ha='right', weight='bold')
    ax.set_xticks([1, 9]); ax.set_xticklabels(['Primeros días', 'Meses después'], color=INK); ax.set_yticks([]); ax.set_ylabel('Malestar'); ax.set_ylim(1.5, 9); note(ax, y=-.2)
    save(fig, 'afrontamiento-tiempo.png')

if want('emociones'):
    table('emociones-enfermedad.png', ['Emoción', 'De qué suele avisar', 'Qué suele ayudar'],
          [['Miedo', 'Hay una amenaza: dolor, recaída, muerte', 'Información a su ritmo y compañía'],
           ['Tristeza', 'Una pérdida: salud, planes, papel en casa', 'Tiempo, consuelo y espacio para contarlo'],
           ['Ira', 'Algo parece injusto o bloquea el camino', 'Escuchar la queja y resolver lo resoluble'],
           ['Culpa', '«He hecho algo malo»', 'Ver si hay responsabilidad real; reparar'],
           ['Vergüenza', '«Soy defectuoso»; temor a ser visto', 'Respeto, intimidad y personas que no juzgan']],
          [2.2, 5, 5.2], [P, A, G], w=8, rh=.56, fs=9.2, hfs=10)

if want('criterio'):
    fig, ax = canvas(7, 4.3, 12, 8)
    box(ax, 6, 7.1, 7.4, 1.1, '¿Hubo un suceso médico súbito y catastrófico?', P, 9.4)
    box(ax, 2.4, 4.1, 3.9, 1.3, 'Explorar TEPT\n(todos los criterios)', A, 8.8)
    box(ax, 8.6, 4.9, 4.6, 1, '¿Hay malestar clínico?', P, 9)
    box(ax, 6.7, 1.7, 3.7, 1.5, 'Valorar trastorno de\nadaptación u otro\ndiagnóstico', V, 8.4); box(ax, 10.5, 1.7, 2.7, 1.5, 'Apoyo y\nseguimiento', G, 8.6)
    arr(ax, (4, 6.5), (2.6, 4.85)); txt(ax, 2.8, 5.85, 'Sí', 9, weight='bold'); arr(ax, (7.6, 6.5), (8.4, 5.5)); txt(ax, 8.5, 6.05, 'No', 9, weight='bold')
    arr(ax, (8, 4.3), (7, 2.55)); txt(ax, 7, 3.55, 'Sí', 9, weight='bold'); arr(ax, (9.4, 4.3), (10.3, 2.55)); txt(ax, 10.3, 3.55, 'No', 9, weight='bold')
    save(fig, 'criterio-a-medico.png')

if want('tept'):
    bars('tept-cuestionario-entrevista.png', ['Cuestionario\n(16 estudios)', 'Entrevista clínica\n(8 estudios)'], [16, 4], [A, P], 'Personas con TEPT o síntomas relevantes', 4.8, 3.6, 'Edmondson et al. (2012), tras síndrome coronario agudo', mx=20)

if want('trayectorias'):
    fig, ax = plt.subplots(figsize=(6.8, 3.9)); clean(ax); x = np.linspace(0, 10, 200)
    for y, c, t, v in ((.9 + .8 * np.exp(-x * 1.2), G, 'Resiliencia', '65,7 %'), (2.3 + 4.4 * np.exp(-x * .38), P, 'Recuperación', '20,8 %'),
                       (7.6 + .3 * np.sin(x * .7), A, 'Malestar crónico', '10,6 %'), (3.2 + 2.7 / (1 + np.exp(-(x - 5.5))), V, 'Inicio demorado', '8,9 %')):
        ax.plot(x, y, color=c, lw=2.6); ax.text(10.2, y[-1], f'{t}\n{v}', color=c, fontsize=8.8, va='center', weight='bold')
    ax.set_xlim(0, 13); ax.set_ylim(0, 9); ax.set_xticks([.3, 9.6]); ax.set_xticklabels(['Suceso', 'Tiempo'], color=INK); ax.set_yticks([]); ax.set_ylabel('Malestar')
    note(ax, 'Curvas esquemáticas; cifras: Galatzer-Levy et al. (2018). Medias por trayectoria: no suman 100', -.17); save(fig, 'trayectorias-resiliencia.png')

if want('causas'):
    fig, ax = plt.subplots(figsize=(6.6, 2.7)); clean(ax); L = ['Resto de causas', 'Sistema circulatorio', 'Tumores']; v = [48.0, 25.7, 26.3]
    ax.barh(L, v, color=[MUTE, P, A], height=.6); [ax.text(a + .8, k, pct(a), va='center', weight='bold', color=INK) for k, a in enumerate(v)]
    ax.set_xlim(0, 56); ax.set_xlabel('% de las 441.270 defunciones'); ax.tick_params(axis='y', colors=INK); note(ax, 'INE, España, 2025 (datos provisionales)', -.36); save(fig, 'causas-muerte-2025.png')

if want('nyha'):
    bars('nyha-depresion.png', ['Clase I\n(sin limitación)', 'Clase IV\n(síntomas en reposo)'], [11, 42], [G, A], 'Con depresión clínicamente relevante', 4.8, 3.6, 'Rutledge et al. (2006), insuficiencia cardiaca')

if want('deprecor'):
    fig, ax = canvas(7, 3.9, 12, 7)
    box(ax, 3, 6.2, 5.2, .9, 'Mejora', G, 10.5); box(ax, 9, 6.2, 5.2, .9, 'No demostrado', A, 10.5)
    for k, t in enumerate(['Síntomas depresivos', 'Ansiedad y estrés', 'Calidad de vida mental']): box(ax, 3, 5 - k * .95, 5.2, .75, t, '#E6F2EA', 9, INK, False)
    for k, t in enumerate(['Mortalidad total', 'Nuevo infarto', 'Revascularización']): box(ax, 9, 5 - k * .95, 5.2, .75, t, '#F8E7E2', 9, INK, False)
    box(ax, 6, 1.6, 11.2, 1, 'En duda: mortalidad cardiovascular (baja en Richards et al., 2017;\nsin efecto en mortalidad ni eventos en Ski et al., 2025)', Y, 8.6, INK); save(fig, 'depresion-corazon.png')

if want('cancer'):
    fig, ax = plt.subplots(figsize=(6.6, 3.3)); clean(ax); L = ['Vejiga', 'Próstata', 'Pulmón', 'Mama', 'Colon y recto']; v = [23929, 34833, 34908, 38318, 44132]
    ax.barh(L, v, color=[MUTE, G, V, A, P], height=.62); [ax.text(a + 500, k, f'{a:,}'.replace(',', '.'), va='center', weight='bold', color=INK, fontsize=9.4) for k, a in enumerate(v)]
    ax.set_xlim(0, 51000); ax.xaxis.set_major_formatter(FuncFormatter(lambda a, p: f'{int(a):,}'.replace(',', '.'))); ax.set_xlabel('Casos nuevos estimados'); ax.tick_params(axis='y', colors=INK)
    note(ax, 'SEOM y REDECAN, estimación para España, 2026', -.3); save(fig, 'cancer-casos-2026.png')

if want('cribado'):
    fig, ax = plt.subplots(figsize=(6.8, 3.9)); ax.axis('off'); cols = [G] * 18 + [A] * 1 + [Y] * 7 + ['#C9D6DF'] * 74
    for k, c in enumerate(cols): ax.add_patch(Circle((k % 20, 4 - k // 20), .4, color=c))
    ax.set_xlim(-1, 20); ax.set_ylim(-3.6, 5); ax.set_aspect('equal')
    for x, y, c, t in ((0, -1.3, G, '18 casos detectados'), (10, -1.3, A, '1 caso perdido'), (0, -2.6, Y, '7 falsas alarmas'), (10, -2.6, '#C9D6DF', '74 bien descartados')):
        ax.add_patch(Circle((x, y), .4, color=c)); ax.text(x + .8, y, t, va='center', fontsize=9.6, color=INK)
    save(fig, 'cribado-dos-preguntas.png')

if want('recurrencia'):
    bars('miedo-recurrencia.png', ['≥ 13', '≥ 16', '≥ 22'], [58.8, 45.1, 19.2], [Y, A, P], 'Supervivientes y pacientes', 4.8, 3.6, 'Puntuación en el FCRI-SF. Luigjes-Huizer et al. (2022)')

if want('nausea'):
    fig, ax = canvas(7.4, 4, 14, 8)
    for y, lab, a, b, ca, cb in ((6.7, 'Antes', 'Quimioterapia (EI)', 'Náuseas (RI)', A, P), (4.1, 'Durante', 'Hospital + quimioterapia', 'Náuseas (RI)', V, P), (1.5, 'Después', 'Hospital solo (EC)', 'Náuseas (RC)', G, P)):
        txt(ax, 1.1, y, lab, 10, INK, weight='bold'); box(ax, 5.2, y, 5, 1.3, a, ca, 9.4); box(ax, 11.4, y, 4, 1.3, b, cb, 9.4); arr(ax, (7.9, y), (9.25, y))
    txt(ax, 5.2, 5.55, 'El hospital, por sí solo, era un estímulo neutro (EN)', 8, MUTE); txt(ax, 5.2, 2.85, 'varios ciclos', 8, MUTE); save(fig, 'nausea-anticipatoria.png')

if want('disnea'):
    cycle('disnea-ansiedad.png', [('Falta de aire', A), ('Miedo a ahogarse', Y), ('Evitar\nesfuerzos', V), ('Pérdida de\nforma física', P)], 'Cada vuelta\nlo empeora', 'Salida: rehabilitación respiratoria y terapia cognitivo-conductual')

if want('doka'):
    fig, ax = canvas(8.2, 3.4, 20, 7)
    for k, (t, s, c) in enumerate((('Prediagnóstico', 'Notar algo\ny decidir\nconsultar', Y), ('Agudo', 'Entender el\ndiagnóstico\ny decidir', A), ('Crónico', 'Encajar el\ntratamiento\nen la vida', P), ('Recuperación\no remisión', 'Convivir con\nel miedo a\nrecaer', G), ('Terminal', 'Aliviar,\ndespedirse,\ndar sentido', V))):
        x = 2 + k * 4; box(ax, x, 5.2, 3.2, 1.5, t, c, 9); box(ax, x, 2.8, 3.2, 1.9, s, SOFT, 8.6, INK, False)
        if k: ax.add_patch(FancyArrowPatch((x - 2.35, 5.2), (x - 1.65, 5.2), arrowstyle='<|-|>', mutation_scale=10, color=INK, lw=1.3))
    txt(ax, 10, .9, 'No todas las personas pasan por todos, ni en este orden', 8.6, MUTE); save(fig, 'fases-doka.png')

if want('sentido'):
    cycle('sentido-comun-ejemplo.png', [('«Solo tengo la tensión alta\ncuando me duele la cabeza»', P), ('Toma el fármaco\nsolo esos días', V), ('Tensión sin controlar,\npero sin síntomas', A), ('«Estoy bien:\nhago lo correcto»', Y)], 'La creencia\nse confirma sola', None, w=7, h=4.3, bw=3.9, R=(3.7, 2.5), fs=8)

if want('dolortotal'):
    fig, ax = canvas(6.4, 4.2, 12, 8)
    for x, y, t, s, c in ((3, 6, 'Físico', 'Síntomas, sueño,\nmovilidad', A), (9, 6, 'Psicológico', 'Miedo, tristeza,\nrabia', P), (3, 2, 'Social', 'Familia, trabajo,\ndinero', G), (9, 2, 'Espiritual', 'Sentido, culpa,\nesperanza', V)):
        ax.add_patch(FancyBboxPatch((x - 2.75, y - 1.75), 5.5, 3.5, boxstyle='round,pad=0.02,rounding_size=.2', fc=c, ec='none'))
        up = .45 if y > 4 else -.35
        txt(ax, x, y + up + .55, t, 11, 'white', weight='bold'); txt(ax, x, y + up - .35, s, 9, 'white')
    ax.add_patch(Circle((6, 4), 1.05, fc='white', ec=INK, lw=1.4)); txt(ax, 6, 4, 'Dolor\ntotal', 11, INK, weight='bold'); ax.set_aspect('equal'); save(fig, 'dolor-total.png')

if want('miedoev'):
    cycle('miedo-evitacion-metas.png', [('Dolor', A), ('Catastrofismo', Y), ('Miedo a moverse', V), ('Evitación', P), ('Discapacidad y\nánimo bajo', T)], 'La vida\nse encoge', 'Salida: exposición gradual y vuelta a las metas que importan', w=6.8, h=4.8, R=(4.1, 2.45), bw=2.9)

if want('lumbalgia'):
    bars('mbsr-tcc-lumbalgia.png', ['MBSR', 'TCC', 'Atención\nhabitual'], [43.6, 44.9, 26.6], [G, P, MUTE], 'Con mejora relevante de la molestia', 4.8, 3.6, 'Cherkin et al. (2016), N = 342, a las 26 semanas')

if want('duelomod'):
    fig, ax = canvas(8, 3.9, 15, 8)
    for x, c, t, a, e, v in ((2.5, A, 'Fases', 'Kübler-Ross;\nBowlby y Parkes', 'Se pasan etapas\nen un orden', 'No usar como recorrido'), (7.5, P, 'Tareas', 'Worden', 'La persona hace\ncosas con su pérdida', 'Útil para orientar la ayuda'), (12.5, G, 'Proceso dual', 'Stroebe y Schut', 'Se oscila entre la\npérdida y la restauración', 'Admite ir y venir')):
        box(ax, x, 7.2, 4.5, 1, t, c, 11); txt(ax, x, 5.7, a, 9, MUTE); box(ax, x, 3.7, 4.5, 1.6, e, SOFT, 9, INK, False); txt(ax, x, 1.7, v, 8.6, c, weight='bold')
    save(fig, 'duelo-modelos.png')

if want('duelotrat'):
    bars('duelo-tratamiento.png', ['Terapia +\nplacebo', 'Terapia +\ncitalopram', 'Citalopram', 'Placebo'], [82.5, 83.7, 69.3, 54.8], [G, G, Y, MUTE], 'Responden al tratamiento', 6.4, 3.7, 'Shear et al. (2016), N = 395', mx=100)

if want('delirium'):
    table('delirium-demencia-depresion.png', ['', 'Delirium', 'Demencia', 'Depresión'],
          [['Inicio', 'Brusco: horas o días', 'Lento: meses o años', 'Semanas'], ['Curso', 'Fluctúa durante el día', 'Progresivo, estable en el día', 'Persistente casi todo el día'], ['Atención', 'Muy alterada', 'Conservada al principio', 'Le cuesta concentrarse'], ['Conciencia', 'Alterada', 'Conservada hasta fases tardías', 'Conservada'], ['Qué hacer', 'Urgente: buscar la causa', 'Evaluación y apoyo', 'Evaluar y tratar']],
          [1.9, 3.6, 4.1, 3.9], [INK, A, P, V], w=8, rh=.52, fs=9.2, hfs=10)

if want('cif'):
    fig, ax = canvas(7.6, 5, 16, 11)
    txt(ax, .2, 10.4, 'CIDDM (1980): una cadena', 10, A, ha='left', weight='bold')
    for k, t in enumerate(['Enfermedad', 'Deficiencia', 'Discapacidad', 'Minusvalía']):
        box(ax, 2 + 4 * k, 9.2, 3, .95, t, MUTE, 9)
        if k: arr(ax, (4 * k - .4, 9.2), (4 * k + .4, 9.2))
    txt(ax, .2, 7.6, 'CIF (2001): una red', 10, G, ha='left', weight='bold')
    box(ax, 8, 6.8, 4.6, .95, 'Condición de salud', P, 9)
    for x, t in ((2.6, 'Funciones y\nestructuras'), (8, 'Actividad'), (13.4, 'Participación')): box(ax, x, 4.3, 3.6, 1.2, t, G, 9)
    box(ax, 4.6, 1.3, 4.6, .95, 'Factores ambientales', Y, 9, INK); box(ax, 11.4, 1.3, 4.6, .95, 'Factores personales', V, 9)
    dd = lambda a, b: ax.add_patch(FancyArrowPatch(a, b, arrowstyle='<|-|>', mutation_scale=10, color=INK, lw=1.2))
    dd((4.5, 4.3), (6.1, 4.3)); dd((9.9, 4.3), (11.5, 4.3))
    for x in (2.6, 8, 13.4): dd((8 + (x - 8) * .3, 6.25), (x, 4.98)); dd((x, 3.62), (4.6 if x < 8 else 11.4, 1.85)) if x != 8 else (dd((7.6, 3.62), (5.4, 1.85)), dd((8.4, 3.62), (10.6, 1.85)))
    save(fig, 'ciddm-a-cif.png')

def forest(name, labs, v, cols, xlab, src, xl, w=6.6, h=2.7, off=-.4):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); ax.axvline(1, color=MUTE, ls='--', lw=1.2)
    for k, (m, l, u) in enumerate(v):
        ax.plot([l, u], [k, k], color=cols[k], lw=3); ax.plot(m, k, 'o', color=cols[k], ms=10); ax.text(m, k + .2, f'{dec(m)} ({dec(l)}–{dec(u)})', ha='center', fontsize=8.8, weight='bold', color=INK, bbox=dict(fc='white', ec='none', pad=1))
    ax.set_yticks(range(len(labs))); ax.set_yticklabels(labs, color=INK); ax.set_ylim(-.5, len(labs) - .35); ax.set_xlim(*xl); comma(ax.xaxis); ax.set_xlabel(xlab, fontsize=8.8); note(ax, src, off); save(fig, name)
if want('soledad'):
    forest('soledad-mortalidad.png', ['Sentirse solo', 'Estar aislado'], [(1.14, 1.08, 1.20), (1.32, 1.26, 1.39)], [V, P], 'Mortalidad frente a quienes no lo están (1 = igual)', 'Wang et al. (2023), 90 cohortes. IC del 95 %', (.95, 1.5))
if want('cuidar'):
    forest('cuidar-sobrecarga.png', ['Cónyuge con discapacidad,\nno lo cuida', 'Cuida sin sobrecarga', 'Cuida con sobrecarga'], [(1.37, .73, 2.58), (1.08, .61, 1.90), (1.63, 1.00, 2.65)], [MUTE, G, A], 'Riesgo relativo de mortalidad (1 = igual que si el cónyuge no tiene discapacidad)', 'Schulz y Beach (1999), 392 cuidadores y 427 controles. IC del 95 %', (.4, 2.8), h=3.4, off=-.3)

if want('hexaflex'):
    fig, ax = canvas(7.4, 5.2, 14, 10); I = [('Aceptación', 'dejar sitio al cansancio', G), ('Momento presente', 'estar en esta comida', T), ('Valores', 'ser buen abuelo', V), ('Acción comprometida', 'leer juntos 10 minutos', A), ('Yo como contexto', '«soy más que mi enfermedad»', P), ('Defusión', '«tengo la idea de que…»', Y)]
    for (t, s, c), (x, y) in zip(I, ((3, 7.4), (7, 8.9), (11, 7.4), (11, 2.9), (7, 1.3), (3, 2.9))):
        ax.plot([7, x], [5.1, y], color='#C9D6DF', lw=1.6, zorder=0); box(ax, x, y + .1, 4.2, 1, t, c, 9.2); txt(ax, x, y - .72, s, 8.2)
    ax.add_patch(Circle((7, 5.1), 1.3, fc='white', ec=INK, lw=1.5)); txt(ax, 7, 5.1, 'Flexibilidad\npsicológica', 9.4, weight='bold'); ax.set_aspect('equal'); save(fig, 'hexaflex-enfermedad.png')

if want('spikes'):
    fig, ax = canvas(8, 4.7, 15, 12.4)
    for k, (l, t, s, c) in enumerate((('S', 'Entorno', '«¿Le parece bien que hablemos aquí? ¿Quiere que esté alguien con usted?»', P), ('P', 'Percepción', '«¿Qué le han explicado hasta ahora?»', T), ('I', 'Invitación', '«¿Cuánto detalle quiere que le dé?»', G), ('K', 'Conocimiento', '«Tengo que darle una mala noticia: el tumor ha crecido.»', Y), ('E', 'Emociones', '«Veo que es un golpe. Me quedo con usted.»', A), ('S', 'Estrategia y resumen', '«Lo siguiente es ver al equipo de dolor. ¿Qué se lleva de lo hablado?»', V))):
        y = 11.4 - k * 2; ax.add_patch(Circle((.9, y), .75, color=c)); txt(ax, .9, y, l, 14, 'white', weight='bold'); txt(ax, 2.2, y + .42, t, 10, c, ha='left', weight='bold'); txt(ax, 2.2, y - .42, s, 9, ha='left')
    ax.set_aspect('equal'); save(fig, 'spikes-dialogo.png')

if want('continuo'):
    from matplotlib.patches import Polygon
    fig, ax = canvas(7.2, 4.4, 14, 9)
    txt(ax, .3, 8.6, 'Modelo antiguo', 10, A, ha='left', weight='bold'); ax.add_patch(Rectangle((.3, 6.3), 9.5, 1.7, color=P)); ax.add_patch(Rectangle((9.8, 6.3), 2.2, 1.7, color=G)); txt(ax, 5, 7.15, 'Tratamiento de la enfermedad', 9.4, 'white', weight='bold'); txt(ax, 10.9, 7.15, 'Paliativos', 8.8, 'white', weight='bold')
    txt(ax, .3, 5, 'Modelo actual', 10, G, ha='left', weight='bold'); ax.add_patch(Polygon([(.3, 4.4), (12, 4.4), (.3, 1.6)], color=P)); ax.add_patch(Polygon([(12, 4.4), (12, 1.6), (.3, 1.6)], color=G)); ax.add_patch(Rectangle((12, 1.6), 1.8, 2.8, color=V))
    txt(ax, 3.5, 3.7, 'Tratamiento de la enfermedad', 8.8, 'white', weight='bold'); txt(ax, 8.9, 2.2, 'Cuidados paliativos, según necesidades', 8.6, 'white', weight='bold'); txt(ax, 12.9, 3, 'Duelo', 9, 'white', weight='bold')
    arr(ax, (.3, 1), (11.9, 1), INK); txt(ax, .3, .45, 'Diagnóstico grave', 8.4, ha='left'); txt(ax, 12, .45, 'Fallecimiento', 8.4); save(fig, 'paliativos-continuo.png')

if want('decisiones'):
    table('cuatro-decisiones-final.png', ['Decisión', 'En qué consiste', 'Qué se pretende', 'Quién decide'],
          [['Adecuación\ndel esfuerzo\nterapéutico', 'No iniciar o retirar medidas\nque ya no benefician', 'Evitar la obstinación y\nseguir cuidando', 'El equipo, con la persona\no su representante'],
           ['Rechazo de\ntratamiento', 'La persona no acepta una\nintervención indicada', 'Respetar su voluntad', 'La persona\n(Ley 41/2002)'],
           ['Sedación\npaliativa', 'Bajar la conciencia lo\nnecesario con fármacos', 'Aliviar un síntoma\nrefractario', 'El equipo, con\nconsentimiento'],
           ['Eutanasia', 'Causar la muerte a petición,\ncon los requisitos legales', 'Acabar con la vida para poner\nfin a un sufrimiento intolerable', 'La persona la solicita;\nmédicos y Comisión\n(LO 3/2021)']],
          [3.1, 4.4, 4.3, 4.1], [INK, P, G, V], w=8.6, rh=.82, fs=9.6, hfs=10.4)

if want('eutanasia'):
    fig, ax = plt.subplots(figsize=(6.8, 3)); clean(ax); L = ['Revocaciones', 'Denegaciones', 'Fallecimiento durante\nla tramitación', 'Prestación realizada']; v = [98, 165, 382, 574]
    ax.barh(L, v, color=[Y, A, MUTE, P], height=.6); [ax.text(a + 8, k, str(a), va='center', weight='bold', color=INK) for k, a in enumerate(v)]
    ax.set_xlim(0, 660); ax.tick_params(axis='y', colors=INK); ax.set_xlabel('Procedimientos finalizados en 2025 (1.219)'); note(ax, 'Ministerio de Sanidad (2026)', -.36); save(fig, 'eutanasia-2025.png')

if want('informar'):
    cycle('informar-bloques.png', [('Preguntar qué sabe\ny qué quiere saber', P), ('Decir una idea,\nsin tecnicismos', G), ('Comprobar qué\nha entendido', V), ('Atender\nla emoción', A)], 'Poco cada vez', None, w=6.6, h=4.2, bw=3.5, R=(3.8, 2.6), fs=8.6)
