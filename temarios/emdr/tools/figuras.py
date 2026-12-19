"""Figuras propias del temario de EMDR: fundamentos y protocolo básico. python3 tools/figuras.py → img/*"""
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


# ---------- U1 ----------
if want('fig-trayectorias'):
    fig, ax = plt.subplots(figsize=(8, 3.8)); clean(ax)
    t = np.linspace(0, 10, 300)
    cur = [('Resiliencia · ≈66 %', 1.2 + .5 * np.exp(-t * 2), G), ('Recuperación · ≈21 %', 1.2 + 5.2 * np.exp(-t / 2.6), P),
           ('Crónica · ≈11 %', 6.4 - .1 * t / 10, A), ('Demorada · ≈9 %', 1.8 + 4.3 / (1 + np.exp(-(t - 4.5) * 1.1)), V)]
    for (l, y, c), ly in zip(cur, [0.85, 1.75, 6.75, 5.85]):
        ax.plot(t, y, color=c, lw=2.6); ax.text(10.1, ly, l, va='center', fontsize=8.6, color=c, weight='bold')
    ax.set_xlim(0, 13.4); ax.set_ylim(0, 7.5); ax.set_xticks([0]); ax.set_xticklabels(['Suceso']); ax.set_yticks([])
    ax.set_xlabel('Tiempo tras el suceso'); ax.set_ylabel('Gravedad de los síntomas')
    note(ax, 'Formas esquemáticas; porcentajes aproximados de Galatzer-Levy, Huang y Bonanno (2018), 54 estudios', y=-.2)
    save(fig, 'fig-trayectorias.png')

if want('fig-t-mayuscula'):
    fig, ax = canvas(9, 3.9, 18, 8)
    box(ax, 4.5, 7.1, 8, 1.0, 'Acontecimientos de criterio A', A, 9.4)
    box(ax, 13.5, 7.1, 8, 1.0, 'Experiencias adversas sin criterio A', Y, 9.4, tc=INK)
    a = ['Agresión física o sexual', 'Accidente grave', 'Guerra, terrorismo', 'Muerte violenta de un ser querido', 'Desastre natural']
    b = ['Humillaciones repetidas', 'Rechazo o abandono', 'Acoso escolar sin violencia', 'Divorcio conflictivo', 'Fracasos y pérdidas']
    for i, (x1, x2) in enumerate(zip(a, b)):
        y = 5.9 - i * .95
        box(ax, 4.5, y, 7.6, .75, x1, SOFT, 8.4, tc=INK, bold=False); box(ax, 13.5, y, 7.6, .75, x2, SOFT, 8.4, tc=INK, bold=False)
    txt(ax, 4.5, .55, 'Definición diagnóstica (DSM-5-TR)', 8.2, A, style='italic')
    txt(ax, 13.5, .55, '«trauma con t»: término clínico, no diagnóstico', 8.2, '#9A6E12', style='italic')
    note(ax, 'Ejemplos ilustrativos. Esquema ilustrativo, no datos', y=-.03)
    save(fig, 'fig-t-mayuscula.png')

# ---------- U2 ----------
if want('fig-ventana'):
    fig, ax = plt.subplots(figsize=(8.6, 3.8)); clean(ax)
    ax.axhspan(6.5, 9, color=A, alpha=.12); ax.axhspan(3.5, 6.5, color=G, alpha=.14); ax.axhspan(0, 3.5, color=P, alpha=.12)
    x = np.linspace(0, 10, 500); y = 5 + .9 * np.sin(x * 2.1) + np.where((x > 3) & (x < 4.6), 2.3 * np.sin((x - 3) / 1.6 * np.pi), 0) \
        - np.where((x > 6.6) & (x < 8.2), 2.6 * np.sin((x - 6.6) / 1.6 * np.pi), 0)
    ax.plot(x, y, color=INK, lw=2)
    ax.text(10.15, 7.75, 'Hiperactivación\nansiedad, pánico, ira,\nrevivencias', fontsize=8, color=A, va='center', weight='bold')
    ax.text(10.15, 5.0, 'Ventana de tolerancia\nse puede sentir y pensar\na la vez', fontsize=8, color='#2F6E48', va='center', weight='bold')
    ax.text(10.15, 1.75, 'Hipoactivación\nembotamiento, desconexión,\ndisociación', fontsize=8, color=P, va='center', weight='bold')
    ax.set_xlim(0, 13.6); ax.set_ylim(0, 9); ax.set_xticks([]); ax.set_yticks([]); ax.set_ylabel('Activación'); ax.set_xlabel('Tiempo en sesión')
    note(ax, 'Esquema a partir de Siegel (1999). Esquema ilustrativo, no datos', y=-.12)
    save(fig, 'fig-ventana.png')

if want('fig-defensa'):
    fig, ax = canvas(10, 2.9, 20, 5)
    st = [('Alerta\ny orientación', Y, INK), ('Lucha\no huida', A, 'white'), ('Congelación\n(inmovilidad tensa)', V, 'white'), ('Colapso\n(inmovilidad flácida)', P, 'white')]
    for i, (t, c, tc) in enumerate(st):
        x = 2.5 + i * 5; box(ax, x, 3.0, 4.0, 1.6, t, c, 9, tc=tc)
        if i < 3: arr(ax, (x + 2.05, 3.0), (x + 2.95, 3.0))
    ax.annotate('', xy=(19, .9), xytext=(1, .9), arrowprops=dict(arrowstyle='-|>', color=MUTE, lw=1.4))
    txt(ax, 10, .45, 'cuando la amenaza es mayor y escapar parece imposible', 8.2, MUTE, style='italic')
    note(ax, 'Esquema a partir de la cascada defensiva (Kozlowska et al., 2015). Esquema ilustrativo, no datos', y=-.04)
    save(fig, 'fig-defensa.png')

# ---------- U3 ----------
if want('fig-linea-tiempo'):
    ev = [('1987', 'Relato del\npaseo de\nShapiro', MUTE), ('1989', 'Primer estudio\n(N = 22)', P), ('Inicio años 90', 'De EMD\na EMDR', P),
          ('1995', '1.ª edición\ndel manual', V), ('2000', 'Crítica de\nHerbert et al.', A), ('2013', 'Guía de la OMS ·\nLee y Cuijpers', G),
          ('2018–19', 'NICE · ISTSS ·\nmuere Shapiro', G), ('2020', 'Lewis et al. ·\nMavranezouli', P), ('2023–25', 'VA/DoD ·\nAPA (condicional)', V)]
    fig, ax = canvas(10.4, 3.5, 19, 6)
    ax.plot([.4, 18.6], [3, 3], color=MUTE, lw=2)
    for i, (y, t, c) in enumerate(ev):
        x = 1.2 + i * 2.07; up = i % 2 == 0
        ax.plot([x, x], [3, 3.9 if up else 2.1], color=c, lw=1.2); ax.add_patch(Circle((x, 3), .14, color=c, zorder=3))
        txt(ax, x, 2.55 if up else 3.45, y, 8.2, c, weight='bold')
        box(ax, x, 4.75 if up else 1.25, 2.0, 1.45, t, c, 7.4)
    note(ax, 'Fechas de las fuentes citadas en el texto. Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-linea-tiempo.png')

if want('fig-emd-emdr'):
    fig, ax = canvas(9.4, 3.6, 18, 7)
    box(ax, 4.2, 5.9, 7.4, 1.0, 'EMD (1989)', MUTE, 10)
    box(ax, 13.6, 5.9, 7.6, 1.0, 'EMDR (desde principios de los noventa)', P, 10)
    l = ['Recuerdo perturbador', 'Movimientos oculares', 'Meta: desensibilizar', 'Medida: SUD']
    r = ['Recuerdo + creencia negativa + cuerpo', 'Estimulación bilateral (ojos, tacto, sonido)', 'Meta: reprocesar e integrar', 'Medidas: SUD y VOC · 8 fases · 3 vertientes']
    for i, (a, b) in enumerate(zip(l, r)):
        y = 4.6 - i * 1.05
        box(ax, 4.2, y, 7.0, .8, a, SOFT, 8.4, tc=INK, bold=False); box(ax, 13.6, y, 7.6, .8, b, '#E6EEF4', 8.4, tc=INK, bold=False)
    arr(ax, (8.1, 3.0), (9.5, 3.0), A, lw=2.2, ms=16)
    note(ax, y=-.03); save(fig, 'fig-emd-emdr.png')

# ---------- U4 ----------
if want('fig-pai-redes'):
    fig, axs = plt.subplots(1, 2, figsize=(9.4, 3.9))
    rng = np.random.default_rng(7)
    for k, ax in enumerate(axs):
        ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis('off')
        if k == 0: pts = rng.uniform(1.2, 8.8, size=(15, 2))
        else:
            pts = rng.uniform([.8, .8], [6.2, 6.6], size=(13, 2))
        thr = 3.4
        for i in range(len(pts)):
            for j in range(i + 1, len(pts)):
                if np.hypot(*(pts[i] - pts[j])) < thr: ax.plot(*zip(pts[i], pts[j]), color=G if k == 0 else MUTE, lw=1, alpha=.7)
        ax.scatter(pts[:, 0], pts[:, 1], s=60, color=G if k == 0 else MUTE, zorder=3)
        if k == 1:
            ax.add_patch(Circle((7.9, 7.6), 1.9, color=A, alpha=.15)); ax.add_patch(Circle((7.9, 7.6), 1.9, fill=False, ec=A, lw=1.6, ls='--'))
            txt(ax, 7.9, 7.6, 'recuerdo aislado:\nimagen, miedo,\n«es culpa mía»,\nnudo en el\nestómago', 7.2, A, weight='bold')
        ax.set_title(['Recuerdo integrado en redes adaptativas', 'Recuerdo almacenado de forma disfuncional'][k], fontsize=9.6, color=[G, A][k], weight='bold')
    note(axs[0], 'Modelo PAI (Shapiro, 2018). Esquema ilustrativo, no datos', y=-.06)
    save(fig, 'fig-pai-redes.png')

if want('fig-tres-tiempos'):
    fig, ax = canvas(9.6, 3.0, 19, 5.4)
    box(ax, 3.2, 3.2, 5.2, 1.8, 'PASADO\nrecuerdo no procesado\n(p. ej., accidente)', A, 8.6)
    box(ax, 9.5, 3.2, 5.2, 1.8, 'PRESENTE\ndisparadores actuales\n(frenazo, sirena)', V, 8.6)
    box(ax, 15.8, 3.2, 5.2, 1.8, 'FUTURO\nanticipación y evitación\n(no volver a conducir)', P, 8.6)
    arr(ax, (5.9, 3.2), (6.8, 3.2)); arr(ax, (12.2, 3.2), (13.1, 3.2))
    for x in (3.2, 9.5, 15.8): arr(ax, (x, 1.0), (x, 2.2), G)
    txt(ax, 9.5, .55, 'Las tres vertientes del protocolo: se procesa cada tiempo', 8.4, '#2F6E48', weight='bold')
    note(ax, 'Ejemplo ilustrativo. Esquema ilustrativo, no datos', y=-.04); save(fig, 'fig-tres-tiempos.png')

# ---------- U5 ----------
if want('fig-memoria-trabajo'):
    fig, ax = canvas(9.4, 3.9, 18, 7.5)
    box(ax, 9, 6.6, 6.4, 1.0, 'Memoria de trabajo: capacidad limitada', P, 9.4)
    box(ax, 4.0, 4.2, 5.6, 1.6, 'Tarea 1\nmantener la imagen\ndel recuerdo', A, 8.6)
    box(ax, 14.0, 4.2, 5.6, 1.6, 'Tarea 2\nseguir los dedos\n(o contar, dibujar…)', V, 8.6)
    arr(ax, (4.0, 5.05), (7.0, 6.1)); arr(ax, (14.0, 5.05), (11.0, 6.1))
    txt(ax, 9, 4.2, 'compiten\npor los mismos\nrecursos', 8.4, INK, weight='bold')
    box(ax, 9, 1.6, 12, 1.4, 'La imagen se mantiene peor → menos vívida y menos emotiva\nal volver a guardarse, se recuerda así en adelante', G, 8.6)
    arr(ax, (9, 3.3), (9, 2.4))
    note(ax, 'A partir de Andrade et al. (1997) y van den Hout y Engelhard (2012). Esquema ilustrativo, no datos', y=-.03)
    save(fig, 'fig-memoria-trabajo.png')

if want('fig-carga'):
    fig, ax = plt.subplots(figsize=(6.4, 3.4)); clean(ax)
    x = np.linspace(0, 10, 300); y = np.exp(-((x - 5.2) / 2.6) ** 2)
    ax.plot(x, y, color=P, lw=2.6)
    ax.axvspan(0, 2.2, color=MUTE, alpha=.08); ax.axvspan(8.2, 10, color=A, alpha=.08)
    ax.text(1.1, .2, 'poca carga:\npoco efecto', ha='center', fontsize=8, color=MUTE)
    ax.text(5.2, 1.06, 'carga intermedia', ha='center', fontsize=8.4, color=P, weight='bold')
    ax.text(9.1, .3, 'carga excesiva:\nno se puede\nrecordar', ha='center', fontsize=8, color=A)
    ax.set_ylim(0, 1.2); ax.set_xticks([]); ax.set_yticks([])
    ax.set_xlabel('Exigencia de la doble tarea'); ax.set_ylabel('Reducción de viveza\ny emoción')
    note(ax, 'Predicción de la hipótesis de la memoria de trabajo. Esquema ilustrativo, no datos', y=-.22)
    save(fig, 'fig-carga.png')

if want('fig-baek'):
    fig, ax = canvas(9.4, 3.2, 18, 6)
    box(ax, 2.4, 3.2, 3.8, 1.6, 'Estimulación\nbilateral alterna\n(luces)', Y, 8.6, tc=INK)
    box(ax, 7.0, 3.2, 3.4, 1.6, 'Colículo\nsuperior', P, 9)
    box(ax, 11.4, 3.2, 3.6, 1.6, 'Tálamo\nmediodorsal', V, 9)
    box(ax, 16.0, 3.2, 3.6, 1.6, 'Amígdala\nbasolateral', A, 9)
    arr(ax, (4.35, 3.2), (5.25, 3.2)); arr(ax, (8.75, 3.2), (9.55, 3.2))
    ax.add_patch(FancyArrowPatch((13.25, 3.2), (14.15, 3.2), arrowstyle='-[', mutation_scale=10, color=INK, lw=1.6))
    txt(ax, 13.7, 3.75, 'inhibe', 8, INK, style='italic')
    txt(ax, 16.0, 1.7, 'menos respuesta\nde miedo', 8.4, A, weight='bold')
    txt(ax, 9, 5.5, 'Ratones (Baek et al., 2019): un modelo animal, no el EMDR humano', 8.6, INK, weight='bold')
    note(ax, y=-.04); save(fig, 'fig-baek.png')

if want('fig-mo-debate'):
    fig, ax = canvas(9.4, 3.4, 18, 6.6)
    box(ax, 4.4, 5.5, 8.0, 1.0, 'Davidson y Parker (2001) · 34 estudios', A, 9)
    box(ax, 13.6, 5.5, 8.0, 1.0, 'Lee y Cuijpers (2013) · 15 ensayos clínicos', G, 9)
    box(ax, 4.4, 3.5, 8.0, 2.2, 'EMDR no supera a otras\ntécnicas de exposición.\nLos movimientos oculares\nparecen innecesarios.', SOFT, 8.6, tc=INK, bold=False)
    box(ax, 13.6, 3.5, 8.0, 2.2, 'Los movimientos oculares añaden\nun efecto moderado (d ≈ 0,41)\nen clínica, mayor en laboratorio.\nCritican la ponderación anterior.', SOFT, 8.6, tc=INK, bold=False)
    box(ax, 9, .9, 16.8, 1.0, 'Hoy: el núcleo es recordar con atención dual; la tarea concreta aporta poco o algo', P, 8.8)
    save(fig, 'fig-mo-debate.png')

# ---------- U6 ----------
if want('fig-forest'):
    rows = [('EMDR', -1.23, -1.69, -.76, 11, 415, A), ('TCC-T (todas)', -1.32, -1.57, -1.08, 51, 1380, P), ('Exposición prolongada', -1.59, -2.05, -1.13, 12, 772, P),
            ('Terapia cognitiva', -1.33, -1.80, -.86, 4, 189, P), ('Procesamiento cognitivo', -1.03, -1.45, -.61, 4, 298, P), ('Exposición narrativa', -1.06, -1.61, -.52, 8, 241, P)]
    fig, axs = plt.subplots(2, 1, figsize=(8.4, 4.8), gridspec_kw={'height_ratios': [6, 1.6]})
    ax = axs[0]; clean(ax)
    for i, (l, m, lo, hi, k, n, c) in enumerate(rows):
        y = len(rows) - i
        ax.plot([lo, hi], [y, y], color=c, lw=2); ax.plot([m], [y], 's', color=c, ms=8)
        ax.text(-3.75, y, l, va='center', ha='left', fontsize=8.6, weight='bold' if i == 0 else 'normal')
        ax.text(.35, y, f'{dec(m)} ({dec(lo)} a {dec(hi)}) · k = {k}, N = {n}'.replace('-', '−'), va='center', fontsize=7.8)
    ax.axvline(0, color=MUTE, lw=1); ax.axvline(-.8, color=MUTE, ls=':', lw=1); ax.text(-.8, 6.75, 'umbral clínico', fontsize=7, color=MUTE, ha='center')
    ax.set_xlim(-3.8, 2.6); ax.set_ylim(.4, 7); ax.set_yticks([]); ax.set_xticks([-2, -1.5, -1, -.5, 0]); comma(ax.xaxis)
    ax.set_title('Frente a lista de espera o tratamiento habitual (DME, IC 95 %)', fontsize=9.4)
    ax2 = axs[1]; clean(ax2)
    ax2.plot([-.55, .21], [1, 1], color=A, lw=2); ax2.plot([-.17], [1], 's', color=A, ms=8)
    ax2.text(-3.75, 1, 'EMDR frente a TCC-T', va='center', fontsize=8.6, weight='bold'); ax2.text(.35, 1, '−0,17 (−0,55 a 0,21) · k = 10, N = 387', va='center', fontsize=7.8)
    ax2.axvline(0, color=MUTE, lw=1); ax2.set_xlim(-3.8, 2.6); ax2.set_ylim(.4, 1.6); ax2.set_yticks([]); ax2.set_xticks([-2, -1.5, -1, -.5, 0]); comma(ax2.xaxis)
    ax2.set_xlabel('Diferencia de medias estandarizada (negativo = mejor el tratamiento)')
    note(ax2, 'Datos: Lewis et al. (2020), 114 ECA, N = 8171', y=-1.25)
    save(fig, 'fig-forest.png')

if want('fig-guias'):
    table('fig-guias.png', ['Guía', 'Año', 'Adultos', 'Niños y adolescentes'],
          [['OMS', '2013', 'Considerar (estándar)', 'Considerar (estándar)'], ['NICE (NG116)', '2018', 'Ofrecer tras trauma no bélico, > 3 meses', 'Solo si no responde a TCC-T'],
           ['ISTSS', '2019', 'Recomendación fuerte', 'Recomendación fuerte'], ['VA/DoD', '2023', 'Recomendación fuerte', '(guía de adultos)'],
           ['APA', '2025', 'Condicional (como en 2017)', '(guía de adultos)']], [3.0, 1.3, 5.6, 4.6], [P, P, A, G], w=8.8)

# ---------- U7 ----------
if want('fig-ocho-fases'):
    fs = [('1', 'Historia y plan', P), ('2', 'Preparación', P), ('3', 'Evaluación\ndel objetivo', V), ('4', 'Desensibilización', A),
          ('5', 'Instalación', A), ('6', 'Examen\ncorporal', A), ('7', 'Cierre', G), ('8', 'Reevaluación', G)]
    fig, ax = canvas(10.4, 3.0, 20.8, 5.6)
    for i, (n, t, c) in enumerate(fs):
        x = 1.3 + i * 2.6
        ax.add_patch(Circle((x, 3.8), .6, color=c)); txt(ax, x, 3.8, n, 12, 'white', weight='bold')
        txt(ax, x, 2.4, t, 8.2, INK, weight='bold')
        if i < 7: arr(ax, (x + .65, 3.8), (x + 1.95, 3.8), MUTE)
    for a, b, t, c in [(0, 2, 'Antes de procesar', P), (2, 6, 'Procesamiento del recuerdo', A), (6, 8, 'Cerrar y comprobar', G)]:
        x0, x1 = 1.3 + a * 2.6 - .8, 1.3 + (b - 1) * 2.6 + .8
        ax.plot([x0, x1], [1.2, 1.2], color=c, lw=3); txt(ax, (x0 + x1) / 2, .65, t, 8.4, c, weight='bold')
    note(ax, 'Protocolo estándar (Shapiro, 2018). Esquema ilustrativo, no datos', y=-.04)
    save(fig, 'fig-ocho-fases.png')

if want('fig-ebl'):
    fig, ax = canvas(9.6, 3.2, 19, 6.2)
    for i, (t, d, c) in enumerate([('Visual', 'seguir los dedos o\nuna barra de luz\nde lado a lado', P), ('Táctil', 'golpecitos alternos en\nmanos o rodillas;\nabrazo de la mariposa', G),
                                   ('Auditiva', 'tonos alternos\ncon auriculares', V)]):
        x = 3.3 + i * 6.2; box(ax, x, 4.8, 5.2, 1.0, t, c, 10); box(ax, x, 2.9, 5.2, 2.0, d, SOFT, 8.6, tc=INK, bold=False)
    txt(ax, 9.5, .8, 'Tandas de duración variable, ajustadas a la persona; la modalidad se elige según tolerancia y necesidad', 8.2, MUTE, style='italic')
    note(ax, y=-.04); save(fig, 'fig-ebl.png')

if want('fig-vertientes'):
    fig, ax = canvas(9.6, 3.6, 19, 7)
    cols = [('1 · Pasado', 'Recuerdos que sostienen\nel problema: el primero,\nel peor, el más reciente', A),
            ('2 · Presente', 'Situaciones actuales que\ntodavía disparan\nel malestar', V), ('3 · Futuro', 'Plantilla de futuro:\nafrontar con éxito una\nsituación que llegará', G)]
    for i, (t, d, c) in enumerate(cols):
        x = 3.3 + i * 6.2; box(ax, x, 5.6, 5.2, 1.0, t, c, 10); box(ax, x, 3.4, 5.2, 2.5, d, SOFT, 8.6, tc=INK, bold=False)
        if i < 2: arr(ax, (x + 2.7, 5.6), (x + 3.5, 5.6))
    txt(ax, 9.5, 1.1, 'Orden habitual: primero el pasado; después presente y futuro', 8.6, INK, weight='bold')
    note(ax, y=-.04); save(fig, 'fig-vertientes.png')

# ---------- U8 ----------
if want('fig-mapa-objetivos'):
    fig, ax = canvas(9.8, 3.2, 20, 6.2)
    ax.plot([1, 19], [3, 3], color=MUTE, lw=2.4); txt(ax, 1, 2.4, 'infancia', 8, MUTE); txt(ax, 19, 2.4, 'hoy', 8, MUTE)
    for x, t, c in [(4, 'Recuerdo índice\n(el primero)', A), (10.5, 'El peor', A), (16, 'El más reciente', A)]:
        ax.add_patch(Circle((x, 3), .3, color=c, zorder=3)); box(ax, x, 4.6, 3.6, 1.2, t, c, 8.4)
    for x in (7, 13): ax.add_patch(Circle((x, 3), .18, color=MUTE, zorder=3))
    box(ax, 17.6, .9, 3.6, 1.0, 'Disparador actual', V, 8.4)
    arr(ax, (16.3, 1.0), (4.3, 2.7), P, ls='--', rad=-.12)
    txt(ax, 9.5, 2.1, '«flotar hacia atrás»: ¿cuándo sentiste esto antes?', 8.2, P, style='italic')
    note(ax, y=-.04); save(fig, 'fig-mapa-objetivos.png')

# ---------- U9 ----------
if want('fig-lugar-seguro'):
    pasos = [('1', 'Imagen de un lugar\nde calma', P), ('2', 'Emociones y\nsensaciones', P), ('3', 'Palabra clave', V), ('4', 'Tandas cortas\ny lentas', G), ('5', 'Evocarlo con la\npalabra, sin ayuda', G), ('6', 'Probar con una\nmolestia leve', Y)]
    fig, ax = canvas(10.4, 2.7, 21, 5)
    for i, (n, t, c) in enumerate(pasos):
        x = 1.8 + i * 3.5; box(ax, x, 2.8, 3.0, 1.9, t, c, 8.2, tc='white' if c != Y else INK)
        ax.add_patch(Circle((x - 1.3, 3.65), .32, color='white', ec=c, lw=1.4, zorder=4)); txt(ax, x - 1.3, 3.65, n, 8.4, c, weight='bold', zorder=5)
        if i < 5: arr(ax, (x + 1.55, 2.8), (x + 1.95, 2.8))
    txt(ax, 10.5, .7, 'Si aparece material negativo: parar y elegir otro recurso', 8.2, A, style='italic')
    note(ax, y=-.04); save(fig, 'fig-lugar-seguro.png')

# ---------- U10 ----------
if want('fig-ficha-fase3'):
    it = [('Imagen', '¿Qué imagen representa la peor parte?', P), ('Cognición negativa', '¿Qué dice ahora de ti? «No tengo control»', A),
          ('Cognición positiva', '¿Qué te gustaría creer? «Ahora estoy a salvo»', G), ('VOC · 1 a 7', '¿Cómo de verdadera la sientes ahora?', G),
          ('Emoción', '¿Qué emoción notas al juntarlo todo?', V), ('SUD · 0 a 10', '¿Cuánta perturbación sientes ahora?', A), ('Cuerpo', '¿Dónde lo notas en el cuerpo?', V)]
    fig, ax = canvas(8.6, 4.6, 17, 9.4)
    for i, (t, q, c) in enumerate(it):
        y = 8.6 - i * 1.25
        box(ax, 3.0, y, 5.2, .95, f'{i + 1} · {t}', c, 8.6); box(ax, 11.0, y, 10.4, .95, q, SOFT, 8.4, tc=INK, bold=False)
    note(ax, 'Orden de la fase 3 (Shapiro, 2018); ejemplos ilustrativos. Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-ficha-fase3.png')

if want('fig-cogniciones'):
    table('fig-cogniciones.png', ['Tema', 'Cognición negativa', 'Cognición positiva'],
          [['Responsabilidad', '«Soy culpable» · «No valgo»', '«Hice lo que pude» · «Valgo»'], ['Seguridad', '«Estoy en peligro»', '«Ya pasó; ahora estoy a salvo»'],
           ['Control y elección', '«No tengo control»', '«Ahora puedo elegir»']], [3.6, 5.4, 5.6], [P, A, G], w=8.4)

# ---------- U11 ----------
if want('fig-canales'):
    fig, ax = canvas(8.6, 4.2, 16, 8)
    box(ax, 8, 4, 3.4, 1.4, 'Recuerdo\nobjetivo', A, 9.4)
    ch = [(3, 6.6, 'imagen que\ncambia', P), (13, 6.6, 'otro recuerdo\nrelacionado', V), (2.6, 1.6, 'sensación\ncorporal', G), (13.4, 1.6, 'emoción\no idea nueva', Y)]
    for x, y, t, c in ch:
        box(ax, x, y, 3.2, 1.3, t, c, 8.2, tc='white' if c != Y else INK)
        arr(ax, (8 + (x - 8) * .25, 4 + (y - 4) * .3), (x - (x - 8) * .25, y - (y - 4) * .3), MUTE, rad=.2)
        arr(ax, (x - (x - 8) * .3, y - (y - 4) * .45), (8 + (x - 8) * .3, 4 + (y - 4) * .45), P, ls='--', rad=.2)
    txt(ax, 8, .4, 'Línea continua: el proceso se abre a asociaciones · discontinua: volver al objetivo y medir el SUD', 7.8, MUTE, style='italic')
    note(ax, y=-.04); save(fig, 'fig-canales.png')

if want('fig-sud'):
    fig, ax = plt.subplots(figsize=(7.4, 3.2)); clean(ax)
    s = [7, 8, 8, 6, 7, 5, 6, 4, 3, 3, 2, 1, 0, 0]
    ax.plot(range(1, len(s) + 1), s, 'o-', color=A, lw=2.2, ms=5)
    ax.set_xlabel('Tandas de estimulación bilateral'); ax.set_ylabel('SUD (0–10)'); ax.set_ylim(-.3, 10); ax.set_xticks([])
    ax.annotate('puede subir al\nprincipio (abreacción)', xy=(2.5, 8), xytext=(4.6, 9.3), fontsize=8, color=INK, arrowprops=dict(arrowstyle='->', color=MUTE))
    ax.annotate('SUD 0: pasar\na la instalación', xy=(13, 0), xytext=(9.6, 3.4), fontsize=8, color=G, arrowprops=dict(arrowstyle='->', color=G))
    note(ax, 'Curva inventada para ilustrar. Esquema ilustrativo, no datos', y=-.2); save(fig, 'fig-sud.png')

# ---------- U12 ----------
if want('fig-cierre'):
    fig, ax = canvas(9.6, 4.0, 19, 8)
    box(ax, 9.5, 7.0, 6.4, 1.0, 'Final de la fase 4: ¿SUD 0 (o 1 ecológico)?', P, 8.8)
    box(ax, 4.5, 5.0, 5.6, 1.0, 'Sí → Fase 5: instalar la CP\nhasta VOC 7', G, 8.4)
    box(ax, 14.5, 5.0, 5.6, 1.0, 'No → sesión incompleta', A, 8.6)
    box(ax, 4.5, 3.2, 5.6, 1.0, 'Fase 6: examen corporal', G, 8.4)
    box(ax, 4.5, 1.4, 5.6, 1.0, 'Fase 7: cierre completo', G, 8.4)
    box(ax, 14.5, 2.6, 6.8, 2.6, 'No instalar la CP\nRecursos: contenedor,\nlugar seguro, anclaje\nAvisar de que el proceso\npuede seguir · registro', SOFT, 8.2, tc=INK, bold=False)
    arr(ax, (8.2, 6.5), (5.6, 5.55)); arr(ax, (10.8, 6.5), (13.4, 5.55)); arr(ax, (4.5, 4.45), (4.5, 3.75)); arr(ax, (4.5, 2.65), (4.5, 1.95)); arr(ax, (14.5, 4.45), (14.5, 3.95))
    note(ax, y=-.03); save(fig, 'fig-cierre.png')

# ---------- U13 ----------
if want('fig-plantilla'):
    pasos = [('Situación futura\nconcreta', P), ('Imaginarla con\nla CP', G), ('«Película» de\nprincipio a fin', V), ('Si surge malestar:\ntandas', A), ('Ensayo hasta\nverla con calma', G)]
    fig, ax = canvas(10, 2.6, 20, 4.6)
    for i, (t, c) in enumerate(pasos):
        x = 2 + i * 4; box(ax, x, 2.5, 3.4, 1.8, t, c, 8.4)
        if i < 4: arr(ax, (x + 1.75, 2.5), (x + 2.25, 2.5))
    txt(ax, 10, .55, 'Ejemplo: volver a conducir por la carretera del accidente', 8.2, MUTE, style='italic')
    note(ax, y=-.04); save(fig, 'fig-plantilla.png')

# ---------- U14 ----------
if want('fig-fases-directo'):
    fig, ax = canvas(9.8, 3.6, 20, 7)
    txt(ax, 1.0, 5.4, 'Por fases', 9.4, V, weight='bold', ha='left')
    box(ax, 7.2, 5.4, 6.6, 1.1, 'Estabilización larga (meses)', V, 8.6); box(ax, 13.2, 5.4, 4.6, 1.1, 'Procesamiento', A, 8.6); box(ax, 17.6, 5.4, 3.4, 1.1, 'Integración', G, 8.6)
    txt(ax, 1.0, 3.0, 'Directo', 9.4, P, weight='bold', ha='left')
    box(ax, 5.4, 3.0, 3.0, 1.1, 'Preparación', P, 8.6); box(ax, 10.4, 3.0, 6.2, 1.1, 'Procesamiento centrado en el trauma', A, 8.6)
    box(ax, 15.6, 3.0, 3.4, 1.1, 'Seguimiento', G, 8.6)
    box(ax, 10, .9, 18, 1.0, 'Evidencia: no se ha demostrado que la estabilización larga sea necesaria (de Jongh et al., 2016)', SOFT, 8.4, tc=INK, bold=False)
    note(ax, 'Duraciones esquemáticas. Esquema ilustrativo, no datos', y=-.03); save(fig, 'fig-fases-directo.png')

# ---------- U15 ----------
if want('fig-disociacion'):
    table('fig-disociacion.png', ['Señal en sesión', 'Respuesta del terapeuta'],
          [['Mirada fija, no responde', 'Llamarle por su nombre, orientar al aquí y ahora'], ['Dice «no siento nada» o «lo veo lejos»', 'Comprobar presencia: ¿dónde estás ahora?'],
           ['Voz o postura de otra edad', 'Parar las tandas y anclar con los sentidos'], ['Somnolencia brusca', 'Tandas más cortas; abrir los ojos; moverse'],
           ['Pierde el hilo, lagunas', 'Reducir la carga; valorar adaptar el plan']], [7.4, 8.2], [V, G], w=8.8)

# ---------- U16 ----------
if want('fig-semaforo'):
    it = [('TEPT en adultos', 'evidencia sólida; en las guías', G), ('TEPT en niños y adolescentes', 'eficaz; menos ensayos', G),
          ('Ansiedad, fobias, pánico', 'resultados positivos, calidad baja', Y), ('Depresión, dolor, adicciones', 'evidencia preliminar y heterogénea', A),
          ('Protocolos grupales y técnica Flash', 'estudios pequeños o sin control', MUTE)]
    fig, ax = canvas(8.8, 3.8, 17, 7.6)
    for i, (t, d, c) in enumerate(it):
        y = 6.6 - i * 1.4
        ax.scatter([1.0], [y], s=420, color=c); txt(ax, 2.0, y, t, 9, INK, weight='bold', ha='left'); txt(ax, 10.0, y, d, 8.6, INK, ha='left')
    note(ax, 'Valoración global a partir de Cuijpers et al. (2020) y las guías citadas', y=-.03)
    save(fig, 'fig-semaforo.png')
