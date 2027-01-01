"""Figuras propias del temario de Violencia de género. python3 tools/figuras.py → img/*"""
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
FN = 'Macroencuesta de Violencia contra la Mujer 2024, España, mujeres de 16 o más años'
# ---------- U1 ----------
if want('fig-terminos'):
    table('fig-terminos.png', ['Expresión', 'Quién a quién', 'Qué abarca', 'De dónde viene'], [('Violencia de género\n(ley española)', 'un hombre a su pareja\no expareja mujer', 'física, psicológica, sexual,\nvicaria', 'Ley Orgánica 1/2004'), ('Violencia contra\nla mujer', 'cualquier autor\na una mujer', 'también la económica y la\nque ocurre fuera de la pareja', 'Convenio de\nEstambul (2011)'), ('Violencia doméstica', 'entre miembros\nde la familia', 'víctimas de cualquier\nsexo y edad', 'uso jurídico\ny social'), ('Violencia en\nla pareja', 'entre parejas de\ncualquier sexo', 'física, sexual, psicológica,\ncontrol', 'investigación\ny salud')], [4.4, 4.8, 5.8, 3.8], [INK, P, A, G], w=10.2, rh=.76, fs=9.6, hfs=10.4)
if want('fig-prevalencia'):
    bars('fig-prevalencia.png', [('Cualquier violencia', 30.3, INK), ('Control', 25.1, V), ('Emocional', 20.9, P), ('Económica', 11.7, Y), ('Física', 9.2, A), ('Sexual', 7.7, A)], 'Mujeres que la han sufrido de una pareja alguna vez (%)', FN + '. Una misma mujer puede sufrir varias', 36, h=3.8)
# ---------- U2 ----------
if want('fig-estrangulacion'):
    bars('fig-estrangulacion.png', [('Mujeres maltratadas\n(grupo de control)', 10, P), ('Intentos de homicidio', 45, Y), ('Homicidios', 43, A)], 'Casos con estrangulación previa por la pareja (%)', 'Estados Unidos, casos y controles (Glass et al., 2008). Señala riesgo en un grupo; no predice un caso', 54, dec_=0, h=2.7)
if want('fig-control'):
    table('fig-control.png', ['Táctica', 'Cómo suena o se ve', 'Qué consigue'], [('Aislar', '«tu familia te mete\ncosas en la cabeza»', 'menos apoyo y\nmenos testigos'), ('Vigilar', 'revisa el móvil, exige\nsaber dónde está', 'ella mide cada paso'), ('Regular la vida', 'decide ropa, horarios,\ngastos', 'pierde autonomía'), ('Degradar', '«sin mí no eres nada»', 'duda de su valor'), ('Atemorizar', 'amenazas, objetos rotos,\nsilencios', 'cede para evitar\nla reacción')], [3.8, 6, 5], [INK, V, A], w=9.2, rh=.72, fs=9.9, hfs=10.8)
if want('fig-johnson'):
    table('fig-johnson.png', ['Tipo', 'Qué hay detrás', 'Dónde se ve más', 'Cautela'], [('Terrorismo íntimo', 'control general\nsobre la otra persona', 'casas de acogida,\npolicía, juzgados', 'miedo y riesgo altos'), ('Resistencia\nviolenta', 'respuesta a quien\ncontrola', 'mezclado con\nel anterior', 'no es violencia «mutua»\nentre iguales'), ('Violencia situacional', 'conflicto que escala,\nsin patrón de control', 'encuestas generales', 'también puede\nser grave'), ('Control violento\nmutuo', 'los dos buscan\ncontrolar', 'muy poco descrito', 'comprobar antes\nde concluirlo')], [4, 5, 4.6, 4.8], [INK, V, P, A], w=10.2, rh=.76, fs=9.6, hfs=10.6)
# ---------- U3 ----------
if want('fig-ciclo'):
    fig, ax = canvas(10, 4.3, 20, 8.6)
    hoja(ax, .3, 3, 5.6, 4.7, '1 · Tensión', 'irritación, reproches,\nella mide sus palabras', Y); hoja(ax, 7.2, 3, 5.6, 4.7, '2 · Agresión', 'física, sexual, verbal\no una amenaza', A); hoja(ax, 14.1, 3, 5.6, 4.7, '3 · Arrepentimiento', 'disculpas, promesas,\ncariño o simple calma', G)
    arr(ax, (5.95, 5.2), (7.15, 5.2), lw=2.4); arr(ax, (12.85, 5.2), (14.05, 5.2), lw=2.4); arr(ax, (16.9, 2.85), (3.1, 2.85), lw=2.4, rad=-.13); txt(ax, 10, .95, 'con el tiempo, la tercera fase suele acortarse', 10.6, INK, weight='bold')
    note(ax, 'Esquema propio a partir de Walker (1979). Describe muchas historias, no todas', -.03); save(fig, 'fig-ciclo.png')
if want('fig-barreras'):
    tarjetas('fig-barreras.png', [('Miedo', 'a represalias\n\na perder a los hijos\n\na que nadie la proteja', A), ('Falta de medios', 'dinero y vivienda\n\nempleo\n\npapeles', Y), ('Vínculo', 'cariño y esperanza\n\nhijos en común\n\nculpa', V), ('Entorno', 'aislamiento\n\npresión familiar\n\nservicios que\nno responden', P)], 'No son defectos de la mujer: son obstáculos reales. ' + ESQ)
# ---------- U4 ----------
if want('fig-ecologico'):
    fig, ax = canvas(8.6, 5.3, 17.2, 10.6)
    for i, (t, d, c) in enumerate([('Sociedad', 'normas que justifican, leyes, desigualdad', P), ('Comunidad', 'respuesta del entorno y de los servicios', T), ('Relación', 'control, aislamiento, dependencia económica', Y), ('Persona', 'historia, actitudes, consumo', A)]):
        k = i * 2.0; ax.add_patch(FancyBboxPatch((.4 + i * .95, .7), 16.4 - i * 1.9, 9.5 - k, boxstyle='round,pad=0.02,rounding_size=.4', fc=c, ec='white', lw=2)); tc = INK if c == Y else 'white'
        y = .7 + 9.5 - k - .62; txt(ax, 8.6, y, t, 12, tc, weight='bold'); txt(ax, 8.6, y - .72, d, 10, tc)
    note(ax, 'Esquema propio a partir de Heise (1998). Ningún nivel basta por sí solo', -.01); save(fig, 'fig-ecologico.png')
if want('fig-palabras'):
    table('fig-palabras.png', ['Palabra', 'Qué significa', 'Ejemplo', 'Lo que no significa'], [('Factor de riesgo', 'aumenta la probabilidad\nen un grupo', 'haber visto violencia\nentre los padres', 'que vaya a ocurrir'), ('Factor de\nmantenimiento', 'dificulta que pare\no que ella salga', 'aislamiento, falta\nde dinero', 'que ella lo quiera'), ('Desencadenante', 'lo que pasa\njusto antes', 'celos, dinero,\nun «no»', 'que lo cause\no lo justifique'), ('Responsabilidad', 'quién decide agredir', 'quien agrede', 'que se reparta\nentre los dos')], [4, 5, 4.8, 4.6], [INK, P, G, A], w=10.2, rh=.76, fs=9.7, hfs=10.6)
# ---------- U5 ----------
if want('fig-rueda'):
    from matplotlib.patches import Wedge
    fig, ax = plt.subplots(figsize=(7, 7)); ax.set_xlim(-5.3, 5.3); ax.set_ylim(-5.6, 5.3); ax.axis('off'); ax.add_patch(Circle((0, 0), 5.1, color=A)); 
    L = ['Coerción y\namenazas', 'Intimidación', 'Abuso\nemocional', 'Aislamiento', 'Minimizar,\nnegar, culpar', 'Usar a\nlos hijos', 'Privilegio\nmasculino', 'Abuso\neconómico']
    for i, t in enumerate(L):
        a = 90 - i * 45; ax.add_patch(Wedge((0, 0), 4.4, a - 45, a, fc=P if i % 2 == 0 else '#4F7C9D', ec='white', lw=2)); m = np.radians(a - 22.5); txt(ax, 2.95 * np.cos(m), 2.95 * np.sin(m), t, 9.6, 'white', weight='bold')
    ax.add_patch(Circle((0, 0), 1.3, color='white')); txt(ax, 0, 0, 'Poder y\ncontrol', 13, INK, weight='bold'); txt(ax, 0, 4.75, 'violencia física y sexual', 10.4, 'white', weight='bold'); txt(ax, 0, -4.75, 'violencia física y sexual', 10.4, 'white', weight='bold')
    ax.text(-5.2, -5.5, 'Esquema propio a partir del modelo de Duluth (Pence y Paymar)', fontsize=8, color=MUTE); save(fig, 'fig-rueda.png')
if want('fig-modelos'):
    table('fig-modelos.png', ['Modelo', 'Qué ayuda a entender', 'Su límite'], [('Género y poder', 'por qué la sufren\nsobre todo mujeres', 'no explica por qué unos\nhombres agreden y otros no'), ('Aprendizaje social', 'cómo se transmite\ny se refuerza', 'la mayoría de los hijos\nno la repite'), ('Indefensión aprendida', 'el agotamiento tras\nintentarlo todo', 'muchas mujeres buscan\nayuda de forma activa'), ('Vínculo traumático', 'el apego a quien\nhace daño', 'pocos estudios\ny pequeños'), ('Inversión', 'seguir cuando hay pocas\nsalidas y mucho en juego', 'no explica por qué\nél agrede')], [4.6, 5.6, 5.8], [INK, G, A], w=9.6, rh=.76, fs=9.9, hfs=10.8)
# ---------- U6 ----------
if want('fig-amor'):
    table('fig-amor.png', ['Idea romántica', 'Lo que puede tapar', 'Otra forma de verlo'], [('«Si tiene celos,\nes que me quiere»', 'control', 'el cariño no necesita vigilar'), ('«El amor todo\nlo puede»', 'aguantar lo que daña', 'quererse no basta: hace\nfalta respeto'), ('«Es mi media naranja»', 'renunciar a amistades\ny proyectos', 'dos personas completas\nque se eligen'), ('«Cambiará por mí»', 'esperar sin que nada cambie', 'cambia quien se hace\nresponsable')], [5, 5.2, 5.6], [V, A, G], w=9.4, rh=.74, fs=10, hfs=10.8)
if want('fig-silencio'):
    bars('fig-silencio.png', [('Lo resolvió sola', 50.3, P), ('No le dio importancia', 32.0, P), ('Vergüenza', 10.4, V), ('Miedo', 8.2, A), ('Se culpaba', 5.5, V), ('Temía no ser creída', 5.2, A)], 'Mujeres que no denunciaron y dieron ese motivo (%)', FN + '. Violencia física, sexual, emocional o miedo', 60, h=3.8)
# ---------- U7 ----------
if want('fig-consecuencias'):
    tarjetas('fig-consecuencias.png', [('Cuerpo', 'lesiones y dolor\n\nproblemas digestivos\ny ginecológicos\n\ncansancio', A), ('Emociones', 'miedo y rabia\n\nculpa y vergüenza\n\ndudar de sí misma', V), ('Vida diaria', 'aislamiento\n\nempleo perdido\n\ndeudas', P), ('Hijas e hijos', 'miedo y tristeza\n\nproblemas de\nconducta\n\nmal sueño', G)], 'No aparecen todas ni en todas las mujeres. ' + ESQ)
if want('fig-hijos'):
    table('fig-hijos.png', ['Edad', 'Cómo puede notarse', 'Qué ayuda'], [('0 a 5 años', 'llanto, sueño alterado,\nretrocesos', 'rutina, brazos,\nun adulto tranquilo'), ('6 a 11 años', 'quejas físicas, bajón escolar,\nproteger a la madre', 'decirle que no es\nculpa suya'), ('12 a 17 años', 'rabia, aislamiento,\nparejas con control', 'escuchar sin juzgar,\ninformar'), ('A cualquier edad', 'parecer que\n«no se entera»', 'hablarlo con palabras\nde su edad')], [4, 6, 5.4], [INK, A, G], w=9.2, rh=.76, fs=10, hfs=10.8)
# ---------- U8 ----------
if want('fig-sindrome'):
    table('fig-sindrome.png', ['', 'Síndrome de la\nmujer maltratada', 'TEPT', 'TEPT complejo'], [('Origen', 'Walker, 1979 y 1984', 'DSM y CIE', 'CIE-11'), ('¿Es un diagnóstico?', 'no', 'sí', 'sí, solo en la CIE-11'), ('Qué describe', 'huellas de la violencia\nrepetida', 'intrusión, evitación,\nalerta', 'TEPT más problemas con las\nemociones, el yo y los demás'), ('Su problema', 'supone que todas\nreaccionan igual', 'no recoge toda\nla experiencia', 'puede confundirse con\notros diagnósticos')], [4, 5, 4.6, 5.6], [INK, MUTE, P, V], w=10.2, rh=.76, fs=9.6, hfs=10.4)
if want('fig-alarma'):
    table('fig-alarma.png', ['', 'Alarma útil', 'Alarma que se dispara'], [('Qué la enciende', 'una señal real y actual', 'un recuerdo o un parecido'), ('Ejemplo', 'su coche está en la puerta', 'un portazo del vecino'), ('Para qué sirve', 'protege', 'agota y limita'), ('Qué hacer', 'hacerle caso y activar\nel plan de seguridad', 'volver al presente;\ntrabajarla en terapia')], [4, 5.8, 5.8], [INK, G, A], w=9.2, rh=.68, fs=10.2, hfs=11)
# ---------- U9 ----------
if want('fig-riesgos'):
    fig, ax = plt.subplots(figsize=(8, 3)); clean(ax); ax.axvline(1, color=MUTE, lw=1.2, ls='--')
    for i, (l, v, a, b, c) in enumerate([('TEPT', 7.34, 4.5, 11.98, A), ('Ansiedad', 4.08, 2.39, 6.97, Y), ('Depresión', 2.77, 1.96, 3.92, P)][::-1]):
        ax.plot([a, b], [i, i], color=c, lw=3); ax.plot(v, i, 's', color=c, ms=9); ax.text(15.8, i, f'{dec(v)} ({dec(a)} a {dec(b)})', va='center', ha='right', fontsize=9.8, color=INK)
    ax.set_yticks(range(3)); ax.set_yticklabels(['Depresión', 'Ansiedad', 'TEPT'], fontsize=10.4, color=INK); ax.set_xlim(0, 16); ax.set_ylim(-.6, 2.6); ax.set_xlabel('Odds ratio e IC 95 % de haber sufrido violencia de pareja (1 = sin diferencia)'); fig.text(.01, -.03, 'Mujeres con cada trastorno frente a mujeres sin trastorno mental (Trevillion et al., 2012). Asociación, no prueba de causa', fontsize=7.8, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-riesgos.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok fig-riesgos.png')
if want('fig-suicidio'):
    fig, ax = plt.subplots(figsize=(8, 3.6)); clean(ax)
    for j, (l, vals, c) in enumerate([('Sin violencia de pareja', (4.2, .9), MUTE), ('Cualquier violencia de pareja', (18.4, 5.7), P), ('Violencia física o sexual', (26.7, 9.6), A)]):
        xs = [0 + (j - 1) * .27, 1 + (j - 1) * .27]; ax.bar(xs, vals, .25, color=c, label=l)
        for x, v in zip(xs, vals): ax.text(x, v + .5, dec(v, 1) + ' %', ha='center', fontsize=10, weight='bold', color=INK)
    ax.set_xticks([0, 1]); ax.set_xticklabels(['Ha pensado en el suicidio', 'Lo ha intentado'], fontsize=10.6, color=INK); ax.set_ylim(0, 31); ax.set_ylabel('% alguna vez en la vida'); ax.legend(frameon=False, fontsize=9.6, loc='upper right'); fig.text(.01, -.03, FN + '. 024: atención a la conducta suicida, 24 horas', fontsize=7.8, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-suicidio.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok fig-suicidio.png')
# ---------- U10 ----------
if want('fig-lives'):
    pasos('fig-lives.png', [('Escuchar', 'de cerca y\nsin juzgar', P), ('Preguntar', 'qué necesita\ny qué le preocupa', T), ('Validar', 'mostrar que se la\ncree y se la entiende', G), ('Seguridad', 'hablar de cómo\nprotegerse', A), ('Apoyar', 'conectar con\nservicios y red', V)], 'Primera respuesta LIVES de la Organización Mundial de la Salud; esquema propio', w=10.6, h=2.8, fs=10)
if want('fig-riesgo'):
    tarjetas('fig-riesgo.png', [('Gravedad', 'estrangulación\n\narmas a su alcance\n\nviolencia sexual\n\nescalada', A), ('Amenazas', 'de matarla\n\nde dañar a los hijos\n\nde matarse él', INK), ('Control', 'celos extremos\n\nacoso y vigilancia\n\n«mía o de nadie»', V), ('Momento', 'separación\n\nnueva pareja\n\njuicio o visitas\n\nembarazo', Y)], 'Señales que obligan a valorar el riesgo enseguida. Ninguna predice por sí sola. 112 si hay peligro inmediato')
if want('fig-plan'):
    pasos('fig-plan.png', [('Señales', 'qué avisa de\nque va a peor', A), ('Salidas', 'por dónde\ny adónde ir', P), ('Personas', 'a quién avisar\ny con qué clave', T), ('Lo esencial', 'documentos y\nllaves en sitio\nseguro', Y), ('Hijos', 'salir y pedir\nayuda, no\nintervenir', G), ('Después', 'casa, trabajo,\ntrayectos,\nmóvil', V)], 'Lo construye ella con ayuda profesional y se revisa a menudo. No debe quedar donde él pueda verlo', w=10.8, h=2.9, fs=9.8)
# ---------- U11 ----------
if want('fig-pasos'):
    fig, ax = canvas(10.4, 4.4, 20.8, 8.8)
    for i, (t, d, c) in enumerate([('Acoger', 'y explicar los límites\nde la confidencialidad', P), ('Seguridad', '¿hay peligro hoy?', A), ('Demanda', 'qué quiere ella', T), ('Historia', 'de la relación,\na su ritmo', V), ('Síntomas', 'y vida diaria', Y), ('Instrumentos', 'pocos y explicados', MUTE), ('Formulación', 'compartida', G), ('Devolución', 'y plan', INK)]):
        x = 2.6 + (i % 4) * 5.2; y = 6.6 if i < 4 else 2.6; box(ax, x, y + .6, 4.3, 1.2, f'{i + 1} · {t}', c, 11, tc=INK if c == Y else 'white'); txt(ax, x, y - .75, d, 10)
        if i % 4 < 3: arr(ax, (x + 2.2, y + .6), (x + 3, y + .6), ms=11)
    note(ax, 'Si hay una crisis, el paso 2 manda sobre todo lo demás. ' + ESQ, -.02); save(fig, 'fig-pasos.png')
if want('fig-pericial'):
    table('fig-pericial.png', ['', 'Evaluación clínica', 'Evaluación pericial'], [('Para quién', 'para ella', 'para el juzgado'), ('Pregunta', '¿qué le pasa y\nqué necesita?', 'la que plantea\nel procedimiento'), ('Relación', 'de ayuda', 'de examen, con respeto'), ('Información', 'su relato y su evolución', 'varias fuentes contrastadas'), ('Resultado', 'plan de tratamiento', 'informe con sus límites'), ('Regla', 'no dictamina credibilidad', 'no la hace su terapeuta')], [3.6, 5.8, 5.8], [INK, G, P], w=9.2, rh=.62, fs=10.1, hfs=11)
# ---------- U12 ----------
if want('fig-instrumentos'):
    table('fig-instrumentos.png', ['Qué mide', 'Instrumento', 'Formato', 'A tener en cuenta'], [('Actos violentos', 'CTS2', 'autoinforme, 39 ítems\npor duplicado', 'cuenta actos, no miedo\nni contexto'), ('Maltrato', 'CAS, ISA', 'autoinforme,\n30 ítems cada uno', 'incluyen el maltrato\npsicológico'), ('Cribado', 'WAST corto', 'autoinforme breve', 'poca especificidad\nen España'), ('TEPT', 'PCL-5, EGS-R', 'autoinforme de 20 ítems;\nentrevista de 21', 'un corte no es\nun diagnóstico'), ('TEPT complejo', 'ITQ', 'autoinforme,\n12 ítems de síntomas', 'sigue la CIE-11'), ('Ánimo y ansiedad', 'PHQ-9, GAD-7,\nBDI-II', 'autoinforme,\n9, 7 y 21 ítems', 'preguntar siempre\npor el suicidio')], [3.9, 4.2, 5.2, 5.2], [INK, P, V, A], w=10.3, rh=.74, fs=9.5, hfs=10.6)
if want('fig-cribado'):
    fig, ax = canvas(8.8, 4, 17.6, 8)
    box(ax, 8.8, 7.1, 6.4, 1.1, '1.000 mujeres en consulta', INK, 11); box(ax, 4.4, 4.9, 5.8, 1.2, '100 sufren violencia', A, 11); box(ax, 13.2, 4.9, 5.8, 1.2, '900 no la sufren', P, 11); box(ax, 4.4, 2.6, 5.8, 1.2, '90 dan positivo', A, 11); box(ax, 13.2, 2.6, 5.8, 1.2, '225 dan positivo', P, 11)
    for a, b in [((7, 6.5), (5, 5.6)), ((10.6, 6.5), (12.6, 5.6)), ((4.4, 4.2), (4.4, 3.3)), ((13.2, 4.2), (13.2, 3.3))]: arr(ax, a, b, lw=2)
    txt(ax, 8.8, 1, 'De 315 positivos, 90 son ciertos: el 29 %', 12, INK, weight='bold'); note(ax, 'Cálculo ilustrativo con prevalencia del 10 %, sensibilidad del 90 % y especificidad del 75 %', -.03); save(fig, 'fig-cribado.png')
# ---------- U13 ----------
if want('fig-frases'):
    table('fig-frases.png', ['Mejor evitar', 'Mejor decir', 'Por qué'], [('«¿Por qué aguantas?»', '«¿Qué te ha ayudado\na llegar hasta aquí?»', 'no culpa y busca\nsus recursos'), ('«Tienes que denunciar ya»', '«¿Quieres que veamos\nqué opciones hay?»', 'decide ella,\ncon información'), ('«Algo haríais los dos»', '«Nada de lo que hiciste\njustifica que te agreda»', 'la responsabilidad es\nde quien agrede'), ('«Si vuelves con él,\nno puedo ayudarte»', '«Aquí puedes volver,\ndecidas lo que decidas»', 'mantiene la puerta\nabierta')], [5.2, 5.8, 4.8], [A, G, INK], w=9.6, rh=.78, fs=10, hfs=11)
if want('fig-fases'):
    fig, ax = canvas(10, 4, 20, 8)
    hoja(ax, .3, 2.7, 5.6, 4.6, 'Seguridad', 'protección, información,\ndormir, regularse,\napoyos', A); hoja(ax, 7.2, 2.7, 5.6, 4.6, 'Elaboración', 'trauma, culpa,\nduelo, sentido', V); hoja(ax, 14.1, 2.7, 5.6, 4.6, 'Reconexión', 'relaciones, trabajo,\nproyecto propio', G)
    for x in (5.95, 12.85): arr(ax, (x, 5.5), (x + 1.2, 5.5), lw=2.2); arr(ax, (x + 1.2, 4.3), (x, 4.3), lw=2.2)
    txt(ax, 10, 1.6, 'se avanza y se vuelve atrás según lo que pase fuera', 10.8, INK, weight='bold'); note(ax, 'Esquema propio a partir de Herman (1992). No es un orden rígido', -.01); save(fig, 'fig-fases.png')
# ---------- U14 ----------
if want('fig-nombrar'):
    table('fig-nombrar.png', ['Lo que cuenta', 'Pregunta que abre'], [('«Discutimos mucho, como todos»', '¿Qué pasa cuando no estás de acuerdo?'), ('«Tiene mucho carácter»', '¿Con quién más se pone así?'), ('«Me quiere, por eso se preocupa»', '¿Qué ocurre si un día no contestas?'), ('«Es culpa mía, lo pongo nervioso»', '¿Qué has dejado de hacer para que no se enfade?')], [7, 8.6], [P, G], w=9.2, rh=.58, fs=10.4, hfs=11.4)
if want('fig-culpa'):
    table('fig-culpa.png', ['Pensamiento de culpa', 'Cómo suena', 'Pregunta que ayuda'], [('Sesgo retrospectivo', '«tenía que haberlo\nvisto venir»', '¿qué sabías entonces\ny qué sabes ahora?'), ('Responsabilidad\nexagerada', '«yo lo provocaba»', '¿quién decidió agredir?'), ('Falta de justificación', '«no tenía motivos\npara quedarme»', '¿qué opciones reales\ntenías ese día?'), ('Ir contra los\npropios valores', '«una buena madre\nse habría ido»', '¿qué hiciste para\nproteger a tus hijos?')], [5, 5.2, 5.6], [INK, V, G], w=9.6, rh=.78, fs=10, hfs=10.8)
# ---------- U15 ----------
if want('fig-eficacia'):
    forest('fig-eficacia.png', [('Depresión', -.15, -.25, -.04, P), ('TEPT', -.15, -.29, -.01, V), ('Volver a sufrir violencia', -.02, -.09, .06, MUTE)], 'Diferencia media estandarizada e IC 95 % (a la izquierda de 0, mejor que el control)', '40 estudios en el metaanálisis (Micklitz et al., 2024). Mejoras pequeñas que no se mantienen a largo plazo', -.4, .42)
if want('fig-programas'):
    table('fig-programas.png', ['Programa', 'Para quién', 'Qué trabaja', 'Qué se sabe'], [('CTT-BW\n(Kubany, 2004)', 'mujeres con TEPT', 'culpa, recordatorios,\nasertividad', 'TEPT resuelto en el 87 %\nde quienes terminaron'), ('Procesamiento\ncognitivo (CPT)', 'mujeres con TEPT', 'pensamientos sobre\nlo ocurrido', 'al bajar los síntomas,\nmenos violencia después'), ('HOPE\n(Johnson, 2011, 2020)', 'casas de acogida', 'seguridad y poder\npersonal, en el presente', 'mejora, sin superar a otra\nterapia activa'), ('Grupo de 8 sesiones\n(Crespo y Arinero, 2010)', 'mujeres en España', 'con exposición o con\ncomunicación', 'mejora parecida en\nlos dos formatos')], [5, 3.8, 5, 5.4], [INK, P, V, G], w=10.6, rh=.8, fs=9.5, hfs=10.6)
# ---------- U16 ----------
if want('fig-empoderar'):
    table('fig-empoderar.png', ['Empoderar no es', 'Empoderar es'], [('decirle que sea fuerte', 'ampliar sus opciones reales'), ('decidir por su bien', 'apoyar las metas que ella elige'), ('dejarla sola «para que aprenda»', 'acompañar mientras lo necesite'), ('pedirle que lo resuelva todo', 'mover también al entorno y a los servicios')], [7, 8], [A, G], w=9, rh=.56, fs=10.6, hfs=11.6)
if want('fig-areas'):
    tarjetas('fig-areas.png', [('Dinero y empleo', 'cuenta propia\n\nformación y ayudas\n\nderechos laborales', Y), ('Casa', 'un lugar seguro\n\nestabilidad', P), ('Red', 'recuperar amistades\n\ngrupos y vecindad', V), ('Hijos', 'rutinas\n\nhablar de lo vivido\n\natención psicológica', G)], 'El orden lo marca ella. ' + ESQ, h=3.4, hh=5.6)
