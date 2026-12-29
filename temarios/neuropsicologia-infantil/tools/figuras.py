"""Figuras propias del temario de Neuropsicología Clínica Infantil. python tools/figuras.py [nombre…] → img/*"""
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

def ln(ax, xs, ys, c=INK, lw=1.4, ls='-', z=1): ax.plot(xs, ys, c=c, lw=lw, ls=ls, zorder=z, solid_capstyle='round')
def person(ax, x, y, c, s=1, face=None):
    ax.add_patch(Circle((x, y + .42 * s), .15 * s, fc=c, ec='none', zorder=3))
    ax.add_patch(FancyBboxPatch((x - .15 * s, y - .28 * s), .3 * s, .5 * s, boxstyle=f'round,pad=0.02,rounding_size={.1 * s}', fc=c, ec='none', zorder=3))
    if face: ax.add_patch(FancyArrowPatch((x + face[0] * .24 * s, y + .42 * s + face[1] * .1), (x + face[0] * .48 * s, y + .42 * s + face[1] * .3), arrowstyle='-|>', mutation_scale=8, color=c, lw=1.4, zorder=3))
def panel(ax, x, y, w, h, c=SOFT): ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle='round,pad=0.02,rounding_size=.12', fc=c, ec='none', zorder=0))

GR = '#D9DEE2'
def foot(ax, x, y, t='Esquema ilustrativo, no datos'): txt(ax, x, y, t, 7.2, MUTE, ha='left')
def hbars(name, labs, vals, cols, xmax, w=7, h=2.4, lab=None, xlabel='', fs=9):
    fig, ax = plt.subplots(figsize=(w, h)); y = range(len(vals))[::-1]
    ax.barh(list(y), vals, color=cols, height=.62); ax.set_yticks(list(y)); ax.set_yticklabels(labs, fontsize=fs, color=INK)
    for yy, v in zip(y, vals): ax.text(v + xmax * .012, yy, pct(v), va='center', fontsize=fs + .5, weight='bold', color=INK)
    ax.set_xlim(0, xmax); ax.set_xlabel(xlabel, fontsize=8.6); clean(ax); ax.tick_params(axis='y', length=0); save(fig, name)

B = 'bold'
def two(name, tl, tr, L, R, cl, cr, ft=None, w=8, h=3.6):
    fig, ax = canvas(w, h, 18, 8.4)
    for x, t, it, c in ((4.4, tl, L, cl), (13.6, tr, R, cr)):
        panel(ax, x - 4.2, .7, 8.4, 7.4); box(ax, x, 7.4, 7.9, 1, t, c, 10)
        for i, s in enumerate(it): txt(ax, x - 3.8, 5.95 - i * 1.45, s, 8.8, ha='left')
    if ft: foot(ax, .3, .15, ft)
    save(fig, name)
def bars(ax, labs, vals, cols, top, un=' %', fs=9):
    ax.bar(range(len(vals)), vals, color=cols, width=.58); ax.set_xticks(range(len(vals))); ax.set_xticklabels(labs, color=INK, fontsize=fs)
    for i, v in enumerate(vals): ax.text(i, v + top * .02, dec(v, 1).replace(',0', '') + un, ha='center', weight=B, color=INK, fontsize=10)
    ax.set_ylim(0, top); ax.set_yticks([]); clean(ax); ax.spines['left'].set_visible(False)

if want('nino-no-adulto'):
    two('nino-no-adulto.png', 'Cerebro adulto: se pierde', 'Cerebro infantil: se construye', ['La función ya existía', 'Se compara con «antes»', 'El efecto se nota pronto', 'Se busca recuperar'],
        ['La función puede no haber aparecido', 'Se compara con lo esperable a su edad', 'El efecto puede tardar años en verse', 'Se busca recuperar y también construir'], P, A, 'Esquema: son tendencias, no reglas sin excepción')
if want('cinco-preguntas'):
    fig, ax = canvas(8, 4.7, 16, 9.6)
    q = [('1', '¿Qué se espera\na su edad?', P), ('2', '¿Qué no llega, qué se\nperdió y qué está bien?', G), ('3', '¿Cuándo\nocurrió?', Y), ('4', '¿Qué lo\nexplica?', V), ('5', '¿Qué necesita en casa\ny en la escuela?', A)]
    pts = [(8, 8.3), (13.2, 5.7), (11.4, 1.5), (4.6, 1.5), (2.8, 5.7)]
    for i, ((n, t, c), (x, y)) in enumerate(zip(q, pts)): box(ax, x, y, 4.9, 1.75, f'{n}. {t}', c, 9)
    for a, b in (((10.6, 7.9), (12.3, 6.8)), ((12.9, 4.7), (12.2, 2.6)), ((8.8, 1.5), (7.2, 1.5)), ((3.9, 2.6), (3.2, 4.7)), ((3.7, 6.8), (5.4, 7.9))): arr(ax, a, b, MUTE)
    txt(ax, 8, 4.7, 'El niño, su familia\ny su escuela', 11, INK, weight=B); save(fig, 'cinco-preguntas.png')
if want('fases-neurodesarrollo'):
    fig, ax = plt.subplots(figsize=(8, 3.5)); x = lambda m: m if m <= 9 else 9 + (m - 9)
    F = [('Neurulación', .7, 1, '3.ª–4.ª semana', A), ('Prosencéfalo', 1, 2, '2.º mes', Y), ('Proliferación', 1, 4, '2.º–4.º mes', G), ('Migración', 2, 5, '3.º–5.º mes', T), ('Organización y sinapsis', 4, 13, 'desde el 5.º mes, y años después', P), ('Mielinización', 6, 13, 'del final de la gestación a la vida adulta', V)]
    for i, (n, a, b, t, c) in enumerate(F):
        y = 5 - i; ax.barh(y, b - a, left=a, color=c, height=.6)
        if b - a > 6: ax.text((a + b) / 2, y, t, ha='center', va='center', color='white', fontsize=8.4, weight=B)
        else: ax.text(b + .15, y, t, va='center', fontsize=8.6, color=INK)
        if b > 12: ax.add_patch(FancyArrowPatch((12.9, y), (13.7, y), arrowstyle='-|>', mutation_scale=16, color=c, lw=3))
    ax.axvline(9, c=INK, lw=1.3, ls='--'); ax.text(9.05, 5.75, 'nacimiento', fontsize=8.6, color=INK, ha='left'); ax.set_yticks(range(6)); ax.set_yticklabels([f[0] for f in F][::-1], color=INK, fontsize=9.4)
    ax.set_xticks([1, 3, 5, 7, 9, 11.3]); ax.set_xticklabels(['1', '3', '5', '7', '9', 'años después'], color=INK); ax.set_xlabel('Meses de gestación'); ax.set_xlim(0, 13.9); ax.set_ylim(-.6, 6.1); clean(ax); ax.tick_params(axis='y', length=0); note(ax, 'Tiempos aproximados; después del nacimiento, sin escala', -.27); save(fig, 'fases-neurodesarrollo.png')
if want('poda-por-regiones'):
    fig, ax = plt.subplots(figsize=(7.4, 3.6)); from scipy.interpolate import PchipInterpolator as I; x = np.linspace(0, 30, 300)
    ax.plot(x, I([0, .3, 1, 5, 12, 20, 30], [.5, 1, .97, .78, .6, .6, .6])(x), c=P, lw=2.6); ax.plot(x, I([0, 1.3, 3, 7, 15, 25, 30], [.35, .98, 1, .9, .7, .58, .57])(x), c=A, lw=2.6)
    for xx, t, c, y in ((12, 'corteza auditiva:\ntermina hacia los 12 años', P, .42), (15.5, 'prefrontal: continúa hasta la adolescencia\ny, para las espinas, la tercera década', A, .89)): ax.text(xx, y, t, color=c, fontsize=9, weight=B, ha='center' if c == P else 'left')
    ax.set_yticks([]); ax.set_ylabel('Densidad de sinapsis'); ax.set_xlabel('Edad en años'); ax.set_ylim(.25, 1.1); ax.set_xlim(0, 30); clean(ax); note(ax, 'Curvas esquemáticas; los hitos proceden de Huttenlocher y Dabholkar (1997) y Petanjek et al. (2011)', -.25); save(fig, 'poda-por-regiones.png')
if want('ejecutivas-edad'):
    fig, ax = plt.subplots(figsize=(7.2, 3.3)); x = np.linspace(8, 35, 200); ax.axvspan(10, 15, color=G, alpha=.25, lw=0); ax.axvspan(18, 20, color=Y, alpha=.35, lw=0); ax.plot(x, 1 - .75 * np.exp(-(x - 8) / 3.7), c=P, lw=3)
    ax.text(12.5, .08, 'cambio\nrápido', ha='center', fontsize=9, weight=B, color='#2F6E48'); ax.text(20.3, .5, 'nivel adulto\nhacia los 18–20', fontsize=9, weight=B, color='#8A6212'); ax.set_ylim(0, 1.1); ax.set_xlim(8, 35); ax.set_yticks([]); ax.set_xticks([8, 10, 15, 18, 20, 25, 30, 35]); ax.set_xlabel('Edad en años'); ax.set_ylabel('Rendimiento ejecutivo'); clean(ax); note(ax, 'Curva esquemática; franjas de edad de Tervo-Clemmens et al. (2023)', -.27); save(fig, 'ejecutivas-edad.png')
if want('critico-sensible'):
    fig, axs = plt.subplots(1, 2, figsize=(7.8, 2.9), sharey=True); x = np.linspace(0, 10, 400)
    for ax, y, t, c in zip(axs, ((1 / (1 + np.exp(-9 * (x - 2)))) * (1 / (1 + np.exp(9 * (x - 5)))), (1 / (1 + np.exp(-3 * (x - 1.6)))) * (.22 + .78 / (1 + np.exp(.95 * (x - 5.6))))), ('Período crítico:\nse cierra casi del todo', 'Período sensible:\nse cierra poco a poco'), (A, G)):
        ax.fill_between(x, y, color=c, alpha=.3); ax.plot(x, y, c=c, lw=2.4); ax.set_title(t, weight=B); ax.set_yticks([]); ax.set_xticks([]); ax.set_xlabel('Edad'); ax.set_ylim(0, 1.1); clean(ax)
    axs[0].set_ylabel('Efecto de la experiencia'); note(axs[0], y=-.3); save(fig, 'critico-sensible.png')
if want('adoptados-rumanos'):
    fig, ax = plt.subplots(figsize=(7.4, 3.3)); x = [0, 1, 2, 3]
    for y, c, t, dy in (([.85, .7, .5, .17], G, 'Deterioro cognitivo: remite', -.01), ([.68, .67, .68, .67], A, 'Autismo, desinhibición e\ninatención: persisten', .02), ([.2, .24, .33, .9], V, 'Problemas emocionales:\naumentan', 0)):
        ax.plot(x, y, c=c, lw=2.8, marker='o'); ax.text(3.1, y[-1] + dy, t, color=c, va='center', fontsize=9, weight=B)
    ax.set_xticks(x); ax.set_xticklabels(['6 años', '11 años', '15 años', 'jóvenes\n22–25 años'], color=INK); ax.set_xlim(-.1, 4.6); ax.set_ylim(0, 1.05); ax.set_yticks([]); ax.set_ylabel('Dificultad frente a controles'); clean(ax); note(ax, 'Trayectorias esquemáticas del grupo con más de 6 meses de institución, según Sonuga-Barke et al. (2017)', -.32); save(fig, 'adoptados-rumanos.png')
if want('kennard-hebb'):
    fig, ax = canvas(8.2, 4, 18, 9); xs = np.linspace(1, 17, 200)
    for i in range(199): ax.plot(xs[i:i + 2], [7.6, 7.6], lw=13, c=matplotlib.colors.LinearSegmentedColormap.from_list('a', [A, '#EDE3D5', G])(i / 199), solid_capstyle='butt')
    txt(ax, 1, 8.6, 'Vulnerabilidad temprana (Hebb)', 10, A, ha='left', weight=B); txt(ax, 17, 8.6, 'Plasticidad temprana (Kennard)', 10, '#2F6E48', ha='right', weight=B)
    for i, (a, m, b) in enumerate((('grande, difusa', 'Lesión', 'pequeña, localizada'), ('con epilepsia activa', 'Crisis', 'sin crisis'), ('antes de los 2 años', 'Edad', 'más tarde, según la función'), ('mucho estrés, pocos apoyos', 'Familia', 'apoyo estable'), ('tardía o ausente', 'Intervención', 'precoz y sostenida'))):
        y = 6 - i * 1.18; box(ax, 9, y, 3.4, .85, m, P, 9.4); txt(ax, 6.8, y, a, 8.8, ha='right'); txt(ax, 11.2, y, b, 8.8, ha='left')
    foot(ax, .6, .15, 'Esquema de factores que pesan en el pronóstico; no es una escala de medida'); save(fig, 'kennard-hebb.png')
if want('ictus-dos-estudios'):
    fig, ax = canvas(8, 3.1, 18, 7)
    for y, n, c1, c2, t in ((5, 'Allman y Scott (2013)\n44 niños', G, '#2F6E48', 'la franja que mejor resultado tuvo'), (2.3, 'Abgottspon et al. (2022)\n52 pacientes', A, A, 'la franja más vulnerable')):
        txt(ax, 2.7, y, n, 8.8); ax.add_patch(Rectangle((5.7, y - .55), 11.9, 1.1, fc=GR)); ax.add_patch(Rectangle((6.6, y - .55), 4.6, 1.1, fc=c1)); txt(ax, 8.9, y, '1–6 años', 9.6, 'white', weight=B); txt(ax, 11.5, y, t, 8.6, ha='left')
    txt(ax, 6.15, 6.3, 'antes', 8, MUTE); txt(ax, 14.4, 6.3, 'después', 8, MUTE); foot(ax, .3, .4, 'Esquema: el ancho de las franjas no está a escala'); save(fig, 'ictus-dos-estudios.png')
if want('hitos-rangos'):
    fig, ax = plt.subplots(figsize=(7.8, 3.5)); H = [('Se sienta sin apoyo', 3.8, 9.2), ('De pie con ayuda', 4.8, 11.4), ('Gatea', 5.2, 13.5), ('Camina con ayuda', 5.9, 13.7), ('De pie sin ayuda', 6.9, 16.9), ('Camina solo', 8.2, 17.6)]
    for i, (n, a, b) in enumerate(H):
        y = 5 - i; ax.barh(y, b - a, left=a, color=[P, T, G, Y, V, A][i], height=.58); ax.text(a - .15, y, dec(a, 1), ha='right', va='center', fontsize=8.6); ax.text(b + .15, y, dec(b, 1), va='center', fontsize=8.6)
    ax.set_yticks(range(6)); ax.set_yticklabels([h[0] for h in H][::-1], color=INK, fontsize=9.4); ax.set_xticks(range(0, 21, 3)); ax.set_xlim(0, 20); ax.set_xlabel('Edad en meses'); clean(ax); ax.tick_params(axis='y', length=0); note(ax, 'Percentiles 1 a 99 de los estándares de la OMS (2006)', -.27); save(fig, 'hitos-rangos.png')
if want('tests-por-edad'):
    fig, ax = plt.subplots(figsize=(8, 3.9)); H = [('Bayley-III', 1 / 12, 3.5, '1–42 meses', P), ('WPPSI-IV', 2.5, 7.58, '2;6–7;7', P), ('WISC-V', 6, 16.92, '6;0–16;11', P), ('CUMANIN-2', 3, 6.92, '3;0–6;11', G), ('CUMANES', 7, 12, '7–11', G), ('NEPSY-II', 3, 16.92, '3;0–16;11', G), ('ENFEN', 6, 13, '6–12', A), ('BRIEF-2', 5, 19, '5–18', A)]
    for i, (n, a, b, t, c) in enumerate(H): y = 7 - i; ax.barh(y, b - a, left=a, color=c, height=.62); ax.text((a + b) / 2, y, t, ha='center', va='center', color='white', fontsize=8.4, weight=B)
    ax.set_yticks(range(8)); ax.set_yticklabels([h[0] for h in H][::-1], color=INK, fontsize=9.6); ax.set_xticks(range(0, 20, 2)); ax.set_xlim(0, 19.3); ax.set_xlabel('Edad en años'); clean(ax); ax.tick_params(axis='y', length=0)
    for i, (t, c) in enumerate((('desarrollo e inteligencia', P), ('batería neuropsicológica', G), ('funciones ejecutivas', A))): ax.text(13.6, 7.25 - i * .62, t, color=c, fontsize=8.6, weight=B)
    save(fig, 'tests-por-edad.png')
if want('test-y-vida'):
    fig, ax = canvas(8, 3.3, 18, 7.4); box(ax, 4, 5.2, 6.6, 2.6, 'Test\n¿Qué puede hacer\nen condiciones óptimas?', P, 9.8); box(ax, 14, 5.2, 6.6, 2.6, 'Cuestionario\n¿Qué consigue hacer\nen casa y en clase?', A, 9.8); ax.add_patch(FancyArrowPatch((7.5, 5.2), (10.5, 5.2), arrowstyle='<|-|>', mutation_scale=13, color=INK, lw=1.4)); txt(ax, 9, 6.1, 'r = 0,19', 11, INK, weight=B)
    txt(ax, 9, 2.6, 'Se relacionan poco porque miden cosas distintas. Hacen falta los dos.', 10, INK, weight=B); foot(ax, 2.2, 1.3, 'Correlación mediana en 20 estudios (Toplak et al., 2013)'); save(fig, 'test-y-vida.png')
if want('edad-corregida'):
    fig, ax = canvas(8.2, 3, 20, 7); X = lambda s: 1.2 + s * .19
    ln(ax, [X(0), X(92)], [3.4, 3.4], MUTE, 2)
    for s, t, c, up in ((0, 'inicio de la\ngestación', MUTE, 1), (27, 'nace Leo\n27 semanas', A, 1), (40, 'fecha prevista\n40 semanas', P, 1), (79, 'su primer\ncumpleaños', A, 1)): ax.add_patch(Circle((X(s), 3.4), .2, fc=c, ec='white', zorder=4)); txt(ax, X(s), 4.6, t, 8.8, c if c != MUTE else INK, weight=B)
    for a, b, y, t, c in ((27, 79, 2.2, 'edad cronológica: 12 meses', A), (40, 79, 1, 'edad corregida: unos 9 meses', P)): ax.add_patch(FancyArrowPatch((X(a), y), (X(b), y), arrowstyle='<|-|>', mutation_scale=11, color=c, lw=1.8, shrinkA=0, shrinkB=0)); txt(ax, X((a + b) / 2), y + .42, t, 9.4, c, weight=B)
    save(fig, 'edad-corregida.png')
if want('directa-tipica'):
    fig, (a, b) = plt.subplots(1, 2, figsize=(7.6, 2.9)); x = [7, 9, 11]
    a.plot(x, [20, 25, 29], c=P, lw=2.6, marker='o', label='Esta niña'); a.plot(x, [22, 32, 42], c=MUTE, lw=2, ls='--', marker='o', label='Media de su edad'); a.set_title('Puntuación directa: sube', weight=B); a.legend(frameon=False, fontsize=8.4); a.set_ylim(10, 50)
    b.plot(x, [96, 87, 79], c=A, lw=2.6, marker='o'); b.axhline(100, c=MUTE, ls='--'); b.set_ylim(70, 108); b.set_title('Puntuación típica: baja', weight=B)
    for ax in (a, b): ax.set_xticks(x); ax.set_xlabel('Edad en años'); clean(ax)
    note(a, 'Datos inventados', -.32); save(fig, 'directa-tipica.png')
if want('puntuaciones-bajas-ninos'): hbars('puntuaciones-bajas-ninos.png', ['Al menos una por debajo\ndel percentil 16', 'Al menos una en el\npercentil 5 o menos'], [38, 15], [P, A], 50, h=1.9, xlabel='Porcentaje de 408 niños y adolescentes sanos')
if want('imagen-tecnicas-nino'):
    table('imagen-tecnicas-nino.png', ['Técnica', 'Cuándo', 'Para qué', 'Límite'], [('Ecografía', 'Fontanela abierta', 'Hemorragia en el prematuro', 'Solo mientras hay ventana'), ('TC', 'Urgencia', 'Fractura, sangrado', 'Radiación'), ('Resonancia', 'Cualquier edad', 'Malformación, tumor, epilepsia', 'Hay que estar quieto'), ('EEG', 'Cualquier edad', 'Crisis, sueño', 'Poco detalle espacial'), ('fMRI', 'Mejor desde escolar', 'Mapa antes de operar', 'Movimiento'), ('fNIRS', 'Bebé despierto', 'Investigación', 'Solo corteza superficial')], [3, 4, 6, 5.2], [P, G, V, A], w=8.4, rh=.44, fs=8.6, hfs=9.6)
if want('epipage-gravedad'):
    fig, ax = plt.subplots(figsize=(7.4, 3.3)); g = np.arange(3); m = [28, 19, 12]; l = [38.5, 36, 34]
    ax.bar(g - .2, m, .38, color=A, label='Moderada o grave'); ax.bar(g + .2, l, .38, color=Y, label='Leve')
    for i in range(3): ax.text(i - .2, m[i] + .8, pct(m[i]), ha='center', weight=B, fontsize=9.6); ax.text(i + .2, l[i] + .8, pct(l[i]), ha='center', weight=B, fontsize=9.6)
    ax.set_xticks(g); ax.set_xticklabels(['24–26 semanas', '27–31 semanas', '32–34 semanas'], color=INK); ax.set_yticks([]); ax.set_ylim(0, 50); ax.legend(frameon=False, ncol=2, loc='upper right', fontsize=9); clean(ax); ax.spines['left'].set_visible(False); ax.set_xlabel('Semanas de gestación al nacer'); save(fig, 'epipage-gravedad.png')
if want('hipotermia-contexto'):
    fig, (a, b) = plt.subplots(1, 2, figsize=(7.8, 3), gridspec_kw=dict(width_ratios=[1, 1.15])); a.axis('off'); a.set_xlim(0, 10); a.set_ylim(0, 8); box(a, 5, 4.6, 9.4, 4.6, 'RR 0,75\n25 % menos de riesgo\nde muerte o discapacidad', G, 11); a.set_title('Cochrane: 11 ensayos', weight=B)
    bars(b, ['Muerte o\ndiscapacidad:\ncon frío', 'sin frío', 'Muerte:\ncon frío', 'sin frío'], [50, 47, 42, 31], [A, GR, A, GR], 62, fs=8.4); b.set_title('HELIX: India, Sri Lanka y Bangladés', weight=B); save(fig, 'hipotermia-contexto.png')
if want('gmfcs'):
    fig, ax = canvas(8.4, 2.7, 20, 6.2)
    for i, (t, c) in enumerate((('Camina\nsin límites', G), ('Camina con\nlimitaciones', T), ('Camina con\nandador o bastones', Y), ('Se mueve con\nayuda; silla a motor', A), ('Silla empujada\npor otra persona', V))): x = 2 + i * 4; panel(ax, x - 1.85, .3, 3.7, 5.6); ax.add_patch(Circle((x, 4.3), 1, fc=c, ec='none')); txt(ax, x, 4.3, ['I', 'II', 'III', 'IV', 'V'][i], 15, 'white', weight=B); txt(ax, x, 1.9, t, 8.6)
    save(fig, 'gmfcs.png')
if want('valproato-ci'):
    fig, ax = plt.subplots(figsize=(6.6, 2.9)); v = [97, 105, 108, 108]; ax.bar(range(4), v, color=[A, P, P, P], width=.55); ax.set_ylim(85, 113); ax.set_xticks(range(4)); ax.set_xticklabels(['Valproato', 'Carbamazepina', 'Lamotrigina', 'Fenitoína'], color=INK)
    for i, q in enumerate(v): ax.text(i, q + .6, q, ha='center', weight=B)
    ax.axhline(100, c=MUTE, ls='--', lw=1); ax.set_ylabel('CI medio a los 6 años'); clean(ax); note(ax, 'El eje empieza en 85, no en 0: las diferencias parecen mayores de lo que son', -.24); save(fig, 'valproato-ci.png')
if want('talon-21'):
    fig, ax = canvas(8.6, 4.3, 20, 10); panel(ax, .2, .2, 11.2, 9.5); panel(ax, 11.8, .2, 8, 9.5); box(ax, 5.8, 9, 10.6, .95, '12 que ya estaban', P, 10.4); box(ax, 15.8, 9, 7.4, .95, '9 nuevas en 2026', A, 10.4)
    o = ['Hipotiroidismo congénito', 'Fenilcetonuria', 'Fibrosis quística', 'MCADD', 'LCHADD', 'Acidemia glutárica I', 'Anemia falciforme', 'Jarabe de arce', 'Déficit de biotinidasa', 'Hiperplasia suprarrenal', 'Homocistinuria', 'Tirosinemia I']
    for i, t in enumerate(o): txt(ax, .6 + (i // 6) * 5.5, 7.6 - (i % 6) * 1.25, t, 8.8, ha='left')
    for i, t in enumerate(['Acidemias metilmalónicas', 'Acidemia propiónica', 'Acidemia isovalérica', 'Déficit de carnitina', 'VLCADD', 'Aciduria 3-OH-3-metilglutárica', 'Inmunodeficiencia grave', 'Atrofia muscular espinal', 'Adrenoleucodistrofia']): txt(ax, 12.2, 7.75 - i * .88, t, 8.8, ha='left')
    save(fig, 'talon-21.png')
if want('perfiles-sindromes'):
    S = ['Down', 'X frágil', 'Williams', '22q11.2', 'Turner', 'Klinefelter', 'NF1']; C = ['Verbal', 'Visoespacial', 'Atención y\nejecutivas', 'Cálculo', 'Facilidad\nsocial']
    M = [[0, 2, 0, 0, 2], [2, 1, 0, 0, 0], [2, 0, 0, 0, 1], [1, 0, 0, 0, 0], [2, 0, 0, 0, 1], [0, 2, 0, -1, 1], [0, 0, 0, -1, -1]]
    fig, ax = canvas(7.8, 3.9, 13.4, 8.7)
    for j, c in enumerate(C): txt(ax, 3.7 + j * 2.1, 8.1, c, 9, weight=B)
    for i, s in enumerate(S):
        txt(ax, 2.3, 6.9 - i * .92, s, 9.6, ha='right', weight=B)
        for j, m in enumerate(M[i]): ax.add_patch(FancyBboxPatch((2.75 + j * 2.1, 6.55 - i * .92), 1.9, .7, boxstyle='round,pad=0,rounding_size=.1', fc={0: A, 1: '#EBD9A8', 2: G, -1: '#EEF0F2'}[m], ec='none'))
    for x, t, c in ((2.8, 'más débil', A), (5.2, 'intermedio o mixto', '#EBD9A8'), (8.7, 'más fuerte', G), (11, 'variable', '#DDE1E4')): ax.add_patch(Rectangle((x, .22), .35, .35, fc=c)); txt(ax, x + .5, .4, t, 8.4, ha='left')
    save(fig, 'perfiles-sindromes.png')
if want('impronta-15q'):
    fig, ax = canvas(8, 3.7, 18, 8.4)
    for x, t, mat, pat, r, c in ((4.5, 'Angelman', 0, 1, 'Falta la función de la copia\nde mamá (UBE3A)', P), (13.5, 'Prader-Willi', 1, 0, 'Falta la función de la copia\nde papá', A)):
        panel(ax, x - 4.2, .3, 8.4, 7.9); box(ax, x, 7.4, 7.8, .95, t, c, 11)
        for dx, on, l in ((-1.5, mat, 'materno'), (1.5, pat, 'paterno')):
            ax.add_patch(FancyBboxPatch((x + dx - .28, 2.9), .56, 3.4, boxstyle='round,pad=0,rounding_size=.27', fc='#C9D3DA', ec='none')); ax.add_patch(Rectangle((x + dx - .28, 4.3), .56, .75, fc=G if on else 'white', ec=G if on else A, lw=1.8, ls='-' if on else '--')); txt(ax, x + dx, 2.45, l, 8.8)
        txt(ax, x, 1.2, r, 9.2, c, weight=B)
    save(fig, 'impronta-15q.png')
if want('aula-treinta'):
    fig, ax = canvas(7.4, 3.1, 15.6, 6.6)
    for i in range(30): person(ax, .9 + (i % 10) * 1.5, 5.3 - (i // 10) * 1.75, A if i in (7, 21) else '#B9C6CF', 1.35)
    txt(ax, 7.7, .6, 'En un aula de 30, unos 2 niños tienen un trastorno del lenguaje', 10, INK, weight=B); save(fig, 'aula-treinta.png')
if want('tdah-solapamiento'):
    fig, ax = plt.subplots(figsize=(7, 2.9)); x = np.linspace(-4, 4, 300); f = lambda m: np.exp(-(x - m) ** 2 / 2)
    ax.fill_between(x, f(0), color=P, alpha=.35); ax.fill_between(x, f(-.5), color=A, alpha=.35); ax.plot(x, f(0), c=P, lw=2); ax.plot(x, f(-.5), c=A, lw=2); ax.text(1.35, .75, 'sin TDAH', color=P, weight=B); ax.text(-2.9, .75, 'con TDAH', color=A, weight=B); ax.set_yticks([]); ax.set_xticks([]); ax.set_xlabel('Peor   ←   rendimiento ejecutivo   →   Mejor'); ax.set_ylim(0, 1.1); clean(ax); note(ax, 'Curvas calculadas para una diferencia de 0,5 desviaciones estándar', -.24); save(fig, 'tdah-solapamiento.png')
if want('tics-curso'):
    fig, ax = plt.subplots(figsize=(7, 2.9)); from scipy.interpolate import PchipInterpolator as I; x = np.linspace(3, 20, 200); y = I([3, 5, 8, 11, 14, 17, 20], [0, .25, .65, 1, .62, .35, .27])(x); ax.fill_between(x, y, color=V, alpha=.2); ax.plot(x, y, c=V, lw=2.8); ax.text(5, .4, 'inicio\n4–6 años', ha='center', fontsize=9, weight=B); ax.text(11, 1.05, 'peor momento: 10–12 años', ha='center', fontsize=9, weight=B); ax.text(17.2, .47, 'mejora frecuente', ha='center', fontsize=9, weight=B); ax.set_ylim(0, 1.2); ax.set_yticks([]); ax.set_ylabel('Intensidad de los tics'); ax.set_xlabel('Edad en años'); ax.set_xlim(3, 20); clean(ax); note(ax, 'Curva esquemática; edades de Bloch y Leckman (2009)', -.28); save(fig, 'tics-curso.png')
if want('cbit'): hbars('cbit.png', ['Terapia conductual', 'Apoyo y educación'], [52.5, 18.5], [G, GR], 65, h=1.7, xlabel='Mejoran mucho o muchísimo (126 niños y adolescentes)')
if want('falsa-creencia'): hbars('falsa-creencia.png', ['Niños autistas (20)', 'Niños con síndrome de Down (14)', 'Niños con desarrollo típico (27)'], [20, 86, 85], [A, P, G], 105, h=2.2, xlabel='Porcentaje que supera la pregunta de creencia')
if want('red-lectora'):
    fig, ax = canvas(8.4, 3.3, 20, 7.4)
    for x, t, z, c in ((3.2, 'Reconocer la palabra', 'Occipitotemporal\nizquierda', P), (10, 'Unir letra y sonido', 'Temporoparietal\nizquierda', G), (16.8, 'Articular y analizar\nlos sonidos', 'Frontal inferior\nizquierda', A)): panel(ax, x - 3, 1.2, 6, 5.9); box(ax, x, 5.7, 5.5, 1.7, t, c, 10); txt(ax, x, 2.9, z, 9.6)
    for x in (6.6, 13.4): ax.add_patch(FancyArrowPatch((x - .45, 4.1), (x + .45, 4.1), arrowstyle='<|-|>', mutation_scale=11, color=INK))
    foot(ax, .3, .5, 'Esquema: las tres zonas trabajan a la vez, no en fila'); save(fig, 'red-lectora.png')
if want('vuelta-a-clase'):
    fig, ax = canvas(8.6, 3.9, 20, 9.4)
    for i, (t, c) in enumerate((('24–48 horas\nReposo relativo,\nmenos pantallas', V), ('Actividad ligera\nPaseos, tareas\ncortas', P), ('Clase con pausas\nMenos horas\ny deberes', T), ('Clase completa\nSin apoyos\nespeciales', G), ('Deporte\nAl final y con\npermiso médico', A))): x = .3 + i * 3.92; h = 2.4 + i * 1.35; ax.add_patch(FancyBboxPatch((x, .7), 3.75, h, boxstyle='round,pad=0,rounding_size=.15', fc=c, ec='none')); txt(ax, x + 1.87, .7 + h - 1.1, t, 8.8, 'white', weight=B)
    foot(ax, .3, .15, 'Si los síntomas empeoran claramente, se vuelve un paso atrás'); save(fig, 'vuelta-a-clase.png')
if want('leucemia-dos-comparaciones'):
    fig, ax = canvas(8, 2.7, 18, 6.2)
    for x, t, n, r, c in ((4.5, 'Frente a la norma', '100,8', 'CI medio: «está bien»', G), (13.5, 'Frente a niños sanos', '−7,8', 'puntos: «ha perdido»', A)): panel(ax, x - 4.2, .2, 8.4, 5.8); box(ax, x, 5.2, 7.8, .95, t, c, 10.4); txt(ax, x, 3.1, n, 25, c, weight=B); txt(ax, x, 1.2, r, 9.8)
    save(fig, 'leucemia-dos-comparaciones.png')
if want('cirugia-epilepsia'): hbars('cirugia-epilepsia.png', ['Cirugía y medicación', 'Solo medicación'], [77, 7], [G, GR], 92, h=1.7, xlabel='Niños sin crisis al cabo de un año')
if want('demandas-escolares'):
    fig, ax = canvas(8.4, 3.7, 20, 9)
    for i, (t, s, c) in enumerate((('Infantil', 'Hablar, jugar,\nconvivir', G), ('3.º de primaria', 'Leer para\naprender', P), ('1.º de ESO', 'Organizarse con\nmuchos profesores', V), ('Bachillerato o FP', 'Autonomía y\nplanes propios', A))): x = .3 + i * 4.9; h = 3.2 + i * 1.6; ax.add_patch(FancyBboxPatch((x, .5), 4.7, h, boxstyle='round,pad=0,rounding_size=.15', fc=c, ec='none')); txt(ax, x + 2.35, .5 + h - .75, t, 10.4, 'white', weight=B); txt(ax, x + 2.35, .5 + h - 2, s, 9, 'white')
    foot(ax, .3, .1); save(fig, 'demandas-escolares.png')
