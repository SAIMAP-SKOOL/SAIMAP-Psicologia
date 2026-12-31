"""Figuras propias del temario de Abuso sexual en la infancia. python3 tools/figuras.py → img/*"""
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
# ---------- U1 ----------
if want('fig-definicion'):
    fig, ax = canvas(8.4, 3.7, 16.8, 7.4)
    box(ax, 4, 5.4, 6.6, 2.4, 'ASIMETRÍA\nedad, poder, conocimiento\no dependencia', P, 10); box(ax, 12.8, 5.4, 6.6, 2.4, 'USO SEXUAL\nel menor sirve al interés\nsexual de otra persona', A, 10); txt(ax, 8.4, 5.4, '+', 22, INK, weight='bold'); arr(ax, (4, 4.1), (7, 2.5)); arr(ax, (12.8, 4.1), (9.8, 2.5)); box(ax, 8.4, 1.6, 7.6, 1.6, 'Abuso sexual infantil', INK, 12)
    txt(ax, 8.4, .35, 'No hacen falta ni la fuerza ni el contacto físico', 9.6, A, style='italic'); note(ax, ESQ, -.04); save(fig, 'fig-definicion.png')
if want('fig-juego'):
    table('fig-juego.png', ['Rasgo', 'Juego esperable', 'Conviene evaluar'], [('Participantes', 'edad y desarrollo parecidos', 'diferencia clara de edad o poder'), ('Tono', 'curiosidad, risa, espontáneo', 'secreto, miedo, enfado'), ('Frecuencia', 'de vez en cuando', 'insistente, desplaza otros juegos'), ('Al redirigir', 'cambia de actividad', 'vuelve a hacerlo una y otra vez'), ('Conocimientos', 'propios de su edad', 'impropios de su edad'), ('Presión', 'nadie obliga', 'hay presión, trampa o amenaza')], [3.6, 5.6, 6.2], [INK, G, A], w=8.6, fs=9.2, hfs=10)
# ---------- U2 ----------
if want('fig-prevalencia'):
    fig, ax = plt.subplots(figsize=(8, 3.7)); clean(ax); L = [('Pereda et al.\n(2009a)', 19.7, 7.9), ('Stoltenborgh et al.\n(2011), autoinforme', 18.0, 7.6), ('Cagney et al.\n(2025), modelo GBD', 18.9, 14.8)]
    for i, (l, m, h) in enumerate(L):
        for d, v, c in ((-.19, m, V), (.19, h, T)): ax.bar(i + d, v, .36, color=c); ax.text(i + d, v + .4, dec(v, 1) + ' %', ha='center', fontsize=10, weight='bold', color=INK)
    ax.set_xticks(range(3)); ax.set_xticklabels([l[0] for l in L], fontsize=9.6, color=INK); ax.set_ylim(0, 24); ax.set_ylabel('Porcentaje antes de los 18'); ax.bar(0, 0, color=V, label='Mujeres'); ax.bar(0, 0, color=T, label='Hombres'); ax.legend(frameon=False, ncol=2, loc='upper center'); note(ax, 'Estudios con definiciones y métodos distintos: orientan, no se restan entre sí', -.26); save(fig, 'fig-prevalencia.png')
if want('fig-espana'):
    bars('fig-espana.png', [('Pareja', 32.3, A), ('Adulto desconocido', 25.6, MUTE), ('Amistades', 21.0, Y), ('Padre', 15.7, P), ('Madre', 11.5, P), ('Pareja del padre', 11.5, P)][:4], 'Personas que señalan a cada autor (%)', 'Violencia sexual en infancia o adolescencia, n = 2613 (respuesta múltiple). Ministerio de Juventud e Infancia (2025)', 38)
if want('fig-riesgo'):
    bars('fig-riesgo.png', [('Otras victimizaciones previas', .340, A), ('Mala relación con los padres', .292, P), ('Ser chica', .290, MUTE), ('Otro maltrato en casa', .267, A), ('Maltrato en la historia de los padres', .265, P), ('Enfermedad crónica física o mental', .193, MUTE), ('Aislamiento social de la familia', .191, P), ('Violencia en la pareja', .188, A), ('Familia no nuclear', .118, P)], 'Asociación con sufrir abuso sexual (r)', 'Selección de factores de Assink et al. (2019), metaanálisis. Asociación no es causa ni culpa', .4, 2, '', h=4.6)
# ---------- U3 ----------
if want('fig-sintomas'):
    fig, ax = canvas(8.6, 3.5, 17.2, 7)
    for x0, k, t, c in [(.6, 1, 'sin síntomas\nen el momento de evaluar', MUTE), (9.2, 2, 'mejoraban\nen 12-18 meses', G)]:
        for i in range(3): ax.add_patch(Circle((x0 + 1.2 + i * 2.3, 5), .9, color=c if i < k else '#E5E1D8'))
        txt(ax, x0 + 3.5, 3.1, ('Alrededor de 1 de cada 3' if k == 1 else 'Alrededor de 2 de cada 3'), 11.5, INK, weight='bold'); txt(ax, x0 + 3.5, 1.7, t, 10.4)
    note(ax, 'Datos aproximados de Kendall-Tackett, Williams y Finkelhor (1993), 45 estudios', -.02); save(fig, 'fig-sintomas.png')
if want('fig-dinamicas'):
    table('fig-dinamicas.png', ['Dinámica', 'Qué ocurre', 'Qué puede quedar'], [('Sexualización\ntraumática', 'Se enseña una sexualidad\nimpropia de su edad', 'Confusión entre afecto,\nsexo y cuidado'), ('Traición', 'Daña quien debía cuidar,\no nadie protege', 'Desconfianza, dependencia,\nrabia'), ('Estigmatización', 'Recibe mensajes de culpa,\nsuciedad o secreto', 'Vergüenza, sentirse\ndiferente, aislarse'), ('Indefensión', 'Su voluntad no cuenta\ny no puede pararlo', 'Miedo, alerta, necesidad\nde control')], [3.8, 5.8, 5.6], [P, A, V], w=8.8, rh=.8, fs=9.2, hfs=10)
# ---------- U4 ----------
if want('fig-grooming'):
    pasos('fig-grooming.png', [('Seleccionar\na un menor', 'Límites y supervisión\npara todos', P), ('Lograr acceso\ny aislarlo', 'Nadie a solas\nsin motivo ni registro', P), ('Ganar su\nconfianza', 'Regalos y secretos:\nse preguntan', T), ('Normalizar\nlo sexual', 'Educación sexual\ny derecho a decir que no', Y), ('Mantener\nel silencio', 'Adultos que escuchan\ny creen', A)], 'Arriba, fases del modelo de Winters, Jeglic y Kaylor (2020); abajo, qué las frena (propuesta propia). No siempre se dan todas ni en este orden')
if want('fig-digital'):
    bars('fig-digital.png', [('Abuso basado en imágenes', 11.0, A), ('Sexting sin consentimiento', 7.2, Y), ('Grooming por adultos', 5.4, P), ('Sextorsión', 3.5, V), ('Explotación comercial', 1.7, MUTE)], 'Prevalencia antes de los 18 años (%)', 'Encuesta de EE. UU.: Finkelhor, Turner y Colburn (2022). Las categorías se solapan', 13)
# ---------- U5 ----------
if want('fig-hechizo'):
    pasos('fig-hechizo.png', [('Efracción', 'Irrumpe en el espacio íntimo\ndel niño: vínculos, ideas', P), ('Captación', 'Atrae y retiene con la mirada,\nel tacto y la palabra', V), ('Programación', 'Guiones repetidos mantienen\nel dominio sin nombrarlo', A)], 'Metáfora clínica de Perrone y Nannini (1997), descrita a partir de fuentes secundarias. No es un diagnóstico', w=9, h=2.9, fs=10.4)
if want('fig-secreto'):
    fig, ax = canvas(8.8, 3.8, 17.6, 7.6)
    for x, t, d, c in [(4.4, 'SECRETO', 'Lo que no se cuenta.\nSe rompe cuando alguien\nhabla.', P), (13.2, 'PACTO', 'El acuerdo familiar\nde no revelarlo.\nPuede seguir en pie después.', A)]: box(ax, x, 6.2, 5.4, 1.4, t, c, 12); txt(ax, x, 4.1, d, 10.4)
    box(ax, 8.8, 1.2, 16, 1.4, 'Por eso, contarlo no basta: hay que comprobar quién protege desde hoy', SOFT, 10.4, tc=INK, ec=G); note(ax, 'Distinción de Perrone y Nannini (1997); esquema propio', -.03); save(fig, 'fig-secreto.png')
# ---------- U6 ----------
if want('fig-tiempos'):
    bars('fig-tiempos.png', [('Lo contó en el primer mes', 21.2, G), ('Tardó más de 5 años', 57.5, A)], 'Personas adultas que sufrieron abuso (%)', 'Datos de Hébert et al. (2009), Quebec. Además, cerca de 1 de cada 5 no lo había contado nunca', 70)
if want('fig-summit'):
    pasos('fig-summit.png', [('Secreto', 'Nadie debe\nsaberlo', P), ('Indefensión', 'No puede\npararlo', P), ('Acomodación', 'Se adapta para\nsobrevivir', T), ('Revelación\ntardía', 'Poco clara,\ncon dudas', Y), ('Retractación', 'Se desdice ante\nla presión', A)], 'Descripción de Summit (1983). Ayuda a entender el silencio; no sirve para probar un abuso')
# ---------- U7 ----------
if want('fig-indicadores'):
    fig, ax = canvas(9, 4.2, 18, 8.4)
    for i, (t, d, c, w) in enumerate([('Pesan mucho', 'Que el niño lo cuente · algunos hallazgos médicos\n(muestras biológicas, ciertas infecciones, embarazo)', A, 17), ('Obligan a preguntar', 'Conducta sexual impropia de su edad · dolor o lesiones\ngenitales sin explicación · regalos o dinero sin origen claro', Y, 17), ('No dicen el porqué', 'Pesadillas · tristeza · bajada de notas · enuresis · irritabilidad\n(aparecen en muchos problemas distintos)', MUTE, 17)]):
        y = 7 - i * 2.75; ax.add_patch(FancyBboxPatch((.4, y - 1.15), 17.2, 2.3, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.8)); box(ax, 3, y, 4.6, 1.5, t, c, 10.2, tc=INK if c == Y else 'white'); txt(ax, 11.5, y, d, 9.2)
    note(ax, 'Orientación propia a partir del protocolo sanitario del SNS (2024). Un indicador inespecífico no basta para afirmar un abuso, y su ausencia no lo descarta', -.03); save(fig, 'fig-indicadores.png')
if want('fig-acogida'):
    pasos('fig-acogida.png', [('Escuchar', 'con calma,\nsin interrumpir', P), ('Creer', '«Gracias por\ncontármelo»', T), ('Descargar', '«No es culpa\ntuya»', G), ('No prometer', 'secreto ni\nresultados', Y), ('Anotar', 'sus palabras\nexactas', V), ('Actuar', 'proteger y\ncomunicar hoy', A)], 'Propuesta de elaboración propia')
# ---------- U8 ----------
if want('fig-circuito'):
    fig, ax = canvas(9.6, 4.9, 19.2, 9.8)
    box(ax, 9.6, 9, 9, 1.2, 'Indicios o revelación', INK, 11); box(ax, 9.6, 7, 9, 1.2, '¿Corre peligro hoy?', Y, 11, tc=INK); arr(ax, (9.6, 8.4), (9.6, 7.65)); arr(ax, (6.5, 6.4), (4.6, 5.4)); arr(ax, (12.7, 6.4), (14.6, 5.4)); txt(ax, 4.9, 6.1, 'sí', 11, A, weight='bold'); txt(ax, 15.3, 6.1, 'no parece', 11, G, weight='bold')
    box(ax, 4.6, 4.5, 8, 1.7, '112, policía o fiscalía\n+ servicios sociales', A, 10.2); box(ax, 14.6, 4.5, 8, 1.7, 'Servicios sociales, sin demora\n+ denuncia si hay relato de abuso', G, 10.2); arr(ax, (4.6, 3.6), (7.4, 2.5)); arr(ax, (14.6, 3.6), (11.8, 2.5)); box(ax, 9.6, 1.7, 17, 1.5, 'Protección, atención sanitaria, apoyo a la familia y, si procede, justicia', P, 10.2); txt(ax, 9.6, .35, 'No hacen falta pruebas ni certeza: bastan indicios', 9.8, A, style='italic'); note(ax, 'Resumen propio: arts. 15 y 16 de la LO 8/2021 y art. 262 de la LECrim. Cada comunidad autónoma tiene su circuito', -.03); save(fig, 'fig-circuito.png')
if want('fig-barnahus'):
    fig, ax = canvas(8.6, 4.2, 17.2, 8.4)
    from matplotlib.patches import Polygon
    ax.add_patch(Polygon([(1.6, 5.6), (8.6, 8.2), (15.6, 5.6)], closed=True, fc=A)); ax.add_patch(Rectangle((2.2, .6), 12.8, 5, fc=SOFT, ec=A, lw=2)); txt(ax, 8.6, 6.4, 'BARNAHUS', 13, 'white', weight='bold')
    for i, (t, c) in enumerate([('Justicia', P), ('Servicios\nsociales', G), ('Salud', T), ('Terapia', V)]): box(ax, 3.9 + i * 3.13, 4.1, 2.7, 1.6, t, c, 9.8)
    txt(ax, 8.6, 2, 'Una casa, una entrevista grabada,\nun equipo coordinado alrededor del niño', 11, INK, weight='bold'); note(ax, ESQ, -.02); save(fig, 'fig-barnahus.png')
# ---------- U9 ----------
if want('fig-clinica-forense'):
    table('fig-clinica-forense.png', ['', 'Evaluación clínica', 'Evaluación forense'], [('Para qué', 'ayudar a la persona', 'responder a un juez'), ('Quién la pide', 'la familia o un servicio', 'el juzgado o las partes'), ('Papel', 'alianza y apoyo', 'imparcialidad'), ('Pregunta', '¿qué necesita?', '¿qué puede informarse, y cómo?'), ('Datos', 'confidenciales, con límites', 'van a un informe judicial'), ('Resultado', 'formulación y plan', 'informe pericial')], [3.2, 5.6, 6.2], [INK, G, P], w=8.6, fs=9.4, hfs=10.2)
# ---------- U10 ----------
if want('fig-nichd'):
    fig, ax = plt.subplots(figsize=(8, 3.1)); clean(ax); L = [('Invitaciones abiertas', 1.60, G), ('Detalles centrales del niño', .90, G), ('Preguntas sugestivas', -.63, A), ('Preguntas de opción', -.95, A)][::-1]
    for i, (l, v, c) in enumerate(L): ax.barh(i, v, color=c, height=.58); ax.text(v + (.04 if v > 0 else -.04), i, dec(v).replace('-', '−'), va='center', ha='left' if v > 0 else 'right', fontsize=10.5, weight='bold', color=INK)
    ax.set_yticks(range(4)); ax.set_yticklabels([l[0] for l in L], fontsize=10, color=INK); ax.axvline(0, color=INK, lw=1); ax.set_xlim(-1.3, 2); comma(ax.xaxis); ax.set_xlabel('Diferencia frente a la entrevista habitual (g)'); note(ax, 'Datos de Benia et al. (2015), 5 estudios', -.32); save(fig, 'fig-nichd.png')
if want('fig-embudo'):
    from matplotlib.patches import Polygon
    fig, ax = canvas(9, 4.4, 18, 8.8)
    for i, (t, d, c, w) in enumerate([('Invitación', '«Cuéntame todo lo que pasó»', G, 8.4), ('Pista', '«Has dicho que entró. Cuéntame más»', G, 7), ('Directa', '«¿Dónde estabas?»', Y, 5.6), ('Opción', '«¿Fue de día o de noche?»', Y, 4.4), ('Sugestiva', '«Te hizo daño, ¿verdad?»', A, 3.6)]):
        y = 8 - i * 1.7; box(ax, 4.6, y, w, 1.25, t, c, 10.4, tc=INK if c == Y else 'white'); txt(ax, 9.4, y, d, 10, INK, ha='left', style='italic')
    ax.annotate('', xy=(17.4, .7), xytext=(17.4, 8.4), arrowprops=dict(arrowstyle='-|>', color=A, lw=2)); txt(ax, 16.9, 4.6, 'más riesgo de contaminar', 9, A, rotation=90); note(ax, ESQ, -.03); save(fig, 'fig-embudo.png')
# ---------- U11 ----------
if want('fig-edades'):
    fig, ax = canvas(9.4, 3.3, 18.8, 6.6); ax.set_xlim(0, 18.8)
    for a, b, c, t in [(.6, 9.6, A, 'Menos de 16 años'), (9.6, 14.4, Y, '16 y 17 años'), (14.4, 18.2, G, '18 o más')]: ax.add_patch(Rectangle((a, 4.3), b - a - .08, 1.2, color=c)); txt(ax, (a + b) / 2, 4.9, t, 10.8, INK if c == Y else 'white', weight='bold')
    txt(ax, 5.1, 2.7, 'El acto sexual es delito (art. 181).\nExcepción: consentimiento libre con\nalguien próximo en edad y madurez\n(art. 183 bis)', 9.2); txt(ax, 12, 2.7, 'Puede consentir, pero no\nvale con violencia, abuso\nde superioridad\no explotación', 9.2); txt(ax, 16.3, 2.7, 'Normas\ngenerales de\nlibertad sexual', 9.2); note(ax, 'Resumen docente del Código Penal español (BOE, 31/12/2026). No es asesoramiento jurídico', -.03); save(fig, 'fig-edades.png')
if want('fig-sextorsion'):
    pasos('fig-sextorsion.png', [('Parar', 'ni pagar ni enviar\nnada más', A), ('Guardar', 'mensajes, perfiles\ny fechas', P), ('Bloquear', 'después de guardar\nlas pruebas', T), ('Contarlo', 'a un adulto\nde confianza', G), ('Pedir ayuda', '017, policía y Canal\nprioritario AEPD', V)], 'Propuesta propia. El profesional no copia, reenvía ni guarda las imágenes')
# ---------- U12 ----------
if want('fig-practice'):
    fig, ax = canvas(10.4, 3.6, 21, 7.2); L = [('P', 'Psicoeducación\ny pautas\nparentales'), ('R', 'Relajación'), ('A', 'Afecto:\nnombrar y\nregular'), ('C', 'Cognición:\nafrontar'), ('T', 'Trauma:\nnarrar y\nprocesar'), ('I', 'In vivo:\nexposición\nsegura'), ('C', 'Conjuntas:\nniño y\ncuidador'), ('E', 'Entrenar\nseguridad\nfutura')]
    for i, (k, t) in enumerate(L): c = P if i < 4 else A if i == 4 else G; x = 1.45 + i * 2.6; box(ax, x, 5, 1.7, 1.7, k, c, 18); txt(ax, x, 2.9, t, 8.8)
    for a, b, t, c in [(.4, 10.5, 'Estabilizar', P), (10.9, 13.0, 'Narrar', A), (13.5, 20.7, 'Integrar', G)]: ax.plot([a, b], [1.35, 1.35], color=c, lw=3); txt(ax, (a + b) / 2, .75, t, 10, c, weight='bold')
    txt(ax, 10.5, 6.6, 'La implicación del cuidador recorre todo el tratamiento', 9.6, INK, style='italic'); note(ax, 'Componentes de la TF-CBT (Cohen, Mannarino y Deblinger); esquema propio', -.03); save(fig, 'fig-practice.png')
if want('fig-evidencia'):
    table('fig-evidencia.png', ['Tratamiento', 'Qué muestran los estudios', 'Cautela'], [('TF-CBT', 'La que reúne más ensayos;\nmejora mantenida en TEPT', 'Con solo abuso sexual,\ncerteza muy baja (Cochrane)'), ('EMDR', 'Sin diferencias halladas\ncon TF-CBT en un ensayo', 'Pocos estudios en\nabuso sexual infantil'), ('Exposición prolongada\n(adolescentes)', 'Mejor que el apoyo, hasta\n12 meses después', 'Un ensayo con 61 chicas'), ('Centrada en el niño,\ncon cuidador', 'Podría reducir el TEPT\nfrente a lo habitual', 'Certeza muy baja; TF-CBT\nmejor en Cohen et al. (2004)'), ('Letting the\nFuture In', 'Mejora en los de 8 o más\naños que lo completaron', 'Poco cambio en\nlos más pequeños')], [4.4, 5.8, 5.6], [INK, G, A], w=9.2, rh=.8, fs=9.2, hfs=10)
# ---------- U13 ----------
if want('fig-responsabilidad'):
    fig, axs = plt.subplots(1, 2, figsize=(8.4, 3.7))
    for ax, t, v, l, c in [(axs[0], 'Antes: «fue por mi culpa»', [70, 20, 10], ['yo', 'él', 'nadie\nlo vio'], [A, P, MUTE]), (axs[1], 'Después de revisarlo', [86, 14], ['él, que era adulto\ny decidió hacerlo', 'quien no\nescuchó'], [P, MUTE])]:
        ax.pie(v, labels=l, colors=c, startangle=90, wedgeprops=dict(ec='white', lw=2), textprops=dict(fontsize=9.4, color=INK)); ax.set_title(t, fontsize=11, weight='bold', color=INK)
    fig.text(.02, .01, 'Ejemplo ficticio de una técnica cognitiva; los tamaños no son datos', fontsize=7.8, color=MUTE); save(fig, 'fig-responsabilidad.png')
# ---------- U14 ----------
if want('fig-familia'):
    fig, ax = canvas(9, 4.4, 18, 8.8); box(ax, 9, 4.4, 4.4, 1.8, 'Niño o niña', A, 12)
    for x, y, t, d, c in [(3.4, 7.2, 'Cuidador no agresor', 'información, apoyo y pautas', G), (14.6, 7.2, 'Hermanos', 'preguntar, evaluar, incluir', T), (3.4, 1.6, 'Familia extensa', 'apoyo, discreción y normas claras', P), (14.6, 1.6, 'Quien abusó', 'fuera de casa; tratamiento propio', INK)]: box(ax, x, y, 5.8, 1.3, t, c, 10.4); txt(ax, x, y - 1.05, d, 9)
    for a in [(6.2, 6.6), (11.8, 6.6), (6.2, 2.3)]: arr(ax, a, (9 + (-2 if a[0] < 9 else 2), 4.4 + (.9 if a[1] > 5 else -.9)))
    ax.plot([11.1, 12.1], [3.3, 2.3], color=INK, lw=2, ls=':'); txt(ax, 12.6, 3.35, 'solo si es seguro', 8.8, A, style='italic'); note(ax, ESQ, -.03); save(fig, 'fig-familia.png')
if want('fig-reincidencia'):
    bars('fig-reincidencia.png', [('Estudios de 1980 a 1995', 10.30, A), ('Conjunto de los 106 estudios', 4.92, P), ('Estudios de 2000 a 2015', 2.75, G)], 'Reincidencia sexual de menores juzgados (%)', 'Datos de Caldwell (2016), 33.783 menores. Reincidencia detectada, no toda la real', 12, 2)
# ---------- U15 ----------
if want('fig-terapia-hechizo'):
    table('fig-terapia-hechizo.png', ['Lo que hizo el dominio', 'Objetivo de la ayuda', 'Práctica con apoyo'], [('Efracción: invadió\nsu espacio', 'Recuperar el territorio:\nlímites, intimidad, decidir', 'Pedir permiso, elegir,\nentrenar límites'), ('Captación: lo atrajo\ny lo retuvo', 'Recuperar el juicio propio:\nnombrar las trampas', 'Psicoeducación y revisión\nde la culpa'), ('Programación: dejó\nguiones que mandan', 'Desactivar las señales\nque aún paralizan', 'Narración y exposición a\nrecordatorios seguros')], [4.8, 5.6, 5.4], [A, V, G], w=9.2, rh=.95, fs=9.4, hfs=10.2)
if want('fig-critica'):
    fig, ax = canvas(8.8, 3.7, 17.6, 7.4)
    for x, t, l, c in [(4.5, 'Lo que aporta', 'Palabras para la confusión\nMuestra que no hace falta fuerza\nInvita a revisar cómo se\ncomunica el terapeuta', G), (13.1, 'Lo que le falta', 'Ensayos que lo evalúen\nDefinir bien el «trance»\nEvitar que la víctima parezca pasiva\no que la familia parezca culpable', A)]: box(ax, x, 6.4, 7.8, 1.3, t, c, 11.4); ax.add_patch(FancyBboxPatch((x - 3.9, 1), 7.8, 4.4, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.4)); txt(ax, x, 3.2, l, 9.8, linespacing=1.7)
    note(ax, 'Valoración propia, diciembre de 2026', -.02); save(fig, 'fig-critica.png')
# ---------- U16 ----------
if want('fig-prevencion'):
    table('fig-prevencion.png', ['Pregunta', 'Respuesta de la revisión Cochrane'], [('¿Saben más?', 'Sí: mejoran los conocimientos'), ('¿Se protegen mejor en simulaciones?', 'Sí: mejoran las habilidades'), ('¿Lo cuentan más?', 'Quizá: OR 3,56 (IC 95 %: 1,13-11,24), tres estudios'), ('¿Les da miedo?', 'No se ha encontrado más ansiedad'), ('¿Hay menos abusos?', 'No se sabe: faltan datos')], [6, 9], [INK, P], w=8.8, fs=9.8, hfs=10.4)
if want('fig-entornos'):
    fig, ax = canvas(9, 3.9, 18, 7.8)
    for i, (t, c) in enumerate([('Código de conducta\nescrito', P), ('Certificado y buena\nselección', P), ('Espacios visibles,\nnadie a solas', T), ('Formación de\ntodo el equipo', G), ('Canal para contar\nlo que preocupa', Y), ('Persona de referencia\nconocida', A)]): box(ax, 3.2 + (i % 3) * 5.8, 6 - (i // 3) * 2.7, 5.2, 2, t, c, 10.4, tc=INK if c == Y else 'white')
    box(ax, 9, .9, 16.8, 1.1, 'Si una conducta incumple la norma, se corrige siempre, la haga quien la haga', SOFT, 10, tc=INK, ec=INK); note(ax, ESQ, -.03); save(fig, 'fig-entornos.png')
