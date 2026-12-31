"""Figuras propias del temario de Violencia sexual en la edad adulta. python3 tools/figuras.py → img/*"""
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
MAC = 'Macroencuesta de Violencia contra la Mujer 2024 (España), mujeres de 16 o más años'
def two(name, L, l1, l2, c1, c2, yl, nota, ymax):
    fig, ax = plt.subplots(figsize=(7.8, 3.7)); clean(ax)
    for i, (l, a, b) in enumerate(L):
        for d, v, c in ((-.19, a, c1), (.19, b, c2)): ax.bar(i + d, v, .36, color=c); ax.text(i + d, v + ymax * .015, dec(v, 1) + ' %', ha='center', fontsize=10, weight='bold', color=INK)
    ax.set_xticks(range(len(L))); ax.set_xticklabels([l[0] for l in L], fontsize=9.6, color=INK); ax.set_ylim(0, ymax); ax.set_ylabel(yl); ax.bar(0, 0, color=c1, label=l1); ax.bar(0, 0, color=c2, label=l2); ax.legend(frameon=False, ncol=2, loc='upper right', fontsize=9.4); note(ax, nota, -.27); save(fig, name)
# ---------- U1 ----------
if want('fig-consentir'):
    fig, ax = canvas(9, 4.2, 18, 8.4)
    for i, (t, d) in enumerate([('Libre', 'sin miedo\nni presión'), ('Claro', 'se expresa\ncon actos'), ('Específico', 'un sí no vale\npara todo'), ('Reversible', 'se puede\nparar'), ('Posible', 'consciente y\ncapaz de decidir')]): x = 1.9 + i * 3.55; box(ax, x, 6.8, 3.1, 1.3, t, G, 10.6); txt(ax, x, 5.1, d, 9.6)
    ax.add_patch(FancyBboxPatch((.4, .6), 17.2, 3, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=A, lw=1.6)); txt(ax, 9, 3, 'No equivale a consentir', 11, A, weight='bold'); txt(ax, 9, 1.65, 'el silencio · quedarse quieta o quieto · ser pareja · haber dicho sí antes\nhaber bebido · ceder por miedo · haber invitado a casa', 10); note(ax, 'Elaboración propia; el art. 178.1 del Código Penal exige que la voluntad se exprese de manera clara', -.03); save(fig, 'fig-consentir.png')
if want('fig-ley'):
    pasos('fig-ley.png', [('Antes de\noctubre de 2022', 'Dos delitos: «agresión», con violencia\no intimidación, y «abuso», sin ellas', MUTE), ('LO 10/2022\n7 de octubre de 2022', 'Un solo delito, agresión sexual,\ndefinido por la falta de consentimiento', P), ('LO 4/2023\n29 de abril de 2023', 'Misma definición; más pena si hay\nviolencia, intimidación o voluntad anulada', A)], 'Resumen docente (BOE, consultado el 31/12/2026). Las fechas son de entrada en vigor', w=10.2, h=2.8, fs=9.6)
# ---------- U2 ----------
if want('fig-espana'):
    two('fig-espana.png', [('Cualquier\nviolencia sexual', 14.5, 7.7), ('Violación', 3.1, 5.9)], 'Fuera de la pareja', 'De la pareja o expareja', P, A, 'Alguna vez en la vida (%)', MAC, 19)
if want('fig-denuncia'):
    bars('fig-denuncia.png', [('Violación', 9.9, A), ('Intento de violación', 8.4, Y), ('Otras formas', 4.0, P)], 'Mujeres que lo denunciaron (%)', 'Violencia sexual fuera de la pareja. ' + MAC, 100)
if want('fig-agresor'):
    bars('fig-agresor.png', [('Amigo o conocido', 62.7, A), ('Familiar', 23.1, P), ('Desconocido', 12.0, MUTE)], 'Mujeres violadas fuera de la pareja que señalan a cada hombre (%)', 'Respuesta múltiple. ' + MAC, 80)
# ---------- U3 ----------
if want('fig-niveles'):
    from matplotlib.patches import Ellipse
    fig, ax = canvas(8.8, 4.6, 17.6, 9.2)
    for w, h, c, t, y in [(17, 8.6, '#DCE7EF', 'SOCIEDAD · desigualdad, normas que justifican la violencia', 7.9), (13.6, 6.5, '#B9D0DF', 'COMUNIDAD · tolerancia, quejas sin respuesta', 6.0), (10.2, 4.5, '#7FA6BF', 'RELACIONES · grupo que presiona', 4.0), (6.4, 2.4, P, 'INDIVIDUO', 1.75)]: ax.add_patch(Ellipse((8.8, .4 + h / 2), w, h, fc=c, ec='white', lw=2)); txt(ax, 8.8, y, t, 9 if c != P else 11, 'white' if c == P else INK, weight='bold')
    txt(ax, 8.8, 1.1, 'actitudes de quien agrede', 9, 'white'); note(ax, 'Modelo ecológico aplicado a la conducta de agredir; esquema propio. Riesgo no es causa', -.02); save(fig, 'fig-niveles.png')
if want('fig-quimica'):
    table('fig-quimica.png', ['', 'Sumisión química', 'Vulnerabilidad química'], [('Quién administra', 'el agresor, sin que\nla persona lo sepa', 'la persona consumió\npor su cuenta'), ('Qué hace el agresor', 'anula la voluntad', 'se aprovecha de que\nno puede decidir'), ('¿Hay consentimiento?', 'no', 'no'), ('Frecuencia', 'menos habitual', 'la más habitual\nen los estudios'), ('De quién es la culpa', 'de quien agrede', 'de quien agrede')], [4.4, 5.6, 5.6], [INK, A, P], w=8.8, rh=.72, fs=9.4, hfs=10.2)
# ---------- U4 ----------
if want('fig-pareja'):
    bars('fig-pareja.png', [('Violación por la pareja o expareja', 5.9, A), ('Violación fuera de la pareja', 3.1, P)], 'Mujeres, alguna vez en la vida (%)', MAC, 8, h=2.1)
if want('fig-barreras'):
    table('fig-barreras.png', ['Situación', 'Barrera frecuente', 'Qué adaptar'], [('Discapacidad', 'depender de quien agrede;\nno ser creída', 'lectura fácil, apoyos,\nhablar a solas'), ('Vejez', 'se atribuye a confusión\no no se pregunta', 'preguntar; revisar\nla residencia o el cuidado'), ('Migración', 'idioma, miedo\na la expulsión', 'intérprete profesional,\ninformar de derechos'), ('Trata', 'control y amenazas', 'seguridad, entidad\nespecializada'), ('Personas LGTBIQ+', 'temor a que se revele\nsu identidad', 'no dar nada por supuesto,\nconfidencialidad'), ('Hombres', 'no reconocerse\ncomo víctimas', 'nombrarlo, derivar\na recursos para ellos')], [3.8, 5.8, 6], [INK, A, G], w=9, rh=.74, fs=9.3, hfs=10.2)
# ---------- U5 ----------
if want('fig-mitos'):
    table('fig-mitos.png', ['Familia', 'Ejemplo de mito', 'Qué dicen los datos'], [('«Mintió»', 'casi todas las denuncias\nson falsas', 'las falsas confirmadas\nson una minoría'), ('«Lo buscó»', 'iba vestida así,\nhabía bebido', 'nada de eso es consentir;\ndecide quien agrede'), ('«Él no quería»', 'no pudo controlarse', 'es una conducta,\nno un impulso ciego'), ('«No fue\npara tanto»', 'sin golpes no hay daño', 'la coacción sin fuerza también\nse asocia a malestar')], [3.4, 5.6, 6.4], [INK, A, G], w=9, rh=.78, fs=9.4, hfs=10.2)
if want('fig-reacciones'):
    table('fig-reacciones.png', ['Ayudan', 'Dañan'], [('Creer y escuchar', 'Culpar o poner en duda'), ('Preguntar qué necesita', 'Decidir en su lugar'), ('Ofrecer ayuda práctica', 'Quitar importancia o distraer'), ('Seguir tratándola igual', 'Tratarla como si estuviera rota'), ('Respetar su silencio', 'Hacer que consuele a los demás')], [7.6, 7.6], [G, A], w=8, rh=.55, fs=10, hfs=11)
if want('fig-miedo'):
    two('fig-miedo.png', [('Evitó calles o zonas\n(violencia sexual fuera de la pareja)', 59.8, 26.3), ('Evitó estar a solas con un conocido\n(violación fuera de la pareja)', 28.1, 5.0)], 'La sufrieron', 'Sin violencia sexual fuera de la pareja', A, MUTE, 'En los últimos 12 meses (%)', MAC, 80)
# ---------- U6 ----------
if want('fig-silencio'):
    bars('fig-silencio.png', [('Era menor de edad', 37.9, P), ('Vergüenza', 37.6, A), ('No le dio importancia', 32.7, MUTE), ('Temor a no ser creída', 21.4, A), ('Miedo al agresor', 20.6, A), ('Pensó que era culpa suya', 19.3, A), ('«Eran otros tiempos»', 19.2, MUTE)], 'Motivos para no denunciar una violación fuera de la pareja (%)', 'Respuesta múltiple. ' + MAC, 46)
if want('fig-ecologico'):
    fig, ax = canvas(9, 4.2, 18, 8.4)
    for i, (t, d, c) in enumerate([('Persona', 'historia,\nrecursos', P), ('Agresión', 'vínculo,\nviolencia', V), ('Apoyos', 'familia,\namistades', G), ('Sistemas', 'sanidad,\njusticia', T), ('Cultura', 'mitos,\nnormas', MUTE)]): x = 1.9 + i * 3.55; box(ax, x, 6.9, 3.1, 1.3, t, c, 10.8); txt(ax, x, 5.2, d, 10); arr(ax, (x, 4.4), (x, 3.3), c=MUTE)
    box(ax, 9, 2.4, 16.8, 1.5, 'La autoculpa puede alimentarse desde cualquiera de los cinco', SOFT, 11, tc=INK, ec=A); note(ax, 'Resumen propio del modelo de Campbell, Dworkin y Cabral (2009), que añade la historia de otros traumas', .02); save(fig, 'fig-ecologico.png')
# ---------- U7 ----------
if want('fig-inmovilidad'):
    bars('fig-inmovilidad.png', [('Inmovilidad significativa', 70, P), ('Inmovilidad extrema', 48, A)], 'Mujeres atendidas en el primer mes (%)', 'Möller, Söndergaard y Helström (2017), 298 mujeres, Estocolmo. La extrema está incluida en la significativa', 100, 0, h=2.1)
if want('fig-curso'):
    fig, ax = plt.subplots(figsize=(7.6, 3.6)); clean(ax); x = [1, 12]; y = [74.58, 41.49]; ax.errorbar(x, y, yerr=[[74.58 - 67.21, 41.49 - 32.36], [81.29 - 74.58, 50.92 - 41.49]], fmt='o', color=A, ms=10, capsize=5, lw=1.8)
    for a, b, t in ((1, 74.58, '74,6 %'), (12, 41.49, '41,5 %')): ax.text(a + .35, b, t, fontsize=12, weight='bold', color=INK, va='center')
    ax.axvspan(1, 3, color=G, alpha=.16); ax.text(3.2, 92, 'la mayor parte de la mejoría\nocurre en los 3 primeros meses', fontsize=9.4, color=INK, va='center'); ax.set_xlim(0, 14); ax.set_ylim(0, 100); ax.set_xticks([1, 3, 6, 9, 12]); ax.set_xlabel('Meses desde la agresión'); ax.set_ylabel('Cumple criterios de TEPT (%)'); note(ax, 'Dworkin et al. (2023), 22 muestras y 2.106 personas; barras: intervalo de confianza del 95 %', -.27); save(fig, 'fig-curso.png')
# ---------- U8 ----------
if want('fig-culpa'):
    fig, ax = canvas(8.8, 3.9, 17.6, 7.8)
    for x, t, d, c in [(4.4, 'CULPA', '«Hice algo mal»\nMira una conducta.\nEmpuja a repasar y reparar.', P), (13.2, 'VERGÜENZA', '«Soy algo malo»\nMira a la persona entera.\nEmpuja a esconderse.', V)]: box(ax, x, 6.4, 6, 1.4, t, c, 12); txt(ax, x, 4.2, d, 10.6)
    box(ax, 8.8, 1.3, 16, 1.4, 'Sentirse culpable no es ser responsable: decidió quien agredió', SOFT, 10.8, tc=INK, ec=G); note(ax, ESQ, -.03); save(fig, 'fig-culpa.png')
if want('fig-suicidio'):
    two('fig-suicidio.png', [('Pensamientos de suicidio,\nalguna vez', 41.3, 5.9), ('Intento de suicidio,\nalguna vez', 18.7, 1.4)], 'Violadas fuera de la pareja', 'Sin violencia sexual', A, MUTE, 'Mujeres (%)', MAC + '. Asociación, no causa', 56)
# ---------- U9 ----------
if want('fig-primera'):
    pasos('fig-primera.png', [('Seguridad', '¿está a salvo\nahora?', A), ('Salud física', '¿necesita atención\nurgente?', T), ('Calma', 'agua, abrigo,\nprivacidad', G), ('Información', 'breve y\ncon opciones', P), ('Elección', 'decide ella o él,\na su ritmo', V), ('Conexión', 'apoyos y\npróxima cita', Y)], 'Propuesta de elaboración propia, coherente con los primeros auxilios psicológicos')
if want('fig-decir'):
    table('fig-decir.png', ['Puede ayudar', 'Mejor evitar'], [('«Siento lo que te ha pasado»', '«Podría haber sido peor»'), ('«Te creo. No es culpa tuya»', '«¿Por qué no te fuiste?»'), ('«Tú decides qué hacemos ahora»', '«Tienes que denunciar»'), ('«No hace falta que cuentes los detalles»', '«Cuéntamelo todo desde el principio»'), ('«Te explico qué opciones hay»', '«Te prometo que lo van a condenar»')], [8, 8], [G, A], w=8.8, rh=.55, fs=10, hfs=11)
if want('fig-seguridad'):
    fig, ax = canvas(8.8, 4.7, 17.6, 9.4)
    for i, (t, c) in enumerate([('Mis señales de aviso', MUTE), ('Lo que puedo hacer por mi cuenta', G), ('Lugares y personas que me distraen', G), ('Personas a quienes pedir ayuda', T), ('Profesionales y teléfonos: 024, 112', P), ('Hacer mi entorno más seguro', A)]): y = 8.6 - i * 1.48; ax.add_patch(Circle((1.2, y), .5, color=c)); txt(ax, 1.2, y, str(i + 1), 11, 'white', weight='bold'); box(ax, 9.6, y, 14.6, 1.05, t, SOFT, 11, tc=INK, ec=c)
    note(ax, 'Adaptado del plan de seguridad de Stanley y Brown; formulación propia', -.02); save(fig, 'fig-seguridad.png')
# ---------- U10 ----------
if want('fig-terapias'):
    table('fig-terapias.png', ['', 'CPT', 'Exposición prolongada', 'EMDR'], [('Foco', 'creencias sobre\nlo ocurrido', 'evitación\ny miedo', 'recuerdo\nperturbador'), ('Qué se hace', 'cuestionar puntos\nde atasco', 'exposición en imaginación\ny a lugares seguros', 'recordar con estimulación\nbilateral'), ('Tareas en casa', 'hojas de trabajo', 'escuchar y practicar', 'pocas'), ('Ensayo con\nmujeres violadas', 'Resick et al. (2002)', 'Resick et al. (2002),\nRothbaum et al. (2005)', 'Rothbaum et al. (2005)'), ('Resultado', 'similar a exposición;\nalgo mejor en culpa', 'similar a CPT\ny a EMDR', 'similar a exposición')], [3.6, 5, 5.6, 5.4], [INK, P, A, V], w=10.2, rh=.76, fs=9, hfs=10)
if want('fig-cochrane'):
    fig, ax = plt.subplots(figsize=(8, 2.7)); clean(ax); L = [('Depresión\n(12 estudios, 901 personas)', -.82, -1.17, -.48, P), ('TEPT\n(16 estudios, 1.130 personas)', -.83, -1.22, -.44, A)]
    for i, (l, m, a, b, c) in enumerate(L): ax.plot([a, b], [i, i], color=c, lw=3); ax.plot(m, i, 's', color=c, ms=11); ax.text(m, i + .22, dec(m).replace('-', '−'), ha='center', fontsize=11, weight='bold', color=INK)
    ax.set_yticks([0, 1]); ax.set_yticklabels([l[0] for l in L], fontsize=9.6, color=INK); ax.axvline(0, color=INK, lw=1); ax.set_xlim(-1.5, .3); ax.set_ylim(-.5, 1.6); comma(ax.xaxis); ax.set_xlabel('Diferencia estandarizada (SMD): hacia la izquierda, menos síntomas'); note(ax, "O'Doherty et al. (2023), Cochrane, frente a control inactivo. Certeza baja; 99 % mujeres", -.42); save(fig, 'fig-cochrane.png')
# ---------- U11 ----------
if want('fig-responsabilidad'):
    fig, ax = canvas(9.2, 4.4, 18.4, 8.8)
    for i, (t, d, c) in enumerate([('Responsabilidad', '¿Quién decidió hacer daño?', A), ('Intención', '¿Qué pretendías tú al ir, al quedarte, al beber?', P), ('Previsión', '¿Qué sabías entonces, y qué sabes solo ahora?', T), ('Arrepentimiento', '¿Lamentar una decisión te convierte en culpable?', V)]): y = 7.7 - i * 1.85; box(ax, 3.3, y, 5.6, 1.35, t, c, 10.8); txt(ax, 6.7, y, d, 10.6, INK, ha='left')
    note(ax, 'Preguntas de elaboración propia para el diálogo socrático, no para un interrogatorio', -.02); save(fig, 'fig-responsabilidad.png')
# ---------- U12 ----------
if want('fig-muestras'):
    L = [('Boca', 48, '48 horas', P), ('Sangre (tóxicos)', 48, '48 horas', V), ('Zona anal', 72, '72 horas', P), ('Superficie del cuerpo', 72, '72 horas', P), ('Orina (tóxicos)', 120, '5 días', V), ('Vagina', 240, 'de 7 a 10 días', P)]
    fig, ax = plt.subplots(figsize=(8.8, 3.8)); clean(ax)
    for i, (l, v, t, c) in enumerate(L[::-1]): ax.barh(i, v / 24, color=c, height=.6); ax.text(v / 24 + (.12 if v != 48 else 1.15), i, t, va='center', fontsize=10.4, weight='bold', color=INK)
    ax.set_yticks(range(6)); ax.set_yticklabels([l[0] for l in L[::-1]], fontsize=10, color=INK); ax.set_xlim(0, 12.2); ax.set_xlabel('Días desde la agresión, como máximo orientativo'); ax.axvline(3, color=A, ls='--', lw=1.2); ax.text(3.1, 5.55, 'mejor antes de 72 horas', fontsize=9, color=A); ax.set_ylim(-.5, 5.9); note(ax, 'Guía común del SNS (2023) y plazos del Consejo Médico Forense (2021). Fuera de plazo también hay que atender', -.25); save(fig, 'fig-muestras.png')
if want('fig-necesidades'):
    fig, ax = canvas(9, 4.8, 18, 9.6); box(ax, 9, 4.8, 4.4, 1.6, 'La persona\ndecide el orden', INK, 11)
    for x, y, t, c in [(3, 8, 'Seguridad\ny vivienda', A), (9, 8.5, 'Salud física\ny mental', T), (15, 8, 'Ingresos\ny ayudas', G), (3, 1.6, 'Hijos y\nfamilia', Y), (9, 1.1, 'Trabajo\no estudios', P), (15, 1.6, 'Papeles, idioma\ny justicia', V)]: arr(ax, (9 + (x - 9) * .28, 4.8 + (y - 4.8) * .3), (9 + (x - 9) * .62, 4.8 + (y - 4.8) * .74), c=MUTE); box(ax, x, y, 4.6, 1.6, t, c, 10.6, tc=INK if c == Y else 'white')
    note(ax, ESQ, -.02); save(fig, 'fig-necesidades.png')
# ---------- U13 ----------
if want('fig-recorrido'):
    pasos('fig-recorrido.png', [('Denuncia', 'policía, guardia\ncivil o juzgado', P), ('Instrucción', 'declaraciones, forense,\nmedidas de protección', P), ('¿Hay base\npara juzgar?', 'si no, se archiva:\nno significa que mintió', Y), ('Juicio oral', 'declaración\ny pruebas', A), ('Sentencia', 'condena\no absolución', V), ('Recursos y\nejecución', 'indemnización,\navisos', G)], 'Esquema simplificado del proceso penal español. No es asesoramiento jurídico', fs=8.8)
if want('fig-acompanar'):
    table('fig-acompanar.png', ['Antes', 'Durante', 'Después'], [('Explicar quién es quién\nen la sala', 'Estar presente', 'Parar, comer algo,\ndescansar'), ('Pactar cómo pedir\nuna pausa', 'No responder\npor ella', 'Recordar que hizo\nlo que podía hacer'), ('Practicar cómo calmarse,\nnunca el relato', 'No hacer gestos ni\ncomentar el testimonio', 'Plan para esa tarde\ny cita cercana')], [5.6, 5.4, 5.4], [P, Y, G], w=9.2, rh=.8, fs=9.8, hfs=10.8)
# ---------- U14 ----------
if want('fig-clinico-perito'):
    table('fig-clinico-perito.png', ['', 'Terapeuta', 'Perito'], [('Para quién trabaja', 'la persona atendida', 'el juzgado, o la parte\nque lo propone'), ('Actitud', 'apoyo y alianza', 'imparcialidad, hipótesis\nalternativas'), ('Fuentes', 'sobre todo lo que\ncuenta la persona', 'entrevista, pruebas,\nautos, terceros'), ('Escribe', '«la paciente refiere…»,\nestado y evolución', 'método, resultados\ny límites'), ('No debe', 'afirmar que el hecho\nestá probado', 'decidir si el acusado\nes culpable')], [4, 5.6, 5.8], [INK, G, P], w=9, rh=.74, fs=9.6, hfs=10.6)
if want('fig-falsas'):
    fig, ax = canvas(9.2, 4.6, 18.4, 9.2)
    for i, (t, d, c) in enumerate([('Falsa', 'se demuestra que el hecho no ocurrió', A), ('No probada', 'no hay prueba suficiente en un sentido ni en otro', MUTE), ('Archivada', 'el proceso se detiene, a menudo por falta de pruebas', P), ('Absolución', 'no se supera la presunción de inocencia', V), ('No seguir adelante', 'la persona deja de colaborar, por miedo o cansancio', T)]): y = 8.4 - i * 1.7; box(ax, 3.3, y, 5.6, 1.25, t, c, 10.6); txt(ax, 6.7, y, d, 10.2, INK, ha='left')
    note(ax, 'Solo la primera es una denuncia falsa. Esquema de elaboración propia', -.02); save(fig, 'fig-falsas.png')
# ---------- U15 ----------
if want('fig-programas'):
    table('fig-programas.png', ['Programa', 'Mejora', 'Conducta de agredir'], [('Charla breve suelta', 'conocimientos, a veces actitudes', 'sin cambio demostrado'), ('Programas para hombres', 'actitudes (d = −0,24)', 'sin efecto significativo'), ('Formación de testigos', 'más intervenciones', 'sin efecto detectado'), ('Safe Dates y cambios\nen el edificio escolar', 'normas y entorno', 'menos violencia\nen estudios rigurosos')], [5, 5.8, 5.4], [INK, G, A], w=9, rh=.72, fs=9.4, hfs=10.2)
if want('fig-eaaa'):
    two('fig-eaaa.png', [('Violación consumada', 5.2, 9.8), ('Intento de violación', 3.4, 9.3)], 'Programa EAAA', 'Folletos informativos', G, MUTE, 'Riesgo en un año (%)', 'Senn et al. (2015), 893 universitarias de Canadá, ensayo aleatorizado', 13.5)
# ---------- U16 ----------
if want('fig-mapa'):
    from matplotlib.patches import Ellipse
    fig, ax = canvas(8.8, 4.8, 17.6, 9.6)
    for w, h, c in [(17, 9.2, '#E6EEF4'), (12, 6.4, '#BFD3E0'), (6.6, 3.5, G)]: ax.add_patch(Ellipse((8.8, 4.8), w, h, fc=c, ec='white', lw=2))
    txt(ax, 8.8, 5.4, 'ÍNTIMOS', 10.6, 'white', weight='bold'); txt(ax, 8.8, 4.3, '¿Quién me cree\ny me calma?', 9.6, 'white'); txt(ax, 8.8, 7.35, 'CERCANOS · ¿quién me echa una mano?', 9.4, INK, weight='bold'); txt(ax, 8.8, 2.25, 'amistades, trabajo, grupo', 9.4); txt(ax, 8.8, 8.65, 'SERVICIOS Y COMUNIDAD', 9.4, INK, weight='bold'); txt(ax, 8.8, .95, 'centro de crisis, salud, asociaciones', 9.4); note(ax, ESQ + '. Cada persona dibuja el suyo', -.02); save(fig, 'fig-mapa.png')
if want('fig-desgaste'):
    table('fig-desgaste.png', ['', 'Desgaste profesional', 'Estrés traumático\nsecundario', 'Trauma vicario'], [('De dónde viene', 'la carga y las\ncondiciones de trabajo', 'el contacto con\nel trauma ajeno', 'la exposición\nacumulada'), ('Cómo se nota', 'agotamiento, cinismo', 'imágenes intrusivas,\nevitación, alerta', 'cambia la forma de ver\nel mundo y a los demás'), ('Qué ayuda', 'reparto de casos,\ndescansos', 'supervisión, apoyo\ny tratamiento', 'supervisión, equipo,\nsentido del trabajo')], [3.6, 5.2, 5.2, 5.4], [INK, P, A, V], w=10, rh=.82, fs=9.3, hfs=9.6)
