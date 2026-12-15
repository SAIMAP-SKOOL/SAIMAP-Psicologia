"""Figuras propias del temario de Psicofarmacología. python3 tools/figuras.py -> img/*"""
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
from matplotlib.patches import Ellipse, Wedge, Polygon


def es(v, d=0): return f'{v:.{d}f}'.replace('.', ',')
def t(ax, x, y, s, c=INK, fs=9, w='normal', ha='center', va='center', **k):
    ax.text(x, y, s, color=c, fontsize=fs, weight=w, ha=ha, va=va, linespacing=1.25, **k)
def aviso(ax, x=0.1, y=0.12): t(ax, x, y, 'Esquema ilustrativo, no datos', MUTE, 7.4, ha='left')
def barras(ax, labs, vals, cols, d=0, suf=' %', top=None, w=.6):
    b = ax.bar(range(len(vals)), vals, color=cols, width=w)
    ax.set_xticks(range(len(vals))); ax.set_xticklabels(labs, color=INK)
    m = top or max(vals) * 1.18; ax.set_ylim(0, m)
    for i, v in enumerate(vals): t(ax, i, v + m * .03, es(v, d) + suf, INK, 10.5, 'bold')
    clean(ax)


if want('adherencia'):
    fig, ax = plt.subplots(figsize=(5.6, 3.3))
    barras(ax, ['Esquizofrenia', 'Depresión', 'Trastorno\nbipolar', 'Conjunto'], [56, 50, 44, 49], [A, P, G, MUTE], top=70)
    ax.set_ylabel('No toman la medicación\nsegún lo pautado (%)'); save(fig, 'adherencia.png')

if want('linea-tiempo-psicofarmacos'):
    fig, ax = canvas(9.4, 4.5, 20, 9.4)
    ev = [(1.0, '1869', 'Hidrato\nde cloral', MUTE), (2.6, '1903', 'Barbital', MUTE), (4.2, '1949', 'Litio\n(Cade)', G), (5.8, '1952', 'Clorpromazina\n(Delay y Deniker)', A),
          (7.4, '1957', 'Iproniazida\n(Kline)', P), (9.0, '1958', 'Imipramina\n(Kuhn)', P), (10.6, '1958', 'Haloperidol\n(Janssen)', A), (12.2, '1960', 'Clordiazepóxido\n(Sternbach)', V),
          (13.8, '1987', 'Fluoxetina', P), (15.4, '1990', 'Clozapina\n(EE. UU.)', A), (17.2, '2019', 'Esketamina\n(UE)', P), (18.9, '2024', 'Xanomelina-\ntrospio (EE. UU.)', A)]
    ax.add_patch(Rectangle((3.5, .9), 9.6, 7.2), ) if False else ax.add_patch(FancyBboxPatch((3.5, 1.0), 9.5, 7.0, boxstyle='round,pad=0.02,rounding_size=.3', fc=SOFT, ec='none'))
    t(ax, 8.2, 8.45, 'La década prodigiosa', INK, 11, 'bold')
    ax.plot([.2, 19.8], [4.5, 4.5], color=INK, lw=2.2, zorder=2)
    for i, (x, y, s, c) in enumerate(ev):
        up = i % 2 == 0; yy = 6.3 if up else 2.7
        ax.plot([x, x], [4.5, yy - .5 if up else yy + .5], color=c, lw=1.2, zorder=2); ax.add_patch(Circle((x, 4.5), .2, fc=c, ec='white', lw=1.2, zorder=3))
        t(ax, x, yy if up else yy, y, c, 10.5, 'bold'); t(ax, x, yy + .85 if up else yy - .8, s, INK, 8)
    for x, c, s in [(1.4, MUTE, 'Sedantes'), (4.5, G, 'Estabilizador'), (8, A, 'Antipsicóticos'), (11.6, P, 'Antidepresivos'), (15.4, V, 'Benzodiacepinas')]:
        ax.add_patch(Circle((x, .35), .16, fc=c, ec='none')); t(ax, x + .35, .35, s, INK, 8.4, ha='left')
    t(ax, 19.8, 9.1, 'La distancia entre puntos no está a escala', MUTE, 7.4, ha='right'); save(fig, 'linea-tiempo-psicofarmacos.png')

if want('fases-desarrollo-farmaco'):
    fig, ax = canvas(9.2, 4.2, 20, 9)
    F = [('Preclínica', 'Células y\nanimales', '¿Actúa?\n¿Es tóxico?', MUTE, 7.0), ('Fase I', '20–100\npersonas sanas', '¿Es seguro?\n¿Qué dosis?', P, 5.9), ('Fase II', '100–400\npacientes', '¿Hay señal\nde eficacia?', T, 4.8),
         ('Fase III', '1.000–3.000\npacientes', '¿Se confirma\nfrente a control?', G, 3.8), ('Fase IV', 'Uso real,\nmiles o millones', '¿Qué efectos raros\no tardíos hay?', A, 3.8)]
    xs = [.2, 4.2, 8.1, 12.0, 16.1]; W = 3.6
    for i, (n, p, q, c, h) in enumerate(F):
        h2 = F[i + 1][4] if i < 4 else h
        ax.add_patch(Polygon([(xs[i], 4.6 - h / 2), (xs[i] + W, 4.6 - (h2 + .2) / 2), (xs[i] + W, 4.6 + (h2 + .2) / 2), (xs[i], 4.6 + h / 2)], fc=c, ec='none'))
        t(ax, xs[i] + W / 2, 5.75, n, 'white', 11, 'bold'); t(ax, xs[i] + W / 2, 4.65, p, 'white', 8.2); t(ax, xs[i] + W / 2, 3.45, q, 'white', 8, 'bold')
    for x, s in [(3.98, 'Permiso para probar\nen personas (IND)'), (15.82, 'Autorización\n(NDA en EE. UU.)')]:
        ax.plot([x, x], [1.1, 8.2], color=INK, lw=1.4, ls='--'); t(ax, x, 8.65, s, INK, 8.2, 'bold', va='center')
    t(ax, 10, .45, 'De 10 a 15 años; alrededor de 1 de cada 10 candidatos que entran en fase I llega a comercializarse', INK, 8.8); save(fig, 'fases-desarrollo-farmaco.png')

if want('disenos-paralelo-cruzado'):
    fig, ax = canvas(9.2, 3.9, 20, 8.4)
    t(ax, 4.6, 8, 'Diseño paralelo', P, 11.5, 'bold'); t(ax, 14.6, 8, 'Diseño cruzado', P, 11.5, 'bold')
    box(ax, 1.5, 4.2, 2.2, 1.5, 'Azar', INK, 10); box(ax, 6.6, 5.9, 4.2, 1.5, 'Grupo 1:\nfármaco', P, 9.5); box(ax, 6.6, 2.5, 4.2, 1.5, 'Grupo 2:\nplacebo', MUTE, 9.5)
    arr(ax, (2.7, 4.6), (4.4, 5.8)); arr(ax, (2.7, 3.8), (4.4, 2.6)); t(ax, 4.8, .8, 'Cada persona recibe un solo tratamiento', INK, 8.6)
    ax.plot([9.6, 9.6], [.4, 8], color='#C9D3CD', lw=1)
    box(ax, 11, 4.2, 1.9, 1.5, 'Azar', INK, 10)
    for y, a, ca, b, cb in [(5.9, 'Fármaco', P, 'Placebo', MUTE), (2.5, 'Placebo', MUTE, 'Fármaco', P)]:
        box(ax, 14.1, y, 2.2, 1.4, a, ca, 9); box(ax, 16.3, y, 1.5, 1.4, 'Lavado', '#EFE6D2', 8, INK); box(ax, 18.5, y, 2.2, 1.4, b, cb, 9)
    arr(ax, (12, 4.6), (12.95, 5.7)); arr(ax, (12, 3.8), (12.95, 2.7)); t(ax, 14.9, .8, 'Cada persona es su propio control', INK, 8.6); save(fig, 'disenos-paralelo-cruzado.png')

if want('componentes-placebo'):
    fig, ax = plt.subplots(figsize=(5.8, 3.9))
    comp = [('Evolución natural', 2, '#B9C2C8'), ('Regresión a la media', 1.4, '#8A949B'), ('Contexto y expectativas', 2.2, Y), ('Efecto del fármaco', 2, P)]
    for x, n in [(0, 3), (1, 4)]:
        b = 0
        for s, v, c in comp[:n]:
            ax.bar(x, v, bottom=b, color=c, width=.82, ec='white'); t(ax, x, b + v / 2, s.replace(' a la ', '\na la ').replace(' y exp', '\ny exp'), 'white' if c in (P, '#8A949B') else INK, 8.4, 'bold'); b += v
    ax.annotate('', (1.5, 7.6), (1.5, 5.6), arrowprops=dict(arrowstyle='<->', color=A, lw=1.6)); t(ax, 1.56, 6.6, 'Diferencia\nentre grupos', A, 9, 'bold', ha='left')
    ax.set_xticks([0, 1]); ax.set_xticklabels(['Grupo placebo', 'Grupo con fármaco'], color=INK); ax.set_xlim(-.5, 2.2); ax.set_yticks([]); ax.set_ylabel('Mejoría observada'); clean(ax); note(ax, y=-.17); save(fig, 'componentes-placebo.png')

if want('turner-sesgo-publicacion'):
    fig, ax = plt.subplots(figsize=(5, 3.4)); barras(ax, ['Según las revistas', 'Según la agencia\nreguladora (FDA)'], [94, 51], [A, P], top=112, w=.5)
    ax.set_ylabel('Ensayos con resultado positivo (%)'); ax.set_yticks([0, 25, 50, 75, 100]); save(fig, 'turner-sesgo-publicacion.png')

if want('vias-dopaminergicas'):
    fig, ax = canvas(9.4, 5.0, 20, 10.6)
    ax.add_patch(Ellipse((6.1, 6.1), 11.2, 7.4, fc='#F3F0EA', ec='#C9C2B4', lw=1.6)); ax.add_patch(FancyBboxPatch((6.7, .7), 1.5, 2.6, boxstyle='round,pad=.02,rounding_size=.5', fc='#F3F0EA', ec='#C9C2B4', lw=1.6))
    ax.add_patch(Rectangle((6.55, 2.75), 1.8, .9, fc='#F3F0EA', ec='none')); ax.add_patch(Ellipse((9.9, 2.9), 2.9, 1.8, fc='#E9E4DA', ec='#C9C2B4', lw=1.4))
    t(ax, 9.9, 2.9, 'Cerebelo', MUTE, 7.8)
    N = {'cpf': (2.0, 6.9), 'acc': (3.4, 5.3), 'est': (5.4, 7.1), 'atv': (6.9, 4.5), 'sn': (8.0, 4.9), 'hip': (5.2, 4.2), 'hif': (4.5, 2.7)}
    for a, b, c, r in [('atv', 'acc', A, .12), ('atv', 'cpf', P, .28), ('sn', 'est', G, .25), ('hip', 'hif', V, 0)]: arr(ax, N[a], N[b], c, rad=r, lw=3.2, ms=18)
    for k, s, dx, dy in [('cpf', 'Corteza\nprefrontal', .1, .75), ('acc', 'Accumbens', -.75, -.45), ('est', 'Estriado\ndorsal', 0, .75), ('atv', 'ATV', .15, -.5), ('sn', 'Sustancia\nnegra', 1.15, .1), ('hip', 'Hipotálamo', .55, -.45), ('hif', 'Hipófisis', -.1, -.5)]:
        ax.add_patch(Circle(N[k], .17, fc=INK, ec='white', zorder=5)); t(ax, N[k][0] + dx, N[k][1] + dy, s, INK, 7.8, zorder=6)
    t(ax, 6.1, 10.2, 'Corte lateral simplificado (la frente, a la izquierda)', MUTE, 7.8)
    for y, c, n, s in [(8.9, A, 'Mesolímbica', 'Bloqueo: menos síntomas positivos;\npuede restar motivación'), (6.6, P, 'Mesocortical', 'Bloqueo: posible empeoramiento\nnegativo y cognitivo'), (4.3, G, 'Nigroestriada', 'Bloqueo: síntomas\nextrapiramidales'), (2.0, V, 'Tuberoinfundibular', 'Bloqueo: aumento\nde prolactina')]:
        ax.add_patch(Rectangle((12.4, y - .9), .22, 1.8, fc=c)); t(ax, 12.95, y + .55, n, c, 10.5, 'bold', ha='left'); t(ax, 12.95, y - .35, s, INK, 8.6, ha='left')
    aviso(ax); save(fig, 'vias-dopaminergicas.png')

if want('dianas-sinapsis'):
    fig, ax = canvas(9.4, 5.5, 20, 11.7)
    ax.add_patch(FancyBboxPatch((1.2, 5.6), 8.2, 5.2, boxstyle='round,pad=.02,rounding_size=1.1', fc='#E6EEF4', ec=P, lw=1.8)); ax.add_patch(FancyBboxPatch((1.2, .9), 8.2, 2.7, boxstyle='round,pad=.02,rounding_size=.7', fc='#FBEDE9', ec=A, lw=1.8))
    t(ax, 5.3, 10.35, 'Terminal presináptico', P, 9.5, 'bold'); t(ax, 5.3, 1.35, 'Neurona postsináptica', A, 9.5, 'bold')
    for x, y in [(4.6, 8.1), (5.9, 8.4), (5.0, 6.9)]:
        ax.add_patch(Circle((x, y), .5, fc='white', ec=P, lw=1.4)); [ax.add_patch(Circle((x + a, y + b), .09, fc=A)) for a, b in [(-.2, .1), (.15, .2), (.05, -.2)]]
    for x, y in [(4.5, 5.0), (5.1, 4.6), (5.6, 5.1), (4.9, 4.2), (6.1, 4.6)]: ax.add_patch(Circle((x, y), .09, fc=A))
    ax.add_patch(Rectangle((4.5, 3.4), 1.1, .45, fc=A)); ax.add_patch(Rectangle((2.2, 5.4), .9, .45, fc=Y)); ax.add_patch(Rectangle((7.5, 5.3), .7, .7, fc=G)); arr(ax, (7.85, 4.7), (7.85, 6.6), G, lw=2)
    P7 = [(2.3, 9.1), (6.75, 8.4), (5.75, 6.3), (6.0, 3.65), (2.65, 6.3), (8.55, 5.65), (3.0, 4.5)]
    for i, (x, y) in enumerate(P7, 1): ax.add_patch(Circle((x, y), .34, fc=INK, ec='white', lw=1, zorder=6)); t(ax, x, y, str(i), 'white', 9, 'bold', zorder=7)
    L = [('Síntesis', 'Levodopa: aporta el precursor'), ('Almacenamiento', 'Tetrabenazina: bloquea el VMAT2'), ('Liberación', 'Anfetaminas: la provocan'), ('Receptor postsináptico', 'Antipsicóticos: bloquean D2'), ('Autorreceptor', 'Mirtazapina: bloquea α2'), ('Recaptación', 'ISRS: bloquean el SERT'), ('Degradación', 'IMAO y donepezilo: frenan la enzima')]
    for i, (a, b) in enumerate(L):
        y = 10.6 - i * 1.5; ax.add_patch(Circle((11.2, y), .36, fc=INK)); t(ax, 11.2, y, str(i + 1), 'white', 9, 'bold'); t(ax, 11.9, y + .27, a, INK, 9.8, 'bold', ha='left'); t(ax, 11.9, y - .33, b, INK, 8.6, ha='left')
    aviso(ax); save(fig, 'dianas-sinapsis.png')

if want('espectro-agonistas'):
    fig, ax = plt.subplots(figsize=(6, 4)); x = np.linspace(-3, 3, 300); s = 1 / (1 + 10 ** (-x * 1.1))
    for y, c, n, yy in [(20 + 80 * s, A, 'Agonista total', 99), (20 + 35 * s, Y, 'Agonista parcial', 55), (20 + 0 * s, MUTE, 'Antagonista (solo)', 27), (20 - 17 * s, P, 'Agonista inverso', 2)]:
        ax.plot(x, y, color=c, lw=2.6); t(ax, 3.12, yy, n, c, 9, 'bold', ha='left')
    ax.axhline(20, color=MUTE, lw=.8, ls=':'); t(ax, -2.95, 25, 'Actividad basal', MUTE, 8, ha='left'); ax.set_xlim(-3, 5.4); ax.set_ylim(-4, 108); ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlabel('Dosis (escala logarítmica) →', x=.36); ax.set_ylabel('Actividad del receptor'); clean(ax); note(ax, y=-.17); save(fig, 'espectro-agonistas.png')

if want('gaba-a-sitios'):
    fig, ax = canvas(7, 4.6, 14, 9.2); cx, cy, R = 4.4, 4.7, 2.15
    ang = [90 + i * 72 for i in range(5)]; sub = [('γ2', V), ('β2', T), ('α1', P), ('β2', T), ('α1', P)]
    pts = [(cx + R * np.cos(np.radians(a)), cy + R * np.sin(np.radians(a))) for a in ang]
    for (x, y), (n, c) in zip(pts, sub): ax.add_patch(Circle((x, y), 1.22, fc=c, ec='white', lw=2)); t(ax, x, y, n, 'white', 14, 'bold')
    ax.add_patch(Circle((cx, cy), .8, fc='white', ec=INK, lw=1.2)); t(ax, cx, cy, 'Cl⁻', INK, 12, 'bold')
    def mid(i, j, k=1.42): x = (pts[i][0] + pts[j][0]) / 2 - cx; y = (pts[i][1] + pts[j][1]) / 2 - cy; return cx + x * k, cy + y * k
    # pares vecinos: γ(0)-α(4) benzodiacepina; β(1)-α(2) y β(3)-α(4) GABA; α(2)-β(3) barbitúrico (zona transmembrana)
    g1, g2, bz, ba = mid(1, 2), mid(3, 4), mid(4, 0), mid(2, 3)
    for p in (g1, g2): ax.add_patch(Circle(p, .3, fc=G, ec=INK, zorder=5))
    ax.add_patch(Polygon([(bz[0], bz[1] + .38), (bz[0] - .36, bz[1] - .28), (bz[0] + .36, bz[1] - .28)], fc=A, ec=INK, zorder=5)); ax.add_patch(Rectangle((ba[0] - .3, ba[1] - .3), .6, .6, fc=Y, ec=INK, zorder=5))
    for y, f, n, s in [(7.4, 'c', 'GABA', 'Abre el canal'), (5.0, 't', 'Benzodiacepinas', 'Más frecuencia de apertura,\nsolo si hay GABA'), (2.3, 'r', 'Barbitúricos', 'Más duración; a dosis altas\nabren sin GABA')]:
        if f == 'c': ax.add_patch(Circle((8.7, y), .3, fc=G, ec=INK))
        elif f == 't': ax.add_patch(Polygon([(8.7, y + .38), (8.34, y - .28), (9.06, y - .28)], fc=A, ec=INK))
        else: ax.add_patch(Rectangle((8.4, y - .3), .6, .6, fc=Y, ec=INK))
        t(ax, 9.4, y + .05, n, INK, 10.5, 'bold', ha='left'); t(ax, 9.4, y - .55 if f == 'c' else y - .85, s, INK, 8.6, ha='left')
    aviso(ax); save(fig, 'gaba-a-sitios.png')

if want('estado-estacionario'):
    fig, ax = plt.subplots(figsize=(8.6, 3.7)); k = np.log(2) / 24; h = np.linspace(0, 16 * 24, 4000); c = np.zeros_like(h)
    for d in range(10): c += np.where(h >= d * 24, np.exp(-k * np.clip(h - d * 24, 0, None)), 0)
    ax.plot(h / 24, c, color=P, lw=2.2); ax.axhspan(1, 2, color=G, alpha=.14, lw=0); t(ax, 5.1, 2.3, 'Estado estacionario: oscila\nentre dos valores estables', '#2F6E48', 8.8, 'bold', ha='left')
    ax.axvline(5, color=MUTE, ls='--', lw=1); t(ax, 4.9, .25, '5 vidas medias', INK, 8.6, ha='right'); ax.axvline(10, color=A, ls='--', lw=1.2); t(ax, 10.1, 2.3, 'No se toma la\nsiguiente dosis', A, 8.8, 'bold', ha='left')
    ax.annotate('Cinco vidas medias después de la\núltima dosis queda cerca del 3 %', (14, 2 * .5 ** 5), (11.2, 1.2), fontsize=8.8, color=INK, arrowprops=dict(arrowstyle='-|>', color=INK))
    ax.set_xlim(0, 16); ax.set_ylim(0, 2.55); ax.set_xticks(range(0, 17, 2)); ax.set_xlabel('Días'); ax.set_ylabel('Concentración\n(1 = la de una dosis)'); ax.set_yticks([0, 1, 2]); clean(ax); save(fig, 'estado-estacionario.png')

if want('curva-dosis-respuesta'):
    fig, ax = plt.subplots(figsize=(8, 3.9)); x = np.linspace(-1.5, 4, 400); f = lambda m, e: e / (1 + 10 ** (-(x - m) * 1.4))
    for m, e, c, n, xx in [(0, 100, A, 'A: más potente', -.1), (1.6, 100, P, 'B: menos potente', 0), (1.6, 48, G, 'C: menos eficaz', 0)]: ax.plot(x, f(m, e), color=c, lw=2.6)
    t(ax, -.25, 70, 'A', A, 14, 'bold'); t(ax, 1.5, 70, 'B', P, 14, 'bold'); t(ax, 2.9, 40, 'C', G, 14, 'bold')
    for m, c, n in [(0, A, 'DE50 de A'), (1.6, P, 'DE50 de B')]: ax.plot([m, m], [0, 50], color=c, ls=':', lw=1.4); t(ax, m + .07, 14, n, c, 8.4, ha='left')
    ax.annotate('', (0, 50), (1.6, 50), arrowprops=dict(arrowstyle='<->', color=INK)); t(ax, .72, 55.5, 'Potencia', INK, 9, 'bold')
    ax.annotate('', (3.75, 48), (3.75, 99), arrowprops=dict(arrowstyle='<->', color=INK)); t(ax, 3.68, 74, 'Eficacia', INK, 9, 'bold', ha='right')
    ax.set_xticks([]); ax.set_xlabel('Dosis (escala logarítmica) →'); ax.set_ylabel('Efecto (% del máximo)'); ax.set_ylim(0, 110); ax.set_xlim(-1.5, 4); clean(ax); note(ax, y=-.15); save(fig, 'curva-dosis-respuesta.png')

if want('retirada-hiperbolica'):
    fig, ax = plt.subplots(figsize=(6, 3.9)); x = np.linspace(0, 60, 400); f = lambda d: 100 * d / (d + 5); ax.plot(x, f(x), color=P, lw=2.8)
    ax.axhline(80, color=MUTE, ls=':', lw=1); t(ax, 59, 84, '', INK); t(ax, 21.2, 74.5, '≈ 80 % con la dosis\nmínima eficaz', INK, 8.4, ha='left')
    for a, b, c in [(40, 20, G), (20, 0, A)]:
        ax.plot([a, a, b], [f(a), f(b), f(b)], color=c, lw=1.6, ls='--'); ax.plot(a, f(a), 'o', color=c)
    t(ax, 43, 58, 'Bajar de 2 a 1:\ncambia poco', '#2F6E48', 9, 'bold', ha='left'); arr(ax, (45.5, 65), (41, 82), G); t(ax, 23, 30, 'Bajar de 1 a 0:\ncambia casi todo', A, 9, 'bold', ha='left')
    ax.set_xticks([0, 20, 40, 60]); ax.set_xticklabels(['0', '1', '2', '3']); ax.set_xlabel('Dosis (múltiplos de la mínima eficaz)'); ax.set_ylabel('Transportador ocupado (%)'); ax.set_ylim(0, 102); ax.set_xlim(0, 61); clean(ax); note(ax, y=-.2); save(fig, 'retirada-hiperbolica.png')

if want('stone-respuesta-grande'):
    fig, axs = plt.subplots(1, 2, figsize=(8.4, 4))
    for ax, v, c, n in [(axs[0], 24.5, P, 'Antidepresivo'), (axs[1], 9.6, MUTE, 'Placebo')]:
        ax.set_xlim(-.7, 19.7); ax.set_ylim(-1.2, 6.2); ax.set_aspect('equal'); ax.axis('off')
        for i in range(100):
            X, Yy = i % 20, 4.6 - i // 20; ax.add_patch(Circle((X, Yy), .38, fc='#E1E5E7', ec='none'))
            fr = min(1, max(0, v - i))
            if fr >= 1: ax.add_patch(Circle((X, Yy), .38, fc=c if c == P else INK))
            elif fr > 0: ax.add_patch(Wedge((X, Yy), .38, 90, 90 + 360 * fr, fc=c if c == P else INK))
        t(ax, 9.5, 5.85, f'{n}: {es(v, 1)} %', c if c == P else INK, 12, 'bold')
    t(axs[0], 9.5, -.7, 'Cada círculo, una persona de cada cien', INK, 8.6); t(axs[1], 9.5, -.7, 'En color, quienes tienen una respuesta grande', INK, 8.6); fig.set_size_inches(9.2, 2.3); save(fig, 'stone-respuesta-grande.png')

if want('recaida-mantener-retirar'):
    fig, ax = plt.subplots(figsize=(5.8, 3.6)); g = np.arange(2)
    for d, v, c, n in [(-.19, [18, 39], P, 'Mantener'), (.19, [41, 56], A, 'Retirar')]:
        ax.bar(g + d, v, .36, color=c, label=n); [t(ax, i + d, q + 2, f'{q} %', INK, 10, 'bold') for i, q in zip(g, v)]
    ax.set_xticks(g); ax.set_xticklabels(['Geddes et al. (2003)\n31 ensayos', 'Lewis et al. (2021)\natención primaria, 1 año'], color=INK); ax.set_ylim(0, 70); ax.set_ylabel('Recaídas (%)'); ax.legend(frameon=False, loc='upper left', ncol=2); clean(ax); save(fig, 'recaida-mantener-retirar.png')

if want('suicidabilidad-edad'):
    fig, ax = plt.subplots(figsize=(5.8, 3.5)); v = [1.62, .79, .37]; c = [A, P, G]
    for i in range(3): ax.bar(i, v[i] - 1, bottom=1, color=c[i], width=.55); t(ax, i, v[i] + (.07 if v[i] > 1 else -.08), es(v[i], 2), INK, 11, 'bold')
    ax.axhline(1, color=INK, lw=1.3); t(ax, 2.62, 1.07, 'Igual que el placebo', INK, 8.2, ha='right'); ax.set_xticks(range(3)); ax.set_xticklabels(['Menos de 25 años', '25–64 años', '65 años o más'], color=INK)
    ax.set_xlim(-.5, 2.65); ax.set_ylim(.1, 1.85); ax.set_yticks([.5, 1, 1.5]); ax.set_yticklabels(['0,5', '1', '1,5']); ax.set_ylabel('OR frente a placebo'); clean(ax); save(fig, 'suicidabilidad-edad.png')

if want('balance-recaidas'):
    fig, ax = plt.subplots(figsize=(5.2, 3.3)); barras(ax, ['Litio +\nvalproato', 'Litio', 'Valproato'], [54, 59, 69], [G, P, A], top=84); ax.set_ylabel('Nuevo episodio (%)'); save(fig, 'balance-recaidas.png')

if want('litio-ventana'):
    fig, ax = canvas(9, 3.5, 2.5, 7.6)
    for a, b, c, s, tc in [(0, .6, '#DDE3E6', 'Suele ser\ninsuficiente', INK), (.6, .8, G, 'Manteni-\nmiento', 'white'), (.8, 1.2, Y, 'Manía aguda\n(según guía)', INK), (1.2, 1.5, '#E79A80', 'Riesgo', INK), (1.5, 2.5, A, 'Toxicidad: urgencia', 'white')]:
        ax.add_patch(Rectangle((a, 3.6), b - a, 1.9, fc=c, ec='white', lw=1.5)); t(ax, (a + b) / 2, 4.55, s, tc, 8.4 if b - a < .25 else 9, 'bold')
    for v in (.6, .8, 1.2, 1.5): t(ax, v, 5.85, es(v, 1), INK, 9.5, 'bold')
    t(ax, 1.25, 6.9, 'Litio en sangre (mEq/l), unas 12 horas después de la toma', INK, 10, 'bold')
    t(ax, .02, 2.6, 'La elevan:', A, 10, 'bold', ha='left')
    for i, s in enumerate(['Deshidratación', 'Dieta sin sal', 'Ibuprofeno y\nsimilares', 'Diuréticos\ntiazídicos', 'Algunos\nantihipertensivos']): ax.add_patch(FancyBboxPatch((.02 + i * .5, .7), .44, 1.35, boxstyle='round,pad=.0,rounding_size=.03', fc='#FBEDE9', ec=A, lw=1)); t(ax, .24 + i * .5, 1.38, s, INK, 8.6)
    t(ax, .02, .25, 'Valores orientativos; la pauta la decide el equipo médico', MUTE, 7.4, ha='left'); save(fig, 'litio-ventana.png')

if want('circuito-miedo-preocupacion'):
    fig, ax = canvas(9.4, 4.9, 20, 10.4)
    for x, c, n in [(.2, A, 'MIEDO: la alarma'), (10.3, P, 'PREOCUPACIÓN: el bucle')]: ax.add_patch(FancyBboxPatch((x, 2.5), 9.4, 7.6, boxstyle='round,pad=.02,rounding_size=.4', fc='white', ec=c, lw=1.6)); t(ax, x + 4.7, 9.5, n, c, 11, 'bold')
    box(ax, 1.9, 6.3, 2.5, 1.3, 'Amenaza', INK, 9.5); box(ax, 5.3, 6.3, 2.5, 1.5, 'Amígdala', A, 10.5)
    box(ax, 8.2, 8.1, 2.4, 1.3, 'Hipotálamo:\npulso, sudor', '#E79A80', 8.2, INK); box(ax, 8.2, 6.1, 2.4, 1.3, 'Sustancia gris:\nhuir, paralizarse', '#E79A80', 8.2, INK); box(ax, 5.3, 3.7, 4.4, 1.2, 'Corteza prefrontal: regula', P, 8.8)
    arr(ax, (3.2, 6.3), (4.0, 6.3)); arr(ax, (6.6, 6.8), (7.0, 7.7)); arr(ax, (6.6, 6.2), (7.0, 6.1)); arr(ax, (5.3, 4.35), (5.3, 5.5), P, ls='--')
    box(ax, 15, 8.1, 3.4, 1.3, 'Corteza prefrontal', P, 9.5); box(ax, 18, 5.6, 2.4, 1.3, 'Estriado', T, 9.5); box(ax, 12.2, 5.6, 2.4, 1.3, 'Tálamo', V, 9.5)
    arr(ax, (16.7, 7.7), (17.9, 6.35), rad=-.15, lw=2); arr(ax, (16.7, 5.4), (13.5, 5.4), rad=-.25, lw=2); arr(ax, (12.3, 6.35), (13.2, 7.7), rad=-.15, lw=2); t(ax, 15, 6.4, '«¿Y si…?»', INK, 12, 'bold', style='italic'); t(ax, 15, 3.2, 'Pensamiento verbal que vuelve al inicio', INK, 8.6)
    for x, c, s in [(3.3, G, 'ISRS e IRSN: ambos\ncircuitos, en semanas'), (10, Y, 'Benzodiacepinas: frenan\nla activación en minutos'), (16.7, '#B9A6D3', 'Pregabalina: reduce la\nliberación excitadora')]: box(ax, x, 1.5, 6.2, 1.25, s, c, 8.6, 'white' if c == G else INK)
    aviso(ax, y=.35); save(fig, 'circuito-miedo-preocupacion.png')

if want('hipnosedantes-espana'):
    fig, axs = plt.subplots(1, 2, figsize=(6.6, 3.4), gridspec_kw=dict(width_ratios=[3, 2]))
    barras(axs[0], ['2005', '2024', '2026'], [5.1, 12.0, 13.3], [MUTE, P, P], d=1, top=19); axs[0].set_ylabel('Uso en el último año (%)'); axs[0].set_title('Total, 15–64 años'); axs[0].set_yticks([0, 5, 10, 15])
    barras(axs[1], ['Mujeres', 'Hombres'], [16.6, 10.1], [A, T], d=1, top=19); axs[1].set_title('Por sexo, 2026'); axs[1].set_yticks([]); axs[1].spines['left'].set_visible(False); save(fig, 'hipnosedantes-espana.png')

if want('foa-toc'):
    fig, ax = plt.subplots(figsize=(7.4, 3.5)); barras(ax, ['Exposición con\nprevención (EPR)', 'Clomipramina', 'EPR +\nclomipramina', 'Placebo'], [62, 42, 70, 8], [G, P, V, MUTE], top=84); ax.set_ylabel('Responden (%)'); save(fig, 'foa-toc.png')

if want('ocupacion-d2'):
    fig, ax = canvas(9, 3.3, 100, 7.2); ax.set_xlim(-3, 103)
    for a, b, c in [(0, 65, '#DDE3E6'), (65, 72, G), (72, 78, Y), (78, 100, A)]: ax.add_patch(Rectangle((a, 2.6), b - a, 1.5, fc=c, ec='white', lw=1.4))
    for v in range(0, 101, 20): t(ax, v, 2.1, f'{v} %', MUTE, 8.4)
    for v, x, y, c, s in [(65, 52, 5.8, '#2F6E48', '65 %: respuesta\nantipsicótica'), (72, 72, 5.8, '#A8741A', '72 %: aumento\nde prolactina'), (78, 91, 5.8, A, '78 %: síntomas\nextrapiramidales')]: t(ax, x, y, s, c, 9.6, 'bold'); ax.plot([v, x], [4.1, 5.15], color=c, lw=1.4)
    t(ax, 32, 3.35, 'Efecto escaso', INK, 9.5); t(ax, 50, 1.0, 'Receptores D2 ocupados en el estriado (PET, haloperidol)', INK, 9.4); save(fig, 'ocupacion-d2.png')

if want('sep-cronologia'):
    fig, ax = canvas(9.4, 4.3, 20, 9.2); ax.annotate('', (19.8, 4.9), (.2, 4.9), arrowprops=dict(arrowstyle='-|>', color=INK, lw=2))
    for x, c, n, w, s, m in [(2.6, A, 'Distonía aguda', 'Horas o días', 'Contracción del cuello,\nla mandíbula o los ojos', 'Anticolinérgico'), (7.5, Y, 'Acatisia', 'Días o semanas', 'Inquietud interna,\nno puede parar', 'Bajar dosis;\npropranolol'), (12.4, P, 'Parkinsonismo', 'Semanas o meses', 'Lentitud, rigidez,\ncara inexpresiva', 'Bajar o cambiar;\nanticolinérgico'), (17.2, V, 'Discinesia tardía', 'Meses o años', 'Movimientos de boca,\nlengua y manos', 'Revisar el fármaco;\nno anticolinérgico')]:
        box(ax, x, 7.9, 4.5, 1.1, n, c, 10.2, INK if c == Y else 'white'); t(ax, x, 6.4, s, INK, 8.8); ax.add_patch(Circle((x, 4.9), .24, fc=c, ec='white', lw=1.5, zorder=4)); t(ax, x, 4.1, w, INK, 9.6, 'bold'); t(ax, x, 2.5, m, INK, 8.8)
    t(ax, .3, 3.35, 'Manejo médico habitual', MUTE, 8.2, 'bold', ha='left'); t(ax, .1, .5, 'Escala temporal orientativa', MUTE, 7.4, ha='left'); save(fig, 'sep-cronologia.png')

if want('inyectables-tres-disenos'):
    fig, ax = plt.subplots(figsize=(6, 2.9)); v = [.88, .92, .44]; n = ['Ensayos\naleatorizados', 'Cohortes', 'Antes y después\n(sin grupo de control)']
    for i, (a, c) in enumerate(zip(v, [P, T, A])): ax.plot([a, 1], [2 - i] * 2, color=c, lw=5, solid_capstyle='butt'); ax.plot(a, 2 - i, 'o', ms=11, color=c); t(ax, a - .05, 2 - i, es(a, 2), INK, 10.5, 'bold', ha='right')
    ax.axvline(1, color=INK, lw=1.2); t(ax, 1.015, 2.5, 'Igual que\ncomprimidos', INK, 8, ha='left'); ax.set_yticks([2, 1, 0]); ax.set_yticklabels(n, color=INK); ax.set_xlim(.25, 1.2); ax.set_ylim(-.5, 2.75); ax.set_xticks([.4, .6, .8, 1]); ax.set_xticklabels(['0,4', '0,6', '0,8', '1']); ax.set_xlabel('Riesgo relativo'); clean(ax); save(fig, 'inyectables-tres-disenos.png')

if want('tdah-u-invertida'):
    fig, ax = plt.subplots(figsize=(6, 3.6)); x = np.linspace(0, 10, 300); y = np.exp(-(x - 5) ** 2 / 7.5); ax.plot(x, y, color=P, lw=3); ax.axvspan(3.8, 6.2, color=G, alpha=.16, lw=0)
    for a, c, s, dx, dy in [(1.9, A, 'Déficit:\ndistracción', -.3, .22), (5, G, 'Nivel óptimo:\nfoco y control', 0, .13), (8.1, V, 'Exceso: rigidez\n(estrés, dosis alta)', .55, .36)]: yy = np.exp(-(a - 5) ** 2 / 7.5); ax.plot(a, yy, 'o', ms=11, color=c); t(ax, a + dx, yy + dy, s, '#2F6E48' if c == G else c, 9.2, 'bold')
    ax.set_ylim(0, 1.28); ax.set_xlim(0, 10.6); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Dopamina y noradrenalina prefrontales →'); ax.set_ylabel('Función prefrontal'); clean(ax); note(ax, y=-.17); save(fig, 'tdah-u-invertida.png')

if want('metilfenidato-anfetamina'):
    fig, ax = canvas(9.4, 4.6, 20, 9.8)
    for ox, n, c in [(0, 'Metilfenidato: bloquea', P), (10.2, 'Anfetamina: bloquea y libera', A)]:
        t(ax, ox + 4.8, 9.4, n, c, 11.5, 'bold'); ax.add_patch(FancyBboxPatch((ox + 1, 4.1), 7.6, 4.5, boxstyle='round,pad=.02,rounding_size=.9', fc='#E6EEF4', ec=P, lw=1.6)); ax.add_patch(FancyBboxPatch((ox + 1, .9), 7.6, 1.0, boxstyle='round,pad=.02,rounding_size=.3', fc='#F3F0EA', ec=MUTE, lw=1.4)); t(ax, ox + 4.8, 1.4, 'Neurona receptora', INK, 8.4)
        ax.add_patch(Rectangle((ox + 6.4, 3.75), .9, .8, fc=G, ec=INK, zorder=3)); t(ax, ox + 7.95, 3.55, 'DAT', '#2F6E48', 9, 'bold')
        for x, y in [(2.6, 7.2), (4.2, 6.8)]: ax.add_patch(Circle((ox + x, y), .62, fc='white', ec=P, lw=1.5, ls='-' if ox == 0 else '--'))
        if ox == 0: [ax.add_patch(Circle((ox + x + a, y + b), .1, fc=A)) for x, y in [(2.6, 7.2), (4.2, 6.8)] for a, b in [(-.25, .1), (.2, .2), (0, -.25)]]
    box(ax, 6.85, 3.1, 2.6, .62, 'Bloqueado', P, 8.4); [ax.add_patch(Circle(p, .1, fc=A)) for p in [(2.4, 3.3), (3, 2.7), (3.7, 3.4), (4.3, 2.6), (4.9, 3.2), (3.4, 2.3)]]; t(ax, 4.6, 5.3, 'Las vesículas siguen llenas', INK, 8.6)
    [ax.add_patch(Circle((10.2 + x, y), .1, fc=A)) for x, y in [(2.6, 7.3), (5.0, 6.3), (5.5, 6.9), (5.4, 5.5), (6.1, 5.8), (6.2, 5.1), (2, 3.3), (2.5, 2.6), (3, 3.2), (3.6, 2.5), (4.1, 3.3), (4.7, 2.7), (5.2, 3.3), (5.7, 2.5), (3.2, 2.2), (4.4, 2.2)]]
    arr(ax, (17.05, 5.4), (17.05, 2.5), A, lw=3, ms=20); arr(ax, (15.1, 6.7), (16.6, 5.4), A, lw=1.6); t(ax, 13.3, 5.35, 'Vacía las vesículas\n(VMAT2)', INK, 8.4); t(ax, 18.9, 2.75, 'Transportador\ninvertido', A, 8.2, 'bold', ha='center')
    ax.add_patch(Circle((1.2, .42), .1, fc=A)); t(ax, 1.5, .42, 'Dopamina', INK, 8.2, ha='left'); aviso(ax, 4.2, .42); save(fig, 'metilfenidato-anfetamina.png')

if want('lecanemab-cdrsb'):
    fig, axs = plt.subplots(1, 2, figsize=(8.2, 3.5))
    for ax, m, n, tk in [(axs[0], 18, 'Eje completo (0–18)', [0, 6, 12, 18]), (axs[1], 2, 'Eje ampliado (0–2)', [0, 1, 2])]:
        ax.bar([0, 1], [1.21, 1.66], color=[P, MUTE], width=.55); ax.set_ylim(0, m); ax.set_xlim(-.6, 1.6); ax.set_xticks([0, 1]); ax.set_xticklabels(['Lecanemab', 'Placebo'], color=INK); ax.set_yticks(tk); ax.set_title(n, weight='bold'); clean(ax)
        for i, v in enumerate([1.21, 1.66]): t(ax, i, v + m * .045, es(v, 2), INK, 10.5, 'bold')
    axs[0].set_ylabel('Empeoramiento a 18 meses\n(puntos CDR-SB)'); save(fig, 'lecanemab-cdrsb.png')

if want('via-directa-indirecta'):
    fig, ax = canvas(9.4, 4.9, 21, 10.6)
    for ox, n, d, i, m, mc, f in [(0, 'Normal', 3, 3, 'Movimiento\najustado', G, 'equilibrio'), (7.1, 'Párkinson', 1, 6, 'Movimiento\nescaso y lento', P, 'sobra freno'), (14.2, 'Huntington temprano', 3, .9, 'Movimiento\nexcesivo: corea', A, 'falta freno')]:
        ax.add_patch(FancyBboxPatch((ox + .1, .8), 6.5, 9.5, boxstyle='round,pad=.02,rounding_size=.3', fc='white', ec='#C9D3CD', lw=1.2)); t(ax, ox + 3.35, 9.75, n, INK, 11, 'bold')
        box(ax, ox + 3.35, 8.4, 3.6, 1.1, 'Estriado', INK, 10)
        arr(ax, (ox + 2.1, 7.8), (ox + 2.1, 5.5), G, lw=d, ms=10 + d * 2.2, ls='-' if d > 1 else '--'); arr(ax, (ox + 4.6, 7.8), (ox + 4.6, 5.5), A, lw=i, ms=10 + i * 2.2, ls='-' if i > 1 else '--')
        t(ax, ox + 1.15, 6.65, 'Directa\n(D1)', '#2F6E48', 8.2, 'bold'); t(ax, ox + 5.7, 6.65, 'Indirecta\n(D2)', A, 8.2, 'bold'); t(ax, ox + 2.1, 5.0, 'Acelera', '#2F6E48', 9.2); t(ax, ox + 4.6, 5.0, 'Frena', A, 9.2)
        arr(ax, (ox + 3.35, 4.6), (ox + 3.35, 3.6), INK); box(ax, ox + 3.35, 2.75, 4.6, 1.5, m, mc, 9.6); t(ax, ox + 3.35, 1.4, f.capitalize(), INK, 9, style='italic')
    aviso(ax, y=.3); save(fig, 'via-directa-indirecta.png')

if want('ciclo-adiccion'):
    fig, ax = canvas(9.2, 4.8, 20, 10.4)
    for x, y, c, n, r, s in [(10, 8.7, A, 'Atracón e intoxicación', 'Estriado · dopamina y opioides', 'Refuerzo positivo'), (16.2, 3.2, P, 'Abstinencia y malestar', 'Amígdala extendida · CRF y dinorfina', 'Refuerzo negativo'), (3.8, 3.2, V, 'Preocupación y anticipación', 'Corteza prefrontal e ínsula · glutamato', 'Ansia y menor control')]:
        ax.add_patch(FancyBboxPatch((x - 3.6, y - 1.35), 7.2, 2.7, boxstyle='round,pad=.02,rounding_size=.35', fc=c, ec='none')); t(ax, x, y + .75, n, 'white', 10.8, 'bold'); t(ax, x, y - .05, r, 'white', 8.2); t(ax, x, y - .8, s, 'white', 9, style='italic')
    arr(ax, (13.8, 8.2), (16.6, 4.8), rad=-.25, lw=3, ms=22); arr(ax, (12.4, 2.6), (7.6, 2.6), rad=-.25, lw=3, ms=22); arr(ax, (3.4, 4.8), (6.2, 8.2), rad=-.25, lw=3, ms=22); t(ax, 10, 4.9, 'Cada vuelta\nrefuerza la siguiente', INK, 10, 'bold'); aviso(ax); save(fig, 'ciclo-adiccion.png')

if want('alcohol-balanza'):
    fig, axs = plt.subplots(1, 4, figsize=(9.4, 3.1))
    for ax, n, a, g, e, s in zip(axs, ['Sin alcohol', 'Consumo agudo', 'Consumo crónico', 'Abstinencia'], [0, -13, 0, 17], [1, 1.35, .95, .65], [1, .65, .95, 1.4], ['Equilibrio', 'Gana el freno:\nsedación', 'Equilibrio falso,\nsostenido por el alcohol', 'Gana el acelerador:\ntemblor, convulsiones']):
        ax.set_xlim(-2.3, 2.3); ax.set_ylim(-1.75, 2.4); ax.axis('off'); ax.set_aspect('equal'); r = np.radians(a); dx, dy = 1.45 * np.cos(r), 1.45 * np.sin(r)
        ax.add_patch(Polygon([(0, 0), (-.35, -.75), (.35, -.75)], fc=INK)); ax.plot([-dx, dx], [dy, -dy], color=INK, lw=3.4, solid_capstyle='round')
        # el lado que pesa más baja: freno (GABA) a la izquierda, acelerador (glutamato) a la derecha
        for sx, sy, w, c, l in [(-dx, dy, g, P, 'GABA'), (dx, -dy, e, A, 'Glut.')]: ax.add_patch(Circle((sx * .92, sy * .92 + .12 + .52 * w), .52 * w, fc=c, ec='white')); t(ax, sx * .92, sy * .92 + .12 + .52 * w, l, 'white', 7.6 if w > .9 else 6.2, 'bold')
        t(ax, 0, 2.15, n, INK, 10, 'bold'); t(ax, 0, -1.3, s, INK, 8.2)
    note(axs[0], y=-.05); save(fig, 'alcohol-balanza.png')

if want('opioides-tres-curvas'):
    fig, ax = plt.subplots(figsize=(6, 3.8)); x = np.linspace(-3, 3, 300); s = 1 / (1 + 10 ** (-x * 1.1))
    for y, c, n, yy in [(100 * s, A, 'Metadona:\nagonista total', 96), (42 * s, Y, 'Buprenorfina:\nagonista parcial', 43), (0 * s + .8, P, 'Naltrexona:\nantagonista', 3)]: ax.plot(x, y, color=c, lw=2.9); t(ax, 3.12, yy, n, '#A8741A' if c == Y else c, 9.2, 'bold', ha='left')
    ax.axhspan(75, 110, color=A, alpha=.08, lw=0); t(ax, -2.9, 92, 'Zona de riesgo respiratorio', A, 8.6, ha='left'); ax.set_xlim(-3, 5.4); ax.set_ylim(-4, 110); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Dosis (escala logarítmica) →', x=.36); ax.set_ylabel('Activación del receptor μ'); clean(ax); note(ax, y=-.17); save(fig, 'opioides-tres-curvas.png')

if want('tabaco-cochrane'):
    fig, ax = plt.subplots(figsize=(6, 2.7)); v = [2.37, 2.33, 2.21]; n = ['Cigarrillo electrónico\ncon nicotina', 'Vareniclina', 'Citisina']
    for i, (a, c) in enumerate(zip(v, [MUTE, P, G])): ax.barh(2 - i, a - 1, left=1, color=c, height=.55); t(ax, a + .04, 2 - i, es(a, 2), INK, 10.5, 'bold', ha='left')
    ax.axvline(1, color=INK, lw=1.3); ax.set_yticks([2, 1, 0]); ax.set_yticklabels(n, color=INK); ax.set_xlim(.8, 2.7); ax.set_xticks([1, 1.5, 2, 2.5]); ax.set_xticklabels(['1', '1,5', '2', '2,5']); ax.set_xlabel('OR de abstinencia frente a control'); clean(ax); save(fig, 'tabaco-cochrane.png')
