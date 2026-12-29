"""Figuras propias del temario de Nuevas Tecnologías Aplicadas a la Psicología. python tools/figuras.py [nombre…] → img/*"""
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
    ax.set_xlim(0, xmax); ax.set_xticks(range(0, int(xmax) + 1, 5)); ax.set_xlabel(xlabel, fontsize=8.6); clean(ax); ax.tick_params(axis='y', length=0); save(fig, name)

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


def steps(name, items, cols, w=8.2, h=2.5, ft=True, extra=None):
    n = len(items); fig, ax = canvas(w, h, n * 3, 5)
    for i, (t, d) in enumerate(items):
        x = i * 3 + 1.5
        box(ax, x, 3.6, 2.5, 1.5, t, cols[i % len(cols)], 9.2)
        txt(ax, x, 1.9, d, 8, INK, va='top' if d.count('\n') > 2 else 'center', linespacing=1.3)
        if i < n - 1: arr(ax, (x + 1.27, 3.6), (x + 1.73, 3.6))
    if extra: extra(ax)
    if ft: foot(ax, .2, .1)
    save(fig, name)

def vbars(name, labs, vals, cols, ymax, ylabel='', w=5.4, h=3.3, d=2, extra=None, ymin=0, f=None):
    fig, ax = plt.subplots(figsize=(w, h)); x = np.arange(len(vals))
    ax.bar(x, vals, color=cols, width=.58)
    for i, v in enumerate(vals):
        ax.text(i, max(v, 0) + (ymax - ymin) * .02, (f or (lambda z: dec(z, d).replace('-', '−')))(v), ha='center', fontsize=11, weight='bold', color=INK)
    ax.set_xticks(x); ax.set_xticklabels(labs, fontsize=9, color=INK); ax.set_ylim(ymin, ymax); ax.set_ylabel(ylabel, fontsize=8.6)
    if ymin < 0: ax.axhline(0, c=MUTE, lw=1); ax.spines['bottom'].set_visible(False)
    comma(ax.yaxis); clean(ax); ax.tick_params(axis='x', length=0)
    if extra: extra(ax)
    save(fig, name)

if want('mapa-herramientas'):
    fig, ax = canvas(8, 4.4, 18, 10)
    cols = {'h': P, 'g': T, 'n': A}
    for j, (t, c, L, R) in enumerate([('Profesional\nque conduce', P, 'Videollamada\nTeléfono', 'Terapia por mensajes\nCorreo'),
                                      ('Persona\nque guía', T, 'Chat de apoyo\ncon horario', 'Programa por módulos\ncon guía'),
                                      ('Nadie', A, 'Chatbot', 'App sin apoyo\nPrograma autoguiado')]):
        y = 7 - j * 2.6; panel(ax, 4.2, y - 1.1, 13.4, 2.2); box(ax, 2, y, 3.6, 2, t, c, 9.5)
        txt(ax, 7.6, y, L, 9.6); txt(ax, 14.2, y, R, 9.6)
    txt(ax, 7.6, 9.2, 'A la vez (síncrono)', 10, INK, weight=B); txt(ax, 14.2, 9.2, 'En diferido (asíncrono)', 10, INK, weight=B)
    txt(ax, 2, 9.2, '¿Quién hay?', 10, INK, weight=B); foot(ax, .2, .15); save(fig, 'mapa-herramientas.png')

if want('linea-tiempo-digital'):
    E = [('1966', 'ELIZA, el primer\nchatbot'), ('1990', 'TCC por ordenador\nen depresión'), ('1995', 'Realidad virtual\ny alturas'), ('2005', 'Ley del\nabandono'),
         ('2013', 'Guía de la APA de\ntelepsicología'), ('2017', 'Guía del Consejo\nGeneral español'), ('2020', 'La pandemia\nla hace rutina'), ('2025', 'Primer ensayo de un\nchatbot generativo')]
    fig, ax = canvas(8.4, 3.3, 24, 9); ln(ax, [.6, 23.4], [4.5, 4.5], MUTE, 2.5)
    for i, (y, t) in enumerate(E):
        x = 1.5 + i * 3; c = [P, G, A, V, T, P, A, Y][i]; u = i % 2 == 0
        ax.add_patch(Circle((x, 4.5), .22, fc=c, ec='white', zorder=3)); ln(ax, [x, x], [4.5, 6 if u else 3], c, 1.2)
        txt(ax, x, 6.5 if u else 2.5, y, 11, c, weight=B); txt(ax, x, 7.7 if u else 1.3, t, 8.2)
    save(fig, 'linea-tiempo-digital.png')

if want('cinco-preguntas-tecnologia'):
    fig, ax = canvas(6, 4.6, 12, 9.2); Q = ['¿Para qué?', '¿Funciona,\ncomparado con qué?', '¿Qué puede\nsalir mal?', '¿Qué pasa con\nlos datos?', '¿Quién\nresponde?']
    for i, q in enumerate(Q):
        a = np.pi / 2 - i * 2 * np.pi / 5; x, y = 6 + 4.1 * np.cos(a), 4.4 + 3.4 * np.sin(a)
        ln(ax, [6, x], [4.4, y], GR, 2, z=0); box(ax, x, y, 3.7, 1.5, f'{i+1}. {q}', [P, G, A, V, T][i], 9.4)
    box(ax, 6, 4.4, 2.6, 1.3, 'Cualquier\nherramienta', INK, 9.4); save(fig, 'cinco-preguntas-tecnologia.png')

if want('comparador-importa'):
    vbars('comparador-importa.png', ['Lista de\nespera', 'Atención sin\ntratamiento', 'Tratamiento\nhabitual'], [.70, .36, .31], [A, Y, P], .85, 'Tamaño del efecto (g)')

if want('abandono-app'):
    fig, ax = plt.subplots(figsize=(5.8, 3.3)); x = np.linspace(0, 30, 200); k = 3.3 + 96.7 * np.exp(-x / 2.9)
    k = k + (3.9 - (3.3 + 96.7 * np.exp(-15 / 2.9))) * np.exp(-((x - 15) / 6) ** 2)
    ax.fill_between(x, k, color=P, alpha=.12); ax.plot(x, k, c=P, lw=2, ls='--')
    for d, v in ((15, 3.9), (30, 3.3)):
        ax.plot(d, v, 'o', c=A, ms=8, zorder=4, clip_on=False); ax.text(d - (0 if d == 15 else 1.2), v + 9, f'Día {d}\n{pct(v)}', ha='center', fontsize=10, weight=B, color=A)
    ax.set_xlim(0, 30.5); ax.set_ylim(0, 105); ax.set_xlabel('Días desde la instalación', fontsize=9); ax.set_ylabel('Usuarios que siguen (%)', fontsize=9); clean(ax)
    ax.text(29.5, 96, 'Puntos: datos reales\nCurva: ilustrativa', fontsize=7.8, color=MUTE, ha='right', va='top'); save(fig, 'abandono-app.png')

if want('deterioro-icbt'):
    hbars('deterioro-icbt.png', ['Con tratamiento', 'Grupo de control'], [5.8, 17.4], [P, A], 21, w=6, h=1.9, xlabel='Personas que empeoran (%)', fs=10)

if want('eficacia-a-implantacion'):
    steps('eficacia-a-implantacion.png', [('Eficacia', '¿Funciona en\ncondiciones ideales?'), ('Efectividad', '¿Funciona en la\npráctica corriente?'), ('Implantación', '¿Se usa, se mantiene\ny llega a quien\nlo necesita?')], [P, G, Y], w=7.6, h=2.4)

if want('formatos-frente-presencial'):
    fig, ax = plt.subplots(figsize=(7.4, 2.5))
    for y, (m, l, h_, c) in zip((1, 0), ((.05, -.09, .20, P), (.02, -.09, .14, T))):
        ax.plot([l, h_], [y, y], c=c, lw=3); ax.plot(m, y, 's', c=c, ms=10); ax.text(h_ + .02, y, f'{dec(m)}  ({dec(l)} a {dec(h_)})'.replace('-', '−'), va='center', fontsize=9.4, color=INK)
    ax.axvline(0, c=MUTE, lw=1.2, ls='--'); ax.set_yticks([1, 0]); ax.set_yticklabels(['Carlbring et al. (2018)\n20 estudios', 'Hedman-Lagerlöf et al. (2023)\n31 ensayos'], fontsize=9, color=INK)
    ax.set_ylim(-.6, 1.6); ax.set_xlim(-.5, .5); ax.set_xlabel('Diferencia media (g). El cero significa «sin diferencias»', fontsize=9); comma(ax.xaxis); clean(ax); ax.tick_params(axis='y', length=0); save(fig, 'formatos-frente-presencial.png')

if want('telefono-presencial'):
    hbars('telefono-presencial.png', ['Por teléfono', 'En persona'], [20.9, 32.7], [T, P], 39, w=6, h=1.9, xlabel='Personas que dejaron el tratamiento (%)', fs=10)

if want('equivalencia-margen'):
    fig, ax = canvas(6.6, 3.4, 16, 8); ax.add_patch(Rectangle((5.2, 1.2), 4.6, 5.6, fc='#E4F0E9', ec='none'))
    ln(ax, [7.5, 7.5], [1.2, 6.8], MUTE, 1.2, '--'); txt(ax, 7.5, 7.3, 'Margen de equivalencia', 9, G, weight=B)
    for y, a, m, b, c, t in ((5.8, 6.2, 7.3, 8.5, G, 'Equivalente'), (4, 3.2, 7.4, 11.4, Y, 'No permite concluir'), (2.2, 1.1, 2.6, 4.2, A, 'Peor que lo conocido')):
        ln(ax, [a, b], [y, y], c, 3.2, z=2); ax.plot(m, y, 's', c=c, ms=9, zorder=3); txt(ax, 12, y, t, 9.6, INK, ha='left', weight=B)
    txt(ax, 2.6, .6, '← peor', 8.4, MUTE); txt(ax, 7.5, .6, 'sin diferencia', 8.4, MUTE); txt(ax, 11, .6, 'mejor →', 8.4, MUTE); foot(ax, 0, -.15); save(fig, 'equivalencia-margen.png')

if want('encuadre-videollamada'):
    fig, ax = canvas(8, 3.7, 18, 8.4)
    for x0, ok in ((.3, False), (9.3, True)):
        c = G if ok else A
        ax.add_patch(FancyBboxPatch((x0, 1.6), 8.2, 5.2, boxstyle='round,pad=0.02,rounding_size=.2', fc='#EEF3F6' if ok else '#FFF3CF', ec=c, lw=2.5))
        cx = x0 + 4.1; f = P if ok else '#59636B'
        if ok:
            ax.add_patch(Circle((cx, 5.2), .85, fc=f, ec='none')); ax.add_patch(FancyBboxPatch((cx - 1.7, 1.75), 3.4, 2.2, boxstyle='round,pad=0,rounding_size=.7', fc=f, ec='none'))
            for s in (-1, 1): ax.add_patch(Circle((cx + s * 2.2, 2.9), .36, fc=f, ec='none')); ln(ax, [cx + s * 1.5, cx + s * 2.2], [2.3, 2.8], f, 6)
        else:
            ax.add_patch(Rectangle((x0 + 1.2, 3), 5.8, 3.5, fc='#FFE08A', ec='white', lw=3)); ln(ax, [x0 + 4.1] * 2, [3, 6.5], 'white', 3)
            ax.add_patch(Circle((cx, 6), .72, fc=f, ec='none', zorder=3)); ax.add_patch(FancyBboxPatch((cx - 2.4, 1.7), 4.8, 3.5, boxstyle='round,pad=0,rounding_size=1.1', fc=f, ec='none', zorder=2))
        box(ax, cx, 7.7, 6, .9, 'Mejor' if ok else 'Peor', c, 10)
        txt(ax, cx, .8, 'Luz de frente, cámara a la altura\nde los ojos, manos visibles' if ok else 'Ventana detrás, cámara baja,\ncara a oscuras y sin manos', 8.8)
    save(fig, 'encuadre-videollamada.png')

if want('plan-corte'):
    fig, ax = canvas(6.4, 3.9, 14, 9); S = [('1. Reintentar', 'Dos minutos, con el mismo enlace', P), ('2. Llamar', 'Al teléfono pactado', T), ('3. Escribir', 'Mensaje neutro para nueva cita', G)]
    for i, (a, b, c) in enumerate(S):
        y = 7.8 - i * 2; box(ax, 2.6, y, 4.2, 1.2, a, c, 10); txt(ax, 5.1, y, b, 9.4, ha='left')
        if i < 2: arr(ax, (2.6, y - .65), (2.6, y - 1.35))
    box(ax, 7, 1.4, 13.2, 1.3, 'Si había riesgo: plan de urgencia desde el primer minuto', A, 9.8); save(fig, 'plan-corte.png')

if want('flujo-datos-consulta'):
    fig, ax = canvas(8, 3.4, 18, 8); box(ax, 2.2, 4, 3.4, 1.8, 'Paciente', G, 10.5); box(ax, 8, 4, 4.2, 2.2, 'Consulta\n(responsable)', P, 10.5); arr(ax, (3.95, 4), (5.85, 4)); txt(ax, 4.9, 4.6, 'datos', 8.4, MUTE)
    for y, t in ((6.6, 'Videollamada'), (4, 'Nube y copias'), (1.4, 'Gestoría')): box(ax, 15.6, y, 3.9, 1.4, t, T, 9.6); arr(ax, (10.15, 4 + (y - 4) * .3), (13.6, y))
    txt(ax, 15.6, 7.75, 'Encargados del tratamiento', 9, T, weight=B); txt(ax, 10.1, 1.5, 'contrato\ncon cada uno', 8.6, A, weight=B); foot(ax, .2, .1); save(fig, 'flujo-datos-consulta.png')

if want('numeros-legales'):
    fig, ax = canvas(6.8, 2.6, 15, 6)
    for x, n, u, t, c in ((2.5, '14', 'años', 'Edad para consentir\nel uso de los datos', P), (7.5, '72', 'horas', 'Plazo para notificar\nuna brecha con riesgo', A), (12.5, '5', 'años', 'Conservación mínima\ndesde el alta', G)):
        panel(ax, x - 2.3, .2, 4.6, 5.6); txt(ax, x, 4.3, n, 30, c, weight=B); txt(ax, x, 2.8, u, 10.5, c, weight=B); txt(ax, x, 1.3, t, 8.8)
    save(fig, 'numeros-legales.png')

if want('reloj-72-horas'):
    def ex(ax): ln(ax, [.3, 8.7], [.95, .95], A, 2); txt(ax, 4.5, .4, 'Máximo 72 horas desde que se conoce', 9, A, weight=B)
    steps('reloj-72-horas.png', [('1. Contener', 'Claves, sesiones,\nbloqueo, denuncia'), ('2. Valorar', '¿Qué riesgo hay\npara las personas?'), ('3. Notificar', 'A la autoridad,\nsi hay riesgo'), ('4. Avisar', 'A los pacientes,\nsi el riesgo es alto'), ('5. Documentar', 'Siempre')], [P, T, A, V, G], w=8.6, h=2.6, ft=False, extra=ex)

if want('alianza-correlacion'):
    vbars('alianza-correlacion.png', ['Presencial', 'Por internet'], [.278, .275], [P, T], .4, 'Correlación con el resultado (r)', w=4.6, d=3, extra=lambda ax: ax.set_yticks([0, .1, .2, .3, .4]))

if want('desinhibicion-seis'):
    fig, ax = canvas(8, 3.7, 18, 8.4); F = ['Anonimato\ndisociativo', 'Invisibilidad', 'Asincronía', 'Introyección\nsolipsista', 'Imaginación\ndisociativa', 'Minimización de\nla autoridad']
    for i, t in enumerate(F): box(ax, 2.2 + (i % 3) * 3.5, 6.6 - (i // 3) * 2.4, 3.2, 1.7, t, [P, T, G, V, Y, A][i], 8.8)
    ax.add_patch(Rectangle((.4, 2.9), 10.6, .06, color=GR)); txt(ax, 5.7, 2.2, 'En internet se dice y se hace\nlo que en persona no', 9.4, INK, weight=B)
    for y, t, d, c in ((6.2, 'Benigna', 'Sincerarse, pedir ayuda,\nser más amable', G), (2.9, 'Tóxica', 'Insultar, amenazar,\nhumillar', A)):
        arr(ax, (11.2, 4.6), (12.9, y)); box(ax, 15.3, y + .5, 4.5, 1, t, c, 10); txt(ax, 15.3, y - .8, d, 8.8)
    foot(ax, .3, .3); save(fig, 'desinhibicion-seis.png')

if want('primera-sesion-siete'):
    fig, ax = canvas(8.6, 2.9, 21, 7); S = [('Conexión', '¿Se oye y\nse ve bien?'), ('Identidad\ny lugar', '¿Dónde estás\nahora?'), ('Intimidad', '¿Puede oírte\nalguien?'), ('Plan', 'Cortes y\nurgencias'), ('Consen-\ntimiento', 'Hablado, no\nsolo firmado'), ('Motivo', '¿Qué te trae\naquí?'), ('Cierre', '¿Cómo ha sido\nhacerlo así?')]
    for i, (a, b) in enumerate(S):
        x = 1.5 + i * 3; c = P if i < 4 else G; box(ax, x, 4.6, 2.6, 1.9, a, c, 9); txt(ax, x, 2.6, b, 8.2)
        ax.add_patch(Circle((x, 6.2), .42, fc=c, ec='none')); txt(ax, x, 6.17, str(i + 1), 9.5, 'white', weight=B)
        if i < 6: arr(ax, (x + 1.3, 4.6), (x + 1.75, 4.6), ms=9)
    for a, b, t, c in ((.2, 11.8, 'Pocos minutos que sostienen el resto', P), (12.2, 20.8, 'La sesión', G)): ln(ax, [a, b], [1.5, 1.5], c, 2); txt(ax, (a + b) / 2, .9, t, 8.8, c, weight=B)
    save(fig, 'primera-sesion-siete.png')

if want('crisis-distancia'):
    fig, ax = canvas(8.4, 4.5, 20, 10.6); box(ax, 10, 9.7, 11, 1.3, 'Aparece riesgo: no cortar y confirmar dónde está', INK, 10)
    for x, t, L, c in ((3.4, 'Peligro inmediato', ['Mantener la conexión', '112 por otra línea,', 'con su dirección', 'Avisar al contacto', 'Seguir hasta que llegue ayuda'], A),
                       (10, 'Ideas con plan o medios,\nsin inmediatez', ['Alejar los medios hoy', 'Contacto presente', 'Plan de seguridad', 'Valorar urgencias', 'Llamada el mismo día'], Y),
                       (16.6, 'Ideas pasivas,\nsin plan', ['Plan de seguridad', 'Dar el 024', 'Cita en pocos días', 'Volver a preguntar'], T)):
        arr(ax, (10, 9), (x, 7.95)); box(ax, x, 7.1, 6, 1.5, t, c, 9.4); panel(ax, x - 3, 1.5, 6, 4.7)
        for i, l in enumerate(L): txt(ax, x, 5.6 - i * .85, l, 8.8)
    box(ax, 10, .7, 19.2, .95, 'En los tres casos: dejar escrito qué se preguntó, qué contestó y qué se decidió', P, 9); save(fig, 'crisis-distancia.png')

if want('guia-sin-guia'):
    vbars('guia-sin-guia.png', ['Con guía', 'Autoayuda\nsin guía'], [.63, .34], [P, Y], .8, 'Tamaño del efecto (g)', w=4.6)

if want('atencion-escalonada'):
    fig, ax = canvas(8.2, 3.9, 19, 9); S = [('Información y\nseguimiento', G), ('Programa\ncon guía', T), ('Tratamiento mixto\no psicoterapia', P), ('Atención\nespecializada', V)]
    for i, (t, c) in enumerate(S):
        h = 1.7 + i * 1.35; ax.add_patch(Rectangle((.3 + i * 4.6, 1.5), 4.5, h, fc=c, ec='none')); txt(ax, 2.55 + i * 4.6, 1.5 + h - .85, t, 9.2, 'white', weight=B)
    arr(ax, (.8, 5.2), (12.2, 8.5), A, lw=2); txt(ax, 3.6, 7.7, 'Se sube si no mejora, empeora,\nhay riesgo o la persona lo pide', 9, A, weight=B)
    txt(ax, 9.5, .85, 'En todos los escalones: medir los síntomas y revisar', 9.4, INK, weight=B); foot(ax, .3, .1); save(fig, 'atencion-escalonada.png')

if want('test-adaptativo'):
    fig, ax = plt.subplots(figsize=(5.8, 3.3)); x = np.arange(1, 21); e = .95 / np.sqrt(x * .75 + .2); n = 12
    ax.plot(x[:n], e[:n], '-o', c=P, lw=2, ms=5); ax.plot(x[n - 1:], e[n - 1:], '--', c=GR, lw=2, zorder=0); L = e[n - 1] + .004
    ax.axhline(L, c=A, lw=1.4, ls='--'); ax.plot(n, e[n - 1], 'o', c=A, ms=10, zorder=5)
    ax.text(20.3, L + .03, 'Precisión suficiente', ha='right', fontsize=9, color=A, weight=B); ax.annotate('Se detiene', (n, e[n - 1]), (n, .72), ha='center', fontsize=10, color=INK, weight=B, arrowprops=dict(arrowstyle='-|>', color=INK))
    ax.set_xlim(.5, 20.5); ax.set_ylim(0, 1.1); ax.set_yticks([]); ax.set_xticks([1, 5, 10, 15, 20]); ax.set_xlabel('Preguntas respondidas', fontsize=9); ax.set_ylabel('Error de medida', fontsize=9); clean(ax); note(ax, y=-.27); save(fig, 'test-adaptativo.png')

if want('ema-semana'):
    v = [2, 2, 3, 2, 1, 2, 5, 8, 4, 2, 2, 2, 2, 1, 2, 3, 2, 2, 2, 2, 2, 1, 2, 2, 2, 3, 2, 2, 1, 1, 1, 2, 1, 2, 2, 1, 2, 2, 1, 2, 3, 3]
    fig, ax = plt.subplots(figsize=(8, 2.9)); x = np.arange(42) / 6
    for d in range(0, 7, 2): ax.axvspan(d - .08, d + .92, color=SOFT, zorder=0)
    ax.plot(x, v, '-o', c=P, lw=1.8, ms=4.5); ax.plot(x[7], 8, 'o', c=A, ms=10, zorder=5); ax.annotate('Martes a las diez,\nantes de la reunión', (x[7], 8), (2.2, 8.1), fontsize=9.4, color=A, weight=B, va='center', arrowprops=dict(arrowstyle='-|>', color=A))
    ax.set_xticks([d + .42 for d in range(7)]); ax.set_xticklabels(['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], fontsize=9, color=INK); ax.set_ylim(0, 10); ax.set_xlim(-.08, 6.92); ax.set_ylabel('Ansiedad (0 a 10)', fontsize=9); clean(ax); ax.tick_params(axis='x', length=0)
    note(ax, 'Datos inventados para el ejemplo', -.24); save(fig, 'ema-semana.png')

if want('apps-efectos'):
    L = ['Alturas (pocos estudios)', 'Ansiedad social', 'Obsesivo-compulsivo', 'Depresión', 'Ansiedad generalizada', 'Estrés postraumático', 'Pánico']; W = [.90, .52, .51, .28, .26, .12, -.12]
    fig, ax = plt.subplots(figsize=(6.4, 3.4)); y = np.arange(7)[::-1]; ax.barh(y, W, color=[Y, T, T, P, P, P, MUTE], height=.62)
    for yy, w_ in zip(y, W): ax.text(max(w_, 0) + .015, yy, dec(w_).replace('-', '−') + ('  (sin beneficio)' if w_ < 0 else ''), va='center', fontsize=9.6, weight=B, color=INK)
    ax.axvline(0, c=MUTE, lw=1); ax.set_yticks(y); ax.set_yticklabels(L, fontsize=9.4, color=INK); ax.set_xlim(-.2, 1.05); ax.set_xlabel('Tamaño del efecto (g)', fontsize=9); comma(ax.xaxis); clean(ax); ax.tick_params(axis='y', length=0); save(fig, 'apps-efectos.png')

if want('piramide-app'):
    fig, ax = canvas(6.4, 4, 14, 8.8); S = [('1. Acceso y contexto', '¿Quién la hace? ¿Cuánto cuesta?', G), ('2. Privacidad y seguridad', '¿Qué hace con los datos?', A), ('3. Base clínica', '¿Hay estudios de esta app?', P), ('4. Facilidad de uso', '¿La usará esta persona?', T), ('5. Integración', '¿Encaja en el tratamiento?', V)]
    for i, (a, b, c) in enumerate(S):
        w_ = 12.4 - i * 1.35; y = 1.2 + i * 1.6; box(ax, 6.6, y, w_, 1.4, '', c); txt(ax, 6.6, y + .25, a, 9.6, 'white', weight=B); txt(ax, 6.6, y - .33, b, 8.4, 'white')
    arr(ax, (13.5, .7), (13.5, 8.2), INK, lw=2); save(fig, 'piramide-app.png')

if want('jitai-piezas'):
    fig, ax = canvas(8.2, 3, 20, 7.2)
    for x, t, d, c in ((2.3, 'Punto de decisión', 'Las 22 h', P), (7.4, 'Variable', 'Ganas de fumar,\nde 0 a 10', T), (12.3, 'Regla', '¿7 o más?', V)):
        box(ax, x, 4.4, 4, 1.3, t, c, 9.6); txt(ax, x, 2.8, d, 9)
    arr(ax, (4.35, 4.4), (5.35, 4.4)); arr(ax, (9.45, 4.4), (10.25, 4.4))
    box(ax, 17.7, 6, 4.2, 1.6, 'Sí: ejercicio\nde dos minutos', G, 9.4); box(ax, 17.7, 2.6, 4.2, 1.6, 'No: no se\nenvía nada', MUTE, 9.4); arr(ax, (14.35, 4.6), (15.55, 5.9)); arr(ax, (14.35, 4.2), (15.55, 2.8)); foot(ax, .3, .8); save(fig, 'jitai-piezas.png')

if want('sensor-interpretacion'):
    fig, ax = canvas(8.2, 2.9, 20, 7); S = [('Sensor', 'Luz verde en\nla muñeca'), ('Señal', 'Cambios en el\nflujo de sangre'), ('Indicador', 'Pulso y su\nvariabilidad'), ('Interpretación', '«Estás\nestresado»')]
    for i, (a, b) in enumerate(S):
        x = 2.4 + i * 5.05; box(ax, x, 5.7, 3.9, 1.3, a, [P, T, Y, A][i], 10); txt(ax, x, 4.1, b, 9.2)
        if i < 3: arr(ax, (x + 1.98, 5.7), (x + 3.05, 5.7))
    ax.add_patch(plt.Polygon([(.5, 1.9), (19.4, 1.4), (19.4, 2.7)], fc=A, alpha=.35, ec='none')); txt(ax, 10, .9, 'El margen de error crece en cada paso', 9.4, A, weight=B); foot(ax, .3, .15); save(fig, 'sensor-interpretacion.png')

if want('neurofeedback-ciego'):
    fig, ax = plt.subplots(figsize=(6, 1.9)); ax.axvline(0, c=MUTE, lw=1.3, ls='--'); ax.plot([-.10, .18], [0, 0], c=P, lw=4); ax.plot(.04, 0, 's', c=P, ms=12)
    ax.text(.21, 0, '0,04  (−0,10 a 0,18)', ha='left', va='center', fontsize=10.5, weight=B, color=INK); ax.text(-.45, -.62, 'Sin efecto = 0', fontsize=8.4, color=MUTE)
    for v_, t in ((.2, 'pequeño'), (.5, 'medio')): ax.axvline(v_, ymax=.12, c=MUTE, lw=1.2); ax.text(v_, -.55, t, fontsize=8.4, color=MUTE, ha='center')
    ax.set_ylim(-.9, .7); ax.set_xlim(-.5, .62); ax.set_yticks([]); comma(ax.xaxis); ax.set_xlabel('Efecto sobre los síntomas de TDAH (diferencia de medias estandarizada)', fontsize=8.8); clean(ax); ax.spines['left'].set_visible(False); save(fig, 'neurofeedback-ciego.png')

if want('videojuegos-criterios'):
    fig, ax = canvas(8.2, 3.2, 20, 7.6)
    for x, a, b, c in ((2.8, 'Pérdida de control', 'No logra parar ni\nlimitar el juego', P), (8.6, 'Prioridad creciente', 'Pasa por delante de\nintereses y tareas', T), (14.4, 'Continuar pese al daño', 'Sigue o aumenta aunque\nhaya consecuencias', V)):
        box(ax, x + 1.4, 6.6, 5.4, 1.2, a, c, 9.6); txt(ax, x + 1.4, 5, b, 9); arr(ax, (x + 1.4, 4.2), (x + 1.4, 3.4))
    box(ax, 10, 2.5, 18.8, 1.4, 'Deterioro importante en la vida personal, familiar, social o escolar', A, 9.8); txt(ax, 10, 1, 'Por lo general, durante al menos 12 meses. El número de horas no figura entre los criterios.', 9, INK, weight=B); save(fig, 'videojuegos-criterios.png')

if want('continuo-realidad'):
    from matplotlib.colors import LinearSegmentedColormap
    fig, ax = canvas(8.2, 2.7, 20, 6.4); ax.imshow(np.linspace(0, 1, 200)[None], extent=(.5, 19.5, 3.9, 4.5), aspect='auto', cmap=LinearSegmentedColormap.from_list('c', [G, T, P, V])); ax.set_xlim(0, 20); ax.set_ylim(0, 6.4)
    for x, a, b, c in ((2.4, 'Mundo real', 'Una araña\nen un tarro', G), (7.5, 'Realidad aumentada', 'Una araña virtual\nen tu mesa', T), (12.6, 'Realidad mixta', 'La araña virtual\nrodea tu taza', P), (17.6, 'Realidad virtual', 'Una habitación virtual\ncon una araña', V)):
        txt(ax, x, 5.4, a, 10, c, weight=B); ax.add_patch(Circle((x, 4.2), .3, fc='white', ec=c, lw=2.2, zorder=4)); txt(ax, x, 2.5, b, 9)
    foot(ax, .3, .5); save(fig, 'continuo-realidad.png')

if want('inmersion-presencia'):
    fig, ax = canvas(8.2, 3.2, 20, 7.6); panel(ax, .3, .8, 6.4, 6.5); panel(ax, 9, .8, 10.7, 6.5)
    box(ax, 3.5, 6.4, 5.8, 1.1, 'Inmersión: el aparato', P, 9.8); [txt(ax, 3.5, 4.8 - i * 1.15, t, 9.2) for i, t in enumerate(['Campo de visión', 'Rapidez de respuesta', 'Seguimiento de los gestos'])]
    arr(ax, (6.9, 4), (8.8, 4), lw=2); txt(ax, 7.85, 4.7, 'favorece', 8.4, MUTE); box(ax, 14.35, 6.4, 10, 1.1, 'Presencia: la persona', A, 9.8)
    for x, a, b in ((11.75, 'Ilusión de lugar', '«Estoy aquí»'), (16.95, 'Plausibilidad', '«Esto está pasando»')): box(ax, x, 4.3, 4.7, 1.1, a, V, 9.2); txt(ax, x, 2.8, b, 9.6, INK, style='italic')
    txt(ax, 14.35, 1.5, '…aunque sé que no', 9, MUTE); foot(ax, .3, .2); save(fig, 'inmersion-presencia.png')

if want('rv-comparadores'):
    vbars('rv-comparadores.png', ['Lista de\nespera', 'Placebo\npsicológico', 'Exposición\nen vivo'], [.90, .78, -.07], [A, Y, P], 1.1, 'Tamaño del efecto (g)', ymin=-.2, extra=lambda ax: ax.text(2, .2, 'sin diferencia\nsignificativa', ha='center', fontsize=8.6, color=MUTE))

if want('avatar2-tiempo'):
    fig, ax = plt.subplots(figsize=(5.8, 3.3))
    for v_, c, t in (([.38, .22], T, 'Breve'), ([.58, .38], P, 'Ampliada')):
        ax.plot([0, 1], v_, c=c, lw=2.4); ax.plot(0, v_[0], 'o', c=c, ms=10); ax.plot(1, v_[1], 'o', mfc='white', mec=c, mew=2.2, ms=10)
        ax.text(-.07, v_[0], f'{t}  {dec(v_[0])}', ha='right', va='center', fontsize=10, color=c, weight=B); ax.text(1.07, v_[1], dec(v_[1]), va='center', fontsize=10, color=c, weight=B)
    ax.set_xlim(-.6, 1.35); ax.set_ylim(0, .72); ax.set_xticks([0, 1]); ax.set_xticklabels(['16 semanas', '28 semanas'], fontsize=10, color=INK); ax.set_ylabel('Mejora del malestar (d)', fontsize=9); comma(ax.yaxis); clean(ax)
    ax.text(-.57, .03, 'Círculo relleno: diferencia significativa. Vacío: no significativa', fontsize=8, color=MUTE); save(fig, 'avatar2-tiempo.png')

if want('falsas-alarmas'):
    fig, ax = canvas(6.2, 4.3, 25, 17.3); N = 500
    for i in range(N): ax.add_patch(Circle((i % 25 + .5, 14.8 - (i // 25) * .68), .22, fc=A if i == 262 else '#C9D2D8', ec='none'))
    ax.add_patch(Circle((12.5, 14.8 - 10 * .68), .55, fc='none', ec=A, lw=2)); txt(ax, 12.5, 16.5, 'De cada 500 avisos, uno es verdadero', 10.5, INK, weight=B)
    txt(ax, 12.5, .7, '100.000 personas · 20 casos · sensibilidad 50 % · especificidad 95 %\n10 aciertos y 4.999 falsas alarmas', 9, INK); save(fig, 'falsas-alarmas.png')

if want('riesgo-ia-ue'):
    fig, ax = canvas(6.8, 4.1, 15, 9.4); S = [('Resto de usos', 'Sin obligaciones especiales', 14.4, G), ('Transparencia · agosto de 2026', 'Avisar de que se habla con una máquina', 12.4, T), ('Alto riesgo · diciembre de 2027', 'Selección de personal, educación', 10.4, Y), ('Prohibido · febrero de 2025', 'Inferir emociones en la\nescuela o el trabajo*', 8.4, A)]
    for i, (a, b, w_, c) in enumerate(S):
        h = 1.9 if i < 3 else 2.3; y = 1.6 + i * 2.05 + (.2 if i == 3 else 0); box(ax, 7.5, y, w_, h, '', c); txt(ax, 7.5, y + (.42 if i < 3 else .65), a, 9.8, 'white', weight=B); txt(ax, 7.5, y - (.4 if i < 3 else .4), b, 8.8, 'white')
    txt(ax, .3, .2, '* Salvo motivos médicos o de seguridad', 7.8, MUTE, ha='left'); save(fig, 'riesgo-ia-ue.png')
