"""Figuras propias del temario de Trauma complejo del desarrollo. python3 tools/figuras.py → img/*"""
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

# ---------- Unidad 1
if want('fig-corregulacion.png'):
    fig, ax = canvas(8.6, 3.3, 20, 7)
    L = [('Bebé', 'Lo calma\notra persona', .92, P), ('2–3 años', 'Ayuda cercana\ny palabras', .7, T), ('Escuela', 'Basta con\nrecordárselo', .45, G), ('Adolescencia', 'Casi siempre solo;\npide ayuda a veces', .25, Y), ('Adultez', 'Solo y también\ncon los suyos', .18, V)]
    for i, (t, d, v, c) in enumerate(L):
        x = 2 + 4 * i; ax.add_patch(Rectangle((x - 1.1, 2.2), 2.2, 3.6, color='#DCE6ED')); ax.add_patch(Rectangle((x - 1.1, 2.2), 2.2, 3.6 * v, color=c))
        txt(ax, x, 6.3, t, 10, weight='bold'); txt(ax, x, 1.15, d, 8.6)
    txt(ax, 2, 2.2 + 1.7, 'ayuda\nde otros', 8.6, 'white', weight='bold'); txt(ax, 14, 4.6, 'por su\ncuenta', 8.6, P, weight='bold')
    note(ax, 'Esquema ilustrativo: las alturas no son datos', -.05); save(fig, 'fig-corregulacion.png')
if want('fig-reparacion.png'):
    fig, ax = canvas(5.6, 4.3, 12, 9.4)
    box(ax, 6, 8.2, 4, 1.3, 'Conexión', G, 11); box(ax, 9.8, 4.6, 3.8, 1.5, 'Desajuste\n«no me entiende»', A, 10); box(ax, 6, 1.2, 4, 1.3, 'Malestar', Y, 11, tc=INK); box(ax, 2.2, 4.6, 3.8, 1.5, 'Reparación\n«he vuelto»', P, 10)
    arr(ax, (8.1, 8), (9.8, 5.5), rad=-.25); arr(ax, (9.8, 3.8), (8.1, 1.4), rad=-.25); arr(ax, (3.9, 1.4), (2.2, 3.8), rad=-.25); arr(ax, (2.2, 5.5), (3.9, 8), rad=-.25)
    txt(ax, 6, 4.6, 'muchas veces\nal día', 9.5, MUTE, style='italic'); note(ax, ESQ, -.05); save(fig, 'fig-reparacion.png')
# ---------- Unidad 2
if want('fig-unico-complejo.png'):
    cols('fig-unico-complejo.png', ['Trauma único', 'Trauma complejo del desarrollo'], [('Un suceso, con fecha', 'Se repite o dura años'), ('Accidente, catástrofe, una agresión', 'Lo causan personas cercanas'), ('A cualquier edad', 'Empieza en la infancia'), ('La familia suele poder ayudar', 'Falla quien debía proteger'), ('Recuerdos nítidos, miedo, evitación', 'Cuerpo, emociones, vínculos, identidad')], [T, A])
if want('fig-dominios.png'):
    fig, ax = canvas(7.8, 5.2, 18, 12); L = [('Vínculos', P), ('Cuerpo', G), ('Emociones', A), ('Disociación', V), ('Conducta', T), ('Pensamiento', P), ('Imagen de\nsí mismo', A)]
    for i, (t, c) in enumerate(L):
        a = np.pi / 2 - 2 * np.pi * i / 7; x, y = 9 + 6.6 * np.cos(a), 6 + 4.6 * np.sin(a); ax.plot([9, x], [6, y], color='#C9D3DA', lw=2, zorder=0); box(ax, x, y, 4, 1.5, t, c, 11)
    box(ax, 9, 6, 4.6, 2, 'Daño repetido\nen el cuidado', INK, 11.5); note(ax, ESQ, -.02); save(fig, 'fig-dominios.png')
# ---------- Unidad 3
if want('fig-dtd-cie.png'):
    fig, ax = canvas(8.6, 4.2, 20, 9.6)
    box(ax, 5, 8.7, 9.2, 1.2, 'TEPT complejo · CIE-11 (oficial)', P, 10.5); box(ax, 15, 8.7, 9.2, 1.2, 'Trastorno traumático\ndel desarrollo (propuesta)', A, 10.5)
    txt(ax, 2.6, 7.3, 'TEPT', 9.5, P, weight='bold'); txt(ax, 7.4, 7.3, 'Organización de uno mismo', 8.8, P, weight='bold')
    for i, t in enumerate(['Reexperimentar', 'Evitar', 'Amenaza actual']): box(ax, 2.6, 6.1 - 1.7 * i, 4.3, 1.35, t, '#E6EEF4', 9.3, tc=INK, bold=False)
    for i, t in enumerate(['Emociones difíciles\nde regular', 'Verse sin valor\no culpable', 'Dificultad para\nsentirse cerca']): box(ax, 7.4, 6.1 - 1.7 * i, 4.3, 1.35, t, '#E6EEF4', 9.3, tc=INK, bold=False)
    txt(ax, 15, 7.3, 'Daño interpersonal + cuidado gravemente alterado', 9.2, A, weight='bold')
    for i, t in enumerate(['Regular el cuerpo y las emociones', 'Regular la atención y la conducta', 'Relación con uno mismo y con los demás']): box(ax, 15, 6.1 - 1.7 * i, 8.8, 1.35, t, '#F8E9E5', 9.3, tc=INK, bold=False)
    txt(ax, 5, 1.1, 'Depende de los síntomas', 9, MUTE, style='italic'); txt(ax, 15, 1.1, 'Depende de la historia y de los síntomas', 9, MUTE, style='italic'); save(fig, 'fig-dtd-cie.png')
if want('fig-dtd-exposicion.png'):
    bars('fig-dtd-exposicion.png', [('Violencia y problemas de apego', 36.2, A), ('Solo problemas de apego', 32.5, V), ('Solo violencia', 17.5, P), ('Ninguna de las dos', 8.1, MUTE)], 'Menores que cumplían los síntomas (%)', 'Datos: Spinazzola et al. (2021), 271 menores', 42)
# ---------- Unidad 4
if want('fig-apego-dist.png'):
    bars('fig-apego-dist.png', [('Seguro', 53.5, G), ('Evitativo', 14.0, P), ('Resistente', 11.0, Y), ('Desorganizado', 21.5, A)], 'Niños (%)', 'Datos: Deneault et al. (2023), 8.186 niños', 62, w=5.8)
if want('fig-paradoja.png'):
    fig, ax = canvas(8.6, 3.9, 20, 8.8)
    txt(ax, 5, 8.3, 'Cuidador que calma', 11, G, weight='bold'); txt(ax, 15, 8.3, 'Cuidador que asusta', 11, A, weight='bold'); ax.plot([10, 10], [.3, 8.5], color='#D5DBDF', lw=1.2)
    box(ax, 2.1, 5.6, 3.4, 1.5, 'Algo me\nasusta', P, 10); box(ax, 7.8, 5.6, 3.4, 1.5, 'Me acerco\na ti', G, 10); box(ax, 5, 2.2, 4.6, 1.5, 'Me calmas\ny vuelvo a jugar', G, 10); arr(ax, (3.9, 5.6), (6, 5.6)); arr(ax, (7.5, 4.7), (6, 3.1)); arr(ax, (4, 3.1), (2.4, 4.7), c=MUTE, ls='--')
    box(ax, 15, 6.1, 4.2, 1.4, 'Tú me asustas', A, 10.5); box(ax, 12.3, 3.5, 3.8, 1.4, 'Me acerco', P, 10.5); box(ax, 17.7, 3.5, 3.8, 1.4, 'Me alejo', V, 10.5); arr(ax, (14, 5.3), (12.8, 4.3)); arr(ax, (16, 5.3), (17.2, 4.3)); arr(ax, (14.3, 3.5), (15.7, 3.5), c=A, ms=14); arr(ax, (15.7, 3.5), (14.3, 3.5), c=A, ms=14); box(ax, 15, 1.1, 8.4, 1.1, 'Bloqueo, gestos contradictorios', INK, 10)
    note(ax, ESQ, -.05); save(fig, 'fig-paradoja.png')
# ---------- Unidad 5
if want('fig-transmision.png'):
    fig, ax = canvas(8.6, 3.5, 20, 7.6)
    box(ax, 3.2, 2, 5.6, 1.9, 'Pérdida o trauma\nsin elaborar (adulto)', P, 10.5); box(ax, 10, 6, 6, 1.7, 'Conducta que asusta\no deja solo', A, 10.5); box(ax, 16.8, 2, 5.6, 1.9, 'Apego desorganizado\n(niño)', V, 10.5)
    arr(ax, (4.2, 3.1), (7.2, 5.3)); arr(ax, (12.8, 5.3), (15.8, 3.1)); arr(ax, (6.2, 2), (13.8, 2))
    for x, y, t in [(4.5, 4.7, 'r = ,26'), (15.5, 4.7, 'r = ,34'), (10, 1.3, 'r = ,21')]: txt(ax, x, y, t, 12, weight='bold')
    txt(ax, 10, 2.6, 'queda mucho por explicar', 8.8, MUTE, style='italic'); note(ax, 'Datos: Madigan et al. (2006), 12 estudios y 851 familias', -.05); save(fig, 'fig-transmision.png')
if want('fig-ciclo.png'):
    fig, ax = canvas(8.6, 3.5, 20, 7.6); box(ax, 2.5, 4.6, 4.4, 1.7, 'Daño\nrecibido', A, 11.5); box(ax, 17.5, 4.6, 4.4, 1.7, 'Crianza\nde los hijos', P, 11.5); ax.plot([4.9, 15.1], [4.6, 4.6], color='#C9D3DA', lw=5, zorder=0)
    for i, t in enumerate(['Alguien\nque cuidó', 'Poder\nsentirlo', 'Pareja o\namigos seguros', 'Ayuda\na tiempo']):
        x = 6.1 + 2.6 * i; ax.add_patch(Rectangle((x - .16, 3.3), .32, 2.6, color=G)); txt(ax, x, 6.8 if i % 2 == 0 else 2.3, t, 9.6, G, weight='bold')
    txt(ax, 10, .9, 'Cada puerta hace menos probable la repetición. No hacen falta todas.', 9.4, INK, style='italic'); note(ax, ESQ, -.05); save(fig, 'fig-ciclo.png')
# ---------- Unidad 6
if want('fig-competencias.png'):
    fig, ax = canvas(5.8, 4.2, 12, 9)
    for x, y, t, d, c in [(3, 6.7, 'Vinculares (14)', 'sintonizar, calmar,\nmostrar cariño', A), (9, 6.7, 'Formativas (12)', 'enseñar, estimular,\nponer normas', P), (3, 2.3, 'Protectoras (17)', 'dar seguridad, orden\ny apoyos', G), (9, 2.3, 'Reflexivas (11)', 'anticipar, observarse,\ncuidarse', V)]:
        ax.add_patch(FancyBboxPatch((x - 2.7, y - 1.8), 5.4, 3.6, boxstyle='round,pad=0.02,rounding_size=.3', fc=SOFT, ec=c, lw=1.6)); box(ax, x, y + 1, 4.9, 1.15, t, c, 10.5); txt(ax, x, y - .7, d, 9.3)
    save(fig, 'fig-competencias.png')
if want('fig-mentalizar.png'):
    fig, ax = canvas(8.6, 3.5, 20, 7.6); box(ax, 2.4, 3.8, 4.3, 1.9, 'Bruno tira\nel zapato', INK, 11)
    for y, a, b, c, col in [(6, '«Me provoca»', 'Grito, castigo', 'Dos personas\nenfadadas', A), (1.6, '«Está agotado»', 'Nombro, limito,\nacerco la cama', 'Baja la tensión\ny aprende algo', G)]:
        box(ax, 8.3, y, 4.6, 1.6, a, col, 10.5); box(ax, 13.1, y, 3.9, 1.6, b, '#EEF2F4', 9.6, tc=INK, bold=False); box(ax, 17.8, y, 4, 1.6, c, '#EEF2F4', 9.6, tc=INK, bold=False); arr(ax, (4.6, 3.8 + (y - 3.8) * .25), (5.9, y)); arr(ax, (10.7, y), (11.1, y)); arr(ax, (15.1, y), (15.7, y))
    txt(ax, 8.3, 4.75, 'por fuera', 9, A, style='italic'); txt(ax, 8.3, 2.85, 'por dentro', 9, G, style='italic'); note(ax, ESQ, -.05); save(fig, 'fig-mentalizar.png')
# ---------- Unidad 7
if want('fig-amenaza-privacion.png'):
    cols('fig-amenaza-privacion.png', ['Amenaza: ocurre algo dañino', 'Privación: falta algo necesario'], [('Golpes, violencia, abuso', 'Poca conversación, juego o cuidado'), ('Detectar y aprender el peligro', 'Lenguaje y funciones ejecutivas'), ('Alerta, sobresalto, rabia', 'Retrasos, dificultad para planificar'), ('Necesita seguridad y distinguir el riesgo', 'Necesita lo que faltó: trato, juego, apoyo')], [A, P])
if want('fig-ejecutivas.png'):
    fig, ax = plt.subplots(figsize=(6, 3.3)); clean(ax); g = ['Frenar impulsos', 'Memoria de trabajo']
    for i, (pr, am) in enumerate([(.43, .27), (.54, .28)]):
        for dy, v, c in [(.19, pr, P), (-.19, am, A)]: ax.barh(1 - i + dy, v, .34, color=c); ax.text(v + .008, 1 - i + dy, '−' + dec(v), va='center', fontsize=10, weight='bold', color=INK)
    ax.set_yticks([1, 0]); ax.set_yticklabels(g, color=INK); ax.set_xlim(0, .68); ax.set_xticks([0, .2, .4, .6]); ax.xaxis.set_major_formatter(FuncFormatter(lambda v, p: ('−' if v else '') + f'{v:.1f}'.replace('.', ','))); ax.set_xlabel('Asociación con el rendimiento (en negativo)')
    ax.legend(handles=[Rectangle((0, 0), 1, 1, color=P), Rectangle((0, 0), 1, 1, color=A)], labels=['Privación', 'Amenaza'], frameon=False, loc='lower center', bbox_to_anchor=(.5, 1), ncol=2); fig.text(.01, -.03, 'Datos: Johnson et al. (2021)', fontsize=7.6, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-ejecutivas.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok fig-ejecutivas.png')
# ---------- Unidad 8
if want('fig-ace-riesgo.png'):
    fig, ax = canvas(8.8, 3.6, 20, 8)
    for i, (t, r, L, c) in enumerate([('Débil', 'menos de 2', 'Sedentarismo\nSobrepeso\nDiabetes', '#9DB7C9'), ('Moderada', 'de 2 a 3', 'Tabaco y exceso de alcohol\nMala salud percibida\nCáncer, corazón, pulmón', T), ('Fuerte', 'de 3 a 6', 'Conductas sexuales\nde riesgo, mala salud mental,\nalcohol problemático', P), ('Muy fuerte', 'más de 7', 'Consumo problemático\nde drogas\nViolencia', A)]):
        x = 2.5 + 5 * i; h = 1.2 + .55 * i; ax.add_patch(Rectangle((x - 2.35, 4.2), 4.7, h + .2, color=c)); txt(ax, x, 4.3 + h / 2, f'{t}\n{r}', 10.5, INK if i == 0 else 'white', weight='bold'); txt(ax, x, 2.4, L, 9)
    note(ax, 'Razón de odds con cuatro o más adversidades frente a ninguna. Datos: Hughes et al. (2017). Las alturas no están a escala', -.05); save(fig, 'fig-ace-riesgo.png')
if want('fig-ecologia.png'):
    fig, ax = canvas(8.4, 4.4, 20, 10.5)
    for w, h, c, t, y in [(19, 10, '#E3EAEF', 'Leyes, cultura, servicios', 9.4), (14.6, 7.7, '#CBDAE4', 'Escuela, barrio, salud', 8.2), (10, 5.3, '#F1DDB0', 'Familia, amigos', 6.95)]: ax.add_patch(Ellipse((10, 5.2), w, h, color=c)); txt(ax, 10, y, t, 10, weight='bold')
    box(ax, 10, 5, 3.4, 1.5, 'Niño\nherido', A, 11)
    for x, t, c in [(4.15, 'Reparar', G), (10, 'No responder', MUTE), (15.85, 'Dañar de nuevo', A)]: box(ax, x, 2.05 if x == 10 else 3.6, 3.7, 1, t, c, 9.4)
    note(ax, ESQ, -.05); save(fig, 'fig-ecologia.png')
if want('fig-pce.png'):
    bars('fig-pce.png', [('0 a 2 experiencias', 48.2, A), ('3 a 5 experiencias', 25.1, Y), ('6 o 7 experiencias', 12.6, G)], 'Adultos con depresión o mala salud mental (%)', 'Datos: Bethell et al. (2019)', 56, w=5.9)
# ---------- Unidad 9
if want('fig-harry.png'):
    fig, ax = canvas(8.6, 4.4, 20, 10.2); L = [(4, 8.8, 'Hagrid', 'lo busca y le\ncuenta la verdad', T), (16, 8.8, 'Los Weasley', 'una mesa\ny un jersey', G), (2.9, 5.1, 'Ron y Hermione', 'iguales que\nse reconcilian', Y), (17.1, 5.1, 'McGonagall', 'límites con\ninterés', V), (4, 1.6, 'Sirius y Lupin', 'un pasado\ny un nombre', P), (16, 1.6, 'Dumbledore', 'protege\ny calla de más', A)]
    for x, y, t, d, c in L: ax.plot([10, x], [5.1, y], color='#C9D3DA', lw=2, zorder=0); ax.add_patch(FancyBboxPatch((x - 2.55, y - 1.3), 5.1, 2.6, boxstyle='round,pad=0.02,rounding_size=.3', fc='white', ec=c, lw=1.6)); txt(ax, x, y + .68, t, 10.4, INK if c == Y else c, weight='bold'); txt(ax, x, y - .45, d, 9)
    ax.add_patch(Circle((10, 5.1), 1.55, color=INK)); txt(ax, 10, 5.1, 'Harry', 12, 'white', weight='bold'); note(ax, 'Lectura propia con fines didácticos', -.03); save(fig, 'fig-harry.png')
# ---------- Unidad 10
if want('fig-identidad.png'):
    fig, ax = canvas(8.8, 3.2, 20, 6.8)
    for i, (t, d, c) in enumerate([('Sin explorar', 'Casi no piensa\nen ello', MUTE), ('Limitada', 'Le interesa poco\ny habla algo', T), ('Inquieta', 'Muchas preguntas,\nemociones dolorosas', A), ('Integrada', 'Tiene sentido\ny lo cuenta con calma', G)]): x = 2.5 + 5 * i; box(ax, x, 4.9, 4.5, 1.6, t, c, 11.5); txt(ax, x, 2.6, d, 9.6)
    txt(ax, 10, .7, 'No son peldaños ni diagnósticos', 9.6, MUTE, style='italic'); save(fig, 'fig-identidad.png')
# ---------- Unidad 11
if want('fig-ecta.png'):
    fig, ax = canvas(8.8, 3.5, 20, 7.6)
    for i, (t, q, d, c) in enumerate([('Etiológico', '¿Qué pasó\ny quién respondió?', '12 indicadores', A), ('Daño', '¿Qué dejó en el cuerpo\ny en las emociones?', '8 indicadores', P), ('Clínico', '¿Cómo se relaciona\nhoy?', '5 indicadores', G)]): x = 3.4 + 6.6 * i; ax.add_patch(FancyBboxPatch((x - 2.9, .6), 5.8, 6.4, boxstyle='round,pad=0.02,rounding_size=.3', fc=SOFT, ec=c, lw=1.6)); box(ax, x, 6, 5.2, 1.3, t, c, 12); txt(ax, x, 3.8, q, 10.4, weight='bold'); txt(ax, x, 1.7, d, 9.6, MUTE)
    save(fig, 'fig-ecta.png')
if want('fig-ecta-niveles.png'):
    fig, ax = canvas(6, 2.7, 15, 6.4)
    for i, (s, t, d, c) in enumerate([('−1', 'Estrés tóxico', 'daña', A), ('0', 'Tolerable', 'se sostiene', Y), ('+1', 'Positivo', 'ayuda', G)]): x = 2.6 + 4.9 * i; ax.add_patch(Circle((x, 4.5), 1.35, color=c)); txt(ax, x, 4.5, s, 17, INK if c == Y else 'white', weight='bold'); txt(ax, x, 2.2, t, 11, weight='bold'); txt(ax, x, 1.1, d, 10, MUTE)
    save(fig, 'fig-ecta-niveles.png')
# ---------- Unidad 12
if want('fig-principios.png'):
    fig, ax = canvas(8.8, 3.6, 20, 7.8); R = [('Seguridad', A), ('Relación\nde confianza', P), ('Cuidador\nimplicado', G), ('Regulación', T)]; S = [('Recuerdo\ny sentido', V), ('Fortalezas\ny disfrute', Y), ('Red\ncoordinada', INK)]
    for i, (t, c) in enumerate(R): box(ax, 2.5 + 5 * i, 5.8, 4.5, 2.2, t, c, 11.5)
    for i, (t, c) in enumerate(S): box(ax, 5 + 5 * i, 2.6, 4.5, 2.2, t, c, 11.5, tc=INK if c == Y else 'white')
    note(ax, ESQ, -.02); save(fig, 'fig-principios.png')
if want('fig-tratamientos.png'):
    L = [('TF-CBT por fases, con padres', -1.12, -1.53, -.70, P), ('TF-CBT', -1.06, -1.59, -.52, P), ('TCC no centrada en el trauma, con padres', -.93, -1.70, -.17, T), ('EMDR', -.85, -1.60, -.10, V), ('TF-CBT por fases, sin padres', -.79, -1.20, -.39, P)]
    fig, ax = plt.subplots(figsize=(8, 3.4)); clean(ax); ax.axvline(0, color=INK, lw=1)
    for i, (t, m, a, b, c) in enumerate(L[::-1]): ax.plot([a, b], [i, i], color=c, lw=3, alpha=.55, solid_capstyle='round'); ax.plot(m, i, 'o', color=c, ms=10); ax.text(m, i + .26, '−' + dec(-m), ha='center', fontsize=9.6, weight='bold', color=INK)
    ax.set_yticks(range(5)); ax.set_yticklabels([l[0] for l in L[::-1]], color=INK, fontsize=9.6); ax.set_ylim(-.5, 4.7); ax.set_xlim(-1.9, .2); ax.set_xticks([-1.5, -1, -.5, 0]); comma(ax.xaxis); ax.set_xlabel('← más reducción de los síntomas de TEPT          sin diferencia')
    fig.text(.01, -.05, 'Datos: Li et al. (2026), 48 ensayos. No se incluye el formato grupal multimodal (−1,68), con un margen muy amplio (de −3,04 a −0,32)', fontsize=7.6, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-tratamientos.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok fig-tratamientos.png')
# ---------- Unidad 13
if want('fig-odisea.png'):
    pasos('fig-odisea.png', [('De dónde\nvengo', 'Infancia y quiénes\ncuidaban', P), ('Lo que me\nmandaron ser', 'Mandatos\nfamiliares', T), ('El niño\nque fui', 'Recuerdos\ndolorosos', A), ('Aquí y\nahora', 'Presente\ny crianza', Y), ('Lo que\nquiero dar', 'Expectativas\ny compromiso', G)], 'Nombres de las paradas: elaboración propia', w=9.4, fs=10)
if want('fig-pruebas.png'):
    fig, ax = canvas(6.2, 3.5, 14, 7.8)
    for i, (t, d, n, c) in enumerate([('Videofeedback (VIPP-SD)', '25 ensayos reunidos', 4, G), ('Psicoterapia padres-hijo', 'varios ensayos', 3, G), ('ODISEA-Trauma', 'ensayo terminado, sin resultados publicados', 1, Y), ('Diálogo con el «niño interior»', 'sin estudio separado en ODISEA', 0, MUTE)]):
        y = 6.9 - 1.9 * i; txt(ax, .2, y + .3, t, 10.4, ha='left', weight='bold'); txt(ax, .2, y - .45, d, 8.8, MUTE, ha='left')
        for k in range(4): ax.add_patch(Circle((10.4 + k * .98, y), .38, fc=c if k < n else 'white', ec=c, lw=1.5))
    note(ax, 'Valoración orientativa de SAIMAP a enero de 2027', -.06); save(fig, 'fig-pruebas.png')
# ---------- Unidad 14
if want('fig-videofeedback.png'):
    fig, ax = canvas(8.8, 3, 20, 6.4)
    for i, (t, d, c) in enumerate([('Grabar', 'diez minutos\nde juego', P), ('Elegir', 'dos o tres\nfragmentos', T), ('Mirar', 'juntos, con\npreguntas', V), ('Probar', 'una cosa\nen casa', G)]):
        x = 2.5 + 5 * i; box(ax, x, 4.7, 3.9, 1.6, t, c, 12); txt(ax, x, 2.9, d, 9.8)
        if i < 3: arr(ax, (x + 2, 4.7), (x + 3, 4.7))
    ax.plot([17.5, 17.5], [1.9, 1], color=MUTE, lw=1.4); ax.plot([17.5, 2.5], [1, 1], color=MUTE, lw=1.4); arr(ax, (2.5, 1), (2.5, 2.1), c=MUTE); txt(ax, 10, .55, 'y se vuelve a empezar', 9.4, MUTE, style='italic'); note(ax, ESQ, -.06); save(fig, 'fig-videofeedback.png')
if want('fig-ensayos-video.png'):
    bars('fig-ensayos-video.png', [('Apego seguro', .23, G), ('Conducta de los padres', .18, P), ('Actitudes de los padres', .16, T), ('Problemas de conducta\ndel niño', .07, MUTE)], 'Tamaño del efecto (r)', 'Datos: van IJzendoorn et al. (2023). En gris, no significativo', .28, 2, '', w=6, h=3.1)
# ---------- Unidad 15
if want('fig-proteccion.png'):
    fig, ax = plt.subplots(figsize=(8, 2.6)); clean(ax); ax.spines['left'].set_visible(False)
    ax.barh(1, 19977, color=A, height=.5); ax.barh(0, 10551, color=G, height=.5); ax.barh(0, 5935, left=10551, color=P, height=.5)
    ax.text(300, 1, 'En centros: 19.977', va='center', color='white', weight='bold', fontsize=11); ax.text(300, 0, 'Familia extensa: 64 %', va='center', color='white', weight='bold', fontsize=11); ax.text(10750, 0, 'Otras familias: 36 %', va='center', color='white', weight='bold', fontsize=10.5); ax.text(16700, 0, '16.486 con familias', va='center', color=INK, fontsize=10.5, weight='bold')
    ax.set_yticks([]); ax.set_xlim(0, 21500); ax.set_ylim(-.45, 1.45); ax.xaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{int(v):,}'.replace(',', '.'))); ax.set_xlabel('Menores a 31 de diciembre de 2024'); fig.text(.01, -.05, 'Boletín n.º 27. Datos incompletos en algunas comunidades', fontsize=7.6, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-proteccion.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok fig-proteccion.png')
if want('fig-debajo.png'):
    cols('fig-debajo.png', ['Lo que se ve', 'Lo que puede haber debajo'], [('Esconde comida', '«Puede que mañana no haya»'), ('Da una patada a la puerta', '«Me quitan lo mío otra vez»'), ('Rechaza un abrazo', '«Cerca es peligroso»'), ('Provoca hasta que lo castigan', '«¿Tú también me vas a echar?»'), ('Va con cualquiera', '«Por si me hace falta»')], [A, P])
# ---------- Unidad 16
if want('fig-capas.png'):
    fig, ax = canvas(8.6, 3.5, 20, 7.6)
    for y, w, t, d, c in [(1.1, 19.4, 'Comunidad', 'escuela, trabajo, ingresos, servicios', P), (3.2, 15, 'Relaciones', 'un adulto que cuida, amigos, pareja', G), (5.3, 10.6, 'Persona', 'calmarse, pensar, tener esperanza', V)]: box(ax, 10, y, w, 1.8, '', c); txt(ax, 10, y + .35, t, 11.5, 'white', weight='bold'); txt(ax, 10, y - .42, d, 9.4, 'white')
    txt(ax, 10, 6.95, 'Lo de abajo sostiene lo de arriba', 9.6, MUTE, style='italic'); note(ax, ESQ, -.05); save(fig, 'fig-capas.png')
if want('fig-brujula.png'):
    fig, ax = canvas(5.6, 4.6, 12, 10); ax.add_patch(Circle((6, 5), 2.1, fc=SOFT, ec=P, lw=2)); ax.add_patch(plt.Polygon([(6, 6.8), (6.45, 5), (5.55, 5)], color=A)); ax.add_patch(plt.Polygon([(6, 3.2), (6.45, 5), (5.55, 5)], color=P))
    for x, y, t, c in [(6, 8.9, '¿Quién me calmó a mí?', A), (6, 1.1, '¿Quién me sostiene hoy?', P)]: box(ax, x, y, 7, 1.2, t, c, 10.6)
    for x, t, c in [(1.9, '¿Qué me\ncuesta\nescuchar?', V), (10.1, '¿Qué no\nquiero\nrepetir?', G)]: box(ax, x, 5, 3.3, 2.5, t, c, 10.6)
    save(fig, 'fig-brujula.png')
