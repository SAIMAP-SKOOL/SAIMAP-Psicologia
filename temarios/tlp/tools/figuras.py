"""Figuras propias del temario de Trastorno límite de la personalidad. python3 tools/figuras.py → img/*"""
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
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.6)); box(ax, x + w / 2, y + h - .55, w - .3, .85, t, c, fs, tc=INK if c == Y else 'white'); txt(ax, x + w / 2, y + (h - 1.1) / 2, d, fd, linespacing=1.5)
# ---------- U1 ----------
if want('fig-historia'):
    fig, ax = canvas(10.4, 3.5, 21, 7); ax.plot([.5, 20.5], [3.5, 3.5], color=MUTE, lw=3, zorder=0)
    for i, (a, t, c) in enumerate([('1938', 'Stern describe\nun «grupo límite»', MUTE), ('1953', 'Knight: «estados\nlímite»', MUTE), ('1967', 'Kernberg: organización\nlímite', V), ('1975', 'Gunderson y Singer:\nseis rasgos', P), ('1980', 'DSM-III: diagnóstico\noficial', P), ('1993', 'Linehan: teoría\nbiosocial y TDC', G), ('2022', 'CIE-11 en vigor:\ngravedad y patrón límite', A)]):
        x = 1.6 + i * 2.97; box(ax, x, 3.5, 1.9, .95, a, c, 11.4); y = 5.5 if i % 2 == 0 else 1.5; txt(ax, x, y, t, 9.6); ax.plot([x, x], [4.05, 4.85] if i % 2 == 0 else [2.95, 2.15], color=MUTE, lw=1.2)
    note(ax, 'Fechas de publicación; la CIE-11 entró en vigor el 1 de enero de 2022. La línea no está a escala', -.02); save(fig, 'fig-historia.png')
if want('fig-prevalencia'):
    bars('fig-prevalencia.png', [('Población general', 2.41, P), ('Consultas ambulatorias', 12, Y), ('Hospitalización psiquiátrica', 22, A)], 'Personas con TLP (%)', 'Población: Ramos-Suárez et al. (2026), IC 95 % 1,70-3,40. Clínica: Leichsenring et al. (2024), cifras aproximadas', 27, h=2.6)
# ---------- U2 ----------
if want('fig-criterios'):
    fig, ax = canvas(10.4, 4.1, 20.8, 8.2)
    for i, (t, d, c) in enumerate([('Emociones', 'Inestabilidad afectiva (6)\n\nVacío crónico (7)\n\nIra intensa (8)', A), ('Relaciones', 'Evitar el abandono (1)\n\nRelaciones intensas\ne inestables (2)', P), ('Conducta', 'Impulsividad (4)\n\nConducta suicida\no autolesiva (5)', Y), ('Identidad y\npensamiento', 'Identidad alterada (3)\n\nIdeas paranoides\no disociación\npor estrés (9)', V)]):
        x = .2 + i * 5.15; ax.add_patch(FancyBboxPatch((x, .7), 4.85, 6.9, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.6)); box(ax, x + 2.42, 6.65, 4.5, 1.45, t, c, 11.2, tc=INK if c == Y else 'white'); txt(ax, x + 2.42, 3.3, d, 10.2, linespacing=1.35)
    note(ax, 'Entre paréntesis, número del criterio en el DSM-5-TR (hacen falta cinco o más). La agrupación en cuatro áreas es didáctica', -.02); save(fig, 'fig-criterios.png')
if want('fig-modelos'):
    table('fig-modelos.png', ['', 'DSM-5-TR (sección II)', 'Modelo alternativo\n(sección III)', 'CIE-11'], [('Pregunta básica', '¿cumple la categoría?', '¿cuánto se deteriora\nel funcionamiento?', '¿hay trastorno y\ncon qué gravedad?'), ('Cómo decide', 'cinco o más\nde nueve criterios', 'funcionamiento más cuatro\no más de siete rasgos', 'leve, moderado o grave;\ndominios opcionales'), ('Qué es el TLP', 'un trastorno\nentre diez', 'uno de seis trastornos', 'un «patrón límite»\nque se añade'), ('Ventaja', 'conocido y con\nmucha investigación', 'explica qué falla\ny con qué rasgos', 'sencillo y centrado\nen la gravedad')], [3.4, 5, 5.4, 5.2], [INK, P, V, G], w=10.2, rh=.76, fs=9.4, hfs=10)
# ---------- U3 ----------
if want('fig-tension'):
    fig, ax = plt.subplots(figsize=(8, 3.6)); clean(ax); x = np.linspace(0, 10, 500)
    f = lambda x, b, m, r, d: b + m * np.where(x < 2, 0, (1 - np.exp(-(x - 2) / r)) * np.exp(-np.maximum(x - 2 - r * 2, 0) / d))
    ax.plot(x, f(x, 2.2, 6.6, .35, 4.2), color=A, lw=3.2, label='Con alta vulnerabilidad emocional'); ax.plot(x, f(x, 1.1, 3.4, .7, 1.1), color=P, lw=3.2, label='Con baja vulnerabilidad emocional'); ax.axvline(2, color=MUTE, ls='--', lw=1.2); ax.text(1.9, 9.4, 'suceso', ha='right', fontsize=10, color=INK)
    ax.set_ylim(0, 10); ax.set_xlim(0, 10); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Tiempo'); ax.set_ylabel('Tensión emocional'); ax.legend(frameon=False, fontsize=9.8, loc='upper right'); note(ax, 'Curvas esquemáticas, no datos: más sensibilidad, más intensidad y vuelta más lenta a la calma', -.19); save(fig, 'fig-tension.png')
if want('fig-caida'):
    bars('fig-caida.png', [('Mujeres con TLP (n = 50)', 48, A), ('Grupo de control (n = 50)', 9, P)], 'Descensos desde un ánimo muy bueno que acabaron en ánimo negativo (%)', 'Diario electrónico durante 24 horas (Ebner-Priemer et al., 2007)', 60, dec_=0, h=2.1)
if want('fig-cadena'):
    pasos('fig-cadena.png', [('Desencadenante', 'un mensaje\nsin respuesta', P), ('Emoción\nintensa', 'miedo, vergüenza,\nira', A), ('Urgencia', '«necesito que\npare ya»', Y), ('Acto impulsivo', 'gastar, beber,\nromper, atracarse', V), ('Alivio breve', 'la tensión baja\nun rato', G), ('Coste', 'culpa, conflicto,\nmás vulnerabilidad', MUTE)], 'El alivio refuerza el acto; el coste prepara la siguiente vez. ' + ESQ, w=10.8, h=2.8, fs=9.4)
# ---------- U4 ----------
if want('fig-ciclo'):
    fig, ax = canvas(8.6, 5, 17.2, 10)
    N = [('Señal ambigua', 'tarda en contestar', P, 4.1, 8.2), ('Lectura de rechazo', '«me va a dejar»', V, 13.1, 8.2), ('Emoción intensa', 'pánico, ira', A, 14.4, 4.9), ('Reacción', 'reproche, llamadas, ruptura', Y, 13.1, 1.6), ('La otra persona\nse aleja', '', MUTE, 4.1, 1.6), ('El miedo se confirma', '', INK, 2.8, 4.9)]
    for t, d, c, x, y in N:
        box(ax, x, y, 4.9, 1.6 if d else 1.5, t + ('\n' + d if d else ''), c, 9.8, tc=INK if c == Y else 'white')
    for a, b in [((6.7, 8.2), (10.5, 8.2)), ((13.5, 7.3), (14.1, 5.8)), ((14.1, 4), (13.5, 2.5)), ((10.5, 1.6), (6.7, 1.6)), ((3.7, 2.5), (3.1, 4)), ((3.1, 5.8), (3.7, 7.3))]: arr(ax, a, b, lw=2)
    txt(ax, 8.6, 4.9, 'Se puede cortar\nen cualquier punto', 11, G, weight='bold'); note(ax, ESQ, -.01); save(fig, 'fig-ciclo.png')
if want('fig-lecturas'):
    table('fig-lecturas.png', ['Lo que ocurre', 'Primera lectura', 'Otras lecturas posibles'], [('Una amiga responde\ncon un «ok»', '«está enfadada\nconmigo»', 'va con prisa; escribe así;\nno ha leído bien'), ('La terapeuta mira\nel reloj', '«quiere que me vaya»', 'cuida el final de la sesión;\nestá cansada'), ('La pareja quiere\nsalir con sus amigos', '«ya no le importo»', 'necesita su espacio;\nle apetece verlos'), ('El jefe tiene\ncara seria', '«me va a despedir»', 'está concentrado;\nle preocupa otra cosa')], [5, 4.8, 6], [P, A, G], w=9.2, rh=.76, fs=9.8, hfs=10.6)
# ---------- U5 ----------
if want('fig-biosocial'):
    fig, ax = canvas(10, 3.9, 20, 7.8)
    hoja(ax, .3, 2.6, 5.6, 4.6, 'Vulnerabilidad emocional', 'mucha sensibilidad\nreacción intensa\nvuelta lenta a la calma', P); hoja(ax, 7.2, 2.6, 5.6, 4.6, 'Ambiente que invalida', 'niega o castiga lo que siente\ntrivializa los problemas\nresponde solo si hay escalada', A); hoja(ax, 14.1, 2.6, 5.6, 4.6, 'Desregulación emocional', 'emociones, relaciones,\nconducta, pensamiento\ne identidad', V)
    arr(ax, (5.95, 5.4), (7.15, 5.4), lw=2); arr(ax, (7.15, 4.2), (5.95, 4.2), lw=2); arr(ax, (12.85, 4.8), (14.05, 4.8), lw=2.4); txt(ax, 6.55, 1.6, 'se influyen una y otra vez, durante años', 10.4, INK, weight='bold'); note(ax, 'Esquema propio a partir de Linehan (1993) y Crowell et al. (2009). No reparte culpas: describe un desajuste', 0); save(fig, 'fig-biosocial.png')
if want('fig-modos'):
    table('fig-modos.png', ['Modo', 'En una frase', 'Ejemplo', 'Qué ayuda'], [('Equivalencia\npsíquica', 'lo que pienso\nes lo que es', '«siento que me odia,\nluego me odia»', 'validar la emoción y luego\nabrir otra posibilidad'), ('Modo simulado', 'palabras sin conexión\ncon lo vivido', 'hablar de la infancia\ncomo de una película', 'parar y volver a\nlo que siente ahora'), ('Modo\nteleológico', 'solo cuenta\nlo que se ve', '«si te importara,\nvendrías ahora»', 'reconocer la necesidad\nque hay detrás')], [3.4, 4.8, 5, 5.4], [INK, A, V, G], w=10, rh=.82, fs=9.6, hfs=10.4)
# ---------- U6 ----------
if want('fig-organizacion'):
    table('fig-organizacion.png', ['Organización', 'Neurótica', 'Límite', 'Psicótica'], [('Identidad', 'integrada', 'difusa', 'difusa'), ('Defensas', 'maduras,\nbasadas en la represión', 'primitivas,\nbasadas en la escisión', 'primitivas'), ('Juicio de realidad', 'conservado', 'conservado, con\nfallos pasajeros', 'perdido')], [4.2, 4.8, 5, 4.4], [INK, G, A, V], w=9.4, rh=.74, fs=10, hfs=10.8)
if want('fig-esquemas'):
    table('fig-esquemas.png', ['Modo', 'Cómo suena', 'Qué busca la terapia'], [('Niño abandonado', '«no me dejes solo»', 'cuidar y dar seguridad'), ('Niño enfadado', '«¡nunca me escuchas!»', 'dar salida a la ira\ny atender lo que falta'), ('Voz punitiva', '«lo has hecho mal, no vales»', 'quitarle fuerza'), ('Protector desapegado', '«me da igual, estoy bien»', 'rodearlo con respeto\npara volver a sentir'), ('Adulto sano', '«estoy dolido y puedo\nhablarlo»', 'hacerlo crecer')], [4.6, 5.8, 5.4], [INK, A, G], w=9.2, rh=.68, fs=9.8, hfs=10.6)
if want('fig-interpersonal'):
    pasos('fig-interpersonal.png', [('Conectado', 'idealiza, depende,\nvigila el rechazo', G), ('Amenazado', 'ira, autolesión\no petición de ayuda', Y), ('Solo', 'disociación, ideas\nparanoides, impulsos', A), ('Desesperado', 'riesgo suicida:\nhace falta sostén', INK)], 'De izquierda a derecha, según se percibe menos apoyo; con apoyo se puede volver atrás. Basado en Gunderson; esquema propio', w=9.8, h=2.8, fs=10.4)
# ---------- U7 ----------
if want('fig-herencia'):
    bars('fig-herencia.png', [('Gemelo idéntico', 11.5, A), ('Mellizo', 7.4, Y), ('Hermano', 4.7, P), ('Medio hermano materno', 2.1, G), ('Primo (padres hermanos)', 1.7, MUTE)], 'Razón de riesgo de recibir el diagnóstico (1 = sin familiar afectado)', 'Suecia, 1.851.755 personas (Skoglund et al., 2021). En gemelos el margen de error es enorme: 1,6-83,8 y 1,0-55,3', 14, suf='')
if want('fig-adversidad'):
    bars('fig-adversidad.png', [('Frente a personas sin trastorno,\ncasos y controles', 13.91, A), ('Frente a otros pacientes\npsiquiátricos', 3.15, P), ('Cohortes retrospectivas', 2.59, MUTE), ('Estudios epidemiológicos', 2.56, G)], 'Odds ratio de adversidad en la infancia', 'Porter et al. (2020), 97 estudios. En las cohortes el intervalo incluye el 1 (0,93-7,30): no es concluyente', 17, dec_=2, suf='', h=3.4)
# ---------- U8 ----------
if want('fig-cerebro'):
    fig, ax = canvas(8.4, 4.1, 16.8, 8.2)
    box(ax, 4, 6.5, 6.6, 1.9, 'Corteza prefrontal dorsolateral\nmenos activa', P, 10.4); box(ax, 12.8, 6.5, 6.6, 1.9, 'Cingulado posterior\nmás activo', V, 10.4); box(ax, 8.4, 2.4, 7.6, 2, 'Amígdala izquierda\nmás activa', A, 11.4)
    arr(ax, (4.6, 5.5), (6.8, 3.5), c=P, lw=2.4, ls='--'); txt(ax, 3.7, 4.4, 'freno más débil', 10, P, weight='bold'); ax.plot([10.2, 12.2], [3.5, 5.5], color=MUTE, lw=2)
    note(ax, 'Ante estímulos negativos y frente a controles (Schulze et al., 2016). Diferencias medias de grupo, no un diagnóstico.\n«Freno» es una interpretación', -.06); save(fig, 'fig-cerebro.png')
if want('fig-hallazgos'):
    table('fig-hallazgos.png', ['Hallazgo', 'Qué se ha visto', 'Por qué ir con cuidado'], [('Amígdala', 'más activa ante\nlo negativo', 'ocurre también en el TEPT;\nno se ve con medicación'), ('Volumen cerebral', 'menor en algunas\nregiones', 'los estudios no coinciden'), ('Cortisol', 'basal más bajo en una síntesis;\nproducción continua más alta en otra', 'miden cosas distintas;\nno hay un patrón único'), ('Oxitocina', 'efectos variables', 'pocos estudios, muestras\npequeñas'), ('Genes', '11 regiones, efecto\nmuy repartido', 'predicen poco y se comparten\ncon otros trastornos')], [3.8, 5.4, 6.4], [INK, P, A], w=9.4, rh=.72, fs=9.7, hfs=10.6)
# ---------- U9 ----------
if want('fig-remision'):
    bars('fig-remision.png', [('Remisión de 2 años o más', 93, G), ('Remisión de 4 años o más', 86, T), ('Recuperación: remisión y buen\nfuncionamiento social y laboral', 50, A)], 'Pacientes que la alcanzaron en 10 años (%)', '290 pacientes ingresados al inicio, EE. UU. (Zanarini et al., 2010). Otros estudios dan remisiones menores', 110, dec_=0, h=2.8)
if want('fig-ritmos'):
    table('fig-ritmos.png', ['Suele mejorar antes', 'Suele tardar más'], [('Autolesiones', 'Sensación de vacío y soledad'), ('Intentos de suicidio', 'Ira'), ('Otras conductas impulsivas', 'Dificultad para estar a solas'), ('Exigencias y crisis en la relación', 'Miedo al abandono y dependencia')], [7.4, 7.4], [G, A], w=8.2, rh=.56, fs=10.4, hfs=11.4)
if want('fig-edades'):
    table('fig-edades.png', ['Etapa', 'Qué predomina', 'Qué cuidar'], [('Adolescencia', 'impulsividad, autolesión,\nemociones cambiantes', 'detectar pronto, estudios,\nfamilia'), ('Edad adulta joven', 'crisis, relaciones intensas,\nconsumo', 'tratamiento estructurado,\nempleo, pareja'), ('Edad madura', 'menos impulsividad; más\nproblemas interpersonales', 'soledad, trabajo,\nsalud física'), ('Vejez', 'menos estudiada; quejas\nfísicas, depresión, soledad', 'no pasarlo por alto,\napoyos')], [4, 6, 5.6], [INK, P, G], w=9.4, rh=.74, fs=9.8, hfs=10.8)
# ---------- U10 ----------
if want('fig-distinguir'):
    table('fig-distinguir.png', ['', 'Autolesión sin\nintención suicida', 'Intento de suicidio'], [('Intención', 'no busca morir', 'alguna intención de morir'), ('Función frecuente', 'aliviar la tensión,\ncastigarse', 'escapar de un dolor\nque parece sin salida'), ('Relación entre ambas', 'aumenta el riesgo\nde un intento', 'puede darse en la\nmisma persona'), ('Qué hacer', 'tomarla en serio\ny preguntar por el suicidio', 'atención urgente\ny plan de seguridad')], [4.4, 5.6, 5.6], [INK, P, A], w=9.4, rh=.76, fs=9.9, hfs=10.6)
if want('fig-suicidio'):
    bars('fig-suicidio.png', [('Ideación suicida', 80, P), ('Algún intento de suicidio', 52, Y), ('Muerte por suicidio', 6, A)], 'Personas con TLP, proporción combinada (%)', '35 estudios, 34.832 personas; sobre todo muestras clínicas (Lak et al., 2025). 024: atención a la conducta suicida, 24 horas', 95, dec_=0, h=2.6)
if want('fig-seguridad'):
    pasos('fig-seguridad.png', [('Mis señales\nde alerta', 'qué noto cuando\nempieza', P), ('Lo que puedo\nhacer', 'cosas que me\nayudan a esperar', G), ('Personas y\nlugares', 'que me distraen\ny acompañan', T), ('A quién pido\nayuda', 'nombres y\nteléfonos', V), ('Profesionales', 'mi equipo, 024;\n112 si es urgente', A), ('Entorno\nseguro', 'con ayuda de\nalguien cercano', INK)], 'Basado en los pasos del plan de seguridad de Stanley y Brown. Se escribe con la persona y se revisa', w=10.8, h=2.8, fs=9.6)
# ---------- U11 ----------
if want('fig-comorbilidad'):
    bars('fig-comorbilidad.png', [('Trastornos de ansiedad', 85, P), ('Trastornos del ánimo', 83, V), ('Consumo de sustancias', 78, Y)], 'Personas con TLP que también lo presentan (%)', 'Revisión de Leichsenring et al. (2023), a lo largo de la vida. Una persona puede tener varios', 102, dec_=0, h=2.6)
if want('fig-bipolar'):
    table('fig-bipolar.png', ['', 'TLP', 'Trastorno bipolar', 'TDAH'], [('Cambios de ánimo', 'en horas', 'en días o semanas', 'en horas, con\nfrustración'), ('Qué los dispara', 'sobre todo relaciones', 'a menudo nada claro', 'aburrimiento, exigencia'), ('Sueño y energía', 'mal sueño, con cansancio', 'poca necesidad de dormir\ny mucha energía', 'inquietud habitual'), ('Pista propia', 'miedo al abandono,\nvacío, identidad', 'episodios de manía\no hipomanía', 'inatención desde\nla infancia')], [3.8, 5, 5.2, 4.8], [INK, A, V, T], w=10.2, rh=.74, fs=9.6, hfs=10.6)
if want('fig-tept'):
    table('fig-tept.png', ['', 'TEPT complejo (CIE-11)', 'TLP'], [('Suceso traumático', 'necesario', 'frecuente, no necesario'), ('Reexperimentación', 'necesaria', 'solo si hay también TEPT'), ('Imagen de sí', 'negativa y estable', 'cambiante'), ('Relaciones', 'distancia, desconexión', 'intensas e inestables'), ('Abandono', 'no es lo central', 'esfuerzos por evitarlo'), ('Pueden coincidir', 'sí', 'sí')], [4.6, 5.8, 5.8], [INK, P, A], w=9.2, rh=.56, fs=10, hfs=10.8)
# ---------- U12 ----------
if want('fig-evaluacion'):
    pasos('fig-evaluacion.png', [('Motivo y\nseguridad', '¿qué pasa hoy?\n¿hay riesgo?', A), ('Historia', 'línea del tiempo\nde su vida', P), ('Entrevista', 'semiestructurada,\ncriterio a criterio', P), ('Lo que\nacompaña', 'comorbilidad,\nconsumo, salud', V), ('Vida diaria', 'trabajo, apoyos,\nfortalezas', G), ('Devolución', 'explicar y\nplanear juntos', INK)], ESQ, w=10.8, h=2.8, fs=9.8)
if want('fig-instrumentos'):
    table('fig-instrumentos.png', ['Para qué', 'Instrumento', 'Formato', 'Dato útil'], [('Cribar', 'MSI-BPD', 'autoinforme,\n10 ítems', 'corte 7: sensibilidad 0,81,\nespecificidad 0,85'), ('Diagnosticar', 'SCID-5-PD, IPDE,\nDIB-R', 'entrevista\nsemiestructurada', 'DIB-R en español:\ncorte 6 o más'), ('Medir gravedad\ny cambio', 'BSL-23', 'autoinforme,\n23 ítems', 'versión española,\nalfa 0,95'), ('Medir gravedad\ny cambio', 'ZAN-BPD', 'entrevista,\n9 criterios', 'última semana;\nde 0 a 36'), ('Dimensiones', 'PID-5, LPFS', 'según versión', 'rasgos y nivel de\nfuncionamiento')], [3.8, 4.4, 4.4, 5.8], [INK, P, V, G], w=10.2, rh=.74, fs=9.5, hfs=10.6)
if want('fig-cribado'):
    fig, ax = canvas(8.8, 4, 17.6, 8)
    box(ax, 8.8, 7.1, 6.4, 1.1, '1.000 personas en consulta', INK, 11); box(ax, 4.4, 4.9, 5.6, 1.2, '120 con TLP', A, 11); box(ax, 13.2, 4.9, 5.6, 1.2, '880 sin TLP', P, 11); box(ax, 4.4, 2.6, 5.6, 1.2, '97 dan positivo', A, 11); box(ax, 13.2, 2.6, 5.6, 1.2, '132 dan positivo', P, 11)
    for a, b in [((7, 6.5), (5, 5.6)), ((10.6, 6.5), (12.6, 5.6)), ((4.4, 4.2), (4.4, 3.3)), ((13.2, 4.2), (13.2, 3.3))]: arr(ax, a, b, lw=2)
    txt(ax, 8.8, 1, 'De 229 positivos, 97 tienen TLP: el 42 %', 12, INK, weight='bold'); note(ax, 'Cálculo ilustrativo con prevalencia del 12 % y los valores del MSI-BPD (sensibilidad 0,81; especificidad 0,85)', -.03); save(fig, 'fig-cribado.png')
# ---------- U13 ----------
if want('fig-eficacia'):
    forest('fig-eficacia.png', [('Terapia frente a control', .32, .14, .51, P), ('Terapia añadida al\ntratamiento habitual', .40, .15, .65, T), ('TDC', .34, .15, .53, G), ('Terapias psicodinámicas', .41, .12, .69, V), ('Seguimiento', .45, .15, .75, MUTE)], 'g de Hedges e IC 95 % (a la derecha de 0, mejor que el control)', 'Resultados relevantes para el TLP (Cristea et al., 2017). Efectos inflados por sesgos, según sus autores', -.15, 1.2)
if want('fig-jerarquia'):
    fig, ax = canvas(8.4, 4.4, 16.8, 8.8)
    for i, (t, w, c) in enumerate([('1 · Conductas que amenazan la vida', 15.6, A), ('2 · Conductas que interfieren en la terapia', 13.6, Y), ('3 · Conductas que dañan la calidad de vida', 11.6, P), ('4 · Aumentar las habilidades', 9.6, G)]): box(ax, 8.4, 7.7 - i * 1.95, w, 1.5, t, c, 11, tc=INK if c == Y else 'white')
    note(ax, 'Orden de prioridades en la primera fase de la TDC (Linehan, 1993). Esquema propio', -.01); save(fig, 'fig-jerarquia.png')
if want('fig-habilidades'):
    table('fig-habilidades.png', ['Módulo', 'Pregunta que responde', 'Ejemplo de habilidad', 'Énfasis'], [('Atención plena\n(mindfulness)', '¿qué está pasando\nahora?', 'observar y describir\nsin juzgar', 'aceptación'), ('Tolerancia\nal malestar', '¿cómo paso este rato\nsin empeorarlo?', 'parar, distraerse,\ncalmar los sentidos', 'aceptación'), ('Regulación\nemocional', '¿cómo cambio\nlo que siento?', 'comprobar los hechos,\nacción opuesta', 'cambio'), ('Eficacia\ninterpersonal', '¿cómo pido o digo que no\nsin perderme?', 'pedir con claridad\ny negociar', 'cambio')], [4, 5.2, 5, 3.4], [INK, P, G, V], w=10.2, rh=.76, fs=9.7, hfs=10.6)
# ---------- U14 ----------
if want('fig-arntz'):
    forest('fig-arntz.png', [('Los dos formatos juntos', .73, .29, 1.18, P), ('Individual y grupal', 1.14, .57, 1.71, G), ('Sobre todo grupal', .30, -.29, .89, MUTE)], 'd de Cohen e IC 95 % frente al tratamiento habitual', '495 personas en cinco países (Arntz et al., 2022). El formato sobre todo grupal no difirió del tratamiento habitual', -.5, 2.8)
if want('fig-terapias'):
    table('fig-terapias.png', ['Terapia', 'Idea central', 'Qué hace en la sesión', 'Origen'], [('TDC', 'desregulación emocional', 'habilidades, validación,\nanálisis en cadena', 'conductual y\ndialéctico'), ('Mentalización\n(TBM)', 'se pierde la capacidad\nde entender mentes', 'curiosidad, parar y\nrebobinar', 'apego y\npsicodinámico'), ('Focalizada en la\ntransferencia (TFP)', 'imágenes partidas de sí\ny de los demás', 'mirar la relación con\nel terapeuta', 'relaciones\nobjetales'), ('Terapia de\nesquemas', 'necesidades básicas\nsin cubrir', 'trabajo con modos,\nimaginación, sillas', 'cognitivo e\nintegrador'), ('Manejo psiquiátrico\ngeneral (GPM)', 'hipersensibilidad\ninterpersonal', 'psicoeducación y\nmetas de vida', 'generalista')], [4.6, 5.2, 5.2, 3.8], [INK, P, G, V], w=10.4, rh=.78, fs=9.6, hfs=10.6)
# ---------- U15 ----------
if want('fig-lamotrigina'):
    bars('fig-lamotrigina.png', [('Lamotrigina', 11.3, P), ('Placebo', 11.5, MUTE)], 'Puntuación media en la escala ZAN-BPD al año (0-36; más es peor)', '276 personas (Crawford et al., 2018). Diferencia ajustada 0,1 (−1,8 a 2,0): sin efecto', 36, suf='', h=2)
if want('fig-crisis'):
    pasos('fig-crisis.png', [('Calma', 'voz tranquila,\nritmo lento', T), ('Seguridad', 'preguntar por el\nriesgo de suicidio', A), ('Validar', '«tiene sentido\nque estés así»', G), ('Entender', '¿qué ha pasado\nhoy?', P), ('Un paso\npequeño', 'algo posible en las\npróximas horas', V), ('Contacto', 'cita en pocos días,\nplan escrito', INK)], ESQ + '. Peligro inmediato: 112. Conducta suicida: 024', w=10.8, h=2.8, fs=9.8)
# ---------- U16 ----------
if want('fig-validar'):
    table('fig-validar.png', ['Situación', 'Invalida', 'Valida y pone límite'], [('Llora porque\nhan anulado un plan', '«no es para tanto»', '«te hacía ilusión y duele.\n¿Te acompaño un rato?»'), ('Grita durante\nuna discusión', '«estás fuera de ti»', '«veo que estás muy enfadado.\nSeguimos cuando no gritemos»'), ('Pide dinero\notra vez', '«siempre igual»', '«sé que estás agobiada. No voy\na prestarte; miremos opciones»'), ('Dice que nadie\nle quiere', '«¡con todo lo que hacemos!»', '«te sientes muy solo ahora.\nEstoy aquí»')], [4.2, 4.8, 6.8], [INK, A, G], w=9.8, rh=.78, fs=9.8, hfs=10.8)
if want('fig-recuperacion'):
    fig, ax = canvas(8.4, 4.8, 16.8, 9.6)
    for (x, y, t, c) in [(3, 7.9, 'Trabajo\no estudios', P), (13.8, 7.9, 'Relaciones\nestables', G), (2.6, 4.8, 'Identidad\ny metas', V), (14.2, 4.8, 'Salud\nfísica', T), (3, 1.7, 'Menos síntomas\ny crisis', A), (13.8, 1.7, 'Sentido y\npertenencia', Y)]: ax.plot([8.4, x], [4.8, y], color=MUTE, lw=2, zorder=0); box(ax, x, y, 4.6, 1.6, t, c, 10.6, tc=INK if c == Y else 'white')
    ax.add_patch(Circle((8.4, 4.8), 1.85, color=INK)); txt(ax, 8.4, 4.8, 'Una vida\npropia', 12.4, 'white', weight='bold'); ax.set_aspect('equal'); note(ax, ESQ, -.01); save(fig, 'fig-recuperacion.png')
