"""Figuras propias del temario de Trastornos disociativos. python3 tools/figuras.py → img/*"""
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


def bars(name, L, xl, nota, xmax, dec_=1, suf=' %', w=7.4, h=None, left=None, pre=''):
    fig, ax = plt.subplots(figsize=(w, h or .52 * len(L) + 1.1)); clean(ax)
    for i, (l, v, c) in enumerate(L[::-1]):
        ax.barh(i, v, color=c, height=.62); ax.text(v + xmax * .012, i, (f'> {v:g}' if pre and v == int(v) else dec(v, dec_)) + suf, va='center', fontsize=10, weight='bold', color=INK)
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

def cols(name, heads, rows, colors, w=8.2, rh=.55, nota=ESQ):
    """Columnas con cabecera de color y filas de texto."""
    n = len(rows); W = 20; cw = W / len(heads)
    fig, ax = canvas(w, (n + 1.9) * rh, W, n + 1.9)
    for j, h in enumerate(heads):
        x = cw * (j + .5); tc = INK if colors[j] == Y else 'white'
        box(ax, x, n + 1.25, cw - .5, .95, h, colors[j], 10.5, tc=tc)
        for i, r in enumerate(rows):
            ax.add_patch(Rectangle((cw * j + .25, n - i - .28), cw - .5, .9, color=SOFT)); txt(ax, x, n - i + .17, r[j], 8.8)
    note(ax, nota, -.05); save(fig, name)


def panel(ax, x, y, w, h, c): ax.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h, boxstyle='round,pad=0.02,rounding_size=.3', fc=SOFT, ec=c, lw=1.6))

# ---------- Capítulo 1
if want('fig-sistemas.png'):
    fig, ax = canvas(6, 4.4, 13, 9.6)
    for x, y, t, d, c in [(6.5, 8, 'Apego', 'busco a quien me cuida', P), (2.6, 2.3, 'Exploración', 'juego y aprendo', G), (10.4, 2.3, 'Defensa', 'huyo, lucho, me paro', A)]: box(ax, x, y, 4.6, 1.9, f'{t}\n{d}', c, 10.3)
    for a, b in [((4.9, 6.9), (2.9, 3.4)), ((3.6, 3.4), (5.6, 6.9)), ((8.1, 6.9), (10.1, 3.4)), ((9.4, 3.4), (7.4, 6.9)), ((5.1, 2.6), (7.9, 2.6)), ((7.9, 2), (5.1, 2))]: arr(ax, a, b, c=MUTE)
    txt(ax, 6.5, 4.6, 'se turnan', 11, MUTE, style='italic'); note(ax, ESQ, -.03); save(fig, 'fig-sistemas.png')
if want('fig-sinsalida.png'):
    fig, ax = canvas(6, 3.6, 13, 7.8); box(ax, 6.5, 6.7, 6.6, 1.4, 'Quien me cuida me asusta', INK, 11.5)
    box(ax, 2.7, 3.7, 4.4, 1.6, '«Acércate»\napego', P, 11); box(ax, 10.3, 3.7, 4.4, 1.6, '«Aléjate»\ndefensa', A, 11); arr(ax, (5, 5.9), (3.2, 4.6)); arr(ax, (8, 5.9), (9.8, 4.6)); arr(ax, (5, 3.7), (6.3, 3.7), c=P, ms=15, lw=2); arr(ax, (8, 3.7), (6.7, 3.7), c=A, ms=15, lw=2)
    box(ax, 6.5, 1, 8, 1.2, 'No hay una conducta que sirva', V, 11); note(ax, ESQ, -.05); save(fig, 'fig-sinsalida.png')
if want('fig-cascada.png'):
    fig, ax = canvas(9.4, 4.1, 21, 9)
    L = [('Quieto\ny mirar', 'se afina\nla atención', T, 5.2), ('Huir', 'corazón rápido,\nmúsculos listos', P, 6.3), ('Luchar', 'máxima\nactivación', A, 7.4), ('Inmovilidad\ntónica', 'rígido y alerta,\nsin poder moverse', V, 5.6), ('Colapso\no desmayo', 'baja la tensión,\ntodo se apaga', INK, 3.8)]
    for i, (t, d, c, y) in enumerate(L):
        x = 2.1 + 4.2 * i; box(ax, x, y, 3.6, 1.6, t, c, 10.8); txt(ax, x, y - 1.75, d, 9.2)
        if i < 4: arr(ax, (x + 1.85, y), (x + 2.35, L[i + 1][3]), c=MUTE)
    arr(ax, (.3, .7), (12.3, .7), c=A, lw=2); arr(ax, (12.9, .7), (20.7, .7), c=P, lw=2); txt(ax, 6.3, 1.15, 'sube la activación', 9.6, A, weight='bold'); txt(ax, 16.8, 1.15, 'actuar ya no sirve', 9.6, P, weight='bold'); note(ax, ESQ + '. No todas las personas pasan por todos los pasos', -.05); save(fig, 'fig-cascada.png')
if want('fig-ventana.png'):
    fig, ax = canvas(6, 4.2, 13, 9)
    for y, h, c, t, d in [(7.55, 2.4, '#F3D9D3', 'Por encima', 'pánico, rabia, imágenes que invaden'), (4.5, 3.4, '#DCEBE1', 'Ventana de tolerancia', 'puedo sentir y pensar a la vez'), (1.45, 2.4, '#DAE4EC', 'Por debajo', 'vacío, sueño, «no estoy aquí»')]: ax.add_patch(Rectangle((0, y - h / 2), 13, h, color=c)); txt(ax, .4, y + h / 2 - .5, t, 11, ha='left', weight='bold'); txt(ax, .4, y - h / 2 + .42, d, 9.4, ha='left')
    xs = np.linspace(5, 12.8, 300); ys = 4.5 + np.where(xs < 7.4, .7 * np.sin((xs - 5) * 2.6), np.where(xs < 9.3, 3.5 * np.sin((xs - 7.4) / 1.9 * np.pi), -3.4 * np.sin((xs - 9.3) / 3.5 * np.pi))); ax.plot(xs, ys, color=INK, lw=2.2); note(ax, ESQ, -.05); save(fig, 'fig-ventana.png')
if want('fig-modulacion.png'):
    fig, ax = canvas(6.2, 4, 14, 8.8)
    for x, t, s, a, b, d, c in [(3.5, 'Poco freno', 'revivir', .55, 1.25, 'La emoción desborda.\nCorazón acelerado', A), (10.5, 'Demasiado freno', 'desconectarse', 1.25, .55, 'La emoción se apaga.\n«Como si no fuera yo»', P)]:
        txt(ax, x, 8.2, t, 12, c, weight='bold'); txt(ax, x, 7.5, s, 9.6, MUTE, style='italic'); ax.add_patch(Circle((x, 5.9), a, color=T)); ax.add_patch(Circle((x, 3.3), b, color=Y)); arr(ax, (x, 5.9 - a), (x, 3.3 + b), c=INK, lw=1.2 if a < 1 else 4, ms=12 if a < 1 else 22); txt(ax, x, 1, d, 9.6)
    txt(ax, 7, 5.9, 'zonas que\nregulan', 9.2, T, weight='bold'); txt(ax, 7, 3.3, 'zonas de\nla emoción', 9.2, '#9A6E12', weight='bold'); note(ax, ESQ, -.05); save(fig, 'fig-modulacion.png')
if want('fig-subtipo.png'):
    bars('fig-subtipo.png', [('Encuestas en 16 países\n(Stein et al., 2013)', 14.4, P), ('Estudios que agrupan\nperfiles de síntomas', 22.8, T), ('Media de todos\nlos estudios', 38.1, V), ('Criterios estrictos\ndel DSM-5', 48.1, A)], 'Con síntomas disociativos (%)', 'Las tres últimas: White et al. (2022)', 58, w=6.2, h=3.5)
if want('fig-simple-complejo.png'):
    cols('fig-simple-complejo.png', ['Trauma simple', 'Trauma complejo'], [('Un suceso con principio y fin', 'Repetido o prolongado, sin escapatoria'), ('Accidente, robo, catástrofe', 'Maltrato, abuso, cautiverio, violencia en casa'), ('Suele haber alguien que ayuda', 'A menudo el daño viene de quien debía cuidar'), ('Deja un recuerdo que irrumpe', 'Afecta también a la identidad y los vínculos')], [T, A], w=8.8)
if want('fig-maltrato-des.png'):
    bars('fig-maltrato-des.png', [('Abuso', 23.5, A), ('Negligencia', 18.8, V), ('Sin maltrato', 13.8, MUTE)], 'Puntuación media en la DES (de 0 a 100)', 'Datos: Vonderlin et al. (2018)', 29, suf='', w=5.8)
# ---------- Capítulo 2
if want('fig-linea.png'):
    fig, ax = canvas(9.6, 3.7, 21, 8); ax.plot([.4, 20.6], [4, 4], color='#C9D3DA', lw=5, zorder=0)
    for i, (a, t, c) in enumerate([('1889', 'Janet publica\nsu teoría', P), ('1914–18', 'Soldados con\n«choque de obús»', T), ('1920–70', 'Domina la idea\nde represión', MUTE), ('1980', 'El DSM-III recoge la\npersonalidad múltiple', V), ('1986', 'Se publica\nla DES', G), ('2006', '*El yo\natormentado*'.replace('*', ''), A), ('2013', 'DSM-5: subtipo\ndisociativo del TEPT', P), ('2022', 'Entra en vigor\nla CIE-11', T)]):
        x = 1.5 + 2.57 * i; ax.add_patch(Circle((x, 4), .3, color=c)); up = i % 2 == 0; txt(ax, x, 4.95 if up else 3.05, a, 11.5, c, weight='bold'); txt(ax, x, 6.25 if up else 1.75, t, 9.2)
    note(ax, 'Las distancias no están a escala', -.03); save(fig, 'fig-linea.png')
if want('fig-dos-formas.png'):
    fig, ax = canvas(6.2, 4.3, 14, 9.4)
    for x, t, l, c in [(3.6, 'Desapego', ['«Me veo desde fuera»', '«Todo parece un decorado»', '«No siento nada»'], P), (10.4, 'Compartimentación', ['«No recuerdo esa tarde»', '«No puedo mover la mano»', '«No parecía yo»'], A)]:
        panel(ax, x, 4.7, 6.4, 9, c); box(ax, x, 8.2, 5.8, 1.3, t, c, 12)
        for i, s in enumerate(l): txt(ax, x, 6.5 - 1.15 * i, s, 10)
    txt(ax, 3.6, 1.6, 'Estoy separado de\nlo que vivo', 10, P, weight='bold'); txt(ax, 10.4, 1.6, 'No llego a algo que\nsigue estando dentro', 10, A, weight='bold'); note(ax, ESQ, -.05); save(fig, 'fig-dos-formas.png')
if want('fig-cie.png'):
    table('fig-cie.png', ['CIE-11', 'DSM-5-TR', '¿Coinciden?'], [('6B60 Síntomas neurológicos disociativos', 'Está fuera: «síntomas somáticos»', 'No'), ('6B61 Amnesia disociativa (con o sin fuga)', 'Amnesia disociativa (con o sin fuga)', 'Sí'), ('6B62 Trance', 'Dentro de «otro especificado»', 'No'), ('6B63 Trance de posesión', 'La posesión puede ser una forma de TID', 'No'), ('6B64 Identidad disociativo', 'Identidad disociativo', 'Sí'), ('6B65 Identidad disociativo parcial', 'Suele ir en «otro especificado»', 'No'), ('6B66 Despersonalización-desrealización', 'Despersonalización/desrealización', 'Sí')], [9, 9, 3.2], [P, V, A], w=9.4, fs=9.4, hfs=11)
if want('fig-des-diagnosticos.png'):
    bars('fig-des-diagnosticos.png', [('Trastornos disociativos', 35, A), ('TEPT', 25, P), ('Trastorno límite', 25, V), ('Trastorno de conversión', 25, T), ('Trastorno bipolar', 14.8, MUTE)], 'Puntuación media en la DES (de 0 a 100)', 'En los cuatro primeros, la media supera la cifra indicada. Datos: Lyssenko et al. (2018)', 42, suf='', w=7.6, pre='>')
if want('fig-debate.png'):
    fig, ax = canvas(9.4, 4.5, 21, 10)
    for x, t, l, r, c in [(3.5, 'Modelo del trauma', ['El daño grave y temprano', 'rompe la integración.', 'La fantasía explica poco.'], 'Reto: muchos estudios\nson retrospectivos', P), (10.5, 'Tercera vía', ['Trauma, mal sueño,', 'sugestión y cultura', 'suman sus efectos.'], 'Reto: falta medirlo todo\nen los mismos estudios', G), (17.5, 'Modelo sociocognitivo', ['Medios, expectativas', 'y preguntas sugestivas', 'dan forma a los síntomas.'], 'Reto: no explica bien\nla relación con el trauma', A)]:
        panel(ax, x, 5.1, 6.4, 9.2, c); box(ax, x, 8.7, 5.9, 1.3, t, c, 11.3)
        for i, s in enumerate(l): txt(ax, x, 6.9 - .85 * i, s, 10.2)
        ax.plot([x - 2.6, x + 2.6], [4, 4], color=c, lw=1); txt(ax, x, 2.4, r, 9.6, MUTE, style='italic')
    note(ax, 'Resumen de elaboración propia', -.03); save(fig, 'fig-debate.png')
# ---------- Capítulo 3
if want('fig-masmenos.png'):
    fig, ax = canvas(6.2, 4.3, 14, 9.4)
    for x, s, t, l, c in [(3.6, '+', 'De más', ['Dolor sin lesión', 'Temblores, crisis', 'Sensaciones del trauma'], A), (10.4, '−', 'De menos', ['Zona sin sensibilidad', 'Parálisis, sin voz', 'No notar hambre o dolor'], P)]:
        panel(ax, x, 4.6, 6.3, 8.8, c); ax.add_patch(Circle((x, 7.4), .95, color=c)); txt(ax, x, 7.35, s, 24, 'white', weight='bold'); txt(ax, x, 5.65, t, 13, c, weight='bold')
        for i, q in enumerate(l): txt(ax, x, 4.3 - 1.1 * i, q, 10.2)
    save(fig, 'fig-masmenos.png')
if want('fig-fnd.png'):
    bars('fig-fnd.png', [('Negligencia emocional', 5.6, V), ('Abuso físico', 3.9, P), ('Abuso sexual', 3.3, A)], 'Razón de odds (1 = sin diferencia)', 'Datos: Ludwig et al. (2018)', 6.8, suf='', w=6)
if want('fig-crisis.png'):
    pasos('fig-crisis.png', [('Apartar\nobjetos', 'suelo despejado', A), ('Proteger\nla cabeza', 'algo blando,\nsin sujetar', P), ('Hablar\npoco', '«Estoy aquí.\nEsto pasará»', T), ('Esperar', 'sin público\nni prisas', V), ('Orientar', 'nombre, lugar,\nfecha', Y), ('Conversar', 'qué pasó\njusto antes', G)], 'Si hay dudas, es la primera crisis o hay lesión o dificultad para respirar: 112', w=9.8, fs=10)
if want('fig-circulo.png'):
    fig, ax = canvas(6, 4.5, 13, 9.8); N = [(6.5, 8.8, 'Estrés, cansancio\no pánico', INK), (10.7, 5.7, '«Nada\nparece real»', P), (9, 1.6, '«Me estoy\nvolviendo loco»', A), (4, 1.6, 'Más ansiedad', V), (2.3, 5.7, 'Me vigilo\ntodo el día', T)]
    for x, y, t, c in N: box(ax, x, y, 3.9, 1.45, t, c, 10.3)
    arr(ax, (8.3, 8.1), (10.2, 6.6)); arr(ax, (10.6, 4.9), (9.6, 2.5)); arr(ax, (6.95, 1.6), (6.05, 1.6)); arr(ax, (3.4, 2.5), (2.5, 4.9)); arr(ax, (4.35, 5.7), (8.65, 5.7)); txt(ax, 6.5, 4.2, 'el círculo\nse mantiene solo', 10, MUTE, style='italic'); note(ax, ESQ, -.03); save(fig, 'fig-circulo.png')
if want('fig-preguntas.png'):
    cols('fig-preguntas.png', ['Abierta', 'Sugestiva'], [('«¿Qué recuerdas de esa casa?»', '«¿Quién te hizo daño en esa casa?»'), ('«¿Cómo fue estar en esa habitación?»', '«Allí pasó algo malo, ¿verdad?»'), ('«¿Te ocurre oír voces o pensamientos?»', '«¿Cómo se llama la niña que llevas dentro?»'), ('«No recordar también es una respuesta»', '«Si te esfuerzas, lo recordarás»')], [G, A], w=8.8)
# ---------- Capítulo 4
if want('fig-pan-pe.png'):
    cols('fig-pan-pe.png', ['PAN: seguir con la vida', 'PE: seguir en peligro'], [('Trabaja, cuida, cumple', 'Huye, lucha, se paraliza o se somete'), ('Vive en el presente', 'Está fijada en el momento del trauma'), ('Evita el recuerdo y lo que siente', 'Revive el recuerdo con el cuerpo'), ('«Eso ya pasó, no fue para tanto»', '«Que no me vea»')], [P, A], w=8.8)
if want('fig-fobias.png'):
    pasos('fig-fobias.png', [('A la relación', 'al terapeuta, al apego\ny a perderlo', T), ('A lo que siento', 'emociones, cuerpo,\npensamientos', P), ('A las partes', 'rabia o desprecio\nentre ellas', V), ('Al recuerdo', 'lo que pasó y lo\nque significó', A), ('A la vida', 'cambiar, arriesgarse,\nintimar', G)], 'El orden es orientativo. ' + ESQ, w=9.8, fs=10)
if want('fig-niveles.png'):
    fig, ax = canvas(9.4, 4.3, 21, 9.6)
    for x, t, a, e, d, c in [(3.5, 'Primaria', 1, 1, 'TEPT simple', G), (10.5, 'Secundaria', 1, 3, 'TEPT complejo y\notros cuadros', Y), (17.5, 'Terciaria', 3, 4, 'Trastorno de identidad\ndisociativo', A)]:
        panel(ax, x, 4.9, 6.4, 8.9, c); txt(ax, x, 8.6, t, 13, INK if c == Y else c, weight='bold')
        for n, y, k, r, s in [(a, 6.7, P, .62, 'PAN'), (e, 4.6, A, .55, 'PE')]:
            for i in range(n): cx = x + (i - (n - 1) / 2) * 1.45; ax.add_patch(Circle((cx, y), r, color=k)); txt(ax, cx, y, s, 8.6, 'white', weight='bold')
        txt(ax, x, 2, d, 10.4)
    note(ax, 'PAN: parte aparentemente normal. PE: parte emocional. El número de círculos es un ejemplo', -.03); save(fig, 'fig-niveles.png')
if want('fig-diferencial.png'):
    table('fig-diferencial.png', ['Se confunde con', 'Apunta hacia el TID', 'Apunta hacia el otro cuadro'], [('Psicosis', 'Amnesia, voces con las que\nse dialoga, cambios de estado', 'Delirios firmes, pensamiento\ndesorganizado, síntomas negativos'), ('Trastorno límite', 'Olvidos claros en la vida diaria,\nsentirse «otra persona»', 'Miedo al abandono y emociones\nintensas, sin lagunas amplias'), ('Bipolar', 'Cambios en minutos u horas,\nligados a lo que ocurre', 'Episodios de días o semanas,\nmenos sueño y más energía'), ('Epilepsia', 'Episodios variados,\ncon sentido en la historia', 'Crisis breves, siempre iguales,\nEEG alterado'), ('Simulación', 'Síntomas que se ocultan,\nvergüenza', 'Beneficio claro, relato de película,\nsíntomas exhibidos')], [4.2, 8, 8.6], [INK, V, T], w=9.6, rh=.72, fs=9.2, hfs=10.8)
if want('fig-evaluacion.png'):
    pasos('fig-evaluacion.png', [('Escuchar', 'lagunas, voces,\nirrealidad, cuerpo', T), ('Cribar', 'DES, SDQ-20', P), ('Descartar', 'médico, sustancias,\nsueño', A), ('Entrevistar', 'SCID-D y vida\ncotidiana', V), ('Devolver', 'explicar sin prisa\ny acordar un plan', G)], 'La seguridad actual se pregunta desde el primer día', w=9.8, fs=10.5)
# ---------- Capítulo 5
if want('fig-metaforas.png'):
    table('fig-metaforas.png', ['Imagen', 'Ayuda a hablar de', 'Una pregunta', 'Cuidado con'], [('Mesa', 'turnos y acuerdos', '«¿Quién no ha venido hoy?»', 'forzar a que hablen'), ('Casa', 'límites y ritmo', '«¿Abrimos o pasamos de largo?»', 'bajar pronto al sótano'), ('Autobús', 'conducir con ruido', '«¿Hacia dónde vas tú?»', 'pelearse con los pasajeros'), ('Orquesta', 'cooperar', '«¿Qué instrumento no se oye?»', 'buscar la perfección')], [3, 4.8, 7, 5.6], [INK, P, G, A], w=9.4, fs=9.6, hfs=10.6)
if want('fig-mesa.png'):
    fig, ax = canvas(6, 4.5, 13, 9.8); ax.add_patch(Ellipse((6.5, 4.9), 7, 4, color='#D9C4A0')); txt(ax, 6.5, 4.9, '¿Qué necesita\ncada una?', 11.5, INK, weight='bold')
    for x, y, t, c in [(6.5, 8.6, 'Yo, hoy', INK), (1.9, 7, 'La que cumple', P), (11.1, 7, 'La que critica', A), (1.9, 2.8, 'La pequeña', Y), (11.1, 2.8, 'La que se va', V), (6.5, 1.1, 'silla libre', MUTE)]: box(ax, x, y, 3.5, 1.15, t, c if t != 'silla libre' else 'white', 10.2, tc=MUTE if t == 'silla libre' else INK if c == Y else 'white', ec=c)
    note(ax, 'Ejemplo ficticio', -.03); save(fig, 'fig-mesa.png')
if want('fig-fases.png'):
    fig, ax = canvas(9.4, 3.7, 21, 8.2)
    for i, (t, d, c) in enumerate([('1 · Seguridad', 'riesgo, sueño, anclaje,\nrelación de confianza', G), ('2 · Recuerdos', 'acercarse a dosis pequeñas\ny darles sentido', A), ('3 · Vida', 'identidad, vínculos,\nproyectos y duelos', P)]):
        x = 3.5 + 7 * i; panel(ax, x, 5.3, 5.9, 5, c); box(ax, x, 6.8, 5.3, 1.3, t, c, 12.5); txt(ax, x, 4.5, d, 10.2)
        if i < 2: arr(ax, (x + 3.05, 6), (x + 3.95, 6), ms=15, lw=2); arr(ax, (x + 3.95, 4.6), (x + 3.05, 4.6), c=MUTE, ms=13)
    box(ax, 10.5, 1.3, 19.9, 1.1, 'Trabajo con las partes durante todo el camino', V, 11); note(ax, ESQ, -.05); save(fig, 'fig-fases.png')
if want('fig-pruebas.png'):
    table('fig-pruebas.png', ['Diseño', 'Tratamiento', 'Personas', 'Resultado'], [('Ensayo\naleatorizado', 'Finding Solid Ground (Brand, 2025)', '291', 'Mejora frente a lista de espera'), ('Ensayo\naleatorizado', 'Grupo de estabilización (Bækkelund, 2022)', '59', 'Sin ventaja inmediata'), ('Seguimiento\nsin control', 'Programa en línea anterior (Brand, 2019)', '111', 'Menos síntomas y autolesiones'), ('Serie de casos', 'Terapia de esquemas (Huntjens, 2026)', '10', '6 sin diagnóstico; 20 % de abandono'), ('Caso único', 'Breve e intensivo (van Minnen, 2021)', '1', 'Buen resultado')], [3.4, 8.2, 2.9, 6.7], [INK, V, T, P], w=9.8, rh=.66, fs=9.2, hfs=10.6)
if want('fig-plan.png'):
    table('fig-plan.png', ['Momento', 'Pregunta guía', 'Avanzar si…', 'Volver si…'], [('Entender', '¿Qué le pasa y para qué sirve?', 'hay un mapa compartido', 'faltan datos médicos'), ('Suelo firme', '¿Está a salvo?', 'sabe volver al presente', 'hay riesgo o peligro actual'), ('Partes', '¿Qué protege cada una?', 'hay algún acuerdo', 'crece la lucha interna'), ('Recuerdos', '¿Qué dosis tolera hoy?', 'se recupera en pocos días', 'pasa la semana desbordada'), ('Vida', '¿Qué quiere ahora?', 'usa lo aprendido sola', 'evita vivir «hasta curarse»')], [3.2, 6.4, 5.8, 5.8], [INK, P, G, A], w=9.8, fs=9.4, hfs=10.8)
