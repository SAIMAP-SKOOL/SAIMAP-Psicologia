"""Figuras propias del temario de Psicometría. python3 tools/figuras.py → img/*"""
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
from matplotlib.ticker import ScalarFormatter, FuncFormatter
def _comma(fig):
    for a in fig.axes:
        for ax_ in (a.xaxis, a.yaxis):
            if isinstance(ax_.get_major_formatter(), ScalarFormatter):
                ax_.set_major_formatter(FuncFormatter(lambda v, p: (f'{v:g}').replace('.', ',').replace('-', '−')))
def save(fig, name):
    _comma(fig); fig.tight_layout(); fig.savefig(f'{OUT}/{name}', dpi=200); plt.close(fig); print('ok', name)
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



from scipy import stats
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
def cm(v, d=2): return f'{v:.{d}f}'.replace('.', ',')


#FIGS
def nrm(x, m=0, s=1): return stats.norm.pdf(x, m, s)
def ccf(t, a=1, b=0, c=0, D=1.7): return c + (1 - c) / (1 + np.exp(-D * a * (t - b)))
def info(t, a=1, b=0, c=0, D=1.7):
    q = ccf(t, a, b, c, D); return (D * a) ** 2 * (1 - q) / q * ((q - c) / (1 - c)) ** 2
def sb(r, k): return k * r / (1 + (k - 1) * r)

if want('constructo-indicadores'):
    fig, ax = canvas(7, 3.7, 12, 7.4)
    from matplotlib.patches import Ellipse
    ax.add_patch(Ellipse((2.2, 3.8), 3.8, 2.2, fc=P)); ax.text(2.2, 3.8, 'Ansiedad\n(no se ve)', color='white', ha='center', va='center', weight='bold', fontsize=11)
    for t, y in (('Preocupación', 6.5), ('Tensión muscular', 4.75), ('Evitación', 3), ('Insomnio', 1.25)):
        box(ax, 7.4, y, 3, 1.05, t, G); arr(ax, (4.15, 3.8 + (y - 3.8) * .25), (5.8, y))
        ax.add_patch(Circle((10.9, y), .42, fc=SOFT, ec=MUTE)); ax.text(10.9, y, 'E', ha='center', va='center', color=INK, fontsize=9)
        arr(ax, (10.45, y), (9.0, y), MUTE)
    ax.text(2.2, .25, 'Constructo', ha='center', color=MUTE, fontsize=9); ax.text(7.4, .25, 'Indicadores', ha='center', color=MUTE, fontsize=9); ax.text(10.9, .25, 'Error', ha='center', color=MUTE, fontsize=9)
    save(fig, 'constructo-indicadores.png')

if want('escalas-stevens'):
    fig, ax = canvas(7.4, 4, 12, 8)
    for i, (t, o, e, c) in enumerate((('Nominal', '=  ≠', 'tipo de apego', MUTE), ('Ordinal', '<  >', 'puesto en una lista', Y), ('Intervalo', '+  −', 'grados Celsius', G), ('Razón', '×  ÷', 'tiempo de reacción', P))):
        h = 1.7 * (i + 1)
        ax.add_patch(Rectangle((.2 + 2.95 * i, .3), 2.8, h, fc=c)); x = 1.6 + 2.95 * i
        ax.text(x, h - .1, t, ha='center', va='center', color='white', weight='bold', fontsize=11); ax.text(x, h - .68, o, ha='center', va='center', color='white', fontsize=12)
        ax.text(x, h + .5, e, ha='center', va='bottom', color=INK, fontsize=8.5)
    save(fig, 'escalas-stevens.png')

if want('linea-historia'):
    fig, ax = canvas(9.4, 3.5, 100, 10); ax.plot([1, 99], [5, 5], color=MUTE, lw=2)
    ev = [(1834, 'Weber', 'umbral diferencial', V), (1860, 'Fechner', 'psicofísica', V), (1890, 'Cattell', '«test mental»', A), (1904, 'Spearman', 'error de medida y g', P), (1905, 'Binet y Simon', 'escala de inteligencia', A),
          (1917, 'Army Alpha y Beta', 'test colectivos', A), (1951, 'Cronbach', 'coeficiente alfa', P), (1955, 'Cronbach y Meehl', 'red nomológica', G), (1968, 'Lord y Novick', 'TCT y rasgo latente', P), (2014, 'Standards', 'cinco fuentes de validez', G)]
    for i, (a, t, s, c) in enumerate(ev):
        x = 5.5 + i * 9.9; up = i % 2 == 0; d = 1 if up else -1
        ax.plot(x, 5, 'o', color=c, ms=10); ax.plot([x, x], [5, 5 + d * 1.6], color=c, lw=1.4)
        ax.text(x, 5 + d * 2.0, str(a), ha='center', va='bottom' if up else 'top', weight='bold', color=c, fontsize=11)
        ax.text(x, 5 + d * 3.1, f'{t}\n{s}', ha='center', va='bottom' if up else 'top', color=INK, fontsize=7.6)
    ax.text(0, .1, 'La separación entre fechas no es proporcional al tiempo transcurrido', fontsize=7.4, color=MUTE)
    save(fig, 'linea-historia.png')

if want('mapa-tipos-test'):
    fig, ax = canvas(8.6, 4.3, 16, 8.6)
    box(ax, 8, 7.9, 3.4, .95, '¿Qué se pide?', INK, 10.5)
    box(ax, 4, 5.9, 5.6, 1.15, 'Rendimiento máximo\nhay respuestas correctas', P); box(ax, 12, 5.9, 5.6, 1.15, 'Comportamiento típico\nno hay aciertos ni fallos', A)
    arr(ax, (7, 7.35), (4.6, 6.6)); arr(ax, (9, 7.35), (11.4, 6.6))
    for x, t, c in ((2.1, 'Velocidad\nítems fáciles,\npoco tiempo', T), (5.9, 'Potencia\ndificultad creciente,\ntiempo amplio', T), (10.1, 'Personalidad\ny síntomas', Y), (13.9, 'Actitudes\ne intereses', Y)): box(ax, x, 3.6, 3.4, 1.5, t, c, 8.6)
    for a, b in ((3.2, 2.3), (4.8, 5.7), (11.2, 10.3), (12.8, 13.7)): arr(ax, (a, 5.25), (b, 4.45))
    ax.add_patch(FancyBboxPatch((.5, .45), 15, 1.6, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=MUTE))
    ax.text(8, 1.62, '¿Cómo se interpreta el resultado?', ha='center', va='center', weight='bold', color=INK, fontsize=9.5)
    ax.text(4.2, .95, 'Norma: frente a un grupo', ha='center', va='center', color=INK); ax.text(11.8, .95, 'Criterio: frente a un nivel de dominio', ha='center', va='center', color=INK)
    save(fig, 'mapa-tipos-test.png')

if want('norma-criterio'):
    fig, (a, b) = plt.subplots(1, 2, figsize=(8, 3.1)); x = np.linspace(14, 42, 300)
    a.plot(x, nrm(x, 28, 4), color=P, lw=2); m = x <= 32; a.fill_between(x[m], nrm(x[m], 28, 4), color=P, alpha=.25); a.axvline(32, color=A, lw=1.6, ymax=.95)
    a.text(32.6, .092, '32 puntos\npercentil 84', color=A, weight='bold', fontsize=9); a.set_ylim(0, .118); a.set_yticks([]); clean(a); a.spines['left'].set_visible(False); a.set_xlabel('Aciertos en el grupo (media 28, DT 4)'); a.set_title('Referido a la norma: «por encima de la media»')
    b.barh([0], [40], color='#E4E8EA', height=.45); b.barh([0], [32], color=P, height=.45); b.axvline(34, color=A, lw=2, ymin=.2, ymax=.78); b.text(34, .5, 'corte: 34', color=A, weight='bold', ha='center', fontsize=9); b.text(16, 0, '32 de 40', color='white', weight='bold', ha='center', va='center')
    b.set_ylim(-.6, .75); b.set_yticks([]); clean(b); b.spines['left'].set_visible(False); b.set_xlabel('Aciertos sobre 40'); b.set_title('Referido al criterio: «no alcanza el nivel»')
    note(a, 'Datos ficticios', -.3); save(fig, 'norma-criterio.png')

if want('fases-construccion'):
    fig, ax = canvas(9.2, 3.9, 20.2, 8.2)
    f = ['Marco\ngeneral', 'Definir la\nvariable', 'Especifi-\ncaciones', 'Construir\nlos ítems', 'Edición', 'Estudios\npiloto', 'Otros\ninstrumentos', 'Aplicación', 'Propiedades\npsicométricas', 'Versión\nfinal']
    for i, t in enumerate(f):
        r = i // 5; x = 2 + 4 * (i % 5); y = 5.6 - 3.5 * r; c = P if i < 3 else (G if i < 6 else A)
        box(ax, x, y, 3.2, 1.45, t, c, 9.2); ax.text(x - 1.55, y + .98, str(i + 1), color=c, weight='bold', fontsize=10)
        if i % 5 < 4: arr(ax, (x + 1.65, y), (x + 2.35, y))
    ax.plot([18, 18, 2, 2], [4.8, 3.95, 3.95, 3.6], color=MUTE, lw=1.4); arr(ax, (2, 3.75), (2, 2.9), MUTE); ax.plot([2, 2, 14], [1.3, .55, .55], color=A, lw=1.4, ls='--'); ax.plot([14, 19.85, 19.85, 14], [.55, .55, 7.0, 7.0], color=A, lw=1.4, ls='--'); arr(ax, (14, 7.1), (14, 6.4), A)
    ax.text(7.4, .55, 'si el piloto falla, se revisan los ítems', color=A, fontsize=8, ha='left', rotation=0, bbox=dict(fc='white', ec='none', pad=1.5))
    for x, t, c in ((2, 'Definir', P), (8.6, 'Construir', G), (14.4, 'Comprobar', A)): ax.add_patch(Rectangle((x - .1, 7.45), .5, .4, fc=c)); ax.text(x + .7, 7.65, t, va='center', color=INK, fontsize=9.5)
    save(fig, 'fases-construccion.png')

if want('tabla-especificaciones'):
    M = [[3, 3, 2], [2, 3, 1], [3, 2, 1]]; fig, ax = canvas(7, 3.2, 14, 6.6)
    for j, t in enumerate(('Antes', 'Durante', 'Después')): box(ax, 5.8 + 2.5 * j, 5.9, 2.35, .85, t, P)
    box(ax, 13, 5.9, 1.7, .85, 'Total', INK)
    for i, t in enumerate(('Preocupación', 'Tensión corporal', 'Evitación')):
        y = 4.7 - 1.15 * i; box(ax, 2.3, y, 4.2, 1, t, P)
        for j in range(3): box(ax, 5.8 + 2.5 * j, y, 2.35, 1, str(M[i][j]), {1: '#EAF3ED', 2: '#CFE5D7', 3: '#A9D1B7'}[M[i][j]], 12, INK)
        box(ax, 13, y, 1.7, 1, str(sum(M[i])), SOFT, 12, INK)
    box(ax, 2.3, 1.1, 4.2, .85, 'Total', INK)
    for j in range(3): box(ax, 5.8 + 2.5 * j, 1.1, 2.35, .85, str(sum(r[j] for r in M)), SOFT, 12, INK)
    box(ax, 13, 1.1, 1.7, .85, '20', A, 12); ax.text(.2, .15, 'Ejemplo ficticio: número de ítems por faceta y momento del examen', fontsize=7.4, color=MUTE)
    save(fig, 'tabla-especificaciones.png')

if want('amenazas-constructo'):
    fig, ax = canvas(7, 3.6, 14, 7.2); ax.set_aspect('equal')
    ax.add_patch(Circle((5, 3.5), 2.9, fc=P, alpha=.45)); ax.add_patch(Circle((9, 3.5), 2.9, fc=Y, alpha=.5))
    ax.text(3.6, 6.65, 'Constructo', color=P, weight='bold', ha='center', fontsize=11); ax.text(10.4, 6.65, 'Lo que mide el test', color='#A8741A', weight='bold', ha='center', fontsize=11)
    ax.text(3.95, 3.5, 'Infrarrepre-\nsentación:\nfacetas que\nfaltan', ha='center', va='center', fontsize=8.8); ax.text(7, 3.5, 'Medida\npertinente', ha='center', va='center', weight='bold', fontsize=8.8); ax.text(10.15, 3.5, 'Varianza\nirrelevante:\nlo que sobra', ha='center', va='center', fontsize=8.8)
    save(fig, 'amenazas-constructo.png')

if want('anatomia-item'):
    fig, ax = canvas(7.6, 3.1, 15, 6.4); ax.add_patch(FancyBboxPatch((.3, .4), 9.6, 5.5, boxstyle='round,pad=0.02,rounding_size=.25', fc=SOFT, ec=MUTE))
    ax.text(.8, 4.95, '¿Qué indica un índice de dificultad de 0,90?', weight='bold', color=INK, va='center', fontsize=9.6)
    for y, t, c in ((3.6, 'a) Que el ítem es muy fácil', G), (2.4, 'b) Que el ítem es muy difícil', INK), (1.2, 'c) Que el ítem discrimina muy bien', INK)): ax.text(1.2, y, t, color=c, va='center', weight='bold' if c == G else 'normal')
    for y, t, c in ((4.95, 'Enunciado', P), (3.6, 'Clave (correcta)', G), (1.8, 'Distractores', A)): box(ax, 12.8, y, 3.5, .9, t, c)
    arr(ax, (11, 4.95), (10, 4.95), P); arr(ax, (11, 3.6), (7.2, 3.6), G); arr(ax, (11, 1.9), (8.0, 2.4), A); arr(ax, (11, 1.7), (8.9, 1.25), A)
    save(fig, 'anatomia-item.png')

if want('modelo-tct'):
    fig, ax = canvas(7.2, 3.4, 12, 6.8)
    box(ax, 2, 5.4, 2.6, 1.2, 'X\nobservada', INK, 10); ax.text(3.95, 5.4, '=', fontsize=18, ha='center', va='center'); box(ax, 6, 5.4, 2.6, 1.2, 'V\nverdadera', P, 10); ax.text(7.95, 5.4, '+', fontsize=18, ha='center', va='center'); box(ax, 10, 5.4, 2.6, 1.2, 'E\nerror', A, 10)
    ax.text(.6, 3.7, 'En un grupo, la varianza se reparte igual:', color=INK, va='center')
    ax.add_patch(Rectangle((.6, 1.6), 8.64, 1.4, fc=P)); ax.add_patch(Rectangle((9.24, 1.6), 2.16, 1.4, fc=A))
    ax.text(4.9, 2.3, 'σ²V = 80 %', color='white', weight='bold', ha='center', va='center', fontsize=11); ax.text(10.32, 2.3, 'σ²E = 20 %', color='white', weight='bold', ha='center', va='center', fontsize=8.5)
    ax.text(6, .85, 'Coeficiente de fiabilidad = σ²V / σ²X = 0,80', ha='center', va='center', color=INK, weight='bold', fontsize=10.5)
    save(fig, 'modelo-tct.png')

if want('jerarquia-paralelismo'):
    fig, ax = canvas(7.2, 4.3, 14, 8.6)
    for i, (t, s, c) in enumerate((('Congenéricos', 'V relacionadas de forma lineal', '#DCE7EF'), ('Esencialmente tau-equivalentes', 'V difiere en una constante', '#B5CDDD'), ('Tau-equivalentes', 'misma V; la varianza de error puede diferir', '#7FA5BF'), ('Paralelos', 'misma V y misma varianza de error', P))):
        w, h = 13.4 - 1.6 * i, 8.2 - 2.0 * i; ax.add_patch(FancyBboxPatch((7 - w / 2, .2), w, h, boxstyle='round,pad=0.02,rounding_size=.3', fc=c, ec='white', lw=1.5))
        ax.text(7, h - .45, t, ha='center', va='center', weight='bold', color='white' if i > 1 else INK, fontsize=10); ax.text(7, h - 1.1, s, ha='center', va='center', color='white' if i > 1 else INK, fontsize=8.6)
    save(fig, 'jerarquia-paralelismo.png')

if want('metodos-fiabilidad'):
    fig, ax = canvas(8.4, 4, 16, 8)
    for j, t in enumerate(('Contenido\n(qué ítems)', 'Tiempo\n(cuándo)', 'Jueces\n(quién puntúa)')): box(ax, 8.4 + 3 * j, 7.2, 2.8, 1.1, t, INK, 8.8)
    for i, (t, r) in enumerate((('Formas paralelas', (1, 0, 0)), ('Test-retest', (0, 1, 0)), ('Formas paralelas en diferido', (1, 1, 0)), ('Dos mitades, alfa, omega', (1, 0, 0)), ('Acuerdo entre jueces', (0, 0, 1)))):
        y = 5.7 - 1.2 * i; box(ax, 3.4, y, 6.2, .95, t, P, 9.4)
        for j, v_ in enumerate(r): box(ax, 8.4 + 3 * j, y, 2.8, .95, 'recoge' if v_ else '—', A if v_ else SOFT, 9, 'white' if v_ else MUTE)
    save(fig, 'metodos-fiabilidad.png')

if want('alfa-longitud'):
    fig, ax = plt.subplots(figsize=(6, 3.5)); k = np.arange(2, 46); ax.plot(k, sb(.2, k), color=P, lw=2.2)
    for q in (5, 10, 20, 40): ax.plot(q, sb(.2, q), 'o', color=A, ms=7); ax.annotate(cm(sb(.2, q)), (q, sb(.2, q)), xytext=(4, -15), textcoords='offset points', color=A, weight='bold')
    ax.set(xlabel='Número de ítems', ylabel='Alfa', ylim=(.2, 1), xlim=(0, 46)); ax.set_title('Correlación media entre ítems fija en 0,20'); clean(ax); ax.grid(alpha=.2); save(fig, 'alfa-longitud.png')

if want('nunnally-cortes'):
    fig, ax = canvas(8.4, 2.7, 1, 1); ax.set_xlim(.58, 1.02); ax.set_ylim(0, 5.2)
    ax.add_patch(Rectangle((.6, 2.1), .4, .5, fc='#DCE7EF'))
    for v_, t, c, up in ((.7, 'Fases iniciales\nde investigación', Y, 1), (.8, 'Investigación\nbásica', G, 0), (.9, 'Mínimo en decisiones\nindividuales', A, 1), (.95, 'Deseable en decisiones\nindividuales', V, 0)):
        ax.plot([v_, v_], [1.6, 3.1], color=c, lw=3); ax.text(v_, 3.2 if up else 1.5, cm(v_) + '\n' + t if up else cm(v_) + '\n' + t, ha='center', va='bottom' if up else 'top', color=INK, fontsize=9, linespacing=1.3)
    ax.text(.6, 2.85, '0,60', ha='center', color=MUTE, fontsize=8.5); ax.text(1, 2.85, '1,00', ha='center', color=MUTE, fontsize=8.5); save(fig, 'nunnally-cortes.png')

if want('ic-puntuacion'):
    fig, ax = plt.subplots(figsize=(8, 2.7))
    for y, m, l, h, t, c in ((1, 130, 121.18, 138.82, 'Intervalo clásico', P), (0, 127.3, 118.89, 135.71, 'Con regresión a la media', A)):
        ax.plot([l, h], [y, y], color=c, lw=5, solid_capstyle='round'); ax.plot(m, y, 'o', color='white', mec=c, ms=10, mew=2.5); ax.text(101, y - .05, t, color=c, weight='bold', fontsize=9.5)
        ax.text(l - .6, y, f'{l:.0f}', ha='right', va='center'); ax.text(h + .6, y, f'{h:.0f}', va='center'); ax.text(m, y + .22, f'{m:g}'.replace('.', ','), ha='center', color=c, weight='bold')
    ax.axvline(100, color=MUTE, ls='--', lw=1); ax.text(100.4, -.52, 'media = 100', color=MUTE, fontsize=8.5); ax.set_ylim(-.6, 1.6); ax.set_xlim(98, 144); ax.set_yticks([]); clean(ax); ax.spines['left'].set_visible(False); ax.set_xlabel('Puntuación de CI (observada: 130; DT = 15; fiabilidad = 0,91)'); save(fig, 'ic-puntuacion.png')

if want('spearman-brown'):
    fig, ax = plt.subplots(figsize=(6, 3.5)); k = np.linspace(1, 5, 100)
    for r, c in ((.5, A), (.7, G), (.8, P)): ax.plot(k, sb(r, k), color=c, lw=2.2); ax.text(5.06, sb(r, 5), f'{cm(r)} → {cm(sb(r, 5))}', color=c, va='center', weight='bold', fontsize=9)
    ax.set(xlabel='Veces que se multiplica la longitud', ylabel='Fiabilidad', xlim=(1, 5.9), ylim=(.45, 1.0), xticks=[1, 2, 3, 4, 5]); clean(ax); ax.grid(alpha=.2); save(fig, 'spearman-brown.png')

if want('dificultad-varianza'):
    fig, ax = plt.subplots(figsize=(6, 3.4)); p = np.linspace(0, 1, 200); ax.plot(p, p * (1 - p), color=P, lw=2.4); ax.fill_between(p, p * (1 - p), color=P, alpha=.12); ax.plot(.5, .25, 'o', color=A, ms=8); ax.text(.5, .265, 'máximo: 0,25', ha='center', color=A, weight='bold')
    ax.text(.01, .205, 'ítem DIFÍCIL\n(casi nadie acierta)', color=INK, fontsize=8.8); ax.text(.99, .205, 'ítem FÁCIL\n(casi todos aciertan)', color=INK, fontsize=8.8, ha='right'); ax.set(xlabel='Índice de dificultad (p = proporción de aciertos)', ylabel='Varianza del ítem (p · q)', ylim=(0, .29), xlim=(0, 1)); clean(ax); save(fig, 'dificultad-varianza.png')

if want('distractores'):
    fig, ax = plt.subplots(figsize=(6, 3.4)); x = np.arange(3)
    for d, v_, c, l in ((-.2, (44, 6, 4), P, 'Grupo alto'), (.2, (18, 20, 16), Y, 'Grupo bajo')):
        for r in ax.bar(x + d, v_, .38, color=c, label=l): ax.text(r.get_x() + .19, r.get_height() + .7, f'{r.get_height():.0f}', ha='center', color=INK, weight='bold')
    ax.set_xticks(x); ax.xaxis.set_major_formatter(FuncFormatter(lambda v, p: ('A (clave)', 'B', 'C')[p] if p is not None and p < 3 else '')); ax.tick_params(axis='x', labelsize=10.5, colors=INK); ax.set_ylabel('Personas que la eligen'); ax.set_ylim(0, 50); ax.legend(frameon=False); clean(ax); note(ax, 'Datos ficticios (54 personas por grupo)', -.2); save(fig, 'distractores.png')

if want('dif-uniforme-no'):
    fig, axs = plt.subplots(1, 2, figsize=(8.4, 3.4), sharey=True); t = np.linspace(-3, 3, 200)
    for ax, R_, F_, s in ((axs[0], (1, 0), (1, .6), 'DIF uniforme: la ventaja no cambia de bando'), (axs[1], (1.4, 0), (.6, 0), 'DIF no uniforme: las curvas se cruzan')):
        ax.plot(t, ccf(t, *R_), color=P, lw=2.2, label='Grupo de referencia'); ax.plot(t, ccf(t, *F_), color=A, lw=2.2, ls='--', label='Grupo focal'); ax.set_title(s, fontsize=9.5); ax.set_xlabel('Nivel del rasgo (θ)'); clean(ax); ax.set_ylim(0, 1.02)
    axs[0].set_ylabel('Probabilidad de acertar'); axs[0].legend(frameon=False, fontsize=8.5, loc='upper left'); note(axs[0], y=-.28); save(fig, 'dif-uniforme-no.png')

if want('cinco-fuentes-validez'):
    fig, ax = canvas(7, 5, 14, 10); cx, cy = 7, 4.7
    ax.add_patch(Circle((cx, cy), 1.65, fc=INK)); ax.text(cx, cy, 'Interpretación\ny uso de las\npuntuaciones', color='white', weight='bold', ha='center', va='center', fontsize=9.2)
    for i, (t, c) in enumerate((('Contenido\n¿cubre el dominio?', P), ('Procesos de respuesta\n¿cómo llegan a contestar?', T), ('Estructura interna\n¿se agrupan los ítems\ncomo se esperaba?', G), ('Consecuencias\n¿qué efectos tiene usarlo?', A), ('Relación con otras\nvariables', V))):
        an = np.pi / 2 - i * 2 * np.pi / 5; x, y = cx + 4.85 * np.cos(an), cy + 4.0 * np.sin(an); box(ax, x, y, 4.2, 1.5, t, c, 8.4); u = np.array((cx - x, cy - y)); u = u / np.hypot(*u)
        s = {0: (7, 6.95), 1: (9.15, 5.5), 2: (8.75, 2.35), 3: (5.25, 2.35), 4: (4.85, 5.5)}[i]; arr(ax, (s[0], s[1] + (.3 if i == 0 else 0)), (cx - u[0] * 1.72, cy - u[1] * 1.72), MUTE)
    save(fig, 'cinco-fuentes-validez.png')

if want('validez-seleccion'):
    fig, ax = plt.subplots(figsize=(8, 3.9)); d = [('Entrevista estructurada', .51, .42), ('Muestras de trabajo', .54, .33), ('Capacidad cognitiva', .51, .31), ('Test de integridad', .41, .31), ('Responsabilidad', .31, .21), ('Años de experiencia', .18, .07)][::-1]
    for i, (t, a, b) in enumerate(d):
        ax.barh(i + .2, a, .36, color='#B9C6CF', label='Schmidt y Hunter (1998)' if i == 0 else None); ax.barh(i - .2, b, .36, color=A, label='Sackett et al. (2022)' if i == 0 else None); ax.text(a + .006, i + .2, cm(a), va='center', fontsize=8.6, color=INK); ax.text(b + .006, i - .2, cm(b), va='center', fontsize=8.6, color=A, weight='bold')
    ax.set_yticks([]); ax.set_xlim(0, .62); [ax.text(-.008, i, t, ha='right', va='center', color=INK, fontsize=9.5) for i, (t, *_) in enumerate(d)]; ax.set_xlabel('Validez media estimada (correlación con el desempeño)'); ax.legend(frameon=False, fontsize=8.8, loc='lower right'); clean(ax); save(fig, 'validez-seleccion.png')

if want('tabla-diagnostica'):
    fig, ax = canvas(7.4, 3.9, 15, 7.9)
    for x, t in ((5.2, 'Con trastorno\n(200)'), (9, 'Sin trastorno\n(800)')): box(ax, x, 7.1, 3.6, 1.1, t, INK)
    for y, t in ((5.3, 'Test +\n(340)'), (3.5, 'Test −\n(660)')): box(ax, 1.7, y, 2.7, 1.6, t, INK)
    for x, y, t, c in ((5.2, 5.3, 'VP\n180', G), (9, 5.3, 'FP\n160', A), (5.2, 3.5, 'FN\n20', A), (9, 3.5, 'VN\n640', G)): box(ax, x, y, 3.6, 1.6, t, c, 12)
    for x, y, t in ((13, 5.3, 'VPP\n180/340 = 0,53'), (13, 3.5, 'VPN\n640/660 = 0,97'), (5.2, 1.6, 'Sensibilidad\n180/200 = 0,90'), (9, 1.6, 'Especificidad\n640/800 = 0,80'), (13, 1.6, 'Eficacia\n820/1.000 = 0,82')): box(ax, x, y, 3.5, 1.4, t, SOFT, 9, INK, True, MUTE)
    ax.text(.4, .25, 'Datos ficticios: 1.000 personas, prevalencia del 20 %', fontsize=7.6, color=MUTE); save(fig, 'tabla-diagnostica.png')

if want('vpp-prevalencia'):
    fig, ax = plt.subplots(figsize=(6, 3.5)); p = np.linspace(.001, .999, 400); f = lambda p: .9 * p / (.9 * p + .2 * (1 - p)); ax.plot(p * 100, f(p), color=P, lw=2.3); ax.plot(p * 100, .8 * (1 - p) / (.8 * (1 - p) + .1 * p), color=G, lw=2.3); ax.text(84, .885, 'VPP', color=P, weight='bold'); ax.text(85, .68, 'VPN', color=G, weight='bold')
    for q in (.02, .2, .5): ax.plot(q * 100, f(q), 'o', color=A, ms=7); ax.annotate(cm(f(q)), (q * 100, f(q)), xytext=(8, -9), textcoords='offset points', color=A, weight='bold')
    ax.set(xlabel='Prevalencia (%)', ylabel='Valor predictivo', xlim=(0, 100), ylim=(0, 1.02)); ax.set_title('Sensibilidad 0,90 y especificidad 0,80'); clean(ax); ax.grid(alpha=.2); save(fig, 'vpp-prevalencia.png')

if want('roc'):
    fig, ax = plt.subplots(figsize=(4.3, 4.2)); x = np.linspace(-5, 6, 500); fp = 1 - stats.norm.cdf(x); tp = 1 - stats.norm.cdf(x, 1.6); ax.plot(fp, tp, color=P, lw=2.4); ax.fill_between(fp, tp, color=P, alpha=.1); ax.plot([0, 1], [0, 1], '--', color=MUTE); ax.text(.6, .52, 'azar (área 0,50)', color=MUTE, fontsize=8.5, rotation=42, ha='center', va='center')
    for c, t, dx, dy in ((.2, 'cribado', .04, -.06), (.8, 'equilibrado', .04, -.05), (1.7, 'confirmación', .05, -.03)):
        a, b = 1 - stats.norm.cdf(c), 1 - stats.norm.cdf(c, 1.6); ax.plot(a, b, 'o', color=A, ms=8); ax.text(a + dx, b + dy, t, color=A, weight='bold', fontsize=9)
    ax.set(xlabel='1 − especificidad', ylabel='Sensibilidad', xlim=(0, 1), ylim=(0, 1.02)); clean(ax); note(ax, y=-.2); save(fig, 'roc.png')

if want('mrmm'):
    fig, ax = canvas(7.4, 4.9, 15, 9.8); n_ = ['Ansiedad\nautoinforme', 'Ira\nautoinforme', 'Ansiedad\nobservador', 'Ira\nobservador']; M = {(0, 0): (.90, P), (1, 1): (.88, P), (2, 2): (.84, P), (3, 3): (.82, P), (1, 0): (.35, Y), (3, 2): (.32, Y), (2, 0): (.58, G), (3, 1): (.55, G), (3, 0): (.18, MUTE), (2, 1): (.20, MUTE)}
    for i in range(4): box(ax, 1.9, 7.6 - 1.45 * i, 3.4, 1.3, n_[i], INK, 8.8); box(ax, 5.2 + 2.75 * i, 9.0, 2.6, 1.1, n_[i], INK, 8)
    for (i, j), (v_, c) in M.items(): box(ax, 5.2 + 2.75 * j, 7.6 - 1.45 * i, 2.6, 1.3, cm(v_), c, 12)
    for x, y, t, c in ((.4, 1.35, 'Mismo rasgo, mismo método (fiabilidad)', P), (8, 1.35, 'Mismo rasgo, distinto método (convergente)', G), (.4, .5, 'Distinto rasgo, mismo método', Y), (8, .5, 'Distinto rasgo y distinto método', MUTE)): ax.add_patch(Rectangle((x, y - .2), .45, .45, fc=c)); ax.text(x + .65, y + .02, t, va='center', fontsize=7.8, color=INK)
    save(fig, 'mrmm.png')

if want('afe-afc'):
    fig, ax = canvas(8.6, 3.9, 20, 8.6)
    for o, t, full in ((0, 'Exploratorio: todo puede cargar en todo', True), (10.2, 'Confirmatorio: solo lo que dice la teoría', False)):
        ax.text(o + 4.8, 8.2, t, ha='center', weight='bold', color=INK, fontsize=10)
        for f, x, c in ((0, 2.5, P), (1, 7.1, A)):
            ax.add_patch(Circle((o + x, 6.2), .95, fc=c)); ax.text(o + x, 6.2, f'F{f + 1}', color='white', weight='bold', ha='center', va='center', fontsize=11)
            for i in range(6):
                main = i // 3 == f
                if full or main: arr(ax, (o + x + (.8 + 1.6 * i - x) * .2, 5.25), (o + .8 + 1.6 * i, 2.35), c if main else '#C5CCD1', lw=1.6 if main else 1, ms=9)
        ax.annotate('', (o + 6.15, 6.55), (o + 3.45, 6.55), arrowprops=dict(arrowstyle='<|-|>', color=MUTE, lw=1.4, shrinkA=0, shrinkB=0, connectionstyle='arc3,rad=-.35'))
        for i in range(6): box(ax, o + .8 + 1.6 * i, 1.8, 1.3, .95, f'Ítem {i + 1}', SOFT, 7.8, INK, False, MUTE)
    save(fig, 'afe-afc.png')

if want('normal-equivalencias'):
    fig, ax = plt.subplots(figsize=(8.4, 4.1)); x = np.linspace(-3.3, 3.3, 400); ax.plot(x, nrm(x), color=P, lw=2.2); ax.fill_between(x, nrm(x), color=P, alpha=.13)
    for z in range(-3, 4): ax.plot([z, z], [0, nrm(z)], color=P, lw=.8)
    for a, b, t in ((-1, 0, '34 %'), (0, 1, '34 %'), (-2, -1, '14 %'), (1, 2, '14 %'), (-3, -2, '2 %'), (2, 3, '2 %')): ax.text((a + b) / 2, .045 if abs(a + b) < 4 else .03, t, ha='center', color=INK, fontsize=8.8)
    for r, (t, f, c) in enumerate((('z', lambda z: f'{z:+d}'.replace('+0', '0').replace('-', '−'), INK), ('T', lambda z: str(50 + 10 * z), G), ('CI', lambda z: str(100 + 15 * z), A), ('Percentil', lambda z: {-3: '0,1', -2: '2', -1: '16', 0: '50', 1: '84', 2: '98', 3: '99,9'}[z], V))):
        y = -.045 - .055 * r; ax.text(-3.75, y, t, color=c, weight='bold', ha='right', va='center')
        for z in range(-3, 4): ax.text(z, y, f(z), ha='center', va='center', color=c, fontsize=9.6)
    ax.axis('off'); ax.set_xlim(-4.6, 3.6); ax.set_ylim(-.24, .42); save(fig, 'normal-equivalencias.png')

if want('cci-parametros'):
    fig, axs = plt.subplots(1, 3, figsize=(9, 3.1), sharey=True); t = np.linspace(-3, 3, 200)
    for ax, ti, cs in ((axs[0], 'b: dificultad (desplaza)', ((1, -1, 0, 'b = −1'), (1, 0, 0, 'b = 0'), (1, 1, 0, 'b = 1'))), (axs[1], 'a: discriminación (inclina)', ((.5, 0, 0, 'a = 0,5'), (1, 0, 0, 'a = 1'), (2, 0, 0, 'a = 2'))), (axs[2], 'c: pseudoazar (levanta el suelo)', ((1, 0, 0, 'c = 0'), (1, 0, .2, 'c = 0,20')))):
        for (a, b, c, l), co in zip(cs, (G, P, A) if len(cs) == 3 else (P, A)): ax.plot(t, ccf(t, a, b, c), color=co, lw=2.1, label=l)
        ax.axhline(.5, color=MUTE, lw=.7, ls=':'); ax.set_title(ti, fontsize=9.6); ax.set_xlabel('θ'); ax.set_ylim(0, 1.02); clean(ax); ax.legend(frameon=False, fontsize=8, loc='upper left', borderaxespad=0)
    axs[0].set_ylabel('Probabilidad de acertar'); save(fig, 'cci-parametros.png')

if want('cci-informacion'):
    fig, axs = plt.subplots(2, 1, figsize=(6, 5.2), sharex=True); t = np.linspace(-3, 3, 400)
    for c, co, l in ((0, P, 'Sin azar (c = 0)'), (.2, A, 'Con azar (c = 0,20)')):
        axs[0].plot(t, ccf(t, 1, 0, c), color=co, lw=2.2, label=l); i = info(t, 1, 0, c); axs[1].plot(t, i, color=co, lw=2.2); j = i.argmax(); axs[1].plot(t[j], i[j], 'o', color=co); axs[1].plot([t[j]] * 2, [0, i[j]], color=co, ls=':', lw=1.2)
    axs[1].annotate('máximo en θ = 0\n(0,72)', (0, .7225), xytext=(-2.75, .56), color=P, fontsize=9, arrowprops=dict(arrowstyle='-', color=P)); axs[1].annotate('máximo en θ = 0,16\n(0,49)', (.157, .492), xytext=(1.35, .5), color=A, fontsize=9, arrowprops=dict(arrowstyle='-', color=A))
    axs[0].set_ylabel('Probabilidad'); axs[1].set_ylabel('Información'); axs[1].set_xlabel('Nivel del rasgo (θ); dificultad del ítem b = 0'); axs[0].legend(frameon=False, fontsize=9); axs[0].set_ylim(0, 1.02); axs[1].set_ylim(0, .8); [clean(a) for a in axs]; save(fig, 'cci-informacion.png')

if want('ciclo-tai'):
    fig = plt.figure(figsize=(8, 3.8)); ax = fig.add_axes([0, 0, .56, 1]); ax.set_xlim(0, 10); ax.set_ylim(0, 8.4); ax.axis('off'); ax2 = fig.add_axes([.66, .22, .31, .6])
    pos = [(5, 7.4), (8.2, 5.2), (7.2, 2.6), (2.8, 2.6), (1.8, 5.2)]
    for (x, y), t, c in zip(pos, ('1. Estimación\ninicial de θ', '2. Elegir el ítem\nmás informativo', '3. La persona\nresponde', '4. Actualizar θ\ny su error', '5. ¿Se cumple\nla parada?'), (P, G, Y, P, A)): box(ax, x, y, 3.1, 1.25, t, c, 8.8)
    arr(ax, (6.4, 6.75), (7.6, 5.95)); arr(ax, (8.1, 4.5), (7.5, 3.35)); arr(ax, (5.6, 2.6), (4.4, 2.6)); arr(ax, (2.6, 3.35), (2.0, 4.5)); arr(ax, (3.45, 5.2), (6.55, 5.2)); ax.text(5, 5.45, 'no', color=A, weight='bold', ha='center'); arr(ax, (.45, 4.5), (.45, 1.2), A); ax.text(.6, 2.3, 'sí', color=A, weight='bold'); ax.text(.1, .7, 'Fin: puntuación con su error', fontsize=8.8, color=INK, weight='bold')
    n_ = np.arange(1, 9); e = np.array([.75, .65, .49, .44, .38, .35, .32, .30]); ax2.plot(n_, e, 'o-', color=P, ms=4); ax2.axhline(.3, color=A, ls='--'); ax2.text(1, .255, 'parada: 0,30', color=A, fontsize=8.5); ax2.set(ylim=(.2, .8), xlabel='Ítems aplicados', ylabel='Error típico'); clean(ax2); ax2.set_title('El error baja con cada ítem', fontsize=9.5); ax2.text(0, -.36, 'Caso simulado', transform=ax2.transAxes, fontsize=7.4, color=MUTE)
    _comma(fig); fig.savefig(f'{OUT}/ciclo-tai.png', dpi=200); plt.close(fig); print('ok ciclo-tai.png')
