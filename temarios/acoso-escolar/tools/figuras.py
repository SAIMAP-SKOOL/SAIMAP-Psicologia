"""Figuras propias del temario de Acoso escolar y ciberacoso. python3 tools/figuras.py → img/*"""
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
# ---------- U1 ----------
if want('fig-rasgos'):
    table('fig-rasgos.png', ['Rasgo', 'Pregunta que ayuda', 'Error habitual'], [('Daño', '¿Cómo se queda\nquien lo recibe?', 'creer que «era broma»\nlo borra'), ('Repetición', '¿Ha pasado antes o teme\nque vuelva a pasar?', 'contar veces y esperar\na que haya más'), ('Desequilibrio\nde poder', '¿Podría pararlo\nsi quisiera?', 'mirar solo la fuerza\nfísica')], [4, 6, 5.8], [INK, P, A], w=9.4, rh=.8, fs=10.2, hfs=11)
if want('fig-conflicto'):
    table('fig-conflicto.png', ['', 'Conflicto', 'Acoso'], [('Poder', 'parecido', 'desigual'), ('Duración', 'puntual', 'se repite o se teme\nque se repita'), ('Emoción dominante', 'enfado de los dos', 'miedo y soledad de uno'), ('Qué ayuda', 'hablar y mediar', 'proteger e intervenir'), ('Qué evitar', 'dejarlo crecer', 'mediar y hacer un careo')], [4.4, 5.4, 5.8], [INK, G, A], w=9.2, rh=.66, fs=10.4, hfs=11.4)
# ---------- U2 ----------
if want('fig-formas'):
    table('fig-formas.png', ['Forma', 'Cómo se ve', 'Por qué se pasa por alto'], [('Física', 'empujones, golpes,\nencerrar', '«están jugando»'), ('Verbal', 'motes, burlas, amenazas', '«es su manera de hablar»'), ('Material', 'romper, esconder, robar', '«siempre pierde las cosas»'), ('Relacional', 'vacío, rumores', 'no hay nada que ver:\nfalta algo'), ('Digital', 'mensajes, fotos, grupos', 'ocurre fuera del centro')], [3.6, 5.8, 6.2], [INK, P, A], w=9.4, rh=.68, fs=10.2, hfs=11)
if want('fig-prejuicio'):
    orx('fig-prejuicio.png', [('Sufrir acoso', 2.85, P), ('Ejercerlo', 2.42, Y), ('Las dos cosas', 3.66, A)], 'Menores con un trastorno del neurodesarrollo o mental frente a menores sin diagnóstico (Abregú-Crespo et al., 2024)', 4.3, 'Odds ratio (1 = sin diferencia)')
# ---------- U3 ----------
if want('fig-mundo'):
    bars('fig-mundo.png', [('Mediterráneo Oriental', 45.1, A), ('África', 43.5, Y), ('Conjunto de países', 30.5, INK), ('Europa', 8.4, P)], 'Sufrieron acoso uno o más días en el último mes (%)', '317.869 adolescentes de 12 a 17 años, 83 países (Biswas et al., 2020). Se muestran solo algunas regiones', 54, h=3)
if want('fig-espana'):
    bars('fig-espana.png', [('HBSC 2022: 11 a 18 años,\nal menos dos veces en dos meses', 4.4, P), ('Estudio de Primaria 2023:\nse ha sentido acosado', 9.53, G), ('PISA 2025: 15 años,\nvarias veces al mes o más', 14, Y), ('Mutua-ANAR 2026: lo sufre\nél o un compañero', 14.1, V)], '% de alumnos en España', 'Edades, criterios y preguntas distintos: no se pueden comparar entre sí. La última no es una muestra representativa', 17, dec_=1, h=3.6)
# ---------- U4 ----------
if want('fig-papeles'):
    fig, ax = canvas(10.4, 4.8, 20.8, 9.6)
    for x, t, c, L in [(5, 'Lo sostienen', A, [('Quien acosa', 'toma la iniciativa'), ('Ayudantes', 'se suman, sujetan, vigilan'), ('Reforzadores', 'ríen, animan, graban')]), (15.8, 'Lo frenan o podrían frenarlo', G, [('Defensores', 'consuelan, avisan, se oponen'), ('Quienes quedan fuera', 'callan o se apartan:\npueden cambiar de lado')])]:
        txt(ax, x, 9.1, t, 12.4, c, weight='bold')
        for i, (a, b) in enumerate(L):
            y = 7.5 - i * 2.35; hh = 1.9; ax.add_patch(FancyBboxPatch((x - 4, y - hh / 2), 8, hh, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c if a != 'Quienes quedan fuera' else MUTE, lw=1.8)); txt(ax, x, y + .48, a, 11.4, INK, weight='bold'); txt(ax, x, y - .36, b, 10)
    ax.add_patch(Circle((10.4, 5.1), 1.05, color=P)); txt(ax, 10.4, 5.1, 'Quien\nlo sufre', 10.2, 'white', weight='bold')
    note(ax, 'Esquema propio a partir de Salmivalli et al. (1996). Una persona puede cambiar de papel', .0); save(fig, 'fig-papeles.png')
if want('fig-patio'):
    bars('fig-patio.png', [('Miran sin hacer nada', 54, MUTE), ('Ayudan a quien lo sufre', 25, G), ('Se suman a quien acosa', 21, A)], '% del tiempo que pasan los compañeros presentes', 'Grabaciones de patio en escuelas canadienses (O\'Connell et al., 1999)', 64, dec_=0, h=2.7)
# ---------- U5 ----------
if want('fig-familia'):
    fig, ax = canvas(9, 4, 18, 8)
    hoja(ax, .3, .9, 8.4, 6.7, 'Aumenta el riesgo', 'maltrato y negligencia\n\ndisciplina dura o imprevisible\n\nviolencia entre hermanos\n\npoca supervisión', A, 12, 11); hoja(ax, 9.3, .9, 8.4, 6.7, 'Protege', 'afecto y calidez\n\nconversación diaria\n\nsupervisión con confianza\n\napoyo cuando algo va mal', G, 12, 11)
    note(ax, 'Asociaciones en grupos: no predicen lo que pasará en una familia', -.02); save(fig, 'fig-familia.png')
# ---------- U6 ----------
if want('fig-niveles'):
    fig, ax = canvas(8.8, 5.6, 17.6, 11.2)
    for i, (t, d, c) in enumerate([('Sociedad', 'prejuicios, modelos de éxito', P), ('Aula y escuela', 'normas, supervisión, respuesta de los docentes', T), ('Grupo de iguales', 'qué se aplaude, quién está solo', G), ('Familia', 'afecto, disciplina, ejemplo', Y), ('Persona', 'impulsividad, empatía, creencias', A)]):
        k = i * 1.95; ax.add_patch(FancyBboxPatch((.3 + i * .85, .6), 17 - i * 1.7, 10.2 - k, boxstyle='round,pad=0.02,rounding_size=.4', fc=c, ec='white', lw=2)); tc = INK if c == Y else 'white'
        y = .6 + 10.2 - k - .6; txt(ax, 8.8, y, t, 12, tc, weight='bold'); txt(ax, 8.8, y - .7, d, 10, tc)
    note(ax, ESQ + '. Ningún nivel basta por sí solo', -.01); save(fig, 'fig-niveles.png')
if want('fig-desconexion'):
    table('fig-desconexion.png', ['Mecanismo', 'Cómo suena', 'Pregunta que reconecta'], [('Eufemismo', '«era una broma»', '¿Él se reía?'), ('Comparación ventajosa', '«otros le pegan»', '¿Y esto que haces tú\ncómo le sienta?'), ('Difusión de la\nresponsabilidad', '«lo hacíamos todos»', '¿Qué hiciste tú?'), ('Quitar importancia\nal daño', '«no fue para tanto»', '¿Cómo lo sabes?\n¿Se lo has preguntado?'), ('Deshumanizar', '«es una rata»', '¿Cómo se llama?'), ('Culpar a la víctima', '«se lo busca»', '¿Qué haría falta para\nmerecer eso?')], [5.2, 5, 6], [INK, A, G], w=9.8, rh=.72, fs=10.2, hfs=11)
# ---------- U7 ----------
if want('fig-autoculpa'):
    table('fig-autoculpa.png', ['', 'Dirigida a lo que hice', 'Dirigida a cómo soy'], [('Nombre', 'conductual', 'caracterológica'), ('Cómo suena', '«no debí sentarme ahí»', '«es que soy raro»'), ('¿Tiene salida?', 'parece que sí: cambiar\nlo que hago', 'no: nadie puede\ndejar de ser quien es'), ('Malestar', 'menor', 'mayor: soledad, ansiedad,\nbaja autoestima'), ('Qué responder', '«puedes sentarte donde\nquieras; él decidió hacerlo»', '«no hay nada en ti\nque lo justifique»')], [3.6, 6.2, 6.2], [INK, Y, A], w=9.8, rh=.76, fs=10.2, hfs=11)
if want('fig-contar'):
    bars('fig-contar.png', [('A alguien', 55.4, INK), ('A un adulto en casa', 34.0, P), ('A un docente', 20.6, A)], '% de alumnos que sufrían acoso y lo habían contado', '1.266 víctimas, Finlandia (Blomqvist et al., 2020)', 64, h=2.7)
# ---------- U8 ----------
if want('fig-suicidio'):
    orx('fig-suicidio.png', [('Ideas suicidas\n(niños y adolescentes)', 2.23, P), ('Intentos de suicidio\n(niños y adolescentes)', 2.55, A), ('Ideas o conductas suicidas\na los 45 años', 2.21, V)], 'Factor de riesgo, nunca causa única. 024: atención a la conducta suicida, 24 horas', 3.1, 'Odds ratio de quienes sufrieron acoso (1 = sin diferencia)')
if want('fig-efectos'):
    bars('fig-efectos.png', [('Ansiedad, tristeza, aislamiento', .27, A), ('Problemas de conducta', .15, Y), ('Rendimiento escolar', .10, P), ('Efecto a largo plazo', .06, MUTE)], 'Tamaño del efecto (d) tras ajustar por otros factores', 'Diseños casi experimentales (Schoeler et al., 2018)', .33, dec_=2, suf='', h=3)
# ---------- U9 ----------
if want('fig-senales'):
    tarjetas('fig-senales.png', [('En casa', 'no quiere ir a clase\n\ndolores los domingos\n\nropa o material rotos\n\nya no nombra a nadie', P), ('En la escuela', 'solo en el recreo\n\nrisas cuando habla\n\nevita baño y vestuario\n\nbaja la participación', G), ('En la pantalla', 'angustia al mirar el móvil\n\nlo esconde o lo deja\n\ncierra sus cuentas\n\nfuera del grupo', V)], 'Ninguna basta por sí sola: cuentan el cambio y la suma. ' + ESQ, h=4.1, fs=12, fd=10.8)
if want('fig-medir'):
    table('fig-medir.png', ['Manera', 'Qué aporta', 'Qué no ve'], [('Cuestionario\nanónimo', 'cuánto hay y dónde', 'quién lo sufre'), ('Preguntas a los\ncompañeros', 'papeles y personas solas', 'lo que nadie\nse atreve a decir'), ('Observar', 'lugares y rutinas', 'lo que pasa cuando\nno hay adultos'), ('Entrevista individual', 'la historia y el miedo', 'el conjunto del grupo')], [4.8, 5.6, 5.4], [INK, G, A], w=9.4, rh=.76, fs=10.4, hfs=11.2)
# ---------- U10 ----------
if want('fig-kiva'):
    fig, ax = plt.subplots(figsize=(7.4, 3.6)); clean(ax)
    for l, v, c, dy in [('Centros sin KiVa', (21.6, 20.7), MUTE, .28), ('Centros con KiVa', (20.3, 17.7), P, -.55)]:
        ax.plot([0, 1], v, 'o-', color=c, lw=3, ms=9); ax.text(-.04, v[0], dec(v[0], 1) + ' %', ha='right', va='center', fontsize=10.6, weight='bold', color=INK); ax.text(1.04, v[1], dec(v[1], 1) + ' %   ' + l, ha='left', va='center', fontsize=10.6, weight='bold', color=c if c == P else INK)
    ax.set_xlim(-.25, 1.75); ax.set_ylim(15.5, 23); ax.set_xticks([0, 1]); ax.set_xticklabels(['Antes de empezar', 'Un curso después'], fontsize=10.4, color=INK); ax.set_ylabel('% que sufre acoso'); fig.text(.01, -.03, '118 centros de Primaria y 11.111 alumnos (Bowes et al., 2024). El eje vertical no empieza en cero', fontsize=7.8, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-kiva.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok fig-kiva.png')
if want('fig-componentes'):
    fig, ax = canvas(10.4, 4.2, 20.8, 8.4)
    for i, (t, d, c) in enumerate([('Todo el centro', 'la misma respuesta\nen todas partes', P), ('Política antiacoso', 'escrita y conocida', T), ('Normas de aula', 'pocas y vividas', G), ('Familias informadas', 'antes de que\nhaya un caso', Y), ('Compañeros', 'implicados en el día\na día, sin cargarles', V), ('Trabajo con víctimas', 'apoyo a quien\nlo ha sufrido', A)]):
        x = 3.5 + (i % 3) * 6.9; y = 6.3 if i < 3 else 2.5; hoja(ax, x - 3.2, y - 1.5, 6.4, 3.3, t, d, c, 11.6, 10.6)
    note(ax, 'Esquema propio a partir de Gaffney et al. (2021b)', -.02); save(fig, 'fig-componentes.png')
# ---------- U11 ----------
if want('fig-fases'):
    pasos('fig-fases.png', [('Escuchar\ny proteger', 'que mañana no\nvuelva a pasar', A), ('Comunicar', 'a dirección, en 24 h\ncomo máximo', P), ('Informar', 'a las familias,\npor separado', T), ('Averiguar', 'entrevistas\nindividuales', V), ('Decidir', 'medidas con\ntodo el grupo', Y), ('Seguir', 'dos semanas,\nun mes, tres meses', G)], 'Secuencia general: comprueba el protocolo de tu comunidad autónoma', w=11, h=3, fs=10.2)
# ---------- U12 ----------
if want('fig-evitar'):
    table('fig-evitar.png', ['Mejor evitar', 'En su lugar'], [('«No les hagas caso»', 'escuchar y actuar'), ('«Devuélvesela»', 'proteger; que avise y se aleje'), ('«¿Y tú qué le has hecho?»', '«¿Qué ha pasado?»'), ('Sentarlos juntos a hablar', 'entrevistas por separado'), ('Obligar a pedir perdón', 'reparar con hechos'), ('Solo expulsar', 'límite, reparación y seguimiento'), ('Mover de clase a quien lo sufre', 'mover antes a quien acosa'), ('Contarlo en el grupo de familias', 'hablar con el centro y por escrito')], [7.4, 8], [A, G], w=9.4, rh=.54, fs=10.8, hfs=11.8)
# ---------- U13 ----------
if want('fig-pantalla'):
    table('fig-pantalla.png', ['', 'En el patio', 'En la pantalla'], [('Horario', 'acaba con la jornada', 'a cualquier hora'), ('Público', 'los presentes', 'puede ser enorme'), ('Duración', 'el momento', 'se guarda y reaparece'), ('Quién es', 'se ve', 'puede ocultarse, aunque a\nmenudo es alguien conocido'), ('El daño', 'se ve la cara', 'no se ve'), ('La prueba', 'palabra contra palabra', 'queda registro')], [3.6, 5.8, 6.6], [INK, G, V], w=9.4, rh=.64, fs=10.4, hfs=11.4)
if want('fig-ciberformas'):
    table('fig-ciberformas.png', ['Forma', 'Ejemplo'], [('Hostigar', 'veinte mensajes de insultos en una noche'), ('Difamar', 'una encuesta: «¿quién es la más fea?»'), ('Suplantar', 'una cuenta con su foto que insulta a otros'), ('Exponer', 'capturas de una conversación privada'), ('Excluir', 'un grupo nuevo «sin Marta»'), ('Grabar y difundir', 'una zancadilla preparada para el vídeo'), ('Manipular imágenes', 'un montaje o un vídeo falso con su cara')], [5, 10.4], [INK, V], w=9.2, rh=.52, fs=10.8, hfs=11.6)
# ---------- U14 ----------
if want('fig-bienestar'):
    fig, ax = plt.subplots(figsize=(7.4, 2.3)); clean(ax); ax.barh([1, 0], [5, .1], color=[P, V], height=.6); ax.text(5.08, 1, '5,0 %', va='center', fontsize=11, weight='bold', color=INK); ax.text(.18, 0, 'menos del 0,1 %', va='center', fontsize=11, weight='bold', color=INK)
    ax.set_yticks([1, 0]); ax.set_yticklabels(['Acoso presencial', 'Ciberacoso'], fontsize=10.4, color=INK); ax.set_xlim(0, 6); ax.set_xlabel('Parte de las diferencias en bienestar que explica (%)'); fig.text(.01, -.06, 'Adolescentes ingleses, estudio transversal (Przybylski y Bowes, 2017). Es un promedio: hay casos muy graves', fontsize=7.8, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-bienestar.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok fig-bienestar.png')
if want('fig-pasos-ciber'):
    pasos('fig-pasos-ciber.png', [('Apoyar', '«has hecho bien\nen contármelo»', G), ('No responder', 'contestar lo\nalimenta', A), ('Guardar', 'capturas con fecha,\nsin reenviarlas', P), ('Bloquear', 'y denunciar en\nla plataforma', V), ('Avisar', 'al centro\neducativo', T), ('Pedir ayuda', '017, AEPD,\n091 o 062', Y)], 'Si hay imágenes sexuales de un menor, no se copian: se acude a la policía o a la AEPD', w=11, h=2.9, fs=10.2)
# ---------- U15 ----------
if want('fig-escucha'):
    table('fig-escucha.png', ['Momento', 'Qué hacer', 'Qué evitar'], [('Preparar', 'estar disponible;\ninteresarse por lo pequeño', 'preguntar solo\npor las notas'), ('Abrir', 'partir de lo que se ha visto;\npreguntas abiertas', 'interrogar o dar\nla respuesta'), ('Escuchar', 'calma; «te creo»,\n«no es culpa tuya»', '«¿por qué no me lo\nhabías dicho?»'), ('Acordar', 'qué pasa mañana\ny quién ayuda', 'prometer un secreto')], [3.6, 6.6, 5.6], [INK, G, A], w=9.6, rh=.8, fs=10.4, hfs=11.4)
# ---------- U16 ----------
if want('fig-peliculas'):
    table('fig-peliculas.png', ['Título', 'Qué ayuda a ver', 'Con quién'], [('Wonder', 'amistad, diferencia, varios\npuntos de vista', 'Primaria y familias'), ('Invisible', 'quien mira y no hace nada', 'Secundaria'), ('Cobardes', 'las familias de ambos lados', 'Secundaria y familias'), ('A Silent Voice', 'culpa y reparación', 'desde 14 años, con preparación:\nideas suicidas'), ('Close', 'presión del grupo, pérdida', 'desde 16 años, con preparación:\nsuicidio'), ('Un pequeño mundo', 'cómo se ven los adultos\ndesde abajo', 'docentes y familias'), ('Adolescencia', 'vida digital, lo que\nno se sabe', 'familias y docentes'), ('Después de Lucía', 'violencia extrema y silencio', 'solo profesionales')], [4.4, 5.8, 6.8], [INK, P, V], w=10.2, rh=.68, fs=10, hfs=11)
