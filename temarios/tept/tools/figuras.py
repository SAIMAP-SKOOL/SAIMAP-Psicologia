"""Figuras propias del temario de Trastorno de Estrés Postraumático. python3 tools/figuras.py → img/*"""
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
if want('fig-historia'):
    ev = [('s. XIX', '«Railway spine»\n(Erichsen)', MUTE), ('1889', 'Neurosis\ntraumática\n(Oppenheim)', MUTE), ('1915', 'Shell shock\n(Myers)', V),
          ('1952', 'DSM-I: «gross\nstress reaction»', P), ('1980', 'DSM-III:\nentra el TEPT', A), ('1994', 'DSM-IV: criterio\nA2 y TEA', P),
          ('2013', 'DSM-5: capítulo\npropio, 4 grupos', P), ('2019/22', 'CIE-11: TEPT\ny TEPT complejo', G), ('2022', 'DSM-5-TR: duelo\nprolongado', P)]
    fig, ax = canvas(10, 3.4, 19, 6)
    ax.plot([.4, 18.6], [3, 3], color=MUTE, lw=2)
    for i, (y, t, c) in enumerate(ev):
        x = 1.2 + i * 2.07; up = i % 2 == 0
        ax.plot([x, x], [3, 3.9 if up else 2.1], color=c, lw=1.2); ax.add_patch(Circle((x, 3), .14, color=c, zorder=3))
        txt(ax, x, 2.55 if up else 3.45, y, 8.4, c, weight='bold')
        box(ax, x, 4.75 if up else 1.25, 2.0, 1.45, t, c, 7.6, tc='white' if c != Y else INK)
    note(ax, y=-.02)
    save(fig, 'fig-historia.png')

# ---------- U2 ----------
if want('fig-sga'):
    fig, ax = plt.subplots(figsize=(6.4, 3.2)); clean(ax)
    x = np.linspace(0, 10, 400)
    y = np.where(x < 1, 1 - .6 * np.sin(np.pi * x), 1)
    y = np.where((x >= 1) & (x < 2.2), 1 + .7 * (x - 1) / 1.2, y)
    y = np.where((x >= 2.2) & (x < 7), 1.7, y)
    y = np.where(x >= 7, 1.7 - 1.3 * np.clip((x - 7) / 3, 0, None) ** 1.3, y)
    ax.plot(x, y, color=A, lw=2.6); ax.axhline(1, color=MUTE, ls='--', lw=1); ax.text(4.6, .9, 'nivel normal de resistencia', ha='center', fontsize=7.8, color=MUTE)
    for a, b, t, c in [(0, 2.2, 'Alarma', V), (2.2, 7, 'Resistencia', P), (7, 10, 'Agotamiento', A)]:
        ax.axvspan(a, b, color=c, alpha=.08); ax.text((a + b) / 2, 2.0, t, ha='center', fontsize=9.5, color=c, weight='bold')
    ax.set_ylim(0, 2.2); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Tiempo de exposición al estresor'); ax.set_ylabel('Resistencia')
    note(ax, y=-.2); save(fig, 'fig-sga.png')

if want('fig-lazarus'):
    fig, ax = canvas(10, 3.6, 20, 7)
    box(ax, 1.8, 3.8, 3.0, 1.4, 'Situación\n(estresor\npotencial)', MUTE, 8.4)
    box(ax, 6.0, 3.8, 3.6, 2.2, 'Evaluación primaria\n¿Me afecta?\nirrelevante · benigna ·\nestresante (daño-pérdida,\namenaza, desafío)', P, 7.8)
    box(ax, 10.4, 3.8, 3.4, 2.2, 'Evaluación secundaria\n¿Qué puedo hacer?\nrecursos y opciones\nde afrontamiento', V, 7.8)
    box(ax, 14.6, 5.0, 3.4, 1.2, 'Centrado en el problema', G, 8)
    box(ax, 14.6, 2.6, 3.4, 1.2, 'Centrado en la emoción', Y, 8, tc=INK)
    txt(ax, 14.6, 3.8, 'Afrontamiento', 8.6, INK, weight='bold')
    box(ax, 18.4, 3.8, 2.6, 1.4, 'Resultado\n(adaptación o\nmalestar)', A, 8)
    arr(ax, (3.3, 3.8), (4.2, 3.8)); arr(ax, (7.8, 3.8), (8.7, 3.8)); arr(ax, (12.1, 4.2), (12.9, 5.0)); arr(ax, (12.1, 3.4), (12.9, 2.6))
    arr(ax, (16.3, 5.0), (17.4, 4.2)); arr(ax, (16.3, 2.6), (17.4, 3.4))
    arr(ax, (18.4, 3.0), (6.0, 2.6), MUTE, ls='--', rad=-.25); txt(ax, 12.3, .55, 'Reevaluación', 8.4, MUTE, style='italic')
    note(ax, 'Esquema a partir de Lazarus y Folkman (1984). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-lazarus.png')

if want('fig-hha'):
    fig, axs = plt.subplots(1, 2, figsize=(9.4, 4.4))
    for k, (ax, tit) in enumerate(zip(axs, ['Respuesta típica al estrés', 'Patrón descrito en el TEPT'])):
        ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.axis('off'); ax.set_title(tit, weight='bold', color=P if k == 0 else A)
        box(ax, 4, 8.6, 4.4, 1.1, 'Hipotálamo' + ('\nCRH ↑' if k else '\nCRH'), P, 8.4)
        box(ax, 4, 5.9, 4.4, 1.1, 'Hipófisis\nACTH', V, 8.4)
        box(ax, 4, 3.2, 4.4, 1.1, 'Corteza suprarrenal\n' + ('cortisol normal o bajo\n(en algunos subgrupos)' if k else 'cortisol'), G, 8 if k else 8.4)
        arr(ax, (4, 8.0), (4, 6.5)); arr(ax, (4, 5.3), (4, 3.8))
        arr(ax, (6.3, 3.2), (6.3, 8.6), A, ls='--', rad=.45, lw=2.6 if k else 1.4)
        txt(ax, 9.1, 5.9, 'retroalimentación\nnegativa' + ('\nmás sensible' if k else ''), 7.8, A)
        box(ax, 4, 1.0, 5.8, 1.0, 'Eje simpático: noradrenalina' + (' ↑' if k else ''), Y, 8, tc=INK)
    note(axs[0], y=-.04); save(fig, 'fig-hha.png')

if want('fig-alostasis'):
    fig, axs = plt.subplots(1, 5, figsize=(10, 2.5), sharey=True)
    t = np.linspace(0, 10, 300)
    def pulse(t0, dur=1.2, amp=1, tail=0):
        return amp * np.clip(np.where(t < t0, 0, np.where(t < t0 + dur, (t - t0) / dur, np.exp(-(t - t0 - dur) / (.5 + tail)))), 0, 1)
    cfg = [('Respuesta normal', pulse(1.5), P), ('Estrés repetido', pulse(1) + pulse(3.5) + pulse(6) + pulse(8.5), A),
           ('Sin habituación', pulse(1) + pulse(4.5, amp=1) + pulse(8, amp=1), V), ('Respuesta que no\nse apaga', pulse(1.5, tail=8), A),
           ('Respuesta\ninsuficiente', pulse(1.5, amp=.35), Y)]
    for ax, (ti, y, c) in zip(axs, cfg):
        ax.plot(t, y, color=c, lw=2); ax.set_title(ti, fontsize=8.6); ax.set_xticks([]); ax.set_yticks([]); clean(ax)
        if ti.startswith('Estrés'): pass
    axs[0].set_ylabel('Mediadores\nde estrés'); axs[2].set_xlabel('Tiempo')
    fig.text(.01, .01, 'Esquema a partir de McEwen (1998). Esquema ilustrativo, no datos', fontsize=7.4, color=MUTE); fig.tight_layout(rect=(0, .07, 1, 1)); save(fig, 'fig-alostasis.png')

# ---------- U3 ----------
if want('fig-criterio-a'):
    fig, ax = canvas(10, 4.4, 20, 9)
    box(ax, 10, 8, 13, 1.3, 'Suceso con muerte real o amenaza de muerte, lesión grave o violencia sexual', A, 9)
    vias = [('1. Experiencia\ndirecta', 'le ocurre a la\npropia persona'), ('2. Presencia\ndirecta', 'lo ve en persona\nmientras le ocurre a otro'),
            ('3. Conocimiento', 'le ocurre a un familiar o\namigo íntimo (si es muerte:\nviolenta o accidental)'), ('4. Exposición\nlaboral', 'repetida o extrema a\ndetalles aversivos\n(socorristas, policías)')]
    for i, (t1, t2) in enumerate(vias):
        x = 2.6 + i * 4.95
        arr(ax, (10, 7.3), (x, 5.9), MUTE)
        box(ax, x, 5.2, 4.3, 1.3, t1, P, 8.6); box(ax, x, 3.3, 4.3, 1.9, t2, SOFT, 7.8, tc=INK, bold=False)
    box(ax, 10, .9, 16, 1.1, 'No cumplen el criterio: exposición solo por televisión, redes o fotos (salvo por trabajo) · muerte natural de un ser querido', '#DDE2E5', 8, tc=INK, bold=False)
    note(ax, y=-.02); save(fig, 'fig-criterio-a.png')

if want('fig-terr'):
    fig, ax = canvas(8, 2.8, 16, 5)
    ax.add_patch(FancyArrowPatch((.6, 2.4), (15.4, 2.4), arrowstyle='simple,head_width=18,head_length=14,tail_width=8', color='#D9E3EA'))
    box(ax, 3, 2.4, 4.4, 1.9, 'Trauma tipo I\nsuceso único y súbito\n(accidente, atraco)', P, 8.4)
    box(ax, 8.2, 2.4, 4.4, 1.9, 'Trauma tipo II\nrepetido o prolongado\n(abuso, violencia de pareja)', V, 8.4)
    box(ax, 13.3, 2.4, 4.0, 1.9, 'Mayor riesgo de\nTEPT complejo', A, 8.6)
    txt(ax, 8, 4.6, 'Terr (1991) · Herman (1992)', 8.6, MUTE, style='italic')
    note(ax, y=-.02); save(fig, 'fig-terr.png')

if want('fig-embudo'):
    fig, ax = canvas(6.4, 3.8, 12, 7.2)
    for (y, w, t, c) in [(6, 11, '70,4 % de la población ha vivido algún\nsuceso potencialmente traumático', P), (3.7, 7.4, '5,6 % de las personas expuestas\ndesarrolla TEPT', V), (1.4, 4.4, '3,9 % de prevalencia\nvital en la población', A)]:
        ax.add_patch(FancyBboxPatch((6 - w / 2, y - .85), w, 1.7, boxstyle='round,pad=0.02,rounding_size=.2', fc=c, ec='none'))
        txt(ax, 6, y, t, 8.6, 'white', weight='bold')
    arr(ax, (6, 5.1), (6, 4.6), MUTE); arr(ax, (6, 2.8), (6, 2.3), MUTE)
    txt(ax, 6, .05, 'Fuentes: Kessler et al. (2017); Koenen et al. (2017). Encuestas WMH, 24 países', 7.4, MUTE)
    save(fig, 'fig-embudo.png')

# ---------- U4 ----------
if want('fig-plazos'):
    fig, ax = plt.subplots(figsize=(9.6, 3.6))
    rows = [('Trastorno de estrés agudo', 3 / 30, 1, P, '3 días – 1 mes'), ('TEPT', 1, 14, A, '> 1 mes'),
            ('TEPT con expresión retardada', 6, 14, V, 'criterios completos ≥ 6 meses'), ('Trastorno de adaptación (inicio)', 0, 3, G, 'inicio ≤ 3 meses del estresor'),
            ('Duelo prolongado (CIE-11)', 6, 14, Y, '≥ 6 meses tras la muerte'), ('Duelo prolongado (DSM-5-TR, adultos)', 12, 14, T, '≥ 12 meses')]
    for i, (n, a, b, c, l) in enumerate(rows):
        yy = len(rows) - 1 - i; ax.barh(yy, b - a, left=a, color=c, height=.6); ax.text(b + .1 if b < 13 else a + .15, yy, l, va='center', fontsize=7.8, color='white' if b >= 13 else INK, weight='bold' if b >= 13 else 'normal')
    ax.set_yticks(range(len(rows))); ax.set_yticklabels([r[0] for r in rows][::-1], fontsize=8.2)
    ax.set_xticks([0, 1, 3, 6, 12]); ax.set_xticklabels(['0', '1', '3', '6', '12']); ax.set_xlabel('Meses desde el suceso'); ax.set_xlim(0, 14); clean(ax)
    ax.axvline(0, color=INK, lw=1.4)
    note(ax, 'Esquema ilustrativo, no datos. El trastorno de adaptación no debe durar más de 6 meses tras el cese del estresor o sus consecuencias', y=-.2)
    save(fig, 'fig-plazos.png')

# ---------- U5 ----------
if want('fig-sintomas'):
    cols = [('B · Intrusión', P, ['Recuerdos involuntarios', 'Sueños angustiosos', 'Flashbacks', 'Malestar ante señales', 'Reactividad fisiológica'], '≥ 1'),
            ('C · Evitación', V, ['De recuerdos, pensamientos\no sentimientos', 'De recordatorios externos'], '≥ 1'),
            ('D · Cognición y ánimo', A, ['Amnesia de aspectos clave', 'Creencias negativas', 'Culpa distorsionada', 'Estado emocional negativo', 'Pérdida de interés', 'Desapego', 'Sin emociones positivas'], '≥ 2'),
            ('E · Alerta y reactividad', G, ['Irritabilidad o agresión', 'Conducta temeraria', 'Hipervigilancia', 'Sobresalto exagerado', 'Problemas de concentración', 'Alteración del sueño'], '≥ 2')]
    fig, ax = canvas(10, 5, 20, 10)
    for i, (h, c, it, m) in enumerate(cols):
        x = 2.55 + i * 4.95
        box(ax, x, 9.2, 4.6, 1.0, h, c, 9)
        for j, s in enumerate(it):
            box(ax, x, 8.0 - j * .9, 4.5, .78, s, SOFT, 7.6, tc=INK, bold=False, r=.08)
        box(ax, x, .6, 2.2, .8, m, c, 10)
    txt(ax, 10, 1.45, 'Mínimo exigido en el DSM-5-TR (20 síntomas): 1 + 1 + 2 + 2, durante más de un mes', 8.6, INK, weight='bold')
    note(ax, y=-.02); save(fig, 'fig-sintomas.png')

# ---------- U6 ----------
if want('fig-prevalencias'):
    fig, ax = plt.subplots(figsize=(6.4, 3.2)); clean(ax)
    lab = ['EE. UU.\n(Kilpatrick, 2013)', 'Mundo, WMH\n(Koenen, 2017)', 'España\n(Haro, 2006)', 'España\n(Olaya, 2015)']; v = [8.3, 3.9, 1.95, 2.2]
    b = ax.bar(lab, v, color=[P, V, A, A], width=.6)
    for r, x in zip(b, v): ax.text(r.get_x() + r.get_width() / 2, x + .15, pct(x) if x != 1.95 else '1,95 %', ha='center', fontsize=9, weight='bold')
    ax.set_ylabel('Prevalencia vital de TEPT (%)'); ax.set_ylim(0, 9.5); ax.tick_params(axis='x', labelsize=8)
    save(fig, 'fig-prevalencias.png')

if want('fig-dana'):
    fig, axs = plt.subplots(1, 2, figsize=(9, 3.4))
    for ax, tit, lab, v, c in [(axs[0], 'SEDANA-SM (2026): probable TEPT', ['Global', 'Afectación\nmoderada', 'Afectación\nmáxima'], [15.7, 9, 26], [P, Y, A]),
                               (axs[1], 'CEU-UCH (2025): síntomas compatibles', ['Víctimas\ndirectas', 'Víctimas\nindirectas', 'Voluntarios'], [53.6, 37.7, 17.6], [A, V, G])]:
        clean(ax); b = ax.bar(lab, v, color=c, width=.6); ax.set_title(tit, fontsize=9.4); ax.set_ylim(0, max(v) * 1.2); ax.tick_params(axis='x', labelsize=8)
        for r, x in zip(b, v): ax.text(r.get_x() + r.get_width() / 2, x + max(v) * .02, pct(x), ha='center', fontsize=8.8, weight='bold')
    axs[0].set_ylabel('%')
    note(axs[0], 'Cribados con cuestionario («probable TEPT»), no diagnósticos por entrevista', y=-.28)
    save(fig, 'fig-dana.png')

if want('fig-trayectorias'):
    fig, ax = plt.subplots(figsize=(8, 3.8)); clean(ax)
    t = np.linspace(0, 10, 300)
    cur = [('Resiliencia · 65,7 %', 1.2 + .5 * np.exp(-t * 2), G), ('Recuperación · 20,8 %', 1.2 + 5.2 * np.exp(-t / 2.6), P),
           ('Crónica · 10,6 %', 6.4 + .25 * np.sin(t) * 0 - .1 * t / 10, A), ('Demorada · 8,9 %', 1.8 + 4.3 / (1 + np.exp(-(t - 4.5) * 1.1)), V)]
    for (l, y, c), ly in zip(cur, [0.85, 1.75, 6.75, 5.85]):
        ax.plot(t, y, color=c, lw=2.6); ax.text(10.1, ly, l, va='center', fontsize=8.6, color=c, weight='bold')
    ax.set_xlim(0, 13.6); ax.set_ylim(0, 7.5); ax.set_xticks([0]); ax.set_xticklabels(['Suceso']); ax.set_yticks([])
    ax.set_xlabel('Tiempo tras el suceso'); ax.set_ylabel('Gravedad de los síntomas')
    note(ax, 'Formas esquemáticas; porcentajes de Galatzer-Levy, Huang y Bonanno (2018), 54 estudios', y=-.2)
    save(fig, 'fig-trayectorias.png')

if want('fig-renta'):
    fig, ax = plt.subplots(figsize=(5.6, 3)); clean(ax)
    lab = ['Renta alta', 'Renta media-alta', 'Renta baja y\nmedia-baja']; v = [6.9, 3.9, 3.0]
    b = ax.bar(lab, v, color=[P, V, G], width=.55)
    for r, x, s in zip(b, v, ['6,9 %', '≈3,9 %', '3 %']): ax.text(r.get_x() + r.get_width() / 2, x + .12, s, ha='center', fontsize=9, weight='bold')
    ax.set_ylabel('TEPT entre expuestos (%)'); ax.set_ylim(0, 8); ax.tick_params(axis='x', labelsize=8.4)
    note(ax, 'Fuente: Koenen et al. (2017), encuestas WMH', y=-.28); save(fig, 'fig-renta.png')

# ---------- U7 ----------
if want('fig-extincion'):
    fig, ax = plt.subplots(figsize=(8.4, 3.4)); clean(ax)
    def seg(x0, n, y0, y1, c, lab):
        x = np.arange(n) + x0; y = y0 + (y1 - y0) * (1 - np.exp(-np.arange(n) / 2.2)) / (1 - np.exp(-(n - 1) / 2.2))
        ax.plot(x, y, 'o-', color=c, lw=2, ms=4); ax.text(x0 + (n - 1) / 2, 1.08, lab, ha='center', fontsize=8.4, color=c, weight='bold')
    seg(0, 7, .05, .9, A, 'Adquisición'); seg(8, 9, .9, .1, P, 'Extinción')
    for x, y, l in [(19, .62, 'Renovación\n(otro contexto)'), (22, .55, 'Recuperación\nespontánea\n(paso del tiempo)'), (25, .6, 'Restablecimiento\n(estímulo\naversivo suelto)')]:
        ax.plot([x], [y], 'o', color=V, ms=8); ax.plot([x, x], [.1, y], color=V, ls=':', lw=1); ax.text(x, y + .07, l, ha='center', fontsize=7.4, color=V, va='bottom')
    for x in [7.5, 17.5]: ax.axvline(x, color=MUTE, ls='--', lw=.8)
    ax.set_ylim(0, 1.25); ax.set_xlim(-1, 27); ax.set_xticks([]); ax.set_yticks([]); ax.set_ylabel('Respuesta de miedo'); ax.set_xlabel('Ensayos')
    note(ax, y=-.18); save(fig, 'fig-extincion.png')

if want('fig-circuito'):
    fig, ax = canvas(7, 4.2, 14, 8.4)
    box(ax, 3.4, 6.6, 5.6, 1.7, 'Corteza prefrontal medial\ny cingulada anterior\n↓ control descendente débil', P, 8.4)
    box(ax, 10.4, 3.4, 5.0, 1.7, 'Amígdala\n↑ hiperreactiva\n(detección de amenaza)', A, 8.6)
    box(ax, 3.4, 1.6, 5.6, 1.7, 'Hipocampo\n↓ menor volumen; peor\ncontextualización', G, 8.4)
    arr(ax, (6.2, 6.1), (8.6, 4.2), P, ls='--'); txt(ax, 8.6, 5.8, 'inhibe (poco)', 7.8, P, style='italic')
    arr(ax, (6.2, 1.9), (8.4, 2.9), G, ls='--'); txt(ax, 8.0, 1.6, 'aporta contexto (mal)', 7.8, G, style='italic')
    arr(ax, (3.4, 2.5), (3.4, 5.7), MUTE)
    note(ax, y=-.02); save(fig, 'fig-circuito.png')

if want('fig-gwas'):
    fig, ax = canvas(8, 2.4, 20, 5)
    for i, (n, l, c) in enumerate([('> 1,2 M', 'participantes', P), ('137.136', 'casos', V), ('95', 'loci de riesgo', A), ('80', 'loci nuevos', Y), ('43', 'genes candidatos', G)]):
        x = 2.1 + i * 3.95; box(ax, x, 2.8, 3.6, 3.2, '', c, 8); txt(ax, x, 3.4, n, 15, 'white' if c != Y else INK, weight='bold'); txt(ax, x, 2.0, l, 8.6, 'white' if c != Y else INK)
    txt(ax, 10, .35, 'Nievergelt et al. (2024), Nature Genetics. Ningún gen explica por sí solo el riesgo: herencia poligénica', 7.8, MUTE)
    save(fig, 'fig-gwas.png')

# ---------- U8 ----------
if want('fig-mowrer'):
    fig, ax = canvas(9, 3.6, 18, 7.2)
    txt(ax, 4.4, 6.7, 'Fase 1 · Condicionamiento clásico', 9, P, weight='bold')
    box(ax, 2.2, 5.0, 3.6, 1.2, 'Estímulo neutro\n(olor a gasolina)', MUTE, 8)
    txt(ax, 4.4, 5.0, '+', 14, INK, weight='bold')
    box(ax, 6.6, 5.0, 3.4, 1.2, 'Trauma\n(accidente)', A, 8)
    arr(ax, (4.4, 4.3), (4.4, 3.3)); box(ax, 4.4, 2.6, 5.2, 1.2, 'El olor provoca\nmiedo condicionado', P, 8.2)
    txt(ax, 13.4, 6.7, 'Fase 2 · Condicionamiento operante', 9, V, weight='bold')
    box(ax, 10.8, 5.0, 3.2, 1.2, 'Señal temida', P, 8.2); box(ax, 15.6, 5.0, 3.6, 1.2, 'Evitación\n(no conducir)', V, 8.2)
    box(ax, 15.6, 2.6, 3.6, 1.2, 'Alivio inmediato\n(refuerzo negativo)', G, 8.2)
    arr(ax, (12.4, 5.0), (13.8, 5.0)); arr(ax, (15.6, 4.4), (15.6, 3.2)); arr(ax, (13.8, 2.6), (10.8, 4.4), MUTE, rad=-.2)
    txt(ax, 11.0, 2.0, 'La evitación impide la extinción:\nel miedo se mantiene', 8, A, weight='bold')
    arr(ax, (7.0, 2.6), (9.2, 4.6), MUTE, ls='--')
    note(ax, y=-.02); save(fig, 'fig-mowrer.png')

if want('fig-red-miedo'):
    fig, ax = canvas(8.6, 3.8, 18, 8)
    nodes = {'E1': (2.0, 6.2, 'Sirena', P), 'E2': (1.8, 3.4, 'Calle oscura', P), 'R1': (5.4, 7.0, 'Taquicardia', A), 'R2': (5.6, 2.2, 'Huir', A), 'S1': (5.0, 4.7, '«Voy a morir»', V)}
    for k, (x, y, t, c) in nodes.items(): box(ax, x, y, 2.7, 1.0, t, c, 8)
    for a, b in [('E1', 'S1'), ('E2', 'S1'), ('S1', 'R1'), ('S1', 'R2'), ('E1', 'R1'), ('E2', 'R2')]:
        ax.plot([nodes[a][0], nodes[b][0]], [nodes[a][1], nodes[b][1]], color=MUTE, lw=1, zorder=0)
    txt(ax, 3.7, 0.7, 'Red de miedo: estímulos, respuestas y significados', 8, MUTE, style='italic')
    box(ax, 10.4, 5.4, 3.4, 1.3, '1. Activar la red\n(exposición)', Y, 8, tc=INK)
    box(ax, 10.4, 3.2, 3.4, 1.3, '2. Información\nincompatible', G, 8)
    arr(ax, (7.4, 4.7), (8.6, 5.2)); arr(ax, (10.4, 4.7), (10.4, 3.9))
    box(ax, 15.6, 4.3, 3.6, 2.0, 'Red modificada:\n«la sirena no\nsignifica peligro»', P, 8.2); arr(ax, (12.1, 3.4), (13.8, 4.0))
    note(ax, 'Esquema a partir de Foa y Kozak (1986). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-red-miedo.png')

if want('fig-dual'):
    fig, ax = canvas(9.6, 4.0, 20, 8.4)
    for x, h, h2, c, items in [(5, 'Memoria verbalmente accesible (VAM)', 'Revisión de 2010: representaciones contextuales (C-reps)', P,
                                ['Consciente, se recupera a voluntad', 'Narrativa y verbal', 'Situada en tiempo y lugar (hipocampo)', 'Se puede revisar y reinterpretar']),
                               (15, 'Memoria situacionalmente accesible (SAM)', 'Revisión de 2010: representaciones sensoriales (S-reps)', A,
                                ['Involuntaria, la disparan claves', 'Sensorial y perceptiva', 'Poco contextualizada: se vive en presente', 'Origen de flashbacks e intrusiones'])]:
        box(ax, x, 7.6, 9.2, 1.0, h, c, 9); txt(ax, x, 6.75, h2, 7.8, c, style='italic')
        for j, s in enumerate(items): box(ax, x, 5.7 - j * 1.15, 8.6, .9, s, SOFT, 8, tc=INK, bold=False)
    txt(ax, 10, .35, 'Brewin, Dalgleish y Joseph (1996); Brewin et al. (2010): dos sistemas de memoria que funcionan en paralelo', 7.8, MUTE)
    save(fig, 'fig-dual.png')

if want('fig-ehlers-clark'):
    fig, ax = canvas(10, 5.2, 20, 10.4)
    box(ax, 3.2, 8.8, 5.2, 1.5, 'Características del trauma,\nestado durante el suceso,\nexperiencias y creencias previas', MUTE, 7.8)
    box(ax, 3.2, 5.6, 5.2, 1.8, 'Valoraciones negativas\ndel trauma y de sus secuelas\n(«soy débil», «me volverá a pasar»)', V, 7.8)
    box(ax, 3.2, 2.2, 5.2, 1.8, 'Memoria mal elaborada:\npoco contextualizada,\npriming perceptivo fuerte', P, 7.8)
    box(ax, 10.6, 3.9, 4.6, 2.2, 'SENSACIÓN DE\nAMENAZA ACTUAL\n(intrusiones, alerta,\nemociones intensas)', A, 9)
    box(ax, 17.2, 3.9, 4.8, 3.2, 'Estrategias que\nmantienen el problema\nsupresión de recuerdos\nrumiación\nconductas de seguridad\nevitación', G, 7.8)
    arr(ax, (3.2, 8.0), (3.2, 6.5)); arr(ax, (3.2, 8.0), (1.0, 3.1), MUTE, rad=.35)
    arr(ax, (5.8, 5.4), (8.3, 4.6)); arr(ax, (5.8, 2.4), (8.3, 3.2)); arr(ax, (12.9, 3.9), (14.8, 3.9))
    arr(ax, (17.2, 5.5), (5.9, 6.4), MUTE, ls='--', rad=.25); arr(ax, (17.2, 2.3), (5.9, 1.6), MUTE, ls='--', rad=-.2)
    txt(ax, 12.4, 8.3, 'impiden cambiar las valoraciones', 7.6, MUTE, style='italic'); txt(ax, 12.0, .3, 'impiden elaborar el recuerdo', 7.6, MUTE, style='italic')
    note(ax, 'Esquema a partir de Ehlers y Clark (2000). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-ehlers-clark.png')

# ---------- U9 ----------
if want('fig-riesgo'):
    fig, ax = plt.subplots(figsize=(7.4, 3.6)); clean(ax)
    lab = ['Falta de apoyo social (B)', 'Disociación peritraumática (O)', 'Estrés vital posterior (B)', 'Emociones peritraumáticas (O)', 'Amenaza vital percibida (O)', 'Gravedad del trauma (B)', 'Apoyo social (O)']
    v = [.40, .35, .32, .26, .26, .23, -.28]
    ax.barh(lab[::-1], v[::-1], color=[G if x < 0 else (A if x >= .3 else V) for x in v[::-1]], height=.6)
    for i, x in enumerate(v[::-1]): ax.text(x + (.01 if x > 0 else -.01), i, f'{x:.2f}'.replace('.', ','), va='center', ha='left' if x > 0 else 'right', fontsize=8.6, weight='bold')
    ax.axvline(0, color=INK, lw=1); comma(ax.xaxis); ax.set_xlim(-.4, .5); ax.set_xlabel('Correlación con síntomas de TEPT (r)'); ax.tick_params(axis='y', labelsize=8.2)
    note(ax, 'B: Brewin, Andrews y Valentine (2000); O: Ozer et al. (2003). Valores de B aproximados', y=-.24)
    save(fig, 'fig-riesgo.png')

# ---------- U10 ----------
if want('fig-dsm-cie'):
    table('fig-dsm-cie.png', ['Aspecto', 'DSM-5-TR (2022)', 'CIE-11 (2019/2022)'],
          [['Capítulo', 'Relacionados con traumas y factores de estrés', 'Específicamente asociados con el estrés'],
           ['Síntomas', '20 en 4 grupos (B, C, D, E)', '6 nucleares en 3 grupos'],
           ['Grupos', 'Intrusión, evitación, cognición y ánimo, alerta', 'Reexperimentación, evitación, amenaza actual'],
           ['Duración', 'Más de 1 mes', 'Al menos varias semanas'],
           ['Disociación', 'Especificador «con síntomas disociativos»', 'Sin subtipo'],
           ['TEPT complejo', 'No existe', 'Sí: TEPT + alteraciones de autoorganización'],
           ['Duelo prolongado', '≥ 12 meses (adultos)', '≥ 6 meses'],
           ['Menores', 'Criterios propios para ≤ 6 años', 'Sin criterios por edad']],
          [2.6, 5.0, 5.0], [MUTE, P, G], w=8.4, rh=.42, fs=8.6, hfs=9.2)

# ---------- U11 ----------
if want('fig-tept-complejo'):
    fig, ax = canvas(9, 3.4, 18, 6.8)
    box(ax, 3.4, 3.4, 5.6, 4.6, 'TEPT (CIE-11)\n\nreexperimentación\nen el presente\n\nevitación\n\nsensación de\namenaza actual', P, 8.6)
    txt(ax, 7.0, 3.4, '+', 22, INK, weight='bold')
    box(ax, 10.6, 3.4, 6.0, 4.6, 'Alteraciones de la\nautoorganización\n\ndesregulación afectiva\n\nautoconcepto negativo\n(vergüenza, culpa, fracaso)\n\ndificultades en las relaciones', V, 8.4)
    txt(ax, 14.3, 3.4, '=', 22, INK, weight='bold')
    box(ax, 16.4, 3.4, 2.8, 2.4, 'TEPT\ncomplejo', A, 10)
    note(ax, y=-.02); save(fig, 'fig-tept-complejo.png')

# ---------- U12 ----------
if want('fig-diferencial'):
    fig, ax = canvas(10, 5.4, 20, 10.8)
    box(ax, 6, 9.8, 7, 1.1, '¿El estresor cumple el criterio A?', P, 8.8)
    box(ax, 1.9, 7.6, 3.4, 1.4, 'No → trastorno de\nadaptación u otro', MUTE, 7.8); arr(ax, (4.4, 9.3), (2.4, 8.3)); txt(ax, 2.6, 9.0, 'no', 8, MUTE)
    box(ax, 8.2, 7.6, 5.4, 1.1, 'Sí: ¿cuánto duran los síntomas?', P, 8.4); arr(ax, (7.2, 9.3), (8.2, 8.15)); txt(ax, 8.4, 8.8, 'sí', 8, MUTE)
    box(ax, 5.6, 5.4, 3.2, 1.3, '< 1 mes →\nestrés agudo', V, 8); arr(ax, (7.4, 7.05), (5.8, 6.05))
    box(ax, 10.8, 5.4, 4.4, 1.3, '> 1 mes: ¿criterios\ncompletos de TEPT?', P, 8); arr(ax, (9.2, 7.05), (10.6, 6.05))
    box(ax, 8.0, 3.0, 3.6, 1.3, 'No → trastorno\nde adaptación', MUTE, 7.8); arr(ax, (10.0, 4.75), (8.6, 3.65))
    box(ax, 13.0, 3.0, 3.0, 1.3, 'Sí → TEPT', A, 8.6); arr(ax, (11.6, 4.75), (12.6, 3.65))
    box(ax, 13.0, .9, 5.6, 1.3, '+ alteraciones de la autoorganización\n→ TEPT complejo (CIE-11)', V, 7.8); arr(ax, (13.0, 2.35), (13.0, 1.55))
    ax.add_patch(FancyBboxPatch((15.6, 3.5), 4.2, 6.9, boxstyle='round,pad=0.02,rounding_size=.15', fc=SOFT, ec=MUTE))
    txt(ax, 17.7, 9.9, 'Descartar también', 8.4, INK, weight='bold')
    for j, s in enumerate(['Depresión mayor', 'TAG', 'Trastorno de pánico', 'TOC', 'Psicosis', 'TLP', 'TCE leve', 'Simulación']):
        txt(ax, 17.7, 9.1 - j * .7, s, 7.8)
    note(ax, y=-.02); save(fig, 'fig-diferencial.png')

# ---------- U13 ----------
if want('fig-tfcbt'):
    fig, ax = canvas(8.4, 4.2, 16, 8.2)
    items = [('P', 'Psicoeducación y\nhabilidades parentales'), ('R', 'Relajación'), ('A', 'Expresión y regulación\nafectiva'), ('C', 'Afrontamiento\ncognitivo'),
             ('T', 'Narrativa del trauma\ny procesamiento'), ('I', 'Exposición in vivo'), ('C', 'Sesiones conjuntas\ncon el cuidador'), ('E', 'Mejora de la seguridad\ny del desarrollo')]
    cs = [P, P, P, V, A, A, G, G]
    for i, ((l, t), c) in enumerate(zip(items, cs)):
        col, row = i % 4, i // 4; x = 2.0 + col * 4.0; y = 5.8 - row * 3.4
        box(ax, x, y + .55, 1.2, 1.1, l, c, 14); box(ax, x, y - .9, 3.6, 1.4, t, SOFT, 7.8, tc=INK, bold=False)
    txt(ax, 8, .1, 'Componentes PRACTICE de la TF-CBT (Cohen, Mannarino y Deblinger)', 7.8, MUTE)
    save(fig, 'fig-tfcbt.png')

# ---------- U14 ----------
if want('fig-instrumentos'):
    table('fig-instrumentos.png', ['Propósito', 'Instrumentos', 'Notas'],
          [['Exposición', 'LEC-5', 'Lista de sucesos vividos'], ['Cribado', 'PC-PTSD-5', '5 ítems; atención primaria'],
           ['Entrevista diagnóstica', 'CAPS-5 · SCID-5 · EGS-R', 'CAPS-5: referencia; EGS-R: española'],
           ['Autoinforme de síntomas', 'PCL-5 · IES-R · EGEP', 'Gravedad y seguimiento del cambio'],
           ['CIE-11', 'ITQ', 'TEPT y TEPT complejo'], ['Menores', 'CPSS-5 · CAPS-CA-5 · ITQ-CA', 'Versiones infantojuveniles'],
           ['Trastorno de adaptación', 'ADNM', 'Modelo CIE-11']],
          [3.6, 4.6, 5.0], [MUTE, P, G], w=8.4, rh=.42, fs=8.6, hfs=9.2)

# ---------- U15 ----------
if want('fig-jerarquia'):
    fig, ax = canvas(7.6, 4.2, 15, 8.4)
    steps = [('Ver fotos de coches', 20), ('Sentarse en el coche parado', 35), ('Ir de copiloto por calle tranquila', 50),
             ('Conducir por calle tranquila', 60), ('Conducir por una avenida', 75), ('Pasar por el cruce del accidente', 90)]
    for i, (s, u) in enumerate(steps):
        x = 1.2 + i * 1.0; y = .7 + i * 1.22; c = plt.cm.RdYlGn_r(u / 100)
        ax.add_patch(Rectangle((x, y - .5), 13.2 - x, 1.0, color=c, alpha=.85))
        txt(ax, x + .3, y, s, 8.2, INK, ha='left', weight='bold'); txt(ax, 13.8, y, f'{u}', 9.5, INK, weight='bold')
    txt(ax, 13.8, 8.2, 'USA', 8.4, MUTE, weight='bold')
    note(ax, 'Caso ficticio. USA: unidades subjetivas de ansiedad (0–100). Esquema ilustrativo, no datos', y=-.02)
    save(fig, 'fig-jerarquia.png')

if want('fig-protocolos'):
    fig, ax = canvas(10, 4.8, 21, 10)
    cols = [('Exposición prolongada\n(≈10 sesiones de 90 min)', P, ['Psicoeducación y respiración', 'Jerarquía y exposición en vivo', 'Exposición imaginal grabada', 'Procesamiento tras cada\nexposición', 'Escucha diaria de la grabación', 'Revisión y cierre']),
            ('Procesamiento cognitivo\n(12 sesiones)', V, ['Declaración de impacto', 'Hojas ABC', 'Puntos de estancamiento', 'Preguntas socráticas', 'Cinco temas: seguridad, confianza,\npoder y control, estima, intimidad', 'Nueva declaración de impacto']),
            ('EMDR\n(8 fases)', G, ['1 Historia · 2 Preparación', '3 Evaluación del recuerdo', '4 Desensibilización con\nestimulación bilateral', '5 Instalación de la creencia\npositiva', '6 Examen corporal · 7 Cierre', '8 Reevaluación'])]
    for i, (h, c, it) in enumerate(cols):
        x = 3.5 + i * 7.0; box(ax, x, 9.0, 6.4, 1.4, h, c, 8.8)
        for j, s in enumerate(it): box(ax, x, 7.4 - j * 1.25, 6.2, 1.05, s, SOFT, 7.6, tc=INK, bold=False, r=.08)
    note(ax, y=-.02); save(fig, 'fig-protocolos.png')

if want('fig-abandono'):
    fig, ax = plt.subplots(figsize=(6, 3)); clean(ax)
    lab = ['Media en ECA\n(Lewis et al., 2020)', 'WET\n(Sloan et al., 2023)', 'Exposición prolongada\n(Sloan et al., 2023)']; v = [16, 12.5, 35.6]
    b = ax.bar(lab, v, color=[MUTE, G, P], width=.55)
    for r, x in zip(b, v): ax.text(r.get_x() + r.get_width() / 2, x + .6, pct(x), ha='center', fontsize=9, weight='bold')
    ax.set_ylabel('Abandono del tratamiento (%)'); ax.set_ylim(0, 42); ax.tick_params(axis='x', labelsize=8)
    save(fig, 'fig-abandono.png')

# ---------- U16 ----------
if want('fig-guias'):
    fig, ax = canvas(10, 5, 21, 10.4)
    for x, h, c, it in [(3.6, 'Recomendadas', G, ['Terapia de procesamiento\ncognitivo', 'Exposición prolongada', 'EMDR']),
                        (10.5, 'Sugeridas', Y, ['Terapia cognitiva para TEPT', 'Terapia centrada en el presente', 'Escritura (WET)', 'Sertralina, paroxetina, venlafaxina', 'Prazosina, solo para pesadillas']),
                        (17.4, 'En contra', A, ['Benzodiacepinas', 'Cannabis', 'Ketamina', 'Risperidona', 'Debriefing de sesión única'])]:
        box(ax, x, 9.4, 6.4, 1.0, h, c, 9.4, tc=INK if c == Y else 'white')
        for j, s in enumerate(it): box(ax, x, 8.1 - j * 1.12, 6.2, .95, s, SOFT, 7.8, tc=INK, bold=False, r=.08)
    ax.add_patch(FancyBboxPatch((.4, .2), 20.2, 1.6, boxstyle='round,pad=0.02,rounding_size=.15', fc='#EFE8F6', ec=V))
    txt(ax, 10.5, 1.0, 'MDMA asistida: comité asesor de la FDA (4-6-2024), 9–2 contra la eficacia y 10–1 contra el balance beneficio-riesgo;\ncarta de no aprobación (9-8-2024) con petición de un nuevo ensayo de fase 3', 7.8, INK)
    txt(ax, 10.5, 2.4, 'Según la guía VA/DoD (2023); el debriefing, según Rose et al. (2002). Coinciden en lo esencial NICE (2018), ISTSS (2019) y la guía española (Fonseca-Pedrero et al., 2021)', 7.2, MUTE)
    save(fig, 'fig-guias.png')
