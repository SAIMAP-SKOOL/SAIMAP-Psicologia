"""Figuras propias del temario de Valoración e Intervención en Psicología Infantil. python3 tools/figuras.py → img/*"""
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
    fig.tight_layout(); fig.savefig(f'{OUT}/{name}', dpi=200); plt.close(fig); print('ok', name)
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
SIM = 'Datos simulados con fin didáctico'
FIC = 'Ejemplo ficticio'


def txt(ax, x, y, t, fs=9, c=INK, ha='center', va='center', w='normal', st='normal'):
    ax.text(x, y, t, fontsize=fs, color=c, ha=ha, va=va, weight=w, style=st, linespacing=1.3)
def soft(ax, x, y, w, h, t, c, fs=9, bold=False):
    box(ax, x, y, w, h, t, 'white', fs, INK, bold, c)
def cell(ax, x, y, w, h, t, fc='white', fs=10, tc=INK, bold=False):
    ax.add_patch(Rectangle((x, y), w, h, fc=fc, ec=MUTE, lw=1)); ax.text(x + w / 2, y + h / 2, t, ha='center', va='center', fontsize=fs, color=tc, weight='bold' if bold else 'normal', linespacing=1.3)


ESQ = 'Esquema ilustrativo, no datos'
def pie(fig, t=ESQ): fig.text(.015, .008, t, fontsize=7.4, color=MUTE)
def fin(fig, name, t=ESQ):
    fig.tight_layout(rect=(0, .035, 1, 1)); pie(fig, t); fig.savefig(f'{OUT}/{name}.png', dpi=200); plt.close(fig); print('ok', name)
def tcol(c): return INK if c == Y else 'white'
def plano(xl, yl, w=6, h=5.2):
    fig, ax = plt.subplots(figsize=(w, h)); ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.set_xticks([]); ax.set_yticks([]); clean(ax)
    ax.set_xlabel(xl, fontsize=10); ax.set_ylabel(yl, fontsize=10); return fig, ax
def coma(v, n=2): return f'{v:.{n}f}'.replace('.', ',').replace('-', '−')

DAT = lambda s: 'Datos: ' + s
def barh(names, vals, cols, xlabel, fname, src, w=6.6, h=3.8, fmt=pct, xmax=None, title=None):
    fig, ax = plt.subplots(figsize=(w, h)); y = np.arange(len(names))[::-1]
    ax.barh(y, vals, color=cols, height=.62); ax.set_yticks(y); ax.set_yticklabels(names, fontsize=9.5)
    for yi, v in zip(y, vals): ax.text(v + (xmax or max(vals)) * .015, yi, fmt(v), va='center', fontsize=9.5, color=INK)
    ax.set_xlim(0, (xmax or max(vals)) * 1.15); ax.set_xlabel(xlabel); clean(ax)
    if title: ax.set_title(title)
    fin(fig, fname, src)

# ---------------- U1-U2
if want('cinco-preguntas'):
    fig, ax = canvas(6.4, 5.2, 12, 10)
    txt(ax, 6, 9.5, 'Una conducta llama la atención…', 11, INK, w='bold')
    F = [('¿Es esperable a esta edad y etapa?', P), ('¿Con qué frecuencia e intensidad?', T), ('¿Desde cuándo dura?', G), ('¿Causa malestar o deterioro?', Y), ('¿Qué dicen el contexto y la cultura?', V)]
    for i, (t, c) in enumerate(F):
        w = 11 - i * 1.25; y = 8.2 - i * 1.45; box(ax, 6, y, w, 1.05, t, c, 10, tcol(c))
    arr(ax, (6, 1.15), (6, .55)); txt(ax, 6, .25, '… problema que merece evaluación', 10.5, A, w='bold')
    fin(fig, 'cinco-preguntas')

if want('linea-clasificaciones'):
    fig, ax = canvas(9.8, 4.4, 21, 9)
    L = [('1965', 'Anna Freud:\nlíneas de desarrollo', P), ('1966', 'GAP: primera\nclasificación infantil', P), ('1980', 'DSM-III:\nmultiaxial', A), ('1988', 'CFTMEA\n(Francia)', P), ('2013', 'DSM-5:\nsin ejes', A), ('2016', 'DC:0-5:\n0 a 5 años', G), ('2017', 'HiTOP:\ndimensiones', V), ('2022', 'CIE-11 en vigor\ny DSM-5-TR', A)]
    ax.plot([.5, 20.5], [4.5, 4.5], color=MUTE, lw=3, zorder=0)
    for i, (a, t, c) in enumerate(L):
        x = 1.8 + i * 2.5; u = 1 if i % 2 == 0 else -1
        ax.plot([x, x], [4.5, 4.5 + u * 1.5], color=c, lw=1.4); ax.add_patch(Circle((x, 4.5), .2, fc=c, ec='white', zorder=3))
        txt(ax, x, 4.5 + u * 1.95, a, 11, c, w='bold'); txt(ax, x, 4.5 + u * 2.95, t, 8.8)
    fin(fig, 'linea-clasificaciones', 'Cronología; las distancias entre hitos no están a escala')

if want('bandas-achenbach'):
    fig, ax = canvas(9.4, 4.4, 19, 9)
    box(ax, 3.6, 7.9, 6.4, 1.1, 'Banda internalizante', P, 12); box(ax, 15.4, 7.9, 6.4, 1.1, 'Banda externalizante', A, 12)
    for i, t in enumerate(['Ansiedad-depresión', 'Retraimiento-depresión', 'Quejas somáticas']): soft(ax, 3.6, 6.2 - i * 1.6, 6, 1.2, t, P, 10)
    for i, t in enumerate(['Conducta de romper normas', 'Conducta agresiva']): soft(ax, 15.4, 6.2 - i * 1.6, 6, 1.2, t, A, 10)
    box(ax, 9.5, 7.9, 4.2, 1.1, 'Sin banda', MUTE, 11)
    for i, t in enumerate(['Problemas sociales', 'Problemas de\npensamiento', 'Problemas de atención']): soft(ax, 9.5, 6.2 - i * 1.6, 4.2, 1.2, t, MUTE, 9.5)
    txt(ax, 9.5, .7, 'Se dirige hacia dentro (malestar propio)  ←                →  se dirige hacia fuera (conflicto con otros)', 9, MUTE, st='italic')
    fin(fig, 'bandas-achenbach', 'Esquema de los síndromes del sistema de Achenbach; no son datos')

if want('acuerdo-informantes'):
    fig, ax = plt.subplots(figsize=(5.6, 3.8)); n = ['Global', 'Problemas\ninternalizantes', 'Problemas\nexternalizantes']; v = [.28, .25, .30]
    ax.bar(n, v, color=[P, T, A], width=.55); ax.set_ylim(0, .5); ax.set_ylabel('Correlación media entre informantes')
    for i, x in enumerate(v): ax.text(i, x + .012, coma(x), ha='center', fontsize=11, color=INK, weight='bold')
    ax.axhline(1, color=MUTE); clean(ax); ax.set_yticks([0, .1, .2, .3, .4, .5]); ax.set_yticklabels([coma(x, 1) for x in [0, .1, .2, .3, .4, .5]])
    fin(fig, 'acuerdo-informantes', DAT('De Los Reyes et al. (2015), 341 estudios'))

if want('prevalencia-barican'):
    barh(['Cualquier trastorno', 'Ansiedad', 'TDAH', 'Negativista desafiante', 'Consumo de sustancias', 'Trastorno de conducta', 'Depresión'],
         [12.7, 5.2, 3.7, 3.3, 2.3, 1.3, 1.3], [INK, P, A, Y, V, G, T], 'Prevalencia en menores de 4 a 18 años (%)', 'prevalencia-barican', DAT('Barican et al. (2022), países de renta alta, 61.545 menores'))

if want('edad-inicio'):
    fig, ax = plt.subplots(figsize=(8.4, 4.2)); G_ = ['Neurodesarrollo', 'Ansiedad y miedo', 'Alimentación', 'Psicosis', 'Cualquier trastorno']
    D = [[61.5, 83.2, 95.8], [38.1, 51.8, 73.3], [15.8, 48.1, 82.4], [3.0, 12.3, 47.8], [34.6, 48.4, 62.5]]
    x = np.arange(len(G_)); w = .26
    for j, (lab, c) in enumerate(zip(['Antes de los 14', 'Antes de los 18', 'Antes de los 25'], [P, Y, A])):
        vals = [d[j] for d in D]; ax.bar(x + (j - 1) * w, vals, w, color=c, label=lab)
        for xi, v in zip(x, vals): ax.text(xi + (j - 1) * w, v + 1.2, coma(v, 1).replace(',0', ''), ha='center', fontsize=7.6)
    ax.set_xticks(x); ax.set_xticklabels(G_); ax.set_ylim(0, 108); ax.set_ylabel('% de casos que ya han empezado'); ax.legend(frameon=False, ncol=3, fontsize=9, loc='upper right'); clean(ax)
    fin(fig, 'edad-inicio', DAT('Solmi et al. (2022), 192 estudios, 708.561 personas'))

# ---------------- U3-U4
if want('modelo-transdiagnostico'):
    fig, ax = canvas(8.6, 5.4, 17, 10.6)
    box(ax, 8.5, 8.7, 6.6, 1.5, 'Sobrevaloración del peso, la figura\ny su control', A, 11)
    box(ax, 8.5, 5.6, 5.2, 1.2, 'Restricción estricta', P, 11); box(ax, 4.2, 3, 4.6, 1.2, 'Atracones', V, 11); box(ax, 12.8, 3, 4.8, 1.2, 'Vómitos, laxantes,\nejercicio para compensar', T, 9.5)
    arr(ax, (8.5, 7.9), (8.5, 6.25)); arr(ax, (7.2, 5), (4.8, 3.65)); arr(ax, (6.5, 3), (10.3, 3)); arr(ax, (12, 3.65), (9.6, 5)); arr(ax, (4.6, 3.65), (7.5, 8), MUTE, '--', rad=-.3)
    for (x, y, t) in [(1.9, 8.7, 'Perfeccionismo\nclínico'), (15.1, 8.7, 'Baja autoestima\nnuclear'), (1.9, .9, 'Intolerancia\nemocional'), (15.1, .9, 'Dificultades\ninterpersonales')]:
        soft(ax, x, y, 3.4, 1.4, t, Y, 9.5)
    txt(ax, 8.5, .6, 'En amarillo, los cuatro mantenedores que la versión ampliada añade al núcleo', 8.5, MUTE, st='italic')
    fin(fig, 'modelo-transdiagnostico', 'Esquema basado en el modelo transdiagnóstico de Fairburn et al. (2003); no son datos')

if want('fbt-fases'):
    fig, ax = canvas(8.6, 4.2, 18, 8.4)
    for i, (t, d, c) in enumerate([('Fase 1', 'Los padres se encargan\nde las comidas', P), ('Fase 2', 'El control vuelve poco a poco\nal adolescente', T), ('Fase 3', 'Adolescencia sin\nel trastorno', G)]):
        x = 3 + i * 6; box(ax, x, 7.2, 5.2, 1, t, c, 12); txt(ax, x, 5.7, d, 10)
        if i < 2: arr(ax, (x + 2.7, 7.2), (x + 3.3, 7.2))
    ax.add_patch(plt.Polygon([(.4, 2.2), (17.6, 2.2), (.4, 4)], fc=P, alpha=.85)); ax.add_patch(plt.Polygon([(.4, 2.2), (17.6, 2.2), (17.6, 4)], fc=Y, alpha=.85))
    txt(ax, 3, 2.75, 'Deciden los padres', 10, 'white', w='bold'); txt(ax, 15, 3.4, 'Decide el adolescente', 10, INK, w='bold')
    txt(ax, 9, 1.2, '¿Quién decide qué y cuánto se come?', 10, MUTE, st='italic')
    fin(fig, 'fbt-fases')

if want('fbt-bulimia'):
    fig, ax = plt.subplots(figsize=(6.2, 3.9)); t = ['Al terminar', 'A los 6 meses', 'A los 12 meses']; x = np.arange(3)
    for j, (lab, v, c) in enumerate([('Tratamiento basado en la familia', [39, 44, 49], P), ('TCC para adolescentes', [20, 25, 32], Y)]):
        ax.bar(x + (j - .5) * .36, v, .36, color=c, label=lab)
        for xi, vv in zip(x, v): ax.text(xi + (j - .5) * .36, vv + 1, f'{vv} %', ha='center', fontsize=9)
    ax.text(2, 56, 'diferencia no\nsignificativa', ha='center', fontsize=8.5, color=MUTE, style='italic')
    ax.set_xticks(x); ax.set_xticklabels(t); ax.set_ylim(0, 65); ax.set_ylabel('Sin atracones ni purgas (%)'); ax.legend(frameon=False, fontsize=8.5, loc='upper left'); clean(ax)
    fin(fig, 'fbt-bulimia', DAT('Le Grange et al. (2015), adolescentes con bulimia nerviosa'))

if want('por-que-no-come'):
    fig, ax = canvas(9.6, 5.4, 19.2, 10.8)
    box(ax, 9.6, 10, 9.4, 1, 'Come poco, evita o come cosas raras', INK, 11)
    box(ax, 3.4, 7.8, 6, 1.3, '¿Miedo a engordar o alteración\nde la imagen corporal?', P, 9.5); box(ax, 3.4, 5.3, 4.6, 1, 'Anorexia nerviosa', P, 10.5)
    box(ax, 12.2, 7.8, 8.6, 1.3, 'No: ¿texturas, poco interés o miedo\na atragantarse o vomitar?', G, 9.5); box(ax, 12.2, 5.3, 8, 1, 'Evitación o restricción de la ingesta', G, 10.5)
    for i, t in enumerate(['sensorial', 'poco interés', 'miedo a las\nconsecuencias']): soft(ax, 9.4 + i * 2.8, 3.7, 2.6, 1.3, t, G, 9)
    soft(ax, 3.4, 2.9, 5.4, 1.2, 'Come lo que no es comida\n→ pica', V, 9.5); soft(ax, 3.4, 1.4, 5.4, 1.2, 'Regurgita y vuelve a masticar\n→ rumiación', V, 9.5)
    arr(ax, (7, 9.5), (4.4, 8.5)); arr(ax, (12, 9.5), (12.2, 8.5)); arr(ax, (3.4, 7.1), (3.4, 5.85)); arr(ax, (12.2, 7.1), (12.2, 5.85))
    box(ax, 15.5, 1.4, 6.6, 1.1, 'Siempre: descartar una causa médica', A, 10)
    fin(fig, 'por-que-no-come')

# ---------------- U5-U6
if want('enuresis-causas'):
    fig, ax = canvas(6, 5.4, 12, 10.8)
    for (x, y, c, t) in [(4.6, 6.7, P, 'Mucha orina\npor la noche'), (7.4, 6.7, T, 'Vejiga hiperactiva\no pequeña'), (6, 4.3, V, 'Le cuesta\ndespertar')]:
        ax.add_patch(Circle((x, y), 2.6, fc=c, alpha=.45, ec='white', lw=2))
    txt(ax, 3.2, 7.7, 'Mucha orina\npor la noche', 10, INK, w='bold'); txt(ax, 8.8, 7.7, 'Vejiga hiperactiva\no pequeña', 10, INK, w='bold'); txt(ax, 6, 2.6, 'Le cuesta despertar\ncon la vejiga llena', 10, INK, w='bold')
    txt(ax, 6, 5.9, 'Cama\nmojada', 11, A, w='bold')
    fin(fig, 'enuresis-causas')

if want('enuresis-decision'):
    fig, ax = canvas(9.6, 5.2, 19.2, 10.4)
    box(ax, 9.6, 9.6, 9, 1, 'Moja la cama con 6 años o más', INK, 11)
    box(ax, 4.2, 7.6, 7, 1.3, '¿Estreñimiento o escapes de día?\nTratarlos primero', A, 9.5); box(ax, 14, 7.6, 7.6, 1.3, 'Enuresis monosintomática', P, 10.5)
    box(ax, 14, 5.6, 7.6, 1.2, 'Medidas básicas: beber de día, orinar\nantes de dormir, premiar conductas', T, 9.2)
    box(ax, 10.6, 3.4, 5.6, 1.4, 'Alarma\n(familia motivada)', G, 10.5); box(ax, 17, 3.4, 4, 1.4, 'Desmopresina\n(resultado rápido)', V, 9.5)
    box(ax, 10.6, 1.1, 8.2, 1.3, 'Revisar a las 4 semanas; seguir hasta\n14 noches secas seguidas', Y, 9.5, INK)
    arr(ax, (7, 9.1), (5, 8.3)); arr(ax, (12, 9.1), (13.5, 8.3)); arr(ax, (7.7, 7.6), (10.2, 7.6), MUTE, '--'); arr(ax, (14, 6.95), (14, 6.2)); arr(ax, (13, 5), (11, 4.1)); arr(ax, (15, 5), (16.6, 4.1)); arr(ax, (10.6, 2.7), (10.6, 1.8))
    fin(fig, 'enuresis-decision', 'Esquema simplificado a partir de NICE CG111 y Nevéus et al. (2020); no sustituye a la guía')

if want('circulo-retencion'):
    fig, ax = canvas(6.4, 5.8, 12, 11)
    S = ['Defecar\nduele', 'Aguanta\nlas ganas', 'Heces duras;\nrecto dilatado', 'Nota menos\nlas ganas', 'Escapes por\nrebosamiento', 'Vergüenza,\nregaños']
    C_ = [A, Y, V, T, P, G]; ang = np.linspace(90, 90 - 360, 7)[:-1]
    pts = [(6 + 3.9 * np.cos(np.radians(a)), 5.4 + 3.9 * np.sin(np.radians(a))) for a in ang]
    for (x, y), t, c in zip(pts, S, C_): box(ax, x, y, 3.2, 1.45, t, c, 9.5, tcol(c))
    for i in range(6):
        a, b = pts[i], pts[(i + 1) % 6]; arr(ax, (a[0] + (b[0] - a[0]) * .3, a[1] + (b[1] - a[1]) * .3), (a[0] + (b[0] - a[0]) * .7, a[1] + (b[1] - a[1]) * .7), MUTE, rad=-.15)
    txt(ax, 6, 5.4, 'Círculo de\nla retención', 11, INK, w='bold')
    fin(fig, 'circulo-retencion')

if want('criterios-eliminacion'):
    fig, ax = canvas(7.6, 4.4, 15, 8.6)
    for x, t, c, r in [(3.9, 'Enuresis', P, ['desde los 5 años', '2 veces por semana', 'durante 3 meses seguidos', '(o malestar o deterioro\nsignificativos)']), (11.1, 'Encopresis', A, ['desde los 4 años', '1 vez al mes', 'durante 3 meses', 'no se debe a una sustancia\nni a una enfermedad'])]:
        box(ax, x, 7.6, 6.4, 1.1, t, c, 13)
        for i, s in enumerate(r): soft(ax, x, 6 - i * 1.55, 6.4, 1.25, s, c, 10)
    fin(fig, 'criterios-eliminacion', 'Esquema de criterios del DSM-5-TR; edad cronológica o del desarrollo equivalente')

# ---------------- U7-U8
if want('via-dual'):
    fig, ax = canvas(8.6, 4.4, 17, 8.8)
    box(ax, 2.4, 4.4, 3.6, 1.6, 'TDAH', INK, 13)
    box(ax, 7.6, 6.7, 5.4, 1.5, 'Déficit de control\ninhibitorio', P, 10.5); box(ax, 13.6, 6.7, 5.4, 1.5, 'Fallos en las funciones\nejecutivas', P, 10)
    box(ax, 7.6, 2.1, 5.4, 1.5, 'Aversión a la demora', A, 10.5); box(ax, 13.6, 2.1, 5.4, 1.5, 'Prefiere la recompensa\ninmediata', A, 10)
    arr(ax, (4.2, 4.9), (4.9, 6.3)); arr(ax, (4.2, 3.9), (4.9, 2.5)); arr(ax, (10.3, 6.7), (10.9, 6.7)); arr(ax, (10.3, 2.1), (10.9, 2.1))
    txt(ax, 10.6, 4.4, 'Vía ejecutiva (arriba) y vía motivacional (abajo):\npueden darse juntas o por separado', 9, MUTE, st='italic')
    fin(fig, 'via-dual', 'Esquema basado en Sonuga-Barke (2003); no son datos')

if want('tdah-curso'):
    barh(['Fluctúa entre remisión\ny recaída', 'Persiste de forma estable', 'Recuperación mantenida', 'Otros patrones'], [63.8, 10.8, 9.1, 16.3], [P, A, G, MUTE],
         'Porcentaje de participantes del estudio MTA', 'tdah-curso', DAT('Sibley et al. (2022), estudio MTA, seguimiento hasta unos 25 años'), xmax=70)

if want('coercion'):
    fig, ax = canvas(8, 5.6, 16, 10)
    S = [('El adulto da\nuna orden', P), ('El niño protesta\ny sube el tono', A), ('El adulto cede\no retira la orden', Y), ('La protesta cesa', G)]
    pts = [(8, 8.6), (13.6, 5), (8, 1.4), (2.4, 5)]
    for (x, y), (t, c) in zip(pts, S): box(ax, x, y, 3.8, 1.5, t, c, 10, tcol(c))
    for i in range(4):
        a, b = pts[i], pts[(i + 1) % 4]; arr(ax, (a[0] + (b[0] - a[0]) * .35, a[1] + (b[1] - a[1]) * .35), (a[0] + (b[0] - a[0]) * .65, a[1] + (b[1] - a[1]) * .65), MUTE, rad=-.2)
    txt(ax, 8, 5.6, 'El niño aprende:\nescalar funciona', 9.5, A, w='bold'); txt(ax, 8, 4.2, 'El adulto aprende:\nceder alivia', 9.5, G, w='bold')
    fin(fig, 'coercion', 'Esquema basado en el modelo de coerción de Patterson; no son datos')

if want('conductual-tdah'):
    fig, ax = plt.subplots(figsize=(6.2, 3.8)); n = ['Crianza positiva', 'Problemas de conducta', 'Síntomas nucleares\n(evaluadores ciegos)']; v = [.63, .31, .03]
    b = ax.bar(n, v, color=[G, P, 'white'], edgecolor=[G, P, MUTE], width=.55); b[2].set_hatch('//')
    for i, x in enumerate(v[:2]): ax.text(i, x + .02, coma(x), ha='center', fontsize=11, weight='bold')
    ax.text(2, .08, 'sin efecto\nclaro', ha='center', fontsize=9, color=MUTE, style='italic'); ax.set_ylim(0, .8); ax.set_ylabel('Tamaño del efecto'); clean(ax)
    ax.set_yticks([0, .2, .4, .6, .8]); ax.set_yticklabels([coma(x, 1) for x in [0, .2, .4, .6, .8]])
    fin(fig, 'conductual-tdah', DAT('Daley et al. (2014) y Sonuga-Barke et al. (2013); la tercera barra es ilustrativa'))

# ---------------- U9-U10
if want('miedos-edad'):
    fig, ax = canvas(9.8, 3.8, 21, 7.6)
    L = [('0–6 meses', 'Ruidos fuertes,\npérdida de apoyo', P), ('Desde 8 meses', 'Extraños y\nseparación', P), ('2–4 años', 'Animales y\noscuridad', T), ('4–6 años', 'Seres imaginarios,\ntormentas', T), ('6–12 años', 'Daño físico,\nescuela', G), ('Adolescencia', 'Evaluación social,\naspecto, futuro', V)]
    ax.plot([.5, 20.5], [3.8, 3.8], color=MUTE, lw=3, zorder=0)
    for i, (a, t, c) in enumerate(L):
        x = 1.9 + i * 3.45; u = 1 if i % 2 == 0 else -1
        ax.plot([x, x], [3.8, 3.8 + u * 1.2], color=c, lw=1.4); ax.add_patch(Circle((x, 3.8), .2, fc=c, ec='white', zorder=3))
        txt(ax, x, 3.8 + u * 1.65, a, 10.5, c, w='bold'); txt(ax, x, 3.8 + u * 2.65, t, 9)
    fin(fig, 'miedos-edad', 'Esquema; edades orientativas, con mucha variación entre niños')

if want('evitacion'):
    fig, ax = plt.subplots(figsize=(6.6, 3.8)); t = np.linspace(0, 10, 300)
    up = lambda t0, h, d: h * np.exp(-((t - t0) ** 2) / .6) * (t < t0) + h * np.exp(-(t - t0) / d) * (t >= t0)
    av = 8 * (1 - np.exp(-t / .6)) * (t < 2) + (8 * np.exp(-(t - 2) * 6)) * (t >= 2)
    ax.plot(t, av, color=A, lw=2.4, label='Huye: alivio inmediato, el miedo vuelve igual')
    ex = sum(up(t0, h, 1) for t0, h in [(1.2, 8), (4.5, 6), (7.8, 4)])
    ax.plot(t, np.minimum(ex, 8.5), color=G, lw=2.4, label='Se expone: la ansiedad baja sola y cada vez sube menos')
    ax.set_ylim(0, 10.5); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Tiempo (ensayos sucesivos)'); ax.set_ylabel('Ansiedad'); ax.legend(frameon=False, fontsize=8.5, loc='upper right'); clean(ax)
    fin(fig, 'evitacion')

if want('escalera-exposicion'):
    fig, ax = canvas(7.6, 5.4, 15, 10.6)
    S = [('Ver fotos de perros', 2), ('Ver un vídeo de perros', 3), ('Mirar un perro a lo lejos', 4), ('Pasar por la acera de enfrente', 5), ('Estar en la misma habitación', 6), ('Ver cómo otro lo acaricia', 7), ('Tocarle el lomo con guante', 8), ('Acariciar a un perro tranquilo', 9)]
    cm = plt.get_cmap('RdYlGn_r')
    for i, (s, v) in enumerate(S):
        x = .6 + i * 1.25; y = .6 + i * 1.15; ax.add_patch(Rectangle((x, y), 7.4, 1, fc=cm(v / 10), ec='white'))
        txt(ax, x + .2, y + .5, f'{v}  {s}', 9.2, INK, ha='left')
    txt(ax, 3.6, 10, 'Escalera de Leo (9 años): miedo a los perros', 11, INK, w='bold'); txt(ax, 12.8, 1.2, 'Número = termómetro\ndel miedo (0–10)', 9, MUTE, st='italic')
    fin(fig, 'escalera-exposicion', FIC)

# ---------------- U11-U12
if want('tads-respuesta'):
    fig, ax = plt.subplots(figsize=(6.4, 3.9)); n = ['Fluoxetina\n+ TCC', 'Fluoxetina', 'TCC', 'Placebo']; v = [71.0, 60.6, 43.2, 34.8]; lo = [62, 51, 34, 26]; hi = [80, 70, 52, 44]
    ax.bar(n, v, color=[P, T, G, MUTE], width=.55); ax.errorbar(range(4), v, yerr=[np.subtract(v, lo), np.subtract(hi, v)], fmt='none', ecolor=INK, capsize=5)
    for i, x in enumerate(v): ax.text(i + .3, x + 1, coma(x, 1) + ' %', fontsize=9.5)
    ax.set_ylim(0, 90); ax.set_ylabel('Respondieron a las 12 semanas (%)'); clean(ax)
    fin(fig, 'tads-respuesta', DAT('March et al. (2004), estudio TADS, 439 adolescentes; barras = IC del 95 %'))

if want('suicidio-edad-espana'):
    fig, ax = plt.subplots(figsize=(6.2, 3.9)); n = ['10–14 años', '15–19 años', '20–24 años', '25–29 años']; v = [12, 78, 120, 134]
    ax.bar(n, v, color=[T, P, P, P], width=.55)
    for i, x in enumerate(v): ax.text(i, x + 2.5, str(x), ha='center', fontsize=11, weight='bold')
    ax.set_ylim(0, 160); ax.set_ylabel('Muertes por suicidio en 2024'); clean(ax)
    ax.text(.03, .97, 'Si necesitas ayuda: 024\n(gratuito, 24 horas)', transform=ax.transAxes, ha='left', va='top', fontsize=9.5, color=A, weight='bold')
    fin(fig, 'suicidio-edad-espana', DAT('INE, defunciones según la causa de muerte, 2024 (datos definitivos)'))

if want('ideacion-accion'):
    fig, ax = canvas(8.6, 4.4, 17, 8.8)
    box(ax, 2.8, 6.6, 4.8, 1.4, 'Pertenencia\nfrustrada', P, 10.5); box(ax, 2.8, 3.6, 4.8, 1.4, 'Sentirse una\ncarga', P, 10.5)
    box(ax, 8.4, 5.1, 3.6, 1.4, 'Deseo de\nmorir', V, 10.5); box(ax, 8.4, 1.4, 3.6, 1.4, 'Capacidad\nadquirida', Y, 10, INK)
    box(ax, 14.2, 3.3, 4.6, 1.8, 'Riesgo de\nintento', A, 11)
    arr(ax, (5.2, 6.4), (6.6, 5.4)); arr(ax, (5.2, 3.8), (6.6, 4.8)); arr(ax, (10.2, 4.8), (11.9, 3.7)); arr(ax, (10.2, 1.7), (11.9, 2.9))
    txt(ax, 8.4, 8.1, 'Ideación', 10, MUTE, st='italic'); txt(ax, 14.2, 5.2, 'Paso al acto', 10, MUTE, st='italic')
    fin(fig, 'ideacion-accion', 'Esquema basado en la teoría interpersonal de Joiner; no son datos')

if want('plan-seguridad'):
    fig, ax = canvas(9.4, 5, 18.8, 10)
    S = [('1', 'Mis señales de alarma', P), ('2', 'Lo que puedo hacer yo solo', T), ('3', 'Personas y lugares que me distraen', G), ('4', 'A quién pido ayuda', Y), ('5', 'Profesionales, 024 y 112', V), ('6', 'Hacer seguro mi entorno', A)]
    for i, (n_, t, c) in enumerate(S):
        x = .4 + i * 2.1; y = .8 + i * 1.45; ax.add_patch(Rectangle((x, y), 7.4, 1.2, fc=c, ec='white'))
        txt(ax, x + .35, y + .6, n_ + '  ' + t, 10, tcol(c), ha='left', w='bold')
    txt(ax, 4.5, 9.4, 'Se escribe con el adolescente y se lleva encima', 10, MUTE, st='italic')
    fin(fig, 'plan-seguridad', 'Esquema basado en el plan de seguridad de Stanley y Brown; no son datos')

# ---------------- U13-U14
if want('tea-dominios'):
    fig, ax = canvas(9.6, 4.8, 19.2, 9.6)
    box(ax, 4.8, 8.7, 9, 1.1, 'A · Comunicación e interacción social', P, 11); txt(ax, 4.8, 7.6, 'Hacen falta los 3', 10, P, w='bold')
    for i, t in enumerate(['Reciprocidad socioemocional', 'Comunicación no verbal', 'Iniciar, mantener y entender\nrelaciones']): soft(ax, 4.8, 6.3 - i * 1.7, 8.6, 1.35, t, P, 10)
    box(ax, 14.4, 8.7, 9, 1.1, 'B · Patrones restringidos y repetitivos', A, 11); txt(ax, 14.4, 7.6, 'Hacen falta 2 de 4', 10, A, w='bold')
    for i, t in enumerate(['Movimientos, habla u objetos\nestereotipados', 'Insistencia en la rutina', 'Intereses muy intensos o restringidos', 'Hiper o hiporreactividad sensorial']): soft(ax, 14.4, 6.5 - i * 1.5, 8.6, 1.2, t, A, 9.5)
    fin(fig, 'tea-dominios', 'Esquema de los criterios del DSM-5-TR; además, inicio temprano y deterioro')

if want('mchat-ruta'):
    fig, ax = canvas(8.6, 4.2, 17, 8.4)
    box(ax, 8.5, 7.6, 10, 1.1, 'M-CHAT-R/F entre los 16 y los 30 meses', INK, 11)
    for x, t, d, c in [(3, '0–2 puntos', 'Riesgo bajo:\nseguir el control habitual', G), (8.5, '3–7 puntos', 'Entrevista de seguimiento;\nsi sigue ≥ 2, derivar', Y), (14, '8–20 puntos', 'Derivar directamente\na evaluación', A)]:
        box(ax, x, 5.3, 4.8, 1.1, t, c, 11, tcol(c)); txt(ax, x, 3.6, d, 9.5); arr(ax, (8.5, 7), (x, 5.9), MUTE)
    txt(ax, 8.5, 1.2, 'Un resultado positivo es una señal para evaluar, no un diagnóstico', 10, A, w='bold')
    fin(fig, 'mchat-ruta')

if want('intervenciones-tea'):
    fig, ax = canvas(9.8, 4, 21, 8)
    ax.add_patch(FancyArrowPatch((1, 2.2), (20, 2.2), arrowstyle='<|-|>', mutation_scale=18, color=MUTE, lw=2))
    txt(ax, 1.5, 1.2, 'Más estructurado,\ndirigido por el adulto', 9, MUTE, ha='left', st='italic'); txt(ax, 19.5, 1.2, 'Más naturalista,\nsigue la iniciativa del niño', 9, MUTE, ha='right', st='italic')
    for i, (t, c) in enumerate([('Ensayos\ndiscretos', P), ('ABA temprana\nintensiva', P), ('PRT', T), ('JASPER', T), ('Modelo Denver\n(ESDM)', G), ('Mediados por\npadres (PACT,\nHanen)', G)]):
        x = 2.4 + i * 3.25; box(ax, x, 5.3, 2.9, 2, t, c, 9.5); ax.plot([x, x], [4.3, 2.4], color=c, lw=1.2)
    fin(fig, 'intervenciones-tea')

# ---------------- U15-U16
if want('estres-hha'):
    fig, ax = canvas(6, 5.6, 12, 11)
    box(ax, 6, 9.6, 5.4, 1.3, 'Hipotálamo', P, 11); box(ax, 6, 6.2, 5.4, 1.3, 'Hipófisis', T, 11); box(ax, 6, 2.8, 5.4, 1.3, 'Corteza suprarrenal', G, 11)
    arr(ax, (6, 8.9), (6, 6.9)); arr(ax, (6, 5.5), (6, 3.5)); txt(ax, 7.1, 7.9, 'CRH', 10, INK, w='bold', ha='left'); txt(ax, 7.1, 4.5, 'ACTH', 10, INK, w='bold', ha='left')
    box(ax, 6, .8, 3.4, 1, 'Cortisol', A, 11); arr(ax, (6, 2.1), (6, 1.35))
    arr(ax, (3.9, .9), (3.1, 9.4), A, '--', rad=-.35); txt(ax, 1.2, 5, 'Frena el eje\n(retroalimentación\nnegativa)', 9, A, ha='center')
    txt(ax, 10.4, 10.6, 'Estresor', 10, MUTE, st='italic'); arr(ax, (10.2, 10.2), (8.8, 9.8), MUTE)
    fin(fig, 'estres-hha')

if want('ace-riesgo'):
    fig, ax = plt.subplots(figsize=(6.6, 3.8)); x = np.linspace(-4, 6, 400)
    f = lambda m: np.exp(-(x - m) ** 2 / 2) / np.sqrt(2 * np.pi)
    ax.fill_between(x, f(0), color=P, alpha=.45, label='No desarrollan problemas'); ax.fill_between(x, f(.36), color=A, alpha=.45, label='Desarrollan problemas')
    ax.text(.98, .93, 'AUC ≈ 0,60: sirve para grupos,\nno para predecir a una persona', transform=ax.transAxes, ha='right', va='top', fontsize=9.5, color=INK, weight='bold')
    ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Puntuación de adversidad (ACE)'); ax.legend(frameon=False, fontsize=8.5, loc='upper left'); ax.set_ylim(0, .55); clean(ax)
    fin(fig, 'ace-riesgo', 'Datos simulados con un AUC similar al de Baldwin et al. (2021)')

if want('psicosis-embudo'):
    fig, ax = canvas(7.8, 5, 15.6, 10)
    for i, (w, t, c) in enumerate([(14.6, 'Experiencias psicóticas: 17 % a los 9–12 años y 7,5 % a los 13–18', P), (12.2, 'Alto riesgo clínico de psicosis', T), (9.6, 'Transición a psicosis:\n25 % a 3 años y 35 % a 10 años', A)]):
        y = 8.2 - i * 2.9; ax.add_patch(plt.Polygon([(7.8 - w / 2, y + 1.1), (7.8 + w / 2, y + 1.1), (7.8 + w / 2 - 1.6, y - 1.1), (7.8 - w / 2 + 1.6, y - 1.1)], fc=c, ec='white'))
        txt(ax, 7.8, y, t, 10 if i == 0 else 10.5, 'white', w='bold')
    txt(ax, 7.8, .6, 'La mayoría no llega al último escalón. Cifras de muestras distintas.', 9.5, MUTE, st='italic')
    fin(fig, 'psicosis-embudo', DAT('Kelleher et al. (2012) y Salazar de Pablo et al. (2021)'))
