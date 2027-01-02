"""Figuras propias del temario de Duelo patológico. python3 tools/figuras.py → img/*"""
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


def bars(name, L, xl, nota, xmax, dec_=1, suf=' %', w=7.4, h=None, left=None):
    fig, ax = plt.subplots(figsize=(w, h or .52 * len(L) + 1.1)); clean(ax)
    for i, (l, v, c) in enumerate(L[::-1]):
        ax.barh(i, v, color=c, height=.62); ax.text(v + xmax * .012, i, dec(v, dec_) + suf, va='center', fontsize=10, weight='bold', color=INK)
    ax.set_yticks(range(len(L))); ax.set_yticklabels([l[0] for l in L[::-1]], fontsize=9.6, color=INK); ax.set_xlim(0, xmax); ax.xaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:g}'.replace('.', ','))); ax.set_xlabel(xl)
    fig.text(.01, -.03, nota, fontsize=7.6, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/{name}', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok', name)


def pasos(name, L, nota, w=10.4, bw=None, h=2.7, fs=9):
    n = len(L); W = 21; s = W / n; bw = bw or s - .55; fig, ax = canvas(w, h, W, 5.4)
    for i, (t, d, c) in enumerate(L):
        x = s * (i + .5); tc = INK if c == Y else 'white'; ax.add_patch(Circle((x, 4.75), .42, color=c)); txt(ax, x, 4.75, str(i + 1), 10, tc, weight='bold'); box(ax, x, 3.25, bw, 1.6, t, c, fs, tc=tc); txt(ax, x, 1.35, d, fs)
        if i < n - 1: arr(ax, (x + bw / 2 + .02, 3.25), (x + s - bw / 2 - .02, 3.25), ms=10)
    note(ax, nota, -.02); save(fig, name)


ESQ = 'Esquema de elaboración propia, no son datos'
from matplotlib.patches import Ellipse
def forest(name, L, xl, nota, lo, hi, w=8):
    fig, ax = plt.subplots(figsize=(w, .62 * len(L) + 1.3)); clean(ax); ax.axvline(0, color=MUTE, lw=1.2, ls='--')
    for i, (l, v, a, b, c) in enumerate(L[::-1]):
        ax.plot([a, b], [i, i], color=c, lw=3); ax.plot(v, i, 's', color=c, ms=9); ax.text(hi * .985, i, f'{dec(v)} ({dec(a)} a {dec(b)})'.replace('-', '−'), va='center', ha='right', fontsize=9.6, color=INK)
    ax.set_yticks(range(len(L))); ax.set_yticklabels([l[0] for l in L[::-1]], fontsize=9.8, color=INK); ax.set_xlim(lo, hi); ax.set_ylim(-.6, len(L) - .4); comma(ax.xaxis); ax.set_xlabel(xl)
    fig.text(.01, -.03, nota, fontsize=7.8, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/{name}', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok', name)
def hoja(ax, x, y, w, h, t, d, c, fs=10.4, fd=9.2):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.6)); box(ax, x + w / 2, y + h - .55, w - .3, .85, t, c, fs, tc=INK if c == Y else 'white'); txt(ax, x + w / 2, y + (h - 1.1) / 2, d, fd, linespacing=1.15 if '\n\n' in d else 1.5)
def tarjetas(name, L, nota, h=3.9, w=10.4, hh=6.6, fs=10.8, fd=9.8):
    fig, ax = canvas(w, h, 20.8, hh + .9); s = 20.8 / len(L)
    for i, (t, d, c) in enumerate(L): hoja(ax, .12 + i * s, .7, s - .3, hh - .2, t, d, c, fs, fd)
    note(ax, nota, -.02); save(fig, name)

def orx(name, L, nota, hi, xl, w=8):
    fig, ax = plt.subplots(figsize=(w, .62 * len(L) + 1.3)); clean(ax); ax.axvline(1, color=MUTE, lw=1.2, ls='--')
    for i, (l, v, c) in enumerate(L[::-1]):
        ax.plot([1, v], [i, i], color=c, lw=6, solid_capstyle='butt'); ax.plot(v, i, 'o', color=c, ms=12); ax.text(v + hi * .025, i, dec(v), va='center', fontsize=11, weight='bold', color=INK)
    ax.set_yticks(range(len(L))); ax.set_yticklabels([l[0] for l in L[::-1]], fontsize=10, color=INK); ax.set_xlim(.6, hi); ax.set_ylim(-.6, len(L) - .4); comma(ax.xaxis); ax.set_xlabel(xl)
    fig.text(.01, -.03, nota, fontsize=7.8, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/{name}', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok', name)

def notaf(fig, name, nota):
    fig.text(.01, -.03, nota, fontsize=7.8, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/{name}', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok', name)
NOD = 'Esquema ilustrativo, no datos'
# ---------- C1 ----------
if want('fig-cambio'):
    table('fig-cambio.png', ['', 'Antes', 'Ahora'], [('Dónde se muere', 'en casa', 'a menudo, en un hospital\no una residencia'), ('Quién está', 'familia, vecinos,\nniños', 'pocos familiares\ny profesionales'), ('El luto', 'visible, largo\ny con normas', 'breve y privado'), ('Los niños', 'presentes', 'a menudo, apartados'), ('Las palabras', '«ha muerto»', '«se ha ido»,\n«lo hemos perdido»')], [4, 5.6, 6], [INK, Y, P], w=9.4, rh=.74, fs=10.4, hfs=11.4)
if want('fig-mensajes'):
    table('fig-mensajes.png', ['Emoción', 'Qué puede decir', 'Hacia dónde empuja'], [('Tristeza', 'falta alguien importante', 'parar, recogerse,\npedir ayuda'), ('Rabia', 'esto es injusto', 'protestar, buscar\nun responsable'), ('Miedo', 'puede volver a pasar', 'vigilar, proteger'), ('Culpa', 'debí hacer algo', 'repasar, reparar'), ('Alivio', 'ha terminado un\nsufrimiento', 'descansar'), ('Anhelo', 'quiero que vuelva', 'buscar, acercarse\na lo suyo')], [3.4, 5.6, 5.8], [INK, P, G], w=9.2, rh=.7, fs=10.4, hfs=11.4)
if want('fig-capas'):
    tarjetas('fig-capas.png', [('Emoción', 'pena\n\nanhelo\n\nrabia\n\nalivio', A), ('Pensamiento', 'incredulidad\n\nrepasar el final\n\nsentir su\npresencia', P), ('Conducta', 'llorar\n\nbuscar\n\nevitar sitios\n\nguardar objetos', G), ('Cuerpo', 'cansancio\n\nnudo en la\ngarganta\n\nmal sueño', Y), ('Relaciones', 'aislarse\n\nnecesitar\ncompañía\n\nroces en casa', V)], NOD, h=4, fs=11, fd=10)
if want('fig-viudez'):
    orx('fig-viudez.png', [('Los 6 primeros meses', 1.41, A), ('Después de 6 meses', 1.14, P), ('Hombres', 1.23, G), ('Mujeres (no significativo)', 1.04, MUTE)], 'Metaanálisis de Moon et al. (2011), con más de dos millones de personas', 1.55, 'Riesgo relativo de morir (1 = igual que las personas casadas)')
# ---------- C2 ----------
if want('fig-etapas-prueba'):
    fig, ax = plt.subplots(figsize=(8.4, 3.5)); clean(ax); ax.spines['left'].set_visible(False)
    L = [('Aceptación', None, G), ('Depresión', 6, V), ('Ira', 5, A), ('Anhelo', 4, P), ('Incredulidad', 1, Y)]
    for i, (t, m, c) in enumerate(L):
        if m: ax.plot([0, m], [i, i], color=c, lw=3, alpha=.35); ax.plot(m, i, 'o', color=c, ms=15); ax.text(m + .45, i, f'mes {m}', va='center', fontsize=10.6, weight='bold', color=INK)
        else: ax.annotate('', xy=(23.6, i), xytext=(0, i), arrowprops=dict(arrowstyle='-|>', color=c, lw=4, mutation_scale=20)); ax.text(12, i + .26, 'sube durante los 24 meses', ha='center', fontsize=10.2, color=INK)
    ax.set_yticks(range(5)); ax.set_yticklabels([l[0] for l in L], fontsize=10.8, color=INK); ax.tick_params(axis='y', length=0); ax.set_xlim(0, 24.5); ax.set_ylim(-.5, 4.6); ax.set_xticks([0, 6, 12, 18, 24]); ax.set_xlabel('Meses desde la muerte'); notaf(fig, 'fig-etapas-prueba.png', '233 personas en duelo por muerte natural. El punto marca el máximo de cada reacción, no su intensidad')
if want('fig-trayectorias'):
    fig, ax = plt.subplots(figsize=(8.8, 4.3)); clean(ax); x = [0, 1, 2]
    for t, v, c, ls in [('Depresión crónica', (8.1, 8.5, 8.2), V, '-'), ('Duelo crónico', (2.6, 7.6, 7.1), A, '-'), ('Duelo común', (2.1, 6.4, 2.9), Y, '-'), ('Mejoría', (6.9, 3.2, 2.15), P, '--'), ('Resiliencia', (1.3, 1.75, 1.2), G, '-')]:
        ax.plot(x, v, ls, marker='o', color=c, lw=3, ms=8); ax.text(2.06, v[2], t, va='center', fontsize=11, weight='bold', color=INK)
    ax.axvline(.28, color=MUTE, ls=':', lw=1.6); ax.text(.3, 9.5, 'muerte de la pareja', fontsize=9.6, color=MUTE); ax.set_xlim(-.1, 2.75); ax.set_ylim(0, 10); ax.set_xticks(x); ax.set_xticklabels(['Antes de\nenviudar', '6 meses\ndespués', '18 meses\ndespués'], fontsize=10.4, color=INK); ax.set_yticks([.6, 9.3]); ax.set_yticklabels(['poco', 'mucho'], fontsize=10, color=INK); ax.set_ylabel('Malestar'); notaf(fig, 'fig-trayectorias.png', 'Esquema ilustrativo: muestra la forma de cada camino, no los datos del estudio')
if want('fig-tareas'):
    tarjetas('fig-tareas.png', [('1. Aceptar', 'la realidad de\nla pérdida\n\n\nCuesta si…\nhabla en presente\ny espera su vuelta', P), ('2. Trabajar', 'el dolor\n\n\n\nCuesta si…\nhuye de todo lo\nque lo recuerda', A), ('3. Adaptarse', 'a un mundo sin\nla persona\n\n\nCuesta si…\nno asume ningún\npapel nuevo', Y), ('4. Conectar', 'con quien murió\ny seguir viviendo\n\n\nCuesta si…\nsiente que vivir\nes traicionar', G)], NOD + '. Las tareas se trabajan a la vez y se retoman', h=3.9, fs=12.4, fd=11)
if want('fig-dual'):
    fig, ax = canvas(10, 4.9, 20, 9.8)
    hoja(ax, .4, 1.5, 6.6, 7.2, 'Hacia la pérdida', 'recordar y llorar\n\nmirar sus fotos\n\nhablar de la muerte\n\nechar de menos', P, 12, 11.2); hoja(ax, 13, 1.5, 6.6, 7.2, 'Hacia la restauración', 'aprender tareas nuevas\n\notros papeles\n\ndistraerse\n\nconocer gente', G, 12, 11.2)
    arr(ax, (7.3, 6.4), (12.7, 6.4), A, rad=-.35, lw=3.4, ms=24); arr(ax, (12.7, 4), (7.3, 4), A, rad=-.35, lw=3.4, ms=24); txt(ax, 10, 5.2, 'ir y venir,\ncon descansos', 11.6, INK, weight='bold')
    txt(ax, 10, .75, 'Señal de alerta: quedarse meses parado en un solo lado', 10.6, A, weight='bold'); note(ax, NOD, -.04); save(fig, 'fig-dual.png')
if want('fig-tipos'):
    table('fig-tipos.png', ['Tipo', 'Qué lo define', 'Primera ayuda'], [('Anticipado', 'empieza antes de la muerte', 'informar y preparar'), ('Ambiguo', 'no hay certeza ni cierre', 'sostener dos ideas a la vez'), ('Desautorizado', 'los demás no lo reconocen', 'reconocer la pérdida'), ('Múltiple', 'varias pérdidas seguidas', 'ir de una en una, sin prisa'), ('Traumático', 'muerte violenta\no presenciada', 'seguridad y atender\nlas imágenes'), ('Prolongado', 'no cambia con los meses\ny detiene la vida', 'evaluar y tratar')], [4, 6, 6], [INK, P, G], w=9.8, rh=.68, fs=10.4, hfs=11.4)
# ---------- C3 ----------
if want('fig-criterios'):
    table('fig-criterios.png', ['', 'DSM-5-TR', 'CIE-11'], [('Tiempo', '12 meses en adultos,\n6 en menores', 'más de 6 meses'), ('Núcleo', 'anhelo intenso o preocupación\npor la persona, casi a diario', 'anhelo o preocupación\npersistente y generalizada'), ('Otros síntomas', 'al menos 3 de 8', 'dolor emocional intenso;\nno fija un número'), ('Cultura', 'supera lo esperable\nen su entorno', 'supera lo esperable\nen su entorno'), ('Consecuencia', 'malestar o deterioro\nimportantes', 'deterioro importante')], [3.6, 6.8, 6.4], [INK, P, A], w=10, rh=.78, fs=10.4, hfs=11.4)
if want('fig-prevalencia'):
    bars('fig-prevalencia.png', [('Alemania, DSM-5-TR', 3.3, P), ('Alemania, CIE-11', 4.2, P), ('Muestras al azar', 5, G), ('Muertes no violentas', 9.8, Y), ('Muestras de voluntarios', 16, V), ('Muertes no naturales', 49, A)], '% de dolientes con duelo prolongado probable', 'Rosner et al. (2021); Comtesse et al. (2024); Lundorff et al. (2017); Djelantik et al. (2020). Métodos distintos', 57, dec_=1)
if want('fig-mantiene'):
    fig, ax = canvas(9.4, 5.2, 18.8, 10.4)
    for x, y, t, d, c in [(9.4, 8.6, 'La pérdida no encaja', 'cada recuerdo golpea\ncomo una noticia', P), (3.6, 2.9, 'Creencias que cierran', '«si mejoro, lo traiciono»', Y), (15.2, 2.9, 'Evitación', 'de recuerdos y de actividades', G)]:
        hoja(ax, x - 3.4, y - 1.6, 6.8, 3.1, t, d, c, 11.6, 10.6)
    for a, b in [((6, 6.9), (3.9, 4.6)), ((12.8, 6.9), (14.9, 4.6))]: ax.add_patch(FancyArrowPatch(a, b, arrowstyle='<|-|>', mutation_scale=18, color=A, lw=2.4))
    ax.add_patch(FancyArrowPatch((7.2, 2.9), (11.6, 2.9), arrowstyle='<|-|>', mutation_scale=18, color=A, lw=2.4)); txt(ax, 9.4, 5.2, 'el duelo\nno cambia', 12, A, weight='bold')
    note(ax, NOD, .0); save(fig, 'fig-mantiene.png')
if want('fig-riesgo'):
    bars('fig-riesgo.png', [('Duelo intenso antes de la muerte', .39, A), ('Depresión previa', .30, P)], 'Correlación ajustada con los síntomas posteriores', 'El resto de factores (apego ansioso, pérdida de un hijo, muerte violenta…) tuvo asociaciones pequeñas', .47, dec_=2, suf='', h=2.3)
if want('fig-niveles'):
    fig, ax = canvas(9.6, 4.5, 19.2, 9)
    for y, w_, t, v, d, c in [(1.9, 9.4, 'Riesgo bajo', '58,4 %', 'familia, amigos\ne información', G), (4.7, 6.6, 'Riesgo moderado', '35,2 %', 'además, grupos, voluntariado\no un profesional no especialista', Y), (7.5, 3.9, 'Riesgo alto', '6,4 %', 'valoración y tratamiento\nespecializados', A)]:
        tc = INK if c == Y else 'white'; ax.add_patch(FancyBboxPatch((5.2 - w_ / 2, y - 1.15), w_, 2.3, boxstyle='round,pad=0.02,rounding_size=.25', fc=c, ec='none')); txt(ax, 5.2, y + .42, v, 15, tc, weight='bold'); txt(ax, 5.2, y - .5, t, 10.6, tc, weight='bold'); txt(ax, 10.6, y, d, 11.4, ha='left')
    note(ax, '678 personas en duelo en Australia (Aoun et al., 2015). El ancho de los bloques no es proporcional', .0); save(fig, 'fig-niveles.png')
if want('fig-diferencial'):
    table('fig-diferencial.png', ['Pregunta', 'Duelo', 'Depresión'], [('¿Cómo llega?', 'en oleadas, al recordar', 'constante, casi todo el día'), ('¿Sobre qué gira?', 'la persona que falta', 'uno mismo y casi todo'), ('¿Hay ratos buenos?', 'sí, a veces con humor', 'pocos o ninguno'), ('¿De qué se culpa?', 'de algo concreto', 'de todo: «no valgo»'), ('¿Por qué piensa\nen la muerte?', 'para estar con ella', 'porque cree no merecer vivir\no no aguanta más')], [4.4, 5.6, 6.4], [INK, P, V], w=9.8, rh=.7, fs=10.4, hfs=11.4)
# ---------- C4 ----------
if want('fig-decirlo'):
    table('fig-decirlo.png', ['En lugar de…', 'Se puede decir…', 'Por qué'], [('«Cometió suicidio»', '«Murió por suicidio»', 'no fue un delito'), ('«Fue un egoísta»', '«Sufría mucho»', 'describe sin juzgar'), ('«¿Y no lo visteis venir?»', '«Siento mucho\nlo que ha pasado»', 'no acusa'), ('«No se habla de eso»', '«Puedes hablar de él\ncuando quieras»', 'abre la puerta')], [5.6, 5.6, 4.6], [A, G, INK], w=9.6, rh=.76, fs=10.6, hfs=11.4)
if want('fig-edades'):
    table('fig-edades.png', ['Edad', 'Qué suele entender', 'Qué puede necesitar'], [('Menos de 3', 'nota la ausencia y el\nánimo de los adultos', 'brazos, rutinas,\nlas mismas personas'), ('3 a 5 años', 'cree que puede volver', 'explicación corta,\nrepetida muchas veces'), ('6 a 9 años', 'entiende que es definitiva;\npregunta detalles', 'respuestas sinceras y oír\nque no fue culpa suya'), ('10 a 12 años', 'la entiende como\nun adulto', 'información y poder\nelegir si participa'), ('Adolescencia', 'piensa en el sentido y\nen su propia muerte', 'espacio, amigos y un\nadulto disponible')], [3.6, 6.2, 6.4], [INK, P, G], w=9.8, rh=.78, fs=10.4, hfs=11.4)
if want('fig-mayores'):
    bars('fig-mayores.png', [('Terapia específica\npara el duelo', 70.5, G), ('Terapia interpersonal', 32.0, MUTE)], '% que respondió al tratamiento', '151 personas de 50 años o más (Shear et al., 2014)', 84, h=2.5)
# ---------- C5 ----------
if want('fig-red'):
    fig, ax = plt.subplots(figsize=(6.6, 6.2)); ax.set_xlim(-5.4, 5.4); ax.set_ylim(-5.3, 5); ax.axis('off'); ax.set_aspect('equal')
    for r, c in [(4.7, '#E6EEF4'), (3.25, '#CBDCE8'), (1.85, '#A9C4D6')]: ax.add_patch(Circle((0, 0), r, fc=c, ec='white', lw=2))
    ax.add_patch(Circle((0, 0), .78, color=P)); txt(ax, 0, 0, 'Yo', 13, 'white', weight='bold')
    for x, y, t, c in [(.95, 1.12, 'Hija', G), (-1.1, -.95, 'Hermana', G), (-1.9, 1.75, 'Él, que\nmurió', A), (2.35, -1.15, 'Amiga\ndel coro', Y), (0, -2.55, 'Vecino', Y), (3.3, 2.1, 'Cuñado', MUTE), (-3.55, -1.75, 'Jefa', MUTE), (.2, 4.0, 'Médica', MUTE)]: box(ax, x, y, 1.5, .8, t, c, 9.4, tc=INK if c == Y else 'white')
    txt(ax, 0, -5.05, 'Más cerca del centro, más cercanía sentida hoy', 9.6, MUTE); save(fig, 'fig-red.png')
if want('fig-frases'):
    fig, ax = canvas(10, 4.6, 20, 9.2)
    hoja(ax, .3, .8, 9.5, 8.1, 'Pesa', '«Tienes que ser fuerte»\n\n«Al menos no sufrió»\n\n«Ya es hora de pasar página»\n\n«Sé perfectamente cómo te sientes»\n\n«Llámame si necesitas algo»', A, 13, 11.6); hoja(ax, 10.2, .8, 9.5, 8.1, 'Ayuda', '«Lo siento mucho»\n\n«No sé qué decirte. Me quedo contigo»\n\n«¿Quieres hablarme de ella?»\n\n«Me acuerdo mucho de él»\n\n«Mañana te llevo la cena»', G, 13, 11.6)
    note(ax, 'Ejemplos orientativos: la relación y el momento cuentan más que la frase', -.02); save(fig, 'fig-frases.png')
if want('fig-culpa'):
    table('fig-culpa.png', ['Frase', 'Qué hay detrás', 'Qué trabajar'], [('«Fue culpa mía»', 'autoacusación', 'hechos, tarta de\nresponsabilidad'), ('«Ojalá le hubiera dicho\nque lo quería»', 'arrepentimiento', 'decirlo ahora: una carta'), ('«¿Por qué él y no yo?»', 'culpa del superviviente', 'permiso para vivir'), ('«Me sentí aliviada»', 'culpa por el alivio', 'saber que es frecuente'), ('«Hoy me he reído»', 'culpa por mejorar', 'vínculo sin sufrimiento')], [5.8, 5.2, 5.4], [INK, P, G], w=9.8, rh=.72, fs=10.4, hfs=11.4)
if want('fig-carta'):
    fig, ax = canvas(10.4, 4.4, 20.8, 8.8)
    for i, (t, d, c) in enumerate([('1. Saludar', 'su nombre y por qué\nle escribes hoy', P), ('2. Contar', 'qué pasó y cómo\nlo viviste', T), ('3. Decir lo pendiente', 'enfado, perdón,\npreguntas', A), ('4. Agradecer', 'lo que te dejó,\ncon ejemplos', Y), ('5. Ponerle al día', 'cómo es tu vida\ndesde entonces', V), ('6. Seguir', 'qué lugar tendrá\na partir de ahora', G)]):
        x = 3.5 + (i % 3) * 6.9; y = 6.7 if i < 3 else 2.7; hoja(ax, x - 3.2, y - 1.6, 6.4, 3.4, t, d, c, 12, 11.2)
    note(ax, NOD, -.02); save(fig, 'fig-carta.png')
if want('fig-escalera'):
    fig, ax = canvas(10.4, 4.6, 20.8, 9.2)
    for i, (t, d, c) in enumerate([('Cualquier duelo', 'red cercana\ne información', G), ('Con dificultades', 'grupo, seguimiento,\nayuda práctica', T), ('No avanza', 'terapia específica\npara el duelo', P), ('Otro trastorno\no riesgo', 'tratarlo ya,\nsin esperar meses', A)]):
        x = .3 + i * 5.1; h_ = 4 + i * 1.35; ax.add_patch(FancyBboxPatch((x, .8), 4.8, h_, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.8)); box(ax, x + 2.4, .8 + h_ - .85, 4.5, 1.45, t, c, 11.4); txt(ax, x + 2.4, .8 + (h_ - 1.6) / 2, d, 11, linespacing=1.5)
    note(ax, NOD + '. El último peldaño puede ser el primero', -.02); save(fig, 'fig-escalera.png')
if want('fig-ensayos'):
    fig, ax = plt.subplots(figsize=(8, 3.9)); clean(ax); w_ = .36
    for i, (a, b) in enumerate([(51, 28), (70.5, 32)]):
        for dx, v, c in [(-w_ / 2, a, G), (w_ / 2, b, MUTE)]: ax.bar(i + dx, v, w_ - .03, color=c); ax.text(i + dx, v + 1.6, f'{v:g}'.replace('.', ',') + ' %', ha='center', fontsize=12, weight='bold', color=INK)
    ax.set_xticks([0, 1]); ax.set_xticklabels(['Shear et al. (2005)\nadultos de 18 a 85 años', 'Shear et al. (2014)\n50 años o más'], fontsize=10.6, color=INK); ax.set_ylim(0, 84); ax.set_ylabel('% que respondió'); ax.set_xlim(-.6, 1.6)
    from matplotlib.patches import Patch
    ax.legend(handles=[Patch(color=G, label='Terapia específica del duelo'), Patch(color=MUTE, label='Psicoterapia interpersonal')], frameon=False, fontsize=10.2, loc='upper left'); notaf(fig, 'fig-ensayos.png', 'El criterio de respuesta era una mejoría clara según un evaluador')
if want('fig-paradas'):
    fig, ax = canvas(10.6, 5, 21.2, 10)
    for i, (t, L, c) in enumerate([('Poner suelo', ['1. Cuidar lo básico', '2. Saber qué es', '3. Elegir compañía'], G), ('Mirar la pérdida', ['4. Decirlo', '5. Contar cómo fue', '6. Nombrar lo que siente', '7. Volver a un lugar'], P), ('Ordenar lo pendiente', ['8. Examinar la culpa', '9. Escribir la carta', '10. Recordarla entera'], V), ('Seguir', ['11. Los objetos', '12. Una meta', '13. Un lugar al vínculo', '14. Las fechas'], A)]):
        x = .2 + i * 5.28; ax.add_patch(FancyBboxPatch((x, .9), 4.95, 8.7, boxstyle='round,pad=0.02,rounding_size=.25', fc=SOFT, ec=c, lw=1.8)); box(ax, x + 2.48, 8.8, 4.65, 1.15, t, c, 11.4)
        for j, s in enumerate(L): box(ax, x + 2.48, 7.1 - j * 1.6, 4.55, 1.2, s, 'white', 10.1, tc=INK, bold=False, ec=c)
    note(ax, NOD + '. Se pueden saltar, repetir o visitar al revés', .0); save(fig, 'fig-paradas.png')
if want('fig-programa'):
    table('fig-programa.png', ['Sesión', 'Objetivo', 'Herramienta', 'Tarea'], [('1', 'conocer la historia', 'entrevista y seguridad', 'traer una foto'), ('2', 'ver dónde se ha parado', 'mapa del duelo', 'diario de tres líneas'), ('3', 'activar apoyos', 'mapa de relaciones', 'pedir algo concreto'), ('4', 'abrir la vida', 'una meta propia', 'dar el primer paso'), ('5', 'preparar el acercamiento', 'lista de lo evitado', 'lo más fácil de la lista'), ('6', 'contar la muerte', 'relato en presente', 'escuchar o escribir'), ('7', 'contarla otra vez', 'relato y lugares', 'siguiente paso'), ('8', 'revisar la culpa', 'tarta de responsabilidad', 'consejo a una amiga'), ('9', 'decir lo pendiente', 'carta', 'decidir dónde guardarla'), ('10', 'recordarla entera', 'recuerdos y objetos', 'contar una anécdota'), ('11', 'dar un lugar', 'rito propio', 'hacerlo'), ('12', 'preparar lo que viene', 'plan de fechas', 'citas de seguimiento')], [2, 5.6, 5.6, 5.4], [INK, P, G, A], w=10.4, rh=.46, fs=10.2, hfs=11)
