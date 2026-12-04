"""Figuras propias del temario de <ASIGNATURA>. python3 tools/figuras.py → img/*"""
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
    ax.text(0, y, t, transform=ax.transAxes, fontsize=7.6, color=MUTE)



# Plantilla de figura: copiar este archivo a temarios/<id>/tools/figuras.py y añadir un bloque por figura.
# if want('nombre'):
#     fig, ax = canvas(7.4, 3, 12, 5)
#     box(ax, 3, 2.5, 3, 1, 'Concepto A', P); box(ax, 9, 2.5, 3, 1, 'Concepto B', G); arr(ax, (4.6, 2.5), (7.4, 2.5))
#     save(fig, 'nombre.png')
# Si un gráfico es un esquema y no datos reales, añade note(ax).
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    from matplotlib.patches import Wedge, Ellipse, Polygon
    from matplotlib.ticker import FuncFormatter

    def txt(ax, x, y, t, fs=8.4, c=INK, **k):
        k.setdefault('ha', 'center'); k.setdefault('va', 'center'); ax.text(x, y, t, fontsize=fs, color=c, **k)
    def dec(v, d=2): return f'{v:.{d}f}'.replace('.', ',').replace('-', '−')
    def miles(v): return f'{v:,}'.replace(',', '.')
    def comma(axis, d=1): axis.set_major_formatter(FuncFormatter(lambda v, p: f'{v:.{d}f}'.replace('.', ',').replace('-', '−')))
    def src(ax, t, y=-.2, x=0): ax.text(x, y, t, transform=ax.transAxes, fontsize=7.6, color=MUTE)
    def tcol(c): return INK if c in (Y, SOFT) else 'white'
    def savef(fig, name, foot, h=.08):  # gráfico con pie de fuente a lo ancho
        fig.tight_layout(rect=[0, h, 1, 1]); fig.text(.012, .018, foot, fontsize=7.6, color=MUTE, va='bottom')
        fig.savefig(f'{OUT}/{name}', dpi=200); plt.close(fig); print('ok', name)
    def inh(ax, a, b, c=INK, ls='-', lw=1.4):  # flecha inhibitoria (extremo plano)
        ax.add_patch(FancyArrowPatch(a, b, arrowstyle='-[', mutation_scale=8, color=c, lw=lw, ls=ls, shrinkA=2, shrinkB=2))

    # ---------- U1 ----------
    if want('modelos-historicos-salud'):
        fig, ax = canvas(7.8, 2.9, 15.6, 7.0); ax.set_ylim(1.75, 6.6)
        ev = [('Modelo\nsobrenatural', 'Mesopotamia, Egipto\n\nenfermedad como\ncastigo o posesión', A),
              ('Grecia: modelos\nmoral y natural', 'Alcmeón\n\nHipócrates:\nteoría de los humores', Y),
              ('Galeno (s. II)\ny Edad Media', 'explicación\nreligiosa\n\nmedicina árabe', V),
              ('Modelo\nbiomédico', 's. XIX: Pasteur, Koch\n\ndualismo cartesiano', P),
              ('Modelo\nbiopsicosocial', 'Engel (1977)\n\nbiológico + psicológico\n+ social', G)]
        arr(ax, (.1, 4.3), (15.5, 4.3), MUTE, lw=2)
        for i, (h, d, c) in enumerate(ev):
            x = 1.55 + i * 3.12
            box(ax, x, 5.75, 2.85, 1.25, h, c, 8.6, tc=tcol(c))
            ax.plot([x], [4.3], 'o', color=c, ms=9, zorder=3)
            txt(ax, x, 3.85, d, 8, INK, va='top')
        note(ax, y=-.02)
        save(fig, 'modelos-historicos-salud.png')

    if want('biomedico-vs-biopsicosocial'):
        fig, ax = canvas(7.9, 4.0, 17.2, 8.8)
        cx, cw = [1.55, 4.95, 8.85], [3.0, 3.6, 4.0]
        for x, w, h, c in zip(cx, cw, ['Dimensión', 'Biomédico', 'Biopsicosocial'], [MUTE, P, G]): box(ax, x, 7.75, w - .15, .85, h, c, 8.8)
        rows = [('Causa', 'única, biológica', 'múltiple'), ('Foco', 'la enfermedad', 'la persona'), ('Mente-cuerpo', 'separados', 'en interacción'),
                ('Paciente', 'pasivo', 'activo'), ('Responsabilidad', 'el médico', 'compartida')]
        for i, r in enumerate(rows):
            y = 6.65 - i * 1.1
            if i % 2 == 0: ax.add_patch(Rectangle((0, y - .55), 10.85, 1.1, color=SOFT, zorder=0))
            for j, t in enumerate(r): txt(ax, cx[j], y, t, 8.4, [INK, P, G][j], weight='bold' if j == 0 else 'normal')
        txt(ax, 14.4, 8.45, 'Niveles de sistemas (Engel)', 8.6, INK, weight='bold')
        lv = ['Molécula', 'Célula', 'Órgano', 'Persona', 'Familia', 'Comunidad', 'Sociedad']
        cl = [T, T, T, P, G, G, G]
        for i, (n, c) in enumerate(zip(lv, cl)): box(ax, 14.4, 1.0 + i * 1.03, 4.2, .82, n, c, 8.4)
        arr(ax, (16.85, .7), (16.85, 7.6), MUTE, lw=1.2); arr(ax, (16.85, 7.6), (16.85, .7), MUTE, lw=1.2)
        note(ax, y=-.02)
        save(fig, 'biomedico-vs-biopsicosocial.png')

    if want('genealogia-disciplina'):
        fig, ax = canvas(7.8, 2.6, 15.6, 6.6); ax.set_ylim(.95, 5.75)
        ev = [('1939', 'Medicina psicosomática\nrevista Psychosomatic\nMedicine'), ('1977', 'Medicina conductual\nConferencia de Yale'),
              ('1978', 'División 38\nde la APA'), ('1980', 'Definición de\nMatarazzo'), ('1982', 'Revista\nHealth Psychology'),
              ('2011', 'España: Psicólogo\nGeneral Sanitario\n(Ley 33/2011)')]
        cols = [V, T, P, Y, G, A]
        y0 = 3.3
        arr(ax, (.1, y0), (15.5, y0), MUTE, lw=2)
        for i, ((yr, d), c) in enumerate(zip(ev, cols)):
            x = 1.4 + i * 2.56; up = i % 2 == 0
            ax.plot([x], [y0], 'o', color=c, ms=9, zorder=3)
            txt(ax, x, y0 - .3 if up else y0 + .3, yr, 9, c, weight='bold', va='top' if up else 'bottom')
            ax.plot([x, x], [y0 + (.25 if up else -.25), y0 + (.6 if up else -.6)], color=c, lw=1)
            txt(ax, x, y0 + .7 if up else y0 - .7, d, 8, INK, va='bottom' if up else 'top')
        note(ax, y=-.02)
        save(fig, 'genealogia-disciplina.png')

    if want('niveles-prevencion'):
        fig, ax = canvas(7.9, 4.3, 16, 8.7)
        st = ['Periodo\nprepatogénico\n(sano con factores\nde riesgo)', 'Inicio\nbiológico', 'Fase\npreclínica', 'Fase\nclínica', 'Secuelas /\ncronicidad']
        cs = [G, T, Y, A, V]
        xs = [1.6 + i * 3.2 for i in range(5)]
        for x, s, c in zip(xs, st, cs): box(ax, x, 7.3, 2.95, 1.6, s, c, 7.9, tc=tcol(c))
        arr(ax, (.15, 6.05), (15.85, 6.05), MUTE, lw=2)
        txt(ax, 8, 5.7, 'Historia natural de la enfermedad', 8.2, MUTE, style='italic')
        for x0, x1, t, c in [(.15, 3.05, 'PRIMARIA\nevitar la aparición\n\nvacunas, ejercicio', G),
                             (3.35, 9.45, 'SECUNDARIA\ndetección precoz\n\ncribado, mamografía', Y),
                             (9.75, 15.85, 'TERCIARIA\nreducir las secuelas\n\nrehabilitación', V)]:
            box(ax, (x0 + x1) / 2, 3.95, x1 - x0, 1.85, t, c, 8.2, tc=tcol(c))
        box(ax, 8, 1.55, 12, 1.05, 'CUATERNARIA (Jamoulle): evitar el sobrediagnóstico y la iatrogenia', SOFT, 8.4, tc=INK, ec=MUTE)
        note(ax, y=-.02)
        save(fig, 'niveles-prevencion.png')

    if want('determinantes-dahlgren'):
        fig, ax = canvas(7.4, 4.0, 1, 1)
        ax.set_xlim(-6.3, 6.3); ax.set_ylim(-1.0, 6.25); ax.set_aspect('equal')
        for r, c, a in [(6.0, V, .22), (4.8, T, .25), (3.5, G, .3), (2.5, Y, .38)]:
            ax.add_patch(Wedge((0, 0), r, 0, 180, fc=c, alpha=a, ec='white', lw=2))
        ax.add_patch(Wedge((0, 0), 1.5, 0, 180, fc=P, ec='white', lw=2))
        ax.plot([-6.1, 6.1], [0, 0], color=MUTE, lw=1)
        txt(ax, 0, .62, 'Edad, sexo\ny factores\nhereditarios', 7.8, 'white', weight='bold')
        txt(ax, 0, 2.0, 'Estilos de vida\nindividuales', 8, INK, weight='bold')
        txt(ax, 0, 3.0, 'Redes sociales\ny comunitarias', 8, INK, weight='bold')
        txt(ax, 0, 4.15, 'Condiciones de vida\ny de trabajo', 8, INK, weight='bold')
        txt(ax, 0, 5.4, 'Condiciones socioeconómicas, culturales\ny ambientales generales', 8, INK, weight='bold')
        for ang, t in [(166, 'Educación'), (141, 'Empleo'), (116, 'Vivienda'), (64, 'Servicios\nsanitarios'), (39, 'Agua y\nsaneamiento'), (14, 'Alimentación')]:
            a = np.radians(ang); txt(ax, 4.15 * np.cos(a), 4.15 * np.sin(a), t, 7.6, INK)
        txt(ax, 0, -.45, 'Dahlgren y Whitehead (1991)', 7.8, MUTE)
        note(ax, y=-.0)
        save(fig, 'determinantes-dahlgren.png')

    # ---------- U2-U3 · modelos de conducta de salud ----------
    if want('modelo-creencias-salud'):
        fig, ax = canvas(7.9, 4.3, 17, 9.2)
        box(ax, 1.75, 4.6, 3.0, 3.0, 'Variables\nmodificadoras\n\nedad, sexo,\nconocimientos', MUTE, 8.2)
        for y, t in [(7.9, 'Susceptibilidad\npercibida'), (6.0, 'Gravedad\npercibida'), (3.2, 'Beneficios\npercibidos'), (1.3, 'Barreras\npercibidas')]:
            box(ax, 6.3, y, 3.5, 1.2, t, P if y > 5 else (G if y > 2 else A), 8.4)
        box(ax, 10.8, 6.95, 3.4, 1.2, 'Amenaza\npercibida', P, 8.6)
        box(ax, 10.8, 2.25, 3.4, 1.2, 'Beneficios −\nbarreras', G, 8.6)
        box(ax, 10.8, 4.6, 3.4, 1.2, 'Claves para la acción\n(internas, externas)', Y, 8, tc=INK)
        box(ax, 14.85, 4.6, 3.6, 1.8, 'Probabilidad\nde la conducta\nde salud', INK, 8.6)
        box(ax, 14.85, 7.95, 3.6, 1.2, 'Autoeficacia\n(añadida en 1988)', V, 8.2)
        arr(ax, (3.3, 5.4), (4.5, 6.9)); arr(ax, (3.3, 3.8), (4.5, 2.3))
        arr(ax, (8.1, 7.8), (9.05, 7.15)); arr(ax, (8.1, 6.1), (9.05, 6.75))
        arr(ax, (8.1, 3.1), (9.05, 2.45)); arr(ax, (8.1, 1.4), (9.05, 2.05))
        arr(ax, (10.8, 5.25), (10.8, 6.3), Y, lw=1.6)
        arr(ax, (12.55, 6.95), (13.0, 5.4)); arr(ax, (12.55, 2.25), (13.0, 3.8)); arr(ax, (14.85, 7.3), (14.85, 5.55), V, lw=1.6)
        note(ax, y=-.02)
        save(fig, 'modelo-creencias-salud.png')

    if want('tpb'):
        fig, ax = canvas(7.6, 3.8, 16, 8)
        for y, t, c in [(6.3, 'Actitud hacia\nla conducta', P), (4.2, 'Norma\nsubjetiva', G), (2.1, 'Control conductual\npercibido', V)]:
            box(ax, 2.5, y, 4.3, 1.4, t, c, 8.8)
            arr(ax, (4.7, y), (7.05, 4.2 + (y - 4.2) * .2))
        box(ax, 8.6, 4.2, 3.0, 1.4, 'Intención', A, 9.4)
        box(ax, 13.6, 4.2, 3.0, 1.4, 'Conducta', INK, 9.4)
        arr(ax, (10.15, 4.2), (12.05, 4.2), lw=1.8)
        arr(ax, (4.7, 1.85), (13.6, 3.45), V, ls='--', rad=.18)
        box(ax, 12.0, 7.0, 6.6, 1.3, 'TAR (Fishbein y Ajzen, 1975)\n= sin control percibido', '#E6E6E6', 8.2, tc=INK, ec=MUTE)
        note(ax, y=-.02)
        save(fig, 'tpb.png')

    if want('pmt'):
        fig, ax = canvas(7.9, 4.2, 17, 9)
        for yb, title, chips, c in [(6.6, 'EVALUACIÓN DE LA AMENAZA', ['+ Gravedad', '+ Vulnerabilidad', '− Recompensas\nde la conducta\ndesadaptativa'], A),
                                    (2.4, 'EVALUACIÓN DEL AFRONTAMIENTO', ['+ Eficacia de\nla respuesta', '+ Autoeficacia', '− Costes de\nla respuesta'], G)]:
            ax.add_patch(FancyBboxPatch((.3, yb - 1.55), 8.7, 3.15, boxstyle='round,pad=0.02,rounding_size=.15', fc=SOFT, ec=c, lw=1.3))
            txt(ax, 4.65, yb + 1.12, title, 8.6, c, weight='bold')
            for k, t in enumerate(chips): box(ax, 1.85 + k * 2.8, yb - .3, 2.6, 1.6, t, c, 7.9)
        box(ax, 11.4, 4.5, 3.2, 1.5, 'Motivación de\nprotección', P, 8.8)
        box(ax, 15.3, 4.5, 2.9, 1.5, 'Conducta\nprotectora', INK, 8.8)
        arr(ax, (9.05, 6.3), (9.9, 5.1)); arr(ax, (9.05, 2.7), (9.9, 3.9)); arr(ax, (13.05, 4.5), (13.8, 4.5), lw=1.8)
        note(ax, y=-.02)
        save(fig, 'pmt.png')

    if want('transteorico-espiral'):
        fig, ax = canvas(7.9, 4.3, 16, 9.6); ax.set_ylim(.95, 9.6)
        st = [('Precontemplación', 'sin intención\nen 6 meses', A), ('Contemplación', 'en los\npróximos 6 meses', Y), ('Preparación', 'en el\npróximo mes', T),
              ('Acción', 'cambio hace\n< 6 meses', P), ('Mantenimiento', 'cambio hace\n> 6 meses', G)]
        for i, (n, d, c) in enumerate(st):
            x, y = 1.65 + i * 3.17, 5.3 + i * .75
            box(ax, x, y, 2.95, 1.45, n + '\n' + d, c, 7.8, tc=tcol(c))
            if i < 4: arr(ax, (x + 1.5, y + .1), (x + 1.67, y + .65), lw=1.6)
        arr(ax, (10.2, 8.3), (1.65, 6.05), A, ls='--', rad=.22, lw=1.5)
        txt(ax, 5.6, 9.3, 'recaída: vuelta a etapas anteriores', 8, A, style='italic')
        txt(ax, 8, 3.95, 'Procesos de cambio que predominan', 8.4, INK, weight='bold')
        box(ax, 3.2, 2.45, 6.1, 2.0, 'EXPERIENCIALES (etapas tempranas)\naumento de concienciación\nalivio dramático · reevaluación ambiental\nautorreevaluación · liberación social', V, 7.8, bold=False)
        box(ax, 11.25, 2.45, 9.2, 2.0, 'CONDUCTUALES (preparación, acción y mantenimiento)\nautoliberación · contracondicionamiento · control de estímulos\nmanejo de contingencias · relaciones de ayuda', P, 7.8, bold=False)
        note(ax, y=-.02)
        save(fig, 'transteorico-espiral.png')

    if want('hapa'):
        fig, ax = canvas(7.9, 3.9, 17.2, 9.4); ax.set_ylim(.85, 9.2)
        ax.add_patch(FancyBboxPatch((.15, 1.4), 6.55, 6.9, boxstyle='round,pad=0.02,rounding_size=.2', fc=SOFT, ec='none'))
        ax.add_patch(FancyBboxPatch((6.95, 1.4), 10.1, 6.9, boxstyle='round,pad=0.02,rounding_size=.2', fc='#EAF0F4', ec='none'))
        txt(ax, 3.45, 8.75, 'FASE MOTIVACIONAL', 8.8, A, weight='bold'); txt(ax, 12.0, 8.75, 'FASE VOLITIVA', 8.8, P, weight='bold')
        for y, t in [(6.8, 'Percepción\nde riesgo'), (4.8, 'Expectativas\nde resultado'), (2.8, 'Autoeficacia\nde acción')]:
            box(ax, 1.95, y, 3.1, 1.3, t, V if 'Auto' in t else A, 8.2); arr(ax, (3.55, y), (4.25, 4.8 + (y - 4.8) * .25))
        box(ax, 5.35, 4.8, 2.1, 1.3, 'Intención', A, 8.6)
        seq = [(8.55, 'Planificación\n(de acción y de\nafrontamiento)', 2.75), (11.25, 'Iniciación', 2.2), (13.6, 'Manteni-\nmiento', 2.0), (15.9, 'Recupe-\nración', 2.0)]
        arr(ax, (6.45, 4.8), (7.15, 4.8), lw=1.6)
        for k, (x, t, w) in enumerate(seq):
            box(ax, x, 4.8, w, 1.7 if k == 0 else 1.3, t, P, 8.0 if k == 0 else 8.4)
            if k < 3: arr(ax, (x + w / 2 + .03, 4.8), (seq[k + 1][0] - seq[k + 1][2] / 2 - .03, 4.8), lw=1.6)
        arr(ax, (15.9, 4.1), (13.6, 4.1), P, ls='--', rad=-.5, lw=1.2)
        box(ax, 14.75, 7.25, 3.8, 1.35, 'Autoeficacia de\nmantenimiento y\nde recuperación', V, 7.8)
        arr(ax, (13.9, 6.55), (13.6, 5.5), V); arr(ax, (15.6, 6.55), (15.9, 5.5), V)
        box(ax, 12.4, 2.2, 4.4, 1.0, 'Barreras y recursos', MUTE, 8.4)
        arr(ax, (11.6, 2.72), (11.25, 4.1), MUTE); arr(ax, (13.2, 2.72), (13.6, 4.1), MUTE)
        note(ax, y=.0)
        save(fig, 'hapa.png')

    if want('brecha-intencion-conducta'):
        fig, (a1, a2) = plt.subplots(1, 2, figsize=(7.8, 3.7), gridspec_kw={'width_ratios': [1.35, 1]})
        lab = ['Intención ¹', 'Conducta ¹', 'Conducta en estudios\nprospectivos\nde salud ²']
        v = [39, 27, 19]
        b = a1.bar(range(3), v, color=[A, P, P], width=.58)
        for r, x in zip(b, v): a1.text(r.get_x() + r.get_width() / 2, x + 1, '≈' + pct(x), ha='center', fontsize=9, weight='bold', color=INK)
        a1.set_xticks(range(3)); a1.set_xticklabels(lab, fontsize=7.8); a1.set_ylim(0, 48); a1.set_ylabel('Varianza explicada (%)', fontsize=8.4)
        a1.set_title('A. Varianza explicada por la TCP', fontsize=9.5); clean(a1)
        b = a2.bar(range(2), [.66, .36], color=[A, P], width=.55)
        for r, x in zip(b, [.66, .36]): a2.text(r.get_x() + r.get_width() / 2, x + .015, 'd = ' + dec(x), ha='center', fontsize=9, weight='bold', color=INK)
        a2.set_xticks(range(2)); a2.set_xticklabels(['Cambio de\nintención', 'Cambio de\nconducta'], fontsize=8.2); a2.set_ylim(0, .8); comma(a2.yaxis)
        a2.set_ylabel('Tamaño del efecto (d)', fontsize=8.4); a2.set_title('B. Intervenciones que cambian\nla intención (Webb y Sheeran, 2006)', fontsize=9.5); clean(a2)
        for a in (a1, a2): a.tick_params(labelsize=7.8)
        savef(fig, 'brecha-intencion-conducta.png', 'Valores aproximados. Fuente: ¹ Armitage y Conner (2001); ² McEachan et al. (2011); panel B: Webb y Sheeran (2006).', h=.07)

    if want('com-b'):
        fig, ax = canvas(7.8, 4.6, 16.2, 9.6)
        cx, cy = 8.1, 4.8
        ax.add_patch(Ellipse((cx, cy), 14.4, 8.8, fc='none', ec=Y, lw=1.2, ls=':'))
        fn = ['Educación', 'Persuasión', 'Incentivación', 'Coerción', 'Entrenamiento', 'Restricción', 'Reestructuración\nambiental', 'Modelado', 'Habilitación']
        for k, t in enumerate(fn):
            a = np.radians(90 + 40 * k); x, y = cx + 6.4 * np.cos(a), cy + 4.0 * np.sin(a)
            box(ax, x, y, 2.75, .85 if '\n' not in t else 1.05, t, Y, 7.9, tc=INK)
        for y, t, c in [(6.55, 'CAPACIDAD\nfísica · psicológica', P), (3.05, 'OPORTUNIDAD\nfísica · social', G)]:
            box(ax, 6.0, y, 3.2, 1.2, t, c, 7.9)
        box(ax, 8.1, 4.8, 3.0, 1.2, 'MOTIVACIÓN\nreflexiva · automática', V, 7.9)
        box(ax, 11.05, 6.55, 2.2, 1.0, 'CONDUCTA', A, 8.6)
        arr(ax, (6.3, 5.93), (7.2, 5.42)); arr(ax, (6.3, 3.67), (7.2, 4.18))
        arr(ax, (7.62, 6.6), (9.93, 6.6)); arr(ax, (9.62, 5.1), (10.6, 6.03))
        arr(ax, (7.62, 3.2), (11.0, 6.03), rad=.25)
        arr(ax, (11.3, 7.06), (6.9, 7.17), MUTE, ls='--', rad=.35, lw=1.1)
        txt(ax, 9.3, 7.95, 'retroalimentación', 7.6, MUTE, style='italic')
        arr(ax, (11.7, 6.03), (9.62, 4.5), MUTE, ls='--', rad=-.3, lw=1.1)
        txt(ax, 8.1, .12, 'Anillo: 9 funciones de intervención (no se muestran las 7 categorías de política)', 7.8, MUTE)
        note(ax, y=-.03)
        save(fig, 'com-b.png')

    if want('ottawa'):
        fig, ax = canvas(7.2, 4.4, 1, 1); ax.set_xlim(-7.4, 7.4); ax.set_ylim(-4.9, 4.4); ax.set_aspect('equal')
        ar = ['Políticas públicas\nsaludables', 'Entornos\nfavorables', 'Acción\ncomunitaria', 'Aptitudes\npersonales', 'Reorientación de\nlos servicios']
        cs = [P, G, T, V, A]
        for k, (t, c) in enumerate(zip(ar, cs)):
            a = np.radians(90 + 72 * k); x, y = 5.2 * np.cos(a), 3.3 * np.sin(a)
            ax.plot([0, x * .72], [0, y * .72], color=c, lw=2, zorder=0)
            box(ax, x, y, 3.6, 1.25, t, c, 8.2)
        ax.add_patch(Circle((0, 0), 1.75, fc=Y, ec='white', lw=2))
        txt(ax, 0, .1, 'Abogar\nCapacitar\nMediar', 9, INK, weight='bold', linespacing=1.4)
        txt(ax, 0, -4.45, 'Centro: 3 estrategias · alrededor: 5 áreas de acción', 7.8, MUTE)
        note(ax, y=-.0)
        save(fig, 'ottawa.png')

    if want('precede-proceed'):
        fig, ax = canvas(7.9, 4.2, 17, 9)
        top = [(15.2, 'Diagnóstico\nsocial', G), (11.9, 'Diagnóstico\nepidemiológico', T), (8.6, 'Diagnóstico\nconductual y\nambiental', P),
               (5.3, 'Diagnóstico\neducativo y\necológico\npredisponentes ·\nfacilitadores ·\nreforzantes', V), (2.0, 'Diagnóstico\nadministrativo\ny político', A)]
        for k, (x, t, c) in enumerate(top):
            box(ax, x, 6.2, 2.75, 2.6, t, c, 7.7 if k == 3 else 8.2)
            if k < 4: arr(ax, (x - 1.41, 6.2), (top[k + 1][0] + 1.41, 6.2), lw=1.6)
        txt(ax, 8.6, 8.15, '◄  PRECEDE: planificación (de derecha a izquierda)', 8.6, INK, weight='bold')
        bot = [(2.0, 'Implemen-\ntación', 2.75), (5.3, 'Evaluación\nde proceso', 2.75), (8.6, 'Evaluación\nde impacto', 2.75), (13.55, 'Evaluación de resultado', 6.05)]
        for k, (x, t, w) in enumerate(bot):
            box(ax, x, 2.4, w, 1.3, t, MUTE if k == 0 else Y, 8.2, tc='white' if k == 0 else INK)
            if k < 3: arr(ax, (x + w / 2 + .01, 2.4), (bot[k + 1][0] - bot[k + 1][2] / 2 - .01, 2.4), lw=1.6)
        arr(ax, (2.0, 4.88), (2.0, 3.07), lw=1.6)
        for x0, x1 in ((5.3, 7.9), (8.6, 8.6), (11.9, 11.9), (15.2, 15.2)): ax.plot([x0, x1], [4.88, 3.07], color=MUTE, ls=':', lw=1.1)  # educativo y conductual → impacto; epidemiológico y social → resultado
        txt(ax, 8.6, 1.0, 'PROCEED: implementación y evaluación (de izquierda a derecha)  ►', 8.6, INK, weight='bold')
        note(ax, y=-.02)
        save(fig, 'precede-proceed.png')

    # ---------- estrés ----------
    if want('sga-selye'):
        from scipy.interpolate import PchipInterpolator
        fig, ax = plt.subplots(figsize=(7.4, 3.4))
        tk = [0, .35, .8, 1.3, 2.2, 3, 5, 6.8, 7.6, 8.6, 10]
        yk = [1, 1, .55, .75, 1.55, 1.7, 1.72, 1.7, 1.35, .7, .45]
        t = np.linspace(0, 10, 400); y = PchipInterpolator(tk, yk)(t)
        for lo, hi, c, lab in [(0, 2.6, A, 'ALARMA'), (2.6, 7.2, G, 'RESISTENCIA'), (7.2, 10, V, 'AGOTAMIENTO')]:
            ax.axvspan(lo, hi, color=c, alpha=.09); ax.text((lo + hi) / 2, 2.05, lab, ha='center', fontsize=9, weight='bold', color=c)
        ax.axhline(1, color=MUTE, ls='--', lw=1.1); ax.text(10.1, 1, 'resistencia\nnormal', fontsize=7.8, color=MUTE, va='center')
        ax.plot(t, y, color=P, lw=2.6)
        ax.annotate('choque', (.8, .55), (.25, .3), fontsize=7.8, color=INK, arrowprops=dict(arrowstyle='-', color=MUTE, lw=.8))
        ax.annotate('contrachoque', (1.7, 1.1), (1.55, .35), fontsize=7.8, color=INK, arrowprops=dict(arrowstyle='-', color=MUTE, lw=.8))
        ax.set_xlim(0, 10); ax.set_ylim(0, 2.25); ax.set_xticks([]); ax.set_yticks([])
        ax.set_xlabel('Tiempo de exposición al estresor'); ax.set_ylabel('Nivel de resistencia'); clean(ax)
        note(ax, 'Esquema ilustrativo, no datos (síndrome general de adaptación, Selye)', y=-.16)
        save(fig, 'sga-selye.png')

    if want('lazarus-transaccional'):
        fig, ax = canvas(7.9, 3.9, 17, 9.2); ax.set_ylim(.9, 8.4)
        box(ax, 1.45, 5.6, 2.6, 1.4, 'Estresor\npotencial', MUTE, 8.6)
        box(ax, 5.4, 7.6, 3.7, 1.05, 'Evaluación primaria', P, 8.6)
        box(ax, 5.4, 6.35, 3.5, .75, 'Irrelevante', SOFT, 8, tc=INK, ec=MUTE)
        box(ax, 5.4, 5.35, 3.5, .75, 'Benigno-positiva', SOFT, 8, tc=INK, ec=MUTE)
        box(ax, 5.4, 3.75, 3.5, 1.7, 'Estresante\ndaño-pérdida\namenaza · desafío', A, 8.0)
        arr(ax, (2.8, 5.95), (3.5, 7.4))
        box(ax, 9.3, 5.6, 2.9, 2.0, 'Evaluación\nsecundaria\nrecursos y\nopciones', P, 8.0)
        arr(ax, (7.2, 4.0), (7.8, 4.9))
        box(ax, 12.55, 5.6, 2.9, 2.0, 'Afrontamiento\ncentrado en el\nproblema / en\nla emoción', V, 8.0)
        box(ax, 15.65, 5.6, 2.6, 2.0, 'Resultado\nbienestar,\nsalud,\nfuncionamiento', G, 8.0)
        arr(ax, (10.8, 5.6), (11.05, 5.6), lw=1.6); arr(ax, (14.05, 5.6), (14.3, 5.6), lw=1.6)
        arr(ax, (15.0, 4.55), (9.3, 4.55), MUTE, ls='--', rad=-.45, lw=1.3)
        arr(ax, (16.3, 4.55), (5.4, 2.85), MUTE, ls='--', rad=-.35, lw=1.3)
        txt(ax, 11.5, 1.6, 'reevaluación', 8.2, MUTE, style='italic')
        note(ax, y=-.02)
        save(fig, 'lazarus-transaccional.png')

    if want('ejes-sam-hha'):
        fig, ax = canvas(7.8, 4.6, 17.6, 9.8)
        box(ax, 8, 9.1, 3.2, .9, 'Estresor', MUTE, 9)
        box(ax, 8, 7.6, 3.2, 1.0, 'Hipotálamo', INK, 9)
        arr(ax, (8, 8.63), (8, 8.12), lw=1.6)
        L, R = 3.6, 12.0
        for x, items, c in [(L, ['Sistema nervioso\nsimpático', 'Médula\nsuprarrenal', 'Adrenalina y\nnoradrenalina'], A),
                            (R, ['Hipófisis\nanterior', 'Corteza\nsuprarrenal', 'Cortisol'], P)]:
            for k, t in enumerate(items):
                box(ax, x, 5.9 - k * 1.85, 3.4, 1.15, t, c, 8.4)
                if k < 2: arr(ax, (x, 5.3 - k * 1.85), (x, 4.65 - k * 1.85), lw=1.6)
        arr(ax, (6.38, 7.45), (L + .4, 6.5), lw=1.6); arr(ax, (9.62, 7.45), (R - .4, 6.5), lw=1.6)
        txt(ax, 10.75, 7.35, 'CRH', 8.6, P, weight='bold'); txt(ax, R + .5, 4.97, 'ACTH', 8.6, P, weight='bold', ha='left')
        txt(ax, L, .75, 'Rama rápida SAM · segundos', 8.8, A, weight='bold')
        txt(ax, R, .75, 'Eje HHA · minutos', 8.8, P, weight='bold')
        arr(ax, (13.75, 2.2), (13.75, 5.7), P, ls='--', rad=.45, lw=1.3)
        arr(ax, (13.75, 2.0), (9.62, 7.85), P, ls='--', rad=.85, lw=1.3)
        txt(ax, 16.05, 3.9, '(−)\nretroali-\nmentación\nnegativa', 7.8, P, style='italic')
        note(ax, y=-.02)
        save(fig, 'ejes-sam-hha.png')

    if want('carga-alostatica'):
        def bump(t, t0, h=1, up=.4, down=.8):
            y = np.zeros_like(t); m = (t >= t0) & (t < t0 + up); y[m] = h * (t[m] - t0) / up
            m = t >= t0 + up; y[m] = h * np.exp(-(t[m] - t0 - up) / down * 2.3); return y
        t = np.linspace(0, 10, 600)
        cases = [('Respuesta\nnormal', bump(t, 2, 1, .8, 1.6), [(2, 3)]),
                 ('Golpes\nrepetidos', sum(bump(t, s, 1, .5, .8) for s in [.8, 2.6, 4.4, 6.2, 8.0]), [(s, s + .8) for s in [.8, 2.6, 4.4, 6.2, 8.0]]),
                 ('Falta de\nhabituación', sum(bump(t, s, 1, .6, 1.1) for s in [1, 4, 7]), [(s, s + 1) for s in [1, 4, 7]]),
                 ('Recuperación\nprolongada', bump(t, 2, 1, .8, 14), [(2, 3)]),
                 ('Respuesta\ninadecuada', bump(t, 2, .35, .8, 1.6), [(2, 3)])]
        fig, axs = plt.subplots(1, 5, figsize=(7.9, 2.9), sharey=True)
        for a, (n, y, sp) in zip(axs, cases):
            for lo, hi in sp: a.axvspan(lo, hi, ymax=.06, color=MUTE, alpha=.6)
            a.plot(t, y + .05, color=A if n.startswith(('Golpes', 'Falta', 'Recup')) else (Y if 'inadecuada' in n else G), lw=2)
            if 'inadecuada' in n: a.plot(t, bump(t, 2, 1, .8, 1.6) + .05, color=MUTE, ls=':', lw=1.2)
            a.set_title(n, fontsize=8.6); a.set_xticks([]); a.set_yticks([]); a.set_ylim(-.02, 1.25); a.set_xlabel('tiempo', fontsize=7.8); clean(a)
        axs[0].set_ylabel('Respuesta\nfisiológica', fontsize=8)
        savef(fig, 'carga-alostatica.png', 'Esquema ilustrativo, no datos (McEwen, 1998). Barras grises: periodos de estrés; punteado: respuesta normal.', h=.07)

    if want('segerstrom-inmunidad'):
        fig, ax = canvas(7.6, 3.7, 16, 8.0)
        txt(ax, 4.6, 7.55, 'Tipo de estresor', 9, INK, weight='bold'); txt(ax, 12.0, 7.55, 'Cambio inmunitario', 9, INK, weight='bold')
        rows = [('Agudo breve (minutos)', 'Aumento de la inmunidad natural', G),
                ('Breve naturalista (p. ej. exámenes)', 'Desplazamiento de Th1 a Th2', Y),
                ('Secuencia de estresores / suceso vital', 'Cambios mixtos', T),
                ('Crónico', 'Supresión global de la inmunidad', A)]
        for i, (a, b, c) in enumerate(rows):
            y = 6.4 - i * 1.5
            box(ax, 4.6, y, 6.9, 1.1, a, SOFT, 8.4, tc=INK, ec=c)
            box(ax, 12.0, y, 6.4, 1.1, b, c, 8.4, tc=tcol(c))
            arr(ax, (8.1, y), (8.75, y), lw=1.6)
        arr(ax, (.35, 6.6), (.35, 1.7), MUTE, lw=1.4); txt(ax, .05, 4.15, 'más duración', 7.8, MUTE, rotation=90)
        txt(ax, 8, .85, 'Basado en Segerstrom y Miller (2004)', 7.8, MUTE)
        note(ax, y=-.02)
        save(fig, 'segerstrom-inmunidad.png')

    if want('apoyo-social-hipotesis'):
        fig, axs = plt.subplots(1, 2, figsize=(7.4, 3.3), sharey=True)
        for a, (tit, lo, hi) in zip(axs, [('Efecto directo', [3, 6], [1.8, 4.8]), ('Efecto amortiguador', [3, 7], [3, 4])]):
            a.plot([0, 1], lo, 'o-', color=A, lw=2.4, label='Apoyo social bajo')
            a.plot([0, 1], hi, 'o-', color=G, lw=2.4, label='Apoyo social alto')
            a.set_xticks([0, 1]); a.set_xticklabels(['Estrés bajo', 'Estrés alto'], fontsize=8.4); a.set_xlim(-.25, 1.25); a.set_ylim(0, 8)
            a.set_yticks([]); a.set_title(tit, fontsize=9.8, weight='bold'); clean(a)
        axs[0].set_ylabel('Malestar / enfermedad', fontsize=8.6)
        axs[1].legend(frameon=False, fontsize=8, loc='upper left')
        savef(fig, 'apoyo-social-hipotesis.png', 'Esquema ilustrativo, no datos (Cohen y Wills, 1985)', h=.06)

    if want('holt-lunstad'):
        fig, ax = plt.subplots(figsize=(6.8, 2.8))
        d = [('Soledad', 1.26), ('Aislamiento social', 1.29), ('Vivir solo', 1.32)]
        for i, (n, v) in enumerate(d):
            ax.barh(i, v - 1, left=1, color=[V, P, A][i], height=.55)
            ax.text(v + .006, i, 'OR = ' + dec(v), va='center', fontsize=9, weight='bold', color=INK)
        ax.axvline(1, color=INK, lw=1.2); ax.text(1.003, 2.55, 'OR = 1 (sin efecto)', fontsize=7.8, color=MUTE, va='center')
        ax.set_yticks(range(3)); ax.set_yticklabels([n for n, _ in d], fontsize=8.8); ax.set_xlim(.97, 1.4); ax.set_ylim(-.5, 2.85)
        ax.set_xlabel('Odds ratio de mortalidad', fontsize=8.6); comma(ax.xaxis, 2); ax.tick_params(labelsize=8); clean(ax)
        savef(fig, 'holt-lunstad.png', 'Fuente: Holt-Lunstad et al. (2015); 70 estudios, 3.407.134 participantes.', h=.08)

    if want('afrontamiento-tipos'):
        fig, ax = canvas(7.6, 4.0, 16, 8.6)
        box(ax, 6.55, 7.85, 5.9, .85, 'APROXIMACIÓN', G, 8.8); box(ax, 12.75, 7.85, 5.9, .85, 'EVITACIÓN', A, 8.8)
        box(ax, 1.75, 5.4, 3.1, 2.9, 'Centrado en\nel problema', P, 8.8); box(ax, 1.75, 2.15, 3.1, 2.9, 'Centrado en\nla emoción', V, 8.8)
        cells = {(0, 0): 'planificar\nbuscar apoyo instrumental', (0, 1): 'posponer\ndelegar sin control',
                 (1, 0): 'reinterpretación positiva\naceptación\nbuscar apoyo emocional',
                 (1, 1): 'negación\npensamiento desiderativo\n(«esperar un milagro»)\nconsumo de alcohol'}
        for (r, c), t in cells.items():
            box(ax, 6.55 + c * 6.2, 5.4 - r * 3.25, 5.9, 2.9, t, SOFT, 8.4, tc=INK, bold=False, ec=[G, A][c])
        note(ax, y=-.02)
        save(fig, 'afrontamiento-tipos.png')

    if want('inoculacion-estres'):
        fig, ax = canvas(7.8, 2.9, 16, 6.6); ax.set_ylim(.45, 6.2)
        ph = [('1. Conceptualización\n(fase educativa)', 'comprender el propio\nestrés y cómo\nse evalúa', P),
              ('2. Adquisición y ensayo\nde habilidades', 'relajación\nreestructuración cognitiva\nautoinstrucciones\nsolución de problemas', V),
              ('3. Aplicación y\nseguimiento', 'exposición graduada\nprevención de recaídas', G)]
        for i, (h, d, c) in enumerate(ph):
            x = 2.75 + i * 5.25
            box(ax, x, 5.3, 4.6, 1.2, h, c, 8.4)
            box(ax, x, 3.2, 4.6, 2.4, d, SOFT, 8.3, tc=INK, bold=False, ec=c)
            if i < 2: arr(ax, (x + 2.35, 5.3), (x + 2.9, 5.3), lw=1.8)
        txt(ax, 8, 1.3, 'Inoculación de estrés (Meichenbaum, 1985)', 7.8, MUTE)
        note(ax, y=-.03)
        save(fig, 'inoculacion-estres.png')

    if want('leventhal'):
        fig, ax = canvas(7.9, 4.2, 17, 9.0)
        box(ax, 1.55, 4.6, 2.8, 1.8, 'Estímulo\nsíntoma,\ndiagnóstico', MUTE, 8.4)
        txt(ax, 12.85, 5.5, 'VÍA COGNITIVA ▲', 8.6, P, weight='bold'); txt(ax, 12.85, 3.6, 'VÍA EMOCIONAL ▼', 8.6, A, weight='bold')
        box(ax, 5.95, 6.75, 4.3, 2.8, 'Representación\n\nidentidad · causa\ncurso temporal\nconsecuencias\ncontrol / curabilidad', P, 7.9)
        box(ax, 10.75, 6.75, 3.4, 1.5, 'Afrontamiento\ndel problema', P, 8.3)
        box(ax, 14.95, 6.75, 3.0, 1.5, 'Evaluación', P, 8.3)
        box(ax, 5.95, 2.35, 4.3, 1.5, 'Reacción\nemocional', A, 8.3)
        box(ax, 10.75, 2.35, 3.4, 1.5, 'Afrontamiento\nde la emoción', A, 8.3)
        box(ax, 14.95, 2.35, 3.0, 1.5, 'Evaluación', A, 8.3)
        arr(ax, (2.98, 5.1), (3.75, 6.2)); arr(ax, (2.98, 4.1), (3.75, 2.8))
        for y in (6.75, 2.35):
            arr(ax, (8.13, y), (9.02, y), lw=1.6); arr(ax, (12.47, y), (13.42, y), lw=1.6)
        arr(ax, (5.5, 5.33), (5.5, 3.12), MUTE, lw=1.2); arr(ax, (6.4, 3.12), (6.4, 5.33), MUTE, lw=1.2)
        arr(ax, (14.95, 7.52), (5.95, 8.17), P, ls='--', rad=.12, lw=1.2)
        arr(ax, (14.95, 1.58), (5.95, 1.58), A, ls='--', rad=-.12, lw=1.2)
        txt(ax, 10.5, 8.85, 'retroalimentación', 7.8, P, style='italic'); txt(ax, 10.5, .45, 'retroalimentación', 7.8, A, style='italic')
        note(ax, y=-.02)
        save(fig, 'leventhal.png')

    if want('adherencia-oms'):
        fig, ax = canvas(6.4, 4.4, 1, 1); ax.set_xlim(-6.2, 6.2); ax.set_ylim(-4.55, 4.35); ax.set_aspect('equal')
        dims = ['Socioeconómicas', 'Sistema y equipo\nsanitario', 'Relacionadas con\nla enfermedad', 'Relacionadas con\nel tratamiento', 'Relacionadas con\nel paciente']
        cs = [P, T, A, V, G]
        pts = [(3.2 * np.cos(np.radians(90 + 72 * k)), 3.2 * np.sin(np.radians(90 + 72 * k))) for k in range(5)]
        ax.add_patch(Polygon(pts, fc=SOFT, ec=MUTE, lw=1.4))
        for (x, y), t, c in zip(pts, dims, cs): box(ax, x, y, 3.5, 1.15, t, c, 8.2)
        ax.add_patch(Circle((0, 0), 1.3, fc=Y, ec='white', lw=2)); txt(ax, 0, 0, 'Adherencia', 9.2, INK, weight='bold')
        txt(ax, 0, -4.2, 'Cinco dimensiones de la adherencia (OMS, 2003)', 7.8, MUTE)
        note(ax, y=-.0)
        save(fig, 'adherencia-oms.png')

    if want('puerta-dolor'):
        fig, ax = canvas(7.8, 4.4, 17, 9.4)
        ax.add_patch(FancyBboxPatch((5.0, 2.6), 8.6, 3.6, boxstyle='round,pad=0.02,rounding_size=.25', fc=SOFT, ec=MUTE, lw=1, ls='--'))
        txt(ax, 9.3, 2.2, 'Asta dorsal de la médula espinal', 7.8, MUTE, style='italic')
        box(ax, 2.2, 6.9, 3.6, 1.2, 'Fibra gruesa Aβ\n(tacto)', G, 8.2)
        box(ax, 2.2, 1.9, 3.6, 1.2, 'Fibras finas Aδ y C\n(dolor)', A, 8.2)
        box(ax, 7.0, 4.4, 2.9, 1.5, 'Sustancia\ngelatinosa\n(interneurona\ninhibitoria)', V, 7.7)
        box(ax, 11.6, 4.4, 2.6, 1.5, 'Célula T\n(transmisión)', P, 8.2)
        box(ax, 15.4, 4.4, 2.6, 1.5, 'Percepción\ndel dolor', INK, 8.2)
        arr(ax, (12.92, 4.4), (14.08, 4.4), lw=1.6)
        arr(ax, (4.0, 6.55), (6.3, 5.18), G, lw=1.6); txt(ax, 3.75, 5.45, '+ (cierra)', 7.8, G, weight='bold')
        arr(ax, (4.0, 7.05), (11.2, 5.18), G, lw=1.6)
        arr(ax, (4.0, 2.25), (11.2, 3.62), A, lw=1.6)
        inh(ax, (4.0, 2.55), (6.3, 3.63), A, lw=1.6); txt(ax, 3.9, 3.3, '− (abre)', 7.8, A, weight='bold')
        inh(ax, (8.48, 4.4), (10.27, 4.4), V, lw=1.8); txt(ax, 9.35, 4.75, 'inhibe', 7.8, V, weight='bold')
        box(ax, 9.3, 8.4, 7.6, 1.2, 'Control descendente desde el encéfalo\natención · emoción · expectativas', T, 8.2)
        arr(ax, (8.2, 7.78), (7.3, 5.18), T, ls='--', lw=1.4); arr(ax, (10.6, 7.78), (11.4, 5.18), T, ls='--', lw=1.4)
        note(ax, y=-.02)
        save(fig, 'puerta-dolor.png')

    if want('miedo-evitacion'):
        fig, ax = canvas(7.9, 4.6, 17, 9.8)
        cyc = [(5.8, 8.75, 'Lesión / dolor', MUTE), (9.3, 6.75, 'Interpretación\ncatastrófica', A), (9.3, 3.35, 'Miedo al dolor\ny al movimiento', A),
               (5.8, 1.15, 'Evitación e\nhipervigilancia', A), (2.3, 3.35, 'Desuso, depresión,\ndiscapacidad', A), (2.3, 6.75, 'Más dolor', A)]
        for x, y, t, c in cyc: box(ax, x, y, 3.6, 1.2, t, c, 8.2)
        for k in range(6):
            (x0, y0, *_), (x1, y1, *_) = cyc[k], cyc[(k + 1) % 6]
            dx, dy = x1 - x0, y1 - y0; L = np.hypot(dx, dy)
            if abs(dx) < .1: a, b = (x0, y0 - .65 * np.sign(-dy) * -1), (x1, y1 + .65 * np.sign(-dy) * -1)
            sx = .65 if abs(dy) > 1 else 1.85
            a = (x0 + dx / L * 1.0, y0 + dy / L * 1.0); b = (x1 - dx / L * 1.0, y1 - dy / L * 1.0)
            if abs(dx) < .1: a = (x0, y0 + np.sign(dy) * .65); b = (x1, y1 - np.sign(dy) * .65)
            arr(ax, a, b, A, lw=1.6)
        txt(ax, 5.8, 5.05, 'círculo\nvicioso', 8.6, A, style='italic')
        for y, t in [(7.6, 'Interpretación\nsin amenaza'), (5.05, 'Confrontación'), (2.5, 'Recuperación')]:
            box(ax, 14.6, y, 3.6, 1.2, t, G, 8.4)
        arr(ax, (14.6, 6.98), (14.6, 5.67), G, lw=1.6); arr(ax, (14.6, 4.43), (14.6, 3.12), G, lw=1.6)
        arr(ax, (7.62, 8.85), (12.78, 7.8), G, lw=1.6)
        txt(ax, 14.6, .95, 'Vlaeyen y Linton (2000)', 7.8, MUTE)
        note(ax, y=-.02)
        save(fig, 'miedo-evitacion.png')

    if want('williams-tcc-dolor'):
        fig, ax = plt.subplots(figsize=(7.4, 3.5))
        g = [('Dolor', -.22, -.09, A), ('Discapacidad', -.32, -.12, P), ('Malestar', -.34, None, V)]
        ys = {'hab': [5.6, 4.8, 4.0], 'act': [2.2, 1.4]}
        for k, (n, v1, v2, c) in enumerate(g):
            ax.barh(ys['hab'][k], v1, color=c, height=.65)
            ax.text(v1 - .008, ys['hab'][k], dec(v1), ha='right', va='center', fontsize=8.8, weight='bold', color=INK)
            ax.text(.008, ys['hab'][k], n, va='center', fontsize=8.4, color=INK)
            if v2 is not None:
                ax.barh(ys['act'][k], v2, color=c, height=.65)
                ax.text(v2 - .008, ys['act'][k], dec(v2), ha='right', va='center', fontsize=8.8, weight='bold', color=INK)
                ax.text(.008, ys['act'][k], n, va='center', fontsize=8.4, color=INK)
        ax.axvline(0, color=INK, lw=1.1)
        ax.set_yticks([4.8, 1.8]); ax.set_yticklabels(['Frente a tratamiento\nhabitual o lista\nde espera', 'Frente a\ncontrol activo'], fontsize=8.6)
        ax.set_xlim(-.42, .14); ax.set_ylim(.8, 6.3); comma(ax.xaxis, 1); ax.tick_params(labelsize=8)
        ax.set_xlabel('Diferencia de medias estandarizada (SMD) al final del tratamiento', fontsize=8.4)
        ax.text(-.41, 6.15, 'Valores negativos = favorece a la TCC', fontsize=8, color=MUTE, style='italic', va='center')
        clean(ax); ax.spines['left'].set_visible(False); ax.tick_params(axis='y', length=0)
        savef(fig, 'williams-tcc-dolor.png', 'Fuente: Williams et al. (2020), revisión Cochrane de la TCC en dolor crónico.', h=.06)

    if want('cancer-espana-2026'):
        fig, ax = plt.subplots(figsize=(7.0, 3.4))
        d = [('Colorrectal', 44132), ('Mama', 38318), ('Pulmón', 34908), ('Próstata', 34833), ('Vejiga', 23929)]
        b = ax.bar(range(5), [v for _, v in d], color=[P, A, MUTE, T, V], width=.6)
        for r, (_, v) in zip(b, d): ax.text(r.get_x() + r.get_width() / 2, v + 700, miles(v), ha='center', fontsize=8.8, weight='bold', color=INK)
        ax.set_xticks(range(5)); ax.set_xticklabels([n for n, _ in d], fontsize=8.8); ax.set_ylim(0, 52000)
        ax.yaxis.set_major_formatter(FuncFormatter(lambda v, p: miles(int(v)))); ax.tick_params(labelsize=8)
        ax.set_ylabel('Casos estimados', fontsize=8.6)
        ax.set_title('Cánceres más frecuentes en España, estimación 2026 (total: 301.884 casos)', fontsize=9.4); clean(ax)
        savef(fig, 'cancer-espana-2026.png', 'Fuente: SEOM / REDECAN (estimaciones para 2026).', h=.06)

    if want('eutanasia-2024'):
        fig, ax = plt.subplots(figsize=(7.6, 2.3))
        d = [('Prestación realizada', 426, 45.9, G), ('Fallecimiento durante\nla tramitación', 308, 33.2, MUTE), ('Denegación', 141, 15.2, A), ('Revocación', 54, 5.8, Y)]
        left = 0
        for n, v, p, c in d:
            ax.barh(0, v, left=left, color=c, height=.6, edgecolor='white', lw=1.5)
            if v > 100: ax.text(left + v / 2, 0, f'{n}\n{v} ({pct(p)})', ha='center', va='center', fontsize=7.8, weight='bold', color='white')
            else: ax.annotate(f'{n}\n{v} ({pct(p)})', (left + v / 2, .3), (left + v / 2 - 10, .75), ha='center', va='bottom', fontsize=7.8, weight='bold', color=INK,
                              arrowprops=dict(arrowstyle='-', color=MUTE, lw=.8))
            left += v
        ax.set_xlim(0, 929); ax.set_ylim(-.35, 1.2); ax.axis('off')
        ax.set_title('Eutanasia en España: 929 procesos finalizados en 2024', fontsize=9.6, loc='left')
        savef(fig, 'eutanasia-2024.png', 'Fuente: Ministerio de Sanidad (datos de 2024).', h=.1)

    if want('duelo-dual'):
        fig, ax = canvas(7.6, 4.2, 16, 8.8)
        ax.add_patch(Ellipse((8, 4.45), 15.8, 8.5, fc=SOFT, ec=MUTE, lw=1.2))
        box(ax, 4.2, 6.55, 4.6, 1.0, 'Orientación\na la pérdida', A, 8.8)
        box(ax, 11.8, 6.55, 4.6, 1.0, 'Orientación a\nla restauración', G, 8.8)
        box(ax, 4.2, 4.0, 4.6, 2.9, 'trabajo de duelo\nrumiar sobre el fallecido\nnegar la restauración', 'white', 8.2, tc=INK, bold=False, ec=A)
        box(ax, 11.8, 4.0, 4.6, 2.9, 'atender los cambios vitales\nhacer cosas nuevas\nnuevos roles\ntomarse descansos del duelo', 'white', 8.2, tc=INK, bold=False, ec=G)
        yy = np.linspace(6.6, 2.7, 300); xx = 8 + .95 * np.sin((yy - 2.7) / 3.9 * 4 * np.pi)
        ax.plot(xx, yy, color=P, lw=2)
        arr(ax, (8.6, 2.35), (9.45, 2.35), P, lw=1.2, ms=9); arr(ax, (7.4, 2.35), (6.55, 2.35), P, lw=1.2, ms=9)
        txt(ax, 8, 2.35, 'oscilación', 7.9, P, style='italic')
        txt(ax, 8, 1.15, 'Experiencias cotidianas', 9, INK, weight='bold')
        txt(ax, 8, 7.75, 'Modelo de proceso dual (Stroebe y Schut, 1999)', 7.8, MUTE)
        note(ax, y=-.02)
        save(fig, 'duelo-dual.png')
