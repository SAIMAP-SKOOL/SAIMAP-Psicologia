"""Figuras propias del temario de Ansiedad, Estrés y Salud. python3 tools/figuras.py → img/*"""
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


def bars(name, labs, vals, cols, ylab, w=6.4, h=3.6, src='', mx=None, title=None, fig=None, ax=None):
    own = ax is None
    if own: fig, ax = plt.subplots(figsize=(w, h))
    clean(ax); b = ax.bar(range(len(vals)), vals, color=cols, width=.62)
    for i, v in enumerate(vals): ax.text(i, v + (mx or max(vals)) * .02, pct(v), ha='center', fontsize=10, weight='bold', color=INK)
    ax.set_xticks(range(len(labs))); ax.set_xticklabels(labs, fontsize=8.8, color=INK); ax.set_ylabel(ylab, fontsize=8.6); ax.set_ylim(0, mx or max(vals) * 1.18)
    ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:.0f} %'))
    if title: ax.set_title(title, weight='bold')
    if (mx or 0) == 20: ax.set_yticks([0, 5, 10, 15, 20])
    if own:
        note(ax, src, -.24); save(fig, name)


def cycle(name, items, center, exit_=None, w=6.6, h=4.6, R=(3.7, 2.25), bw=2.9, bh=.95, fs=8.2, extra=None):
    """Círculo de cajas con flechas (sentido horario) y, si se pide, una salida."""
    fig, ax = canvas(w, h, 12, 8); cx, cy = 6, 4.3 if exit_ else 4
    n = len(items); pos = [(cx + R[0] * np.sin(2 * np.pi * k / n), cy + R[1] * np.cos(2 * np.pi * k / n)) for k in range(n)]
    for k in range(n):
        a, b = np.array(pos[k]), np.array(pos[(k + 1) % n]); d = b - a
        def edge(p, u):   # punto donde la recta sale de la caja
            s = min((bw / 2 + .12) / (abs(u[0]) + 1e-9), (bh / 2 + .12) / (abs(u[1]) + 1e-9)); return p + u * s
        arr(ax, tuple(edge(a, d)), tuple(edge(b, -d)), INK, lw=1.6)
    for (x, y), (t, c) in zip(pos, items): box(ax, x, y, bw, bh, t, c, fs)
    txt(ax, cx, cy, center, 8.6, MUTE, weight='bold')
    if exit_: box(ax, cx, .55, 10.6, .75, exit_, G, 8.4)
    save(fig, name)



LA, LG, LP, LY = '#F8E7E2', '#E6F2EA', '#E6EEF4', '#FBF1DC'
def ytxt(ax): ax.tick_params(axis='y', colors=INK)
def forest(name, labs, rows, cols, xl, src, xlim, ref=1, w=6.8, h=2.9, d=2):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); n = len(rows)
    ax.axvline(ref, color=MUTE, ls='--', lw=1.2)
    for k, (m, a, b) in enumerate(rows):
        y = n - 1 - k; ax.plot([a, b], [y, y], color=cols[k], lw=3, solid_capstyle='round'); ax.plot(m, y, 'o', color=cols[k], ms=11)
        ax.text(m, y + .24, dec(m, d).replace('-', '−'), ha='center', weight='bold', color=INK, fontsize=10)
    ax.set_yticks(range(n)); ax.set_yticklabels(labs[::-1], fontsize=9.2); ytxt(ax); ax.set_ylim(-.6, n - .3); ax.set_xlim(*xlim); comma(ax.xaxis); ax.set_xlabel(xl, fontsize=9)
    note(ax, src, -.34); save(fig, name)
def vbar(name, labs, vals, cols, yl, src, mx, f, w=5.6, h=3.6):
    fig, ax = plt.subplots(figsize=(w, h)); clean(ax); ax.bar(range(len(vals)), vals, color=cols, width=.62)
    for i, v in enumerate(vals): ax.text(i, v + mx * .02, f(v), ha='center', weight='bold', color=INK)
    ax.set_xticks(range(len(labs))); ax.set_xticklabels(labs, fontsize=8.8, color=INK); ax.set_ylabel(yl, fontsize=8.8); ax.set_ylim(0, mx); comma(ax.yaxis); note(ax, src, -.27); save(fig, name)

if want('sga'):
    fig, ax = plt.subplots(figsize=(6.6, 3.7)); clean(ax)
    from numpy import interp
    kx = [0, .5, 1.1, 1.8, 2.8, 4, 6, 7, 8, 9, 10]; ky = [5, 4.3, 3.4, 4.8, 6.8, 7.6, 7.6, 7.0, 5.4, 3.3, 1.6]
    x = np.linspace(0, 10, 400); y = interp(x, kx, ky); y = np.convolve(np.pad(y, 14, mode='edge'), np.ones(29) / 29, 'valid')
    for a, b, c, t in ((0, 2.3, A, 'Alarma'), (2.3, 6.9, G, 'Resistencia'), (6.9, 10, V, 'Agotamiento')):
        ax.axvspan(a, b, color=c, alpha=.13, lw=0); ax.text((a + b) / 2, 9, t, ha='center', color=c, weight='bold', fontsize=10.5)
    ax.plot(x, y, color=P, lw=3); ax.axhline(5, color=MUTE, ls='--', lw=1.2); ax.text(9.95, 5.2, 'Resistencia normal', ha='right', fontsize=8.4, color=INK); ax.text(1.05, 2.75, 'choque', ha='center', fontsize=8.4, color=INK)
    ax.set_xlim(0, 10); ax.set_ylim(0, 10); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlabel('Tiempo con el estresor'); ax.set_ylabel('Capacidad de resistir'); note(ax, y=-.15); save(fig, 'sga-fases.png')

if want('tres'):
    fig, ax = canvas(8.2, 3.5, 18, 7.6)
    for x, c, l, t, e, q in ((3, A, LA, 'Estímulo', 'El estrés está\nen el suceso', 'Un despido'), (9, V, '#EEE8F4', 'Respuesta', 'El estrés está\nen el cuerpo', 'Pulso rápido, tensión'), (15, P, LP, 'Transacción', 'El estrés está\nen la relación', '')):
        box(ax, x, 3.5, 5.4, 6.6, '', l); box(ax, x, 6.2, 5, .95, t, c, 11); txt(ax, x, 4.75, e, 9.8)
        if q: box(ax, x, 2, 4.4, 1.1, q, 'white', 9, INK, False, c)
    box(ax, 13.6, 2.6, 2.4, 1, 'Demandas', 'white', 8.4, INK, False, P); box(ax, 16.4, 2.6, 2.4, 1, 'Recursos', 'white', 8.4, INK, False, P)
    txt(ax, 15, 1.3, '¿Me alcanza?', 9.2, P, weight='bold'); save(fig, 'estimulo-respuesta-transaccion.png')

if want('lazarus'):
    fig, ax = canvas(7, 3.9, 14, 7.8)
    box(ax, 7, 7, 5.4, .95, 'Situación', MUTE, 10); box(ax, 3.2, 4.4, 5.2, 1.5, 'Primaria\n¿Qué me juego?', A, 10); box(ax, 10.8, 4.4, 5.2, 1.5, 'Secundaria\n¿Qué puedo hacer?', P, 10)
    box(ax, 7, 1.2, 7.4, 1.2, 'Reevaluación\n¿Qué ha cambiado?', V, 10)
    arr(ax, (5.6, 6.5), (3.6, 5.3)); arr(ax, (8.4, 6.5), (10.4, 5.3)); arr(ax, (5.9, 4.7), (8.1, 4.7)); arr(ax, (8.1, 4.1), (5.9, 4.1))
    arr(ax, (3.4, 3.5), (4.9, 1.95)); arr(ax, (4.1, 1.95), (2.6, 3.5), MUTE); arr(ax, (10.6, 3.5), (9.1, 1.95)); arr(ax, (9.9, 1.95), (11.4, 3.5), MUTE); save(fig, 'valoracion-lazarus.png')

if want('yerkes'):
    table('yerkes-dodson-a-examen.png', ['', 'Lo que hizo el estudio', 'Lo que se cuenta'],
          [['¿Quién?', 'Ratones', 'Cualquier persona'], ['¿Qué variaba?', 'La fuerza de una descarga eléctrica', 'El «nivel de estrés»'],
           ['¿Qué se medía?', 'Aprender a distinguir dos cajas', 'El rendimiento en general'], ['¿Qué salió?', 'Dependía de la dificultad de la tarea', 'Una U invertida para todo']],
          [2.6, 5.2, 4.6], [MUTE, P, A], w=8, rh=.6, fs=9.6, hfs=10.6)

if want('gemelas'):
    vbar('sucesos-depresion-gemelas.png', ['Todas las\nmujeres', 'Gemelas\ndicigóticas', 'Gemelas\nmonocigóticas'], [5.64, 4.52, 3.58], [A, Y, P], 'Asociación con la depresión (OR)', 'Kendler et al. (1999). OR = 1 significa sin asociación', 6.6, dec, 5.4)

if want('crisis2006'):
    fig, ax = plt.subplots(figsize=(6.6, 3)); clean(ax); L = ['Dependencia del alcohol', 'Trastornos somatomorfos', 'Ansiedad generalizada', 'Depresión mayor']; v = [4.6, 7.3, 8.4, 19.4]
    ax.barh(L, v, color=[MUTE, V, Y, A], height=.6); [ax.text(a + .3, k, '+' + dec(a, 1), va='center', weight='bold', color=INK) for k, a in enumerate(v)]
    ax.set_xlim(0, 23); ax.set_xlabel('Aumento en puntos porcentuales, de 2006 a 2010'); ytxt(ax); note(ax, 'Gili et al. (2013), atención primaria, España. Dos muestras distintas', -.34); save(fig, 'crisis-espana-2006-2010.png')

if want('trayectorias'):
    fig, ax = plt.subplots(figsize=(6.8, 3.9)); clean(ax); x = np.linspace(0, 10, 200)
    for y, c, t, v in ((.9 + .8 * np.exp(-x * 1.2), G, 'Resiliencia', '65,7 %'), (2.3 + 4.4 * np.exp(-x * .38), P, 'Recuperación', '20,8 %'),
                       (7.8 + .25 * np.sin(x * .7), A, 'Malestar crónico', '10,6 %'), (3.2 + 2.7 / (1 + np.exp(-(x - 5.5))), V, 'Malestar demorado', '8,9 %')):
        ax.plot(x, y, color=c, lw=2.6); ax.text(10.2, y[-1], f'{t}\n{v}', color=c, fontsize=8.8, va='center', weight='bold')
    ax.set_xlim(0, 13.4); ax.set_ylim(0, 9); ax.set_xticks([.3, 9.6]); ax.set_xticklabels(['Suceso', 'Tiempo'], color=INK); ax.set_yticks([]); ax.set_ylabel('Malestar')
    note(ax, 'Curvas esquemáticas; cifras: Galatzer-Levy et al. (2018)', -.17); save(fig, 'trayectorias-estres.png')

if want('karasek'):
    fig, ax = canvas(6.4, 4.6, 12, 8.8)
    for x, y, c, t, e in ((4.6, 6.4, G, 'Baja tensión', 'Relojero con\nsu propio taller'), (9.6, 6.4, P, 'Trabajo activo', 'Cirujana'), (4.6, 2.9, MUTE, 'Trabajo pasivo', 'Vigilante nocturno'), (9.6, 2.9, A, 'Alta tensión', 'Teleoperador con\nguion y cronómetro')):
        box(ax, x, y, 4.7, 3.2, '', c); txt(ax, x, y + .75, t, 11.4, 'white', weight='bold'); txt(ax, x, y - .5, e, 9.4, 'white')
    arr(ax, (2.2, .75), (11.9, .75), INK, lw=1.8); txt(ax, 7.1, .25, 'Más demandas', 9.8, INK, weight='bold'); arr(ax, (1.7, 1.3), (1.7, 8), INK, lw=1.8); txt(ax, 1.1, 4.65, 'Más control', 9.8, INK, weight='bold', rotation=90)
    save(fig, 'demanda-control.png')

if want('trabajocor'):
    forest('trabajo-corazon.png', ['Mucha demanda,\npoco control', 'Mucho esfuerzo,\npoca recompensa', 'Las dos cosas'], [(1.23, 1.10, 1.37), (1.16, 1.00, 1.35), (1.41, 1.12, 1.76)], [Y, V, A], 'Riesgo relativo de enfermedad coronaria (HR)', 'Kivimäki et al. (2012) y Dragano et al. (2017). 1 = mismo riesgo', (.85, 1.85))

if want('cesqt'):
    fig, ax = canvas(8, 3.7, 17, 7.6)
    box(ax, 2.8, 5.6, 4.8, 1.4, 'Se pierde la ilusión\npor el trabajo', Y, 9.4, INK); box(ax, 2.8, 2, 4.8, 1.4, 'Desgaste\npsíquico', A, 9.4)
    box(ax, 9, 3.8, 3.7, 1.4, 'Indolencia', V, 10.4); box(ax, 14.4, 5.6, 4.6, 1.7, 'Perfil 1\nsin culpa intensa', G, 9.4); box(ax, 14.4, 2, 4.6, 1.7, 'Perfil 2\ncon culpa y más\ndeterioro', P, 9.4)
    arr(ax, (5.3, 5.4), (7.1, 4.4)); arr(ax, (5.3, 2.2), (7.1, 3.2)); arr(ax, (10.95, 4.3), (12, 5.2)); arr(ax, (10.95, 3.3), (12, 2.4)); save(fig, 'cesqt-modelo.png')

if want('medicos'):
    forest('burnout-medicos.png', ['Cambios en la\norganización', 'Programas para\nla persona'], [(-.45, -.62, -.28), (-.18, -.32, -.03)], [P, Y], '← menos burnout        Tamaño del efecto (SMD)', 'Panagioti et al. (2017), médicos. 0 = sin efecto', (-.75, .15), 0, 6.4, 2.7)

if want('samhha'):
    fig, ax = canvas(7.4, 3.8, 14, 7.2)
    for y, lab, c, steps, t in ((5.6, 'Vía SAM', A, ['Sistema nervioso\nsimpático', 'Médula\nsuprarrenal', 'Adrenalina y\nnoradrenalina'], 'segundos'), (2.5, 'Eje HHA', P, ['Hipotálamo\n(CRH)', 'Hipófisis\n(ACTH)', 'Corteza suprarrenal\n(cortisol)'], 'minutos')):
        txt(ax, .9, y + .25, lab, 10, c, weight='bold'); txt(ax, .9, y - .35, t, 8.8, INK)
        for k, s in enumerate(steps):
            box(ax, 3.9 + 4 * k, y, 3.2, 1.35, s, c, 8.6)
            if k: arr(ax, (3.9 + 4 * (k - 1) + 1.7, y), (3.9 + 4 * k - 1.7, y))
    ax.plot([11.9, 11.9, 3.9], [1.65, .9, .9], color=MUTE, lw=1.3, ls='--'); arr(ax, (3.9, .9), (3.9, 1.75), MUTE, '--'); arr(ax, (7.9, .9), (7.9, 1.75), MUTE, '--'); txt(ax, 7.9, .45, 'el propio cortisol frena el eje', 8.8, INK); save(fig, 'sam-hha.png')

if want('cortisol'):
    fig, ax = canvas(6.4, 4.4, 12, 8.6)
    txt(ax, 5, 8.2, 'Sin juicio de otros', 9.6, weight='bold'); txt(ax, 9.7, 8.2, 'Con juicio de otros', 9.6, weight='bold'); txt(ax, 1.3, 6, 'Se puede\ncontrolar', 9.6, weight='bold'); txt(ax, 1.3, 2.4, 'No se puede\ncontrolar', 9.6, weight='bold')
    for x, y, c, h, t, tc in ((5, 6, '#DDE7EE', .5, 'Respuesta menor', INK), (9.7, 6, '#F0C9BE', 1, 'Respuesta intermedia', INK), (5, 2.4, '#F0C9BE', 1, 'Respuesta intermedia', INK), (9.7, 2.4, A, 1.9, 'La mayor respuesta', 'white')):
        box(ax, x, y, 4.4, 3.3, '', c); txt(ax, x, y - 1.15, t, 8.8, tc, weight='bold'); ax.add_patch(Rectangle((x - .45, y - .75), .9, h, color='white' if tc == 'white' else P))
    txt(ax, 6, .25, 'Esquema cualitativo a partir de Dickerson y Kemeny (2004)', 7.6, MUTE); save(fig, 'cortisol-control-juicio.png')

if want('inmunidad'):
    table('inmunidad-duracion.png', ['Tipo de estrés', 'Defensa natural', 'Defensa celular', 'Defensa humoral'], [['Agudo\n(minutos)', '↑ sube\nen parte', '↓ bajan algunas\nfunciones', '↓ bajan algunas\nfunciones'], ['Exámenes\n(días)', 'sin conclusión\nclara', '↓ baja', '= se mantiene'], ['Crónico\n(meses o años)', 'sin conclusión\nclara', '↓ baja', '↓ baja']], [3, 3.1, 3.1, 3.1], [MUTE, G, P, V], w=8, rh=.82, fs=10, hfs=10)

if want('defensivo'):
    fig, ax = canvas(8, 3.2, 17, 6.8)
    for x, c, t, a, b in ((2.9, Y, 'Ansiedad', 'Amenaza lejana\no solo posible', 'Vigilar, prepararse'), (8.5, A, 'Miedo', 'Amenaza cercana\ny localizada', 'Quedarse quieto, huir'), (14.1, V, 'Pánico', 'Amenaza\nencima', 'Escapar o luchar')):
        box(ax, x, 4.9, 5, 1.1, t, c, 11.6, INK if c == Y else 'white'); txt(ax, x, 3.35, a, 9.8, weight='bold'); txt(ax, x, 2.1, b, 9.4)
    arr(ax, (.5, 1), (16.6, 1), P, lw=2.6, ms=17); txt(ax, 8.5, .4, 'La amenaza se acerca', 9.6, P, weight='bold'); save(fig, 'continuo-defensivo.png')

if want('triple'):
    table('triple-respuesta.png', ['Lo que piensa', 'Lo que nota en el cuerpo', 'Lo que hace'], [['«Se va a caer»', '130 pulsaciones por minuto', 'Sube al avión'], ['Sistema cognitivo', 'Sistema fisiológico', 'Sistema motor'], ['Se pregunta', 'Se registra', 'Se observa']], [4, 4.4, 4], [P, A, G], w=8, rh=.6, fs=10, hfs=11)

if want('mowrer'):
    fig, ax = canvas(8, 3.7, 17, 7.6)
    for x, c, l, t in ((4.2, A, LA, '1 · El miedo se aprende'), (12.8, P, LP, '2 · El miedo se mantiene')): box(ax, x, 3.7, 8, 7, '', l); box(ax, x, 6.5, 7.4, .95, t, c, 10.6)
    box(ax, 4.2, 4.9, 6.2, .95, 'Perro + mordedura', 'white', 9.4, INK, False, A); box(ax, 4.2, 2.9, 6.2, .95, 'Perro → miedo', 'white', 9.4, INK, True, A); txt(ax, 4.2, 1.3, 'Condicionamiento clásico', 9, A, weight='bold'); arr(ax, (4.2, 4.35), (4.2, 3.45))
    box(ax, 12.8, 5.1, 6.2, .85, 'Cruza de acera', 'white', 9.4, INK, False, P); box(ax, 12.8, 3.7, 6.2, .85, 'Alivio inmediato', 'white', 9.4, INK, True, P); box(ax, 12.8, 2.3, 6.2, .85, 'La próxima vez, vuelve a evitar', 'white', 9.2, INK, False, P)
    arr(ax, (12.8, 4.6), (12.8, 4.2)); arr(ax, (12.8, 3.2), (12.8, 2.8)); txt(ax, 12.8, 1.1, 'Refuerzo negativo', 9, P, weight='bold'); save(fig, 'mowrer-dos-factores.png')

if want('clark'):
    fig, ax = canvas(7, 4.6, 14, 9.2)
    box(ax, 7, 8.2, 5, 1.1, 'Sensación:\nel corazón se acelera', A, 9); box(ax, 11.2, 5.2, 4.8, 1.2, 'Interpretación:\n«me está dando un infarto»', V, 8.6); box(ax, 2.8, 5.2, 4.8, 1.2, 'Más ansiedad,\nmás sensaciones', Y, 9, INK)
    arr(ax, (9.2, 7.55), (10.8, 5.95), lw=1.8); arr(ax, (8.7, 5.2), (5.3, 5.2), lw=1.8); arr(ax, (3.2, 5.95), (4.8, 7.55), lw=1.8)
    box(ax, 3.5, 2.2, 6.2, 1.4, 'Conducta de seguridad:\nsentarse, llevar agua. Lo mantiene', MUTE, 8.8); arr(ax, (3, 3), (2.8, 4.5), MUTE, '--'); box(ax, 10.9, 2.2, 5.6, 1.4, 'Salida: revisar la\ninterpretación y probarla', G, 9); arr(ax, (11.2, 4.5), (11, 3), G, lw=2); save(fig, 'circulo-panico-clark.png')

if want('barlow'):
    fig, ax = plt.subplots(figsize=(5.6, 5)); ax.axis('off'); ax.set_aspect('equal')
    for x, y, c in ((0, 1.25, P), (-1.25, -.85, G), (1.25, -.85, A)): ax.add_patch(Circle((x, y), 1.95, color=c, alpha=.42, lw=0))
    txt(ax, 0, 2.05, 'Biológica general\ntemperamento,\nherencia', 10, weight='bold'); txt(ax, -1.95, -1.35, 'Psicológica\ngeneral\npoco control', 10, weight='bold'); txt(ax, 1.95, -1.35, 'Psicológica\nespecífica\nqué se aprende\na temer', 10, weight='bold'); txt(ax, 0, -.1, 'Más\nriesgo', 11, weight='bold')
    ax.set_xlim(-3.4, 3.4); ax.set_ylim(-3, 3.4); save(fig, 'triple-vulnerabilidad.png')

if want('edad'):
    fig, ax = plt.subplots(figsize=(6.8, 2.9)); clean(ax)
    for k, (a, b, c, t) in enumerate(((30, 35, P, 'Ansiedad generalizada'), (25, 27, V, 'Pánico'), (8, 13, A, 'Fobias, separación\ny ansiedad social'))):
        ax.barh(k, b - a, left=a, color=c, height=.55); ax.text(b + .7, k, f'{a}–{b} años', va='center', weight='bold', color=INK)
    ax.set_yticks([0, 1, 2]); ax.set_yticklabels(['Ansiedad generalizada', 'Pánico', 'Fobias, separación\ny ansiedad social']); ytxt(ax); ax.set_xlim(0, 44); ax.set_xlabel('Edad mediana de inicio'); note(ax, 'Solmi et al. (2022), 192 estudios', -.36); save(fig, 'edad-inicio-ansiedad.png')

def mil(name, cols, leg, cap):
    fig, ax = plt.subplots(figsize=(6.6, 4.4)); ax.axis('off'); n = 40; X = [k % n for k in range(1000)]; Y0 = [-(k // n) for k in range(1000)]
    ax.scatter(X, Y0, c=cols, s=30, lw=0); ax.set_xlim(-1, n); ax.set_ylim(-31.5, 1)
    for k, (c, t) in enumerate(leg): x, y = (k % 2) * 20, -26.6 - (k // 2) * 2.3; ax.scatter([x], [y], c=c, s=70, lw=0); ax.text(x + 1, y, t, va='center', fontsize=9.6, color=INK)
    ax.text(0, -31.2, cap, fontsize=7.6, color=MUTE); save(fig, name)
if want('milcrisis'): mil('crisis-frente-trastorno.png', [A] * 17 + [Y] * 115 + ['#D3DDE4'] * 868, [(A, '17 con trastorno de pánico'), (Y, '115 con crisis, sin trastorno'), ('#D3DDE4', '868 sin crisis')], 'Cada punto, una persona de 1.000. De Jonge et al. (2016)')
if want('milgad'): mil('gad7-mil-personas.png', [G] * 62 + [A] * 8 + [Y] * 167 + ['#D3DDE4'] * 763, [(G, '62 detectadas'), (A, '8 pasadas por alto'), (Y, '167 falsas alarmas'), ('#D3DDE4', '763 bien descartadas')], 'Cálculo propio: prevalencia 7 %, sensibilidad 89 %, especificidad 82 %')

if want('bifasica'):
    fig, ax = plt.subplots(figsize=(6.4, 3.6)); clean(ax); x = np.linspace(0, 10, 300); y = 5 + 2.8 * np.exp(-((x - 3) / 1.2) ** 2) - 3.6 / (1 + np.exp(-(x - 5.6) * 2.4)); ax.plot(x, y, color=A, lw=3); ax.axhline(5, color=MUTE, ls='--', lw=1.1)
    ax.text(3, 8.1, 'Sube', ha='center', weight='bold', color=INK); ax.text(8.4, .75, 'Cae: posible desmayo', ha='center', weight='bold', color=INK); ax.axvspan(4.3, 5.5, color=G, alpha=.25, lw=0); ax.text(5.7, 7.3, 'Primeros avisos:\ntensar los músculos', color='#3C7D57', weight='bold', fontsize=9.4)
    ax.text(9.9, 5.2, 'nivel normal', fontsize=8.6, color=INK, ha='right'); ax.set_xlim(0, 10); ax.set_ylim(0, 9); ax.set_xticks([1.2]); ax.set_xticklabels(['Ve sangre'], color=INK); ax.set_yticks([]); ax.set_ylabel('Pulso y tensión arterial'); note(ax, y=-.2); save(fig, 'respuesta-bifasica.png')

if want('diferencial'):
    L = [('Las propias\nsensaciones', 'Pánico', A), ('El juicio\nde los demás', 'Ansiedad\nsocial', P), ('Separarse de\nalguien', 'Ansiedad por\nseparación', G), ('Un objeto o\nsituación', 'Fobia\nespecífica', Y), ('Un poco\nde todo', 'Ansiedad\ngeneralizada', V), ('Un recuerdo\ntraumático', 'TEPT', MUTE), ('Una duda\nque no cesa', 'TOC', MUTE)]
    fig, ax = canvas(8.4, 3.9, 21.4, 8.6); box(ax, 10.7, 7.7, 6.4, 1.2, '¿Qué teme?', INK, 12)
    for k, (a, b, c) in enumerate(L):
        x = 1.55 + k * 3.05; box(ax, x, 4.6, 2.85, 1.5, a, 'white', 7.8, INK, False, c); box(ax, x, 1.7, 2.85, 1.4, b, c, 8, INK if c == Y else 'white'); arr(ax, (10.7 + (x - 10.7) * .3, 7), (x, 5.45), MUTE, lw=1.1); arr(ax, (x, 3.75), (x, 2.5), INK, lw=1.2)
    txt(ax, 16.8 + 1.5, .5, 'fuera del grupo de ansiedad', 8, INK); save(fig, 'diferencial-ansiedad.png')

if want('teorias'):
    R = [('James-Lange', ['Estímulo', 'Cuerpo', 'Emoción'], A), ('Cannon-Bard', ['Estímulo', 'Cerebro', 'Cuerpo y emoción\na la vez'], P), ('Schachter-Singer', ['Estímulo', 'Activación +\netiqueta', 'Emoción'], G), ('Valoración', ['Estímulo', '¿Qué significa\npara mí?', 'Emoción y\ncuerpo'], Y), ('Construcción', ['Sensación y\ncontexto', 'Conceptos\naprendidos', 'Emoción\nconstruida'], V)]
    fig, ax = canvas(8, 4.7, 17, 10.4)
    for k, (t, s, c) in enumerate(R):
        y = 9.3 - 2.05 * k; txt(ax, 2, y, t, 10.4, c if c != Y else '#A87412', weight='bold')
        for j, u in enumerate(s):
            box(ax, 6.2 + 4.4 * j, y, 3.6, 1.35, u, c, 8.8, INK if c == Y else 'white')
            if j: arr(ax, (6.2 + 4.4 * j - 2.5, y), (6.2 + 4.4 * j - 1.9, y))
    save(fig, 'teorias-emocion.png')

if want('gross'):
    fig, ax = canvas(8.4, 3.4, 21, 7.2); arr(ax, (.3, 3.6), (20.8, 3.6), MUTE, lw=2.4, ms=16)
    for k, (t, e, c) in enumerate((('Elegir la\nsituación', '«No quedo con\nquien me humilla»', G), ('Modificar la\nsituación', '«¿Podemos hablar\nmás bajo?»', T), ('Dirigir la\natención', '«Miro el paisaje,\nno el reloj»', Y), ('Cambiar el\nsignificado', '«Es un ensayo,\nno un juicio»', P), ('Modular la\nrespuesta', '«Respiro o\nlo disimulo»', V))):
        x = 2.1 + 4.1 * k; box(ax, x, 5.5, 3.8, 1.5, t, c, 9.2, INK if c == Y else 'white'); ax.plot(x, 3.6, 'o', color=c, ms=10); txt(ax, x, 2.2, e, 8.2)
    txt(ax, .4, .6, 'Antes de la emoción', 9, INK, ha='left', weight='bold'); txt(ax, 20.6, .6, 'Con la emoción en marcha', 9, INK, ha='right', weight='bold'); save(fig, 'gross-regulacion.png')

if want('verguenza'):
    vbar('verguenza-culpa.png', ['Vergüenza', 'Culpa', 'Culpa por lo\nincontrolable', 'Culpa\ngeneralizada'], [.43, .28, .39, .42], [A, G, Y, V], 'Relación con síntomas depresivos (r)', 'Kim et al. (2011), 108 estudios', .52, dec, 5.8)

if want('coronaria'):
    forest('emociones-coronaria.png', ['Ira y hostilidad\n(Chida y Steptoe, 2009)', 'Ansiedad\n(Roest et al., 2010)', 'Ansiedad\n(Emdin et al., 2016)'], [(1.19, 1.05, 1.35), (1.26, 1.15, 1.38), (1.41, 1.23, 1.61)], [A, Y, P], 'Riesgo relativo de enfermedad coronaria', '1 = mismo riesgo. Asociación no equivale a causa', (.85, 1.75))

if want('sesgos'):
    table('sesgos-prueba.png', ['Sesgo', 'Qué se halló', 'Qué se discute'], [['Atención', 'Más atención a la amenaza: d = 0,45\n(Bar-Haim et al., 2007)', 'Sin sesgo de partida en 13 ensayos\n(Kruijt et al., 2019)'], ['Interpretación', 'Lo ambiguo se lee como amenaza:\ng = 0,83 (Chen et al., 2020)', 'La cifra puede estar inflada'], ['Memoria', 'Se recuerda más lo amenazante\n(Mitte, 2008)', 'No aparece en reconocimiento\nni en memoria implícita']], [2.6, 5.2, 5.2], [MUTE, G, A], w=8.2, rh=.8, fs=9.2, hfs=10.4)

if want('eficacia'):
    fig, ax = plt.subplots(figsize=(6, 3.6)); clean(ax); ax.bar([0, 3], [8, 8], color=G, width=.85, label='Nota (eficacia)'); ax.bar([.95, 3.95], [3.6, 8.8], color=A, width=.85, label='Esfuerzo gastado')
    ax.set_xticks([.47, 3.47]); ax.set_xticklabels(['Sin ansiedad', 'Con ansiedad'], color=INK, fontsize=10); ax.set_yticks([]); ax.set_ylim(0, 11.5); ax.legend(frameon=False, loc='upper center', ncol=2, fontsize=9.2); note(ax, y=-.17); save(fig, 'eficacia-eficiencia.png')

if want('encoge'):
    fig, ax = canvas(7, 3.6, 14, 7.2)
    ax.add_patch(Circle((2.8, 4.2), 1.95, color=A)); txt(ax, 2.8, 4.2, 'El doble\nde riesgo', 10.4, 'white', weight='bold'); ax.add_patch(Circle((7.9, 4.2), 1.1, color=Y)); txt(ax, 7.9, 4.2, 'No se\nsostiene', 8.8, INK, weight='bold'); ax.add_patch(Circle((12, 4.2), .2, color=P)); txt(ax, 12, 5.05, 'r = 0,003', 11.4, P, weight='bold')
    arr(ax, (5, 4.2), (6.6, 4.2)); arr(ax, (9.2, 4.2), (11.5, 4.2)); txt(ax, 2.8, 1.3, 'Primeros estudios', 9.4); txt(ax, 7.9, 1.3, 'Seguimientos\nmás largos', 9.4); txt(ax, 12, 1.3, '74.326 personas\n(Myrtek, 2001)', 9.4); ax.set_aspect('equal'); save(fig, 'efecto-que-encoge.png')

if want('autoestima'):
    fig, ax = canvas(7, 3.6, 14, 7.2)
    box(ax, 3, 3.6, 4, 2, 'Autoestima', P, 11.6); box(ax, 11.2, 5.6, 4, 1.7, 'Depresión', A, 11.4); box(ax, 11.2, 1.6, 4, 1.7, 'Ansiedad', Y, 11.4, INK)
    arr(ax, (4.6, 4.75), (9, 6.1), P, lw=4, ms=20); arr(ax, (9, 5.1), (5.2, 3.95), A, lw=2, ms=14); arr(ax, (4.6, 2.45), (9, 1.1), P, lw=2.5, ms=16); arr(ax, (9, 2.1), (5.2, 3.25), '#A87412', lw=2, ms=14)
    txt(ax, 6.4, 6, '−0,16', 11, P, weight='bold'); txt(ax, 7.6, 4.1, '−0,08', 10, A, weight='bold'); txt(ax, 6.4, 1.2, '−0,10', 11, P, weight='bold'); txt(ax, 7.6, 3.15, '−0,08', 10, '#A87412', weight='bold'); txt(ax, 7, .1, 'Efectos a lo largo del tiempo (β). Sowislo y Orth (2013)', 7.6, MUTE); save(fig, 'autoestima-dos-sentidos.png')

if want('exposicion'):
    fig, ax = canvas(8.2, 3.5, 18, 7.6)
    for x, c, n, t, e in ((3, P, '1 · Antes', '¿Qué temo que pase?', '«Si subo en ascensor,\nme ahogaré»'), (9, A, '2 · Durante', 'Hacerlo sin señales\nde seguridad', 'Sin móvil en la mano\nni acompañante'), (15, G, '3 · Después', '¿Qué ha pasado?\n¿Qué aprendo?', '«He pasado miedo,\npero he respirado»')):
        box(ax, x, 6.8, 5, .95, n, c, 10.6); txt(ax, x, 5.2, t, 10, weight='bold'); txt(ax, x, 3.5, e, 9)
    arr(ax, (5.6, 6.8), (6.4, 6.8)); arr(ax, (11.6, 6.8), (12.4, 6.8)); box(ax, 9, 1.2, 17, 1.1, 'Repetir en otros lugares, días y situaciones', V, 10.4); save(fig, 'exposicion-aprendizaje.png')

if want('dhd'):
    fig, ax = plt.subplots(figsize=(6.8, 3.7)); clean(ax); x = list(range(2013, 2024))
    for v, c, t, dy in (([55.16, 56.80, 56.55, 56.87, 56.24, 55.79, 55.25, 57.58, 59.22, 58.21, 56.32], P, 'Ansiolíticos', 2.4), ([29.82, 30.81, 31.02, 31.50, 31.66, 31.83, 32.11, 33.37, 34.08, 34.21, 33.73], A, 'Hipnóticos y sedantes', 2.4)):
        ax.plot(x, v, color=c, lw=2.8, marker='o', ms=5); ax.text(2013, v[0] + 3.6, t, color=c, weight='bold')
        for i in (0, int(np.argmax(v)), 10): ax.text(x[i], v[i] - 4.2, dec(v[i], 1), ha='center', fontsize=8.8, color=INK, weight='bold')
    ax.set_ylim(0, 70); ax.set_xlim(2012.5, 2023.6); ax.set_xticks(x[::2]); ax.set_ylabel('Dosis diarias por 1.000 habitantes', fontsize=8.8); note(ax, 'Ministerio de Sanidad (2025). Solo recetas financiadas', -.17); save(fig, 'ansioliticos-espana.png')

if want('mindfulness'):
    vbar('mindfulness-segun-control.png', ['Ningún\ntratamiento', 'Control activo\ninespecífico', 'Control activo\nespecífico', 'Tratamiento\ncon respaldo'], [.55, .35, .23, 0], [G, Y, V, P], 'Ventaja del mindfulness (d)', 'Goldberg et al. (2018). 0 = ninguna diferencia', .66, dec, 6)

if want('elegir'):
    fig, ax = canvas(8.4, 5.2, 20, 12)
    box(ax, 6, 11.1, 8.6, 1.2, '1 · ¿Hay riesgo?', INK, 11); box(ax, 15.8, 11.1, 7, 1.4, 'Primero, seguridad:\n024 · 016 · 112', A, 9.8); arr(ax, (10.4, 11.1), (12.2, 11.1)); txt(ax, 11.3, 11.55, 'Sí', 9.6, weight='bold')
    box(ax, 10, 8.5, 12.6, 1.2, '2 · ¿Dónde está el problema?', INK, 11); arr(ax, (6, 10.4), (7.2, 9.2)); txt(ax, 6.1, 9.7, 'No', 9.6, weight='bold')
    box(ax, 5, 5.9, 8.4, 1.5, 'En la situación: cambiarla\ny resolver problemas', Y, 9.8, INK); box(ax, 15, 5.9, 8.4, 1.5, 'En la alarma: exposición\ny terapia cognitivo-conductual', P, 9.8); arr(ax, (7, 7.8), (5.6, 6.75)); arr(ax, (13, 7.8), (14.4, 6.75))
    box(ax, 10, 3.4, 17, 1.2, '3 · ¿Hay un trastorno? ¿Cuánto limita?  →  más o menos intensidad', V, 9.8); arr(ax, (5, 5.05), (6, 4.1)); arr(ax, (15, 5.05), (14, 4.1)); box(ax, 10, 1.1, 17, 1.2, '4 · Entre opciones parecidas, decide lo que prefiere la persona', G, 9.8); arr(ax, (10, 2.7), (10, 1.8)); save(fig, 'elegir-tecnica.png')

if want('piel'):
    fig, ax = plt.subplots(figsize=(6.6, 3.4)); clean(ax); x = np.linspace(0, 60, 900); y = 3 + .006 * x
    for t0, h, l in ((9, 2.6, 'Ruido'), (27, 1.3, 'Recuerdo'), (44, 2, 'Pregunta')):
        d = np.clip(x - t0 - 1.5, 0, None); y = y + h * 2.2 * (np.exp(-d / 5) - np.exp(-d / 1.6)); ax.axvline(t0, color=A, ls='--', lw=1.2); ax.text(t0 - .6, 7.4, l, color=A, weight='bold', fontsize=9.4, ha='right')
    ax.plot(x, y, color=P, lw=2.8); ax.text(59.5, 2.55, 'nivel de base', ha='right', fontsize=8.8, color=INK); ax.set_ylim(1.5, 8); ax.set_xlim(0, 60); ax.set_yticks([]); ax.set_xlabel('Segundos'); ax.set_ylabel('Conductancia de la piel'); note(ax, y=-.24); save(fig, 'registro-piel.png')
