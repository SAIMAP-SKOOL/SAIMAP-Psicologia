"""Figuras propias del temario de Psicología Clínica. python3 tools/figuras.py → img/*"""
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

# U1 · profesiones
if want('fig-profesiones'):
    table('fig-profesiones.png', ['', 'Especialista en\nPsicología Clínica', 'Psicólogo General\nSanitario', 'Psiquiatra', 'Psicología\nde la salud'],
          [('Formación', 'Grado + PIR\n(4 años de residencia)', 'Grado + Máster\nen PGS', 'Medicina + MIR', 'Área de\nconocimiento'),
           ('Norma', 'RD 2490/1998', 'Ley 33/2011', 'Especialidad\nmédica', 'No es un título\nprofesional'),
           ('Ámbito', 'SNS y cualquier\námbito sanitario', 'Privado y\nconcertado', 'SNS y privado', 'Enfermedad física y\nconductas de salud'),
           ('Fármacos', 'No prescribe', 'No prescribe', 'Prescribe', '—')],
          [1.6, 2.4, 2.2, 2.0, 2.2], [MUTE, P, G, V, Y], w=8.2, rh=.75)

# U1 · plazas y ratio
if want('fig-pir-ratio'):
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(7.6, 3.3), gridspec_kw={'width_ratios': [1, 1.25]})
    b = a1.bar(['2025-2026', '2026-2027'], [280, 293], color=[MUTE, P], width=.55)
    for r, v in zip(b, [280, 293]): a1.text(r.get_x() + r.get_width() / 2, v + 4, str(v), ha='center', fontsize=9, color=INK, weight='bold')
    a1.set_ylim(0, 340); a1.set_title('Plazas PIR convocadas'); clean(a1)
    b2 = a2.barh(['Prensa 2026\n(REPS, no oficial)', 'Defensor del\nPueblo'], [3.4, 6], color=[Y, A], height=.5)
    for r, v in zip(b2, [3.4, 6]): a2.text(v + .15, r.get_y() + r.get_height() / 2, '≈' + dec(v, 1).replace(',0', ''), va='center', fontsize=9, weight='bold', color=INK)
    a2.set_xlim(0, 8); a2.set_title('Psicólogos clínicos en el SNS\npor 100.000 habitantes'); clean(a2)
    a2.text(0, -.32, 'Fuentes con métodos distintos: no son comparables entre sí\nni con una supuesta «media europea».', transform=a2.transAxes, fontsize=7.2, color=MUTE)
    save(fig, 'fig-pir-ratio.png')

# U2 · línea de tiempo
if want('fig-timeline'):
    ev = [('1879', 'Wundt:\nlaboratorio\n(Leipzig)'), ('1896', 'Witmer:\nprimera\nclínica'), ('1905', 'Escala\nBinet-Simon'), ('1917', 'Army Alpha\ny Beta'), ('1943', 'MMPI'),
          ('1949', 'Conferencia\nde Boulder'), ('1952', 'Eysenck:\n¿funciona la\npsicoterapia?'), ('1958', 'Wolpe:\ndesensibilización'), ('1973', 'Conferencia\nde Vail'), ('1977', 'Smith y Glass:\nmetaanálisis'),
          ('1979', 'Beck: TC de\nla depresión'), ('1998', 'Chambless y\nHollon · RD\n2490/1998'), ('2006', 'APA: práctica\nbasada en la\nevidencia'), ('2011', 'Ley General\nde Salud\nPública'), ('2022', 'CIE-11 en\nvigor y\nDSM-5-TR')]
    fig, ax = canvas(8.4, 4.0, 9, 7.2)
    cols = [P, G, Y, V, A, T]
    for row, (y0, evs) in enumerate([(5.2, ev[:8]), (1.8, ev[8:])]):
        ax.plot([.2, 8.8], [y0, y0], color=MUTE, lw=2)
        for i, (yr, d) in enumerate(evs):
            x = .7 + i * 1.08; up = i % 2 == 0; c = cols[(i + row * 8) % 6]
            ax.plot([x], [y0], 'o', color=c, ms=8)
            txt(ax, x, y0 - .3 if up else y0 + .3, yr, 8.6, c, weight='bold', va='top' if up else 'bottom')
            txt(ax, x, y0 + .35 if up else y0 - .35, d, 7.4, INK, va='bottom' if up else 'top')
    save(fig, 'fig-timeline.png')

# U2 · Chambless y Hollon
if want('fig-chambless'):
    fig, ax = canvas(7.4, 4.0, 12, 6.6)
    box(ax, 6, 6.0, 7.6, .8, '¿Hay ensayos controlados aleatorizados (ECA)?', P, 9)
    box(ax, 3.0, 3.6, 5.2, 2.6, 'BIEN ESTABLECIDO\n\n≥ 2 ECA de grupos independientes\nsuperior a placebo u otro tratamiento,\no equivalente a uno ya establecido\n+ manual + muestra definida', G, 7.8)
    box(ax, 9.1, 3.6, 5.0, 2.6, 'PROBABLEMENTE EFICAZ\n\n1 ECA, o varios ECA\ndel mismo grupo de investigación,\no superioridad frente a\nlista de espera', Y, 7.8, tc=INK)
    arr(ax, (5, 5.6), (3.4, 4.95)); arr(ax, (7, 5.6), (8.7, 4.95))
    txt(ax, 6, .9, 'Chambless y Hollon (1998) · Task Force de la División 12 de la APA', 7.6, MUTE)
    note(ax, y=-.02)
    save(fig, 'fig-chambless.png')

# U3 · continuo de entrevistas
if want('fig-entrevistas'):
    fig, ax = canvas(7.6, 3.2, 12, 5.2)
    for x, t, s, c in [(2, 'Libre', 'sin guion fijo', A), (6, 'Semiestructurada', 'SCID-5 · ADIS-5', Y), (10, 'Estructurada', 'MINI · CIDI', G)]:
        box(ax, x, 3.5, 3.3, 1.0, t, c, 9.4, tc=INK if c == Y else 'white'); txt(ax, x, 2.65, s, 8, INK)
    arr(ax, (1, 1.6), (11, 1.6), G, lw=2); txt(ax, 6, 1.95, 'más fiabilidad y comparabilidad', 8, G, weight='bold')
    arr(ax, (11, .8), (1, .8), A, lw=2); txt(ax, 6, 1.15, 'más flexibilidad y profundidad clínica', 8, A, weight='bold')
    note(ax, y=-.06)
    save(fig, 'fig-entrevistas.png')

# U3 · kappas
if want('fig-kappas'):
    d = [('TEPT', .67, False), ('Trastorno bipolar I', .56, True), ('Esquizofrenia', .46, True), ('Trast. por consumo de alcohol', .40, True), ('Depresión mayor', .28, False), ('TAG', .20, False)]
    fig, ax = plt.subplots(figsize=(7.0, 3.6))
    for lo, hi, c, lab in [(0, .2, A, 'inaceptable'), (.2, .4, Y, 'cuestionable'), (.4, .6, G, 'buena'), (.6, .8, P, 'muy buena')]:
        ax.axvspan(lo, hi, color=c, alpha=.10); ax.text((lo + hi) / 2, len(d) - .35, lab, ha='center', fontsize=7.4, color=c)
    for i, (n, k, sec) in enumerate(d[::-1]):
        ax.barh(i, k, color=MUTE if sec else P, height=.55)
        ax.text(k + .01, i, ('≈' if sec else '') + dec(k), va='center', fontsize=8.5, color=INK)
    ax.set_yticks(range(len(d))); ax.set_yticklabels([n for n, _, _ in d[::-1]]); ax.set_xlim(0, .8); ax.set_ylim(-.6, len(d))
    ax.set_xlabel('kappa test-retest'); clean(ax); comma(ax.xaxis)
    ax.text(0, -.25, 'Regier et al. (2013). En gris, valores de fuente secundaria (aproximados).', transform=ax.transAxes, fontsize=7.2, color=MUTE)
    save(fig, 'fig-kappas.png')

# U4 · autoinformes
if want('fig-autoinformes'):
    table('fig-autoinformes.png', ['Instrumento', 'Qué mide', 'Formato', 'Corte orientativo'],
          [('BDI-II', 'Gravedad depresiva', 'Autoinforme, 21 ítems', '0-13 / 14-19 / 20-28 / 29-63'),
           ('PHQ-9', 'Síntomas depresivos', 'Autoinforme, 9 ítems', '5 / 10 / 15 / 20 (cribado ≥ 10)'),
           ('HADS', 'Ansiedad y depresión', 'Autoinforme, 7 + 7 ítems', '≥ 8 posible · ≥ 11 probable'),
           ('GAD-7', 'Ansiedad generalizada', 'Autoinforme, 7 ítems', '5 / 10 / 15'),
           ('LSAS', 'Ansiedad social', 'Hetero- o autoaplicada', 'Miedo y evitación'),
           ('PDSS', 'Gravedad del pánico', 'Entrevista o autoinforme', 'Seguimiento'),
           ('YMRS', 'Síntomas maníacos', 'Heteroaplicada', 'Gravedad'),
           ('MDQ', 'Cribado de bipolaridad', 'Autoaplicado', 'No diagnostica'),
           ('PANSS', 'Síntomas psicóticos', '30 ítems (7 + 7 + 16)', 'Positivos, negativos, generales'),
           ('AUDIT', 'Consumo de alcohol', 'OMS, 10 ítems', '≥ 8 consumo de riesgo'),
           ('CAST', 'Consumo de cannabis', 'Autoinforme', '≥ 4 problemático'),
           ('CORE-OM · OQ-45', 'Malestar general', 'Autoinforme repetido', 'Seguimiento sesión a sesión')],
          [2.3, 2.7, 2.8, 3.4], [P, G, V, A], w=8.2, rh=.5, fs=7.4)

# U5 · ABC
if want('fig-abc'):
    fig, ax = canvas(7.8, 3.6, 12.6, 6)
    box(ax, 2.1, 3.6, 3.6, 2.6, 'ANTECEDENTES\n\nvagón lleno\ncalor\npalpitaciones\n«me voy a desmayar»', P, 8)
    box(ax, 6.3, 3.6, 3.4, 2.6, 'CONDUCTA\n\nbajar en la\nsiguiente parada\ncomprobar el pulso', Y, 8, tc=INK)
    box(ax, 10.5, 4.4, 3.6, 1.3, 'Corto plazo: alivio\n(refuerzo negativo)', G, 8)
    box(ax, 10.5, 2.5, 3.6, 1.6, 'Largo plazo: la creencia\nno se pone a prueba\ny la evitación crece', A, 8)
    arr(ax, (3.95, 3.6), (4.55, 3.6)); arr(ax, (8.05, 3.9), (8.65, 4.3)); arr(ax, (8.05, 3.3), (8.65, 2.7))
    arr(ax, (10.5, 1.65), (2.1, 2.2), MUTE, ls='--', rad=-.25); txt(ax, 6.3, .45, 'mantiene el problema', 7.6, MUTE, style='italic')
    note(ax, y=-.04)
    save(fig, 'fig-abc.png')

# U5 · formulación colaborativa
if want('fig-formulacion'):
    fig, ax = canvas(7.4, 4.1, 12, 6.8)
    box(ax, 6, 3.4, 3.0, 1.4, 'CRISOL\nteoría e investigación\n+ experiencia\ndel paciente', A, 8)
    for x, y, t, c in [(2.1, 5.7, 'DESCRIPTIVA\nproblemas, metas\ny fortalezas', P), (9.9, 5.7, 'EXPLICATIVA TRANSVERSAL\ndesencadenantes y\nfactores de mantenimiento', G), (6, .9, 'EXPLICATIVA LONGITUDINAL\npredisposición, historia\ny factores de protección', V)]:
        box(ax, x, y, 3.8, 1.3, t, c, 7.8); arr(ax, (x + (1 if x < 6 else -1 if x > 6 else 0), y + (-.7 if y > 3 else .7)), (6 + (-.9 if x < 6 else .9 if x > 6 else 0), 3.4 + (.75 if y > 3 else -.75)), MUTE)
    txt(ax, 6, 6.5, 'Kuyken, Padesky y Dudley (2009)', 7.6, MUTE)
    note(ax, y=-.03)
    save(fig, 'fig-formulacion.png')

# U5 · Bordin
if want('fig-bordin'):
    fig, ax = canvas(4.6, 3.8, 8, 6.6)
    pts = {'Metas': (4, 5.6), 'Tareas': (1.3, 1.5), 'Vínculo': (6.7, 1.5)}
    ax.add_patch(plt.Polygon(list(pts.values()), fc=SOFT, ec=MUTE, lw=1.4))
    for (k, (x, y)), c in zip(pts.items(), [P, G, A]): box(ax, x, y, 2.0, .8, k, c, 9.4)
    txt(ax, 4, 3.0, 'ALIANZA', 10, INK, weight='bold'); txt(ax, 4, 2.4, 'r = 0,278\ncon el resultado', 7.8, INK)
    txt(ax, 4, .35, 'Bordin (1979) · Flückiger et al. (2018)', 7, MUTE)
    save(fig, 'fig-bordin.png')

# U6 · Jacobson y Truax
if want('fig-jacobson'):
    fig, ax = plt.subplots(figsize=(5.6, 4.4))
    x = np.linspace(0, 40, 2); ax.plot(x, x, color=INK, lw=1.2); ax.fill_between(x, x - 6, x + 6, color=MUTE, alpha=.15)
    ax.axhline(18, color=A, ls='--', lw=1.2); ax.text(40.5, 18, 'punto de corte c', fontsize=7.6, color=A, va='center')
    ax.text(39.5, 1, 'banda gris: sin cambio fiable (ICF ±1,96)', fontsize=7.2, color=INK, ha='right')
    ax.text(35, 4.5, 'RECUPERADO', color=G, weight='bold', fontsize=9, ha='center'); ax.text(33, 22, 'MEJORADO', color=Y, weight='bold', fontsize=9, ha='center')
    ax.text(9, 30, 'DETERIORADO', color=A, weight='bold', fontsize=9, ha='center')
    rng = np.random.default_rng(3); px = rng.uniform(22, 38, 14); py = px - rng.uniform(-4, 22, 14)
    ax.scatter(px, py, s=18, color=P, zorder=3)
    ax.set_xlim(0, 40); ax.set_ylim(0, 40); ax.set_xlabel('Puntuación antes (más = peor)'); ax.set_ylabel('Puntuación después'); clean(ax)
    note(ax, 'Esquema ilustrativo, no datos (Jacobson y Truax, 1991)', y=-.17)
    save(fig, 'fig-jacobson.png')

# U6 · Frank
if want('fig-frank'):
    fig, ax = plt.subplots(figsize=(8.2, 3.6))
    t = [0, 2, 4, 6, 7, 9, 11, 14, 18, 22, 23, 25, 27, 30]
    s = [20, 85, 85, 55, 30, 22, 80, 22, 18, 18, 70, 85, 75, 60]
    ax.plot(t, s, color=P, lw=2.4)
    ax.axhline(70, color=A, ls=':', lw=1); ax.text(30.3, 70, 'umbral de\nepisodio', fontsize=7, color=A, va='center')
    ax.axhline(28, color=G, ls=':', lw=1); ax.text(30.3, 28, 'rango\nnormal', fontsize=7, color=G, va='center')
    for x, y, lab, c in [(3, 92, 'Episodio', A), (3.9, 45, 'Respuesta', Y), (8, 18, 'Remisión', G), (13.2, 82, 'Recaída\n(mismo episodio)', A), (18.5, 3, 'Recuperación\n(remisión sostenida)', G), (24.5, 93, 'Recurrencia\n(nuevo episodio)', V)]:
        ax.text(x, y, lab, fontsize=7.8, color=c, ha='center', weight='bold')
    ax.axvspan(0, 16, color=SOFT, zorder=0); ax.text(8, 103, 'mismo episodio', fontsize=7.4, color=MUTE, ha='center')
    ax.set_ylim(0, 110); ax.set_xlim(0, 33); ax.set_yticks([]); ax.set_xticks([]); ax.set_xlabel('Tiempo →'); ax.set_ylabel('Gravedad →'); clean(ax)
    note(ax, 'Esquema ilustrativo, no datos (Frank et al., 1991)', y=-.14)
    save(fig, 'fig-frank.png')

# U6 · fuera de trayectoria
if want('fig-not-on-track'):
    fig, ax = plt.subplots(figsize=(5.8, 3.6))
    s = np.arange(1, 13); exp = 30 * np.exp(-s / 6) + 8
    ax.fill_between(s, exp - 4, exp + 5, color=G, alpha=.15); ax.plot(s, exp, color=G, lw=1.6, ls='--', label='trayectoria esperada')
    ax.plot(s[:7], [27, 25, 23, 21, 19, 17, 16], 'o-', color=P, ms=4, lw=1.6, label='en trayectoria')
    ax.plot(s[:6], [28, 29, 31, 32, 33, 33], 'o-', color=A, ms=4, lw=1.6, label='fuera de trayectoria')
    ax.annotate('señal de alerta:\nrevisar alianza, objetivos\ny tratamiento', (5, 33), (6.8, 36), fontsize=7.6, color=A, arrowprops=dict(arrowstyle='->', color=A))
    ax.set_xlabel('Sesión'); ax.set_ylabel('Malestar (p. ej., OQ-45)'); ax.set_ylim(5, 42); ax.legend(fontsize=7, frameon=False, loc='lower left'); clean(ax)
    ax.text(0, -.3, 'Esquema ilustrativo. Efecto del feedback: d = 0,15; con herramientas\nde apoyo clínico, g = 0,36 (de Jong et al., 2021).', transform=ax.transAxes, fontsize=6.8, color=MUTE)
    save(fig, 'fig-not-on-track.png')

# U7 · Wampold
if want('fig-wampold'):
    fig, ax = canvas(7.8, 3.8, 12.6, 6.2)
    txt(ax, 3, 5.7, 'Modelo médico', 9.6, P, weight='bold'); txt(ax, 9.4, 5.7, 'Modelo contextual', 9.6, G, weight='bold')
    box(ax, 3, 4.2, 3.6, .9, 'Trastorno con\nun déficit específico', SOFT, 8, tc=INK, ec=MUTE); box(ax, 3, 2.6, 3.6, .9, 'Ingrediente específico\nde la técnica', P, 8); box(ax, 3, 1.0, 3.6, .8, 'Mejoría', MUTE, 8.4)
    arr(ax, (3, 3.72), (3, 3.08)); arr(ax, (3, 2.12), (3, 1.42))
    for y, t in [(4.4, '1. Relación real\n(vínculo genuino)'), (3.15, '2. Expectativas mediante una\nexplicación convincente'), (1.9, '3. Acciones que promueven\nconductas saludables')]:
        box(ax, 8.6, y, 4.0, .95, t, G, 7.6)
    box(ax, 11.6, 3.15, 1.6, .9, 'Mejoría', MUTE, 8.4)
    for y in (4.4, 3.15, 1.9): arr(ax, (10.62, y), (10.78, 3.15 + (y - 3.15) * .25), MUTE, lw=1)
    txt(ax, 9.4, .6, 'Wampold e Imel (2015)', 7.4, MUTE)
    note(ax, y=-.03)
    save(fig, 'fig-wampold.png')

# U7 · sesgo
if want('fig-sesgo'):
    fig, ax = plt.subplots(figsize=(5.0, 3.4))
    lab = ['Estudios de bajo\nriesgo de sesgo', 'Ajustado por sesgo\nde publicación']; v = [.60, .47]
    b = ax.bar(lab, v, color=[P, A], width=.5)
    for r, x in zip(b, v): ax.text(r.get_x() + r.get_width() / 2, x + .015, 'g = ' + dec(x), ha='center', fontsize=9.5, weight='bold', color=INK)
    ax.set_ylim(0, .75); ax.set_ylabel('Tamaño del efecto (g)'); clean(ax); comma(ax.yaxis)
    ax.set_title('TCC para la depresión frente a control')
    ax.text(0, -.3, 'Cuijpers et al. (2023): 409 ECA, 52.702 pacientes.', transform=ax.transAxes, fontsize=7.2, color=MUTE)
    save(fig, 'fig-sesgo.png')

# U7 · cuidados escalonados
if want('fig-escalonados'):
    fig, ax = canvas(7.4, 4.2, 12, 6.8)
    lv = [('4 · Equipos especializados\nde salud mental', 5.6, 4.2, V), ('3 · Alta intensidad: TCC individual\ny otras psicoterapias', 4.2, 6.4, P), ('2 · Baja intensidad: autoayuda guiada,\nTCC grupal transdiagnóstica (PsicAP)', 2.8, 8.6, G), ('1 · Detección y seguimiento activo en atención primaria', 1.4, 10.8, Y)]
    for t, y, w, c in lv: box(ax, 6, y, w, 1.15, t, c, 7.8, tc=INK if c == Y else 'white', r=.05)
    arr(ax, (11.6, 1.2), (11.6, 5.8), MUTE, lw=1.6); txt(ax, 11.85, 3.5, 'más gravedad o\nsin respuesta', 7, MUTE, ha='left', rotation=90)
    txt(ax, 6, .35, 'PsicAP: d postratamiento ansiedad −0,65 · depresión −0,58 (Cano-Vindel et al., 2022)', 7.2, MUTE)
    save(fig, 'fig-escalonados.png')

# U8 · ejercicio
if want('fig-ejercicio'):
    fig, ax = plt.subplots(figsize=(5.8, 2.9))
    d = [('Caminar o correr', -.62, -.80, -.45), ('Yoga', -.55, None, None), ('Entrenamiento de fuerza', -.49, None, None)]
    for i, (n, g, lo, hi) in enumerate(d[::-1]):
        ax.plot(g, i, 'o', color=G, ms=9)
        if lo is not None: ax.plot([lo, hi], [i, i], color=G, lw=2)
        ax.text(g, i + .25, 'g = ' + dec(g).replace('-', '−'), ha='center', fontsize=8.4, color=INK)
    ax.axvline(0, color=MUTE, lw=1); ax.set_yticks(range(3)); ax.set_yticklabels([n for n, *_ in d[::-1]]); ax.set_xlim(-1, .1); ax.set_ylim(-.6, 2.7)
    ax.set_xlabel('← menos síntomas depresivos'); clean(ax); comma(ax.xaxis)
    ax.text(0, -.52, 'Noetel et al. (2024): 218 ECA, 14.170 participantes.\nConfianza baja o muy baja. Caminar o correr: intervalo creíble −0,80 a −0,45.', transform=ax.transAxes, fontsize=7, color=MUTE)
    ax.set_title('Ejercicio frente a controles activos', fontsize=9)
    save(fig, 'fig-ejercicio.png')

# U8 · MBCT
if want('fig-mbct'):
    fig, ax = plt.subplots(figsize=(5.6, 3.5))
    w = np.linspace(0, 60, 100); base = np.exp(-w / 90)
    ax.plot(w, base ** .69 * 100, color=G, lw=2.2, label='MBCT'); ax.plot(w, base * 100, color=A, lw=2.2, label='Sin MBCT')
    ax.set_ylim(40, 101); ax.set_xlabel('Semanas'); ax.set_ylabel('% sin recaída'); ax.legend(frameon=False, fontsize=8); clean(ax)
    ax.text(28, 88, 'HR = 0,69\n(IC 95 % 0,58-0,82)', fontsize=8.6, color=INK)
    ax.text(0, -.28, 'Curvas ilustrativas basadas en Kuyken et al. (2016): 9 ECA, 1.258 participantes.\nNo son las curvas originales.', transform=ax.transAxes, fontsize=7, color=MUTE)
    save(fig, 'fig-mbct.png')

# U9 · bipolar
if want('fig-bipolar'):
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(7.4, 3.4))
    for a, lab, v, cs, t, s in [(a1, ['Psicoeducación', 'Grupo no\nestructurado'], [67, 92], [G, MUTE], 'Recurrencia a 2 años', 'Colom et al. (2003), N = 120'),
                               (a2, ['Psicoterapia\nintensiva', 'Cuidado\ncolaborativo breve'], [64.4, 51.5], [P, MUTE], 'Recuperación al año', 'STEP-BD, Miklowitz et al. (2007), N = 293')]:
        b = a.bar(lab, v, color=cs, width=.55)
        for r, x in zip(b, v): a.text(r.get_x() + r.get_width() / 2, x + 2, pct(x), ha='center', fontsize=9.5, weight='bold', color=INK)
        a.set_ylim(0, 105); a.set_title(t); clean(a); a.text(0, -.3, s, transform=a.transAxes, fontsize=7.2, color=MUTE)
    save(fig, 'fig-bipolar.png')

# U9 · plan de seguridad
if want('fig-plan-seguridad'):
    fig, ax = canvas(7.4, 4.2, 12, 7)
    st = ['1 · Reconocer mis señales de alarma', '2 · Estrategias que puedo usar por mi cuenta', '3 · Personas y lugares que me distraen', '4 · Familiares o amigos a quienes pedir ayuda', '5 · Profesionales y servicios (024 · 112)', '6 · Hacer el entorno seguro']
    cs = [P, T, G, Y, A, V]
    for i, (t, c) in enumerate(zip(st, cs)):
        box(ax, 2.8 + i * 1.25, .8 + i * 1.05, 5.4, .85, t, c, 7.8, tc=INK if c == Y else 'white', r=.05)
    txt(ax, 2.4, 6.3, 'Stanley y Brown', 8, MUTE, style='italic')
    note(ax, y=-.03)
    save(fig, 'fig-plan-seguridad.png')

# U10 · espectro de prevención
if want('fig-prevencion'):
    fig, ax = canvas(8.0, 3.4, 13, 5.4)
    box(ax, 2.2, 4.2, 4.1, .8, 'PREVENCIÓN', G, 9.2); box(ax, 6.5, 4.2, 4.1, .8, 'TRATAMIENTO', P, 9.2); box(ax, 10.8, 4.2, 4.1, .8, 'MANTENIMIENTO', V, 9.2)
    for x, t, c in [(.85, 'Universal\ntoda la\npoblación', G), (2.2, 'Selectiva\ngrupos de\nriesgo', G), (3.55, 'Indicada\nsíntomas\nsubclínicos', G),
                    (5.5, 'Identificación\nde casos', P), (7.5, 'Tratamiento\nestándar', P), (9.7, 'Adherencia y\nprevención de\nrecaídas', V), (11.9, 'Cuidados\nposteriores y\nrehabilitación', V)]:
        box(ax, x, 2.5, 1.25 if x < 4 else 1.75 if x < 8 else 2.0, 1.7, t, SOFT, 6.8, tc=INK, ec=c, bold=False)
    arr(ax, (.4, .9), (12.6, .9), MUTE, lw=1.6); txt(ax, 6.5, .45, 'Espectro de intervención (Mrazek y Haggerty, IOM, 1994; prevención según Gordon, 1983)', 7.2, MUTE)
    save(fig, 'fig-prevencion.png')

# U11 · Dugas
if want('fig-dugas'):
    fig, ax = canvas(7.4, 3.8, 12, 6.4)
    box(ax, 2.2, 3.4, 3.4, 1.1, 'Intolerancia a\nla incertidumbre', A, 9)
    box(ax, 6, 3.4, 2.4, 1.0, '«¿Y si…?»', SOFT, 9.4, tc=INK, ec=MUTE)
    box(ax, 9.7, 3.4, 3.0, 1.1, 'PREOCUPACIÓN\n→ ansiedad', P, 9)
    arr(ax, (3.9, 3.4), (4.8, 3.4)); arr(ax, (7.2, 3.4), (8.2, 3.4))
    for x, y, t in [(6.6, 5.6, 'Creencias positivas\nsobre la preocupación'), (10.3, 5.6, 'Orientación negativa\na los problemas'), (9.0, 1.1, 'Evitación cognitiva')]:
        box(ax, x, y, 3.2, .95, t, G, 7.8); arr(ax, (x, y + (-.5 if y > 3 else .5)), (9.7 + (x - 9.7) * .3, 3.4 + (.58 if y > 3 else -.58)), MUTE)
    txt(ax, 2.2, 5.8, 'Dugas y colaboradores', 7.6, MUTE)
    note(ax, y=-.03)
    save(fig, 'fig-dugas.png')

# U11 · Clark y Wells
if want('fig-clark-wells'):
    fig, ax = canvas(7.4, 4.6, 12, 7.8)
    box(ax, 6, 7.1, 3.8, .7, 'Situación social', SOFT, 8.6, tc=INK, ec=MUTE)
    box(ax, 6, 5.85, 3.8, .7, 'Activación de supuestos', P, 8.2)
    box(ax, 6, 4.6, 3.8, .7, 'Percepción de peligro social', A, 8.2)
    box(ax, 6, 3.0, 4.4, 1.0, 'Procesamiento de uno mismo\ncomo objeto social', V, 8.2)
    box(ax, 2.0, 1.2, 3.4, .9, 'Conductas de\nseguridad', G, 8.2); box(ax, 10.0, 1.2, 3.4, .9, 'Síntomas somáticos\ny cognitivos', Y, 8.2, tc=INK)
    for a_, b_ in [((6, 6.75), (6, 6.2)), ((6, 5.5), (6, 4.95)), ((6, 4.25), (6, 3.5))]: arr(ax, a_, b_)
    arr(ax, (4.3, 2.6), (2.6, 1.65), rad=.1); arr(ax, (2.6, 1.65), (4.0, 2.55), MUTE, rad=.25)
    arr(ax, (7.7, 2.6), (9.4, 1.65), rad=-.1); arr(ax, (9.4, 1.65), (8.0, 2.55), MUTE, rad=-.25)
    arr(ax, (3.7, 1.2), (8.3, 1.2), MUTE, ls='--')
    txt(ax, 10.6, 6.2, '+ procesamiento\nanticipatorio y\nposterior («post mortem»)', 7.4, MUTE)
    txt(ax, 2.0, 7.1, 'Clark y Wells (1995)', 7.6, MUTE)
    save(fig, 'fig-clark-wells.png')

# U12 · pánico
if want('fig-panico'):
    fig, ax = canvas(8.0, 4.0, 13, 6.6)
    cx, cy, r = 4.3, 3.2, 2.2
    labels = [('Amenaza\npercibida', P), ('Aprensión', Y), ('Sensaciones\ncorporales', G), ('Interpretación\ncatastrófica', A)]
    angs = [90, 0, -90, 180]
    pos = [(cx + r * np.cos(np.radians(a)), cy + r * np.sin(np.radians(a))) for a in angs]
    for (t, c), (x, y) in zip(labels, pos): box(ax, x, y, 2.4, .9, t, c, 7.8, tc=INK if c == Y else 'white')
    for i in range(4):
        a1, a2 = np.radians(angs[i] - 22), np.radians(angs[(i + 1) % 4] + 22)
        arr(ax, (cx + r * np.cos(a1), cy + r * np.sin(a1)), (cx + r * np.cos(a2), cy + r * np.sin(a2)), MUTE, rad=-.3)
    box(ax, 1.2, 6.1, 2.2, .8, 'Estímulo\n(interno o externo)', SOFT, 7.4, tc=INK, ec=MUTE)
    arr(ax, (2.3, 6.0), (3.1, 5.55), MUTE)
    txt(ax, cx, .3, 'Clark (1986)', 7.6, MUTE)
    box(ax, 10.4, 5.6, 4.4, .75, 'Exposición interoceptiva', P, 8.6)
    for i, t in enumerate(['hiperventilar', 'girar en una silla', 'respirar por una pajita', 'correr en el sitio']):
        box(ax, 10.4, 4.5 - i * .95, 4.0, .72, t, SOFT, 7.8, tc=INK, ec=MUTE, bold=False)
    note(ax, y=-.03)
    save(fig, 'fig-panico.png')

# U12 · aprendizaje inhibitorio
if want('fig-inhibitorio'):
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(7.6, 3.2), sharey=True)
    t = np.linspace(0, 60, 100)
    for a, drop, ret, c, tit in [(a1, .85, 70, A, 'Mucha habituación en sesión,\npero vuelve el miedo'), (a2, .35, 25, G, 'Poca habituación en sesión,\nbuen resultado a largo plazo')]:
        a.plot(t, 90 * (1 - drop * (1 - np.exp(-t / 15))), color=c, lw=2.2)
        a.plot([75], [ret], 'o', color=c, ms=8); a.text(75, ret + 7, 'seguimiento', fontsize=7.4, ha='center', color=c)
        a.set_xlim(0, 85); a.set_ylim(0, 100); a.set_title(tit, fontsize=8.6); a.set_xticks([]); a.set_xlabel('minutos de sesión → después'); clean(a)
    a1.set_ylabel('Miedo')
    fig.text(.02, .01, 'Esquema ilustrativo, no datos. Lo que predice el resultado es la violación de expectativas (Craske et al., 2008, 2014).', fontsize=7, color=MUTE)
    save(fig, 'fig-inhibitorio.png')

# U13 · transición
if want('fig-transicion'):
    fig, ax = plt.subplots(figsize=(4.2, 3.2))
    b = ax.bar(['Metaanálisis 2012\n(estudios hasta 2011)', 'Salazar de Pablo\net al. (2021)'], [36, 25], color=[MUTE, P], width=.5)
    for r, v in zip(b, [36, 25]): ax.text(r.get_x() + r.get_width() / 2, v + 1, pct(v), ha='center', fontsize=10, weight='bold', color=INK)
    ax.set_ylim(0, 45); ax.set_ylabel('% de transición a 3 años'); ax.set_title('Alto riesgo clínico de psicosis', fontsize=9); clean(ax)
    save(fig, 'fig-transicion.png')

# U14 · vulnerabilidad-estrés
if want('fig-vulnerabilidad'):
    fig, ax = plt.subplots(figsize=(5.6, 3.7))
    x = np.linspace(.5, 10, 200); y = 9 / x + .3
    ax.fill_between(x, y, 10, color=A, alpha=.12); ax.plot(x, y, color=A, lw=2.4)
    ax.text(6.8, 6.8, 'EPISODIO', color=A, weight='bold', fontsize=10); ax.text(3.6, .6, 'sin episodio', color=G, weight='bold', fontsize=10)
    ax.text(7.2, 1.85, 'umbral', color=A, fontsize=8.5, style='italic')
    ax.plot([2, 8.5], [3.6, 3.6], color=P, ls=':', lw=1.2)
    ax.plot(2, 3.6, 'o', color=G, ms=9); ax.text(.25, 1.9, 'vulnerabilidad baja:\nsin episodio', fontsize=7.2, color=G, ha='left')
    ax.plot(8.5, 3.6, 'o', color=A, ms=9); ax.text(8.5, 4.1, 'vulnerabilidad alta:\nepisodio', fontsize=7.6, color=A, ha='center')
    ax.text(5.2, 3.2, 'mismo estrés', fontsize=7.4, color=P, ha='center')
    ax.set_xlim(0, 10.5); ax.set_ylim(0, 10); ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlabel('Vulnerabilidad →'); ax.set_ylabel('Estrés →'); clean(ax); note(ax, 'Esquema ilustrativo, no datos (Zubin y Spring, 1977)', y=-.14)
    save(fig, 'fig-vulnerabilidad.png')

# U14 · Di Forti
if want('fig-diforti'):
    fig, ax = plt.subplots(figsize=(5.4, 3.3))
    lab = ['Nunca\n(referencia)', 'Consumo\ndiario', 'Diario de alta\npotencia (THC ≥ 10 %)']; v = [1, 3.2, 4.8]
    b = ax.bar(lab, v, color=[MUTE, Y, A], width=.55)
    for r, x in zip(b, v): ax.text(r.get_x() + r.get_width() / 2, x + .1, 'OR ' + dec(x, 1), ha='center', fontsize=9.5, weight='bold', color=INK)
    ax.axhline(1, color=MUTE, lw=.8, ls=':'); ax.set_ylim(0, 6); ax.set_ylabel('Odds ratio de trastorno psicótico'); clean(ax)
    ax.text(0, -.32, 'Di Forti et al. (2019), EU-GEI: 11 centros, 901 casos y 1.237 controles.', transform=ax.transAxes, fontsize=7.2, color=MUTE)
    save(fig, 'fig-diforti.png')

# U15 · EDADES
if want('fig-edades'):
    fig, ax = plt.subplots(figsize=(5.6, 3.2))
    lab = ['Alcohol', 'Tabaco', 'Cannabis', 'Hipnosedantes']; v = [76.5, 36.8, 12.6, 12.0]
    b = ax.barh(lab[::-1], v[::-1], color=[V, G, Y, A][::-1], height=.55)
    for r, x in zip(b, v[::-1]): ax.text(x + 1, r.get_y() + r.get_height() / 2, dec(x, 1) + ' %', va='center', fontsize=9, weight='bold', color=INK)
    ax.set_xlim(0, 90); ax.set_xlabel('% que consumió en los últimos 12 meses'); clean(ax)
    ax.text(0, -.3, 'EDADES 2024, población de 15 a 64 años (Plan Nacional sobre Drogas).', transform=ax.transAxes, fontsize=7.2, color=MUTE)
    save(fig, 'fig-edades.png')

# U16 · Marlatt
if want('fig-marlatt'):
    fig, ax = canvas(8.0, 4.0, 13, 6.6)
    box(ax, 1.7, 3.3, 2.9, 1.0, 'Situación de\nalto riesgo', P, 8.4)
    box(ax, 5.0, 5.0, 2.8, .9, 'Respuesta de\nafrontamiento', G, 8); box(ax, 5.0, 1.6, 2.8, .9, 'Sin respuesta de\nafrontamiento', A, 8)
    box(ax, 8.6, 5.0, 3.0, .9, 'Más autoeficacia', G, 8.2); box(ax, 11.6, 5.0, 2.4, .9, 'Menor\nprobabilidad\nde recaída', G, 7.6)
    box(ax, 8.4, 2.6, 3.2, 1.0, 'Menos autoeficacia +\nexpectativas positivas\ndel consumo', A, 7.4)
    box(ax, 8.4, .8, 3.2, .8, 'Consumo inicial (desliz)', Y, 7.6, tc=INK)
    box(ax, 11.7, 1.7, 2.4, 1.5, 'Efecto de\nviolación de la\nabstinencia\n→ recaída', V, 7.4)
    arr(ax, (3.2, 3.6), (3.6, 4.8)); arr(ax, (3.2, 3.0), (3.6, 1.8)); arr(ax, (6.4, 5.0), (7.1, 5.0)); arr(ax, (10.1, 5.0), (10.4, 5.0))
    arr(ax, (6.4, 1.8), (6.8, 2.4)); arr(ax, (8.4, 2.1), (8.4, 1.2)); arr(ax, (10.0, .8), (10.5, 1.3))
    txt(ax, 1.7, 6.0, 'Marlatt y Gordon (1985)', 7.6, MUTE)
    note(ax, y=-.03)
    save(fig, 'fig-marlatt.png')
