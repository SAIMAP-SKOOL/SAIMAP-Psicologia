"""Figuras propias del temario de Intervención y Tratamientos Psicológicos. python3 tools/figuras.py → img/*"""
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

# U1 · Frank
if want('fig-frank-ingredientes'):
    fig, ax = canvas(7.2, 4.2, 12, 7)
    box(ax, 6, 3.5, 3.6, 1.5, 'Expectativa de\nmejoría y\nremoralización', A, 9.2)
    for (x, y, t, c) in [(2.4, 6.0, 'Relación de confianza\ncon carga emocional', P), (9.6, 6.0, 'Entorno de curación\n(lugar y rol reconocidos)', G),
                         (2.4, 1.0, 'Esquema explicativo\n(«mito»)', V), (9.6, 1.0, 'Ritual o procedimiento\ncoherente con el esquema', Y)]:
        box(ax, x, y, 4.2, 1.3, t, c, 8.6, tc=INK if c == Y else 'white'); arr(ax, (x + (1.6 if x < 6 else -1.6), y + (-.65 if y > 3.5 else .65)), (6 + (-1.3 if x < 6 else 1.3), 3.5 + (.6 if y > 3.5 else -.6)), MUTE)
    note(ax, 'Esquema a partir de Frank y Frank (1991). Esquema ilustrativo, no datos', y=-.04)
    save(fig, 'fig-frank-ingredientes.png')

# U2 · tres olas
if want('fig-tres-olas'):
    fig, ax = canvas(8.4, 3.6, 13, 6)
    ax.plot([.5, 12.6], [3, 3], color=MUTE, lw=2)
    def X(yr): return .5 + (yr - 1950) / 75 * 12.1
    for a, b, t, c in [(1950, 1961, '1.ª ola · conductual', P), (1961, 1990, '2.ª ola · cognitiva', G), (1990, 2015, '3.ª ola · contextual', V), (2015, 2025, 'Transdiagn.', Y)]:
        ax.add_patch(Rectangle((X(a), 3.12), X(b) - X(a) - .05, .72, color=c)); txt(ax, (X(a) + X(b)) / 2, 3.48, t.replace(' · ', '\n'), 7.4, 'white' if c != Y else INK, weight='bold')
    ev = [(1953, 'Skinner:\nScience and\nHuman Behavior', 1), (1958, 'Wolpe:\ninhibición\nrecíproca', 0), (1962, 'Ellis:\nlibro de\nla TREC', 1), (1979, 'Beck et al.:\nterapia cognitiva\nde la depresión', 0),
          (1991, 'FAP', 1), (1993, 'DBT', 0), (1999, 'ACT', 1), (2002, 'MBCT', 0), (2004, 'Hayes:\n«tercera ola»', 1), (2017, 'Protocolo\nUnificado\n(ECA)', 0)]
    for yr, t, up in ev:
        x = X(yr); ax.plot([x, x], [3, 3.9 if up else 2.1], color=INK, lw=.8); ax.plot([x], [3], 'o', color=INK, ms=4)
        txt(ax, x, 4.05 if up else 1.95, f'{yr}\n{t}', 7.2, INK, va='bottom' if up else 'top')
    for yr in (1950, 1975, 2000, 2025): txt(ax, X(yr), 2.75, str(yr), 7, MUTE)
    note(ax, y=-.02)
    save(fig, 'fig-tres-olas.png')

# U3 · fases
if want('fig-fases-proceso'):
    fig, ax = canvas(8.2, 2.8, 14, 4.6)
    st = [('Evaluación y\nformulación', P), ('Devolución\ny contrato', T), ('Intervención', G), ('Prevención\nde recaídas', Y), ('Seguimiento', V)]
    for i, (t, c) in enumerate(st):
        x = 1.4 + i * 2.8; box(ax, x, 3.2, 2.4, 1.3, t, c, 8.8, tc=INK if c == Y else 'white')
        if i < 4: arr(ax, (x + 1.25, 3.2), (x + 1.55, 3.2))
    ax.add_patch(FancyArrowPatch((1.0, 1.4), (12.8, 1.4), arrowstyle='-|>', mutation_scale=14, color=A, lw=2))
    txt(ax, 6.9, .9, 'Monitorización continua del progreso y de la alianza (medidas sesión a sesión)', 8.2, A, weight='bold')
    note(ax, y=-.04)
    save(fig, 'fig-fases-proceso.png')

# U3 · dosis
if want('fig-howard-dosis'):
    s = np.linspace(0, 52, 300)
    k = -np.log(.5) / 8
    y = 1 - np.exp(-k * s * (1 - .0072 * (s - 8)))  # curva suavizada
    xs = np.array([0, 1, 2, 4, 8, 13, 26, 52]); ys = np.array([0, .12, .22, .35, .50, .60, .75, .84])
    from numpy import interp
    fig, ax = plt.subplots(figsize=(6.4, 3.4))
    xx = np.linspace(0, 52, 200); ax.plot(xx, 100 * np.interp(np.log1p(xx), np.log1p(xs), ys), color=P, lw=2.4)
    for sx, sy in [(8, 50), (26, 75)]:
        ax.plot([sx], [sy], 'o', color=A, ms=8); ax.plot([sx, sx], [0, sy], ls=':', color=A); ax.plot([0, sx], [sy, sy], ls=':', color=A)
        ax.annotate(f'≈{sy} % en la sesión {sx}', (sx, sy), xytext=(sx + 3, sy - 14), fontsize=8.6, color=A, weight='bold')
    ax.set_xlim(0, 52); ax.set_ylim(0, 100); ax.set_xlabel('Número de sesiones'); ax.set_ylabel('% de pacientes que mejoran'); clean(ax)
    note(ax, 'Curva esquemática trazada a partir de los dos puntos publicados por Howard et al. (1986)', y=-.3)
    save(fig, 'fig-howard-dosis.png')

# U4 · relación-resultado
if want('fig-relacion-resultado'):
    d = [('Alianza\n(Flückiger et al., 2018)', .278, P), ('Alianza en internet\n(k = 23)', .275, T), ('Empatía\n(Elliott et al., 2018)', .28, G)]
    fig, ax = plt.subplots(figsize=(6.6, 3.0))
    b = ax.barh([x[0] for x in d][::-1], [x[1] for x in d][::-1], color=[x[2] for x in d][::-1], height=.55)
    for r, (_, v, _) in zip(b, d[::-1]): ax.text(v + .008, r.get_y() + r.get_height() / 2, 'r = ' + dec(v, 3 if v in (.278, .275) else 2), va='center', fontsize=9, weight='bold', color=INK)
    ax.set_xlim(0, .45); ax.set_xticks([0, .1, .2, .3, .4]); comma(ax.xaxis); ax.set_xlabel('Correlación con el resultado de la terapia'); clean(ax)
    ax.text(.0, -.42, 'r ≈ 0,28 equivale a ≈ 8 % de varianza compartida (r² ≈ 0,077)', transform=ax.transAxes, fontsize=8, color=A, weight='bold')
    save(fig, 'fig-relacion-resultado.png')

# U5 · espiral
if want('fig-mtt-espiral'):
    fig, ax = canvas(7.2, 4.2, 12.4, 7.2)
    st = [('Precontemplación', A), ('Contemplación', Y), ('Preparación', T), ('Acción', G), ('Mantenimiento', P)]
    pos = [(1.9, 1.0), (4.0, 2.4), (6.1, 3.8), (8.2, 5.2), (10.3, 6.4)]
    for i, ((n, c), (x, y)) in enumerate(zip(st, pos)):
        box(ax, x, y, 3.0, .8, n, c, 8.4, tc=INK if c == Y else 'white')
        if i < 4: arr(ax, (x + .6, y + .45), (pos[i + 1][0] - .9, pos[i + 1][1] - .45), INK, rad=-.3)
    arr(ax, (8.6, 4.75), (4.6, 1.95), A, ls='--', rad=-.25, lw=1.6); arr(ax, (10.6, 5.95), (6.6, 3.35), A, ls='--', rad=-.25, lw=1.6)
    txt(ax, 9.8, 2.6, 'Recaída: se vuelve a un estadio\nprevio y se reinicia el ciclo,\nnormalmente con lo aprendido', 7.8, A, weight='bold')
    note(ax, 'Modelo en espiral a partir de Prochaska y DiClemente. Esquema ilustrativo, no datos', y=-.03)
    save(fig, 'fig-mtt-espiral.png')

# U5 · balance decisional
if want('fig-balance-decisional'):
    x = np.arange(5); pros = [.25, .45, .62, .72, .78]; contras = [.62, .58, .45, .35, .3]
    fig, ax = plt.subplots(figsize=(6.4, 3.2))
    ax.plot(x, pros, 'o-', color=G, lw=2.2, label='Pros del cambio'); ax.plot(x, contras, 's-', color=A, lw=2.2, label='Contras del cambio')
    ax.axvspan(1, 2, color=Y, alpha=.18); ax.text(1.5, .86, 'cruce', ha='center', fontsize=8.4, color=INK, weight='bold')
    ax.set_xticks(x); ax.set_xticklabels(['Precon-\ntemplación', 'Contem-\nplación', 'Prepa-\nración', 'Acción', 'Manteni-\nmiento'], fontsize=8)
    ax.set_yticks([]); ax.set_ylabel('Peso percibido'); ax.set_ylim(.1, .95); ax.legend(frameon=False, fontsize=8, loc='lower right'); clean(ax)
    note(ax, y=-.33)
    save(fig, 'fig-balance-decisional.png')

# U6 · EM
if want('fig-em-escalera'):
    fig, ax = canvas(8.2, 4.4, 14, 7.6)
    ax.add_patch(FancyBboxPatch((.3, .3), 8.6, 6.9, boxstyle='round,pad=0.02,rounding_size=.3', fc=SOFT, ec=MUTE, lw=1, ls='--'))
    txt(ax, 4.6, 6.8, 'Espíritu: colaboración · aceptación · compasión · evocación', 8.4, V, weight='bold')
    for i, (t, c) in enumerate([('1 · Vincular', P), ('2 · Enfocar', T), ('3 · Evocar', G), ('4 · Planificar', Y)]):
        box(ax, 1.9 + i * 1.95, 1.9 + i * 1.1, 2.0, .9, t, c, 8.6, tc=INK if c == Y else 'white')
    box(ax, 4.6, .9, 7.8, .75, 'OARS: preguntas abiertas · afirmaciones · reflejos · resúmenes', MUTE, 8.2)
    box(ax, 11.6, 5.0, 4.2, 1.7, 'Discurso preparatorio\nDARN\ndeseo · capacidad ·\nrazones · necesidad', G, 8)
    box(ax, 11.6, 2.4, 4.2, 1.7, 'Discurso movilizador\nCAT\ncompromiso · activación ·\ndar pasos', A, 8)
    arr(ax, (11.6, 4.1), (11.6, 3.3), INK)
    note(ax, 'Esquema a partir de Miller y Rollnick (2013). Esquema ilustrativo, no datos', y=-.03)
    save(fig, 'fig-em-escalera.png')

# U7 · TRCC
if want('fig-trcc'):
    fig, ax = canvas(6.6, 4.2, 11, 7)
    pts = [(5.5, 5.8, 'Deseo', '«Quiero que me\ntengan en cuenta»', P), (2.0, 1.3, 'Respuesta del otro', '«Mi jefa no me\nconsulta»', A), (9.0, 1.3, 'Respuesta del self', '«Me callo y\nme resiento»', G)]
    for i in range(3):
        a, b = pts[i], pts[(i + 1) % 3]; arr(ax, (a[0] + (b[0] - a[0]) * .22, a[1] + (b[1] - a[1]) * .22), (a[0] + (b[0] - a[0]) * .78, a[1] + (b[1] - a[1]) * .78), MUTE, lw=1.8)
    for x, y, t, e, c in pts:
        box(ax, x, y, 3.3, 1.5, t + '\n' + e, c, 8.2)
    txt(ax, 5.5, 3.2, 'Patrón que se repite\nen distintas relaciones\n(también con el terapeuta)', 7.8, INK)
    note(ax, 'Tema Relacional Conflictivo Central (Luborsky, 1984); ejemplo propio. Esquema ilustrativo', y=-.04)
    save(fig, 'fig-trcc.png')

# U8 · jerarquía DS
if want('fig-ds-jerarquia'):
    it = [('Ver un avión en una película', 10), ('Hablar de un viaje con amigos', 20), ('Reservar el billete', 35), ('Hacer la maleta la víspera', 45),
          ('Llegar al aeropuerto', 60), ('Esperar en la puerta de embarque', 70), ('Despegue', 85), ('Turbulencias en pleno vuelo', 95)]
    fig, ax = plt.subplots(figsize=(6.8, 3.6))
    cols = [G if v < 40 else (Y if v < 70 else A) for _, v in it]
    b = ax.barh(range(len(it)), [v for _, v in it], color=cols, height=.65)
    ax.set_yticks(range(len(it))); ax.set_yticklabels([t for t, _ in it], fontsize=8)
    for r, (_, v) in zip(b, it): ax.text(v + 1.5, r.get_y() + r.get_height() / 2, str(v), va='center', fontsize=8, color=INK)
    ax.set_xlim(0, 110); ax.set_xlabel('Unidades subjetivas de ansiedad (USA, 0–100)'); clean(ax)
    ax.text(.42, .12, 'Relajación + presentación imaginada,\nde abajo arriba. No se sube de ítem\nhasta que su USA es baja.', transform=ax.transAxes, fontsize=7.8, color=P, weight='bold')
    note(ax, 'Jerarquía de ejemplo (miedo a volar). Esquema ilustrativo, no datos', y=-.3)
    save(fig, 'fig-ds-jerarquia.png')

# U8 · aprendizaje inhibitorio
if want('fig-aprendizaje-inhibitorio'):
    fig, ax = canvas(7.8, 4.2, 13, 7)
    txt(ax, 3.2, 6.5, 'Habituación (visión clásica)', 9, MUTE, weight='bold'); txt(ax, 9.8, 6.5, 'Aprendizaje inhibitorio (Craske et al., 2014)', 9, P, weight='bold')
    box(ax, 1.6, 4.8, 2.4, .9, 'Estímulo', MUTE, 8.4); box(ax, 4.8, 4.8, 2.4, .9, 'Peligro', MUTE, 8.4); arr(ax, (2.85, 4.8), (3.55, 4.8), MUTE, ls=':'); txt(ax, 3.2, 3.9, 'la asociación\n«se borra»', 7.8, MUTE)
    box(ax, 8.2, 5.2, 2.4, .9, 'Estímulo', P, 8.4); box(ax, 11.6, 5.7, 2.4, .8, 'Peligro', A, 8.2); box(ax, 11.6, 4.3, 2.4, .8, 'No peligro', G, 8.2)
    arr(ax, (9.45, 5.35), (10.35, 5.65), A); arr(ax, (9.45, 5.05), (10.35, 4.4), G); txt(ax, 9.9, 3.5, 'las dos asociaciones conviven;\nla nueva compite con la original', 7.8, INK)
    for i, t in enumerate(['Violar\nexpectativas', 'Variabilidad\nde estímulos', 'Retirar conductas\nde seguridad', 'Exponer en\nvarios contextos']):
        box(ax, 1.9 + i * 3.1, 1.3, 2.9, 1.1, t, Y, 7.6, tc=INK)
    txt(ax, 6.5, 2.35, 'Estrategias para potenciar la exposición', 8.4, INK, weight='bold')
    note(ax, y=-.03)
    save(fig, 'fig-aprendizaje-inhibitorio.png')

# U10 · ABCDE
if want('fig-abcde'):
    fig, ax = canvas(8.4, 3.4, 15, 5.6)
    it = [('A', 'Acontecimiento\nactivador', 'Suspendo un\nexamen', MUTE), ('B', 'Creencia\n(irracional)', '«Debo aprobarlo\ntodo; si no,\nsoy un fracaso»', A), ('C', 'Consecuencias', 'Hundimiento,\nevito estudiar', V),
          ('D', 'Debate\no disputa', '¿Dónde está escrito\nque debo? ¿Un examen\nme define entero?', P), ('E', 'Nueva filosofía\neficaz', '«Prefiero aprobar;\nfallar es malo,\nno terrible»', G)]
    for i, (L, t, e, c) in enumerate(it):
        x = 1.5 + i * 3.0; box(ax, x, 4.4, 2.6, 1.3, L + '\n' + t, c, 8.6); txt(ax, x, 2.4, e, 7.8, INK)
        if i < 4: arr(ax, (x + 1.35, 4.4), (x + 1.65, 4.4))
    txt(ax, 4.5, .9, 'El cambio se dirige a B, no a A', 8.6, A, weight='bold')
    note(ax, 'Ejemplo propio. Esquema ilustrativo, no datos', y=-.03)
    save(fig, 'fig-abcde.png')

# U10 · Beck niveles
if want('fig-beck-niveles'):
    fig, ax = canvas(7.4, 4.2, 12.4, 7)
    ax.add_patch(plt.Polygon([[1.0, 4.9], [7.6, 4.9], [6.6, .4], [2.0, .4]], color='#E6EEF4'))
    ax.plot([0, 8.6], [5.3, 5.3], color=T, lw=1.2, ls='--'); txt(ax, 8.0, 5.55, 'consciencia', 7.4, T)
    box(ax, 4.3, 6.1, 5.4, .8, 'Pensamientos automáticos', P, 8.6)
    box(ax, 4.3, 3.6, 5.0, 1.1, 'Creencias intermedias\n(actitudes, reglas, supuestos)', T, 8.4)
    box(ax, 4.3, 1.4, 4.0, 1.1, 'Creencias nucleares\n(esquemas)', V, 8.6)
    arr(ax, (4.3, 2.0), (4.3, 3.0), MUTE); arr(ax, (4.3, 4.2), (4.3, 5.65), MUTE)
    txt(ax, 10.4, 6.2, 'Triada cognitiva', 8.8, A, weight='bold')
    for (x, y, t) in [(10.4, 5.0, 'Yo'), (9.2, 3.0, 'Mundo'), (11.6, 3.0, 'Futuro')]: box(ax, x, y, 1.6, .7, t, A, 8.4)
    ax.plot([10.4, 9.2, 11.6, 10.4], [5.0, 3.0, 3.0, 5.0], color=A, lw=1, zorder=0)
    txt(ax, 10.4, 1.9, 'visión negativa\nen la depresión', 7.6, INK)
    note(ax, 'Esquema a partir de Beck et al. (1979) y J. Beck (1995). Esquema ilustrativo', y=-.03)
    save(fig, 'fig-beck-niveles.png')

# U10 · Young
if want('fig-esquemas-young'):
    D = [('Desconexión\ny rechazo', P, ['Abandono', 'Desconfianza\ny abuso', 'Privación\nemocional', 'Defectuosidad\ny vergüenza', 'Aislamiento\nsocial']),
         ('Autonomía\ndeteriorada', G, ['Dependencia\ne incompetencia', 'Vulnerabilidad\nal daño', 'Apego confuso,\nyo inmaduro', 'Fracaso']),
         ('Límites\ndeficitarios', Y, ['Grandiosidad', 'Autocontrol\ninsuficiente']),
         ('Tendencia\nhacia el otro', V, ['Subyugación', 'Autosacrificio', 'Búsqueda de\naprobación']),
         ('Sobrevigilancia\ne inhibición', A, ['Negatividad\ny pesimismo', 'Inhibición\nemocional', 'Metas\ninalcanzables', 'Castigo'])]
    fig, ax = canvas(8.6, 4.8, 15, 8.4)
    for i, (t, c, es) in enumerate(D):
        x = 1.5 + i * 3.0; box(ax, x, 7.6, 2.8, 1.1, t, c, 8.4, tc=INK if c == Y else 'white')
        for j, e in enumerate(es): box(ax, x, 6.2 - j * 1.3, 2.6, 1.05, e, SOFT, 7.4, tc=INK, bold=False, ec=c)
    note(ax, '18 esquemas en 5 dominios (Young, Klosko y Weishaar, 2003). Esquema ilustrativo', y=-.02)
    save(fig, 'fig-esquemas-young.png')

# U10 · declive TCC
if want('fig-tcc-declive'):
    rng = np.random.default_rng(3); yr = rng.uniform(1977, 2014, 60); ef = np.where(yr < 1995, 2.3 - (yr - 1977) * .06, 1.15) + rng.normal(0, .3, 60)
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(7.6, 3.1), sharey=True)
    for a in (a1, a2): a.scatter(yr, ef, s=12, color=MUTE, alpha=.7); clean(a); a.set_xlabel('Año de publicación', fontsize=8)
    a1.plot([1977, 2014], [2.25, .95], color=A, lw=2.4); a1.set_title('Lectura 1: caída lineal\n(Johnsen y Friborg, 2015)', fontsize=8.6)
    a2.plot([1977, 1995], [2.3, 1.22], color=P, lw=2.4); a2.plot([1995, 2014], [1.15, 1.15], color=P, lw=2.4); a2.set_title('Lectura 2: caída antigua y meseta\n(Ljótsson et al., 2017)', fontsize=8.6)
    a1.set_ylabel('Tamaño del efecto'); a1.set_yticks([])
    note(a1, 'Datos simulados. Esquema ilustrativo, no datos', y=-.42)
    save(fig, 'fig-tcc-declive.png')

# U11 · Minuchin
if want('fig-minuchin-limites'):
    fig, axs = plt.subplots(1, 4, figsize=(8.6, 2.9))
    def fam(ax, title, style, col, extra=None):
        ax.set_xlim(0, 4); ax.set_ylim(0, 4.2); ax.axis('off'); ax.set_title(title, fontsize=8.6, color=INK)
        for x, y, t in [(1, 3.1, 'M'), (3, 3.1, 'P'), (1, .9, 'H1'), (3, .9, 'H2')]:
            ax.add_patch(Circle((x, y), .42, color=col if t in 'MP' else SOFT, ec=col)); ax.text(x, y, t, ha='center', va='center', fontsize=8.6, color='white' if t in 'MP' else INK, weight='bold')
        if style: ax.plot([.2, 3.8], [2.0, 2.0], color=INK, lw=1.6 if style != ':' else 1.4, ls=style)
        if extra: extra(ax)
    fam(axs[0], 'Límites claros', '--', P)
    fam(axs[1], 'Límites difusos\n(aglutinamiento)', ':', Y)
    fam(axs[2], 'Límites rígidos\n(desligamiento)', '-', V)
    def coal(ax):
        ax.plot([1, 1], [1.35, 2.65], color=A, lw=3); ax.plot([1.45, 2.55], [3.1, 3.1], color=A, lw=1.4, ls='-', marker='|', ms=10)
        ax.text(2, 3.55, 'conflicto', ha='center', fontsize=7, color=A)
    fam(axs[3], 'Coalición madre-hijo\ncontra el padre', None, A, coal)
    fig.text(.01, .01, 'Notación estructural a partir de Minuchin (1974). M = madre; P = padre; H = hijos. Esquema ilustrativo, no datos', fontsize=7.2, color=MUTE)
    save(fig, 'fig-minuchin-limites.png')

# U11 · escuelas
if want('fig-escuelas-sistemicas'):
    table('fig-escuelas-sistemicas.png', ['', 'Estructural\n(Minuchin)', 'Estratégica y MRI\n(Haley, Watzlawick)', 'Milán\n(Selvini Palazzoli)'],
          [('Foco', 'Organización: subsistemas,\nlímites, jerarquía', 'Secuencias que mantienen\nel problema', 'Pautas y significados\ndel juego familiar'),
           ('Concepto clave', 'Aglutinamiento y\ndesligamiento', 'Soluciones intentadas;\ncambio 1 y cambio 2', 'Hipotetización,\ncircularidad, neutralidad'),
           ('Técnicas', 'Unión, escenificación,\nmarcar límites, desequilibrar', 'Reencuadre, directivas,\nprescripción paradójica', 'Preguntas circulares,\nconnotación positiva, rituales'),
           ('Terapeuta', 'Activo, se une y\nreestructura desde dentro', 'Directivo; planifica\nla intervención', 'Equipo tras el espejo;\nneutral y curioso')],
          [1.8, 2.6, 2.6, 2.6], [MUTE, P, G, V], w=8.2, rh=.8)

# U12 · hexaflex
if want('fig-hexaflex'):
    fig, ax = canvas(6.4, 5.0, 10, 8)
    names = [('Momento\npresente', P), ('Valores', G), ('Acción\ncomprometida', T), ('Yo como\ncontexto', V), ('Defusión', Y), ('Aceptación', A)]
    pts = [(5 + 3.2 * np.cos(np.pi / 2 - i * np.pi / 3), 4 + 3.1 * np.sin(np.pi / 2 - i * np.pi / 3)) for i in range(6)]
    for i in range(6):
        for j in range(i + 1, 6): ax.plot([pts[i][0], pts[j][0]], [pts[i][1], pts[j][1]], color=MUTE, lw=.6, alpha=.5)
    for (x, y), (t, c) in zip(pts, names): box(ax, x, y, 2.3, 1.0, t, c, 8.4, tc=INK if c == Y else 'white')
    ax.add_patch(Circle((5, 4), 1.15, color='white', ec=INK, lw=1.2)); txt(ax, 5, 4, 'Flexibilidad\npsicológica', 8.6, INK, weight='bold')
    note(ax, 'Hexaflex de ACT (Hayes, Strosahl y Wilson). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-hexaflex.png')

# U12 · DBT jerarquía
if want('fig-dbt-jerarquia'):
    fig, ax = canvas(8.4, 4.2, 14.4, 7.2)
    lv = [('1 · Conductas que\namenazan la vida', A), ('2 · Conductas que\ninterfieren con la terapia', Y), ('3 · Conductas que interfieren\ncon la calidad de vida', T), ('4 · Aumento de habilidades', G)]
    for i, (t, c) in enumerate(lv):
        w = 4.0 + i * 1.3; y = 6.3 - i * 1.55
        ax.add_patch(Rectangle((4 - w / 2, y - .65), w, 1.3, color=c)); txt(ax, 4, y, t, 7.8, INK if c == Y else 'white', weight='bold')
    txt(ax, 4, .35, 'Orden de prioridad en la etapa 1', 8, MUTE)
    txt(ax, 10.9, 6.8, 'Cuatro modos', 8.8, P, weight='bold')
    for i, t in enumerate(['Terapia individual', 'Grupo de habilidades', 'Coaching telefónico', 'Equipo de consulta']): box(ax, 10.9, 6.0 - i * .72, 4.4, .6, t, P, 7.8)
    txt(ax, 10.9, 2.75, 'Cuatro módulos de habilidades', 8.8, V, weight='bold')
    for i, t in enumerate(['Mindfulness', 'Tolerancia al malestar', 'Regulación emocional', 'Efectividad interpersonal']): box(ax, 10.9, 2.15 - i * .6, 4.4, .5, t, V, 7.6)
    note(ax, 'Esquema a partir de Linehan (1993). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-dbt-jerarquia.png')

# U12 · DBT Cochrane
if want('fig-dbt-cochrane'):
    d = [('Gravedad del TLP\n(3 ensayos, n = 149)', -.60), ('Autolesiones\n(7 ensayos, n = 376)', -.28), ('Funcionamiento\npsicosocial', -.36)]
    fig, ax = plt.subplots(figsize=(6.4, 2.9))
    b = ax.barh([x[0] for x in d][::-1], [x[1] for x in d][::-1], color=[P, G, A][::-1], height=.5)
    for r, (_, v) in zip(b, d[::-1]): ax.text(v - .02, r.get_y() + r.get_height() / 2, 'DME ' + dec(v).replace('-', '−'), va='center', ha='right', fontsize=8.6, weight='bold', color=INK)
    ax.axvline(0, color=INK, lw=1); ax.set_xlim(-.85, .1); comma(ax.xaxis); ax.set_xlabel('DME frente a atención habitual (valores negativos: a favor de la DBT)', fontsize=8); clean(ax)
    ax.text(0, -.45, 'Storebø et al. (2020), Cochrane. Calidad de la evidencia: baja.', transform=ax.transAxes, fontsize=7.6, color=A)
    save(fig, 'fig-dbt-cochrane.png')

# U13 · MBCT
if want('fig-mbct-recaidas'):
    fig, ax = plt.subplots(figsize=(6.4, 3.2))
    x = np.arange(2); w = .34
    m = [37, 36]; c = [66, 78]
    b1 = ax.bar(x - w / 2, m, w, color=P, label='MBCT + atención habitual'); b2 = ax.bar(x + w / 2, c, w, color=MUTE, label='Solo atención habitual')
    for bars in (b1, b2):
        for r in bars: ax.text(r.get_x() + r.get_width() / 2, r.get_height() + 1.5, f'{int(r.get_height())} %', ha='center', fontsize=9, weight='bold', color=INK)
    ax.set_xticks(x); ax.set_xticklabels(['Teasdale et al. (2000)', 'Ma y Teasdale (2004)']); ax.set_ylim(0, 95); ax.set_ylabel('% de recaída'); clean(ax)
    ax.legend(frameon=False, fontsize=8, loc='upper left')
    ax.text(0, -.3, 'Pacientes con 3 o más episodios previos. Metaanálisis de datos individuales: HR = 0,69 (Kuyken et al., 2016).', transform=ax.transAxes, fontsize=7.6, color=INK)
    save(fig, 'fig-mbct-recaidas.png')

# U13 · comparadores
if want('fig-comparadores'):
    d = [('Frente a no tratamiento', .55, G), ('Frente a controles activos\nespecíficos', .23, Y), ('Frente a tratamientos\nbasados en la evidencia', -.004, MUTE)]
    fig, ax = plt.subplots(figsize=(6.4, 2.9))
    b = ax.barh([x[0] for x in d][::-1], [x[1] for x in d][::-1], color=[x[2] for x in d][::-1], height=.5)
    for r, (_, v, _) in zip(b, d[::-1]): ax.text(max(v, 0) + .015, r.get_y() + r.get_height() / 2, 'd = ' + dec(v, 3 if abs(v) < .01 else 2).replace('-', '−'), va='center', fontsize=9, weight='bold', color=INK)
    ax.axvline(0, color=INK, lw=.8); ax.set_xlim(-.05, .75); comma(ax.xaxis); ax.set_xlabel('Tamaño del efecto de las intervenciones con mindfulness'); clean(ax)
    ax.text(0, -.42, 'Goldberg et al. (2018). Cuanto más exigente es el comparador,\nmenor es la ventaja.', transform=ax.transAxes, fontsize=7.6, color=INK)
    save(fig, 'fig-comparadores.png')

# U13 · CFT
if want('fig-cft-sistemas'):
    fig, ax = canvas(6.6, 4.2, 11, 7)
    for x, y, t, s, c in [(5.5, 5.0, 'Amenaza y protección', 'alarma, ira, ansiedad,\nasco', A), (2.6, 2.0, 'Impulso y búsqueda\nde recursos', 'motivación, logro,\nentusiasmo', P), (8.4, 2.0, 'Calma y afiliación', 'seguridad, sosiego,\nconexión con otros', G)]:
        ax.add_patch(Circle((x, y), 1.9, color=c, alpha=.88)); txt(ax, x, y + .45, t, 8.6, 'white', weight='bold'); txt(ax, x, y - .55, s, 7.6, 'white')
    note(ax, 'Tres sistemas de regulación emocional (Gilbert, 2009). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-cft-sistemas.png')

# U14 · digital
if want('fig-digital'):
    d = [('TCC por internet guiada\nfrente a presencial (2018)', .05, T), ('TCC por internet guiada\nfrente a presencial (2023)', .02, T), ('Apps frente a control:\ndepresión (2024)', .28, P), ('Apps frente a control:\nansiedad (2024)', .20, V)]
    fig, ax = plt.subplots(figsize=(6.6, 3.2))
    b = ax.barh([x[0] for x in d][::-1], [x[1] for x in d][::-1], color=[x[2] for x in d][::-1], height=.55)
    for r, (_, v, _) in zip(b, d[::-1]): ax.text(v + .008, r.get_y() + r.get_height() / 2, 'g = ' + dec(v), va='center', fontsize=9, weight='bold', color=INK)
    ax.set_xlim(0, .4); ax.set_xticks([0, .1, .2, .3, .4]); comma(ax.xaxis); ax.set_xlabel('g de Hedges'); clean(ax); ax.tick_params(axis='y', labelsize=8)
    ax.text(0, -.36, 'Arriba, diferencia entre formatos (≈ 0: equivalencia). Abajo, efecto frente a control.\nCarlbring et al. (2018); Hedman-Lagerlöf et al. (2023); Linardon et al. (2024).', transform=ax.transAxes, fontsize=7.4, color=INK)
    save(fig, 'fig-digital.png')

# U15 · Chambless
if want('fig-chambless'):
    fig, ax = canvas(8.4, 4.6, 14, 7.8)
    box(ax, 7, 7.1, 8.4, .8, '¿Manual de tratamiento y muestra bien especificada?', MUTE, 8.6)
    box(ax, 7, 5.4, 11.6, 1.3, '¿≥ 2 experimentos entre grupos bien diseñados, de ≥ 2 equipos independientes, superiores a placebo\nu otro tratamiento, o equivalentes a uno ya establecido? (o una serie amplia de diseños de caso único)', P, 8)
    box(ax, 3.2, 3.0, 4.8, 1.0, 'BIEN ESTABLECIDO', G, 9.4)
    box(ax, 10.2, 3.0, 6.6, 1.5, '¿2 experimentos superiores a lista de espera,\no estudios como los anteriores\nsin replicación independiente?', Y, 8, tc=INK)
    box(ax, 7.6, .8, 4.2, .9, 'PROBABLEMENTE EFICAZ', T, 8.8); box(ax, 12.4, .8, 3.0, .9, 'EXPERIMENTAL', A, 8.8)
    arr(ax, (7, 6.7), (7, 6.08)); arr(ax, (4.2, 4.75), (3.4, 3.5)); txt(ax, 3.2, 4.25, 'sí', 8.4, G, weight='bold')
    arr(ax, (9.8, 4.75), (10.2, 3.78)); txt(ax, 10.5, 4.3, 'no', 8.4, A, weight='bold')
    arr(ax, (9.2, 2.25), (8.1, 1.25)); txt(ax, 8.3, 1.9, 'sí', 8.4, G, weight='bold'); arr(ax, (11.3, 2.25), (12.2, 1.25)); txt(ax, 12.2, 1.9, 'no', 8.4, A, weight='bold')
    note(ax, 'Criterios de la Task Force de la División 12 (Chambless et al.). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-chambless.png')

# U15 · pirámide y GRADE
if want('fig-piramide-grade'):
    fig, ax = canvas(8.6, 4.4, 15, 7.6)
    lv = [('Revisiones y\nmetaanálisis', P), ('Ensayos controlados\naleatorizados', T), ('Estudios de cohortes', G), ('Casos y controles', Y), ('Series de casos', V), ('Opinión de expertos', MUTE)]
    for i, (t, c) in enumerate(lv[::-1]):
        w = 7.8 - i * 0.95; y = .7 + i * 1.12
        ax.add_patch(Rectangle((4 - w / 2, y - .5), w, 1.0, color=c)); txt(ax, 4, y, t, 7.6 if i < 5 else 7.0, INK if c == Y else 'white', weight='bold')
    txt(ax, 11.6, 7.0, 'GRADE: calidad de un cuerpo de evidencia', 8.8, INK, weight='bold')
    txt(ax, 11.6, 6.35, 'alta · moderada · baja · muy baja', 8, MUTE)
    box(ax, 11.6, 4.5, 6.0, 2.6, 'Bajan la calidad\nriesgo de sesgo · inconsistencia ·\nevidencia indirecta · imprecisión ·\nsesgo de publicación', A, 8)
    box(ax, 11.6, 1.6, 6.0, 2.2, 'Pueden subirla (observacionales)\nefecto grande · gradiente\ndosis-respuesta · confusión\nque iría contra el efecto', G, 8)
    note(ax, y=-.02)
    save(fig, 'fig-piramide-grade.png')

# U15 · Jacobson-Truax
if want('fig-jacobson-truax'):
    rng = np.random.default_rng(7); n = 40
    pre = rng.normal(30, 4, n); post = pre - rng.normal(9, 7, n)
    post[0] = pre[0] + 8; post[1] = pre[1] + 7; post = np.clip(post, 6, 44)
    c = 20; rel = 5.5
    fig, ax = plt.subplots(figsize=(5.8, 4.4))
    xs = np.array([10, 45]); ax.plot(xs, xs, color=INK, lw=1); ax.fill_between(xs, xs - rel, xs + rel, color=MUTE, alpha=.18)
    ax.axhline(c, color=A, lw=1.4, ls='--'); ax.text(44, c + .6, 'punto de corte c', ha='right', fontsize=8, color=A)
    col = []
    for a, b in zip(pre, post):
        if b < a - rel and b < c: col.append(G)
        elif b < a - rel: col.append(P)
        elif b > a + rel: col.append(A)
        else: col.append(MUTE)
    ax.scatter(pre, post, c=col, s=26, zorder=3)
    for t, cc, y in [('Recuperado', G, .95), ('Mejorado', P, .88), ('Sin cambio fiable', MUTE, .81), ('Deteriorado', A, .74)]: ax.text(.02, y, '● ' + t, transform=ax.transAxes, color=cc, fontsize=8.2, weight='bold')
    ax.set_xlim(15, 45); ax.set_ylim(5, 45); ax.set_xlabel('Puntuación antes del tratamiento'); ax.set_ylabel('Puntuación después'); clean(ax)
    ax.text(31, 39.5, 'banda del RCI\n(|RCI| ≤ 1,96)', fontsize=7.6, color=MUTE)
    note(ax, 'Datos simulados (40 pacientes; más puntuación = más síntomas). Esquema ilustrativo', y=-.2)
    save(fig, 'fig-jacobson-truax.png')

# U15 · ECA tres brazos
if want('fig-comparadores-eca'):
    fig, ax = canvas(7.4, 4.0, 12.4, 7)
    box(ax, 1.6, 3.6, 2.6, 1.4, 'Muestra\nevaluada\n(pre)', MUTE, 8.4); box(ax, 4.6, 3.6, 2.2, 1.0, 'Aleatori-\nzación', INK, 8.2)
    arr(ax, (2.95, 3.6), (3.45, 3.6))
    for y, t, c in [(5.9, 'Tratamiento', P), (3.6, 'Placebo psicológico', Y), (1.3, 'Lista de espera', V)]:
        arr(ax, (5.75, 3.6), (6.6, y)); box(ax, 8.1, y, 2.9, .9, t, c, 8.2, tc=INK if c == Y else 'white'); arr(ax, (9.6, y), (10.1, y)); box(ax, 11.2, y, 2.0, .9, 'Post y\nseguimiento', MUTE, 7.4)
    txt(ax, 3.4, 6.4, 'T frente a lista de espera:\n¿funciona algo?', 7.6, P); txt(ax, 3.4, .5, 'T frente a placebo:\n¿más que los factores comunes?', 7.6, V)
    note(ax, y=-.02)
    save(fig, 'fig-comparadores-eca.png')

# U16 · modelo contextual
if want('fig-contextual'):
    fig, ax = canvas(8.6, 4.2, 15.6, 7.4)
    txt(ax, 3.6, 7.0, 'Modelo médico', 9, MUTE, weight='bold')
    for i, t in enumerate(['Ingrediente\nespecífico', 'Mecanismo\nespecífico', 'Resultado']):
        box(ax, 3.6, 5.6 - i * 2.0, 3.2, 1.1, t, MUTE, 8.4)
        if i < 2: arr(ax, (3.6, 5.0 - i * 2.0), (3.6, 4.2 - i * 2.0))
    txt(ax, 11, 7.0, 'Modelo contextual (Wampold e Imel, 2015)', 9, P, weight='bold')
    box(ax, 11, 5.8, 5.6, .9, 'Vínculo inicial (alianza)', P, 8.4)
    for x, t, c in [(8.2, 'Relación\nreal', G), (11, 'Expectativas\n(explicación\naceptada)', Y), (13.8, 'Ingredientes\nespecíficos\n(acciones sanas)', V)]:
        box(ax, x, 3.4, 2.5, 1.6, t, c, 8, tc=INK if c == Y else 'white'); arr(ax, (11, 5.33), (x, 4.25)); arr(ax, (x, 2.58), (11, 1.4))
    box(ax, 11, .9, 3.0, .8, 'Resultado', A, 8.6)
    note(ax, y=-.02)
    save(fig, 'fig-contextual.png')

# U16 · Cuijpers sesgo
if want('fig-sesgo-cuijpers'):
    fig, ax = plt.subplots(figsize=(5.6, 3.1))
    b = ax.bar(['Sin ajustar', 'Ajustado por\nfuentes de sesgo'], [.70, .31], color=[MUTE, P], width=.5)
    for r, t in zip(b, ['g = 0,70', 'g ≈ 0,31']): ax.text(r.get_x() + r.get_width() / 2, r.get_height() + .02, t, ha='center', fontsize=9.4, weight='bold', color=INK)
    ax.set_ylim(0, .85); comma(ax.yaxis); ax.set_ylabel('Efecto de la psicoterapia\nen la depresión (g)'); clean(ax)
    ax.text(0, -.3, 'Cuijpers et al. (2019). Solo el 23 % de los estudios tenía bajo riesgo de sesgo.', transform=ax.transAxes, fontsize=7.6, color=INK)
    save(fig, 'fig-sesgo-cuijpers.png')

# U16 · embudo
if want('fig-funnel'):
    rng = np.random.default_rng(11); se = rng.uniform(.05, .45, 46); es = .35 + rng.normal(0, 1, 46) * se
    keep = ~((se > .22) & (es < .35))
    fig, ax = plt.subplots(figsize=(5.8, 3.6))
    ax.scatter(es[keep], se[keep], color=P, s=20, zorder=3, label='estudios publicados')
    ax.scatter(es[~keep], se[~keep], facecolors='none', edgecolors=A, s=20, zorder=3, label='estudios que faltan\n(pequeños y nulos)')
    s2 = np.linspace(0, .48, 50); ax.plot(.35 - 1.96 * s2, s2, color=MUTE, ls='--', lw=1); ax.plot(.35 + 1.96 * s2, s2, color=MUTE, ls='--', lw=1); ax.axvline(.35, color=INK, lw=.8)
    ax.invert_yaxis(); ax.set_xlabel('Tamaño del efecto'); ax.set_ylabel('Error típico\n(abajo, estudios pequeños)'); clean(ax); comma(ax.xaxis); comma(ax.yaxis)
    ax.legend(frameon=False, fontsize=7.6, loc='lower left')
    note(ax, 'Datos simulados. Esquema ilustrativo, no datos', y=-.24)
    save(fig, 'fig-funnel.png')
