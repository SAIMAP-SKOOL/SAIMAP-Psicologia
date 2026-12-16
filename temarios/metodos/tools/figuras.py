"""Figuras propias del temario de Métodos y Diseños de Investigación. python3 tools/figuras.py → img/*"""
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


if want('ciclo-investigacion'):
    fig, ax = canvas(6.4, 5.4, 12, 10.2)
    L = [('Pregunta', P), ('Antecedentes', P), ('Hipótesis', V), ('Diseño', A), ('Datos', G), ('Análisis', G), ('Informe', Y)]
    pts = [(6 + 4.2 * np.sin(2 * np.pi * i / 7), 5.1 + 4 * np.cos(2 * np.pi * i / 7)) for i in range(7)]
    for i, (n, c) in enumerate(L): box(ax, *pts[i], 2.5, .95, n, c, 10, INK if c == Y else 'white')
    for i in range(7):
        a, b = np.array(pts[i]), np.array(pts[(i + 1) % 7]); d = b - a
        k = min(1.42 / max(abs(d[0]), 1e-9), .62 / max(abs(d[1]), 1e-9)); arr(ax, tuple(a + d * k), tuple(b - d * k), MUTE)
    txt(ax, 6, 5.3, 'Cada respuesta\nabre nuevas\npreguntas', 11, P, w='bold'); save(fig, 'ciclo-investigacion.png')

if want('arbol-disenos'):
    fig, ax = canvas(9.6, 5.2, 19, 10)
    box(ax, 9.5, 9.2, 6, 1, '¿Se manipula la VI?', INK, 11)
    box(ax, 5, 6.9, 5, 1, '¿A quién se estudia?', P, 9.5); box(ax, 14.5, 6.9, 5.4, 1, '¿De dónde salen los datos?', P, 9.5)
    arr(ax, (7.6, 8.65), (5.4, 7.5)); arr(ax, (11.4, 8.65), (14, 7.5)); txt(ax, 5.7, 8.25, 'Sí', 10, G, w='bold'); txt(ax, 13.4, 8.25, 'No', 10, A, w='bold')
    soft(ax, 1.9, 4.4, 3.2, 1.3, 'Uno o pocos casos,\nmedidas repetidas', P); soft(ax, 6.6, 4.4, 4, 1.3, 'Grupos: ¿asignación\naleatoria?', P)
    arr(ax, (4.2, 6.35), (2.3, 5.1)); arr(ax, (5.6, 6.35), (6.4, 5.1))
    for x, t, c in [(1.9, 'Caso único', V), (5, 'Experimento', G), (8.5, 'Cuasi-\nexperimento', Y)]: box(ax, x, 1.3, 2.9, 1.2, t, c, 9.5, INK if c == Y else 'white')
    arr(ax, (1.9, 3.7), (1.9, 2)); arr(ax, (6.1, 3.7), (5.1, 2)); arr(ax, (7.3, 3.7), (8.4, 2)); txt(ax, 5.1, 2.95, 'Sí', 9.5, G, w='bold'); txt(ax, 8.4, 2.95, 'No', 9.5, A, w='bold')
    for x, q, t, c in [(11.6, 'Observar\nconducta', 'Observación', T), (14.7, 'Preguntar a\nuna muestra', 'Encuesta', T), (17.6, 'Comparar\ndiferencias\nprevias', 'Ex post\nfacto', A)]:
        soft(ax, x, 4.4, 2.5, 1.5, q, MUTE, 8.8); arr(ax, (14.5 + (x - 14.5) * .35, 6.35), (x, 5.2)); arr(ax, (x, 3.6), (x, 2)); box(ax, x, 1.3, 2.6, 1.2, t, c, 9.5)
    save(fig, 'arbol-disenos.png')

if want('tipos-variables'):
    fig, ax = canvas(7, 4.4, 14, 9)
    box(ax, 2.2, 4.2, 3, 1.2, 'VI\n(causa)', P); box(ax, 11.8, 4.2, 3, 1.2, 'VD\n(efecto)', G); arr(ax, (3.8, 4.2), (10.2, 4.2), lw=2.2)
    box(ax, 7, 1.2, 3.4, 1.1, 'Mediadora\n(el camino)', T); arr(ax, (3.3, 3.5), (5.4, 1.7), T); arr(ax, (8.7, 1.7), (10.8, 3.5), T)
    box(ax, 7, 7.9, 3.4, 1.1, 'Confundida', A); arr(ax, (5.3, 7.5), (2.6, 4.95), A); arr(ax, (8.7, 7.5), (11.5, 4.95), A)
    box(ax, 7, 5.95, 3.4, 1, 'Moderadora', Y, tc=INK); arr(ax, (7, 5.4), (7, 4.35), Y)
    save(fig, 'tipos-variables.png')

if want('consentimiento'):
    fig, ax = canvas(7, 3.7, 14, 7.4)
    for i, (h, c, L) in enumerate([('Antes', P, ['Comité de ética', 'Información clara', 'Consentimiento', 'Asentimiento\ndel menor']), ('Durante', G, ['Retirada libre', 'Vigilar el malestar', 'Datos protegidos']), ('Después', A, ['Explicación final', 'Aclarar el engaño,\nsi lo hubo', 'Confidencialidad'])]):
        x = 2.4 + i * 4.6; box(ax, x, 6.7, 3.8, .95, h, c, 11)
        for j, t in enumerate(L): soft(ax, x, 5.2 - j * 1.45, 3.8, 1.1, t, c, 9)
        if i < 2: arr(ax, (x + 2, 6.7), (x + 2.6, 6.7), MUTE)
    save(fig, 'consentimiento.png')

if want('dag-tres-papeles'):
    fig, ax = canvas(9.4, 3.7, 21, 8)
    def nd(x, y, t, c): ax.add_patch(Circle((x, y), .75, fc=c, ec='none')); txt(ax, x, y, t, 12, 'white', w='bold')
    D = [(3.4, 'Confundido', 'C', A, 'Influye en X y en Y', 'Ajustar', G), (10.5, 'Mediador', 'M', T, 'Está en el camino de X a Y', 'No ajustar para el\nefecto total', Y), (17.6, 'Colisionador', 'K', V, 'X e Y influyen en él', 'No ajustar', A)]
    for x, h, l, c, d, r, rc in D:
        txt(ax, x, 7.5, h, 12, c, w='bold'); nd(x, 5.6, l, c); nd(x - 2.3, 3.2, 'X', P); nd(x + 2.3, 3.2, 'Y', P)
        a, b = (x - .65, 5), (x - 1.75, 3.85); e, f = (x + .65, 5), (x + 1.75, 3.85)
        if l == 'C': arr(ax, a, b); arr(ax, e, f)
        elif l == 'M': arr(ax, b, a); arr(ax, e, f)
        else: arr(ax, b, a); arr(ax, f, e)
        txt(ax, x, 1.95, d, 9); box(ax, x, .7, 4.8, 1.15, r, rc, 9.5, INK if rc == Y else 'white')
    save(fig, 'dag-tres-papeles.png')

if want('max-min-con'):
    fig, ax = canvas(7, 3.8, 14, 7.6)
    for i, (h, v, c, d) in enumerate([('MAXIMIZAR', 'Varianza primaria\n(la debida a la VI)', G, 'Niveles de la VI\nbien separados'), ('MINIMIZAR', 'Varianza de error\n(aleatoria)', Y, 'Medidas fiables y\nprocedimiento estándar'), ('CONTROLAR', 'Varianza secundaria\n(sistemática y ajena)', A, 'Asignación aleatoria\no bloques')]):
        x = 2.4 + i * 4.6; box(ax, x, 6.7, 4.1, 1, h, c, 11, INK if c == Y else 'white'); soft(ax, x, 4.4, 4.1, 1.7, v, c, 9.3, True); arr(ax, (x, 3.4), (x, 2.5), c); soft(ax, x, 1.5, 4.1, 1.5, d, MUTE, 9)
    save(fig, 'max-min-con.png')

if want('bloques-aleatorios'):
    fig, ax = canvas(7, 4.2, 14, 8.6)
    txt(ax, 3.8, 8.1, 'Bloques según ansiedad', 10, INK, w='bold'); txt(ax, 9.4, 8.1, 'Tratamiento', 10, P, w='bold'); txt(ax, 12.4, 8.1, 'Control', 10, MUTE, w='bold')
    for i, (n, c) in enumerate([('Baja', G), ('Media', Y), ('Alta', A)]):
        y = 6.3 - i * 2.5; ax.add_patch(Rectangle((.2, y - 1), 13.6, 2, fc=SOFT, ec='none')); txt(ax, 1.3, y, n, 10.5, w='bold')
        for k in range(4): ax.add_patch(Circle((2.9 + k * .95, y), .36, fc=c, ec=P if k in (i, 3) else MUTE, lw=2.6))
        arr(ax, (6.4, y), (8.2, y)); txt(ax, 7.3, y + .42, 'azar', 9, st='italic')
        for k in range(2): ax.add_patch(Circle((8.95 + k * .95, y), .36, fc=c, ec=P, lw=2.6)); ax.add_patch(Circle((11.95 + k * .95, y), .36, fc=c, ec=MUTE, lw=2.6))
    save(fig, 'bloques-aleatorios.png')

if want('seleccion-vs-asignacion'):
    fig, ax = canvas(7, 4, 14, 8)
    txt(ax, 8.6, 7.6, '¿Asignación aleatoria a las condiciones?', 10.5, w='bold'); txt(ax, 5.9, 6.9, 'Sí', 10.5, G, w='bold'); txt(ax, 11.3, 6.9, 'No', 10.5, A, w='bold')
    txt(ax, 1.5, 3.5, '¿Muestra\naleatoria de la\npoblación?', 10, w='bold'); txt(ax, 2.9, 5, 'Sí', 10.5, G, w='bold'); txt(ax, 2.9, 1.8, 'No', 10.5, A, w='bold')
    for x, y, t, c in [(3.3, 3.5, 'Causa y población\n(poco frecuente)', '#DCEDE2'), (8.7, 3.5, 'Describir la población,\nsin atribuir causa', '#E6EEF4'), (3.3, .3, 'Causa en esta muestra;\ngeneralizar exige\nmás argumentos', '#FBF1DC'), (8.7, .3, 'Ni causa ni población\ngarantizadas\npor el diseño', '#F6E1DC')]: cell(ax, x, y, 5.2, 3, t, c, 9.8)
    save(fig, 'seleccion-vs-asignacion.png')

if want('cuatro-valideces'):
    fig, ax = canvas(7, 4.6, 14, 9.2)
    box(ax, 7, 4.6, 3.4, 1.7, 'Una\nconclusión', INK, 11)
    for x, y, h, q, c in [(2.9, 7.6, 'Conclusión estadística', '¿Hay relación\ny de qué tamaño?', P), (11.1, 7.6, 'Interna', '¿Es la VI la causa\nen este estudio?', G), (2.9, 1.6, 'De constructo', '¿Se manipula y se mide\nlo que se dice?', V), (11.1, 1.6, 'Externa', '¿Vale para otras personas,\ncontextos y momentos?', A)]:
        box(ax, x, y + .75, 5.2, .9, h, c, 10); soft(ax, x, y - .6, 5.2, 1.4, q, c, 9.3)
        arr(ax, (7 + (x - 7) * .28, 4.6 + (.9 if y > 5 else -.9)), (x + (1.5 if x < 7 else -1.5), y + (-1.4 if y > 5 else 1.3)), MUTE)
    save(fig, 'cuatro-valideces.png')

if want('regresion-media'):
    rng = np.random.default_rng(7); n = 350; a = rng.normal(0, 1, n); b = .8 * a + .6 * rng.normal(0, 1, n); X, Z = 100 + 15 * a, 100 + 15 * b
    fig, ax = plt.subplots(figsize=(6.2, 4.8)); ax.scatter(X, Z, s=11, color=P, alpha=.3, lw=0); t = np.array([55, 145])
    ax.plot(t, t, '--', color=MUTE, lw=1.3); ax.plot(t, 100 + .8 * (t - 100), color=A, lw=2)
    ax.plot([130, 130], [55, 124], ':', color=INK); ax.plot([55, 130], [124, 124], ':', color=INK); ax.plot(130, 124, 'o', color=A, ms=8)
    ax.annotate('primera 130 →\nsegunda esperada 124', (130, 124), (101, 137), fontsize=9.5, ha='center', color=INK, arrowprops=dict(arrowstyle='->', color=INK))
    ax.text(66, 57, 'igual puntuación', fontsize=8.5, color=MUTE, rotation=43); ax.text(57, 78, 'puntuación\nesperada', fontsize=8.5, color=A)
    ax.set_xlim(55, 145); ax.set_ylim(55, 145); ax.set_xlabel('Primera medida'); ax.set_ylabel('Segunda medida'); clean(ax); note(ax, SIM, -.17); save(fig, 'regresion-media.png')

if want('registro-intervalos'):
    fig, ax = plt.subplots(figsize=(9.2, 3.5)); ax.set_xlim(-24, 116); ax.set_ylim(-.9, 4); ax.axis('off'); on = [0, 2, 3, 6, 8]
    for k in range(10): ax.add_patch(Rectangle((k * 10, 2.5), 10, .8, fc=SOFT, ec=MUTE)); ax.add_patch(Rectangle((k * 10, 1.3), 10, .8, fc=A if k in on else 'white', ec=MUTE)); ax.add_patch(Rectangle((k * 10, .1), 10, .8, fc='white', ec=MUTE)); ax.text(k * 10, 3.45, f'{k * 10}', fontsize=8, ha='center', color=MUTE)
    for k in on: ax.add_patch(Rectangle((k * 10 + 3, 2.5), 4, .8, fc=P, ec='none'))
    ax.text(100, 3.45, '100 s', fontsize=8, ha='center', color=MUTE)
    for y, l, v, c in [(2.9, 'Conducta real', '20 %', P), (1.7, 'Intervalo parcial', '50 %', A), (.5, 'Intervalo total', '0 %', INK)]: ax.text(-2, y, l, ha='right', va='center', fontsize=10); ax.text(103, y, v, va='center', fontsize=12, weight='bold', color=c)
    ax.text(0, -.6, FIC + ': el niño habla 4 s en cinco de los diez intervalos', fontsize=8, color=MUTE); save(fig, 'registro-intervalos.png')

if want('kappa-paradoja'):
    fig, axs = plt.subplots(1, 2, figsize=(9, 4))
    for ax, v, t, k, c in [(axs[0], (40, 10, 5, 45), 'Acuerdo 85 %', 'κ = 0,70', G), (axs[1], (90, 4, 5, 1), 'Acuerdo 91 %', 'κ = 0,13', A)]:
        ax.set_xlim(0, 10.25); ax.set_ylim(0, 9.4); ax.axis('off'); ax.text(6.1, 8.9, 'Observador 2', ha='center', fontsize=10, weight='bold'); ax.text(.35, 4.9, 'Observador 1', rotation=90, va='center', ha='center', fontsize=10, weight='bold')
        for j, s_ in enumerate(['Sí', 'No']): ax.text(4.1 + j * 4, 8, s_, ha='center', fontsize=10); ax.text(1.5, 6.1 - j * 2.7, s_, ha='center', fontsize=10)
        for j, n in enumerate(v): cell(ax, 2.1 + (j % 2) * 4, 4.8 - (j // 2) * 2.7, 4, 2.7, str(n), '#E6EEF4' if j in (0, 3) else 'white', 16, bold=True)
        ax.text(4.1, .9, t, ha='center', fontsize=11); ax.text(8.1, .9, k, ha='center', fontsize=14, weight='bold', color=c)
    note(axs[0], FIC + '; N = 100 en cada tabla. En azul, los acuerdos', -.02); save(fig, 'kappa-paradoja.png')

if want('notacion-disenos'):
    fig, ax = canvas(9.4, 4.5, 19, 9)
    for i, (l, t, c) in enumerate([('R', 'asignación aleatoria', G), ('NR', 'asignación no aleatoria', A), ('C', 'asignación por punto de corte', V), ('X', 'tratamiento', P), ('O', 'medida', T)]): box(ax, 1, 8 - i * 1.65, 1.3, 1.1, l, c, 13); txt(ax, 2, 8 - i * 1.65, t, 9.8, ha='left')
    for i, (h, r1, r2) in enumerate([('Experimento, solo postest', ['R', '', 'X', 'O'], ['R', '', '–', 'O']), ('Experimento, pre-post', ['R', 'O', 'X', 'O'], ['R', 'O', '–', 'O']), ('Cuasiexperimento con control no equivalente', ['NR', 'O', 'X', 'O'], ['NR', 'O', '–', 'O'])]):
        y = 7.4 - i * 2.95; ax.add_patch(Rectangle((8.4, y - 1.3), 10.4, 2.75, fc=SOFT, ec='none')); txt(ax, 8.8, y + 1, h, 9.8, ha='left', w='bold')
        for r, yy in ((r1, y + .25), (r2, y - .75)):
            for k, s_ in enumerate(r): txt(ax, 9.6 + k * 1.9, yy, s_, 12.5, {'R': G, 'NR': A, 'X': P, 'O': T}.get(s_, MUTE), w='bold')
        txt(ax, 16.2, y + .25, 'experimental', 8.8, ha='left'); txt(ax, 16.2, y - .75, 'control', 8.8, ha='left')
    save(fig, 'notacion-disenos.png')

if want('grupos-control'):
    fig, ax = canvas(7.2, 4.6, 14.4, 9.2)
    txt(ax, 3.2, 8.7, 'Se compara con…', 10, w='bold'); txt(ax, 10.3, 8.7, 'Si el tratamiento gana, aún podría deberse a…', 10, w='bold')
    for i, (a_, b_, c) in enumerate([('Lista de espera', 'atención, expectativas, trato\no efectos de esperar', A), ('Tratamiento habitual', 'diferencias de dosis, atención\no novedad', Y), ('Placebo o atención', 'expectativas, si uno de los dos\nresulta más creíble', T), ('Control activo creíble', 'poco más que el componente\nespecífico que se evalúa', G)]):
        y = 7.2 - i * 2; box(ax, 3.2, y, 5.2, 1.3, a_, c, 10, INK if c == Y else 'white'); arr(ax, (6, y), (6.9, y), MUTE); soft(ax, 10.6, y, 7, 1.45, b_, c, 9.3)
    save(fig, 'grupos-control.png')

if want('orden-arrastre'):
    fig, axs = plt.subplots(1, 2, figsize=(9.2, 4), sharey=True)
    for ax, A_, B_, t in [(axs[0], (10, 12), (12, 10), 'Efecto de orden: +2 en segunda posición'), (axs[1], (10, 10), (14, 10), 'Arrastre asimétrico: +4 solo de A hacia B')]:
        x = np.array([0, 1, 2.3]); va, vb = list(A_) + [np.mean(A_)], list(B_) + [np.mean(B_)]
        for k in range(3):
            for d, v, c in ((-.18, va[k], P), (.18, vb[k], A)): ax.bar(x[k] + d, v, .34, color=c, alpha=1 if k == 2 else .6); ax.text(x[k] + d, v + .2, f'{v:g}', ha='center', fontsize=10, weight='bold')
        ax.axhline(10, color=MUTE, ls='--', lw=1); ax.set_xticks(x); ax.set_xticklabels(['Orden AB', 'Orden BA', 'Promedio']); ax.set_title(t, weight='bold'); ax.set_ylim(0, 16.5); clean(ax)
    axs[0].set_ylabel('Puntuación media'); axs[0].legend(handles=[plt.Rectangle((0, 0), 1, 1, color=P), plt.Rectangle((0, 0), 1, 1, color=A)], labels=['Condición A', 'Condición B'], frameon=False, fontsize=9, loc='upper left', ncol=2)
    note(axs[0], FIC + '. Línea discontinua: valor real de ambas condiciones (10)', -.18); save(fig, 'orden-arrastre.png')

if want('cuadrado-latino'):
    fig, ax = canvas(6, 4.6, 12, 9.2); C = dict(A=P, B=A, C=G, D=Y)
    for k in range(4): txt(ax, 4 + k * 2.1, 8.6, f'{k + 1}.ª', 11, w='bold')
    for i, r in enumerate(['ABDC', 'BCAD', 'CDBA', 'DACB']):
        txt(ax, 1.3, 7.2 - i * 2, f'Grupo {i + 1}', 10.5, w='bold')
        for k, l in enumerate(r):
            box(ax, 4 + k * 2.1, 7.2 - i * 2, 1.5, 1.5, l, C[l], 15, INK if l == 'D' else 'white')
            if k: arr(ax, (4 + k * 2.1 - 1.4, 7.2 - i * 2), (4 + k * 2.1 - .7, 7.2 - i * 2), MUTE, ms=9)
    save(fig, 'cuadrado-latino.png')

if want('interacciones'):
    fig, axs = plt.subplots(1, 3, figsize=(9.6, 3.7), sharey=True)
    for ax, (a1, b1, a2, b2), t, s_ in zip(axs, [(10, 14, 12, 16), (10, 12, 12, 20), (10, 16, 16, 10)], ['Sin interacción', 'Interacción ordinal', 'Interacción cruzada'], ['Efecto de A: 4 y 4', 'Efecto de A: 2 y 8', 'Efecto de A: +6 y −6']):
        ax.plot([0, 1], [a1, b1], 'o-', color=P, lw=2.2, ms=7, label='b1'); ax.plot([0, 1], [a2, b2], 's--', color=A, lw=2.2, ms=7, label='b2')
        for x, y, c, d in [(0, a1, P, -1.3), (1, b1, P, -1.3 if b1 < b2 else .7), (0, a2, A, .7), (1, b2, A, .7 if b2 > b1 else -1.3)]: ax.text(x, y + d, str(y), ha='center', color=c, weight='bold')
        ax.set_xlim(-.3, 1.3); ax.set_ylim(6, 23); ax.set_xticks([0, 1]); ax.set_xticklabels(['a1', 'a2']); ax.set_title(t, weight='bold'); ax.text(.5, 6.6, s_, ha='center', fontsize=9.3, color=INK); clean(ax)
    axs[0].set_ylabel('Media de la VD'); axs[0].legend(frameon=False, loc='upper left', ncol=2); note(axs[0], FIC, -.18); save(fig, 'interacciones.png')

if want('techo-interaccion'):
    fig, ax = plt.subplots(figsize=(6.2, 4.3)); ax.axhspan(20, 25, color='#F1EDE6'); ax.axhline(20, color=INK, lw=1.2); ax.text(-.2, 20.3, 'Máximo de la escala: 20', fontsize=9)
    ax.plot([0, 1], [10, 16], 'o-', color=P, lw=2.2, ms=7); ax.plot([0, 1], [17, 23], 's:', color=A, lw=1.6, ms=6, alpha=.6); ax.plot([0, 1], [17, 20], 's-', color=A, lw=2.2, ms=7)
    ax.text(1.06, 16, 'b1: +6', color=P, va='center', weight='bold'); ax.text(1.06, 20, 'b2 observado: +3', color=A, va='center', weight='bold', bbox=dict(fc='white', ec='none', pad=1)); ax.text(1.06, 23, 'b2 real: +6', color=A, va='center')
    ax.set_xlim(-.25, 1.75); ax.set_ylim(7, 25); ax.set_xticks([0, 1]); ax.set_xticklabels(['a1', 'a2']); ax.set_ylabel('Media de la VD'); clean(ax); note(ax, FIC, -.15); save(fig, 'techo-interaccion.png')

if want('solomon'):
    fig, ax = canvas(7.2, 3.9, 14.4, 7.8); col = {'R': G, 'O': T, 'X': P, '–': MUTE}
    for k, h in enumerate(['', 'Pre', 'Trat.', 'Post']): txt(ax, 1.9 + k * 1.2, 7.3, h, 9, w='bold')
    for i, r in enumerate([('R', 'O', 'X', 'O'), ('R', 'O', '–', 'O'), ('R', '', 'X', 'O'), ('R', '', '–', 'O')]):
        y = 6.1 - i * 1.6; txt(ax, .6, y, f'G{i + 1}', 10)
        for k, s_ in enumerate(r): txt(ax, 1.9 + k * 1.2, y, s_, 14, col.get(s_, INK), w='bold')
    arr(ax, (6.2, 3.7), (7.3, 3.7), MUTE); txt(ax, 11.2, 7.3, 'Análisis de los postests', 9.5, w='bold'); txt(ax, 10.2, 6.3, 'Con X', 9.5, P, w='bold'); txt(ax, 12.8, 6.3, 'Sin X', 9.5, MUTE, w='bold'); txt(ax, 8.2, 4.8, 'Con\npretest', 9); txt(ax, 8.2, 2.5, 'Sin\npretest', 9)
    for j, g in enumerate(['G1', 'G2', 'G3', 'G4']): cell(ax, 9 + (j % 2) * 2.6, 3.7 - (j // 2) * 2.2, 2.6, 2.2, g, '#E6EEF4' if j % 2 == 0 else 'white', 13, bold=True)
    save(fig, 'solomon.png')

if want('cruzado-anidado'):
    fig, axs = plt.subplots(1, 2, figsize=(9.2, 3.6))
    for ax, t in zip(axs, ['Cruzado', 'Anidado']):
        ax.set_xlim(0, 12); ax.set_ylim(0, 7); ax.axis('off'); ax.set_title(t, weight='bold', fontsize=12)
        box(ax, 3, 5.6, 4, 1.1, 'Terapia A', P, 10.5); box(ax, 9, 5.6, 4, 1.1, 'Terapia B', A, 10.5)
    for k, x in enumerate((2.4, 6, 9.6)):
        ax = axs[0]; ax.add_patch(Circle((x, 1.8), .65, fc=SOFT, ec=INK)); txt(ax, x, 1.8, f'T{k + 1}', 10, w='bold')
        for q, c in ((3, P), (9, A)): ax.plot([q, x], [5, 2.5], color=c, lw=1.5)
    for k, x in enumerate((1.3, 3, 4.7, 7.3, 9, 10.7)):
        ax = axs[1]; ax.add_patch(Circle((x, 1.8), .65, fc=SOFT, ec=INK)); txt(ax, x, 1.8, f'T{k + 1}', 10, w='bold'); ax.plot([3 if k < 3 else 9, x], [5, 2.5], color=P if k < 3 else A, lw=1.5)
    txt(axs[0], 6, .4, 'Cada terapeuta aplica las dos terapias', 9.3); txt(axs[1], 6, .4, 'Cada terapeuta aplica solo una', 9.3); save(fig, 'cruzado-anidado.png')

if want('patrones-gcne'):
    fig, axs = plt.subplots(1, 4, figsize=(9.8, 3.4), sharey=True)
    for i, (ax, e, c, t) in enumerate(zip(axs, [(10, 16), (10, 14), (14, 20), (10, 16)], [(10, 10), (16, 16), (10, 13), (14, 14)], ['1. Parten igual', '2. Se acercan', '3. Se separan', '4. Se cruzan'])):
        ax.plot([0, 1], e, 'o-', color=A, lw=2.2, ms=6, label='Tratado'); ax.plot([0, 1], c, 's--', color=P, lw=2.2, ms=6, label='Control')
        for v, o in ((e, c), (c, e)):
            for x in (0, 1):
                if v is c and v[x] == o[x]: continue
                ax.text(x, v[x] + (.6 if v[x] >= o[x] else -1.5), str(v[x]), ha='center', fontsize=9, color=A if v is e else P, weight='bold')
        ax.set_xlim(-.35, 1.35); ax.set_ylim(6, 24); ax.set_yticks([8, 12, 16, 20, 24]); ax.set_xticks([0, 1]); ax.set_xticklabels(['pre', 'post']); ax.set_title(t, weight='bold'); clean(ax)
    axs[0].legend(frameon=False, fontsize=8.5, loc='upper left'); axs[0].set_ylabel('Media de la VD'); note(axs[0], FIC, -.2); save(fig, 'patrones-gcne.png')

if want('discontinuidad-regresion'):
    rng = np.random.default_rng(3); x = rng.uniform(1, 9, 220); f = lambda q, t: 10 + .8 * q + 4 * t; y = f(x, x <= 5) + rng.normal(0, 1, 220)
    fig, ax = plt.subplots(figsize=(6.4, 4.4))
    for m, c, r, t, l in ((x <= 5, A, (1, 5), 1, 'Con beca'), (x > 5, P, (5, 9), 0, 'Sin beca')): ax.scatter(x[m], y[m], s=14, color=c, alpha=.35, lw=0); q = np.array(r); ax.plot(q, f(q, t), color=c, lw=2.6, label=l)
    ax.axvline(5, color=INK, ls='--', lw=1); ax.annotate('', (5.12, 14), (5.12, 18), arrowprops=dict(arrowstyle='<->', color=INK, lw=1.5)); ax.text(5.3, 18.6, 'Salto: 4 puntos', fontsize=10, weight='bold'); ax.text(4.9, 9.3, 'corte = 5', ha='right', fontsize=9)
    ax.set_ylim(8.8, 21.5); ax.set_xlabel('Nota previa'); ax.set_ylabel('Rendimiento posterior'); ax.legend(frameon=False, loc='lower right', fontsize=9); clean(ax); note(ax, SIM, -.18); save(fig, 'discontinuidad-regresion.png')

if want('serie-interrumpida'):
    rng = np.random.default_rng(11); m = np.arange(1, 25); t = 50 + .4 * m + rng.normal(0, .9, 24); p_ = m > 12; t = t - p_ * (7 + .9 * (m - 13)); c = 42 + .4 * m + rng.normal(0, .9, 24)
    fig, ax = plt.subplots(figsize=(9, 3.9)); ax.plot(m, t, 'o-', color=A, lw=1.6, ms=5, label='Región con la medida'); ax.plot(m, c, 's-', color=P, lw=1.6, ms=4.5, label='Región de control')
    q = np.array([13, 24]); ax.plot(q, 50 + .4 * q, ':', color=A, lw=2); ax.text(24.2, 59.6, 'tendencia\nprevista', fontsize=8.5, color=A, va='center'); ax.axvline(12.5, color=INK, ls='--', lw=1.1); ax.text(12.3, 63.5, 'Intervención', ha='right', fontsize=9.5)
    ax.set_xlim(.5, 26.5); ax.set_ylim(38, 66); ax.set_xticks([1, 6, 12, 18, 24]); ax.set_xlabel('Mes'); ax.set_ylabel('Casos por mes'); ax.legend(frameon=False, loc='upper left', fontsize=9); clean(ax); note(ax, SIM, -.2); save(fig, 'serie-interrumpida.png')

if want('abab'):
    D = [[9, 8, 10, 9, 9, 10], [6, 5, 4, 3, 3], [6, 8, 8, 9, 8], [5, 4, 3, 2, 2]]; fig, ax = plt.subplots(figsize=(9, 3.6)); s_ = 1
    for i, d in enumerate(D):
        q = np.arange(s_, s_ + len(d)); ax.plot(q, d, 'o-', color=P if i % 2 == 0 else A, lw=2, ms=7); ax.text(q.mean(), 11.6, ['A1 · Línea base', 'B1 · Intervención', 'A2 · Retirada', 'B2 · Intervención'][i], ha='center', fontsize=10, weight='bold', color=P if i % 2 == 0 else A); s_ += len(d)
        if i < 3: ax.axvline(s_ - .5, color=MUTE, ls='--', lw=1.1)
    ax.set_ylim(0, 12.6); ax.set_xlim(.3, 21.7); ax.set_xticks(range(1, 22, 2)); ax.set_xlabel('Sesión'); ax.set_ylabel('Conductas por sesión'); clean(ax); note(ax, SIM, -.21); save(fig, 'abab.png')

if want('linea-base-multiple'):
    rng = np.random.default_rng(5); fig, axs = plt.subplots(3, 1, figsize=(9, 5.4), sharex=True); x = np.arange(1, 23)
    for ax, s_, l, b0 in zip(axs, (7, 12, 17), ('Conducta 1', 'Conducta 2', 'Conducta 3'), (8, 9, 8)):
        y = np.where(x < s_, b0 + rng.integers(-1, 2, 22), np.maximum(2, b0 - 2 * (x - s_ + 1)) + rng.integers(0, 2, 22)); m = x < s_
        ax.plot(x[m], y[m], 'o-', color=P, lw=1.8, ms=5.5); ax.plot(x[~m], y[~m], 'o-', color=A, lw=1.8, ms=5.5); ax.axvline(s_ - .5, color=INK, ls='--', lw=1.2); ax.set_ylim(0, 11.5); ax.set_ylabel('Frecuencia'); ax.text(1, 1, l, ha='left', fontsize=10, weight='bold'); ax.text(s_ - .3, 10.3, f'desde la sesión {s_}', fontsize=8.5, color=A); clean(ax)
    axs[0].text(1, 10.5, 'Línea base', color=P, fontsize=9.5, weight='bold'); axs[2].set_xlabel('Sesión'); axs[2].set_xticks(range(1, 23, 3)); note(axs[2], SIM, -.42); save(fig, 'linea-base-multiple.png')

if want('casos-controles-cohorte'):
    fig, ax = canvas(9.2, 4.2, 18.4, 8.4)
    txt(ax, .2, 7.9, 'Casos y controles', 11.5, A, 'left', w='bold'); box(ax, 14.8, 6.6, 4.8, .95, 'Casos (con trastorno)', A, 9.5); box(ax, 14.8, 5.3, 4.8, .95, 'Controles (sin trastorno)', MUTE, 9.5); soft(ax, 3.6, 5.95, 5, 1.5, '¿Hubo exposición\nantes?', A, 10); arr(ax, (12.2, 5.95), (6.4, 5.95), A, lw=2.4, ms=18); txt(ax, 9.3, 6.5, 'se mira hacia atrás', 9.3)
    txt(ax, .2, 3.9, 'Cohorte', 11.5, P, 'left', w='bold'); box(ax, 3.6, 2.8, 5, .95, 'Con exposición', P, 9.5); box(ax, 3.6, 1.5, 5, .95, 'Sin exposición', MUTE, 9.5); soft(ax, 14.8, 2.15, 4.8, 1.5, '¿Quién desarrolla\nel trastorno?', P, 10); arr(ax, (6.4, 2.15), (12.2, 2.15), P, lw=2.4, ms=18); txt(ax, 9.3, 2.7, 'se sigue hacia delante', 9.3)
    ax.add_patch(FancyArrowPatch((1, .45), (17.4, .45), arrowstyle='-|>', mutation_scale=13, color=INK)); txt(ax, 9.2, .05, 'tiempo', 9); save(fig, 'casos-controles-cohorte.png')

if want('edad-cohorte-momento'):
    fig, ax = canvas(7, 4.5, 14, 9)
    for k, y_ in enumerate((2020, 2025, 2030)): txt(ax, 5.3 + k * 3, 8.4, str(y_), 11, w='bold')
    for i, c in enumerate((1990, 2000, 2010)):
        txt(ax, 1.9, 6.8 - i * 2, f'Cohorte {c}', 10.5, w='bold')
        for k, y_ in enumerate((2020, 2025, 2030)): cell(ax, 3.8 + k * 3, 5.8 - i * 2, 3, 2, f'{y_ - c} años', '#FBF1DC' if y_ - c == 30 else '#DCEDE2' if y_ - c == 20 else 'white', 11.5)
    arr(ax, (3.9, 1.4), (12.7, 1.4), P, lw=2.2); txt(ax, 8.3, .95, 'Fila: longitudinal (mismas personas)', 9.5, P, w='bold')
    arr(ax, (13.2, 7.7), (13.2, 1.9), A, lw=2.2); ax.text(13.7, 4.8, 'Columna: transversal', rotation=270, ha='center', va='center', fontsize=9.5, color=A, weight='bold')
    txt(ax, 8.3, .3, 'Mismo color: misma edad en épocas distintas (desfase temporal)', 8.8); save(fig, 'edad-cohorte-momento.png')

if want('muestreos'):
    rng = np.random.default_rng(4); fig, axs = plt.subplots(1, 4, figsize=(9.8, 3.3)); g = [(i, j) for j in range(6) for i in range(8)]; CC = [P, G, Y]
    for q, (ax, t) in enumerate(zip(axs, ['Aleatorio simple', 'Sistemático (1 de cada 4)', 'Estratificado', 'Conglomerados'])):
        ax.set_xlim(-.8, 7.8); ax.set_ylim(-.9, 5.9); ax.axis('off'); ax.set_aspect('equal'); ax.set_title(t, weight='bold', fontsize=10)
        if q == 0: sel = set(rng.choice(48, 12, replace=False)); col = [P] * 48
        elif q == 1: sel = set(range(2, 48, 4)); col = [P] * 48
        elif q == 2: col = [CC[j // 2] for i, j in g]; sel = {int(z) for s_ in range(3) for z in rng.choice([k for k, (i, j) in enumerate(g) if j // 2 == s_], 4, replace=False)}
        else: col = [[P, G, Y][(i * 5 + j * 2 + i // 3) % 3] for i, j in g]; sel = {k for k, (i, j) in enumerate(g) if (i // 2, j // 3) in ((0, 1), (2, 0))}
        for k, (i, j) in enumerate(g): ax.add_patch(Circle((i, j), .36 if k in sel else .27, fc=col[k], alpha=1 if k in sel else .22, ec=INK if k in sel else 'none', lw=1.4))
        if q == 2: [ax.plot([-.6, 7.6], [y_, y_], color=MUTE, lw=.8) for y_ in (1.5, 3.5)]
        if q == 3: [ax.add_patch(Rectangle((2 * a - .5, 3 * b - .5), 2, 3, fc='none', ec=MUTE, lw=.9)) for a in range(4) for b in range(2)]
    fig.text(.02, .03, 'Los puntos con borde son las personas elegidas (12 de 48). Esquema ilustrativo', fontsize=8, color=MUTE); save(fig, 'muestreos.png')

if want('margen-error'):
    fig, ax = plt.subplots(figsize=(6.2, 4)); e = np.linspace(.95, 5.3, 200); ax.plot(e, 9604 / e ** 2, color=P, lw=2.4)
    for q, n in ((1, '9.604'), (2, '2.401'), (3, '1.068'), (4, '601'), (5, '385')): ax.plot(q, 9604 / q ** 2, 'o', color=A, ms=7); ax.text(q + .09, 9604 / q ** 2 + 260, n, fontsize=10, weight='bold')
    ax.set_xlim(.7, 5.6); ax.set_ylim(0, 10700); ax.set_xticks([1, 2, 3, 4, 5]); ax.set_xticklabels([f'±{k} %' for k in range(1, 6)]); ax.set_yticks([0, 2500, 5000, 7500, 10000]); ax.set_yticklabels(['0', '2.500', '5.000', '7.500', '10.000']); ax.set_xlabel('Margen de error (confianza del 95 %, p = 0,5)'); ax.set_ylabel('Personas necesarias'); clean(ax); note(ax, 'Cálculo propio: muestreo aleatorio simple en una población muy grande', -.19); save(fig, 'margen-error.png')

if want('literary-digest'):
    fig, axs = plt.subplots(1, 2, figsize=(7.4, 3.9), gridspec_kw=dict(width_ratios=[1, 1.25])); ax = axs[0]
    for i, (v, l) in enumerate(((10, '10 millones'), (2.4, '2,4 millones'))): ax.bar(i, v, .6, color=(MUTE, P)[i]); ax.text(i, v + .25, l, ha='center', fontsize=9.5, weight='bold')
    ax.set_xticks([0, 1]); ax.set_xticklabels(['Enviadas', 'Devueltas']); ax.set_ylim(0, 11.8); ax.set_yticks([]); ax.spines['left'].set_visible(False); ax.set_title('Papeletas', weight='bold'); clean(ax); ax = axs[1]
    for i, (v, c) in enumerate(((54, MUTE), (41, A), (61, G))): ax.bar(i, v, .62, color=c); ax.text(i, v + 1.3, f'{v} %', ha='center', fontsize=10.5, weight='bold')
    ax.set_xticks([0, 1, 2]); ax.set_xticklabels(['Landon\n(pronóstico)', 'Roosevelt\n(pronóstico)', 'Roosevelt\n(resultado)'], fontsize=9); ax.set_ylim(0, 72); ax.set_yticks([]); ax.spines['left'].set_visible(False); ax.set_title('Elecciones de EE. UU., 1936', weight='bold'); clean(ax)
    note(axs[0], 'Datos: Lusinchi (2012)', -.24); save(fig, 'literary-digest.png')
