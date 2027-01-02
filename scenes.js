// SAIMAP Psicología · escenarios ilustrados de las unidades (como los de SAIMAP Lingo).
// Cada curso puede tener su juego de escenarios: SP_SCENES[cursoId][unidad] = { tint, road, svg }.
// Se generan aquí con formas vectoriales (semilla fija) para que pesen poco.
(function (g) {
  const W = 400, H = 600;
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  const f = n => Math.round(n * 10) / 10;
  const svg = body => `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${body}</svg>`;

  // ---------- piezas ----------
  // neurona estilizada: soma + dendritas ramificadas + axón
  function neuron(r, x, y, s, col, opt) {
    opt = opt || {};
    let d = '';
    const branch = (x0, y0, ang, len, depth) => {
      const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
      const cx = (x0 + x1) / 2 + (r() - .5) * len * .4, cy = (y0 + y1) / 2 + (r() - .5) * len * .4;
      d += `M${f(x0)} ${f(y0)}Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`;
      if (depth > 0) { branch(x1, y1, ang - .45 - r() * .3, len * .62, depth - 1); branch(x1, y1, ang + .4 + r() * .3, len * .62, depth - 1); }
    };
    const nd = opt.dend || 5;
    for (let i = 0; i < nd; i++) branch(x, y, (i / nd) * Math.PI * 2 + r() * .5, 26 * s, opt.depth == null ? 2 : opt.depth);
    let ax = '';
    if (opt.axon) { const [ax2, ay2] = opt.axon; ax = `<path d="M${x} ${y}C${f(x + (ax2 - x) * .3 + 20)} ${f(y + (ay2 - y) * .2)} ${f(x + (ax2 - x) * .7 - 20)} ${f(y + (ay2 - y) * .8)} ${ax2} ${ay2}" stroke="${col}" stroke-width="${f(3 * s)}" fill="none" stroke-linecap="round"/>`; }
    return `<g opacity="${opt.op || 1}"><path d="${d}" stroke="${col}" stroke-width="${f(2.2 * s)}" fill="none" stroke-linecap="round"/>${ax}<circle cx="${x}" cy="${y}" r="${f(9 * s)}" fill="${col}"/><circle cx="${f(x - 2 * s)}" cy="${f(y - 2 * s)}" r="${f(3.2 * s)}" fill="#fff" opacity=".35"/></g>`;
  }
  function astro(r, x, y, s, col) {
    let d = ''; const n = 9;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + r() * .4, L = (22 + r() * 16) * s; d += `M${x} ${y}Q${f(x + Math.cos(a + .3) * L * .5)} ${f(y + Math.sin(a + .3) * L * .5)} ${f(x + Math.cos(a) * L)} ${f(y + Math.sin(a) * L)}`; }
    return `<path d="${d}" stroke="${col}" stroke-width="${f(3.2 * s)}" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${f(8 * s)}" fill="${col}"/>`;
  }
  const dots = (r, n, col, rmin, rmax, op) => Array.from({ length: n }, () => `<circle cx="${f(r() * W)}" cy="${f(r() * H)}" r="${f(rmin + r() * (rmax - rmin))}" fill="${col}" opacity="${op || .5}"/>`).join('');
  function helix(x, y, len, ang, amp, colA, colB, rungs) {
    // doble hélice a lo largo de una recta
    const ca = Math.cos(ang), sa = Math.sin(ang), N = 60;
    let a = '', b = '', rr = '';
    for (let i = 0; i <= N; i++) {
      const t = i / N, px = x + ca * len * t, py = y + sa * len * t, o = Math.sin(t * Math.PI * 4) * amp;
      const ax = px - sa * o, ay = py + ca * o, bx = px + sa * o, by = py - ca * o;
      a += (i ? 'L' : 'M') + f(ax) + ' ' + f(ay); b += (i ? 'L' : 'M') + f(bx) + ' ' + f(by);
      if (rungs && i % 3 === 1) rr += `<path d="M${f(ax)} ${f(ay)}L${f(bx)} ${f(by)}" stroke="${i % 6 === 1 ? colA : colB}" stroke-width="3" opacity=".55"/>`;
    }
    return rr + `<path d="${a}" stroke="${colA}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${b}" stroke="${colB}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }
  function chromosome(x, y, s, rot, col) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-9 -34C-16 -20 -14 -8 -3 0C-14 8 -16 20 -9 34" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M9 -34C16 -20 14 -8 3 0C14 8 16 20 9 34" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/><circle r="4" fill="#fff" opacity=".6"/><path d="M-12 -20h6M6 -20h6M-12 18h6M6 18h6" stroke="#fff" stroke-width="2.4" opacity=".55"/></g>`;
  }
  function hexmol(x, y, s, rot, col) {
    const hx = i => { const a = Math.PI / 3 * i + Math.PI / 6; return [f(Math.cos(a) * 18), f(Math.sin(a) * 18)]; };
    const pts = [0, 1, 2, 3, 4, 5].map(hx);
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${col}" stroke-width="3.4" fill="none" stroke-linejoin="round"><path d="M${pts.map(p => p.join(' ')).join('L')}Z"/><path d="M${pts[0][0] * .7} ${pts[0][1] * .7}L${pts[1][0] * .7} ${pts[1][1] * .7}M${pts[2][0] * .7} ${pts[2][1] * .7}L${pts[3][0] * .7} ${pts[3][1] * .7}M${pts[4][0] * .7} ${pts[4][1] * .7}L${pts[5][0] * .7} ${pts[5][1] * .7}" opacity=".7"/><path d="M${pts[0][0]} ${pts[0][1]}l16 9l14 -8"/><circle cx="${f(+pts[0][0] + 30)}" cy="${f(+pts[0][1] + 1)}" r="4" fill="${col}"/><path d="M${pts[3][0]} ${pts[3][1]}l-14 -7"/><circle cx="${f(+pts[3][0] - 16)}" cy="${f(+pts[3][1] - 8)}" r="4" fill="${col}"/></g>`;
  }
  const wave = (y, amp, per, col, sw, op, spikes) => {
    let d = `M0 ${y}`;
    for (let x = 0; x <= W; x += 4) {
      let v = Math.sin(x / per * Math.PI * 2) * amp;
      if (spikes) { const m = x % spikes; if (m < 12) v = -amp * 3.2 * Math.sin(m / 12 * Math.PI); else if (m < 24) v = amp * .9 * Math.sin((m - 12) / 12 * Math.PI); }
      d += `L${x} ${f(y + v)}`;
    }
    return `<path d="${d}" stroke="${col}" stroke-width="${sw}" fill="none" stroke-linejoin="round" opacity="${op}"/>`;
  };

  // ---------- escenarios de Bases Biológicas ----------
  const BB = {
    // 1 · Qué es la psicobiología: el cuaderno de Cajal, neuronas a tinta sobre papel
    1: () => { const r = rng(11); let s = `<rect width="400" height="600" fill="#F5EBD7"/>`;
      for (let y = 40; y < 600; y += 28) s += `<path d="M0 ${y}H400" stroke="#D8C6A3" stroke-width="1" opacity=".55"/>`;
      s += `<path d="M44 0V600" stroke="#D99A8A" stroke-width="1.5" opacity=".5"/>`;
      s += neuron(r, 330, 120, 1.7, '#5B4636', { axon: [300, 330], op: .55 }) + neuron(r, 70, 300, 1.3, '#5B4636', { axon: [140, 520], op: .45 }) + neuron(r, 320, 470, 1.2, '#5B4636', { op: .4 });
      s += `<g opacity=".55" fill="none" stroke="#5B4636" stroke-width="2"><path d="M300 560l18-60 10 3-14 60zM318 500l8-12 10 3-8 12z"/><circle cx="326" cy="492" r="8"/><path d="M286 566h52"/></g>`;
      return { tint: '#F5EBD7', road: 'ink', svg: svg(s) }; },
    // 2 · Neuroimagen: escáner de resonancia y trazados de EEG
    2: () => { let s = `<rect width="400" height="600" fill="#E2EFF6"/>`;
      for (let x = 0; x <= 400; x += 25) s += `<path d="M${x} 0V600" stroke="#C4DCEA" stroke-width="1"/>`;
      for (let y = 0; y <= 600; y += 25) s += `<path d="M0 ${y}H400" stroke="#C4DCEA" stroke-width="1"/>`;
      s += `<circle cx="70" cy="110" r="92" fill="none" stroke="#9DC3DA" stroke-width="34" opacity=".6"/><circle cx="70" cy="110" r="58" fill="#D4E8F2"/><ellipse cx="70" cy="110" rx="30" ry="36" fill="#F2B6A8" opacity=".55"/><path d="M48 104q22-18 44 0M50 120q20 12 40 0" stroke="#D2553C" stroke-width="2" fill="none" opacity=".5"/>`;
      [300, 360, 420, 480, 540].forEach((y, i) => { s += wave(y, 6 + i, 34 + i * 7, '#3F7FA8', 2, .45); });
      s += `<g opacity=".5"><rect x="268" y="40" width="110" height="140" rx="10" fill="#F7FBFD" stroke="#9DC3DA" stroke-width="3"/><ellipse cx="323" cy="110" rx="36" ry="46" fill="#C9D7E2"/><path d="M300 95q23-20 46 0q-23 30-46 0z" fill="#F08A73" opacity=".8"/><circle cx="335" cy="118" r="9" fill="#F5B81F"/></g>`;
      return { tint: '#E2EFF6', road: 'scan', svg: svg(s) }; },
    // 3 · Manipulación y evaluación: laberinto acuático, matraces y luz azul de optogenética
    3: () => { let s = `<rect width="400" height="600" fill="#E8F3EC"/>`;
      s += `<circle cx="300" cy="470" r="96" fill="#BFE0EE" stroke="#8AB8CF" stroke-width="10"/><circle cx="300" cy="470" r="70" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="6 10"/><rect x="318" y="430" width="24" height="24" rx="4" fill="#E8F3EC" opacity=".7"/>`;
      s += `<g opacity=".55"><path d="M40 160h46l-10-50V60h-26v50z" fill="#CFE6D8" stroke="#6E9C83" stroke-width="3" stroke-linejoin="round"/><path d="M42 150h42l-8-30H50z" fill="#7FC6A0"/><path d="M110 170h34l-6-40V80h-22v50z" fill="#CFE6D8" stroke="#6E9C83" stroke-width="3" stroke-linejoin="round"/><path d="M112 160h30l-5-22h-20z" fill="#F5B81F" opacity=".8"/></g>`;
      for (let i = 0; i < 5; i++) s += `<path d="M${330 + i * 12} 0L${180 + i * 30} 300" stroke="#5FA9F5" stroke-width="${10 - i}" opacity="${.12 + i * .03}"/>`;
      s += `<circle cx="215" cy="260" r="22" fill="#5FA9F5" opacity=".25"/>`;
      return { tint: '#E8F3EC', road: 'maze', svg: svg(s) }; },
    // 4 · Desarrollo: glía radial y neuronas que migran y brotan
    4: () => { const r = rng(44); let s = `<rect width="400" height="600" fill="#F2EDF8"/>`;
      for (let x = 20; x < 400; x += 36) s += `<path d="M${x} 600C${x + 6} 420 ${x - 6} 220 ${x + 4} 0" stroke="#D6C9EA" stroke-width="3" fill="none"/>`;
      for (let i = 0; i < 12; i++) { const x = 20 + 36 * Math.floor(r() * 11), y = 60 + r() * 500; s += `<ellipse cx="${x + 6}" cy="${f(y)}" rx="8" ry="12" fill="#A98BEF" opacity=".45"/>`; }
      s += neuron(r, 330, 90, 1.1, '#8C6FD0', { op: .45, depth: 1 }) + neuron(r, 70, 520, 1.2, '#8C6FD0', { op: .4, depth: 2 });
      s += `<path d="M330 210q-20 40 6 80" stroke="#8C6FD0" stroke-width="4" fill="none" opacity=".4"/><path d="M336 290l-10 8m10-8l10 6m-10-6l2 12" stroke="#8C6FD0" stroke-width="3" opacity=".5" stroke-linecap="round"/>`;
      return { tint: '#F2EDF8', road: 'vine', svg: svg(s) }; },
    // 5 · Protección y vascularización: capas, vasos y gotas de líquido cefalorraquídeo
    5: () => { const r = rng(55); let s = `<rect width="400" height="600" fill="#FBEDEA"/>`;
      const bands = [['#F3D2C3', 22], ['#E9E1CF', 30], ['#D8D3E8', 10], ['#F7E5E0', 8]]; let y = 0;
      bands.forEach(([c, h]) => { s += `<rect y="${y}" width="400" height="${h}" fill="${c}"/>`; y += h; });
      s += `<path d="M0 30Q100 ${40} 200 30T400 30" stroke="#D9B79C" stroke-width="2" fill="none" opacity=".7"/>`;
      const tree = (x0, y0, ang, len, w, d) => { if (d < 0) return ''; const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len; return `<path d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}" stroke="#D9675A" stroke-width="${f(w)}" stroke-linecap="round" opacity=".42"/>` + tree(x1, y1, ang - .5 + r() * .2, len * .72, w * .66, d - 1) + tree(x1, y1, ang + .45 + r() * .2, len * .72, w * .66, d - 1); };
      s += tree(0, 330, -.2, 90, 14, 4) + tree(400, 560, Math.PI + .25, 100, 14, 4);
      for (let i = 0; i < 14; i++) { const x = r() * 400, yy = 90 + r() * 500; s += `<path d="M${f(x)} ${f(yy - 9)}q7 10 0 15q-7-5 0-15z" fill="#7FB8DE" opacity=".45"/>`; }
      return { tint: '#FBEDEA', road: 'vessel', svg: svg(s) }; },
    // 6 · Telencéfalo y corteza: un hemisferio enorme con los lóbulos teñidos
    6: () => { let s = `<rect width="400" height="600" fill="#ECF1FA"/>`;
      s += `<g opacity=".55"><path d="M40 300C20 180 110 70 230 70C340 70 400 160 390 260C385 330 350 370 300 380C290 430 250 450 210 430C150 470 70 420 60 370C45 350 42 330 40 300z" fill="#F4C7BD"/>
        <path d="M40 300C20 180 110 70 200 70L215 250L120 330Z" fill="#F0A493" opacity=".5"/><path d="M215 70C320 70 380 140 390 230L250 250L215 250Z" fill="#9DC3DA" opacity=".55"/><path d="M390 240C385 320 350 370 300 380L260 300Z" fill="#8FCFA7" opacity=".55"/><path d="M120 330L250 260L300 380C290 430 250 450 210 430C150 470 70 420 60 370Z" fill="#F5D278" opacity=".5"/>
        <path d="M215 72C206 140 222 200 214 252" stroke="#B04A3A" stroke-width="3" fill="none"/><path d="M110 330C170 300 230 280 290 300" stroke="#B04A3A" stroke-width="3" fill="none"/>
        ${[[90, 160], [140, 120], [170, 200], [270, 120], [320, 180], [300, 240], [150, 260], [240, 330], [180, 380], [100, 360]].map(([x, y], i) => `<path d="M${x} ${y}q${12 + i % 3 * 4} -${10 + i % 2 * 6} ${26 + i % 4 * 3} 0t26 0" stroke="#C97C6E" stroke-width="2.6" fill="none"/>`).join('')}</g>
        <path d="M300 380C330 430 300 480 250 470C230 520 280 560 330 540" stroke="#E2A79A" stroke-width="18" fill="none" opacity=".35" stroke-linecap="round"/>`;
      return { tint: '#ECF1FA', road: 'gyrus', svg: svg(s) }; },
    // 7 · Estructuras subcorticales: el «caballito de mar» (hipocampo) y la «almendra» (amígdala)
    7: () => { const r = rng(77); let s = `<rect width="400" height="600" fill="#EAF5EF"/>` + dots(r, 30, '#BFE3CF', 2, 6, .7);
      s += `<g transform="translate(300 170) scale(1.6)" opacity=".5"><path d="M0 -60C24 -64 30 -40 18 -30C34 -26 30 -6 16 -2C26 14 20 40 0 50C-18 58 -30 44 -20 32C-10 22 -2 28 -6 36M18 -30C8 -26 0 -20 0 -10C0 6 10 10 16 -2" fill="none" stroke="#2F8A5E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -60C-8 -50 -10 -40 -2 -32" fill="none" stroke="#2F8A5E" stroke-width="5" stroke-linecap="round"/><circle cx="10" cy="-50" r="3" fill="#2F8A5E"/><path d="M24 -52l10 -6m-8 14l12 -2m-14 14l12 4" stroke="#2F8A5E" stroke-width="3" stroke-linecap="round"/></g>`;
      s += `<g transform="translate(80 470) rotate(-25)" opacity=".5"><path d="M0 -38C26 -38 40 -10 30 16C22 36 -6 44 -24 28C-40 12 -30 -38 0 -38z" fill="#E7B98A" stroke="#B9875A" stroke-width="3"/><path d="M-6 -26C10 -14 14 10 4 30" stroke="#B9875A" stroke-width="2" fill="none"/></g>`;
      s += `<path d="M30 140C80 100 140 120 150 180" stroke="#5FA88A" stroke-width="12" fill="none" opacity=".25" stroke-linecap="round"/><path d="M260 420C300 380 360 400 370 460" stroke="#5FA88A" stroke-width="12" fill="none" opacity=".25" stroke-linecap="round"/>`;
      return { tint: '#EAF5EF', road: 'tract', svg: svg(s) }; },
    // 8 · Tronco, cerebelo y médula: el «árbol de la vida» del cerebelo y la columna vertebral
    8: () => { const r = rng(88); let s = `<rect width="400" height="600" fill="#F6F0E6"/>`;
      s += `<g opacity=".5"><path d="M320 40C390 40 410 140 380 200C350 250 280 250 260 200C240 150 260 40 320 40z" fill="#E7B4A8"/>`;
      const tree = (x0, y0, ang, len, w, d) => { if (d < 0) return ''; const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len; return `<path d="M${f(x0)} ${f(y0)}Q${f((x0 + x1) / 2 + 4)} ${f((y0 + y1) / 2)} ${f(x1)} ${f(y1)}" stroke="#FFF6EE" stroke-width="${f(w)}" stroke-linecap="round" fill="none"/>` + tree(x1, y1, ang - .55 + r() * .2, len * .7, w * .7, d - 1) + tree(x1, y1, ang + .5 + r() * .2, len * .7, w * .7, d - 1); };
      s += tree(300, 220, -1.7, 50, 9, 4) + `</g>`;
      for (let i = 0; i < 9; i++) { const y = 260 + i * 38; s += `<g opacity=".45"><rect x="34" y="${y}" width="46" height="26" rx="9" fill="#E6D7BF" stroke="#BFA582" stroke-width="2.5"/><path d="M80 ${y + 13}l22 -6M34 ${y + 13}l-18 -6" stroke="#BFA582" stroke-width="5" stroke-linecap="round"/></g>`; }
      s += `<path d="M57 250V600" stroke="#F5D278" stroke-width="5" opacity=".6"/>`;
      return { tint: '#F6F0E6', road: 'spine', svg: svg(s) }; },
    // 9 · Sistema nervioso periférico: nervios que se ramifican por todo el cuerpo
    9: () => { const r = rng(99); let s = `<rect width="400" height="600" fill="#EDF4F8"/>`;
      const nerve = (x0, y0, ang, len, w, d) => { if (d < 0) return ''; const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len; return `<path d="M${f(x0)} ${f(y0)}Q${f((x0 + x1) / 2 + (r() - .5) * 30)} ${f((y0 + y1) / 2 + (r() - .5) * 30)} ${f(x1)} ${f(y1)}" stroke="#E2B44A" stroke-width="${f(w)}" fill="none" stroke-linecap="round" opacity=".45"/>` + nerve(x1, y1, ang - .4 - r() * .3, len * .7, w * .65, d - 1) + nerve(x1, y1, ang + .4 + r() * .3, len * .7, w * .65, d - 1); };
      s += nerve(0, 100, .3, 110, 9, 4) + nerve(400, 300, Math.PI - .2, 110, 9, 4) + nerve(0, 500, -.2, 110, 9, 4);
      for (let i = 0; i < 8; i++) s += `<circle cx="372" cy="${60 + i * 34}" r="9" fill="#E9C67A" stroke="#C99A3A" stroke-width="2" opacity=".55"/><path d="M372 ${69 + i * 34}v16" stroke="#C99A3A" stroke-width="2" opacity=".5"/>`;
      return { tint: '#EDF4F8', road: 'nerve', svg: svg(s) }; },
    // 10 · Neuronas y glía: un bosque de neuronas y astrocitos
    10: () => { const r = rng(1010); let s = `<rect width="400" height="600" fill="#EFEDF9"/>` + dots(r, 40, '#D6D0F2', 2, 5, .8);
      s += neuron(r, 60, 90, 1.2, '#7C8FD8', { op: .45 }) + neuron(r, 340, 300, 1.3, '#7C8FD8', { op: .45 }) + neuron(r, 90, 470, 1.1, '#7C8FD8', { op: .4 });
      s += `<g opacity=".45">${astro(r, 330, 90, 1, '#E0849A')}${astro(r, 60, 280, .9, '#E0849A')}${astro(r, 330, 520, 1, '#E0849A')}</g>`;
      s += `<g opacity=".4"><circle cx="200" cy="560" r="6" fill="#4DB6A8"/><path d="M200 560l-10-10m10 10l12-6m-12 6l2 14m-2-14l-14 4" stroke="#4DB6A8" stroke-width="3" stroke-linecap="round"/></g>`;
      return { tint: '#EFEDF9', road: 'axon', svg: svg(s) }; },
    // 11 · Potencial de membrana: bicapa lipídica e iones a cada lado
    11: () => { const r = rng(111); let s = `<rect width="400" height="600" fill="#E8F5F4"/>`;
      const layer = y0 => { let t = ''; for (let x = 6; x < 400; x += 14) t += `<circle cx="${x}" cy="${y0}" r="6" fill="#8CCFC7"/><path d="M${x - 2} ${y0 + 6}v14M${x + 2} ${y0 + 6}v14" stroke="#8CCFC7" stroke-width="2"/><circle cx="${x}" cy="${y0 + 40}" r="6" fill="#8CCFC7"/><path d="M${x - 2} ${y0 + 34}v-14M${x + 2} ${y0 + 34}v-14" stroke="#8CCFC7" stroke-width="2"/>`; return `<g opacity=".55">${t}</g>`; };
      s += layer(70) + layer(500);
      s += `<g opacity=".5"><rect x="80" y="62" width="34" height="56" rx="10" fill="#F5B81F"/><rect x="290" y="492" width="34" height="56" rx="10" fill="#D2553C"/></g>`;
      const ion = (x, y, t, c) => `<g opacity=".55"><circle cx="${x}" cy="${y}" r="14" fill="${c}"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#fff">${t}</text></g>`;
      for (let i = 0; i < 9; i++) s += ion(f(20 + r() * 360), f(150 + r() * 320), ['Na⁺', 'K⁺', 'Cl⁻'][i % 3], ['#D2553C', '#6A4FC0', '#178A5C'][i % 3]);
      return { tint: '#E8F5F4', road: 'channel', svg: svg(s) }; },
    // 12 · Potencial de acción: osciloscopio con espigas
    12: () => { let s = `<rect width="400" height="600" fill="#FCF3E2"/>`;
      for (let x = 0; x <= 400; x += 40) s += `<path d="M${x} 0V600" stroke="#EED9AE" stroke-width="1.4"/>`;
      for (let y = 0; y <= 600; y += 40) s += `<path d="M0 ${y}H400" stroke="#EED9AE" stroke-width="1.4"/>`;
      s += wave(120, 4, 400, '#C58F07', 3, .55, 120) + wave(480, 4, 400, '#C58F07', 3, .45, 150);
      s += `<path d="M330 250l-24 46h20l-14 44 40-58h-22l18-32z" fill="#F5B81F" opacity=".55"/>`;
      return { tint: '#FCF3E2', road: 'axon', svg: svg(s) }; },
    // 13 · La sinapsis: botón terminal con vesículas y receptores enfrente
    13: () => { const r = rng(1313); let s = `<rect width="400" height="600" fill="#F4ECF6"/>`;
      s += `<path d="M-20 0H180C200 120 180 200 120 220C60 240 0 220 -20 200Z" fill="#E7CDEB" opacity=".7"/>`;
      for (let i = 0; i < 14; i++) s += `<circle cx="${f(20 + r() * 120)}" cy="${f(30 + r() * 150)}" r="${f(9 + r() * 5)}" fill="#fff" stroke="#B67FC0" stroke-width="2.5" opacity=".75"/>`;
      s += `<path d="M420 600H220C200 480 230 400 300 390C360 380 410 400 420 420Z" fill="#CFE3D4" opacity=".7"/>`;
      for (let i = 0; i < 6; i++) s += `<rect x="${236 + i * 26}" y="${f(398 - Math.sin(i / 5 * Math.PI) * 18)}" width="10" height="20" rx="4" fill="#178A5C" opacity=".5"/>`;
      s += dots(r, 26, '#B67FC0', 2.5, 4, .45);
      return { tint: '#F4ECF6', road: 'vesicles', svg: svg(s) }; },
    // 14 · Neurotransmisores: moléculas flotando
    14: () => { const r = rng(1414); let s = `<rect width="400" height="600" fill="#EDF5EB"/>`;
      [[320, 90, 1.4, 10], [70, 230, 1.1, -20], [330, 380, 1.2, 30], [90, 520, 1.3, 0], [220, 40, .8, 50]].forEach(([x, y, sc, rot], i) => { s += `<g opacity=".45">${hexmol(x, y, sc, rot, ['#178A5C', '#1D5C7E', '#D2553C', '#6A4FC0', '#C58F07'][i])}</g>`; });
      s += dots(r, 30, '#9FCB98', 2, 5, .6);
      return { tint: '#EDF5EB', road: 'chain', svg: svg(s) }; },
    // 15 · Genoma: dobles hélices y cromosomas
    15: () => { let s = `<rect width="400" height="600" fill="#ECF0FA"/>`;
      s += `<g opacity=".4">${helix(-20, 40, 260, .55, 18, '#3F6FA8', '#D2553C', true)}${helix(250, 330, 260, .9, 16, '#178A5C', '#6A4FC0', true)}</g>`;
      s += `<g opacity=".45">${chromosome(330, 120, 1.1, 20, '#8EA7DA')}${chromosome(70, 420, 1, -15, '#E6A0B4')}${chromosome(110, 520, .8, 30, '#8EA7DA')}</g>`;
      return { tint: '#ECF0FA', road: 'dna', svg: svg(s) }; },
    // 16 · Herencia: guisantes de Mendel y un árbol genealógico
    16: () => { const r = rng(1616); let s = `<rect width="400" height="600" fill="#F0F6E8"/>`;
      s += `<g opacity=".5" stroke="#5E7F4A" stroke-width="3" fill="none"><path d="M270 60h80M310 60v40M250 100h120M250 100v30M310 100v30M370 100v30"/></g>
        <g opacity=".55"><rect x="258" y="44" width="24" height="24" rx="3" fill="#8FB46F"/><circle cx="350" cy="56" r="12" fill="#F5B81F"/><rect x="238" y="130" width="24" height="24" rx="3" fill="#8FB46F"/><circle cx="310" cy="142" r="12" fill="#C9DDB4"/><rect x="358" y="130" width="24" height="24" rx="3" fill="#F5B81F"/></g>`;
      for (let i = 0; i < 3; i++) { const x = 40 + i * 30, y = 380 + i * 70; s += `<g transform="translate(${x} ${y}) rotate(${-30 + i * 25})" opacity=".55"><path d="M-46 0C-30 -22 30 -22 46 0C30 22 -30 22 -46 0z" fill="#9DCC72" stroke="#5E8F3A" stroke-width="3"/>${[-24, -8, 8, 24].map(px => `<circle cx="${px}" cy="0" r="7" fill="${r() < .3 ? '#E6D46A' : '#7FB84E'}"/>`).join('')}</g>`; }
      s += `<path d="M380 600C360 520 390 460 350 400" stroke="#7FB84E" stroke-width="5" fill="none" opacity=".45"/><path d="M362 470q-20-10-26 6q16 10 26-6zM358 430q22-8 26 8q-16 8-26-8z" fill="#9DCC72" opacity=".5"/>`;
      return { tint: '#F0F6E8', road: 'pea', svg: svg(s) }; }
  };

  // ---------- Fundamentos de Estadística ----------
  const bell = (x0, y0, w, h, col, sw, op, fill) => { let d = ''; for (let i = 0; i <= 60; i++) { const t = -3 + i / 10, x = x0 + (t + 3) / 6 * w, y = y0 - Math.exp(-t * t / 2) * h; d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); } return `<path d="${d}${fill ? `L${x0 + w} ${y0}L${x0} ${y0}Z` : ''}" stroke="${col}" stroke-width="${sw}" fill="${fill || 'none'}" opacity="${op}" stroke-linejoin="round"/>`; };
  const paper = (bg, line, step) => { let t = `<rect width="400" height="600" fill="${bg}"/>`; for (let x = 0; x <= 400; x += step) t += `<path d="M${x} 0V600" stroke="${line}" stroke-width="1"/>`; for (let y = 0; y <= 600; y += step) t += `<path d="M0 ${y}H400" stroke="${line}" stroke-width="1"/>`; return t; };
  const bars = (x0, y0, vals, bw, gap, col, op) => vals.map((v, i) => `<rect x="${x0 + i * (bw + gap)}" y="${y0 - v}" width="${bw}" height="${v}" rx="3" fill="${Array.isArray(col) ? col[i % col.length] : col}" opacity="${op}"/>`).join('');
  const boxp = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})" opacity=".5"><path d="M-60 0H-28M28 0H60M-60 -10V10M60 -10V10" stroke="${col}" stroke-width="4" stroke-linecap="round"/><rect x="-28" y="-18" width="56" height="36" rx="4" fill="#fff" stroke="${col}" stroke-width="4"/><path d="M-4 -18V18" stroke="#D2553C" stroke-width="5"/><circle cx="84" cy="0" r="6" fill="none" stroke="#D2553C" stroke-width="3.5"/></g>`;
  const die = (x, y, s, rot, n, col) => { const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }; return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity=".55"><rect x="-22" y="-22" width="44" height="44" rx="9" fill="#fff" stroke="${col}" stroke-width="3"/>${P[n].map(([a, b]) => `<circle cx="${a * 11}" cy="${b * 11}" r="4.2" fill="${col}"/>`).join('')}</g>`; };
  const ES = {
    // 1 · Ciencia y método: cuaderno, bombilla, lupa y el ciclo del método
    1: () => { let s = `<rect width="400" height="600" fill="#F7F3EA"/>`; for (let y = 30; y < 600; y += 26) s += `<path d="M0 ${y}H400" stroke="#DCE6EE" stroke-width="1.4"/>`; s += `<path d="M44 0V600" stroke="#EBB8AE" stroke-width="2"/>`;
      s += `<g opacity=".5" transform="translate(320 110)"><circle r="34" fill="#F7D774"/><path d="M-14 30h28v18h-28z" fill="#B9B2A4"/><path d="M-10 -6l10 14l10 -14" stroke="#C58F07" stroke-width="3" fill="none"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return `<path d="M${f(Math.cos(a) * 44)} ${f(Math.sin(a) * 44)}L${f(Math.cos(a) * 56)} ${f(Math.sin(a) * 56)}" stroke="#E0A83A" stroke-width="4" stroke-linecap="round"/>`; }).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(90 450) rotate(-30)"><circle r="40" fill="#DDEBF4" stroke="#2D5A7B" stroke-width="7"/><path d="M0 40V110" stroke="#7A6450" stroke-width="14" stroke-linecap="round"/></g>`;
      s += `<g opacity=".35" fill="none" stroke="#5FA47A" stroke-width="6" stroke-linecap="round"><path d="M290 380A60 60 0 1 1 260 440"/><path d="M262 424l-4 18l18 -2"/></g>`;
      return { tint: '#F7F3EA', road: 'ink', svg: svg(s) }; },
    // 2 · Investigar: matraz, portapapeles y páginas de un artículo
    2: () => { let s = `<rect width="400" height="600" fill="#EEF4F8"/>`;
      s += `<g opacity=".45" transform="translate(320 120)"><path d="M-14 -50h28M-10 -50v34l-34 56c-6 10 0 18 10 18h68c10 0 16 -8 10 -18l-34 -56v-34" fill="#fff" stroke="#2D5A7B" stroke-width="5" stroke-linejoin="round"/><path d="M-36 30h72l8 14c4 8 0 14 -8 14h-72c-8 0 -12 -6 -8 -14z" fill="#7FC4B2"/><circle cx="-6" cy="16" r="5" fill="#7FC4B2"/><circle cx="8" cy="2" r="3.5" fill="#7FC4B2"/></g>`;
      s += `<g opacity=".45" transform="translate(70 420) rotate(-8)"><rect x="-50" y="-70" width="100" height="140" rx="8" fill="#fff" stroke="#8A949B" stroke-width="4"/><rect x="-20" y="-80" width="40" height="18" rx="5" fill="#8A949B"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-34 ${-40 + i * 24}h10M-16 ${-40 + i * 24}h46" stroke="#2D5A7B" stroke-width="4" stroke-linecap="round"/>`).join('')}<path d="M-36 -46l4 6l8 -10M-36 -22l4 6l8 -10" stroke="#5FA47A" stroke-width="3" fill="none"/></g>`;
      s += `<g opacity=".4" transform="translate(330 470) rotate(10)"><rect x="-44" y="-60" width="88" height="120" rx="4" fill="#fff" stroke="#C8553D" stroke-width="3"/><path d="M-32 -42h64" stroke="#C8553D" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-32 ${-22 + i * 14}h${i % 3 === 2 ? 40 : 64}" stroke="#B9C3CA" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
      return { tint: '#EEF4F8', road: 'grid', svg: svg(s) }; },
    // 3 · Variables y escalas: reglas, termómetro y etiquetas
    3: () => { let s = `<rect width="400" height="600" fill="#FBF3E4"/>`;
      const ruler = (x, y, rot, len) => { let t = `<g transform="translate(${x} ${y}) rotate(${rot})" opacity=".5"><rect width="${len}" height="34" rx="4" fill="#F5D278" stroke="#C58F07" stroke-width="2.5"/>`; for (let i = 8; i < len; i += 10) t += `<path d="M${i} 0v${i % 50 === 8 ? 16 : 9}" stroke="#8A6A10" stroke-width="2"/>`; return t + '</g>'; };
      s += ruler(-20, 70, 12, 300) + ruler(160, 520, -14, 300);
      s += `<g opacity=".5" transform="translate(340 300)"><rect x="-10" y="-90" width="20" height="150" rx="10" fill="#fff" stroke="#C8553D" stroke-width="4"/><circle cy="70" r="20" fill="#C8553D"/><rect x="-4" y="-30" width="8" height="90" fill="#C8553D"/>${[0, 1, 2, 3, 4].map(i => `<path d="M10 ${-70 + i * 22}h10" stroke="#C8553D" stroke-width="3"/>`).join('')}</g>`;
      [[70, 240, 'A', '#2D5A7B'], [110, 300, '1.º', '#5FA47A'], [60, 360, '7', '#C8553D']].forEach(([x, y, t, c]) => { s += `<g opacity=".5" transform="translate(${x} ${y}) rotate(-10)"><path d="M-26 -16h40l14 16l-14 16h-40z" fill="#fff" stroke="${c}" stroke-width="3"/><text x="-6" y="6" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="17" fill="${c}">${t}</text></g>`; });
      return { tint: '#FBF3E4', road: 'ruler', svg: svg(s) }; },
    // 4 · Población y muestra: una multitud de puntos y una muestra rodeada
    4: () => { const r = rng(404); let s = `<rect width="400" height="600" fill="#EDF3F9"/>`;
      for (let i = 0; i < 170; i++) { const x = r() * 400, y = r() * 600; const inS = Math.hypot(x - 300, y - 150) < 62 || Math.hypot(x - 90, y - 470) < 55; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${inS ? 6 : 4.5}" fill="${inS ? '#C8553D' : '#9DB8CC'}" opacity="${inS ? .65 : .45}"/>`; }
      s += `<circle cx="300" cy="150" r="66" fill="none" stroke="#C8553D" stroke-width="3.5" stroke-dasharray="10 7" opacity=".55"/><circle cx="90" cy="470" r="59" fill="none" stroke="#C8553D" stroke-width="3.5" stroke-dasharray="10 7" opacity=".55"/>`;
      return { tint: '#EDF3F9', road: 'dots', svg: svg(s) }; },
    // 5 · Datos categóricos: barras y sectores
    5: () => { let s = `<rect width="400" height="600" fill="#F3F0FA"/>`;
      s += `<path d="M230 200H390" stroke="#8A8FB0" stroke-width="3" opacity=".5"/>` + bars(240, 200, [120, 90, 60, 34, 22], 24, 8, ['#5B6FC0', '#7E8FD8', '#9BAAE2', '#B7C2EB', '#D2D8F2'], .6);
      const pie = (cx, cy, R, parts, cols) => { let a0 = -Math.PI / 2, t = ''; parts.forEach((p, i) => { const a1 = a0 + p * Math.PI * 2; t += `<path d="M${cx} ${cy}L${f(cx + Math.cos(a0) * R)} ${f(cy + Math.sin(a0) * R)}A${R} ${R} 0 ${p > .5 ? 1 : 0} 1 ${f(cx + Math.cos(a1) * R)} ${f(cy + Math.sin(a1) * R)}Z" fill="${cols[i]}" stroke="#fff" stroke-width="3"/>`; a0 = a1; }); return t; };
      s += `<g opacity=".5">${pie(90, 450, 78, [.36, .28, .18, .1, .08], ['#2D5A7B', '#3F6FA8', '#5FA47A', '#E0A83A', '#C8553D'])}</g>`;
      return { tint: '#F3F0FA', road: 'bars', svg: svg(s) }; },
    // 6 · Intervalos y cuantiles: histograma y ojiva
    6: () => { let s = paper('#EEF6F1', '#D8EADF', 40);
      s += `<path d="M200 260H400" stroke="#4E8A6A" stroke-width="3" opacity=".5"/>` + bars(205, 260, [20, 56, 110, 150, 96, 44, 16], 26, 1, '#7FBF9A', .55);
      let d = ''; for (let i = 0; i <= 40; i++) { const t = i / 40, y = 560 - 200 / (1 + Math.exp(-(t - .5) * 10)); d += (i ? 'L' : 'M') + f(10 + t * 200) + ' ' + f(y); }
      s += `<path d="${d}" stroke="#2D5A7B" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/><path d="M10 460H110V560" stroke="#C8553D" stroke-width="3" stroke-dasharray="8 6" fill="none" opacity=".5"/>`;
      return { tint: '#EEF6F1', road: 'ruler', svg: svg(s) }; },
    // 7 · Tendencia central: balancín apoyado en la media
    7: () => { let s = `<rect width="400" height="600" fill="#FCF1E8"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-100 0H100" stroke="#8A6A50" stroke-width="7" stroke-linecap="round"/><path d="M0 4L-18 40H18Z" fill="#C8553D"/>${[[-88, 1], [-50, 2], [-14, 1], [40, 1], [96, 1]].map(([x, k]) => Array.from({ length: k }, (_, j) => `<rect x="${x - 9}" y="${-20 - j * 20}" width="18" height="18" rx="3" fill="#2D5A7B"/>`).join('')).join('')}<text y="66" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="20" fill="#C8553D">x̄</text></g>`;
      s += `<g>${bell(10, 560, 220, 140, '#E0A83A', 5, .45, 'rgba(224,168,58,.18)')}</g><path d="M120 560V420" stroke="#C8553D" stroke-width="3" stroke-dasharray="6 6" opacity=".5"/>`;
      return { tint: '#FCF1E8', road: 'ink', svg: svg(s) }; },
    // 8 · Variabilidad: una curva estrecha y otra ancha con flechas de dispersión
    8: () => { let s = `<rect width="400" height="600" fill="#EAF2F8"/>`;
      s += bell(200, 230, 200, 170, '#C8553D', 5, .45) + bell(0, 560, 400, 90, '#2D5A7B', 5, .45, 'rgba(45,90,123,.12)');
      s += `<g opacity=".5" stroke="#2D5A7B" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M110 520H290M110 520l12 -8M110 520l12 8M290 520l-12 -8M290 520l-12 8"/></g>`;
      return { tint: '#EAF2F8', road: 'spread', svg: svg(s) }; },
    // 9 · Forma y puntuaciones típicas: diagramas de caja
    9: () => { let s = paper('#F4F1EA', '#E6E0D2', 40);
      s += boxp(270, 110, 1.1, '#2D5A7B') + boxp(110, 300, .9, '#5FA47A') + boxp(260, 500, 1, '#8A6A50');
      return { tint: '#F4F1EA', road: 'grid', svg: svg(s) }; },
    // 10 · Probabilidad: dados y monedas
    10: () => { let s = `<rect width="400" height="600" fill="#F1F5EC"/>`;
      s += die(320, 100, 1.5, 14, 5, '#2D5A7B') + die(70, 260, 1.2, -18, 3, '#C8553D') + die(330, 420, 1.3, 30, 6, '#5FA47A') + die(90, 540, 1.1, 8, 2, '#2D5A7B');
      [[250, 250], [150, 120], [220, 560]].forEach(([x, y], i) => { s += `<g opacity=".45"><circle cx="${x}" cy="${y}" r="24" fill="#F5D278" stroke="#C58F07" stroke-width="3"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="19" fill="#8A6A10">${i % 2 ? 'C' : 'X'}</text></g>`; });
      return { tint: '#F1F5EC', road: 'dice', svg: svg(s) }; },
    // 11 · Bayes: un árbol de probabilidades
    11: () => { let s = `<rect width="400" height="600" fill="#F6EEF3"/>`;
      const node = (x, y, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/>`;
      s += `<g opacity=".45" stroke="#A07090" stroke-width="4" fill="none"><path d="M300 50L240 140M300 50L360 140M240 140L210 230M240 140L270 230M360 140L340 230M360 140L385 230"/><path d="M80 330L30 430M80 330L130 430M30 430L10 520M30 430L55 520M130 430L110 520M130 430L160 520"/></g>`;
      s += `<g opacity=".55">${node(300, 50, '#26323A')}${node(240, 140, '#C8553D')}${node(360, 140, '#2D5A7B')}${[210, 270, 340, 385].map((x, i) => node(x, 230, i % 2 ? '#B9C3CA' : '#E0A83A')).join('')}${node(80, 330, '#26323A')}${node(30, 430, '#C8553D')}${node(130, 430, '#2D5A7B')}${[10, 55, 110, 160].map((x, i) => node(x, 520, i % 2 ? '#B9C3CA' : '#E0A83A')).join('')}</g>`;
      return { tint: '#F6EEF3', road: 'vine', svg: svg(s) }; },
    // 12 · Asociación y causalidad: calles al estilo del mapa de Snow, con la bomba de agua
    12: () => { const r = rng(1212); let s = `<rect width="400" height="600" fill="#F5F2EA"/>`;
      s += `<g opacity=".4" stroke="#B9AE98" stroke-width="16" fill="none"><path d="M0 120L400 90M0 300L400 330M0 470L400 440M90 0L60 600M250 0L290 600"/></g>`;
      for (let i = 0; i < 46; i++) { const a = r() * Math.PI * 2, d = 20 + r() * 120; const x = 170 + Math.cos(a) * d, y = 315 + Math.sin(a) * d * .9; s += `<rect x="${f(x)}" y="${f(y)}" width="10" height="4" fill="#26323A" opacity=".5"/>`; }
      s += `<g opacity=".6"><circle cx="170" cy="315" r="9" fill="#2D5A7B"/><path d="M170 306v-16h10" stroke="#2D5A7B" stroke-width="4" fill="none"/></g>`;
      return { tint: '#F5F2EA', road: 'street', svg: svg(s) }; },
    // 13 · Correlación: nube de puntos y recta
    13: () => { const r = rng(1313); let s = paper('#EEF2FA', '#DEE5F3', 40);
      for (let i = 0; i < 60; i++) { const t = r(), x = 190 + t * 200, y = 250 - t * 200 + (r() - .5) * 70; s += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#3F6FA8" opacity=".5"/>`; }
      for (let i = 0; i < 45; i++) { const t = r(), x = 10 + t * 190, y = 380 + t * 190 + (r() - .5) * 90; s += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#C8553D" opacity=".45"/>`; }
      s += `<path d="M180 260L400 40" stroke="#26323A" stroke-width="3.5" opacity=".45"/><path d="M0 370L210 580" stroke="#26323A" stroke-width="3.5" opacity=".4"/>`;
      return { tint: '#EEF2FA', road: 'grid', svg: svg(s) }; },
    // 14 · Tablas de contingencia: una tabla 2 × 2 con frecuencias
    14: () => { let s = `<rect width="400" height="600" fill="#F2F6F0"/>`;
      const tab = (x, y, sz, vals, c) => `<g opacity=".5" transform="translate(${x} ${y})">${vals.map((v, i) => `<rect x="${(i % 2) * sz}" y="${Math.floor(i / 2) * sz}" width="${sz}" height="${sz}" fill="${i === 0 || i === 3 ? c : '#fff'}" fill-opacity="${i === 0 || i === 3 ? .35 : 1}" stroke="${c}" stroke-width="3"/><text x="${(i % 2) * sz + sz / 2}" y="${Math.floor(i / 2) * sz + sz / 2 + 8}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="${f(sz / 3.2)}" fill="${c}">${v}</text>`).join('')}</g>`;
      s += tab(240, 50, 70, [30, 20, 20, 30], '#2D5A7B') + tab(20, 400, 64, [12, 28, 25, 15], '#5FA47A');
      s += `<text x="300" y="300" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="64" fill="#C8553D" opacity=".3">χ²</text>`;
      return { tint: '#F2F6F0', road: 'grid', svg: svg(s) }; },
    // 15 · La normal: tablero de Galton
    15: () => { let s = `<rect width="400" height="600" fill="#F7EFE4"/>`;
      for (let row = 0; row < 8; row++) for (let k = 0; k <= row; k++) s += `<circle cx="${f(290 + (k - row / 2) * 24)}" cy="${40 + row * 22}" r="5" fill="#8A6A50" opacity=".5"/>`;
      const h = [4, 12, 26, 40, 46, 40, 26, 12, 4]; h.forEach((v, i) => { s += `<rect x="${190 + i * 22}" y="${f(300 - v * 2.4)}" width="18" height="${f(v * 2.4)}" rx="3" fill="#C8553D" opacity=".4"/>`; });
      s += bell(0, 590, 240, 150, '#2D5A7B', 5, .45, 'rgba(45,90,123,.15)');
      return { tint: '#F7EFE4', road: 'pegs', svg: svg(s) }; },
    // 16 · Contraste e intervalos: colas de rechazo e intervalos de confianza
    16: () => { let s = `<rect width="400" height="600" fill="#EEF0F7"/>`;
      s += bell(180, 230, 220, 170, '#2D5A7B', 5, .5);
      let L = '', R = ''; for (let i = 0; i <= 20; i++) { const t = -3 + i * .052, x = 180 + (t + 3) / 6 * 220, y = 230 - Math.exp(-t * t / 2) * 170; L += `L${f(x)} ${f(y)}`; const t2 = 1.96 + i * .052, x2 = 180 + (t2 + 3) / 6 * 220, y2 = 230 - Math.exp(-t2 * t2 / 2) * 170; R += `L${f(x2)} ${f(y2)}`; }
      s += `<path d="M180 230${L}L${f(180 + (-1.96 + 3) / 6 * 220)} 230Z" fill="#C8553D" opacity=".5"/><path d="M${f(180 + (1.96 + 3) / 6 * 220)} 230${R}L400 230Z" fill="#C8553D" opacity=".5"/>`;
      const r = rng(1616); for (let i = 0; i < 12; i++) { const y = 340 + i * 20, m = 110 + (r() - .5) * 60, miss = i === 4; s += `<path d="M${f(m - 50)} ${y}H${f(m + 50)}" stroke="${miss ? '#C8553D' : '#2D5A7B'}" stroke-width="5" stroke-linecap="round" opacity=".45"/><circle cx="${f(miss ? m + 70 : m)}" cy="${y}" r="0"/>`; }
      s += `<path d="M110 325V585" stroke="#26323A" stroke-width="2.5" stroke-dasharray="7 6" opacity=".45"/>`;
      return { tint: '#EEF0F7', road: 'ci', svg: svg(s) }; }
  };

  // ---------- Motivación y Emoción ----------
  const face = (x, y, r, mood, col, op) => { const m = { joy: `M${x - r * .45} ${y + r * .2}Q${x} ${y + r * .7} ${x + r * .45} ${y + r * .2}`, sad: `M${x - r * .4} ${y + r * .5}Q${x} ${y + r * .1} ${x + r * .4} ${y + r * .5}`, neutral: `M${x - r * .4} ${y + r * .35}H${x + r * .4}`, wow: '' }[mood];
    const mouth = mood === 'wow' ? `<ellipse cx="${x}" cy="${y + r * .4}" rx="${r * .18}" ry="${r * .25}" fill="${col}"/>` : `<path d="${m}" stroke="${col}" stroke-width="${f(r * .12)}" fill="none" stroke-linecap="round"/>`;
    const brow = mood === 'anger' ? `<path d="M${x - r * .55} ${y - r * .45}L${x - r * .15} ${y - r * .25}M${x + r * .55} ${y - r * .45}L${x + r * .15} ${y - r * .25}" stroke="${col}" stroke-width="${f(r * .1)}" stroke-linecap="round"/>` : '';
    const mm = mood === 'anger' ? `<path d="M${x - r * .4} ${y + r * .45}Q${x} ${y + r * .2} ${x + r * .4} ${y + r * .45}" stroke="${col}" stroke-width="${f(r * .12)}" fill="none" stroke-linecap="round"/>` : mouth;
    return `<g opacity="${op || .5}"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${col}" stroke-width="${f(r * .1)}"/><circle cx="${f(x - r * .35)}" cy="${f(y - r * .1)}" r="${f(r * .1)}" fill="${col}"/><circle cx="${f(x + r * .35)}" cy="${f(y - r * .1)}" r="${f(r * .1)}" fill="${col}"/>${brow}${mm}</g>`; };
  const star = (x, y, r, col, op) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + f(x + Math.cos(a) * rr) + ' ' + f(y + Math.sin(a) * rr); } return `<path d="${d}Z" fill="${col}" opacity="${op || .5}"/>`; };
  const heart = (x, y, s, col, op) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 12C-14 2 -22 -6 -16 -14C-11 -20 -3 -18 0 -12C3 -18 11 -20 16 -14C22 -6 14 2 0 12Z" fill="${col}" opacity="${op || .5}"/>`;
  const drop = (x, y, s, col, op) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -16C6 -6 11 0 11 6A11 11 0 0 1 -11 6C-11 0 -6 -6 0 -16Z" fill="${col}" opacity="${op || .5}"/>`;
  const ME = {
    // 1 · Introducción: brújula (dirección) y batería (energía)
    1: () => { let s = `<rect width="400" height="600" fill="#F6F1EA"/>`;
      s += `<g opacity=".5" transform="translate(310 120)"><circle r="56" fill="#fff" stroke="#8A6A50" stroke-width="6"/><circle r="44" fill="none" stroke="#D9C9B4" stroke-width="2"/><path d="M0 -38L10 0L0 38L-10 0Z" fill="#C8553D"/><path d="M0 0L10 0L0 38L-10 0Z" fill="#2D5A7B"/><circle r="5" fill="#26323A"/>${['N', 'E', 'S', 'O'].map((t, i) => { const a = i * Math.PI / 2 - Math.PI / 2; return `<text x="${f(Math.cos(a) * 30)}" y="${f(Math.sin(a) * 30 + 5)}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="12" fill="#8A6A50">${t}</text>`; }).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(80 470) rotate(-12)"><rect x="-40" y="-70" width="80" height="140" rx="12" fill="#fff" stroke="#5FA47A" stroke-width="6"/><rect x="-14" y="-82" width="28" height="12" rx="3" fill="#5FA47A"/>${[0, 1, 2].map(i => `<rect x="-28" y="${22 - i * 40}" width="56" height="32" rx="5" fill="#5FA47A"/>`).join('')}<path d="M-6 -46l-8 18h10l-6 16 18-24h-11l6-10z" fill="#F5D278"/></g>`;
      s += `<g opacity=".3" stroke="#C8553D" stroke-width="5" fill="none" stroke-linecap="round"><path d="M60 140q40-40 80 0"/><path d="M136 132l6 10l-11 2"/></g>`;
      return { tint: '#F6F1EA', road: 'ink', svg: svg(s) }; },
    // 2 · Determinantes: trofeo (extrínseca) y chispa interior (intrínseca)
    2: () => { let s = `<rect width="400" height="600" fill="#FBF3E1"/>`;
      s += `<g opacity=".5" transform="translate(310 130)"><path d="M-38 -50h76v26c0 30-18 50-38 50s-38-20-38-50z" fill="#F5C33B" stroke="#B88A12" stroke-width="4"/><path d="M-38 -40c-24 0-24 34 4 36M38 -40c24 0 24 34-4 36" stroke="#B88A12" stroke-width="5" fill="none"/><rect x="-8" y="26" width="16" height="22" fill="#B88A12"/><rect x="-28" y="48" width="56" height="12" rx="3" fill="#8A6A10"/>${star(0, -18, 14, '#fff', .8)}</g>`;
      s += heart(90, 460, 3.2, '#E07A6A', .45) + star(110, 440, 16, '#F5D278', .7) + star(60, 400, 10, '#F5D278', .6);
      s += dots(rng(202), 20, '#EBCB82', 2, 5, .6);
      return { tint: '#FBF3E1', road: 'ribbon', svg: svg(s) }; },
    // 3 · Historia I: balanza (equilibrio homeostático) y columna clásica
    3: () => { let s = `<rect width="400" height="600" fill="#EEF2F6"/>`;
      s += `<g opacity=".45" transform="translate(300 140)"><path d="M0 -70V60M-40 64h80" stroke="#5E6F80" stroke-width="7" stroke-linecap="round"/><path d="M-80 -50H80" stroke="#5E6F80" stroke-width="6" stroke-linecap="round"/><path d="M-80 -50l-22 40h44zM80 -50l-22 40h44z" fill="none" stroke="#5E6F80" stroke-width="3"/><path d="M-104 -10a24 10 0 0 0 48 0zM56 -10a24 10 0 0 0 48 0z" fill="#9BB3C8"/><circle cy="-74" r="8" fill="#5E6F80"/></g>`;
      s += `<g opacity=".4" transform="translate(70 420)"><rect x="-44" y="-110" width="88" height="16" fill="#D8D0C2"/><rect x="-36" y="-94" width="72" height="190" fill="#EAE3D6"/>${[-24, -8, 8, 24].map(x => `<path d="M${x} -94V96" stroke="#CFC5B4" stroke-width="5"/>`).join('')}<rect x="-48" y="96" width="96" height="18" fill="#D8D0C2"/></g>`;
      return { tint: '#EEF2F6', road: 'ink', svg: svg(s) }; },
    // 4 · Activación: un medidor de aguja y la U invertida
    4: () => { let s = `<rect width="400" height="600" fill="#F3EEF8"/>`;
      s += `<g opacity=".5" transform="translate(300 160)"><path d="M-70 0A70 70 0 0 1 70 0" fill="none" stroke="#5FA47A" stroke-width="16"/><path d="M-70 0A70 70 0 0 1 -35 -60.6" fill="none" stroke="#8DC5E0" stroke-width="16"/><path d="M35 -60.6A70 70 0 0 1 70 0" fill="none" stroke="#C8553D" stroke-width="16"/><path d="M0 0L22 -52" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><circle r="9" fill="#26323A"/></g>`;
      s += bell(0, 560, 230, 150, '#7A5BA8', 5, .45, 'rgba(122,91,168,.14)');
      return { tint: '#F3EEF8', road: 'spread', svg: svg(s) }; },
    // 5 · Teorías cognitivas: diana con flechas y escalera de metas
    5: () => { let s = `<rect width="400" height="600" fill="#EDF5F1"/>`;
      s += `<g opacity=".5" transform="translate(310 130)">${[60, 44, 28, 12].map((r, i) => `<circle r="${r}" fill="${i % 2 ? '#fff' : '#C8553D'}"/>`).join('')}<path d="M-6 -4L-90 -60M-90 -60l-4 14M-90 -60l14 -2" stroke="#26323A" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
      s += `<g opacity=".45" stroke="#5FA47A" stroke-width="6" stroke-linecap="round"><path d="M30 580L110 380M90 590L170 390"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${38 + i * 16} ${560 - i * 40}H${98 + i * 16}"/>`).join('')}</g>` + star(160, 360, 16, '#F5C33B', .7);
      return { tint: '#EDF5F1', road: 'grid', svg: svg(s) }; },
    // 6 · Maslow y autorrealización: montaña con bandera
    6: () => { let s = `<rect width="400" height="600" fill="#EAF1F8"/>`;
      s += `<path d="M120 300L250 70L400 300Z" fill="#9BB6CC" opacity=".5"/><path d="M250 70L222 120L240 112L256 128L272 112L282 122Z" fill="#fff" opacity=".8"/><path d="M250 70V30" stroke="#26323A" stroke-width="3" opacity=".5"/><path d="M250 30h30l-8 8l8 8h-30z" fill="#C8553D" opacity=".6"/>`;
      s += `<path d="M0 600L90 420L190 600Z" fill="#B7CDB0" opacity=".5"/>`;
      s += `<g opacity=".35" fill="none" stroke="#2D5A7B" stroke-width="4"><path d="M10 330q30-20 60 0t60 0"/><path d="M10 350q30-20 60 0t60 0"/></g>`;
      return { tint: '#EAF1F8', road: 'trail', svg: svg(s) }; },
    // 7 · Hambre: plato, cubiertos y manzana
    7: () => { let s = `<rect width="400" height="600" fill="#FBF1E6"/>`;
      s += `<g opacity=".5" transform="translate(300 140)"><circle r="62" fill="#fff" stroke="#D9B79C" stroke-width="5"/><circle r="40" fill="none" stroke="#EAD7C3" stroke-width="3"/><path d="M-92 -50V40M-100 -50v24a8 8 0 0 0 16 0v-24" stroke="#8A6A50" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M92 -50c12 10 12 40 0 44V40" stroke="#8A6A50" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
      s += `<g opacity=".5" transform="translate(80 470)"><path d="M0 -30C-30 -46 -54 -20 -46 14C-40 40 -18 56 0 46C18 56 40 40 46 14C54 -20 30 -46 0 -30Z" fill="#D9534F"/><path d="M0 -30C2 -44 8 -52 16 -56" stroke="#6B4B2A" stroke-width="5" fill="none"/><path d="M6 -46C18 -60 34 -56 38 -48C26 -40 14 -40 6 -46Z" fill="#7FB84E"/></g>`;
      return { tint: '#FBF1E6', road: 'crumbs', svg: svg(s) }; },
    // 8 · Sed: gotas y vaso de agua
    8: () => { let s = `<rect width="400" height="600" fill="#E8F3FA"/>`;
      s += `<g opacity=".5" transform="translate(310 140)"><path d="M-40 -60h80l-10 120h-60z" fill="#fff" stroke="#6FA8D0" stroke-width="5"/><path d="M-35 -10h70l-6 66h-58z" fill="#8DC5E0"/></g>`;
      const r = rng(808); for (let i = 0; i < 9; i++) s += drop(f(30 + r() * 340), f(260 + r() * 320), 1 + r() * 1.4, '#6FA8D0', .45);
      return { tint: '#E8F3FA', road: 'water', svg: svg(s) }; },
    // 9 · Sueño: luna y estrellas
    9: () => { const r = rng(909); let s = `<rect width="400" height="600" fill="#E6E8F5"/>`;
      s += `<g opacity=".55"><circle cx="310" cy="110" r="50" fill="#F5D278"/><circle cx="332" cy="96" r="44" fill="#E6E8F5"/></g>`;
      for (let i = 0; i < 18; i++) s += star(f(20 + r() * 360), f(30 + r() * 540), 4 + r() * 7, '#9AA5D8', .55);
      s += `<g opacity=".45" font-family="Nunito,system-ui,sans-serif" font-weight="800" fill="#6A75B8"><text x="70" y="430" font-size="38">z</text><text x="100" y="395" font-size="28">z</text><text x="122" y="368" font-size="20">z</text></g>`;
      return { tint: '#E6E8F5', road: 'night', svg: svg(s) }; },
    // 10 · Motivos sociales: logro (medalla), afiliación (corazones), poder (corona)
    10: () => { let s = `<rect width="400" height="600" fill="#F5EFF5"/>`;
      s += `<g opacity=".5" transform="translate(310 110)"><path d="M-20 -50L0 -10L20 -50" stroke="#C8553D" stroke-width="10" fill="none"/><circle cy="14" r="30" fill="#F5C33B" stroke="#B88A12" stroke-width="4"/>${star(0, 14, 14, '#fff', .8)}</g>`;
      s += `<g opacity=".5" transform="translate(80 300)"><path d="M-40 20L-46 -24L-22 0L0 -34L22 0L46 -24L40 20Z" fill="#E0A83A" stroke="#B88A12" stroke-width="3"/><rect x="-40" y="20" width="80" height="12" fill="#B88A12"/></g>`;
      s += heart(300, 480, 2.4, '#E07A6A', .45) + heart(340, 520, 1.6, '#E07A6A', .4);
      s += `<g opacity=".4">${[0, 1, 2].map(i => `<circle cx="${80 + i * 34}" cy="520" r="14" fill="#7A5BA8"/><path d="M${66 + i * 34} 560a14 18 0 0 1 28 0z" fill="#7A5BA8"/>`).join('')}</g>`;
      return { tint: '#F5EFF5', road: 'dots', svg: svg(s) }; },
    // 11 · La emoción: caras y una pluma de escritor (historia)
    11: () => { let s = `<rect width="400" height="600" fill="#FBF0EC"/>`;
      s += face(310, 110, 40, 'joy', '#C8553D') + face(90, 300, 34, 'sad', '#2D5A7B') + face(320, 470, 36, 'wow', '#7A5BA8');
      s += `<g opacity=".4" transform="translate(110 500) rotate(-35)"><path d="M0 -80C30 -60 30 0 0 60C-30 0 -30 -60 0 -80Z" fill="#E0A83A"/><path d="M0 -70V80" stroke="#8A6A10" stroke-width="3"/></g>`;
      return { tint: '#FBF0EC', road: 'ink', svg: svg(s) }; },
    // 12 · Debates: pétalos de emociones y ejes valencia-activación
    12: () => { let s = `<rect width="400" height="600" fill="#F1F4EC"/>`;
      const cols = ['#F2C14E', '#8DC56C', '#3E9B5F', '#4FA7C9', '#4F72B8', '#8E6BB8', '#D9534F', '#EE9A4D'];
      s += `<g opacity=".45" transform="translate(300 140)">${cols.map((c, i) => `<path d="M0 0C-16 -30 -10 -60 0 -72C10 -60 16 -30 0 0Z" fill="${c}" transform="rotate(${i * 45})"/>`).join('')}<circle r="8" fill="#fff"/></g>`;
      s += `<g opacity=".45" stroke="#26323A" stroke-width="3"><path d="M20 450H200M110 360V540"/></g><circle cx="110" cy="450" r="80" fill="none" stroke="#5FA47A" stroke-width="3" opacity=".45"/>` + [[160, 400, '#5FA47A'], [60, 400, '#C8553D'], [60, 500, '#4F72B8'], [160, 500, '#8DC56C']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}" opacity=".55"/>`).join('');
      return { tint: '#F1F4EC', road: 'ribbon', svg: svg(s) }; },
    // 13 · Funciones y clasificación: caras de miedo, ira, alegría, tristeza
    13: () => { let s = `<rect width="400" height="600" fill="#F4F0F8"/>`;
      s += face(300, 100, 36, 'anger', '#C8553D') + face(90, 230, 32, 'wow', '#3E9B5F') + face(320, 360, 34, 'joy', '#E0A83A') + face(80, 500, 34, 'sad', '#4F72B8');
      s += heart(200, 560, 1.8, '#E07A6A', .35);
      return { tint: '#F4F0F8', road: 'ribbon', svg: svg(s) }; },
    // 14 · Neurociencia afectiva: cerebro y la «almendra» de la amígdala
    14: () => { let s = `<rect width="400" height="600" fill="#F6EDEB"/>`;
      s += `<g opacity=".45" transform="translate(280 150)"><path d="M-100 20C-110 -40 -60 -90 0 -90C60 -90 110 -50 100 10C96 50 60 70 30 64C20 90 -20 90 -30 70C-70 76 -96 56 -100 20Z" fill="#F4C7BD" stroke="#C97C6E" stroke-width="4"/>${[[-60, -40], [-20, -60], [30, -50], [60, -10], [-40, 10], [10, 0]].map(([x, y]) => `<path d="M${x} ${y}q12 -14 26 0t26 0" stroke="#C97C6E" stroke-width="3" fill="none"/>`).join('')}<ellipse cx="-6" cy="40" rx="14" ry="10" fill="#D9534F"/></g>`;
      s += `<g opacity=".4" transform="translate(90 470) rotate(-20)"><path d="M0 -40C26 -40 40 -10 30 16C22 36 -6 44 -24 28C-40 12 -30 -40 0 -40z" fill="#E7B98A" stroke="#B9875A" stroke-width="3"/></g>`;
      return { tint: '#F6EDEB', road: 'tract', svg: svg(s) }; },
    // 15 · Educación y trabajo: birrete, libros y maletín
    15: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".5" transform="translate(300 120)"><path d="M-70 0L0 -30L70 0L0 30Z" fill="#2D5A7B"/><path d="M-40 14V44C-20 60 20 60 40 44V14" fill="#3F6FA8"/><path d="M60 4V40" stroke="#E0A83A" stroke-width="4"/><circle cx="60" cy="44" r="6" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45">${[['#C8553D', 0], ['#5FA47A', 1], ['#E0A83A', 2]].map(([c, i]) => `<rect x="${40 + i * 6}" y="${400 - i * 26}" width="120" height="24" rx="3" fill="${c}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(300 500)"><rect x="-56" y="-30" width="112" height="72" rx="10" fill="#8A6A50"/><path d="M-20 -30v-14h40v14" stroke="#8A6A50" stroke-width="6" fill="none"/><rect x="-56" y="-2" width="112" height="6" fill="#6E5440"/></g>`;
      return { tint: '#EEF3F8', road: 'grid', svg: svg(s) }; },
    // 16 · Emociones y salud: corazón con electrocardiograma y hoja
    16: () => { let s = `<rect width="400" height="600" fill="#F3F7EE"/>`;
      s += heart(300, 120, 4.4, '#D9534F', .45) + `<path d="M180 140H250l12-28l14 56l14-40l10 12H400" stroke="#C8553D" stroke-width="4" fill="none" opacity=".55"/>`;
      s += `<g opacity=".45" transform="translate(90 470) rotate(-30)"><path d="M0 -70C40 -40 40 30 0 70C-40 30 -40 -40 0 -70Z" fill="#7FB84E"/><path d="M0 -60V70" stroke="#4E7E2E" stroke-width="3"/></g>`;
      return { tint: '#F3F7EE', road: 'ecg', svg: svg(s) }; }
  };

  // ---------- Atención y Percepción ----------
  const eyeShape = (x, y, s, iris, op) => `<g opacity="${op || .5}" transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0Q0 -44 60 0Q0 44 -60 0Z" fill="#fff" stroke="#26323A" stroke-width="4"/><circle r="22" fill="${iris}"/><circle r="10" fill="#26323A"/><circle cx="-6" cy="-6" r="4" fill="#fff"/></g>`;
  const sine = (x0, y0, w, amp, k, col, sw, op) => { let d = ''; for (let i = 0; i <= 80; i++) { const x = x0 + w * i / 80; d += (i ? 'L' : 'M') + f(x) + ' ' + f(y0 + Math.sin(i / 80 * Math.PI * 2 * k) * amp); } return `<path d="${d}" stroke="${col}" stroke-width="${sw}" fill="none" opacity="${op || .5}" stroke-linecap="round"/>`; };
  const AP = {
    // 1 · El proceso perceptivo: ojo, cerebro y el ciclo que los une
    1: () => { let s = `<rect width="400" height="600" fill="#F3F0F8"/>` + eyeShape(300, 120, 1.1, '#5B8FC7');
      s += `<g opacity=".4" transform="translate(90 460)"><path d="M-70 10C-76 -40 -34 -72 8 -70C52 -70 80 -40 72 0C68 30 40 44 18 40C10 60 -18 62 -26 46C-54 50 -68 34 -70 10z" fill="#F4C7BD" stroke="#C97C6E" stroke-width="4"/><path d="M-40 -30q10-12 22 0t22 0M-10 0q10-12 22 0t22 0" stroke="#C97C6E" stroke-width="3" fill="none"/></g>`;
      s += `<g opacity=".35" fill="none" stroke="#7A5BA8" stroke-width="5" stroke-linecap="round"><path d="M250 200C200 300 160 340 140 390"/><path d="M130 380l10 12l6 -14"/></g>`;
      return { tint: '#F3F0F8', road: 'ink', svg: svg(s) }; },
    // 2 · Psicofísica: función psicométrica y un mando de intensidad
    2: () => { let s = paper('#F4F7EF', '#E1EAD6', 40);
      let d = ''; for (let i = 0; i <= 60; i++) { const x = 180 + i * 3.6, y = 230 - 160 / (1 + Math.exp(-(i - 30) / 5)); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); }
      s += `<path d="${d}" stroke="#2D5A7B" stroke-width="5" fill="none" opacity=".5"/><path d="M180 150H400" stroke="#C8553D" stroke-width="2" stroke-dasharray="6 6" opacity=".5"/>`;
      s += `<g opacity=".5" transform="translate(90 470)"><circle r="46" fill="#fff" stroke="#5E6F80" stroke-width="5"/><path d="M0 0L28 -30" stroke="#C8553D" stroke-width="6" stroke-linecap="round"/>${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = Math.PI * (0.8 + i * 0.233); return `<path d="M${f(Math.cos(a) * 54)} ${f(Math.sin(a) * 54)}L${f(Math.cos(a) * 62)} ${f(Math.sin(a) * 62)}" stroke="#5E6F80" stroke-width="3"/>`; }).join('')}</g>`;
      return { tint: '#F4F7EF', road: 'ruler', svg: svg(s) }; },
    // 3 · Detección de señales: dos campanas y una pantalla de radar
    3: () => { let s = `<rect width="400" height="600" fill="#EDF2F7"/>`;
      s += bell(150, 230, 180, 150, '#2D5A7B', 4, .5) + bell(210, 230, 180, 150, '#C8553D', 4, .5) + `<path d="M285 70V235" stroke="#26323A" stroke-width="3" stroke-dasharray="7 6" opacity=".45"/>`;
      s += `<g opacity=".45" transform="translate(90 470)"><circle r="62" fill="#1E4A3A"/><circle r="42" fill="none" stroke="#7FD3A6" stroke-width="2"/><circle r="22" fill="none" stroke="#7FD3A6" stroke-width="2"/><path d="M0 0L52 -34" stroke="#7FD3A6" stroke-width="3"/><circle cx="24" cy="-28" r="5" fill="#E9FFB0"/></g>`;
      return { tint: '#EDF2F7', road: 'grid', svg: svg(s) }; },
    // 4 · Gestalt: puntos agrupados y el triángulo de Kanizsa
    4: () => { let s = `<rect width="400" height="600" fill="#F8F3EA"/>`;
      for (let g = 0; g < 2; g++) for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) s += `<circle cx="${230 + g * 90 + i * 22}" cy="${70 + j * 26}" r="7" fill="#2D5A7B" opacity=".45"/>`;
      const pac = (x, y, a0) => { const a1 = a0 + 300, r = 30, p = (a) => [f(x + Math.cos(a * Math.PI / 180) * r), f(y + Math.sin(a * Math.PI / 180) * r)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x} ${y}L${x0} ${y0}A${r} ${r} 0 1 1 ${x1} ${y1}Z" fill="#26323A" opacity=".5"/>`; };
      s += pac(100, 390, 120) + pac(40, 500, 0 - 60) + pac(160, 500, 180);
      return { tint: '#F8F3EA', road: 'dots', svg: svg(s) }; },
    // 5 · El sistema visual: un gran ojo y rayos de luz
    5: () => { let s = `<rect width="400" height="600" fill="#EAF2F8"/>` + eyeShape(290, 140, 1.5, '#4F8FBF', .55);
      s += `<g opacity=".35" stroke="#F5C33B" stroke-width="4">${[0, 1, 2, 3].map(i => `<path d="M0 ${380 + i * 30}L180 ${420 + i * 10}"/>`).join('')}</g><circle cx="190" cy="440" r="10" fill="#F5C33B" opacity=".5"/>`;
      return { tint: '#EAF2F8', road: 'beam', svg: svg(s) }; },
    // 6 · Color: círculos aditivos RGB y un prisma
    6: () => { let s = `<rect width="400" height="600" fill="#F6F3F8"/>`;
      s += `<g opacity=".45" style="mix-blend-mode:multiply"><circle cx="290" cy="100" r="58" fill="#E85B5B"/><circle cx="330" cy="165" r="58" fill="#5BBF6A"/><circle cx="250" cy="165" r="58" fill="#5B7FE0"/></g>`;
      s += `<g opacity=".5"><path d="M60 520L120 420L180 520Z" fill="#fff" stroke="#8A949B" stroke-width="4"/><path d="M0 470L95 470" stroke="#fff" stroke-width="6"/>${['#E85B5B', '#F5A35B', '#F5D95B', '#5BBF6A', '#5B7FE0', '#9A5BE0'].map((c, i) => `<path d="M150 ${470 + i * 4}L400 ${430 + i * 22}" stroke="${c}" stroke-width="7"/>`).join('')}</g>`;
      return { tint: '#F6F3F8', road: 'prism', svg: svg(s) }; },
    // 7 · Audición I: ondas y espiral de la cóclea
    7: () => { let s = `<rect width="400" height="600" fill="#EFF5F2"/>`;
      s += sine(180, 90, 220, 28, 2, '#2D5A7B', 5) + sine(180, 170, 220, 14, 5, '#C8553D', 4);
      let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 5, r = 60 - i * .45; d += (i ? 'L' : 'M') + f(100 + Math.cos(a) * r) + ' ' + f(460 + Math.sin(a) * r); }
      s += `<path d="${d}" stroke="#9A6EB8" stroke-width="10" fill="none" opacity=".45" stroke-linecap="round"/>`;
      return { tint: '#EFF5F2', road: 'wave', svg: svg(s) }; },
    // 8 · Audición II: cabeza con auriculares y fuentes alrededor
    8: () => { let s = `<rect width="400" height="600" fill="#F2F1F8"/>`;
      s += `<g opacity=".5" transform="translate(290 140)"><circle r="46" fill="#F2D7C9" stroke="#26323A" stroke-width="3"/><path d="M-52 0A52 52 0 0 1 52 0" stroke="#26323A" stroke-width="7" fill="none"/><rect x="-62" y="-6" width="16" height="30" rx="6" fill="#7A5BA8"/><rect x="46" y="-6" width="16" height="30" rx="6" fill="#7A5BA8"/></g>`;
      for (const [x, y] of [[80, 380], [160, 520], [40, 520]]) s += `<circle cx="${x}" cy="${y}" r="10" fill="#C8553D" opacity=".5"/>` + [16, 26, 36].map(r => `<path d="M${x + r} ${y - r * .6}A${r} ${r} 0 0 1 ${x + r} ${y + r * .6}" stroke="#C8553D" stroke-width="3" fill="none" opacity=".4"/>`).join('');
      return { tint: '#F2F1F8', road: 'wave', svg: svg(s) }; },
    // 9 · Tacto y dolor: mano y huella dactilar
    9: () => { let s = `<rect width="400" height="600" fill="#FBF0EA"/>`;
      s += `<g opacity=".45" transform="translate(300 140)"><path d="M-40 70V-10C-40 -22 -24 -22 -24 -10V-50C-24 -62 -8 -62 -8 -50V-62C-8 -74 8 -74 8 -62V-50C8 -60 24 -60 24 -48V-20C26 -30 42 -28 40 -14L34 30C30 60 10 76 -10 76C-30 76 -40 74 -40 70Z" fill="#F2C6B0" stroke="#B9875A" stroke-width="4"/></g>`;
      s += `<g opacity=".4" fill="none" stroke="#8A6A50" stroke-width="3">${[10, 20, 30, 40, 50].map(r => `<ellipse cx="100" cy="470" rx="${r * .8}" ry="${r}"/>`).join('')}</g>`;
      return { tint: '#FBF0EA', road: 'ribbon', svg: svg(s) }; },
    // 10 · Olfato y gusto: flor, limón y gotas de aroma
    10: () => { let s = `<rect width="400" height="600" fill="#F4F8EC"/>`;
      s += `<g opacity=".5" transform="translate(300 130)">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse rx="16" ry="34" cy="-30" fill="#E7A0B8" transform="rotate(${i * 60})"/>`).join('')}<circle r="16" fill="#F5C33B"/></g><path d="M300 170V260" stroke="#7FB84E" stroke-width="6" opacity=".45"/>`;
      s += `<g opacity=".5" transform="translate(90 480) rotate(-20)"><ellipse rx="56" ry="40" fill="#F5D95B" stroke="#C9A81E" stroke-width="4"/><circle r="26" fill="#FBEFA0"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 0L${f(Math.cos(i * Math.PI / 3) * 26)} ${f(Math.sin(i * Math.PI / 3) * 26)}" stroke="#E8CF5A" stroke-width="2"/>`).join('')}</g>`;
      s += `<g opacity=".35" fill="none" stroke="#9A6EB8" stroke-width="3">${[0, 1, 2].map(i => `<path d="M${230 + i * 20} 300q-12-16 0-32t0-32"/>`).join('')}</g>`;
      return { tint: '#F4F8EC', road: 'crumbs', svg: svg(s) }; },
    // 11 · La atención: un foco que ilumina una zona
    11: () => { let s = `<rect width="400" height="600" fill="#E9EAF2"/>`;
      s += `<path d="M330 40L180 300L330 300Z" fill="#FFF3B0" opacity=".55"/><ellipse cx="255" cy="300" rx="78" ry="18" fill="#FFE57A" opacity=".55"/>`;
      s += `<g opacity=".55" transform="translate(330 40) rotate(30)"><rect x="-18" y="-40" width="36" height="50" rx="6" fill="#5E6F80"/><path d="M-26 10h52l-8 18h-36z" fill="#8A949B"/></g>`;
      for (const [x, y] of [[60, 420], [130, 500], [40, 560], [170, 440]]) s += `<circle cx="${x}" cy="${y}" r="10" fill="#9AA5C0" opacity=".45"/>`;
      return { tint: '#E9EAF2', road: 'beam', svg: svg(s) }; },
    // 12 · Filtros: un embudo que deja pasar unas bolas y no otras
    12: () => { let s = `<rect width="400" height="600" fill="#F1F6F4"/>`;
      s += `<g opacity=".5"><path d="M210 60H390L320 170V230H280V170Z" fill="#fff" stroke="#5E6F80" stroke-width="5"/>${[[230, 40, '#C8553D'], [270, 30, '#2D5A7B'], [310, 45, '#5FA47A'], [350, 32, '#E0A83A']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="12" fill="${c}"/>`).join('')}<circle cx="300" cy="260" r="12" fill="#C8553D"/></g>`;
      s += `<g opacity=".45"><path d="M40 420h140M40 450h100M40 480h140" stroke="#5E6F80" stroke-width="5" stroke-linecap="round"/><path d="M40 450h100" stroke="#C8553D" stroke-width="5" stroke-dasharray="6 8"/></g>`;
      return { tint: '#F1F6F4', road: 'grid', svg: svg(s) }; },
    // 13 · Redes y paradigmas: punto de fijación, cajas de Posner y palabras Stroop
    13: () => { let s = `<rect width="400" height="600" fill="#F5F2EC"/>`;
      s += `<g opacity=".5"><rect x="200" y="80" width="60" height="60" fill="none" stroke="#26323A" stroke-width="4"/><rect x="320" y="80" width="60" height="60" fill="none" stroke="#E0A83A" stroke-width="7"/><path d="M290 100v20M280 110h20" stroke="#26323A" stroke-width="4"/><text x="350" y="122" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="34" fill="#C8553D">✱</text></g>`;
      s += `<g opacity=".5" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="30"><text x="40" y="430" fill="#3E9B5F">ROJO</text><text x="60" y="480" fill="#D9534F">AZUL</text><text x="30" y="530" fill="#4F72B8">VERDE</text></g>`;
      return { tint: '#F5F2EC', road: 'dots', svg: svg(s) }; },
    // 14 · Búsqueda visual: un campo de figuras con un objetivo diferente
    14: () => { const r = rng(1414); let s = `<rect width="400" height="600" fill="#EEF2F8"/>`;
      for (let i = 0; i < 40; i++) { const x = f(20 + r() * 360), y = f(20 + r() * 560), t = i === 7; s += t ? `<circle cx="${x}" cy="${y}" r="12" fill="#C8553D" opacity=".7"/>` : (i % 2 ? `<circle cx="${x}" cy="${y}" r="10" fill="#4F72B8" opacity=".35"/>` : `<rect x="${x}" y="${y}" width="18" height="18" fill="none" stroke="#C8553D" stroke-width="3" opacity=".35"/>`); }
      return { tint: '#EEF2F8', road: 'dots', svg: svg(s) }; },
    // 15 · Ilusiones: Müller-Lyer y un tablero de grises
    15: () => { let s = `<rect width="400" height="600" fill="#F7F3EE"/>`;
      s += `<g opacity=".5" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round"><path d="M220 80H360M220 80l20 -16M220 80l20 16M360 80l-20 -16M360 80l-20 16"/><path d="M220 160H360M220 160l-20 -16M220 160l-20 16M360 160l20 -16M360 160l20 16"/></g>`;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += `<rect x="${30 + i * 36}" y="${400 + j * 36}" width="36" height="36" fill="${(i + j) % 2 ? '#9AA0A6' : '#D7DADD'}" opacity=".6"/>`;
      s += `<circle cx="130" cy="430" r="40" fill="#26323A" opacity=".12"/>`;
      return { tint: '#F7F3EE', road: 'ribbon', svg: svg(s) }; },
    // 16 · Trastornos de la atención: un reloj dibujado solo por la derecha
    16: () => { let s = `<rect width="400" height="600" fill="#F2F6F0"/>`;
      s += `<g opacity=".5" transform="translate(300 130)"><path d="M0 -62A62 62 0 0 1 0 62" stroke="#26323A" stroke-width="5" fill="none"/>${[12, 1, 2, 3, 4, 5, 6].map((n, i) => { const a = -Math.PI / 2 + i * Math.PI / 6; return `<text x="${f(Math.cos(a) * 44 - 5)}" y="${f(Math.sin(a) * 44 + 5)}" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="14" fill="#26323A">${n}</text>`; }).join('')}</g>`;
      for (let i = 0; i < 6; i++) s += `<circle cx="${50 + i * 26}" cy="${470 + Math.sin(i * 1.3) * 40}" r="11" fill="${['#C8553D', '#E0A83A', '#5FA47A', '#4F72B8', '#7A5BA8', '#C8553D'][i]}" opacity=".45"/>`;
      return { tint: '#F2F6F0', road: 'ink', svg: svg(s) }; }
  };

  // ---------- caminos (se dibujan uniendo los nodos de cada unidad) ----------

  // ---------- Interacción Social ----------
  const pers = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><circle cy="-34" r="14" fill="${col}"/><path d="M-20 18V-6A20 20 0 0 1 20 -6V18Z" fill="${col}"/></g>`;
  const crowd = (r, n, x0, y0, w, h, cols, s0, op) => Array.from({ length: n }, () => pers(f(x0 + r() * w), f(y0 + r() * h), f(s0 * (.8 + r() * .4)), cols[Math.floor(r() * cols.length)], op)).join('');
  const bubble = (x, y, w, h, col, op, tail) => `<g opacity="${op || .5}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2.6}" fill="${col}"/><path d="M${x + (tail === 'r' ? w - 30 : 24)} ${y + h - 2}l${tail === 'r' ? 14 : -8} 22l${tail === 'r' ? -2 : 18} -22z" fill="${col}"/></g>`;
  const sheep = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .55}"><g fill="${col}">${[[-22, 0], [-8, -10], [8, -10], [22, 0], [8, 8], [-8, 8], [0, -2]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="13"/>`).join('')}</g><ellipse cx="34" cy="-8" rx="10" ry="8" fill="#3B3B3B"/><path d="M-16 18v14M-4 18v14M10 18v14M22 18v14" stroke="#3B3B3B" stroke-width="4" stroke-linecap="round"/></g>`;
  const IS = {
    // 1 · ¿Qué es un grupo?: un corro unido frente a un agregado
    1: () => { const r = rng(101); let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; s += pers(f(290 + Math.cos(a) * 62), f(150 + Math.sin(a) * 46), .9, ['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D'][i % 4], .5); }
      s += `<circle cx="290" cy="140" r="96" fill="none" stroke="#2D5A7B" stroke-width="4" stroke-dasharray="8 8" opacity=".35"/>`;
      s += `<path d="M40 560V420h120" stroke="#8A949B" stroke-width="6" fill="none" opacity=".35"/><rect x="40" y="400" width="120" height="22" rx="4" fill="#8A949B" opacity=".3"/>` + crowd(r, 4, 60, 470, 140, 60, ['#9AA5AE'], .8, .35);
      return { tint: '#EEF3F8', road: 'dots', svg: svg(s) }; },
    // 2 · Nacer, crecer y terminar: un brote que crece y las fases en fila
    2: () => { let s = `<rect width="400" height="600" fill="#F2F7EE"/>`;
      s += `<g opacity=".45"><path d="M80 560V470" stroke="#6E9C4A" stroke-width="6"/><path d="M80 500C60 480 46 486 40 470C60 466 74 472 80 500ZM80 486C100 462 118 468 126 452C104 446 88 458 80 486Z" fill="#7FB84E"/></g>`;
      ['#2D5A7B', '#C8553D', '#E0A83A', '#5FA47A', '#8A949B'].forEach((c, i) => { s += `<rect x="${210 + i * 34}" y="${200 - i * 26}" width="26" height="${60 + i * 26}" rx="6" fill="${c}" opacity=".45"/>`; });
      return { tint: '#F2F7EE', road: 'vine', svg: svg(s) }; },
    // 3 · Estatus y roles: podio y figuras de distinta altura
    3: () => { let s = `<rect width="400" height="600" fill="#F6F2EA"/>`;
      s += `<g opacity=".4"><rect x="230" y="160" width="60" height="90" fill="#E0A83A"/><rect x="170" y="190" width="60" height="60" fill="#B0BCC6"/><rect x="290" y="210" width="60" height="40" fill="#C99A6B"/></g>`;
      s += pers(260, 120, 1, '#2D5A7B', .5) + pers(200, 150, 1, '#5FA47A', .5) + pers(320, 170, 1, '#C8553D', .5);
      s += `<g opacity=".4" transform="translate(80 480)"><path d="M-20 40h40l-6 -14h-28zM-12 26l-4 -40h32l-4 40z" fill="#2D5A7B"/><circle cy="-24" r="12" fill="#2D5A7B"/><path d="M-10 -38l10 -14l10 14z" fill="#E0A83A"/></g>`;
      return { tint: '#F6F2EA', road: 'street', svg: svg(s) }; },
    // 4 · Normas y cohesión: la oveja negra del rebaño
    4: () => { let s = `<rect width="400" height="600" fill="#EEF5EC"/><path d="M0 330Q200 300 400 340V600H0Z" fill="#DCEBD3"/>`;
      [[220, 150], [300, 130], [260, 200], [340, 200], [190, 230]].forEach(([x, y]) => { s += sheep(x, y, .9, '#FFFFFF', .85); });
      s += sheep(90, 480, 1, '#3B3B3B', .55);
      return { tint: '#EEF5EC', road: 'trail', svg: svg(s) }; },
    // 5 · Comunicar: bocadillos que van y vienen
    5: () => { let s = `<rect width="400" height="600" fill="#F3F0F8"/>`;
      s += bubble(190, 90, 170, 60, '#7A5BA8', .35, 'r') + bubble(230, 190, 140, 50, '#5FA47A', .35, 'l') + bubble(30, 430, 150, 56, '#E0A83A', .35, 'l');
      s += `<g opacity=".5" fill="#fff">${[0, 1, 2].map(i => `<circle cx="${240 + i * 30}" cy="120" r="6"/>`).join('')}</g>`;
      return { tint: '#F3F0F8', road: 'talk', svg: svg(s) }; },
    // 6 · Persuadir: megáfono y dos caminos (central y periférico)
    6: () => { let s = `<rect width="400" height="600" fill="#F7F1EC"/>`;
      s += `<g opacity=".45" transform="translate(260 150) rotate(-15)"><path d="M-60 -16h30l60 -34v100l-60 -34h-30z" fill="#C8553D"/><rect x="-74" y="-16" width="16" height="32" rx="4" fill="#26323A"/><path d="M48 -30q22 30 0 60M64 -46q34 46 0 92" stroke="#C8553D" stroke-width="5" fill="none"/></g>`;
      s += `<g opacity=".35" fill="none" stroke-width="10" stroke-linecap="round"><path d="M40 560C60 500 80 470 130 440" stroke="#5FA47A"/><path d="M40 560C30 520 30 470 50 420" stroke="#E0A83A" stroke-dasharray="4 14"/></g>`;
      return { tint: '#F7F1EC', road: 'ribbon', svg: svg(s) }; },
    // 7 · Agresión, violencia y riesgo: señal de alerta y escudo de protección
    7: () => { let s = `<rect width="400" height="600" fill="#F8EFEC"/>`;
      s += `<g opacity=".45" transform="translate(290 150)"><path d="M0 -70L70 50H-70Z" fill="#E0A83A" stroke="#26323A" stroke-width="5" stroke-linejoin="round"/><path d="M0 -24V12" stroke="#26323A" stroke-width="10" stroke-linecap="round"/><circle cy="32" r="6" fill="#26323A"/></g>`;
      s += `<g opacity=".4" transform="translate(90 480)"><path d="M0 -60L50 -42V0C50 34 24 54 0 64C-24 54 -50 34 -50 0V-42Z" fill="#5FA47A"/><path d="M-20 0l14 14l26 -30" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#F8EFEC', road: 'street', svg: svg(s) }; },
    // 8 · Explicar la delincuencia: dos trayectorias que se separan
    8: () => { let s = `<rect width="400" height="600" fill="#EFF1F6"/>`;
      let d = ''; for (let i = 0; i <= 50; i++) { const x = 170 + i * 4.4, y = 250 - 150 * Math.exp(-(((i - 20) / 7) ** 2)); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); }
      s += `<path d="${d}" stroke="#C8553D" stroke-width="6" fill="none" opacity=".45"/><path d="M170 200C230 190 300 200 390 215" stroke="#2D5A7B" stroke-width="6" fill="none" opacity=".45"/>`;
      s += `<g opacity=".4" transform="translate(90 470)"><ellipse cy="40" rx="44" ry="26" fill="#C8553D"/><ellipse cy="0" rx="30" ry="46" fill="#E37F70"/><circle cy="-52" r="24" fill="#F4C7BD"/><circle cx="-8" cy="-56" r="3.5" fill="#26323A"/><circle cx="8" cy="-56" r="3.5" fill="#26323A"/></g>`;
      return { tint: '#EFF1F6', road: 'ink', svg: svg(s) }; },
    // 9 · El conflicto y su gestión: dos flechas que chocan y un rayo
    9: () => { let s = `<rect width="400" height="600" fill="#F7F0EE"/>`;
      s += `<g opacity=".45"><path d="M170 160h70l-10 -20l40 30l-40 30l10 -20h-70z" fill="#2D5A7B"/><path d="M380 160h-60l10 -20l-40 30l40 30l-10 -20h60z" fill="#C8553D" transform="translate(0 60)"/></g>`;
      s += `<path d="M290 70l-24 50h22l-18 46l46 -62h-24l20 -34z" fill="#E0A83A" opacity=".5"/>`;
      s += `<g opacity=".35" transform="translate(90 480)"><rect x="-50" y="-50" width="100" height="100" rx="8" fill="#fff" stroke="#26323A" stroke-width="4"/><path d="M-50 0H50M0 -50V50" stroke="#26323A" stroke-width="3"/><circle cx="-25" cy="-25" r="9" fill="#C8553D"/><circle cx="25" cy="-25" r="9" fill="#5FA47A"/><circle cx="0" cy="0" r="9" fill="#E0A83A"/><circle cx="-25" cy="25" r="9" fill="#8A949B"/><circle cx="25" cy="25" r="9" fill="#2D5A7B"/></g>`;
      return { tint: '#F7F0EE', road: 'grid', svg: svg(s) }; },
    // 10 · Negociar: un puente entre dos orillas y una tarta que crece
    10: () => { let s = `<rect width="400" height="600" fill="#EDF4F6"/>`;
      s += `<g opacity=".45"><path d="M160 230Q275 120 390 230" stroke="#2D5A7B" stroke-width="10" fill="none"/><path d="M150 230H400" stroke="#2D5A7B" stroke-width="8"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${190 + i * 34} 230V${f(230 - 90 * Math.sin((i + .6) / 6.2 * Math.PI))}" stroke="#2D5A7B" stroke-width="3"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(90 480)"><circle r="54" fill="#E0A83A"/><path d="M0 0L0 -54A54 54 0 0 1 51 -17Z" fill="#C8553D"/><path d="M0 0L51 -17A54 54 0 0 1 20 50Z" fill="#5FA47A"/><circle r="70" fill="none" stroke="#E0A83A" stroke-width="3" stroke-dasharray="6 8"/></g>`;
      return { tint: '#EDF4F6', road: 'pegs', svg: svg(s) }; },
    // 11 · ¿Por qué ayudamos?: una mano que se tiende y corazones
    11: () => { let s = `<rect width="400" height="600" fill="#FBF0F1"/>`;
      s += heart(280, 140, 3.4, '#E37F8A', .45) + heart(350, 230, 1.6, '#E37F8A', .35) + heart(200, 230, 1.2, '#C8553D', .3);
      s += `<g opacity=".4" transform="translate(90 480) rotate(-20)"><path d="M-50 20h60c14 0 14 -18 0 -18h-30l38 0c14 0 14 -18 0 -18h-38l30 0c14 0 14 -18 0 -18h-40c-30 0 -40 20 -40 40z" fill="#F4C7BD" stroke="#C97C6E" stroke-width="4"/></g>`;
      return { tint: '#FBF0F1', road: 'ribbon', svg: svg(s) }; },
    // 12 · El espectador y el voluntario: una multitud, una persona que da el paso y una cámara
    12: () => { const r = rng(1212); let s = `<rect width="400" height="600" fill="#F0F2F5"/>`;
      s += crowd(r, 9, 190, 120, 180, 120, ['#9AA5AE', '#B0BCC6'], .9, .4) + pers(250, 300, 1.15, '#C8553D', .6);
      s += `<g opacity=".4" transform="translate(80 470)"><rect x="-40" y="-20" width="70" height="40" rx="6" fill="#26323A"/><circle cx="-6" cy="0" r="12" fill="#7FB2D0"/><path d="M30 -10l26 -14v48l-26 -14z" fill="#26323A"/><path d="M-20 20l-14 40" stroke="#26323A" stroke-width="6"/></g>`;
      return { tint: '#F0F2F5', road: 'street', svg: svg(s) }; },
    // 13 · Mayorías y minorías: las líneas de Asch y una figura distinta entre iguales
    13: () => { let s = `<rect width="400" height="600" fill="#F2F4F8"/>`;
      s += `<g opacity=".45" stroke="#26323A" stroke-width="7"><path d="M220 80V200"/><path d="M290 110V200"/><path d="M325 80V200"/><path d="M360 50V200"/></g>`;
      [0, 1, 2, 3].forEach(i => { s += pers(60 + i * 40, 480, .8, '#8A949B', .45); }); s += pers(240, 300, .9, '#5FA47A', .55);
      return { tint: '#F2F4F8', road: 'dots', svg: svg(s) }; },
    // 14 · Autoridad y anonimato: bata con portapapeles y una máscara
    14: () => { let s = `<rect width="400" height="600" fill="#EEF0F4"/>`;
      s += `<g opacity=".45" transform="translate(290 160)"><path d="M-50 90V-10L-20 -40H20L50 -10V90Z" fill="#FFFFFF" stroke="#8A949B" stroke-width="4"/><path d="M-20 -40L0 10L20 -40" stroke="#8A949B" stroke-width="4" fill="none"/><rect x="10" y="20" width="44" height="58" rx="4" fill="#C99A6B"/><rect x="18" y="32" width="28" height="4" fill="#fff"/><rect x="18" y="44" width="28" height="4" fill="#fff"/></g>`;
      s += `<g opacity=".4" transform="translate(90 480)"><path d="M-56 -20C-40 -40 40 -40 56 -20C60 20 30 46 0 46C-30 46 -60 20 -56 -20Z" fill="#7A5BA8"/><ellipse cx="-22" cy="-6" rx="13" ry="8" fill="#EEF0F4"/><ellipse cx="22" cy="-6" rx="13" ry="8" fill="#EEF0F4"/></g>`;
      return { tint: '#EEF0F4', road: 'ink', svg: svg(s) }; },
    // 15 · Decidir en grupo: mesa redonda y una urna
    15: () => { let s = `<rect width="400" height="600" fill="#F4F1EA"/>`;
      s += `<ellipse cx="280" cy="160" rx="80" ry="40" fill="#C99A6B" opacity=".45"/>`;
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; s += `<circle cx="${f(280 + Math.cos(a) * 112)}" cy="${f(160 + Math.sin(a) * 62)}" r="16" fill="${['#2D5A7B', '#C8553D', '#5FA47A'][i % 3]}" opacity=".45"/>`; }
      s += `<g opacity=".45" transform="translate(90 480)"><rect x="-44" y="-30" width="88" height="70" rx="6" fill="#2D5A7B"/><rect x="-24" y="-34" width="48" height="8" rx="2" fill="#26323A"/><path d="M-12 -70h30v40h-30z" fill="#fff" stroke="#8A949B" stroke-width="3"/></g>`;
      return { tint: '#F4F1EA', road: 'crumbs', svg: svg(s) }; },
    // 16 · Rendir en grupo: tirar de la cuerda (Ringelmann) y un ciclista (Triplett)
    16: () => { let s = `<rect width="400" height="600" fill="#EEF6F1"/>`;
      [0, 1, 2, 3].forEach(i => { s += `<g transform="translate(${200 + i * 46} 170) rotate(-18)">${pers(0, 0, .8, '#5FA47A', .5)}</g>`; });
      s += `<path d="M150 190L390 170" stroke="#8A6A50" stroke-width="6" opacity=".5"/>`;
      s += `<g opacity=".4" transform="translate(90 490)" fill="none" stroke="#2D5A7B" stroke-width="6"><circle cx="-34" cy="20" r="24"/><circle cx="34" cy="20" r="24"/><path d="M-34 20L-6 -14H24L34 20M-6 -14L6 20M24 -14L18 -28"/><circle cx="6" cy="-46" r="10" fill="#2D5A7B"/></g>`;
      return { tint: '#EEF6F1', road: 'rope', svg: svg(s) }; }
  };


  // ---------- Memoria ----------
  const card = (x, y, w, h, rot, col, op, lines) => `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op || .5}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="8" fill="#fff" stroke="${col}" stroke-width="4"/>${Array.from({ length: lines || 0 }, (_, i) => `<path d="M${-w / 2 + 14} ${-h / 2 + 18 + i * 14}H${w / 2 - 14 - (i % 2) * 20}" stroke="${col}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`).join('')}</g>`;
  const MM = {
    // 1 · Qué es la memoria: tres cajas (codificar, guardar, recuperar)
    1: () => { let s = `<rect width="400" height="600" fill="#F2F0F8"/>`;
      ['#2D5A7B', '#5FA47A', '#E0A83A'].forEach((c, i) => { s += `<rect x="${200 + i * 62}" y="${110 + i * 40}" width="52" height="52" rx="10" fill="${c}" opacity=".45"/>`; if (i < 2) s += `<path d="M${254 + i * 62} ${136 + i * 40}l14 22" stroke="#26323A" stroke-width="4" opacity=".35"/>`; });
      s += `<g opacity=".4" transform="translate(90 470)"><rect x="-55" y="-50" width="110" height="100" rx="8" fill="#C99A6B"/>${[0, 1, 2].map(i => `<rect x="-45" y="${-40 + i * 30}" width="90" height="24" rx="4" fill="#E8D2B6"/><rect x="-8" y="${-31 + i * 30}" width="16" height="6" rx="3" fill="#8A6A50"/>`).join('')}</g>`;
      return { tint: '#F2F0F8', road: 'dots', svg: svg(s) }; },
    // 2 · Ebbinghaus: curva del olvido y un libro antiguo
    2: () => { let s = paper('#F7F3EA', '#EBE2CF', 40); let d = ''; for (let i = 0; i <= 60; i++) { const x = 180 + i * 3.6, y = 90 + 140 * (1 - (0.21 + 0.79 * Math.exp(-i / 9))); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); }
      s += `<path d="${d}" stroke="#C8553D" stroke-width="5" fill="none" opacity=".55"/>`;
      s += `<g opacity=".45" transform="translate(90 480) rotate(-8)"><rect x="-56" y="-40" width="112" height="80" rx="6" fill="#8A6A50"/><rect x="-50" y="-34" width="100" height="68" rx="4" fill="#F4EAD8"/><path d="M0 -34V34" stroke="#8A6A50" stroke-width="3"/><path d="M-40 -18h30M-40 -6h28M-40 6h30M10 -18h30M10 -6h26M10 6h30" stroke="#B9A07E" stroke-width="3"/></g>`;
      return { tint: '#F7F3EA', road: 'ruler', svg: svg(s) }; },
    // 3 · Modelos estructurales: almacenes en fila y capas de profundidad
    3: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      [['#E0A83A', 60], ['#2D5A7B', 80], ['#5FA47A', 110]].forEach(([c, w], i) => { s += `<rect x="${170 + [0, 72, 164][i]}" y="${150 - w / 2}" width="${w * .8}" height="${w}" rx="12" fill="${c}" opacity=".45"/>`; });
      s += `<g opacity=".45" transform="translate(90 470)">${['#C9D4DC', '#8FB2CC', '#2D5A7B'].map((c, i) => `<rect x="${-60 + i * 10}" y="${-40 + i * 30}" width="${120 - i * 20}" height="24" rx="6" fill="${c}"/>`).join('')}</g>`;
      return { tint: '#EEF3F8', road: 'grid', svg: svg(s) }; },
    // 4 · Memorias sensoriales y MCP: matriz de letras y siete casillas
    4: () => { let s = `<rect width="400" height="600" fill="#EFF1F6"/>`;
      s += `<g opacity=".5" transform="translate(290 150)"><rect x="-90" y="-70" width="180" height="140" rx="12" fill="#26323A"/>${['KZRA', 'QBTP', 'SGNF'].map((r, i) => `<text x="0" y="${-28 + i * 40}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="30" fill="#fff" letter-spacing="10">${r}</text>`).join('')}</g>`;
      s += `<g opacity=".45">${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${40 + (i % 4) * 34}" cy="${450 + Math.floor(i / 4) * 34}" r="13" fill="${i < 4 ? '#5FA47A' : '#B0BCC6'}"/>`).join('')}</g>`;
      return { tint: '#EFF1F6', road: 'bars', svg: svg(s) }; },
    // 5 · Memoria de trabajo: bucle que repite y bloc de dibujo
    5: () => { let s = `<rect width="400" height="600" fill="#F2F7F4"/>`;
      s += `<g opacity=".45" fill="none" stroke="#2D5A7B" stroke-width="8" stroke-linecap="round"><path d="M230 160a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/><path d="M322 128l12 -4l-2 14"/></g><text x="280" y="168" text-anchor="middle" font-size="26" font-weight="700" fill="#2D5A7B" opacity=".5">4·7·2</text>`;
      s += `<g opacity=".45" transform="translate(90 470) rotate(-6)"><rect x="-56" y="-44" width="112" height="88" rx="6" fill="#fff" stroke="#5FA47A" stroke-width="4"/><path d="M-36 20l22 -30l18 18l24 -26" stroke="#5FA47A" stroke-width="5" fill="none"/><circle cx="26" cy="-24" r="8" fill="#E0A83A"/></g>`;
      return { tint: '#F2F7F4', road: 'chain', svg: svg(s) }; },
    // 6 · Sistemas de memoria: un árbol que se ramifica
    6: () => { let s = `<rect width="400" height="600" fill="#F1F6EE"/>`;
      s += `<g opacity=".45" stroke="#8A6A50" stroke-width="10" stroke-linecap="round" fill="none"><path d="M290 270V170M290 170L230 110M290 170L350 110M230 110L205 70M230 110L255 70M350 110L320 70M350 110L380 70"/></g>`;
      [[205, 62, '#2D5A7B'], [255, 62, '#2D5A7B'], [320, 62, '#5FA47A'], [380, 62, '#5FA47A']].forEach(([x, y, c]) => { s += `<circle cx="${x}" cy="${y}" r="22" fill="${c}" opacity=".45"/>`; });
      s += `<g opacity=".4" transform="translate(80 480)"><path d="M-40 30h80l-10 -60h-60z" fill="#C99A6B"/><path d="M-10 -30c0 -20 20 -20 20 0" stroke="#5FA47A" stroke-width="6" fill="none"/></g>`;
      return { tint: '#F1F6EE', road: 'vine', svg: svg(s) }; },
    // 7 · Autobiográfica, flash y prospectiva: álbum, destello y despertador
    7: () => { let s = `<rect width="400" height="600" fill="#FBF3EC"/>`;
      s += card(250, 150, 110, 84, -8, '#C8553D', .45, 0) + card(320, 180, 110, 84, 7, '#2D5A7B', .45, 0) + `<path d="M330 60l-20 44h18l-14 40l40 -54h-20l16 -30z" fill="#E0A83A" opacity=".55"/>`;
      s += `<g opacity=".45" transform="translate(90 480)"><circle r="44" fill="#fff" stroke="#26323A" stroke-width="5"/><path d="M0 0V-26M0 0L18 10" stroke="#26323A" stroke-width="5" stroke-linecap="round"/><circle cx="-34" cy="-40" r="12" fill="#C8553D"/><circle cx="34" cy="-40" r="12" fill="#C8553D"/></g>`;
      return { tint: '#FBF3EC', road: 'ribbon', svg: svg(s) }; },
    // 8 · Codificar bien: tarjetas de autoexamen y un calendario espaciado
    8: () => { let s = `<rect width="400" height="600" fill="#F2F4FB"/>`;
      s += card(260, 140, 130, 84, -10, '#5FA47A', .5, 3) + card(320, 200, 130, 84, 8, '#2D5A7B', .5, 3);
      s += `<g opacity=".45" transform="translate(90 480)"><rect x="-56" y="-46" width="112" height="96" rx="8" fill="#fff" stroke="#7A5BA8" stroke-width="4"/><rect x="-56" y="-46" width="112" height="22" rx="8" fill="#7A5BA8"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${-36 + (i % 3) * 36}" cy="${-6 + Math.floor(i / 3) * 22}" r="7" fill="${[0, 4, 8].includes(i) ? '#5FA47A' : '#DDE3EE'}"/>`).join('')}</g>`;
      return { tint: '#F2F4FB', road: 'pegs', svg: svg(s) }; },
    // 9 · Categorizar: pájaros alrededor de un prototipo
    9: () => { let s = `<rect width="400" height="600" fill="#EEF5F7"/>`;
      s += `<circle cx="290" cy="160" r="100" fill="#DCE7F0" opacity=".7"/><circle cx="290" cy="160" r="50" fill="#C6D7E6" opacity=".8"/>`;
      const bird = (x, y, sc, c) => `<g transform="translate(${x} ${y}) scale(${sc})" opacity=".55"><ellipse rx="18" ry="12" fill="${c}"/><circle cx="16" cy="-8" r="8" fill="${c}"/><path d="M23 -8l8 2l-8 3z" fill="#E0A83A"/><path d="M-16 -2l-12 -6v12z" fill="${c}"/></g>`;
      s += bird(290, 160, 1.4, '#C8553D') + bird(240, 100, 1, '#8A6A50') + bird(350, 220, 1, '#2D5A7B') + bird(220, 240, .9, '#8A949B');
      s += `<g opacity=".45" transform="translate(90 490)"><ellipse rx="22" ry="34" fill="#26323A"/><ellipse cy="6" rx="14" ry="24" fill="#fff"/><path d="M-6 -24l6 6l6 -6" fill="#E0A83A"/></g>`;
      return { tint: '#EEF5F7', road: 'water', svg: svg(s) }; },
    // 10 · Redes semánticas: nodos enlazados
    10: () => { const r = rng(1010); let s = `<rect width="400" height="600" fill="#F3F0F8"/>`; const pts = Array.from({ length: 9 }, () => [f(180 + r() * 200), f(50 + r() * 220)]);
      pts.forEach((a, i) => pts.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 120) s += `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#7A5BA8" stroke-width="3" opacity=".35"/>`; }));
      pts.forEach((a, i) => { s += `<circle cx="${a[0]}" cy="${a[1]}" r="${i ? 12 : 18}" fill="${i ? '#B9A6DA' : '#C8553D'}" opacity=".6"/>`; });
      s += `<g opacity=".4" transform="translate(90 480)">${[0, 1, 2].map(i => `<rect x="-50" y="${-40 + i * 28}" width="100" height="20" rx="6" fill="#7A5BA8" opacity="${1 - i * .25}"/>`).join('')}</g>`;
      return { tint: '#F3F0F8', road: 'spread', svg: svg(s) }; },
    // 11 · Recuperar: lupa y llave
    11: () => { let s = `<rect width="400" height="600" fill="#F1F5F8"/>`;
      s += `<g opacity=".45" transform="translate(290 150)"><circle r="56" fill="#fff" stroke="#2D5A7B" stroke-width="10"/><path d="M40 40l44 44" stroke="#2D5A7B" stroke-width="16" stroke-linecap="round"/><path d="M-26 -10h52M-26 10h40" stroke="#B0BCC6" stroke-width="6" stroke-linecap="round"/></g>`;
      s += `<g opacity=".45" transform="translate(90 480) rotate(-30)"><circle r="22" fill="none" stroke="#E0A83A" stroke-width="10"/><path d="M22 0h60M64 0v14M76 0v10" stroke="#E0A83A" stroke-width="10" stroke-linecap="round"/></g>`;
      return { tint: '#F1F5F8', road: 'street', svg: svg(s) }; },
    // 12 · Contexto y claves: un buceador bajo el agua
    12: () => { let s = `<rect width="400" height="600" fill="#E6F2F7"/><path d="M0 330Q100 310 200 330T400 330V600H0Z" fill="#BFDCEB"/>`;
      s += `<g opacity=".5" transform="translate(290 150)"><ellipse rx="54" ry="34" fill="#26323A"/><ellipse rx="44" ry="24" fill="#8DC5E0"/><path d="M54 -6h30v-60" stroke="#E0A83A" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
      s += `<g opacity=".5">${[0, 1, 2, 3].map(i => `<circle cx="${70 + i * 12}" cy="${520 - i * 40}" r="${6 + i * 3}" fill="none" stroke="#fff" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#E6F2F7', road: 'water', svg: svg(s) }; },
    // 13 · Búsqueda y reconstrucción: palabra en la punta de la lengua y una rueda de reconocimiento
    13: () => { let s = `<rect width="400" height="600" fill="#F6F2EA"/>`;
      s += bubble(200, 100, 170, 70, '#E0A83A', .45, 'r') + `<text x="285" y="145" text-anchor="middle" font-size="32" font-weight="700" fill="#fff" opacity=".9">C _ _ _ ?</text>`;
      s += `<g opacity=".4"><rect x="20" y="420" width="190" height="130" fill="#fff"/>${[0, 1, 2, 3].map(i => `<path d="M20 ${440 + i * 30}H210" stroke="#B0BCC6" stroke-width="2"/>`).join('')}</g>` + [0, 1, 2, 3].map(i => pers(45 + i * 45, 520, .75, ['#8A949B', '#2D5A7B', '#8A949B', '#8A949B'][i], .45)).join('');
      return { tint: '#F6F2EA', road: 'talk', svg: svg(s) }; },
    // 14 · Por qué olvidamos: reloj de arena y luna (sueño)
    14: () => { let s = `<rect width="400" height="600" fill="#EEF0F7"/>`;
      s += `<g opacity=".5" transform="translate(290 150)"><path d="M-44 -70h88M-44 70h88" stroke="#8A6A50" stroke-width="10" stroke-linecap="round"/><path d="M-36 -64C-36 -10 36 -10 36 -64ZM-36 64C-36 10 36 10 36 64Z" fill="#F4EAD8" stroke="#8A6A50" stroke-width="4"/><path d="M-20 -50C-20 -24 20 -24 20 -50Z" fill="#E0A83A"/><path d="M-28 62C-28 38 28 38 28 62Z" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(90 480)"><path d="M10 -40A44 44 0 1 0 40 30A34 34 0 1 1 10 -40Z" fill="#6A75B8"/></g>` + star(150, 440, 9, '#E0A83A', .5) + star(60, 560, 6, '#E0A83A', .5);
      return { tint: '#EEF0F7', road: 'night', svg: svg(s) }; },
    // 15 · Olvido activo: una goma que borra
    15: () => { let s = `<rect width="400" height="600" fill="#F8F0F0"/>`;
      s += card(280, 150, 160, 110, -4, '#8A949B', .45, 5) + `<g opacity=".55" transform="translate(320 200) rotate(-30)"><rect x="-30" y="-16" width="60" height="32" rx="6" fill="#E37F8A"/><rect x="-30" y="-16" width="24" height="32" rx="6" fill="#2D5A7B"/></g>`;
      s += `<g opacity=".45" transform="translate(90 480)"><circle r="40" fill="none" stroke="#C8553D" stroke-width="8"/><path d="M-28 28L28 -28" stroke="#C8553D" stroke-width="8"/></g>`;
      return { tint: '#F8F0F0', road: 'crumbs', svg: svg(s) }; },
    // 16 · Memorias falsas: un puzle al que le falta una pieza y una máscara
    16: () => { let s = `<rect width="400" height="600" fill="#F3F1F6"/>`;
      s += `<g opacity=".5" transform="translate(290 150)">${[[-1, -1, '#2D5A7B'], [0, -1, '#5FA47A'], [-1, 0, '#E0A83A']].map(([a, b, c]) => `<rect x="${a * 70}" y="${b * 70}" width="66" height="66" rx="8" fill="${c}"/>`).join('')}<rect x="2" y="2" width="66" height="66" rx="8" fill="none" stroke="#C8553D" stroke-width="4" stroke-dasharray="8 8"/><text x="35" y="48" text-anchor="middle" font-size="36" font-weight="700" fill="#C8553D">?</text></g>`;
      s += `<g opacity=".4" transform="translate(90 480)"><path d="M-56 -20C-40 -40 40 -40 56 -20C60 20 30 46 0 46C-30 46 -60 20 -56 -20Z" fill="#7A5BA8"/><ellipse cx="-22" cy="-6" rx="13" ry="8" fill="#F3F1F6"/><ellipse cx="22" cy="-6" rx="13" ry="8" fill="#F3F1F6"/></g>`;
      return { tint: '#F3F1F6', road: 'ink', svg: svg(s) }; }
  };

  g.SP_ROADS = {
    rope: d => `<path d="${d}" stroke="#C9A27A" stroke-width="22" fill="none" stroke-linecap="round" opacity=".8"/><path d="${d}" stroke="#8A6A50" stroke-width="22" fill="none" stroke-dasharray="4 12" opacity=".5"/>`,
    talk: d => `<path d="${d}" stroke="#D9CDEB" stroke-width="32" fill="none" stroke-linecap="round" opacity=".7"/><path d="${d}" stroke="#7A5BA8" stroke-width="10" fill="none" stroke-dasharray="0 22" stroke-linecap="round" opacity=".6"/>`,
    beam: d => `<path d="${d}" stroke="#FFE57A" stroke-width="40" fill="none" stroke-linecap="round" opacity=".45"/><path d="${d}" stroke="#FFFDF0" stroke-width="20" fill="none" stroke-linecap="round"/>`,
    prism: d => ['#E85B5B', '#F5A35B', '#F5D95B', '#5BBF6A', '#5B7FE0', '#9A5BE0'].map((c, i) => `<path d="${d}" stroke="${c}" stroke-width="6" fill="none" opacity=".55" transform="translate(${(i - 2.5) * 6} 0)"/>`).join(''),
    wave: d => `<path d="${d}" stroke="#A9D9C0" stroke-width="32" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#2D5A7B" stroke-width="3" fill="none" stroke-dasharray="2 9" stroke-linecap="round" opacity=".6"/>`,
    ribbon: d => `<path d="${d}" stroke="#E7A0A8" stroke-width="30" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="1 16" opacity=".9"/>`,
    trail: d => `<path d="${d}" stroke="#C9B48F" stroke-width="30" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#8A6A50" stroke-width="3" fill="none" stroke-dasharray="3 10" stroke-linecap="round"/>`,
    crumbs: d => `<path d="${d}" stroke="#EAD7C3" stroke-width="30" fill="none" stroke-linecap="round" opacity=".8"/><path d="${d}" stroke="#C9A27A" stroke-width="9" fill="none" stroke-dasharray="0 21" stroke-linecap="round"/>`,
    water: d => `<path d="${d}" stroke="#8DC5E0" stroke-width="36" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#E8F3FA" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#6FA8D0" stroke-width="3" fill="none" stroke-dasharray="20 14"/>`,
    night: d => `<path d="${d}" stroke="#9AA5D8" stroke-width="34" fill="none" stroke-linecap="round" opacity=".35"/><path d="${d}" stroke="#6A75B8" stroke-width="8" fill="none" stroke-dasharray="0 24" stroke-linecap="round" opacity=".6"/>`,
    ecg: d => `<path d="${d}" stroke="#F2C7C2" stroke-width="32" fill="none" stroke-linecap="round" opacity=".7"/><path d="${d}" stroke="#FFFFFF" stroke-width="18" fill="none" stroke-linecap="round"/>`,
    grid: d => `<path d="${d}" stroke="#9FB3C8" stroke-width="38" fill="none" stroke-linecap="round" opacity=".35"/><path d="${d}" stroke="#FFFFFF" stroke-width="28" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#9FB3C8" stroke-width="2" fill="none" stroke-dasharray="2 8"/>`,
    ruler: d => `<path d="${d}" stroke="#E0B84A" stroke-width="34" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#FBE7A6" stroke-width="26" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#A47A12" stroke-width="10" fill="none" stroke-dasharray="2 10"/>`,
    dots: d => `<path d="${d}" stroke="#C9D7E3" stroke-width="30" fill="none" stroke-linecap="round" opacity=".7"/><path d="${d}" stroke="#C8553D" stroke-width="11" fill="none" stroke-dasharray="0 24" stroke-linecap="round" opacity=".7"/>`,
    bars: d => `<path d="${d}" stroke="#B7C2EB" stroke-width="34" fill="none" stroke-linecap="round" opacity=".7"/><path d="${d}" stroke="#5B6FC0" stroke-width="16" fill="none" stroke-dasharray="10 12" opacity=".55"/>`,
    spread: d => `<path d="${d}" stroke="#2D5A7B" stroke-width="36" fill="none" stroke-linecap="round" opacity=".18"/><path d="${d}" stroke="#2D5A7B" stroke-width="22" fill="none" stroke-linecap="round" opacity=".18"/><path d="${d}" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`,
    dice: d => `<path d="${d}" stroke="#FFFFFF" stroke-width="34" fill="none" stroke-linecap="round" opacity=".9"/><path d="${d}" stroke="#5FA47A" stroke-width="34" fill="none" stroke-dasharray="3 31" opacity=".35"/><path d="${d}" stroke="#2D5A7B" stroke-width="9" fill="none" stroke-dasharray="0 17" stroke-linecap="round" opacity=".5"/>`,
    street: d => `<path d="${d}" stroke="#B9AE98" stroke-width="36" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#EFE8D8" stroke-width="28" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#8A7E66" stroke-width="2.5" fill="none" stroke-dasharray="14 10"/>`,
    pegs: d => `<path d="${d}" stroke="#E7CBB0" stroke-width="32" fill="none" stroke-linecap="round" opacity=".75"/><path d="${d}" stroke="#8A6A50" stroke-width="10" fill="none" stroke-dasharray="0 20" stroke-linecap="round" opacity=".6"/>`,
    ci: d => `<path d="${d}" stroke="#2D5A7B" stroke-width="32" fill="none" stroke-linecap="round" opacity=".22"/><path d="${d}" stroke="#F7F8FC" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#C8553D" stroke-width="4" fill="none" stroke-dasharray="18 14" stroke-linecap="round" opacity=".6"/>`,
    ink: d => `<path d="${d}" stroke="#7A6450" stroke-width="30" fill="none" stroke-linecap="round" opacity=".12"/><path d="${d}" stroke="#5B4636" stroke-width="3" fill="none" stroke-dasharray="9 7" stroke-linecap="round" opacity=".65"/>`,
    scan: d => `<path d="${d}" stroke="#7FB2D0" stroke-width="40" fill="none" stroke-linecap="round" opacity=".45"/><path d="${d}" stroke="#F7FBFD" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#7FB2D0" stroke-width="30" fill="none" stroke-dasharray="2 12"/>`,
    maze: d => `<path d="${d}" stroke="#6E9C83" stroke-width="42" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#F4FAF6" stroke-width="32" fill="none" stroke-linejoin="round"/>`,
    vine: d => `<path d="${d}" stroke="#8FB46F" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#C9DDB4" stroke-width="3" fill="none" stroke-dasharray="14 22" stroke-linecap="round"/>`,
    vessel: d => `<path d="${d}" stroke="#B5473C" stroke-width="40" fill="none" stroke-linecap="round" opacity=".85"/><path d="${d}" stroke="#E37F70" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#F7B6AA" stroke-width="12" fill="none" stroke-dasharray="10 16" stroke-linecap="round"/>`,
    gyrus: d => `<path d="${d}" stroke="#E2A79A" stroke-width="40" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#F7D2C9" stroke-width="28" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#E2A79A" stroke-width="3" fill="none" stroke-dasharray="18 10" stroke-linecap="round"/>`,
    tract: d => `<path d="${d}" stroke="#FFFFFF" stroke-width="36" fill="none" stroke-linecap="round" opacity=".85"/><path d="${d}" stroke="#A9D9C0" stroke-width="2" fill="none" stroke-dasharray="40 6" transform="translate(-8 0)"/><path d="${d}" stroke="#A9D9C0" stroke-width="2" fill="none" stroke-dasharray="30 8" transform="translate(8 0)"/>`,
    spine: d => `<path d="${d}" stroke="#E6D7BF" stroke-width="38" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#BFA582" stroke-width="38" fill="none" stroke-dasharray="4 22"/><path d="${d}" stroke="#F5D278" stroke-width="4" fill="none"/>`,
    nerve: d => `<path d="${d}" stroke="#C99A3A" stroke-width="34" fill="none" stroke-linecap="round" opacity=".7"/><path d="${d}" stroke="#F1D58B" stroke-width="26" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#E2B44A" stroke-width="2" fill="none" transform="translate(-6 0)"/><path d="${d}" stroke="#E2B44A" stroke-width="2" fill="none" transform="translate(6 0)"/>`,
    axon: d => `<path d="${d}" stroke="#5E6FC0" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#7E78C8" stroke-width="34" fill="none" stroke-dasharray="44 10"/><path d="${d}" stroke="#E4DFFB" stroke-width="28" fill="none" stroke-dasharray="44 10"/>`,
    channel: d => `<path d="${d}" stroke="#5FB7AC" stroke-width="36" fill="none" stroke-linecap="round" opacity=".5"/><path d="${d}" stroke="#E8F5F4" stroke-width="22" fill="none" stroke-linecap="round"/>`,
    vesicles: d => `<path d="${d}" stroke="#E7CDEB" stroke-width="34" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#B67FC0" stroke-width="12" fill="none" stroke-dasharray="0 26" stroke-linecap="round"/>`,
    chain: d => `<path d="${d}" stroke="#5E9C67" stroke-width="5" fill="none"/><path d="${d}" stroke="#5E9C67" stroke-width="16" fill="none" stroke-dasharray="0 36" stroke-linecap="round"/>`,
    dna: d => `<path d="${d}" stroke="#3F6FA8" stroke-width="5" fill="none" transform="translate(-12 0)"/><path d="${d}" stroke="#D2553C" stroke-width="5" fill="none" transform="translate(12 0)"/><path d="${d}" stroke="#9FB6DA" stroke-width="24" fill="none" stroke-dasharray="3 12"/>`,
    pea: d => `<path d="${d}" stroke="#9DCC72" stroke-width="30" fill="none" stroke-linecap="round" opacity=".6"/><path d="${d}" stroke="#7FB84E" stroke-width="13" fill="none" stroke-dasharray="0 22" stroke-linecap="round"/>`
  };
  // pulso que recorre el camino (axón, osciloscopio…) — se omite con «reducir movimiento»
  g.SP_ROAD_PULSE = { axon: '#F5B81F', channel: '#D2553C', vesicles: '#B67FC0', vessel: '#fff', ci: '#C8553D', spread: '#2D5A7B', ecg: '#C8553D', water: '#fff', beam: '#E0A83A', wave: '#2D5A7B' };

  const AL = {
    // 1 · Qué es aprender: persona con bocadillo de idea y línea de tiempo con hitos
    1: () => { let s = `<rect width="400" height="600" fill="#F2F0F8"/>`;
      s += pers(300, 190, 2.2, '#2D5A7B', .45) + bubble(150, 40, 110, 58, '#E0A83A', .45, 'r') + `<circle cx="205" cy="69" r="12" fill="#fff" opacity=".7"/>`;
      s += `<g opacity=".45" transform="translate(90 470)"><path d="M-70 0H70" stroke="#26323A" stroke-width="5"/>${['#2D5A7B', '#C8553D', '#5FA47A', '#7A5BA8'].map((c, i) => `<circle cx="${-60 + i * 40}" cy="0" r="12" fill="${c}"/>`).join('')}</g>`;
      return { tint: '#F2F0F8', road: 'dots', svg: svg(s) }; },
    // 2 · Aprendizaje no asociativo: respuestas que se apagan y un caracol marino
    2: () => { let s = `<rect width="400" height="600" fill="#EEF6F4"/>`;
      s += bars(200, 250, [150, 112, 84, 64, 50, 40], 20, 10, '#2D5A7B', .45);
      s += `<g opacity=".45" transform="translate(95 475)"><ellipse cx="0" cy="10" rx="62" ry="26" fill="#7A5BA8"/><path d="M-50 -2Q-70 -40 -40 -40" stroke="#7A5BA8" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M30 -10Q50 -40 70 -24" stroke="#C8553D" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#EEF6F4', road: 'wave', svg: svg(s) }; },
    // 3 · Pavlov: metrónomo y cuenco con gota de saliva
    3: () => { let s = `<rect width="400" height="600" fill="#FBF1E6"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-50 70L-25 -80H25L50 70Z" fill="#8A6A50"/><path d="M0 50L30 -70" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="-30" r="10" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(90 480)"><path d="M-60 -10H60Q55 35 0 35Q-55 35 -60 -10Z" fill="#C8553D"/></g>` + drop(90, 430, 1.6, '#2D5A7B', .5);
      return { tint: '#FBF1E6', road: 'chain', svg: svg(s) }; },
    // 4 · Contingencia y bloqueo: bombilla, altavoz y dados
    4: () => { let s = `<rect width="400" height="600" fill="#EEF2F8"/>`;
      s += `<g opacity=".5" transform="translate(240 150)"><circle cy="-10" r="34" fill="#E0A83A"/><rect x="-16" y="22" width="32" height="22" rx="4" fill="#8A949B"/></g>`;
      s += `<g opacity=".5" transform="translate(335 160)"><path d="M-30 -14H-12L12 -36V36L-12 14H-30Z" fill="#2D5A7B"/><path d="M22 -18Q36 0 22 18" stroke="#2D5A7B" stroke-width="6" fill="none"/></g>`;
      s += die(70, 470, 1.4, -12, 3, '#C8553D') + die(125, 495, 1.2, 14, 5, '#2D5A7B');
      return { tint: '#EEF2F8', road: 'grid', svg: svg(s) }; },
    // 5 · Modelos teóricos: curva de aprendizaje con asíntota y barras de fuerza asociativa
    5: () => { let s = paper('#F7F4EC', '#ECE4D2', 40); let d = ''; for (let i = 0; i <= 50; i++) { const x = 190 + i * 4, y = 250 - 160 * (1 - Math.exp(-i / 11)); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); }
      s += `<path d="M190 90H390" stroke="#26323A" stroke-width="3" stroke-dasharray="8 8" opacity=".4"/><path d="${d}" stroke="#2D5A7B" stroke-width="6" fill="none" opacity=".55"/><text x="372" y="80" text-anchor="end" font-size="26" font-weight="700" fill="#26323A" opacity=".45">λ</text>`;
      s += bars(40, 520, [90, 60, 30], 30, 12, ['#5FA47A', '#E0A83A', '#C8553D'], .45);
      return { tint: '#F7F4EC', road: 'ruler', svg: svg(s) }; },
    // 6 · Restricciones biológicas: vaso de agua con sabor y nube de malestar
    6: () => { let s = `<rect width="400" height="600" fill="#EEF5EF"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-40 -70H40L30 70H-30Z" fill="#fff" stroke="#2D5A7B" stroke-width="5"/><path d="M-36 -20H36L30 70H-30Z" fill="#5FA47A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><circle cx="-30" cy="0" r="28" fill="#7A5BA8"/><circle cx="10" cy="-14" r="34" fill="#7A5BA8"/><circle cx="46" cy="4" r="24" fill="#7A5BA8"/>${face(10, 0, 26, 'sad', '#fff', .9)}</g>`;
      return { tint: '#EEF5EF', road: 'water', svg: svg(s) }; },
    // 7 · Extinción y recaída: tres contextos (A, B, A) y una puerta
    7: () => { let s = `<rect width="400" height="600" fill="#F4F0EA"/>`;
      [['A', '#2D5A7B', 205], ['B', '#E0A83A', 275], ['A', '#2D5A7B', 345]].forEach(([t, c, x]) => { s += `<g opacity=".5"><path d="M${x - 30} 210V160L${x} 130L${x + 30} 160V210Z" fill="${c}"/><text x="${x}" y="196" text-anchor="middle" font-size="26" font-weight="700" fill="#fff">${t}</text></g>`; });
      s += `<g opacity=".45" transform="translate(90 470)"><rect x="-40" y="-60" width="80" height="120" rx="6" fill="#8A6A50"/><circle cx="24" cy="0" r="6" fill="#E0A83A"/></g>`;
      return { tint: '#F4F0EA', road: 'street', svg: svg(s) }; },
    // 8 · Thorndike y Skinner: caja problema y palanca con comedero
    8: () => { let s = `<rect width="400" height="600" fill="#F6F1E8"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><rect x="-80" y="-60" width="160" height="120" fill="none" stroke="#8A6A50" stroke-width="6"/>${[-50, -25, 0, 25, 50].map(x => `<path d="M${x} -60V60" stroke="#8A6A50" stroke-width="4"/>`).join('')}<path d="M-80 -60L-60 -80H100L80 -60M100 -80V40L80 60" stroke="#8A6A50" stroke-width="5" fill="none"/></g>`;
      s += `<g opacity=".45" transform="translate(90 475)"><rect x="-60" y="-50" width="120" height="100" rx="8" fill="#2D5A7B"/><rect x="-40" y="-10" width="36" height="10" rx="3" fill="#E0A83A"/><circle cx="30" cy="20" r="14" fill="#5FA47A"/></g>`;
      return { tint: '#F6F1E8', road: 'maze', svg: svg(s) }; },
    // 9 · Programas y elección: registro acumulativo en escalera y una golosina
    9: () => { let s = paper('#F1F3FA', '#E1E6F2', 40); let d = 'M190 250'; for (let i = 0; i < 5; i++) d += `h22l18 -32`;
      s += `<path d="${d}" stroke="#2D5A7B" stroke-width="6" fill="none" opacity=".55" stroke-linejoin="round"/>`;
      s += `<g opacity=".5" transform="translate(90 480)"><ellipse cx="0" cy="34" rx="62" ry="12" fill="#B0BCC6"/><rect x="-30" y="-30" width="60" height="56" rx="20" fill="#fff" stroke="#E7A0A8" stroke-width="6"/></g>`;
      return { tint: '#F1F3FA', road: 'bars', svg: svg(s) }; },
    // 10 · Teorías del refuerzo: libro y mando de videojuego (Premack)
    10: () => { let s = `<rect width="400" height="600" fill="#F3EFF8"/>`;
      s += `<g opacity=".5" transform="translate(290 165) rotate(8)"><rect x="-70" y="-34" width="140" height="68" rx="32" fill="#7A5BA8"/><path d="M-44 0H-20M-32 -12V12" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="28" cy="-6" r="7" fill="#E0A83A"/><circle cx="44" cy="8" r="7" fill="#5FA47A"/></g>`;
      s += `<g opacity=".45" transform="translate(90 480) rotate(-8)"><rect x="-56" y="-40" width="112" height="80" rx="6" fill="#2D5A7B"/><rect x="-50" y="-34" width="100" height="68" rx="4" fill="#F4EAD8"/><path d="M0 -34V34" stroke="#2D5A7B" stroke-width="3"/></g>`;
      return { tint: '#F3EFF8', road: 'trail', svg: svg(s) }; },
    // 11 · Control aversivo: caja lanzadera con barrera y un escudo
    11: () => { let s = `<rect width="400" height="600" fill="#FBEFEC"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><rect x="-90" y="-50" width="180" height="100" rx="8" fill="none" stroke="#26323A" stroke-width="6"/><rect x="-6" y="10" width="12" height="40" fill="#26323A"/><path d="M-80 40l12 -16l10 12l12 -18" stroke="#E0A83A" stroke-width="5" fill="none"/></g>`;
      s += `<g opacity=".45" transform="translate(90 475)"><path d="M0 -60L50 -40V0Q50 40 0 60Q-50 40 -50 0V-40Z" fill="#5FA47A"/><path d="M-18 0l12 14l26 -28" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#FBEFEC', road: 'ecg', svg: svg(s) }; },
    // 12 · Control de estímulos: dos gradientes de generalización y una paloma
    12: () => { let s = `<rect width="400" height="600" fill="#ECF3F9"/>`;
      s += bell(200, 250, 180, 120, '#2D5A7B', 5, .5) + bell(185, 250, 150, 165, '#C8553D', 5, .5);
      s += `<g opacity=".5" transform="translate(95 475)"><ellipse cx="0" cy="10" rx="48" ry="30" fill="#8A949B"/><circle cx="40" cy="-20" r="18" fill="#8A949B"/><path d="M56 -20l14 4l-14 4z" fill="#E0A83A"/><circle cx="44" cy="-24" r="3" fill="#26323A"/><path d="M-40 4L-70 -10L-46 22Z" fill="#6E7880"/></g>`;
      return { tint: '#ECF3F9', road: 'scan', svg: svg(s) }; },
    // 13 · Aprendizaje cognitivo I: mapa con chinchetas y cajas apiladas con plátanos
    13: () => { let s = `<rect width="400" height="600" fill="#EFF6EE"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-90 -60L-30 -80L30 -60L90 -80V60L30 80L-30 60L-90 80Z" fill="#fff" stroke="#5FA47A" stroke-width="5"/><path d="M-60 30Q-20 -40 50 -20" stroke="#C8553D" stroke-width="5" fill="none" stroke-dasharray="10 8"/><circle cx="50" cy="-20" r="10" fill="#C8553D"/></g>`;
      s += `<g opacity=".45" transform="translate(90 500)"><rect x="-50" y="-10" width="70" height="50" fill="#8A6A50"/><rect x="-30" y="-56" width="56" height="46" fill="#C99A6B"/><path d="M30 -110q20 -10 30 10" stroke="#E0A83A" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#EFF6EE', road: 'pegs', svg: svg(s) }; },
    // 14 · Aprendizaje cognitivo II: red de nodos y círculos concéntricos de la ZDP
    14: () => { let s = `<rect width="400" height="600" fill="#F2F1F8"/>`;
      const N = [[220, 90], [330, 80], [270, 160], [370, 190], [220, 230], [320, 260]];
      [[0, 2], [1, 2], [2, 3], [2, 4], [4, 5], [3, 5], [0, 1]].forEach(([a, b]) => { s += `<path d="M${N[a][0]} ${N[a][1]}L${N[b][0]} ${N[b][1]}" stroke="#7A5BA8" stroke-width="4" opacity=".4"/>`; });
      N.forEach(([x, y], i) => { s += `<circle cx="${x}" cy="${y}" r="16" fill="${i % 2 ? '#7A5BA8' : '#2D5A7B'}" opacity=".5"/>`; });
      s += `<g opacity=".45" transform="translate(90 470)"><circle r="62" fill="#E0A83A"/><circle r="30" fill="#2D5A7B"/></g>`;
      return { tint: '#F2F1F8', road: 'vine', svg: svg(s) }; },
    // 15 · Aprendizaje social: adulto modelo, niño observador y muñeco tentetieso
    15: () => { let s = `<rect width="400" height="600" fill="#FBF3EA"/>`;
      s += pers(240, 200, 2.2, '#2D5A7B', .45) + pers(330, 225, 1.4, '#5FA47A', .5);
      s += `<g opacity=".5" transform="translate(95 480)"><ellipse cx="0" cy="20" rx="44" ry="40" fill="#C8553D"/><circle cx="0" cy="-36" r="24" fill="#C8553D"/><circle cx="-8" cy="-40" r="4" fill="#fff"/><circle cx="8" cy="-40" r="4" fill="#fff"/></g>`;
      return { tint: '#FBF3EA', road: 'ribbon', svg: svg(s) }; },
    // 16 · Aprendizaje motor y aplicaciones: teclas de piano y una diana
    16: () => { let s = `<rect width="400" height="600" fill="#EEF4F7"/>`;
      s += `<g opacity=".5" transform="translate(200 120)">${Array.from({ length: 7 }, (_, i) => `<rect x="${i * 26}" y="0" width="24" height="110" rx="3" fill="#fff" stroke="#26323A" stroke-width="3"/>`).join('')}${[0, 1, 3, 4, 5].map(i => `<rect x="${i * 26 + 16}" y="0" width="16" height="66" rx="2" fill="#26323A"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(90 475)">${[60, 42, 24].map((r, i) => `<circle r="${r}" fill="${['#C8553D', '#fff', '#C8553D'][i]}"/>`).join('')}<circle r="8" fill="#26323A"/></g>`;
      return { tint: '#EEF4F7', road: 'beam', svg: svg(s) }; }
  };
  const DI = {
    // 1 · Qué es el desarrollo: línea de crecimiento y bloques de juguete
    1: () => { let s = `<rect width="400" height="600" fill="#F6F1E7"/>`;
      [0, 1, 2, 3].forEach(i => { s += pers(205 + i * 56, 250, .9 + i * .3, ['#E0A83A', '#5FA47A', '#2D5A7B', '#7A5BA8'][i], .45); });
      s += `<g opacity=".45" transform="translate(90 475)">${[[-30, 20, '#C8553D'], [10, 20, '#2D5A7B'], [-10, -16, '#E0A83A']].map(([x, y, c]) => `<rect x="${x - 18}" y="${y - 18}" width="36" height="36" rx="5" fill="${c}"/>`).join('')}<text x="-30" y="27" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">A</text><text x="10" y="27" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">B</text></g>`;
      return { tint: '#F6F1E7', road: 'crumbs', svg: svg(s) }; },
    // 2 · Psicoanálisis y aprendizaje: diván y refuerzo (estrella)
    2: () => { let s = `<rect width="400" height="600" fill="#F2EDF8"/>`;
      s += `<g opacity=".45" transform="translate(290 170)"><rect x="-90" y="0" width="180" height="34" rx="12" fill="#7A5BA8"/><path d="M-90 0q-10 -50 30 -50h20v50z" fill="#7A5BA8"/><rect x="-82" y="34" width="10" height="26" fill="#26323A"/><rect x="72" y="34" width="10" height="26" fill="#26323A"/></g>`;
      s += star(300, 80, 26, '#E0A83A', .5);
      s += `<g opacity=".45" transform="translate(95 470)"><circle r="44" fill="#C8553D"/><circle r="30" fill="#F2EDF8"/><circle r="16" fill="#C8553D"/></g>`;
      return { tint: '#F2EDF8', road: 'talk', svg: svg(s) }; },
    // 3 · Piaget y Vygotsky: balanza (equilibrio) y círculos de la ZDP
    3: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".45" transform="translate(270 170)"><path d="M0 -70V60M-40 60h80" stroke="#26323A" stroke-width="8" stroke-linecap="round"/><path d="M-90 -60L90 -80" stroke="#2D5A7B" stroke-width="8" stroke-linecap="round"/><path d="M-110 -58l20 50h-40z" fill="#E0A83A"/><path d="M90 -78l20 50h-40z" fill="#5FA47A"/></g>`;
      s += `<g opacity=".45" transform="translate(90 470)"><circle r="62" fill="#C9D4DC"/><circle r="42" fill="#5FA47A"/><circle r="20" fill="#2D5A7B"/></g>`;
      return { tint: '#EEF3F8', road: 'chain', svg: svg(s) }; },
    // 4 · Etología y Bronfenbrenner: patitos en fila y círculos anidados
    4: () => { let s = `<rect width="400" height="600" fill="#F1F6EE"/>`;
      [[230, 230, 1.4], [290, 240, 1], [330, 248, .9], [368, 254, .8]].forEach(([x, y, k]) => { s += `<g transform="translate(${x} ${y}) scale(${k})" opacity=".5"><ellipse rx="26" ry="18" fill="${k > 1 ? '#F4F4F4' : '#E0A83A'}" stroke="#C99A3A" stroke-width="2"/><circle cx="20" cy="-18" r="12" fill="${k > 1 ? '#F4F4F4' : '#E0A83A'}" stroke="#C99A3A" stroke-width="2"/><path d="M30 -18l12 4l-12 4z" fill="#C8553D"/></g>`; });
      s += `<g opacity=".45" transform="translate(95 470)">${[64, 48, 32, 16].map((r, i) => `<circle r="${r}" fill="${['#EEF3F8', '#C6D7E6', '#8FB2CC', '#C8553D'][i]}" stroke="#2D5A7B" stroke-width="2"/>`).join('')}</g>`;
      return { tint: '#F1F6EE', road: 'vine', svg: svg(s) }; },
    // 5 · Métodos: lupa y cuaderno de observación
    5: () => { let s = paper('#F3F6F8', '#E1E8EE', 40);
      s += `<g opacity=".5" transform="translate(280 160)"><circle r="56" fill="#fff" stroke="#2D5A7B" stroke-width="12"/><path d="M40 40l46 46" stroke="#2D5A7B" stroke-width="16" stroke-linecap="round"/>${face(0, 0, 30, 'wow', '#E0A83A', .8)}</g>`;
      s += card(95, 470, 110, 130, -6, '#5FA47A', .5, 6);
      return { tint: '#F3F6F8', road: 'grid', svg: svg(s) }; },
    // 6 · Diseños evolutivos: calendario y cohortes en escalera
    6: () => { let s = `<rect width="400" height="600" fill="#F6F2EA"/>`;
      s += `<g opacity=".45" transform="translate(290 160)"><rect x="-80" y="-70" width="160" height="140" rx="10" fill="#fff" stroke="#C8553D" stroke-width="5"/><rect x="-80" y="-70" width="160" height="34" rx="10" fill="#C8553D"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-66 + (i % 4) * 36}" y="${-26 + Math.floor(i / 4) * 30}" width="24" height="20" rx="4" fill="${i % 5 ? '#E8D2B6' : '#2D5A7B'}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(90 470)">${[0, 1, 2].map(i => `<rect x="${-60 + i * 30}" y="${30 - i * 30}" width="70" height="18" rx="9" fill="${['#2D5A7B', '#5FA47A', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#F6F2EA', road: 'ruler', svg: svg(s) }; },
    // 7 · Prenatal: feto estilizado y ecografía
    7: () => { let s = `<rect width="400" height="600" fill="#FBEDEA"/>`;
      s += `<g opacity=".45" transform="translate(290 170)"><circle r="92" fill="#F2C7C2"/><path d="M-20 -40a40 40 0 1 1 30 70q-40 10 -50 -20q-10 -30 20 -50z" fill="#C8553D"/><circle cx="18" cy="-28" r="22" fill="#C8553D"/></g>`;
      s += `<g opacity=".45" transform="translate(90 470)"><path d="M0 -60L60 40H-60z" fill="#26323A"/><path d="M0 -40L42 30H-42z" fill="#8FB2CC"/><path d="M-20 10q20 -30 40 0" stroke="#fff" stroke-width="4" fill="none"/></g>`;
      return { tint: '#FBEDEA', road: 'vessel', svg: svg(s) }; },
    // 8 · Recién nacido: mano que agarra un dedo y sonajero
    8: () => { let s = `<rect width="400" height="600" fill="#FDF4E6"/>`;
      s += `<g opacity=".45" transform="translate(270 170)"><rect x="-100" y="-16" width="150" height="32" rx="16" fill="#C99A6B"/><circle cx="40" cy="0" r="36" fill="#F2C7A5"/><path d="M14 -20q-14 20 0 40M30 -26q-14 26 0 52M46 -24q-12 24 0 48" stroke="#C99A6B" stroke-width="5" fill="none"/></g>`;
      s += `<g opacity=".5" transform="translate(95 470) rotate(-20)"><circle cy="-40" r="34" fill="#E0A83A"/><circle cy="-40" r="16" fill="#FDF4E6"/><rect x="-8" y="-8" width="16" height="70" rx="8" fill="#5FA47A"/></g>`;
      return { tint: '#FDF4E6', road: 'dots', svg: svg(s) }; },
    // 9 · Percepción: rostro esquemático y abismo visual
    9: () => { let s = `<rect width="400" height="600" fill="#EFF1F6"/>`;
      s += face(290, 160, 70, 'joy', '#E0A83A', .5);
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-70" y="-30" width="70" height="20" fill="#2D5A7B"/>${[0, 1, 2, 3].map(i => `<rect x="${-66 + i * 18}" y="-30" width="9" height="20" fill="#fff"/>`).join('')}<rect x="0" y="30" width="70" height="20" fill="#2D5A7B"/>${[0, 1, 2, 3].map(i => `<rect x="${4 + i * 18}" y="30" width="9" height="20" fill="#fff"/>`).join('')}<path d="M-70 -34H70" stroke="#3E8E9B" stroke-width="4"/></g>`;
      return { tint: '#EFF1F6', road: 'scan', svg: svg(s) }; },
    // 10 · Psicomotor: huellas de primeros pasos y pelota
    10: () => { let s = `<rect width="400" height="600" fill="#F2F7F4"/>`;
      [[230, 250, -20], [270, 205, 10], [300, 160, -20], [340, 115, 10], [360, 70, -20]].forEach(([x, y, r], i) => { s += `<g transform="translate(${x} ${y}) rotate(${r})" opacity=".45"><ellipse rx="13" ry="22" fill="#5FA47A"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${-10 + k * 5}" cy="-28" r="3.5" fill="#5FA47A"/>`).join('')}</g>`; });
      s += `<g opacity=".45" transform="translate(95 470)"><circle r="48" fill="#C8553D"/><path d="M-48 0h96M0 -48v96" stroke="#fff" stroke-width="6"/><circle r="48" fill="none" stroke="#fff" stroke-width="4"/></g>`;
      return { tint: '#F2F7F4', road: 'trail', svg: svg(s) }; },
    // 11 · Pubertad y cerebro adolescente: curvas cruzadas y auriculares
    11: () => { let s = `<rect width="400" height="600" fill="#F4EFF8"/>`;
      s += sine(190, 160, 200, 50, .5, '#C8553D', 7, .5) + `<path d="M190 220C260 220 300 100 390 90" stroke="#2D5A7B" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>`;
      s += `<g opacity=".45" transform="translate(95 475)"><path d="M-50 10a50 50 0 0 1 100 0" stroke="#7A5BA8" stroke-width="10" fill="none"/><rect x="-62" y="0" width="26" height="44" rx="10" fill="#7A5BA8"/><rect x="36" y="0" width="26" height="44" rx="10" fill="#7A5BA8"/></g>`;
      return { tint: '#F4EFF8', road: 'wave', svg: svg(s) }; },
    // 12 · Estadios de Piaget: vasos de conservación y escalera
    12: () => { let s = `<rect width="400" height="600" fill="#EEF6F8"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-80 -60v110h50v-110" stroke="#2D5A7B" stroke-width="5" fill="none"/><rect x="-78" y="0" width="46" height="48" fill="#8FB2CC"/><path d="M10 -90v140h30v-140" stroke="#2D5A7B" stroke-width="5" fill="none"/><rect x="12" y="-36" width="26" height="84" fill="#8FB2CC"/></g>`;
      s += `<g opacity=".45" transform="translate(90 470)">${[0, 1, 2, 3].map(i => `<rect x="${-60 + i * 30}" y="${30 - i * 22}" width="30" height="${22 + i * 22}" fill="${['#E0A83A', '#5FA47A', '#2D5A7B', '#7A5BA8'][i]}"/>`).join('')}</g>`;
      return { tint: '#EEF6F8', road: 'bars', svg: svg(s) }; },
    // 13 · Bebé competente y teoría de la mente: cesta, caja y canica
    13: () => { let s = `<rect width="400" height="600" fill="#F7F3EA"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-90 0h70l-8 50h-54z" fill="#E0A83A"/><path d="M-90 0q35 -50 70 0" stroke="#C99A3A" stroke-width="5" fill="none"/><rect x="20" y="-10" width="70" height="60" rx="6" fill="#7A5BA8"/><circle cx="55" cy="-26" r="13" fill="#C8553D"/></g>`;
      s += bubble(40, 420, 120, 64, '#2D5A7B', .4) + `<text x="100" y="463" text-anchor="middle" font-size="34" font-weight="700" fill="#fff" opacity=".8">?</text>`;
      return { tint: '#F7F3EA', road: 'pegs', svg: svg(s) }; },
    // 14 · Lenguaje: bocadillos y sílabas
    14: () => { let s = `<rect width="400" height="600" fill="#F2F0F8"/>`;
      s += bubble(190, 70, 170, 80, '#5FA47A', .45, 'r') + bubble(220, 180, 140, 64, '#E0A83A', .45);
      s += `<text x="275" y="122" text-anchor="middle" font-size="30" font-weight="700" fill="#fff" opacity=".85">ma-ma</text><text x="290" y="222" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" opacity=".85">¡guau!</text>`;
      s += `<g opacity=".45" transform="translate(90 470)">${['A', 'B', 'C'].map((l, i) => `<rect x="${-62 + i * 42}" y="${-20 + (i % 2) * 14}" width="38" height="38" rx="6" fill="${['#C8553D', '#2D5A7B', '#7A5BA8'][i]}"/><text x="${-43 + i * 42}" y="${7 + (i % 2) * 14}" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">${l}</text>`).join('')}</g>`;
      return { tint: '#F2F0F8', road: 'talk', svg: svg(s) }; },
    // 15 · Yo y apego: adulto y niño, corazón y espejo
    15: () => { let s = `<rect width="400" height="600" fill="#FBEDEA"/>`;
      s += pers(270, 230, 2.4, '#C8553D', .45) + pers(330, 240, 1.4, '#E0A83A', .5) + heart(300, 80, 2.2, '#C8553D', .45);
      s += `<g opacity=".45" transform="translate(95 470)"><ellipse rx="46" ry="62" fill="#C9D4DC" stroke="#8A6A50" stroke-width="8"/>${face(0, -6, 26, 'joy', '#E0A83A', .9)}<circle cx="10" cy="-18" r="5" fill="#C8553D"/></g>`;
      return { tint: '#FBEDEA', road: 'ribbon', svg: svg(s) }; },
    // 16 · Temperamento, moral y sociabilidad: balanza de la justicia y grupo de iguales
    16: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += crowd(rng(16), 5, 200, 150, 170, 90, ['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8'], 1.1, .45);
      s += `<g opacity=".45" transform="translate(95 465)"><path d="M0 -60V50M-36 50h72M-60 -40H60" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><path d="M-60 -40l-20 40h40z M60 -40l-20 40h40z" fill="#C8553D"/></g>`;
      return { tint: '#EEF3F8', road: 'street', svg: svg(s) }; }
  };

  // ---------- escenarios de Historia, ciencia y profesión ----------
  const HC = {
    // 1 · Historiografía: reloj de arena y libro abierto
    1: () => { let s = paper('#F6F1E7', '#E8DDC8', 40);
      s += `<g opacity=".5" transform="translate(295 160)"><path d="M-55 -95h110M-55 95h110" stroke="#8A6A50" stroke-width="10" stroke-linecap="round"/><path d="M-45 -90C-45 -30 -8 -15 -8 0C-8 15 -45 30 -45 90H45C45 30 8 15 8 0C8 -15 45 -30 45 -90Z" fill="#F4EAD8" stroke="#8A6A50" stroke-width="5"/><path d="M-32 -60H32C20 -30 6 -18 0 -8C-6 -18 -20 -30 -32 -60Z" fill="#E0A83A"/><path d="M-36 82C-30 50 -10 40 0 36C10 40 30 50 36 82Z" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><path d="M0 -40C-30 -55 -65 -50 -80 -40V45C-65 35 -30 30 0 45C30 30 65 35 80 45V-40C65 -50 30 -55 0 -40Z" fill="#7A5BA8"/><path d="M0 -40V45" stroke="#F6F1E7" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<path d="M-66 ${-22 + i * 15}H-12M12 ${-22 + i * 15}H66" stroke="#F6F1E7" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#F6F1E7', road: 'ink', svg: svg(s) }; },
    // 2 · Antecedentes: cabeza frenológica y curva logarítmica de Fechner
    2: () => { let s = `<rect width="400" height="600" fill="#F4EFE6"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-60 60C-80 10 -70 -70 0 -80C60 -85 85 -30 75 20C72 40 85 50 70 58C62 62 60 75 55 85H-40Z" fill="#E8D2B6" stroke="#8A6A50" stroke-width="4"/><path d="M-50 -20C-20 -10 20 -10 60 -30M-55 20C-20 30 30 20 70 0M-10 -78C-5 -40 -5 0 -15 60M30 -72C30 -40 25 -10 20 40" stroke="#8A6A50" stroke-width="3" fill="none"/></g>`;
      let d = ''; for (let i = 0; i <= 40; i++) { const x = 30 + i * 3.6, y = 520 - Math.log(1 + i * 2) * 26; d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); }
      s += `<g opacity=".5"><path d="M28 530H180M28 530V400" stroke="#26323A" stroke-width="3"/><path d="${d}" stroke="#C8553D" stroke-width="5" fill="none"/></g>`;
      return { tint: '#F4EFE6', road: 'ruler', svg: svg(s) }; },
    // 3 · Fundación: metrónomo de laboratorio y línea de hitos
    3: () => { let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += `<g opacity=".5" transform="translate(295 175)"><path d="M-50 90L-25 -90H25L50 90Z" fill="#8A6A50"/><path d="M-30 70L-14 -70H14L30 70Z" fill="#E8D2B6"/><path d="M0 60L28 -70" stroke="#26323A" stroke-width="5" stroke-linecap="round"/><rect x="12" y="-38" width="16" height="12" rx="2" fill="#C8553D" transform="rotate(12 20 -32)"/></g>`;
      s += `<g opacity=".5"><path d="M20 480H190" stroke="#2D5A7B" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<circle cx="${35 + i * 48}" cy="480" r="11" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}<text x="83" y="455" text-anchor="middle" font-size="22" font-weight="700" fill="#26323A">1879</text></g>`;
      return { tint: '#EEF2F7', road: 'dots', svg: svg(s) }; },
    // 4 · Funcionalismos europeos: tarjetas de sílabas sin sentido y curva del olvido
    4: () => { let s = paper('#F7F3EA', '#EBE2CF', 40); let d = ''; for (let i = 0; i <= 50; i++) { const x = 190 + i * 4, y = 90 + 150 * (1 - (0.21 + 0.79 * Math.exp(-i / 8))); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); }
      s += `<path d="${d}" stroke="#7A5BA8" stroke-width="5" fill="none" opacity=".55"/>`;
      s += ['DAX', 'BOK', 'ZEP'].map((t, i) => card(70 + i * 34, 470 + (i % 2) * 18, 70, 46, -10 + i * 9, ['#2D5A7B', '#5FA47A', '#C8553D'][i], .5) + `<text x="${70 + i * 34}" y="${478 + (i % 2) * 18}" text-anchor="middle" font-size="18" font-weight="700" fill="${['#2D5A7B', '#5FA47A', '#C8553D'][i]}" opacity=".8" transform="rotate(${-10 + i * 9} ${70 + i * 34} ${470 + (i % 2) * 18})">${t}</text>`).join('');
      return { tint: '#F7F3EA', road: 'ruler', svg: svg(s) }; },
    // 5 · Psicología animal y reflexología: plato de comida, gota de saliva y herradura
    5: () => { let s = `<rect width="400" height="600" fill="#F3F1EA"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><ellipse cx="0" cy="50" rx="80" ry="22" fill="#2D5A7B"/><path d="M-80 50C-70 85 70 85 80 50" fill="#2D5A7B"/><ellipse cx="0" cy="46" rx="62" ry="13" fill="#C99A6B"/><path d="M40 -90C25 -60 20 -40 40 -30C60 -40 55 -60 40 -90Z" fill="#8FB2CC"/><path d="M-30 -60L-60 -10M-60 -10l-14 4" stroke="#26323A" stroke-width="4" stroke-linecap="round"/></g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><path d="M-45 50V0A45 45 0 0 1 45 0V50" stroke="#8A6A50" stroke-width="18" fill="none" stroke-linecap="round"/>${[-1, 1].map(k => [0, 1, 2].map(i => `<circle cx="${k * 45}" cy="${8 + i * 16}" r="3.5" fill="#F3F1EA"/>`).join('')).join('')}</g>`;
      return { tint: '#F3F1EA', road: 'trail', svg: svg(s) }; },
    // 6 · Psicoanálisis: diván y iceberg
    6: () => { let s = `<rect width="400" height="600" fill="#EAF0F5"/>`;
      s += `<g opacity=".5" transform="translate(290 160)"><path d="M-90 30H90" stroke="#5B87A6" stroke-width="3"/><path d="M-30 30L0 -40L35 30Z" fill="#F7FBFD" stroke="#9DC3DA" stroke-width="3"/><path d="M-60 30C-70 80 -20 120 10 115C50 110 80 70 60 30Z" fill="#2D5A7B"/></g>`;
      s += `<g opacity=".45" transform="translate(95 480)"><rect x="-75" y="-10" width="150" height="34" rx="12" fill="#7A5BA8"/><path d="M-75 0C-90 -30 -80 -55 -55 -50C-45 -48 -45 -30 -45 -10" fill="#7A5BA8"/><rect x="-62" y="-26" width="34" height="16" rx="7" fill="#E8D2B6"/><path d="M-65 24V44M65 24V44" stroke="#5B4636" stroke-width="6"/></g>`;
      return { tint: '#EAF0F5', road: 'water', svg: svg(s) }; },
    // 7 · Gestalt: puntos agrupados y figura‑fondo
    7: () => { let s = `<rect width="400" height="600" fill="#F2F0F8"/>`;
      s += `<g opacity=".5">${[0, 1, 2].map(g => [0, 1].map(c => [0, 1, 2].map(r => `<circle cx="${200 + g * 62 + c * 18}" cy="${90 + r * 34}" r="8" fill="${['#2D5A7B', '#C8553D', '#5FA47A'][g]}"/>`).join('')).join('')).join('')}<circle cx="250" cy="250" r="34" fill="none" stroke="#26323A" stroke-width="6" stroke-dasharray="40 14"/></g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><rect x="-60" y="-60" width="120" height="120" fill="#26323A"/><path d="M-22 -60C-22 -40 -8 -32 -10 -18C-12 -6 -24 -2 -18 10C-12 20 -20 34 -24 60H24C20 34 12 20 18 10C24 -2 12 -6 10 -18C8 -32 22 -40 22 -60Z" fill="#F2F0F8"/></g>`;
      return { tint: '#F2F0F8', road: 'dots', svg: svg(s) }; },
    // 8 · Estructuralismo y funcionalismo: tabla de elementos y corriente de conciencia
    8: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".5">${['Se', 'Im', 'Af', 'At', 'Vo', 'Me'].map((t, i) => `<rect x="${205 + (i % 3) * 58}" y="${80 + Math.floor(i / 3) * 62}" width="50" height="54" rx="6" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8', '#C8553D', '#3E8E9B'][i]}"/><text x="${230 + (i % 3) * 58}" y="${115 + Math.floor(i / 3) * 62}" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">${t}</text>`).join('')}</g>`;
      s += sine(20, 470, 170, 18, 2, '#2D5A7B', 6, .45) + sine(20, 500, 170, 14, 2.5, '#5FA47A', 5, .4);
      return { tint: '#EEF3F8', road: 'grid', svg: svg(s) }; },
    // 9 · Conductismo clásico: caja problema y rata blanca
    9: () => { let s = `<rect width="400" height="600" fill="#F6F1EA"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><rect x="-85" y="-70" width="170" height="140" fill="none" stroke="#8A6A50" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-62 + i * 21} -70V70" stroke="#8A6A50" stroke-width="3"/>`).join('')}<path d="M-10 -70V-10" stroke="#C8553D" stroke-width="4"/><circle cx="-10" cy="-6" r="7" fill="#C8553D"/><circle cx="99" cy="50" r="9" fill="#5FA47A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 485)"><ellipse rx="52" ry="26" fill="#C9D4DC"/><circle cx="48" cy="-12" r="18" fill="#C9D4DC"/><circle cx="44" cy="-30" r="9" fill="#F2B6A8"/><circle cx="58" cy="-14" r="3" fill="#26323A"/><path d="M-50 6C-80 14 -90 40 -70 50" stroke="#F2B6A8" stroke-width="5" fill="none"/></g>`;
      return { tint: '#F6F1EA', road: 'maze', svg: svg(s) }; },
    // 10 · Neoconductismo: laberinto y ecuación de Hull
    10: () => { let s = `<rect width="400" height="600" fill="#EDF3F0"/>`;
      s += `<g opacity=".5" transform="translate(290 170)" fill="none" stroke="#2D5A7B" stroke-width="7" stroke-linecap="round"><path d="M-90 -80H90V80H-90V-40M-60 -50H60V50H-30M-60 -50V50M30 -20H-30V20H30"/><circle cx="0" cy="0" r="7" fill="#E0A83A" stroke="none"/></g>`;
      s += `<g opacity=".5" transform="translate(95 480)"><rect x="-80" y="-30" width="160" height="60" rx="12" fill="#5FA47A"/><text x="0" y="9" text-anchor="middle" font-size="24" font-weight="700" fill="#fff">E = H × D</text></g>`;
      return { tint: '#EDF3F0', road: 'maze', svg: svg(s) }; },
    // 11 · Skinner: palanca y registro acumulativo
    11: () => { let s = paper('#F2F4F7', '#E1E6EC', 30); let d = 'M190 240'; for (let i = 0; i < 6; i++) d += `h22l12 -26`;
      s += `<path d="${d}" stroke="#2D5A7B" stroke-width="5" fill="none" opacity=".55"/><path d="M190 90V245H400" fill="none" stroke="#26323A" stroke-width="3" opacity=".4"/>`;
      s += `<g opacity=".45" transform="translate(95 475)"><rect x="-70" y="-60" width="140" height="120" rx="8" fill="#8FB2CC"/><rect x="-40" y="-10" width="50" height="10" rx="3" fill="#26323A"/><rect x="30" y="20" width="26" height="20" rx="4" fill="#E0A83A"/><circle cx="40" cy="-34" r="10" fill="#C8553D"/></g>`;
      return { tint: '#F2F4F7', road: 'bars', svg: svg(s) }; },
    // 12 · Revolución cognitiva: diagrama de flujo y fragmentos
    12: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".5">${[0, 1, 2].map(i => `<rect x="${215}" y="${70 + i * 75}" width="130" height="48" rx="10" fill="${['#E0A83A', '#2D5A7B', '#5FA47A'][i]}"/>` + (i < 2 ? `<path d="M280 ${120 + i * 75}v20" stroke="#26323A" stroke-width="4"/><path d="M272 ${132 + i * 75}l8 10 8-10" fill="#26323A"/>` : '')).join('')}</g>`;
      s += `<g opacity=".45">${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${40 + (i % 4) * 34}" cy="${450 + Math.floor(i / 4) * 34}" r="13" fill="${i < 4 ? '#C8553D' : '#B0BCC6'}"/>`).join('')}</g>`;
      return { tint: '#EEF3F8', road: 'chain', svg: svg(s) }; },
    // 13 · Psicoanálisis posfreudiano: árbol de ramas y madre con bebé
    13: () => { let s = `<rect width="400" height="600" fill="#F4F0F7"/>`;
      s += `<g opacity=".5" stroke="#5B4636" stroke-linecap="round" fill="none"><path d="M290 280V170" stroke-width="12"/><path d="M290 190L230 120M290 180L350 110M290 170L270 80M290 175L320 70" stroke-width="7"/></g>${[[230, 120, '#5FA47A'], [350, 110, '#C8553D'], [270, 80, '#7A5BA8'], [320, 70, '#E0A83A']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="22" fill="${c}" opacity=".5"/>`).join('')}`;
      s += pers(85, 500, 2.2, '#7A5BA8', .45) + pers(125, 515, 1.1, '#E0A83A', .5);
      return { tint: '#F4F0F7', road: 'vine', svg: svg(s) }; },
    // 14 · Humanismo: escalera de necesidades y sol
    14: () => { let s = `<rect width="400" height="600" fill="#FBF1E8"/>`;
      s += `<g opacity=".5">${[0, 1, 2, 3, 4].map(i => `<rect x="${200 + i * 30}" y="${250 - i * 36}" width="60" height="30" rx="4" fill="${['#2D5A7B', '#3E8E9B', '#5FA47A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><circle r="34" fill="#E0A83A"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<path d="M${f(Math.cos(a) * 44)} ${f(Math.sin(a) * 44)}L${f(Math.cos(a) * 62)} ${f(Math.sin(a) * 62)}" stroke="#E0A83A" stroke-width="6" stroke-linecap="round"/>`; }).join('')}</g>` + heart(150, 420, 1.6, '#C8553D', .45);
      return { tint: '#FBF1E8', road: 'ribbon', svg: svg(s) }; },
    // 15 · Profesión en España: documento con sello y microscopio
    15: () => { let s = `<rect width="400" height="600" fill="#F7F1E6"/>`;
      s += `<g opacity=".5" transform="translate(290 170) rotate(6)"><rect x="-70" y="-90" width="140" height="180" rx="6" fill="#FFFDF8" stroke="#8A6A50" stroke-width="4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-50 ${-60 + i * 24}H50" stroke="#C9B79A" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle cx="35" cy="60" r="22" fill="#C8553D"/><circle cx="35" cy="60" r="14" fill="none" stroke="#F7F1E6" stroke-width="3"/></g>`;
      s += `<g opacity=".45" transform="translate(95 480)" fill="#2D5A7B"><rect x="-55" y="40" width="110" height="14" rx="4"/><path d="M-10 40V20H10V40Z"/><rect x="-14" y="-60" width="20" height="70" rx="6" transform="rotate(-20)"/><rect x="18" y="-10" width="40" height="8" rx="3"/><path d="M30 40C60 20 50 -30 20 -40" stroke="#2D5A7B" stroke-width="10" fill="none"/></g>`;
      return { tint: '#F7F1E6', road: 'street', svg: svg(s) }; },
    // 16 · Ética y deontología: balanza y candado
    16: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".5" transform="translate(290 175)"><path d="M0 -80V80M-40 80h80M-80 -50H80" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><path d="M-80 -50l-24 50h48zM80 -50l-24 50h48z" fill="#E0A83A"/><circle cy="-84" r="9" fill="#26323A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 480)"><path d="M-28 -10V-35A28 28 0 0 1 28 -35V-10" stroke="#2D5A7B" stroke-width="12" fill="none"/><rect x="-46" y="-12" width="92" height="72" rx="10" fill="#2D5A7B"/><circle cy="18" r="9" fill="#EEF3F8"/><path d="M0 22V40" stroke="#EEF3F8" stroke-width="6"/></g>`;
      return { tint: '#EEF3F8', road: 'rope', svg: svg(s) }; }
  };
  // ---------- escenarios de Psicología Social ----------
  const SO = {
    // 1 · Qué es la psicología social: ruedas de bicicleta (Triplett) y un corro de personas
    1: () => { const r = rng(301); let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".45" stroke="#2D5A7B" stroke-width="5" fill="none"><circle cx="250" cy="170" r="46"/><circle cx="350" cy="170" r="46"/><path d="M250 170l40-60h44l16 60M290 110l-12-20M280 90h22M334 110l-4-14"/></g>`;
      s += `<g opacity=".5">${[0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2; return pers(f(100 + Math.cos(a) * 52), f(490 + Math.sin(a) * 34), .75, ['#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8'][i % 4], 1); }).join('')}</g>`;
      s += dots(r, 14, '#9DB4C8', 2, 5, .35);
      return { tint: '#EEF3F8', road: 'dots', svg: svg(s) }; },
    // 2 · Cómo investiga: matraz de laboratorio y un gráfico de tamaños del efecto
    2: () => { let s = paper('#F3F6F2', '#DCE6DA', 25);
      s += `<g opacity=".5" transform="translate(300 160)"><path d="M-70 70H70" stroke="#26323A" stroke-width="3"/>${[[-55, 14], [-25, 18], [5, 70], [35, 110]].map(([y, w], i) => `<path d="M-70 ${y}h${w}" stroke="${['#C8553D', '#C8553D', '#5FA47A', '#5FA47A'][i]}" stroke-width="4"/><circle cx="${-70 + w}" cy="${y}" r="8" fill="${['#C8553D', '#C8553D', '#5FA47A', '#5FA47A'][i]}"/>`).join('')}<path d="M-70 -80V70" stroke="#26323A" stroke-width="3"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M-18 -60V-20L-50 40A10 10 0 0 0 -41 55H41A10 10 0 0 0 50 40L18 -20V-60" fill="#FFFFFF" stroke="#2D5A7B" stroke-width="5"/><path d="M-36 20H36L46 40A8 8 0 0 1 39 50H-39A8 8 0 0 1 -46 40Z" fill="#E0A83A"/><path d="M-26 -60H26" stroke="#2D5A7B" stroke-width="6" stroke-linecap="round"/></g>`;
      return { tint: '#F3F6F2', road: 'ruler', svg: svg(s) }; },
    // 3 · Esquemas y heurísticos: carpetas mentales y un ancla
    3: () => { let s = `<rect width="400" height="600" fill="#F6F1E8"/>`;
      s += card(300, 130, 120, 84, -8, '#7A5BA8', .45, 3) + card(270, 210, 120, 84, 6, '#2D5A7B', .45, 3);
      s += `<g opacity=".45" transform="translate(95 470)" stroke="#26323A" stroke-width="7" fill="none" stroke-linecap="round"><circle cy="-62" r="12"/><path d="M0 -50V50M-28 -28H28M-52 20Q-46 54 0 54Q46 54 52 20"/><path d="M-60 26l8 -10l10 10M60 26l-8 -10l-10 10"/></g>`;
      return { tint: '#F6F1E8', road: 'chain', svg: svg(s) }; },
    // 4 · Impresiones, afecto y motivación: un rostro cálido (sol) frente a uno frío (copo)
    4: () => { let s = `<rect width="400" height="600" fill="#FDF3EC"/>`;
      s += face(290, 160, 58, 'joy', '#C8553D', .5);
      s += `<g opacity=".45" stroke="#E0A83A" stroke-width="6" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<path d="M${f(290 + Math.cos(a) * 74)} ${f(160 + Math.sin(a) * 74)}L${f(290 + Math.cos(a) * 92)} ${f(160 + Math.sin(a) * 92)}"/>`; }).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 475)" stroke="#2D5A7B" stroke-width="6" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -50V50" transform="rotate(${a})"/><path d="M-12 -38L0 -26L12 -38M-12 38L0 26L12 38" fill="none" transform="rotate(${a})"/>`).join('')}</g>`;
      return { tint: '#FDF3EC', road: 'ribbon', svg: svg(s) }; },
    // 5 · Teorías de la atribución: lupa sobre una persona y signos de interrogación
    5: () => { let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += pers(285, 170, 1.4, '#2D5A7B', .4);
      s += `<g opacity=".5"><circle cx="295" cy="140" r="62" fill="none" stroke="#26323A" stroke-width="8"/><path d="M340 186l46 46" stroke="#26323A" stroke-width="14" stroke-linecap="round"/></g>`;
      s += `<g opacity=".45" font-family="Georgia,serif" font-weight="700" fill="#C8553D"><text x="60" y="500" font-size="90">?</text><text x="112" y="470" font-size="60" fill="#E0A83A">?</text><text x="140" y="530" font-size="44" fill="#7A5BA8">?</text></g>`;
      return { tint: '#EEF2F7', road: 'crumbs', svg: svg(s) }; },
    // 6 · Sesgos de atribución: balanza inclinada hacia la persona y espejo
    6: () => { let s = `<rect width="400" height="600" fill="#F4F0F8"/>`;
      s += `<g opacity=".5" transform="translate(272 170) rotate(-12)"><path d="M0 -10V90M-40 90h80" stroke="#26323A" stroke-width="6" stroke-linecap="round" transform="rotate(12)"/><path d="M-90 -10H90" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><path d="M-90 -10l-24 46h48zM90 -10l-24 46h48z" fill="#E0A83A"/></g>`;
      s += pers(204, 164, .7, '#C8553D', .55);
      s += `<g opacity=".45" transform="translate(95 470)"><ellipse rx="52" ry="70" fill="#D9E4EE" stroke="#7A5BA8" stroke-width="7"/><path d="M-20 -30q20 -14 30 6" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M0 70v30M-30 100h60" stroke="#7A5BA8" stroke-width="7" stroke-linecap="round"/></g>`;
      return { tint: '#F4F0F8', road: 'pegs', svg: svg(s) }; },
    // 7 · El autoconcepto: persona ante un espejo con su reflejo
    7: () => { let s = `<rect width="400" height="600" fill="#EAF4F2"/>`;
      s += `<g opacity=".5"><rect x="250" y="70" width="120" height="190" rx="60" fill="#D7ECE7" stroke="#3E8E9B" stroke-width="7"/></g>` + pers(310, 190, 1.1, '#5FA47A', .35) + pers(215, 205, 1.1, '#2D5A7B', .5);
      s += bubble(50, 430, 120, 54, '#7A5BA8', .4) + `<g opacity=".55" fill="#FFFFFF"><circle cx="86" cy="457" r="6"/><circle cx="110" cy="457" r="6"/><circle cx="134" cy="457" r="6"/></g>`;
      return { tint: '#EAF4F2', road: 'wave', svg: svg(s) }; },
    // 8 · Identidad social: dos grupos con banderines de distinto color
    8: () => { const r = rng(308); let s = `<rect width="400" height="600" fill="#F7F3EA"/>`;
      s += crowd(r, 6, 220, 150, 150, 90, ['#2D5A7B'], .7, .45) + `<g opacity=".5"><path d="M300 60V140" stroke="#26323A" stroke-width="4"/><path d="M300 62l50 16l-50 16z" fill="#2D5A7B"/></g>`;
      s += crowd(r, 5, 40, 470, 120, 70, ['#C8553D'], .7, .45) + `<g opacity=".5"><path d="M100 390V460" stroke="#26323A" stroke-width="4"/><path d="M100 392l46 15l-46 15z" fill="#C8553D"/></g>`;
      return { tint: '#F7F3EA', road: 'talk', svg: svg(s) }; },
    // 9 · Actitudes y su medida: escala Likert y pulgar arriba
    9: () => { let s = `<rect width="400" height="600" fill="#EEF4FA"/>`;
      s += `<g opacity=".5"><path d="M210 150H380" stroke="#26323A" stroke-width="4"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${215 + i * 40}" cy="150" r="14" fill="${i === 3 ? '#5FA47A' : '#FFFFFF'}" stroke="#2D5A7B" stroke-width="4"/>`).join('')}</g>`;
      s += `<g opacity=".5"><path d="M210 220H380" stroke="#26323A" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${206 + i * 26}" y="210" width="18" height="18" rx="3" fill="${i === 5 ? '#E0A83A' : '#FFFFFF'}" stroke="#7A5BA8" stroke-width="3"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 475)" fill="#5FA47A"><rect x="-46" y="-6" width="26" height="60" rx="6"/><path d="M-14 -6L4 -54Q14 -64 22 -50L16 -12H44Q58 -10 54 4L44 46Q40 56 28 56H-14Z"/></g>`;
      return { tint: '#EEF4FA', road: 'grid', svg: svg(s) }; },
    // 10 · De la actitud a la conducta: carta de respuesta y huellas que se alejan
    10: () => { let s = `<rect width="400" height="600" fill="#F6F2EC"/>`;
      s += `<g opacity=".5" transform="translate(295 165) rotate(-6)"><rect x="-80" y="-56" width="160" height="112" rx="8" fill="#FFFFFF" stroke="#C8553D" stroke-width="5"/><path d="M-80 -56L0 10L80 -56" fill="none" stroke="#C8553D" stroke-width="5"/></g>`;
      s += `<g opacity=".45" fill="#2D5A7B">${[[60, 560, -10], [100, 520, 8], [76, 470, -10], [120, 430, 8]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="20" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`;
      return { tint: '#F6F2EC', road: 'trail', svg: svg(s) }; },
    // 11 · Disonancia cognitiva: monedas de 1 y 20 y una onda tensa
    11: () => { let s = `<rect width="400" height="600" fill="#FBF3E6"/>`;
      s += `<g opacity=".5" font-family="Helvetica,Arial,sans-serif" font-weight="700" text-anchor="middle"><circle cx="250" cy="130" r="40" fill="#E0A83A"/><text x="250" y="144" font-size="38" fill="#FFFFFF">1</text><circle cx="335" cy="200" r="52" fill="#C8553D"/><text x="335" y="216" font-size="42" fill="#FFFFFF">20</text></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M-70 0L-50 -30L-30 28L-10 -36L10 30L30 -26L50 22L70 0" stroke="#7A5BA8" stroke-width="7" fill="none" stroke-linejoin="round"/><circle cx="-70" cy="0" r="8" fill="#26323A"/><circle cx="70" cy="0" r="8" fill="#26323A"/></g>`;
      return { tint: '#FBF3E6', road: 'chain', svg: svg(s) }; },
    // 12 · Persuasión: megáfono y bocadillos
    12: () => { let s = `<rect width="400" height="600" fill="#EFF5EE"/>`;
      s += `<g opacity=".5" transform="translate(290 160) rotate(-14)"><path d="M-70 -22L30 -60V60L-70 22Z" fill="#C8553D"/><rect x="-92" y="-24" width="24" height="48" rx="6" fill="#26323A"/><path d="M-60 22l8 40h20l-6 -34" fill="#26323A"/><path d="M48 -40q30 40 0 80M66 -60q46 60 0 120" stroke="#E0A83A" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      s += bubble(40, 420, 130, 56, '#2D5A7B', .4) + bubble(100, 500, 110, 50, '#5FA47A', .4, 'r');
      return { tint: '#EFF5EE', road: 'talk', svg: svg(s) }; },
    // 13 · Estereotipos: cuadrícula de calidez y competencia con figuras
    13: () => { let s = `<rect width="400" height="600" fill="#F3F1F8"/>`;
      s += `<g opacity=".45"><rect x="210" y="60" width="80" height="80" fill="#E0A83A"/><rect x="292" y="60" width="80" height="80" fill="#5FA47A"/><rect x="210" y="142" width="80" height="80" fill="#C8553D"/><rect x="292" y="142" width="80" height="80" fill="#7A5BA8"/></g>`;
      s += pers(250, 115, .55, '#FFFFFF', .7) + pers(332, 115, .55, '#FFFFFF', .7) + pers(250, 197, .55, '#FFFFFF', .7) + pers(332, 197, .55, '#FFFFFF', .7);
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-60" y="-50" width="120" height="100" rx="10" fill="#FFFFFF" stroke="#26323A" stroke-width="5"/><path d="M-40 -20h80M-40 0h60M-40 20h70" stroke="#2D5A7B" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="-50" r="16" fill="#C8553D"/></g>`;
      return { tint: '#F3F1F8', road: 'grid', svg: svg(s) }; },
    // 14 · Prejuicio y discriminación: un muro y un puente que une dos grupos
    14: () => { const r = rng(314); let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += `<g opacity=".45">${[0, 1, 2, 3, 4].map(row => [0, 1, 2, 3].map(c => `<rect x="${210 + c * 42 + (row % 2) * 21}" y="${80 + row * 26}" width="38" height="22" rx="3" fill="#C8553D"/>`).join('')).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 480)"><path d="M-80 20Q0 -50 80 20" stroke="#5FA47A" stroke-width="10" fill="none"/><path d="M-80 20H80" stroke="#26323A" stroke-width="5"/>${[-50, -25, 0, 25, 50].map(x => `<path d="M${x} 20V${f(20 - (1 - (x / 80) * (x / 80)) * 35)}" stroke="#5FA47A" stroke-width="3"/>`).join('')}</g>` + pers(30, 500, .5, '#2D5A7B', .45) + pers(160, 500, .5, '#E0A83A', .45);
      return { tint: '#EEF2F7', road: 'street', svg: svg(s) }; },
    // 15 · Influencia social y grupos: las líneas de Asch y una fila de cómplices
    15: () => { let s = `<rect width="400" height="600" fill="#F2F5F9"/>`;
      s += `<g opacity=".55" stroke-linecap="round" stroke-width="8"><path d="M230 230V110" stroke="#26323A"/><path d="M300 230V150" stroke="#2D5A7B"/><path d="M335 230V110" stroke="#5FA47A"/><path d="M370 230V80" stroke="#2D5A7B"/></g>`;
      s += [0, 1, 2, 3].map(i => pers(50 + i * 34, 500, .62, '#8A949B', .45)).join('') + pers(186, 500, .62, '#C8553D', .55);
      s += bubble(40, 400, 100, 44, '#8A949B', .35);
      return { tint: '#F2F5F9', road: 'pegs', svg: svg(s) }; },
    // 16 · Agresión, ayuda y atracción: corazones y una mano que ayuda a levantarse
    16: () => { let s = `<rect width="400" height="600" fill="#FCF1F0"/>`;
      s += heart(290, 150, 3.4, '#C8553D', .45) + heart(352, 92, 1.8, '#E0A83A', .45) + heart(232, 230, 1.4, '#7A5BA8', .4);
      s += pers(70, 500, .75, '#2D5A7B', .5) + `<g opacity=".5" transform="translate(140 490) rotate(25)">${pers(0, 0, .75, '#5FA47A', 1)}</g><path d="M86 470Q110 456 128 470" stroke="#26323A" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>`;
      return { tint: '#FCF1F0', road: 'rope', svg: svg(s) }; }
  };
  // ---------- Evaluación Psicológica I ----------
  const clip = (x, y, s, col, op, lines) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><rect x="-44" y="-58" width="88" height="116" rx="8" fill="#fff" stroke="${col}" stroke-width="5"/><rect x="-18" y="-66" width="36" height="16" rx="5" fill="${col}"/>${Array.from({ length: lines || 4 }, (_, i) => `<path d="M-28 ${-30 + i * 18}H${18 - (i % 2) * 14}" stroke="${col}" stroke-width="5" stroke-linecap="round" opacity=".6"/><path d="M24 ${-34 + i * 18}l5 5l9 -10" stroke="#5FA47A" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  const lens = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><circle r="34" fill="#fff" stroke="${col}" stroke-width="7"/><path d="M24 24L58 58" stroke="${col}" stroke-width="11" stroke-linecap="round"/></g>`;
  const scale2 = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"><path d="M0 -60V60M-40 60H40M-70 -40H70"/><path d="M-70 -40L-90 10H-50Z M70 -40L50 10H90Z" fill="${col}" fill-opacity=".25"/><circle cy="-64" r="7" fill="${col}"/></g>`;
  const eye2 = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><path d="M-60 0Q0 -42 60 0Q0 42 -60 0Z" fill="#fff" stroke="${col}" stroke-width="5"/><circle r="20" fill="${col}"/><circle r="8" fill="#26323A"/></g>`;
  const clock = (x, y, s, col, op, h) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><circle r="46" fill="#fff" stroke="${col}" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 -38V-32" stroke="${col}" stroke-width="3" transform="rotate(${i * 30})"/>`).join('')}<path d="M0 0V-26M0 0L${h || 18} 8" stroke="#26323A" stroke-width="5" stroke-linecap="round"/></g>`;
  const EV1 = {
    // 1 · Qué es evaluar: lupa sobre una persona y una ficha
    1: () => { const r = rng(401); let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += pers(290, 190, 1.6, '#2D5A7B', .45) + lens(320, 170, 1.1, '#C8553D', .5);
      s += clip(95, 470, .9, '#7A5BA8', .5, 4) + dots(r, 12, '#9DB4C8', 2, 5, .35);
      return { tint: '#EEF3F8', road: 'dots', svg: svg(s) }; },
    // 2 · Historia: cronoscopio (reloj) y libro antiguo
    2: () => { let s = paper('#F6F1E8', '#E9DFCD', 25);
      s += clock(300, 160, 1.4, '#C8553D', .5, 20);
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M-60 -40Q-30 -52 0 -40Q30 -52 60 -40V44Q30 32 0 44Q-30 32 -60 44Z" fill="#fff" stroke="#2D5A7B" stroke-width="5"/><path d="M0 -40V44" stroke="#2D5A7B" stroke-width="4"/>${[-24, -10, 4, 18].map(y => `<path d="M-48 ${y}H-12M12 ${y}H48" stroke="#E0A83A" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
      return { tint: '#F6F1E8', road: 'ink', svg: svg(s) }; },
    // 3 · Modelos: seis piezas de distinto color y un rompecabezas
    3: () => { let s = `<rect width="400" height="600" fill="#F2EDF8"/>`;
      const C = ['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8', '#26323A'];
      s += `<g opacity=".45">${C.map((c, i) => `<rect x="${220 + (i % 3) * 52}" y="${110 + Math.floor(i / 3) * 52}" width="44" height="44" rx="10" fill="${c}"/>`).join('')}</g>`;
      s += card(95, 470, 120, 84, -6, '#2D5A7B', .45, 3);
      return { tint: '#F2EDF8', road: 'pegs', svg: svg(s) }; },
    // 4 · Disyuntivas y conducta: balanza y cadena E-O-R-K-C
    4: () => { let s = `<rect width="400" height="600" fill="#EAF4EE"/>`;
      s += scale2(290, 170, 1.0, '#2D5A7B', .5);
      s += `<g opacity=".5" transform="translate(30 470)">${['E', 'O', 'R', 'K', 'C'].map((t, i) => `<circle cx="${i * 34}" cy="0" r="14" fill="${['#2D5A7B', '#7A5BA8', '#C8553D', '#E0A83A', '#5FA47A'][i]}"/><text x="${i * 34}" y="5" text-anchor="middle" font-size="14" font-family="sans-serif" font-weight="700" fill="#fff">${t}</text>`).join('')}</g>`;
      return { tint: '#EAF4EE', road: 'chain', svg: svg(s) }; },
    // 5 · Proceso: diagrama de flujo con flecha de vuelta
    5: () => { let s = paper('#EEF3F8', '#DCE5EE', 25);
      s += `<g opacity=".5" transform="translate(290 170)">${[-80, -27, 27, 80].map((y, i) => `<rect x="-52" y="${y - 18}" width="104" height="36" rx="10" fill="${['#2D5A7B', '#7A5BA8', '#C8553D', '#5FA47A'][i]}"/>`).join('')}<path d="M0 -62V-45M0 -9V9M0 45V62" stroke="#26323A" stroke-width="4"/><path d="M52 27Q86 0 52 -27" stroke="#E0A83A" stroke-width="5" fill="none"/></g>`;
      s += clip(95, 470, .85, '#2D5A7B', .45, 4);
      return { tint: '#EEF3F8', road: 'trail', svg: svg(s) }; },
    // 6 · Juicio clínico: cerebro con interrogantes y una regla actuarial
    6: () => { let s = `<rect width="400" height="600" fill="#FBEDEA"/>`;
      s += `<g opacity=".45" transform="translate(300 160)"><ellipse rx="70" ry="52" fill="#fff" stroke="#C8553D" stroke-width="6"/><path d="M0 -50V50M-40 -20Q-20 0 -40 20M40 -20Q20 0 40 20" stroke="#C8553D" stroke-width="5" fill="none"/></g>`;
      s += `<g opacity=".5" font-family="sans-serif" font-weight="700" fill="#7A5BA8">${[[230, 100, 30], [360, 90, 26], [370, 230, 22]].map(([x, y, z]) => `<text x="${x}" y="${y}" font-size="${z}">?</text>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-70" y="-14" width="140" height="28" rx="6" fill="#E0A83A"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${-62 + i * 10.3} -14V${i % 2 ? -4 : 2}" stroke="#26323A" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#FBEDEA', road: 'ruler', svg: svg(s) }; },
    // 7 · Informe: documento firmado y bocadillo de devolución
    7: () => { let s = `<rect width="400" height="600" fill="#F6F1E8"/>`;
      s += card(300, 170, 150, 190, 5, '#2D5A7B', .5, 8) + `<path d="M250 250q12 -14 24 0t24 0" stroke="#C8553D" stroke-width="4" fill="none" opacity=".5" transform="rotate(5 300 170)"/>`;
      s += bubble(40, 430, 120, 64, '#5FA47A', .45);
      return { tint: '#F6F1E8', road: 'talk', svg: svg(s) }; },
    // 8 · Ética: candado y escudo
    8: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".45" transform="translate(300 170)"><path d="M-36 -10V-40A36 36 0 0 1 36 -40V-10" stroke="#2D5A7B" stroke-width="12" fill="none"/><rect x="-56" y="-14" width="112" height="90" rx="14" fill="#2D5A7B"/><circle cy="24" r="12" fill="#fff"/><path d="M0 30V52" stroke="#fff" stroke-width="7"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M0 -60L50 -40V0Q50 40 0 60Q-50 40 -50 0V-40Z" fill="#5FA47A"/><path d="M-20 0l14 14l26 -28" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#EEF3F8', road: 'rope', svg: svg(s) }; },
    // 9 · Fiabilidad: diana con impactos agrupados y curva normal
    9: () => { let s = paper('#EAF4EE', '#D7E8DC', 25);
      s += `<g opacity=".5" transform="translate(300 170)">${[70, 50, 30, 12].map((rr, i) => `<circle r="${rr}" fill="${i % 2 ? '#fff' : '#C8553D'}" stroke="#C8553D" stroke-width="3"/>`).join('')}${[[8, -6], [-4, 6], [10, 8], [-8, -4]].map(([a, b]) => `<circle cx="${a + 28}" cy="${b - 24}" r="5" fill="#26323A"/>`).join('')}</g>`;
      s += bell(20, 510, 160, 90, '#2D5A7B', 5, .5, 'rgba(45,90,123,.15)');
      return { tint: '#EAF4EE', road: 'bars', svg: svg(s) }; },
    // 10 · Validez: diana centrada y sello de calidad
    10: () => { let s = `<rect width="400" height="600" fill="#F2EDF8"/>`;
      s += `<g opacity=".5" transform="translate(300 170)">${[70, 50, 30, 12].map((rr, i) => `<circle r="${rr}" fill="${i % 2 ? '#fff' : '#7A5BA8'}" stroke="#7A5BA8" stroke-width="3"/>`).join('')}${[[3, -4], [-4, 3], [5, 4], [-2, -5]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#26323A"/>`).join('')}</g>`;
      s += star(95, 470, 56, '#E0A83A', .45) + `<path d="M75 470l14 14l26 -28" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`;
      return { tint: '#F2EDF8', road: 'grid', svg: svg(s) }; },
    // 11 · Entrevista: dos personas conversando
    11: () => { let s = `<rect width="400" height="600" fill="#FDF3EC"/>`;
      s += pers(250, 200, 1.4, '#2D5A7B', .45) + pers(340, 210, 1.3, '#C8553D', .45) + bubble(230, 70, 110, 52, '#E0A83A', .45) + bubble(290, 110, 90, 44, '#5FA47A', .4, 'r');
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M-60 -50H60L12 10V50H-12V10Z" fill="#7A5BA8"/></g>`;
      return { tint: '#FDF3EC', road: 'talk', svg: svg(s) }; },
    // 12 · Tipos de entrevista: micrófono-grabadora y maletín
    12: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += `<g opacity=".45" transform="translate(300 170)"><rect x="-26" y="-70" width="52" height="90" rx="26" fill="#2D5A7B"/><path d="M-44 0A44 44 0 0 0 44 0M0 44V74M-26 74H26" stroke="#2D5A7B" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-60" y="-34" width="120" height="78" rx="10" fill="#C8553D"/><path d="M-22 -34V-50H22V-34" stroke="#C8553D" stroke-width="7" fill="none"/><path d="M-60 0H60" stroke="#fff" stroke-width="4"/></g>`;
      return { tint: '#EEF3F8', road: 'street', svg: svg(s) }; },
    // 13 · Observación: ojo y hoja de registro
    13: () => { let s = paper('#EAF4EE', '#D7E8DC', 25);
      s += eye2(300, 160, 1.4, '#5FA47A', .5);
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-64" y="-50" width="128" height="100" rx="8" fill="#fff" stroke="#2D5A7B" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-64 + i * 21.3} -50V50" stroke="#2D5A7B" stroke-width="2"/>`).join('')}${[[0, 0], [2, 1], [3, 0], [4, 2], [1, 2]].map(([c, rr]) => `<path d="M${-56 + c * 21.3} ${-38 + rr * 30}l10 10" stroke="#C8553D" stroke-width="4"/>`).join('')}</g>`;
      return { tint: '#EAF4EE', road: 'scan', svg: svg(s) }; },
    // 14 · Muestreo: cronómetro e intervalos
    14: () => { let s = `<rect width="400" height="600" fill="#F6F1E8"/>`;
      s += clock(300, 170, 1.5, '#2D5A7B', .5, 24);
      s += `<g opacity=".5" transform="translate(30 470)">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 24}" y="-20" width="20" height="40" rx="4" fill="${[1, 0, 1, 1, 0, 1][i] ? '#E0A83A' : '#fff'}" stroke="#E0A83A" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#F6F1E8', road: 'dots', svg: svg(s) }; },
    // 15 · Autoinforme: cuestionario con casillas y lápiz
    15: () => { let s = `<rect width="400" height="600" fill="#FBEDEA"/>`;
      s += clip(300, 170, 1.3, '#C8553D', .5, 5);
      s += `<g opacity=".45" transform="translate(95 470) rotate(-35)"><rect x="-10" y="-70" width="20" height="120" fill="#E0A83A"/><path d="M-10 50L0 72L10 50Z" fill="#26323A"/><rect x="-10" y="-80" width="20" height="12" fill="#C8553D"/></g>`;
      return { tint: '#FBEDEA', road: 'crumbs', svg: svg(s) }; },
    // 16 · Tipos de autoinforme: diario y bocadillo de pensamiento
    16: () => { let s = `<rect width="400" height="600" fill="#F2EDF8"/>`;
      s += `<g opacity=".45" transform="translate(300 170)"><rect x="-60" y="-76" width="120" height="152" rx="10" fill="#7A5BA8"/><rect x="-46" y="-62" width="92" height="124" rx="6" fill="#fff"/>${[-40, -22, -4, 14, 32].map(y => `<path d="M-34 ${y}H34" stroke="#7A5BA8" stroke-width="4" stroke-linecap="round" opacity=".6"/>`).join('')}</g>`;
      s += `<g opacity=".45"><ellipse cx="110" cy="460" rx="58" ry="38" fill="#5FA47A"/><circle cx="60" cy="512" r="12" fill="#5FA47A"/><circle cx="44" cy="536" r="7" fill="#5FA47A"/></g>`;
      return { tint: '#F2EDF8', road: 'vine', svg: svg(s) }; },
  };

  // ---------- Evaluación Psicológica II ----------
  const blot = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}" fill="${col}"><path d="M0 -50C-14 -30 -40 -44 -54 -20C-66 0 -40 8 -50 28C-58 46 -24 50 -12 36C-6 50 0 56 0 56C0 56 6 50 12 36C24 50 58 46 50 28C40 8 66 0 54 -20C40 -44 14 -30 0 -50Z"/></g>`;
  const brain = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><path d="M-62 10C-70 -30 -40 -60 -6 -56C20 -70 64 -50 64 -10C76 14 54 44 24 40C10 56 -30 54 -40 36C-60 36 -66 24 -62 10Z" fill="${col}"/><path d="M-40 -20Q-20 -36 0 -18Q20 -36 40 -14M-44 12Q-20 -2 0 16Q22 0 44 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  const hexa = (x, y, r, cols, op) => `<g opacity="${op || .5}">${cols.map((c, i) => { const a = (150 - i * 60) * Math.PI / 180; return `<circle cx="${f(x + Math.cos(a) * r)}" cy="${f(y - Math.sin(a) * r)}" r="${f(r * .32)}" fill="${c}"/>`; }).join('')}<path d="${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = (150 - i * 60) * Math.PI / 180; return (i ? 'L' : 'M') + f(x + Math.cos(a) * r) + ' ' + f(y - Math.sin(a) * r); }).join('')}" stroke="#26323A" stroke-width="3" fill="none"/></g>`;
  const EV2 = {
    // 1 · Técnicas objetivas: onda de registro y cronómetro
    1: () => { let s = paper('#EEF3F8', '#DCE5EE', 25);
      s += sine(200, 120, 190, 22, 3, '#C8553D', 5, .5) + sine(200, 200, 190, 12, 6, '#2D5A7B', 4, .45) + sine(200, 260, 190, 30, 1.5, '#5FA47A', 4, .45);
      s += clock(95, 470, 1.1, '#2D5A7B', .45, 16);
      return { tint: '#EEF3F8', road: 'ecg', svg: svg(s) }; },
    // 2 · Técnicas subjetivas: rejilla de colores y escala bipolar
    2: () => { let s = `<rect width="400" height="600" fill="#F2EDF8"/>`;
      const C = ['#2D5A7B', '#7A5BA8', '#C8553D', '#E0A83A', '#5FA47A'];
      s += `<g opacity=".45">${Array.from({ length: 16 }, (_, i) => `<rect x="${230 + (i % 4) * 36}" y="${100 + Math.floor(i / 4) * 36}" width="32" height="32" rx="5" fill="${C[(i * 3) % 5]}"/>`).join('')}</g>`;
      s += `<g opacity=".5" transform="translate(30 470)"><path d="M0 0H140" stroke="#26323A" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${i * 23.3}" cy="0" r="${i === 2 ? 10 : 6}" fill="${i === 2 ? '#C8553D' : '#fff'}" stroke="#26323A" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#F2EDF8', road: 'grid', svg: svg(s) }; },
    // 3 · Proyectivas I: mancha de tinta simétrica inventada y tarjeta
    3: () => { let s = `<rect width="400" height="600" fill="#F6F1E8"/>`;
      s += blot(300, 170, 1.5, '#26323A', .45);
      s += card(95, 470, 110, 80, -8, '#C8553D', .45, 2);
      return { tint: '#F6F1E8', road: 'ink', svg: svg(s) }; },
    // 4 · Proyectivas II: árbol dibujado y casa
    4: () => { let s = `<rect width="400" height="600" fill="#EAF4EE"/>`;
      s += `<g opacity=".45" transform="translate(300 180)"><rect x="-10" y="0" width="20" height="80" fill="#8B5E3C"/><circle cy="-30" r="56" fill="#5FA47A"/><circle cx="-34" cy="-6" r="30" fill="#5FA47A"/><circle cx="36" cy="-4" r="32" fill="#5FA47A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M-50 -10L0 -56L50 -10V50H-50Z" fill="#fff" stroke="#C8553D" stroke-width="5"/><rect x="-12" y="16" width="24" height="34" fill="#C8553D"/><rect x="18" y="-4" width="18" height="18" fill="#E0A83A"/></g>`;
      return { tint: '#EAF4EE', road: 'vine', svg: svg(s) }; },
    // 5 · Teorías de la inteligencia: jerarquía g y engranajes
    5: () => { let s = paper('#EEF3F8', '#DCE5EE', 25);
      s += `<g opacity=".5" transform="translate(300 150)"><circle r="20" fill="#2D5A7B"/>${[-60, -20, 20, 60].map((x, i) => `<path d="M0 18L${x} 70" stroke="#2D5A7B" stroke-width="3"/><circle cx="${x}" cy="80" r="14" fill="${['#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8'][i]}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470)" fill="none" stroke="#7A5BA8" stroke-width="10">${Array.from({ length: 8 }, (_, i) => `<path d="M0 -44V-30" transform="rotate(${i * 45})"/>`).join('')}<circle r="30"/></g>`;
      return { tint: '#EEF3F8', road: 'tract', svg: svg(s) }; },
    // 6 · Historia y efecto Flynn: gráfico ascendente y bombilla
    6: () => { let s = `<rect width="400" height="600" fill="#FDF3EC"/>`;
      s += bars(230, 260, [40, 62, 84, 106, 128, 140], 22, 8, ['#E0A83A', '#E0A83A', '#C8553D', '#C8553D', '#2D5A7B', '#2D5A7B'], .45);
      s += `<g opacity=".45" transform="translate(95 470)"><circle cy="-14" r="36" fill="#E0A83A"/><rect x="-16" y="20" width="32" height="26" rx="4" fill="#26323A"/></g>`;
      return { tint: '#FDF3EC', road: 'bars', svg: svg(s) }; },
    // 7 · Wechsler: campana del CI y bloques
    7: () => { let s = `<rect width="400" height="600" fill="#EAF4EE"/>`;
      s += bell(200, 250, 180, 130, '#2D5A7B', 5, .5, 'rgba(95,164,122,.25)');
      s += `<g opacity=".5" transform="translate(95 470)">${[[-30, 10, '#C8553D'], [10, 10, '#fff'], [-30, -30, '#fff'], [10, -30, '#C8553D']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="38" height="38" fill="${c}" stroke="#C8553D" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#EAF4EE', road: 'ci', svg: svg(s) }; },
    // 8 · Otros tests y aptitudes: matriz con hueco y fichas de dominó
    8: () => { let s = paper('#F2EDF8', '#E3DAF0', 25);
      s += `<g opacity=".5">${Array.from({ length: 9 }, (_, i) => i === 8 ? `<rect x="${236 + (i % 3) * 50}" y="${100 + Math.floor(i / 3) * 50}" width="42" height="42" rx="6" fill="none" stroke="#7A5BA8" stroke-width="4" stroke-dasharray="6 5"/>` : `<rect x="${236 + (i % 3) * 50}" y="${100 + Math.floor(i / 3) * 50}" width="42" height="42" rx="6" fill="#fff" stroke="#7A5BA8" stroke-width="3"/><circle cx="${257 + (i % 3) * 50}" cy="${121 + Math.floor(i / 3) * 50}" r="${5 + (i % 3) * 4}" fill="#7A5BA8"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470) rotate(-12)"><rect x="-24" y="-48" width="48" height="96" rx="8" fill="#fff" stroke="#26323A" stroke-width="4"/><path d="M-24 0H24" stroke="#26323A" stroke-width="3"/>${[[-10, -32], [10, -16], [0, -24], [-10, 16], [10, 32]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#26323A"/>`).join('')}</g>`;
      return { tint: '#F2EDF8', road: 'dice', svg: svg(s) }; },
    // 9 · Autoinformes de personalidad: máscara y casillas V/F
    9: () => { let s = `<rect width="400" height="600" fill="#FBEDEA"/>`;
      s += `<g opacity=".45" transform="translate(300 170)"><path d="M-70 -40Q0 -70 70 -40Q76 20 40 50Q0 70 -40 50Q-76 20 -70 -40Z" fill="#C8553D"/><ellipse cx="-28" cy="-10" rx="16" ry="10" fill="#fff"/><ellipse cx="28" cy="-10" rx="16" ry="10" fill="#fff"/><path d="M-20 26Q0 38 20 26" stroke="#fff" stroke-width="5" fill="none"/></g>`;
      s += clip(95, 470, .85, '#2D5A7B', .45, 4);
      return { tint: '#FBEDEA', road: 'crumbs', svg: svg(s) }; },
    // 10 · Inventarios clínicos: perfil de puntuaciones T
    10: () => { let s = paper('#EEF3F8', '#DCE5EE', 25);
      const pts = [62, 74, 60, 55, 50, 57, 70, 61, 45, 60];
      s += `<g opacity=".5"><path d="M220 130H390" stroke="#C8553D" stroke-width="3" stroke-dasharray="7 5"/><path d="${pts.map((v, i) => (i ? 'L' : 'M') + (226 + i * 18) + ' ' + (250 - (v - 40) * 3)).join('')}" stroke="#2D5A7B" stroke-width="5" fill="none"/>${pts.map((v, i) => `<circle cx="${226 + i * 18}" cy="${250 - (v - 40) * 3}" r="5" fill="#2D5A7B"/>`).join('')}</g>`;
      s += card(95, 470, 110, 80, 6, '#7A5BA8', .45, 3);
      return { tint: '#EEF3F8', road: 'ruler', svg: svg(s) }; },
    // 11 · Modelos dimensionales: cinco barras y estrella de cinco puntas
    11: () => { let s = `<rect width="400" height="600" fill="#EAF4EE"/>`;
      s += bars(240, 250, [120, 70, 140, 95, 60], 24, 8, ['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8'], .45);
      s += star(95, 470, 58, '#7A5BA8', .45);
      return { tint: '#EAF4EE', road: 'spread', svg: svg(s) }; },
    // 12 · Neuropsicología I: cerebro y lámpara de laboratorio
    12: () => { let s = `<rect width="400" height="600" fill="#F6F1E8"/>`;
      s += brain(300, 170, 1.3, '#C8553D', .45);
      s += lens(95, 465, .9, '#2D5A7B', .45);
      return { tint: '#F6F1E8', road: 'gyrus', svg: svg(s) }; },
    // 13 · Cribado y pruebas: reloj dibujado y senda numerada (TMT)
    13: () => { let s = paper('#EEF3F8', '#DCE5EE', 25);
      s += clock(300, 160, 1.4, '#2D5A7B', .5, 20);
      s += `<g opacity=".5" transform="translate(40 440)">${[[0, 0], [60, 30], [20, 60], [90, 80], [50, 110]].map(([x, y], i, a) => (i ? `<path d="M${a[i - 1][0]} ${a[i - 1][1]}L${x} ${y}" stroke="#5FA47A" stroke-width="3"/>` : '') + `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#5FA47A" stroke-width="3"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-family="sans-serif" font-weight="700" fill="#26323A">${i + 1}</text>`).join('')}</g>`;
      return { tint: '#EEF3F8', road: 'trail', svg: svg(s) }; },
    // 14 · Intereses vocacionales: hexágono RIASEC y brújula
    14: () => { let s = `<rect width="400" height="600" fill="#FDF3EC"/>`;
      s += hexa(300, 170, 70, ['#C8553D', '#2D5A7B', '#7A5BA8', '#5FA47A', '#E0A83A', '#3E8E9A'], .5);
      s += `<g opacity=".45" transform="translate(95 470)"><circle r="46" fill="#fff" stroke="#26323A" stroke-width="5"/><path d="M0 -36L10 0L0 36L-10 0Z" fill="#C8553D"/></g>`;
      return { tint: '#FDF3EC', road: 'street', svg: svg(s) }; },
    // 15 · Actitudes: escala de acuerdo y caras
    15: () => { let s = `<rect width="400" height="600" fill="#F2EDF8"/>`;
      s += face(250, 150, 30, 'sad', '#C8553D', .45) + face(320, 150, 30, 'neutral', '#E0A83A', .45) + face(285, 230, 30, 'joy', '#5FA47A', .45);
      s += `<g opacity=".5" transform="translate(30 470)">${[0, 1, 2, 3, 4].map(i => `<circle cx="${i * 34}" cy="0" r="13" fill="${i === 3 ? '#7A5BA8' : '#fff'}" stroke="#7A5BA8" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#F2EDF8', road: 'pegs', svg: svg(s) }; },
    // 16 · Salud y calidad de vida: corazón y línea de pulso
    16: () => { let s = `<rect width="400" height="600" fill="#FBEDEA"/>`;
      s += heart(300, 170, 4.2, '#C8553D', .45);
      s += `<g opacity=".5"><path d="M20 470H70L84 440L100 500L114 455L124 470H180" stroke="#5FA47A" stroke-width="5" fill="none" stroke-linejoin="round"/></g>`;
      return { tint: '#FBEDEA', road: 'ecg', svg: svg(s) }; },
  };

  // ---------- Psicología del Lenguaje ----------
  const LG = {
    // 1 · El lenguaje y su estudio: bocadillos que se responden y un libro abierto
    1: () => { let s = `<rect width="400" height="600" fill="#F1F4F9"/>`;
      s += bubble(200, 80, 150, 64, '#2D5A7B', .45, 'r') + bubble(250, 170, 130, 56, '#5FA47A', .45) + `<g opacity=".5" fill="#fff">${[0, 1, 2].map(i => `<circle cx="${250 + i * 24}" cy="112" r="6"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(90 480)"><path d="M-60 -30Q-30 -44 0 -30Q30 -44 60 -30V36Q30 22 0 36Q-30 22 -60 36Z" fill="#fff" stroke="#7A5BA8" stroke-width="4"/><path d="M0 -30V36" stroke="#7A5BA8" stroke-width="3"/><path d="M-48 -12h36M-48 2h32M-48 16h36M12 -12h36M12 2h30M12 16h36" stroke="#B9A9D4" stroke-width="3"/></g>`;
      return { tint: '#F1F4F9', road: 'talk', svg: svg(s) }; },
    // 2 · Del llanto a las primeras palabras: un bebé y sílabas que flotan
    2: () => { let s = `<rect width="400" height="600" fill="#FBF3EC"/>`;
      s += face(300, 170, 62, 'joy', '#E0A83A', .5);
      ['ba', 'ba', 'ma'].forEach((w, i) => { s += `<text x="${200 + i * 30}" y="${90 + i * 26}" font-size="${26 - i * 2}" font-weight="700" fill="#C8553D" opacity=".5" font-family="sans-serif">${w}</text>`; });
      s += `<g opacity=".45" transform="translate(90 480)">${[0, 1, 2].map(i => `<rect x="${-54 + i * 38}" y="${-10 - i * 18}" width="32" height="32" rx="6" fill="${['#2D5A7B', '#5FA47A', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#FBF3EC', road: 'dots', svg: svg(s) }; },
    // 3 · Gramática y cerebro en desarrollo: piezas de palabras que encajan
    3: () => { let s = `<rect width="400" height="600" fill="#EEF5F1"/>`;
      [['niño', '#2D5A7B'], ['come', '#5FA47A'], ['pan', '#E0A83A']].forEach(([w, c], i) => { s += `<g opacity=".5"><rect x="${190 + i * 66}" y="${110 + i * 34}" width="62" height="40" rx="8" fill="${c}"/><text x="${221 + i * 66}" y="${137 + i * 34}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" font-family="sans-serif">${w}</text></g>`; });
      s += `<g opacity=".4" transform="translate(90 475)"><path d="M-56 10C-60 -30 -20 -50 10 -44C46 -38 62 -10 54 16C48 36 20 44 -6 40C-30 44 -54 34 -56 10Z" fill="#E8A4A0"/><path d="M-30 -20q16 10 6 26M0 -36q-6 20 12 30M26 -24q-10 18 6 34" stroke="#C8553D" stroke-width="3" fill="none"/></g>`;
      return { tint: '#EEF5F1', road: 'chain', svg: svg(s) }; },
    // 4 · Teorías de la adquisición: adulto y niño en diálogo, y una bombilla
    4: () => { let s = `<rect width="400" height="600" fill="#F3F0F8"/>`;
      s += pers(250, 210, 1.5, '#7A5BA8', .5) + pers(330, 230, 1, '#E0A83A', .55) + bubble(230, 70, 120, 50, '#7A5BA8', .4, 'r') + bubble(300, 130, 80, 40, '#E0A83A', .45);
      s += `<g opacity=".45" transform="translate(90 475)"><circle cy="-14" r="32" fill="#E0A83A"/><rect x="-14" y="16" width="28" height="22" rx="4" fill="#8A949B"/><path d="M-10 -14l10 12l10 -12" stroke="#fff" stroke-width="4" fill="none"/></g>`;
      return { tint: '#F3F0F8', road: 'crumbs', svg: svg(s) }; },
    // 5 · Factores, bilingüismo y trastornos: dos bocadillos de colores y libros
    5: () => { let s = `<rect width="400" height="600" fill="#EEF3F8"/>`;
      s += bubble(190, 90, 110, 56, '#C8553D', .45, 'r') + bubble(280, 150, 110, 56, '#2D5A7B', .45) + `<text x="245" y="126" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" opacity=".8" font-family="sans-serif">hola</text><text x="335" y="186" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" opacity=".8" font-family="sans-serif">kaixo</text>`;
      s += `<g opacity=".45" transform="translate(90 485)">${['#5FA47A', '#E0A83A', '#7A5BA8'].map((c, i) => `<rect x="${-50 + i * 28}" y="${-50 + i * 6}" width="24" height="${90 - i * 6}" rx="3" fill="${c}"/>`).join('')}</g>`;
      return { tint: '#EEF3F8', road: 'ribbon', svg: svg(s) }; },
    // 6 · Rasgos, funciones y componentes: los seis factores de la comunicación
    6: () => { let s = paper('#F7F3EA', '#EBE2CF', 40);
      const cols = ['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8', '#26323A'];
      cols.forEach((c, i) => { const a = i / 6 * Math.PI * 2 - Math.PI / 2; s += `<circle cx="${f(290 + Math.cos(a) * 70)}" cy="${f(160 + Math.sin(a) * 70)}" r="22" fill="${c}" opacity=".45"/>`; });
      s += `<circle cx="290" cy="160" r="26" fill="none" stroke="#26323A" stroke-width="4" opacity=".35"/>`;
      s += `<g opacity=".45" transform="translate(90 480)"><text x="0" y="0" text-anchor="middle" font-size="64" font-weight="700" fill="#2D5A7B" font-family="serif">/p/</text><path d="M-50 18h100" stroke="#C8553D" stroke-width="4"/></g>`;
      return { tint: '#F7F3EA', road: 'grid', svg: svg(s) }; },
    // 7 · Comunicación animal: la danza de la abeja y un pájaro que avisa
    7: () => { let s = `<rect width="400" height="600" fill="#FBF6E6"/>`;
      s += `<g opacity=".5" fill="none" stroke="#E0A83A" stroke-width="6" stroke-dasharray="10 8"><path d="M290 90C220 90 220 230 290 230C360 230 360 90 290 90Z"/></g><path d="M290 100V220" stroke="#26323A" stroke-width="6" opacity=".35"/>`;
      s += `<g opacity=".55" transform="translate(290 160)"><ellipse rx="14" ry="20" fill="#E0A83A"/><path d="M-12 -6h24M-12 4h24" stroke="#26323A" stroke-width="4"/><ellipse cx="-14" cy="-12" rx="10" ry="6" fill="#fff"/><ellipse cx="14" cy="-12" rx="10" ry="6" fill="#fff"/></g>`;
      s += `<g opacity=".45" transform="translate(90 485)"><ellipse rx="26" ry="18" fill="#2D5A7B"/><circle cx="24" cy="-12" r="12" fill="#26323A"/><path d="M34 -12l12 3l-12 4z" fill="#E0A83A"/><path d="M-24 -4l-18 -8v16z" fill="#2D5A7B"/><path d="M56 -30q10 10 0 22M64 -38q16 18 0 38" stroke="#C8553D" stroke-width="4" fill="none"/></g>`;
      return { tint: '#FBF6E6', road: 'trail', svg: svg(s) }; },
    // 8 · Pragmática y teoría de la mente: lo que se dice y lo que se piensa
    8: () => { let s = `<rect width="400" height="600" fill="#F2F0F8"/>`;
      s += pers(240, 240, 1.4, '#2D5A7B', .5) + pers(340, 240, 1.4, '#C8553D', .5) + bubble(190, 120, 100, 48, '#2D5A7B', .4, 'r');
      s += `<g opacity=".45"><circle cx="330" cy="120" r="34" fill="#C8553D"/><circle cx="350" cy="168" r="10" fill="#C8553D"/><circle cx="345" cy="190" r="6" fill="#C8553D"/></g><text x="330" y="132" text-anchor="middle" font-size="32" font-weight="700" fill="#fff" opacity=".8" font-family="sans-serif">?</text>`;
      s += `<g opacity=".45" transform="translate(90 485)"><rect x="-50" y="-26" width="44" height="40" rx="4" fill="#8A6A50"/><rect x="10" y="-30" width="48" height="44" rx="6" fill="#E0A83A"/><circle cx="34" cy="-8" r="8" fill="#fff"/></g>`;
      return { tint: '#F2F0F8', road: 'talk', svg: svg(s) }; },
    // 9 · Percepción del habla y lectura: ondas sonoras y renglones
    9: () => { let s = `<rect width="400" height="600" fill="#EAF2F6"/>`;
      s += sine(190, 110, 200, 24, 3, '#2D5A7B', 5, .45) + sine(190, 170, 200, 14, 6, '#5FA47A', 4, .45) + sine(190, 220, 200, 8, 10, '#7A5BA8', 3, .45);
      s += `<g opacity=".45" transform="translate(95 480)"><rect x="-62" y="-46" width="124" height="92" rx="6" fill="#fff" stroke="#2D5A7B" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<path d="M-48 ${-26 + i * 18}h${80 - (i % 2) * 18}" stroke="#9DB6C9" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle cx="-20" cy="-26" r="9" fill="none" stroke="#C8553D" stroke-width="3"/><circle cx="20" cy="-8" r="9" fill="none" stroke="#C8553D" stroke-width="3"/></g>`;
      return { tint: '#EAF2F6', road: 'wave', svg: svg(s) }; },
    // 10 · Acceso al léxico: fichas de un diccionario mental
    10: () => { let s = `<rect width="400" height="600" fill="#F5F2EA"/>`;
      s += card(250, 130, 120, 76, -8, '#2D5A7B', .5, 2) + card(320, 170, 120, 76, 6, '#5FA47A', .5, 2) + card(285, 240, 120, 76, -3, '#E0A83A', .5, 2);
      s += `<text x="250" y="122" text-anchor="middle" font-size="18" font-weight="700" fill="#2D5A7B" opacity=".6" font-family="sans-serif">gato</text>`;
      s += `<g opacity=".45" transform="translate(90 480)"><path d="M-60 -40H60L20 10V44L-20 30V10Z" fill="#7A5BA8"/><text x="0" y="-16" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="sans-serif">co…</text></g>`;
      return { tint: '#F5F2EA', road: 'pegs', svg: svg(s) }; },
    // 11 · Oraciones, discurso y cerebro: árbol sintáctico y onda N400
    11: () => { let s = `<rect width="400" height="600" fill="#EFF1F6"/>`;
      s += `<g opacity=".5" stroke="#26323A" stroke-width="4" fill="none"><path d="M290 70L230 140M290 70L350 140M350 140L320 210M350 140L380 210"/></g>`;
      [[290, 70, '#2D5A7B'], [230, 140, '#5FA47A'], [350, 140, '#5FA47A'], [320, 210, '#E0A83A'], [380, 210, '#E0A83A']].forEach(([x, y, c]) => { s += `<circle cx="${x}" cy="${y}" r="16" fill="${c}" opacity=".55"/>`; });
      s += `<g opacity=".5" transform="translate(30 470)"><path d="M0 0H40C60 0 66 -46 86 -46C106 -46 112 0 132 0H160" stroke="#C8553D" stroke-width="5" fill="none"/><path d="M0 0H160" stroke="#26323A" stroke-width="2" opacity=".5"/></g>`;
      return { tint: '#EFF1F6', road: 'tract', svg: svg(s) }; },
    // 12 · Producción del habla: de la idea a la boca
    12: () => { let s = `<rect width="400" height="600" fill="#FBEFEA"/>`;
      s += `<g opacity=".5"><circle cx="230" cy="100" r="30" fill="#7A5BA8"/><rect x="270" y="130" width="70" height="44" rx="10" fill="#2D5A7B"/><path d="M330 200q30 0 30 24q0 24 -30 24q-30 0 -30 -24q0 -24 30 -24z" fill="#C8553D"/></g>`;
      s += `<g opacity=".4" stroke="#26323A" stroke-width="4" fill="none"><path d="M252 118l20 14M318 176l8 22"/></g>`;
      s += `<g opacity=".45" transform="translate(90 485)"><path d="M-50 -10q50 -40 100 0q-50 40 -100 0z" fill="#C8553D"/><path d="M-36 -8h72" stroke="#fff" stroke-width="5"/></g>`;
      return { tint: '#FBEFEA', road: 'nerve', svg: svg(s) }; },
    // 13 · La conversación: turnos que se alternan
    13: () => { let s = `<rect width="400" height="600" fill="#EEF6F1"/>`;
      [0, 1, 2, 3].forEach(i => { s += bubble(i % 2 ? 260 : 190, 70 + i * 52, 120, 40, i % 2 ? '#5FA47A' : '#2D5A7B', .45, i % 2 ? 'r' : undefined); });
      s += `<g opacity=".45" transform="translate(90 480)">${pers(-30, 20, 1.1, '#5FA47A', 1)}${pers(34, 20, 1.1, '#2D5A7B', 1)}</g>`;
      return { tint: '#EEF6F1', road: 'street', svg: svg(s) }; },
    // 14 · Lenguaje y pensamiento: azules distintos y un copo de nieve
    14: () => { let s = `<rect width="400" height="600" fill="#EDF3F8"/>`;
      ['#BFD9EE', '#8FBCE0', '#4F8DC4', '#2D5A7B', '#1B3A55'].forEach((c, i) => { s += `<rect x="${190 + i * 38}" y="${100 + (i % 2) * 24}" width="32" height="110" rx="8" fill="${c}" opacity=".6"/>`; });
      s += `<g opacity=".45" transform="translate(90 480)" stroke="#2D5A7B" stroke-width="5" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 -44V44" transform="rotate(${a})"/><path d="M-12 -30l12 12l12 -12M-12 30l12 -12l12 12" transform="rotate(${a})" fill="none"/>`).join('')}</g>`;
      return { tint: '#EDF3F8', road: 'prism', svg: svg(s) }; },
    // 15 · Cultura y multilingüismo: un globo y saludos en varias lenguas
    15: () => { let s = `<rect width="400" height="600" fill="#F2F7F4"/>`;
      s += `<g opacity=".45"><circle cx="295" cy="160" r="80" fill="#5FA47A"/><path d="M215 160h160M295 80v160" stroke="#fff" stroke-width="3"/><ellipse cx="295" cy="160" rx="38" ry="80" fill="none" stroke="#fff" stroke-width="3"/></g>`;
      ['hola', 'ciao', 'hello', 'bon dia'].forEach((w, i) => { s += `<text x="${[190, 300, 220, 310][i]}" y="${[62, 58, 272, 280][i]}" font-size="18" font-weight="700" fill="${['#C8553D', '#2D5A7B', '#7A5BA8', '#E0A83A'][i]}" opacity=".6" font-family="sans-serif">${w}</text>`; });
      s += `<g opacity=".45" transform="translate(90 480)">${bubble(-60, -40, 70, 36, '#2D5A7B', 1)}${bubble(-10, 0, 70, 36, '#C8553D', 1, 'r')}</g>`;
      return { tint: '#F2F7F4', road: 'spread', svg: svg(s) }; },
    // 16 · Habilidades comunicativas: distancias, caras y escucha
    16: () => { let s = `<rect width="400" height="600" fill="#F7F1F6"/>`;
      [90, 64, 40, 18].forEach((r, i) => { s += `<circle cx="300" cy="160" r="${r}" fill="${['#E6EEF4', '#C9D7E6', '#8FB2CC', '#2D5A7B'][i]}" opacity=".6"/>`; });
      s += face(84, 470, 36, 'joy', '#E0A83A', .5) + face(150, 500, 28, 'neutral', '#7A5BA8', .45);
      return { tint: '#F7F1F6', road: 'rope', svg: svg(s) }; }
  };

  // ---------- escenarios de Psicología del Pensamiento ----------
  const bulb = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><circle cy="-14" r="32" fill="${col}"/><rect x="-14" y="16" width="28" height="22" rx="4" fill="#8A949B"/><path d="M-10 -14l10 12l10 -12" stroke="#fff" stroke-width="4" fill="none"/></g>`;
  const cloud = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}" fill="${col}"><circle cx="-30" cy="0" r="26"/><circle cx="0" cy="-16" r="32"/><circle cx="32" cy="0" r="26"/><rect x="-56" y="0" width="112" height="26" rx="13"/><circle cx="-46" cy="46" r="9"/><circle cx="-60" cy="66" r="5"/></g>`;
  const PE = {
    // 1 · Qué estudiamos: nubes de pensamiento y una bombilla
    1: () => { let s = `<rect width="400" height="600" fill="#F1F4F9"/>`;
      s += cloud(290, 130, 1.5, '#2D5A7B', .42) + `<g opacity=".7" fill="#fff">${[0, 1, 2].map(i => `<circle cx="${262 + i * 28}" cy="${128}" r="7"/>`).join('')}</g>` + cloud(220, 240, .7, '#7A5BA8', .4);
      s += bulb(90, 470, 1.1, '#E0A83A', .5);
      return { tint: '#F1F4F9', road: 'ink', svg: svg(s) }; },
    // 2 · De Würzburg a Vygotsky: adulto y niño conversando, y bloques
    2: () => { let s = `<rect width="400" height="600" fill="#FBF3EC"/>`;
      s += pers(250, 220, 1.5, '#7A5BA8', .5) + pers(335, 240, 1, '#5FA47A', .55) + bubble(215, 80, 120, 50, '#7A5BA8', .4, 'r') + bubble(300, 140, 80, 40, '#5FA47A', .45);
      s += `<g opacity=".45" transform="translate(90 480)">${[0, 1, 2].map(i => `<rect x="${-54 + i * 38}" y="${-10 - i * 18}" width="32" height="32" rx="6" fill="${['#2D5A7B', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#FBF3EC', road: 'talk', svg: svg(s) }; },
    // 3 · La revolución cognitiva: diagrama de flujo entrada-proceso-salida y un chip
    3: () => { let s = paper('#EEF2F8', '#DDE5EF', 40);
      s += `<g opacity=".5">${[['entrada', 70, '#5FA47A'], ['proceso', 150, '#2D5A7B'], ['salida', 230, '#C8553D']].map(([t, y, c]) => `<rect x="230" y="${y}" width="130" height="46" rx="10" fill="${c}"/><text x="295" y="${y + 29}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="sans-serif">${t}</text>`).join('')}<path d="M295 116v30M295 196v30" stroke="#26323A" stroke-width="4"/><path d="M287 138l8 10l8 -10M287 218l8 10l8 -10" stroke="#26323A" stroke-width="4" fill="none"/></g>`;
      s += `<g opacity=".45" transform="translate(90 475)"><rect x="-36" y="-36" width="72" height="72" rx="8" fill="#26323A"/><rect x="-18" y="-18" width="36" height="36" rx="4" fill="#E0A83A"/>${[-24, -8, 8, 24].map(v => `<path d="M${v} -36v-14M${v} 36v14M-36 ${v}h-14M36 ${v}h14" stroke="#26323A" stroke-width="4"/>`).join('')}</g>`;
      return { tint: '#EEF2F8', road: 'grid', svg: svg(s) }; },
    // 4 · Los cimientos cognitivos: un ojo que mira y círculos de categoría graduada
    4: () => { let s = `<rect width="400" height="600" fill="#EEF5F1"/>`;
      s += `<g opacity=".5" transform="translate(290 160)"><path d="M-90 0Q0 -70 90 0Q0 70 -90 0Z" fill="#fff" stroke="#2D5A7B" stroke-width="6"/><circle r="30" fill="#5FA47A"/><circle r="13" fill="#26323A"/><circle cx="-8" cy="-8" r="5" fill="#fff"/></g>`;
      s += `<g opacity=".45" transform="translate(90 480)"><circle r="56" fill="#5FA47A" opacity=".35"/><circle r="38" fill="#5FA47A" opacity=".55"/><circle r="18" fill="#2D5A7B"/></g>`;
      return { tint: '#EEF5F1', road: 'dots', svg: svg(s) }; },
    // 5 · Lenguaje y pensamiento: bocadillos con palabras y cuentas de números
    5: () => { let s = `<rect width="400" height="600" fill="#F3F0F8"/>`;
      s += bubble(190, 80, 120, 56, '#7A5BA8', .45, 'r') + bubble(270, 160, 110, 56, '#C8553D', .45) + `<text x="250" y="116" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" opacity=".85" font-family="sans-serif">azul</text><text x="325" y="196" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" opacity=".85" font-family="sans-serif">голубой</text>`;
      s += `<g opacity=".45" transform="translate(90 480)">${[1, 2, 3].map((n, i) => Array.from({ length: n }, (_, k) => `<circle cx="${-40 + i * 40}" cy="${30 - k * 24}" r="10" fill="${['#2D5A7B', '#5FA47A', '#E0A83A'][i]}"/>`).join('')).join('')}</g>`;
      return { tint: '#F3F0F8', road: 'talk', svg: svg(s) }; },
    // 6 · Procesamiento dual: un rayo rápido y un engranaje lento
    6: () => { let s = `<rect width="400" height="600" fill="#FBF3E4"/>`;
      s += `<path d="M320 60L250 170h46l-30 100l86 -130h-50l34 -80Z" fill="#E0A83A" opacity=".5"/>`;
      const teeth = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<rect x="-9" y="-62" width="18" height="20" rx="3" transform="rotate(${f(a * 180 / Math.PI)})"/>`; }).join('');
      s += `<g opacity=".45" transform="translate(95 470)" fill="#2D5A7B">${teeth}<circle r="46"/><circle r="16" fill="#FBF3E4"/></g>`;
      return { tint: '#FBF3E4', road: 'beam', svg: svg(s) }; },
    // 7 · Pensamiento crítico: una lupa sobre un argumento y un ancla
    7: () => { let s = `<rect width="400" height="600" fill="#EEF2F6"/>`;
      s += card(270, 160, 150, 110, -6, '#2D5A7B', .45, 5) + `<g opacity=".5" transform="translate(300 180)"><circle r="44" fill="#fff" fill-opacity=".4" stroke="#C8553D" stroke-width="9"/><path d="M32 32l46 46" stroke="#C8553D" stroke-width="14" stroke-linecap="round"/></g>`;
      s += `<g opacity=".45" transform="translate(90 470)" stroke="#26323A" stroke-width="7" fill="none" stroke-linecap="round"><circle cy="-46" r="10"/><path d="M0 -36V40M-24 -14h48M-44 14Q-40 44 0 44Q40 44 44 14"/></g>`;
      return { tint: '#EEF2F6', road: 'ruler', svg: svg(s) }; },
    // 8 · Creatividad: bombilla con destellos y el problema de los nueve puntos
    8: () => { let s = `<rect width="400" height="600" fill="#F2F7EE"/>`;
      s += bulb(290, 160, 1.7, '#E0A83A', .5) + star(200, 90, 18, '#7A5BA8', .45) + star(370, 80, 14, '#C8553D', .45) + star(370, 250, 12, '#5FA47A', .5);
      s += `<g opacity=".5" transform="translate(90 475)">${[0, 1, 2].map(i => [0, 1, 2].map(j => `<circle cx="${-30 + j * 30}" cy="${-30 + i * 30}" r="7" fill="#2D5A7B"/>`).join('')).join('')}<path d="M-30 -30L50 50M-30 -30V50" stroke="#C8553D" stroke-width="4" opacity=".7"/></g>`;
      return { tint: '#F2F7EE', road: 'vine', svg: svg(s) }; },
    // 9 · Deducción I: diagramas de Euler y una escalera de orden
    9: () => { let s = `<rect width="400" height="600" fill="#F5F1EA"/>`;
      s += `<g opacity=".45"><circle cx="290" cy="170" r="95" fill="#2D5A7B"/><circle cx="270" cy="185" r="55" fill="#5FA47A"/><circle cx="255" cy="195" r="24" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(90 490)">${bars(-50, 30, [26, 52, 78], 26, 8, ['#7A5BA8', '#2D5A7B', '#C8553D'], 1)}</g>`;
      return { tint: '#F5F1EA', road: 'chain', svg: svg(s) }; },
    // 10 · Deducción II: las cuatro cartas de Wason
    10: () => { let s = `<rect width="400" height="600" fill="#EDF3F9"/>`;
      [['E', '#C8553D', 220, 90, -8], ['K', '#2D5A7B', 300, 100, 4], ['4', '#5FA47A', 230, 200, 6], ['7', '#E0A83A', 315, 210, -4]].forEach(([t, c, x, y, r]) => { s += `<g transform="translate(${x} ${y}) rotate(${r})" opacity=".5"><rect x="-30" y="-42" width="60" height="84" rx="8" fill="#fff" stroke="${c}" stroke-width="5"/><text y="14" text-anchor="middle" font-size="38" font-weight="700" fill="${c}" font-family="sans-serif">${t}</text></g>`; });
      s += `<g opacity=".45" transform="translate(90 480)" font-family="sans-serif" font-weight="700" font-size="30"><text x="-52" y="10" fill="#7A5BA8">p</text><path d="M-24 0h44" stroke="#26323A" stroke-width="5"/><path d="M12 -9l10 9l-10 9" stroke="#26323A" stroke-width="5" fill="none"/><text x="30" y="10" fill="#7A5BA8">q</text></g>`;
      return { tint: '#EDF3F9', road: 'crumbs', svg: svg(s) }; },
    // 11 · Inducción y probabilidad: la serie 2-4-6 y un árbol de frecuencias
    11: () => { let s = `<rect width="400" height="600" fill="#F3EEF8"/>`;
      ['2', '4', '6', '?'].forEach((t, i) => { s += `<g opacity=".5"><circle cx="${205 + i * 50}" cy="${200 - i * 40}" r="22" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D'][i]}"/><text x="${205 + i * 50}" y="${208 - i * 40}" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="sans-serif">${t}</text></g>`; });
      s += `<g opacity=".45" transform="translate(90 465)" stroke="#7A5BA8" stroke-width="5" fill="#7A5BA8"><path d="M0 -40L-40 10M0 -40L40 10M-40 10L-58 52M-40 10L-22 52M40 10L22 52M40 10L58 52" fill="none"/>${[[0, -40], [-40, 10], [40, 10], [-58, 52], [-22, 52], [22, 52], [58, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" stroke="none"/>`).join('')}</g>`;
      return { tint: '#F3EEF8', road: 'dice', svg: svg(s) }; },
    // 12 · Razonar en contexto: un grupo que discute y un globo terráqueo
    12: () => { const r = rng(1212); let s = `<rect width="400" height="600" fill="#F6F1EA"/>`;
      s += crowd(r, 5, 200, 190, 170, 70, ['#2D5A7B', '#C8553D', '#5FA47A', '#7A5BA8'], 1.1, .5) + bubble(200, 70, 90, 44, '#E0A83A', .45) + bubble(290, 100, 90, 44, '#2D5A7B', .4, 'r');
      s += `<g opacity=".45" transform="translate(90 480)" fill="none" stroke="#5FA47A" stroke-width="5"><circle r="46" fill="#5FA47A" fill-opacity=".3"/><ellipse rx="20" ry="46"/><path d="M-46 0h92M-40 -22h80M-40 22h80"/></g>`;
      return { tint: '#F6F1EA', road: 'street', svg: svg(s) }; },
    // 13 · Insight: la vela de Duncker sobre la caja y las jarras de Luchins
    13: () => { let s = `<rect width="400" height="600" fill="#FCF1E8"/>`;
      s += `<g opacity=".5"><rect x="230" y="70" width="14" height="230" fill="#8A6A50"/><rect x="244" y="190" width="90" height="16" fill="#C8A27A"/><rect x="262" y="120" width="26" height="70" rx="3" fill="#F3E6C9" stroke="#26323A" stroke-width="3"/><path d="M275 118q-12 -18 0 -36q12 18 0 36Z" fill="#E0A83A"/><circle cx="256" cy="198" r="4" fill="#26323A"/><circle cx="320" cy="198" r="4" fill="#26323A"/></g>`;
      s += `<g opacity=".45" transform="translate(90 480)">${[[-50, 44, 60], [0, 34, 80], [44, 26, 40]].map(([x, w, h]) => `<path d="M${x - w / 2} ${30 - h}v${h}h${w}v-${h}" stroke="#2D5A7B" stroke-width="5" fill="none"/><rect x="${x - w / 2 + 4}" y="${30 - h * .5}" width="${w - 8}" height="${h * .5 - 3}" fill="#5FA47A" opacity=".7"/>`).join('')}</g>`;
      return { tint: '#FCF1E8', road: 'maze', svg: svg(s) }; },
    // 14 · Procesamiento de la información: la Torre de Hanói y un peón de ajedrez
    14: () => { let s = `<rect width="400" height="600" fill="#EEF4F8"/>`;
      s += `<g opacity=".5"><rect x="190" y="250" width="200" height="14" rx="4" fill="#8A6A50"/>${[230, 290, 350].map(x => `<rect x="${x - 4}" y="120" width="8" height="132" fill="#8A6A50"/>`).join('')}${[[86, '#C8553D'], [66, '#E0A83A'], [46, '#5FA47A'], [28, '#2D5A7B']].map(([w, c], i) => `<rect x="${230 - w / 2}" y="${226 - i * 24}" width="${w}" height="22" rx="6" fill="${c}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(90 480)" fill="#26323A"><circle cy="-38" r="16"/><path d="M-12 -22h24l8 40h-40Z"/><rect x="-32" y="18" width="64" height="16" rx="5"/></g>`;
      return { tint: '#EEF4F8', road: 'pegs', svg: svg(s) }; },
    // 15 · Decidir bajo riesgo: la curva en S de la función de valor y un dado
    15: () => { let s = paper('#F7F3EA', '#EBE2CF', 40);
      let d = ''; for (let i = 0; i <= 60; i++) { const x = -1 + i / 30, v = x >= 0 ? Math.pow(x, .6) : -2 * Math.pow(-x, .6); d += (i ? 'L' : 'M') + f(290 + x * 90) + ' ' + f(150 - v * 50); }
      s += `<g opacity=".55"><path d="M190 150H390M290 50V280" stroke="#8A949B" stroke-width="3"/><path d="${d}" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
      s += die(90, 470, 1.6, -12, 5, '#2D5A7B');
      return { tint: '#F7F3EA', road: 'grid', svg: svg(s) }; },
    // 16 · Decidir en el mundo real: un estante de mermeladas y un grupo
    16: () => { const r = rng(1616); let s = `<rect width="400" height="600" fill="#F2F6F0"/>`;
      s += `<g opacity=".5"><rect x="190" y="230" width="200" height="10" rx="3" fill="#8A6A50"/><rect x="190" y="140" width="200" height="10" rx="3" fill="#8A6A50"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${200 + i * 38}" y="${186}" width="30" height="44" rx="6" fill="${['#C8553D', '#E0A83A', '#7A5BA8', '#5FA47A', '#C8553D'][i]}"/><rect x="${200 + i * 38}" y="180" width="30" height="10" rx="3" fill="#26323A"/>`).join('')}${[0, 1, 2, 3, 4].map(i => `<rect x="${200 + i * 38}" y="${96}" width="30" height="44" rx="6" fill="${['#7A5BA8', '#5FA47A', '#C8553D', '#E0A83A', '#2D5A7B'][i]}"/><rect x="${200 + i * 38}" y="90" width="30" height="10" rx="3" fill="#26323A"/>`).join('')}</g>`;
      s += `<g transform="translate(-10 0)">${crowd(r, 3, 50, 470, 90, 30, ['#2D5A7B', '#C8553D', '#5FA47A'], 1, .45)}</g>`;
      return { tint: '#F2F6F0', road: 'street', svg: svg(s) }; }
  };

  // ---------- escenarios de Psicopatología ----------
  const PS = {
    // 1 · Lo normal y lo patológico: curva normal con colas marcadas y un cráneo trepanado
    1: () => { let s = paper('#F6F1E7', '#E9DFCB', 30);
      s += bell(190, 250, 200, 170, '#2D5A7B', 6, .5, 'rgba(45,90,123,.12)');
      s += `<g opacity=".5"><rect x="190" y="170" width="34" height="80" fill="#C8553D" opacity=".35"/><rect x="356" y="170" width="34" height="80" fill="#C8553D" opacity=".35"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M-55 10C-60 -45 -20 -70 10 -68C48 -66 66 -36 60 0C58 22 44 30 36 44H-30C-44 34 -54 26 -55 10Z" fill="#E8DCC4" stroke="#7A6248" stroke-width="5"/><circle cx="-14" cy="0" r="12" fill="#7A6248"/><circle cx="26" cy="0" r="12" fill="#7A6248"/><circle cx="10" cy="-44" r="10" fill="#F6F1E7" stroke="#7A6248" stroke-width="4"/><path d="M-20 44v-12M0 44v-12M20 44v-12" stroke="#7A6248" stroke-width="4"/></g>`;
      return { tint: '#F6F1E7', road: 'ink', svg: svg(s) }; },
    // 2 · Modelos explicativos: los tres círculos biopsicosociales y una balanza vulnerabilidad-estrés
    2: () => { let s = `<rect width="400" height="600" fill="#EEF3F6"/>`;
      s += `<g opacity=".45"><circle cx="270" cy="130" r="62" fill="#2D5A7B"/><circle cx="330" cy="130" r="62" fill="#C8553D"/><circle cx="300" cy="182" r="62" fill="#5FA47A"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5" stroke="#26323A" stroke-width="5" stroke-linecap="round" fill="none"><path d="M0 50V-30M-60 -30H60"/><path d="M-60 -30l-22 40h44zM60 -30l-22 40h44z" fill="#E0A83A" opacity=".8"/><circle cy="-34" r="7" fill="#26323A"/><path d="M-30 50h60"/></g>`;
      return { tint: '#EEF3F6', road: 'ribbon', svg: svg(s) }; },
    // 3 · Clasificación: dos manuales apilados y una lista de criterios
    3: () => { let s = `<rect width="400" height="600" fill="#F3EEF6"/>`;
      s += `<g opacity=".5" transform="translate(290 150) rotate(-8)"><rect x="-70" y="-90" width="120" height="160" rx="8" fill="#7A5BA8"/><rect x="-60" y="-80" width="10" height="140" fill="#fff" opacity=".4"/><rect x="-40" y="-50" width="70" height="14" rx="4" fill="#fff" opacity=".7"/></g><g opacity=".5" transform="translate(320 190) rotate(6)"><rect x="-60" y="-80" width="110" height="150" rx="8" fill="#2D5A7B"/><rect x="-36" y="-44" width="60" height="12" rx="4" fill="#fff" opacity=".7"/></g>`;
      s += card(95, 470, 120, 130, -6, '#C8553D', .5, 0);
      s += `<g transform="translate(95 470) rotate(-6)" opacity=".55" stroke="#C8553D" stroke-width="4" fill="none" stroke-linecap="round">${[-36, -8, 20].map(y => `<path d="M-42 ${y}l7 7 12-14"/><path d="M-12 ${y + 1}H40"/>`).join('')}</g>`;
      return { tint: '#F3EEF6', road: 'ruler', svg: svg(s) }; },
    // 4 · Dimensiones: una jerarquía de nodos y unos deslizadores
    4: () => { let s = paper('#EFF5F1', '#DCE9E0', 36);
      const lv = [[300], [240, 300, 360], [215, 255, 285, 315, 345, 385]];
      let e = '', n = '';
      lv.forEach((row, k) => row.forEach(x => { n += `<circle cx="${x}" cy="${80 + k * 75}" r="${16 - k * 3}" fill="${['#C8553D', '#7A5BA8', '#2D5A7B'][k]}"/>`; if (k) { const par = lv[k - 1].reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a); e += `<path d="M${par} ${80 + (k - 1) * 75}L${x} ${80 + k * 75}" stroke="#26323A" stroke-width="3"/>`; } }));
      s += `<g opacity=".5">${e}${n}</g>`;
      s += `<g transform="translate(90 470)" opacity=".5">${[-40, 0, 40].map((y, i) => `<path d="M-60 ${y}H60" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><circle cx="${[-25, 35, 5][i]}" cy="${y}" r="13" fill="${['#5FA47A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#EFF5F1', road: 'bars', svg: svg(s) }; },
    // 5 · Conciencia y memoria: un ojo entornado y un reloj
    5: () => { let s = `<rect width="400" height="600" fill="#ECEFF6"/>`;
      s += `<g opacity=".5" transform="translate(295 150)"><path d="M-90 0Q0 -70 90 0Q0 70 -90 0Z" fill="#fff" stroke="#2D5A7B" stroke-width="6"/><circle r="30" fill="#2D5A7B"/><circle r="12" fill="#26323A"/><path d="M-90 0Q0 -70 90 0Q0 -24 -90 0Z" fill="#9FB3CC"/><path d="M-90 0Q0 -30 90 0" stroke="#2D5A7B" stroke-width="6" fill="none"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><circle r="52" fill="#fff" stroke="#7A5BA8" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${f(Math.cos(a) * 40)} ${f(Math.sin(a) * 40)}L${f(Math.cos(a) * 46)} ${f(Math.sin(a) * 46)}" stroke="#7A5BA8" stroke-width="4"/>`; }).join('')}<path d="M0 0V-30M0 0L22 12" stroke="#26323A" stroke-width="6" stroke-linecap="round"/></g>`;
      return { tint: '#ECEFF6', road: 'dots', svg: svg(s) }; },
    // 6 · Percepción y pensamiento: una nube con cara (pareidolia) y un pensamiento enredado
    6: () => { let s = `<rect width="400" height="600" fill="#F4F0F8"/>`;
      s += `<g opacity=".5" transform="translate(295 140)"><path d="M-80 30C-110 30 -110 -20 -76 -22C-74 -60 -20 -66 -6 -38C10 -70 70 -60 66 -20C104 -18 104 30 70 30Z" fill="#fff" stroke="#7A5BA8" stroke-width="5"/><circle cx="-22" cy="-10" r="7" fill="#7A5BA8"/><circle cx="22" cy="-10" r="7" fill="#7A5BA8"/><path d="M-20 12Q0 26 20 12" stroke="#7A5BA8" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
      s += bubble(30, 400, 140, 110, '#E0A83A', .45);
      let d = 'M60 455'; const r = rng(66); for (let i = 0; i < 9; i++) d += `Q${f(50 + r() * 100)} ${f(415 + r() * 80)} ${f(50 + r() * 100)} ${f(415 + r() * 80)}`;
      s += `<path d="${d}" stroke="#26323A" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/>`;
      return { tint: '#F4F0F8', road: 'talk', svg: svg(s) }; },
    // 7 · Ansiedad: una araña colgando y el ritmo cardiaco acelerado
    7: () => { let s = `<rect width="400" height="600" fill="#F8EFEC"/>`;
      s += `<g opacity=".5" transform="translate(300 170)"><path d="M0 -170V-36" stroke="#26323A" stroke-width="2"/><ellipse cy="-14" rx="22" ry="26" fill="#26323A"/><circle cy="-46" r="13" fill="#26323A"/>${[-1, 1].map(k => [0, 1, 2, 3].map(i => `<path d="M${k * 16} ${-26 + i * 9}Q${k * 50} ${-48 + i * 18} ${k * 60} ${-8 + i * 22}" stroke="#26323A" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')).join('')}</g>`;
      s += `<g transform="translate(-10 0)">${wave(470, 6, 60, '#C8553D', 5, .5, 70)}</g>` + heart(90, 400, 2.4, '#C8553D', .45);
      return { tint: '#F8EFEC', road: 'ecg', svg: svg(s) }; },
    // 8 · TOC: un candado comprobado una y otra vez y unas manos lavándose
    8: () => { let s = `<rect width="400" height="600" fill="#EEF4F3"/>`;
      s += `<g opacity=".5" transform="translate(300 150)"><path d="M-34 -10V-40A34 34 0 0 1 34 -40V-10" stroke="#2D5A7B" stroke-width="12" fill="none"/><rect x="-52" y="-12" width="104" height="86" rx="12" fill="#2D5A7B"/><circle cy="22" r="10" fill="#EEF4F3"/><path d="M0 30V50" stroke="#EEF4F3" stroke-width="7"/></g>`;
      s += `<g opacity=".45">${[0, 1, 2, 3].map(i => `<path d="M${200 + i * 26} ${262}l8 8 14-16" stroke="#5FA47A" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
      s += `<g transform="translate(90 470)" opacity=".45">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${-50 + (i % 3) * 45}" cy="${-30 + Math.floor(i / 3) * 50}" r="${14 + (i % 2) * 6}" fill="none" stroke="#2D5A7B" stroke-width="4"/>`).join('')}</g>`;
      return { tint: '#EEF4F3', road: 'water', svg: svg(s) }; },
    // 9 · Trauma: un rayo que agrieta un escudo y unas piezas que se recomponen
    9: () => { let s = `<rect width="400" height="600" fill="#F1F0EA"/>`;
      s += `<g opacity=".5" transform="translate(300 160)"><path d="M0 -90L70 -64V0C70 46 34 76 0 92C-34 76 -70 46 -70 0V-64Z" fill="#2D5A7B"/><path d="M-6 -90L10 -30L-12 -6L12 30L-2 92" stroke="#F1F0EA" stroke-width="6" fill="none"/></g><path d="M220 40L195 110H222L200 170" stroke="#E0A83A" stroke-width="9" fill="none" stroke-linejoin="round" opacity=".55"/>`;
      s += `<g transform="translate(95 470)" opacity=".5">${[[-40, -30, '#C8553D'], [10, -30, '#5FA47A'], [-40, 20, '#7A5BA8'], [16, 26, '#E0A83A']].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="44" height="44" rx="6" fill="${c}" transform="rotate(${[-8, 6, 4, 12][i]} ${x + 22} ${y + 22})"/>`).join('')}</g>`;
      return { tint: '#F1F0EA', road: 'crumbs', svg: svg(s) }; },
    // 10 · Estado de ánimo: sol y nube de lluvia y una onda que sube y baja
    10: () => { let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += `<g opacity=".5"><circle cx="330" cy="100" r="40" fill="#E0A83A"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<path d="M${f(330 + Math.cos(a) * 52)} ${f(100 + Math.sin(a) * 52)}L${f(330 + Math.cos(a) * 68)} ${f(100 + Math.sin(a) * 68)}" stroke="#E0A83A" stroke-width="6" stroke-linecap="round"/>`; }).join('')}<path d="M190 230C170 230 168 196 194 194C196 170 232 166 242 186C256 168 292 176 288 202C312 204 310 230 288 230Z" fill="#7C8C9C"/>${[205, 230, 255, 280].map(x => `<path d="M${x} 245l-6 18" stroke="#2D5A7B" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
      s += sine(20, 480, 170, 40, 1.5, '#7A5BA8', 7, .5);
      return { tint: '#EEF2F7', road: 'wave', svg: svg(s) }; },
    // 11 · Psicosis: un puzle que se desarma y voces en bocadillos
    11: () => { let s = `<rect width="400" height="600" fill="#F5F0EA"/>`;
      const pz = (x, y, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-30 -30H-8C-8 -44 8 -44 8 -30H30V-8C44 -8 44 8 30 8V30H-30Z" fill="${c}"/></g>`;
      s += `<g opacity=".5">${pz(260, 110, 0, '#2D5A7B')}${pz(330, 100, 18, '#C8553D')}${pz(280, 200, -22, '#5FA47A')}${pz(355, 210, 40, '#E0A83A')}</g>`;
      s += bubble(30, 420, 90, 50, '#7A5BA8', .4) + bubble(90, 480, 80, 44, '#7A5BA8', .3, 'r') + bubble(40, 360, 70, 40, '#7A5BA8', .25);
      return { tint: '#F5F0EA', road: 'maze', svg: svg(s) }; },
    // 12 · Personalidad: máscaras teatrales y tres grupos de personas
    12: () => { const r = rng(1212); let s = `<rect width="400" height="600" fill="#F3F1F8"/>`;
      const mask = (x, y, rot, c, happy) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-46 -40Q0 -60 46 -40Q50 20 0 56Q-50 20 -46 -40Z" fill="${c}"/><ellipse cx="-18" cy="-12" rx="10" ry="7" fill="#F3F1F8"/><ellipse cx="18" cy="-12" rx="10" ry="7" fill="#F3F1F8"/><path d="${happy ? 'M-20 18Q0 36 20 18' : 'M-20 30Q0 14 20 30'}" stroke="#F3F1F8" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      s += `<g opacity=".5">${mask(270, 130, -12, '#C8553D', true)}${mask(340, 170, 14, '#2D5A7B', false)}</g>`;
      s += crowd(r, 3, 30, 470, 60, 20, ['#7A5BA8'], 1.2, .45) + crowd(r, 3, 120, 495, 60, 20, ['#E0A83A'], 1.2, .45);
      return { tint: '#F3F1F8', road: 'pegs', svg: svg(s) }; },
    // 13 · Sueño: luna y estrellas y un hipnograma escalonado
    13: () => { let s = `<rect width="400" height="600" fill="#E6E9F3"/>`;
      s += `<g opacity=".5"><circle cx="310" cy="120" r="52" fill="#E0A83A"/><circle cx="336" cy="104" r="46" fill="#E6E9F3"/></g>` + star(230, 90, 12, '#7A5BA8', .45) + star(370, 220, 9, '#7A5BA8', .4) + star(250, 220, 7, '#2D5A7B', .4);
      s += `<path d="M20 430H50V470H80V500H110V470H130V430H150V470H170V500" stroke="#2D5A7B" stroke-width="6" fill="none" opacity=".5" stroke-linejoin="round"/><path d="M130 430H150" stroke="#C8553D" stroke-width="9" opacity=".55"/>`;
      return { tint: '#E6E9F3', road: 'night', svg: svg(s) }; },
    // 14 · Disociación y cuerpo: un espejo con un reflejo desdoblado y una silueta corporal
    14: () => { let s = `<rect width="400" height="600" fill="#F2EEF0"/>`;
      s += `<g opacity=".5"><ellipse cx="300" cy="150" rx="70" ry="100" fill="#DCE6EE" stroke="#7A5BA8" stroke-width="8"/>${pers(290, 175, 1.3, '#2D5A7B', .9)}${pers(312, 168, 1.3, '#2D5A7B', .35)}</g>`;
      s += `<g transform="translate(95 460)" opacity=".45" fill="#C8553D"><circle cy="-56" r="16"/><path d="M-22 -36H22L28 20H14L10 60H-10L-14 20H-28Z"/></g>` + star(130, 400, 10, '#E0A83A', .5) + star(60, 420, 7, '#E0A83A', .45);
      return { tint: '#F2EEF0', road: 'tract', svg: svg(s) }; },
    // 15 · Adicciones: una copa, una cápsula y unos dados encadenados
    15: () => { let s = `<rect width="400" height="600" fill="#F4F2EC"/>`;
      s += `<g opacity=".5"><path d="M250 60H330L322 120C318 146 262 146 258 120Z" fill="#C8553D"/><path d="M290 140V200M262 204H318" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><g transform="translate(350 230) rotate(35)"><rect x="-16" y="-36" width="32" height="72" rx="16" fill="#2D5A7B"/><path d="M-16 0H16V20A16 16 0 0 1 -16 20Z" fill="#E0A83A"/></g></g>`;
      s += die(70, 470, 1.4, -14, 5, '#7A5BA8') + die(130, 500, 1.2, 12, 3, '#7A5BA8');
      s += `<g opacity=".45" fill="none" stroke="#26323A" stroke-width="5">${[0, 1, 2].map(i => `<ellipse cx="${40 + i * 34}" cy="410" rx="18" ry="11"/>`).join('')}</g>`;
      return { tint: '#F4F2EC', road: 'chain', svg: svg(s) }; },
    // 16 · Alimentación e impulsos: un plato con cubiertos y una llama
    16: () => { let s = `<rect width="400" height="600" fill="#F1F5EE"/>`;
      s += `<g opacity=".5" transform="translate(275 150)"><circle r="70" fill="#fff" stroke="#5FA47A" stroke-width="7"/><circle r="44" fill="none" stroke="#5FA47A" stroke-width="3"/><path d="M-96 -50V50M-104 -50V-20M-88 -50V-20M-104 -20H-88" stroke="#26323A" stroke-width="5" stroke-linecap="round"/><path d="M96 -50C108 -30 108 -10 96 0V50" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M0 50C-40 50 -48 10 -26 -20C-20 0 -10 4 -6 -4C-12 -30 0 -52 14 -66C14 -40 40 -24 40 10C40 36 24 50 0 50Z" fill="#C8553D"/><path d="M0 50C-16 50 -20 30 -8 14C-4 24 6 24 6 12C18 24 20 50 0 50Z" fill="#E0A83A"/></g>`;
      return { tint: '#F1F5EE', road: 'vine', svg: svg(s) }; }
  };
  const FI = {
    // 1 · Atención: una linterna que enfoca y la red de tres nodos atencionales
    1: () => { let s = `<rect width="400" height="600" fill="#F5F2E8"/>`;
      s += `<g opacity=".5"><path d="M329 120L192 222Q215 262 262 282Z" fill="#E0A83A" opacity=".55"/><g transform="translate(340 105) rotate(128)"><rect x="-64" y="-14" width="62" height="28" rx="7" fill="#2D5A7B"/><path d="M-2 -14L20 -24V24L-2 14Z" fill="#26323A"/><rect x="-44" y="-18" width="10" height="36" rx="3" fill="#C8553D"/></g></g>`;
      s += `<g transform="translate(90 470)" opacity=".5"><path d="M-46 32L46 32L0 -44Z" stroke="#26323A" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="-46" cy="32" r="18" fill="#C8553D"/><circle cx="46" cy="32" r="18" fill="#5FA47A"/><circle cx="0" cy="-44" r="18" fill="#7A5BA8"/>${[[-64, -10], [64, -6], [0, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2D5A7B"/>`).join('')}<path d="M-46 32L-64 -10M46 32L64 -6M0 60L-46 32M0 60L46 32" stroke="#26323A" stroke-width="2.5" opacity=".7"/></g>`;
      return { tint: '#F5F2E8', road: 'beam', svg: svg(s) }; },
    // 2 · Heminegligencia: una flor y un reloj dibujados solo por su lado derecho
    2: () => { let s = `<rect width="400" height="600" fill="#F2F4EE"/>`;
      s += `<g opacity=".5"><path d="M300 175V275M300 240Q330 222 348 236Q326 256 300 248" stroke="#5FA47A" stroke-width="6" fill="#5FA47A" stroke-linecap="round"/>${[-75, -45, -15, 15, 45, 75].map(a => { const r = a * Math.PI / 180; return `<ellipse cx="${f(300 + Math.cos(r) * 42)}" cy="${f(150 + Math.sin(r) * 42)}" rx="26" ry="12" fill="#C8553D" transform="rotate(${a} ${f(300 + Math.cos(r) * 42)} ${f(150 + Math.sin(r) * 42)})"/>`; }).join('')}<path d="M300 132A18 18 0 0 1 300 168Z" fill="#E0A83A"/><path d="M300 90V210" stroke="#26323A" stroke-width="2" stroke-dasharray="4 6" opacity=".6"/></g>`;
      s += `<g transform="translate(90 470)" opacity=".5"><path d="M0 -52A52 52 0 0 1 0 52" stroke="#2D5A7B" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -52A52 52 0 0 0 0 52" stroke="#2D5A7B" stroke-width="3" fill="none" stroke-dasharray="3 9" opacity=".5"/>${Array.from({ length: 12 }, (_, i) => { const a = (-80 + i * 14.5) * Math.PI / 180; return `<circle cx="${f(Math.cos(a) * 38)}" cy="${f(Math.sin(a) * 38)}" r="4" fill="#2D5A7B"/>`; }).join('')}<path d="M0 0V-28M0 0L24 10" stroke="#26323A" stroke-width="6" stroke-linecap="round"/></g>`;
      return { tint: '#F2F4EE', road: 'ink', svg: svg(s) }; },
    // 3 · Especialización hemisférica: dos hemisferios de distinto color y unos auriculares (escucha dicótica)
    3: () => { let s = `<rect width="400" height="600" fill="#EEF1F6"/>`;
      const gy = (k) => `<path d="M${290 + k * 22} 105Q${290 + k * 52} 120 ${290 + k * 40} 145M${290 + k * 16} 160Q${290 + k * 56} 170 ${290 + k * 48} 200M${290 + k * 22} 215Q${290 + k * 42} 228 ${290 + k * 34} 245" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
      s += `<g opacity=".5"><path d="M283 78C232 82 212 130 216 170C220 222 250 258 283 258Z" fill="#2D5A7B"/><path d="M297 78C348 82 368 130 364 170C360 222 330 258 297 258Z" fill="#C8553D"/>${gy(-1)}${gy(1)}<rect x="280" y="158" width="20" height="14" rx="4" fill="#E0A83A"/></g>`;
      s += `<g transform="translate(90 470)" opacity=".5"><path d="M-52 12A52 52 0 0 1 52 12" stroke="#26323A" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="-66" y="0" width="28" height="48" rx="11" fill="#7A5BA8"/><rect x="38" y="0" width="28" height="48" rx="11" fill="#5FA47A"/><path d="M-80 10Q-88 24 -80 38M-92 2Q-104 24 -92 46M80 10Q88 24 80 38M92 2Q104 24 92 46" stroke="#26323A" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#EEF1F6', road: 'gyrus', svg: svg(s) }; },
    // 4 · Asimetrías y plasticidad: una mano izquierda y otra derecha, y brotes que rebrotan de un tocón
    4: () => { let s = paper('#F1F5EE', '#E0E9DA', 34);
      const hand = (x, y, sx, c) => `<g transform="translate(${x} ${y}) scale(${sx} 1.25)"><rect x="-26" y="-10" width="52" height="58" rx="15" fill="${c}"/>${[[-25, 40], [-12, 50], [1, 48], [14, 38]].map(([fx, h]) => `<rect x="${fx}" y="${-4 - h}" width="11" height="${h + 6}" rx="5.5" fill="${c}"/>`).join('')}<rect x="-38" y="-2" width="13" height="40" rx="6.5" fill="${c}" transform="rotate(-28 -26 34)"/></g>`;
      s += `<g opacity=".5">${hand(240, 165, 1.25, '#2D5A7B')}${hand(325, 165, -1.25, '#E0A83A')}</g>`;
      s += `<g transform="translate(90 475)" opacity=".5"><path d="M-40 50V12H40V50Z" fill="#8A6A4A"/><ellipse cy="12" rx="40" ry="9" fill="#B89470"/><path d="M-12 8C-18 -20 -34 -34 -40 -56M6 6C8 -24 22 -40 30 -64M22 8C34 -6 50 -10 60 -24" stroke="#5FA47A" stroke-width="5" fill="none" stroke-linecap="round"/>${[[-28, -36, -40], [-40, -56, -70], [18, -36, 30], [30, -64, 50], [48, -16, 20], [60, -24, 40]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="6" fill="#5FA47A" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`;
      return { tint: '#F1F5EE', road: 'vine', svg: svg(s) }; },
    // 5 · Cerebro y lenguaje: dos bocadillos y las vías dorsal y ventral entre dos áreas
    5: () => { let s = `<rect width="400" height="600" fill="#F3F0F7"/>`;
      s += bubble(205, 70, 130, 68, '#2D5A7B', .45, 'r') + `<g opacity=".55">${[245, 270, 295].map(x => `<circle cx="${x}" cy="104" r="7" fill="#fff"/>`).join('')}</g>` + bubble(255, 180, 125, 62, '#5FA47A', .4);
      s += `<g opacity=".55"><path d="M280 211H352M280 226H332" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
      s += `<g transform="translate(90 470)" opacity=".5"><path d="M-42 -8Q0 -62 40 -12" stroke="#C8553D" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M40 -12l-16 -2M40 -12l-2 -16" stroke="#C8553D" stroke-width="6" stroke-linecap="round"/><path d="M-42 8Q0 60 40 12" stroke="#7A5BA8" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M40 12l-16 2M40 12l-2 16" stroke="#7A5BA8" stroke-width="6" stroke-linecap="round"/><circle cx="-56" cy="0" r="18" fill="#2D5A7B"/><circle cx="56" cy="0" r="18" fill="#E0A83A"/></g>`;
      return { tint: '#F3F0F7', road: 'talk', svg: svg(s) }; },
    // 6 · Afasias: un bocadillo partido y un árbol de decisión diagnóstico
    6: () => { let s = `<rect width="400" height="600" fill="#F6F0EC"/>`;
      s += `<g opacity=".45"><path d="M222 80H290L278 105L294 130L280 155L292 180H222Q200 180 200 158V102Q200 80 222 80Z" fill="#C8553D"/><g transform="rotate(7 330 130) translate(12 4)"><path d="M290 80H348Q370 80 370 102V158Q370 180 348 180H292L280 155L294 130L278 105Z" fill="#C8553D"/><path d="M330 178l16 26l-2 -26z" fill="#C8553D"/></g></g><g opacity=".5">${[[228, 120], [250, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('')}</g>`;
      const nd = (x, y, c) => `<rect x="${x - 15}" y="${y - 11}" width="30" height="22" rx="6" fill="${c}"/>`;
      s += `<g transform="translate(90 470)" opacity=".5"><path d="M0 -48L-38 -4M0 -48L38 -4M-38 -4L-58 42M-38 -4L-18 42M38 -4L18 42M38 -4L58 42" stroke="#26323A" stroke-width="3.5"/>${nd(0, -48, '#2D5A7B')}${nd(-38, -4, '#7A5BA8')}${nd(38, -4, '#7A5BA8')}${[-58, -18, 18, 58].map((x, i) => nd(x, 42, ['#5FA47A', '#E0A83A', '#C8553D', '#5FA47A'][i])).join('')}</g>`;
      return { tint: '#F6F0EC', road: 'crumbs', svg: svg(s) }; },
    // 7 · Funciones ejecutivas: la torre de Hanói y unos engranajes atravesados por la barra de hierro
    7: () => { let s = paper('#F2F1EC', '#E4E1D6', 32);
      s += `<g opacity=".5"><rect x="195" y="248" width="190" height="14" rx="5" fill="#26323A"/>${[225, 290, 355].map(x => `<rect x="${x - 4}" y="130" width="8" height="120" rx="4" fill="#26323A"/>`).join('')}<rect x="197" y="226" width="56" height="22" rx="7" fill="#2D5A7B"/><rect x="204" y="204" width="42" height="22" rx="7" fill="#5FA47A"/><rect x="339" y="226" width="32" height="22" rx="7" fill="#C8553D"/></g>`;
      const gear = (x, y, r, c) => `<g transform="translate(${x} ${y})" fill="${c}">${Array.from({ length: 8 }, (_, i) => `<rect x="-6" y="${-r - 9}" width="12" height="16" rx="3" transform="rotate(${i * 45})"/>`).join('')}<circle r="${r}"/><circle r="${f(r * .38)}" fill="#F2F1EC"/></g>`;
      s += `<g transform="translate(90 470)" opacity=".5">${gear(-22, 10, 30, '#7A5BA8')}${gear(36, -30, 20, '#E0A83A')}<path d="M-64 52L58 -60" stroke="#8A949B" stroke-width="9" stroke-linecap="round"/></g>`;
      return { tint: '#F2F1EC', road: 'pegs', svg: svg(s) }; },
    // 8 · Teorías de la emoción: corazón → cara (cuerpo antes que mente) y un trío de expresiones
    8: () => { let s = `<rect width="400" height="600" fill="#F8EFEE"/>`;
      s += heart(240, 115, 2.8, '#C8553D', .5) + `<g opacity=".5"><path d="M262 150Q300 160 310 192" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M310 192l-14 -6M310 192l4 -15" stroke="#26323A" stroke-width="5" stroke-linecap="round"/></g>` + face(335, 228, 40, 'wow', '#2D5A7B', .5);
      s += face(58, 492, 28, 'joy', '#E0A83A', .55) + face(112, 446, 25, 'sad', '#2D5A7B', .5) + face(140, 512, 22, 'anger', '#C8553D', .5);
      return { tint: '#F8EFEE', road: 'ecg', svg: svg(s) }; },
    // 9 · Circuitos emocionales y estrés: la amígdala (almendra), la curva diaria del cortisol y un rayo
    9: () => { let s = `<rect width="400" height="600" fill="#F4F0EA"/>`;
      s += `<g opacity=".5" transform="translate(300 115) rotate(-25)"><path d="M0 -50C30 -46 44 -10 36 18C28 44 10 54 0 54C-10 54 -28 44 -36 18C-44 -10 -30 -46 0 -50Z" fill="#C8553D"/><path d="M0 -40Q8 0 0 44" stroke="#F4F0EA" stroke-width="4" fill="none" opacity=".7"/></g>`;
      s += `<g opacity=".5"><path d="M200 190V272H388" stroke="#26323A" stroke-width="4" fill="none"/><path d="M204 250C218 250 222 196 236 196C262 198 290 236 330 252C350 258 370 262 386 264" stroke="#2D5A7B" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      s += `<g transform="translate(90 470)" opacity=".55"><path d="M14 -64L-34 6H2L-18 66L40 -12H4L26 -64Z" fill="#E0A83A" stroke="#C8553D" stroke-width="3" stroke-linejoin="round"/></g>`;
      return { tint: '#F4F0EA', road: 'nerve', svg: svg(s) }; },
    // 10 · Aplysia y LTP: una babosa de mar y una sinapsis con vesículas
    10: () => { let s = `<rect width="400" height="600" fill="#EEF3F5"/>`;
      s += `<g opacity=".5"><path d="M196 222C214 172 300 160 356 176C384 184 390 206 370 216C322 238 238 242 196 222Z" fill="#7A5BA8"/><path d="M230 196C250 150 300 142 330 172C304 164 268 170 244 198Z" fill="#9C83C4"/><path d="M356 178L366 146M344 175L344 144" stroke="#7A5BA8" stroke-width="7" stroke-linecap="round"/><path d="M200 218Q186 214 184 202" stroke="#7A5BA8" stroke-width="6" fill="none" stroke-linecap="round"/>${[[250, 214], [282, 208], [314, 214], [340, 200], [226, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".6"/>`).join('')}<circle cx="362" cy="196" r="4" fill="#26323A"/></g>`;
      s += `<g transform="translate(90 470)" opacity=".5"><path d="M-18 -72V-34C-50 -32 -52 8 0 10C52 8 50 -32 18 -34V-72Z" fill="#2D5A7B"/>${[[-14, -16], [4, -8], [16, -22], [-2, -30], [-24, -2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" opacity=".75"/>`).join('')}${[[-12, 16], [6, 18], [18, 15]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#E0A83A"/>`).join('')}<path d="M-46 66C-46 34 -38 24 0 24C38 24 46 34 46 66Z" fill="#5FA47A"/>${[-26, -8, 10, 28].map(x => `<rect x="${x - 3}" y="20" width="6" height="8" rx="2" fill="#26323A"/>`).join('')}</g>`;
      return { tint: '#EEF3F5', road: 'vesicles', svg: svg(s) }; },
    // 11 · Sistemas de memoria: un caballito de mar (hipocampo) y una red de nodos
    11: () => { const r = rng(1111); let s = `<rect width="400" height="600" fill="#EDF2F4"/>`;
      s += `<g opacity=".5" transform="translate(300 162)"><path d="M10 -58C-30 -40 -30 10 0 30C22 46 20 72 0 80C-18 86 -24 64 -8 62" stroke="#2D5A7B" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="-78" r="22" fill="#2D5A7B"/><path d="M-10 -80L-50 -70" stroke="#2D5A7B" stroke-width="12" stroke-linecap="round"/><path d="M20 -44l26 8l-18 18zM24 -12l24 10l-20 14z" fill="#5FA47A"/><path d="M0 -98l6 -14l6 12l6 -10l2 14" stroke="#2D5A7B" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cx="2" cy="-82" r="5" fill="#fff"/></g>`;
      const P = [[-56, -30], [-10, -54], [40, -36], [-34, 20], [18, 8], [56, 34], [-4, 58]].map(([x, y]) => [x + f((r() - .5) * 8), y + f((r() - .5) * 8)]);
      const E = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [4, 5], [3, 6], [4, 6], [5, 6], [2, 5]];
      s += `<g transform="translate(90 470)" opacity=".5">${E.map(([a, b]) => `<path d="M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}" stroke="#26323A" stroke-width="3"/>`).join('')}${P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 4 ? 14 : 10}" fill="${['#C8553D', '#7A5BA8', '#E0A83A', '#5FA47A'][i % 4]}"/>`).join('')}</g>`;
      return { tint: '#EDF2F4', road: 'chain', svg: svg(s) }; },
    // 12 · Relojes biológicos: un reloj entre el sol y la luna y una onda circadiana
    12: () => { let s = `<rect width="400" height="600" fill="#F5F3EA"/>`;
      s += clock(300, 160, 1.6, '#2D5A7B', .5);
      s += `<g opacity=".5"><circle cx="212" cy="82" r="18" fill="#E0A83A"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${f(212 + Math.cos(a) * 25)} ${f(82 + Math.sin(a) * 25)}L${f(212 + Math.cos(a) * 34)} ${f(82 + Math.sin(a) * 34)}" stroke="#E0A83A" stroke-width="5" stroke-linecap="round"/>`; }).join('')}<circle cx="365" cy="255" r="20" fill="#7A5BA8"/><circle cx="375" cy="247" r="17" fill="#F5F3EA"/></g>`;
      s += sine(20, 475, 160, 34, 1, '#E0A83A', 7, .5) + sine(20, 475, 160, 34, 1.0, '#2D5A7B', 3, .35).replace('<path', '<path transform="translate(26 0)"');
      s += `<path d="M20 520H180" stroke="#26323A" stroke-width="3" opacity=".35" stroke-dasharray="6 6"/>`;
      return { tint: '#F5F3EA', road: 'wave', svg: svg(s) }; },
    // 13 · Sueño: luna con «zzz» y un hipnograma escalonado con husos de sueño
    13: () => { let s = `<rect width="400" height="600" fill="#E9EBF4"/>`;
      s += `<g opacity=".5"><circle cx="320" cy="150" r="56" fill="#7A5BA8"/><circle cx="346" cy="132" r="50" fill="#E9EBF4"/>${[[220, 120, 1.4], [246, 86, 1.05], [266, 62, .75]].map(([x, y, k]) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0H20L0 22H20" stroke="#2D5A7B" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>` + star(370, 240, 9, '#E0A83A', .5) + star(230, 240, 7, '#E0A83A', .45);
      let sp = 'M20 525'; for (let x = 20; x <= 170; x += 3) { const e = Math.exp(-Math.pow((x - 95) / 22, 2)); sp += `L${x} ${f(525 + Math.sin(x * .9) * (3 + e * 14))}`; }
      s += `<path d="M20 420H45V445H70V470H100V495H120V470H135V420H150V455H172" stroke="#2D5A7B" stroke-width="6" fill="none" opacity=".5" stroke-linejoin="round"/><path d="M135 420H150" stroke="#C8553D" stroke-width="9" opacity=".55"/><path d="${sp}" stroke="#7A5BA8" stroke-width="3" fill="none" opacity=".5"/>`;
      return { tint: '#E9EBF4', road: 'night', svg: svg(s) }; },
    // 14 · Diferenciación sexual: cromosomas X e Y y una doble hélice
    14: () => { let s = `<rect width="400" height="600" fill="#F3EFF5"/>`;
      s += `<g opacity=".5">${chromosome(262, 150, 1.6, -10, '#7A5BA8')}<g transform="translate(340 168) rotate(8) scale(1.6)"><path d="M-12 -30C-8 -18 -4 -10 0 -4C4 -10 8 -18 12 -30M0 -4V34" stroke="#5FA47A" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-4" r="4" fill="#fff" opacity=".6"/></g></g>`;
      s += `<g opacity=".5">${helix(28, 525, 150, -.62, 14, '#2D5A7B', '#C8553D', true)}</g>`;
      return { tint: '#F3EFF5', road: 'dna', svg: svg(s) }; },
    // 15 · Sed y hambre: una gota sobre un vaso de agua y una manzana
    15: () => { let s = `<rect width="400" height="600" fill="#EDF4F6"/>`;
      s += drop(245, 110, 3.2, '#2D5A7B', .45);
      s += `<g opacity=".5"><path d="M286 130H366L356 262H296Z" fill="#fff" stroke="#2D5A7B" stroke-width="5" stroke-linejoin="round"/><path d="M291 186H361L356 258H296Z" fill="#8DC5E0"/><path d="M302 200Q318 194 334 200" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
      s += `<g transform="translate(90 475)" opacity=".5"><path d="M0 -28C-22 -46 -62 -36 -60 6C-58 46 -30 64 -14 58C-6 55 6 55 14 58C30 64 58 46 60 6C62 -36 22 -46 0 -28Z" fill="#C8553D"/><path d="M0 -28C-2 -44 4 -56 10 -62" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M6 -48C18 -66 40 -64 44 -56C30 -46 16 -44 6 -48Z" fill="#5FA47A"/><ellipse cx="-30" cy="-6" rx="8" ry="14" fill="#fff" opacity=".4"/></g>`;
      return { tint: '#EDF4F6', road: 'water', svg: svg(s) }; },
    // 16 · Recompensa: la palanca de la caja de Skinner con una estrella y el pico de disparo dopaminérgico
    16: () => { let s = `<rect width="400" height="600" fill="#F6F3EA"/>`;
      s += `<g opacity=".5"><rect x="300" y="90" width="80" height="180" rx="8" fill="#2D5A7B"/><path d="M300 170H236" stroke="#26323A" stroke-width="10" stroke-linecap="round"/><circle cx="236" cy="170" r="9" fill="#C8553D"/><path d="M250 250H300V264H250Z" fill="#8A949B"/><circle cx="268" cy="246" r="6" fill="#E0A83A"/><circle cx="282" cy="246" r="6" fill="#E0A83A"/><circle cx="340" cy="120" r="8" fill="#E0A83A"/></g>` + star(225, 95, 28, '#E0A83A', .55);
      s += `<g opacity=".5"><path d="M20 522H175" stroke="#26323A" stroke-width="3"/></g>` + bars(24, 520, [10, 14, 8, 12, 78, 46, 16, 10, 12], 12, 4, ['#7A5BA8', '#7A5BA8', '#7A5BA8', '#7A5BA8', '#C8553D', '#C8553D', '#7A5BA8', '#7A5BA8', '#7A5BA8'], .5) + `<path d="M88 418l8 12l8 -12z" fill="#26323A" opacity=".5"/>`;
      return { tint: '#F6F3EA', road: 'spread', svg: svg(s) }; }
  };
  // ───────── Psicología Educativa ─────────
  const ED = {
    // 1 · Qué estudia: dos círculos que se solapan (psicología y educación) y un puente
    1: () => { let s = paper('#EEF5F1', '#DDEBE3', 32);
      s += `<g opacity=".45"><circle cx="255" cy="150" r="70" fill="#2D5A7B"/><circle cx="330" cy="150" r="70" fill="#5FA47A"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5" stroke="#26323A" stroke-width="6" fill="none" stroke-linecap="round"><path d="M-75 20H75"/><path d="M-70 20Q0 -60 70 20"/><path d="M-40 20V-10M0 20V-20M40 20V-10"/></g>`;
      return { tint: '#EEF5F1', road: 'dots', svg: svg(s) }; },
    // 2 · Historia: una línea del tiempo con hitos y un libro antiguo
    2: () => { let s = `<rect width="400" height="600" fill="#F6F0E4"/>`;
      s += `<g opacity=".5"><path d="M190 170H390" stroke="#26323A" stroke-width="5" stroke-linecap="round"/>${[210, 255, 300, 345, 380].map((x, i) => `<circle cx="${x}" cy="170" r="11" fill="${['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8'][i]}"/><path d="M${x} ${i % 2 ? 182 : 158}v${i % 2 ? 34 : -34}" stroke="#26323A" stroke-width="3"/>`).join('')}</g>`;
      s += `<g transform="translate(95 470) rotate(-6)" opacity=".5"><path d="M-70 -40Q-35 -56 0 -40Q35 -56 70 -40V44Q35 28 0 44Q-35 28 -70 44Z" fill="#fff" stroke="#7A6248" stroke-width="5"/><path d="M0 -40V44" stroke="#7A6248" stroke-width="4"/><path d="M-54 -18H-16M-54 0H-16M16 -18H54M16 0H54" stroke="#7A6248" stroke-width="3" opacity=".6"/></g>`;
      return { tint: '#F6F0E4', road: 'ink', svg: svg(s) }; },
    // 3 · Investigar: barras de tamaños del efecto y una lupa
    3: () => { let s = paper('#EEF2F7', '#DEE6EF', 30);
      s += `<g opacity=".5"><path d="M290 70V260" stroke="#26323A" stroke-width="3"/>${[[70, 90, '#5FA47A'], [100, 60, '#5FA47A'], [130, 40, '#5FA47A'], [160, 22, '#5FA47A'], [190, -50, '#C8553D'], [220, -70, '#C8553D']].map(([y, w, c]) => `<rect x="${w > 0 ? 290 : 290 + w}" y="${y}" width="${Math.abs(w)}" height="20" rx="4" fill="${c}"/>`).join('')}</g>`;
      s += `<g transform="translate(90 465)" opacity=".5"><circle r="42" fill="#fff" stroke="#2D5A7B" stroke-width="8"/><path d="M30 30L66 66" stroke="#2D5A7B" stroke-width="12" stroke-linecap="round"/><path d="M-20 8l12 -18 12 10 14 -20" stroke="#C8553D" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#EEF2F7', road: 'bars', svg: svg(s) }; },
    // 4 · Conductismo: tabla de puntos con estrellas y una palanca
    4: () => { let s = `<rect width="400" height="600" fill="#FBF3E4"/>`;
      s += card(295, 160, 170, 180, 5, '#E0A83A', .5, 0);
      s += `<g transform="translate(295 160) rotate(5)">${[[-45, -50], [0, -50], [45, -50], [-45, 0], [0, 0], [-45, 50]].map(([x, y]) => star(x, y, 17, '#E0A83A', .6)).join('')}</g>`;
      s += `<g transform="translate(95 475)" opacity=".5"><rect x="-60" y="-50" width="120" height="100" rx="10" fill="#fff" stroke="#26323A" stroke-width="5"/><path d="M-60 10H-20" stroke="#C8553D" stroke-width="9" stroke-linecap="round"/><circle cx="30" cy="-10" r="12" fill="#5FA47A"/><path d="M10 50v14M40 50v14" stroke="#26323A" stroke-width="5"/></g>`;
      return { tint: '#FBF3E4', road: 'pegs', svg: svg(s) }; },
    // 5 · Constructivismos: un andamio y bloques de construcción
    5: () => { let s = paper('#F1EEF8', '#E2DCF0', 34);
      s += `<g opacity=".5" stroke="#7A5BA8" stroke-width="5" fill="none" stroke-linecap="round"><path d="M230 270V70M300 270V70M370 270V70"/><path d="M230 120H370M230 190H370M230 260H370"/><path d="M230 190L300 120M300 260L370 190"/></g><g opacity=".5">${pers(265, 110, .7, '#2D5A7B', 1)}${pers(335, 180, .55, '#C8553D', 1)}</g>`;
      s += `<g transform="translate(95 480)" opacity=".5"><rect x="-60" y="0" width="50" height="40" rx="5" fill="#2D5A7B"/><rect x="-5" y="0" width="50" height="40" rx="5" fill="#5FA47A"/><rect x="-32" y="-44" width="50" height="40" rx="5" fill="#E0A83A"/><rect x="-10" y="-88" width="50" height="40" rx="5" fill="#C8553D" transform="rotate(8 15 -68)"/></g>`;
      return { tint: '#F1EEF8', road: 'chain', svg: svg(s) }; },
    // 6 · Inteligencias y edades: una campana y tres figuras de distinta edad
    6: () => { let s = `<rect width="400" height="600" fill="#EAF3F6"/>`;
      s += bell(190, 250, 200, 160, '#2D5A7B', 6, .5, 'rgba(45,90,123,.12)');
      s += pers(50, 500, .7, '#E0A83A', .5) + pers(100, 490, 1, '#C8553D', .5) + pers(160, 480, 1.3, '#2D5A7B', .5);
      return { tint: '#EAF3F6', road: 'trail', svg: svg(s) }; },
    // 7 · Competencias: ocho piezas en rejilla y una diana
    7: () => { let s = paper('#F3F5EC', '#E3E8D4', 36);
      s += `<g opacity=".5">${['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D', '#7A5BA8', '#2D5A7B', '#5FA47A', '#E0A83A'].map((c, i) => `<rect x="${205 + (i % 4) * 46}" y="${95 + Math.floor(i / 4) * 62}" width="38" height="52" rx="8" fill="${c}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><circle r="62" fill="#fff" stroke="#C8553D" stroke-width="8"/><circle r="38" fill="none" stroke="#C8553D" stroke-width="8"/><circle r="13" fill="#C8553D"/><path d="M70 -70L8 -8" stroke="#26323A" stroke-width="5" stroke-linecap="round"/><path d="M70 -70l-4 -16M70 -70l16 4" stroke="#26323A" stroke-width="5" stroke-linecap="round"/></g>`;
      return { tint: '#F3F5EC', road: 'grid', svg: svg(s) }; },
    // 8 · Estrategias y carga cognitiva: tarjetas de repaso y un vaso que se llena
    8: () => { let s = `<rect width="400" height="600" fill="#EDF4EF"/>`;
      s += card(270, 140, 110, 140, -10, '#5FA47A', .5, 4) + card(320, 180, 110, 140, 8, '#2D5A7B', .5, 4);
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M-45 -70L-34 70H34L45 -70Z" fill="#fff" stroke="#26323A" stroke-width="5"/><path d="M-41 -20L-34 70H34L41 -20Z" fill="#2D5A7B" opacity=".6"/><path d="M-43 -46L-41 -20H41L43 -46Z" fill="#C8553D" opacity=".7"/></g>`;
      return { tint: '#EDF4EF', road: 'crumbs', svg: svg(s) }; },
    // 9 · Objetivos e instrucción: pirámide de seis niveles y nueve pasos
    9: () => { let s = paper('#F6F1E7', '#EADFCB', 30);
      s += `<g opacity=".5">${['#2D5A7B', '#3E8E9B', '#5FA47A', '#E0A83A', '#C8553D', '#7A5BA8'].map((c, i) => { const w = 190 - i * 30, y = 250 - i * 32; return `<path d="M${295 - w / 2} ${y}H${295 + w / 2}L${295 + w / 2 - 15} ${y - 28}H${295 - w / 2 + 15}Z" fill="${c}"/>`; }).join('')}</g>`;
      s += `<g transform="translate(40 520)" opacity=".5">${Array.from({ length: 9 }, (_, i) => `<circle cx="${(i % 3) * 46}" cy="${-Math.floor(i / 3) * 46}" r="16" fill="${i < 3 ? '#2D5A7B' : i < 7 ? '#5FA47A' : '#C8553D'}"/>`).join('')}</g>`;
      return { tint: '#F6F1E7', road: 'ruler', svg: svg(s) }; },
    // 10 · Metacognición: un ciclo de tres flechas y una cabeza con espejo
    10: () => { let s = `<rect width="400" height="600" fill="#EFEDF8"/>`;
      s += `<g transform="translate(295 165)" opacity=".5" fill="none" stroke-width="12" stroke-linecap="round"><path d="M0 -75A75 75 0 0 1 65 37" stroke="#2D5A7B"/><path d="M52 55A75 75 0 0 1 -65 37" stroke="#5FA47A"/><path d="M-72 18A75 75 0 0 1 -18 -73" stroke="#C8553D"/></g><g transform="translate(295 165)" opacity=".55"><circle cx="65" cy="37" r="11" fill="#2D5A7B"/><circle cx="-65" cy="37" r="11" fill="#5FA47A"/><circle cx="-18" cy="-73" r="11" fill="#C8553D"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5">${pers(-20, 30, 1.2, '#7A5BA8', 1)}<ellipse cx="50" cy="-20" rx="26" ry="36" fill="#fff" stroke="#26323A" stroke-width="5"/><circle cx="50" cy="-28" r="8" fill="#7A5BA8" opacity=".6"/></g>`;
      return { tint: '#EFEDF8', road: 'ribbon', svg: svg(s) }; },
    // 11 · Motivación: una escalera hacia una estrella y un corazón
    11: () => { let s = paper('#FBF1EA', '#F1E0D2', 34);
      s += `<g opacity=".5">${[0, 1, 2, 3, 4].map(i => `<rect x="${200 + i * 34}" y="${240 - i * 34}" width="34" height="${34 + i * 34}" fill="${['#2D5A7B', '#3E8E9B', '#5FA47A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>` + star(353, 62, 26, '#E0A83A', .6);
      s += heart(95, 470, 3.4, '#C8553D', .45);
      return { tint: '#FBF1EA', road: 'trail', svg: svg(s) }; },
    // 12 · Ansiedad y autoconcepto: U invertida, un pez grande y otro pequeño
    12: () => { let s = `<rect width="400" height="600" fill="#EAF2F8"/>`;
      s += `<path d="M195 250Q290 -40 385 250" stroke="#C8553D" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/><path d="M190 255H390" stroke="#26323A" stroke-width="4" opacity=".4"/>`;
      s += `<g transform="translate(95 470)" opacity=".5"><ellipse rx="80" ry="50" fill="#BFD9E6"/><path d="M-30 0C-10 -22 26 -22 44 0C26 22 -10 22 -30 0Z" fill="#2D5A7B"/><path d="M-30 0l-20 -14v28z" fill="#2D5A7B"/><circle cx="26" cy="-4" r="3.5" fill="#fff"/><path d="M-50 26c8 -8 20 -8 26 0c-6 8 -18 8 -26 0z" fill="#E0A83A"/></g>`;
      return { tint: '#EAF2F8', road: 'water', svg: svg(s) }; },
    // 13 · Gestionar el aula: pupitres en filas y una pizarra con normas
    13: () => { let s = paper('#F2F4EC', '#E2E7D6', 36);
      s += `<g opacity=".5">${Array.from({ length: 12 }, (_, i) => `<rect x="${205 + (i % 4) * 46}" y="${90 + Math.floor(i / 4) * 60}" width="36" height="26" rx="5" fill="${['#2D5A7B', '#5FA47A', '#7A5BA8'][Math.floor(i / 4)]}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 470) rotate(-4)" opacity=".5"><rect x="-75" y="-50" width="150" height="100" rx="8" fill="#2F6B5A" stroke="#7A6248" stroke-width="7"/>${[-26, -4, 18].map(y => `<path d="M-52 ${y}l6 6 10 -12M-26 ${y}H50" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
      return { tint: '#F2F4EC', road: 'grid', svg: svg(s) }; },
    // 14 · Relaciones que enseñan: un grupo que conversa y piezas de puzle
    14: () => { const r = rng(1414); let s = `<rect width="400" height="600" fill="#F7EFEA"/>`;
      s += bubble(205, 70, 110, 60, '#2D5A7B', .45) + bubble(285, 150, 100, 56, '#C8553D', .45, 'r') + crowd(r, 5, 215, 250, 150, 20, ['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A'], .7, .5);
      s += `<g transform="translate(95 470)" opacity=".5"><rect x="-62" y="-62" width="60" height="60" rx="8" fill="#5FA47A"/><rect x="2" y="-62" width="60" height="60" rx="8" fill="#E0A83A"/><rect x="-62" y="2" width="60" height="60" rx="8" fill="#7A5BA8"/><rect x="2" y="2" width="60" height="60" rx="8" fill="#2D5A7B"/><circle cx="0" cy="-32" r="11" fill="#5FA47A"/><circle cx="32" cy="0" r="11" fill="#2D5A7B"/><circle cx="-32" cy="0" r="11" fill="#7A5BA8"/></g>`;
      return { tint: '#F7EFEA', road: 'talk', svg: svg(s) }; },
    // 15 · Prevención y dificultades: pirámide de tres niveles y letras que bailan
    15: () => { let s = paper('#EEF5F1', '#DCEAE2', 32);
      s += `<g opacity=".5"><path d="M195 260H385L355 195H225Z" fill="#5FA47A"/><path d="M229 187H351L325 130H255Z" fill="#E0A83A"/><path d="M259 122H321L290 60Z" fill="#C8553D"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5" font-family="Georgia,serif" font-weight="700" font-size="54">${[['b', -66, 0, -12, '#2D5A7B'], ['d', -22, -22, 10, '#C8553D'], ['p', 18, 14, -8, '#7A5BA8'], ['q', 58, -12, 14, '#5FA47A']].map(([c, x, y, a, col]) => `<text x="${x}" y="${y}" fill="${col}" transform="rotate(${a} ${x} ${y})">${c}</text>`).join('')}</g>`;
      return { tint: '#EEF5F1', road: 'pegs', svg: svg(s) }; },
    // 16 · Inclusión y pedagogías alternativas: una torre de cubos decrecientes y un corro de figuras distintas
    16: () => { let s = `<rect width="400" height="600" fill="#FAEFF0"/>`;
      s += `<g opacity=".5">${[0, 1, 2, 3, 4, 5].map(i => { const w = 84 - i * 12; return `<rect x="${300 - w / 2}" y="${250 - (i + 1) * 30 - i * 2}" width="${w}" height="30" rx="4" fill="#E79BAE" stroke="#C8553D" stroke-width="2"/>`; }).join('')}</g>`;
      s += `<g transform="translate(95 470)" opacity=".5">${[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return pers(f(Math.cos(a) * 58), f(Math.sin(a) * 46 + 14), [.5, .7, .6, .8, .55, .65][i], ['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8', '#3E8E9B'][i], 1); }).join('')}</g>`;
      return { tint: '#FAEFF0', road: 'vine', svg: svg(s) }; }
  };

  // ---------- escenarios de Personalidad y Diferencias Individuales I ----------
  const PD1 = {
    // 1 · Qué es la personalidad: tres óvalos solapados (temperamento, carácter, personalidad) y un espejo
    1: () => { let s = paper('#F1EEF8', '#E2DCF0', 32);
      s += `<g opacity=".45"><ellipse cx="300" cy="170" rx="85" ry="100" fill="#7A5BA8"/><ellipse cx="270" cy="150" rx="45" ry="50" fill="#2D5A7B"/><ellipse cx="330" cy="195" rx="40" ry="45" fill="#C8553D"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><ellipse rx="52" ry="66" fill="#fff" stroke="#26323A" stroke-width="6"/><path d="M0 66V100M-30 100H30" stroke="#26323A" stroke-width="6" stroke-linecap="round"/>${pers(0, 24, .8, '#7A5BA8', 1)}</g>`;
      return { tint: '#F1EEF8', road: 'dots', svg: svg(s) }; },
    // 2 · Historia: los cuatro humores en un círculo y una línea del tiempo
    2: () => { let s = `<rect width="400" height="600" fill="#F6F0E4"/>`;
      s += `<g transform="translate(290 165)" opacity=".5"><circle r="85" fill="#fff" stroke="#7A6248" stroke-width="5"/><path d="M0 -85V85M-85 0H85" stroke="#7A6248" stroke-width="4"/>${[['#C8553D', -42, -42], ['#E0A83A', 42, -42], ['#26323A', -42, 42], ['#5FA47A', 42, 42]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${c}"/>`).join('')}</g>`;
      s += `<g opacity=".5"><path d="M20 470H190" stroke="#26323A" stroke-width="5" stroke-linecap="round"/>${[40, 85, 130, 175].map((x, i) => `<circle cx="${x}" cy="470" r="10" fill="${['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A'][i]}"/><path d="M${x} ${i % 2 ? 482 : 458}v${i % 2 ? 30 : -30}" stroke="#26323A" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#F6F0E4', road: 'ink', svg: svg(s) }; },
    // 3 · Freud: el iceberg y un diván
    3: () => { let s = `<rect width="400" height="600" fill="#E6F0F6"/>`;
      s += `<g opacity=".5"><path d="M180 140H400" stroke="#2D5A7B" stroke-width="3"/><path d="M290 70L330 140H250Z" fill="#fff" stroke="#2D5A7B" stroke-width="4"/><path d="M250 140L215 270L300 300L370 260L330 140Z" fill="#9DC3DA"/></g>`;
      s += `<g transform="translate(95 480)" opacity=".5" stroke="#7A6248" stroke-width="6" fill="#E8D8C0" stroke-linejoin="round"><path d="M-80 0H70V30H-80Z"/><path d="M-80 0Q-90 -40 -60 -40Q-40 -40 -40 0"/><path d="M-70 30V50M60 30V50" fill="none"/></g>`;
      return { tint: '#E6F0F6', road: 'water', svg: svg(s) }; },
    // 4 · Qué queda del psicoanálisis: una balanza y una lupa
    4: () => { let s = paper('#F4F1EA', '#E6E0D2', 30);
      s += `<g transform="translate(290 170)" opacity=".5" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round"><path d="M0 -80V70M-50 70H50M-85 -55H85"/><path d="M-85 -55L-110 10H-60ZM85 -55L60 0H110Z" fill="#E0A83A"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><circle r="42" fill="#fff" stroke="#2D5A7B" stroke-width="8"/><path d="M30 30L66 66" stroke="#2D5A7B" stroke-width="12" stroke-linecap="round"/><circle r="12" fill="#C8553D" opacity=".7"/></g>`;
      return { tint: '#F4F1EA', road: 'crumbs', svg: svg(s) }; },
    // 5 · Humanismo: escalones de necesidades y una planta que crece
    5: () => { let s = `<rect width="400" height="600" fill="#EFF6EE"/>`;
      s += `<g opacity=".5">${['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D', '#7A5BA8'].map((c, i) => `<rect x="${200 + i * 36}" y="${250 - i * 36}" width="${180 - i * 36}" height="34" rx="4" fill="${c}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 490)" opacity=".5"><path d="M-30 0H30L22 40H-22Z" fill="#C8553D"/><path d="M0 0V-80" stroke="#5FA47A" stroke-width="6"/><path d="M0 -40Q-36 -50 -40 -78Q-8 -74 0 -40M0 -60Q32 -70 38 -96Q8 -94 0 -60" fill="#5FA47A"/></g>`;
      return { tint: '#EFF6EE', road: 'vine', svg: svg(s) }; },
    // 6 · Aprendizaje social: el triángulo persona-conducta-ambiente y una figura que imita
    6: () => { let s = paper('#F7F1E6', '#EBE2D0', 34);
      s += `<g opacity=".5" stroke="#26323A" stroke-width="4" fill="none"><path d="M290 70L370 220H210Z"/></g><g opacity=".5"><circle cx="290" cy="70" r="20" fill="#2D5A7B"/><circle cx="370" cy="220" r="20" fill="#C8553D"/><circle cx="210" cy="220" r="20" fill="#5FA47A"/></g>`;
      s += pers(70, 500, 1.1, '#2D5A7B', .5) + pers(130, 510, .75, '#E0A83A', .5);
      return { tint: '#F7F1E6', road: 'chain', svg: svg(s) }; },
    // 7 · Fuentes de datos: un cuestionario y bocadillos de los demás
    7: () => { let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += card(300, 170, 150, 190, 6, '#2D5A7B', .5, 7);
      s += bubble(30, 430, 120, 54, '#7A5BA8', .45) + bubble(70, 500, 110, 50, '#5FA47A', .45, 'r');
      return { tint: '#EEF2F7', road: 'crumbs', svg: svg(s) }; },
    // 8 · Métodos: nube de puntos con recta y barras
    8: () => { const r = rng(808); let s = paper('#EEF3EF', '#DCE7DE', 30);
      s += `<g opacity=".5"><path d="M200 260H390M200 260V70" stroke="#26323A" stroke-width="3"/>${Array.from({ length: 26 }, () => { const x = r(); return `<circle cx="${f(210 + x * 170)}" cy="${f(245 - x * 150 + (r() - .5) * 70)}" r="5" fill="#2D5A7B"/>`; }).join('')}<path d="M210 245L380 95" stroke="#C8553D" stroke-width="4"/></g>`;
      s += `<g opacity=".5">${bars(40, 530, [60, 95, 40, 120], 26, 10, ['#5FA47A', '#E0A83A', '#7A5BA8', '#2D5A7B'], 1)}</g>`;
      return { tint: '#EEF3EF', road: 'grid', svg: svg(s) }; },
    // 9 · Cattell: un diccionario y dieciséis fichas
    9: () => { let s = `<rect width="400" height="600" fill="#F6EFE6"/>`;
      s += `<g opacity=".5">${Array.from({ length: 16 }, (_, i) => `<rect x="${215 + (i % 4) * 42}" y="${80 + Math.floor(i / 4) * 46}" width="34" height="38" rx="6" fill="${['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8'][i % 5]}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 475) rotate(-8)" opacity=".5"><rect x="-60" y="-70" width="120" height="140" rx="8" fill="#7A6248"/><rect x="-50" y="-62" width="100" height="124" rx="4" fill="#fff"/><path d="M-36 -36H36M-36 -16H36M-36 4H20M-36 24H36" stroke="#7A6248" stroke-width="4"/></g>`;
      return { tint: '#F6EFE6', road: 'pegs', svg: svg(s) }; },
    // 10 · Eysenck: el círculo de dos ejes con los cuatro temperamentos
    10: () => { let s = paper('#EEF1F8', '#DDE3F0', 34);
      s += `<g transform="translate(290 170)" opacity=".5"><circle r="90" fill="#fff" stroke="#2D5A7B" stroke-width="5"/><path d="M-90 0H90M0 -90V90" stroke="#26323A" stroke-width="4"/>${[[-45, -45, '#7A5BA8'], [45, -45, '#C8553D'], [-45, 45, '#5FA47A'], [45, 45, '#E0A83A']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="18" fill="${c}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M0 -70L70 50H-70Z" fill="#2D5A7B"/><path d="M0 -70L35 -10H-35Z" fill="#E0A83A"/></g>`;
      return { tint: '#EEF1F8', road: 'ruler', svg: svg(s) }; },
    // 11 · Cinco Grandes: cinco barras de perfil y una mano abierta
    11: () => { let s = `<rect width="400" height="600" fill="#F3F0F8"/>`;
      s += `<g opacity=".5">${[120, 70, 150, 95, 130].map((w, i) => `<rect x="220" y="${80 + i * 38}" width="${w}" height="26" rx="6" fill="${['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8'][i]}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 480)" opacity=".5" fill="#E0A83A"><rect x="-38" y="-10" width="76" height="70" rx="20"/>${[-30, -12, 6, 24].map((x, i) => `<rect x="${x}" y="${-70 + Math.abs(i - 1.5) * 8}" width="14" height="70" rx="7"/>`).join('')}<rect x="-62" y="0" width="14" height="50" rx="7" transform="rotate(-30 -55 25)"/></g>`;
      return { tint: '#F3F0F8', road: 'bars', svg: svg(s) }; },
    // 12 · Biología del temperamento: un cerebro con ondas y una curva en U invertida
    12: () => { const r = rng(1212); let s = `<rect width="400" height="600" fill="#ECF3F9"/>`;
      s += `<g opacity=".45"><path d="M220 180C200 110 250 60 310 60C370 60 400 110 390 170C385 220 340 240 300 230C260 245 225 225 220 180Z" fill="#F4C7BD"/>${[[250, 120], [300, 95], [345, 130], [280, 175], [335, 190]].map(([x, y]) => `<path d="M${x} ${y}q12 -12 26 0t26 0" stroke="#C97C6E" stroke-width="3" fill="none"/>`).join('')}</g>`;
      s += neuron(r, 300, 330, .9, '#2D5A7B', { op: .3, depth: 1 });
      s += `<g transform="translate(95 480)" opacity=".5"><path d="M-80 50H80M-80 50V-60" stroke="#26323A" stroke-width="4"/><path d="M-75 45Q-30 -90 15 45" stroke="#7A5BA8" stroke-width="5" fill="none"/><path d="M-35 45Q15 -90 70 45" stroke="#E0A83A" stroke-width="5" fill="none"/></g>`;
      return { tint: '#ECF3F9', road: 'axon', svg: svg(s) }; },
    // 13 · Coherencia: dos perfiles «si… entonces» que se cruzan y un malvavisco
    13: () => { let s = paper('#F5F0F6', '#E6DEE8', 30);
      s += `<g opacity=".5"><path d="M200 230L245 120L290 200L335 90L380 170" stroke="#2D5A7B" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M200 110L245 210L290 120L335 220L380 110" stroke="#C8553D" stroke-width="6" fill="none" stroke-linejoin="round"/></g>`;
      s += `<g transform="translate(95 480)" opacity=".5"><ellipse cx="0" cy="40" rx="70" ry="16" fill="#fff" stroke="#26323A" stroke-width="4"/><rect x="-26" y="-20" width="52" height="52" rx="18" fill="#fff" stroke="#E0A83A" stroke-width="5"/><path d="M-26 -2H26" stroke="#E0A83A" stroke-width="3"/></g>`;
      return { tint: '#F5F0F6', road: 'spread', svg: svg(s) }; },
    // 14 · Estabilidad y cambio: una curva que sube hasta una meseta y un reloj de arena
    14: () => { let s = `<rect width="400" height="600" fill="#EEF5F1"/>`;
      s += `<g opacity=".5"><path d="M200 260H390M200 260V70" stroke="#26323A" stroke-width="3"/><path d="M205 240C250 180 280 120 320 105S370 98 385 96" stroke="#5FA47A" stroke-width="6" fill="none"/>${[[215, 225], [260, 165], [300, 118], [350, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#2D5A7B"/>`).join('')}</g>`;
      s += `<g transform="translate(95 475)" opacity=".5"><path d="M-40 -70H40M-40 70H40" stroke="#7A6248" stroke-width="7" stroke-linecap="round"/><path d="M-32 -70Q-32 -10 0 0Q-32 10 -32 70H32Q32 10 0 0Q32 -10 32 -70Z" fill="#fff" stroke="#7A6248" stroke-width="4"/><path d="M-20 60H20L0 30Z" fill="#E0A83A"/><path d="M-14 -50H14L0 -14Z" fill="#E0A83A"/></g>`;
      return { tint: '#EEF5F1', road: 'trail', svg: svg(s) }; },
    // 15 · Motivos: un trofeo, una corona y dos manos que se dan (logro, poder, afiliación)
    15: () => { let s = paper('#FBF3E4', '#EFE3CC', 34);
      s += `<g transform="translate(300 150)" opacity=".5"><path d="M-45 -60H45V-10Q45 30 0 40Q-45 30 -45 -10Z" fill="#E0A83A"/><path d="M-45 -45Q-80 -45 -70 -10Q-60 10 -40 5M45 -45Q80 -45 70 -10Q60 10 40 5" stroke="#E0A83A" stroke-width="7" fill="none"/><path d="M-10 40V70H10V40M-35 70H35V86H-35Z" fill="#E0A83A"/></g>`;
      s += `<g transform="translate(95 480)" opacity=".5"><path d="M-55 10L-40 -40L-15 -5L0 -50L15 -5L40 -40L55 10Z" fill="#7A5BA8"/><rect x="-55" y="10" width="110" height="18" rx="4" fill="#7A5BA8"/></g>` + heart(330, 330, 1.6, '#C8553D', .4);
      return { tint: '#FBF3E4', road: 'pegs', svg: svg(s) }; },
    // 16 · Metas: una diana con flecha y una escalera de pasos
    16: () => { let s = `<rect width="400" height="600" fill="#F0F4F8"/>`;
      s += `<g transform="translate(300 160)" opacity=".5"><circle r="75" fill="#fff" stroke="#C8553D" stroke-width="9"/><circle r="47" fill="none" stroke="#C8553D" stroke-width="9"/><circle r="17" fill="#C8553D"/><path d="M-90 -90L-8 -8" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><path d="M-90 -90l2 18M-90 -90l18 2" stroke="#26323A" stroke-width="6" stroke-linecap="round"/></g>`;
      s += `<g opacity=".5">${[0, 1, 2, 3].map(i => `<rect x="${30 + i * 36}" y="${540 - i * 30}" width="36" height="${30 + i * 30}" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8'][i]}"/>`).join('')}</g>` + pers(165, 418, .7, '#26323A', .5);
      return { tint: '#F0F4F8', road: 'ruler', svg: svg(s) }; }
  };

  // ---------- escenarios de Personalidad y Diferencias Individuales II ----------
  const PD2 = {
    // 1 · Medir la inteligencia: una campana de CI y un cronómetro
    1: () => { let s = paper('#EEF2F7', '#DEE6EF', 30);
      s += bell(195, 250, 195, 170, '#2D5A7B', 6, .5, 'rgba(45,90,123,.12)') + `<path d="M292 250V80" stroke="#C8553D" stroke-width="3" stroke-dasharray="6 6" opacity=".5"/>`;
      s += `<g transform="translate(95 480)" opacity=".5"><circle r="55" fill="#fff" stroke="#26323A" stroke-width="7"/><path d="M0 -55V-72M-12 -78H12" stroke="#26323A" stroke-width="7" stroke-linecap="round"/><path d="M0 0V-34M0 0L22 14" stroke="#C8553D" stroke-width="6" stroke-linecap="round"/></g>`;
      return { tint: '#EEF2F7', road: 'ci', svg: svg(s) }; },
    // 2 · Modelos factoriales: g con flechas y el cubo de Guilford
    2: () => { let s = `<rect width="400" height="600" fill="#F2EEF8"/>`;
      s += `<g opacity=".5"><circle cx="295" cy="90" r="30" fill="#7A5BA8"/>${[215, 268, 322, 375].map(x => `<path d="M295 120L${x} 220" stroke="#26323A" stroke-width="4"/><rect x="${x - 20}" y="220" width="40" height="34" rx="6" fill="#2D5A7B"/>`).join('')}</g>`;
      s += `<g transform="translate(95 480)" opacity=".5" stroke="#26323A" stroke-width="4" stroke-linejoin="round"><path d="M-55 -25H35V65H-55Z" fill="#E0A83A"/><path d="M-55 -25L-25 -55H65L35 -25Z" fill="#5FA47A"/><path d="M35 -25L65 -55V35L35 65Z" fill="#C8553D"/></g>`;
      return { tint: '#F2EEF8', road: 'grid', svg: svg(s) }; },
    // 3 · Jerarquía: un árbol de tres estratos y una red de nodos
    3: () => { let s = paper('#EEF5F1', '#DCEAE2', 34);
      s += `<g opacity=".5"><circle cx="295" cy="70" r="22" fill="#C8553D"/>${[225, 295, 365].map(x => `<path d="M295 92L${x} 150" stroke="#26323A" stroke-width="3"/><circle cx="${x}" cy="160" r="16" fill="#2D5A7B"/>${[-20, 0, 20].map(d => `<path d="M${x} 176L${x + d} 225" stroke="#26323A" stroke-width="2"/><circle cx="${x + d}" cy="232" r="8" fill="#5FA47A"/>`).join('')}`).join('')}</g>`;
      const pts = [[60, 440], [130, 420], [95, 500], [160, 490], [40, 520]];
      s += `<g opacity=".5">${pts.map((a, i) => pts.slice(i + 1).map(b => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#7A5BA8" stroke-width="3"/>`).join('')).join('')}${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#7A5BA8"/>`).join('')}</g>`;
      return { tint: '#EEF5F1', road: 'tract', svg: svg(s) }; },
    // 4 · Procesos: un pulsador de tiempo de reacción y luces
    4: () => { let s = `<rect width="400" height="600" fill="#F6F0E6"/>`;
      s += `<g transform="translate(295 165)" opacity=".5"><path d="M-90 40A90 90 0 0 1 90 40Z" fill="#fff" stroke="#26323A" stroke-width="5"/>${[-60, -30, 0, 30, 60].map((a, i) => `<circle cx="${f(Math.sin(a * Math.PI / 180) * 64)}" cy="${f(40 - Math.cos(a * Math.PI / 180) * 64)}" r="10" fill="${i === 3 ? '#E0A83A' : '#D8D0C0'}"/>`).join('')}<circle cy="30" r="12" fill="#C8553D"/></g>`;
      s += `<g transform="translate(95 480)" opacity=".5"><rect x="-60" y="-20" width="120" height="60" rx="14" fill="#2D5A7B"/><circle cy="-20" r="26" fill="#C8553D"/></g>`;
      return { tint: '#F6F0E6', road: 'beam', svg: svg(s) }; },
    // 5 · Sternberg y Gardner: un triángulo y una rueda de ocho sectores
    5: () => { let s = paper('#F3F5EC', '#E3E8D4', 32);
      s += `<g opacity=".5"><path d="M295 60L380 220H210Z" fill="none" stroke="#2D5A7B" stroke-width="7" stroke-linejoin="round"/>${[[295, 60], [380, 220], [210, 220]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="16" fill="${['#C8553D', '#5FA47A', '#E0A83A'][i]}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 475)" opacity=".5">${Array.from({ length: 8 }, (_, i) => { const a0 = i * Math.PI / 4, a1 = a0 + Math.PI / 4; return `<path d="M0 0L${f(Math.cos(a0) * 62)} ${f(Math.sin(a0) * 62)}A62 62 0 0 1 ${f(Math.cos(a1) * 62)} ${f(Math.sin(a1) * 62)}Z" fill="${['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A', '#7A5BA8', '#2D5A7B', '#C8553D', '#5FA47A'][i]}" stroke="#fff" stroke-width="3"/>`; }).join('')}</g>`;
      return { tint: '#F3F5EC', road: 'prism', svg: svg(s) }; },
    // 6 · Cerebro y generaciones: un cerebro de perfil y escalones que suben y bajan
    6: () => { let s = `<rect width="400" height="600" fill="#ECF1FA"/>`;
      s += `<g opacity=".45"><path d="M215 190C195 115 245 60 310 60C375 60 400 115 392 180C386 230 340 250 300 240C255 255 220 235 215 190Z" fill="#F4C7BD"/><path d="M250 100C290 120 330 110 370 140" stroke="#2D5A7B" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="250" cy="100" r="13" fill="#2D5A7B"/><circle cx="370" cy="140" r="13" fill="#2D5A7B"/></g>`;
      s += `<g opacity=".5">${[40, 70, 95, 110, 100, 80].map((h, i) => `<rect x="${25 + i * 28}" y="${540 - h}" width="22" height="${h}" rx="3" fill="${i < 4 ? '#5FA47A' : '#C8553D'}"/>`).join('')}</g>`;
      return { tint: '#ECF1FA', road: 'gyrus', svg: svg(s) }; },
    // 7 · Emoción y creatividad: caras con emociones y una bombilla
    7: () => { let s = paper('#FBF1EA', '#F0E1D4', 30);
      s += face(250, 110, 34, 'joy', '#E0A83A', .55) + face(335, 150, 34, 'sad', '#2D5A7B', .55) + face(270, 220, 30, 'wow', '#C8553D', .55);
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M0 -70C40 -70 55 -30 40 0C30 20 24 26 24 44H-24C-24 26 -30 20 -40 0C-55 -30 -40 -70 0 -70Z" fill="#E0A83A"/><rect x="-22" y="48" width="44" height="12" rx="4" fill="#26323A"/><rect x="-18" y="64" width="36" height="10" rx="4" fill="#26323A"/></g>`;
      return { tint: '#FBF1EA', road: 'spread', svg: svg(s) }; },
    // 8 · Expectativas y atribuciones: un timón (control) y una tabla 2 × 2
    8: () => { let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += `<g transform="translate(295 165)" opacity=".5"><circle r="70" fill="none" stroke="#7A6248" stroke-width="10"/><circle r="16" fill="#7A6248"/>${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${f(Math.cos(a) * 16)} ${f(Math.sin(a) * 16)}L${f(Math.cos(a) * 92)} ${f(Math.sin(a) * 92)}" stroke="#7A6248" stroke-width="7" stroke-linecap="round"/>`; }).join('')}</g>`;
      s += `<g transform="translate(95 475)" opacity=".5">${[['#2D5A7B', -60, -60], ['#5FA47A', 2, -60], ['#E0A83A', -60, 2], ['#C8553D', 2, 2]].map(([c, x, y]) => `<rect x="${x}" y="${y}" width="58" height="58" rx="8" fill="${c}"/>`).join('')}</g>`;
      return { tint: '#EEF2F7', road: 'dice', svg: svg(s) }; },
    // 9 · Pérdida de control: una caja lanzadera y una cadena rota
    9: () => { let s = paper('#F1F3F5', '#E0E4E8', 32);
      s += `<g opacity=".5"><rect x="210" y="90" width="175" height="110" rx="6" fill="#fff" stroke="#26323A" stroke-width="5"/><path d="M297 90V160" stroke="#26323A" stroke-width="5"/><path d="M215 200h165" stroke="#E0A83A" stroke-width="5" stroke-dasharray="10 8"/><path d="M240 160q15-30 30 0" stroke="#7A5BA8" stroke-width="5" fill="#7A5BA8"/></g>`;
      s += `<g transform="translate(95 480)" opacity=".5" stroke="#2D5A7B" stroke-width="9" fill="none"><rect x="-75" y="-18" width="56" height="36" rx="18"/><rect x="-33" y="-18" width="56" height="36" rx="18"/><rect x="34" y="-28" width="56" height="36" rx="18" transform="rotate(-20 62 -10)"/></g>`;
      return { tint: '#F1F3F5', road: 'chain', svg: svg(s) }; },
    // 10 · El self: un espejo de mano y círculos de yoes posibles
    10: () => { let s = `<rect width="400" height="600" fill="#F3EEF8"/>`;
      s += `<g opacity=".45"><circle cx="300" cy="150" r="58" fill="#7A5BA8"/><circle cx="235" cy="100" r="28" fill="#5FA47A"/><circle cx="370" cy="85" r="24" fill="#E0A83A"/><circle cx="360" cy="235" r="30" fill="#C8553D"/></g>` + pers(300, 172, .9, '#fff', .7);
      s += `<g transform="translate(95 470) rotate(-15)" opacity=".5"><ellipse rx="48" ry="60" fill="#fff" stroke="#26323A" stroke-width="7"/><rect x="-10" y="58" width="20" height="62" rx="8" fill="#26323A"/><path d="M-22 -30Q-10 -42 6 -36" stroke="#9DC3DA" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#F3EEF8', road: 'water', svg: svg(s) }; },
    // 11 · Autoestima: una curva vital y un medidor
    11: () => { let s = paper('#F6F1E8', '#EAE1D2', 32);
      s += `<g opacity=".5"><path d="M200 260H390" stroke="#26323A" stroke-width="3"/><path d="M205 240C230 200 245 215 265 180S330 90 355 95S380 150 388 180" stroke="#C8553D" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      s += `<g transform="translate(95 485)" opacity=".5"><path d="M-70 0A70 70 0 0 1 70 0" stroke="#D8D0C0" stroke-width="18" fill="none"/><path d="M-70 0A70 70 0 0 1 35 -60" stroke="#5FA47A" stroke-width="18" fill="none"/><path d="M0 0L30 -48" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><circle r="9" fill="#26323A"/></g>`;
      return { tint: '#F6F1E8', road: 'trail', svg: svg(s) }; },
    // 12 · Sexo y género: dos campanas muy solapadas y figuras
    12: () => { let s = `<rect width="400" height="600" fill="#EEF4F6"/>`;
      s += bell(190, 250, 175, 150, '#2D5A7B', 5, .5, 'rgba(45,90,123,.12)') + bell(215, 250, 175, 150, '#C8553D', 5, .5, 'rgba(200,85,61,.12)');
      s += pers(60, 500, 1, '#2D5A7B', .5) + pers(110, 505, .95, '#C8553D', .5) + pers(160, 500, 1.05, '#7A5BA8', .5);
      return { tint: '#EEF4F6', road: 'bars', svg: svg(s) }; },
    // 13 · La edad: figuras de tres edades y un calendario
    13: () => { let s = paper('#F4F3EC', '#E6E4D6', 34);
      s += pers(230, 240, .7, '#E0A83A', .5) + pers(290, 240, 1.05, '#2D5A7B', .5) + pers(355, 240, 1, '#7A6248', .5) + `<path d="M375 200V250" stroke="#7A6248" stroke-width="5" opacity=".5"/>`;
      s += `<g transform="translate(95 475)" opacity=".5"><rect x="-60" y="-55" width="120" height="115" rx="10" fill="#fff" stroke="#26323A" stroke-width="5"/><rect x="-60" y="-55" width="120" height="28" rx="8" fill="#C8553D"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${-46 + (i % 3) * 34}" y="${-16 + Math.floor(i / 3) * 24}" width="24" height="16" rx="3" fill="${i === 4 ? '#5FA47A' : '#D8D0C0'}"/>`).join('')}</g>`;
      return { tint: '#F4F3EC', road: 'street', svg: svg(s) }; },
    // 14 · Genes y ambiente: una doble hélice y dos gemelos
    14: () => { let s = `<rect width="400" height="600" fill="#EDF5F2"/>`;
      s += `<g opacity=".5">${helix(215, 60, 230, .55, 22, '#2D5A7B', '#5FA47A', true)}</g>`;
      s += pers(70, 505, 1, '#7A5BA8', .5) + pers(125, 505, 1, '#7A5BA8', .5);
      return { tint: '#EDF5F2', road: 'dna', svg: svg(s) }; },
    // 15 · Salud y estrés: un corazón con trazado de ECG
    15: () => { let s = paper('#FBEDEA', '#F0DAD5', 30);
      s += heart(300, 160, 6, '#C8553D', .45) + `<path d="M200 165H260L275 130L292 200L305 150L318 165H390" stroke="#fff" stroke-width="6" fill="none" opacity=".8" stroke-linejoin="round"/>`;
      s += `<g transform="translate(95 480)" opacity=".5"><rect x="-55" y="-20" width="110" height="60" rx="14" fill="#fff" stroke="#2D5A7B" stroke-width="5"/><path d="M-20 10H20M0 -10V30" stroke="#C8553D" stroke-width="9" stroke-linecap="round"/><path d="M-25 -20V-36H25V-20" stroke="#2D5A7B" stroke-width="5" fill="none"/></g>`;
      return { tint: '#FBEDEA', road: 'ecg', svg: svg(s) }; },
    // 16 · Aula y trabajo: un birrete y un maletín
    16: () => { let s = `<rect width="400" height="600" fill="#EFF1F7"/>`;
      s += `<g transform="translate(300 150)" opacity=".5"><path d="M-95 0L0 -45L95 0L0 45Z" fill="#26323A"/><path d="M-55 20V60Q0 85 55 60V20" fill="#2D5A7B"/><path d="M85 5V60" stroke="#E0A83A" stroke-width="5"/><circle cx="85" cy="66" r="9" fill="#E0A83A"/></g>`;
      s += `<g transform="translate(95 480)" opacity=".5"><rect x="-65" y="-30" width="130" height="85" rx="10" fill="#7A6248"/><path d="M-22 -30V-48H22V-30" stroke="#7A6248" stroke-width="8" fill="none"/><path d="M-65 5H65" stroke="#5B4636" stroke-width="5"/><rect x="-10" y="-2" width="20" height="16" rx="3" fill="#E0A83A"/></g>`;
      return { tint: '#EFF1F7', road: 'street', svg: svg(s) }; }
  };

  // ---------- Psicología Penitenciaria ----------
  const keyc = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"><circle cx="-34" cy="0" r="18"/><path d="M-16 0H46M30 0v14M42 0v10"/></g>`;
  const grille = (x, y, w, h, col, op, n) => `<g opacity="${op || .5}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="${col}" stroke-width="5"/>${Array.from({ length: (n || 5) - 1 }, (_, i) => `<path d="M${f(x + w * (i + 1) / (n || 5))} ${y}V${y + h}" stroke="${col}" stroke-width="5"/>`).join('')}</g>`;
  const doorc = (x, y, s, col, open, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><rect x="-26" y="-50" width="52" height="100" rx="3" fill="#fff" stroke="#26323A" stroke-width="4"/><path d="M-26 -50L${-26 + 52 * (1 - open)} ${-50 + 8 * open}V${50 - 8 * open}L-26 50Z" fill="${col}"/><circle cx="${-26 + 44 * (1 - open)}" cy="2" r="4" fill="#fff"/></g>`;
  const gavel = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(-30)" opacity="${op || .5}"><rect x="-40" y="-18" width="80" height="36" rx="8" fill="${col}"/><rect x="-6" y="18" width="12" height="80" rx="5" fill="#7A6248"/></g><rect x="${x - 60 * s}" y="${y + 70 * s}" width="${120 * s}" height="${16 * s}" rx="5" fill="#7A6248" opacity="${op || .5}"/>`;
  const PN = {
    // 1 · Nacimiento de la prisión: planta panóptica con torre central y una pluma ilustrada
    1: () => { let s = paper('#F4EFE6', '#E6DCCB', 32);
      s += `<g opacity=".5" transform="translate(290 160)"><circle r="96" fill="#fff" stroke="#26323A" stroke-width="5"/>${Array.from({ length: 16 }, (_, i) => `<path d="M0 -96V-62" stroke="#26323A" stroke-width="4" transform="rotate(${i * 22.5})"/>`).join('')}<circle r="62" fill="none" stroke="#26323A" stroke-width="3"/><circle r="22" fill="#C8553D"/></g>`;
      s += `<g transform="translate(95 470) rotate(-28)" opacity=".5"><path d="M0 -80C30 -50 26 10 0 50C-26 10 -30 -50 0 -80Z" fill="#2D5A7B"/><path d="M0 -60V70" stroke="#26323A" stroke-width="4"/></g>`;
      return { tint: '#F4EFE6', road: 'ink', svg: svg(s) }; },
    // 2 · Derecho penitenciario: balanza y un código con párrafos
    2: () => { let s = `<rect width="400" height="600" fill="#EEF2F6"/>`;
      s += scale2(290, 160, 1.2, '#2D5A7B', .5);
      s += card(95, 470, 120, 150, -6, '#7A5BA8', .5, 6);
      s += `<text x="95" y="430" font-size="38" font-weight="700" fill="#7A5BA8" opacity=".5" text-anchor="middle" transform="rotate(-6 95 470)">§</text>`;
      return { tint: '#EEF2F6', road: 'ruler', svg: svg(s) }; },
    // 3 · Recorrido penitenciario: escalera de tres grados y una llave
    3: () => { let s = paper('#EFF5F1', '#DCE9E0', 36);
      s += `<g opacity=".5">${[['#C8553D', 0], ['#2D5A7B', 1], ['#5FA47A', 2]].map(([c, i]) => `<rect x="${210 + i * 58}" y="${220 - i * 55}" width="58" height="${60 + i * 55}" fill="${c}"/><text x="${239 + i * 58}" y="${252 - i * 55}" font-size="22" font-weight="700" fill="#fff" text-anchor="middle">${i + 1}º</text>`).join('')}</g>`;
      s += keyc(95, 470, 1.3, '#E0A83A', .55);
      return { tint: '#EFF5F1', road: 'trail', svg: svg(s) }; },
    // 4 · Fines de la pena: mazo judicial y balanza
    4: () => { let s = `<rect width="400" height="600" fill="#F6F0EC"/>`;
      s += gavel(290, 150, 1.2, '#C8553D', .5);
      s += scale2(95, 470, .9, '#26323A', .45);
      return { tint: '#F6F0EC', road: 'ink', svg: svg(s) }; },
    // 5 · Penas sin cárcel: casa (localización permanente) y herramientas de trabajo comunitario
    5: () => { let s = `<rect width="400" height="600" fill="#EFF4EC"/>`;
      s += `<g opacity=".5" transform="translate(290 160)"><path d="M-80 0L0 -70L80 0Z" fill="#C8553D"/><rect x="-62" y="0" width="124" height="90" fill="#fff" stroke="#26323A" stroke-width="5"/><rect x="-16" y="34" width="32" height="56" fill="#5FA47A"/><rect x="26" y="18" width="24" height="24" fill="#E0A83A"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5" stroke-linecap="round"><path d="M-30 50L20 -60" stroke="#7A6248" stroke-width="8"/><path d="M8 -70l32 14l-10 22l-32 -14z" fill="#2D5A7B"/><path d="M30 50L-10 -50" stroke="#7A6248" stroke-width="8"/><path d="M-26 -62h32l-6 22h-20z" fill="#E0A83A"/></g>`;
      return { tint: '#EFF4EC', road: 'street', svg: svg(s) }; },
    // 6 · El psicólogo: informe con lista de comprobación y una mesa de equipo
    6: () => { let s = paper('#F2F0F7', '#E3DFEE', 30);
      s += clip(290, 160, 1.3, '#7A5BA8', .5, 4);
      s += `<g opacity=".5"><ellipse cx="95" cy="480" rx="70" ry="26" fill="#E0A83A"/></g>` + [[-60, 0], [-20, -28], [20, -28], [60, 0]].map(([a, b]) => pers(95 + a, 470 + b, .6, '#2D5A7B', .5)).join('');
      return { tint: '#F2F0F7', road: 'talk', svg: svg(s) }; },
    // 7 · Sociedad de los presos: pirámide de jerarquía informal y ventana con barrotes
    7: () => { let s = `<rect width="400" height="600" fill="#EDEFF2"/>`;
      s += `<g opacity=".5"><path d="M290 70L380 250H200Z" fill="#C8553D" opacity=".35"/></g>` + pers(290, 140, .6, '#26323A', .55) + pers(260, 200, .55, '#2D5A7B', .5) + pers(320, 200, .55, '#2D5A7B', .5) + pers(230, 250, .5, '#5FA47A', .5) + pers(290, 250, .5, '#5FA47A', .5) + pers(350, 250, .5, '#5FA47A', .5);
      s += grille(35, 410, 120, 120, '#26323A', .5, 5);
      return { tint: '#EDEFF2', road: 'chain', svg: svg(s) }; },
    // 8 · Efectos del encierro: celda con luna y madre con criatura
    8: () => { let s = `<rect width="400" height="600" fill="#ECEEF5"/>`;
      s += grille(220, 70, 160, 170, '#2D5A7B', .5, 6);
      s += `<circle cx="330" cy="120" r="22" fill="#E0A83A" opacity=".5"/>`;
      s += pers(80, 480, 1.1, '#7A5BA8', .5) + pers(118, 492, .6, '#C8553D', .5);
      return { tint: '#ECEEF5', road: 'night', svg: svg(s) }; },
    // 9 · Biología y personalidad: cerebro y hélice
    9: () => { let s = paper('#F3EEF3', '#E7DDE7', 34);
      s += brain(290, 160, 1.4, '#7A5BA8', .5);
      let d1 = '', d2 = '', r = '';
      for (let i = 0; i <= 40; i++) { const y = 400 + i * 4, x = Math.sin(i / 40 * Math.PI * 3) * 30; d1 += (i ? 'L' : 'M') + f(95 + x) + ' ' + y; d2 += (i ? 'L' : 'M') + f(95 - x) + ' ' + y; if (i % 4 == 0) r += `<path d="M${f(95 + x)} ${y}H${f(95 - x)}" stroke="#E0A83A" stroke-width="4"/>`; }
      s += `<g opacity=".5">${r}<path d="${d1}" stroke="#2D5A7B" stroke-width="6" fill="none"/><path d="${d2}" stroke="#C8553D" stroke-width="6" fill="none"/></g>`;
      return { tint: '#F3EEF3', road: 'dna', svg: svg(s) }; },
    // 10 · Sociedad, riesgo e integración: red de personas y tres círculos del triple riesgo
    10: () => { let s = `<rect width="400" height="600" fill="#EEF5F3"/>`;
      const P = [[230, 110], [330, 90], [370, 190], [280, 220], [210, 210]];
      s += `<g opacity=".4">${P.map(([a, b], i) => P.slice(i + 1).map(([c, d]) => `<path d="M${a} ${b}L${c} ${d}" stroke="#26323A" stroke-width="2"/>`).join('')).join('')}</g>` + P.map(([a, b], i) => pers(a, b + 18, .5, ['#2D5A7B', '#5FA47A', '#C8553D', '#7A5BA8', '#E0A83A'][i], .55)).join('');
      s += `<g opacity=".45"><circle cx="70" cy="455" r="44" fill="#C8553D"/><circle cx="120" cy="455" r="44" fill="#2D5A7B"/><circle cx="95" cy="495" r="44" fill="#E0A83A"/></g>`;
      return { tint: '#EEF5F3', road: 'dots', svg: svg(s) }; },
    // 11 · Evaluar a la persona: expediente y lupa
    11: () => { let s = paper('#F5F2EA', '#E8E1D2', 30);
      s += card(290, 160, 150, 190, 5, '#2D5A7B', .5, 9);
      s += lens(90, 465, 1.2, '#C8553D', .5);
      return { tint: '#F5F2EA', road: 'grid', svg: svg(s) }; },
    // 12 · Riesgo de reincidencia: barras por nivel y un indicador
    12: () => { let s = paper('#F1F3F7', '#E1E5EE', 30);
      s += bars(220, 250, [50, 100, 170], 44, 14, ['#5FA47A', '#E0A83A', '#C8553D'], .5);
      s += `<g transform="translate(95 480)" opacity=".5"><path d="M-60 0A60 60 0 0 1 60 0" stroke="#5FA47A" stroke-width="16" fill="none"/><path d="M-60 0A60 60 0 0 1 -18 -57" stroke="#5FA47A" stroke-width="16" fill="none"/><path d="M18 -57A60 60 0 0 1 60 0" stroke="#C8553D" stroke-width="16" fill="none"/><path d="M0 0L30 -40" stroke="#26323A" stroke-width="6" stroke-linecap="round"/><circle r="8" fill="#26323A"/></g>`;
      return { tint: '#F1F3F7', road: 'bars', svg: svg(s) }; },
    // 13 · Terapeuta o perito: dos caras y balanza
    13: () => { let s = `<rect width="400" height="600" fill="#F4F0F5"/>`;
      s += face(255, 150, 46, 'joy', '#5FA47A', .55) + face(335, 175, 46, 'neutral', '#2D5A7B', .55);
      s += scale2(95, 470, .9, '#7A5BA8', .45);
      return { tint: '#F4F0F5', road: 'ruler', svg: svg(s) }; },
    // 14 · Programas de IIPP: tarjetas de programa y manos con corazón
    14: () => { let s = paper('#F0F4EE', '#DFE8DA', 34);
      s += card(270, 140, 110, 140, -8, '#2D5A7B', .5, 6) + card(320, 190, 110, 140, 6, '#5FA47A', .5, 6);
      s += heart(95, 470, 3.4, '#C8553D', .5);
      return { tint: '#F0F4EE', road: 'rope', svg: svg(s) }; },
    // 15 · Qué funciona: barras que bajan (menos reincidencia) y una estrella
    15: () => { let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += bars(215, 250, [160, 120, 80], 46, 14, ['#8A949B', '#2D5A7B', '#5FA47A'], .5);
      s += `<path d="M220 80L370 170" stroke="#C8553D" stroke-width="5" stroke-dasharray="10 8" opacity=".5"/>`;
      s += star(95, 470, 60, '#E0A83A', .5);
      return { tint: '#EEF2F7', road: 'trail', svg: svg(s) }; },
    // 16 · Regímenes: tres puertas (cerrada, entornada, abierta) y una llave
    16: () => { let s = paper('#F5F1EA', '#E8E0D2', 32);
      s += doorc(230, 160, 1.1, '#C8553D', 0, .5) + doorc(295, 160, 1.1, '#2D5A7B', .45, .5) + doorc(360, 160, 1.1, '#5FA47A', .85, .5);
      s += keyc(95, 470, 1.3, '#26323A', .5);
      return { tint: '#F5F1EA', road: 'street', svg: svg(s) }; }
  };
  const DA = {
    // 1 · Ciclo vital: curvas de ganancias y pérdidas que se cruzan, y una espiral de vida
    1: () => { let s = paper('#F2F4F7', '#E2E7EE', 32);
      s += `<g opacity=".5" fill="none" stroke-width="7" stroke-linecap="round"><path d="M190 100C250 110 300 150 380 250" stroke="#C8553D"/><path d="M190 250C250 240 300 200 380 100" stroke="#5FA47A"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5" fill="none" stroke="#2D5A7B" stroke-width="6" stroke-linecap="round"><path d="M0 0a10 10 0 0 1 20 0a20 20 0 0 1 -40 0a30 30 0 0 1 60 0a40 40 0 0 1 -80 0a50 50 0 0 1 100 0"/></g>`;
      return { tint: '#F2F4F7', road: 'ruler', svg: svg(s) }; },
    // 2 · Edades de la vida: personas de tamaños crecientes y una tarta de cumpleaños con 100
    2: () => { let s = `<rect width="400" height="600" fill="#F6F1EA"/>`;
      s += [[210, .7, '#E0A83A'], [255, .8, '#5FA47A'], [302, .9, '#2D5A7B'], [350, .85, '#7A5BA8']].map(([x, k, c]) => pers(x, 230, k * 1.3, c, .5)).join('');
      s += `<g transform="translate(95 480)" opacity=".5"><rect x="-60" y="-20" width="120" height="60" rx="8" fill="#C8553D"/><rect x="-50" y="-50" width="100" height="34" rx="6" fill="#E0A83A"/><path d="M-30 -50v-26M0 -50v-30M30 -50v-26" stroke="#26323A" stroke-width="4"/><text x="0" y="22" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">100</text></g>`;
      return { tint: '#F6F1EA', road: 'dots', svg: svg(s) }; },
    // 3 · Etapas clásicas: escalera de Erikson y un árbol generativo
    3: () => { let s = paper('#EFF5F1', '#DCE9E0', 36);
      s += `<g opacity=".5">${['#5FA47A', '#E0A83A', '#7A5BA8'].map((c, i) => `<rect x="${200 + i * 60}" y="${230 - i * 55}" width="60" height="${55 + i * 55}" fill="${c}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M-6 60V-10h12V60z" fill="#7A6248"/><circle cy="-40" r="42" fill="#5FA47A"/><circle cx="-30" cy="-14" r="24" fill="#5FA47A"/><circle cx="30" cy="-14" r="24" fill="#5FA47A"/></g>`;
      return { tint: '#EFF5F1', road: 'trail', svg: svg(s) }; },
    // 4 · Teorías contemporáneas: libro abierto con narrativa y escalones de conciencia
    4: () => { let s = `<rect width="400" height="600" fill="#F2F0F7"/>`;
      s += `<g transform="translate(290 170)" opacity=".5"><path d="M-90 -60Q-45 -80 0 -60V70Q-45 50 -90 70Z" fill="#fff" stroke="#7A5BA8" stroke-width="5"/><path d="M90 -60Q45 -80 0 -60V70Q45 50 90 70Z" fill="#fff" stroke="#7A5BA8" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<path d="M-74 ${-36 + i * 22}H-16M16 ${-36 + i * 22}H74" stroke="#7A5BA8" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
      s += bubble(40, 430, 120, 64, '#2D5A7B', .45);
      return { tint: '#F2F0F7', road: 'talk', svg: svg(s) }; },
    // 5 · Transiciones y crisis: puerta entreabierta y un reloj social
    5: () => { let s = `<rect width="400" height="600" fill="#F6F0EC"/>`;
      s += `<g transform="translate(290 170)" opacity=".5"><rect x="-60" y="-100" width="120" height="200" fill="#26323A"/><path d="M-60 -100L20 -84V116L-60 100Z" fill="#E0A83A"/><circle cx="6" cy="10" r="6" fill="#26323A"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><circle r="62" fill="#fff" stroke="#C8553D" stroke-width="7"/><path d="M0 0V-40M0 0L28 18" stroke="#26323A" stroke-width="6" stroke-linecap="round"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 -54V-46" stroke="#C8553D" stroke-width="4" transform="rotate(${i * 30})"/>`).join('')}</g>`;
      return { tint: '#F6F0EC', road: 'street', svg: svg(s) }; },
    // 6 · Madurez psicológica: hexágono del bienestar y una brújula
    6: () => { let s = paper('#EEF2F6', '#DFE6EE', 30);
      const hx = Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [290 + 90 * Math.cos(a), 170 + 90 * Math.sin(a)]; });
      s += `<g opacity=".5"><path d="M${hx.map(p => p.map(f).join(' ')).join('L')}Z" fill="#fff" stroke="#2D5A7B" stroke-width="5"/>${hx.map((p, i) => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="14" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8', '#C8553D', '#26323A'][i]}"/>`).join('')}</g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><circle r="58" fill="#fff" stroke="#26323A" stroke-width="5"/><path d="M0 -44L12 0L0 44L-12 0Z" fill="#C8553D"/><path d="M0 0L12 0L0 44L-12 0Z" fill="#2D5A7B"/></g>`;
      return { tint: '#EEF2F6', road: 'grid', svg: svg(s) }; },
    // 7 · Adultez emergente: llaves de casa y una mochila con señal de interrogación
    7: () => { let s = `<rect width="400" height="600" fill="#FBF3E4"/>`;
      s += `<g transform="translate(290 170)" opacity=".5"><path d="M-80 0L0 -70L80 0Z" fill="#C8553D"/><rect x="-62" y="0" width="124" height="90" fill="#fff" stroke="#26323A" stroke-width="5"/><rect x="-16" y="34" width="32" height="56" fill="#E0A83A"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><rect x="-46" y="-50" width="92" height="110" rx="22" fill="#2D5A7B"/><path d="M-24 -50V-70A24 24 0 0 1 24 -70V-50" fill="none" stroke="#2D5A7B" stroke-width="8"/><text x="0" y="28" font-size="56" font-weight="700" fill="#fff" text-anchor="middle">?</text></g>`;
      return { tint: '#FBF3E4', road: 'crumbs', svg: svg(s) }; },
    // 8 · Cuerpo a mitad de la vida: gafas de lectura y una mancuerna
    8: () => { let s = `<rect width="400" height="600" fill="#EFF4EC"/>`;
      s += `<g transform="translate(290 170)" opacity=".5" fill="none" stroke="#26323A" stroke-width="7"><circle cx="-48" r="36" fill="#fff"/><circle cx="48" r="36" fill="#fff"/><path d="M-12 -4Q0 -16 12 -4M-84 -6L-104 -30M84 -6L104 -30"/></g>`;
      s += `<g transform="translate(95 470) rotate(-20)" opacity=".5"><rect x="-50" y="-6" width="100" height="12" fill="#26323A"/><rect x="-74" y="-30" width="24" height="60" rx="5" fill="#5FA47A"/><rect x="50" y="-30" width="24" height="60" rx="5" fill="#5FA47A"/></g>`;
      return { tint: '#EFF4EC', road: 'ecg', svg: svg(s) }; },
    // 9 · Inteligencia adulta: dos curvas (fluida y cristalizada) y un cristal facetado
    9: () => { let s = paper('#F2F4F7', '#E2E7EE', 32);
      s += `<g opacity=".5" fill="none" stroke-width="7" stroke-linecap="round"><path d="M190 90C260 100 320 170 385 260" stroke="#C8553D"/><path d="M190 240C250 160 320 120 385 140" stroke="#2D5A7B"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M0 -70L50 -20L30 60H-30L-50 -20Z" fill="#7A5BA8"/><path d="M0 -70L-14 -20L0 60L14 -20Z" fill="#fff" opacity=".45"/><path d="M-50 -20H50" stroke="#fff" stroke-width="3"/></g>`;
      return { tint: '#F2F4F7', road: 'bars', svg: svg(s) }; },
    // 10 · Cerebro y prevención: cerebro estilizado y una zapatilla de correr
    10: () => { let s = `<rect width="400" height="600" fill="#F1EEF6"/>`;
      s += `<g transform="translate(290 170)" opacity=".5"><path d="M-90 10C-100 -50 -50 -90 0 -80C50 -96 100 -50 92 0C100 50 50 80 0 70C-50 84 -90 60 -90 10Z" fill="#E7A3B4"/><path d="M0 -78V68M-60 -30Q-30 -10 -60 20M60 -30Q30 -10 60 20M-30 -60Q-10 -40 -30 -20M30 -60Q10 -40 30 -20" stroke="#B5677C" stroke-width="5" fill="none"/></g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M-70 20Q-70 -10 -40 -16L0 -40Q20 -10 60 0Q80 6 80 24V34H-70Z" fill="#5FA47A"/><path d="M-70 34H80" stroke="#26323A" stroke-width="6"/></g>`;
      return { tint: '#F1EEF6', road: 'gyrus', svg: svg(s) }; },
    // 11 · Bienestar y personalidad: curva en U y una cara serena
    11: () => { let s = `<rect width="400" height="600" fill="#FBF3E4"/>`;
      s += `<path d="M190 110Q285 330 385 110" fill="none" stroke="#E0A83A" stroke-width="9" opacity=".55" stroke-linecap="round"/>`;
      s += face(95, 470, 56, 'joy', '#2D5A7B', .5);
      return { tint: '#FBF3E4', road: 'wave', svg: svg(s) }; },
    // 12 · Vínculos, trabajo y ocio: convoy de círculos con personas y un maletín
    12: () => { let s = `<rect width="400" height="600" fill="#EEF2F6"/>`;
      s += `<g opacity=".45" fill="none" stroke="#2D5A7B" stroke-width="5"><circle cx="290" cy="170" r="100"/><circle cx="290" cy="170" r="66"/><circle cx="290" cy="170" r="32" fill="#C8553D" stroke="none"/></g>`;
      s += [[290, 112], [350, 170], [230, 190], [300, 250]].map(([x, y]) => pers(x, y + 20, .5, '#5FA47A', .55)).join('');
      s += `<g transform="translate(95 470)" opacity=".5"><rect x="-60" y="-34" width="120" height="84" rx="10" fill="#7A5BA8"/><path d="M-20 -34V-50H20V-34" fill="none" stroke="#7A5BA8" stroke-width="8"/><path d="M-60 0H60" stroke="#fff" stroke-width="4"/></g>`;
      return { tint: '#EEF2F6', road: 'rope', svg: svg(s) }; },
    // 13 · Envejecimiento normal y patológico: cromosoma con telómeros y un bastón
    13: () => { let s = paper('#F6F0EC', '#EADFD6', 32);
      s += `<g transform="translate(290 170) rotate(20)" opacity=".5"><path d="M-22 -100Q0 -70 -22 0Q0 70 -22 100" stroke="#2D5A7B" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M22 -100Q0 -70 22 0Q0 70 22 100" stroke="#2D5A7B" stroke-width="30" fill="none" stroke-linecap="round"/>${[[-22, -100], [22, -100], [-22, 100], [22, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#E0A83A"/>`).join('')}</g>`;
      s += `<g transform="translate(95 470)" opacity=".5"><path d="M10 70V-40Q10 -70 -20 -70Q-44 -70 -44 -46" fill="none" stroke="#7A6248" stroke-width="12" stroke-linecap="round"/></g>`;
      return { tint: '#F6F0EC', road: 'dna', svg: svg(s) }; },
    // 14 · Envejecer bien: piano (SOC) y un corazón
    14: () => { let s = `<rect width="400" height="600" fill="#EFF5F1"/>`;
      s += `<g transform="translate(290 170)" opacity=".5"><rect x="-100" y="-50" width="200" height="100" fill="#fff" stroke="#26323A" stroke-width="5"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${-100 + (i + 1) * 20} -50V50" stroke="#26323A" stroke-width="3"/>`).join('')}${[0, 1, 3, 4, 5, 7, 8].map(i => `<rect x="${-86 + i * 20}" y="-50" width="12" height="58" fill="#26323A"/>`).join('')}</g>`;
      s += heart(95, 470, 3.2, '#C8553D', .5);
      return { tint: '#EFF5F1', road: 'vine', svg: svg(s) }; },
    // 15 · Transiciones de la vejez: abuelo con nieto y una vela
    15: () => { let s = `<rect width="400" height="600" fill="#F2F0F7"/>`;
      s += pers(270, 210, 1.6, '#7A5BA8', .5) + pers(340, 235, 1.0, '#E0A83A', .55);
      s += `<g transform="translate(95 470)" opacity=".5"><rect x="-22" y="-30" width="44" height="100" rx="6" fill="#fff" stroke="#26323A" stroke-width="5"/><path d="M0 -30V-44" stroke="#26323A" stroke-width="4"/><path d="M0 -86C16 -66 14 -50 0 -46C-14 -50 -16 -66 0 -86Z" fill="#E0A83A"/></g>`;
      return { tint: '#F2F0F7', road: 'trail', svg: svg(s) }; },
    // 16 · Nuevas miradas: tableta con videollamada y barras demográficas
    16: () => { let s = paper('#EEF2F6', '#DFE6EE', 30);
      s += `<g transform="translate(290 170)" opacity=".5"><rect x="-80" y="-110" width="160" height="220" rx="16" fill="#26323A"/><rect x="-66" y="-92" width="132" height="176" rx="6" fill="#fff"/></g>` + pers(290, 200, 1.1, '#2D5A7B', .55);
      s += bars(40, 520, [40, 65, 100], 34, 12, ['#2D5A7B', '#E0A83A', '#C8553D'], .5);
      return { tint: '#EEF2F6', road: 'bars', svg: svg(s) }; }
  };

  // ---------- Estadística Aplicada (estadistica-2) ----------
  const E2pts = (r, n, x0, y0, w, h, col, op, fn) => Array.from({ length: n }, () => { const x = r() * w, y = fn ? fn(x / w, r) * h : r() * h; return `<circle cx="${f(x0 + x)}" cy="${f(y0 + h - y)}" r="5" fill="${col}" opacity="${op}"/>`; }).join('');
  const E2axes = (x0, y0, w, h, col, op) => `<path d="M${x0} ${y0 - h}V${y0}H${x0 + w}" stroke="${col}" stroke-width="4" fill="none" opacity="${op}" stroke-linecap="round"/>`;
  const E2ci = (x, y, half, col, op) => `<g opacity="${op}"><path d="M${x - half} ${y}H${x + half}M${x - half} ${y - 8}V${y + 8}M${x + half} ${y - 8}V${y + 8}" stroke="${col}" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="8" fill="${col}"/></g>`;
  const E2 = {
    // 1 · Informe científico: páginas de artículo y pluma
    1: () => { let s = paper('#F6F2EA', '#E7E0D2', 24);
      s += card(300, 150, 120, 160, 8, '#2D5A7B', .5, 7) + card(250, 190, 120, 160, -6, '#7A5BA8', .45, 7);
      s += `<g opacity=".5" transform="translate(95 470) rotate(-35)"><path d="M0 -70C30 -40 26 20 0 60C-26 20 -30 -40 0 -70Z" fill="#C8553D"/><path d="M0 -60V80" stroke="#26323A" stroke-width="4"/></g>`;
      return { tint: '#F6F2EA', road: 'ink', svg: svg(s) }; },
    // 2 · Contraste de hipótesis: campana con colas y balanza
    2: () => { let s = `<rect width="400" height="600" fill="#EEF3F7"/>`;
      s += bell(190, 250, 200, 140, '#2D5A7B', 6, .5, 'rgba(45,90,123,.12)') + `<path d="M190 250H220M360 250H390" stroke="#C8553D" stroke-width="12" opacity=".5"/>`;
      s += `<g opacity=".45" transform="translate(95 470)" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round"><path d="M0 -60V50M-55 -45H55M-30 50H30"/><path d="M-55 -45L-75 0H-35Z M55 -45L35 0H75Z" fill="#E0A83A"/></g>`;
      return { tint: '#EEF3F7', road: 'ruler', svg: svg(s) }; },
    // 3 · Errores y potencia: dos campanas solapadas y diana
    3: () => { let s = `<rect width="400" height="600" fill="#F4F0F7"/>`;
      s += bell(180, 260, 160, 140, '#2D5A7B', 5, .5) + bell(240, 260, 160, 140, '#C8553D', 5, .5, 'rgba(200,85,61,.15)');
      s += `<g opacity=".45" transform="translate(95 470)">${[60, 44, 28, 12].map((r, i) => `<circle r="${r}" fill="${i % 2 ? '#fff' : '#7A5BA8'}"/>`).join('')}<path d="M70 -70L0 0" stroke="#26323A" stroke-width="5"/></g>`;
      return { tint: '#F4F0F7', road: 'dots', svg: svg(s) }; },
    // 4 · Tamaños del efecto e intervalos: intervalos apilados y regla
    4: () => { const r = rng(404); let s = `<rect width="400" height="600" fill="#F1F6F1"/>`;
      for (let i = 0; i < 7; i++) s += E2ci(f(280 + (r() - .5) * 50), 80 + i * 30, f(30 + r() * 25), i === 4 ? '#C8553D' : '#5FA47A', .5);
      s += `<path d="M280 60V290" stroke="#26323A" stroke-width="3" stroke-dasharray="6 6" opacity=".4"/>`;
      s += `<g opacity=".45" transform="translate(90 480) rotate(-20)"><rect x="-80" y="-18" width="160" height="36" rx="5" fill="#E0A83A"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${-70 + i * 17.5} -18v${i % 2 ? 10 : 18}" stroke="#26323A" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#F1F6F1', road: 'ruler', svg: svg(s) }; },
    // 5 · Crisis de replicación: barras que encogen y lupa
    5: () => { let s = `<rect width="400" height="600" fill="#F8F1EE"/>`;
      s += bars(205, 270, [190, 75], 70, 30, ['#2D5A7B', '#C8553D'], .5);
      s += `<g opacity=".45" transform="translate(95 470) rotate(-35)"><circle r="42" fill="#fff" stroke="#26323A" stroke-width="8"/><path d="M0 42V115" stroke="#7A5BA8" stroke-width="15" stroke-linecap="round"/><path d="M-16 0l10 12l20 -24" stroke="#5FA47A" stroke-width="6" fill="none"/></g>`;
      return { tint: '#F8F1EE', road: 'chain', svg: svg(s) }; },
    // 6 · Equivalencia y Bayes: franja de equivalencia y dados
    6: () => { let s = `<rect width="400" height="600" fill="#EEF5F4"/>`;
      s += `<rect x="230" y="70" width="110" height="210" fill="#5FA47A" opacity=".25"/><path d="M230 70V280M340 70V280" stroke="#5FA47A" stroke-width="4" stroke-dasharray="8 6" opacity=".6"/>` + E2ci(285, 130, 35, '#2D5A7B', .55) + E2ci(300, 210, 25, '#2D5A7B', .55);
      s += die(80, 460, 1.4, -14, 5, '#7A5BA8') + die(140, 500, 1.1, 12, 2, '#C8553D');
      return { tint: '#EEF5F4', road: 'dice', svg: svg(s) }; },
    // 7 · Linealidad y normalidad: gráfico Q-Q y campana
    7: () => { const r = rng(707); let s = paper('#F3F5F9', '#E1E7EF', 30);
      s += E2axes(200, 280, 190, 200, '#26323A', .45) + `<path d="M210 270L380 90" stroke="#C8553D" stroke-width="4" opacity=".5"/>`;
      for (let i = 0; i < 12; i++) { const t = i / 11; s += `<circle cx="${f(212 + t * 165)}" cy="${f(268 - t * 175 + (r() - .5) * 18)}" r="6" fill="#2D5A7B" opacity=".55"/>`; }
      s += bell(20, 510, 150, 110, '#5FA47A', 6, .5, 'rgba(95,164,122,.2)');
      return { tint: '#F3F5F9', road: 'grid', svg: svg(s) }; },
    // 8 · Varianzas y remedios: residuos en embudo y caja de herramientas
    8: () => { const r = rng(808); let s = `<rect width="400" height="600" fill="#F7F4EC"/>`;
      s += `<path d="M190 175H390" stroke="#26323A" stroke-width="3" opacity=".4"/>`;
      for (let i = 0; i < 26; i++) { const t = r(); s += `<circle cx="${f(195 + t * 190)}" cy="${f(175 + (r() - .5) * (15 + t * 190))}" r="5" fill="#C8553D" opacity=".5"/>`; }
      s += `<g opacity=".45" transform="translate(95 480)"><rect x="-70" y="-30" width="140" height="70" rx="8" fill="#2D5A7B"/><path d="M-30 -30V-48H30V-30" stroke="#26323A" stroke-width="7" fill="none"/><rect x="-70" y="-6" width="140" height="10" fill="#E0A83A"/></g>`;
      return { tint: '#F7F4EC', road: 'pegs', svg: svg(s) }; },
    // 9 · Dos grupos: dos campanas y dos grupos de personas
    9: () => { const r = rng(909); let s = `<rect width="400" height="600" fill="#EEF3F7"/>`;
      s += bell(170, 250, 150, 130, '#2D5A7B', 5, .5, 'rgba(45,90,123,.15)') + bell(240, 250, 150, 110, '#C8553D', 5, .5, 'rgba(200,85,61,.15)');
      s += crowd(r, 4, 30, 470, 70, 30, ['#2D5A7B'], .8, .5) + crowd(r, 4, 120, 480, 70, 30, ['#C8553D'], .8, .5);
      return { tint: '#EEF3F7', road: 'street', svg: svg(s) }; },
    // 10 · Medidas relacionadas: antes y después unidos por líneas
    10: () => { const r = rng(1010); let s = paper('#F3F7F2', '#E0EADC', 30);
      for (let i = 0; i < 7; i++) { const a = 90 + r() * 170, b = a - 20 - r() * 50; s += `<path d="M230 ${f(a)}L350 ${f(b)}" stroke="#5FA47A" stroke-width="4" opacity=".5"/><circle cx="230" cy="${f(a)}" r="7" fill="#2D5A7B" opacity=".55"/><circle cx="350" cy="${f(b)}" r="7" fill="#C8553D" opacity=".55"/>`; }
      s += pers(80, 480, 1.3, '#7A5BA8', .5) + `<path d="M115 460q30 -30 60 0" stroke="#26323A" stroke-width="4" fill="none" opacity=".4"/>` + pers(200, 480, 1.3, '#7A5BA8', .35);
      return { tint: '#F3F7F2', road: 'trail', svg: svg(s) }; },
    // 11 · ANOVA de un factor: tres campanas y barras apiladas de SC
    11: () => { let s = `<rect width="400" height="600" fill="#F6F1F7"/>`;
      s += bell(170, 260, 130, 120, '#2D5A7B', 5, .5) + bell(215, 260, 130, 120, '#5FA47A', 5, .5) + bell(260, 260, 130, 120, '#C8553D', 5, .5);
      s += `<g opacity=".5" transform="translate(40 440)"><rect width="150" height="30" rx="5" fill="#26323A"/><rect y="45" width="60" height="30" rx="5" fill="#E0A83A"/><rect x="65" y="45" width="85" height="30" rx="5" fill="#2D5A7B"/></g>`;
      return { tint: '#F6F1F7', road: 'bars', svg: svg(s) }; },
    // 12 · Comparaciones múltiples: medias unidas por pares y escudo
    12: () => { let s = `<rect width="400" height="600" fill="#F1F5F8"/>`; const P = [[230, 110], [350, 120], [250, 250], [360, 240]];
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) s += `<path d="M${P[i][0]} ${P[i][1]}L${P[j][0]} ${P[j][1]}" stroke="#7A5BA8" stroke-width="3" opacity=".4"/>`;
      s += P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="18" fill="${['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A'][i]}" opacity=".55"/>`).join('');
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M0 -70L60 -45V5C60 40 30 60 0 72C-30 60 -60 40 -60 5V-45Z" fill="#2D5A7B"/><path d="M-22 0l16 18l30 -36" stroke="#fff" stroke-width="8" fill="none"/></g>`;
      return { tint: '#F1F5F8', road: 'pegs', svg: svg(s) }; },
    // 13 · Medidas repetidas: trayectorias individuales en el tiempo y reloj
    13: () => { const r = rng(1313); let s = paper('#F5F2EC', '#E6DFD2', 30);
      for (let i = 0; i < 6; i++) { const b = 120 + r() * 120; let d = ''; [0, 1, 2, 3].forEach(k => { d += (k ? 'L' : 'M') + (210 + k * 55) + ' ' + f(b - k * (10 + r() * 15)); }); s += `<path d="${d}" stroke="${['#2D5A7B', '#C8553D', '#5FA47A'][i % 3]}" stroke-width="4" fill="none" opacity=".5"/>`; }
      s += `<g opacity=".45" transform="translate(95 470)"><circle r="56" fill="#fff" stroke="#26323A" stroke-width="7"/><path d="M0 0V-34M0 0L24 14" stroke="#C8553D" stroke-width="7" stroke-linecap="round"/></g>`;
      return { tint: '#F5F2EC', road: 'chain', svg: svg(s) }; },
    // 14 · Interacción: líneas cruzadas y cuadrícula 2 × 2
    14: () => { let s = `<rect width="400" height="600" fill="#EEF4F2"/>`;
      s += E2axes(200, 280, 190, 200, '#26323A', .4) + `<path d="M225 110L370 250" stroke="#2D5A7B" stroke-width="8" opacity=".5" stroke-linecap="round"/><path d="M225 250L370 110" stroke="#C8553D" stroke-width="8" opacity=".5" stroke-linecap="round"/>`;
      s += `<g opacity=".45" transform="translate(50 430)">${[[0, 0, '#2D5A7B'], [60, 0, '#5FA47A'], [0, 60, '#E0A83A'], [60, 60, '#7A5BA8']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="54" height="54" rx="6" fill="${c}"/>`).join('')}</g>`;
      return { tint: '#EEF4F2', road: 'grid', svg: svg(s) }; },
    // 15 · Regresión simple: nube de puntos con recta y residuos
    15: () => { const r = rng(1515); let s = paper('#F3F5F9', '#E1E7EF', 30);
      s += E2axes(195, 285, 195, 215, '#26323A', .4) + `<path d="M205 260L385 95" stroke="#C8553D" stroke-width="5" opacity=".55"/>`;
      for (let i = 0; i < 11; i++) { const t = i / 10, xx = 210 + t * 170, yl = 256 - t * 156, yy = yl + (r() - .5) * 60; s += `<path d="M${f(xx)} ${f(yl)}V${f(yy)}" stroke="#5FA47A" stroke-width="3" opacity=".6"/><circle cx="${f(xx)}" cy="${f(yy)}" r="6" fill="#2D5A7B" opacity=".6"/>`; }
      s += `<g opacity=".45" transform="translate(95 480)"><path d="M-70 40L70 -40" stroke="#7A5BA8" stroke-width="10" stroke-linecap="round"/><circle cx="-70" cy="40" r="14" fill="#E0A83A"/><circle cx="70" cy="-40" r="14" fill="#E0A83A"/></g>`;
      return { tint: '#F3F5F9', road: 'ruler', svg: svg(s) }; },
    // 16 · Regresión múltiple: diagrama de Venn de predictores
    16: () => { let s = `<rect width="400" height="600" fill="#F6F2EA"/>`;
      s += `<g opacity=".45"><circle cx="270" cy="130" r="78" fill="#2D5A7B"/><circle cx="228" cy="212" r="66" fill="#C8553D"/><circle cx="312" cy="212" r="66" fill="#5FA47A"/></g>`;
      s += bars(40, 520, [60, 95, 40, 120], 26, 12, ['#E0A83A', '#7A5BA8'], .5);
      return { tint: '#F6F2EA', road: 'bars', svg: svg(s) }; }
  };

  // ---------- escenarios de Psicología Clínica ----------
  const CL = {
    // 1 · Qué es la psicología clínica: consulta con dos sillas y credencial
    1: () => { let s = `<rect width="400" height="600" fill="#EEF3F6"/>`;
      s += `<g opacity=".5"><rect x="210" y="150" width="70" height="70" rx="14" fill="#2D5A7B"/><rect x="210" y="210" width="12" height="60" fill="#2D5A7B"/><rect x="268" y="210" width="12" height="60" fill="#2D5A7B"/><rect x="310" y="150" width="70" height="70" rx="14" fill="#C8553D"/><rect x="310" y="210" width="12" height="60" fill="#C8553D"/><rect x="368" y="210" width="12" height="60" fill="#C8553D"/><circle cx="295" cy="100" r="26" fill="#5FA47A"/><path d="M285 76q10 -26 22 -10" stroke="#5FA47A" stroke-width="6" fill="none"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-60" y="-40" width="120" height="80" rx="10" fill="#fff" stroke="#26323A" stroke-width="6"/><circle cx="-28" cy="-6" r="16" fill="#E0A83A"/><path d="M0 -14H44M0 4H38M-44 24H44" stroke="#26323A" stroke-width="6" stroke-linecap="round"/></g>`;
      return { tint: '#EEF3F6', road: 'dots', svg: svg(s) }; },
    // 2 · Historia: clínica antigua y línea de tiempo con hitos
    2: () => { let s = `<rect width="400" height="600" fill="#F5EFE4"/>`;
      s += `<g opacity=".5"><path d="M200 260V150L290 90L380 150V260Z" fill="#C8553D"/><rect x="270" y="200" width="40" height="60" fill="#F5EFE4"/><rect x="220" y="170" width="30" height="30" fill="#F5EFE4"/><rect x="330" y="170" width="30" height="30" fill="#F5EFE4"/></g>`;
      s += `<g opacity=".5" transform="translate(40 480) scale(1.5)"><path d="M0 0H150" stroke="#26323A" stroke-width="5"/>${[0, 40, 80, 120, 150].map((x, i) => `<circle cx="${x}" cy="0" r="10" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#F5EFE4', road: 'ink', svg: svg(s) }; },
    // 3 · Entrevista: bocadillos de diálogo y portapapeles
    3: () => { let s = `<rect width="400" height="600" fill="#F1F5F1"/>`;
      s += bubble(200, 80, 150, 60, '#2D5A7B', .5) + bubble(240, 170, 140, 56, '#5FA47A', .5, 'r');
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-50" y="-64" width="100" height="128" rx="10" fill="#fff" stroke="#7A5BA8" stroke-width="6"/><rect x="-22" y="-74" width="44" height="18" rx="5" fill="#7A5BA8"/>${[-30, -8, 14, 36].map(y => `<path d="M-30 ${y}h10M-12 ${y}H32" stroke="#26323A" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
      return { tint: '#F1F5F1', road: 'talk', svg: svg(s) }; },
    // 4 · Instrumentos: cuestionarios con casillas y barras de puntuación
    4: () => { let s = paper('#F4F2F8', '#E4DFEE', 30);
      s += card(270, 140, 130, 160, 8, '#7A5BA8', .5, 6) + card(240, 170, 130, 160, -6, '#2D5A7B', .5, 6);
      s += bars(40, 530, [50, 85, 120, 70], 26, 12, ['#5FA47A', '#E0A83A', '#C8553D', '#2D5A7B'], .5);
      return { tint: '#F4F2F8', road: 'grid', svg: svg(s) }; },
    // 5 · Formulación: cadena ABC y triángulo de la alianza
    5: () => { let s = `<rect width="400" height="600" fill="#F7F2EC"/>`;
      s += `<g opacity=".5">${[['A', 220, '#2D5A7B'], ['B', 290, '#E0A83A'], ['C', 360, '#5FA47A']].map(([t, x, c]) => `<circle cx="${x}" cy="150" r="28" fill="${c}"/><text x="${x}" y="161" text-anchor="middle" font-size="30" font-family="sans-serif" font-weight="bold" fill="#fff">${t}</text>`).join('')}<path d="M248 150h14M318 150h14" stroke="#26323A" stroke-width="5"/></g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><path d="M0 -60L60 45H-60Z" fill="none" stroke="#C8553D" stroke-width="8" stroke-linejoin="round"/><circle cy="-60" r="13" fill="#2D5A7B"/><circle cx="60" cy="45" r="13" fill="#5FA47A"/><circle cx="-60" cy="45" r="13" fill="#E0A83A"/></g>`;
      return { tint: '#F7F2EC', road: 'chain', svg: svg(s) }; },
    // 6 · Medir el cambio: dispersión pre-post con diagonal y curva de síntomas
    6: () => { const r = rng(606); let s = paper('#F2F6F4', '#DFE9E4', 30);
      s += `<path d="M200 270L380 90" stroke="#26323A" stroke-width="3" opacity=".4"/><path d="M200 240L350 90" stroke="#26323A" stroke-width="22" opacity=".08"/>`;
      for (let i = 0; i < 14; i++) { const x = 230 + r() * 140; s += `<circle cx="${f(x)}" cy="${f(275 - (x - 200) * .45 - r() * 70)}" r="7" fill="#2D5A7B" opacity=".55"/>`; }
      s += `<g opacity=".5" transform="translate(30 440)"><path d="M0 10Q40 0 60 60T140 90" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 100H150" stroke="#5FA47A" stroke-width="4" stroke-dasharray="8 6"/></g>`;
      return { tint: '#F2F6F4', road: 'ecg', svg: svg(s) }; },
    // 7 · Factores comunes: piezas que encajan y pirámide escalonada
    7: () => { let s = `<rect width="400" height="600" fill="#F6F1F4"/>`;
      s += `<g opacity=".5"><circle cx="260" cy="150" r="62" fill="#2D5A7B"/><circle cx="330" cy="150" r="62" fill="#5FA47A"/><circle cx="295" cy="210" r="62" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 480)">${[0, 1, 2, 3].map(i => `<rect x="${-70 + i * 12}" y="${40 - i * 28}" width="${140 - i * 24}" height="24" rx="5" fill="${['#E0A83A', '#5FA47A', '#2D5A7B', '#7A5BA8'][i]}"/>`).join('')}</g>`;
      return { tint: '#F6F1F4', road: 'bars', svg: svg(s) }; },
    // 8 · Depresión: nube gris que se abre y zapatillas de activación
    8: () => { let s = `<rect width="400" height="600" fill="#EEF1F5"/>`;
      s += `<g opacity=".45"><ellipse cx="250" cy="140" rx="80" ry="42" fill="#8A949B"/><ellipse cx="295" cy="115" rx="52" ry="38" fill="#8A949B"/><circle cx="315" cy="215" r="32" fill="#E0A83A"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M315 215L${f(315 + Math.cos(i) * 56)} ${f(215 + Math.sin(i) * 56)}" stroke="#E0A83A" stroke-width="5"/>`).join('')}</g>`;
      s += `<g opacity=".5" transform="translate(95 480)"><path d="M-60 20q0 -40 30 -40l20 30h50q20 0 20 20v10h-120z" fill="#5FA47A"/><path d="M-60 30h120" stroke="#26323A" stroke-width="6"/></g>`;
      return { tint: '#EEF1F5', road: 'trail', svg: svg(s) }; },
    // 9 · Bipolar y suicidio: ondas del ánimo y salvavidas
    9: () => { let s = `<rect width="400" height="600" fill="#F2EFF7"/>`;
      s += sine(190, 160, 200, 60, 2, '#7A5BA8', 6, .5) + sine(190, 160, 200, 25, 2, '#5FA47A', 4, .45);
      s += `<g opacity=".5" transform="translate(95 475)"><circle r="56" fill="none" stroke="#C8553D" stroke-width="24"/>${[45, 135, 225, 315].map(a => `<path d="M${f(Math.cos(a * Math.PI / 180) * 44)} ${f(Math.sin(a * Math.PI / 180) * 44)}L${f(Math.cos(a * Math.PI / 180) * 68)} ${f(Math.sin(a * Math.PI / 180) * 68)}" stroke="#fff" stroke-width="14"/>`).join('')}</g>`;
      return { tint: '#F2EFF7', road: 'wave', svg: svg(s) }; },
    // 10 · Prevención: paraguas y brotes que crecen
    10: () => { let s = `<rect width="400" height="600" fill="#EEF5EE"/>`;
      s += `<g opacity=".5"><path d="M200 170A90 90 0 0 1 380 170Z" fill="#2D5A7B"/><path d="M290 170V270q0 18 -18 18" stroke="#26323A" stroke-width="7" fill="none" stroke-linecap="round"/>${[220, 250, 330, 360].map((x, i) => `<path d="M${x} ${60 + i * 12}v24" stroke="#8A949B" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>`;
      s += `<g opacity=".5" transform="translate(95 490)">${[-50, 0, 50].map((x, i) => `<path d="M${x} 40V${-10 - i * 15}" stroke="#5FA47A" stroke-width="7" stroke-linecap="round"/><ellipse cx="${x - 14}" cy="${5 - i * 15}" rx="16" ry="8" fill="#5FA47A"/><ellipse cx="${x + 14}" cy="${-8 - i * 15}" rx="16" ry="8" fill="#5FA47A"/>`).join('')}</g>`;
      return { tint: '#EEF5EE', road: 'vine', svg: svg(s) }; },
    // 11 · TAG y ansiedad social: interrogantes y foco sobre una persona
    11: () => { let s = `<rect width="400" height="600" fill="#F7F3EA"/>`;
      s += `<g opacity=".5" font-family="sans-serif" font-weight="bold">${[[230, 120, 70, '#C8553D'], [320, 160, 54, '#E0A83A'], [270, 250, 60, '#7A5BA8']].map(([x, y, z, c]) => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}">¿?</text>`).join('')}</g>`;
      s += `<g opacity=".45"><path d="M95 380L40 520H150Z" fill="#E0A83A" opacity=".5"/></g>` + pers(95, 500, 1.4, '#2D5A7B', .5);
      return { tint: '#F7F3EA', road: 'beam', svg: svg(s) }; },
    // 12 · Pánico y fobias: corazón acelerado y escalera de exposición
    12: () => { let s = `<rect width="400" height="600" fill="#F8EFEF"/>`;
      s += heart(290, 150, 4.2, '#C8553D', .45) + wave(270, 8, 40, '#C8553D', 3, .35, 90);
      s += `<g opacity=".45" transform="translate(40 540)">${[0, 1, 2, 3, 4].map(i => `<rect x="${i * 28}" y="${-30 - i * 22}" width="28" height="${30 + i * 22}" fill="${['#5FA47A', '#5FA47A', '#E0A83A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#F8EFEF', road: 'ecg', svg: svg(s) }; },
    // 13 · Psicosis: voces en bocadillos y manos tendidas
    13: () => { let s = `<rect width="400" height="600" fill="#EEF2F7"/>`;
      s += bubble(220, 80, 110, 46, '#7A5BA8', .4) + bubble(280, 150, 100, 42, '#7A5BA8', .3, 'r') + bubble(210, 220, 90, 38, '#7A5BA8', .25);
      s += pers(70, 500, 1.3, '#2D5A7B', .5) + pers(130, 505, 1.2, '#5FA47A', .5) + pers(100, 450, 1.0, '#E0A83A', .45);
      return { tint: '#EEF2F7', road: 'talk', svg: svg(s) }; },
    // 14 · Riesgo en la psicosis: balanza vulnerabilidad-estrés y hoja
    14: () => { let s = `<rect width="400" height="600" fill="#F2F5EE"/>`;
      s += `<g opacity=".5" transform="translate(280 160)"><path d="M0 -70V90M-60 90H60" stroke="#26323A" stroke-width="7" stroke-linecap="round"/><path d="M-75 -30L75 -55" stroke="#26323A" stroke-width="7" stroke-linecap="round"/><path d="M-75 -30l-25 50h50z" fill="#C8553D"/><path d="M75 -55l-25 50h50z" fill="#2D5A7B"/></g>`;
      s += `<g opacity=".45" transform="translate(95 480) rotate(-25)"><path d="M0 -70C40 -40 40 40 0 70C-40 40 -40 -40 0 -70Z" fill="#5FA47A"/><path d="M0 -60V70" stroke="#26323A" stroke-width="4"/></g>`;
      return { tint: '#F2F5EE', road: 'pegs', svg: svg(s) }; },
    // 15 · Sustancias: copa, cigarrillo y cadena
    15: () => { let s = `<rect width="400" height="600" fill="#F5F1F6"/>`;
      s += `<g opacity=".5"><path d="M240 80h70l-10 80q-25 20 -50 0z" fill="#7A5BA8"/><path d="M275 170V250M245 250h60" stroke="#26323A" stroke-width="7" stroke-linecap="round"/><rect x="320" y="200" width="70" height="14" rx="4" fill="#fff" stroke="#26323A" stroke-width="3"/><rect x="372" y="200" width="18" height="14" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(40 490)">${[0, 1, 2, 3].map(i => `<ellipse cx="${i * 36}" cy="${i % 2 ? 6 : 0}" rx="22" ry="13" fill="none" stroke="#26323A" stroke-width="7"/>`).join('')}</g>`;
      return { tint: '#F5F1F6', road: 'chain', svg: svg(s) }; },
    // 16 · Tratar las adicciones: brújula del cambio y vales
    16: () => { let s = `<rect width="400" height="600" fill="#EEF5F3"/>`;
      s += `<g opacity=".5" transform="translate(290 160)"><circle r="80" fill="#fff" stroke="#2D5A7B" stroke-width="8"/><path d="M0 -60L16 0L0 60L-16 0Z" fill="#C8553D"/><path d="M0 60L16 0H-16Z" fill="#26323A"/><circle r="6" fill="#26323A"/></g>`;
      s += card(95, 480, 120, 70, -8, '#5FA47A', .5, 3) + star(150, 430, 20, '#E0A83A', .5);
      return { tint: '#EEF5F3', road: 'trail', svg: svg(s) }; }
  };


  const IT = {
    // 1 · Qué es la psicoterapia: dos sillas enfrentadas y llama de un ritual
    1: () => { let s = `<rect width="400" height="600" fill="#F3EFE8"/>`;
      s += `<g opacity=".5"><rect x="200" y="160" width="64" height="64" rx="12" fill="#2D5A7B"/><rect x="200" y="215" width="10" height="56" fill="#2D5A7B"/><rect x="254" y="215" width="10" height="56" fill="#2D5A7B"/><rect x="316" y="160" width="64" height="64" rx="12" fill="#C8553D"/><rect x="316" y="215" width="10" height="56" fill="#C8553D"/><rect x="370" y="215" width="10" height="56" fill="#C8553D"/></g>`;
      s += `<g opacity=".5"><path d="M290 140C270 110 300 95 290 66C320 90 318 120 290 140Z" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><rect x="-18" y="-10" width="36" height="70" rx="6" fill="#7A5BA8"/><path d="M0 -14C-16 -34 6 -46 0 -68C22 -48 18 -28 0 -14Z" fill="#E0A83A"/></g>`;
      return { tint: '#F3EFE8', road: 'ink', svg: svg(s) }; },
    // 2 · Escuelas y olas: tres olas y línea de tiempo
    2: () => { let s = `<rect width="400" height="600" fill="#EEF4F6"/>`;
      s += sine(190, 110, 200, 18, 2, '#2D5A7B', 8, .5) + sine(190, 170, 200, 18, 2, '#5FA47A', 8, .5) + sine(190, 230, 200, 18, 2, '#7A5BA8', 8, .5);
      s += `<g opacity=".5" transform="translate(30 480)"><path d="M0 0H160" stroke="#26323A" stroke-width="5"/>${[0, 50, 100, 150].map((x, i) => `<circle cx="${x}" cy="0" r="11" fill="${['#2D5A7B', '#5FA47A', '#7A5BA8', '#E0A83A'][i]}"/>`).join('')}</g>`;
      return { tint: '#EEF4F6', road: 'wave', svg: svg(s) }; },
    // 3 · Proceso y alianza: dos personas y un puente
    3: () => { let s = `<rect width="400" height="600" fill="#F1F5F1"/>`;
      s += pers(230, 200, 2.2, '#2D5A7B', .5) + pers(350, 200, 2.2, '#5FA47A', .5);
      s += `<path d="M250 250Q290 200 330 250" stroke="#E0A83A" stroke-width="10" fill="none" opacity=".55"/>`;
      s += `<g opacity=".45" transform="translate(90 480)"><path d="M-70 30H70" stroke="#26323A" stroke-width="6"/>${[-55, -20, 15, 50].map((x, i) => `<rect x="${x - 12}" y="${30 - (i + 1) * 18}" width="24" height="${(i + 1) * 18}" rx="4" fill="${['#C8553D', '#E0A83A', '#5FA47A', '#2D5A7B'][i]}"/>`).join('')}</g>`;
      return { tint: '#F1F5F1', road: 'rope', svg: svg(s) }; },
    // 4 · Habilidades del terapeuta: escucha (oreja) y bocadillos
    4: () => { let s = `<rect width="400" height="600" fill="#F5F0F5"/>`;
      s += bubble(190, 80, 160, 56, '#7A5BA8', .5) + bubble(230, 160, 140, 52, '#2D5A7B', .45, 'r');
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M10 -60C-40 -60 -50 -10 -30 20C-18 38 -22 58 0 60C20 62 26 44 30 30C36 10 54 0 54 -24C54 -46 36 -60 10 -60Z" fill="none" stroke="#C8553D" stroke-width="9"/><path d="M8 -36C-10 -36 -14 -14 0 -4" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#F5F0F5', road: 'talk', svg: svg(s) }; },
    // 5 · Modelo transteórico: espiral ascendente y escalones
    5: () => { let s = `<rect width="400" height="600" fill="#F4F2EA"/>`;
      let d = ''; for (let i = 0; i <= 120; i++) { const t = i / 120 * Math.PI * 5, r = 20 + i * .7; d += (i ? 'L' : 'M') + f(290 + Math.cos(t) * r) + ' ' + f(250 - i * 1.3 + Math.sin(t) * r * .35); }
      s += `<path d="${d}" stroke="#2D5A7B" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>`;
      s += bars(30, 530, [30, 60, 90, 120, 150], 26, 6, ['#C8553D', '#E0A83A', '#7A5BA8', '#5FA47A', '#2D5A7B'], .5);
      return { tint: '#F4F2EA', road: 'trail', svg: svg(s) }; },
    // 6 · Entrevista motivacional: brújula y bocadillo
    6: () => { let s = `<rect width="400" height="600" fill="#EEF3F0"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><circle r="78" fill="none" stroke="#2D5A7B" stroke-width="9"/><path d="M0 -60L16 0L0 60L-16 0Z" fill="#C8553D"/><path d="M0 0L16 0L0 60L-16 0Z" fill="#26323A"/><circle r="8" fill="#F5EFE4"/></g>`;
      s += bubble(30, 440, 140, 60, '#5FA47A', .5);
      return { tint: '#EEF3F0', road: 'talk', svg: svg(s) }; },
    // 7 · Psicodinámica: diván e iceberg
    7: () => { let s = `<rect width="400" height="600" fill="#F5EFE6"/>`;
      s += `<g opacity=".5"><path d="M190 230H380V260H190Z" fill="#7A5BA8"/><path d="M190 230C190 190 210 175 240 180L250 230Z" fill="#7A5BA8"/><rect x="200" y="258" width="12" height="26" fill="#26323A"/><rect x="360" y="258" width="12" height="26" fill="#26323A"/><rect x="270" y="205" width="90" height="25" rx="10" fill="#C8553D"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M-70 -10H70" stroke="#2D5A7B" stroke-width="4"/><path d="M-20 -10L0 -50L20 -10Z" fill="#fff" stroke="#2D5A7B" stroke-width="5"/><path d="M-50 -10L-30 60H30L55 -10Z" fill="#2D5A7B"/></g>`;
      return { tint: '#F5EFE6', road: 'ink', svg: svg(s) }; },
    // 8 · Conducta: escalera de exposición y fichas
    8: () => { let s = paper('#F1F4F8', '#DFE6EE', 30);
      s += `<g opacity=".5">${[0, 1, 2, 3, 4].map(i => `<rect x="${200 + i * 36}" y="${250 - i * 34}" width="36" height="${34 + i * 34}" fill="${['#5FA47A', '#5FA47A', '#E0A83A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(90 475)">${[-50, -10, 30].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? -12 : 10}" r="22" fill="${['#E0A83A', '#2D5A7B', '#5FA47A'][i]}"/><circle cx="${x}" cy="${i % 2 ? -12 : 10}" r="12" fill="none" stroke="#fff" stroke-width="4"/>`).join('')}</g>`;
      return { tint: '#F1F4F8', road: 'pegs', svg: svg(s) }; },
    // 9 · Humanistas y existenciales: flor que crece y silla vacía
    9: () => { let s = `<rect width="400" height="600" fill="#F4F6EE"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M0 110V0" stroke="#5FA47A" stroke-width="8"/><path d="M0 60C-30 50 -40 30 -36 20C-14 22 0 40 0 60Z" fill="#5FA47A"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-28" rx="16" ry="30" fill="#E0A83A" transform="rotate(${a})"/>`).join('')}<circle r="16" fill="#C8553D"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-36" y="-70" width="72" height="70" rx="10" fill="none" stroke="#7A5BA8" stroke-width="8"/><rect x="-44" y="-4" width="88" height="20" rx="6" fill="#7A5BA8"/><path d="M-36 16V60M36 16V60" stroke="#7A5BA8" stroke-width="8"/></g>`;
      return { tint: '#F4F6EE', road: 'vine', svg: svg(s) }; },
    // 10 · Cognitivas: cadena ABC y nube de pensamiento
    10: () => { let s = `<rect width="400" height="600" fill="#EEF2F6"/>`;
      s += `<g opacity=".5">${['A', 'B', 'C'].map((l, i) => `<circle cx="${220 + i * 70}" cy="150" r="30" fill="${['#2D5A7B', '#C8553D', '#7A5BA8'][i]}"/><text x="${220 + i * 70}" y="162" font-family="sans-serif" font-size="32" font-weight="700" text-anchor="middle" fill="#fff">${l}</text>`).join('')}<path d="M252 150H258M322 150H328" stroke="#26323A" stroke-width="6"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><circle cx="-30" cy="0" r="30" fill="#5FA47A"/><circle cx="10" cy="-18" r="36" fill="#5FA47A"/><circle cx="44" cy="4" r="28" fill="#5FA47A"/><rect x="-40" y="0" width="90" height="30" fill="#5FA47A"/><circle cx="-30" cy="58" r="10" fill="#5FA47A"/><circle cx="-44" cy="82" r="6" fill="#5FA47A"/></g>`;
      return { tint: '#EEF2F6', road: 'chain', svg: svg(s) }; },
    // 11 · Sistémicas: genograma y círculos conectados
    11: () => { let s = `<rect width="400" height="600" fill="#F6F1EB"/>`;
      s += `<g opacity=".5" stroke="#26323A" stroke-width="5"><path d="M240 110H340M290 110V170M240 170H340M240 170V200M340 170V200"/></g><g opacity=".5"><rect x="214" y="84" width="52" height="52" fill="#2D5A7B"/><circle cx="340" cy="110" r="27" fill="#C8553D"/><rect x="216" y="200" width="48" height="48" fill="#5FA47A"/><circle cx="340" cy="224" r="24" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)">${[[0, -40], [-40, 30], [40, 30]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="24" fill="${['#7A5BA8', '#2D5A7B', '#C8553D'][i]}"/>`).join('')}<path d="M0 -16L-30 12M0 -16L30 12M-16 30H16" stroke="#26323A" stroke-width="5"/></g>`;
      return { tint: '#F6F1EB', road: 'chain', svg: svg(s) }; },
    // 12 · ACT y DBT: hexágono y balanza dialéctica
    12: () => { let s = `<rect width="400" height="600" fill="#F2F0F7"/>`;
      s += `<g opacity=".5" transform="translate(290 165)">${[0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 3 * i - Math.PI / 2; return `<circle cx="${f(Math.cos(a) * 80)}" cy="${f(Math.sin(a) * 80)}" r="22" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8', '#C8553D', '#26323A'][i]}"/>`; }).join('')}<circle r="30" fill="none" stroke="#26323A" stroke-width="6"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M0 -60V50M-40 50H40" stroke="#26323A" stroke-width="7"/><path d="M-70 -50H70" stroke="#26323A" stroke-width="6"/><path d="M-70 -50L-90 0H-50Z" fill="#5FA47A"/><path d="M70 -50L50 0H90Z" fill="#C8553D"/></g>`;
      return { tint: '#F2F0F7', road: 'beam', svg: svg(s) }; },
    // 13 · Mindfulness y compasión: círculos concéntricos y corazón
    13: () => { let s = `<rect width="400" height="600" fill="#EFF5F3"/>`;
      s += `<g opacity=".5" fill="none" stroke="#5FA47A" stroke-width="7">${[24, 48, 72, 96].map(r => `<circle cx="290" cy="170" r="${r}"/>`).join('')}</g><circle cx="290" cy="170" r="10" fill="#2D5A7B" opacity=".55"/>`;
      s += heart(95, 470, 3.6, '#C8553D', .45);
      return { tint: '#EFF5F3', road: 'water', svg: svg(s) }; },
    // 14 · Tecnología e integración: móvil y casco de realidad virtual
    14: () => { let s = paper('#F0F3F7', '#E0E6EE', 34);
      s += `<g opacity=".5"><rect x="240" y="80" width="110" height="190" rx="18" fill="#26323A"/><rect x="252" y="100" width="86" height="140" rx="6" fill="#EEF3F6"/>${[0, 1, 2].map(i => `<rect x="262" y="${114 + i * 40}" width="66" height="28" rx="6" fill="${['#2D5A7B', '#5FA47A', '#E0A83A'][i]}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><rect x="-70" y="-30" width="140" height="62" rx="24" fill="#7A5BA8"/><circle cx="-30" cy="0" r="16" fill="#EEF3F6"/><circle cx="30" cy="0" r="16" fill="#EEF3F6"/><path d="M-70 -6C-92 -6 -92 10 -70 10M70 -6C92 -6 92 10 70 10" stroke="#7A5BA8" stroke-width="8" fill="none"/></g>`;
      return { tint: '#F0F3F7', road: 'grid', svg: svg(s) }; },
    // 15 · Evidencia: pirámide y lupa
    15: () => { let s = `<rect width="400" height="600" fill="#F4F2EC"/>`;
      s += `<g opacity=".5">${[0, 1, 2, 3].map(i => `<rect x="${290 - (50 + i * 42) / 2}" y="${80 + i * 45}" width="${50 + i * 42}" height="40" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><circle cx="-10" cy="-10" r="40" fill="none" stroke="#26323A" stroke-width="10"/><path d="M20 20L60 60" stroke="#26323A" stroke-width="14" stroke-linecap="round"/></g>`;
      return { tint: '#F4F2EC', road: 'ruler', svg: svg(s) }; },
    // 16 · Sesgos y daños: gráfico de embudo y señal de precaución
    16: () => { let s = `<rect width="400" height="600" fill="#F5EFEF"/>`;
      s += `<g opacity=".5"><path d="M290 80L200 270M290 80L380 270" stroke="#26323A" stroke-width="5" stroke-dasharray="10 8"/>${[[290, 110], [275, 150], [305, 160], [260, 200], [300, 215], [320, 230], [330, 250], [345, 255]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#2D5A7B"/>`).join('')}${[[240, 240], [255, 255]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#C8553D" stroke-width="4"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M0 -64L64 50H-64Z" fill="#E0A83A"/><rect x="-7" y="-26" width="14" height="44" rx="5" fill="#26323A"/><circle cx="0" cy="32" r="8" fill="#26323A"/></g>`;
      return { tint: '#F5EFEF', road: 'dots', svg: svg(s) }; }
  };
  // ---------- Trastorno de Estrés Postraumático (TEPT) ----------
  const TP = {
    // 1 · Historia: locomotora y casco militar
    1: () => { let s = `<rect width="400" height="600" fill="#F4EFE6"/>`;
      s += `<g opacity=".5" transform="translate(280 170)"><rect x="-80" y="-30" width="120" height="60" rx="8" fill="#26323A"/><rect x="40" y="-60" width="44" height="90" rx="6" fill="#26323A"/><rect x="-60" y="-70" width="22" height="40" fill="#26323A"/><circle cx="-50" cy="40" r="20" fill="#C8553D"/><circle cx="0" cy="40" r="20" fill="#C8553D"/><circle cx="60" cy="40" r="20" fill="#C8553D"/><circle cx="-60" cy="-90" r="14" fill="#9AA5AD"/><circle cx="-44" cy="-112" r="18" fill="#9AA5AD"/></g>`;
      s += `<g opacity=".45" transform="translate(95 475)"><path d="M-70 10C-70 -50 70 -50 70 10Z" fill="#5FA47A"/><rect x="-86" y="6" width="172" height="14" rx="7" fill="#5FA47A"/></g>`;
      return { tint: '#F4EFE6', road: 'ruler', svg: svg(s) }; },
    // 2 · Estrés: curva de Selye y corazón acelerado
    2: () => { let s = paper('#EEF3F6', '#DDE6EC', 30);
      s += `<g opacity=".5"><path d="M190 230L215 260L240 150H330L360 250" stroke="#C8553D" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M190 200H380" stroke="#26323A" stroke-width="3" stroke-dasharray="8 8"/></g>`;
      s += heart(95, 470, 3.4, '#C8553D', .45) + wave(530, 18, 50, '#2D5A7B', 5, .35, true);
      return { tint: '#EEF3F6', road: 'axon', svg: svg(s) }; },
    // 3 · Suceso traumático: rayo y señal de peligro
    3: () => { let s = `<rect width="400" height="600" fill="#F6F0EC"/>`;
      s += `<g opacity=".5"><circle cx="290" cy="160" r="90" fill="#7A5BA8"/><path d="M300 90L255 170H295L275 240L340 145H300L320 90Z" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M0 -64L64 50H-64Z" fill="#C8553D"/><rect x="-7" y="-26" width="14" height="44" rx="5" fill="#fff"/><circle cx="0" cy="32" r="8" fill="#fff"/></g>`;
      return { tint: '#F6F0EC', road: 'dots', svg: svg(s) }; },
    // 4 · Familia diagnóstica: árbol de ramas y calendario
    4: () => { let s = `<rect width="400" height="600" fill="#EFF4F0"/>`;
      s += `<g opacity=".5" stroke="#26323A" stroke-width="5" fill="none"><path d="M290 250V170M290 170L230 110M290 170L350 110M290 200L240 170M290 200L340 170"/></g><g opacity=".5">${[[230, 100, '#2D5A7B'], [350, 100, '#C8553D'], [240, 165, '#5FA47A'], [340, 165, '#E0A83A'], [290, 90, '#7A5BA8']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="22" fill="${c}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-60" y="-50" width="120" height="100" rx="10" fill="#fff" stroke="#2D5A7B" stroke-width="6"/><rect x="-60" y="-50" width="120" height="24" rx="8" fill="#2D5A7B"/>${[0, 1, 2, 3].map(i => `<circle cx="${-36 + i * 24}" cy="0" r="6" fill="#2D5A7B"/><circle cx="${-36 + i * 24}" cy="26" r="6" fill="${i === 3 ? '#C8553D' : '#2D5A7B'}"/>`).join('')}</g>`;
      return { tint: '#EFF4F0', road: 'chain', svg: svg(s) }; },
    // 5 · Síntomas: ojo vigilante y nube de pesadilla
    5: () => { let s = `<rect width="400" height="600" fill="#F1EFF7"/>`;
      s += `<g opacity=".5" transform="translate(290 165)"><path d="M-100 0Q0 -80 100 0Q0 80 -100 0Z" fill="#fff" stroke="#26323A" stroke-width="7"/><circle r="34" fill="#2D5A7B"/><circle r="14" fill="#26323A"/>${[-60, -30, 0, 30, 60].map(x => `<path d="M${x} -50L${x * 1.2} -78" stroke="#26323A" stroke-width="5"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><circle cx="-30" cy="0" r="30" fill="#7A5BA8"/><circle cx="10" cy="-18" r="36" fill="#7A5BA8"/><circle cx="44" cy="4" r="28" fill="#7A5BA8"/><rect x="-40" y="0" width="90" height="30" fill="#7A5BA8"/><path d="M-10 40L-20 70L0 62L-6 92" stroke="#E0A83A" stroke-width="6" fill="none"/></g>`;
      return { tint: '#F1EFF7', road: 'beam', svg: svg(s) }; },
    // 6 · Epidemiología: gente y barras
    6: () => { let s = paper('#F3F1EA', '#E4E0D4', 30);
      const r = (() => { let k = 7; return () => (k = (k * 9301 + 49297) % 233280) / 233280; })();
      s += bars(210, 270, [60, 150, 100, 190], 34, 10, ['#2D5A7B', '#C8553D', '#5FA47A', '#E0A83A'], .5);
      s += crowd(r, 9, 20, 440, 160, 60, ['#2D5A7B', '#5FA47A', '#7A5BA8'], .9, .45) + pers(90, 520, 1.1, '#C8553D', .55);
      return { tint: '#F3F1EA', road: 'grid', svg: svg(s) }; },
    // 7 · Cerebro: amígdala y doble hélice
    7: () => { let s = `<rect width="400" height="600" fill="#EDF2F8"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><path d="M-100 20C-110 -60 -40 -100 20 -90C90 -80 110 -20 95 30C80 70 20 80 -30 70C-70 64 -96 50 -100 20Z" fill="#9FB5C9"/><path d="M-60 -20C-30 -40 0 -10 30 -30M-50 20C-20 0 10 30 50 10" stroke="#fff" stroke-width="6" fill="none"/><ellipse cx="10" cy="30" rx="18" ry="13" fill="#C8553D"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)">${sine(-70, 0, 140, 30, 2, '#2D5A7B', 7, 1)}${sine(-70, 0, 140, -30, 2, '#5FA47A', 7, 1)}${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${-60 + i * 20} ${f(Math.sin((i * 20 + 10) / 140 * Math.PI * 4) * 30)}V${f(-Math.sin((i * 20 + 10) / 140 * Math.PI * 4) * 30)}" stroke="#26323A" stroke-width="3"/>`).join('')}</g>`;
      return { tint: '#EDF2F8', road: 'axon', svg: svg(s) }; },
    // 8 · Teorías: red de nodos y dos libretas (memoria dual)
    8: () => { let s = `<rect width="400" height="600" fill="#F5F1EC"/>`;
      const N = [[230, 110], [330, 90], [360, 190], [270, 230], [300, 150]];
      s += `<g opacity=".5" stroke="#26323A" stroke-width="4">${[[0, 4], [1, 4], [2, 4], [3, 4], [0, 3], [1, 2]].map(([a, b]) => `<path d="M${N[a][0]} ${N[a][1]}L${N[b][0]} ${N[b][1]}"/>`).join('')}</g><g opacity=".5">${N.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 4 ? 26 : 18}" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8', '#C8553D'][i]}"/>`).join('')}</g>`;
      s += card(70, 470, 80, 100, -8, '#2D5A7B', .45, 4) + card(130, 480, 80, 100, 8, '#C8553D', .45, 0);
      return { tint: '#F5F1EC', road: 'chain', svg: svg(s) }; },
    // 9 · Resiliencia: brote que crece entre grietas y sol
    9: () => { let s = `<rect width="400" height="600" fill="#EFF5EE"/>`;
      s += `<g opacity=".5"><circle cx="300" cy="140" r="60" fill="#E0A83A"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M${f(300 + Math.cos(a * Math.PI / 180) * 75)} ${f(140 + Math.sin(a * Math.PI / 180) * 75)}L${f(300 + Math.cos(a * Math.PI / 180) * 100)} ${f(140 + Math.sin(a * Math.PI / 180) * 100)}" stroke="#E0A83A" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`;
      s += `<g opacity=".5" transform="translate(95 480)"><rect x="-80" y="10" width="160" height="40" fill="#9AA5AD"/><path d="M-20 10L-5 30L-15 50M30 10L20 50" stroke="#EFF5EE" stroke-width="4" fill="none"/><path d="M0 12V-50" stroke="#5FA47A" stroke-width="7"/><path d="M0 -20C-30 -26 -40 -50 -36 -60C-10 -58 0 -40 0 -20ZM0 -40C26 -50 40 -70 36 -80C10 -76 0 -60 0 -40Z" fill="#5FA47A"/></g>`;
      return { tint: '#EFF5EE', road: 'vine', svg: svg(s) }; },
    // 10 · DSM frente a CIE: dos libros y casillas
    10: () => { let s = paper('#F0F3F7', '#DEE5ED', 32);
      s += `<g opacity=".5"><rect x="210" y="80" width="80" height="170" rx="6" fill="#2D5A7B"/><rect x="300" y="100" width="80" height="150" rx="6" fill="#5FA47A"/><path d="M226 110H274M226 130H274M316 130H364M316 150H364" stroke="#fff" stroke-width="6"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)">${[0, 1, 2].map(i => `<rect x="-60" y="${-56 + i * 40}" width="30" height="30" rx="5" fill="none" stroke="#26323A" stroke-width="5"/><path d="M-20 ${-41 + i * 40}H60" stroke="#26323A" stroke-width="6" stroke-linecap="round"/>${i < 2 ? `<path d="M-54 ${-42 + i * 40}L-46 ${-34 + i * 40}L-34 ${-52 + i * 40}" stroke="#C8553D" stroke-width="6" fill="none"/>` : ''}`).join('')}</g>`;
      return { tint: '#F0F3F7', road: 'pegs', svg: svg(s) }; },
    // 11 · TEPT complejo: espiral enredada y figura con mochila pesada
    11: () => { let s = `<rect width="400" height="600" fill="#F4EEF3"/>`;
      let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 7, r = 8 + i * .75; d += (i ? 'L' : 'M') + f(290 + Math.cos(a) * r) + ' ' + f(165 + Math.sin(a) * r); }
      s += `<path d="${d}" stroke="#7A5BA8" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>`;
      s += pers(100, 490, 2.2, '#2D5A7B', .5) + `<rect x="120" y="390" width="46" height="62" rx="10" fill="#C8553D" opacity=".5"/>`;
      return { tint: '#F4EEF3', road: 'rope', svg: svg(s) }; },
    // 12 · Diagnóstico diferencial: lupa sobre piezas y bifurcación
    12: () => { let s = `<rect width="400" height="600" fill="#F2F4EE"/>`;
      s += `<g opacity=".5" stroke="#26323A" stroke-width="7" fill="none" stroke-linecap="round"><path d="M290 260V190M290 190L230 120M290 190L350 120"/></g><g opacity=".5"><circle cx="230" cy="110" r="22" fill="#2D5A7B"/><circle cx="350" cy="110" r="22" fill="#C8553D"/><circle cx="290" cy="270" r="14" fill="#26323A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><circle cx="-10" cy="-10" r="40" fill="none" stroke="#5FA47A" stroke-width="10"/><path d="M20 20L60 60" stroke="#5FA47A" stroke-width="14" stroke-linecap="round"/></g>`;
      return { tint: '#F2F4EE', road: 'dots', svg: svg(s) }; },
    // 13 · Infancia: osito y cubos de juego
    13: () => { let s = `<rect width="400" height="600" fill="#FBF2E8"/>`;
      s += `<g opacity=".5" transform="translate(290 170)"><circle cx="-44" cy="-56" r="20" fill="#C8553D"/><circle cx="44" cy="-56" r="20" fill="#C8553D"/><circle cy="-20" r="50" fill="#E0A83A"/><circle cy="70" r="62" fill="#E0A83A"/><circle cx="-18" cy="-28" r="6" fill="#26323A"/><circle cx="18" cy="-28" r="6" fill="#26323A"/><ellipse cy="-6" rx="16" ry="12" fill="#F6E0B8"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)">${[[-50, 20, '#2D5A7B', 'A'], [0, 20, '#5FA47A', 'B'], [-25, -26, '#7A5BA8', 'C']].map(([x, y, c, l]) => `<rect x="${x - 22}" y="${y - 22}" width="44" height="44" rx="6" fill="${c}"/><text x="${x}" y="${y + 10}" font-family="sans-serif" font-size="28" font-weight="700" text-anchor="middle" fill="#fff">${l}</text>`).join('')}</g>`;
      return { tint: '#FBF2E8', road: 'crumbs', svg: svg(s) }; },
    // 14 · Evaluación: portapapeles y regla de puntuación
    14: () => { let s = paper('#EEF3F2', '#DCE6E4', 30);
      s += `<g opacity=".5"><rect x="220" y="80" width="140" height="190" rx="12" fill="#fff" stroke="#2D5A7B" stroke-width="7"/><rect x="260" y="66" width="60" height="28" rx="8" fill="#2D5A7B"/>${[0, 1, 2, 3].map(i => `<circle cx="248" cy="${130 + i * 34}" r="8" fill="${['#5FA47A', '#E0A83A', '#C8553D', '#5FA47A'][i]}"/><path d="M266 ${130 + i * 34}H340" stroke="#26323A" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 475)">${[0, 1, 2, 3, 4].map(i => `<rect x="${-75 + i * 30}" y="${-10 - i * 12}" width="24" height="${20 + i * 12}" rx="4" fill="${['#5FA47A', '#5FA47A', '#E0A83A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#EEF3F2', road: 'ruler', svg: svg(s) }; },
    // 15 · Psicoterapias: escalera de exposición y dos sillas
    15: () => { let s = `<rect width="400" height="600" fill="#F1F4F8"/>`;
      s += `<g opacity=".5">${[0, 1, 2, 3, 4].map(i => `<rect x="${200 + i * 36}" y="${250 - i * 34}" width="36" height="${34 + i * 34}" fill="${['#5FA47A', '#5FA47A', '#E0A83A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 470)">${[-45, 45].map((x, i) => `<g transform="translate(${x} 0) scale(${i ? -1 : 1} 1)"><rect x="-26" y="-60" width="14" height="80" rx="5" fill="#2D5A7B"/><rect x="-26" y="-4" width="56" height="16" rx="5" fill="#2D5A7B"/><path d="M-20 12V50M24 12V50" stroke="#2D5A7B" stroke-width="7"/></g>`).join('')}</g>`;
      return { tint: '#F1F4F8', road: 'pegs', svg: svg(s) }; },
    // 16 · Guías y fármacos: semáforo y cápsula
    16: () => { let s = `<rect width="400" height="600" fill="#F4F2EC"/>`;
      s += `<g opacity=".5"><rect x="250" y="70" width="80" height="210" rx="20" fill="#26323A"/>${['#C8553D', '#E0A83A', '#5FA47A'].map((c, i) => `<circle cx="290" cy="${115 + i * 60}" r="24" fill="${c}"/>`).join('')}</g>`;
      s += `<g opacity=".45" transform="translate(95 475) rotate(-30)"><rect x="-70" y="-24" width="140" height="48" rx="24" fill="#7A5BA8"/><path d="M0 -24H46A24 24 0 0 1 46 24H0Z" fill="#fff"/><rect x="-70" y="-24" width="140" height="48" rx="24" fill="none" stroke="#7A5BA8" stroke-width="5"/></g>`;
      return { tint: '#F4F2EC', road: 'water', svg: svg(s) }; }
  };
  // ---------- escenarios de Psicología de la Salud ----------
  const SA = {
    // 1 · Salud y enfermedad: columna griega y círculos biopsicosociales
    1: () => { let s = `<rect width="400" height="600" fill="#EEF4F1"/>`;
      s += `<g opacity=".45"><circle cx="270" cy="150" r="58" fill="#2D5A7B"/><circle cx="330" cy="150" r="58" fill="#5FA47A"/><circle cx="300" cy="200" r="58" fill="#E0A83A"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)" fill="#C8553D"><rect x="-50" y="-90" width="100" height="16" rx="4"/><rect x="-34" y="-74" width="68" height="130"/><rect x="-50" y="56" width="100" height="16" rx="4"/></g><g opacity=".5" transform="translate(95 470)" stroke="#EEF4F1" stroke-width="5"><path d="M-18 -70V52M0 -70V52M18 -70V52"/></g>`;
      return { tint: '#EEF4F1', road: 'ink', svg: svg(s) }; },
    // 2 · Disciplina y profesión: credencial y equipo de salud
    2: () => { let s = `<rect width="400" height="600" fill="#F1F2F8"/>`;
      s += pers(250, 190, 1.8, '#2D5A7B', .5) + pers(320, 200, 1.8, '#7A5BA8', .5) + pers(285, 150, 1.5, '#5FA47A', .45);
      s += `<g opacity=".45" transform="translate(95 470)"><rect x="-60" y="-40" width="120" height="80" rx="10" fill="#fff" stroke="#26323A" stroke-width="6"/><path d="M-36 -10h20M-26 -20v20" stroke="#C8553D" stroke-width="7" stroke-linecap="round"/><path d="M4 -14H44M4 4H38M-44 24H44" stroke="#26323A" stroke-width="6" stroke-linecap="round"/></g>`;
      return { tint: '#F1F2F8', road: 'dots', svg: svg(s) }; },
    // 3 · Prevención: escudo y cruz sanitaria
    3: () => { let s = `<rect width="400" height="600" fill="#ECF4EE"/>`;
      s += `<g opacity=".5" transform="translate(300 160)"><path d="M0 -90L70 -64V0C70 46 36 76 0 92C-36 76 -70 46 -70 0V-64Z" fill="#5FA47A"/><path d="M-10 -40h20v28h28v20h-28v28h-20v-28h-28v-20h28z" fill="#fff" opacity=".9"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)">${[0, 1, 2, 3].map(i => `<rect x="${-60 + i * 32}" y="${30 - i * 26}" width="26" height="${30 + i * 26}" rx="4" fill="${['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D'][i]}"/>`).join('')}</g>`;
      return { tint: '#ECF4EE', road: 'ruler', svg: svg(s) }; },
    // 4 · Creencias y actitudes: persona pensativa con balanza de pros y contras
    4: () => { let s = `<rect width="400" height="600" fill="#F4F1EA"/>`;
      s += pers(330, 230, 2, '#2D5A7B', .45) + bubble(200, 70, 130, 56, '#E0A83A', .5, 'r');
      s += `<g opacity=".5" transform="translate(95 470)" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round"><path d="M0 -70V50M-50 50H50M-70 -50H70"/><path d="M-70 -50l-18 40h36zM70 -50l-18 30h36z" fill="#C8553D" stroke="none"/><path d="M70 -50l-18 30h36z" fill="#5FA47A" stroke="none"/></g>`;
      return { tint: '#F4F1EA', road: 'talk', svg: svg(s) }; },
    // 5 · Etapas de cambio: escalera ascendente y bandera de meta
    5: () => { let s = `<rect width="400" height="600" fill="#EEF0F7"/>`;
      s += `<g opacity=".5">${[0, 1, 2, 3, 4].map(i => `<rect x="${190 + i * 38}" y="${250 - i * 36}" width="38" height="${36 + i * 36}" fill="${['#C8553D', '#E0A83A', '#5FA47A', '#2D5A7B', '#7A5BA8'][i]}"/>`).join('')}<path d="M368 70V106" stroke="#26323A" stroke-width="4"/><path d="M368 70l26 9-26 9z" fill="#C8553D"/></g>`;
      s += `<g opacity=".45" transform="translate(95 470)"><path d="M-60 30C-40 -50 40 -50 60 0C70 30 20 50 0 20" stroke="#2D5A7B" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 20l-4-18 16 8z" fill="#2D5A7B"/></g>`;
      return { tint: '#EEF0F7', road: 'crumbs', svg: svg(s) }; },
    // 6 · Promoción: megáfono y comunidad
    6: () => { const r = rng(61); let s = `<rect width="400" height="600" fill="#F5F0E8"/>`;
      s += `<g opacity=".5" transform="translate(300 150) rotate(-15)"><path d="M-60 -18L30 -60V60L-60 18Z" fill="#C8553D"/><rect x="-80" y="-20" width="24" height="40" rx="6" fill="#26323A"/><path d="M50 -40q24 40 0 80M66 -56q36 56 0 112" stroke="#E0A83A" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      s += crowd(r, 7, 30, 430, 150, 70, ['#2D5A7B', '#5FA47A', '#7A5BA8', '#E0A83A'], 1.1, .45);
      return { tint: '#F5F0E8', road: 'street', svg: svg(s) }; },
    // 7 · Estrés: rayo y reloj de arena
    7: () => { let s = `<rect width="400" height="600" fill="#F7EFEA"/>`;
      s += `<g opacity=".5"><path d="M300 60L240 180H290L260 280L350 140H300L330 60Z" fill="#E0A83A"/></g>`;
      s += `<g opacity=".5" transform="translate(95 470)"><path d="M-40 -70H40M-40 70H40" stroke="#26323A" stroke-width="7" stroke-linecap="round"/><path d="M-32 -66C-32 -20 32 -20 32 -66ZM-32 66C-32 20 32 20 32 66Z" fill="#C8553D"/><path d="M-32 -66C-32 -10 -4 -6 -4 0C-4 6 -32 10 -32 66M32 -66C32 -10 4 -6 4 0C4 6 32 10 32 66" stroke="#26323A" stroke-width="5" fill="none"/></g>`;
      return { tint: '#F7EFEA', road: 'ecg', svg: svg(s) }; },
    // 8 · Mecanismos biológicos: glándula suprarrenal estilizada y células inmunitarias
    8: () => { const r = rng(81); let s = `<rect width="400" height="600" fill="#F3EEF5"/>`;
      s += `<g opacity=".5" transform="translate(300 170)"><ellipse cx="0" cy="30" rx="44" ry="70" fill="#C8553D"/><path d="M-50 -30Q0 -100 50 -30Q0 -50 -50 -30Z" fill="#E0A83A"/></g>`;
      s += `<g opacity=".5">${[[70, 450, 30], [130, 500, 22], [80, 530, 16]].map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="#7A5BA8"/>${Array.from({ length: 8 }, (_, i) => { const a = i / 8 * Math.PI * 2; return `<path d="M${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}l${f(Math.cos(a) * 9)} ${f(Math.sin(a) * 9)}" stroke="#7A5BA8" stroke-width="4" stroke-linecap="round"/>`; }).join('')}`).join('')}</g>`;
      s += dots(r, 14, '#5FA47A', 3, 7, .3);
      return { tint: '#F3EEF5', road: 'vessel', svg: svg(s) }; },
    // 9 · Personalidad y apoyo: corazones y personas que se sostienen
    9: () => { let s = `<rect width="400" height="600" fill="#F7EEEF"/>`;
      s += pers(260, 230, 1.9, '#2D5A7B', .5) + pers(330, 230, 1.9, '#5FA47A', .5) + `<path d="M276 200Q295 186 314 200" stroke="#26323A" stroke-width="6" fill="none" opacity=".45"/>` + heart(295, 110, 3, '#C8553D', .5);
      s += heart(70, 470, 2.2, '#E0A83A', .45) + heart(130, 500, 1.6, '#7A5BA8', .45) + face(90, 540, 22, 'joy', '#2D5A7B', .45);
      return { tint: '#F7EEEF', road: 'rope', svg: svg(s) }; },
    // 10 · Afrontamiento y relajación: hojas y ondas de respiración
    10: () => { let s = `<rect width="400" height="600" fill="#EAF4F2"/>`;
      s += `<g opacity=".5" transform="translate(300 160)"><circle r="70" fill="none" stroke="#5FA47A" stroke-width="8"/><circle r="46" fill="none" stroke="#5FA47A" stroke-width="6" opacity=".8"/><circle r="22" fill="#5FA47A"/></g>`;
      s += sine(20, 470, 160, 22, 2, '#2D5A7B', 6, .45) + sine(20, 520, 160, 14, 2, '#7A5BA8', 5, .4);
      return { tint: '#EAF4F2', road: 'wave', svg: svg(s) }; },
    // 11 · Síntomas y búsqueda de ayuda: termómetro y bocadillo
    11: () => { let s = `<rect width="400" height="600" fill="#F2F4F8"/>`;
      s += `<g opacity=".5" transform="translate(310 170) rotate(20)"><rect x="-14" y="-100" width="28" height="160" rx="14" fill="#fff" stroke="#26323A" stroke-width="5"/><rect x="-6" y="-40" width="12" height="100" fill="#C8553D"/><circle cy="74" r="24" fill="#C8553D"/></g>`;
      s += bubble(40, 440, 130, 60, '#2D5A7B', .45) + `<text x="105" y="481" font-size="38" font-weight="700" fill="#fff" text-anchor="middle" opacity=".7">?</text>`;
      return { tint: '#F2F4F8', road: 'talk', svg: svg(s) }; },
    // 12 · Adherencia: pastillero semanal y calendario
    12: () => { let s = `<rect width="400" height="600" fill="#F4F3EC"/>`;
      s += `<g opacity=".5" transform="translate(290 170)">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${-98 + i * 28}" y="-24" width="24" height="48" rx="6" fill="${i < 4 ? '#5FA47A' : '#E0A83A'}"/>`).join('')}<circle cx="-86" cy="0" r="6" fill="#fff"/><circle cx="-58" cy="0" r="6" fill="#fff"/></g>`;
      s += card(95, 480, 120, 110, -5, '#2D5A7B', .5, 0) + `<g opacity=".45">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${f(62 + (i % 3) * 32)}" cy="${f(452 + Math.floor(i / 3) * 28)}" r="7" fill="${i % 4 === 3 ? '#C8553D' : '#5FA47A'}"/>`).join('')}</g>`;
      return { tint: '#F4F3EC', road: 'dots', svg: svg(s) }; },
    // 13 · Enfermedades crónicas: corazón con pulso, inhalador y gota de glucosa
    13: () => { let s = `<rect width="400" height="600" fill="#F6EFEF"/>`;
      s += heart(300, 150, 5, '#C8553D', .45) + `<path d="M210 160h40l14-34 18 64 14-30h90" stroke="#26323A" stroke-width="5" fill="none" opacity=".45" stroke-linejoin="round"/>`;
      s += `<g opacity=".5" transform="translate(95 470)"><path d="M-40 -40C-40 -40 -10 0 -10 22A30 30 0 0 1 -70 22C-70 0 -40 -40 -40 -40Z" fill="#C8553D"/><rect x="10" y="-60" width="36" height="70" rx="8" fill="#2D5A7B"/><rect x="0" y="10" width="56" height="26" rx="8" fill="#2D5A7B"/></g>`;
      return { tint: '#F6EFEF', road: 'ecg', svg: svg(s) }; },
    // 14 · Dolor: compuerta medular y rayos de dolor
    14: () => { let s = `<rect width="400" height="600" fill="#F3EFF6"/>`;
      s += `<g opacity=".5" transform="translate(300 160)"><rect x="-70" y="-80" width="18" height="160" fill="#7A5BA8"/><rect x="52" y="-80" width="18" height="160" fill="#7A5BA8"/><path d="M-52 -40L0 -10L52 -40" stroke="#26323A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-52 20L52 20" stroke="#26323A" stroke-width="8" stroke-linecap="round"/></g>`;
      s += `<g opacity=".5" transform="translate(95 470)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return `<path d="M${f(Math.cos(a) * 26)} ${f(Math.sin(a) * 26)}L${f(Math.cos(a) * 58)} ${f(Math.sin(a) * 58)}" stroke="#C8553D" stroke-width="7" stroke-linecap="round"/>`; }).join('')}<circle r="18" fill="#E0A83A"/></g>`;
      return { tint: '#F3EFF6', road: 'nerve', svg: svg(s) }; },
    // 15 · Psicooncología: lazo de concienciación y manos que acompañan
    15: () => { let s = `<rect width="400" height="600" fill="#F8EEF2"/>`;
      s += `<g opacity=".5" transform="translate(300 160)"><path d="M0 -10C-30 -50 -40 -90 0 -96C40 -90 30 -50 0 -10L-40 80M0 -10L40 80" stroke="#D8708C" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      s += pers(70, 500, 1.6, '#2D5A7B', .45) + pers(125, 505, 1.5, '#5FA47A', .45) + heart(98, 440, 1.6, '#C8553D', .45);
      return { tint: '#F8EEF2', road: 'ribbon', svg: svg(s) }; },
    // 16 · Final de la vida y duelo: vela y hojas que caen
    16: () => { const r = rng(161); let s = `<rect width="400" height="600" fill="#EFEFF3"/>`;
      s += `<g opacity=".5" transform="translate(300 170)"><rect x="-22" y="-20" width="44" height="110" rx="6" fill="#E0A83A"/><path d="M0 -26C-14 -40 -6 -66 0 -80C6 -66 14 -40 0 -26Z" fill="#C8553D"/><circle cy="-50" r="44" fill="#E0A83A" opacity=".25"/></g>`;
      s += `<g opacity=".45">${Array.from({ length: 6 }, () => { const x = f(30 + r() * 150), y = f(420 + r() * 140), a = f(r() * 180); return `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 -16C12 -8 12 8 0 16C-12 8 -12 -8 0 -16Z" fill="${['#7A5BA8', '#5FA47A', '#E0A83A'][Math.floor(r() * 3)]}"/>`; }).join('')}</g>`;
      return { tint: '#EFEFF3', road: 'night', svg: svg(s) }; }
  };
  // ---------- escenarios de Psicofarmacología ----------
  const pastilla = (x, y, s, rot, a, b, op) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${op || .5}"><path d="M0 -18H-30A18 18 0 0 0 -30 18H0Z" fill="${a}"/><path d="M0 -18H30A18 18 0 0 1 30 18H0Z" fill="${b}"/><path d="M-32 -9H32" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>`;
  const tableta = (x, y, s, rot, col, op) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${op || .5}"><circle r="24" fill="${col}"/><path d="M-15 0H15" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`;
  const frasco = (x, y, s, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}"><rect x="-28" y="-62" width="56" height="22" rx="5" fill="#26323A"/><rect x="-36" y="-38" width="72" height="104" rx="12" fill="${col}"/><rect x="-36" y="-12" width="72" height="46" fill="#fff" opacity=".85"/><path d="M-22 2H22M-22 18H8" stroke="${col}" stroke-width="5" stroke-linecap="round"/></g>`;
  const receptor = (x, y, s, rot, col, op) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" opacity="${op || .5}"><path d="M-26 -34V-8Q-26 12 -8 12V46M26 -34V-8Q26 12 8 12V46" stroke="${col}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const ejes = (x, y, w, h, op) => `<path d="M${x} ${y - h}V${y}H${x + w}" stroke="#26323A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${op || .5}"/>`;
  const PF = {
    // 1 · Fármaco, cerebro y persona
    1: () => { let s = `<rect width="400" height="600" fill="#EAF1F6"/>`;
      s += brain(300, 150, 1.35, '#C8553D', .42) + pastilla(225, 250, 1.1, -28, '#2D5A7B', '#E0A83A', .5);
      s += pers(80, 505, 2, '#5FA47A', .48) + bubble(110, 415, 90, 48, '#2D5A7B', .42);
      return { tint: '#EAF1F6', road: 'dots', svg: svg(s) }; },
    // 2 · Historia: cuaderno antiguo, matraz y molécula
    2: () => { let s = paper('#F6EFE0', '#E8DCC2', 40);
      s += `<g opacity=".5" transform="translate(305 150)"><path d="M-16 -80H16M-12 -78V-26L-54 56Q-58 74 -38 74H38Q58 74 54 56L12 -26V-78" fill="#fff" stroke="#26323A" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M-36 24H36L52 58Q54 70 38 70H-38Q-54 70 -52 58Z" fill="#7A5BA8"/><circle cx="-8" cy="46" r="6" fill="#fff"/><circle cx="14" cy="54" r="4" fill="#fff"/></g>`;
      s += `<g opacity=".5">${hexmol(95, 470, 1.9, 8, '#2D5A7B')}</g>`;
      return { tint: '#F6EFE0', road: 'ink', svg: svg(s) }; },
    // 3 · Del laboratorio a la farmacia: embudo y frasco
    3: () => { let s = `<rect width="400" height="600" fill="#ECF4EE"/>`;
      s += `<g opacity=".5" transform="translate(300 160)">${[['#2D5A7B', 78], ['#5FA47A', 58], ['#E0A83A', 38], ['#C8553D', 18]].map(([c, w], i) => `<path d="M${-w} ${-76 + i * 40}H${w}L${w - 18} ${-42 + i * 40}H${-w + 18}Z" fill="${c}"/>`).join('')}</g>`;
      s += frasco(90, 480, 1.05, '#2D5A7B', .5);
      return { tint: '#ECF4EE', road: 'trail', svg: svg(s) }; },
    // 4 · Leer la evidencia: lupa sobre barras
    4: () => { let s = paper('#EEF2F8', '#DCE4EF', 25);
      s += bars(225, 230, [60, 88, 120, 74], 28, 10, ['#2D5A7B', '#5FA47A', '#E0A83A', '#7A5BA8'], .45) + lens(285, 130, 1.35, '#26323A', .5);
      s += `<g opacity=".5" stroke-width="6" stroke-linecap="round"><path d="M100 400V550" stroke="#26323A" stroke-dasharray="4 12"/><path d="M40 425H95M55 465H130M30 505H80" stroke="#2D5A7B"/><path d="M50 540l28 -11 28 11 -28 11z" fill="#C8553D"/></g>`;
      return { tint: '#EEF2F8', road: 'ruler', svg: svg(s) }; },
    // 5 · Sinapsis: botón terminal, vesículas y receptores
    5: () => { const r = rng(505); let s = `<rect width="400" height="600" fill="#F1EDF7"/>`;
      s += `<g opacity=".48"><path d="M275 0V70C215 90 200 150 235 185H365C400 150 385 90 325 70V0Z" fill="#7A5BA8"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${250 + (i % 5) * 25}" cy="${i < 5 ? 120 : 152}" r="9" fill="#fff" opacity=".8"/>`).join('')}${Array.from({ length: 12 }, () => `<circle cx="${f(235 + r() * 130)}" cy="${f(196 + r() * 34)}" r="4.5" fill="#E0A83A"/>`).join('')}</g>`;
      s += receptor(60, 480, .9, 0, '#2D5A7B', .48) + receptor(130, 480, .9, 0, '#C8553D', .48) + `<path d="M0 505H185" stroke="#26323A" stroke-width="6" opacity=".3"/>`;
      return { tint: '#F1EDF7', road: 'axon', svg: svg(s) }; },
    // 6 · Agonistas y antagonistas: llave y receptor
    6: () => { let s = `<rect width="400" height="600" fill="#F8F0E6"/>`;
      s += receptor(300, 190, 1.7, 0, '#2D5A7B', .48) + `<circle cx="300" cy="132" r="26" fill="#E0A83A" opacity=".55"/>` + `<path d="M300 60V92M289 82L300 94L311 82" stroke="#26323A" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>`;
      s += keyc(95, 455, 1.15, '#5FA47A', .55) + keyc(100, 520, 1.15, '#C8553D', .5);
      return { tint: '#F8F0E6', road: 'chain', svg: svg(s) }; },
    // 7 · Farmacocinética: curva de concentración y reloj
    7: () => { let s = paper('#EBF4F4', '#D5E6E6', 25);
      s += ejes(215, 240, 160, 150, .5) + `<path d="M217 238C235 110 262 95 284 125S340 220 375 228" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/><path d="M217 165H372" stroke="#5FA47A" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round" opacity=".6"/>`;
      s += clock(90, 480, 1.25, '#2D5A7B', .5);
      return { tint: '#EBF4F4', road: 'water', svg: svg(s) }; },
    // 8 · Dosis y seguridad: curva dosis-respuesta y balanza
    8: () => { let s = `<rect width="400" height="600" fill="#FAF1EA"/>`;
      s += ejes(215, 240, 160, 150, .5) + `<path d="M218 236C275 234 265 110 330 106H372" stroke="#2D5A7B" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5"/><path d="M255 238C318 236 318 160 372 146" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>`;
      s += `<g opacity=".5" transform="translate(95 480)"><path d="M0 -62V56M-30 58H30M-58 -38L58 -54" stroke="#26323A" stroke-width="7" stroke-linecap="round"/><path d="M-84 2A26 20 0 0 0 -32 2ZM32 -14A26 20 0 0 0 84 -14Z" fill="#5FA47A"/><path d="M-58 -38L-84 2M-58 -38L-32 2M58 -54L32 -14M58 -54L84 -14" stroke="#26323A" stroke-width="3"/></g>`;
      return { tint: '#FAF1EA', road: 'spread', svg: svg(s) }; },
    // 9 · Depresión y antidepresivos: nube que se abre y cápsulas
    9: () => { let s = `<rect width="400" height="600" fill="#E9EEF6"/>`;
      s += `<circle cx="325" cy="115" r="46" fill="#E0A83A" opacity=".5"/><g opacity=".5" fill="#2D5A7B"><circle cx="250" cy="165" r="32"/><circle cx="290" cy="148" r="40"/><circle cx="332" cy="168" r="30"/><rect x="222" y="166" width="140" height="32" rx="16"/></g>` + drop(255, 235, 1, '#2D5A7B', .4) + drop(300, 248, 1, '#2D5A7B', .35);
      s += pastilla(80, 460, 1.2, 30, '#5FA47A', '#F3F6FA', .55) + pastilla(120, 520, 1.1, -18, '#7A5BA8', '#E0A83A', .5);
      return { tint: '#E9EEF6', road: 'vine', svg: svg(s) }; },
    // 10 · Bipolaridad: onda entre polos y tabla periódica del litio
    10: () => { let s = `<rect width="400" height="600" fill="#F3EFF8"/>`;
      s += sine(205, 160, 175, 58, 1.5, '#7A5BA8', 9, .48) + `<path d="M205 160H380" stroke="#26323A" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round" opacity=".45"/>` + face(345, 82, 18, 'joy', '#E0A83A', .55) + face(290, 238, 18, 'sad', '#2D5A7B', .5);
      s += `<g opacity=".52" transform="translate(95 480)"><rect x="-52" y="-58" width="104" height="116" rx="8" fill="#fff" stroke="#C8553D" stroke-width="6"/><text x="0" y="20" font-size="56" font-weight="700" fill="#C8553D" text-anchor="middle" font-family="sans-serif">Li</text><text x="-38" y="-32" font-size="20" font-weight="700" fill="#26323A" font-family="sans-serif">3</text></g>`;
      return { tint: '#F3EFF8', road: 'wave', svg: svg(s) }; },
    // 11 · Ansiedad e insomnio: luna, estrellas y alarma
    11: () => { let s = `<rect width="400" height="600" fill="#E6EAF5"/>`;
      s += `<path d="M330 70A68 68 0 1 0 372 182A54 54 0 1 1 330 70Z" fill="#E0A83A" opacity=".52"/>` + star(225, 90, 13, '#2D5A7B', .45) + star(370, 85, 10, '#7A5BA8', .5) + star(235, 235, 9, '#2D5A7B', .4);
      s += `<g opacity=".5" transform="translate(95 485)"><path d="M-44 30C-34 16 -36 -8 -32 -22A32 32 0 0 1 32 -22C36 -8 34 16 44 30Z" fill="#C8553D"/><circle cy="42" r="10" fill="#C8553D"/><path d="M-58 -44Q-70 -20 -60 4M58 -44Q70 -20 60 4" stroke="#26323A" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#E6EAF5', road: 'night', svg: svg(s) }; },
    // 12 · TOC y trauma: bucle y escalones de exposición
    12: () => { let s = `<rect width="400" height="600" fill="#EDF5F0"/>`;
      s += `<g opacity=".5" transform="translate(300 155)" fill="none" stroke-width="13" stroke-linecap="round"><path d="M50 -38A62 62 0 1 0 62 14" stroke="#2D5A7B"/><path d="M26 -20A32 32 0 1 0 32 8" stroke="#C8553D"/><path d="M30 -46L54 -36L58 -62" stroke="#2D5A7B" stroke-width="9" stroke-linejoin="round"/></g>`;
      s += `<path d="M25 550V515H65V480H105V445H145V550Z" fill="#5FA47A" opacity=".45"/>` + pers(125, 432, .95, '#26323A', .5);
      return { tint: '#EDF5F0', road: 'crumbs', svg: svg(s) }; },
    // 13 · Psicosis: ondas de voz y regulador de volumen
    13: () => { let s = `<rect width="400" height="600" fill="#F6EDF0"/>`;
      s += `<g opacity=".48" transform="translate(255 160)"><path d="M-24 34C-48 10 -44 -46 2 -50C44 -52 54 -8 34 12C22 24 24 44 4 48" stroke="#2D5A7B" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-12 4C-18 -20 14 -32 18 -8C20 4 8 6 8 18" stroke="#2D5A7B" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M62 -34Q80 0 62 34M84 -50Q110 0 84 50M106 -66Q140 0 106 66" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
      s += `<g opacity=".5" transform="translate(95 485)"><circle r="40" fill="#7A5BA8"/><path d="M0 0L-24 -20" stroke="#fff" stroke-width="8" stroke-linecap="round"/>${Array.from({ length: 9 }, (_, i) => `<path d="M0 -50V-60" stroke="#26323A" stroke-width="5" stroke-linecap="round" transform="rotate(${-120 + i * 30})"/>`).join('')}</g>`;
      return { tint: '#F6EDF0', road: 'talk', svg: svg(s) }; },
    // 14 · TDAH, autismo y discapacidad intelectual: diana, bloques y cometa
    14: () => { let s = `<rect width="400" height="600" fill="#FBF4E3"/>`;
      s += `<g opacity=".5" transform="translate(300 160)"><circle r="68" fill="#2D5A7B"/><circle r="50" fill="#fff"/><circle r="33" fill="#2D5A7B"/><circle r="15" fill="#E0A83A"/><path d="M0 0L64 -70M50 -72L64 -70L66 -54" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      s += `<g opacity=".5"><rect x="35" y="500" width="50" height="50" rx="7" fill="#C8553D"/><rect x="91" y="500" width="50" height="50" rx="7" fill="#5FA47A"/><rect x="62" y="444" width="50" height="50" rx="7" fill="#7A5BA8"/></g>`;
      return { tint: '#FBF4E3', road: 'pegs', svg: svg(s) }; },
    // 15 · Neurodegeneración: neurona con placas y árbol que pierde hojas
    15: () => { const r = rng(1515); let s = `<rect width="400" height="600" fill="#EEF1EC"/>`;
      s += neuron(r, 300, 150, 1.8, '#2D5A7B', { op: .45 }) + `<g opacity=".5" fill="#C8553D">${blot(225, 235, .42, '#C8553D', 1)}${blot(372, 235, .34, '#C8553D', 1)}</g>`;
      s += `<g opacity=".48"><path d="M95 555V470M95 500L66 462M95 490L128 448M95 470L92 432" stroke="#7A6248" stroke-width="9" fill="none" stroke-linecap="round"/>${[[60, 450], [92, 420], [132, 436], [74, 432], [116, 458]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="14" fill="${i % 2 ? '#E0A83A' : '#5FA47A'}"/>`).join('')}<circle cx="45" cy="530" r="8" fill="#E0A83A"/><circle cx="145" cy="545" r="8" fill="#E0A83A"/><circle cx="135" cy="505" r="7" fill="#C8553D"/></g>`;
      return { tint: '#EEF1EC', road: 'tract', svg: svg(s) }; },
    // 16 · Adicciones: ciclo de tres etapas y eslabón que se abre
    16: () => { let s = `<rect width="400" height="600" fill="#EAF3F5"/>`;
      s += `<g opacity=".5" transform="translate(300 160)" fill="none" stroke-width="16" stroke-linecap="round">${['#C8553D', '#2D5A7B', '#E0A83A'].map((c, i) => `<g transform="rotate(${i * 120})"><path d="M8 -60A60 60 0 0 1 54 20" stroke="${c}"/><path d="M38 12L54 24L66 8" stroke="${c}" stroke-width="8" stroke-linejoin="round"/></g>`).join('')}</g>`;
      s += `<g opacity=".5" fill="none" stroke="#26323A" stroke-width="10" stroke-linecap="round" transform="translate(95 490) rotate(-25)"><rect x="-76" y="-18" width="62" height="36" rx="18"/><path d="M34 -18H62A18 18 0 0 1 62 18H20"/><path d="M4 -34L-2 -50M18 -38L24 -54" stroke="#5FA47A" stroke-width="7"/></g>`;
      return { tint: '#EAF3F5', road: 'ribbon', svg: svg(s) }; }
  };
  // ---------- escenarios de Psicometría ----------
  const regla = (x, y, rot, len, col) => `<g transform="translate(${x} ${y}) rotate(${rot})" opacity=".5"><rect x="${-len / 2}" y="-18" width="${len}" height="36" rx="5" fill="${col}"/>${Array.from({ length: Math.floor((len - 16) / 14) + 1 }, (_, i) => `<path d="M${f(-len / 2 + 8 + i * 14)} -18v${i % 4 ? 10 : 20}" stroke="#26323A" stroke-width="3"/>`).join('')}</g>`;
  const sigm = (x0, y0, w, h, b, a, c, col, sw, op) => { let d = ''; for (let i = 0; i <= 50; i++) { const t = -3 + i * .12, p = c + (1 - c) / (1 + Math.exp(-1.7 * a * (t - b))); d += (i ? 'L' : 'M') + f(x0 + i / 50 * w) + ' ' + f(y0 - p * h); } return `<path d="${d}" stroke="${col}" stroke-width="${sw}" fill="none" stroke-linecap="round" opacity="${op || .5}"/>`; };
  const opciones = (x, y, s, ok, col, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}">${[0, 1, 2].map(i => `<circle cy="${i * 38}" r="13" fill="${i === ok ? col : '#fff'}" stroke="${col}" stroke-width="5"/><path d="M26 ${i * 38}H${92 - (i % 2) * 22}" stroke="#26323A" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>`;
  const diana = (x, y, s, col, pts, op) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op || .5}">${[66, 48, 30, 12].map((r, i) => `<circle r="${r}" fill="${i % 2 ? '#fff' : col}"/>`).join('')}${pts.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6.5" fill="#26323A"/>`).join('')}</g>`;
  const PM = {
    // 1 · De la idea al número: nube de idea y regla
    1: () => { let s = `<rect width="400" height="600" fill="#F5F1E8"/>`;
      s += cloud(290, 130, 1.25, '#7A5BA8', .45) + star(270, 125, 13, '#fff', .9) + star(312, 118, 10, '#fff', .9) + regla(290, 250, -8, 180, '#E0A83A');
      s += bars(45, 550, [35, 65, 95, 125], 22, 8, ['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D'], .5);
      return { tint: '#F5F1E8', road: 'ruler', svg: svg(s) }; },
    // 2 · Laboratorios sensoriales: diapasón con ondas y pesas
    2: () => { let s = `<rect width="400" height="600" fill="#EAF2F4"/>`;
      s += `<g opacity=".5" fill="none" stroke-linecap="round" transform="translate(290 160)"><path d="M-24 -80V-14A24 24 0 0 0 24 -14V-80M0 10V86" stroke="#2D5A7B" stroke-width="13"/><path d="M48 -72Q62 -44 48 -16M68 -84Q90 -44 68 -4M-48 -72Q-62 -44 -48 -16M-68 -84Q-90 -44 -68 -4" stroke="#C8553D" stroke-width="6"/></g>`;
      s += `<g opacity=".5">${[[45, 24, '#5FA47A'], [88, 34, '#E0A83A'], [143, 46, '#7A5BA8']].map(([x, h, c]) => `<rect x="${x - h * .45}" y="${540 - h * 1.5}" width="${h * .9}" height="${h * 1.5}" rx="5" fill="${c}"/><circle cx="${x}" cy="${540 - h * 1.5 - 8}" r="9" fill="none" stroke="${c}" stroke-width="6"/>`).join('')}</g>`;
      return { tint: '#EAF2F4', road: 'wave', svg: svg(s) }; },
    // 3 · Los test y sus variedades: hojas distintas y cronómetro
    3: () => { let s = `<rect width="400" height="600" fill="#F3EFF7"/>`;
      s += card(250, 170, 100, 140, -10, '#7A5BA8', .48, 6) + card(325, 150, 100, 140, 9, '#2D5A7B', .5, 0) + opciones(296, 112, .62, 1, '#C8553D', .55);
      s += clock(95, 485, 1.15, '#C8553D', .5);
      return { tint: '#F3EFF7', road: 'pegs', svg: svg(s) }; },
    // 4 · Diseñar desde cero: plano cuadriculado y piezas
    4: () => { let s = paper('#E8F0F7', '#D3E1ED', 25);
      s += `<g opacity=".5" transform="translate(290 165)" fill="#fff" stroke="#2D5A7B" stroke-width="5"><rect x="-76" y="-76" width="152" height="152" rx="6"/><path d="M-76 -38H76M-76 0H76M-76 38H76M-25 -76V76M26 -76V76"/><rect x="-22" y="-35" width="45" height="32" fill="#E0A83A" stroke="none"/><rect x="29" y="3" width="44" height="32" fill="#5FA47A" stroke="none"/><rect x="-73" y="41" width="45" height="32" fill="#C8553D" stroke="none"/></g>`;
      s += `<g opacity=".5" fill="none" stroke="#26323A" stroke-width="9" stroke-linecap="round" transform="translate(95 480)"><circle cy="-56" r="10" fill="#26323A"/><path d="M-4 -44L-36 54M4 -44L36 54"/><path d="M-52 50Q0 84 52 50" stroke="#C8553D" stroke-width="6"/></g>`;
      return { tint: '#E8F0F7', road: 'grid', svg: svg(s) }; },
    // 5 · Escribir buenas preguntas: bocadillo con interrogación y lápiz
    5: () => { let s = `<rect width="400" height="600" fill="#FBF3E6"/>`;
      s += bubble(205, 70, 170, 120, '#2D5A7B', .48, 'r') + `<path d="M270 112Q272 92 291 92Q312 92 312 111Q312 124 291 132V142" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="291" cy="162" r="6" fill="#fff"/>` + opciones(225, 235, .75, 0, '#C8553D', .5);
      s += `<g opacity=".52" transform="translate(95 485) rotate(38)"><rect x="-13" y="-72" width="26" height="104" fill="#E0A83A"/><path d="M-13 32L0 64L13 32Z" fill="#F0DDBB"/><path d="M-5 52L0 64L5 52Z" fill="#26323A"/><rect x="-13" y="-90" width="26" height="20" rx="6" fill="#C8553D"/></g>`;
      return { tint: '#FBF3E6', road: 'ink', svg: svg(s) }; },
    // 6 · Verdad más error: barra en dos partes y dardos dispersos
    6: () => { let s = `<rect width="400" height="600" fill="#EDF4F1"/>`;
      s += `<g opacity=".5"><rect x="205" y="80" width="170" height="44" rx="8" fill="#26323A"/><rect x="205" y="150" width="118" height="44" rx="8" fill="#2D5A7B"/><rect x="329" y="150" width="46" height="44" rx="8" fill="#C8553D"/></g><path d="M326 225V265M306 245H346" stroke="#5FA47A" stroke-width="12" stroke-linecap="round" opacity=".5"/>`;
      s += diana(95, 485, 1, '#2D5A7B', [[-22, -14], [18, 10], [4, -34], [-8, 28], [36, -18]], .48);
      return { tint: '#EDF4F1', road: 'dots', svg: svg(s) }; },
    // 7 · Repetir, comparar y partir: dos formas gemelas y hoja partida
    7: () => { let s = `<rect width="400" height="600" fill="#F2F1FA"/>`;
      s += card(240, 130, 80, 110, 0, '#2D5A7B', .5, 5) + card(340, 130, 80, 110, 0, '#2D5A7B', .5, 5) + `<path d="M248 214Q290 252 332 214M318 210L334 212L330 228M262 210L246 212L250 228" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>`;
      s += `<g opacity=".5"><path d="M40 430H88L78 450L92 470L78 490L92 510L80 545H40Z" fill="#5FA47A"/><path d="M104 430H152V545H96L108 510L94 490L108 470L94 450Z" fill="#E0A83A"/></g>`;
      return { tint: '#F2F1FA', road: 'beam', svg: svg(s) }; },
    // 8 · Alfa y omega: letras griegas e ítems enlazados
    8: () => { let s = `<rect width="400" height="600" fill="#FAF0EC"/>`;
      s += `<g opacity=".5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="14"><path d="M290 80C270 130 250 160 226 152C200 142 206 92 232 90C262 88 268 150 296 156" stroke="#C8553D"/><path d="M318 190C296 214 304 262 328 258C342 256 344 236 344 222C344 236 346 256 360 258C384 262 392 214 370 190" stroke="#2D5A7B"/></g>`;
      s += `<g opacity=".5"><path d="M50 460L95 500L145 455L140 530L60 535L50 460M95 500L60 535M95 500L140 530" stroke="#26323A" stroke-width="5" fill="none"/>${[[50, 460, '#5FA47A'], [95, 500, '#7A5BA8'], [145, 455, '#E0A83A'], [140, 530, '#2D5A7B'], [60, 535, '#C8553D']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="16" fill="${c}"/>`).join('')}</g>`;
      return { tint: '#FAF0EC', road: 'chain', svg: svg(s) }; },
    // 9 · Precisión para personas y grupos: intervalos y persona
    9: () => { let s = `<rect width="400" height="600" fill="#EEF4F8"/>`;
      s += `<path d="M292 60V285" stroke="#26323A" stroke-width="4" stroke-dasharray="8 8" opacity=".4"/><g opacity=".52" stroke-linecap="round">${[[290, 85, 80, '#C8553D'], [302, 130, 60, '#E0A83A'], [284, 175, 44, '#5FA47A'], [296, 220, 30, '#2D5A7B'], [291, 262, 18, '#7A5BA8']].map(([x, y, w, c]) => `<path d="M${x - w} ${y}H${x + w}" stroke="${c}" stroke-width="10"/><circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${c}" stroke-width="6"/>`).join('')}</g>`;
      s += pers(95, 505, 1.7, '#2D5A7B', .5) + pers(45, 530, .95, '#5FA47A', .45) + pers(148, 530, .95, '#E0A83A', .45);
      return { tint: '#EEF4F8', road: 'ci', svg: svg(s) }; },
    // 10 · Examinar los ítems: lupa sobre la hoja y grupos alto y bajo
    10: () => { let s = `<rect width="400" height="600" fill="#F1F5EC"/>`;
      s += card(290, 160, 140, 190, 4, '#5FA47A', .48, 10) + lens(300, 165, 1.15, '#2D5A7B', .6) + `<path d="M284 164l11 13l21 -25" stroke="#C8553D" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".65"/>`;
      s += bars(45, 550, [112, 46], 42, 18, ['#2D5A7B', '#C8553D'], .5);
      return { tint: '#F1F5EC', road: 'trail', svg: svg(s) }; },
    // 11 · Validez: cinco fuentes hacia el centro y balanza de pruebas
    11: () => { let s = `<rect width="400" height="600" fill="#F4F0F6"/>`;
      s += `<g opacity=".5" transform="translate(290 165)">${['#2D5A7B', '#5FA47A', '#E0A83A', '#C8553D', '#7A5BA8'].map((c, i) => `<g transform="rotate(${i * 72})"><path d="M0 -60V-36" stroke="#26323A" stroke-width="5"/><circle cy="-76" r="19" fill="${c}"/></g>`).join('')}<circle r="33" fill="#26323A"/></g>`;
      s += `<g opacity=".48" transform="translate(95 485)" stroke="#26323A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M0 -60V52M-55 -45H55M-30 52H30"/><path d="M-55 -45L-76 4H-34ZM55 -45L34 4H76Z" fill="#5FA47A"/></g>`;
      return { tint: '#F4F0F6', road: 'spread', svg: svg(s) }; },
    // 12 · Predecir y decidir: curva ROC y cruce de caminos
    12: () => { let s = paper('#EEF3F2', '#DDE7E5', 30);
      s += ejes(215, 270, 165, 190, .5) + `<path d="M219 266L376 88" stroke="#26323A" stroke-width="4" stroke-dasharray="8 8" opacity=".4"/><path d="M219 266C226 150 270 92 376 88" stroke="#C8553D" stroke-width="9" fill="none" stroke-linecap="round" opacity=".52"/><circle cx="252" cy="142" r="12" fill="#2D5A7B" opacity=".6"/>`;
      s += `<g opacity=".5"><rect x="90" y="420" width="12" height="135" rx="5" fill="#7A6248"/><path d="M60 430H138L156 447L138 464H60Z" fill="#5FA47A"/><path d="M134 474H56L38 491L56 508H134Z" fill="#C8553D"/></g>`;
      return { tint: '#EEF3F2', road: 'street', svg: svg(s) }; },
    // 13 · La estructura que hay detrás: factores y sus ítems, y cajas anidadas
    13: () => { let s = `<rect width="400" height="600" fill="#EDF1F8"/>`;
      s += `<g opacity=".52"><path d="M245 110L212 218M245 110L245 218M245 110L278 218M340 110L311 218M340 110L344 218M340 110L377 218" stroke="#26323A" stroke-width="5"/><path d="M262 78Q292 50 323 78" stroke="#26323A" stroke-width="5" fill="none"/><circle cx="245" cy="102" r="29" fill="#2D5A7B"/><circle cx="340" cy="102" r="29" fill="#C8553D"/>${[212, 245, 278, 311, 344, 377].map((x, i) => `<rect x="${x - 13}" y="216" width="26" height="26" rx="5" fill="${i < 3 ? '#2D5A7B' : '#C8553D'}"/>`).join('')}</g>`;
      s += `<g opacity=".48"><rect x="35" y="430" width="122" height="122" rx="12" fill="#7A5BA8"/><rect x="53" y="466" width="86" height="86" rx="10" fill="#E0A83A"/><rect x="71" y="502" width="50" height="50" rx="8" fill="#5FA47A"/></g>`;
      return { tint: '#EDF1F8', road: 'maze', svg: svg(s) }; },
    // 14 · Comparación justa: campana con marcas y balanza
    14: () => { let s = `<rect width="400" height="600" fill="#FBF5E6"/>`;
      s += bell(195, 240, 190, 150, '#2D5A7B', 8, .52, 'rgba(45,90,123,.15)') + `<path d="M195 240H385M227 240v16M258 240v16M290 240v22M322 240v16M353 240v16" stroke="#26323A" stroke-width="5" stroke-linecap="round" opacity=".48"/><path d="M322 148V238" stroke="#C8553D" stroke-width="7" opacity=".52"/><circle cx="322" cy="140" r="11" fill="#C8553D" opacity=".55"/>`;
      s += `<g opacity=".5" transform="translate(95 480)"><path d="M0 -50V58M-32 58H32M-56 -36H56" stroke="#26323A" stroke-width="7" stroke-linecap="round"/><path d="M-82 -4H-30A26 26 0 0 1 -82 -4ZM30 -4H82A26 26 0 0 1 30 -4Z" fill="#5FA47A"/><path d="M-56 -36L-80 -4M-56 -36L-32 -4M56 -36L32 -4M56 -36L80 -4" stroke="#26323A" stroke-width="4"/></g>`;
      return { tint: '#FBF5E6', road: 'bars', svg: svg(s) }; },
    // 15 · Rasgo latente: curvas características e iceberg
    15: () => { let s = paper('#EAF3F3', '#D7E7E7', 30);
      s += ejes(205, 270, 180, 200, .5) + sigm(212, 264, 168, 180, -1, 1.1, 0, '#5FA47A', 8, .52) + sigm(212, 264, 168, 180, .3, 1.5, 0, '#2D5A7B', 8, .52) + sigm(212, 264, 168, 180, 1.2, 1.2, .2, '#C8553D', 8, .5);
      s += `<g opacity=".5"><path d="M95 425L128 480H60Z" fill="#fff" stroke="#2D5A7B" stroke-width="5" stroke-linejoin="round"/><path d="M42 488H150L130 540L98 572L58 538Z" fill="#2D5A7B"/><path d="M15 484Q35 474 55 484T95 484T135 484T175 484" stroke="#5FA47A" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
      return { tint: '#EAF3F3', road: 'water', svg: svg(s) }; },
    // 16 · Test a medida: pantalla adaptativa y escudo
    16: () => { let s = `<rect width="400" height="600" fill="#F0F2F9"/>`;
      s += `<g opacity=".52"><rect x="205" y="75" width="170" height="120" rx="12" fill="#26323A"/><rect x="217" y="87" width="146" height="96" rx="6" fill="#fff"/><path d="M272 195L264 226H316L308 195Z" fill="#26323A"/><path d="M228 160L252 120L276 145L300 112L324 132L350 125" stroke="#C8553D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      s += `<g opacity=".52" transform="translate(95 485)"><path d="M0 -64L54 -44V4C54 36 28 56 0 68C-28 56 -54 36 -54 4V-44Z" fill="#5FA47A"/><path d="M-22 0l16 18l30 -36" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      return { tint: '#F0F2F9', road: 'crumbs', svg: svg(s) }; }
  };
  // ---------- Métodos y Diseños de Investigación ----------
  const XC = { P: '#2D5A7B', A: '#C8553D', G: '#5FA47A', Y: '#E0A83A', V: '#7A5BA8', K: '#26323A' };
  const xbg = c => `<rect width="400" height="600" fill="${c}"/>`;
  const xg = (x, y, body, s, rot) => `<g transform="translate(${x} ${y}) scale(${s || 1}) rotate(${rot || 0})" opacity=".5" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</g>`;
  const xc = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const xr = (x, y, w, h, c, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 5}" fill="${c}"/>`;
  const xl = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w || 7}"/>`;
  const xt = (x, y, t, c, z) => `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-weight="700" font-size="${z || 34}" fill="${c}" text-anchor="middle">${t}</text>`;
  const XM = {
    // 1 · Pensar como científico: lupa sobre una interrogación y matraz
    1: () => ({ tint: '#EEF3F8', road: 'crumbs', svg: svg(xbg('#EEF3F8')
      + xg(290, 155, `<circle r="60" fill="#fff" stroke="${XC.P}" stroke-width="12"/>` + xl('M44 44L88 92', XC.P, 18) + xl('M-18 -16Q-18 -36 1 -36Q21 -36 21 -18Q21 -4 1 4V13', XC.A, 10) + xc(1, 32, 6, XC.A))
      + xg(92, 480, `<path d="M-14 -62V-20L-46 44Q-52 58 -36 58H36Q52 58 46 44L14 -20V-62" fill="#fff" stroke="${XC.K}" stroke-width="7"/><path d="M-30 18H30L42 44Q46 52 36 52H-36Q-46 52 -42 44Z" fill="${XC.G}"/>` + xl('M-22 -64H22', XC.K, 8) + xc(-8, 34, 6, '#fff') + xc(12, 28, 4, '#fff'))) }),
    // 2 · De la pregunta a la hipótesis: ciclo de flechas y camino entre variables
    2: () => ({ tint: '#FBF3E6', road: 'trail', svg: svg(xbg('#FBF3E6')
      + xg(290, 165, [[XC.P, 0], [XC.A, 90], [XC.G, 180], [XC.Y, 270]].map(([c, a]) => `<g transform="rotate(${a})">${xl('M12 -66A67 67 0 0 1 62 -26', c, 13)}<path d="M74 -32L50 -24L68 -6Z" fill="${c}"/></g>`).join('') + xc(0, 0, 18, XC.V))
      + xg(95, 480, xl('M-38 0H32M20 -12L34 0L20 12', XC.K, 6) + xc(-52, 0, 24, XC.P) + xc(58, 0, 24, XC.A) + xt(-52, 10, 'X', '#fff', 28) + xt(58, 10, 'Y', '#fff', 28))) }),
    // 3 · Ética e informe: hoja firmada y candado abierto
    3: () => ({ tint: '#F3EFF7', road: 'ink', svg: svg(xbg('#F3EFF7')
      + card(290, 160, 128, 168, 6, XC.V, .5, 6) + xg(290, 160, xl('M-34 58Q-22 34 -14 56T10 54T38 48', XC.A, 6))
      + xg(95, 485, xl('M-24 -12V-40A25 25 0 0 1 25 -46', XC.K, 11) + xr(-40, -14, 80, 66, XC.Y, 10) + xc(0, 14, 9, XC.K) + xl('M0 16V32', XC.K, 8))) }),
    // 4 · Qué significa causar: fichas de dominó y confundido
    4: () => ({ tint: '#EDF4F1', road: 'chain', svg: svg(xbg('#EDF4F1')
      + xg(285, 170, [[-72, 38, XC.A], [-34, 26, XC.Y], [2, 14, XC.G], [36, 4, XC.P], [68, 0, XC.V]].map(([x, a, c]) => `<g transform="translate(${x} 50) rotate(${a})">${xr(-9, -86, 18, 86, c, 5)}</g>`).join('') + xl('M-92 54H92', XC.K, 6))
      + xg(95, 480, xl('M-8 -36L-36 22M8 -36L36 22', XC.K, 6) + xc(0, -48, 24, XC.A) + xc(-44, 38, 22, XC.P) + xc(44, 38, 22, XC.G))) }),
    // 5 · Caja de herramientas: maletín, y dado del sorteo
    5: () => ({ tint: '#FAF0EC', road: 'dice', svg: svg(xbg('#FAF0EC')
      + xg(290, 165, xl('M-28 -34V-54Q-28 -64 -18 -64H18Q28 -64 28 -54V-34', XC.K, 10) + xr(-82, -34, 164, 98, XC.A, 12) + xr(-82, 2, 164, 12, XC.K, 1) + xr(-14, -6, 28, 30, XC.Y, 5))
      + die(72, 470, 1.5, -12, 5, XC.P) + die(140, 515, 1.2, 14, 3, XC.G)) }),
    // 6 · Cuánto vale una conclusión: balanza y escudo
    6: () => ({ tint: '#F2F1FA', road: 'beam', svg: svg(xbg('#F2F1FA')
      + xg(290, 160, xl('M0 -66V70M-40 72H40M-70 -44L70 -58', XC.K, 8) + xl('M-70 -44L-92 14M-70 -44L-48 14M70 -58L48 -2M70 -58L92 -2', XC.K, 4) + `<path d="M-98 14H-42Q-46 42 -70 42T-98 14Z" fill="${XC.P}"/><path d="M42 -2H98Q94 26 70 26T42 -2Z" fill="${XC.Y}"/>`)
      + xg(95, 480, `<path d="M0 -62Q28 -44 54 -44Q56 28 0 62Q-56 28 -54 -44Q-28 -44 0 -62Z" fill="${XC.G}"/>` + xl('M-22 0L-5 18L26 -18', '#fff', 11))) }),
    // 7 · Decidir qué y cómo observar: prismáticos y plantilla
    7: () => ({ tint: '#EAF2F4', road: 'pegs', svg: svg(xbg('#EAF2F4')
      + xg(290, 155, `<path d="M-66 -58H-26L-12 34H-84Z" fill="${XC.P}"/><path d="M26 -58H66L84 34H12Z" fill="${XC.P}"/>` + xr(-16, -34, 32, 30, XC.K, 5) + `<circle cx="-48" cy="38" r="36" fill="#fff" stroke="${XC.K}" stroke-width="9"/><circle cx="48" cy="38" r="36" fill="#fff" stroke="${XC.K}" stroke-width="9"/>` + xc(-48, 38, 14, XC.A) + xc(48, 38, 14, XC.A))
      + xg(95, 480, xr(-58, -64, 116, 128, '#fff', 9) + [-42, -8, 26].map((y, i) => xr(-44, y, 24, 24, [XC.G, XC.Y, XC.A][i], 5) + xl(`M-8 ${y + 12}H${40 - i * 8}`, XC.K, 6)).join('') + xl('M-40 -30L-34 -24L-24 -38', '#fff', 5))) }),
    // 8 · Datos fiables: dos observadores de acuerdo y tira de registro
    8: () => ({ tint: '#FBF5EA', road: 'talk', svg: svg(xbg('#FBF5EA')
      + pers(240, 190, 1.5, XC.P, .5) + pers(340, 190, 1.5, XC.A, .5) + bubble(215, 70, 66, 46, XC.P, .45) + bubble(307, 70, 66, 46, XC.A, .45, 'r') + xg(290, 93, xl('M-52 0L-44 8L-30 -8M40 0L48 8L62 -8', '#fff', 6))
      + xg(98, 480, [0, 1].map(j => [0, 1, 2, 3, 4].map(i => xr(-68 + i * 28, -36 + j * 40, 24, 32, [[1, 0, 1, 1, 0], [1, 0, 1, 0, 0]][j][i] ? [XC.P, XC.A][j] : '#fff', 4)).join('')).join(''))) }),
    // 9 · Comparar grupos distintos: dos grupos y tubos de ensayo
    9: () => ({ tint: '#EEF6F0', road: 'street', svg: svg(xbg('#EEF6F0')
      + [0, 1, 2, 3].map(i => pers(215 + (i % 2) * 38, 120 + (i >> 1) * 66, .95, XC.P, .5) + pers(322 + (i % 2) * 38, 120 + (i >> 1) * 66, .95, XC.Y, .5)).join('') + xg(288, 145, xl('M0 -70V82', XC.K, 5))
      + xg(95, 480, [[-40, XC.A, 8], [0, XC.G, -14], [40, XC.V, 22]].map(([x, c, h]) => `<path d="M${x - 13} -58V36A13 13 0 0 0 ${x + 13} 36V-58" fill="#fff" stroke="${XC.K}" stroke-width="5"/><path d="M${x - 10} ${h}V36A10 10 0 0 0 ${x + 10} 36V${h}Z" fill="${c}"/>`).join('') + xl('M-64 -60H64', XC.K, 7))) }),
    // 10 · Cada persona, su propio control: persona que se repite y cuadrado latino
    10: () => ({ tint: '#EEF1FA', road: 'ribbon', svg: svg(xbg('#EEF1FA')
      + pers(290, 165, 2, XC.V, .5) + xg(290, 150, xl('M-72 26A78 78 0 0 1 60 -50M72 -6A78 78 0 0 1 -20 72', XC.A, 10) + `<path d="M48 -70L76 -46L44 -32Z" fill="${XC.A}"/><path d="M-12 54L-38 76L-8 90Z" fill="${XC.A}"/>`)
      + xg(95, 480, [0, 1, 2].map(i => [0, 1, 2].map(j => xr(-57 + j * 40, -57 + i * 40, 34, 34, [XC.P, XC.Y, XC.G][(i + j) % 3], 6) + xt(-40 + j * 40, -32 + i * 40, 'ABC'[(i + j) % 3], '#fff', 22)).join('')).join(''))) }),
    // 11 · Varios factores a la vez: líneas que se cruzan y tabla 2 × 2
    11: () => ({ tint: '#FAF1F3', road: 'grid', svg: svg(paper('#FAF1F3', '#F0DFE4', 25)
      + xg(290, 165, xl('M-78 -78V74H82', XC.K, 7) + xl('M-50 40L56 -52', XC.P, 9) + xl('M-50 -44L56 34', XC.A, 9) + [[-50, 40, XC.P], [56, -52, XC.P], [-50, -44, XC.A], [56, 34, XC.A]].map(a => xc(a[0], a[1], 12, a[2])).join(''))
      + xg(95, 480, xr(-58, -58, 55, 55, XC.G, 8) + xr(3, -58, 55, 55, XC.Y, 8) + xr(-58, 3, 55, 55, XC.V, 8) + xr(3, 3, 55, 55, XC.P, 8))) }),
    // 12 · Evaluar sin asignación aleatoria: serie con corte y escalón
    12: () => ({ tint: '#F1F5EC', road: 'ruler', svg: svg(xbg('#F1F5EC')
      + xg(290, 165, xl('M-84 -34L-62 -42L-40 -32L-18 -44', XC.A, 8) + xl('M18 30L40 22L62 36L84 24', XC.G, 8) + [[-84, -34], [-62, -42], [-40, -32], [-18, -44]].map(p => xc(p[0], p[1], 9, XC.A)).join('') + [[18, 30], [40, 22], [62, 36], [84, 24]].map(p => xc(p[0], p[1], 9, XC.G)).join('') + `<path d="M0 -82V82" stroke="${XC.K}" stroke-width="6" stroke-dasharray="10 12"/>`)
      + xg(95, 480, xl('M-60 44H60M-60 44V-50', XC.K, 6) + xl('M-50 28L-4 6', XC.P, 8) + xl('M6 -26L54 -48', XC.Y, 8))) }),
    // 13 · Experimentar con un solo caso: una persona y fases ABAB
    13: () => ({ tint: '#FBF3E6', road: 'bars', svg: svg(xbg('#FBF3E6')
      + xg(290, 150, ['A', 'B', 'A', 'B'].map((t, i) => xr(-88 + i * 45, -70, 41, 140, i % 2 ? XC.Y : '#fff', 6) + xt(-68 + i * 45, -42, t, XC.K, 24)).join('') + xl('M-80 6L-66 -4L-54 4M-36 46L-22 54L-10 48M10 8L24 -2L36 6M54 48L68 56L80 50', XC.A, 7))
      + pers(95, 500, 2, XC.P, .5)) }),
    // 14 · Partir de diferencias que ya existen: reloj de arena y tres edades
    14: () => ({ tint: '#EFEFF8', road: 'vine', svg: svg(xbg('#EFEFF8')
      + xg(290, 160, `<path d="M-44 -70H44Q44 -22 8 0Q44 22 44 70H-44Q-44 22 -8 0Q-44 -22 -44 -70Z" fill="#fff" stroke="${XC.P}" stroke-width="8"/><path d="M-32 -40H32Q24 -18 0 -4Q-24 -18 -32 -40ZM-34 62Q-28 32 0 30T34 62Z" fill="${XC.Y}"/>` + xl('M0 0V30', XC.Y, 5) + xl('M-56 -74H56M-56 74H56', XC.K, 10))
      + pers(45, 525, .8, XC.G, .5) + pers(92, 515, 1.15, XC.A, .5) + pers(150, 505, 1.5, XC.V, .5)) }),
    // 15 · Preguntar a una población: urna con papeleta y muestra
    15: () => { const r = rng(1315); return { tint: '#EAF3F6', road: 'dots', svg: svg(xbg('#EAF3F6')
      + xg(290, 165, `<g transform="rotate(8)">${xr(-30, -92, 60, 66, '#fff', 4)}${xl('M-14 -72H14M-14 -56H8', XC.A, 6)}</g>` + xr(-70, -34, 140, 100, XC.P, 8) + xr(-38, -28, 76, 10, XC.K, 4) + xl('M-22 22L-6 38L26 4', '#fff', 11))
      + crowd(r, 9, 40, 445, 120, 85, [XC.G, XC.Y, XC.V, XC.A], .62, .5)) }; },
    // 16 · Analizar e integrar: piezas que encajan y árbol de decisión
    16: () => ({ tint: '#F5F1E8', road: 'rope', svg: svg(xbg('#F5F1E8')
      + xg(290, 160, `<path d="M-76 -40H-8V-14A14 14 0 1 1 -8 14V40H-76Z" fill="${XC.P}"/><path d="M0 -40H76V40H0V22A22 22 0 1 0 0 -22Z" fill="${XC.A}" transform="translate(8 0)"/>`)
      + xg(95, 480, xl('M0 -40V-18M-42 14V-18H42V14', XC.K, 6) + xr(-24, -66, 48, 30, XC.V, 7) + xr(-64, 12, 44, 34, XC.G, 7) + xr(20, 12, 44, 34, XC.Y, 7))) }),
  };
  // ===== Psicología del Trabajo y las Organizaciones =====
  const XO = {
    // 1 · La psicología en el lugar de trabajo: edificio de oficinas y equipo
    1: () => ({ tint: '#EEF3F8', road: 'street', svg: svg(xbg('#EEF3F8')
      + xg(290, 165, xr(-62, -86, 124, 168, XC.P, 8) + [0, 1, 2].map(i => [0, 1, 2].map(j => xr(-46 + j * 34, -68 + i * 36, 24, 24, (i + j) % 2 ? XC.Y : '#fff', 4)).join('')).join('') + xr(-15, 44, 30, 38, XC.K, 4) + xl('M-88 84H88', XC.K, 7))
      + pers(52, 505, 1.1, XC.A, .5) + pers(100, 490, 1.35, XC.G, .5) + pers(150, 505, 1.1, XC.V, .5)) }),
    // 2 · Del cronómetro al algoritmo: cronómetro y tranvía
    2: () => ({ tint: '#FBF3E6', road: 'ruler', svg: svg(xbg('#FBF3E6')
      + xg(290, 165, xr(-12, -92, 24, 24, XC.K, 5) + xl('M54 -54L68 -68', XC.K, 11) + `<circle r="68" fill="#fff" stroke="${XC.A}" stroke-width="12"/>` + xl('M0 -54V-44M0 44V54M-54 0H-44M44 0H54', XC.K, 6) + xl('M0 0V-36', XC.K, 8) + xl('M0 0L26 18', XC.P, 8) + xc(0, 0, 8, XC.K))
      + xg(95, 480, xl('M0 -50L-18 -72H18L0 -50M-70 46H70', XC.K, 5) + xr(-62, -48, 124, 80, XC.G, 12) + xr(-50, -36, 28, 30, '#fff', 4) + xr(-14, -36, 28, 30, '#fff', 4) + xr(22, -36, 28, 30, '#fff', 4) + xc(-32, 34, 12, XC.K) + xc(32, 34, 12, XC.K))) }),
    // 3 · Tareas y puestos: engranajes y llave inglesa
    3: () => { const gear = (x, y, r, c, n) => `<g transform="translate(${x} ${y})">${Array.from({ length: n }, (_, i) => `<rect x="${-r * .2}" y="${-r * 1.28}" width="${r * .4}" height="${r * .5}" rx="3" fill="${c}" transform="rotate(${i * 360 / n})"/>`).join('')}<circle r="${r}" fill="${c}"/><circle r="${r * .4}" fill="#fff"/></g>`; return { tint: '#EDF4F1', road: 'pegs', svg: svg(xbg('#EDF4F1')
      + xg(290, 165, gear(-26, -26, 46, XC.P, 8) + gear(48, 42, 32, XC.Y, 8))
      + xg(95, 480, [0, 1, 2].map(i => xr(-58, -56 + i * 40, 30, 30, [XC.A, XC.G, XC.V][i], 6) + xl(`M-12 ${-41 + i * 40}H${56 - i * 12}`, XC.K, 8)).join(''))) }; },
    // 4 · Horarios, papeles y estructura: sol y luna del turno, organigrama
    4: () => ({ tint: '#F2F1FA', road: 'night', svg: svg(xbg('#F2F1FA')
      + xg(290, 165, `<path d="M0 -74A74 74 0 0 0 0 74Z" fill="${XC.Y}"/><path d="M0 -74A74 74 0 0 1 0 74Z" fill="${XC.K}"/>` + xc(-30, 0, 17, '#fff') + xl('M-30 -32V-26M-30 26V32M-62 0H-56', '#fff', 5) + `<path d="M40 -22A24 24 0 1 0 52 18A20 20 0 1 1 40 -22Z" fill="#fff"/>`)
      + xg(95, 480, xl('M0 -34V-2M-48 22V-2H48V22M0 -2V22', XC.K, 6) + xr(-26, -66, 52, 34, XC.A, 7) + xr(-68, 18, 40, 34, XC.P, 7) + xr(-20, 18, 40, 34, XC.G, 7) + xr(28, 18, 40, 34, XC.V, 7))) }),
    // 5 · El sentido de trabajar: persona con brújula y casco
    5: () => ({ tint: '#FAF0EC', road: 'trail', svg: svg(xbg('#FAF0EC')
      + xg(290, 165, `<circle r="72" fill="#fff" stroke="${XC.P}" stroke-width="12"/>` + xl('M0 -56V-48M0 48V56M-56 0H-48M48 0H56', XC.K, 6) + `<g transform="rotate(32)"><path d="M0 -44L14 0H-14Z" fill="${XC.A}"/><path d="M0 44L14 0H-14Z" fill="${XC.K}"/></g>` + xc(0, 0, 7, '#fff'))
      + xg(95, 485, `<path d="M-52 16A52 52 0 0 1 52 16Z" fill="${XC.Y}"/><path d="M-12 -36H12V4H-12Z" fill="#fff"/>` + xl('M-66 22H66', XC.Y, 14))) }),
    // 6 · Lo que sentimos hacia el trabajo: caras de satisfacción y apretón de manos
    6: () => ({ tint: '#EEF6F0', road: 'vine', svg: svg(xbg('#EEF6F0')
      + face(240, 120, 36, 'sad', XC.A, .5) + face(325, 150, 42, 'neutral', XC.Y, .5) + face(260, 225, 48, 'joy', XC.G, .5)
      + xg(95, 485, `<path d="M-40 -52H22L44 -30V56H-40Z" fill="#fff" stroke="${XC.P}" stroke-width="7"/>` + xl('M-22 -24H14M-22 -4H24', XC.K, 6) + xl('M-24 36Q-14 14 -8 32T10 30T28 28', XC.A, 6)) + heart(150, 455, 1.1, XC.A, .5)) }),
    // 7 · Qué nos mueve a trabajar: montaña con meta y tres piezas
    7: () => ({ tint: '#FBF5EA', road: 'crumbs', svg: svg(xbg('#FBF5EA')
      + xg(290, 170, `<path d="M-96 72L-20 -44L14 8L36 -22L96 72Z" fill="${XC.P}"/><path d="M-20 -44L-42 -10L-22 -18L-8 -4L2 -10Z" fill="#fff"/>` + xl('M-20 -46V-92', XC.K, 6) + `<path d="M-18 -92H26L14 -76L26 -60H-18Z" fill="${XC.A}"/>`)
      + xg(95, 480, `<circle cx="0" cy="-26" r="34" fill="${XC.Y}" opacity=".85"/><circle cx="-26" cy="20" r="34" fill="${XC.G}" opacity=".85"/><circle cx="26" cy="20" r="34" fill="${XC.V}" opacity=".85"/>`)) }),
    // 8 · Motivar, elegir y evaluar: lupa sobre candidaturas y monedas
    8: () => ({ tint: '#EEF1FA', road: 'bars', svg: svg(xbg('#EEF1FA')
      + [0, 1, 2].map(i => pers(228 + i * 58, 190, 1.15, [XC.P, XC.A, XC.P][i], .5)).join('') + xg(286, 168, `<circle r="54" stroke="${XC.K}" stroke-width="11"/>` + xl('M40 40L82 82', XC.K, 16))
      + xg(95, 485, [0, 1, 2].map(i => Array.from({ length: i + 1 }, (_, k) => `<ellipse cx="${-46 + i * 46}" cy="${40 - k * 22}" rx="21" ry="11" fill="${XC.Y}" stroke="${XC.K}" stroke-width="4"/>`).join('')).join('') + star(46, -34, 20, XC.A, 1))) }),
    // 9 · Dirigir e influir: pieza de ajedrez y megáfono
    9: () => ({ tint: '#FAF1F3', road: 'talk', svg: svg(xbg('#FAF1F3')
      + xg(290, 165, xl('M0 -92V-64M-13 -79H13', XC.K, 9) + `<path d="M-40 -52Q0 -72 40 -52L22 42H-22Z" fill="${XC.V}"/>` + xr(-34, 42, 68, 16, XC.K, 5) + xr(-50, 60, 100, 20, XC.V, 7))
      + xg(95, 480, `<path d="M-50 -16H-14L40 -48V48L-14 16H-50Z" fill="${XC.A}"/>` + xl('M-34 18L-24 50', XC.K, 13) + xl('M58 -26Q72 0 58 26', XC.Y, 8))) }),
    // 10 · Líderes, situaciones y seguidores: bandada en V y timón
    10: () => ({ tint: '#EAF3F6', road: 'water', svg: svg(xbg('#EAF3F6')
      + xg(290, 160, [[0, -56, XC.A], [-36, -18, XC.P], [36, -18, XC.P], [-72, 20, XC.P], [72, 20, XC.P]].map(([x, y, c]) => xl(`M${x - 22} ${y - 8}Q${x - 10} ${y - 18} ${x} ${y}Q${x + 10} ${y - 18} ${x + 22} ${y - 8}`, c, 9)).join(''))
      + xg(95, 480, [0, 45, 90, 135].map(a => `<g transform="rotate(${a})">${xl('M0 -66V66', XC.K, 8)}</g>`).join('') + `<circle r="42" stroke="${XC.Y}" stroke-width="14"/>` + xc(0, 0, 14, XC.Y))) }),
    // 11 · Demandas y recursos: balanza con peso y batería
    11: () => ({ tint: '#F1F5EC', road: 'beam', svg: svg(xbg('#F1F5EC')
      + xg(290, 160, `<path d="M0 10L34 72H-34Z" fill="${XC.K}"/>` + xl('M-88 24L88 -8', XC.K, 10) + `<path d="M-82 -34H-40L-32 12L-90 22Z" fill="${XC.A}"/>` + xl('M-72 -34Q-72 -54 -61 -54Q-50 -54 -50 -34', XC.A, 8) + `<circle cx="62" cy="-34" r="28" fill="${XC.G}"/>` + xl('M50 -34L59 -24L75 -44', '#fff', 7))
      + xg(95, 480, `<rect x="-60" y="-32" width="110" height="64" rx="10" fill="#fff" stroke="${XC.K}" stroke-width="7"/>` + xr(52, -13, 13, 26, XC.K, 4) + xr(-50, -22, 24, 44, XC.G, 4) + xr(-20, -22, 24, 44, XC.G, 4))) }),
    // 12 · Explicar y prevenir el estrés laboral: cuerda tensa y paraguas
    12: () => ({ tint: '#EFEFF8', road: 'ecg', svg: svg(xbg('#EFEFF8')
      + xg(290, 165, `<path d="M-84 0A84 84 0 0 1 84 0Q70 -16 56 0Q42 -16 28 0Q14 -16 0 0Q-14 -16 -28 0Q-42 -16 -56 0Q-70 -16 -84 0Z" fill="${XC.P}"/>` + xl('M0 -84V-94M0 0V60Q0 78 -16 78T-32 62', XC.K, 8))
      + xg(95, 480, xl('M-62 34H62', XC.K, 7) + xl('M-58 14H-32L-20 -44L0 26L16 -18L26 14H58', XC.A, 8))) }),
    // 13 · Quemarse por el trabajo: cerilla consumida y hoja de bajas
    13: () => ({ tint: '#FBEFE6', road: 'ink', svg: svg(xbg('#FBEFE6')
      + xg(290, 165, [[-58, 1], [0, .66], [58, .32]].map(([x, k]) => xl(`M${x} 76V${f(76 - 104 * k)}`, XC.Y, 13) + (k > .9 ? xc(x, -30, 13, XC.K) : `<path d="M${x} ${f(34 - 104 * k)}Q${x + 22} ${f(62 - 104 * k)} ${x + 12} ${f(78 - 104 * k)}Q${x} ${f(88 - 104 * k)} ${x - 12} ${f(78 - 104 * k)}Q${x - 22} ${f(62 - 104 * k)} ${x} ${f(34 - 104 * k)}Z" fill="${XC.A}"/>`)).join(''))
      + xg(95, 480, `<rect x="-60" y="-32" width="110" height="64" rx="10" fill="#fff" stroke="${XC.K}" stroke-width="7"/>` + xr(52, -13, 13, 26, XC.K, 4) + xr(-50, -22, 15, 44, XC.A, 4))) }),
    // 14 · Trabajar con energía: rayo y espiral ascendente
    14: () => ({ tint: '#FCF6E3', road: 'wave', svg: svg(xbg('#FCF6E3')
      + xg(290, 165, xc(0, 0, 78, XC.G) + `<path d="M16 -60L-34 10H-4L-16 60L36 -14H6Z" fill="#fff"/>`)
      + xg(95, 480, xl('M-8 52Q44 50 40 26Q34 6 -10 14Q-44 22 -34 0Q-24 -18 8 -14Q32 -10 26 -28Q20 -42 4 -40', XC.V, 9) + `<path d="M8 -62L-20 -40L8 -22Z" fill="${XC.V}"/>`)) }),
    // 15 · Cultura y clima: iceberg y sol con nube
    15: () => ({ tint: '#E8F2F6', road: 'dots', svg: svg(xbg('#E8F2F6')
      + xg(290, 165, `<path d="M-30 -18L-8 -74L14 -52L34 -18Z" fill="#fff" stroke="${XC.P}" stroke-width="6"/><path d="M-66 -10H70L48 46L6 86L-40 52Z" fill="${XC.P}"/>` + xl('M-98 -14H98', XC.G, 7))
      + xg(95, 480, xc(24, -20, 28, XC.Y) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="translate(24 -20) rotate(${a})">${xl('M0 -38V-48', XC.Y, 6)}</g>`).join('') + `<path d="M-46 36A22 22 0 0 1 -42 -8A30 30 0 0 1 14 -6A22 22 0 0 1 26 36Z" fill="${XC.V}"/>`)) }),
    // 16 · Cambiar una organización: mariposa y puente
    16: () => ({ tint: '#F3EFF7', road: 'ribbon', svg: svg(xbg('#F3EFF7')
      + xg(290, 160, `<path d="M0 -6Q-30 -74 -72 -54Q-92 -14 0 8Z" fill="${XC.A}"/><path d="M0 -6Q30 -74 72 -54Q92 -14 0 8Z" fill="${XC.A}"/><path d="M0 8Q-60 10 -50 48Q-24 76 0 18Z" fill="${XC.Y}"/><path d="M0 8Q60 10 50 48Q24 76 0 18Z" fill="${XC.Y}"/>` + xl('M0 -24V44M0 -24L-16 -52M0 -24L16 -52', XC.K, 8))
      + xg(95, 485, xl('M-76 20H76', XC.K, 9) + xl('M-38 -44V48M38 -44V48', XC.P, 11) + xl('M-76 14Q-52 -8 -38 -44Q0 34 38 -44Q52 -8 76 14M-18 4V18M0 10V18M18 4V18', XC.P, 5))) }),
  };
  // ===== Valoración e Intervención en Psicología Infantil =====
  const XI = {
    // 1 · Cómo se ordena el malestar infantil: cajones etiquetados y flechas hacia dentro y hacia fuera
    1: () => ({ tint: '#EEF3F8', road: 'grid', svg: svg(xbg('#EEF3F8')
      + xg(290, 165, xr(-74, -84, 148, 168, XC.P, 10) + [0, 1, 2].map(i => xr(-60, -70 + i * 52, 120, 42, '#fff', 6) + xr(-16, -54 + i * 52, 32, 10, [XC.A, XC.Y, XC.G][i], 4)).join(''))
      + xg(95, 480, `<circle r="30" fill="${XC.V}"/>` + xl('M-70 -40L-36 -16M-70 40L-36 16', XC.P, 7) + xl('M36 -16L70 -40M36 16L70 40', XC.A, 7) + `<path d="M-38 -26L-30 -10L-46 -8Z" fill="${XC.P}"/><path d="M72 -46L68 -28L56 -40Z" fill="${XC.A}"/>`)) }),
    // 2 · Evaluar es evaluar un contexto: tres bocadillos de informantes y casa con escuela
    2: () => ({ tint: '#FBF3E6', road: 'talk', svg: svg(xbg('#FBF3E6')
      + bubble(200, 80, 120, 56, XC.P, .5) + bubble(262, 160, 120, 56, XC.A, .5, 'r') + bubble(210, 240, 110, 52, XC.G, .5)
      + xg(95, 480, `<path d="M-70 -10L-40 -40L-10 -10V44H-70Z" fill="${XC.Y}"/>` + xr(-48, 14, 16, 30, XC.K, 3) + `<path d="M6 -18H74V44H6Z" fill="${XC.V}"/><path d="M0 -18L40 -50L80 -18Z" fill="${XC.V}"/>` + [0, 1].map(i => xr(16 + i * 30, -4, 18, 18, '#fff', 3)).join('') + xl('M40 -50V-70', XC.K, 5) + `<path d="M40 -70H58L52 -62L58 -54H40Z" fill="${XC.A}"/>`)) }),
    // 3 · Anorexia y bulimia: plato con cubiertos y familia en la mesa
    3: () => ({ tint: '#F3EFF7', road: 'dots', svg: svg(xbg('#F3EFF7')
      + xg(278, 165, `<circle r="70" fill="#fff" stroke="${XC.V}" stroke-width="10"/><circle r="40" fill="none" stroke="${XC.V}" stroke-width="5"/>` + xl('M-100 -50V50M-110 -50V-14M-90 -50V-14', XC.K, 6) + xl('M100 -50V50', XC.K, 7) + `<path d="M100 -50Q116 -20 100 4Z" fill="${XC.K}"/>`)
      + pers(50, 500, 1.05, XC.A, .5) + pers(100, 488, 1.3, XC.P, .5) + pers(150, 500, 1.05, XC.G, .5) + xg(100, 530, xl('M-80 0H80', XC.K, 9))) }),
    // 4 · Más allá de la delgadez: manzana y cuchara con lupa
    4: () => ({ tint: '#EDF4F1', road: 'crumbs', svg: svg(xbg('#EDF4F1')
      + xg(290, 170, `<path d="M0 -40Q-40 -70 -66 -30Q-86 20 -40 64Q-18 82 0 66Q18 82 40 64Q86 20 66 -30Q40 -70 0 -40Z" fill="${XC.A}"/>` + xl('M0 -40Q-2 -66 10 -84', XC.K, 7) + `<path d="M8 -70Q36 -90 50 -70Q30 -56 8 -70Z" fill="${XC.G}"/>`)
      + xg(95, 480, `<ellipse cx="-24" cy="-20" rx="26" ry="34" fill="${XC.Y}"/>` + xl('M-14 10L40 56', XC.Y, 12) + `<circle cx="40" cy="-30" r="22" stroke="${XC.P}" stroke-width="8"/>` + xl('M56 -14L72 2', XC.P, 10))) }),
    // 5 · Mojar la cama: luna con estrellas y gota
    5: () => ({ tint: '#ECEEF8', road: 'night', svg: svg(xbg('#ECEEF8')
      + xg(290, 160, `<path d="M20 -74A74 74 0 1 0 60 44A60 60 0 1 1 20 -74Z" fill="${XC.Y}"/>`) + star(220, 90, 16, XC.V, .5) + star(360, 250, 12, XC.P, .5) + star(230, 250, 10, XC.Y, .5)
      + xg(95, 480, `<path d="M0 -56Q34 -6 34 20A34 34 0 0 1 -34 20Q-34 -6 0 -56Z" fill="${XC.P}"/>` + `<path d="M-14 10Q-16 26 -2 30" stroke="#fff" stroke-width="6"/>`)) }),
    // 6 · Escapes de heces: calendario de pegatinas y reloj
    6: () => ({ tint: '#FBF0EA', road: 'ruler', svg: svg(xbg('#FBF0EA')
      + xg(290, 165, xr(-80, -76, 160, 152, '#fff', 10) + `<rect x="-80" y="-76" width="160" height="152" rx="10" stroke="${XC.K}" stroke-width="7"/>` + xr(-80, -76, 160, 30, XC.A, 8) + xl('M-50 -88V-64M50 -88V-64', XC.K, 8))
      + [0, 1, 2, 3].map(i => [0, 1, 2].map(j => (i + j) % 3 ? star(240 + i * 34, 152 + j * 36, 12, [XC.Y, XC.G][(i + j) % 2], .5) : '').join('')).join('')
      + xg(95, 480, `<circle r="50" fill="#fff" stroke="${XC.P}" stroke-width="10"/>` + xl('M0 0V-32M0 0L22 12', XC.K, 7) + xc(0, 0, 6, XC.K))) }),
    // 7 · Entender el TDAH: remolino y chispas de energía
    7: () => ({ tint: '#FCF5E4', road: 'wave', svg: svg(xbg('#FCF5E4')
      + xg(290, 165, xl('M4 6Q-14 6 -14 -10Q-14 -32 10 -32Q40 -32 40 0Q40 36 0 36Q-48 36 -48 -10Q-48 -66 8 -66Q72 -66 74 0', XC.P, 11) + `<path d="M64 6L86 6L74 -14Z" fill="${XC.P}"/>`)
      + xg(95, 480, `<path d="M10 -64L-26 4H0L-10 64L34 -12H8Z" fill="${XC.Y}" stroke="${XC.K}" stroke-width="4"/>`) + star(160, 455, 12, XC.A, .5) + star(40, 420, 9, XC.V, .5)) }),
    // 8 · Ayudar en el TDAH: semáforo y estrella de recompensa
    8: () => ({ tint: '#EEF6F0', road: 'chain', svg: svg(xbg('#EEF6F0')
      + xg(290, 160, xr(-38, -96, 76, 176, XC.K, 16) + xc(0, -58, 22, XC.A) + xc(0, -8, 22, XC.Y) + xc(0, 42, 22, XC.G) + xl('M0 80V110', XC.K, 10))
      + star(95, 480, 52, XC.Y, .55) + xg(95, 480, xl('M-60 60H60', XC.K, 6))) }),
    // 9 · Miedos y ansiedad: sombra bajo la cama y linterna
    9: () => ({ tint: '#E9EAF5', road: 'night', svg: svg(xbg('#E9EAF5')
      + xg(290, 165, xr(-90, -10, 180, 40, XC.P, 8) + xr(-90, -44, 40, 34, '#fff', 8) + xl('M-80 30V60M80 30V60', XC.K, 8) + `<path d="M-50 60Q-40 34 -20 46Q0 30 20 46Q40 34 50 60Z" fill="${XC.K}"/>` + xc(-14, 50, 4, '#fff') + xc(14, 50, 4, '#fff'))
      + xg(95, 480, `<path d="M-50 -14L-10 -14L-10 14L-50 14Z" fill="${XC.V}"/><path d="M-10 -22L10 -30V30L-10 22Z" fill="${XC.V}"/><path d="M14 -30L78 -60V60L14 30Z" fill="${XC.Y}" opacity=".7"/>`)) }),
    // 10 · Tratar la ansiedad: escalera con termómetro del miedo
    10: () => ({ tint: '#EAF3F6', road: 'ruler', svg: svg(xbg('#EAF3F6')
      + xg(290, 165, [0, 1, 2, 3, 4].map(i => xr(-90 + i * 36, 40 - i * 30, 40, 30 + i * 30, [XC.G, XC.G, XC.Y, XC.A, XC.A][i], 4)).join('') + pers(-70, 24, .7, XC.K, 1))
      + xg(95, 480, xr(-12, -70, 24, 110, '#fff', 12) + `<rect x="-12" y="-70" width="24" height="110" rx="12" stroke="${XC.K}" stroke-width="6"/>` + xc(0, 46, 22, XC.A) + xr(-5, -20, 10, 60, XC.A, 4) + xl('M18 -50H32M18 -20H32M18 10H32', XC.K, 5))) }),
    // 11 · Depresión en la infancia y la adolescencia: nube con lluvia y sol que asoma
    11: () => ({ tint: '#EEF1F6', road: 'water', svg: svg(xbg('#EEF1F6')
      + xg(300, 150, xc(40, -30, 34, XC.Y) + `<path d="M-80 30A28 28 0 0 1 -66 -22A40 40 0 0 1 8 -30A30 30 0 0 1 40 30Z" fill="${XC.P}"/>` + [-50, -20, 10].map(x => xl(`M${x} 50L${x - 8} 74`, XC.P, 6)).join(''))
      + xg(95, 480, `<path d="M0 50V-10" stroke="${XC.G}" stroke-width="7"/><path d="M0 0Q-40 -10 -40 -44Q-4 -40 0 0Z" fill="${XC.G}"/><path d="M0 -14Q30 -24 34 -54Q4 -50 0 -14Z" fill="${XC.G}"/>` + xl('M-40 52H40', XC.K, 7))) }),
    // 12 · Suicidio y autolesión: faro y teléfono de ayuda
    12: () => ({ tint: '#F6F0EE', road: 'beam', svg: svg(xbg('#F6F0EE')
      + xg(290, 165, `<path d="M-26 80L-16 -40H16L26 80Z" fill="#fff" stroke="${XC.A}" stroke-width="7"/>` + xr(-18, 0, 36, 16, XC.A, 2) + xr(-22, 40, 44, 16, XC.A, 2) + xr(-22, -66, 44, 26, XC.Y, 4) + `<path d="M-12 -80H12L0 -94Z" fill="${XC.K}"/><path d="M22 -60L100 -92V-20Z" fill="${XC.Y}" opacity=".7"/>`)
      + xg(95, 480, `<path d="M-40 -40Q-50 -30 -40 -10Q-20 30 20 46Q36 52 44 40L30 24Q22 18 14 26Q-10 16 -22 -8Q-14 -16 -20 -24L-30 -42Q-36 -46 -40 -40Z" fill="${XC.G}"/>` + xt(30, -16, '024', XC.K, 28))) }),
    // 13 · Comprender el autismo: símbolo de infinito y auriculares
    13: () => ({ tint: '#F4EFF8', road: 'vine', svg: svg(xbg('#F4EFF8')
      + xg(290, 165, xl('M0 0C-30 -50 -90 -50 -90 0C-90 50 -30 50 0 0C30 -50 90 -50 90 0C90 50 30 50 0 0', XC.V, 16))
      + xg(95, 480, xl('M-44 10V-6A44 44 0 0 1 44 -6V10', XC.K, 10) + xr(-58, 2, 28, 44, XC.A, 10) + xr(30, 2, 28, 44, XC.A, 10))) }),
    // 14 · Apoyos en el autismo: tablero de pictogramas y agenda visual
    14: () => ({ tint: '#EDF5F1', road: 'grid', svg: svg(xbg('#EDF5F1')
      + xg(290, 160, xr(-90, -76, 180, 152, '#fff', 12) + `<rect x="-90" y="-76" width="180" height="152" rx="12" stroke="${XC.P}" stroke-width="7"/>` + [0, 1, 2].map(i => [0, 1].map(j => xr(-74 + i * 54, -60 + j * 64, 42, 50, [XC.A, XC.G, XC.Y, XC.V, XC.P, XC.A][i + j * 3], 6)).join('')).join(''))
      + xg(95, 480, [0, 1, 2].map(i => xr(-24, -60 + i * 40, 48, 32, [XC.Y, XC.G, XC.V][i], 6) + xl(`M34 ${-44 + i * 40}H54`, XC.K, 5)).join('') + xl('M-40 -60V60', XC.K, 6))) }),
    // 15 · Infancias adversas: árbol con raíces y paraguas
    15: () => ({ tint: '#F5F1E8', road: 'vine', svg: svg(xbg('#F5F1E8')
      + xg(290, 160, xc(0, -40, 60, XC.G) + xc(-44, -10, 36, XC.G) + xc(44, -10, 36, XC.G) + xl('M0 0V70', XC.K, 16) + xl('M0 70Q-30 76 -50 96M0 70Q30 76 50 96M0 70V100', XC.K, 7))
      + xg(95, 480, `<path d="M-66 0A66 66 0 0 1 66 0Q55 -12 44 0Q33 -12 22 0Q11 -12 0 0Q-11 -12 -22 0Q-33 -12 -44 0Q-55 -12 -66 0Z" fill="${XC.A}"/>` + xl('M0 0V50Q0 62 -12 62', XC.K, 7))) }),
    // 16 · Psicosis de inicio temprano: ondas de sonido y brújula
    16: () => ({ tint: '#EDF0F7', road: 'wave', svg: svg(xbg('#EDF0F7')
      + xg(270, 165, xc(-40, 0, 26, XC.P) + [40, 70, 100].map((r, i) => xl(`M${-40 + r * .7} ${-r * .7}A${r} ${r} 0 0 1 ${-40 + r * .7} ${r * .7}`, [XC.V, XC.A, XC.Y][i], 8)).join(''))
      + xg(95, 480, `<circle r="56" fill="#fff" stroke="${XC.K}" stroke-width="9"/>` + `<g transform="rotate(-28)"><path d="M0 -42L12 0H-12Z" fill="${XC.A}"/><path d="M0 42L12 0H-12Z" fill="${XC.P}"/></g>` + xc(0, 0, 6, '#fff'))) }),
  };
  // ===== EMDR: fundamentos y protocolo básico =====
  const EM = {
    // 1 · Qué llamamos trauma: escudo agrietado y «T» grande junto a «t» pequeña
    1: () => ({ tint: '#F4EFEA', road: 'ink', svg: svg(xbg('#F4EFEA')
      + xg(290, 165, `<path d="M0 -86L72 -58V6Q72 58 0 90Q-72 58 -72 6V-58Z" fill="${XC.P}"/>` + xl('M-6 -86L10 -40L-14 -6L12 30L-4 90', '#fff', 8))
      + xg(95, 480, xt(-26, 40, 'T', XC.A, 120) + xt(46, 40, 't', XC.Y, 64))) }),
    // 2 · Memoria, activación y cuerpo: ventana de tolerancia con onda y corazón
    2: () => ({ tint: '#EDF3F8', road: 'wave', svg: svg(xbg('#EDF3F8')
      + xg(290, 165, xr(-96, -40, 192, 80, XC.G, 6) + xl('M-96 -40H96M-96 40H96', XC.K, 5) + xl('M-96 0Q-80 -30 -64 0T-32 0T0 -60T32 0T64 50T96 0', XC.A, 8))
      + pers(95, 500, 1.6, XC.P, .5) + heart(95, 462, 1.6, XC.A, .55)) }),
    // 3 · Cómo nació el EMDR: paseo por el parque y ojo que mira a los lados
    3: () => ({ tint: '#EEF5EC', road: 'trail', svg: svg(xbg('#EEF5EC')
      + xg(290, 165, xc(10, -40, 54, XC.G) + xc(-30, -10, 38, XC.G) + xc(50, -10, 38, XC.G) + xl('M10 0V80', XC.K, 14) + xl('M-90 90Q-30 70 0 90T90 84', XC.Y, 10))
      + xg(95, 480, `<path d="M-60 0Q0 -44 60 0Q0 44 -60 0Z" fill="#fff" stroke="${XC.P}" stroke-width="7"/>` + xc(0, 0, 18, XC.P) + xl('M-84 -40H-62M62 -40H84', XC.A, 7) + `<path d="M-90 -40L-80 -48V-32Z" fill="${XC.A}"/><path d="M90 -40L80 -48V-32Z" fill="${XC.A}"/>`)) }),
    // 4 · Procesamiento adaptativo: red de recuerdos con un nodo aislado y tres tiempos
    4: () => ({ tint: '#F3EFF8', road: 'axon', svg: svg(xbg('#F3EFF8')
      + xg(280, 160, xl('M-70 -40L-10 -70L50 -30L10 30L-60 30Z M-10 -70L10 30M-70 -40L50 -30', XC.P, 5) + [[-70, -40], [-10, -70], [50, -30], [10, 30], [-60, 30]].map(([x, y]) => xc(x, y, 14, XC.P)).join('') + xc(92, 72, 16, XC.A) + `<circle cx="92" cy="72" r="26" stroke="${XC.A}" stroke-width="4" stroke-dasharray="6 6"/>`)
      + xg(95, 480, [XC.V, XC.Y, XC.G].map((c, i) => xc(-60 + i * 60, 0, 22, c)).join('') + xl('M-34 0H-26M26 0H34', XC.K, 6))) }),
    // 5 · Mecanismos: doble tarea (ojo y nube del recuerdo) y curva en U invertida
    5: () => ({ tint: '#FBF3E4', road: 'scan', svg: svg(xbg('#FBF3E4')
      + xg(290, 160, `<path d="M-80 -10A26 26 0 0 1 -62 -58A36 36 0 0 1 4 -64A28 28 0 0 1 36 -10Z" fill="${XC.V}"/>` + `<path d="M-40 50Q10 16 60 50Q10 84 -40 50Z" fill="#fff" stroke="${XC.P}" stroke-width="7"/>` + xc(10, 50, 14, XC.P) + xl('M70 -40L92 -40M70 -20L84 -20', XC.A, 6))
      + xg(95, 480, xl('M-70 50H74M-70 50V-60', XC.K, 6) + xl('M-62 40Q0 -110 66 40', XC.A, 9))) }),
    // 6 · Qué dice la evidencia: diagrama de bosque y lupa
    6: () => ({ tint: '#ECF1FA', road: 'bars', svg: svg(xbg('#ECF1FA')
      + xg(290, 165, xl('M40 -90V90', XC.K, 5) + [[-70, -60, -20], [-56, -20, -36], [-80, 20, -30], [-60, 60, 10]].map(([a, y, b], i) => xl(`M${a} ${y}H${b + 30}`, XC.P, 6) + xr((a + b + 30) / 2 - 9, y - 9, 18, 18, i === 3 ? XC.A : XC.P, 3)).join(''))
      + xg(95, 480, `<circle cx="-10" cy="-10" r="40" stroke="${XC.G}" stroke-width="10"/>` + xl('M20 20L56 56', XC.G, 14))) }),
    // 7 · El mapa del protocolo: ocho fases en camino y tres flechas de tiempo
    7: () => ({ tint: '#F6F1EA', road: 'dots', svg: svg(xbg('#F6F1EA')
      + xg(290, 165, [0, 1, 2, 3, 4, 5, 6, 7].map(i => xc(-75 + (i % 4) * 50, -40 + Math.floor(i / 4) * 80, 20, [XC.P, XC.P, XC.Y, XC.A, XC.A, XC.G, XC.G, XC.V][i]) + xt(-75 + (i % 4) * 50, -30 + Math.floor(i / 4) * 80, String(i + 1), '#fff', 26)).join(''))
      + xg(95, 480, [XC.V, XC.Y, XC.G].map((c, i) => xl(`M-60 ${-36 + i * 36}H50`, c, 9) + `<path d="M64 ${-36 + i * 36}L46 ${-48 + i * 36}V${-24 + i * 36}Z" fill="${c}"/>`).join(''))) }),
    // 8 · Fase 1: línea de vida con recuerdos marcados y carpeta de historia
    8: () => ({ tint: '#EEF6F1', road: 'ruler', svg: svg(xbg('#EEF6F1')
      + xg(290, 170, xl('M-96 30H96', XC.K, 7) + `<path d="M100 30L84 20V40Z" fill="${XC.K}"/>` + [[-70, XC.A, 70], [-20, XC.Y, 46], [30, XC.A, 90], [70, XC.V, 34]].map(([x, c, h]) => xl(`M${x} 30V${30 - h}`, c, 6) + xc(x, 30 - h, 13, c)).join(''))
      + xg(95, 480, xr(-54, -64, 108, 128, '#fff', 10) + `<rect x="-54" y="-64" width="108" height="128" rx="10" stroke="${XC.P}" stroke-width="7"/>` + xr(-20, -76, 40, 22, XC.P, 6) + xl('M-32 -24H32M-32 0H32M-32 24H14', XC.K, 6))) }),
    // 9 · Fase 2: lugar de calma (sol sobre colinas) y mariposa del abrazo
    9: () => ({ tint: '#FCF5E4', road: 'water', svg: svg(xbg('#FCF5E4')
      + xg(290, 165, xc(30, -40, 36, XC.Y) + `<path d="M-100 70Q-50 0 0 50Q50 10 100 70Z" fill="${XC.G}"/>` + xl('M-100 76H100', XC.P, 7))
      + xg(95, 480, `<path d="M0 -6Q-30 -70 -70 -50Q-88 -12 0 8Z" fill="${XC.V}"/><path d="M0 -6Q30 -70 70 -50Q88 -12 0 8Z" fill="${XC.V}"/><path d="M0 8Q-56 10 -46 46Q-22 70 0 18Z" fill="${XC.A}"/><path d="M0 8Q56 10 46 46Q22 70 0 18Z" fill="${XC.A}"/>` + xl('M0 -24V40', XC.K, 7))) }),
    // 10 · Fase 3: termómetro del SUD (0–10) y escala de validez (1–7)
    10: () => ({ tint: '#FBEFEA', road: 'ecg', svg: svg(xbg('#FBEFEA')
      + xg(290, 160, xr(-16, -90, 32, 150, '#fff', 16) + `<rect x="-16" y="-90" width="32" height="150" rx="16" stroke="${XC.K}" stroke-width="6"/>` + xc(0, 76, 30, XC.A) + xr(-7, -40, 14, 110, XC.A, 4) + [-70, -40, -10, 20].map(y => xl(`M26 ${y}H44`, XC.K, 5)).join('') + xt(-58, -60, '10', XC.K, 30) + xt(-50, 50, '0', XC.K, 30))
      + xg(95, 480, [1, 2, 3, 4, 5, 6, 7].map(i => xr(-80 + (i - 1) * 23, 40 - i * 12, 17, i * 12, i > 5 ? XC.G : XC.P, 3)).join('') + xl('M-84 44H82', XC.K, 5))) }),
    // 11 · Fase 4: ojo con flechas de vaivén y curva descendente de perturbación
    11: () => ({ tint: '#EDF0F8', road: 'wave', svg: svg(xbg('#EDF0F8')
      + xg(290, 160, `<path d="M-80 0Q0 -58 80 0Q0 58 -80 0Z" fill="#fff" stroke="${XC.P}" stroke-width="8"/>` + xc(-26, 0, 22, XC.P) + xc(-26, 0, 9, XC.K) + xl('M-60 -74H60', XC.A, 7) + `<path d="M-74 -74L-58 -84V-64Z" fill="${XC.A}"/><path d="M74 -74L58 -84V-64Z" fill="${XC.A}"/>`)
      + xg(95, 480, xl('M-70 50H74M-70 50V-60', XC.K, 6) + xl('M-62 -50Q-40 -46 -30 -20T0 10T40 36T70 44', XC.G, 9))) }),
    // 12 · Fases 5 a 7: barras que suben hasta 7 y silueta con líneas de exploración
    12: () => ({ tint: '#F1F6EC', road: 'beam', svg: svg(xbg('#F1F6EC')
      + xg(290, 170, [0, 1, 2, 3].map(i => xr(-80 + i * 44, 50 - (i + 1) * 32, 32, (i + 1) * 32, i === 3 ? XC.G : XC.Y, 5)).join('') + xl('M-90 52H90', XC.K, 6) + star(72, -110, 18, XC.G, 1))
      + pers(95, 500, 1.7, XC.P, .5) + xg(95, 470, xl('M-56 -60H56M-56 -30H56M-56 0H56', XC.A, 4))) }),
    // 13 · Fase 8: calendario con marca de revisión y camino hacia una bandera futura
    13: () => ({ tint: '#F4EFF6', road: 'trail', svg: svg(xbg('#F4EFF6')
      + xg(290, 165, xr(-74, -66, 148, 140, '#fff', 10) + `<rect x="-74" y="-66" width="148" height="140" rx="10" stroke="${XC.K}" stroke-width="7"/>` + xr(-74, -66, 148, 30, XC.V, 8) + xl('M-30 10L-6 34L40 -14', XC.G, 12))
      + xg(95, 480, xl('M-80 60Q-30 40 -10 10T40 -40', XC.Y, 10) + xl('M44 -40V-90', XC.K, 6) + `<path d="M46 -90H86L74 -76L86 -62H46Z" fill="${XC.A}"/>`)) }),
    // 14 · Regulación y estabilización: balanza entre calma y activación, y ancla
    14: () => ({ tint: '#EAF3F6', road: 'water', svg: svg(xbg('#EAF3F6')
      + xg(276, 160, `<path d="M0 10L30 70H-30Z" fill="${XC.K}"/>` + xl('M-86 10H86M0 10V-40', XC.K, 8) + `<path d="M-86 10L-60 50H-112Z" fill="${XC.G}"/><path d="M86 10L112 50H60Z" fill="${XC.A}"/>` + xc(0, -48, 10, XC.K))
      + xg(95, 480, `<circle cx="0" cy="-56" r="14" stroke="${XC.P}" stroke-width="8"/>` + xl('M0 -42V56M-30 -16H30M-56 20Q-50 56 0 56Q50 56 56 20', XC.P, 9))) }),
    // 15 · Cuerpo y disociación: persona entre niebla y pies sobre el suelo
    15: () => ({ tint: '#EFEFF7', road: 'night', svg: svg(xbg('#EFEFF7')
      + pers(290, 190, 2, XC.V, .45) + xg(290, 165, `<path d="M-100 -20A24 24 0 0 1 -80 -60A34 34 0 0 1 -20 -62A26 26 0 0 1 0 -20Z" fill="#fff"/><path d="M10 40A22 22 0 0 1 28 4A32 32 0 0 1 84 2A24 24 0 0 1 100 40Z" fill="#fff"/>`)
      + xg(95, 480, `<ellipse cx="-24" cy="0" rx="18" ry="34" fill="${XC.G}"/><ellipse cx="24" cy="-10" rx="18" ry="34" fill="${XC.G}"/>` + xl('M-80 50H80', XC.K, 8))) }),
    // 16 · EMDR hoy: semáforo de la evidencia y balanza de la ética
    16: () => ({ tint: '#F7F1E8', road: 'grid', svg: svg(xbg('#F7F1E8')
      + xg(290, 160, xr(-38, -96, 76, 176, XC.K, 16) + xc(0, -58, 22, XC.G) + xc(0, -8, 22, XC.Y) + xc(0, 42, 22, XC.A) + xl('M0 80V110', XC.K, 10))
      + xg(95, 480, xl('M0 -60V56M-70 -40H70M-40 56H40', XC.P, 8) + `<path d="M-70 -40L-92 10H-48Z" fill="${XC.Y}"/><path d="M70 -40L48 10H92Z" fill="${XC.Y}"/>` + xc(0, -64, 9, XC.P))) }),
  };
  // EMDR en casos complejos
  const EA = {
    // 1 · De dónde viene la complejidad: tres círculos y escalera de la evidencia
    1: () => ({ tint: '#F3EFF6', road: 'dots', svg: svg(xbg('#F3EFF6')
      + xg(288, 165, xc(-34, -34, 56, XC.A) + `<circle cx="34" cy="-34" r="56" fill="${XC.V}" opacity=".75"/><circle cx="0" cy="26" r="56" fill="${XC.P}" opacity=".75"/>`)
      + xg(95, 480, [0, 1, 2, 3].map(i => xr(-76 + i * 38, 50 - (i + 1) * 26, 36, (i + 1) * 26, [XC.K, XC.Y, XC.G, XC.P][i], 3)).join(''))) }),
    // 2 · El mapa del caso: plano plegado con ruta y tarjetas en orden
    2: () => ({ tint: '#EEF5F0', road: 'trail', svg: svg(xbg('#EEF5F0')
      + xg(288, 165, `<path d="M-96 -60L-32 -84L32 -60L96 -84V60L32 84L-32 60L-96 84Z" fill="#fff" stroke="${XC.P}" stroke-width="7"/>` + xl('M-32 -84V60M32 -60V84', XC.P, 4) + xl('M-70 40Q-40 -20 -6 10T64 -30', XC.A, 8) + xc(-70, 40, 10, XC.G) + xl('M54 -40L74 -20M74 -40L54 -20', XC.A, 7))
      + xg(95, 480, [XC.A, XC.Y, XC.G].map((c, i) => xr(-60, -64 + i * 44, 120, 34, c, 8) + xt(-40, -38 + i * 44, String(i + 1), '#fff', 26)).join(''))) }),
    // 3 · TEPT complejo: tres piezas más tres y balanza de comparaciones
    3: () => ({ tint: '#FBF0EA', road: 'chain', svg: svg(xbg('#FBF0EA')
      + xg(288, 165, [0, 1, 2].map(i => xr(-88 + i * 60, -70, 54, 54, XC.P, 10) + xr(-88 + i * 60, 10, 54, 54, XC.A, 10)).join('') + xt(0, 8, '+', XC.K, 40))
      + xg(95, 480, xl('M0 -60V56M-70 -40H70M-40 56H40', XC.G, 8) + `<path d="M-70 -40L-92 10H-48Z" fill="${XC.Y}"/><path d="M70 -40L48 10H92Z" fill="${XC.Y}"/>`)) }),
    // 4 · Disociación: silueta en piezas separadas y ancla al presente
    4: () => ({ tint: '#EEEFF8', road: 'night', svg: svg(xbg('#EEEFF8')
      + xg(288, 165, `<path d="M-8 -30A34 34 0 1 1 -8 -96Z" fill="${XC.V}"/><path d="M14 -96A34 34 0 1 1 14 -30Z" fill="${XC.P}"/><path d="M-64 80V30Q-60 -14 -8 -14V80Z" fill="${XC.P}"/><path d="M14 80V-14Q66 -14 70 30V80Z" fill="${XC.V}"/>`)
      + xg(95, 480, `<circle cx="0" cy="-56" r="14" stroke="${XC.G}" stroke-width="8"/>` + xl('M0 -42V56M-30 -16H30M-56 20Q-50 56 0 56Q50 56 56 20', XC.G, 9))) }),
    // 5 · Procesar sin desbordar: presa que regula el agua y mando de dosis
    5: () => ({ tint: '#E9F3F7', road: 'water', svg: svg(xbg('#E9F3F7')
      + xg(288, 165, xr(-90, -30, 80, 100, XC.P, 4) + xr(-10, -80, 26, 150, XC.K, 4) + xr(16, 44, 80, 26, XC.P, 4) + xl('M16 24Q46 24 54 40', XC.P, 10) + xl('M-84 -46Q-70 -60 -56 -46T-28 -46', XC.G, 7))
      + xg(95, 480, `<circle cx="0" cy="0" r="46" fill="#fff" stroke="${XC.A}" stroke-width="9"/>` + xl('M0 0L-22 -26', XC.K, 9) + xl('M-68 14H-60M-48 -48L-42 -42M0 -68V-60M48 -48L42 -42M68 14H60', XC.Y, 7))) }),
    // 6 · Creencias que pesan: persona con una losa y espejo
    6: () => ({ tint: '#F8F3E6', road: 'rope', svg: svg(xbg('#F8F3E6')
      + xg(288, 165, `<circle cx="0" cy="10" r="24" fill="${XC.P}"/><path d="M-40 96V70A40 34 0 0 1 40 70V96Z" fill="${XC.P}"/><path d="M-84 -92H70L88 -26H-72Z" fill="${XC.K}"/>` + xt(4, -46, '«yo soy…»', '#fff', 27))
      + xg(95, 480, `<ellipse cx="0" cy="-14" rx="38" ry="50" fill="#fff" stroke="${XC.V}" stroke-width="9"/>` + xl('M0 38V74M-26 74H26', XC.V, 9) + xl('M-16 -30L6 -48M-14 -4L18 -32', XC.Y, 6))) }),
    // 7 · Las primeras semanas: calendario con los primeros días y manta de apoyo
    7: () => ({ tint: '#F1F6EC', road: 'crumbs', svg: svg(xbg('#F1F6EC')
      + xg(288, 165, xr(-84, -76, 168, 152, '#fff', 10) + `<rect x="-84" y="-76" width="168" height="152" rx="10" stroke="${XC.K}" stroke-width="7"/>` + xr(-84, -76, 168, 32, XC.A, 8) + Array.from({ length: 12 }, (_, i) => xr(-66 + (i % 4) * 36, -28 + Math.floor(i / 4) * 32, 24, 22, i < 3 ? XC.A : i < 7 ? XC.Y : XC.G, 4)).join(''))
      + xg(95, 480, `<path d="M-60 10Q-60 -34 -34 -34Q-14 -34 0 -14Q14 -34 34 -34Q60 -34 60 10Q50 44 0 66Q-50 44 -60 10Z" fill="${XC.G}"/>` + xl('M-26 14H26M0 -12V40', '#fff', 11))) }),
    // 8 · El hospital: cama, monitor y edificio
    8: () => ({ tint: '#EAF2F8', road: 'ecg', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xr(-90, -84, 180, 110, XC.K, 10) + xl('M-78 -28H-40L-26 -64L-6 8L10 -40L20 -28H78', XC.G, 7) + xr(-12, 26, 24, 34, XC.K, 3) + xl('M-44 64H44', XC.K, 9))
      + xg(95, 480, xr(-74, 0, 150, 24, XC.P, 6) + xr(-66, -22, 40, 22, XC.Y, 8) + xl('M-76 -50V56M76 0V56', XC.K, 8) + xl('M52 -86V-20M38 -86H66', XC.A, 6))) }),
    // 9 · EMDR en grupo: corro de personas con dibujo propio
    9: () => ({ tint: '#FAF2E6', road: 'talk', svg: svg(xbg('#FAF2E6')
      + xg(288, 165, [[-66, -30], [0, -62], [66, -30], [-40, 46], [40, 46]].map(([x, y], i) => xc(x, y - 18, 15, [XC.P, XC.A, XC.G, XC.V, XC.Y][i]) + `<path d="M${x - 24} ${y + 30}V${y + 20}A24 22 0 0 1 ${x + 24} ${y + 20}V${y + 30}Z" fill="${[XC.P, XC.A, XC.G, XC.V, XC.Y][i]}"/>`).join(''))
      + xg(95, 480, xr(-56, -56, 112, 104, '#fff', 6) + `<rect x="-56" y="-56" width="112" height="104" rx="6" stroke="${XC.P}" stroke-width="6"/>` + xl('M0 -56V48M-56 -4H56', XC.P, 4) + xl('M-42 -20L-30 -40L-18 -20M14 -32Q28 -48 42 -32M-42 30Q-28 10 -14 30M16 32L42 12', XC.A, 6))) }),
    // 10 · Cuando la pérdida se atasca: silla vacía y oscilación entre dos polos
    10: () => ({ tint: '#F1EFF4', road: 'rope', svg: svg(xbg('#F1EFF4')
      + xg(288, 165, xl('M-40 -84V80M-40 4H46M46 4V80M-40 -84H-34', XC.P, 11) + xl('M-40 -60H-22V4', XC.P, 7) + `<path d="M16 -6C0 -18 2 -34 14 -32C20 -44 34 -32 28 -20Z" fill="${XC.A}"/>` + xl('M-76 82H84', XC.K, 6))
      + xg(95, 480, xc(-56, 0, 22, XC.V) + xc(56, 0, 22, XC.G) + xl('M-40 -34Q0 -66 40 -34M40 34Q0 66 -40 34', XC.Y, 8) + `<path d="M48 -26L28 -34L46 -48Z" fill="${XC.Y}"/><path d="M-48 26L-28 34L-46 48Z" fill="${XC.Y}"/>`)) }),
    // 11 · Trauma entre generaciones: genograma y dos siluetas
    11: () => ({ tint: '#EDF5EF', road: 'dna', svg: svg(xbg('#EDF5EF')
      + xg(288, 165, xr(-78, -92, 40, 40, XC.P, 3) + xc(58, -72, 21, XC.A) + xl('M-38 -72H36M0 -72V-20M-44 -20H44M-44 -20V0M44 -20V0', XC.K, 6) + xr(-64, 0, 40, 40, XC.G, 3) + xc(44, 21, 21, XC.Y) + xl('M44 44V66', XC.K, 6) + `<path d="M44 62L62 80L44 98L26 80Z" fill="${XC.V}"/>`)
      + xg(95, 480, xc(-22, -40, 18, XC.P) + `<path d="M-54 50V14A32 32 0 0 1 10 14V50Z" fill="${XC.P}"/>` + xc(40, -2, 13, XC.A) + `<path d="M18 50V34A22 20 0 0 1 62 34V50Z" fill="${XC.A}"/>`)) }),
    // 12 · ¿Se crece después del trauma?: brote entre grietas e interrogación
    12: () => ({ tint: '#EFF6E9', road: 'crumbs', svg: svg(xbg('#EFF6E9')
      + xg(288, 165, xl('M-96 60H-30L-14 78L8 54L26 74L44 60H96', XC.K, 9) + xl('M4 54V-50', XC.G, 10) + `<path d="M4 -10Q-60 -10 -64 -58Q-10 -60 4 -10Z" fill="${XC.G}"/><path d="M4 -36Q14 -88 68 -84Q66 -36 4 -36Z" fill="${XC.G}"/>`)
      + xg(95, 480, `<circle cx="0" cy="0" r="52" fill="#fff" stroke="${XC.V}" stroke-width="8"/>` + xt(0, 24, '?', XC.V, 70))) }),
    // 13 · El vínculo primero: dos manos y casa con corazón
    13: () => ({ tint: '#FCF0EC', road: 'chain', svg: svg(xbg('#FCF0EC')
      + xg(288, 165, `<path d="M-84 -6L0 -84L84 -6V80H-84Z" fill="${XC.Y}"/>` + xl('M-98 4L0 -88L98 4', XC.A, 11) + `<path d="M0 60C-42 30 -54 8 -36 -10C-22 -24 -6 -18 0 -2C6 -18 22 -24 36 -10C54 8 42 30 0 60Z" fill="#fff"/>`)
      + xg(95, 480, `<circle cx="-28" cy="0" r="34" stroke="${XC.P}" stroke-width="13"/><circle cx="26" cy="14" r="24" stroke="${XC.G}" stroke-width="11"/>`)) }),
    // 14 · Adaptar a cada edad: regla de alturas y osito
    14: () => ({ tint: '#EBF4F7', road: 'ruler', svg: svg(xbg('#EBF4F7')
      + xg(288, 165, [[-70, 46, XC.A], [-24, 76, XC.Y], [24, 108, XC.G], [72, 144, XC.P]].map(([x, h, c]) => xc(x, 72 - h, 15, c) + xr(x - 16, 92 - h, 32, h - 14, c, 12)).join('') + xl('M-96 82H96', XC.K, 6))
      + xg(95, 480, xc(-28, -48, 15, XC.V) + xc(28, -48, 15, XC.V) + xc(0, -24, 36, XC.V) + `<ellipse cx="0" cy="40" rx="38" ry="34" fill="${XC.V}"/><ellipse cx="0" cy="-12" rx="16" ry="12" fill="#fff"/>` + xc(-13, -34, 4, XC.K) + xc(13, -34, 4, XC.K) + xc(0, -16, 4, XC.K))) }),
    // 15 · Trauma complejo en la infancia: paraguas protector y dibujo infantil
    15: () => ({ tint: '#F0F0F9', road: 'beam', svg: svg(xbg('#F0F0F9')
      + xg(288, 165, `<path d="M-94 -6A94 88 0 0 1 94 -6Q70 -26 47 -6Q24 -26 0 -6Q-24 -26 -47 -6Q-70 -26 -94 -6Z" fill="${XC.P}"/>` + xl('M0 -94V64Q0 84 -18 84T-36 66', XC.K, 8) + xc(42, 38, 13, XC.A) + `<path d="M22 88V74A20 20 0 0 1 62 74V88Z" fill="${XC.A}"/>`)
      + xg(95, 480, xl('M-60 46V0L-24 -34L12 0V46ZM-34 46V18H-14V46', XC.A, 6) + xl('M46 -10V24M30 4H62M46 24L32 46M46 24L60 46', XC.G, 6) + `<circle cx="46" cy="-24" r="13" stroke="${XC.G}" stroke-width="6"/>` + xc(-56, -52, 13, XC.Y))) }),
    // 16 · Innovar sin perder el rumbo: brújula y lista de comprobación
    16: () => ({ tint: '#F7F2E8', road: 'scan', svg: svg(xbg('#F7F2E8')
      + xg(288, 165, `<circle cx="0" cy="0" r="82" fill="#fff" stroke="${XC.K}" stroke-width="9"/><path d="M36 -52L14 14L-14 -14Z" fill="${XC.A}"/><path d="M-36 52L14 14L-14 -14Z" fill="${XC.P}"/>` + xl('M0 -74V-64M0 64V74M-74 0H-64M64 0H74', XC.K, 7))
      + xg(95, 480, xr(-52, -64, 104, 128, '#fff', 8) + `<rect x="-52" y="-64" width="104" height="128" rx="8" stroke="${XC.V}" stroke-width="7"/>` + [-32, 4, 40].map(y => xl(`M-36 ${y}L-28 ${y + 8}L-16 ${y - 8}`, XC.G, 6) + xl(`M0 ${y}H34`, XC.K, 6)).join(''))) }),
  };
  // Apego en la vida adulta
  const persona = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})">` + xc(0, -40, 19, c) + `<path d="M-34 44V20A34 34 0 0 1 34 20V44Z" fill="${c}"/></g>`;
  const corazon = (x, y, c, s, r) => `<path transform="translate(${x} ${y}) rotate(${r || 0}) scale(${s || 1})" d="M0 34C-34 10 -42 -8 -28 -22C-17 -33 -5 -28 0 -14C5 -28 17 -33 28 -22C42 -8 34 10 0 34Z" fill="${c}"/>`;
  const AA = {
    // 1 · Qué es el apego en la vida adulta: puerto con faro y dos personas unidas
    1: () => ({ tint: '#EAF2F7', road: 'rope', svg: svg(xbg('#EAF2F7')
      + xg(288, 165, `<path d="M-18 -66H18L30 70H-30Z" fill="${XC.A}"/>` + xr(-24, -30, 48, 18, '#fff', 1) + xr(-28, 18, 56, 18, '#fff', 1) + xr(-22, -92, 44, 28, XC.Y, 5) + xl('M38 -82L92 -100M38 -74L96 -66M-38 -82L-92 -100M-38 -74L-96 -66', XC.Y, 7) + xl('M-96 84Q-72 66 -48 84T0 84T48 84T96 84', XC.P, 9))
      + xg(95, 480, persona(-36, 6, XC.P) + persona(36, 6, XC.G) + corazon(0, -48, XC.A, .55))) }),
    // 2 · Dos dimensiones, no cuatro cajas: mapa de dos ejes y dos mandos
    2: () => ({ tint: '#F3F0F8', road: 'dots', svg: svg(xbg('#F3F0F8')
      + xg(288, 165, xl('M-90 0H90M0 -90V90', XC.K, 7) + [[-58, 50, XC.G], [-30, 28, XC.G], [-64, 18, XC.G], [-20, 58, XC.G], [-46, -52, XC.V], [-24, -26, XC.V], [38, 52, XC.Y], [62, 30, XC.Y], [26, 22, XC.Y], [50, -48, XC.A], [28, -66, XC.A], [10, -14, XC.P]].map(([x, y, c]) => xc(x, y, 9, c)).join(''))
      + xg(95, 480, xl('M-64 -24H64M-64 28H64', XC.K, 8) + xc(22, -24, 17, XC.A) + xc(-26, 28, 17, XC.V))) }),
    // 3 · Evaluar el apego adulto: entrevista grabada y cuestionario
    3: () => ({ tint: '#EFF5EE', road: 'pegs', svg: svg(xbg('#EFF5EE')
      + pers(238, 205, 1.4, XC.P, .5) + pers(342, 205, 1.4, XC.A, .5) + bubble(212, 88, 70, 48, XC.P, .45) + bubble(304, 74, 74, 62, XC.A, .45, 'r')
      + xg(95, 480, xr(-54, -66, 108, 132, '#fff', 8) + `<rect x="-54" y="-66" width="108" height="132" rx="8" stroke="${XC.V}" stroke-width="7"/>` + [-36, 0, 36].map((y, j) => [-32, -11, 11, 32].map((x, i) => xc(x, y, 7, i === [2, 0, 3][j] ? XC.A : '#C9D3DA')).join('')).join(''))) }),
    // 4 · ¿La infancia es el destino?: río con afluentes y brote
    4: () => ({ tint: '#E9F4F4', road: 'water', svg: svg(xbg('#E9F4F4')
      + xg(288, 165, xl('M-96 -70Q-50 -60 -30 -10T40 30T96 40', XC.P, 20) + xl('M10 -90Q16 -40 4 14', XC.G, 12) + xl('M-80 80Q-40 70 -6 18', XC.Y, 12) + xl('M76 -76Q64 -20 46 30', XC.A, 12))
      + xg(95, 480, xl('M0 56V-14', XC.G, 9) + `<path d="M0 10Q-50 10 -54 -34Q-8 -34 0 10Z" fill="${XC.G}"/><path d="M0 -8Q6 -54 52 -52Q50 -10 0 -8Z" fill="${XC.G}"/><path d="M-44 56Q0 30 44 56Z" fill="${XC.K}"/>`)) }),
    // 5 · Neurobiología del vínculo: cabeza con corazón y manos que calman
    5: () => ({ tint: '#FBEFEF', road: 'axon', svg: svg(xbg('#FBEFEF')
      + xg(288, 165, `<path d="M-40 90V48Q-78 30 -76 -20Q-72 -86 0 -90Q70 -88 74 -26L90 6L72 14V44Q70 62 46 60H34V90Z" fill="${XC.P}"/>` + corazon(-2, -22, XC.A, 1.05))
      + xg(95, 480, xl('M-70 0H-46L-34 -36L-14 34L0 0', XC.A, 8) + xl('M0 0Q18 -16 34 0T70 0', XC.G, 8))) }),
    // 6 · Pérdida, ruptura y dependencia: corazón partido y hoja que cae
    6: () => ({ tint: '#F2F0F4', road: 'crumbs', svg: svg(xbg('#F2F0F4')
      + xg(288, 165, `<path d="M-10 74C-78 26 -94 -14 -66 -44C-44 -66 -20 -56 -10 -28L-24 -4L-2 14L-18 38Z" fill="${XC.A}"/><path d="M14 74C82 26 98 -14 70 -44C48 -66 24 -56 14 -28L0 -4L22 14L6 38Z" fill="${XC.V}"/>`)
      + xg(95, 480, `<path d="M-40 34Q-52 -34 34 -46Q44 34 -40 34Z" fill="${XC.Y}"/>` + xl('M-54 48L18 -28M-24 16L-22 -14M-8 0L20 4', XC.K, 5) + xl('M-8 58Q22 40 50 58', XC.K, 5))) }),
    // 7 · Las emociones del vínculo: caras distintas y nube con lluvia
    7: () => ({ tint: '#FDF6E3', road: 'wave', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, [[-50, -46, XC.Y, 'M-14 8Q0 20 14 8'], [46, -46, XC.A, 'M-14 14H14'], [-50, 48, XC.P, 'M-14 16Q0 2 14 16'], [46, 48, XC.V, 'M-12 14Q-6 6 0 14T12 14']].map(([x, y, c, d]) => `<g transform="translate(${x} ${y})">` + xc(0, 0, 40, c) + xc(-14, -10, 5, '#fff') + xc(14, -10, 5, '#fff') + xl(d, '#fff', 6) + '</g>').join(''))
      + xg(95, 480, xc(-26, -20, 26, XC.P) + xc(12, -32, 32, XC.P) + xc(40, -12, 22, XC.P) + xr(-48, -20, 110, 28, XC.P, 14) + xl('M-26 26L-34 48M6 26L-2 48M38 26L30 48', XC.G, 7))) }),
    // 8 · El apego en la pareja: ciclo de dos personas y dos tazas
    8: () => ({ tint: '#FBEEE8', road: 'talk', svg: svg(xbg('#FBEEE8')
      + xg(288, 165, persona(-56, 6, XC.P, 1.05) + persona(56, 6, XC.A, 1.05) + xl('M-40 -74Q0 -104 40 -74M40 76Q0 104 -40 76', XC.G, 8) + `<path d="M50 -62L26 -68L44 -88Z" fill="${XC.G}"/><path d="M-50 64L-26 70L-44 90Z" fill="${XC.G}"/>`)
      + xg(95, 480, `<path d="M-66 -10H-14V22Q-14 44 -40 44T-66 22Z" fill="${XC.V}"/><path d="M10 -10H62V22Q62 44 36 44T10 22Z" fill="${XC.Y}"/>` + xl('M-14 0Q4 4 -14 22M62 0Q80 4 62 22', XC.K, 6) + xl('M-40 -24Q-48 -36 -40 -48M36 -24Q28 -36 36 -48', XC.K, 5))) }),
    // 9 · Vínculos dañinos I: señales de aviso y lupa
    9: () => ({ tint: '#FAF1E4', road: 'bars', svg: svg(xbg('#FAF1E4')
      + xg(288, 165, `<path d="M0 -88L92 70H-92Z" fill="${XC.Y}" stroke="${XC.K}" stroke-width="9"/>` + xl('M0 -34V22', XC.K, 14) + xc(0, 48, 9, XC.K))
      + xg(95, 480, `<circle cx="-10" cy="-10" r="38" fill="#fff" stroke="${XC.P}" stroke-width="10"/>` + xl('M18 20L52 56', XC.P, 14) + xl('M-26 -4L-14 8L8 -20', XC.A, 8))) }),
    // 10 · Vínculos dañinos II: puerta con obstáculos y cadena
    10: () => ({ tint: '#EEF0F6', road: 'chain', svg: svg(xbg('#EEF0F6')
      + xg(288, 165, xr(-46, -92, 92, 170, XC.P, 4) + xr(-30, -76, 60, 60, '#fff', 4) + xc(28, 6, 7, XC.Y) + xr(-92, 48, 48, 32, XC.A, 3) + xr(-20, 48, 48, 32, XC.K, 3) + xr(46, 48, 48, 32, XC.A, 3) + xr(-60, 18, 40, 28, XC.V, 3))
      + xg(95, 480, `<rect x="-70" y="-18" width="62" height="36" rx="18" stroke="${XC.K}" stroke-width="10"/><rect x="10" y="-18" width="62" height="36" rx="18" stroke="${XC.K}" stroke-width="10"/>` + xl('M-12 -28L-4 -44M2 -26V-46M14 -28L22 -42', XC.Y, 6))) }),
    // 11 · Vínculos dañinos III: escalera con luz y teléfono de ayuda
    11: () => ({ tint: '#EDF6EF', road: 'beam', svg: svg(xbg('#EDF6EF')
      + xg(288, 165, [XC.A, XC.Y, XC.G, XC.P, XC.V].map((c, i) => xr(-92 + i * 36, 78 - (i + 1) * 26, 34, (i + 1) * 26, c, 3)).join('') + xc(66, -84, 17, XC.Y) + xl('M66 -114V-108M96 -84H90M36 -84H42M88 -106L84 -102M44 -106L48 -102', XC.Y, 6))
      + xg(95, 480, `<path d="M-44 -46Q-30 -60 -18 -44L-8 -26Q-4 -16 -16 -8Q-6 18 18 30Q28 18 38 24L56 36Q68 48 54 58Q30 74 -8 44Q-58 2 -44 -46Z" fill="${XC.V}"/>` + xl('M14 -42Q42 -36 46 -6M12 -20Q24 -18 26 -4', XC.G, 7))) }),
    // 12 · Apego, trauma y TEPT: flechas en los dos sentidos y calendario
    12: () => ({ tint: '#F0F3F7', road: 'ecg', svg: svg(xbg('#F0F3F7')
      + xg(288, 165, xc(-60, 0, 32, XC.G) + xc(60, 0, 32, XC.A) + xl('M-44 -44Q0 -86 40 -50', XC.K, 6) + `<path d="M52 -38L28 -44L46 -64Z" fill="${XC.K}"/>` + xl('M44 44Q0 86 -36 52', XC.K, 13) + `<path d="M-54 36L-24 42L-48 70Z" fill="${XC.K}"/>`)
      + xg(95, 480, xl('M-66 0H-40L-26 -40L-4 40L12 -16L20 0H66', XC.A, 8))) }),
    // 13 · Disociación, defensas y sistema nervioso: escudo y capas
    13: () => ({ tint: '#EFEDF7', road: 'nerve', svg: svg(xbg('#EFEDF7')
      + xg(288, 165, `<path d="M0 -92Q42 -64 82 -64Q86 44 0 92Q-86 44 -82 -64Q-42 -64 0 -92Z" fill="${XC.V}"/>` + persona(0, 14, '#fff', .95))
      + xg(95, 480, xc(-24, 6, 34, XC.P) + `<circle cx="8" cy="0" r="34" fill="${XC.G}" opacity=".7"/><circle cx="36" cy="-8" r="34" stroke="${XC.K}" stroke-width="5" stroke-dasharray="10 10"/>`)) }),
    // 14 · PARCUVE y los modelos integradores: puzle y lista de preguntas
    14: () => ({ tint: '#F6F3E9', road: 'spread', svg: svg(xbg('#F6F3E9')
      + xg(288, 165, xr(-82, -82, 78, 78, XC.P, 6) + xr(4, -82, 78, 78, XC.Y, 6) + xr(-82, 4, 78, 78, XC.G, 6) + `<g transform="translate(16 18) rotate(12)">${xr(0, 0, 78, 78, XC.A, 6)}</g>` + xc(0, -43, 14, XC.P) + xc(-43, 0, 14, XC.G))
      + xg(95, 480, `<circle cx="0" cy="0" r="52" fill="#fff" stroke="${XC.V}" stroke-width="8"/>` + xt(0, 23, '¿?', XC.V, 58))) }),
    // 15 · Técnicas expresivas, de partes y con defensas: dos sillas y lápices
    15: () => ({ tint: '#FCF1E9', road: 'ink', svg: svg(xbg('#FCF1E9')
      + xg(288, 165, xl('M-84 -70V76M-84 6H-26V76', XC.P, 12) + xl('M84 -70V76M84 6H26V76', XC.A, 12) + xl('M-8 -30H8M-14 -46H14', XC.G, 7))
      + xg(95, 480, [[-34, -14, XC.A], [0, 0, XC.G], [34, 14, XC.V]].map(([x, a, c]) => `<g transform="translate(${x} 0) rotate(${a})">` + xr(-11, -34, 22, 84, c, 3) + `<path d="M-11 -34L0 -62L11 -34Z" fill="${XC.Y}"/></g>`).join(''))) }),
    // 16 · Terapia con mirada de apego: dos butacas a distancia ajustable y brújula
    16: () => ({ tint: '#EBF5F1', road: 'trail', svg: svg(xbg('#EBF5F1')
      + xg(288, 165, `<path d="M-94 -40Q-94 -62 -74 -62T-54 -40V10H-24V56H-94Z" fill="${XC.P}"/><path d="M94 -40Q94 -62 74 -62T54 -40V10H24V56H94Z" fill="${XC.G}"/>` + xl('M-84 58V76M-34 58V76M84 58V76M34 58V76', XC.K, 8) + xl('M-30 -30H30M-18 -42L-32 -30L-18 -18M18 -42L32 -30L18 -18', XC.A, 7))
      + xg(95, 480, `<circle cx="0" cy="0" r="52" fill="#fff" stroke="${XC.K}" stroke-width="8"/><path d="M24 -34L9 9L-9 -9Z" fill="${XC.A}"/><path d="M-24 34L9 9L-9 -9Z" fill="${XC.P}"/>`)) }),
  };
  // ---------- Afrontamiento de la Enfermedad Crónica, Severa y Mortal ----------
  const AF = {
    // 1 · El cuerpo bajo presión: balanza cargada y latido
    1: () => ({ tint: '#FBEFEA', road: 'ecg', svg: svg(xbg('#FBEFEA')
      + xg(288, 165, xl('M0 -70V74M-46 78H46', XC.K, 9) + xl('M-80 -34L80 -62', XC.K, 9) + `<path d="M-110 14H-50Q-54 40 -80 40T-110 14Z" fill="${XC.A}"/><path d="M50 -14H110Q106 12 80 12T50 -14Z" fill="${XC.G}"/>` + xl('M-80 -34L-106 12M-80 -34L-54 12M80 -62L54 -16M80 -62L106 -16', XC.K, 4) + xr(-98, -14, 36, 26, XC.A, 4))
      + xg(95, 480, xl('M-66 0H-36L-22 -34L-2 36L14 -14L22 0H66', XC.P, 8))) }),
    // 2 · Hacer frente: persona ante la montaña y dos caminos
    2: () => ({ tint: '#EDF3F8', road: 'trail', svg: svg(xbg('#EDF3F8')
      + xg(288, 165, `<path d="M-96 80L-20 -70L22 -4L46 -36L100 80Z" fill="${XC.P}"/><path d="M-20 -70L-42 -26L-22 -38L-6 -22L2 -34Z" fill="#fff"/>` + xl('M-10 80Q-46 46 -8 22T-16 -22', XC.Y, 7))
      + xg(95, 480, xl('M0 58V-50', XC.K, 9) + `<path d="M0 -48H44L60 -34L44 -20H0Z" fill="${XC.A}"/><path d="M0 -10H-44L-60 4L-44 18H0Z" fill="${XC.G}"/>`)) }),
    // 3 · Lo que se siente al enfermar: corazón con lluvia y sol
    3: () => ({ tint: '#FDF6E3', road: 'wave', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, corazon(0, 10, XC.A, 1.9) + xc(62, -66, 24, XC.Y) + xl('M62 -106V-100M102 -66H96M90 -94L86 -90', XC.Y, 6) + xl('M-70 -86L-78 -66M-44 -94L-52 -74M-92 -56L-100 -36', XC.P, 7))
      + xg(95, 480, xc(-26, 0, 34, XC.V) + xl('M-42 14Q-26 2 -10 14', '#fff', 6) + xc(-38, -8, 4, '#fff') + xc(-14, -8, 4, '#fff') + xc(40, 0, 34, XC.G) + xl('M24 10Q40 22 56 10', '#fff', 6) + xc(28, -8, 4, '#fff') + xc(52, -8, 4, '#fff'))) }),
    // 4 · Cuando la medicina deja huella: monitor y huella
    4: () => ({ tint: '#EEF0F6', road: 'nerve', svg: svg(xbg('#EEF0F6')
      + xg(288, 165, xr(-88, -74, 176, 116, XC.K, 12) + xr(-76, -62, 152, 92, '#fff', 6) + xl('M-68 -14H-34L-22 -44L-2 18L14 -26L24 -14H68', XC.A, 7) + xl('M0 44V72M-40 76H40', XC.K, 10))
      + xg(95, 480, xl('M-34 34Q-44 -44 0 -44T34 34M-16 44Q-24 -22 0 -22T16 44M0 2V48', XC.V, 8))) }),
    // 5 · Cronicidad y corazón: corazón y calendario
    5: () => ({ tint: '#FBEDEC', road: 'ecg', svg: svg(xbg('#FBEDEC')
      + xg(288, 165, corazon(0, 4, XC.A, 2.5) + xl('M-62 6H-26L-12 -24L10 32L24 6H62', '#fff', 8))
      + xg(95, 480, xr(-50, -44, 100, 96, '#fff', 8) + `<rect x="-50" y="-44" width="100" height="96" rx="8" stroke="${XC.P}" stroke-width="7"/>` + xr(-50, -44, 100, 26, XC.P, 6) + [-26, 0, 26].map(x => xc(x, 6, 7, XC.G) + xc(x, 32, 7, XC.Y)).join(''))) }),
    // 6 · Vivir con cáncer: lazo y planta que rebrota
    6: () => ({ tint: '#F3F0F8', road: 'rope', svg: svg(xbg('#F3F0F8')
      + xg(288, 165, xl('M-44 84L26 -34Q44 -80 0 -84Q-44 -80 -26 -34L44 84', XC.V, 24))
      + xg(95, 480, xl('M0 56V-20', XC.G, 9) + `<path d="M0 18Q-48 16 -54 -26Q-8 -26 0 18Z" fill="${XC.G}"/><path d="M0 -6Q4 -50 50 -50Q50 -10 0 -6Z" fill="${XC.G}"/><path d="M-44 58Q0 30 44 58Z" fill="${XC.K}"/>`)) }),
    // 7 · Otras enfermedades largas: gota, neurona y pastillero
    7: () => ({ tint: '#EAF4F4', road: 'axon', svg: svg(xbg('#EAF4F4')
      + xg(288, 165, `<path d="M-46 -86C-84 -30 -92 -8 -92 14A46 46 0 0 0 0 14C0 -8 -8 -30 -46 -86Z" fill="${XC.A}"/>` + xl('M56 -6L88 -44M56 -6L96 6M56 -6L30 -48M56 -6V74M56 40L82 62M56 40L30 66', XC.V, 8) + xc(56, -6, 18, XC.V))
      + xg(95, 480, xr(-64, -26, 128, 52, XC.P, 10) + [-42, -14, 14, 42].map((x, i) => xr(x - 10, -14, 20, 28, i === 1 ? XC.Y : '#fff', 4)).join(''))) }),
    // 8 · El recorrido de quien enferma: camino con señales
    8: () => ({ tint: '#F6F3E9', road: 'crumbs', svg: svg(xbg('#F6F3E9')
      + xg(288, 165, xl('M-84 84Q-90 30 -20 30T40 -20T-10 -76', XC.K, 9) + xc(-84, 84, 13, XC.G) + xc(-20, 30, 13, XC.Y) + xc(40, -20, 13, XC.A) + xl('M-10 -76V-116', XC.K, 7) + `<path d="M-8 -118L30 -103L-8 -88Z" fill="${XC.P}"/>`)
      + xg(95, 480, `<circle cx="-10" cy="-10" r="36" fill="#fff" stroke="${XC.P}" stroke-width="10"/>` + xl('M16 18L50 54', XC.P, 14) + xt(-10, 6, '?', XC.A, 46))) }),
    // 9 · Entender y aliviar el dolor: rayo, alarma y manos que calman
    9: () => ({ tint: '#FCF1E9', road: 'nerve', svg: svg(xbg('#FCF1E9')
      + xg(288, 165, `<path d="M16 -96L-54 12H-8L-24 92L56 -22H8Z" fill="${XC.A}"/>` + xl('M-80 -52Q-98 -8 -80 38M84 -42Q102 0 84 46', XC.Y, 8))
      + xg(95, 480, `<path d="M-40 24V-8A40 40 0 0 1 40 -8V24L54 40H-54Z" fill="${XC.Y}"/>` + xc(0, 50, 10, XC.K) + xc(0, -52, 7, XC.K))) }),
    // 10 · Perder a alguien: silla vacía y vela
    10: () => ({ tint: '#F0F1F4', road: 'trail', svg: svg(xbg('#F0F1F4')
      + xg(288, 165, xl('M-80 -84V84M-80 10H12V84', XC.P, 13) + xl('M-80 -60H-52M-80 -30H-52', XC.P, 7) + `<path d="M62 -76Q92 -40 62 -24Q34 -40 62 -76Z" fill="${XC.Y}"/>` + xr(48, -18, 28, 100, XC.V, 4))
      + xg(95, 480, `<path d="M-40 34Q-52 -34 34 -46Q44 34 -40 34Z" fill="${XC.G}"/>` + xl('M-54 48L18 -28M-24 16L-22 -14M-8 0L20 4', XC.K, 5))) }),
    // 11 · Estar ingresado: cama y ventana
    11: () => ({ tint: '#E9F2F7', road: 'grid', svg: svg(xbg('#E9F2F7')
      + xg(288, 165, xr(-66, -96, 78, 74, '#fff', 4) + `<rect x="-66" y="-96" width="78" height="74" rx="4" stroke="${XC.K}" stroke-width="7"/>` + xc(-28, -60, 15, XC.Y) + xl('M-94 -2V84M94 34V84M-94 58H94', XC.K, 9) + xr(-88, 24, 178, 30, XC.P, 8) + xr(-84, 4, 44, 22, '#fff', 8))
      + xg(95, 480, `<path d="M-17 -52H17V-17H52V17H17V52H-17V17H-52V-17H-17Z" fill="${XC.G}"/>`)) }),
    // 12 · Vivir bien con limitaciones: silla de ruedas y rampa
    12: () => ({ tint: '#EDF6EF', road: 'ruler', svg: svg(xbg('#EDF6EF')
      + xg(288, 165, xc(-14, -74, 17, XC.P) + xl('M-14 -48V8H36L56 50', XC.P, 13) + xl('M-14 -26H24', XC.P, 9) + `<circle cx="-12" cy="34" r="42" stroke="${XC.K}" stroke-width="9"/>` + xc(60, 62, 11, XC.K))
      + xg(95, 480, `<path d="M-66 40L58 -22V40Z" fill="${XC.G}"/>` + xl('M-60 6L52 -50M-60 6V36M52 -50V-20', XC.K, 6))) }),
    // 13 · Vínculos y cuidados: dos personas y taza compartida
    13: () => ({ tint: '#FBEEE8', road: 'talk', svg: svg(xbg('#FBEEE8')
      + xg(288, 165, persona(-50, 8, XC.G, 1.1) + persona(50, 8, XC.P, 1.1) + corazon(0, -76, XC.A, .7))
      + xg(95, 480, `<path d="M-46 -16H26V22Q26 48 -10 48T-46 22Z" fill="${XC.V}"/>` + xl('M28 -4Q56 0 28 26', XC.V, 8) + xl('M-24 -30Q-34 -44 -24 -58M4 -30Q-6 -44 4 -58', XC.K, 5))) }),
    // 14 · Herramientas para vivir mejor: caja de herramientas y zapatilla
    14: () => ({ tint: '#F1F5EA', road: 'pegs', svg: svg(xbg('#F1F5EA')
      + xg(288, 165, xr(-90, -14, 180, 90, XC.P, 10) + xl('M-32 -18V-44H32V-18', XC.K, 11) + xr(-90, 14, 180, 12, XC.K, 0) + xr(-14, 6, 28, 30, XC.Y, 5) + xl('M-70 -30V-74M66 -30V-70', XC.G, 9) + xc(-70, -80, 13, XC.A) + xc(66, -76, 13, XC.V))
      + xg(95, 480, `<path d="M-58 -30H-18Q-8 0 36 6Q58 10 58 32H-58Z" fill="${XC.A}"/>` + xr(-60, 32, 120, 12, XC.K, 5) + xl('M-12 -12L-24 -2M2 0L-10 10', '#fff', 5))) }),
    // 15 · El final de la vida: puesta de sol y manos juntas
    15: () => ({ tint: '#FCF3E4', road: 'water', svg: svg(xbg('#FCF3E4')
      + xg(288, 165, `<path d="M-58 20A58 58 0 0 1 58 20Z" fill="${XC.Y}"/>` + xl('M0 -62V-84M-62 -34L-78 -48M62 -34L78 -48', XC.Y, 8) + xl('M-96 28H96', XC.A, 9) + xl('M-70 50H70M-44 72H44', XC.P, 8))
      + xg(95, 480, `<path d="M-62 20Q-40 -20 -6 -4L10 4Q18 14 4 18L-18 16" stroke="${XC.G}" stroke-width="13"/><path d="M62 34Q40 48 8 36L-18 30" stroke="${XC.V}" stroke-width="13"/>`)) }),
    // 16 · El terapeuta ante la enfermedad: dos butacas y brújula
    16: () => ({ tint: '#EBF5F1', road: 'beam', svg: svg(xbg('#EBF5F1')
      + xg(288, 165, `<path d="M-94 -40Q-94 -62 -74 -62T-54 -40V10H-20V56H-94Z" fill="${XC.V}"/><path d="M94 -40Q94 -62 74 -62T54 -40V10H20V56H94Z" fill="${XC.P}"/>` + xl('M-84 58V76M-30 58V76M84 58V76M30 58V76', XC.K, 8) + corazon(0, -44, XC.A, .7))
      + xg(95, 480, `<circle cx="0" cy="0" r="52" fill="#fff" stroke="${XC.K}" stroke-width="8"/><path d="M24 -34L9 9L-9 -9Z" fill="${XC.A}"/><path d="M-24 34L9 9L-9 -9Z" fill="${XC.G}"/>`)) }),
  };
  // ---------- escenarios de Ansiedad, Estrés y Salud ----------
  const AE = {
    // 1 · Qué es estar estresado: puente cargado y muelle
    1: () => ({ tint: '#EDF3F8', road: 'spine', svg: svg(xbg('#EDF3F8')
      + xg(288, 165, xl('M-100 40Q0 -10 100 40', XC.P, 12) + xl('M-100 40V82M100 40V82M-50 24V82M50 24V82', XC.P, 7) + xr(-46, -42, 40, 40, XC.A, 5) + xr(4, -42, 40, 40, XC.Y, 5) + xr(-22, -86, 40, 40, XC.V, 5))
      + xg(95, 480, xl('M-30 52H30M-30 -52H30M-26 40L26 26L-26 12L26 -2L-26 -16L26 -30L-26 -42', XC.K, 7))) }),
    // 2 · Lo que nos pasa y lo que hacemos: paraguas bajo la lluvia y brújula
    2: () => ({ tint: '#EAF2F7', road: 'water', svg: svg(xbg('#EAF2F7')
      + xg(288, 165, `<path d="M-92 -4Q-86 -84 0 -84T92 -4Q70 -22 46 -4Q24 -22 0 -4Q-24 -22 -46 -4Q-70 -22 -92 -4Z" fill="${XC.A}"/>` + xl('M0 -4V70Q0 90 20 90T38 72', XC.K, 9) + xl('M-84 26L-92 50M-52 34L-60 58M66 26L58 50M92 38L84 62M-70 -92L-76 -76M74 -96L68 -80', XC.P, 7))
      + xg(95, 480, `<circle cx="0" cy="0" r="50" fill="#fff" stroke="${XC.P}" stroke-width="8"/><path d="M22 -32L9 9L-9 -9Z" fill="${XC.A}"/><path d="M-22 32L9 9L-9 -9Z" fill="${XC.G}"/>`)) }),
    // 3 · Cuando el trabajo enferma: escritorio con pila de papeles y cerilla gastada
    3: () => ({ tint: '#F6F1E7', road: 'grid', svg: svg(xbg('#F6F1E7')
      + xg(288, 165, xr(-100, 40, 200, 14, XC.K, 4) + xl('M-84 54V92M84 54V92', XC.K, 9) + xr(-86, -34, 92, 62, XC.P, 7) + xr(-78, -26, 76, 46, '#fff', 3) + xl('M-40 28V40', XC.P, 10) + [0, 1, 2, 3, 4, 5].map(i => xr(26 + (i % 2) * 6, 26 - i * 16, 56, 12, [XC.A, XC.Y, XC.G][i % 3], 2)).join(''))
      + xg(95, 480, xl('M-8 58L10 -20', XC.Y, 10) + xl('M10 -20L20 -48', XC.K, 11) + xl('M34 -46Q46 -58 36 -72', XC.K, 5))) }),
    // 4 · El cuerpo en guardia: riñón con glándula suprarrenal y escudo
    4: () => ({ tint: '#FBEFEA', road: 'vessel', svg: svg(xbg('#FBEFEA')
      + xg(288, 165, `<path d="M-20 -44C-78 -52 -92 22 -58 66C-30 98 14 82 12 52C10 34 -14 32 -14 14C-14 -4 12 -6 10 -22C8 -38 -4 -42 -20 -44Z" fill="${XC.A}"/><path d="M-66 -46Q-48 -96 -14 -80Q14 -66 8 -46Q-28 -62 -66 -46Z" fill="${XC.Y}"/>` + xl('M20 12H54V92', XC.V, 9) + xc(52, -52, 8, XC.P) + xc(78, -28, 8, XC.P) + xc(80, -74, 8, XC.P))
      + xg(95, 480, `<path d="M0 -56L48 -38V4Q44 44 0 62Q-44 44 -48 4V-38Z" fill="${XC.P}"/>` + xl('M-20 2L-4 20L24 -16', '#fff', 9))) }),
    // 5 · Miedo y ansiedad: campana de alarma y signo de interrogación
    5: () => ({ tint: '#FDF5E4', road: 'beam', svg: svg(xbg('#FDF5E4')
      + xg(288, 165, `<path d="M-58 40V-16A58 58 0 0 1 58 -16V40L78 62H-78Z" fill="${XC.Y}"/>` + xc(0, 78, 14, XC.K) + xc(0, -82, 10, XC.K) + xl('M-84 -50Q-104 -14 -86 22M84 -50Q104 -14 86 22', XC.A, 8))
      + xg(95, 480, `<path d="M-52 -46H52V26H10L-10 52V26H-52Z" fill="${XC.P}"/>` + xt(0, 10, '?', '#fff', 52))) }),
    // 6 · De dónde sale la ansiedad: raíces de un árbol y dos engranajes
    6: () => ({ tint: '#EFF5EC', road: 'vine', svg: svg(xbg('#EFF5EC')
      + xg(288, 165, `<path d="M-14 34H14L10 -20H-10Z" fill="${XC.K}"/>` + xc(-32, -46, 34, XC.G) + xc(32, -46, 34, XC.G) + xc(0, -74, 34, XC.G) + xl('M0 34V88M-6 36Q-14 62 -50 64M-50 64L-76 84M6 36Q14 62 50 64M50 64L76 84M-26 58L-34 88M26 58L34 88', XC.K, 7))
      + xg(95, 480, [0, 45, 90, 135].map(a => `<g transform="translate(-18 -10) rotate(${a})">${xl('M-38 0H38', XC.V, 12)}</g>`).join('') + xc(-18, -10, 28, XC.V) + xc(-18, -10, 11, '#fff') + [0, 45, 90, 135].map(a => `<g transform="translate(38 36) rotate(${a})">${xl('M-24 0H24', XC.Y, 9)}</g>`).join('') + xc(38, 36, 17, XC.Y) + xc(38, 36, 7, '#fff'))) }),
    // 7 · Pánico, agorafobia y fobias: ascensor y araña
    7: () => ({ tint: '#F2F0F7', road: 'ruler', svg: svg(xbg('#F2F0F7')
      + xg(288, 165, xr(-62, -92, 124, 176, XC.K, 6) + xr(-50, -66, 47, 142, XC.P, 2) + xr(3, -66, 47, 142, XC.P, 2) + `<path d="M-22 -86L-14 -74H-30ZM22 -74L14 -86H30Z" fill="${XC.Y}"/>` + xc(84, 0, 8, XC.A) + xc(84, 26, 8, XC.G))
      + xg(95, 480, xl('M0 -76V-20', XC.K, 4) + xl('M-14 -6Q-40 -30 -56 -6M-16 4Q-44 -6 -56 22M-14 12Q-36 16 -44 44M14 -6Q40 -30 56 -6M16 4Q44 -6 56 22M14 12Q36 16 44 44', XC.K, 6) + xc(0, 4, 20, XC.V) + xc(0, -16, 11, XC.V))) }),
    // 8 · Preocuparse, exponerse, separarse: nube de pensamientos y maleta
    8: () => ({ tint: '#EEF4F3', road: 'talk', svg: svg(xbg('#EEF4F3')
      + xg(288, 165, xc(-44, -24, 38, XC.P) + xc(4, -48, 46, XC.P) + xc(52, -22, 36, XC.P) + xr(-76, -24, 156, 40, XC.P, 20) + xl('M-44 -22Q-20 -56 0 -22T44 -22Q28 6 4 -14T-36 -4', '#fff', 7) + xc(-46, 40, 13, XC.P) + xc(-68, 68, 8, XC.P))
      + xg(95, 480, xr(-52, -24, 104, 72, XC.A, 9) + xl('M-20 -26V-46H20V-26', XC.K, 8) + xl('M-28 -22V46M28 -22V46', XC.K, 6))) }),
    // 9 · Medir lo que no se ve: cuestionario y lupa
    9: () => ({ tint: '#F0F4EC', road: 'ruler', svg: svg(xbg('#F0F4EC')
      + xg(288, 165, xr(-66, -88, 132, 176, '#fff', 8) + `<rect x="-66" y="-88" width="132" height="176" rx="8" stroke="${XC.P}" stroke-width="8"/>` + [0, 1, 2, 3].map(i => xl(`M-48 ${-56 + i * 36}H-6`, XC.K, 6) + [0, 1, 2].map(j => xc(16 + j * 18, -56 + i * 36, 6, j === (i * 2 + 1) % 3 ? XC.A : XC.Y)).join('')).join(''))
      + xg(95, 480, `<circle cx="-10" cy="-12" r="38" fill="#fff" stroke="${XC.G}" stroke-width="10"/>` + xl('M18 18L54 56', XC.G, 14) + xl('M-32 -8H-20L-12 -28L-2 8L6 -8H14', XC.A, 6))) }),
    // 10 · Anatomía de una emoción: máscaras de teatro y ondas
    10: () => ({ tint: '#FCF2E6', road: 'wave', svg: svg(xbg('#FCF2E6')
      + xg(288, 165, `<path d="M-96 -70Q-50 -52 -4 -70V-8Q-8 44 -50 56Q-92 44 -96 -8Z" fill="${XC.Y}"/><path d="M4 -44Q50 -26 96 -44V18Q92 70 50 82Q8 70 4 18Z" fill="${XC.V}"/>` + xl('M-74 -26H-62M-38 -26H-26M-76 10Q-50 38 -24 10M26 0H38M62 0H74M26 50Q50 24 74 50', '#fff', 8))
      + xg(95, 480, xl('M-60 -24Q-40 -54 -20 -24T20 -24T60 -24', XC.A, 8) + xl('M-60 8Q-40 -22 -20 8T20 8T60 8', XC.P, 8) + xl('M-60 40Q-40 10 -20 40T20 40T60 40', XC.G, 8))) }),
    // 11 · De la ira a la vergüenza: volcán y espejo
    11: () => ({ tint: '#FBEDEA', road: 'trail', svg: svg(xbg('#FBEDEA')
      + xg(288, 165, `<path d="M-100 88L-30 -30H30L100 88Z" fill="${XC.K}"/><path d="M-30 -30H30L42 -8Q26 6 16 -8Q4 24 -10 -4Q-24 14 -42 -8Z" fill="${XC.A}"/>` + xl('M0 -46V-92M-20 -48Q-26 -76 -52 -80M20 -48Q26 -76 52 -80', XC.Y, 9))
      + xg(95, 480, `<ellipse cx="0" cy="-18" rx="36" ry="44" fill="#fff" stroke="${XC.V}" stroke-width="9"/>` + xl('M0 28V62', XC.V, 13) + xc(-12, -24, 5, XC.K) + xc(12, -24, 5, XC.K) + xl('M-12 4Q0 -8 12 4', XC.K, 6))) }),
    // 12 · ¿Enferman las emociones?: corazón con latido y carta escrita
    12: () => ({ tint: '#FBEDEF', road: 'ecg', svg: svg(xbg('#FBEDEF')
      + xg(288, 165, corazon(0, 0, XC.A, 2.5) + xl('M-60 0H-28L-14 -30L8 28L22 0H60', '#fff', 8))
      + xg(95, 480, xr(-54, -36, 88, 84, '#fff', 5) + `<rect x="-54" y="-36" width="88" height="84" rx="5" stroke="${XC.P}" stroke-width="7"/>` + xl('M-38 -14H16M-38 6H16M-38 26H-8', XC.P, 5) + xl('M8 30L52 -42', XC.Y, 11))) }),
    // 13 · La mente que busca peligros: foco sobre una figura y laberinto
    13: () => ({ tint: '#EFEEF6', road: 'maze', svg: svg(xbg('#EFEEF6')
      + xg(288, 165, `<path d="M-84 -78L22 88H98L-52 -96Z" fill="${XC.Y}"/><path d="M-104 -84L-70 -108L-46 -78L-80 -54Z" fill="${XC.K}"/><path d="M52 6L82 58H22Z" fill="${XC.A}"/>` + xl('M52 26V40', '#fff', 7) + xc(52, 50, 4, '#fff') + xc(-62, 62, 11, XC.P) + xc(-28, 78, 11, XC.P) + xc(66, -52, 11, XC.P))
      + xg(95, 480, xl('M-54 54V-54H54V54H-26V-26H26V26H2', XC.V, 9))) }),
    // 14 · Formas de ser ante el estrés: junco que se dobla y piezas distintas
    14: () => ({ tint: '#EDF6EF', road: 'crumbs', svg: svg(xbg('#EDF6EF')
      + xg(288, 165, xl('M-50 88Q-50 -10 40 -58M-20 88Q-16 14 66 -22M10 88Q18 40 84 18', XC.G, 9) + `<ellipse cx="50" cy="-66" rx="26" ry="11" transform="rotate(-28 50 -66)" fill="${XC.K}"/><ellipse cx="78" cy="-28" rx="24" ry="10" transform="rotate(-22 78 -28)" fill="${XC.K}"/>` + xl('M-104 -60Q-76 -76 -50 -60T-4 -64M-104 -30Q-84 -42 -62 -30', XC.P, 8))
      + xg(95, 480, xc(-30, -22, 25, XC.A) + xr(6, -46, 48, 48, XC.P, 6) + `<path d="M-30 14L-4 58H-56Z" fill="${XC.Y}"/><path d="M30 10L56 36L30 62L4 36Z" fill="${XC.V}"/>`)) }),
    // 15 · Tratar la ansiedad con pruebas: escalera hacia lo temido y pastilla
    15: () => ({ tint: '#ECF3F9', road: 'chain', svg: svg(xbg('#ECF3F9')
      + xg(288, 165, xr(-96, 52, 44, 36, XC.G, 3) + xr(-50, 24, 44, 64, XC.Y, 3) + xr(-4, -4, 44, 92, XC.A, 3) + xr(42, -32, 44, 120, XC.V, 3) + xl('M64 -34V-92', XC.K, 7) + `<path d="M66 -94L104 -78L66 -62Z" fill="${XC.P}"/>` + xc(-74, 14, 11, XC.K) + `<path d="M-92 50V44A18 18 0 0 1 -56 44V50Z" fill="${XC.K}"/>`)
      + xg(95, 480, `<g transform="rotate(-35)"><path d="M0 -24H-34A24 24 0 0 0 -34 24H0Z" fill="${XC.A}"/><path d="M0 -24H34A24 24 0 0 1 34 24H0Z" fill="${XC.P}"/></g>`)) }),
    // 16 · Calmar el cuerpo y decidir bien: persona en calma y balanza
    16: () => ({ tint: '#EDF5F3', road: 'beam', svg: svg(xbg('#EDF5F3')
      + xg(288, 165, xc(0, -66, 22, XC.P) + `<path d="M-26 -36H26L32 34H-32Z" fill="${XC.P}"/>` + xl('M-26 -26Q-62 6 -66 44M26 -26Q62 6 66 44M-76 72Q-30 30 22 72M76 72Q30 30 -22 72', XC.P, 17) + xl('M-96 -40Q-84 -56 -72 -40T-48 -40M48 -40Q60 -56 72 -40T96 -40', XC.G, 7))
      + xg(95, 480, xl('M0 -52V52M-26 54H26M-50 -36H50', XC.K, 7) + `<path d="M-74 4H-26Q-30 24 -50 24T-74 4Z" fill="${XC.A}"/><path d="M26 4H74Q70 24 50 24T26 4Z" fill="${XC.G}"/>` + xl('M-50 -36L-70 4M-50 -36L-30 4M50 -36L30 4M50 -36L70 4', XC.K, 3))) }),
  };
  // ---------- escenarios de Sexualidad y Sexología Clínica ----------
  const SX = {
    // 1 · Sexualidad: qué abarca y cómo se estudia: libro abierto y lupa
    1: () => ({ tint: '#EDF3F8', road: 'ink', svg: svg(xbg('#EDF3F8')
      + xg(288, 165, `<path d="M0 -46Q-46 -72 -98 -54V54Q-46 36 0 62Z" fill="${XC.P}"/><path d="M0 -46Q46 -72 98 -54V54Q46 36 0 62Z" fill="${XC.V}"/>` + xl('M-78 -28Q-46 -38 -20 -26M-78 0Q-46 -10 -20 2M20 -26Q46 -38 78 -28M20 2Q46 -10 78 0', '#fff', 6))
      + xg(95, 480, `<circle cx="-10" cy="-12" r="38" fill="#fff" stroke="${XC.G}" stroke-width="10"/>` + xl('M18 18L54 56', XC.G, 14) + corazon(-10, -10, XC.A, .7))) }),
    // 2 · Diversidad sexual: abanico de colores y tres siluetas
    2: () => ({ tint: '#F4F0F8', road: 'prism', svg: svg(xbg('#F4F0F8')
      + xg(288, 165, [XC.A, XC.Y, XC.G, XC.P, XC.V].map((c, i) => `<path d="M0 70L-24 -72Q0 -88 24 -72Z" transform="rotate(${-60 + i * 30} 0 70)" fill="${c}"/>`).join('') + xc(0, 70, 13, XC.K), .86)
      + xg(95, 480, [[-40, XC.P], [0, XC.A], [40, XC.G]].map(([x, c]) => xc(x, -22, 15, c) + `<path d="M${x - 20} 44V20A20 20 0 0 1 ${x + 20} 20V44Z" fill="${c}"/>`).join(''))) }),
    // 3 · Bienestar, derechos y educación: pizarra y balanza
    3: () => ({ tint: '#EBF5F1', road: 'grid', svg: svg(xbg('#EBF5F1')
      + xg(288, 165, xr(-98, -72, 196, 122, XC.K, 7) + xr(-88, -62, 176, 102, XC.G, 3) + corazon(-44, -12, '#fff', 1) + xl('M8 -34H68M8 -10H68M8 14H44', '#fff', 7) + xl('M-60 54L-76 92M60 54L76 92', XC.K, 8))
      + xg(95, 480, xl('M0 -52V52M-26 54H26M-50 -36H50', XC.K, 7) + `<path d="M-74 4H-26Q-30 24 -50 24T-74 4Z" fill="${XC.P}"/><path d="M26 4H74Q70 24 50 24T26 4Z" fill="${XC.P}"/>` + xl('M-50 -36L-70 4M-50 -36L-30 4M50 -36L30 4M50 -36L70 4', XC.K, 3))) }),
    // 4 · El cuerpo sexual por dentro y por fuera: lámina de anatomía y célula
    4: () => ({ tint: '#FBF1EA', road: 'vessel', svg: svg(xbg('#FBF1EA')
      + xg(288, 165, xr(-70, -92, 140, 184, '#fff', 8) + `<rect x="-70" y="-92" width="140" height="184" rx="8" stroke="${XC.P}" stroke-width="8"/>` + xc(0, -52, 17, XC.A) + `<path d="M-32 66V4A32 32 0 0 1 32 4V66Z" fill="${XC.A}"/>` + xl('M38 -52H54M40 10H54M40 44H54M-38 26H-54', XC.K, 6))
      + xg(95, 480, xc(0, 0, 46, XC.Y) + xc(-8, -6, 20, XC.V) + xc(-12, -10, 7, '#fff') + xc(24, 18, 6, XC.A) + xc(10, 30, 4, XC.A) + xc(28, -16, 5, XC.A))) }),
    // 5 · Mapas de la respuesta sexual: curva en una gráfica y rueda de flechas
    5: () => ({ tint: '#F1F3FA', road: 'wave', svg: svg(xbg('#F1F3FA')
      + xg(288, 165, xl('M-96 -80V72H98', XC.K, 8) + xl('M-86 62Q-60 -4 -26 -10T14 -28Q26 -84 40 -40T88 60', XC.A, 10))
      + xg(95, 480, xl('M-42 -14A44 44 0 0 1 28 -34M44 0A44 44 0 0 1 14 42M-10 43A44 44 0 0 1 -44 8', XC.P, 9) + `<path d="M22 -52L46 -28L16 -20ZM30 54L-4 50L14 28ZM-60 14L-46 -14L-28 12Z" fill="${XC.G}"/>`)) }),
    // 6 · Qué enciende y qué frena el deseo: semáforo y dos pedales
    6: () => ({ tint: '#FDF5E4', road: 'street', svg: svg(xbg('#FDF5E4')
      + xg(288, 165, xr(-42, -96, 84, 168, XC.K, 16) + xc(0, -62, 21, XC.A) + xc(0, -12, 21, XC.Y) + xc(0, 38, 21, XC.G) + xl('M0 74V104', XC.K, 13))
      + xg(95, 480, xr(-56, -34, 44, 60, XC.A, 8) + xr(14, -46, 34, 84, XC.G, 8) + xl('M-48 -18H-20M-48 -2H-20M-48 14H-20M22 -28H40M22 -10H40M22 8H40', '#fff', 5) + xl('M-34 28V56M31 40V56', XC.K, 8))) }),
    // 7 · Qué hace el cuerpo durante el sexo: pulso y cerebro con señal
    7: () => ({ tint: '#FBEDEF', road: 'ecg', svg: svg(xbg('#FBEDEF')
      + xg(288, 165, corazon(0, -6, XC.A, 2.4) + xl('M-98 4H-40L-24 -34L2 34L18 4H98', XC.K, 8))
      + xg(95, 480, xc(-22, -14, 26, XC.V) + xc(16, -18, 28, XC.V) + xc(28, 12, 22, XC.V) + xc(-20, 14, 26, XC.V) + xl('M-2 -40Q8 -14 -4 6T2 34M-34 -10Q-20 -4 -22 12M20 -14Q30 -4 22 10', '#fff', 5) + xl('M6 40V62', XC.K, 9))) }),
    // 8 · La mente y la pareja: dos bocadillos y nudo
    8: () => ({ tint: '#EEF4F3', road: 'talk', svg: svg(xbg('#EEF4F3')
      + xg(288, 165, xr(-98, -72, 116, 74, XC.P, 16) + `<path d="M-70 -4L-78 28L-40 -2Z" fill="${XC.P}"/>` + xr(-14, -8, 112, 74, XC.A, 16) + `<path d="M70 60L80 92L42 64Z" fill="${XC.A}"/>` + xl('M-76 -44H-6M-76 -24H-30M10 20H74M10 40H50', '#fff', 7))
      + xg(95, 480, xl('M-60 0H-34C-6 0 -6 -40 16 -40S34 0 6 12S-26 40 -4 44S22 6 34 0H60', XC.Y, 11))) }),
    // 9 · Edad, salud y sustancias: calendario y frasco
    9: () => ({ tint: '#F3F5EA', road: 'crumbs', svg: svg(xbg('#F3F5EA')
      + xg(288, 165, xr(-80, -70, 160, 146, '#fff', 9) + `<rect x="-80" y="-70" width="160" height="146" rx="9" stroke="${XC.G}" stroke-width="8"/>` + xr(-80, -70, 160, 36, XC.G, 8) + xl('M-44 -88V-56M44 -88V-56', XC.K, 9) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => xc(-48 + (i % 4) * 32, -6 + Math.floor(i / 4) * 40, 9, i === 5 ? XC.A : XC.P)).join(''))
      + xg(95, 480, xr(-32, -30, 64, 84, XC.V, 9) + xr(-26, -52, 52, 20, XC.K, 5) + xr(-32, -6, 64, 34, '#fff', 1) + xl('M0 0V22M-11 11H11', XC.A, 7))) }),
    // 10 · Reconocer y evaluar una disfunción: portapapeles y embudo
    10: () => ({ tint: '#F0F4EC', road: 'ruler', svg: svg(xbg('#F0F4EC')
      + xg(288, 165, xr(-66, -80, 132, 168, XC.K, 9) + xr(-54, -64, 108, 142, '#fff', 4) + xr(-26, -96, 52, 28, XC.Y, 7) + [0, 1, 2].map(i => xl(`M-42 ${-34 + i * 42}L-34 ${-26 + i * 42}L-22 ${-44 + i * 42}`, XC.G, 7) + xl(`M-6 ${-34 + i * 42}H40`, XC.P, 7)).join(''))
      + xg(95, 480, `<path d="M-52 -44H52L12 8V50L-12 36V8Z" fill="${XC.A}"/>` + xc(-24, -62, 6, XC.P) + xc(0, -66, 6, XC.Y) + xc(24, -62, 6, XC.G))) }),
    // 11 · Cuando el deseo falta o desborda: termómetro y vaso que rebosa
    11: () => ({ tint: '#FCF2E6', road: 'beam', svg: svg(xbg('#FCF2E6')
      + xg(288, 165, xr(-22, -92, 44, 140, '#fff', 22) + `<rect x="-22" y="-92" width="44" height="140" rx="22" stroke="${XC.K}" stroke-width="7"/>` + xc(0, 62, 34, XC.A) + xl('M0 54V-20', XC.A, 18) + xl('M34 -66H54M34 -36H46M34 -6H54M34 24H46', XC.K, 6))
      + xg(95, 480, `<path d="M-38 -26H38L28 52H-28Z" fill="${XC.P}"/>` + xl('M-46 -30Q-24 -44 0 -30T46 -30', XC.G, 9) + xl('M-46 -28V4M46 -28V18', XC.G, 8))) }),
    // 12 · Dificultades de erección y eyaculación: reloj y corazón con aviso
    12: () => ({ tint: '#ECF3F9', road: 'dots', svg: svg(xbg('#ECF3F9')
      + xg(288, 165, `<circle cx="0" cy="0" r="74" fill="#fff" stroke="${XC.P}" stroke-width="11"/>` + xl('M0 0V-46M0 0L32 20', XC.K, 9) + [0, 90, 180, 270].map(a => `<g transform="rotate(${a})">${xl('M0 -60V-52', XC.P, 7)}</g>`).join('') + xr(-12, -106, 24, 20, XC.P, 4))
      + xg(95, 480, corazon(-8, 0, XC.A, 1.4) + `<path d="M36 -56L64 -8H8Z" fill="${XC.Y}"/>` + xl('M36 -40V-26', XC.K, 7) + xc(36, -16, 4, XC.K))) }),
    // 13 · Orgasmo y dolor: círculo que se abre y manos que acompañan
    13: () => ({ tint: '#F7EEF3', road: 'ribbon', svg: svg(xbg('#F7EEF3')
      + xg(288, 165, xl('M-64 -34A74 74 0 1 0 40 -60', XC.V, 13) + `<path d="M22 -88L78 -76L38 -34Z" fill="${XC.G}"/>` + xl('M12 -26L-12 6H12L-12 40', XC.A, 10))
      + xg(95, 480, `<path d="M-58 30Q-30 6 -4 24H26Q38 26 32 36H4" stroke="${XC.P}" stroke-width="11"/>` + xl('M30 32L56 14', XC.P, 11) + corazon(4, -26, XC.A, .9))) }),
    // 14 · Terapia sexual: escalera de cuatro peldaños y dos butacas
    14: () => ({ tint: '#EDF6EF', road: 'chain', svg: svg(xbg('#EDF6EF')
      + xg(288, 165, xr(-96, 50, 44, 38, XC.G, 3) + xr(-48, 20, 44, 68, XC.P, 3) + xr(0, -10, 44, 98, XC.V, 3) + xr(48, -40, 44, 128, XC.A, 3) + xl('M-90 10L-20 -40L58 -82', XC.K, 6) + `<path d="M50 -96L82 -92L62 -66Z" fill="${XC.K}"/>`)
      + xg(95, 480, `<path d="M-60 -16Q-60 -34 -44 -34T-28 -16V10H-10V34H-60Z" fill="${XC.Y}"/><path d="M60 -16Q60 -34 44 -34T28 -16V10H10V34H60Z" fill="${XC.P}"/>` + xl('M-54 36V50M-16 36V50M54 36V50M16 36V50', XC.K, 6))) }),
    // 15 · Anticoncepción: blíster y paraguas
    15: () => ({ tint: '#EAF2F7', road: 'water', svg: svg(xbg('#EAF2F7')
      + xg(288, 165, xr(-92, -56, 184, 116, XC.P, 14) + Array.from({ length: 21 }, (_, i) => xc(-69 + (i % 7) * 23, -28 + Math.floor(i / 7) * 30, 8, i < 5 ? XC.K : i < 14 ? '#fff' : XC.Y)).join(''))
      + xg(95, 480, `<path d="M-58 0Q-54 -52 0 -52T58 0Q44 -12 29 0Q15 -12 0 0Q-15 -12 -29 0Q-44 -12 -58 0Z" fill="${XC.G}"/>` + xl('M0 0V42Q0 56 13 56T25 44', XC.K, 7))) }),
    // 16 · Infecciones y VIH: escudo con microbios y lazo
    16: () => ({ tint: '#FBEFEA', road: 'dna', svg: svg(xbg('#FBEFEA')
      + xg(288, 165, `<path d="M0 -84L68 -58V4Q62 62 0 90Q-62 62 -68 4V-58Z" fill="${XC.G}"/>` + xl('M-30 2L-6 28L36 -26', '#fff', 13) + [[-92, -64], [94, -40], [-90, 56]].map(([x, y]) => xl(`M${x - 17} ${y}H${x + 17}M${x} ${y - 17}V${y + 17}M${x - 12} ${y - 12}L${x + 12} ${y + 12}M${x + 12} ${y - 12}L${x - 12} ${y + 12}`, XC.V, 4) + xc(x, y, 11, XC.V)).join(''))
      + xg(95, 480, xl('M-26 58L14 -20Q26 -50 0 -52T-14 -20L26 58', XC.A, 15))) }),
  };
  // ---------- escenarios de Psicología Positiva ----------
  const PV = {
    // 1 · Preguntar por la vida buena: columna griega y tres pilares
    1: () => ({ tint: '#EEF3F8', road: 'ink', svg: svg(xbg('#EEF3F8')
      + xg(288, 165, xr(-92, -86, 184, 22, XC.K, 4) + xr(-92, 70, 184, 20, XC.K, 4) + [[-66, XC.G], [0, XC.P], [66, XC.V]].map(([x, c]) => xr(x - 20, -60, 40, 126, c, 4) + xl(`M${x - 7} -48V54M${x + 7} -48V54`, '#fff', 3)).join(''))
      + xg(95, 480, `<path d="M-30 -14Q-30 -44 0 -44T30 -14Q30 2 12 12T0 32" stroke="${XC.A}" stroke-width="13"/>` + xc(0, 54, 9, XC.A))) }),
    // 2 · Promesas, críticas y pruebas: balanza y lupa sobre datos
    2: () => ({ tint: '#FBF3E8', road: 'beam', svg: svg(xbg('#FBF3E8')
      + xg(288, 165, xl('M0 -84V80M-40 84H40M-84 -52L84 -72', XC.K, 9) + `<path d="M-112 10H-56Q-60 36 -84 36T-112 10Z" fill="${XC.A}"/><path d="M56 -10H112Q108 16 84 16T56 -10Z" fill="${XC.G}"/>` + xl('M-84 -52L-110 10M-84 -52L-58 10M84 -72L58 -10M84 -72L110 -10', XC.K, 4))
      + xg(95, 480, `<circle cx="-10" cy="-12" r="40" fill="#fff" stroke="${XC.P}" stroke-width="10"/>` + xl('M20 20L54 56', XC.P, 14) + xr(-30, -8, 10, 18, XC.Y, 2) + xr(-15, -20, 10, 30, XC.A, 2) + xr(0, -32, 10, 42, XC.G, 2))) }),
    // 3 · Un mapa de las emociones agradables: rueda de colores y cara sonriente
    3: () => ({ tint: '#FDF6E3', road: 'prism', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, [XC.A, XC.Y, XC.G, XC.P, XC.V, XC.A, XC.G, XC.P].map((c, i) => `<path d="M0 0L-34 -84Q0 -98 34 -84Z" transform="rotate(${i * 45})" fill="${c}"/>`).join('') + xc(0, 0, 26, '#fff'))
      + xg(95, 480, xc(0, 0, 48, XC.Y) + xc(-16, -12, 6, XC.K) + xc(16, -12, 6, XC.K) + xl('M-24 10Q0 38 24 10', XC.K, 8))) }),
    // 4 · Ampliar, construir y no exagerar: espiral ascendente y ladrillos
    4: () => ({ tint: '#EDF6F0', road: 'trail', svg: svg(xbg('#EDF6F0')
      + xg(288, 165, xl('M0 78Q-34 70 -30 50T20 38Q58 26 44 6T-34 -8Q-78 -26 -54 -52T40 -66', XC.G, 12) + `<path d="M34 -92L78 -66L38 -44Z" fill="${XC.G}"/>`)
      + xg(95, 480, xr(-60, 24, 56, 24, XC.A, 4) + xr(2, 24, 56, 24, XC.A, 4) + xr(-30, -6, 56, 24, XC.Y, 4) + xr(-60, -6, 24, 24, XC.P, 4) + xr(32, -6, 26, 24, XC.P, 4) + xr(-6, -36, 56, 24, XC.V, 4))) }),
    // 5 · ¿Qué acompaña a la felicidad?: monedas y curva
    5: () => ({ tint: '#F3F5EA', road: 'bars', svg: svg(xbg('#F3F5EA')
      + xg(288, 165, xl('M-94 -82V78H96', XC.K, 8) + xl('M-80 58Q-54 -10 0 -26T88 -44', XC.P, 11) + [[-54, 2], [0, -26], [56, -38]].map(([x, y]) => xc(x, y, 12, XC.A)).join(''))
      + xg(95, 480, [34, 14, -6, -26].map((y, i) => `<ellipse cx="0" cy="${y}" rx="44" ry="15" fill="${i % 2 ? XC.Y : XC.G}"/>`).join('') + xl('M-16 -26H16', '#fff', 6))) }),
    // 6 · Estar satisfecho con la vida: sillón y cinta de correr
    6: () => ({ tint: '#F0F3FA', road: 'rope', svg: svg(xbg('#F0F3FA')
      + xg(288, 165, `<path d="M-58 -10V-44Q-58 -78 -24 -78H24Q58 -78 58 -44V-10Z" fill="${XC.V}"/>` + xr(-84, -20, 34, 86, XC.P, 15) + xr(50, -20, 34, 86, XC.P, 15) + xr(-52, 6, 104, 50, XC.Y, 9) + xl('M-62 70V90M62 70V90', XC.K, 9))
      + xg(95, 480, xl('M-58 40H40L58 -44H38', XC.K, 9) + xc(-44, 40, 9, XC.A) + xc(28, 40, 9, XC.A) + xc(-6, -44, 11, XC.G) + xl('M-8 -28L-16 0L2 26M-12 -22L12 -8M-16 0L-36 22', XC.G, 9))) }),
    // 7 · Crecer y tener motivos: planta que crece y brújula
    7: () => ({ tint: '#EBF5EF', road: 'vine', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, `<path d="M-46 40H46L34 94H-34Z" fill="${XC.A}"/>` + xl('M0 40V-70', XC.G, 10) + `<path d="M0 6Q-54 6 -62 -40Q-8 -42 0 6ZM0 -26Q54 -26 62 -72Q8 -74 0 -26Z" fill="${XC.G}"/>` + xc(0, -82, 16, XC.Y))
      + xg(95, 480, `<circle cx="0" cy="0" r="46" fill="#fff" stroke="${XC.P}" stroke-width="9"/><path d="M24 -28L9 9L-9 -9Z" fill="${XC.A}"/><path d="M-24 28L-9 -9L9 9Z" fill="${XC.K}"/>`)) }),
    // 8 · Del flujo al florecimiento: olas y flor
    8: () => ({ tint: '#EAF2F8', road: 'water', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, [-46, 0, 46].map((y, i) => xl(`M-98 ${y}Q-74 ${y - 34} -49 ${y}T0 ${y}T49 ${y}T98 ${y}`, [XC.P, XC.G, XC.V][i], 12)).join(''))
      + xg(95, 480, [0, 60, 120, 180, 240, 300].map((a, i) => `<ellipse cx="0" cy="-32" rx="15" ry="24" transform="rotate(${a})" fill="${i % 2 ? XC.A : XC.V}"/>`).join('') + xc(0, 0, 15, XC.Y))) }),
    // 9 · Un catálogo de lo mejor de nosotros: medallero y fichas
    9: () => ({ tint: '#F6F0F7', road: 'grid', svg: svg(xbg('#F6F0F7')
      + xg(288, 165, [0, 1, 2, 3, 4, 5].map(i => xr(-92 + (i % 3) * 64, -72 + Math.floor(i / 3) * 78, 54, 66, [XC.P, XC.A, XC.G, XC.Y, XC.V, XC.K][i], 8) + xc(-65 + (i % 3) * 64, -46 + Math.floor(i / 3) * 78, 12, '#fff') + xl(`M${-80 + (i % 3) * 64} ${-20 + Math.floor(i / 3) * 78}h30`, '#fff', 5)).join(''))
      + xg(95, 480, `<path d="M-26 -56H-4L10 -8H-12ZM26 -56H4L-10 -8H12Z" fill="${XC.A}"/>` + xc(0, 20, 32, XC.Y) + xl('M-12 20L-3 30L14 8', '#fff', 7))) }),
    // 10 · Saber y atreverse: montaña con bandera y bombilla
    10: () => ({ tint: '#EEF2F6', road: 'trail', svg: svg(xbg('#EEF2F6')
      + xg(288, 165, `<path d="M-104 82L-22 -46L14 6L38 -26L104 82Z" fill="${XC.P}"/><path d="M-22 -46L-46 -8L-26 -16L-10 0L2 -12Z" fill="#fff"/>` + xl('M-22 -46V-94', XC.K, 6) + `<path d="M-20 -94L26 -80L-20 -64Z" fill="${XC.A}"/>`)
      + xg(95, 480, `<path d="M-34 -14A34 34 0 1 1 20 14Q12 22 12 32H-12Q-12 22 -20 14Q-34 4 -34 -14Z" fill="${XC.Y}"/>` + xr(-13, 38, 26, 8, XC.K, 3) + xr(-9, 50, 18, 7, XC.K, 3))) }),
    // 11 · Cuidar, convivir y contenerse: manos con corazón y reloj de arena
    11: () => ({ tint: '#FBEFEC', road: 'ribbon', svg: svg(xbg('#FBEFEC')
      + xg(288, 165, corazon(0, -34, XC.A, 1.9) + `<path d="M-100 44Q-62 14 -28 38H12Q28 40 20 56H-16" stroke="${XC.P}" stroke-width="13"/>` + xl('M18 52L66 20Q82 14 82 30L36 78H-60L-98 72', XC.P, 13))
      + xg(95, 480, xl('M-34 -52H34M-34 52H34', XC.K, 9) + `<path d="M-26 -46H26Q26 -16 4 0Q26 16 26 46H-26Q-26 16 -4 0Q-26 -16 -26 -46Z" fill="${XC.G}"/><path d="M-16 40Q0 14 16 40Z" fill="${XC.Y}"/>`)) }),
    // 12 · Mirar más allá de uno mismo: cielo estrellado y carta de gracias
    12: () => ({ tint: '#E9EDF7', road: 'night', svg: svg(xbg('#E9EDF7')
      + xg(288, 165, xc(0, 0, 84, XC.P) + `<path d="M34 -52A44 44 0 1 0 50 20A36 36 0 0 1 34 -52Z" fill="${XC.Y}"/>` + [[-46, -34], [-54, 14], [-24, 50], [-8, -58], [54, -8]].map(([x, y]) => xl(`M${x - 7} ${y}H${x + 7}M${x} ${y - 7}V${y + 7}`, '#fff', 4)).join(''))
      + xg(95, 480, xr(-54, -34, 108, 72, XC.A, 7) + xl('M-46 -26L0 10L46 -26', '#fff', 6) + corazon(0, 22, '#fff', .45))) }),
    // 13 · Más que no estar enfermo: dos ejes y escudo con cruz
    13: () => ({ tint: '#EDF6F4', road: 'spread', svg: svg(xbg('#EDF6F4')
      + xg(288, 165, xl('M0 -92V92M-98 0H98', XC.K, 8) + xr(-86, -80, 72, 66, XC.G, 9) + xr(14, -80, 72, 66, XC.P, 9) + xr(-86, 14, 72, 66, XC.Y, 9) + xr(14, 14, 72, 66, XC.A, 9))
      + xg(95, 480, `<path d="M0 -54L46 -36V4Q42 40 0 58Q-42 40 -46 4V-36Z" fill="${XC.V}"/>` + xl('M0 -24V28M-26 2H26', '#fff', 12))) }),
    // 14 · Medir lo que va bien: cuestionario y regla
    14: () => ({ tint: '#F7F3EA', road: 'ruler', svg: svg(xbg('#F7F3EA')
      + xg(288, 165, xr(-70, -88, 140, 176, '#fff', 8) + `<rect x="-70" y="-88" width="140" height="176" rx="8" stroke="${XC.P}" stroke-width="8"/>` + [0, 1, 2, 3].map(i => xl(`M-50 ${-68 + i * 39}H50`, XC.K, 5) + [0, 1, 2, 3, 4].map(j => xc(-44 + j * 22, -50 + i * 39, 7, j === (i * 2 + 1) % 5 ? XC.A : XC.Y)).join('')).join(''))
      + xg(95, 480, `<g transform="rotate(-28)">${xr(-62, -17, 124, 34, XC.G, 5) + xl('M-46 -14V2M-28 -14V-4M-10 -14V2M8 -14V-4M26 -14V2M44 -14V-4', '#fff', 5)}</g>`)) }),
    // 15 · Ejercicios para el ayer, el hoy y el mañana: diario y sol que asoma
    15: () => ({ tint: '#FDF3E6', road: 'crumbs', svg: svg(xbg('#FDF3E6')
      + xg(288, 165, xr(-72, -86, 144, 172, XC.P, 10) + xr(-52, -86, 124, 172, '#fff', 6) + xl('M-30 -48H52M-30 -20H52M-30 8H30', XC.V, 7) + corazon(12, 48, XC.A, .8) + xl('M-80 -56H-60M-80 0H-60M-80 56H-60', XC.K, 7))
      + xg(95, 480, `<path d="M-34 26A34 34 0 0 1 34 26Z" fill="${XC.Y}"/>` + xl('M-60 28H60', XC.K, 8) + xl('M0 -22V-42M-34 -8L-48 -22M34 -8L48 -22', XC.A, 8))) }),
    // 16 · En consulta, en clase y en el trabajo: dos butacas, pizarra y maletín
    16: () => ({ tint: '#EFF4EC', road: 'chain', svg: svg(xbg('#EFF4EC')
      + xg(288, 165, xr(-98, -78, 196, 100, XC.K, 7) + xr(-88, -68, 176, 80, XC.G, 3) + xl('M-68 -44H-14M-68 -20H-34', '#fff', 7) + xc(42, -28, 22, XC.Y) + xl('M30 -26Q42 -10 54 -26', XC.K, 5) + [[-60, XC.P], [0, XC.A], [60, XC.V]].map(([x, c]) => xc(x, 52, 14, c) + `<path d="M${x - 22} 96V88A22 18 0 0 1 ${x + 22} 88V96Z" fill="${c}"/>`).join(''))
      + xg(95, 480, xl('M-18 -26V-42H18V-26', XC.K, 8) + xr(-54, -26, 108, 74, XC.A, 9) + xl('M-54 8H54', '#fff', 5) + xr(-9, 0, 18, 16, XC.Y, 3))) }),
  };
  const IE = {
    // 1 · Un nombre para dos ideas: etiqueta compartida y dos cajas
    1: () => ({ tint: '#EEF3F8', road: 'ink', svg: svg(xbg('#EEF3F8')
      + xg(288, 165, xr(-60, -88, 120, 46, XC.K, 8) + xl('M-36 -65H36', '#fff', 8) + xl('M-30 -42L-54 -6M30 -42L54 -6', XC.K, 7) + xr(-98, -4, 86, 80, XC.P, 9) + xr(12, -4, 86, 80, XC.A, 9) + xl('M-76 36L-60 52L-32 20', '#fff', 9) + xc(42, 26, 6, '#fff') + xc(68, 26, 6, '#fff') + xl('M38 48Q55 62 72 48', '#fff', 7))
      + xg(95, 480, corazon(-4, -4, XC.A, 1.7) + xc(-4, 0, 13, '#fff'))) }),
    // 2 · Lo que se prometió de más: megáfono y porción de tarta
    2: () => ({ tint: '#FBF3E8', road: 'talk', svg: svg(xbg('#FBF3E8')
      + xg(288, 165, `<path d="M-92 -22H-56L44 -76V76L-56 22H-92Z" fill="${XC.A}"/>` + xr(-76, 22, 28, 56, XC.K, 5) + xl('M64 -34Q82 0 64 34M82 -56Q112 0 82 56', XC.Y, 9))
      + xg(95, 480, xc(0, 0, 48, XC.P) + `<path d="M0 0V-48A48 48 0 0 1 45.6 -14.8Z" fill="${XC.Y}"/>`)) }),
    // 3 · De Darwin a la guardería: hoja con ramas y cubos infantiles
    3: () => ({ tint: '#EDF6F0', road: 'trail', svg: svg(xbg('#EDF6F0')
      + xg(288, 165, xl('M0 90V20M0 20Q-4 -20 -56 -40M0 20Q4 -20 56 -40M0 30V-70', XC.K, 9) + xc(-62, -46, 24, XC.G) + xc(62, -46, 24, XC.Y) + xc(0, -78, 24, XC.A) + xl('M-70 -42Q-62 -34 -54 -42M54 -42Q62 -34 70 -42M-8 -74Q0 -66 8 -74', '#fff', 5))
      + xg(95, 480, xr(-54, 2, 50, 50, XC.P, 6) + xr(4, 2, 50, 50, XC.A, 6) + xr(-25, -52, 50, 50, XC.Y, 6))) }),
    // 4 · Cada cultura tiene sus normas: globo y máscaras
    4: () => ({ tint: '#F0F3FA', road: 'ribbon', svg: svg(xbg('#F0F3FA')
      + xg(288, 165, xc(0, 0, 84, XC.P) + xl('M-84 0H84M0 -84V84M-60 -56Q0 -26 60 -56M-60 56Q0 26 60 56M0 -84Q-62 0 0 84M0 -84Q62 0 0 84', '#fff', 5))
      + xg(95, 480, `<path d="M-50 -40Q0 -56 50 -40V4Q44 54 0 58Q-44 54 -50 4Z" fill="${XC.Y}"/>` + xl('M-28 -10H-12M12 -10H28M-22 22Q0 40 22 22', XC.K, 8))) }),
    // 5 · Qué ocurre cuando nos emocionamos: corazón con pulso y chispa
    5: () => ({ tint: '#FBEFEC', road: 'wave', svg: svg(xbg('#FBEFEC')
      + xg(288, 165, corazon(0, -6, XC.A, 3) + xl('M-104 6H-44L-26 -28L-4 36L14 6H104', '#fff', 9))
      + xg(95, 480, `<path d="M8 -54L-32 10H-4L-12 54L32 -12H4Z" fill="${XC.Y}"/>`)) }),
    // 6 · Poner orden y poner nombre: mapa de dos ejes y etiqueta
    6: () => ({ tint: '#F6F0F7', road: 'grid', svg: svg(xbg('#F6F0F7')
      + xg(288, 165, xr(-88, -88, 84, 84, XC.A, 8) + xr(4, -88, 84, 84, XC.Y, 8) + xr(-88, 4, 84, 84, XC.P, 8) + xr(4, 4, 84, 84, XC.G, 8) + xc(-46, -46, 13, '#fff') + xc(52, -30, 13, '#fff') + xc(-30, 52, 13, '#fff') + xc(40, 36, 13, '#fff'))
      + xg(95, 480, `<path d="M-56 0L-24 -32H56V32H-24Z" fill="${XC.V}"/>` + xc(-28, 0, 8, '#fff') + xl('M-4 -10H40M-4 10H26', '#fff', 6))) }),
    // 7 · Explicaciones para un sobresalto: perro y signo de interrogación
    7: () => ({ tint: '#EFF4EC', road: 'crumbs', svg: svg(xbg('#EFF4EC')
      + xg(288, 165, `<path d="M-54 -34Q-54 -70 -10 -70T48 -30L84 -18Q94 6 70 16L34 20L28 84H-70L-58 10Z" fill="${XC.K}"/><path d="M-54 -60L-86 -12L-58 14L-34 -40Z" fill="${XC.A}"/>` + xc(18, -32, 8, '#fff') + xl('M-66 48H30', XC.Y, 12))
      + xg(95, 480, `<path d="M-28 -16Q-28 -46 0 -46T28 -16Q28 0 12 10T0 28" stroke="${XC.P}" stroke-width="13"/>` + xc(0, 50, 9, XC.P))) }),
    // 8 · El cerebro sin leyendas: cerebro en red y lupa
    8: () => ({ tint: '#F3F1F9', road: 'axon', svg: svg(xbg('#F3F1F9')
      + xg(288, 165, `<path d="M-18 -82Q-60 -92 -72 -56Q-106 -40 -92 -4Q-104 34 -66 48Q-48 84 -8 66Q30 90 62 58Q104 46 92 4Q104 -40 68 -54Q50 -92 -18 -82Z" fill="${XC.V}"/>` + xl('M-50 -30L0 -46L46 -22L0 6L-50 -30M0 6L-44 32M0 6L50 32L46 -22M-44 32L50 32', '#fff', 5) + [[-50, -30], [0, -46], [46, -22], [0, 6], [-44, 32], [50, 32]].map(([x, y]) => xc(x, y, 11, XC.Y)).join(''))
      + xg(95, 480, `<circle cx="-10" cy="-12" r="36" fill="#fff" stroke="${XC.P}" stroke-width="10"/>` + xl('M18 18L52 54', XC.P, 14))) }),
    // 9 · Cuatro cosas que se pueden hacer bien: escalera y ojo
    9: () => ({ tint: '#EDF6F4', road: 'spread', svg: svg(xbg('#EDF6F4')
      + xg(288, 165, [XC.G, XC.Y, XC.V, XC.P].map((c, i) => xr(-96 + i * 49, 40 - i * 40, 45, 46 + i * 40, c, 6)).join('') + xl('M-84 6L46 -100M46 -100L20 -98M46 -100L42 -74', XC.K, 7))
      + xg(95, 480, `<path d="M-58 0Q0 -56 58 0Q0 56 -58 0Z" fill="#fff" stroke="${XC.P}" stroke-width="8"/>` + xc(0, 0, 18, XC.A))) }),
    // 10 · Una mezcla de rasgos y talentos: tres círculos y espejo
    10: () => ({ tint: '#FDF6E3', road: 'prism', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, `<g opacity=".8">` + xc(-36, 28, 58, XC.P) + xc(36, 28, 58, XC.A) + xc(0, -36, 58, XC.Y) + '</g>')
      + xg(95, 480, `<ellipse cx="0" cy="-16" rx="32" ry="40" fill="#fff" stroke="${XC.V}" stroke-width="9"/>` + xl('M0 28V60', XC.V, 13) + xl('M-12 -28L8 -44', XC.V, 6))) }),
    // 11 · Preguntar a la propia persona: cuestionario y bocadillo
    11: () => ({ tint: '#EAF2F8', road: 'ruler', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xr(-70, -88, 140, 176, '#fff', 8) + `<rect x="-70" y="-88" width="140" height="176" rx="8" stroke="${XC.G}" stroke-width="8"/>` + [0, 1, 2, 3].map(i => xr(-50, -66 + i * 38, 20, 20, i % 2 ? XC.A : XC.P, 4) + xl(`M-14 ${-56 + i * 38}H48`, XC.K, 6)).join(''))
      + xg(95, 480, `<path d="M-54 -40H54V26H4L-22 52V26H-54Z" fill="${XC.Y}"/>` + xc(-24, -8, 7, XC.K) + xc(0, -8, 7, XC.K) + xc(24, -8, 7, XC.K))) }),
    // 12 · Resolver problemas emocionales: piezas que encajan y cronómetro
    12: () => ({ tint: '#F7F3EA', road: 'chain', svg: svg(xbg('#F7F3EA')
      + xg(288, 165, xr(-92, -46, 88, 92, XC.P, 6) + xr(6, -46, 88, 92, XC.A, 6) + xc(4, 0, 20, XC.P) + xc(-48, -46, 17, XC.P) + xc(50, 46, 17, XC.A) + xl('M-68 10Q-48 28 -28 10M36 16Q54 0 72 16', '#fff', 7) + xc(-62, -12, 6, '#fff') + xc(-34, -12, 6, '#fff') + xc(42, -12, 6, '#fff') + xc(66, -12, 6, '#fff'))
      + xg(95, 480, `<circle cx="0" cy="6" r="42" fill="#fff" stroke="${XC.G}" stroke-width="9"/>` + xl('M0 6V-20M0 6L16 16', XC.K, 7) + xl('M-12 -54H12', XC.K, 9))) }),
    // 13 · Regular lo que sentimos: mandos deslizantes y termómetro
    13: () => ({ tint: '#EBF5EF', road: 'rope', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, [[-60, -30, XC.A], [0, 24, XC.P], [60, -54, XC.G]].map(([x, y, c]) => xl(`M${x} -84V84`, XC.K, 8) + xr(x - 24, y - 14, 48, 28, c, 8)).join(''))
      + xg(95, 480, xl('M0 -46V20', XC.A, 22) + xc(0, 36, 22, XC.A) + xl('M0 -20V30', '#fff', 7) + xl('M22 -40H38M22 -20H38M22 0H38', XC.K, 5))) }),
    // 14 · En la consulta y en la oficina: dos butacas y maletín
    14: () => ({ tint: '#F5F0EA', road: 'talk', svg: svg(xbg('#F5F0EA')
      + xg(288, 165, [[-56, XC.P], [56, XC.V]].map(([x, c]) => xc(x, -48, 20, XC.Y) + xr(x - 32, -22, 64, 60, c, 14) + xr(x - 42, 14, 84, 32, c, 10) + xl(`M${x - 28} 48V72M${x + 28} 48V72`, XC.K, 8)).join('') + `<path d="M-24 -98H24V-72H6L0 -62L-6 -72H-24Z" fill="${XC.A}"/>`)
      + xg(95, 480, xl('M-18 -26V-42H18V-26', XC.K, 8) + xr(-54, -26, 108, 74, XC.G, 9) + xl('M-54 8H54', '#fff', 5) + xr(-9, 0, 18, 16, XC.Y, 3))) }),
    // 15 · Emociones en el aula: pizarra con caras y lápiz
    15: () => ({ tint: '#EFF4EC', road: 'bars', svg: svg(xbg('#EFF4EC')
      + xg(288, 165, xr(-100, -76, 200, 130, XC.K, 8) + xr(-90, -66, 180, 110, XC.G, 4) + [[-54, XC.Y, 'M-66 -4Q-54 8 -42 -4'], [0, '#fff', 'M-12 0H12'], [54, XC.A, 'M42 4Q54 -8 66 4']].map(([x, c, d]) => xc(x, -10, 25, c) + xc(x - 8, -18, 4, XC.K) + xc(x + 8, -18, 4, XC.K) + xl(d, XC.K, 5)).join('') + xl('M-60 54L-74 92M60 54L74 92', XC.K, 9))
      + xg(95, 480, `<g transform="rotate(40)">${xr(-13, -56, 26, 84, XC.Y, 3) + xr(-13, -62, 26, 16, XC.A, 4)}<path d="M-13 28H13L0 56Z" fill="${XC.K}"/></g>`)) }),
    // 16 · Fuera del laboratorio: camino al horizonte y robot
    16: () => ({ tint: '#E9EDF7', road: 'night', svg: svg(xbg('#E9EDF7')
      + xg(288, 165, xc(0, -30, 40, XC.Y) + `<path d="M-104 84V10Q-60 -26 -14 6Q30 -30 104 6V84Z" fill="${XC.G}"/><path d="M-34 84Q-20 40 10 34Q30 28 16 6H26Q50 30 30 42Q8 54 28 84Z" fill="#fff"/>`)
      + xg(95, 480, xl('M0 -40V-56', XC.K, 6) + xc(0, -58, 8, XC.A) + xr(-46, -40, 92, 74, XC.P, 14) + xc(-18, -10, 9, '#fff') + xc(18, -10, 9, '#fff') + xl('M-18 16H18', '#fff', 7) + xr(-24, 40, 48, 14, XC.K, 5))) }),
  };
  // Psicoterapias Sistémica y de Pareja: dos motivos por unidad, con los ayudantes xg/xc/xr/xl
  const sip = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})">` + xc(0, -34, 17, c) + `<path d="M-26 34V8Q-26 -12 0 -12T26 8V34Z" fill="${c}"/></g>`;
  const SI = {
    // 1 · De las máquinas a las familias: termostato y engranaje
    1: () => ({ tint: '#EAF2F8', road: 'ruler', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xc(0, 0, 86, XC.P) + xc(0, 0, 66, '#fff') + [-120, -80, -40, 0, 40, 80, 120].map(a => `<g transform="rotate(${a})">` + xl('M0 -58V-46', XC.K, 6) + '</g>').join('') + `<g transform="rotate(40)">` + xl('M0 0V-40', XC.A, 9) + '</g>' + xc(0, 0, 11, XC.K))
      + xg(95, 480, [0, 45, 90, 135].map(a => `<g transform="rotate(${a})">${xr(-9, -50, 18, 100, XC.Y, 4)}</g>`).join('') + xc(0, 0, 36, XC.Y) + xc(0, 0, 14, '#fff'))) }),
    // 2 · La familia vista como un conjunto vivo: móvil colgante y brote
    2: () => ({ tint: '#EDF6F4', road: 'vine', svg: svg(xbg('#EDF6F4')
      + xg(288, 165, xl('M0 -96V-60M-78 -60H78M-78 -60V-14M0 -60V22M78 -60V-14', XC.K, 6) + xc(-78, 10, 26, XC.A) + xr(-26, 22, 52, 52, XC.P, 8) + `<path d="M78 -14L108 38H48Z" fill="${XC.G}"/>`)
      + xg(95, 480, xl('M0 52V-10', XC.G, 9) + `<path d="M0 -4Q-46 -6 -48 -48Q-6 -46 0 -4ZM0 14Q44 12 46 -28Q4 -28 0 14Z" fill="${XC.G}"/>` + xl('M-34 54H34', XC.K, 10))) }),
    // 3 · Lo que decimos y lo que hacemos al decirlo: dos bocadillos y mano
    3: () => ({ tint: '#FDF6E3', road: 'talk', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, `<path d="M-96 -80H34V0H-40L-66 28V0H-96Z" fill="${XC.P}"/><path d="M-30 14H96V84H72V110L46 84H-30Z" fill="${XC.A}"/>` + xl('M-76 -54H14M-76 -28H-16', '#fff', 7) + xl('M2 58Q32 30 64 58', '#fff', 7))
      + xg(95, 480, [-27, -9, 9, 27].map((x, i) => xl(`M${x} 6V${[-34, -48, -46, -30][i]}`, XC.Y, 15)).join('') + xr(-35, -8, 70, 54, XC.Y, 18) + xl('M-30 26L-52 4', XC.Y, 15))) }),
    // 4 · Círculos en lugar de culpables: flechas en círculo y dominó
    4: () => ({ tint: '#EBF5EF', road: 'chain', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, xl('M-66 -34A74 74 0 0 1 60 -44', XC.P, 14) + xl('M70 -24A74 74 0 0 1 8 74', XC.A, 14) + xl('M-22 71A74 74 0 0 1 -74 -10', XC.G, 14) + xl('M34 -48L62 -42L64 -70', XC.P, 11) + xl('M32 50L6 74L34 92', XC.A, 11) + xl('M-94 12L-74 -12L-52 8', XC.G, 11))
      + xg(95, 480, [0, 1, 2].map(i => `<g transform="translate(${-40 + i * 36} 0) rotate(${26 - i * 13})">${xr(-11, -44, 22, 84, XC.V, 4) + xc(0, -22, 5, '#fff') + xc(0, 18, 5, '#fff')}</g>`).join(''))) }),
    // 5 · El doble vínculo: cruce de señales y nudo
    5: () => ({ tint: '#F9EEEA', road: 'rope', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, xl('M0 -88V94', XC.K, 9) + `<path d="M4 -78H72L96 -56L72 -34H4Z" fill="${XC.A}"/><path d="M-4 -20H-72L-96 2L-72 24H-4Z" fill="${XC.P}"/>` + xl('M24 -56H62M-24 2H-62', '#fff', 7))
      + xg(95, 480, xl('M-60 24Q-20 -60 12 -14T-16 26T60 -26', XC.Y, 13) + xl('M-60 -26Q-34 6 -10 6', XC.Y, 13) + xl('M26 24H60', XC.Y, 13))) }),
    // 6 · Etapas, rutas distintas y ambiente en casa: casa y nube con sol
    6: () => ({ tint: '#EFF4EC', road: 'crumbs', svg: svg(xbg('#EFF4EC')
      + xg(288, 165, `<path d="M-96 -10L0 -92L96 -10Z" fill="${XC.A}"/>` + xr(-74, -10, 148, 98, XC.Y, 4) + xr(-18, 30, 36, 58, XC.K, 4) + xr(-58, 14, 28, 28, '#fff', 3) + xr(30, 14, 28, 28, '#fff', 3))
      + xg(95, 480, xc(20, -22, 24, XC.Y) + `<path d="M-46 36Q-66 34 -62 14Q-58 -4 -38 -2Q-28 -28 0 -18Q18 -12 18 4Q44 0 46 20Q46 36 30 36Z" fill="${XC.P}"/>`)) }),
    // 7 · Mapas, cuestionarios y miradas: genograma y lupa
    7: () => ({ tint: '#EAF2F8', road: 'grid', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xl('M-50 -62H50M0 -62V0M-60 0H60M-60 0V34M0 0V34M60 0V34', XC.K, 6) + xr(-74, -86, 48, 48, XC.P, 3) + xc(50, -62, 25, XC.A) + xr(-82, 34, 44, 44, XC.P, 3) + xc(0, 56, 23, XC.A) + xc(0, 56, 13, '#fff') + xr(38, 34, 44, 44, XC.P, 3))
      + xg(95, 480, `<circle cx="-10" cy="-12" r="36" fill="#fff" stroke="${XC.V}" stroke-width="10"/>` + xl('M18 18L52 54', XC.V, 14))) }),
    // 8 · La conversación que ya es tratamiento: tres butacas y signo de pregunta
    8: () => ({ tint: '#F5F0EA', road: 'talk', svg: svg(xbg('#F5F0EA')
      + xg(288, 165, [[-66, 20, XC.P], [66, 20, XC.G], [0, -48, XC.V]].map(([x, y, c]) => sip(x, y, c, 1.05)).join('') + xl('M-34 60Q0 80 34 60M-60 -30L-34 -54M60 -30L34 -54', XC.Y, 7))
      + xg(95, 480, `<path d="M-28 -16Q-28 -46 0 -46T28 -16Q28 0 12 10T0 28" stroke="${XC.A}" stroke-width="13"/>` + xc(0, 50, 9, XC.A))) }),
    // 9 · Cambiar el sentido de lo que ocurre: marco que cambia y caleidoscopio
    9: () => ({ tint: '#F3F1F9', road: 'prism', svg: svg(xbg('#F3F1F9')
      + xg(288, 165, `<rect x="-88" y="-72" width="130" height="110" rx="6" stroke="${XC.K}" stroke-width="10"/><g transform="rotate(12)"><rect x="-30" y="-46" width="124" height="112" rx="6" fill="#fff" stroke="${XC.Y}" stroke-width="12"/><path d="M-16 54L20 4L42 30L58 14L82 54Z" fill="${XC.G}"/></g>` + xc(56, -8, 12, XC.A))
      + xg(95, 480, [XC.P, XC.A, XC.G, XC.Y, XC.V, XC.P].map((c, i) => `<g transform="rotate(${i * 60})"><path d="M0 0L-20 -46L20 -46Z" fill="${c}"/></g>`).join(''))) }),
    // 10 · Tareas, historias y escenas: teatro y libro
    10: () => ({ tint: '#F9EEEA', road: 'ribbon', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, xr(-100, -90, 200, 24, XC.K, 4) + `<path d="M-96 -66H-30Q-34 20 -78 76H-96ZM96 -66H30Q34 20 78 76H96Z" fill="${XC.A}"/>` + sip(-20, 42, XC.P, .8) + sip(26, 42, XC.G, .8) + xr(-100, 74, 200, 16, XC.Y, 3))
      + xg(95, 480, `<path d="M0 -30Q-30 -48 -62 -34V34Q-30 20 0 38Q30 20 62 34V-34Q30 -48 0 -30Z" fill="${XC.P}"/>` + xl('M0 -26V32M-46 -14Q-30 -20 -14 -12M14 -12Q30 -20 46 -14', '#fff', 5))) }),
    // 11 · De Palo Alto a Milán: espejo unidireccional y triángulo
    11: () => ({ tint: '#EDF6F4', road: 'street', svg: svg(xbg('#EDF6F4')
      + xg(288, 165, xr(-8, -92, 16, 184, XC.K, 3) + sip(-60, -4, XC.P, 1.1) + sip(48, -30, XC.G, .85) + sip(84, 34, XC.V, .85) + xl('M-30 -40H-14', XC.Y, 7) + xl('M14 -72H96', XC.Y, 7))
      + xg(95, 480, `<path d="M0 -44L50 38H-50Z" stroke="${XC.K}" stroke-width="8"/>` + xc(0, -44, 17, XC.A) + xc(50, 38, 17, XC.P) + xc(-50, 38, 17, XC.Y))) }),
    // 12 · Breves, colaborativas y en red: escala de diez y red
    12: () => ({ tint: '#FDF6E3', road: 'spread', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, [0, 1, 2, 3, 4].map(i => xr(-100 + i * 41, 60 - i * 34, 35, 28 + i * 34, [XC.P, XC.G, XC.Y, XC.A, XC.V][i], 5)).join('') + xl('M-84 26L62 -96M62 -96L34 -94M62 -96L58 -68', XC.K, 7))
      + xg(95, 480, xl('M0 0L-46 -32M0 0L44 -36M0 0L-34 44M0 0L48 30M-46 -32L44 -36M-34 44L48 30', XC.K, 5) + xc(0, 0, 17, XC.A) + xc(-46, -32, 13, XC.P) + xc(44, -36, 13, XC.G) + xc(-34, 44, 13, XC.Y) + xc(48, 30, 13, XC.V))) }),
    // 13 · ¿Funciona? Gráfico de bosque y balanza
    13: () => ({ tint: '#EAF2F8', road: 'bars', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xl('M0 -92V72', XC.K, 6) + [[-62, XC.G, 30], [-24, XC.P, 40], [14, XC.P, 26]].map(([y, c, w], i) => xl(`M${-40 - w + i * 14} ${y}H${-40 + w + i * 14}`, c, 7) + xr(-51 + i * 14, y - 11, 22, 22, c, 2)).join('') + `<path d="M-66 56L-34 38L-2 56L-34 74Z" fill="${XC.A}"/>` + xl('M-96 88H96', XC.K, 6))
      + xg(95, 480, xl('M0 -46V44M-26 46H26M-48 -28H48', XC.K, 8) + `<path d="M-70 0H-26Q-30 22 -48 22T-70 0ZM26 0H70Q66 22 48 22T26 0Z" fill="${XC.Y}"/>` + xl('M-48 -28L-66 0M-48 -28L-30 0M48 -28L30 0M48 -28L66 0', XC.K, 4))) }),
    // 14 · Qué sostiene y qué desgasta una relación: puente entre dos y gotas
    14: () => ({ tint: '#F9EEEA', road: 'water', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, sip(-74, -8, XC.P, 1) + sip(74, -8, XC.A, 1) + xr(-104, 28, 60, 60, XC.K, 4) + xr(44, 28, 60, 60, XC.K, 4) + xl('M-50 34Q0 -2 50 34', XC.Y, 12) + xl('M-24 24V50M0 18V50M24 24V50M-44 52H44', XC.Y, 6))
      + xg(95, 480, [[-28, 6, XC.P, 1], [22, -14, XC.V, 1.1], [18, 42, XC.P, .7]].map(([x, y, c, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -34Q24 -2 24 10A24 24 0 0 1 -24 10Q-24 -2 0 -34Z" fill="${c}"/>`).join(''))) }),
    // 15 · Tratamientos de pareja con respaldo: dos butacas y anillos
    15: () => ({ tint: '#EBF5EF', road: 'pegs', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, [[-56, XC.G], [56, XC.P]].map(([x, c]) => xc(x, -48, 20, XC.Y) + xr(x - 32, -22, 64, 60, c, 14) + xr(x - 42, 14, 84, 32, c, 10) + xl(`M${x - 28} 48V72M${x + 28} 48V72`, XC.K, 8)).join('') + `<path d="M0 -70Q-22 -90 -20 -104Q-10 -116 0 -102Q10 -116 20 -104Q22 -90 0 -70Z" fill="${XC.A}"/>`)
      + xg(95, 480, `<circle cx="-18" cy="0" r="32" stroke="${XC.Y}" stroke-width="11"/><circle cx="20" cy="0" r="32" stroke="${XC.V}" stroke-width="11"/>`)) }),
    // 16 · Cuando hay miedo, engaño, ruptura o enfermedad: paraguas y teléfono
    16: () => ({ tint: '#E9EDF7', road: 'night', svg: svg(xbg('#E9EDF7')
      + xg(288, 165, `<path d="M-96 0Q-88 -84 0 -88Q88 -84 96 0Q72 -18 48 0Q24 -18 0 0Q-24 -18 -48 0Q-72 -18 -96 0Z" fill="${XC.P}"/>` + xl('M0 -4V70Q0 92 20 90T38 70', XC.K, 9) + sip(-48, 60, XC.G, .8) + xl('M-70 -104L-78 -86M0 -116V-102M70 -104L78 -86', XC.V, 6))
      + xg(95, 480, xr(-28, -54, 56, 108, XC.K, 10) + xr(-21, -40, 42, 74, '#fff', 3) + xl('M0 -22V16M-19 -3H19', XC.A, 11) + xc(0, 44, 5, '#fff'))) }),
  };
  // Tratamientos Cognitivo-Conductuales: dos motivos por unidad, con los ayudantes xg/xc/xr/xl y sip
  const TC = {
    // 1 · De dónde viene la TCC: campana del laboratorio y tres olas
    1: () => ({ tint: '#FDF6E3', road: 'ink', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, `<path d="M-70 44Q-54 30 -52 -14Q-50 -72 0 -76Q50 -72 52 -14Q54 30 70 44Z" fill="${XC.Y}"/>` + xr(-82, 42, 164, 18, XC.K, 8) + xc(0, 74, 15, XC.A) + xc(0, -84, 11, XC.K) + xl('M-90 -40Q-104 -14 -90 12M90 -40Q104 -14 90 12', XC.P, 8))
      + xg(95, 480, [[-26, XC.P], [6, XC.G], [38, XC.V]].map(([y, c]) => xl(`M-62 ${y}Q-42 ${y - 26} -20 ${y}T20 ${y}T62 ${y}`, c, 11)).join(''))) }),
    // 2 · Cómo se enlazan ideas, emociones y actos: tres nodos unidos y capas
    2: () => ({ tint: '#EAF2F8', road: 'chain', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xl('M0 -56L-66 52H66Z', XC.K, 9) + xc(0, -58, 36, XC.P) + xc(-66, 52, 36, XC.A) + xc(66, 52, 36, XC.G) + xl('M-14 -58H14M0 -72V-44', '#fff', 6) + `<path d="M-66 70Q-88 52 -80 40Q-72 34 -66 44Q-60 34 -52 40Q-44 52 -66 70Z" fill="#fff"/>` + xl('M52 52H80M68 40L80 52L68 64', '#fff', 6))
      + xg(95, 480, xr(-54, -44, 108, 24, XC.Y, 6) + xr(-42, -12, 84, 24, XC.A, 6) + xr(-28, 20, 56, 24, XC.V, 6))) }),
    // 3 · Por qué cambia la gente: engranajes y llave
    3: () => ({ tint: '#EDF6F4', road: 'pegs', svg: svg(xbg('#EDF6F4')
      + xg(288, 165, [[-34, -16, 1.15, XC.P], [56, 50, .75, XC.A]].map(([x, y, s, c]) => `<g transform="translate(${x} ${y}) scale(${s})">` + [0, 45, 90, 135].map(a => `<g transform="rotate(${a})">${xr(-11, -58, 22, 116, c, 4)}</g>`).join('') + xc(0, 0, 43, c) + xc(0, 0, 17, '#fff') + '</g>').join(''))
      + xg(95, 480, `<circle cx="-28" cy="-10" r="22" stroke="${XC.Y}" stroke-width="13"/>` + xl('M-6 -4L52 14M34 9L28 28M50 14L44 32', XC.Y, 12))) }),
    // 4 · Una alianza para trabajar: dos personas con un puente y apretón
    4: () => ({ tint: '#EBF5EF', road: 'talk', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, sip(-56, -10, XC.P, 1.5) + sip(56, -10, XC.G, 1.5) + xl('M-28 18Q0 40 28 18', XC.Y, 13) + xr(-92, 56, 184, 16, XC.K, 5) + xl('M-60 72V96M60 72V96', XC.K, 9))
      + xg(95, 480, [[-30, XC.A], [0, XC.Y], [30, XC.P]].map(([x, c], i) => `<circle cx="${x}" cy="${i === 1 ? -20 : 16}" r="26" stroke="${c}" stroke-width="10"/>`).join(''))) }),
    // 5 · Evaluar antes de intervenir: portapapeles y termómetro
    5: () => ({ tint: '#F3F1F9', road: 'ruler', svg: svg(xbg('#F3F1F9')
      + xg(288, 165, xr(-68, -84, 136, 176, XC.V, 12) + xr(-54, -64, 108, 142, '#fff', 5) + xr(-26, -98, 52, 28, XC.K, 7) + [-40, -8, 24, 56].map((y, i) => xr(-42, y - 8, 17, 17, [XC.G, XC.G, XC.A, XC.Y][i], 3) + xl(`M-12 ${y}H40`, XC.K, 6)).join(''))
      + xg(95, 480, xl('M0 -46V22', XC.K, 30) + xl('M0 -46V22', '#fff', 18) + xl('M0 -10V26', XC.A, 10) + xc(0, 36, 25, XC.K) + xc(0, 36, 17, XC.A) + xl('M24 -44H40M24 -22H34M24 0H40', XC.K, 6))) }),
    // 6 · Formular el caso: piezas que encajan y brújula
    6: () => ({ tint: '#F9EEEA', road: 'grid', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, xr(-86, -86, 82, 82, XC.P, 6) + xr(4, -86, 82, 82, XC.Y, 6) + xr(-86, 4, 82, 82, XC.G, 6) + xc(0, -45, 17, XC.P) + xc(-45, 0, 17, XC.G) + `<g transform="translate(14 16) rotate(12)">` + xr(0, 0, 82, 82, XC.A, 6) + xc(0, 41, 16, XC.A) + '</g>')
      + xg(95, 480, xc(0, 0, 50, XC.K) + xc(0, 0, 39, '#fff') + `<path d="M22 -26L9 9L-9 -9Z" fill="${XC.A}"/><path d="M-22 26L9 9L-9 -9Z" fill="${XC.P}"/>`)) }),
    // 7 · El plan y la sesión: reloj de una hora y bandera
    7: () => ({ tint: '#EAF2F8', road: 'trail', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xc(0, 0, 90, XC.K) + xc(0, 0, 77, '#fff') + `<path d="M0 0V-68A68 68 0 1 1 -65 -21Z" fill="${XC.P}"/><path d="M0 0L-65 -21A68 68 0 0 1 0 -68Z" fill="${XC.Y}"/>` + xl('M0 0V-48M0 0L30 20', '#fff', 8) + xc(0, 0, 9, XC.A))
      + xg(95, 480, xl('M-24 -52V52', XC.K, 9) + `<path d="M-20 -50H46L30 -28L46 -6H-20Z" fill="${XC.G}"/>` + xl('M-46 54H12', XC.K, 9))) }),
    // 8 · Cambiar pensamientos: bocadillo de pensamiento que se revisa y matraz
    8: () => ({ tint: '#F5F0EA', road: 'dots', svg: svg(xbg('#F5F0EA')
      + xg(288, 165, `<path d="M-62 32Q-104 26 -94 -14Q-92 -48 -56 -46Q-36 -88 8 -74Q50 -86 66 -48Q104 -42 94 -6Q96 30 58 32Z" fill="${XC.P}"/>` + xc(-50, 58, 14, XC.P) + xc(-76, 84, 9, XC.P) + xl('M-52 -14Q-34 -34 -16 -14T18 -14', '#fff', 7) + xl('M30 -14L42 0L64 -28', XC.Y, 10))
      + xg(95, 480, `<path d="M-14 -50H14V-16L46 40Q48 52 34 52H-34Q-48 52 -46 40L-14 -16Z" fill="${XC.G}"/>` + xl('M-22 -52H22', XC.K, 9) + xc(-12, 28, 7, '#fff') + xc(12, 14, 5, '#fff') + xc(16, 36, 6, '#fff'))) }),
    // 9 · Acercarse a lo que da miedo: escalera hacia la puerta y araña
    9: () => ({ tint: '#E9EDF7', road: 'pegs', svg: svg(xbg('#E9EDF7')
      + xg(288, 165, [0, 1, 2, 3].map(i => xr(-100 + i * 36, 66 - i * 28, 40, 28 + i * 28, [XC.G, XC.G, XC.Y, XC.Y][i], 3)).join('') + xr(44, -94, 56, 188, XC.A, 4) + xc(56, 6, 6, '#fff') + sip(-46, 0, XC.P, .95))
      + xg(95, 480, xl('M0 -58V-20', XC.K, 4) + xl('M-12 0L-46 -22M-12 8L-52 8M-12 16L-44 40M12 0L46 -22M12 8L52 8M12 16L44 40', XC.K, 6) + xc(0, 10, 23, XC.V) + xc(0, -16, 13, XC.V) + xc(-5, -18, 3, '#fff') + xc(5, -18, 3, '#fff'))) }),
    // 10 · Cambiar lo que se hace: agenda semanal y zapatilla
    10: () => ({ tint: '#EBF5EF', road: 'crumbs', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, xr(-92, -78, 184, 162, XC.K, 12) + xr(-80, -40, 160, 112, '#fff', 4) + xl('M-50 -92V-66M50 -92V-66', XC.Y, 12) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => xr(-68 + (i % 4) * 36, -28 + Math.floor(i / 4) * 48, 28, 36, [XC.G, '#D5DCE0', XC.P, XC.G, XC.Y, XC.G, '#D5DCE0', XC.A][i], 4)).join(''))
      + xg(95, 480, `<path d="M-52 -26H-14Q-8 -2 22 2Q52 6 52 26H-52Z" fill="${XC.A}"/>` + xr(-54, 26, 108, 13, XC.K, 6) + xl('M-10 -12L4 -20M2 -2L16 -10', '#fff', 5))) }),
    // 11 · Que el cambio dure: árbol con raíces y boya
    11: () => ({ tint: '#EFF4EC', road: 'vine', svg: svg(xbg('#EFF4EC')
      + xg(288, 165, xc(-38, -34, 40, XC.G) + xc(38, -34, 40, XC.G) + xc(0, -62, 42, XC.G) + xl('M0 -30V46M0 0L-24 -20M0 12L26 -14', XC.K, 13) + xl('M0 46Q-14 62 -52 64M0 46Q14 62 52 64M0 46V90M-24 60L-34 86M24 60L34 86', XC.Y, 8))
      + xg(95, 480, `<circle r="36" stroke="${XC.A}" stroke-width="22"/>` + [0, 90, 180, 270].map(a => `<g transform="rotate(${a})">` + xl('M0 -46V-27', '#fff', 14) + '</g>').join(''))) }),
    // 12 · ¿Funciona? Leer la evidencia: pirámide y lupa sobre barras
    12: () => ({ tint: '#EAF2F8', road: 'bars', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, `<path d="M0 -92L28 -42H-28Z" fill="${XC.A}"/><path d="M-34 -32H34L58 12H-58Z" fill="${XC.Y}"/><path d="M-64 22H64L100 82H-100Z" fill="${XC.P}"/>`)
      + xg(95, 480, `<circle cx="-8" cy="-10" r="40" fill="#fff" stroke="${XC.K}" stroke-width="9"/>` + xr(-30, -4, 11, 18, XC.G, 2) + xr(-14, -20, 11, 34, XC.P, 2) + xr(2, -30, 11, 44, XC.V, 2) + xl('M24 22L52 52', XC.K, 13))) }),
    // 13 · Depresión en adultos: nube que se abre y maceta con brote
    13: () => ({ tint: '#EDF1F6', road: 'water', svg: svg(xbg('#EDF1F6')
      + xg(288, 165, xc(44, -44, 36, XC.Y) + [0, 45, 90, 315].map(a => `<g transform="translate(44 -44) rotate(${a})">` + xl('M0 -48V-62', XC.Y, 8) + '</g>').join('') + `<path d="M-60 42Q-98 38 -90 4Q-84 -24 -54 -20Q-38 -56 0 -40Q30 -46 38 -16Q74 -14 72 16Q70 42 42 42Z" fill="${XC.P}"/>` + xl('M-48 60L-56 82M-10 60L-18 82M28 60L20 82', XC.P, 8))
      + xg(95, 480, `<path d="M-34 6H34L24 52H-24Z" fill="${XC.A}"/>` + xl('M0 4V-30', XC.G, 8) + `<path d="M0 -22Q-34 -24 -36 -54Q-4 -52 0 -22ZM0 -12Q30 -14 34 -40Q4 -40 0 -12Z" fill="${XC.G}"/>`)) }),
    // 14 · Fobias, ansiedad social y pánico: vagón de metro y micrófono
    14: () => ({ tint: '#F9EEEA', road: 'ecg', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, xr(-76, -86, 152, 150, XC.A, 24) + xr(-58, -56, 52, 54, '#fff', 6) + xr(6, -56, 52, 54, '#fff', 6) + xr(-32, -78, 64, 13, XC.Y, 4) + xc(-46, 32, 11, XC.Y) + xc(46, 32, 11, XC.Y) + xl('M-44 66L-66 94M44 66L66 94M-58 84H58', XC.K, 8))
      + xg(95, 480, xr(-19, -56, 38, 66, XC.P, 19) + xl('M-34 -10Q-32 26 0 26T34 -10M0 26V50M-22 52H22', XC.K, 8) + xl('M-8 -34H8M-8 -18H8', '#fff', 5))) }),
    // 15 · Preocupación, obsesiones, trauma, sueño y psicosis: luna con espiral y candado
    15: () => ({ tint: '#E9EDF7', road: 'night', svg: svg(xbg('#E9EDF7')
      + xg(288, 165, `<path d="M10 -90A86 86 0 1 0 86 34A68 68 0 0 1 10 -90Z" fill="${XC.Y}"/>` + xl('M58 -34Q58 -44 48 -44Q34 -44 34 -28Q34 -8 56 -8Q82 -8 82 -36Q82 -68 50 -68', XC.V, 8) + xc(94, 66, 6, XC.P) + xc(-92, -76, 6, XC.P))
      + xg(95, 480, xl('M-20 -8V-28Q-20 -50 0 -50T20 -28V-8', XC.K, 11) + xr(-36, -10, 72, 58, XC.A, 9) + xc(0, 14, 8, '#fff') + xl('M0 18V32', '#fff', 7))) }),
    // 16 · Infancia y adolescencia: cometa y bloques
    16: () => ({ tint: '#FDF6E3', road: 'ribbon', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, `<path d="M20 -92L74 -28L20 50L-34 -28Z" fill="${XC.P}"/><path d="M20 -92L74 -28H20Z" fill="${XC.Y}"/><path d="M20 50L-34 -28H20Z" fill="${XC.A}"/>` + xl('M20 50Q-10 70 -30 62T-70 84T-100 74', XC.K, 6) + [[-28, 62], [-68, 82]].map(([x, y]) => `<path d="M${x} ${y}L${x - 14} ${y - 12}V${y + 12}ZM${x} ${y}L${x + 14} ${y - 12}V${y + 12}Z" fill="${XC.G}"/>`).join(''))
      + xg(95, 480, xr(-50, 4, 46, 46, XC.G, 6) + xr(4, 4, 46, 46, XC.V, 6) + xr(-23, -48, 46, 46, XC.A, 6) + xc(-27, 27, 10, '#fff') + xl('M18 27H36M27 18V36', '#fff', 6) + `<path d="M0 -38L11 -16H-11Z" fill="#fff"/>`)) }),
  };
  // ===== Neuropsicología Clínica Infantil =====
  const nbrain = (c, c2) => `<path d="M-70 10Q-84 -30 -50 -52Q-24 -78 12 -66Q52 -70 66 -36Q90 -8 66 20Q56 42 26 38Q6 50 -20 40Q-58 46 -70 10Z" fill="${c}"/>` + xl('M-46 -10Q-26 -34 -4 -16M8 -44Q26 -22 46 -34M-30 18Q-6 2 14 18M34 4Q46 -8 58 2', c2 || '#fff', 6);
  const NN = {
    // 1 · Un niño no es un adulto pequeño: regla de altura con dos figuras y lupa
    1: () => ({ tint: '#EEF3F8', road: 'ruler', svg: svg(xbg('#EEF3F8')
      + pers(262, 200, 2.5, XC.P, .5) + pers(338, 226, 1.4, XC.A, .5) + xg(376, 166, xl('M0 -84V84M-12 -84H0M-8 -42H0M-12 0H0M-8 42H0M-12 84H0', XC.K, 5))
      + xg(95, 480, `<circle cx="-10" cy="-12" r="38" fill="#fff" stroke="${XC.V}" stroke-width="10"/>` + xl('M18 18L52 52', XC.V, 14) + xt(-10, 4, '?', XC.A, 46))) }),
    // 2 · Cómo se construye un cerebro: cerebro con andamio y ladrillos
    2: () => ({ tint: '#FBF3E6', road: 'axon', svg: svg(xbg('#FBF3E6')
      + xg(285, 160, nbrain(XC.A)) + xg(285, 170, xl('M-96 -84V92M96 -84V92M-96 -40H-74M74 -40H96M-96 64H96M-96 92L-60 64M96 92L60 64', XC.K, 6))
      + xg(95, 480, [[-60, 20], [-14, 20], [32, 20], [-38, -8], [8, -8], [-14, -36]].map(([x, y], i) => xr(x, y, 42, 24, [XC.Y, XC.P, XC.G][i % 3], 4)).join(''))) }),
    // 3 · Plasticidad y períodos sensibles: ventana abierta y brote
    3: () => ({ tint: '#EDF4F1', road: 'vine', svg: svg(xbg('#EDF4F1')
      + xg(290, 165, xr(-60, -80, 120, 160, '#fff', 6) + xc(18, -34, 22, XC.Y) + `<rect x="-60" y="-80" width="120" height="160" rx="6" stroke="${XC.P}" stroke-width="9"/><path d="M-60 -80L-98 -58V98L-60 80Z" fill="${XC.P}"/><path d="M60 -80L98 -58V98L60 80Z" fill="${XC.P}"/>` + xl('M-60 0H60', XC.P, 6))
      + xg(95, 480, `<path d="M0 50V-10" stroke="${XC.G}" stroke-width="7"/><path d="M0 4Q-44 -6 -44 -44Q-4 -40 0 4Z" fill="${XC.G}"/><path d="M0 -10Q34 -24 38 -58Q4 -50 0 -10Z" fill="${XC.G}"/>` + xr(-34, 46, 68, 16, XC.A, 6))) }),
    // 4 · Cómo crecen las funciones: huellas que suben y cubos
    4: () => ({ tint: '#F4EFF8', road: 'crumbs', svg: svg(xbg('#F4EFF8')
      + [[228, 250, .8], [268, 214, .95], [306, 166, 1.1], [342, 106, 1.3]].map(([x, y, s], i) => xg(x, y, `<ellipse rx="13" ry="20" fill="${[XC.G, XC.Y, XC.A, XC.V][i]}"/>` + [-12, -4, 4, 12].map((q, j) => xc(q, -28 + Math.abs(j - 1.2) * 3, 4.5, [XC.G, XC.Y, XC.A, XC.V][i])).join(''), s, 28)).join('')
      + xg(95, 480, xr(-54, 0, 50, 50, XC.P, 7) + xr(4, 0, 50, 50, XC.A, 7) + xr(-25, -56, 50, 50, XC.Y, 7) + xt(-29, 36, 'A', '#fff', 30) + xt(29, 36, 'B', '#fff', 30) + xt(0, -20, '1', '#fff', 30))) }),
    // 5 · Evaluar a un niño: cuaderno con dibujo y lápices
    5: () => ({ tint: '#FCF5E4', road: 'dots', svg: svg(xbg('#FCF5E4')
      + xg(290, 165, xr(-76, -88, 152, 176, '#fff', 8) + `<rect x="-76" y="-88" width="152" height="176" rx="8" stroke="${XC.P}" stroke-width="7"/>` + xc(44, -56, 15, XC.Y) + xl('M-44 62V8L0 -32L44 8V62ZM-12 62V30H12V62', XC.A, 6))
      + xg(95, 480, [-30, 0, 30].map((x, i) => `<g transform="rotate(${x * .6})">` + xr(x - 9, -46, 18, 84, [XC.G, XC.V, XC.A][i], 3) + `<path d="M${x - 9} -46L${x} -66L${x + 9} -46Z" fill="${XC.K}"/></g>`).join(''))) }),
    // 6 · Interpretar y contar: curva normal con marca e informe
    6: () => ({ tint: '#EAF3F6', road: 'bars', svg: svg(xbg('#EAF3F6')
      + xg(285, 170, `<path d="M-100 60C-50 60 -44 -70 0 -70C44 -70 50 60 100 60Z" fill="${XC.P}"/>` + xl('M-108 60H108', XC.K, 6) + xl('M-40 82V20', XC.A, 7) + xl('M-62 82H-18', XC.A, 7))
      + xg(95, 480, xr(-40, -56, 80, 108, '#fff', 7) + `<rect x="-40" y="-56" width="80" height="108" rx="7" stroke="${XC.V}" stroke-width="7"/>` + xl('M-22 -32H22M-22 -10H22M-22 12H4', XC.K, 6) + xl('M6 30L16 40L34 18', XC.G, 7))) }),
    // 7 · Mirar el cerebro infantil: escáner con cerebro y trazado
    7: () => ({ tint: '#E9EFF7', road: 'scan', svg: svg(xbg('#E9EFF7')
      + xg(288, 165, `<circle r="92" fill="#fff" stroke="${XC.P}" stroke-width="16"/>` + nbrain(XC.V))
      + xg(95, 480, xr(-70, -44, 140, 88, XC.K, 10) + xl('M-58 0H-34L-24 -24L-10 26L4 -14L14 0H58', XC.Y, 6))) }),
    // 8 · Nacer antes o nacer difícil: incubadora con bebé y calendario
    8: () => ({ tint: '#FBF0EA', road: 'ecg', svg: svg(xbg('#FBF0EA')
      + xg(285, 165, `<path d="M-90 20V-30Q-90 -74 -46 -74H46Q90 -74 90 -30V20Z" fill="#fff" stroke="${XC.P}" stroke-width="8"/>` + xc(-42, -8, 19, XC.A) + `<path d="M-22 12Q-18 -20 20 -16Q58 -14 62 12Z" fill="${XC.Y}"/>` + xr(-96, 20, 192, 22, XC.P, 6) + xl('M-60 42V88M60 42V88', XC.K, 9))
      + xg(95, 480, xr(-50, -44, 100, 92, '#fff', 8) + `<rect x="-50" y="-44" width="100" height="92" rx="8" stroke="${XC.G}" stroke-width="7"/>` + xr(-50, -44, 100, 22, XC.G, 6) + xt(0, 30, '37', XC.K, 42))) }),
    // 9 · Lo que llega al cerebro: gota sobre papel y copa tachada
    9: () => ({ tint: '#F3EFF7', road: 'water', svg: svg(xbg('#F3EFF7')
      + xg(290, 165, `<path d="M0 -92Q44 -30 44 6A44 44 0 0 1 -44 6Q-44 -30 0 -92Z" fill="${XC.A}"/>` + xr(-80, 66, 160, 30, '#fff', 5) + [-48, -16, 16, 48].map(x => xc(x, 81, 10, XC.A)).join(''))
      + xg(95, 480, `<path d="M-26 -46H26L20 -8Q0 14 -20 -8Z" fill="${XC.V}"/>` + xl('M0 6V38M-20 40H20', XC.V, 7) + `<circle r="62" stroke="${XC.K}" stroke-width="9"/>` + xl('M-44 -44L44 44', XC.K, 9))) }),
    // 10 · Síndromes con nombre: cromosomas y hélice
    10: () => ({ tint: '#ECEEF8', road: 'dna', svg: svg(xbg('#ECEEF8')
      + `<g opacity=".5">${chromosome(236, 130, 1.2, -14, XC.P)}${chromosome(294, 176, 1.2, 10, XC.A)}${chromosome(350, 122, 1.2, 22, XC.V)}</g>`
      + `<g opacity=".5">${helix(40, 540, 150, -.95, 18, XC.G, XC.Y, true)}</g>`) }),
    // 11 · Discapacidad intelectual y lenguaje: bocadillo con pictogramas y piezas que encajan
    11: () => ({ tint: '#EDF5F1', road: 'talk', svg: svg(xbg('#EDF5F1')
      + bubble(200, 86, 176, 112, XC.P, .5) + xg(288, 142, xr(-68, -24, 40, 48, '#fff', 6) + xr(-20, -24, 40, 48, '#fff', 6) + xr(28, -24, 40, 48, '#fff', 6) + xc(-48, 0, 11, XC.Y) + `<path d="M-12 12L0 -14L12 12Z" fill="${XC.A}"/>` + xr(38, -10, 20, 20, XC.G, 4))
      + xg(95, 480, [0, 1, 2].map(i => xr(-60 + i * 8, 24 - i * 34, 120 - i * 16, 28, [XC.V, XC.G, XC.Y][i], 6)).join('') + pers(0, -62, .8, XC.A, 1))) }),
    // 12 · TDAH, movimiento y tics: ojo que parpadea, chispa y bicicleta
    12: () => ({ tint: '#FCF5E4', road: 'wave', svg: svg(xbg('#FCF5E4')
      + xg(285, 150, `<path d="M20 -80L-34 6H2L-16 84L44 -20H8Z" fill="${XC.Y}" stroke="${XC.K}" stroke-width="5"/>` + xl('M-84 -40Q-64 -60 -52 -34M-92 10Q-70 -8 -58 14M64 -50Q84 -66 92 -40M62 24Q82 8 94 32', XC.A, 7))
      + xg(95, 485, `<circle cx="-38" cy="18" r="26" stroke="${XC.P}" stroke-width="7"/><circle cx="40" cy="18" r="26" stroke="${XC.P}" stroke-width="7"/>` + xl('M-38 18L-16 -22H24L0 18ZM0 18L-22 -34H-32M40 18L22 -34H36', XC.G, 7))) }),
    // 13 · Autismo: cesta de Sally con canica e infinito
    13: () => ({ tint: '#F4EFF8', road: 'ribbon', svg: svg(xbg('#F4EFF8')
      + xg(285, 170, `<path d="M-70 0H70L54 66H-54Z" fill="${XC.Y}"/>` + xl('M-50 0Q-46 -66 0 -66Q46 -66 50 0', XC.K, 8) + xl('M-60 24H60M-56 46H56', '#fff', 5) + xc(-94, 52, 14, XC.A))
      + xg(95, 480, xl('M0 0C-24 -40 -66 -40 -66 0C-66 40 -24 40 0 0C24 -40 66 -40 66 0C66 40 24 40 0 0', XC.V, 14))) }),
    // 14 · Leer, escribir y calcular: libro abierto con letras y ábaco
    14: () => ({ tint: '#EEF3F8', road: 'pegs', svg: svg(xbg('#EEF3F8')
      + xg(285, 180, `<path d="M0 -50Q-44 -74 -92 -56V52Q-44 36 0 58Q44 36 92 52V-56Q44 -74 0 -50Z" fill="#fff" stroke="${XC.P}" stroke-width="8"/>` + xl('M0 -50V58', XC.P, 6) + xt(-46, 14, 'm', XC.A, 50) + xt(46, 14, 'a', XC.G, 50)) + xg(285, 90, xt(-34, 0, 's', XC.V, 32) + xt(24, -10, 'o', XC.Y, 32))
      + xg(95, 480, `<rect x="-56" y="-50" width="112" height="100" rx="8" stroke="${XC.K}" stroke-width="8"/>` + [-26, 0, 26].map((y, i) => xl(`M-52 ${y}H52`, XC.K, 4) + [0, 1, 2, 3].map(j => xc(-38 + j * 19 + (j > i ? 18 : 0), y, 9, [XC.A, XC.G, XC.V][i])).join('')).join(''))) }),
    // 15 · Daño cerebral adquirido: casco y botiquín
    15: () => ({ tint: '#FBF0EA', road: 'nerve', svg: svg(xbg('#FBF0EA')
      + xg(285, 165, `<path d="M-90 30Q-94 -74 4 -76Q92 -74 94 22Z" fill="${XC.A}"/>` + xl('M-50 -30Q-40 -50 -20 -56M0 -26Q4 -46 20 -56M44 -20Q46 -36 54 -44', '#fff', 10) + xl('M-90 30H94', XC.K, 9) + xl('M-60 34Q-40 88 -4 84Q24 80 40 34', XC.K, 6))
      + xg(95, 480, xr(-58, -34, 116, 82, '#fff', 10) + `<rect x="-58" y="-34" width="116" height="82" rx="10" stroke="${XC.P}" stroke-width="8"/>` + xl('M-22 -36V-52H22V-36', XC.P, 8) + xl('M0 -14V28M-21 7H21', XC.G, 14))) }),
    // 16 · Rehabilitar creciendo: escalera hacia la meta y mochila
    16: () => ({ tint: '#EEF6F0', road: 'trail', svg: svg(xbg('#EEF6F0')
      + xg(285, 175, [0, 1, 2, 3].map(i => xr(-90 + i * 45, 54 - i * 34, 46, 34 + i * 34, [XC.P, XC.G, XC.Y, XC.A][i], 4)).join('') + xl('M66 -50V-108', XC.K, 6) + `<path d="M68 -108L108 -94L68 -78Z" fill="${XC.V}"/>` + pers(-22, 2, .8, XC.K, 1))
      + xg(95, 480, `<path d="M-46 50V-16Q-46 -58 0 -58Q46 -58 46 -16V50Q46 58 38 58H-38Q-46 58 -46 50Z" fill="${XC.P}"/>` + xr(-30, 6, 60, 38, XC.Y, 8) + xl('M-16 -58Q-14 -76 0 -76Q14 -76 16 -58M-26 -20H26', XC.K, 6))) })
  };
  // ---------- Neuropsicología Clínica en Adultos ----------
  const nbr = (c, s) => `<g transform="scale(${s || 1})"><path d="M-80 12Q-94 -28 -62 -50Q-40 -80 4 -74Q52 -80 76 -44Q98 -14 80 14Q72 36 44 34Q40 52 20 50L14 78H-4L-6 46Q-32 58 -50 36Q-76 36 -80 12Z" fill="${c}"/></g>`;
  const NA = {
    // 1 · De dónde viene: cerebro con lóbulos y libro antiguo
    1: () => ({ tint: '#F5F0EA', road: 'ink', svg: svg(xbg('#F5F0EA')
      + xg(288, 165, nbr(XC.P, 1.15) + xl('M-4 -78Q-16 -34 4 6M-62 10Q-20 -14 38 2', '#fff', 6) + xc(-38, -18, 17, XC.A))
      + xg(95, 480, `<path d="M0 -26Q-26 -44 -58 -34V34Q-26 24 0 42Q26 24 58 34V-34Q26 -44 0 -26Z" fill="${XC.Y}"/>` + xl('M0 -24V40', XC.K, 6) + xl('M-44 -14Q-28 -18 -14 -10M-44 6Q-28 2 -14 10M14 -10Q28 -18 44 -14M14 10Q28 2 44 6', '#fff', 5))) }),
    // 2 · Ver el cerebro por dentro: escáner y trazado
    2: () => ({ tint: '#EAF2F8', road: 'scan', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, xc(0, -6, 92, XC.K) + xc(0, -6, 56, '#fff') + nbr(XC.A, .5) + xr(-96, 66, 192, 20, XC.P, 8))
      + xg(95, 480, xr(-60, -44, 120, 88, XC.G, 10) + xl('M-46 0H-24L-14 -24L2 26L14 -10L22 0H46', '#fff', 7))) }),
    // 3 · El ictus y sus huellas: arteria con un trombo y reloj
    3: () => ({ tint: '#F9EEEA', road: 'vessel', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, xl('M-20 96V10Q-20 -20 -60 -40L-88 -86M-20 10Q-16 -24 34 -36L84 -84M34 -36L92 -20', XC.A, 25) + xc(6, -27, 20, XC.K) + xc(80, 48, 7, XC.A) + xc(56, 74, 5, XC.A))
      + xg(95, 480, xc(0, 0, 52, XC.P) + xc(0, 0, 40, '#fff') + xl('M0 0V-26M0 0L20 10', XC.K, 8))) }),
    // 4 · Traumatismo craneoencefálico: casco de moto y ondas de golpe
    4: () => ({ tint: '#FDF6E3', road: 'crumbs', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, `<path d="M-82 44Q-98 -76 0 -82Q92 -78 86 10L84 60H26Q8 60 6 42H-82Z" fill="${XC.A}"/><path d="M8 -28H84Q90 -4 85 20H24Q8 16 8 -28Z" fill="${XC.K}"/>` + xl('M-60 -28Q-44 -56 -14 -62', '#fff', 8))
      + xg(95, 480, [18, 36, 54].map((r, i) => `<circle r="${r}" stroke="${[XC.A, XC.Y, XC.P][i]}" stroke-width="9" fill="none"/>`).join(''))) }),
    // 5 · Otras causas: virus y placa de mielina
    5: () => ({ tint: '#EBF5EF', road: 'dots', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a})">` + xl('M0 -50V-80', XC.G, 9) + xc(0, -86, 11, XC.G) + '</g>').join('') + xc(0, 0, 57, XC.G) + xc(-18, -14, 12, '#fff') + xc(20, 6, 9, '#fff') + xc(-6, 26, 7, '#fff'))
      + xg(95, 480, xl('M-66 0H66', XC.K, 7) + xr(-60, -17, 30, 34, XC.Y, 12) + xr(-24, -17, 30, 34, XC.Y, 12) + xr(34, -17, 30, 34, XC.Y, 12) + xc(20, -14, 5, XC.A) + xc(22, 14, 4, XC.A))) }),
    // 6 · Evaluar a una persona: conversación y hoja con perfil
    6: () => ({ tint: '#F3F1F9', road: 'ruler', svg: svg(xbg('#F3F1F9')
      + xg(288, 165, xr(-70, -88, 140, 176, XC.V, 12) + xr(-56, -66, 112, 140, '#fff', 5) + xl('M-42 40L-22 -6L0 14L20 -34L42 -14', XC.P, 7) + [[-42, 40], [-22, -6], [0, 14], [20, -34], [42, -14]].map(([x, y]) => xc(x, y, 8, XC.A)).join('') + xr(-26, -100, 52, 26, XC.K, 7))
      + xg(95, 480, sip(-32, 12, XC.P, 1.15) + sip(32, 12, XC.G, 1.15) + xc(-10, -46, 6, XC.Y) + xc(8, -46, 6, XC.Y) + xc(26, -46, 6, XC.Y))) }),
    // 7 · Dos hemisferios: vista superior unida por el cuerpo calloso y dos manos en balanza
    7: () => ({ tint: '#EAF2F8', road: 'chain', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, `<path d="M-8 -88Q-78 -86 -82 -4Q-80 82 -8 86Z" fill="${XC.P}"/><path d="M8 -88Q78 -86 82 -4Q80 82 8 86Z" fill="${XC.A}"/>` + xr(-22, -16, 44, 32, XC.Y, 8) + xl('M-62 -26Q-44 -40 -30 -26M-64 22Q-46 8 -30 26M62 -26Q44 -40 30 -26M64 22Q46 8 30 26', '#fff', 6))
      + xg(95, 480, xc(-26, 0, 30, XC.G) + xc(26, 0, 30, XC.V) + xl('M-38 0H-14M14 0H38M26 -12V12', '#fff', 7))) }),
    // 8 · Las afasias: bocadillos, uno entrecortado
    8: () => ({ tint: '#FDF6E3', road: 'talk', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, `<path d="M-90 -76H46Q60 -76 60 -62V-10Q60 4 46 4H-40L-66 30V4H-76Q-90 4 -90 -10V-62Q-90 -76 -76 -76Z" fill="${XC.P}"/>` + xl('M-68 -48H-48M-24 -48H-8M20 -48H36M-68 -24H-60M-32 -24H-6', '#fff', 8) + `<path d="M-14 26H82Q94 26 94 38V74Q94 86 82 86H66V104L46 86H-14Q-26 86 -26 74V38Q-26 26 -14 26Z" fill="${XC.G}"/>` + xc(10, 56, 8, '#fff') + xc(34, 56, 8, '#fff') + xc(58, 56, 8, '#fff'))
      + xg(95, 480, `<path d="M-50 -8Q-24 -34 0 -18Q24 -34 50 -8Q24 34 0 34T-50 -8Z" fill="${XC.A}"/>` + xl('M-42 -6Q-16 2 0 -4Q16 2 42 -6', '#fff', 6))) }),
    // 9 · Leer, escribir y calcular: página, lápiz y ábaco
    9: () => ({ tint: '#EDF6F4', road: 'grid', svg: svg(xbg('#EDF6F4')
      + xg(288, 165, xr(-76, -84, 124, 168, XC.K, 8) + xr(-66, -74, 104, 148, '#fff', 4) + xl('M-50 -48H22M-50 -22H8M-50 4H22M-50 30H-14', XC.P, 7) + `<g transform="translate(46 34) rotate(35)">` + xr(-12, -76, 24, 104, XC.Y, 3) + `<path d="M-12 28H12L0 56Z" fill="${XC.K}"/>` + xr(-12, -88, 24, 16, XC.A, 4) + '</g>')
      + xg(95, 480, xl('M-54 -48V48M54 -48V48M-54 -28H54M-54 0H54M-54 28H54', XC.K, 6) + [[-34, -28, XC.A], [-14, -28, XC.A], [30, -28, XC.A], [-34, 0, XC.G], [16, 0, XC.G], [36, 0, XC.G], [-8, 28, XC.V], [34, 28, XC.V]].map(([x, y, c]) => xc(x, y, 10, c)).join(''))) }),
    // 10 · Recordar después de una lesión: fotografías y espejo con estrella
    10: () => ({ tint: '#F9EEEA', road: 'trail', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, `<g transform="rotate(-12) translate(-26 -8)">` + xr(-56, -66, 112, 132, XC.K, 5) + xr(-48, -58, 96, 92, XC.P, 3) + sip(0, 10, '#fff', 1) + `</g><g transform="rotate(10) translate(34 22)" opacity=".85">` + xr(-52, -60, 104, 124, XC.Y, 5) + xr(-44, -52, 88, 86, '#fff', 3) + '</g>')
      + xg(95, 480, xl('M0 -52L14 -18L50 -16L22 8L32 44L0 24L-32 44L-22 8L-50 -16L-14 -18Z', XC.V, 9) + xl('M0 -30L7 -8L28 -6', XC.A, 5))) }),
    // 11 · Ver, oír y tocar sin reconocer: ojo con llave y oreja
    11: () => ({ tint: '#EAF2F8', road: 'dots', svg: svg(xbg('#EAF2F8')
      + xg(288, 165, `<path d="M-98 -20Q0 -106 98 -20Q0 66 -98 -20Z" fill="${XC.P}"/>` + xc(0, -20, 40, '#fff') + xc(0, -20, 26, XC.K) + xc(9, -30, 7, '#fff') + `<circle cx="-44" cy="74" r="15" stroke="${XC.Y}" stroke-width="10" fill="none"/>` + xl('M-28 74H56M34 74V92M52 74V90', XC.Y, 10))
      + xg(95, 480, xl('M-26 -4Q-30 -48 6 -50Q42 -48 38 -10Q34 12 16 24Q14 50 -8 48', XC.A, 12) + xl('M-6 -8Q-4 -28 8 -28Q22 -26 16 -8Q10 0 4 10', XC.A, 8))) }),
    // 12 · Espacio, gesto y conciencia: reloj con las horas a un lado y cepillo
    12: () => ({ tint: '#EBF5EF', road: 'pegs', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, xc(0, 0, 92, XC.K) + xc(0, 0, 79, '#fff') + `<path d="M0 -79A79 79 0 0 0 0 79Z" fill="#D5DCE0"/>` + [-80, -57, -34, -11, 11, 34, 57, 80].map(a => { const r = a * Math.PI / 180; return xc(f(Math.cos(r) * 60), f(Math.sin(r) * 60), 6, XC.A); }).join('') + xl('M0 0V-42M0 0L30 12', XC.P, 8))
      + xg(95, 480, `<g transform="rotate(-28)">` + xr(-62, -7, 124, 15, XC.G, 7) + [0, 1, 2, 3].map(i => xr(22 + i * 10, -28, 7, 22, XC.P, 2)).join('') + '</g>')) }),
    // 13 · Dirigir la conducta: volante y cruce de caminos
    13: () => ({ tint: '#FDF6E3', road: 'trail', svg: svg(xbg('#FDF6E3')
      + xg(288, 165, `<circle r="80" stroke="${XC.K}" stroke-width="20" fill="none"/>` + xl('M-74 -8H-24M74 -8H24M0 26V74', XC.K, 16) + xc(0, 2, 31, XC.A) + xl('M-12 2H12', '#fff', 7))
      + xg(95, 480, xl('M0 -54V54', XC.K, 9) + `<path d="M4 -46H38L54 -32L38 -18H4Z" fill="${XC.G}"/><path d="M-4 -10H-38L-54 4L-38 18H-4Z" fill="${XC.P}"/>`)) }),
    // 14 · Del olvido cotidiano al alzhéimer: calendario con hojas que vuelan y gafas
    14: () => ({ tint: '#F3F1F9', road: 'night', svg: svg(xbg('#F3F1F9')
      + xg(288, 165, xr(-84, -58, 140, 144, XC.V, 10) + xr(-72, -24, 116, 98, '#fff', 4) + xl('M-52 -72V-44M24 -72V-44', XC.K, 11) + [0, 1, 2, 3, 4, 5].map(i => xr(-60 + (i % 3) * 34, -12 + Math.floor(i / 3) * 40, 24, 26, [XC.P, XC.P, '#D5DCE0', XC.Y, '#D5DCE0', '#D5DCE0'][i], 3)).join('') + `<g transform="translate(76 -58) rotate(24)">` + xr(-15, -17, 30, 34, XC.A, 3) + `</g><g transform="translate(94 -4) rotate(-18)">` + xr(-11, -12, 22, 25, XC.Y, 3) + '</g>')
      + xg(95, 480, `<circle cx="-29" r="22" stroke="${XC.K}" stroke-width="8" fill="#fff"/><circle cx="29" r="22" stroke="${XC.K}" stroke-width="8" fill="#fff"/>` + xl('M-7 -2Q0 -8 7 -2M-51 -4L-62 -14M51 -4L62 -14', XC.K, 7))) }),
    // 15 · Otras demencias: cuatro siluetas de cerebro y zapatos en marcha
    15: () => ({ tint: '#EDF1F6', road: 'water', svg: svg(xbg('#EDF1F6')
      + xg(288, 165, [[-48, -48, XC.P], [48, -48, XC.A], [-48, 44, XC.Y], [48, 44, XC.G]].map(([x, y, c]) => `<g transform="translate(${x} ${y})">${nbr(c, .5)}</g>`).join('') + xc(-72, -52, 8, '#fff') + xc(72, -50, 8, '#fff') + xc(-46, 40, 8, '#fff') + xc(26, 40, 5, '#fff') + xc(56, 34, 5, '#fff') + xc(66, 48, 5, '#fff'))
      + xg(95, 480, [[-34, 20, 0], [-2, 26, 0], [6, -34, 0], [38, -28, 0]].map(([x, y, a], i) => `<g transform="translate(${x} ${y}) rotate(${14 + a}) scale(.85)"><ellipse rx="11" ry="19" fill="${[XC.V, XC.P, XC.V, XC.P][i]}"/><ellipse cy="28" rx="8" ry="7" fill="${[XC.V, XC.P, XC.V, XC.P][i]}"/></g>`).join(''))) }),
    // 16 · Rehabilitar y acompañar: dos personas junto a una casa y agenda con marcas
    16: () => ({ tint: '#EBF5EF', road: 'vine', svg: svg(xbg('#EBF5EF')
      + xg(288, 165, `<path d="M0 -96L96 -18H72V84H-72V-18H-96Z" fill="${XC.P}"/>` + xr(-52, -14, 104, 98, '#fff', 4) + sip(-22, 50, XC.A, 1.05) + sip(24, 50, XC.G, 1.05))
      + xg(95, 480, xr(-44, -52, 88, 104, XC.K, 8) + xr(-36, -44, 72, 88, '#fff', 4) + [-24, 0, 24].map((y, i) => xl(`M-26 ${y}L-20 ${y + 7}L-9 ${y - 7}`, XC.G, 6) + xl(`M4 ${y}H26`, [XC.P, XC.A, XC.Y][i], 6)).join(''))) }),
  };
  // Abuso sexual en la infancia (símbolos sobrios: nada alude al abuso de forma directa)
  const CI = {
    // 1 · Qué llamamos abuso: balanza desigual y libro
    1: () => ({ tint: '#EAF2F7', road: 'ruler', svg: svg(xbg('#EAF2F7')
      + xg(288, 165, xl('M0 -80V78M-38 80H38', XC.K, 10) + xl('M-80 -30L80 -74', XC.K, 9) + `<path d="M-108 30H-52Q-56 58 -80 58T-108 30Z" fill="${XC.A}"/><path d="M52 -14H108Q104 14 80 14T52 -14Z" fill="${XC.G}"/>` + xl('M-80 -30L-106 30M-80 -30L-54 30M80 -74L54 -14M80 -74L106 -14', XC.K, 4) + xc(0, -80, 12, XC.Y))
      + xg(95, 480, `<path d="M-60 -34Q-30 -46 0 -30Q30 -46 60 -34V40Q30 28 0 44Q-30 28 -60 40Z" fill="${XC.P}"/>` + xl('M0 -28V40', '#fff', 5) + xl('M-44 -14Q-28 -20 -14 -12M-44 6Q-28 0 -14 8M14 -12Q28 -20 44 -14M14 8Q28 0 44 6', '#fff', 5))) }),
    // 2 · Cuánto ocurre: iceberg y barras
    2: () => ({ tint: '#E6F1F6', road: 'water', svg: svg(xbg('#E6F1F6')
      + xg(288, 165, `<path d="M-34 -30L-6 -84L20 -58L40 -30Z" fill="${XC.G}"/><path d="M-76 -18H82L58 48L10 96L-44 60Z" fill="${XC.P}"/>` + xl('M-104 -22Q-88 -32 -72 -22T-40 -22T-8 -22T24 -22T56 -22T88 -22T104 -24', XC.K, 6))
      + xg(95, 480, xr(-54, 6, 22, 44, XC.G, 3) + xr(-22, -18, 22, 68, XC.Y, 3) + xr(10, -40, 22, 90, XC.A, 3) + xr(42, -8, 22, 58, XC.V, 3) + xl('M-66 54H74', XC.K, 7))) }),
    // 3 · Las huellas: nube con lluvia y planta que brota
    3: () => ({ tint: '#F1F0F6', road: 'crumbs', svg: svg(xbg('#F1F0F6')
      + xg(288, 165, xc(-40, -30, 34, XC.V) + xc(8, -46, 44, XC.V) + xc(50, -22, 30, XC.V) + xr(-72, -30, 150, 38, XC.V, 18) + xl('M-46 30L-56 56M-10 30L-20 56M26 30L16 56M62 30L52 56', XC.P, 8))
      + xg(95, 480, xl('M0 52V-14', XC.G, 9) + `<path d="M0 12Q-50 12 -54 -32Q-8 -32 0 12Z" fill="${XC.G}"/><path d="M0 -8Q6 -54 52 -52Q50 -10 0 -8Z" fill="${XC.G}"/><path d="M-46 56Q0 28 46 56Z" fill="${XC.K}"/>`)) }),
    // 4 · Cómo se construye: hilos que se enredan y bandera de aviso
    4: () => ({ tint: '#FAF2E6', road: 'rope', svg: svg(xbg('#FAF2E6')
      + xg(288, 165, [[0, -78], [74, -24], [46, 64], [-46, 64], [-74, -24]].map(([x, y], i, a) => a.slice(i + 1).map(([u, v]) => xl(`M${x} ${y}L${u} ${v}`, XC.K, 4)).join('') + xc(x, y, 15, [XC.P, XC.A, XC.Y, XC.V, XC.G][i])).join(''))
      + xg(95, 480, xl('M-34 -54V58', XC.K, 9) + `<path d="M-30 -52L52 -28L-30 2Z" fill="${XC.A}"/>`)) }),
    // 5 · Vínculos que confunden: casa con cerradura y mensajes cruzados
    5: () => ({ tint: '#F6EDEA', road: 'maze', svg: svg(xbg('#F6EDEA')
      + xg(288, 165, `<path d="M0 -96L98 -18H74V86H-74V-18H-98Z" fill="${XC.P}"/>` + xr(-30, 14, 60, 48, XC.Y, 7) + `<path d="M-18 14V-4A18 18 0 0 1 18 -4V14" stroke="${XC.Y}" stroke-width="9"/>` + xc(0, 34, 7, XC.K) + xl('M0 36V48', XC.K, 6))
      + bubble(38, 430, 82, 48, XC.A, .5) + bubble(78, 492, 82, 46, XC.V, .5, 'r')) }),
    // 6 · Contarlo: bocadillo con llave y reloj de arena
    6: () => ({ tint: '#EFF5EE', road: 'talk', svg: svg(xbg('#EFF5EE')
      + bubble(196, 92, 176, 116, XC.G, .5) + xg(284, 150, `<circle cx="-34" cy="0" r="19" stroke="#fff" stroke-width="11"/>` + xl('M-14 0H52M34 0V18M50 0V14', '#fff', 10))
      + xg(95, 480, xl('M-40 -56H40M-40 56H40', XC.K, 10) + `<path d="M-30 -48H30Q28 -18 5 0Q28 18 30 48H-30Q-28 18 -5 0Q-28 -18 -30 -48Z" fill="${XC.Y}"/><path d="M-20 48Q0 18 20 48Z" fill="${XC.A}"/>`)) }),
    // 7 · Detectar y acoger: dos personas que hablan y cuaderno de notas
    7: () => ({ tint: '#FDF4E6', road: 'pegs', svg: svg(xbg('#FDF4E6')
      + xg(288, 165, persona(-46, 24, XC.P, 1.25) + persona(54, 40, XC.G, .85) + corazon(8, -66, XC.A, .6))
      + xg(95, 480, `<g transform="rotate(-8)">` + xr(-42, -54, 84, 108, XC.V, 8) + xr(-28, -40, 62, 80, '#fff', 4) + xl('M-18 -22H24M-18 -4H24M-18 14H10', XC.K, 5) + xl('M-42 -34H-52M-42 0H-52M-42 34H-52', XC.K, 6) + `</g>`)) }),
    // 8 · Trabajo social y protocolos: red de servicios y escudo
    8: () => ({ tint: '#E8F3F1', road: 'chain', svg: svg(xbg('#E8F3F1')
      + xg(288, 165, [[0, -78, XC.P], [76, -20, XC.A], [48, 70, XC.Y], [-48, 70, XC.V], [-76, -20, XC.K]].map(([x, y, c]) => xl(`M0 6L${x} ${y}`, XC.K, 5) + xc(x, y, 21, c)).join('') + xc(0, 6, 36, XC.G) + persona(0, 10, '#fff', .55))
      + xg(95, 480, `<path d="M0 -60Q28 -42 54 -42Q56 30 0 60Q-56 30 -54 -42Q-28 -42 0 -60Z" fill="${XC.P}"/>` + xl('M-22 0L-6 18L26 -18', '#fff', 10))) }),
    // 9 · Evaluación clínica: carpeta con lista y piezas que encajan
    9: () => ({ tint: '#EEF1F8', road: 'grid', svg: svg(xbg('#EEF1F8')
      + xg(288, 165, xr(-66, -78, 132, 168, XC.P, 10) + xr(-52, -58, 104, 134, '#fff', 5) + xr(-26, -92, 52, 28, XC.K, 7) + [-32, 2, 36].map((y, i) => xl(`M-38 ${y}L-30 ${y + 9}L-16 ${y - 9}`, XC.G, 7) + xl(`M0 ${y}H36`, [XC.A, XC.Y, XC.V][i], 7)).join(''))
      + xg(95, 480, xr(-54, -26, 50, 52, XC.Y, 5) + xc(2, 0, 12, XC.Y) + `<path d="M8 -26H58V26H8V14A15 15 0 0 0 8 -14Z" fill="${XC.V}"/>`)) }),
    // 10 · Testimonio: embudo de preguntas y micrófono
    10: () => ({ tint: '#F3F0F8', road: 'spread', svg: svg(xbg('#F3F0F8')
      + xg(288, 165, `<path d="M-92 -84H92L70 -46H-70Z" fill="${XC.G}"/><path d="M-64 -36H64L44 2H-44Z" fill="${XC.P}"/><path d="M-38 12H38L20 50H-20Z" fill="${XC.Y}"/>` + xr(-14, 60, 28, 32, XC.A, 5))
      + xg(95, 480, xr(-20, -60, 40, 72, XC.K, 20) + xl('M-36 -10V0A36 36 0 0 0 36 0V-10M0 36V58M-24 60H24', XC.P, 8))) }),
    // 11 · Adolescentes: móvil con candado y mochila
    11: () => ({ tint: '#EAF0FA', road: 'street', svg: svg(xbg('#EAF0FA')
      + xg(288, 165, `<g transform="rotate(8)">` + xr(-52, -92, 104, 184, XC.K, 16) + xr(-42, -74, 84, 142, '#fff', 5) + xc(0, 80, 6, '#fff') + xr(-24, -4, 48, 38, XC.A, 6) + `<path d="M-14 -4V-18A14 14 0 0 1 14 -18V-4" stroke="${XC.A}" stroke-width="8"/></g>`)
      + xg(95, 480, `<path d="M-46 -14Q-46 -48 0 -48T46 -14V50H-46Z" fill="${XC.V}"/><path d="M-16 -48V-58Q0 -70 16 -58V-48" stroke="${XC.K}" stroke-width="7"/>` + xr(-30, 8, 60, 30, XC.Y, 6) + xl('M-30 -14H30', '#fff', 6))) }),
    // 12 · Qué funciona: gráfico de ensayos y lupa
    12: () => ({ tint: '#EDF6EF', road: 'ci', svg: svg(xbg('#EDF6EF')
      + xg(288, 165, xl('M30 -92V92', XC.K, 5) + [[-60, -64, 34, XC.P], [-34, -28, 24, XC.G], [-52, 8, 28, XC.V], [-6, 44, 44, XC.A]].map(([x, y, w, c]) => xl(`M${x - w} ${y}H${x + w}`, c, 6) + xr(x - 9, y - 9, 18, 18, c, 2)).join('') + `<path d="M-78 78L-48 66L-18 78L-48 90Z" fill="${XC.K}"/>`)
      + xg(95, 480, `<circle cx="-10" cy="-10" r="38" fill="#fff" stroke="${XC.P}" stroke-width="10"/>` + xl('M18 20L52 56', XC.P, 14) + xl('M-28 -8L-14 6L10 -22', XC.G, 9))) }),
    // 13 · En la consulta: viñetas de una historia y termómetro de emociones
    13: () => ({ tint: '#FCF1E9', road: 'ink', svg: svg(xbg('#FCF1E9')
      + xg(288, 165, [[-88, -84, XC.V], [6, -84, XC.P], [-88, 8, XC.Y], [6, 8, XC.G]].map(([x, y, c]) => xr(x, y, 82, 80, c, 6) + xr(x + 9, y + 9, 64, 62, '#fff', 3)).join('') + xc(-47, -44, 15, XC.V) + xl('M28 -30L48 -56L68 -30', XC.P, 7) + xl('M-68 48Q-57 34 -47 48T-26 48', XC.Y, 7) + corazon(47, 48, XC.A, .5))
      + xg(95, 480, xr(-13, -62, 26, 92, XC.K, 13) + xc(0, 36, 25, XC.K) + xr(-6, -22, 12, 56, XC.A, 6) + xc(0, 36, 16, XC.A) + xl('M26 -44H44M26 -22H38M26 0H44', XC.P, 6))) }),
    // 14 · La familia: genograma y paraguas
    14: () => ({ tint: '#EBF5F1', road: 'vine', svg: svg(xbg('#EBF5F1')
      + xg(288, 165, xl('M-50 -50H50M0 -50V6M-66 6H66M-66 6V40M0 6V40M66 6V40', XC.K, 6) + xr(-74, -76, 50, 50, XC.P, 4) + xc(50, -50, 27, XC.A) + xc(-66, 56, 22, XC.Y) + xr(-20, 36, 40, 40, XC.G, 4) + xc(66, 56, 22, XC.V))
      + xg(95, 480, `<path d="M-64 0A64 60 0 0 1 64 0Q48 -14 32 0Q16 -14 0 0Q-16 -14 -32 0Q-48 -14 -64 0Z" fill="${XC.P}"/>` + xl('M0 -2V46Q0 60 14 60T28 48', XC.K, 7))) }),
    // 15 · Salir del dominio: espiral que se abre y fotografías
    15: () => ({ tint: '#F0EDF7', road: 'ribbon', svg: svg(xbg('#F0EDF7')
      + xg(288, 165, xl('M0 0Q14 -12 20 6Q16 30 -10 26Q-40 14 -30 -20Q-12 -54 30 -44Q70 -24 60 26Q44 72 -10 70Q-66 58 -72 0Q-66 -60 -20 -84Q30 -100 96 -84', XC.V, 12) + `<path d="M84 -104L114 -80L82 -64Z" fill="${XC.V}"/>` + xc(0, 0, 10, XC.A))
      + xg(95, 480, `<g transform="translate(-22 6) rotate(-12)">` + xr(-32, -36, 64, 72, XC.K, 4) + xr(-25, -29, 50, 46, '#fff', 2) + `</g><g transform="translate(26 0) rotate(10)">` + xr(-32, -36, 64, 72, XC.P, 4) + xr(-25, -29, 50, 46, XC.Y, 2) + `</g>`)) }),
    // 16 · Prevenir y cuidar: personas en círculo y taza
    16: () => ({ tint: '#EFF6E8', road: 'trail', svg: svg(xbg('#EFF6E8')
      + xg(288, 165, `<circle r="74" stroke="${XC.K}" stroke-width="6"/>` + [XC.P, XC.A, XC.Y, XC.G, XC.V, XC.P].map((c, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return persona(f(Math.cos(a) * 74), f(Math.sin(a) * 74 + 6), c, .5); }).join('') + corazon(0, 0, XC.A, .75))
      + xg(95, 480, `<path d="M-46 -10H30V26Q30 52 -8 52T-46 26Z" fill="${XC.P}"/>` + xl('M30 0Q56 4 30 28', XC.P, 8) + xl('M-24 -26Q-32 -40 -24 -54M4 -26Q-4 -40 4 -54', XC.K, 6))) }),
  };
  // Violencia sexual en la edad adulta (símbolos sobrios: ninguno alude a la agresión de forma directa)
  const VS = {
    // 1 · Consentir: bocadillo con un sí claro y libro de leyes
    1: () => ({ tint: '#EAF4EE', road: 'talk', svg: svg(xbg('#EAF4EE')
      + bubble(196, 84, 178, 124, XC.G, .5) + xg(284, 146, xl('M-44 0L-14 30L46 -34', '#fff', 16))
      + xg(95, 480, xr(-46, -56, 92, 112, XC.P, 7) + xr(-34, -44, 68, 88, '#fff', 3) + xl('M0 -32V14M-24 -20H24', XC.K, 5) + `<path d="M-36 -2H-12Q-14 12 -24 12T-36 -2ZM12 -2H36Q34 12 24 12T12 -2Z" fill="${XC.A}"/>` + xl('M-16 28H16', XC.K, 6))) }),
    // 2 · Cuánto ocurre: cuadrícula de personas y lupa
    2: () => ({ tint: '#EAF0F7', road: 'dots', svg: svg(xbg('#EAF0F7')
      + xg(288, 165, Array.from({ length: 16 }, (_, i) => persona(-78 + i % 4 * 52, -66 + Math.floor(i / 4) * 50, i === 5 || i === 11 ? XC.A : XC.P, .5)).join(''))
      + xg(95, 480, `<circle cx="-10" cy="-10" r="38" fill="#fff" stroke="${XC.V}" stroke-width="10"/>` + xl('M18 20L52 56', XC.V, 14) + xr(-28, -8, 9, 20, XC.P, 2) + xr(-14, -20, 9, 32, XC.A, 2) + xr(0, -14, 9, 26, XC.G, 2))) }),
    // 3 · Riesgo sin culpa: niveles que contienen a otros y señal
    3: () => ({ tint: '#FBF1E5', road: 'grid', svg: svg(xbg('#FBF1E5')
      + xg(288, 165, xc(0, 0, 96, XC.P) + xc(0, 23, 70, '#fff') + xc(0, 23, 64, XC.G) + xc(0, 43, 44, '#fff') + xc(0, 43, 38, XC.Y) + persona(0, 58, XC.V, .7))
      + xg(95, 480, xl('M0 -10V60', XC.K, 9) + `<path d="M0 -66L46 14H-46Z" fill="${XC.Y}"/>` + xl('M0 -36V-14M0 0V1', XC.K, 9))) }),
    // 4 · Víctimas que se ven menos: foco que ilumina a varias personas y ojo
    4: () => ({ tint: '#F1EEF8', road: 'spread', svg: svg(xbg('#F1EEF8')
      + xg(288, 165, `<path d="M-96 -92L-62 -104L98 60H-52Z" fill="${XC.Y}"/>` + xr(-116, -110, 48, 30, XC.K, 6) + persona(-20, 46, XC.P, .9) + persona(26, 52, XC.G, .8) + persona(68, 46, XC.V, .9))
      + xg(95, 480, `<path d="M-62 0Q0 -58 62 0Q0 58 -62 0Z" fill="#fff" stroke="${XC.P}" stroke-width="9"/>` + xc(0, 0, 20, XC.P) + xc(0, 0, 8, '#fff'))) }),
    // 5 · Mitos y mirada social: periódico y dedo que señala, tachado
    5: () => ({ tint: '#F4F1EA', road: 'ink', svg: svg(xbg('#F4F1EA')
      + xg(288, 165, `<g transform="rotate(-5)">` + xr(-84, -84, 168, 168, XC.K, 7) + xr(-74, -74, 148, 148, '#fff', 3) + xr(-62, -62, 124, 24, XC.A, 3) + xr(-62, -26, 54, 52, XC.P, 3) + xl('M8 -20H60M8 0H60M8 20H60M-60 42H60M-60 58H30', XC.K, 5) + `</g>`)
      + xg(95, 480, `<circle r="50" stroke="${XC.A}" stroke-width="10"/>` + xl('M-20 14V-10H26M-20 -10V22H6M-20 6H4', XC.K, 8) + xl('M-35 -35L35 35', XC.A, 10))) }),
    // 6 · Contarlo y quienes están cerca: dos bocadillos y banco
    6: () => ({ tint: '#EAF5F3', road: 'ribbon', svg: svg(xbg('#EAF5F3')
      + xg(288, 180, persona(-44, 10, XC.P, 1.15) + persona(44, 10, XC.G, 1.15) + xl('M-92 44H92M-76 44V78M76 44V78', XC.K, 9)) + bubble(214, 58, 72, 44, XC.V, .5) + bubble(300, 74, 60, 38, XC.Y, .5, 'r')
      + xg(95, 480, `<path d="M-50 -34H50V38H-50Z" fill="${XC.Y}"/>` + xl('M-50 -34L0 8L50 -34M-50 38L-14 0M50 38L14 0', XC.K, 6))) }),
    // 7 · Primeros meses: calendario con curva que baja y copo de hielo (inmovilidad)
    7: () => ({ tint: '#E8F1F8', road: 'water', svg: svg(xbg('#E8F1F8')
      + xg(288, 165, xr(-88, -78, 176, 166, XC.P, 10) + xr(-76, -44, 152, 120, '#fff', 4) + xl('M-50 -94V-64M50 -94V-64', XC.K, 10) + xl('M-62 -26C-40 -20 -30 34 6 42S50 52 62 52', XC.A, 9) + xc(-62, -26, 8, XC.K) + xc(62, 52, 8, XC.G))
      + xg(95, 480, [0, 60, 120].map(a => `<g transform="rotate(${a})">` + xl('M0 -56V56M-14 -44L0 -30L14 -44M-14 44L0 30L14 44', XC.P, 7) + `</g>`).join(''))) }),
    // 8 · Las huellas: luna sobre cama y corazón remendado
    8: () => ({ tint: '#EEEEF8', road: 'crumbs', svg: svg(xbg('#EEEEF8')
      + xg(288, 165, `<path d="M20 -96A40 40 0 1 0 62 -40A34 34 0 0 1 20 -96Z" fill="${XC.Y}"/>` + xl('M-92 6V84M92 44V84', XC.K, 10) + xr(-88, 40, 176, 26, XC.P, 6) + xr(-80, 20, 48, 24, '#fff', 8) + `<path d="M-24 42Q-10 16 20 18H64Q88 20 88 42Z" fill="${XC.V}"/>`)
      + xg(95, 480, corazon(0, 0, XC.A, 2.3) + xl('M4 -18L-8 0L8 14L-2 32', '#fff', 6) + xl('M-16 -4L4 6M-6 16L14 22', XC.K, 5))) }),
    // 9 · Primera atención: manta, taza y salvavidas
    9: () => ({ tint: '#FDF0EA', road: 'pegs', svg: svg(xbg('#FDF0EA')
      + xg(288, 165, `<circle r="70" stroke="${XC.A}" stroke-width="34"/>` + [45, 135, 225, 315].map(a => `<g transform="rotate(${a})">` + xr(-14, -88, 28, 36, '#fff', 3) + `</g>`).join('') + corazon(0, 0, XC.G, 1))
      + xg(95, 480, `<path d="M-46 -10H30V26Q30 52 -8 52T-46 26Z" fill="${XC.G}"/>` + xl('M30 0Q56 4 30 28', XC.G, 8) + xl('M-24 -26Q-32 -40 -24 -54M4 -26Q-4 -40 4 -54', XC.K, 6))) }),
    // 10 · Tratamientos: gráfico de ensayos y dos caminos que llegan a la misma meta
    10: () => ({ tint: '#EDF6EF', road: 'ci', svg: svg(xbg('#EDF6EF')
      + xg(288, 165, xl('M-80 84C-90 20 -30 10 -40 -30S-20 -70 0 -78', XC.P, 13) + xl('M80 84C90 20 30 10 40 -30S20 -70 0 -78', XC.A, 13) + xl('M0 -78V-112', XC.K, 7) + `<path d="M0 -112L38 -100L0 -88Z" fill="${XC.G}"/>` + xc(-80, 84, 13, XC.K) + xc(80, 84, 13, XC.K))
      + xg(95, 480, xl('M34 -54V54', XC.K, 5) + [[-24, -34, 26, XC.P], [-14, 0, 34, XC.V], [-30, 34, 20, XC.G]].map(([x, y, w, c]) => xl(`M${x - w} ${y}H${x + w}`, c, 7) + xr(x - 8, y - 8, 16, 16, c, 2)).join(''))) }),
    // 11 · En la consulta: dos sillones y timón (devolver el control)
    11: () => ({ tint: '#FAF3E8', road: 'vine', svg: svg(xbg('#FAF3E8')
      + xg(288, 165, `<circle r="62" stroke="${XC.K}" stroke-width="12"/>` + [0, 45, 90, 135].map(a => `<g transform="rotate(${a})">` + xl('M0 -94V94', XC.Y, 10) + `</g>`).join('') + xc(0, 0, 22, XC.A))
      + xg(95, 480, [[-34, XC.P], [34, XC.G]].map(([x, c]) => `<g transform="translate(${x} 0)">` + xr(-24, -40, 48, 60, c, 12) + xr(-30, 0, 60, 34, c, 8) + xl('M-20 38V50M20 38V50', XC.K, 7) + `</g>`).join(''))) }),
    // 12 · Atención urgente y apoyo social: hospital y red
    12: () => ({ tint: '#E8F4F4', road: 'street', svg: svg(xbg('#E8F4F4')
      + xg(288, 165, xr(-82, -40, 164, 126, XC.P, 6) + xr(-42, -92, 84, 178, XC.K, 6) + xl('M0 -76V-36M-20 -56H20', '#fff', 11) + xr(-16, 44, 32, 42, XC.Y, 4) + [[-70, -20], [-70, 18], [46, -20], [46, 18]].map(([x, y]) => xr(x, y, 22, 22, '#fff', 3)).join(''))
      + xg(95, 480, `<circle r="46" fill="#fff" stroke="${XC.A}" stroke-width="10"/>` + xl('M0 -28V0L20 14', XC.K, 9))) }),
    // 13 · Denunciar: camino con hitos y carpeta
    13: () => ({ tint: '#EFF1F8', road: 'chain', svg: svg(xbg('#EFF1F8')
      + xg(288, 165, xl('M-84 84Q-84 34 -30 34T24 -14T80 -70', XC.K, 9) + [[-84, 84, XC.P], [-30, 34, XC.G], [24, -14, XC.Y], [80, -70, XC.A]].map(([x, y, c]) => xc(x, y, 21, c)).join('') + persona(-30, -20, XC.P, .8) + persona(8, -52, XC.G, .8))
      + xg(95, 480, `<path d="M-58 -40H-14L0 -26H58V46H-58Z" fill="${XC.Y}"/>` + xl('M-34 0H34M-34 20H14', XC.K, 7))) }),
    // 14 · Prueba y reparación: balanza equilibrada y vasija reparada
    14: () => ({ tint: '#F6F0EC', road: 'ruler', svg: svg(xbg('#F6F0EC')
      + xg(288, 165, xl('M0 -80V78M-38 80H38M-82 -56H82', XC.K, 10) + xl('M-82 -56L-106 20M-82 -56L-58 20M82 -56L58 20M82 -56L106 20', XC.K, 4) + `<path d="M-110 20H-54Q-58 48 -82 48T-110 20Z" fill="${XC.P}"/><path d="M54 20H110Q106 48 82 48T54 20Z" fill="${XC.V}"/>` + xc(0, -80, 12, XC.Y))
      + xg(95, 480, `<path d="M-22 -54H22V-38Q52 -20 48 12Q42 48 0 54Q-42 48 -48 12Q-52 -20 -22 -38Z" fill="${XC.G}"/>` + xl('M-10 -38L4 -10L-18 8L6 24L-4 50M4 -10L36 -4', XC.Y, 6))) }),
    // 15 · Prevenir: personas que intervienen y farola de noche
    15: () => ({ tint: '#ECF0F9', road: 'trail', svg: svg(xbg('#ECF0F9')
      + xg(288, 165, xl('M-50 -70V88M-76 88H-24', XC.K, 10) + `<path d="M-50 -92L-22 -62H-78Z" fill="${XC.K}"/><path d="M-72 -58H-28L6 60H-106Z" fill="${XC.Y}"/>` + persona(34, 62, XC.P, .95) + persona(80, 62, XC.G, .95))
      + xg(95, 480, `<path d="M0 -60Q28 -42 54 -42Q56 30 0 60Q-56 30 -54 -42Q-28 -42 0 -60Z" fill="${XC.V}"/>` + xl('M-22 0L-6 18L26 -18', '#fff', 10))) }),
    // 16 · Redes y cierre: manos unidas en red y puerta abierta al sol
    16: () => ({ tint: '#FBF5E4', road: 'rope', svg: svg(xbg('#FBF5E4')
      + xg(288, 165, xr(-66, -88, 132, 178, XC.K, 6) + xr(-54, -76, 108, 166, '#fff', 3) + xc(4, 20, 30, XC.Y) + xl('M4 -28V-44M42 -18L54 -30M-34 -18L-44 -28', XC.Y, 8) + `<path d="M-54 -76L-10 -58V72L-54 90Z" fill="${XC.P}"/>` + xc(-20, 8, 5, XC.Y) + xl('M-90 90H90', XC.K, 9))
      + xg(95, 480, [[0, -42, XC.P], [44, 0, XC.A], [28, 46, XC.G], [-28, 46, XC.V], [-44, 0, XC.Y]].map(([x, y, c], i, a) => a.slice(i + 1).map(([u, v]) => xl(`M${x} ${y}L${u} ${v}`, XC.K, 3)).join('') + xc(x, y, 14, c)).join(''))) }),
  };
  // Trastorno límite de la personalidad (símbolos sobrios: nada alude a la autolesión)
  const TL = {
    // 1 · Un nombre nacido en la frontera: dos campos separados por una línea y libro antiguo
    1: () => ({ tint: '#EAF1F7', road: 'ruler', svg: svg(xbg('#EAF1F7')
      + xg(288, 165, `<path d="M-96 -84H-12C12 -40 -30 0 -4 40C6 60 0 76 -6 92H-96Z" fill="${XC.P}"/><path d="M8 -84H96V92H14C20 74 28 60 16 38C-10 0 32 -40 8 -84Z" fill="${XC.G}"/>` + persona(6, 22, XC.A, 1.05))
      + xg(95, 480, `<path d="M-60 -34Q-30 -46 0 -30Q30 -46 60 -34V40Q30 28 0 44Q-30 28 -60 40Z" fill="${XC.V}"/>` + xl('M0 -28V40', '#fff', 5) + xl('M-44 -14Q-28 -20 -14 -12M-44 6Q-28 0 -14 8M14 -12Q28 -20 44 -14M14 8Q28 0 44 6', '#fff', 5))) }),
    // 2 · Cómo se diagnostica: nueve casillas, cinco marcadas, y regla de gravedad
    2: () => ({ tint: '#FAF3E6', road: 'grid', svg: svg(xbg('#FAF3E6')
      + xg(288, 165, Array.from({ length: 9 }, (_, i) => { const x = -84 + i % 3 * 60, y = -84 + Math.floor(i / 3) * 60, on = [0, 2, 4, 5, 7].includes(i); return xr(x, y, 48, 48, on ? [XC.P, 0, XC.A, 0, XC.V, XC.G, 0, XC.P][i] : '#fff', 8) + (on ? xl(`M${x + 12} ${y + 25}L${x + 21} ${y + 34}L${x + 37} ${y + 14}`, '#fff', 7) : xr(x + 14, y + 21, 20, 6, XC.K, 3)); }).join(''))
      + xg(95, 480, xr(-54, 14, 26, 38, XC.G, 4) + xr(-14, -12, 26, 64, XC.Y, 4) + xr(26, -44, 26, 96, XC.A, 4) + xl('M-64 56H64', XC.K, 7))) }),
    // 3 · Emociones: ola que sube deprisa y baja despacio, y termómetro
    3: () => ({ tint: '#F9ECE8', road: 'water', svg: svg(xbg('#F9ECE8')
      + xg(288, 165, `<path d="M-100 60H-66C-50 60 -52 -84 -28 -84C6 -84 20 20 100 40V92H-100Z" fill="${XC.A}"/>` + xl('M-100 66H-60C-40 66 -34 18 -16 18C6 18 12 66 100 66', XC.P, 9))
      + xg(95, 480, xr(-13, -62, 26, 92, XC.K, 13) + xc(0, 36, 25, XC.K) + xr(-6, -34, 12, 68, XC.A, 6) + xc(0, 36, 16, XC.A) + xl('M26 -44H44M26 -22H38M26 0H44', XC.P, 6))) }),
    // 4 · Identidad y relaciones: espejo partido en colores y dos imanes
    4: () => ({ tint: '#F1EEF8', road: 'ribbon', svg: svg(xbg('#F1EEF8')
      + xg(288, 165, `<ellipse cy="-14" rx="66" ry="82" fill="${XC.K}"/><ellipse cy="-14" rx="55" ry="71" fill="#fff"/><path d="M0 -44A22 22 0 0 0 0 0V44H-38Q-38 8 0 6Z" fill="${XC.V}"/><path d="M0 -44A22 22 0 0 1 0 0V6Q38 8 38 44H0Z" fill="${XC.Y}"/>` + xl('M0 68V98M-28 100H28', XC.K, 11))
      + xg(95, 480, bubble(-60, -44, 62, 40, XC.P, 1) + bubble(-4, 4, 62, 40, XC.A, 1, 'r'))) }),
    // 5 · Dos modelos: engranajes que se mueven entre sí y mente que piensa en otra
    5: () => ({ tint: '#EAF5F1', road: 'chain', svg: svg(xbg('#EAF5F1')
      + xg(288, 165, [[-38, -30, 44, XC.P, 0], [42, 40, 36, XC.A, 22]].map(([x, y, r, c, o]) => `<g transform="translate(${x} ${y})">` + Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45 + o})">` + xr(-9, -r - 14, 18, 24, c, 3) + `</g>`).join('') + xc(0, 0, r, c) + xc(0, 0, r * .4, '#fff') + `</g>`).join(''))
      + xg(95, 480, `<path d="M-40 54V24Q-58 8 -52 -18Q-42 -56 -2 -56Q44 -54 46 -8L58 14L44 18V38H18V54Z" fill="${XC.V}"/>` + persona(-2, -8, '#fff', .7))) }),
    // 6 · Estructura, esquemas y rechazo: máscaras de los modos y antena sensible
    6: () => ({ tint: '#FBF1E5', road: 'spread', svg: svg(xbg('#FBF1E5')
      + xg(288, 165, [[-46, -40, XC.P, 'M-18 16Q0 32 18 16'], [46, -40, XC.A, 'M-18 26Q0 10 18 26'], [0, 48, XC.G, 'M-16 20H16']].map(([x, y, c, m]) => `<g transform="translate(${x} ${y})">` + `<path d="M-40 -34Q0 -48 40 -34V4Q36 42 0 46Q-36 42 -40 4Z" fill="${c}"/>` + xc(-15, -8, 7, '#fff') + xc(15, -8, 7, '#fff') + xl(m, '#fff', 6) + `</g>`).join(''))
      + xg(95, 480, xl('M0 -20V56M-26 58H26', XC.K, 9) + xc(0, -24, 12, XC.A) + xl('M-22 -46A32 32 0 0 0 -22 -2M22 -46A32 32 0 0 1 22 -2M-40 -60A54 54 0 0 0 -40 12M40 -60A54 54 0 0 1 40 12', XC.V, 7))) }),
    // 7 · Genes, infancia y entorno: doble hélice y árbol
    7: () => ({ tint: '#EDF6EA', road: 'dna', svg: svg(xbg('#EDF6EA')
      + xg(288, 165, [-72, -48, -24, 24, 48, 72].map((y, i) => xl(`M${-f(36 * Math.cos(y * Math.PI / 96))} ${y}H${f(36 * Math.cos(y * Math.PI / 96))}`, [XC.Y, XC.G, XC.V, XC.V, XC.G, XC.Y][i], 7)).join('') + xl('M-36 -96C-36 -48 36 -48 36 0S-36 48 -36 96', XC.P, 11) + xl('M36 -96C36 -48 -36 -48 -36 0S36 48 36 96', XC.A, 11))
      + xg(95, 480, xl('M0 54V-6M0 20L-20 2M0 12L22 -8', XC.K, 9) + xc(-24, -14, 24, XC.G) + xc(24, -20, 25, XC.G) + xc(0, -38, 25, XC.G) + xl('M-40 56H40', XC.K, 8))) }),
    // 8 · Cerebro, cuerpo y estrés: cerebro con alarma y freno, y pulso
    8: () => ({ tint: '#F6ECF2', road: 'axon', svg: svg(xbg('#F6ECF2')
      + xg(288, 165, `<path d="M-84 6C-96 -34 -66 -58 -46 -58C-34 -88 8 -90 22 -72C54 -84 84 -58 80 -30C102 -8 88 32 60 34C48 56 10 54 0 40C-30 56 -78 46 -84 6Z" fill="${XC.V}"/>` + xl('M-54 -22C-34 -36 -22 -14 -36 0M-8 -60C-14 -38 14 -34 6 -14M44 -46C28 -34 40 -14 58 -20', '#fff', 6) + xc(2, 18, 15, XC.A) + xl('M34 46C36 66 30 78 34 94', XC.V, 16))
      + xg(95, 480, xr(-60, -40, 120, 80, XC.K, 9) + xl('M-48 4H-26L-14 -22L4 26L16 -8L24 4H48', XC.G, 6))) }),
    // 9 · El curso de la vida: camino que asciende entre estaciones y reloj
    9: () => ({ tint: '#E8F3F6', road: 'trail', svg: svg(xbg('#E8F3F6')
      + xg(288, 165, `<path d="M-100 92L-40 -8L-6 40L44 -58L104 92Z" fill="${XC.P}"/><path d="M44 -58L68 0L46 -12L26 -2Z" fill="#fff"/>` + xl('M-70 90C-30 70 -20 78 8 56S28 26 44 -20', XC.Y, 9) + xl('M44 -58V-100', XC.K, 6) + `<path d="M46 -100L82 -88L46 -76Z" fill="${XC.A}"/>`)
      + xg(95, 480, `<circle r="46" fill="#fff" stroke="${XC.G}" stroke-width="11"/>` + xl('M0 -26V0L20 12', XC.K, 9))) }),
    // 10 · Riesgo y seguridad: faro que ilumina y teléfono
    10: () => ({ tint: '#E9EEF8', road: 'crumbs', svg: svg(xbg('#E9EEF8')
      + xg(288, 165, `<path d="M20 -62L-108 -96V-24Z" fill="${XC.Y}"/><path d="M14 -40H58L72 80H0Z" fill="${XC.A}"/><path d="M11 -14H61L64 14H8ZM4 44H68L71 70H1Z" fill="#fff"/>` + xr(12, -78, 48, 34, XC.K, 4) + xr(22, -72, 28, 22, XC.Y, 3) + `<path d="M8 -78H64L36 -104Z" fill="${XC.K}"/><path d="M-60 92Q36 60 110 92Z" fill="${XC.P}"/>`)
      + xg(95, 480, `<path d="M-44 -48L-20 -54L-6 -20L-22 -6Q-10 20 14 30L28 14L58 30L50 54Q-8 62 -36 8Q-50 -22 -44 -48Z" fill="${XC.G}"/>` + xl('M14 -44Q42 -38 48 -8M10 -22Q24 -18 28 -4', XC.K, 7))) }),
    // 11 · Lo que acompaña y se confunde: círculos que se solapan y lupa
    11: () => ({ tint: '#F5F0E8', road: 'maze', svg: svg(xbg('#F5F0E8')
      + xg(288, 165, `<g opacity=".72">` + xc(-34, -26, 58, XC.P) + xc(36, -26, 58, XC.A) + xc(0, 38, 58, XC.Y) + `</g>` + xc(0, -4, 10, '#fff'))
      + xg(95, 480, `<circle cx="-10" cy="-10" r="38" fill="#fff" stroke="${XC.V}" stroke-width="10"/>` + xl('M18 20L52 56', XC.V, 14) + xl('M-22 -18Q-20 -32 -8 -30T-6 -12V-4M-7 8V9', XC.K, 8))) }),
    // 12 · Evaluar: dos personas hablando y hoja de línea del tiempo
    12: () => ({ tint: '#EEF1F8', road: 'pegs', svg: svg(xbg('#EEF1F8')
      + xg(288, 165, xr(-70, -84, 140, 174, XC.P, 10) + xr(-56, -64, 112, 140, '#fff', 5) + xr(-28, -98, 56, 28, XC.K, 7) + xl('M-28 -44V58', XC.K, 6) + [-44, -10, 24, 58].map((y, i) => xc(-28, y, 10, [XC.G, XC.Y, XC.A, XC.V][i]) + xl(`M-6 ${y}H${[38, 24, 38, 18][i]}`, XC.K, 6)).join(''))
      + xg(95, 480, persona(-30, 14, XC.V, 1.1) + persona(32, 14, XC.G, 1.1))) }),
    // 13 · TDC: balanza entre aceptar y cambiar, y caja de herramientas
    13: () => ({ tint: '#EAF6EE', road: 'rope', svg: svg(xbg('#EAF6EE')
      + xg(288, 165, xl('M0 -50V72M-40 78H40M-84 -50H84', XC.K, 10) + xl('M-84 -50L-108 18M-84 -50L-60 18M84 -50L60 18M84 -50L108 18', XC.K, 4) + `<path d="M-112 18H-56Q-60 48 -84 48T-112 18ZM56 18H112Q108 48 84 48T56 18Z" fill="${XC.G}"/>` + corazon(-84, 2, XC.A, .8) + `<path d="M72 14V-8H62L84 -30L106 -8H96V14Z" fill="${XC.V}"/>` + xc(0, -56, 14, XC.Y))
      + xg(95, 480, xl('M-20 -26V-46H20V-26', XC.K, 9) + xr(-56, -26, 112, 74, XC.A, 8) + xr(-56, 2, 112, 9, '#fff', 0) + xr(-12, -6, 24, 24, XC.Y, 4))) }),
    // 14 · Otras terapias: varios senderos que llegan a la misma meta y dos sillas
    14: () => ({ tint: '#FAF0EA', road: 'ci', svg: svg(xbg('#FAF0EA')
      + xg(288, 165, xl('M-86 88C-86 20 -10 40 0 -44', XC.P, 11) + xl('M-30 88C-40 40 0 30 0 -44', XC.G, 11) + xl('M30 88C40 40 0 30 0 -44', XC.V, 11) + xl('M86 88C86 20 10 40 0 -44', XC.Y, 11) + xc(0, -58, 30, XC.A) + corazon(0, -58, '#fff', .75))
      + xg(95, 480, [[-34, XC.P], [34, XC.G]].map(([x, c]) => `<g transform="translate(${x} 0)">` + xr(-24, -40, 48, 60, c, 12) + xr(-30, 0, 60, 34, c, 8) + xl('M-20 38V50M20 38V50', XC.K, 7) + `</g>`).join(''))) }),
    // 15 · Fármacos y crisis: cápsula pequeña con interrogante, paraguas bajo la lluvia
    15: () => ({ tint: '#E9F1F4', road: 'street', svg: svg(xbg('#E9F1F4')
      + xg(288, 165, xl('M-70 -96L-78 -76M-24 -104L-32 -84M22 -104L14 -84M68 -96L60 -76', XC.P, 7) + `<path d="M-92 4A92 80 0 0 1 92 4Q69 -14 46 4Q23 -14 0 4Q-23 -14 -46 4Q-69 -14 -92 4Z" fill="${XC.A}"/>` + xl('M0 0V74Q0 94 18 94T36 78', XC.K, 9) + persona(-40, 62, XC.G, .9))
      + xg(95, 480, `<g transform="rotate(-35)">` + xr(-52, -20, 104, 40, XC.V, 20) + `<path d="M0 -20H32A20 20 0 0 1 32 20H0Z" fill="${XC.Y}"/>` + `</g>`)) }),
    // 16 · Familia y recuperación: casa con familia y brote al sol
    16: () => ({ tint: '#F3F7E8', road: 'vine', svg: svg(xbg('#F3F7E8')
      + xg(288, 165, `<path d="M0 -98L100 -18H76V88H-76V-18H-100Z" fill="${XC.P}"/>` + xr(-58, -8, 116, 96, '#fff', 5) + persona(-30, 50, XC.A, .85) + persona(6, 56, XC.Y, .65) + persona(36, 50, XC.G, .85))
      + xg(95, 480, xc(30, -36, 18, XC.Y) + xl('M-6 54V-10', XC.G, 9) + `<path d="M-6 14Q-54 12 -56 -30Q-12 -30 -6 14Z" fill="${XC.G}"/><path d="M-6 26Q4 -10 46 -4Q40 28 -6 26Z" fill="${XC.G}"/><path d="M-52 58Q-6 32 42 58Z" fill="${XC.K}"/>`)) }),
  };
  const VG = {
    // 1 · De qué hablamos: lupa sobre un grupo de mujeres y mapa de puntos
    1: () => ({ tint: '#F1EEF8', road: 'dots', svg: svg(xbg('#F1EEF8')
      + xg(288, 165, persona(-62, 20, XC.P, .95) + persona(0, 4, XC.V, 1.15) + persona(62, 20, XC.G, .95) + `<circle cy="-10" r="72" stroke="${XC.K}" stroke-width="11"/>` + xl('M50 44L96 94', XC.K, 17))
      + xg(95, 480, xr(-56, 10, 24, 42, XC.P, 4) + xr(-16, -18, 24, 70, XC.V, 4) + xr(24, -46, 24, 98, XC.A, 4) + xl('M-66 56H60', XC.K, 7))) }),
    // 2 · Las caras del maltrato: iceberg y móvil vigilado
    2: () => ({ tint: '#E8F3F6', road: 'water', svg: svg(xbg('#E8F3F6')
      + xg(288, 165, `<path d="M-38 -24L-10 -88L20 -62L40 -24Z" fill="${XC.A}"/><path d="M-84 -6H86L52 70L4 102L-52 64Z" fill="${XC.P}"/>` + xl('M-108 -14Q-90 -26 -72 -14T-36 -14T0 -14T36 -14T72 -14T108 -14', XC.G, 7))
      + xg(95, 480, xr(-30, -56, 60, 112, XC.K, 10) + xr(-22, -42, 44, 78, '#fff', 4) + `<path d="M-18 -4Q0 -26 18 -4Q0 18 -18 -4Z" fill="${XC.V}"/>` + xc(0, -4, 6, '#fff') + xc(0, 46, 5, '#fff'))) }),
    // 3 · La trampa que se cierra: espiral y puerta entornada
    3: () => ({ tint: '#FAF3E6', road: 'spread', svg: svg(xbg('#FAF3E6')
      + xg(288, 165, xl('M0 0C14 -14 32 2 20 22C4 46 -42 34 -42 -4C-42 -52 24 -68 56 -32C92 10 62 82 -6 84C-60 84 -96 44 -94 -6', XC.A, 13) + xc(0, 0, 11, XC.K))
      + xg(95, 480, xr(-38, -60, 76, 116, XC.K, 4) + xr(-28, -50, 56, 106, XC.Y, 2) + `<path d="M-28 -50L10 -36V66L-28 56Z" fill="${XC.P}"/>` + xc(0, 12, 5, '#fff'))) }),
    // 4 · Por qué ocurre y continúa: cuatro círculos concéntricos y cerilla junto a leña
    4: () => ({ tint: '#EAF5F1', road: 'wave', svg: svg(xbg('#EAF5F1')
      + xg(288, 165, xc(0, 0, 98, XC.P) + xc(0, 14, 76, XC.G) + xc(0, 28, 54, XC.Y) + xc(0, 42, 32, XC.A))
      + xg(95, 480, xl('M-48 48L44 20M-44 20L48 48', XC.K, 13) + `<path d="M0 22C-34 12 -24 -18 -6 -34C-6 -18 6 -22 4 -50C32 -30 38 12 0 22Z" fill="${XC.A}"/>`)) }),
    // 5 · Teorías: rueda de ocho sectores y piezas que encajan
    5: () => ({ tint: '#EEF1F8', road: 'chain', svg: svg(xbg('#EEF1F8')
      + xg(288, 165, xc(0, 0, 96, XC.K) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, b = a + Math.PI / 4; return `<path d="M0 0L${f(84 * Math.cos(a))} ${f(84 * Math.sin(a))}A84 84 0 0 1 ${f(84 * Math.cos(b))} ${f(84 * Math.sin(b))}Z" fill="${[XC.P, XC.V, XC.G, XC.Y][i % 4]}"/>`; }).join('') + xc(0, 0, 27, '#fff'))
      + xg(95, 480, `<path d="M-52 -44H-4V-28A13 13 0 1 1 -4 -4V14H-52Z" fill="${XC.P}"/><path d="M6 -4H54V54H6V38A13 13 0 1 0 6 12Z" fill="${XC.A}"/>`)) }),
    // 6 · Ideas falsas: bocadillos tachados y oído que escucha
    6: () => ({ tint: '#F9ECE8', road: 'talk', svg: svg(xbg('#F9ECE8')
      + xg(288, 165, bubble(-98, -84, 124, 70, XC.P, 1) + xl('M-70 -62L-2 -36M-2 -62L-70 -36', '#fff', 9) + bubble(-26, 16, 124, 70, XC.G, 1, 'r') + xl('M12 52L30 68L62 34', '#fff', 10))
      + xg(95, 480, xl('M-26 -6C-30 -50 34 -58 38 -14C40 12 14 18 12 38C8 62 -24 58 -24 36', XC.V, 12) + xl('M-4 -8C-4 -28 18 -28 16 -10C14 2 4 4 4 14', XC.V, 8))) }),
    // 7 · Salud, vida diaria e hijos: madre con hija y pulso
    7: () => ({ tint: '#F3F7E8', road: 'vine', svg: svg(xbg('#F3F7E8')
      + xg(288, 165, `<path d="M0 -102L98 -26H76V88H-76V-26H-98Z" fill="${XC.Y}"/>` + persona(-18, 44, XC.P, 1.15) + persona(34, 60, XC.A, .8))
      + xg(95, 480, corazon(0, -2, XC.A, 2.1) + xl('M-60 4H-26L-14 -18L4 24L16 -6L24 4H60', XC.K, 6))) }),
    // 8 · Trauma: reloj detenido con grieta y campana de alarma
    8: () => ({ tint: '#F6ECF2', road: 'ecg', svg: svg(xbg('#F6ECF2')
      + xg(288, 165, `<circle r="84" fill="#fff" stroke="${XC.P}" stroke-width="15"/>` + xl('M0 -50V0L34 20', XC.K, 11) + xl('M58 -64L34 -36L52 -20L26 2', XC.A, 8) + [0, 90, 180, 270].map(a => `<g transform="rotate(${a})">` + xl('M0 -66V-58', XC.K, 7) + `</g>`).join(''))
      + xg(95, 480, `<path d="M-40 28Q-28 14 -28 -12A28 28 0 0 1 28 -12Q28 14 40 28Z" fill="${XC.Y}"/>` + xc(0, 38, 10, XC.K) + xc(0, -44, 7, XC.K) + xl('M-50 -22Q-58 -8 -52 8M50 -22Q58 -8 52 8', XC.A, 7))) }),
    // 9 · Ánimo y suicidio: nubes que se abren y mano que sostiene el teléfono
    9: () => ({ tint: '#E9EEF8', road: 'crumbs', svg: svg(xbg('#E9EEF8')
      + xg(288, 165, xc(42, -46, 36, XC.Y) + `<path d="M-92 34A32 32 0 0 1 -72 -26A44 44 0 0 1 10 -34A36 36 0 0 1 62 34Z" fill="${XC.P}"/>` + xl('M-60 56L-68 78M-20 56L-28 78M20 56L12 78', XC.V, 8))
      + xg(95, 480, `<path d="M-44 -48L-20 -54L-6 -20L-22 -6Q-10 20 14 30L28 14L58 30L50 54Q-8 62 -36 8Q-50 -22 -44 -48Z" fill="${XC.G}"/>` + xl('M14 -44Q42 -38 48 -8M10 -22Q24 -18 28 -4', XC.K, 7))) }),
    // 10 · Preguntar y proteger: paraguas sobre una mujer y lista con bolsa preparada
    10: () => ({ tint: '#EAF1F7', road: 'street', svg: svg(xbg('#EAF1F7')
      + xg(288, 165, `<path d="M-92 -4A92 80 0 0 1 92 -4Q69 -22 46 -4Q23 -22 0 -4Q-23 -22 -46 -4Q-69 -22 -92 -4Z" fill="${XC.G}"/>` + xl('M0 -8V66Q0 86 18 86T36 70', XC.K, 9) + persona(-42, 54, XC.V, .95))
      + xg(95, 480, xl('M-20 -26V-44H20V-26', XC.K, 9) + xr(-52, -26, 104, 76, XC.A, 10) + xl('M-22 12L-6 28L24 -4', '#fff', 10))) }),
    // 11 · Evaluar sin dañar: dos personas hablando y cuaderno
    11: () => ({ tint: '#FBF1E5', road: 'pegs', svg: svg(xbg('#FBF1E5')
      + xg(288, 165, persona(-52, 46, XC.P, 1.3) + persona(52, 46, XC.A, 1.3) + bubble(-60, -98, 84, 46, XC.G, 1))
      + xg(95, 480, xr(-44, -54, 88, 110, XC.V, 8) + xr(-28, -40, 62, 82, '#fff', 4) + xl('M-16 -22H22M-16 -2H22M-16 18H8', XC.K, 6))) }),
    // 12 · Instrumentos: escala con marcador y embudo de cribado
    12: () => ({ tint: '#EDF6EA', road: 'ruler', svg: svg(xbg('#EDF6EA')
      + xg(288, 165, [-62, -14, 34, 82].map((y, i) => xr(-92, y - 9, 184, 18, '#fff', 9) + xr(-92, y - 9, [130, 74, 156, 100][i], 18, [XC.P, XC.Y, XC.A, XC.V][i], 9) + xc([38, -18, 64, 8][i], y, 15, XC.K)).join(''))
      + xg(95, 480, `<path d="M-56 -46H56L14 8V52L-14 38V8Z" fill="${XC.G}"/>` + xc(-22, -62, 8, XC.A) + xc(4, -66, 8, XC.P) + xc(28, -60, 8, XC.Y))) }),
    // 13 · Primer encuentro: dos sillas y puerta abierta
    13: () => ({ tint: '#FAF0EA', road: 'ribbon', svg: svg(xbg('#FAF0EA')
      + xg(288, 165, [[-50, XC.P], [50, XC.G]].map(([x, c]) => `<g transform="translate(${x} 10) scale(1.35)">` + xr(-24, -52, 48, 66, c, 12) + xr(-30, 0, 60, 32, c, 8) + xl('M-20 36V50M20 36V50', XC.K, 7) + `</g>`).join('') + xc(0, -84, 14, XC.Y))
      + xg(95, 480, xr(-40, -58, 62, 114, XC.Y, 4) + `<path d="M22 -58L58 -44V68L22 56Z" fill="${XC.A}"/>` + xc(32, 8, 5, '#fff') + xl('M-54 58H22', XC.K, 7))) }),
    // 14 · Poner nombre y decidir: balanza y cruce de caminos
    14: () => ({ tint: '#F5F0E8', road: 'maze', svg: svg(xbg('#F5F0E8')
      + xg(288, 165, xl('M0 -62V76M-40 82H40M-84 -36L84 -64', XC.K, 10) + xl('M-84 -36L-108 30M-84 -36L-60 30M84 -64L60 2M84 -64L108 2', XC.K, 4) + `<path d="M-114 30H-54Q-58 62 -84 62T-114 30Z" fill="${XC.A}"/><path d="M54 2H114Q110 34 84 34T54 2Z" fill="${XC.G}"/>` + xc(0, -66, 14, XC.Y))
      + xg(95, 480, xl('M0 58V-58', XC.K, 9) + `<path d="M-6 -48H40L56 -34L40 -20H-6Z" fill="${XC.P}"/><path d="M6 -10H-40L-56 4L-40 18H6Z" fill="${XC.V}"/>`)) }),
    // 15 · Aliviar los síntomas: grupo en círculo y luna de buen sueño
    15: () => ({ tint: '#EAF6EE', road: 'rope', svg: svg(xbg('#EAF6EE')
      + xg(288, 165, Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3 - Math.PI / 2; return persona(f(70 * Math.cos(a)), f(70 * Math.sin(a)) + 4, [XC.P, XC.A, XC.G, XC.Y, XC.V, XC.K][i], .66); }).join('') + corazon(0, 0, XC.A, .9))
      + xg(95, 480, `<path d="M14 -52A52 52 0 1 0 50 26A42 42 0 0 1 14 -52Z" fill="${XC.V}"/>` + xc(36, -36, 6, XC.Y) + xc(52, -8, 4, XC.Y))) }),
    // 16 · Recuperar poder y proyecto: camino al amanecer y llave de casa
    16: () => ({ tint: '#FDF4E3', road: 'trail', svg: svg(xbg('#FDF4E3')
      + xg(288, 165, xc(0, -18, 46, XC.Y) + [-70, -35, 0, 35, 70].map(a => `<g transform="translate(0 -18) rotate(${a})">` + xl('M0 -60V-80', XC.Y, 9) + `</g>`).join('') + `<path d="M-112 92Q-60 0 0 14Q60 0 112 92Z" fill="${XC.G}"/><path d="M-26 92Q-4 52 -4 18H6Q12 54 40 92Z" fill="#fff"/>`)
      + xg(95, 480, `<circle cx="-26" cy="-16" r="24" stroke="${XC.P}" stroke-width="13"/>` + xl('M-8 2L46 48M24 30L38 14M38 42L50 28', XC.P, 12))) }),
  };
  const cerebro = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-78 18C-96 -2 -88 -40 -58 -46C-48 -74 -8 -82 12 -66C44 -78 84 -50 78 -18C96 2 84 36 56 36H20C14 48 4 52 -6 48L-18 36C-44 44 -70 38 -78 18Z" fill="${c}"/><path d="M14 40L30 40L36 78H18Z" fill="${c}"/><path d="M-58 -46C-46 -44 -38 -36 -38 -24M12 -66C6 -56 8 -44 18 -38M78 -18C64 -22 52 -16 48 -6M-78 18C-62 20 -50 14 -44 4M-10 -14C-20 -4 -16 12 -2 16" stroke="#fff" stroke-width="7" fill="none"/></g>`;
  const NT = {
    // 1 · Trauma y cerebro: cerebro con lupa y huellas
    1: () => ({ tint: '#EAF1F7', road: 'dots', svg: svg(xbg('#EAF1F7')
      + xg(288, 165, cerebro(-6, -4, XC.P, 1.05) + `<circle cx="34" cy="-8" r="40" stroke="${XC.K}" stroke-width="11"/>` + xl('M62 22L98 62', XC.K, 16))
      + xg(95, 480, [[-26, 36, -12], [12, 4, 10], [-14, -30, -12], [24, -58, 10]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="11" ry="17" fill="${XC.A}"/><circle cy="23" r="8" fill="${XC.A}"/></g>`).join(''))) }),
    // 2 · Alarma y freno: campana y pedal o señal de pausa
    2: () => ({ tint: '#FBF1E5', road: 'ecg', svg: svg(xbg('#FBF1E5')
      + xg(288, 165, `<path d="M-72 46Q-50 24 -50 -24A50 50 0 0 1 50 -24Q50 24 72 46Z" fill="${XC.Y}"/>` + xc(0, 64, 17, XC.K) + xc(0, -84, 11, XC.K) + xl('M-82 -50Q-96 -26 -86 0M82 -50Q96 -26 86 0', XC.A, 10))
      + xg(95, 480, xc(0, 0, 54, XC.G) + xr(-22, -26, 15, 52, '#fff', 4) + xr(7, -26, 15, 52, '#fff', 4))) }),
    // 3 · Memoria: cuadro torcido de fotos y reloj sin agujas
    3: () => ({ tint: '#F1EEF8', road: 'pegs', svg: svg(xbg('#F1EEF8')
      + xg(288, 165, `<g transform="translate(-40 -28) rotate(-14)">` + xr(-44, -50, 88, 100, XC.V, 6) + xr(-34, -40, 68, 62, '#fff', 3) + `</g><g transform="translate(42 26) rotate(12)">` + xr(-44, -50, 88, 100, XC.P, 6) + xr(-34, -40, 68, 62, '#fff', 3) + xl('M-26 14L-6 -14L8 4L18 -8L28 14', XC.P, 7) + `</g>`)
      + xg(95, 480, `<circle r="50" fill="#fff" stroke="${XC.A}" stroke-width="12"/>` + [0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})">` + xl('M0 -38V-31', XC.K, 6) + `</g>`).join('') + xl('M-10 -8A11 11 0 1 1 3 6V12M3 24V25', XC.A, 8))) }),
    // 4 · Escáneres: aro de resonancia y red de nodos
    4: () => ({ tint: '#E8F3F6', road: 'grid', svg: svg(xbg('#E8F3F6')
      + xg(288, 165, xr(-94, -88, 188, 168, XC.P, 26) + xc(0, -10, 60, '#fff') + xc(0, -10, 46, XC.K) + xr(-30, 2, 60, 16, XC.Y, 8) + xr(-70, 54, 140, 16, XC.G, 8))
      + xg(95, 480, xl('M-44 -30L0 -48L42 -14L26 36L-30 40L-44 -30L26 36M0 -48L-30 40M42 -14L-44 -30', XC.K, 6) + xc(-44, -30, 14, XC.A) + xc(0, -48, 12, XC.P) + xc(42, -14, 15, XC.G) + xc(26, 36, 12, XC.V) + xc(-30, 40, 14, XC.Y))) }),
    // 5 · Sangre, genes y pulso: tubo de muestra y corazón con pulso
    5: () => ({ tint: '#F9ECE8', road: 'dna', svg: svg(xbg('#F9ECE8')
      + xg(288, 165, `<g transform="rotate(18)">` + xr(-30, -92, 60, 180, '#fff', 28) + `<path d="M-30 -14H30V58A30 30 0 0 1 -30 58Z" fill="${XC.A}"/>` + xr(-38, -104, 76, 24, XC.K, 8) + `</g>` + `<path d="M74 -10C74 -10 54 18 54 32A20 20 0 0 0 94 32C94 18 74 -10 74 -10Z" fill="${XC.P}"/>`)
      + xg(95, 480, corazon(0, -2, XC.V, 1.9) + xl('M-62 4H-28L-16 -18L2 24L14 -6L22 4H62', XC.K, 6))) }),
    // 6 · Del grupo a la persona: muchas siluetas y una en color, regla
    6: () => ({ tint: '#F3F7E8', road: 'bars', svg: svg(xbg('#F3F7E8')
      + xg(288, 165, [[-70, -40, XC.P], [0, -50, XC.P], [70, -40, XC.P], [-36, 46, XC.P], [40, 50, XC.A]].map(([x, y, c], i) => persona(x, y, c, i === 4 ? 1.15 : .8)).join(''))
      + xg(95, 480, xl('M-60 36C-34 36 -30 -44 0 -44S34 36 60 36', XC.G, 11) + xl('M-62 52H62', XC.K, 7) + xl('M30 52V6', XC.A, 8) + xc(30, -4, 9, XC.A))) }),
    // 7 · Crecer con peligro en casa: casa con tormenta y adulto con bebé
    7: () => ({ tint: '#F6ECF2', road: 'vine', svg: svg(xbg('#F6ECF2')
      + xg(288, 165, `<path d="M0 -50L84 12H64V88H-64V12H-84Z" fill="${XC.V}"/>` + persona(0, 56, '#fff', .75) + `<path d="M-70 -58A24 24 0 0 1 -54 -98A34 34 0 0 1 8 -102A28 28 0 0 1 48 -58Z" fill="${XC.K}"/>` + xl('M66 -84L52 -58H72L58 -32', XC.Y, 9))
      + xg(95, 480, persona(-12, 6, XC.P, 1.15) + persona(20, 34, XC.Y, .6))) }),
    // 8 · Ecos en la vida adulta: dos personas y ondas, puente
    8: () => ({ tint: '#EAF5F1', road: 'rope', svg: svg(xbg('#EAF5F1')
      + xg(288, 165, persona(-58, 30, XC.P, 1.2) + persona(58, 30, XC.G, 1.2) + xl('M-18 -16Q-6 -30 -18 -44M-2 -4Q18 -30 -2 -56M18 -16Q6 -30 18 -44', XC.A, 8))
      + xg(95, 480, xl('M-62 30H62', XC.K, 11) + xl('M-50 30Q0 -56 50 30', XC.Y, 11) + xl('M-24 30V-2M0 30V-12M24 30V-2', XC.K, 6))) }),
    // 9 · Generaciones: árbol con siluetas y eslabón abierto
    9: () => ({ tint: '#F5F0E8', road: 'chain', svg: svg(xbg('#F5F0E8')
      + xg(288, 165, xl('M0 -40V2M-58 40V2H58V40', XC.K, 9) + persona(0, -52, XC.V, .95) + persona(-58, 70, XC.P, .85) + persona(58, 70, XC.G, .85))
      + xg(95, 480, `<g transform="rotate(-28)"><rect x="-66" y="-19" width="60" height="38" rx="19" stroke="${XC.P}" stroke-width="12"/>` + xl('M26 -19H40A19 19 0 0 1 40 19H22', XC.A, 12) + `</g>`)) }),
    // 10 · Defensas: escudo y escalones
    10: () => ({ tint: '#E9EEF8', road: 'maze', svg: svg(xbg('#E9EEF8')
      + xg(288, 165, `<path d="M0 -96L78 -70V-6Q74 60 0 96Q-74 60 -78 -6V-70Z" fill="${XC.P}"/><path d="M0 -74L58 -54V-6Q54 46 0 74Z" fill="${XC.G}"/>`)
      + xg(95, 480, `<path d="M-60 -50H-26V-18H8V14H42V50H-60Z" fill="${XC.V}"/>` + xl('M0 -56L48 -56M34 -68L50 -56L34 -44', XC.A, 8))) }),
    // 11 · El cuerpo que crece: marcas de altura y brote
    11: () => ({ tint: '#EDF6EA', road: 'ruler', svg: svg(xbg('#EDF6EA')
      + xg(288, 165, xr(56, -100, 34, 196, XC.Y, 6) + xl('M56 -76H74M56 -46H68M56 -16H74M56 14H68M56 44H74M56 74H68', XC.K, 6) + persona(-60, 52, XC.P, .8) + persona(6, 42, XC.A, 1.2))
      + xg(95, 480, xl('M0 52V-16', XC.K, 9) + `<path d="M0 -4C-8 -38 -40 -44 -58 -38C-54 -10 -30 2 0 -4Z" fill="${XC.G}"/><path d="M0 -20C6 -52 34 -62 54 -56C52 -28 30 -14 0 -20Z" fill="${XC.P}"/><path d="M-40 52H40L30 72H-30Z" fill="${XC.A}"/>`)) }),
    // 12 · Intimidad: dos manos o corazones cercanos y llave propia
    12: () => ({ tint: '#FAF0EA', road: 'ribbon', svg: svg(xbg('#FAF0EA')
      + xg(288, 165, corazon(-38, -6, XC.A, 2, -10) + corazon(48, 20, XC.P, 1.5, 12) + xl('M-96 78Q0 104 96 78', XC.G, 9))
      + xg(95, 480, `<circle cx="-24" cy="-22" r="24" stroke="${XC.Y}" stroke-width="14"/>` + xl('M-6 -4L44 46M26 28L40 14M40 42L54 28', XC.Y, 13))) }),
    // 13 · Tratamientos: dos sillas y piezas
    13: () => ({ tint: '#EEF1F8', road: 'axon', svg: svg(xbg('#EEF1F8')
      + xg(288, 165, cerebro(0, -8, XC.G, 1.05) + xr(-16, -44, 32, 82, '#fff', 8) + xr(-41, -19, 82, 32, '#fff', 8))
      + xg(95, 480, `<path d="M-52 -44H-4V-28A13 13 0 1 1 -4 -4V14H-52Z" fill="${XC.P}"/><path d="M6 -4H54V54H6V38A13 13 0 1 0 6 12Z" fill="${XC.A}"/>`)) }),
    // 14 · Línea de la vida: cuerda con flores y piedras, cuaderno
    14: () => ({ tint: '#FAF3E6', road: 'trail', svg: svg(xbg('#FAF3E6')
      + xg(288, 165, xl('M-100 30C-60 -40 -30 70 10 0S70 -30 100 -60', XC.Y, 11) + [[-62, 0, XC.A], [22, -12, XC.V]].map(([x, y, c]) => [0, 72, 144, 216, 288].map(a => `<circle cx="${f(x + 17 * Math.cos(a * Math.PI / 180))}" cy="${f(y + 17 * Math.sin(a * Math.PI / 180))}" r="12" fill="${c}"/>`).join('') + xc(x, y, 9, '#fff')).join('') + `<ellipse cx="-18" cy="28" rx="24" ry="17" fill="${XC.K}"/><ellipse cx="74" cy="-40" rx="20" ry="15" fill="${XC.K}"/>`)
      + xg(95, 480, xr(-44, -54, 84, 108, XC.P, 8) + xr(-30, -42, 58, 84, '#fff', 4) + xl('M-18 -22H16M-18 -2H16M-18 18H4', XC.K, 6) + `<path d="M22 54L50 10L62 18L36 60L20 66Z" fill="${XC.A}"/>`)) }),
    // 15 · Cuentos: libro abierto con faro y bocadillos
    15: () => ({ tint: '#F1EEF8', road: 'talk', svg: svg(xbg('#F1EEF8')
      + xg(288, 165, `<path d="M-100 20Q-50 -2 0 26Q50 -2 100 20V88Q50 66 0 94Q-50 66 -100 88Z" fill="${XC.P}"/>` + xl('M0 26V94', '#fff', 6) + `<path d="M-16 22L-9 -62H9L16 22Z" fill="${XC.A}"/>` + xr(-16, -82, 32, 22, XC.K, 4) + `<path d="M18 -74L88 -100V-48Z" fill="${XC.Y}"/><path d="M-18 -74L-88 -100V-48Z" fill="${XC.Y}"/>`)
      + xg(95, 480, bubble(-60, -56, 96, 56, XC.G, 1) + bubble(-20, 20, 84, 48, XC.V, 1, 'r'))) }),
    // 16 · Trauma largo: madeja que se desenreda y camino al sol
    16: () => ({ tint: '#F3F7E8', road: 'spread', svg: svg(xbg('#F3F7E8')
      + xg(288, 165, xc(-28, 6, 66, XC.A) + xl('M-84 -10C-50 -40 0 -40 32 -14M-90 18C-50 -10 4 -8 36 20M-70 52C-40 24 6 26 26 42M-60 -44C-20 -20 -6 20 -14 68M4 -48C-20 -10 -40 20 -66 42', '#fff', 6) + xl('M34 34C60 60 84 20 104 50', XC.A, 9))
      + xg(95, 480, xc(0, -14, 24, XC.Y) + xl('M0 -56V-50M-40 -36L-34 -31M40 -36L34 -31', XC.Y, 8) + `<path d="M-64 50Q-30 4 0 20T64 50Z" fill="${XC.G}"/>` + xl('M-8 50Q10 38 -2 26', '#fff', 8))) }),
  };

  // Acoso escolar y ciberacoso
  const AQ = {
    // 1 · Qué es acoso: uno frente a tres y balanza inclinada
    1: () => ({ tint: '#EEF3F8', road: 'talk', svg: svg(xbg('#EEF3F8')
      + xg(288, 165, persona(-76, 30, XC.K, .95) + persona(4, -8, XC.A, .8) + persona(34, 52, XC.A, .8) + persona(64, -8, XC.A, .8) + xl('M-38 30L-18 30', XC.Y, 9))
      + xg(95, 480, xl('M0 -40V44M-28 48H28M-54 -14L54 -44', XC.K, 9) + xc(-54, 2, 20, XC.A) + xc(54, -28, 11, XC.P))) }),
    // 2 · Formas: puño, bocadillo con aspas y mochila
    2: () => ({ tint: '#FAF1E6', road: 'pegs', svg: svg(xbg('#FAF1E6')
      + xg(288, 165, bubble(-98, -88, 132, 78, XC.A, 1) + xl('M-64 -66L-44 -32M-44 -66L-64 -32M-20 -66L0 -32M0 -66L-20 -32', '#fff', 8) + bubble(-22, 20, 120, 70, XC.P, 1, 'r'))
      + xg(95, 480, xl('M-18 -46Q0 -72 18 -46', XC.K, 8) + xr(-38, -46, 76, 96, XC.G, 20) + xr(-26, 2, 52, 34, XC.Y, 8) + xl('M-10 14H10', XC.K, 5))) }),
    // 3 · Cuánto ocurre: cuatro barras con distinto corte y lupa
    3: () => ({ tint: '#EAF5F1', road: 'bars', svg: svg(xbg('#EAF5F1')
      + xg(288, 165, [[-78, 40, XC.P], [-34, 78, XC.Y], [10, 120, XC.A], [54, 120, XC.V]].map(([x, h, c]) => xr(x, 70 - h, 34, h, c, 5)).join('') + xl('M-94 76H100', XC.K, 8) + xl('M-90 14H96', XC.K, 4))
      + xg(95, 480, `<circle cx="-6" cy="-10" r="36" stroke="${XC.K}" stroke-width="10"/>` + xl('M22 18L50 48', XC.K, 14) + xl('M-20 -10H8M-6 -24V4', XC.A, 7))) }),
    // 4 · Un asunto de grupo: corro de seis papeles y ojo que mira
    4: () => ({ tint: '#F3EEF8', road: 'dots', svg: svg(xbg('#F3EEF8')
      + xg(288, 165, [XC.A, XC.Y, XC.Y, XC.G, XC.G, XC.P].map((c, i) => { const a = i * Math.PI / 3 - Math.PI / 2; return persona(f(76 * Math.cos(a)), f(76 * Math.sin(a)) + 6, c, .62); }).join('') + xc(0, 2, 20, XC.K))
      + xg(95, 480, `<path d="M-56 0Q0 -56 56 0Q0 56 -56 0Z" fill="${XC.P}"/>` + xc(0, 0, 22, '#fff') + xc(0, 0, 11, XC.K))) }),
    // 5 · La familia: casa con ventanas y dos hermanos
    5: () => ({ tint: '#FBF0E9', road: 'street', svg: svg(xbg('#FBF0E9')
      + xg(288, 165, `<path d="M0 -96L100 -18H78V88H-78V-18H-100Z" fill="${XC.A}"/>` + xr(-54, 2, 40, 40, '#fff', 4) + xr(14, 2, 40, 86, XC.K, 4) + xl('M-34 2V42M-54 22H-14', XC.A, 5))
      + xg(95, 480, persona(-24, 4, XC.P, 1.05) + persona(32, 18, XC.Y, .72))) }),
    // 6 · Por qué ocurre: cinco niveles y podio
    6: () => ({ tint: '#EEF6EA', road: 'wave', svg: svg(xbg('#EEF6EA')
      + xg(288, 165, xc(0, 0, 98, XC.P) + xc(0, 12, 80, XC.G) + xc(0, 24, 62, XC.Y) + xc(0, 36, 44, XC.A) + xc(0, 48, 26, XC.K))
      + xg(95, 480, xr(-56, 8, 36, 46, XC.P, 4) + xr(-18, -18, 36, 72, XC.A, 4) + xr(20, 20, 36, 34, XC.G, 4) + `<path d="M-18 -30V-58L-7 -46L0 -62L7 -46L18 -58V-30Z" fill="${XC.Y}"/>`)) }),
    // 7 · Culpa y silencio: círculo que se cierra y boca con cremallera
    7: () => ({ tint: '#F8ECEF', road: 'chain', svg: svg(xbg('#F8ECEF')
      + xg(288, 165, xl('M70 -42A82 82 0 1 0 80 22', XC.A, 14) + `<path d="M44 -50L94 -60L82 -10Z" fill="${XC.A}"/>` + persona(0, 12, XC.P, 1.15))
      + xg(95, 480, xc(0, 0, 50, XC.Y) + xc(-17, -12, 6, XC.K) + xc(17, -12, 6, XC.K) + xl('M-26 20H26', XC.K, 6) + xl('M-18 12V28M-6 12V28M6 12V28M18 12V28', XC.K, 4))) }),
    // 8 · Lo que deja: nube que se aclara y corazón con tirita
    8: () => ({ tint: '#E9F0F8', road: 'crumbs', svg: svg(xbg('#E9F0F8')
      + xg(288, 165, xc(46, -44, 38, XC.Y) + `<path d="M-92 34A32 32 0 0 1 -72 -26A44 44 0 0 1 10 -34A36 36 0 0 1 62 34Z" fill="${XC.P}"/>` + xl('M-60 56L-68 78M-20 56L-28 78', XC.V, 8) + xl('M30 62Q52 44 74 62', XC.G, 8))
      + xg(95, 480, corazon(0, 0, XC.A, 1.7) + `<g transform="rotate(-32)">` + xr(-34, -11, 68, 22, '#fff', 11) + xc(-7, 0, 3, XC.K) + xc(7, 0, 3, XC.K) + `</g>`)) }),
    // 9 · Señales: calendario con un día marcado y mapa con cruz
    9: () => ({ tint: '#F5F3E6', road: 'grid', svg: svg(xbg('#F5F3E6')
      + xg(288, 165, xr(-84, -74, 168, 156, XC.P, 12) + xr(-72, -40, 144, 110, '#fff', 4) + [-52, -18, 16, 50].map(x => [-22, 10, 42].map(y => xr(x - 8, y - 4, 18, 18, x === 16 && y === 10 ? XC.A : XC.G, 4)).join('')).join('') + xl('M-46 -88V-62M46 -88V-62', XC.K, 9))
      + xg(95, 480, `<path d="M-56 -36L-18 -50L18 -36L56 -50V38L18 52L-18 38L-56 52Z" fill="${XC.Y}"/>` + xl('M-38 26Q-14 -10 8 10', XC.K, 5) + xl('M20 -18L40 4M40 -18L20 4', XC.A, 8))) }),
    // 10 · Prevenir: paraguas sobre la clase y planta que crece
    10: () => ({ tint: '#EBF6EE', road: 'vine', svg: svg(xbg('#EBF6EE')
      + xg(288, 165, `<path d="M-98 -6A98 84 0 0 1 98 -6Q74 -24 49 -6Q24 -24 0 -6Q-24 -24 -49 -6Q-74 -24 -98 -6Z" fill="${XC.G}"/>` + xl('M0 -10V40', XC.K, 8) + persona(-54, 52, XC.P, .75) + persona(0, 62, XC.A, .75) + persona(54, 52, XC.Y, .75))
      + xg(95, 480, xl('M0 20V-34', XC.G, 9) + `<path d="M0 -8Q-38 -10 -40 -42Q-4 -42 0 -8ZM0 -24Q34 -28 38 -60Q2 -58 0 -24Z" fill="${XC.G}"/><path d="M-34 14H34L24 56H-24Z" fill="${XC.A}"/>`)) }),
    // 11 · Actuar: reloj de veinticuatro horas y lista de pasos
    11: () => ({ tint: '#FAF2E4', road: 'ruler', svg: svg(xbg('#FAF2E4')
      + xg(288, 165, `<circle r="86" fill="#fff" stroke="${XC.A}" stroke-width="15"/>` + xl('M0 -50V0L36 22', XC.K, 11) + [0, 90, 180, 270].map(a => `<g transform="rotate(${a})">` + xl('M0 -66V-58', XC.P, 8) + `</g>`).join(''))
      + xg(95, 480, xr(-44, -54, 88, 110, XC.P, 8) + [-30, 0, 30].map(y => xc(-24, y, 7, XC.Y) + xl(`M-8 ${y}H28`, '#fff', 7)).join(''))) }),
    // 12 · Lo que empeora: señal de prohibido sobre dos sillas y puente roto
    12: () => ({ tint: '#F9ECE8', road: 'maze', svg: svg(xbg('#F9ECE8')
      + xg(288, 165, persona(-36, 12, XC.P, 1) + persona(36, 12, XC.Y, 1) + `<circle r="88" stroke="${XC.A}" stroke-width="15"/>` + xl('M-62 -62L62 62', XC.A, 15))
      + xg(95, 480, xl('M-60 -4Q-44 -38 -12 -34M60 -4Q44 -38 16 -28', XC.K, 9) + xl('M-60 2V42M-34 -18V42M60 2V42M34 -18V42', XC.V, 8) + xl('M-8 -14L2 4L-6 18', XC.A, 7))) }),
    // 13 · Se conecta: móvil con avisos y flecha de reenviar
    13: () => ({ tint: '#ECEAF8', road: 'beam', svg: svg(xbg('#ECEAF8')
      + xg(288, 165, xr(-46, -92, 92, 180, XC.K, 16) + xr(-36, -74, 72, 138, '#fff', 6) + xr(-26, -60, 44, 22, XC.V, 9) + xr(-8, -28, 34, 22, XC.A, 9) + xr(-26, 4, 50, 22, XC.V, 9) + xc(0, 76, 6, '#fff') + xc(48, -86, 22, XC.A))
      + xg(95, 480, xl('M-46 34Q-42 -14 18 -14', XC.P, 13) + `<path d="M12 -46L56 -14L12 18Z" fill="${XC.P}"/>`)) }),
    // 14 · En la red: escudo con visto bueno y captura guardada
    14: () => ({ tint: '#E7F4F5', road: 'water', svg: svg(xbg('#E7F4F5')
      + xg(288, 165, `<path d="M0 -96L82 -66V-6Q82 62 0 98Q-82 62 -82 -6V-66Z" fill="${XC.G}"/>` + xl('M-36 2L-8 32L40 -28', '#fff', 16))
      + xg(95, 480, xr(-50, -32, 100, 78, XC.P, 10) + xr(-20, -46, 40, 20, XC.P, 6) + xc(0, 8, 26, '#fff') + xc(0, 8, 15, XC.Y))) }),
    // 15 · Que nos cuente: coche con dos personas y oreja que escucha
    15: () => ({ tint: '#F7F1E3', road: 'trail', svg: svg(xbg('#F7F1E3')
      + xg(288, 165, `<path d="M-62 -8L-36 -58H36L62 -8Z" fill="${XC.P}"/>` + xr(-98, -10, 196, 54, XC.P, 18) + xc(-16, -28, 13, XC.Y) + xc(18, -26, 10, XC.A) + xc(-54, 46, 22, XC.K) + xc(54, 46, 22, XC.K) + bubble(-4, -112, 78, 38, XC.G, 1))
      + xg(95, 480, xl('M-26 -6C-30 -50 34 -58 38 -14C40 12 14 18 12 38C8 62 -24 58 -24 36', XC.V, 12) + xl('M-4 -8C-4 -28 18 -28 16 -10C14 2 4 4 4 14', XC.V, 8))) }),
    // 16 · Cine y cierre: claqueta y puerta abierta con luz
    16: () => ({ tint: '#F2EEF4', road: 'ribbon', svg: svg(xbg('#F2EEF4')
      + xg(288, 165, xr(-90, -26, 180, 110, XC.K, 10) + `<g transform="rotate(-12 -88 -34)">` + xr(-90, -62, 180, 30, XC.K, 6) + xl('M-62 -58L-76 -36M-26 -58L-40 -36M10 -58L-4 -36M46 -58L32 -36M82 -58L68 -36', '#fff', 9) + `</g><path d="M-20 -2L34 28L-20 58Z" fill="${XC.Y}"/>`)
      + xg(95, 480, xr(-40, -58, 70, 114, XC.Y, 4) + `<path d="M-40 -58L-4 -40V70L-40 56Z" fill="${XC.G}"/>` + xc(-12, 12, 5, '#fff') + xl('M-54 58H46', XC.K, 7))) }),
  };

  // Duelo patológico
  const vela = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})">` + xr(-13, -14, 26, 62, c, 5) + xl('M0 -14V-24', XC.K, 4) + `<path d="M0 -62Q20 -36 0 -24Q-20 -36 0 -62Z" fill="${XC.Y}"/></g>`;
  const DU = {
    // 1 · La muerte escondida: biombo que tapa una silla y vela
    1: () => ({ tint: '#EFF2F6', road: 'night', svg: svg(xbg('#EFF2F6')
      + xg(288, 165, `<path d="M-96 -70L-40 -86V86L-96 70Z" fill="${XC.P}"/><path d="M-36 -86L20 -70V70L-36 86Z" fill="${XC.V}"/>` + xl('M44 -46V76M44 20H92V76', XC.K, 9) + xl('M-82 -40L-52 -48M-82 0L-52 -4M-22 -48L8 -40M-22 -4L8 0', '#fff', 5))
      + xg(95, 480, vela(0, 6, XC.A, 1.05) + xl('M-44 56H44', XC.K, 8))) }),
    // 2 · Para qué sirve lo que duele: cuatro caras y una ola
    2: () => ({ tint: '#FBF1E6', road: 'water', svg: svg(xbg('#FBF1E6')
      + xg(288, 165, [[-46, -42, XC.P, 'M-14 16Q0 2 14 16'], [46, -42, XC.A, 'M-14 12H14'], [-46, 50, XC.V, 'M-7 12A7 7 0 1 0 7 12A7 7 0 1 0 -7 12'], [46, 50, XC.G, 'M-14 6Q0 20 14 6']].map(([x, y, c, m]) => `<g transform="translate(${x} ${y})">` + xc(0, 0, 40, c) + xc(-13, -9, 5, '#fff') + xc(13, -9, 5, '#fff') + xl(m, '#fff', 5) + `</g>`).join(''))
      + xg(95, 480, xl('M-58 -18Q-38 -46 -18 -18T22 -18T62 -18', XC.P, 10) + xl('M-58 14Q-38 -14 -18 14T22 14T62 14', XC.G, 10) + xl('M-58 46Q-38 18 -18 46T22 46T62 46', XC.Y, 10))) }),
    // 3 · Qué es el duelo: cinco capas alrededor de una persona y lazo
    3: () => ({ tint: '#EEF5EE', road: 'dots', svg: svg(xbg('#EEF5EE')
      + xg(288, 165, [[98, XC.P], [84, XC.G], [70, XC.Y], [56, XC.A], [42, XC.V]].map(([r, c]) => `<circle r="${r}" stroke="${c}" stroke-width="9"/>`).join('') + persona(0, 8, XC.K, .6))
      + xg(95, 480, xl('M-26 52L20 -28Q28 -54 0 -56Q-28 -54 -20 -28L26 52', XC.K, 14))) }),
    // 4 · Las etapas: escalera tachada y cinco curvas
    4: () => ({ tint: '#F8EEEC', road: 'ruler', svg: svg(xbg('#F8EEEC')
      + xg(288, 165, [0, 1, 2, 3, 4].map(i => xr(-92 + i * 37, 60 - i * 32, 34, 28 + i * 32, [XC.P, XC.A, XC.Y, XC.V, XC.G][i], 4)).join('') + xl('M-92 -66L-44 -18M-44 -66L-92 -18', XC.K, 10))
      + xg(95, 480, xl('M-54 -52V50H56', XC.K, 7) + xl('M-42 30Q0 22 48 30', XC.G, 7) + xl('M-42 10Q-16 -66 8 -6T48 22', XC.A, 7) + xl('M-42 12Q-16 -40 48 -40', XC.P, 7))) }),
    // 5 · Tareas, vaivén y significado: péndulo entre dos lados y libro
    5: () => ({ tint: '#EAF3F4', road: 'ribbon', svg: svg(xbg('#EAF3F4')
      + xg(288, 165, xl('M-70 -88H70M0 -88L-50 34', XC.K, 8) + xl('M0 -88L50 34', XC.Y, 5) + xc(-54, 44, 26, XC.P) + xc(54, 44, 26, XC.G) + xl('M-40 88Q0 104 40 88M28 78L42 88L30 100M-28 78L-42 88L-30 100', XC.A, 7))
      + xg(95, 480, `<path d="M0 -28Q-28 -46 -60 -34V38Q-28 26 0 44Z" fill="${XC.A}"/><path d="M0 -28Q28 -46 60 -34V38Q28 26 0 44Z" fill="${XC.P}"/>` + xl('M-46 -14L-14 -10M-46 8L-14 12M14 -10L46 -14M14 12L46 8', '#fff', 5))) }),
    // 6 · Muchas formas de perder: silueta a trazos, huella y signo de pregunta
    6: () => ({ tint: '#F3EEF8', road: 'crumbs', svg: svg(xbg('#F3EEF8')
      + xg(288, 165, persona(-50, 18, XC.P, 1.15) + `<g transform="translate(50 18) scale(1.15)" stroke="${XC.V}" stroke-width="7" stroke-dasharray="11 12"><circle cy="-40" r="19"/><path d="M-34 44V20A34 34 0 0 1 34 20V44Z"/></g>`)
      + xg(95, 480, `<ellipse cx="0" cy="22" rx="28" ry="23" fill="${XC.A}"/>` + [[-36, -8], [-13, -30], [13, -30], [36, -8]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="15" fill="${XC.A}"/>`).join(''))) }),
    // 7 · Duelo prolongado: reloj parado y nudo en el camino
    7: () => ({ tint: '#FAF3E3', road: 'chain', svg: svg(xbg('#FAF3E3')
      + xg(288, 165, `<circle r="84" fill="#fff" stroke="${XC.P}" stroke-width="15"/>` + xl('M0 -46V0L-32 18', XC.K, 11) + xr(-34, 36, 24, 62, XC.A, 5) + xr(10, 36, 24, 62, XC.A, 5))
      + xg(95, 480, xl('M-60 8C-20 -56 56 -40 30 8S-46 42 -24 2S36 20 62 4', XC.V, 12))) }),
    // 8 · Quién corre más riesgo: balanza de factores y red de apoyo
    8: () => ({ tint: '#EAF1F8', road: 'bars', svg: svg(xbg('#EAF1F8')
      + xg(288, 165, xl('M0 -76V76M-40 82H40M-82 -36L82 -66', XC.K, 9) + xr(-106, 0, 48, 24, XC.A, 4) + xr(-98, -24, 32, 24, XC.Y, 4) + xl('M-82 -34L-108 26H-56ZM82 -64L56 -6H108Z', XC.P, 6) + corazon(82, -22, XC.G, .6))
      + xg(95, 480, xl('M-44 -32L0 4L44 -32M0 4L-44 40M0 4L44 40M-44 -32V40M44 -32V40', XC.K, 5) + [[-44, -32, XC.P], [44, -32, XC.G], [-44, 40, XC.Y], [44, 40, XC.V]].map(([x, y, c]) => xc(x, y, 14, c)).join('') + xc(0, 4, 18, XC.A))) }),
    // 9 · Distinguir y evaluar: lupa sobre tres círculos y cuestionario
    9: () => ({ tint: '#F2F5E8', road: 'grid', svg: svg(xbg('#F2F5E8')
      + xg(288, 165, `<g opacity=".8">` + xc(-32, 14, 46, XC.P) + xc(32, 14, 46, XC.A) + xc(0, -38, 46, XC.Y) + `</g><circle cy="-4" r="88" stroke="${XC.K}" stroke-width="10"/>` + xl('M62 62L96 98', XC.K, 16))
      + xg(95, 480, xr(-42, -54, 84, 110, XC.P, 8) + [-30, 0, 30].map((y, i) => xl(`M-28 ${y}H-2`, '#fff', 6) + [10, 26].map((x, j) => xc(x, y, 6, j === i % 2 ? XC.Y : '#fff')).join('')).join(''))) }),
    // 10 · Duelo por suicidio: interrogación en la niebla y dos manos que se dan
    10: () => ({ tint: '#EEF0F5', road: 'trail', svg: svg(xbg('#EEF0F5')
      + xg(288, 165, xl('M-32 -44Q-30 -88 6 -86Q44 -82 38 -42Q32 -14 4 0V22', XC.P, 17) + xc(4, 56, 12, XC.P) + xl('M-96 82H-30M-8 82H94M-74 104H40', XC.V, 9))
      + xg(95, 480, persona(-28, 6, XC.G, .95) + persona(30, 6, XC.Y, .95) + xl('M-26 30Q2 50 28 30', XC.K, 9))) }),
    // 11 · La muerte de un hijo: cometa que se va y zapatitos
    11: () => ({ tint: '#EAF4FA', road: 'rope', svg: svg(xbg('#EAF4FA')
      + xg(288, 165, `<path d="M28 -96L82 -46L30 24L-16 -40Z" fill="${XC.A}"/>` + xl('M28 -96L30 24M-16 -40L82 -46', '#fff', 5) + xl('M30 24Q-8 46 -20 72T-84 104', XC.K, 5) + `<path d="M-2 44L-20 38L-14 60ZM-22 74L-42 64L-34 88Z" fill="${XC.Y}"/>`)
      + xg(95, 480, [-58, 8].map(x => `<path d="M${x} -28H${x + 24}V-2Q${x + 50} -2 ${x + 50} 26H${x}Z" fill="${XC.G}"/>` + xr(x - 4, -40, 32, 16, XC.Y, 7) + xl(`M${x + 2} 30H${x + 48}`, XC.K, 6)).join(''))) }),
    // 12 · Según la edad: tres figuras crecientes y charcos
    12: () => ({ tint: '#F0F7EC', road: 'vine', svg: svg(xbg('#F0F7EC')
      + xg(288, 165, persona(-84, 46, XC.Y, .62) + persona(-28, 28, XC.G, .95) + persona(42, 20, XC.P, 1.1) + xl('M90 2V68', XC.K, 7) + xl('M-106 78H100', XC.K, 6))
      + xg(95, 480, `<ellipse cx="0" cy="38" rx="56" ry="16" fill="${XC.P}"/>` + xl('M-20 12V-34M12 12V-34', XC.A, 18) + xl('M-20 14H-36M12 14H28', XC.A, 14) + xl('M-52 6L-62 -12M50 6L60 -12', XC.P, 6))) }),
    // 13 · La red: mapa de relaciones y flores de un rito
    13: () => ({ tint: '#FBF0E9', road: 'talk', svg: svg(xbg('#FBF0E9')
      + xg(288, 165, `<circle r="92" stroke="${XC.P}" stroke-width="5"/><circle r="54" stroke="${XC.P}" stroke-width="5"/>` + xc(0, 0, 20, XC.A) + [[-54, 0, XC.G], [28, -46, XC.Y], [34, 42, XC.V], [-60, -70, XC.P], [88, 26, XC.G], [-46, 80, XC.Y]].map(([x, y, c]) => xl(`M0 0L${x} ${y}`, XC.K, 3) + xc(x, y, 14, c)).join(''))
      + xg(95, 480, xl('M0 54V-10M0 40L-30 0M0 40L30 0', XC.G, 7) + [[0, -28, XC.A], [-34, -14, XC.Y], [34, -14, XC.V]].map(([x, y, c]) => [0, 72, 144, 216, 288].map(a => xc(f(x + 12 * Math.cos(a * Math.PI / 180)), f(y + 12 * Math.sin(a * Math.PI / 180)), 9, c)).join('') + xc(x, y, 6, '#fff')).join(''))) }),
    // 14 · La culpa y la carta: carta con corazón y tarta de responsabilidad
    14: () => ({ tint: '#F7F1E4', road: 'ink', svg: svg(xbg('#F7F1E4')
      + xg(288, 165, xr(-92, -58, 184, 124, XC.P, 10) + xl('M-86 -50L0 18L86 -50', '#fff', 8) + corazon(0, 24, XC.A, .95))
      + xg(95, 480, xc(0, 0, 54, XC.P) + `<path d="M0 0V-54A54 54 0 0 1 51 17Z" fill="${XC.G}"/><path d="M0 0L51 17A54 54 0 0 1 17 51Z" fill="${XC.A}"/>` + xl('M0 0V-54M0 0L51 17M0 0L17 51', '#fff', 5))) }),
    // 15 · Tratamientos: mapa con paradas y escalera de ayuda
    15: () => ({ tint: '#E9F4EF', road: 'street', svg: svg(xbg('#E9F4EF')
      + xg(288, 165, xl('M-84 78C-84 20 84 70 70 10S-84 20 -66 -40S30 -60 70 -84', XC.K, 7) + [[-84, 78, XC.P], [-4, 48, XC.G], [72, 16, XC.Y], [-10, -2, XC.A], [-66, -40, XC.V], [10, -64, XC.P]].map(([x, y, c]) => xc(x, y, 14, c)).join('') + `<path d="M72 -60C40 -98 56 -124 74 -124S108 -98 72 -60Z" fill="${XC.A}"/>` + xc(74, -102, 7, '#fff'))
      + xg(95, 480, xr(-56, 24, 36, 28, XC.G, 4) + xr(-18, -4, 36, 56, XC.Y, 4) + xr(20, -40, 36, 92, XC.A, 4))) }),
    // 16 · Sesión a sesión: dos sillas y cuenco reparado con oro
    16: () => ({ tint: '#F1EEF7', road: 'pegs', svg: svg(xbg('#F1EEF7')
      + xg(288, 165, `<path d="M-96 -44V76M-96 20H-42V76" stroke="${XC.P}" stroke-width="13"/><path d="M96 -44V76M96 20H42V76" stroke="${XC.G}" stroke-width="13"/>` + bubble(-44, -92, 88, 48, XC.Y, 1))
      + xg(95, 480, `<path d="M-58 -24H58Q54 40 0 46Q-54 40 -58 -24Z" fill="${XC.P}"/>` + xr(-20, 42, 40, 12, XC.P, 4) + xl('M-26 -22L-10 6L-24 34M-10 6L22 12L36 -22M22 12L26 34', XC.Y, 6))) })
  };

  // Trauma complejo del desarrollo
  const TX = {
    // 1 · Cuando el desarrollo va bien: dos figuras en brazos y corazón
    1: () => ({ tint: '#FBF3E4', road: 'wave', svg: svg(xbg('#FBF3E4')
      + xg(288, 165, persona(-26, 6, XC.P, 1.5) + persona(34, 34, XC.Y, .85) + xl('M-62 74Q10 104 66 74', XC.A, 10))
      + xg(95, 480, corazon(0, 0, XC.A, 1.7))) }),
    // 2 · El peligro en casa: casa con grieta y nube
    2: () => ({ tint: '#F8ECE8', road: 'street', svg: svg(xbg('#F8ECE8')
      + xg(288, 165, `<path d="M0 -96L100 -18H78V88H-78V-18H-100Z" fill="${XC.P}"/>` + xl('M8 -84L-14 -40L16 -8L-10 30L10 86', '#fff', 8) + xr(-58, 8, 30, 30, XC.Y, 4))
      + xg(95, 480, `<path d="M-58 20A24 24 0 0 1 -42 -24A34 34 0 0 1 20 -30A28 28 0 0 1 56 20Z" fill="${XC.K}"/>` + `<path d="M4 14L-16 40H0L-8 62L22 32H6L14 14Z" fill="${XC.Y}"/>`)) }),
    // 3 · Un diagnóstico propio: dos fichas y signo de pregunta
    3: () => ({ tint: '#EEF2F8', road: 'grid', svg: svg(xbg('#EEF2F8')
      + xg(288, 165, `<g transform="rotate(-7 -44 0)">` + xr(-94, -66, 86, 126, XC.P, 10) + xl('M-76 -36H-26M-76 -10H-26M-76 16H-44', '#fff', 7) + `</g><g transform="rotate(7 48 0)">` + xr(8, -60, 86, 126, XC.A, 10) + xl('M26 -30H76M26 -4H76M26 22H58', '#fff', 7) + `</g>`)
      + xg(95, 480, xl('M-24 -26C-24 -62 30 -58 26 -24C24 -4 0 -4 0 20', XC.V, 13) + xc(0, 46, 8, XC.V))) }),
    // 4 · Miedo sin salida: flechas que chocan y figura en medio
    4: () => ({ tint: '#F7EEF3', road: 'maze', svg: svg(xbg('#F7EEF3')
      + xg(288, 165, persona(0, 8, XC.Y, .95) + xl('M-98 0H-50M98 0H50', XC.A, 12) + `<path d="M-58 -20L-34 0L-58 20ZM58 -20L34 0L58 20Z" fill="${XC.A}"/>` + `<circle r="94" stroke="${XC.V}" stroke-width="9"/>`)
      + xg(95, 480, xl('M-46 46V-46H46V46H-20V-18H18V18', XC.K, 9))) }),
    // 5 · El pasado a cuestas: mochila y fantasma con ángel
    5: () => ({ tint: '#F1EFF8', road: 'crumbs', svg: svg(xbg('#F1EFF8')
      + xg(288, 165, xl('M-30 -58Q0 -92 30 -58', XC.K, 9) + xr(-58, -58, 116, 138, XC.A, 26) + xr(-38, 10, 76, 48, XC.Y, 10) + xl('M-14 28H14', XC.K, 6) + xl('M-58 -6H58', '#fff', 5))
      + xg(95, 480, `<path d="M-38 48V-8A38 38 0 0 1 38 -8V48L20 34L0 48L-20 34Z" fill="${XC.P}"/>` + xc(-13, -8, 6, '#fff') + xc(13, -8, 6, '#fff'))) }),
    // 6 · Competencias para criar: cuatro piezas y una escuadra de manos
    6: () => ({ tint: '#EDF6F0', road: 'pegs', svg: svg(xbg('#EDF6F0')
      + xg(288, 165, xr(-88, -88, 82, 82, XC.A, 14) + xr(6, -88, 82, 82, XC.P, 14) + xr(-88, 6, 82, 82, XC.G, 14) + xr(6, 6, 82, 82, XC.V, 14) + corazon(-47, -47, '#fff', .8) + xl('M30 -46H64M47 -63V-29', '#fff', 9) + xl('M-68 48L-50 64L-26 32', '#fff', 9) + xc(47, 47, 20, '#fff') + xc(47, 47, 9, XC.V))
      + xg(95, 480, persona(-22, 4, XC.P, 1) + persona(28, 18, XC.Y, .68))) }),
    // 7 · Un cerebro que se adapta: cerebro con brote
    7: () => ({ tint: '#EAF5F2', road: 'axon', svg: svg(xbg('#EAF5F2')
      + xg(288, 165, cerebro(0, 0, XC.V, 1.15))
      + xg(95, 480, xl('M0 48V-24', XC.G, 9) + `<path d="M0 0Q-38 -4 -42 -36Q-4 -36 0 0ZM0 -18Q34 -22 40 -54Q2 -52 0 -18Z" fill="${XC.G}"/>`)) }),
    // 8 · La adversidad y su entorno: círculos encajados y diez casillas
    8: () => ({ tint: '#EDF2F7', road: 'dots', svg: svg(xbg('#EDF2F7')
      + xg(288, 165, xc(0, 0, 98, XC.P) + xc(0, 12, 76, XC.G) + xc(0, 24, 54, XC.Y) + persona(0, 32, XC.A, .7))
      + xg(95, 480, [0, 1, 2, 3, 4].map(i => [0, 1].map(j => xr(-62 + i * 26, -24 + j * 28, 20, 20, i + j * 5 < 4 ? XC.A : XC.P, 4)).join('')).join(''))) }),
    // 9 · El niño de la alacena: puerta bajo la escalera y estrella
    9: () => ({ tint: '#F4EFE4', road: 'night', svg: svg(xbg('#F4EFE4')
      + xg(288, 165, `<path d="M-98 84V52H-58V14H-18V-24H22V-62H62V-98H98V84Z" fill="${XC.P}"/>` + xr(20, 4, 52, 80, XC.Y, 4) + xc(62, 46, 5, XC.K) + xl('M32 20H60M32 30H60', XC.K, 4))
      + xg(95, 480, `<path d="M0 -52L14 -16L52 -14L22 10L32 48L0 26L-32 48L-22 10L-52 -14L-14 -16Z" fill="${XC.Y}"/>`)) }),
    // 10 · El panda y el ganso: cara de panda y cuenco de fideos
    10: () => ({ tint: '#EFF6EA', road: 'vine', svg: svg(xbg('#EFF6EA')
      + xg(288, 165, xc(-56, -56, 26, XC.K) + xc(56, -56, 26, XC.K) + xc(0, 0, 80, '#fff') + `<circle r="80" stroke="${XC.K}" stroke-width="6"/><ellipse cx="-30" cy="-8" rx="19" ry="24" fill="${XC.K}"/><ellipse cx="30" cy="-8" rx="19" ry="24" fill="${XC.K}"/>` + xc(-27, -10, 7, '#fff') + xc(27, -10, 7, '#fff') + xc(0, 22, 9, XC.K) + xl('M-18 40Q0 54 18 40', XC.K, 6))
      + xg(95, 480, `<path d="M-54 0H54Q50 48 0 50Q-50 48 -54 0Z" fill="${XC.A}"/>` + xl('M-34 -4Q-30 -24 -16 -8Q-6 -26 8 -8Q18 -26 32 -4', XC.Y, 7) + xl('M14 -14L52 -56M28 -12L62 -46', XC.K, 5))) }),
    // 11 · Evaluar una historia difícil: carpeta con tres niveles y lupa
    11: () => ({ tint: '#F0F4F8', road: 'ruler', svg: svg(xbg('#F0F4F8')
      + xg(288, 165, xr(-74, -84, 148, 170, XC.P, 12) + xr(-30, -98, 60, 26, XC.K, 8) + xr(-60, -62, 120, 134, '#fff', 6) + xc(-34, -32, 13, XC.A) + xc(-34, 6, 13, XC.Y) + xc(-34, 44, 13, XC.G) + xl('M-8 -32H42M-8 6H42M-8 44H26', XC.K, 7))
      + xg(95, 480, `<circle cx="-8" cy="-10" r="34" fill="#fff" stroke="${XC.K}" stroke-width="10"/>` + xl('M18 16L48 46', XC.K, 14))) }),
    // 12 · Principios para intervenir: escudo con tres figuras y piedras
    12: () => ({ tint: '#EBF5F0', road: 'trail', svg: svg(xbg('#EBF5F0')
      + xg(288, 165, `<path d="M0 -98L86 -68V-6Q86 64 0 100Q-86 64 -86 -6V-68Z" fill="${XC.G}"/>` + persona(-34, 8, '#fff', .62) + persona(34, 8, '#fff', .62) + persona(0, 30, XC.Y, .6))
      + xg(95, 480, xr(-58, 22, 36, 26, XC.P, 8) + xr(-18, 22, 36, 26, XC.A, 8) + xr(22, 22, 36, 26, XC.Y, 8) + xr(-38, -10, 36, 26, XC.G, 8) + xr(2, -10, 36, 26, XC.V, 8) + xr(-18, -42, 36, 26, XC.K, 8))) }),
    // 13 · La terapia parental: barco con vela y olas
    13: () => ({ tint: '#E8F2F8', road: 'water', svg: svg(xbg('#E8F2F8')
      + xg(288, 165, xl('M0 -92V40', XC.K, 9) + `<path d="M8 -84Q72 -50 66 16H8Z" fill="${XC.A}"/><path d="M-8 -64Q-52 -36 -50 16H-8Z" fill="${XC.Y}"/><path d="M-88 34H88Q72 78 40 78H-40Q-72 78 -88 34Z" fill="${XC.P}"/>` + xl('M-98 92Q-74 76 -50 92T-2 92T46 92T98 92', XC.G, 8))
      + xg(95, 480, xr(-36, -20, 72, 70, XC.P, 6) + `<path d="M-50 -16L0 -58L50 -16Z" fill="${XC.A}"/>` + xr(-12, 10, 24, 40, XC.Y, 3))) }),
    // 14 · El videofeedback: pantalla con dos figuras y cámara
    14: () => ({ tint: '#F2F0F8', road: 'ribbon', svg: svg(xbg('#F2F0F8')
      + xg(288, 165, xr(-96, -72, 192, 132, XC.K, 12) + xr(-84, -60, 168, 108, '#fff', 6) + persona(-26, 0, XC.P, .9) + persona(32, 12, XC.Y, .62) + xl('M-34 82H34M0 60V82', XC.K, 9))
      + xg(95, 480, xr(-54, -28, 74, 58, XC.A, 10) + `<path d="M24 -8L56 -26V28L24 10Z" fill="${XC.A}"/>` + xc(-18, 0, 15, '#fff'))) }),
    // 15 · Cuidar a quien fue herido: puerta abierta y cesto de fruta
    15: () => ({ tint: '#FBF0E6', road: 'talk', svg: svg(xbg('#FBF0E6')
      + xg(288, 165, xr(-54, -90, 108, 176, XC.Y, 6) + `<path d="M-54 -90L10 -66V98L-54 86Z" fill="${XC.P}"/>` + xc(-4, 16, 6, '#fff') + xl('M-90 90H90', XC.K, 8))
      + xg(95, 480, xc(-22, -18, 18, XC.A) + xc(16, -22, 18, XC.G) + xc(-2, -38, 16, XC.Y) + `<path d="M-54 -4H54L40 48H-40Z" fill="${XC.K}"/>` + xl('M-44 14H44M-38 32H38', '#fff', 4))) }),
    // 16 · También nosotros: corro de personas y brújula
    16: () => ({ tint: '#EEF5F7', road: 'spread', svg: svg(xbg('#EEF5F7')
      + xg(288, 165, [XC.P, XC.A, XC.G, XC.Y, XC.V].map((c, i) => { const a = i * Math.PI * 2 / 5 - Math.PI / 2; return persona(f(66 * Math.cos(a)), f(66 * Math.sin(a)) + 8, c, .72); }).join('') + corazon(0, 8, XC.A, .7))
      + xg(95, 480, `<circle r="50" fill="#fff" stroke="${XC.K}" stroke-width="8"/><path d="M0 -36L12 0H-12Z" fill="${XC.A}"/><path d="M0 36L12 0H-12Z" fill="${XC.P}"/>`)) }),
  };

  // Trastornos disociativos
  const DX = {
    // 1 · El vínculo: adulto y niño abrazados, y nube de susto
    1: () => ({ tint: '#FBF2E6', road: 'wave', svg: svg(xbg('#FBF2E6')
      + xg(288, 165, persona(-24, 0, XC.P, 1.6) + persona(40, 36, XC.A, .8) + xl('M-30 66Q20 92 74 64', XC.P, 11))
      + xg(95, 480, `<path d="M-14 -56L-46 6H-12L-26 56L40 -12H6L26 -56Z" fill="${XC.Y}"/>`)) }),
    // 2 · La cascada de defensa: escalones y ventana
    2: () => ({ tint: '#EEF4F7', road: 'ecg', svg: svg(xbg('#EEF4F7')
      + xg(288, 165, [[-98, 10, XC.G], [-58, -24, XC.P], [-18, -62, XC.A], [22, -6, XC.V], [62, 38, XC.K]].map(([x, y, c]) => xr(x, y, 34, 88 - y, c, 6)).join(''))
      + xg(95, 480, xr(-48, -54, 96, 108, XC.P, 6) + xr(-36, -42, 32, 38, '#fff', 3) + xr(4, -42, 32, 38, '#fff', 3) + xr(-36, 6, 32, 38, '#fff', 3) + xr(4, 6, 32, 38, '#fff', 3))) }),
    // 3 · El cerebro que se desconecta: cerebro y enchufe suelto
    3: () => ({ tint: '#F3EFF8', road: 'axon', svg: svg(xbg('#F3EFF8')
      + xg(288, 165, cerebro(0, 0, XC.V, 1.2))
      + xg(95, 480, xr(-54, -20, 42, 40, XC.A, 8) + xl('M-12 -9H4M-12 9H4', XC.K, 7) + xl('M-54 0H-76', XC.A, 9) + xr(24, -24, 34, 48, XC.P, 8) + xl('M58 0H76', XC.P, 9))) }),
    // 4 · Un golpe o muchos: una grieta y muchas
    4: () => ({ tint: '#F9EEEA', road: 'crumbs', svg: svg(xbg('#F9EEEA')
      + xg(288, 165, xr(-96, -74, 84, 148, XC.G, 12) + xl('M-60 -70L-46 -30L-62 0', '#fff', 7) + xr(12, -74, 84, 148, XC.A, 12) + xl('M30 -70L48 -40L32 -12L56 14L36 42L52 70M88 -50L66 -28L90 -2M90 40L68 30L56 14', '#fff', 7))
      + xg(95, 480, xc(-38, 0, 20, XC.G) + [[18, -28], [46, -6], [20, 18], [50, 32]].map(([x, y]) => xc(x, y, 13, XC.A)).join(''))) }),
    // 5 · Una palabra con muchos usos: libro antiguo y nube de ensueño
    5: () => ({ tint: '#F6F1E3', road: 'ink', svg: svg(xbg('#F6F1E3')
      + xg(288, 165, `<path d="M0 -50Q-50 -78 -98 -54V62Q-50 38 0 66Q50 38 98 62V-54Q50 -78 0 -50Z" fill="${XC.P}"/>` + xl('M0 -50V66', '#fff', 6) + xl('M-78 -28Q-48 -40 -20 -26M-78 0Q-48 -12 -20 2M20 -26Q48 -40 78 -28M20 2Q48 -12 78 0', '#fff', 5))
      + xg(95, 480, `<path d="M-50 14A22 22 0 0 1 -36 -26A32 32 0 0 1 22 -32A26 26 0 0 1 52 14Z" fill="${XC.V}"/>` + xc(-34, 34, 9, XC.V) + xc(-50, 52, 6, XC.V))) }),
    // 6 · Dos manuales: dos libros y una balanza
    6: () => ({ tint: '#EDF2F8', road: 'grid', svg: svg(xbg('#EDF2F8')
      + xg(288, 165, `<g transform="rotate(-8 -48 0)">` + xr(-94, -70, 82, 140, XC.P, 8) + xr(-80, -50, 54, 26, '#fff', 4) + `</g><g transform="rotate(8 48 0)">` + xr(12, -70, 82, 140, XC.V, 8) + xr(26, -50, 54, 26, '#fff', 4) + `</g>`)
      + xg(95, 480, xl('M0 -46V46M-26 50H26M-48 -32H48', XC.K, 7) + `<path d="M-70 4H-26Q-30 24 -48 24T-70 4ZM26 4H70Q66 24 48 24T26 4Z" fill="${XC.G}"/>` + xl('M-48 -32L-66 4M-48 -32L-30 4M48 -32L30 4M48 -32L66 4', XC.K, 3))) }),
    // 7 · El cuerpo habla o se calla: figura con más y menos
    7: () => ({ tint: '#F8EFE9', road: 'scan', svg: svg(xbg('#F8EFE9')
      + xg(288, 165, persona(0, 10, XC.P, 1.7) + xc(-76, -52, 24, XC.A) + xl('M-88 -52H-64M-76 -64V-40', '#fff', 7) + xc(78, -52, 24, XC.G) + xl('M66 -52H90', '#fff', 7))
      + xg(95, 480, xl('M-34 -44V6Q-34 24 -14 24H40', XC.V, 20) + xl('M-34 -44V-10', XC.V, 26))) }),
    // 8 · Volver al presente: faro y ancla
    8: () => ({ tint: '#E8F2F8', road: 'water', svg: svg(xbg('#E8F2F8')
      + xg(288, 165, `<path d="M-24 -48H24L38 84H-38Z" fill="${XC.A}"/>` + xl('M-28 -8H28M-33 36H33', '#fff', 12) + xr(-22, -82, 44, 34, XC.Y, 4) + `<path d="M-28 -82L0 -106L28 -82Z" fill="${XC.K}"/><path d="M26 -74L104 -98V-34L26 -56ZM-26 -74L-104 -98V-34L-26 -56Z" fill="${XC.Y}" opacity=".6"/>` + xl('M-90 92H90', XC.P, 9))
      + xg(95, 480, `<circle cy="-42" r="10" stroke="${XC.P}" stroke-width="7"/>` + xl('M0 -32V46M-22 -16H22M-46 10Q-40 46 0 46Q40 46 46 10', XC.P, 9))) }),
    // 9 · Vivir tras un cristal: figura detrás de un vidrio
    9: () => ({ tint: '#EAF3F5', road: 'spread', svg: svg(xbg('#EAF3F5')
      + xg(288, 165, persona(0, 14, XC.V, 1.5) + `<rect x="-88" y="-92" width="176" height="184" rx="10" fill="#fff" opacity=".55"/>` + `<rect x="-88" y="-92" width="176" height="184" rx="10" stroke="${XC.P}" stroke-width="10"/>` + xl('M-62 -30L-22 -70M-62 4L12 -70', '#fff', 8))
      + xg(95, 480, `<circle r="44" stroke="${XC.A}" stroke-width="9"/><path d="M44 -14L62 10H26Z" fill="${XC.A}"/>` + xc(0, 0, 12, XC.K))) }),
    // 10 · Huecos en la memoria: álbum con fotos que faltan
    10: () => ({ tint: '#F5F1E6', road: 'dots', svg: svg(xbg('#F5F1E6')
      + xg(288, 165, xr(-98, -80, 196, 160, XC.P, 12) + [[-82, -64, 1], [-22, -64, 0], [38, -64, 1], [-82, 10, 0], [-22, 10, 1], [38, 10, 0]].map(([x, y, on]) => on ? xr(x, y, 44, 54, '#fff', 4) + xc(x + 22, y + 22, 9, XC.Y) + xl(`M${x + 9} ${y + 42}H${x + 35}`, XC.G, 6) : `<rect x="${x}" y="${y}" width="44" height="54" rx="4" stroke="#fff" stroke-width="4" stroke-dasharray="7 8"/>`).join(''))
      + xg(95, 480, xl('M-24 -26C-24 -62 30 -58 26 -24C24 -4 0 -4 0 20', XC.A, 13) + xc(0, 46, 8, XC.A))) }),
    // 11 · Seguir con la vida y seguir en peligro: figura y sombra
    11: () => ({ tint: '#F1F4EE', road: 'chain', svg: svg(xbg('#F1F4EE')
      + xg(288, 165, persona(-46, 4, XC.P, 1.25) + persona(50, 20, XC.A, .95) + `<path d="M0 -92V92" stroke="${XC.K}" stroke-width="7" stroke-dasharray="14 14"/>`)
      + xg(95, 480, `<path d="M-50 20Q-50 -42 0 -42T50 20Z" fill="${XC.G}"/>` + xr(-60, 16, 120, 15, XC.G, 7))) }),
    // 12 · Tres niveles: matrioskas
    12: () => ({ tint: '#FAF0EC', road: 'pegs', svg: svg(xbg('#FAF0EC')
      + xg(288, 165, [[-64, 1.25, XC.A], [10, .95, XC.P], [66, .65, XC.G]].map(([x, k, c]) => `<g transform="translate(${x} ${f(84 - 84 * k)}) scale(${k})"><path d="M0 -84C34 -84 34 -50 26 -34C50 -14 50 84 0 84S-50 -14 -26 -34C-34 -50 -34 -84 0 -84Z" fill="${c}"/>` + xc(0, -52, 17, '#fff') + xc(0, 24, 15, XC.Y) + `</g>`).join(''))
      + xg(95, 480, xc(-40, 24, 15, XC.P) + xc(0, 24, 15, XC.P) + xc(40, 24, 15, XC.P) + xc(-20, -12, 15, XC.A) + xc(20, -12, 15, XC.A) + xc(0, -46, 15, XC.Y))) }),
    // 13 · Identidades que se alternan: espejo partido y lupa
    13: () => ({ tint: '#EFF0F8', road: 'maze', svg: svg(xbg('#EFF0F8')
      + xg(288, 165, `<ellipse cy="-14" rx="66" ry="84" fill="#fff" stroke="${XC.K}" stroke-width="10"/>` + persona(0, 2, XC.V, 1) + xl('M-10 -94L14 -46L-22 -8L20 26L2 66', '#fff', 7) + xl('M0 72V98M-30 98H30', XC.K, 10))
      + xg(95, 480, `<circle cx="-8" cy="-10" r="34" fill="#fff" stroke="${XC.P}" stroke-width="10"/>` + xl('M18 16L48 46', XC.P, 14))) }),
    // 14 · Metáforas: mesa con sillas y autobús
    14: () => ({ tint: '#FBF4E2', road: 'street', svg: svg(xbg('#FBF4E2')
      + xg(288, 165, `<ellipse rx="62" ry="42" fill="${XC.Y}"/>` + [[0, -74, XC.K], [-76, -38, XC.P], [76, -38, XC.A], [-76, 40, XC.G], [76, 40, XC.V], [0, 76, XC.P]].map(([x, y, c]) => xc(x, y, 18, c)).join(''))
      + xg(95, 480, xr(-60, -32, 120, 66, XC.A, 12) + [-48, -16, 16].map(x => xr(x, -20, 26, 22, '#fff', 4)).join('') + xc(-32, 36, 12, XC.K) + xc(34, 36, 12, XC.K))) }),
    // 15 · Tratar por fases: camino de tres piedras y volver
    15: () => ({ tint: '#EAF5EE', road: 'trail', svg: svg(xbg('#EAF5EE')
      + xg(288, 165, xr(-98, 30, 58, 46, XC.G, 10) + xr(-29, -6, 58, 82, XC.A, 10) + xr(40, -44, 58, 120, XC.P, 10) + xl('M-70 4Q-40 -60 34 -74', XC.K, 7) + `<path d="M54 -78L30 -92L28 -58Z" fill="${XC.K}"/>`)
      + xg(95, 480, `<path d="M0 -54L48 -36V-2Q48 38 0 56Q-48 38 -48 -2V-36Z" fill="${XC.V}"/>` + xl('M-20 2L-4 18L22 -14', '#fff', 9))) }),
    // 16 · Un plan de principio a fin: cuenco reparado y corro
    16: () => ({ tint: '#F3F0F7', road: 'rope', svg: svg(xbg('#F3F0F7')
      + xg(288, 165, `<path d="M-94 -40H94Q88 64 0 74Q-88 64 -94 -40Z" fill="${XC.P}"/>` + xr(-34, 68, 68, 18, XC.P, 6) + xl('M-44 -38L-18 8L-40 56M-18 8L34 18L58 -36M34 18L42 54', XC.Y, 9))
      + xg(95, 480, persona(-36, 8, XC.G, .8) + persona(0, -2, XC.A, .9) + persona(36, 8, XC.V, .8))) }),
  };

  const cache = {};
  g.SP_SCENES = { 'bases-biologicas': n => cache[n] || (cache[n] = BB[n] ? BB[n]() : null),
    'estadistica-1': n => cache['e' + n] || (cache['e' + n] = ES[n] ? ES[n]() : null),
    'motivacion-emocion': n => cache['m' + n] || (cache['m' + n] = ME[n] ? ME[n]() : null),
    'atencion-percepcion': n => cache['a' + n] || (cache['a' + n] = AP[n] ? AP[n]() : null),
    'interaccion-social': n => cache['i' + n] || (cache['i' + n] = IS[n] ? IS[n]() : null),
    'memoria': n => cache['r' + n] || (cache['r' + n] = MM[n] ? MM[n]() : null),
    'aprendizaje': n => cache['x' + n] || (cache['x' + n] = AL[n] ? AL[n]() : null),
    'desarrollo-infancia': n => cache['d' + n] || (cache['d' + n] = DI[n] ? DI[n]() : null),
    'historia': n => cache['h' + n] || (cache['h' + n] = HC[n] ? HC[n]() : null),
    'social': n => cache['s' + n] || (cache['s' + n] = SO[n] ? SO[n]() : null),
    'evaluacion-1': n => cache['v' + n] || (cache['v' + n] = EV1[n] ? EV1[n]() : null),
    'evaluacion-2': n => cache['w' + n] || (cache['w' + n] = EV2[n] ? EV2[n]() : null),
    'lenguaje': n => cache['l' + n] || (cache['l' + n] = LG[n] ? LG[n]() : null),
    'pensamiento': n => cache['p' + n] || (cache['p' + n] = PE[n] ? PE[n]() : null),
    'psicopatologia': n => cache['q' + n] || (cache['q' + n] = PS[n] ? PS[n]() : null),
    'fisiologica': n => cache['f' + n] || (cache['f' + n] = FI[n] ? FI[n]() : null),
    'educativa': n => cache['u' + n] || (cache['u' + n] = ED[n] ? ED[n]() : null),
    'personalidad-1': n => cache['k' + n] || (cache['k' + n] = PD1[n] ? PD1[n]() : null),
    'personalidad-2': n => cache['z' + n] || (cache['z' + n] = PD2[n] ? PD2[n]() : null),
    'penitenciaria': n => cache['j' + n] || (cache['j' + n] = PN[n] ? PN[n]() : null),
    'desarrollo-adulto': n => cache['ad' + n] || (cache['ad' + n] = DA[n] ? DA[n]() : null),
    'estadistica-2': n => cache['e2-' + n] || (cache['e2-' + n] = E2[n] ? E2[n]() : null),
    'clinica': n => cache['cl' + n] || (cache['cl' + n] = CL[n] ? CL[n]() : null),
    'intervencion': n => cache['it' + n] || (cache['it' + n] = IT[n] ? IT[n]() : null),
    'tept': n => cache['tp' + n] || (cache['tp' + n] = TP[n] ? TP[n]() : null),
    'salud': n => cache['sa' + n] || (cache['sa' + n] = SA[n] ? SA[n]() : null),
    'psicofarmacologia': n => cache['pf' + n] || (cache['pf' + n] = PF[n] ? PF[n]() : null),
    'psicometria': n => cache['pm' + n] || (cache['pm' + n] = PM[n] ? PM[n]() : null),
    'metodos': n => cache['mt' + n] || (cache['mt' + n] = XM[n] ? XM[n]() : null),
    'trabajo': n => cache['tr' + n] || (cache['tr' + n] = XO[n] ? XO[n]() : null),
    'neuropsicologia-adultos': n => cache['na' + n] || (cache['na' + n] = NA[n] ? NA[n]() : null),
    'neuropsicologia-infantil': n => cache['ni' + n] || (cache['ni' + n] = NN[n] ? NN[n]() : null),
    'infantil': n => cache['in' + n] || (cache['in' + n] = XI[n] ? XI[n]() : null),
    'emdr': n => cache['em' + n] || (cache['em' + n] = EM[n] ? EM[n]() : null),
    'emdr-avanzado': n => cache['ea' + n] || (cache['ea' + n] = EA[n] ? EA[n]() : null),
    'apego-adulto': n => cache['av' + n] || (cache['av' + n] = AA[n] ? AA[n]() : null),
    'abuso-infantil': n => cache['ci' + n] || (cache['ci' + n] = CI[n] ? CI[n]() : null),
    'tlp': n => cache['tlp' + n] || (cache['tlp' + n] = TL[n] ? TL[n]() : null),
    'trauma-complejo': n => cache['tx' + n] || (cache['tx' + n] = TX[n] ? TX[n]() : null),
    'disociacion': n => cache['dx' + n] || (cache['dx' + n] = DX[n] ? DX[n]() : null),
    'duelo': n => cache['du' + n] || (cache['du' + n] = DU[n] ? DU[n]() : null),
    'acoso-escolar': n => cache['aq' + n] || (cache['aq' + n] = AQ[n] ? AQ[n]() : null),
    'violencia-genero': n => cache['vg' + n] || (cache['vg' + n] = VG[n] ? VG[n]() : null),
    'neuro-trauma': n => cache['nt' + n] || (cache['nt' + n] = NT[n] ? NT[n]() : null),
    'violencia-sexual-adultos': n => cache['vsa' + n] || (cache['vsa' + n] = VS[n] ? VS[n]() : null),
    'afrontamiento': n => cache['af' + n] || (cache['af' + n] = AF[n] ? AF[n]() : null),
    'ansiedad': n => cache['ae' + n] || (cache['ae' + n] = AE[n] ? AE[n]() : null),
    'sexologia': n => cache['sx' + n] || (cache['sx' + n] = SX[n] ? SX[n]() : null),
    'positiva': n => cache['pv' + n] || (cache['pv' + n] = PV[n] ? PV[n]() : null),
    'inteligencia-emocional': n => cache['ie' + n] || (cache['ie' + n] = IE[n] ? IE[n]() : null),
    'sistemica': n => cache['si' + n] || (cache['si' + n] = SI[n] ? SI[n]() : null),
    'tcc': n => cache['tc' + n] || (cache['tc' + n] = TC[n] ? TC[n]() : null) };
})(typeof window !== 'undefined' ? window : globalThis);
