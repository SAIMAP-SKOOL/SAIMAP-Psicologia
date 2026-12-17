"""Figuras propias del temario de Psicología del Trabajo y las Organizaciones. python3 tools/figuras.py → img/*"""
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


if want('niveles-pto'):
    fig, ax = canvas(6.2, 5.6, 12, 10.8)
    for w, h, c, y in [(11.6, 10, P, 5.4), (8.8, 6.6, T, 3.9), (6, 3.3, G, 2.4)]:
        ax.add_patch(FancyBboxPatch((6 - w / 2, y - h / 2), w, h, boxstyle='round,pad=0,rounding_size=.5', fc=c, ec='white', lw=2))
    for y, t, d in [(9.5, 'Organización', 'cultura · estructura · cambio'), (6.35, 'Grupo', 'liderazgo · conflicto · rol'), (3, 'Persona', 'motivación · satisfacción\nestrés')]:
        txt(ax, 6, y, t, 13, 'white', w='bold'); txt(ax, 6, y - (.85 if t != 'Persona' else 1.05), d, 10, 'white')
    fin(fig, 'niveles-pto')

if want('enop-tres-areas'):
    fig, ax = canvas(9.4, 4, 18.8, 8)
    for x, t, r, q, e, c in [(3.2, 'Personal', 'Persona – organización', '¿Quién entra, aprende\ny progresa?', 'selección\nformación\ncarrera', P), (9.4, 'Trabajo', 'Persona – tarea', '¿Cómo es lo que hay\nque hacer?', 'diseño del puesto\nergonomía\nturnos', G), (15.6, 'Organización', 'Persona – persona', '¿Cómo se coordinan\ny se influyen?', 'liderazgo\nclima\ncambio', A)]:
        soft(ax, x, 3.4, 5.6, 5.6, '', c); box(ax, x, 6.9, 5.6, 1.3, t, c, 13)
        txt(ax, x, 5.45, r, 10.5, c, w='bold'); txt(ax, x, 4.1, q, 10, st='italic'); txt(ax, x, 2, e, 10)
    fin(fig, 'enop-tres-areas')

if want('linea-tiempo-pto'):
    fig, ax = canvas(9.8, 4.4, 21, 9)
    L = [('1903', 'Scott: psicología\nde la publicidad', P), ('1911', 'Taylor: gestión\ncientífica', P), ('1913', 'Münsterberg:\nselección', P), ('1924–1932', 'Estudios de\nHawthorne', A), ('1939', 'Lewin, Lippitt\ny White', A), ('1951', 'Tavistock: enfoque\nsociotécnico', A), ('1976', 'Hackman y Oldham:\npuestos', G), ('1981', 'Maslach y Jackson:\nMBI', G), ('2001', 'Modelo demandas-\nrecursos', V), ('2021', 'OMS-OIT: jornadas\nlargas y salud', V)]
    ax.plot([.5, 20.5], [4.5, 4.5], color=MUTE, lw=3, zorder=0)
    for i, (a, t, c) in enumerate(L):
        x = 1.5 + i * 2; u = 1 if i % 2 == 0 else -1
        ax.plot([x, x], [4.5, 4.5 + u * 1.5], color=c, lw=1.4); ax.add_patch(Circle((x, 4.5), .2, fc=c, ec='white', zorder=3))
        txt(ax, x, 4.5 + u * 1.95, a, 11, c, w='bold'); txt(ax, x, 4.5 + u * 2.95, t, 8.8)
    fin(fig, 'linea-tiempo-pto', 'Cronología; las distancias entre hitos no están a escala')

if want('hawthorne-confundidos'):
    fig, ax = canvas(6.6, 4.6, 13, 9)
    txt(ax, 6.5, 8.5, 'Sala de relés: todo cambió a la vez', 12, INK, w='bold')
    for i, t in enumerate(['Descansos y horario', 'Supervisión', 'Incentivos de grupo', 'Grupo pequeño y aparte']):
        c = [P, T, Y, V][i]; y = 7 - i * 1.75; box(ax, 3.3, y, 5.2, 1.15, t, c, 10.5, tcol(c)); arr(ax, (6, y), (8.7, 4.4 + (y - 4.4) * .25), MUTE)
    box(ax, 10.7, 4.4, 3.7, 2, 'Producción', G, 13); txt(ax, 10.7, 2.45, '¿A cuál se debe?\nNo se puede saber', 10, A, w='bold'); fin(fig, 'hawthorne-confundidos')

if want('amplitud-control'):
    fig, ax = plano('Amplitud: cuántas tareas distintas  →', 'Control: cuánto se decide  →')
    ax.axhline(5, color=MUTE, lw=1, ls='--'); ax.axvline(5, color=MUTE, lw=1, ls='--')
    for x, y, t, d, c in [(2.5, 7.5, 'Afinar pianos', 'pocas tareas,\nmucha decisión', P), (7.5, 7.5, 'Dirigir una\nescuela infantil', 'muchas tareas,\nmucha decisión', G), (2.5, 2.5, 'Colocar tapones en\nuna línea de envasado', 'pocas tareas,\npoca decisión', A), (7.5, 2.5, 'Refuerzo en un hotel,\nsiguiendo instrucciones', 'muchas tareas,\npoca decisión', V)]:
        box(ax, x, y + .5, 4.5, 1.6, t, c, 9.8); txt(ax, x, y - 1.15, d, 9.5)
    fin(fig, 'amplitud-control', 'Ejemplos ficticios')

if want('caracteristicas-puesto'):
    fig, ax = canvas(9.8, 5.2, 20, 10.4)
    for x, t in [(3, 'Características'), (10, 'Estados psicológicos'), (17, 'Resultados')]: txt(ax, x, 10, t, 11, MUTE, w='bold')
    for y, t in [(8.8, 'Variedad de destrezas'), (7.5, 'Identidad de la tarea'), (6.2, 'Significado de la tarea')]:
        box(ax, 3, y, 5, 1, t, P, 10); arr(ax, (5.6, y), (7.4, 7.5), P)
    box(ax, 3, 4.6, 5, 1, 'Autonomía', G, 10); arr(ax, (5.6, 4.6), (7.4, 4.6), G); box(ax, 3, 3, 5, 1, 'Retroalimentación', V, 10); arr(ax, (5.6, 3), (7.4, 3), V)
    for y, t, c in [(7.5, 'El trabajo tiene sentido', P), (4.6, 'Me siento responsable', G), (3, 'Conozco los resultados', V)]: soft(ax, 10, y, 5, 1.1, t, c, 10); arr(ax, (12.6, y), (14.5, 5.2 + (y - 5.2) * .4), MUTE)
    box(ax, 17, 5.2, 4.8, 3.2, 'Motivación interna\nSatisfacción\nCalidad del trabajo', A, 11)
    soft(ax, 10, .95, 18.6, 1.1, 'Moderan la relación: conocimientos y destrezas · necesidad de crecimiento · satisfacción con el contexto', Y, 9.6)
    fin(fig, 'caracteristicas-puesto')

if want('ppm-ejemplo'):
    fig, ax = plt.subplots(figsize=(6.4, 4)); v = [100, 200 / 3, 20]
    ax.bar(range(3), v, color=[P, Y, A], width=.6); ax.set_xticks(range(3), ['Puesto original\n(6, 3, 6, 5, 4)', 'Variedad de 6 a 1\n(1, 3, 6, 5, 4)', 'Autonomía de 5 a 1\n(6, 3, 6, 1, 4)'], color=INK)
    for i, t in enumerate(['100', '66,7', '20']): ax.text(i, v[i] + 2, t, ha='center', weight='bold', color=INK, fontsize=12)
    ax.set_ylim(0, 118); ax.set_ylabel('Potencial motivador (PPM)'); clean(ax); fin(fig, 'ppm-ejemplo', 'Ejemplo ficticio. Orden: variedad, identidad, significado, autonomía, retroalimentación')

if want('turnos-circadiano'):
    fig, ax = plt.subplots(figsize=(6.8, 4)); h = np.linspace(0, 24, 400); y = .5 - .36 * np.cos(2 * np.pi * (h - 4) / 24)
    for a, b, c in [(0, 6, V), (6, 14, Y), (14, 22, G), (22, 24, V)]: ax.axvspan(a, b, color=c, alpha=.17, lw=0)
    ax.plot(h, y, color=INK, lw=2.6)
    for x, t, c in [(3, 'Noche', V), (10, 'Mañana', '#9A6B00'), (18, 'Tarde', '#3A7A55')]: ax.text(x, 1, t, ha='center', weight='bold', color=c, fontsize=11)
    ax.annotate('Mínimo de alerta\nde madrugada', (4, .14), (8.5, .17), fontsize=9.5, color=INK, va='center', arrowprops=dict(arrowstyle='->', color=MUTE))
    ax.set_xlim(0, 24); ax.set_ylim(0, 1.08); ax.set_xticks(range(0, 25, 4), [f'{k} h' for k in range(0, 25, 4)]); ax.set_yticks([.14, .86], ['baja', 'alta']); ax.set_ylabel('Alerta'); clean(ax); fin(fig, 'turnos-circadiano')

if want('episodio-rol'):
    fig, ax = canvas(9.6, 4.6, 19.2, 9.2); L = [('Expectativas', 'lo que otras\npersonas esperan', P), ('Envío', 'cómo lo\ncomunican', T), ('Recepción', 'cómo lo entiende\nquien ocupa el rol', V), ('Conducta', 'lo que\nhace', G)]
    for i, (t, d, c) in enumerate(L):
        x = 2.4 + i * 4.8; box(ax, x, 6.3, 3.4, 1.2, t, c, 11.5); txt(ax, x, 4.95, d, 9.5)
        if i < 3: arr(ax, (x + 1.8, 6.3), (x + 3, 6.3))
    ax.plot([16.8, 16.8, 2.4], [7, 7.9, 7.9], color=MUTE, lw=1.6); arr(ax, (2.4, 7.95), (2.4, 6.95), MUTE); txt(ax, 9.6, 8.5, 'La conducta cambia lo que se espera después', 9.8, MUTE)
    for x, t, d in [(3.4, 'Conflicto', 'expectativas incompatibles'), (9.6, 'Ambigüedad', 'falta información'), (15.8, 'Sobrecarga', 'demasiadas expectativas')]: soft(ax, x, 1.5, 5.7, 1.7, '', A); txt(ax, x, 1.85, t, 11, A, w='bold'); txt(ax, x, 1.1, d, 9.5)
    txt(ax, 9.6, 3.1, 'Lo que puede fallar', 10.5, A, w='bold'); fin(fig, 'episodio-rol')

if want('jahoda-funciones'):
    fig, ax = canvas(6.4, 5.4, 12, 10)
    L = ['Estructura\ndel tiempo', 'Contacto\nsocial', 'Propósito\ncolectivo', 'Estatus', 'Actividad']
    box(ax, 6, 8.9, 5, 1.2, 'Tener un empleo', INK, 12); box(ax, 2.3, 6.5, 3.8, 1.3, 'Función\nmanifiesta', P, 10.5); box(ax, 8.2, 6.5, 6.4, 1.3, 'Funciones latentes', G, 10.5); arr(ax, (4.8, 8.2), (2.9, 7.25)); arr(ax, (7.2, 8.2), (8.1, 7.25))
    soft(ax, 2.3, 4.3, 3.2, 1.4, 'Ingresos', P, 12, True); arr(ax, (2.3, 5.75), (2.3, 5.1), P)
    for (x, y), t in zip([(6.6, 4.3), (9.9, 4.3), (6.6, 2.5), (9.9, 2.5), (8.25, .8)], L): soft(ax, x, y, 2.9, 1.35, t, G, 10)
    arr(ax, (8.2, 5.75), (8.2, 5.1), G); fin(fig, 'jahoda-funciones')

if want('vitaminas-warr'):
    fig, axs = plt.subplots(1, 2, figsize=(9.6, 4.6)); x = np.linspace(0, 10, 300); up = 1 - np.exp(-x / 1.5)
    for ax, y, c, t, l in [(axs[0], up, P, 'Tipo CE: ayuda y se estabiliza', 'dinero · seguridad física · posición social valorada\n'), (axs[1], up - .5 / (1 + np.exp(-(x - 7.8) * 1.8)), A, 'Tipo AD: ayuda, pero el exceso daña', 'control · uso de habilidades · demandas\nvariedad · claridad · contacto social')]:
        ax.plot(x, y, color=c, lw=3); ax.set_xlim(0, 10); ax.set_ylim(0, 1.15); ax.set_xticks([]); ax.set_yticks([]); ax.set_title(t, color=c, weight='bold', fontsize=11.5); ax.set_xlabel('Cantidad de esa característica  →\n\n' + l, fontsize=9.5); clean(ax)
    axs[0].set_ylabel('Bienestar  →'); fin(fig, 'vitaminas-warr')

if want('satisfaccion-rendimiento'):
    r = np.random.default_rng(7); a = r.standard_normal((300, 2)); a -= a.mean(0); a = a @ np.linalg.inv(np.linalg.cholesky(np.cov(a.T))).T; x = a[:, 0]; y = .3 * x + np.sqrt(1 - .09) * a[:, 1]; print('r =', np.corrcoef(x, y)[0, 1])
    fig, ax = plt.subplots(figsize=(6, 4.8)); ax.scatter(x, y, s=18, color=P, alpha=.5, lw=0); ax.plot([-3, 3], [-.9, .9], color=A, lw=2.4)
    ax.text(.02, .98, 'r = 0,30\n9 % de varianza compartida', transform=ax.transAxes, va='top', fontsize=10.5, color=A, weight='bold', bbox=dict(fc='white', ec='none', alpha=.85)); ax.set_xlabel('Satisfacción laboral (puntuación típica)'); ax.set_ylabel('Rendimiento (puntuación típica)'); ax.set_xlim(-3.3, 3.3); ax.set_ylim(-3.4, 4); clean(ax); fin(fig, 'satisfaccion-rendimiento', SIM)

if want('herzberg-dos-ejes'):
    fig, ax = canvas(9.4, 4.4, 18.8, 8.8)
    for y, n, l, rr, d, c in [(6.5, 'Factores de higiene', 'Insatisfacción', 'No insatisfacción', 'salario · supervisión · política de empresa · condiciones · relaciones', P), (2.5, 'Factores motivadores', 'No satisfacción', 'Satisfacción', 'logro · reconocimiento · el propio trabajo · responsabilidad · avance', G)]:
        txt(ax, 9.4, y + 1.6, n, 12, c, w='bold'); box(ax, 2.6, y, 4, 1.1, l, A if y > 5 else MUTE, 10.5); box(ax, 16.2, y, 4, 1.1, rr, MUTE if y > 5 else G, 10.5); arr(ax, (4.8, y), (14, y), c, lw=3, ms=20); txt(ax, 9.4, y - 1.2, d, 9.8)
    fin(fig, 'herzberg-dos-ejes')

if want('expectativas-vroom'):
    fig, ax = canvas(9.4, 4.2, 18.8, 8.4)
    for x, t, c in [(2.3, 'Esfuerzo', P), (9.4, 'Rendimiento', T), (16.5, 'Recompensa', G)]: box(ax, x, 6.2, 3.8, 1.3, t, c, 12)
    arr(ax, (4.3, 6.2), (7.4, 6.2), lw=2); arr(ax, (11.4, 6.2), (14.5, 6.2), lw=2)
    for x, t, v in [(5.85, 'Expectativa', '0,8'), (12.95, 'Instrumentalidad', '0,5')]: txt(ax, x, 7.5, t, 10.5, A, w='bold'); txt(ax, x, 5.4, v, 13, A, w='bold')
    txt(ax, 16.5, 4.95, 'Valencia: 10', 10.5, A, w='bold')
    soft(ax, 4.9, 2.2, 8.4, 1.6, '0,8 × 0,5 × 10 = 4', G, 14, True); soft(ax, 13.9, 2.2, 8.4, 1.6, '0,8 × 0 × 10 = 0', A, 14, True); txt(ax, 4.9, .8, 'Cumplir puede dar la recompensa', 9.5); txt(ax, 13.9, .8, 'Si cumplir no lleva a nada, no hay motivación', 9.5); fin(fig, 'expectativas-vroom', FIC)

if want('continuo-autodeterminacion'):
    fig, ax = canvas(10, 4.3, 24, 10.3)
    L = [('Desmotivación', '«No sé para qué\nvengo»', MUTE), ('Externa', '«Lo hago por\nla nómina»', A), ('Introyectada', '«Si fallo, me\nsiento culpable»', Y), ('Identificada', '«Creo que es\nimportante»', T), ('Integrada', '«Forma parte\nde quien soy»', P), ('Intrínseca', '«Disfruto\nhaciéndolo»', G)]
    for i, (t, d, c) in enumerate(L): x = 2 + i * 4; box(ax, x, 6, 3.6, 1.4, t, c, 9.8, tcol(c)); txt(ax, x, 4.1, d, 9)
    for a, b, t, c in [(4.3, 11.7, 'Motivación controlada', A), (12.3, 23.8, 'Motivación autónoma', G)]: ax.plot([a, a, b, b], [7.3, 7.8, 7.8, 7.3], color=c, lw=2); txt(ax, (a + b) / 2, 8.6, t, 11, c, w='bold')
    ax.plot([12, 12], [2.9, 8.6], color=INK, ls='--', lw=1.3); arr(ax, (1, 1.7), (23, 1.7), MUTE, lw=2.5, ms=18); txt(ax, 12, .85, 'Más autodeterminación', 10, MUTE, w='bold'); fin(fig, 'continuo-autodeterminacion')

if want('desempeno-tres'):
    fig, ax = canvas(6.6, 4.8, 13, 9.4); box(ax, 6.5, 8.6, 7.6, 1.1, 'Desempeño: lo que la persona hace', INK, 11)
    for x, t, d, s, c in [(2.2, 'De tarea', 'atender llamadas\npreparar pedidos\nredactar informes', 'suma', P), (6.5, 'Contextual', 'ayudar a colegas\nproponer mejoras\ncuidar el ambiente', 'suma', G), (10.8, 'Contra-\nproductivo', 'robar material\nhumillar a alguien\nsabotear', 'resta', A)]:
        arr(ax, (6.5, 7.95), (x, 6.95)); box(ax, x, 6.1, 3.8, 1.5, t, c, 11.5); soft(ax, x, 3.4, 3.8, 2.8, d, c, 9.6); txt(ax, x, 1.2, s, 12, c, w='bold')
    fin(fig, 'desempeno-tres')

if want('validez-seleccion'):
    L = [('Entrevista estructurada', .42), ('Conocimientos del puesto', .40), ('Biodatos (clave empírica)', .38), ('Muestra de trabajo', .33), ('Capacidad cognitiva', .31)][::-1]
    fig, ax = plt.subplots(figsize=(6.8, 3.9)); ax.barh(range(5), [v for _, v in L], color=P, height=.6); ax.set_yticks(range(5), [n for n, _ in L], color=INK, fontsize=10.5)
    for i, (_, v) in enumerate(L): ax.text(v + .008, i, coma(v), va='center', weight='bold', color=INK, fontsize=11)
    ax.set_xlim(0, .5); ax.set_xticks([0, .1, .2, .3, .4, .5], ['0', '0,1', '0,2', '0,3', '0,4', '0,5']); ax.set_xlabel('Validez operativa media'); clean(ax); fin(fig, 'validez-seleccion', 'Datos: Sackett et al. (2022)')

if want('rasgos-liderazgo'):
    L = [('Extraversión', .31), ('Responsabilidad', .28), ('Apertura', .24), ('Amabilidad', .08), ('Neuroticismo', -.24)][::-1]
    fig, ax = plt.subplots(figsize=(6.6, 3.8)); ax.barh(range(5), [v for _, v in L], color=[A] + [P] * 4, height=.6); ax.axvline(0, color=INK, lw=1); ax.set_yticks(range(5), [n for n, _ in L], color=INK, fontsize=10.5)
    for i, (_, v) in enumerate(L): ax.text(v + (.01 if v > 0 else -.01), i, coma(v), va='center', ha='left' if v > 0 else 'right', weight='bold', color=INK, fontsize=11)
    ax.set_xlim(-.34, .4); ax.set_xticks([-.2, 0, .2, .4], ['−0,2', '0', '0,2', '0,4']); ax.set_xlabel('Correlación con el liderazgo'); clean(ax); fin(fig, 'rasgos-liderazgo', 'Datos: Judge et al. (2002), 73 muestras')

if want('rejilla-liderazgo'):
    fig, ax = plt.subplots(figsize=(5.8, 5.4)); ax.set_xlim(.4, 9.6); ax.set_ylim(.4, 9.6); ax.set_xticks(range(1, 10)); ax.set_yticks(range(1, 10)); ax.grid(color='#E3E0D8', lw=1); ax.set_axisbelow(True)
    for x, y, n, t, c in [(1.75, 8.5, '1,9', 'Club social', P), (8.25, 8.5, '9,9', 'Equipo', G), (5, 5, '5,5', 'Punto medio', Y), (1.75, 1.5, '1,1', 'Empobrecido', MUTE), (8.25, 1.5, '9,1', 'Autoridad y\nobediencia', A)]: box(ax, x, y, 2.3, 1.5, n + '\n' + t, c, 9.6, tcol(c))
    ax.set_xlabel('Interés por la producción (primer número)'); ax.set_ylabel('Interés por las personas (segundo número)'); clean(ax); fin(fig, 'rejilla-liderazgo')

if want('fiedler-octantes'):
    fig, ax = canvas(9.8, 4.7, 20, 9.6); R_ = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
    rows = [('Relación con el equipo', ['Buena'] * 4 + ['Mala'] * 4), ('Estructura de la tarea', ['Alta', 'Alta', 'Baja', 'Baja'] * 2), ('Poder del puesto', ['Fuerte', 'Débil'] * 4)]
    for i, n in enumerate(R_): cell(ax, 4.6 + i * 1.9, 7, 1.9, .95, n, INK, 11, 'white', True)
    for j, (n, v) in enumerate(rows):
        y = 5.9 - j * 1.1; txt(ax, 4.4, y + .55, n, 9.6, ha='right', w='bold')
        for i, t in enumerate(v): cell(ax, 4.6 + i * 1.9, y, 1.9, 1.1, t, '#DCEBE1' if t in ('Buena', 'Alta', 'Fuerte') else '#F6E1DA', 10)
    txt(ax, 4.4, 2.35, 'Orientación\nmás eficaz', 9.6, ha='right', w='bold')
    for i, (t, c) in enumerate([('Tarea', P)] * 3 + [('Relación', G)] * 3 + [('Poca\ndiferencia', MUTE), ('Tarea', P)]): cell(ax, 4.6 + i * 1.9, 1.7, 1.9, 1.3, t, c, 9.8, 'white', True)
    arr(ax, (4.8, 8.4), (19.6, 8.4), MUTE, lw=2); txt(ax, 4.8, 9.1, 'Muy favorable', 10, MUTE, ha='left', w='bold'); txt(ax, 19.6, 9.1, 'Muy desfavorable', 10, MUTE, ha='right', w='bold'); fin(fig, 'fiedler-octantes', 'Esquema a partir del modelo de Fiedler (1967)')

if want('liderazgo-completo'):
    fig, ax = canvas(9.8, 4.2, 20, 8.9)
    for x, t, d, v, c in [(2.1, 'Laissez-faire', 'no decide\nni aparece', '−0,37', A), (6.05, 'Excepción\npasiva', 'actúa cuando ya\nhay un fallo', '', MUTE), (10, 'Excepción\nactiva', 'vigila y corrige\ndesviaciones', '', MUTE), (13.95, 'Recompensa\ncontingente', 'aclara y cumple\nel intercambio', '0,39', P), (17.9, 'Transformacional', 'inspira, reta\ny atiende', '0,44', G)]:
        box(ax, x, 6.2, 3.7, 1.7, t, c, 10.2); txt(ax, x, 4.4, d, 9.5); txt(ax, x, 2.95, v or 'irregular', 14 if v else 10, c if v else MUTE, w='bold')
    txt(ax, 10, 1.95, 'Validez media', 9, MUTE); arr(ax, (.8, 1.25), (19.2, 1.25), MUTE, lw=2.5, ms=18); txt(ax, .8, .5, 'Pasivo', 10, MUTE, ha='left', w='bold'); txt(ax, 19.2, .5, 'Activo', 10, MUTE, ha='right', w='bold')
    ax.plot([4.3, 4.3, 15.8, 15.8], [7.3, 7.7, 7.7, 7.3], color=P, lw=1.6); txt(ax, 10.05, 8.3, 'Liderazgo transaccional', 10.5, P, w='bold'); fin(fig, 'liderazgo-completo', 'Datos: Judge y Piccolo (2004)')

if want('retos-obstaculos'):
    fig, ax = canvas(7, 4.4, 14, 8.8); txt(ax, 9.3, 8.2, 'Burnout', 11.5, A, w='bold'); txt(ax, 12.3, 8.2, 'Engagement', 11.5, G, w='bold', st='italic')
    for y, t, d, b, e, c in [(6.5, 'Demandas-reto', 'carga · plazos · responsabilidad', 1, 1, Y), (4.1, 'Demandas-obstáculo', 'ambigüedad · conflicto de rol · trabas', 1, 0, A), (1.7, 'Recursos', 'autonomía · apoyo · feedback', 0, 1, G)]:
        soft(ax, 3.9, y, 7.2, 1.9, '', c); txt(ax, 3.9, y + .35, t, 11.5, INK, w='bold'); txt(ax, 3.9, y - .45, d, 9)
        for x, u in [(9, b), (12, e)]: arr(ax, (x, y - .7 if u else y + .7), (x, y + .7 if u else y - .7), INK, lw=3, ms=22); txt(ax, x + .45, y, 'más' if u else 'menos', 10, ha='left')
    fin(fig, 'retos-obstaculos', 'Esquema a partir de Crawford et al. (2010)')

if want('lazarus-evaluacion'):
    fig, ax = canvas(9.8, 4.6, 20, 9.4); box(ax, 2.1, 5.4, 3.4, 1.4, 'Situación\nlaboral', INK, 11)
    box(ax, 7.2, 7.2, 4.8, 1.7, 'Evaluación primaria\n¿Me afecta?', P, 10.5); box(ax, 7.2, 3.6, 4.8, 1.7, 'Evaluación secundaria\n¿Qué puedo hacer?', V, 10.5); arr(ax, (3.9, 5.8), (4.7, 6.9)); arr(ax, (3.9, 5), (4.7, 3.9)); arr(ax, (6.9, 6.25), (6.9, 4.55), MUTE); arr(ax, (7.5, 4.55), (7.5, 6.25), MUTE)
    box(ax, 13, 7.2, 4.4, 1.7, 'Afrontar\nel problema', G, 10.5); box(ax, 13, 3.6, 4.4, 1.7, 'Regular\nla emoción', T, 10.5)
    for a, b in [((9.4, 5.9), (10.7, 6.9)), ((9.4, 4.9), (10.7, 3.9)), ((15.3, 6.9), (16.5, 6)), ((15.3, 3.9), (16.5, 4.8))]: arr(ax, a, b)
    box(ax, 18, 5.4, 3, 1.4, 'Resultado', A, 11); ax.plot([18, 18, 2.1], [4.6, 1.5, 1.5], color=MUTE, lw=1.6); arr(ax, (2.1, 1.45), (2.1, 4.6), MUTE); txt(ax, 10, .85, 'Reevaluación: la situación se vuelve a valorar', 10, MUTE, w='bold'); fin(fig, 'lazarus-evaluacion')

if want('karasek-cuadrantes'):
    fig, ax = plano('Demandas  →', 'Control  →', 6, 5.4)
    for x, y, t, d, c in [(2.5, 7.5, 'Baja tensión', 'pocas demandas,\nmucho control', G), (7.5, 7.5, 'Activo', 'muchas demandas,\nmucho control:\naprendizaje', P), (2.5, 2.5, 'Pasivo', 'pocas demandas,\npoco control:\npérdida de destrezas', '#6E7980'), (7.5, 2.5, 'Alta tensión', 'muchas demandas,\npoco control:\nriesgo para la salud', A)]: box(ax, x, y, 4.6, 4.5, '', c); txt(ax, x, y + 1.1, t, 13, 'white', w='bold'); txt(ax, x, y - .6, d, 10, 'white')
    fin(fig, 'karasek-cuadrantes', 'Esquema ilustrativo. Con poco apoyo social, la alta tensión es más dañina')

if want('siegrist-balanza'):
    fig, ax = canvas(6.6, 5, 13, 10); ax.plot([2.8, 10.2], [6.2, 8], color=INK, lw=4, solid_capstyle='round'); ax.plot([6.5, 6.5], [7.1, 2.6], color=INK, lw=4); ax.add_patch(Circle((6.5, 7.1), .28, fc=INK))
    ax.plot([2.8, 2.8], [6.2, 5.2], color=INK, lw=1.6); ax.plot([10.2, 10.2], [8, 7], color=INK, lw=1.6)
    box(ax, 2.9, 4.4, 4.8, 1.9, 'Esfuerzo\nexigencias\nobligaciones', A, 10.5); box(ax, 10.1, 6, 5, 2.1, 'Recompensa\ndinero · estima\nseguridad y promoción', G, 10.2)
    txt(ax, 6.5, 9.4, 'Mucho esfuerzo, poca recompensa', 12, INK, w='bold'); soft(ax, 6.5, 1.5, 9.6, 1.6, 'Sobreimplicación: dificultad para\ndesconectar, que aumenta el riesgo', Y, 10.2); fin(fig, 'siegrist-balanza')

if want('burnout-perfil'):
    fig, ax = canvas(9.4, 4.6, 19.4, 9.2)
    for y, n, L in [(6.9, 'Burnout\n(MBI)', [('Agotamiento\nemocional', 1, 'alto'), ('Despersonalización', 1, 'alta'), ('Realización\npersonal', 0, 'baja')]), (2.4, 'Engagement\n(UWES)', [('Vigor', 1, 'alto'), ('Dedicación', 1, 'alta'), ('Absorción', 1, 'alta')])]:
        c = A if y > 5 else G; txt(ax, 2.1, y, n, 12, c, w='bold')
        for i, (t, u, g) in enumerate(L):
            x = 6.6 + i * 5; soft(ax, x, y, 4.7, 3.4, '', c); txt(ax, x - .55, y + .5, t, 10, w='bold'); txt(ax, x - .55, y - .95, g, 12, c, w='bold'); arr(ax, (x + 1.85, y - 1.1 if u else y + 1.1), (x + 1.85, y + 1.1 if u else y - 1.1), c, lw=3.5, ms=24)
    fin(fig, 'burnout-perfil')

if want('burnout-intervencion'):
    fig, ax = plt.subplots(figsize=(6.6, 3.6))
    for y, d, a, b, c in [(1, -.45, -.62, -.28, G), (0, -.18, -.32, -.03, P)]: ax.plot([a, b], [y, y], color=c, lw=3); ax.plot(d, y, 's', ms=12, color=c); ax.text(d, y + .2, f'{coma(d)} [{coma(a)}; {coma(b)}]', ha='center', color=INK, weight='bold', fontsize=10.5)
    ax.axvline(0, color=INK, lw=1.2, ls='--'); ax.text(.01, 1.42, 'sin efecto', fontsize=9, color=MUTE); ax.set_yticks([0, 1], ['Dirigidas al\nindividuo', 'Dirigidas a la\norganización'], color=INK, fontsize=10.5); ax.set_ylim(-.5, 1.6); ax.set_xlim(-.75, .14); ax.set_xticks([-.6, -.4, -.2, 0], ['−0,6', '−0,4', '−0,2', '0']); ax.set_xlabel('←  menos burnout\nDiferencia de medias estandarizada (IC del 95 %)'); clean(ax); fin(fig, 'burnout-intervencion', 'Datos: Panagioti et al. (2017), personal médico')

if want('modelo-drl'):
    fig, ax = canvas(9.8, 4.9, 20, 10)
    for y, L, n, c in [(7.6, ['Demandas', 'Agotamiento', 'Peor salud'], 'Deterioro de la salud', A), (2.9, ['Recursos del puesto\ny personales', 'Engagement', 'Mejor\nrendimiento'], 'Proceso motivacional', G)]:
        for x, t in zip([3, 10, 17], L): box(ax, x, y, 4.8, 1.6, t, c, 11)
        arr(ax, (5.5, y), (7.5, y), c, lw=2.4); arr(ax, (12.5, y), (14.5, y), c, lw=2.4); txt(ax, 10, 9.2 if y > 5 else 4.35, n, 11, c, w='bold')
    arr(ax, (3, 3.8), (3, 6.7), P, lw=2, ls='--'); txt(ax, 3.3, 5.3, 'amortiguan', 10, P, ha='left', w='bold'); arr(ax, (12, 6.75), (15.5, 3.8), A, lw=1.8); txt(ax, 14.4, 5.4, 'lo reduce', 10, A, ha='left')
    ax.plot([10, 10, 3], [2.05, 1.2, 1.2], color=V, lw=2); arr(ax, (3, 1.15), (3, 2.05), V, lw=2); txt(ax, 6.5, .6, 'job crafting: crear más recursos', 10, V, w='bold'); fin(fig, 'modelo-drl')

if want('iceberg-schein'):
    from matplotlib.patches import Polygon
    fig, ax = canvas(6.2, 5.8, 12, 11.2); ax.add_patch(Rectangle((0, 0), 12, 7.2, fc='#DCE8F0', ec='none')); ax.plot([0, 12], [7.2, 7.2], color=P, lw=2)
    ax.add_patch(Polygon([(6, 11), (8.6, 9), (9.6, 7.2), (11, 4.6), (8.8, 1), (6, .2), (3, 1.2), (1.1, 4.4), (2.4, 7.2), (3.6, 9.2)], fc='white', ec=P, lw=2))
    ax.plot([1.6, 10.5], [5.4, 5.4], color=MUTE, ls='--', lw=1)
    for y, t, d, c in [(8.8, 'Artefactos', 'lo que se ve y se oye', '#3A7A55'), (6.7, 'Valores declarados', 'lo que se dice que importa', '#8A5F00'), (3.7, 'Supuestos básicos', 'lo que se da por hecho\ny casi nadie comenta', P)]: txt(ax, 6, y, t, 13, c, w='bold'); txt(ax, 6, y - (.75 if y > 5 else 1.1), d, 10)
    fin(fig, 'iceberg-schein')

if want('valores-competencia'):
    fig, ax = plano('Orientación interna   ←   →   Orientación externa', 'Control   ←   →   Flexibilidad', 6, 5.4)
    for x, y, t, d, c in [(2.5, 7.5, 'Clan', 'participación\ncohesión\napoyo', G), (7.5, 7.5, 'Adhocracia', 'innovación\nriesgo\nadaptación', V), (2.5, 2.5, 'Jerarquía', 'normas\nestabilidad\neficiencia', P), (7.5, 2.5, 'Mercado', 'metas\ncompetencia\nresultados', A)]: box(ax, x, y, 4.6, 4.5, '', c); txt(ax, x, y + 1.1, t, 14, 'white', w='bold'); txt(ax, x, y - .6, d, 10.5, 'white')
    fin(fig, 'valores-competencia')

if want('estilos-conflicto'):
    fig, ax = plano('Interés por lo propio  →', 'Interés por lo de la otra parte  →', 6, 5.2)
    for x, y, t, d, c in [(2, 8.2, 'Ceder', 'gana la otra parte', T), (8, 8.2, 'Colaborar', 'se busca que\nganen las dos', G), (5, 5, 'Comprometerse', 'cada parte\nrenuncia a algo', Y), (2, 1.8, 'Evitar', 'no se aborda', '#6E7980'), (8, 1.8, 'Competir', 'se impone una parte', A)]: box(ax, x, y, 3.6, 2.3, '', c); txt(ax, x, y + .55, t, 11, tcol(c), w='bold'); txt(ax, x, y - .4, d, 9, tcol(c))
    fin(fig, 'estilos-conflicto')
