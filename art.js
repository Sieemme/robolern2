'use strict';
/* Skizzen für RoboLern 2 (Robotertechnik Kap. 2.3–2.5: Antriebe & Getriebe, Koordinatensysteme, Robotersteuerung).
   Alle Farben kommen aus CSS-Klassen (.art …), damit Hell/Dunkel automatisch passt.
   Art.svg(name, o) → SVG-String
     o.q   = true → alle Beschriftungen werden zu Nummern ①②③ (Skizzen-Trainer, Zuordnen)
     o.ask = i    → nur Beschriftung i wird zum „?“ (Fachbegriff gesucht)
   Die Reihenfolge der Beschriftungen (i) passt zu SKIZZEN in data.js. */
const Art = (() => {
  const f = n => Math.round(n * 10) / 10;
  const esc = s => String(s).replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/</g, '&lt;');
  const svg = (w, h, inner, cls = '') => `<svg class="art ${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
  const T = (x, y, s, cls = '', a = 'middle') => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" class="${cls}">${esc(s)}</text>`;
  const TL = (x, y, s, cls = '', a = 'middle', lh = 12) => String(s).split('|').map((l, i) => T(x, y + i * lh, l, cls, a)).join('');
  const ah = (x, y, ang, cls = 'ahd', L = 8, W = 4.2) => {
    const c = Math.cos(ang), s = Math.sin(ang), bx = x - c * L, by = y - s * L;
    return `<path class="${cls}" d="M${f(x)},${f(y)}L${f(bx - s * W)},${f(by + c * W)}L${f(bx + s * W)},${f(by - c * W)}Z"/>`;
  };
  const arrow = (x1, y1, x2, y2, cls = 'ln', hcls = 'ahd', L = 8) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return `<path class="${cls}" d="M${f(x1)},${f(y1)}L${f(x2 - Math.cos(a) * L * 0.7)},${f(y2 - Math.sin(a) * L * 0.7)}"/>` + ah(x2, y2, a, hcls, L, L * 0.5);
  };
  const arrow2 = (x1, y1, x2, y2, L = 7) => {
    const a = Math.atan2(y2 - y1, x2 - x1), k = L * 0.7;
    return `<path class="ln" d="M${f(x1 + Math.cos(a) * k)},${f(y1 + Math.sin(a) * k)}L${f(x2 - Math.cos(a) * k)},${f(y2 - Math.sin(a) * k)}"/>` + ah(x2, y2, a, 'ahd', L, L * 0.55) + ah(x1, y1, a + Math.PI, 'ahd', L, L * 0.55);
  };
  const P = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)},${f(y)}`).join('');
  const circ = (cx, cy, r) => `M${f(cx + r)},${f(cy)}A${r},${r} 0 1 0 ${f(cx - r)},${f(cy)}A${r},${r} 0 1 0 ${f(cx + r)},${f(cy)}Z`;
  // Zahnrad-Umriss: n Zähne zwischen Fußkreis r und Kopfkreis r + d (d < 0 → Zähne nach innen)
  const gearD = (cx, cy, r, n, d, rot = 0) => {
    let s = '';
    for (let k = 0; k < n; k++) {
      const a = rot + k / n * 2 * Math.PI, st = 2 * Math.PI / n;
      [[a, r], [a + st * .22, r + d], [a + st * .5, r + d], [a + st * .72, r]].forEach(([w, rr], j) => { s += `${k || j ? 'L' : 'M'}${f(cx + Math.cos(w) * rr)},${f(cy + Math.sin(w) * rr)}`; });
    }
    return s + 'Z';
  };
  // Nummern-Plakette für den Quiz-Modus
  const badge = (x, y, s, hl) => `<g class="lbn${hl ? ' hl' : ''}"><circle cx="${f(x)}" cy="${f(y)}" r="8.6"/><text x="${f(x)}" y="${f(y + 3.7)}" text-anchor="middle">${s}</text></g>`;
  // Beschriftung i: normal = Text · o.q = Nummer · o.ask = i → „?“
  const LB = (o, i, x, y, s, a = 'middle', cls = 't10', lh = 11.5) => {
    const bx = a === 'start' ? x + 9 : a === 'end' ? x - 9 : x;
    if (o.q) return badge(bx, y - 4, i + 1, o.hl === i);
    if (o.ask === i) return badge(bx, y - 4, '?', true);
    return TL(x, y, s, `${cls} tb${o.mark === i ? ' tacc' : ''}`, a, lh);
  };
  const lead = (x1, y1, x2, y2) => `<path class="ld" d="M${f(x1)},${f(y1)}L${f(x2)},${f(y2)}"/><circle class="ldd" cx="${f(x2)}" cy="${f(y2)}" r="2"/>`;
  // Achsenkreuz: dirs = { x: [dx, dy], … } in Bildschirmrichtung
  const AXC = { x: 'ax-x', y: 'ax-y', z: 'ax-z' };
  const triad = (x, y, dirs, L = 24, lab = true) => {
    let s = '';
    Object.keys(dirs).forEach(k => {
      const [dx, dy] = dirs[k], m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m, x2 = x + ux * L, y2 = y + uy * L;
      s += arrow(x, y, x2, y2, `ax ${AXC[k]}`, `axh ${AXC[k]}`, 6.5);
      if (lab) s += T(x2 + ux * 7, y2 + uy * 7 + 3.5, k.toUpperCase(), `t9 tb axt ${AXC[k]}`);
    });
    return s + `<circle class="axo" cx="${f(x)}" cy="${f(y)}" r="2.3"/>`;
  };
  // „kommt aus der Zeichenebene heraus“ = Kreis mit Punkt
  const outOf = (x, y, r = 5.5, k = 'y') => `<circle class="ax ${AXC[k]}" cx="${f(x)}" cy="${f(y)}" r="${r}"/><circle class="axf ${AXC[k]}" cx="${f(x)}" cy="${f(y)}" r="1.8"/>`;

  const D = {};

  // ── Antrieb → Getriebe → Abtrieb (Beispiel aus der Mitschrift) ──
  D.motor = (o) => {
    let s = '';
    s += '<g class="c4"><rect class="soft" x="8" y="30" width="78" height="46" rx="8"/></g>' + T(47, 50, 'E-Motor', 't11 tb') + T(47, 65, '3000 1/min', 't9 tm');
    s += '<path class="shaft" d="M86,53H116"/>';
    s += '<g class="c3"><rect class="soft" x="116" y="24" width="86" height="58" rx="8"/></g>';
    s += `<circle class="gear0" cx="142" cy="53" r="9"/><circle class="gear0" cx="170" cy="53" r="19"/>`;
    s += '<path class="shaft" d="M202,53H232"/>';
    s += '<path class="link" d="M240,62L292,36"/><circle class="joint" cx="240" cy="62" r="8"/><circle class="joint2" cx="294" cy="35" r="4.5"/>';
    s += '<path class="rot" d="M226,82A22,22 0 0 0 262,76"/>' + ah(262, 76, -0.5, 'rotH', 7, 3.6);
    s += LB(o, 0, 47, 100, 'Antrieb (E-Motor)', 'middle', 't10');
    s += LB(o, 1, 159, 100, 'Getriebe i = 100 : 1', 'middle', 't10');
    s += LB(o, 2, 268, 100, 'Abtrieb: 0,5 1/s', 'middle', 't10');
    return svg(320, 108, s);
  };

  // ── Übersetzung: ins Langsame / 1 : 1 / ins Schnelle ──
  D.uebers = (o) => {
    let s = '';
    const pair = (x, r1, r2, top, txt, i) => {
      let g = `<circle class="gear1" cx="${x - r2 - 1}" cy="58" r="${r1}"/><circle class="gear2" cx="${x + r1 - r2 + 1}" cy="58" r="${r2}"/>`;
      g += `<circle class="hubd" cx="${x - r2 - 1}" cy="58" r="2.4"/><circle class="hubd" cx="${x + r1 - r2 + 1}" cy="58" r="2.4"/>`;
      g += T(x - 4, 16, top, 't12 tb') + LB(o, i, x - 4, 104, txt, 'middle', 't10');
      return g;
    };
    s += pair(52, 11, 26, 'i = 100 : 1', 'ins Langsame', 0);
    s += pair(160, 19, 19, 'i = 1 : 1', 'keine Drehzahländerung', 1);
    s += pair(266, 26, 11, 'i = 1 : 100', 'ins Schnelle', 2);
    s += T(160, 126, 'blau = Antrieb · grau = Abtrieb', 't8 tm');
    return svg(320, 132, s);
  };

  // ── Planetengetriebe (Vorderansicht) ──
  D.planet = (o) => {
    const cx = 100, cy = 100, rs = 20, rp = 21, a0 = -Math.PI / 2;
    let s = `<path class="ringg" fill-rule="evenodd" d="${circ(cx, cy, 88)}${gearD(cx, cy, 76, 48, -6)}"/>`;
    const pc = [0, 1, 2].map(k => { const a = a0 + k * 2 * Math.PI / 3 + Math.PI / 3; return [cx + Math.cos(a) * (rs + rp + 3), cy + Math.sin(a) * (rs + rp + 3)]; });
    s += `<path class="carrier" d="M${pc.map(p => p.map(f).join(',')).join('L')}Z"/>`;
    pc.forEach(([x, y]) => { s += `<path class="gear2" d="${gearD(x, y, rp - 2, 14, 4)}"/><circle class="pin" cx="${f(x)}" cy="${f(y)}" r="4"/>`; });
    s += `<path class="gear1" d="${gearD(cx, cy, rs - 2, 13, 4, .1)}"/><circle class="hubd" cx="${cx}" cy="${cy}" r="5"/>`;
    s += '<path class="rot" d="M86,92A15,15 0 0 1 108,86"/>' + ah(108, 86, 0.25, 'rotH', 6, 3);
    s += lead(206, 52, cx + 6, cy - 6) + LB(o, 0, 208, 50, 'Sonnenrad', 'start');
    s += lead(206, 98, pc[0][0] + 10, pc[0][1] + 2) + LB(o, 1, 208, 96, 'Planetenrad', 'start');
    s += lead(206, 148, cx + 62, cy + 52) + LB(o, 2, 208, 146, 'Hohlrad mit|Innenverzahnung', 'start');
    s += lead(206, 188, (pc[1][0] + pc[2][0]) / 2, (pc[1][1] + pc[2][1]) / 2 + 2) + LB(o, 3, 208, 190, 'Planetenträger', 'start');
    return svg(300, 200, s);
  };

  // ── Mehrstufiges Getriebe: o.n = Drehzahlen, o.i = Stufen, o.hide = Indizes der Drehzahlen mit „?“ ──
  D.stufen = (o) => {
    const n = o.n || [125, 25, 5, 1], st = o.i || [5, 5, 5], k = st.length, hide = o.hide || [], dx = 92, x0 = 40;
    let s = `<path class="shaft2" d="M10,64H${x0 + k * dx + 20}"/>`;
    st.forEach((iv, j) => {
      const x = x0 + j * dx + 22;
      s += T(x + 14, 14, `${j + 1}. Stufe`, 't10 tm');
      s += `<rect class="stg1" x="${x}" y="22" width="22" height="84" rx="2"/><rect class="stg2" x="${x + 20}" y="40" width="12" height="48" rx="2"/>`;
      s += T(x + 14, 124, o.hideI && o.hideI.includes(j) ? 'i = ? : 1' : `i = ${String(iv).replace('.', ',')} : 1`, 't10 tb tacc');
    });
    n.forEach((v, j) => {
      const x = j === 0 ? 30 : x0 + (j - 1) * dx + 22 + 32 + (dx - 32) / 2 - 7;
      s += T(j === 0 ? 22 : x + 4, 56, hide.includes(j) ? '?' : String(v).replace('.', ','), `t11 tb ${hide.includes(j) ? 'qt' : 'tnum'}`);
    });
    s += T(x0 + k * dx - 2, 82, '1/min', 't8 tm', 'end');
    if (!o.noTotal) s += T((x0 + k * dx + 20) / 2, 146, o.total || `insgesamt: i = ${st.map((_, j) => 'i' + (j + 1)).join(' · ')}`, 't10 tb');
    return svg(x0 + k * dx + 30, o.noTotal ? 132 : 152, s);
  };

  // ── Harmonic-Drive: Längsschnitt wie in der Mitschrift ──
  D.hd = (o) => {
    let s = '<path class="cl" d="M6,115H286"/>';
    s += '<rect class="ringp" x="92" y="10" width="38" height="24"/><rect class="ringp" x="92" y="196" width="38" height="24"/>';
    const zig = (y, dir) => { let p = `M92,${y}`; for (let x = 92; x < 130; x += 4) p += `L${x + 2},${y + dir * 3.5}L${x + 4},${y}`; return `<path class="teeth" d="${p}"/>`; };
    s += zig(34, 1) + zig(196, -1);
    s += '<path class="flexh" d="M92,40H152V190H92"/>';
    s += '<rect class="ovald" x="98" y="58" width="26" height="114" rx="4"/>';
    [[103, 49], [118, 49], [103, 181], [118, 181]].forEach(([x, y]) => { s += `<circle class="ball" cx="${x}" cy="${y}" r="6.5"/>`; });
    s += '<rect class="shaftb" x="14" y="104" width="84" height="22"/><rect class="shaftb" x="152" y="104" width="96" height="22"/>';
    s += lead(58, 92, 60, 108) + LB(o, 0, 58, 88, 'Antriebswelle', 'middle');
    s += lead(64, 214, 108, 150) + LB(o, 1, 58, 226, 'ovale Antriebsscheibe', 'middle');
    s += lead(198, 52, 152, 66) + LB(o, 2, 200, 50, 'flexible Hülse|außenverzahnt, 200 Zähne', 'start');
    s += lead(198, 204, 130, 210) + LB(o, 3, 200, 202, 'innenverzahnter Ring|unbeweglich, 202 Zähne', 'start');
    s += lead(56, 26, 96, 36) + LB(o, 4, 50, 22, 'Zähne', 'end');
    s += lead(246, 90, 236, 112) + LB(o, 5, 248, 86, 'Abtrieb', 'start');
    return svg(330, 236, s);
  };

  // ── Harmonic-Drive: Vorderansicht (auch für den Simulator: o.th = Drehung der Scheibe, o.ph = Drehung der Hülse in Grad) ──
  D.hdf = (o) => {
    const cx = 110, cy = 110, th = (o.th || 0) * Math.PI / 180, ph = (o.ph || 0) * Math.PI / 180, rx = 74, ry = 64;
    let s = `<path class="ringg" fill-rule="evenodd" d="${circ(cx, cy, 100)}${gearD(cx, cy, 82, 101, -4.5)}"/>`;
    s += `<path class="refm" d="M${cx},16L${cx - 6},5H${cx + 6}Z"/>`;
    // Hülse: Form folgt der ovalen Scheibe (th), das Material dreht sich langsam (ph)
    const rad = b => 1 / Math.sqrt((Math.cos(b) / rx) ** 2 + (Math.sin(b) / ry) ** 2);
    let fl = '';
    for (let k = 0; k <= 72; k++) { const a = k / 72 * 2 * Math.PI, r = rad(a - th); fl += `${k ? 'L' : 'M'}${f(cx + Math.cos(a) * r)},${f(cy + Math.sin(a) * r)}`; }
    s += `<path class="flexf" d="${fl}Z"/>`;
    const NZ = 50;
    let tt = '', mk = '';
    for (let k = 0; k < NZ; k++) {
      const a = ph + k / NZ * 2 * Math.PI - Math.PI / 2, r = rad(a - th), x1 = cx + Math.cos(a) * r, y1 = cy + Math.sin(a) * r, x2 = cx + Math.cos(a) * (r + 5), y2 = cy + Math.sin(a) * (r + 5);
      if (k === 0) mk = `<path class="mark0" d="M${f(x1)},${f(y1)}L${f(cx + Math.cos(a) * (r + 7))},${f(cy + Math.sin(a) * (r + 7))}"/><circle class="mark0d" cx="${f(cx + Math.cos(a) * (r - 6))}" cy="${f(cy + Math.sin(a) * (r - 6))}" r="3.4"/>`;
      else tt += `M${f(x1)},${f(y1)}L${f(x2)},${f(y2)}`;
    }
    s += `<path class="fteeth" d="${tt}"/>` + mk;
    const deg = th * 180 / Math.PI;
    s += `<g transform="rotate(${f(deg)} ${cx} ${cy})"><ellipse class="bear" cx="${cx}" cy="${cy}" rx="${rx - 7}" ry="${ry - 7}"/><ellipse class="ovalf" cx="${cx}" cy="${cy}" rx="${rx - 13}" ry="${ry - 13}"/><circle class="hubw" cx="${cx}" cy="${cy}" r="15"/><rect class="key" x="${cx - 3.5}" y="${cy - 19}" width="7" height="7"/><path class="ovm" d="M${cx + rx - 24},${cy}h10"/></g>`;
    if (!o.sim) {
      s += lead(236, 78, cx + 30, cy - 10) + LB(o, 0, 238, 76, 'ovale|Antriebsscheibe', 'start');
      s += lead(236, 128, cx + rx - 2, cy + 14) + LB(o, 1, 238, 126, 'flexible Hülse', 'start');
      s += lead(236, 176, cx + 72, cy + 66) + LB(o, 2, 238, 174, 'innenverzahnter|Ring', 'start');
      return svg(330, 222, s);
    }
    return svg(220, 222, s);
  };

  // ── Hydraulischer Antrieb ──
  D.hydro = () => {
    let s = '<g class="c7"><rect class="soft" x="14" y="38" width="120" height="40" rx="5"/></g><rect class="piston" x="96" y="41" width="10" height="34"/><path class="rodp" d="M106,58H196"/>';
    s += '<path class="oil" d="M28,78V98H60M118,78V98H92"/><rect class="oilb" x="60" y="90" width="32" height="16" rx="3"/>' + T(76, 118, 'Hydrauliköl', 't8 tm');
    s += arrow(200, 58, 236, 58, 'lnF', 'ahF', 10) + T(222, 48, 'F', 't14 tb tF');
    s += T(74, 30, 'Hydraulikzylinder', 't10 tb');
    s += '<path class="exw" d="M272,22L298,68H246Z"/>' + T(272, 60, 'EX', 't11 tb tdark');
    s += T(272, 86, 'Explosions-', 't8 tm') + T(272, 96, 'gefahr: geeignet', 't8 tm');
    return svg(310, 126, s);
  };

  // ── Greifer: Vakuum-Sauggreifer & Mehrfingergreifsystem ──
  D.greifer = (o) => {
    let s = '<path class="shaft" d="M60,8V36"/><path class="sucker" d="M42,58Q60,32 78,58Z"/>';
    s += '<path class="vac" d="M60,36V52"/>' + T(80, 30, 'Vakuum', 't8 tm', 'start');
    s += '<rect class="glass" x="22" y="58" width="76" height="9" rx="2"/>' + LB(o, 0, 60, 92, 'Vakuum-Sauggreifer|für glatte Oberflächen', 'middle', 't10');
    s += '<rect class="palm" x="174" y="14" width="44" height="26" rx="8"/>';
    s += '<path class="finger" d="M180,40L170,58L178,74"/><path class="finger" d="M196,40V60L192,76"/><path class="finger" d="M212,40L222,58L214,74"/>';
    s += '<circle class="ballw" cx="196" cy="70" r="11"/>' + LB(o, 1, 196, 100, 'Mehrfingergreifsystem|universell & komplex', 'middle', 't10');
    return svg(270, 126, s);
  };

  // ── raumfest vs. körperfest ──
  D.rk = (o) => {
    let s = '<path class="ground" d="M10,112H140M180,112H310"/>';
    s += '<g class="hatch"><path d="M14,112l-6,8M34,112l-6,8M54,112l-6,8M74,112l-6,8M94,112l-6,8M114,112l-6,8M134,112l-6,8"/></g>';
    s += triad(60, 96, { x: [1, 0], y: [0.7, -0.5], z: [0, -1] }, 30) + '<path class="pinm" d="M60,99v10"/>';
    s += LB(o, 0, 75, 134, 'raumfest: bleibt immer|am selben Ort', 'middle', 't10');
    // Roboter mit zwei Stellungen
    s += '<rect class="base" x="214" y="98" width="30" height="14" rx="3"/>';
    s += '<g class="ghost"><path class="link" d="M229,92L214,52L262,30"/></g><path class="link" d="M229,92L258,52L296,62"/>';
    s += '<circle class="joint" cx="229" cy="92" r="6"/><circle class="joint" cx="258" cy="52" r="5"/>';
    s += triad(296, 62, { x: [0, -1], y: [-0.8, 0.5], z: [1, 0.25] }, 18, false) + '<g class="ghost">' + triad(262, 30, { x: [0, -1], y: [-0.8, 0.5], z: [1, 0.25] }, 18, false) + '</g>';
    s += '<path class="rot" d="M268,22Q300,26 304,48"/>' + ah(304, 48, 1.4, 'rotH', 6, 3);
    s += LB(o, 1, 250, 134, 'körperfest: bewegt sich|mit dem Roboter', 'middle', 't10');
    return svg(320, 160, s);
  };

  // ── kartesisch vs. nichtkartesisch ──
  D.kart = () => {
    let s = triad(54, 92, { x: [1, 0], y: [0.7, -0.5], z: [0, -1] }, 46);
    s += '<circle class="pt" cx="92" cy="54" r="3.5"/><path class="vl" d="M92,54V92M54,92L92,92"/>' + T(70, 120, 'kartesisch: X, Y, Z', 't10 tb');
    s += '<ellipse class="cyl" cx="214" cy="96" rx="46" ry="12"/><path class="vl" d="M214,96V40"/>' + arrow(214, 96, 214, 34, 'ax ax-z', 'axh ax-z', 6.5);
    s += '<path class="lnp" d="M214,96L250,104"/><path class="vl" d="M250,104V60"/><circle class="pt" cx="250" cy="60" r="3.5"/>';
    s += '<path class="rot" d="M236,93A24,10 0 0 1 244,100"/>' + T(240, 88, 'φ', 't10 tb tacc') + T(234, 112, 'r', 't10 tb tacc');
    s += T(214, 126, 'nichtkartesisch: z. B. r, φ, z', 't10 tb');
    return svg(290, 132, s);
  };

  // ── Koordinatensysteme in der Roboterarbeitszelle (nach Bild 1) ──
  D.ks = (o) => {
    let s = '<path class="ground" d="M8,206H352"/>';
    // Welt-KS
    s += triad(34, 196, { x: [1, 0], y: [0.75, -0.55], z: [0, -1] }, 30);
    // Roboter
    s += '<path class="basep" d="M118,206L124,184H176L182,206Z"/><ellipse class="baset" cx="150" cy="184" rx="26" ry="6"/>';
    s += '<path class="link" d="M150,176V150L196,80L262,92"/><circle class="joint" cx="150" cy="150" r="8"/><circle class="joint" cx="196" cy="80" r="7"/>';
    s += '<rect class="flange" x="262" y="82" width="6" height="22" rx="1.5" transform="rotate(14 265 93)"/>';
    s += '<path class="tool" d="M268,96L290,128"/><path class="tool2" d="M284,124L292,140M294,120L300,134"/>';
    // Roboterbasis-KS
    s += triad(150, 196, { x: [-0.75, 0.42], y: [0.85, 0.35], z: [0, -1] }, 20, false);
    // Flansch-KS
    s += triad(265, 88, { x: [-0.2, -1], y: [-0.9, 0.5], z: [1, 0.3] }, 20, false);
    // Werkzeug-KS am TCP
    s += '<circle class="tcp" cx="296" cy="142" r="3.4"/>' + triad(296, 142, { x: [1, -0.6], y: [-0.85, 0.4], z: [0.45, 1] }, 20, false);
    // Werkstückbasis mit Tisch und Werkstück
    s += '<path class="table" d="M232,188L300,176L346,190L278,204Z"/><path class="wp" d="M262,188L296,182L318,188L284,195Z"/><path class="wps" d="M262,188V181L296,175L318,181V188"/>';
    s += triad(278, 198, { x: [0.85, 0.12], y: [-0.85, 0.2], z: [0, -1] }, 16, false);
    s += LB(o, 0, 44, 226, 'Welt-KS', 'middle');
    s += lead(150, 214, 150, 200) + LB(o, 1, 150, 226, 'Roboterbasis-KS', 'middle');
    s += lead(240, 40, 262, 76) + LB(o, 2, 238, 36, 'Flansch-KS', 'end');
    s += lead(326, 100, 308, 128) + LB(o, 3, 328, 96, 'Werkzeug-KS', 'middle');
    s += lead(328, 152, 300, 144) + LB(o, 4, 332, 156, 'TCP', 'start');
    s += lead(300, 214, 282, 200) + LB(o, 5, 300, 226, 'Werkstückbasis-KS', 'start');
    return svg(380, 234, s);
  };

  // ── Werkzeug-KS: Beispiel Greifer aus der Mitschrift ──
  D.wzks = (o) => {
    let s = '<path class="toolb" d="M84,52V24Q98,16 112,24T140,24V52Z"/><rect class="toolb" x="84" y="52" width="56" height="16"/>';
    s += '<rect class="fing" x="88" y="68" width="10" height="44"/><rect class="fing" x="126" y="68" width="10" height="44"/>';
    s += arrow(112, 112, 186, 112, 'ax ax-x', 'axh ax-x', 8) + arrow(112, 112, 112, 178, 'ax ax-z', 'axh ax-z', 8);
    s += '<path class="xm" d="M108,108l8,8M116,108l-8,8"/>';
    s += outOf(112, 112, 9, 'y');
    s += LB(o, 0, 70, 116, 'TCP', 'end');
    s += LB(o, 1, 194, 108, 'X', 'start', 't12');
    s += LB(o, 2, 120, 194, 'Z = Werkzeugstoßrichtung', 'start', 't10');
    s += lead(174, 70, 120, 106) + LB(o, 3, 176, 64, 'Y kommt aus der|Zeichenebene heraus!', 'start', 't10');
    return svg(300, 206, s);
  };

  // ── Flansch-KS ──
  D.flansch = (o) => {
    let s = '<circle class="flng" cx="96" cy="96" r="66"/><circle class="flng2" cx="96" cy="96" r="20"/>';
    [0, 60, 120, 180, 240, 300].forEach(a => { const r = a * Math.PI / 180; s += `<circle class="hole" cx="${f(96 + Math.cos(r) * 46)}" cy="${f(96 + Math.sin(r) * 46)}" r="5.5"/>`; });
    s += '<circle class="pinh" cx="96" cy="50" r="3"/>';
    s += arrow(96, 96, 96, 22, 'ax ax-x', 'axh ax-x', 8) + T(106, 22, 'X', 't11 tb axt ax-x', 'start');
    s += arrow(96, 96, 22, 96, 'ax ax-y', 'axh ax-y', 8) + T(22, 86, 'Y', 't11 tb axt ax-y');
    s += outOf(96, 96, 8, 'z') + T(108, 112, 'Z', 't11 tb axt ax-z', 'start');
    s += lead(176, 40, 132, 72) + LB(o, 0, 178, 36, 'Bohrbild legt|X und Y fest', 'start');
    s += lead(176, 96, 104, 96) + LB(o, 1, 178, 92, 'Ursprung: Mitte|des Flansches', 'start');
    s += lead(176, 150, 104, 102) + LB(o, 2, 178, 146, 'Z kommt aus dem|Flansch heraus', 'start');
    return svg(290, 190, s);
  };

  // ── Robotersteuerung: Blockschaltbild ──
  // ── Koordinatentransformation (Tafel, „2. Beispiel“): RB-KS gegenüber dem WE-KS um (a | b) verschoben und um φ um die Z-Achse gedreht ──
  //   o.phi, o.a, o.b = Lage des RB-KS · o.x, o.y = Punkt P im RB-KS
  //   o.step: 0 Tafelbild · 1 Verschiebung · 2 entlang X_RB · 3 entlang Y_RB · 4 zusammenzählen · o.res = WE-Koordinaten von P zeigen
  const dez = n => String(Math.round(n * 1000) / 1000).replace('.', ',').replace('-', '−');
  const sub = (x, y, m, s, cls = 't10 tb', a = 'middle') => `<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" class="${cls} kt-lab">${esc(m)}<tspan class="tsub" dy="3">${esc(s)}</tspan></text>`;
  D.ktrafo = (o) => {
    const phi = o.phi ?? 20, a = o.a ?? 5, b = o.b ?? 2.5, xr = o.x ?? 2, yr = o.y ?? 2.5, step = o.step || 0;
    const w = phi * Math.PI / 180, c = Math.cos(w), sn = Math.sin(w), ex = [c, sn], ey = [-sn, c];
    const we = (u, v) => [a + c * u - sn * v, b + sn * u + c * v];          // RB → WE
    const lx = Math.max(xr, 0) + 1.5, ly = Math.max(yr, 0) + 1.2, P = we(xr, yr), T1 = we(xr, 0);
    const pts = [[0, 0], [a, b], we(lx, 0), we(0, ly), P, we(Math.min(xr, 0) - .5, 0), we(0, Math.min(yr, 0) - .5), [a + 2.3, b]];
    const x0 = Math.min(...pts.map(p => p[0])) - 1, x1 = Math.max(...pts.map(p => p[0])) + .75;
    const y0 = Math.min(...pts.map(p => p[1])) - 1.3, y1 = Math.max(...pts.map(p => p[1])) + .6;
    const W = 340, m = 12, k = Math.min(46, (W - 2 * m) / (x1 - x0)), H = Math.round((y1 - y0) * k + 2 * m);
    const X = u => m + (u - x0) * k, Y = v => m + (y1 - v) * k;
    const L = (p, q, cls) => `<path class="${cls}" d="M${f(X(p[0]))},${f(Y(p[1]))}L${f(X(q[0]))},${f(Y(q[1]))}"/>`;
    const A = (p, q, cls, len = 7) => arrow(X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), cls, cls + 'h', len);
    const lab = (p, dx, dy, s, cls = 't9 tb', an = 'middle') => T(X(p[0]) + dx, Y(p[1]) + dy, s, cls + ' kt-lab', an);
    let s = '';
    // Punktraster wie an der Tafel
    for (let u = Math.ceil(x0); u <= x1; u++) for (let v = Math.ceil(y0); v <= y1; v++) s += `<circle class="kt-gd" cx="${f(X(u))}" cy="${f(Y(v))}" r="1.1"/>`;
    // Hilfslinien und Bemaßung der Verschiebung
    const dU = a * .42, hv = step === 1 ? ' kt-vt' : '';
    s += L([dU - .25, b], [a + 2.3, b], 'kt-d') + L([a, b], [a, -.95], 'kt-d') + L([0, 0], [0, -.95], 'kt-d');
    s += arrow2(X(0), Y(-.8), X(a), Y(-.8)) + T(X(a / 2), Y(-.8) + 13, dez(a), 't10 tb' + hv);
    s += arrow2(X(dU), Y(0), X(dU), Y(b)) + T(X(dU) - 5, Y(b / 2) + 4, dez(b), 't10 tb kt-lab' + hv, 'end');
    // Welt-KS
    const xt = x1 - .3, yt = y1 - .2;
    s += A([0, 0], [xt, 0], 'kt-we') + A([0, 0], [0, yt], 'kt-we');
    s += sub(X(xt) - 2, Y(0) - 8, 'X', 'WE', 't10 tb kt-wet', 'end') + sub(X(0) - 8, Y(yt) + 8, 'Y', 'WE', 't10 tb kt-wet', 'end');
    s += `<path class="kt-tk" d="M${f(X(1))},${f(Y(0) - 4)}v8M${f(X(0) - 4)},${f(Y(1))}h8"/>` + T(X(1), Y(0) + 15, '1', 't9 tb') + T(X(0) - 7, Y(1) + 3.5, '1', 't9 tb', 'end');
    s += outOf(X(0), Y(0), 5.5, 'z') + sub(X(0) - 9, Y(0) + 4, 'Z', 'WE', 't10 tb kt-wet', 'end');
    // Roboterbasis-KS (verschoben + gedreht)
    const tx = we(lx, 0), ty = we(0, ly), t1 = we(1, 0), t2 = we(0, 1);
    const tick = (p, d) => L([p[0] - d[0] * .13, p[1] - d[1] * .13], [p[0] + d[0] * .13, p[1] + d[1] * .13], 'kt-tk kt-rb');
    s += A([a, b], tx, 'kt-rb') + A([a, b], ty, 'kt-rb') + tick(t1, ey) + tick(t2, ex);
    s += sub(X(tx[0]) + ex[0] * 13, Y(tx[1]) - ex[1] * 13 + 4, 'X', 'RB', 't10 tb kt-rbt') + sub(X(ty[0]) + ey[0] * 13 - 2, Y(ty[1]) - ey[1] * 13 + 2, 'Y', 'RB', 't10 tb kt-rbt');
    s += lab([t1[0] + ey[0] * .36, t1[1] + ey[1] * .36], 0, 3.5, '1', 't9 tb kt-rbt') + lab([t2[0] - ex[0] * .36, t2[1] - ex[1] * .36], 0, 3.5, '1', 't9 tb kt-rbt');
    s += outOf(X(a), Y(b), 5.5, 'z') + sub(X(a) - 8, Y(b) + 17, 'Z', 'RB', 't10 tb kt-wet', 'end');
    // Drehwinkel φ
    if (phi) {
      const R = 1.05 * k, cx = X(a), cy = Y(b), ax = cx + R * c, ay = cy - R * sn;
      s += `<path class="kt-ang" d="M${f(cx + R)},${f(cy)}A${f(R)},${f(R)} 0 0 0 ${f(ax)},${f(ay)}"/>` + ah(ax, ay, Math.atan2(-c, -sn), 'kt-angh', 6, 3);
      s += T(cx + (R + 7) * Math.cos(w / 2), cy - (R + 7) * Math.sin(w / 2) + 4, phi + '°', 't10 tb kt-angt kt-lab', 'start');
    }
    // P mit Loten auf die RB-Achsen (Tafelbild)
    if (step < 2) {
      s += L(P, T1, 'kt-d') + L(P, we(0, yr), 'kt-d');
      const d = .22, sx = xr >= 0 ? -1 : 1, sy = yr >= 0 ? 1 : -1;
      const q1 = [T1[0] + sx * ex[0] * d, T1[1] + sx * ex[1] * d], q2 = [q1[0] + sy * ey[0] * d, q1[1] + sy * ey[1] * d], q3 = [T1[0] + sy * ey[0] * d, T1[1] + sy * ey[1] * d];
      s += `<path class="kt-ra" d="M${f(X(q1[0]))},${f(Y(q1[1]))}L${f(X(q2[0]))},${f(Y(q2[1]))}L${f(X(q3[0]))},${f(Y(q3[1]))}"/>`;
    }
    // Schritt für Schritt: ① Verschiebung · ② entlang X_RB · ③ entlang Y_RB · ④ Ergebnis
    if (step >= 1) s += A([0, 0], [a, b], 'kt-v', 8);
    if (step >= 2) {
      const H1 = [T1[0], b];
      s += L([a, b], H1, 'kt-cx') + L(H1, T1, 'kt-cx') + A([a, b], T1, 'kt-x', 8);
      if (step === 2) s += lab([(a + T1[0]) / 2, b], 0, 13, dez(c * xr), 't9 tb kt-xt') + lab([T1[0], (b + T1[1]) / 2], 5, 3.5, dez(sn * xr), 't9 tb kt-xt', 'start');
    }
    if (step >= 3) {
      const H2 = [P[0], T1[1]];
      s += L(T1, H2, 'kt-cy') + L(H2, P, 'kt-cy') + A(T1, P, 'kt-y', 8);
      if (step === 3) s += lab([(T1[0] + P[0]) / 2, T1[1]], 0, -5, dez(-sn * yr), 't9 tb kt-yt') + lab([P[0], (T1[1] + P[1]) / 2], -5, 3.5, dez(c * yr), 't9 tb kt-yt', 'end');
    }
    if (step === 4 || o.res) {
      s += L(P, [P[0], 0], 'kt-r') + L(P, [0, P[1]], 'kt-r');
      s += lab([P[0], 0], 0, 14, dez(P[0]), 't10 tb kt-vt') + lab([0, P[1]], -7, 3.5, dez(P[1]), 't10 tb kt-vt', 'end');
    }
    s += `<circle class="kt-p" cx="${f(X(P[0]))}" cy="${f(Y(P[1]))}" r="3.6"/>` + lab(P, 7, -6, 'P', 't12 tb', 'start');
    return svg(W, H, s, 'kt');
  };

  D.steuer = (o) => {
    const B = (i, x, y, w, h, txt, ex) => {
      let g = `<rect class="blk" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`;
      if (o.q) g += badge(x + w / 2, y + h / 2, i + 1, o.hl === i);
      else if (o.ask === i) g += badge(x + w / 2, y + h / 2, '?', true);
      else g += TL(x + w / 2, y + h / 2 + 4 - (String(txt).split('|').length - 1) * 5.5, txt, 't9 tb', 'middle', 11);
      if (ex && !o.q && o.ask === undefined) g += T(x + w / 2, y + h + 13, ex, 't9 tb tex');
      return g;
    };
    let s = '';
    s += arrow2(126, 34, 158, 66) + arrow2(68, 98, 156, 98) + arrow2(118, 140, 158, 124);
    s += arrow2(244, 74, 276, 46) + arrow2(244, 108, 276, 124) + '<path class="dots" d="M300,58V112"/>';
    s += arrow2(326, 40, 344, 52) + arrow2(326, 124, 344, 110) + arrow2(326, 70, 344, 74) + arrow2(326, 98, 344, 90);
    s += '<path class="bus" d="M201,140V164M52,164H350M52,164V182M152,164V182M252,164V182M350,164V182"/>';
    s += B(0, 6, 14, 120, 26, 'Programmierhandgerät|(PHG)');
    s += B(1, 6, 86, 62, 24, 'PC');
    s += B(2, 36, 128, 82, 24, 'Bedienfeld');
    s += B(3, 158, 56, 86, 84, 'zentrale|Informations-|verarbeitung');
    s += B(4, 276, 28, 50, 24, 'Achse 1');
    s += B(4, 276, 114, 50, 24, 'Achse 6');
    s += B(5, 344, 34, 92, 40, 'Lageregelkreis');
    s += B(6, 344, 80, 92, 40, 'Geschwindig-|keitsregelkreis');
    s += B(7, 8, 182, 88, 34, 'binärer|Eingang', 'z. B. Tastschalter');
    s += B(8, 108, 182, 88, 34, 'binärer|Ausgang', 'Lampe');
    s += B(9, 208, 182, 88, 34, 'analoger|Eingang', 'Blechdicke');
    s += B(10, 306, 182, 88, 34, 'analoger|Ausgang', 'Schweißstrom');
    return svg(442, 236, s, 'wide2');
  };

  // ── PTP- und CP-Betrieb ──
  D.ptpcp = (o) => {
    let s = '<rect class="bx2" x="4" y="4" width="152" height="118" rx="10"/><rect class="bx2" x="166" y="4" width="152" height="118" rx="10"/>';
    s += '<path class="pathp" d="M28,96C40,30 112,110 132,38"/><circle class="pt" cx="28" cy="96" r="4"/><circle class="pt" cx="132" cy="38" r="4"/>' + T(22, 112, 'Start', 't8 tm') + T(134, 30, 'Ziel', 't8 tm');
    s += LB(o, 0, 80, 22, 'PTP: möglichst kurze Zeit', 'middle', 't9');
    s += '<path class="pathc" d="M190,96L294,38"/>';
    for (let k = 1; k < 8; k++) { const x = 190 + k * 13, y = 96 - k * 7.25; s += `<path class="xm2" d="M${f(x - 3)},${f(y - 3)}l6,6M${f(x + 3)},${f(y - 3)}l-6,6"/>`; }
    s += '<circle class="pt" cx="190" cy="96" r="4"/><circle class="pt" cx="294" cy="38" r="4"/>';
    s += LB(o, 1, 242, 22, 'CP: stetige Bahn', 'middle', 't9');
    s += T(242, 114, 'Zwischenpunkte durch Interpolation', 't8 tm');
    return svg(322, 126, s);
  };

  // ── Linearinterpolation (Skizze aus der Mitschrift) ──
  D.linear = (o) => {
    let s = arrow(40, 170, 40, 14, 'ln', 'ahd', 7) + arrow(40, 170, 300, 170, 'ln', 'ahd', 7);
    const A = [70, 44], E = [250, 142];
    s += `<path class="gline" d="M${A[0] - 8},${A[1] - 4}L${E[0] + 8},${E[1] + 4}"/>`;
    for (let k = 1; k <= 7; k++) {
      const t = k / 8, x = A[0] + (E[0] - A[0]) * t, y = A[1] + (E[1] - A[1]) * t;
      s += `<path class="vline" d="M${f(x)},${f(y - 12)}V178"/><path class="xm2" d="M${f(x - 4)},${f(y - 4)}l8,8M${f(x + 4)},${f(y - 4)}l-8,8"/>`;
    }
    s += `<circle class="pt" cx="${A[0]}" cy="${A[1]}" r="4.2"/><circle class="pt" cx="${E[0]}" cy="${E[1]}" r="4.2"/>`;
    s += LB(o, 0, 74, 28, 'Anfangspunkt', 'start');
    s += lead(170, 66, 137, 80) + LB(o, 1, 172, 62, 'Hilfspunkt', 'start');
    s += LB(o, 2, 262, 140, 'Endpunkt', 'start');
    // Lupe: zwischen den Hilfspunkten keine lineare Bewegung
    s += '<circle class="lupe" cx="300" cy="56" r="30"/><path class="gline thin" d="M274,40L326,72"/><path class="wig" d="M280,44Q292,40 300,56T320,68"/>';
    s += '<path class="xm2" d="M276,40l8,8M284,40l-8,8M316,64l8,8M324,64l-8,8"/>' + T(300, 100, 'dazwischen nicht linear', 't8 tm');
    return svg(338, 184, s);
  };

  // ── Interpolationsarten ──
  D.interp = (o) => {
    let s = '';
    const panel = (i, x, d, lab, pts) => {
      let g = `<rect class="bx2" x="${x}" y="4" width="80" height="70" rx="8"/><path class="pathc" d="${d}"/>`;
      pts.forEach(([px, py]) => { g += `<circle class="pt" cx="${px}" cy="${py}" r="3.2"/>`; });
      return g + LB(o, i, x + 40, 92, lab, 'middle', 't9');
    };
    s += panel(0, 4, 'M16,62L72,18', 'Gerade / linear', [[16, 62], [72, 18]]);
    s += panel(1, 90, 'M102,58A30,30 0 0 1 158,58', 'Kreis / zirkular', [[102, 58], [130, 30], [158, 58]]);
    s += panel(2, 176, 'M186,18Q216,110 246,18', 'Parabel', [[186, 18], [246, 18]]);
    s += panel(3, 262, 'M272,56C284,10 298,10 306,40S330,70 334,24', 'Spline', [[272, 56], [292, 22], [312, 52], [334, 24]]);
    return svg(346, 100, s);
  };

  // ── Bahnverschleifen / Überschleifen ──
  D.schleif = (o) => {
    let s = '<rect class="obst" x="104" y="74" width="60" height="58" rx="2"/>';
    s += '<path class="pathb" d="M40,140L96,52L222,74"/>';
    s += '<path class="paths" d="M70,93Q96,52 150,62"/>';
    s += '<path class="xmb" d="M36,136l8,8M44,136l-8,8M92,48l8,8M100,48l-8,8M218,70l8,8M226,70l-8,8"/>';
    s += '<path class="xms" d="M66,89l8,8M74,89l-8,8M146,58l8,8M154,58l-8,8"/>';
    s += T(28, 152, 'P1', 't11 tb') + T(94, 40, 'P2', 't11 tb') + T(234, 82, 'P3', 't11 tb');
    s += lead(150, 36, 112, 58) + LB(o, 0, 152, 32, 'Überschleifbahn', 'start');
    return svg(260, 160, s);
  };

  // ── Werkzeugorientierung: Haupt- und Handachsen ──
  D.achsen = (o) => {
    let s = '<path class="ground" d="M10,150H190"/><path class="basep" d="M52,150L56,134H92L96,150Z"/>';
    s += '<path class="link" d="M74,130V112L112,50L176,62"/><circle class="joint" cx="74" cy="112" r="7"/><circle class="joint" cx="112" cy="50" r="6"/><circle class="joint" cx="74" cy="132" r="5"/>';
    s += '<circle class="jointh" cx="178" cy="62" r="5.5"/><path class="tool" d="M182,64L196,86"/><path class="tool2" d="M192,84L198,96M200,80L206,90"/><circle class="tcp" cx="203" cy="96" r="3.3"/>';
    s += '<path class="brk1" d="M60,124Q40,90 98,40"/>' + LB(o, 0, 20, 30, 'Hauptachsen →|TCP an den richtigen Ort', 'start', 't10');
    s += '<path class="brk2" d="M170,52Q196,40 214,74"/>' + LB(o, 1, 214, 116, 'Handachsen →|Effektor richtig orientiert', 'middle', 't10');
    return svg(300, 160, s);
  };

  // ── kleine Themenbilder ──
  D.abc = () => {
    let s = '';
    [['PTP', 6, 10, 'c4'], ['TCP', 74, 10, 'c2'], ['CP', 40, 62, 'c5'], ['PHG', 108, 62, 'c3']].forEach(([t, x, y, c]) => { s += `<g class="${c}"><rect class="soft" x="${x}" y="${y}" width="62" height="44" rx="10"/></g>` + T(x + 31, y + 28, t, 't14 tb'); });
    return svg(176, 112, s);
  };
  D.pruefung = () => {
    let s = '<rect class="bx" x="34" y="8" width="150" height="176" rx="10"/><rect class="hdr" x="34" y="8" width="150" height="28" rx="10"/>' + T(109, 27, 'Prüfung', 'tb t12');
    [0, 1, 2, 3].forEach(i => {
      const y = 52 + i * 30;
      s += `<rect class="bx2" x="48" y="${y}" width="18" height="18" rx="4"/><path class="ln2" d="M74,${y + 9}H${150 - (i % 2) * 24}"/>`;
      s += `<path class="okm" d="M51,${y + 9}L56,${y + 14}L64,${y + 4}"/>`;
    });
    s += '<g class="c5"><circle class="solid" cx="184" cy="160" r="26"/></g>' + T(184, 168, '1', 'tw tb t20');
    return svg(220, 192, s);
  };
  D.kreuz = () => {
    const W = [['GETRIEBE', 2], ['HOHLRAD', 0], ['FLANSCH', 0], ['SPLINE', 1], ['TCP', 0]], cs = 20, x0 = 64;
    let s = '';
    W.forEach(([w, k], r) => {
      [...w].forEach((ch, j) => {
        const x = x0 + (j - k) * cs, y = 6 + r * (cs + 3), sol = j === k;
        s += `<rect class="${sol ? 'bxh' : 'bx'}" x="${x}" y="${y}" width="${cs}" height="${cs}" rx="3"/>` + T(x + cs / 2, y + 14.5, ch, `tb t11${sol ? '' : ' tm'}`);
      });
    });
    return svg(240, 122, s);
  };
  D.rechner = () => {
    let s = '<rect class="bx" x="40" y="6" width="110" height="150" rx="14"/><rect class="hdr" x="52" y="18" width="86" height="34" rx="6"/>' + T(132, 42, 'i = 100 : 1', 't12 tb', 'end');
    [0, 1, 2].forEach(r => [0, 1, 2].forEach(c => { s += `<rect class="bx2" x="${54 + c * 28}" y="${64 + r * 28}" width="22" height="22" rx="5"/>`; }));
    s += '<g class="c4"><circle class="solid" cx="150" cy="136" r="22"/></g>' + T(150, 143, '÷', 'tw tb t20');
    return svg(190, 162, s);
  };
  D.skizze = () => {
    let s = `<path class="gear2" d="${gearD(70, 70, 40, 16, 7)}"/><circle class="hubd" cx="70" cy="70" r="6"/>`;
    s += badge(70, 70 - 24, 1) + badge(118, 22, 2) + lead(110, 28, 96, 44);
    s += '<path class="pen" d="M128,118L166,80L176,90L138,128L124,132Z"/>';
    return svg(190, 140, s);
  };

  return { svg: (name, o) => (D[name] ? D[name](o || {}) : ''), names: () => Object.keys(D), gearD, circ };
})();
