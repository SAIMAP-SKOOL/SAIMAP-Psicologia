"""Figuras propias del temario de Neurociencia del trauma. python3 tools/figuras.py → img/*"""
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

# ---------- U1 ----------
if want('fig-trayectorias'):
    bars('fig-trayectorias.png', [('Resiliencia\n(pocos síntomas siempre)', 65.7, G), ('Recuperación\n(suben y bajan)', 20.8, P), ('Curso crónico', 10.6, A), ('Inicio demorado', 8.9, Y)], 'Personas expuestas, media de los estudios (%)', 'Galatzer-Levy et al. (2018), 54 estudios. Cada media se calculó por separado: no suman 100', 78, h=3.4)
if want('fig-mapa'):
    table('fig-mapa.png', ['Región', 'Participa en', 'Un error frecuente'], [('Amígdala', 'detectar lo relevante,\naprender señales de peligro', 'llamarla «el centro\ndel miedo»'), ('Hipocampo', 'situar los recuerdos\nen su lugar y momento', 'creer que es el «almacén»\nde todos los recuerdos'), ('Prefrontal\nventromedial', 'regular la respuesta,\nrecordar que algo ya es seguro', 'pensar que «se apaga»\npor completo'), ('Cingulada dorsal\ne ínsula', 'alertar y notar\nlo que pasa en el cuerpo', 'atribuirles\nuna sola emoción'), ('Hipotálamo\ny tronco cerebral', 'poner en marcha hormonas,\ncorazón, postura', 'llamarlos\n«cerebro reptiliano»')], [4.2, 6.2, 5.6], [INK, P, A], w=9.8, rh=.74, fs=9.8, hfs=10.8)
if want('fig-tecnicas'):
    table('fig-tecnicas.png', ['Técnica', 'Qué mide', 'Punto fuerte', 'Límite'], [('Resonancia\nestructural', 'tamaño y grosor', 'mucho detalle', 'no dice cómo funciona'), ('Resonancia\nfuncional', 'cambios de oxígeno\nen la sangre', 'sitúa la actividad', 'indirecta y lenta\n(segundos)'), ('Imagen por\ndifusión', 'movimiento del agua en\nla sustancia blanca', 'estima conexiones', 'no ve axones sueltos'), ('EEG', 'actividad eléctrica\nen el cuero cabelludo', 'muy rápida\n(milisegundos)', 'sitúa mal el origen'), ('PET', 'moléculas marcadas', 'receptores\ny metabolismo', 'usa radiación')], [3.9, 5.2, 4.3, 5], [INK, P, G, A], w=10.2, rh=.72, fs=9.5, hfs=10.6)
# ---------- U2 ----------
if want('fig-dosvias'):
    fig, ax = canvas(9.4, 5.2, 18.8, 10.4)
    box(ax, 9.4, 9.6, 6.4, 1, 'Señal de peligro', INK, 11)
    box(ax, 9.4, 7.9, 6.4, 1, 'Hipotálamo', P, 11); arr(ax, (9.4, 9.05), (9.4, 8.45))
    txt(ax, 4.2, 6.75, 'Vía rápida: segundos', 10.4, A, weight='bold'); txt(ax, 14.6, 6.75, 'Vía lenta: minutos', 10.4, V, weight='bold')
    for x, c, L in ((4.2, A, ['Sistema simpático', 'Médula suprarrenal', 'Adrenalina y noradrenalina']), (14.6, V, ['CRH → hipófisis', 'ACTH → corteza suprarrenal', 'Cortisol'])):
        arr(ax, (9.4 + (-2 if x < 9 else 2), 7.35), (x, 7.05), c)
        for i, t in enumerate(L):
            y = 5.8 - 1.55 * i; box(ax, x, y, 6.4, .95, t, c, 10)
            if i: arr(ax, (x, y + 1.05), (x, y + .52), c)
    txt(ax, 4.2, 1.35, 'late más rápido el corazón,\nsube la tensión, llega energía', 9.6); txt(ax, 14.6, 1.35, 'mantiene la energía y, al llegar\nal cerebro, frena la propia vía', 9.6)
    ax.add_patch(FancyArrowPatch((11.35, 2.7), (10.4, 7.35), arrowstyle='-|>', mutation_scale=13, color=G, lw=1.8, ls='--', connectionstyle='arc3,rad=-.18')); txt(ax, 9.2, 4.5, 'freno', 10, G, weight='bold')
    note(ax, ESQ, -.01); save(fig, 'fig-dosvias.png')
if want('fig-extincion'):
    fig, ax = plt.subplots(figsize=(8.6, 3.7)); clean(ax)
    a = np.linspace(0, 3, 50); ax.plot(a, .1 + .8 * (1 - np.exp(-1.5 * a)), color=A, lw=2.6); b_ = np.linspace(3.4, 7, 60); ax.plot(b_, .12 + .78 * np.exp(-1.1 * (b_ - 3.4)), color=G, lw=2.6)
    d = np.linspace(7.4, 9.6, 30); ax.plot(d, .18 + .02 * np.cos(d), color=P, lw=2.6); ax.plot(d, .62 + .03 * np.cos(d * 2), color=V, lw=2.6, ls='--')
    for x in (3.2, 7.2): ax.axvline(x, color=MUTE, lw=1, ls=':')
    for x, t in ((1.5, 'Aprender\nseñal + daño'), (5.2, 'Extinguir\nseñal sin daño'), (8.6, 'Recordar\notro día')): ax.text(x, 1.14, t, ha='center', va='center', fontsize=10, color=INK, weight='bold')
    ax.text(9.75, .18, 'mismo lugar', color=P, fontsize=9.6, va='center'); ax.text(9.75, .62, 'lugar distinto\no tras un tiempo', color=V, fontsize=9.6, va='center')
    ax.set_xlim(0, 12); ax.set_ylim(0, 1.28); ax.set_xticks([]); ax.set_yticks([]); ax.set_ylabel('Respuesta de miedo'); ax.set_xlabel('Tiempo'); note(ax, 'Curvas ilustrativas, no datos. La extinción no borra: el miedo puede volver', -.17); save(fig, 'fig-extincion.png')
if want('fig-carga'):
    fig, axs = plt.subplots(1, 4, figsize=(10.4, 2.9)); x = np.linspace(0, 10, 400); g = lambda m, s=.7: np.exp(-(x - m) ** 2 / (2 * s ** 2))
    D = [('Respuesta sana', .12 + .8 * g(3), G, 'sube y se apaga'), ('Golpes repetidos', .12 + .75 * sum(g(m, .5) for m in (1.5, 4, 6.5, 9)), Y, 'sin tiempo de recuperarse'), ('No se apaga', .12 + .75 / (1 + np.exp(-3 * (x - 2.2))), A, 'sigue activa sin motivo'), ('Se queda corta', .12 + .2 * g(3), V, 'otros sistemas compensan')]
    for ax, (t, y, c, s_) in zip(axs, D):
        clean(ax); ax.plot(x, y, color=c, lw=2.6); ax.fill_between(x, 0, y, color=c, alpha=.15); ax.set_ylim(0, 1.1); ax.set_xticks([]); ax.set_yticks([]); ax.set_title(t, fontsize=10.8, weight='bold'); ax.set_xlabel(s_, fontsize=9.4)
    axs[0].set_ylabel('Respuesta de estrés'); fig.text(.01, -.03, 'Curvas ilustrativas a partir de los tipos de carga alostática de McEwen (1998), no datos', fontsize=7.6, color=MUTE); fig.tight_layout(); fig.savefig(f'{OUT}/fig-carga.png', dpi=200, bbox_inches='tight', pad_inches=.12); plt.close(fig); print('ok carga')
# ---------- U3 ----------
if want('fig-dual'):
    table('fig-dual.png', ['', 'Recuerdo sensorial', 'Recuerdo con contexto'], [('De qué está hecho', 'imágenes, sonidos, olores,\nsensaciones del cuerpo', 'un relato con palabras,\nlugar y fecha'), ('Cómo vuelve', 'sin querer, ante\nuna señal parecida', 'cuando se busca\no se cuenta'), ('Cómo se vive', '«está pasando»', '«pasó»'), ('Qué ayuda', 'unirlo al contexto', 'completarlo y darle\nsignificado')], [3.8, 5.6, 5.6], [MUTE, A, P], w=9.4, rh=.74, fs=10, hfs=11)
if want('fig-reconsolidacion'):
    pasos('fig-reconsolidacion.png', [('Recuerdo\nguardado', 'estable', P), ('Se reactiva', 'algo nuevo o\ninesperado ayuda', Y), ('Queda abierto\na cambios', 'durante un tiempo\nlimitado', A), ('Se guarda\notra vez', 'igual, más fuerte\no con menos carga', G)], 'Esquema de la hipótesis de la reconsolidación. Bien probada en animales; en personas, resultados desiguales', h=2.7, fs=9.8)
# ---------- U4 ----------
if want('fig-tipos'):
    table('fig-tipos.png', ['Tipo de marcador', 'Pregunta que responde', 'Situación en el TEPT'], [('De riesgo', '¿quién es más\nvulnerable?', 'pistas de grupo'), ('Diagnóstico', '¿lo tiene ahora?', 'ninguno validado'), ('Pronóstico', '¿cómo evolucionará?', 'en investigación'), ('Predictivo', '¿le irá bien con\neste tratamiento?', 'estudios pequeños'), ('De seguimiento', '¿está cambiando?', 'en investigación')], [4.4, 5.6, 4.6], [INK, P, A], w=9.2, rh=.66, fs=10, hfs=10.8)
if want('fig-solape'):
    fig, ax = plt.subplots(figsize=(8.4, 3.6)); clean(ax); x = np.linspace(-3.6, 3.6, 400); n = lambda m: np.exp(-(x - m) ** 2 / 2) / np.sqrt(2 * np.pi)
    ax.fill_between(x, 0, n(0), color=P, alpha=.35); ax.fill_between(x, 0, n(-.17), color=A, alpha=.35); ax.plot(x, n(0), color=P, lw=2.2); ax.plot(x, n(-.17), color=A, lw=2.2)
    ax.text(1.35, .3, 'expuestas\nsin TEPT', color=P, fontsize=10.6, weight='bold'); ax.text(-1.6, .3, 'con TEPT', color=A, fontsize=10.6, weight='bold', ha='right'); ax.set_ylim(0, .46); ax.set_yticks([]); ax.set_xticks([-3, 0, 3]); ax.set_xticklabels(['más pequeño', 'media', 'más grande']); ax.tick_params(axis='x', labelsize=10); ax.set_xlabel('Volumen del hipocampo')
    note(ax, 'Curvas normales dibujadas con la diferencia media de Logue et al. (2018): d = −0,17. Se solapan en torno al 93 % (cálculo propio)', -.3); save(fig, 'fig-solape.png')
if want('fig-redes'):
    tarjetas('fig-redes.png', [('Red de saliencia', 'ínsula anterior y\ncingulada dorsal\n\n«¿Qué importa ahora?»\n\nEn el TEPT, en promedio,\nmás conectada', A), ('Red por defecto', 'zonas mediales y\ncingulada posterior\n\n«¿Quién soy, qué viví?»\n\nEn el TEPT, en promedio,\nmenos conectada', P), ('Red ejecutiva central', 'zonas frontales laterales\ny parietales\n\n«¿Qué quiero hacer?»\n\nLe cuesta más\ntomar el mando', G)], 'Síntesis a partir de Menon (2011), Koch et al. (2016) y Akiki et al. (2017). Son medias de grupo, con estudios discordantes', h=4)
if want('fig-disociacion'):
    table('fig-disociacion.png', ['', 'Reviviscencia intensa', 'Desconexión'], [('Cómo se siente', 'miedo, imágenes,\ncorazón acelerado', '«no soy yo»,\n«parece un sueño»'), ('Freno prefrontal', 'escaso', 'excesivo'), ('Respuesta emocional', 'desbordada', 'amortiguada'), ('Qué ayuda primero', 'bajar la activación', 'volver al presente\ny al cuerpo')], [4.2, 5.4, 5.4], [MUTE, A, P], w=9.4, rh=.68, fs=10.2, hfs=11)
# ---------- U5 ----------
if want('fig-cortisol'):
    forest('fig-cortisol.png', [('Meewisse et al. (2007)\nsangre y otras muestras', -.12, -.32, .08, P), ('Pan et al. (2018)\nsaliva', -.28, -.53, -.04, A)], 'Diferencia de cortisol, TEPT menos controles (DME e IC 95 %)', 'Dos metaanálisis. Si la línea cruza el cero, la diferencia no es significativa. Negativo: menos cortisol con TEPT', -.7, .7, w=8.6)
if want('fig-senales'):
    bars('fig-senales.png', [('Corazón ante recuerdos\ndel trauma', .27, A), ('Conductancia: tarda\nen habituarse', .21, V), ('Pulso en reposo', .18, P), ('Sobresalto\n(parpadeo)', .13, Y)], 'Relación con el TEPT (correlación r)', 'Pole (2007), metaanálisis. Son asociaciones pequeñas o medianas: no sirven para diagnosticar a una persona', .34, dec_=2, suf='', h=3.5)
# ---------- U6 ----------
if want('fig-auc'):
    fig, ax = plt.subplots(figsize=(8, 3.5)); clean(ax)
    L = [('Estructura (TEPT\nfrente a controles)', 60, P), ('Reposo', 59, P), ('Difusión', 56, P), ('Frente a personas\nsin trauma', 75, G)]
    for i, (l, v, c) in enumerate(L[::-1]): ax.barh(i, v, color=c, height=.6); ax.text(v + 1, i, f'{v} %', va='center', fontsize=10.4, weight='bold', color=INK)
    ax.axvline(50, color=A, lw=2, ls='--'); ax.text(50, 3.62, 'azar', color=A, fontsize=10, weight='bold', ha='center', va='center', bbox=dict(fc='white', ec='none', pad=2)); ax.set_yticks(range(4)); ax.set_yticklabels([l[0] for l in L[::-1]], fontsize=10, color=INK); ax.set_xlim(0, 100); ax.set_ylim(-.5, 3.85); ax.set_xlabel('Acierto del algoritmo (área bajo la curva, %)')
    note(ax, 'Zhu et al. (2023), consorcio ENIGMA-PGC, más de 20 centros. 50 % equivale a adivinar; 100 %, a no fallar nunca', -.27); save(fig, 'fig-auc.png')
if want('fig-cribado'):
    fig, ax = canvas(9.2, 4.5, 18.4, 9); box(ax, 9.2, 8.2, 7, 1, '1.000 personas', INK, 11.4)
    for x, t, c in ((4.7, '50 con TEPT', A), (13.7, '950 sin TEPT', P)): box(ax, x, 5.9, 6, 1, t, c, 11); arr(ax, (9.2, 7.65), (x, 6.45))
    for x, t, c, p in ((2.5, '43\ndan positivo', A, 4.7), (6.9, '7\nse escapan', MUTE, 4.7), (11.5, '219\nfalsos positivos', Y, 13.7), (15.9, '731\ndan negativo', G, 13.7)): box(ax, x, 3.2, 4, 1.5, t, c, 10.6, tc=INK if c == Y else 'white'); arr(ax, (p, 5.35), (x, 4))
    txt(ax, 9.2, 1.3, 'De 262 positivos, solo 43 tienen TEPT: alrededor del 16 %', 11.4, INK, weight='bold'); note(ax, 'Cálculo ilustrativo: prevalencia 5 %, sensibilidad 85 %, especificidad 77 % (las del panel de Dean et al., 2020)', -.01); save(fig, 'fig-cribado.png')
if want('fig-frases'):
    table('fig-frases.png', ['Mejor no decir', 'Se puede decir', 'Por qué'], [('«Tienes el hipocampo\nencogido»', '«Tu memoria trae esto\ncomo si pasara ahora»', 'la media de un grupo no\ndescribe a una persona'), ('«Tu cerebro está dañado»', '«Tu cerebro aprendió\na protegerte»', 'aprender también\npermite cambiar'), ('«La amígdala te\nsecuestra»', '«La alarma salta antes\nde que puedas pensar»', 'describe sin inventar\nun culpable'), ('«Un escáner lo\ndemostraría»', '«Lo que me cuentas\nes lo que importa»', 'el diagnóstico es clínico')], [5, 5.6, 5.2], [A, G, INK], w=9.8, rh=.78, fs=9.9, hfs=10.8)
# ---------- U7 ----------
if want('fig-amenaza'):
    table('fig-amenaza.png', ['', 'Amenaza', 'Privación'], [('Qué ocurre', 'hay daño o miedo: golpes,\nabuso, violencia en casa', 'falta lo necesario: trato,\npalabras, estímulos'), ('Qué aprende el niño', 'a detectar el peligro', 'a arreglarse con poco'), ('Dónde se ven más\ndiferencias', 'amígdala, hipocampo,\nprefrontal medial', 'zonas frontoparietales'), ('Qué suele costar', 'miedo y regulación', 'lenguaje, atención,\nplanificar')], [4.2, 5.8, 5.4], [MUTE, A, P], w=9.6, rh=.74, fs=10, hfs=11.2)
if want('fig-bucarest'):
    pasos('fig-bucarest.png', [('136 niños en\ninstituciones', 'menores de\n3 años', INK), ('Sorteo', 'asignación\nal azar', Y), ('Dos caminos', 'familia de acogida o\nseguir como estaban', P), ('Años de\nseguimiento', 'hasta la juventud', V), ('Resultado', 'mejor desarrollo con\nacogida temprana y estable', G)], 'Proyecto de Bucarest (Nelson et al., 2007; Johnson et al., 2010; Humphreys et al., 2022). Hubo además 72 niños que vivían en familia', h=2.9, fs=9.2)
# ---------- U8 ----------
if want('fig-estrategias'):
    table('fig-estrategias.png', ['Lo que aprendió', 'De qué protegía', 'Qué cuesta hoy'], [('Vigilar cada gesto', 'anticipar el enfado', 'ver rechazo donde no lo hay,\nagotarse'), ('Complacer', 'evitar el castigo', 'no saber qué quiere,\nsentirse usada'), ('No pedir nada', 'no quedar expuesta', 'soledad, cargar con todo'), ('Apartarse primero', 'no ser abandonada', 'perder relaciones buenas'), ('Apagar lo que siente', 'soportar lo insoportable', 'no reconocer el dolor\nni la alegría')], [4.6, 4.8, 5.8], [INK, G, A], w=9.6, rh=.68, fs=10, hfs=11)
# ---------- U9 ----------
if want('fig-vias'):
    tarjetas('fig-vias.png', [('Crianza', 'padres agotados,\nasustados o irritables\n\nmenos sintonía,\nmás alerta', P), ('Relato y silencio', 'lo que se repite\ny lo que no se nombra\n\nlos hijos notan\nel hueco', V), ('Condiciones de vida', 'pobreza, exilio,\ndiscriminación que\ntambién pasan\nde padres a hijos', A), ('Biología', 'genes compartidos,\nambiente del embarazo\n\nepigenética: posible,\nsin probar', G)], ESQ, h=3.8, fd=9.4)
if want('fig-generaciones'):
    fig, ax = canvas(9.4, 3.9, 18.8, 7.8)
    for i, (t, d, c, e) in enumerate([('Embarazada', 'vive el suceso', A, 'expuesta'), ('Su bebé', 'ya está en el útero', Y, 'expuesto'), ('Sus nietos', 'las células de las que vendrán\nya se forman en el bebé', Y, 'expuestos en parte'), ('Sus bisnietos', 'no existía nada de ellos', P, 'no expuestos')]):
        x = 2.4 + 4.67 * i; box(ax, x, 6.3, 4, 1.15, t, c, 11, tc=INK if c == Y else 'white'); txt(ax, x, 4.55, d, 9.2); box(ax, x, 3, 4, .9, e, SOFT, 9.8, tc=INK, ec=c)
        if i < 3: arr(ax, (x + 2.05, 6.3), (x + 2.62, 6.3))
    txt(ax, 7.05, 1.5, 'intergeneracional', 10.6, A, weight='bold'); txt(ax, 16.4, 1.5, 'transgeneracional', 10.6, P, weight='bold'); ax.plot([.5, 13.7], [2.1, 2.1], color=A, lw=2); ax.plot([14.4, 18.4], [2.1, 2.1], color=P, lw=2)
    note(ax, 'Esquema para un suceso ocurrido durante el embarazo. Solo la última generación serviría para probar una herencia epigenética', -.01); save(fig, 'fig-generaciones.png')
# ---------- U10 ----------
if want('fig-cascada'):
    pasos('fig-cascada.png', [('Alerta', 'algo pasa:\nparar y mirar', G), ('Congelación\natenta', 'quieto, tenso,\nlisto para actuar', P), ('Huida o lucha', 'si hay\nuna salida', Y), ('Inmovilidad\ntónica', 'rígido, consciente,\nsin poder moverse', A), ('Colapso', 'flojedad,\na veces desmayo', V)], 'Esquema a partir de Fanselow (1994) y Kozlowska et al. (2015). El orden varía y se pueden saltar pasos', h=2.9, fs=9.6)
if want('fig-inmovilidad'):
    bars('fig-inmovilidad.png', [('Inmovilidad\nsignificativa', 70, P), ('Inmovilidad\nextrema', 48, A)], 'Mujeres atendidas tras una violación (%)', 'Möller et al. (2017), 298 mujeres, Estocolmo. La segunda barra está incluida en la primera', 84, dec_=0, h=2.4)
if want('fig-defensas'):
    table('fig-defensas.png', ['', 'Reacción del cuerpo', 'Defensa psicológica', 'Afrontamiento'], [('Qué es', 'reflejo ante\nla amenaza', 'proceso automático que\naleja un afecto', 'esfuerzo para manejar\nla situación'), ('¿Se elige?', 'no', 'casi nunca', 'en buena parte'), ('Ejemplo', 'quedarse rígida', 'negar, restar importancia', 'llamar a una amiga')], [3, 4.4, 5.4, 5], [MUTE, A, V, G], w=10.2, rh=.78, fs=9.9, hfs=10.4)
if want('fig-polivagal'):
    table('fig-polivagal.png', ['Lo que propone', 'Lo que objetan sus críticos', 'Lo que no depende de ella'], [('Tres estados en escalera:\nconexión, lucha o huida,\ncolapso', 'la evolución no siguió\nese orden', 'el cuerpo cambia\nsegún la amenaza'), ('Un vago «nuevo», propio\nde los mamíferos', 'esos rasgos ya están\nen otros vertebrados', 'sentirse segura\nayuda a tratar'), ('La arritmia respiratoria\nmide el tono vagal', 'solo lo refleja en parte\ny depende de respirar', 'respirar despacio\npuede calmar')], [5.4, 5.6, 4.8], [V, A, G], w=9.9, rh=.92, fs=9.9, hfs=10.4)
# ---------- U11 ----------
if want('fig-asociaciones'):
    fig, ax = plt.subplots(figsize=(8, 2.9)); clean(ax)
    for i, (l, v, c) in enumerate([('Síndromes somáticos\nfuncionales (trauma)', 2.7, A), ('Dolor crónico\n(maltrato directo)', 1.45, V), ('Obesidad\n(maltrato infantil)', 1.36, Y)][::-1]): ax.barh(i, v - 1, left=1, color=c, height=.58); ax.text(v + .03, i, dec(v, 2).rstrip('0'), va='center', fontsize=10.6, weight='bold', color=INK)
    ax.axvline(1, color=INK, lw=1.4); ax.set_yticks(range(3)); ax.set_yticklabels(['Obesidad\n(maltrato infantil)', 'Dolor crónico\n(maltrato directo)', 'Síndromes somáticos\nfuncionales (trauma)'], fontsize=10, color=INK); ax.set_xlim(.9, 3.1); ax.set_xticks([1, 1.5, 2, 2.5, 3]); comma(ax.xaxis); ax.set_xlabel('Razón de posibilidades (1 = mismo riesgo)')
    note(ax, 'Danese y Tan (2014), Bussières et al. (2023) y Afari et al. (2014). Exposiciones distintas: no se comparan entre sí', -.33); save(fig, 'fig-asociaciones.png')
if want('fig-crecimiento'):
    bars('fig-crecimiento.png', [('Talla', .57, G), ('Peso', .72, P), ('Perímetro de la cabeza', 1.56, A)], 'Distancia que aún queda con los niños de referencia (d)', 'Niños adoptados tras privación (Van IJzendoorn et al., 2007). Cuanto más larga la barra, menos completa la recuperación', 1.9, dec_=2, suf='', h=2.7)
if want('fig-protege'):
    tarjetas('fig-protege.png', [('Personas', 'un adulto estable\n\namistades\n\nalguien que cree\ny acompaña', P), ('Rutinas', 'dormir bien\n\nmoverse y jugar\n\nhorarios previsibles', G), ('Entorno', 'escuela segura\n\ningresos y vivienda\n\nfin de la violencia', Y), ('Atención', 'pediatría y\natención primaria\n\nterapia si hace falta', V)], ESQ, h=3.6)
# ---------- U12 ----------
if want('fig-recuperacion'):
    bars('fig-recuperacion.png', [('Al mes', 74.6, A), ('A los 12 meses', 41.5, P)], 'Personas con criterios de TEPT tras una agresión sexual (%)', 'Dworkin et al. (2023), 22 muestras y 2.106 personas. La mayor mejoría natural ocurre en los tres primeros meses', 90, h=2.3)
if want('fig-intimidad'):
    pasos('fig-intimidad.png', [('Seguridad', 'sin violencia\nni presión', INK), ('Cuerpo propio', 'notar y cuidar\nsin otra persona', P), ('Palabras', 'límites, señal de\npausa pactada', V), ('Contacto\nsin meta', 'caricias que se\npueden parar', Y), ('Deseo', 'solo si aparece\ny se quiere', G)], 'Esquema orientativo de elaboración propia. Cada persona decide el ritmo, el orden y si quiere hacerlo', h=2.9, fs=9.6)
# ---------- U13 ----------
if want('fig-eficacia'):
    bars('fig-eficacia.png', [('EMDR', 2.07, G), ('TCC centrada\nen el trauma', 1.46, P), ('Autoayuda con apoyo', 1.46, Y)], 'Mejoría frente a lista de espera (DME, sin signo)', 'Mavranezouli et al. (2020), 90 ensayos y 6.560 personas. Comparar con una lista de espera agranda los efectos', 2.5, dec_=2, suf='', h=2.8)
if want('fig-elegir'):
    table('fig-elegir.png', ['Buena señal', 'Señal de alarma'], [('explica qué hará, por qué\ny qué alternativas hay', 'promete curación rápida\no garantizada'), ('tiene ensayos y dice\nsus límites', 'vende un escáner para\n«ver» tu trauma'), ('pregunta por tu seguridad\ny tu ritmo', 'insiste en «recuperar»\nrecuerdos ocultos'), ('mide si mejoras', 'si no funciona, la culpa\nes tuya')], [7, 7], [G, A], w=8.6, rh=.76, fs=10.4, hfs=11.2)
# ---------- U14 ----------
if want('fig-linea'):
    fig, ax = canvas(9.6, 3.6, 19.2, 7.2); x = np.linspace(1, 18.2, 200); f = lambda u: 3.5 + .35 * np.sin(u * .9); ax.plot(x, f(x), color=Y, lw=5, solid_capstyle='round')
    for px, k, t, up in ((2, 'f', 'nace su hermana', 1), (5, 'p', 'accidente\ndel padre', 0), (8, 'f', 'el equipo\nde natación', 1), (11, 'p', 'la agresión', 0), (13.7, 'f', 'una profesora\nla escucha', 1), (17, 'f', 'hoy', 1)):
        y = f(px)
        if k == 'f':
            for a in np.linspace(0, 2 * np.pi, 7)[:-1]: ax.add_patch(Ellipse((px + .33 * np.cos(a), y + .33 * np.sin(a)), .44, .44, color=G, zorder=3))
            ax.add_patch(Ellipse((px, y), .34, .34, color='white', zorder=4))
        else: ax.add_patch(Ellipse((px, y), 1.3, .85, color=MUTE, zorder=3))
        txt(ax, px, y + (1.35 if up else -1.35), t, 10)
    ax.add_patch(Ellipse((6.2, .55), .4, .4, color=G)); txt(ax, 6.6, .55, 'momento bueno', 9.6, ha='left'); ax.add_patch(Ellipse((11, .55), .7, .42, color=MUTE)); txt(ax, 11.6, .55, 'momento doloroso', 9.6, ha='left')
    note(ax, 'Ejemplo ficticio', -.03); save(fig, 'fig-linea.png')
if want('fig-abandono'):
    fig, ax = plt.subplots(figsize=(8, 3.1)); clean(ax); D = [('Sloan et al. (2018)\nfrente a procesamiento\ncognitivo', 6.4, 39.7), ('Sloan et al. (2023)\nfrente a exposición\nprolongada', 12.5, 35.6)]
    for i, (l, a, b_) in enumerate(D[::-1]):
        ax.barh(i + .19, a, .34, color=G); ax.barh(i - .19, b_, .34, color=P); ax.text(a + .7, i + .19, pct(a) + '  escritura guiada', va='center', fontsize=10, color=INK); ax.text(b_ + .7, i - .19, pct(b_) + '  terapia más larga', va='center', fontsize=10, color=INK)
    ax.set_yticks([0, 1]); ax.set_yticklabels([d[0] for d in D[::-1]], fontsize=10, color=INK); ax.set_xlim(0, 60); ax.set_xlabel('Abandonaron el tratamiento (%)'); note(ax, '126 adultos y 178 veteranos. La mejoría no fue inferior con la escritura guiada', -.3); save(fig, 'fig-abandono.png')
# ---------- U15 ----------
if want('fig-cuento'):
    pasos('fig-cuento.png', [('Escuchar', 'qué vive\ny qué quiere', INK), ('Personaje', 'parecido,\nno idéntico', P), ('Problema\ncon nombre', '«la Niebla»', V), ('Aliados', 'quién y qué\nayuda', G), ('Un paso', 'pequeño\ny posible', Y), ('Final abierto', 'con esperanza,\nsin magia', A)], ESQ, h=2.8, fs=9.2)
if want('fig-errores'):
    table('fig-errores.png', ['Error', 'Qué puede transmitir', 'Alternativa'], [('Moraleja que culpa', '«si hubieras hablado\nantes…»', 'la responsabilidad es de\nquien hizo daño'), ('Héroe solitario', '«tienes que poder sola»', 'el personaje pide\ny recibe ayuda'), ('Final milagroso', '«si sigues mal,\nalgo falla en ti»', 'mejora poco a poco,\ncon días malos'), ('Añadir hechos', '«seguro que también\npasó esto»', 'quedarse en lo que\nha contado')], [4.4, 5.4, 5.4], [INK, A, G], w=9.6, rh=.76, fs=10, hfs=11)
# ---------- U16 ----------
if want('fig-complejo'):
    fig, ax = canvas(9.6, 4.3, 19.2, 8.6); box(ax, 9.6, 7.9, 9.4, .95, 'TEPT complejo (CIE-11)', INK, 11.8)
    for x0, t, c, L in ((.2, 'Los tres núcleos del TEPT', A, ['revivir en el presente', 'evitar', 'sentir amenaza ahora']), (9.9, 'Alteraciones de la autoorganización', P, ['emociones difíciles de regular', 'creerse sin valor, culpa, vergüenza', 'dificultad para la cercanía'])):
        ax.add_patch(FancyBboxPatch((x0, .9), 9.1, 5.9, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec=c, lw=1.6)); txt(ax, x0 + 4.55, 6.15, t, 11, c, weight='bold')
        for i, l in enumerate(L): box(ax, x0 + 4.55, 4.95 - 1.45 * i, 8.3, 1.05, l, c, 10.4)
    txt(ax, 9.6, 3.5, '+', 20, INK, weight='bold', bbox=dict(boxstyle='circle,pad=.15', fc='white', ec=INK)); note(ax, 'Además, los problemas deben afectar a la vida diaria. Resumen de la CIE-11', -.01); save(fig, 'fig-complejo.png')
if want('fig-remision'):
    bars('fig-remision.png', [('Habilidades y exposición', 27, G), ('Habilidades y apoyo', 13, P), ('Apoyo y exposición', 0, A)], 'Remisión mantenida del TEPT (%)', 'Cloitre et al. (2010), 104 mujeres con TEPT por maltrato infantil. Ensayos posteriores en otras muestras no siempre\nven ventaja en preparar antes', 34, dec_=0, h=2.7)
if want('fig-formulacion'):
    pasos('fig-formulacion.png', [('¿Qué pasó?', 'solo lo necesario,\na su ritmo', A), ('¿Qué aprendió\nsu cuerpo?', 'alarma, apagado,\nsueño, dolor', V), ('¿Qué protege y\nqué mantiene?', 'evitar, vigilar,\napartarse', Y), ('¿Con qué\ncuenta?', 'personas, valores,\nlogros', G), ('¿Qué quiere?', 'una vida,\nno solo menos\nsíntomas', P)], ESQ, h=3, fs=9.2)
