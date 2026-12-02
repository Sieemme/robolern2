'use strict';
/* Spiele für RoboLern 2:
   Rechner  – Zufallsaufgaben zur Übersetzung (i = n An / n Ab, Einheiten, mehrstufig, Harmonic-Drive)
   Trafo    – Koordinatentransformation wie an der Tafel (RB-KS → Welt-KS)
   Kreuz    – Kreuzworträtsel mit Fachbegriffen und Lösungswort */

const Rechner = (() => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const de = n => String(Math.round(n * 1000) / 1000).replace('.', ',');
  const AN = 'n<sub>An</sub>', AB = 'n<sub>Ab</sub>';
  const ART = { ins: 'ins Langsame', schnell: 'ins Schnelle', gleich: 'keine Drehzahländerung' };

  const KINDS = {
    // i aus zwei Drehzahlen
    i() {
      const iv = pick([10, 20, 25, 40, 50, 60, 75, 80, 100, 120, 150]), nab = pick([10, 15, 20, 25, 30, 40, 50]), nan = iv * nab;
      if (nan > 6000) return KINDS.i();
      return { q: `Motor: ${AN} = <b>${nan} 1/min</b> · Abtrieb: ${AB} = <b>${nab} 1/min</b>.<br>Berechne die Übersetzung <b>i = ? : 1</b>`, ans: iv, ratio: true,
        sol: `i = ${AN} / ${AB} = ${nan} / ${nab} = <b>${iv}</b> → i = ${iv} : 1 (${ART.ins})` };
    },
    // Abtriebsdrehzahl
    nab() {
      const nan = pick([1200, 1500, 1800, 2400, 3000, 3600, 4500]), iv = pick([20, 30, 50, 60, 100, 120, 150]), nab = nan / iv;
      if (Math.round(nab * 10) !== nab * 10) return KINDS.nab();
      return { q: `Motor ${AN} = <b>${nan} 1/min</b>, Getriebe <b>i = ${iv} : 1</b>.<br>Wie schnell dreht der Abtrieb (${AB} in 1/min)?`, ans: nab, unit: '1/min',
        sol: `i = ${AN} / ${AB} → ${AB} = ${AN} / i = ${nan} / ${iv} = <b>${de(nab)} 1/min</b>` };
    },
    // Antriebsdrehzahl
    nan() {
      const nab = pick([5, 10, 12, 15, 20, 24, 30]), iv = pick([25, 50, 80, 100, 120, 150]), nan = nab * iv;
      return { q: `Der Arm soll sich mit ${AB} = <b>${nab} 1/min</b> drehen, das Getriebe hat <b>i = ${iv} : 1</b>.<br>Welche Motordrehzahl ${AN} (in 1/min) ist nötig?`, ans: nan, unit: '1/min',
        sol: `${AN} = i · ${AB} = ${iv} · ${nab} = <b>${nan} 1/min</b>` };
    },
    // Einheiten umrechnen
    umr() {
      if (Math.random() < .55) {
        const n = pick([600, 900, 1200, 1500, 1800, 2400, 3000, 3600, 4500, 6000]);
        return { q: `Rechne um: <b>${n} 1/min</b> = ? <b>1/s</b>`, ans: n / 60, unit: '1/s', sol: `1 min = 60 s → ${n} : 60 = <b>${de(n / 60)} 1/s</b>` };
      }
      const s = pick([0.5, 0.25, 1.5, 2, 5, 10, 25, 50]);
      return { q: `Rechne um: <b>${de(s)} 1/s</b> = ? <b>1/min</b>`, ans: s * 60, unit: '1/min', sol: `${de(s)} · 60 = <b>${de(s * 60)} 1/min</b>` };
    },
    // Beispiel aus der Mitschrift: Motor in 1/min, Arm in 1/s
    need() {
      const nan = pick([1200, 1500, 1800, 2400, 3000, 3600]), sec = nan / 60, iv = pick([40, 50, 60, 100, 120, 150, 200]), arm = sec / iv;
      if (Math.round(arm * 1000) !== arm * 1000 || arm < .1) return KINDS.need();
      return { q: `E-Motor: <b>${nan} 1/min</b> · Roboterarm: <b>${de(arm)} 1/s</b>.<br>Welche Übersetzung ist nötig? <b>i = ? : 1</b>`, ans: iv, ratio: true,
        sol: `Gleiche Einheit: ${nan} 1/min : 60 = ${de(sec)} 1/s → i = ${de(sec)} / ${de(arm)} = <b>${iv}</b> → i = ${iv} : 1` };
    },
    // mehrstufig: Gesamtübersetzung
    ges() {
      const k = pick([2, 3, 3]), st = Array.from({ length: k }, () => pick([2, 3, 4, 5, 6])), tot = st.reduce((a, b) => a * b, 1);
      return { q: `Ein mehrstufiges Getriebe hat ${k} Stufen: ${st.map((v, j) => `i<sub>${j + 1}</sub> = ${v} : 1`).join(', ')}.<br><b>Gesamtübersetzung i = ? : 1</b>`, ans: tot, ratio: true,
        art: ['stufen', { i: st, n: speeds(st, null), hide: st.map((_, j) => j).concat(k), noTotal: true }],
        sol: `i = ${st.map((_, j) => `i<sub>${j + 1}</sub>`).join(' · ')} = ${st.join(' · ')} = <b>${tot}</b> → i = ${tot} : 1` };
    },
    // mehrstufig: Drehzahl hinter Stufe j
    stufe() {
      const st = [pick([2, 4, 5]), pick([2, 4, 5]), pick([2, 4, 5])], tot = st[0] * st[1] * st[2], nend = pick([1, 2, 3, 5, 6]), n = speeds(st, nend * tot), j = R(1, 3);
      return { q: `Eingang <b>${n[0]} 1/min</b>, drei Stufen: ${st.map(v => v + ' : 1').join(' · ')}.<br>Welche Drehzahl liegt <b>nach der ${j}. Stufe</b> an (1/min)?`, ans: n[j], unit: '1/min',
        art: ['stufen', { i: st, n, hide: [1, 2, 3], noTotal: true }],
        sol: n.slice(1).map((v, k) => `${n[k]} : ${st[k]} = ${k + 1 === j ? `<b>${v}</b>` : v}`).join(' → ') + ' (1/min)' };
    },
    // Harmonic-Drive: Übersetzung aus Zähnezahlen
    hdi() {
      const zh = pick([100, 120, 160, 200, 240, 300, 320]), zr = zh + 2;
      return { q: `Harmonic-Drive: flexible Hülse <b>${zh} Zähne</b>, innenverzahnter Ring <b>${zr} Zähne</b>.<br><b>Übersetzung i = ? : 1</b>`, ans: zh / 2, ratio: true,
        sol: `Pro Umdrehung der Antriebsscheibe bleibt die Hülse ${zr} − ${zh} = <b>2 Zähne</b> zurück → für eine ganze Hülsen-Umdrehung: ${zh} : 2 = <b>${zh / 2}</b> → i = ${zh / 2} : 1` };
    },
    // Harmonic-Drive: Umdrehungen der Hülse
    hdu() {
      const zh = pick([100, 160, 200, 240]), iv = zh / 2, k = pick([1, 2, 3, 4, 5]), u = iv * k;
      return { q: `Harmonic-Drive mit Hülse ${zh} / Ring ${zh + 2} Zähne. Die Antriebsscheibe dreht sich <b>${u}-mal</b> im Uhrzeigersinn.<br>Wie viele Umdrehungen macht die Hülse?`, ans: k, unit: 'Umdr.',
        sol: `i = ${zh} : 2 = ${iv} : 1 → ${u} : ${iv} = <b>${k}</b> Umdrehung${k > 1 ? 'en' : ''} – <b>gegen</b> den Uhrzeigersinn.` };
    },
    // Richtung beim Harmonic-Drive
    hdr() {
      const dir = Math.random() < .5;
      return { q: `Harmonic-Drive: Die Antriebsscheibe dreht sich <b>${dir ? 'im' : 'gegen den'} Uhrzeigersinn</b>. In welche Richtung dreht sich die Hülse (Abtrieb)?`,
        choice: [`${dir ? 'gegen den' : 'im'} Uhrzeigersinn`, `${dir ? 'im' : 'gegen den'} Uhrzeigersinn`, 'gar nicht – nur der Ring dreht sich'], c: 0,
        sol: 'Die Hülse dreht sich immer <b>entgegengesetzt</b> zur Antriebsscheibe (100× im UZS → 1× gegen den UZS). Der Ring ist unbeweglich.' };
    },
    // Art der Übersetzung erkennen
    art() {
      const t = pick(['ins', 'schnell', 'gleich', 'ins', 'schnell']), a = pick([5, 10, 20, 50, 100, 150]);
      const txt = t === 'ins' ? `${a} : 1` : t === 'schnell' ? `1 : ${a}` : pick(['1 : 1', `${a} : ${a}`]);
      return { q: `Was bedeutet die Übersetzung <b>i = ${txt}</b>?`, choice: [ART[t], ...Object.keys(ART).filter(k => k !== t).map(k => ART[k])], c: 0,
        sol: `i = ${AN} / ${AB}: Ist die Antriebsdrehzahl größer (große Zahl vorne), geht es <b>ins Langsame</b>; ist sie kleiner, <b>ins Schnelle</b>; bei Gleichheit gibt es <b>keine Drehzahländerung</b>.` };
    },
  };
  function speeds(st, n0) {
    const tot = st.reduce((a, b) => a * b, 1);
    const n = [n0 || tot];
    st.forEach(v => n.push(n[n.length - 1] / v));
    return n;
  }
  const ORDER = ['art', 'umr', 'i', 'nab', 'need', 'ges', 'stufe', 'hdi', 'nan', 'hdu', 'hdr'];
  function round(k = 8) {
    const kinds = ORDER.slice(), out = [];
    while (out.length < k) { const kind = kinds.length ? kinds.splice(Math.floor(Math.random() * kinds.length), 1)[0] : pick(ORDER); out.push({ kind, ...KINDS[kind]() }); }
    return out;
  }
  // Eingabe auswerten: „100“, „100:1“, „i = 100 : 1“, „0,5“, „1.500“ (Tausenderpunkt), „50 1/s“
  // dec = true: Punkt ist immer Dezimalpunkt („6.024“ = 6,024), sonst darf er Tausenderpunkt sein („1.500“)
  const num = (t, dec) => {
    if (!dec && /^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
    return t ? Number(t.replace(',', '.')) : NaN;
  };
  function parse(s, dec) {
    s = String(s).toLowerCase().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/^i=/, '').replace(/(1\/min|u\/min|1\/s|umdr\.?|umdrehungen?)$/, '');
    if (!s) return NaN;
    if (s.includes(':')) { const [a, b] = s.split(':').map(t => num(t, dec)); return b ? a / b : NaN; }
    return num(s, dec);
  }
  const check = (task, v) => Math.abs(v - task.ans) <= (task.tol != null ? task.tol : Math.max(1e-6, Math.abs(task.ans) * 0.01));
  return { round, parse, check, KINDS, ORDER, de };
})();

/* Trafo – Koordinatentransformation wie an der Tafel („2. Beispiel“).
   Das Roboterbasis-KS (RB) ist gegenüber dem Welt-KS (WE) um Δx, Δy verschoben und um φ um die Z-Achse gedreht:
     X_WE,P = cos φ · X_RB,P − sin φ · Y_RB,P + Δx
     Y_WE,P = sin φ · X_RB,P + cos φ · Y_RB,P + Δy
     Z_WE,P = Z_RB,P            (kein Versatz in Z-Richtung) */
const Trafo = (() => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const de = n => String(Math.round(n * 1000) / 1000).replace('.', ',').replace('-', '−');
  const d4 = n => (Math.abs(n) < 5e-5 ? 0 : n).toFixed(4).replace('.', ',').replace('-', '−');
  const par = n => n < 0 ? `(${de(n)})` : de(n);
  const I = (k, s) => `${k}<sub>${s},P</sub>`;
  const TOL = 0.011;
  const calc = (phi, a, b, x, y, deg = true) => { const w = deg ? phi * Math.PI / 180 : phi, c = Math.cos(w), s = Math.sin(w); return [c * x - s * y + a, s * x + c * y + b]; };
  const task = (kind, v) => { const [X, Y] = calc(v.phi, v.a, v.b, v.x, v.y); return { kind, ...v, X, Y, Z: v.z }; };
  const TAFEL = () => task('tafel', { phi: 20, a: 5, b: 2.5, x: 2, y: 2.5, z: 5 });
  const ANG = [10, 15, 20, 25, 30, 35, 40, 45, 50, 60];
  function make(kind = 'std') {
    for (let n = 0; n < 80; n++) {
      const v = { phi: kind === 'shift' ? 0 : kind === 'q90' ? 90 : pick(ANG), a: pick([2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), b: pick([1, 1.5, 2, 2.5, 3, 3.5, 4]),
        x: pick([1, 1.5, 2, 2.5, 3, 3.5, 4]), y: pick([0.5, 1, 1.5, 2, 2.5, 3]), z: pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]) };
      if (kind === 'neg') { if (Math.random() < .5) v.x = -pick([0.5, 1, 1.5, 2]); else v.y = -pick([0.5, 1, 1.5]); }
      const t = task(kind, v);
      const isTafel = v.phi === 20 && v.a === 5 && v.b === 2.5 && v.x === 2 && v.y === 2.5;
      if (t.X > .3 && t.Y > .3 && !isTafel) return t;   // nur positive Ergebnisse (Handy-Ziffernblock hat oft kein Minus)
    }
    return TAFEL();
  }
  // Eine Runde: beim allerersten Mal startet sie mit dem Tafelbeispiel
  function round(k = 5, withTafel = false) {
    const kinds = mix(['std', 'std', 'neg', pick(['shift', 'q90']), 'std', 'std']), out = withTafel ? [TAFEL()] : [];
    while (out.length < k) out.push(make(kinds[out.length % kinds.length]));
    return out;
  }
  function text(t) {
    const rot = t.phi ? `und um <b>${t.phi}°</b> um die Z-Achse gedreht` : 'aber <b>nicht gedreht</b> (0°)';
    return `${t.kind === 'tafel' ? '<p><b>Das Beispiel von der Tafel:</b></p>' : ''}<p>Das Roboterbasis-KS ist gegenüber dem Welt-KS um <b>${de(t.a)}</b> in X<sub>WE</sub>-Richtung und <b>${de(t.b)}</b> in Y<sub>WE</sub>-Richtung verschoben ${rot}. Kein Versatz in Z-Richtung.</p>`
      + `<p><b>Geg.:</b> Punkt P; ${I('X', 'RB')} = ${de(t.x)}; ${I('Y', 'RB')} = ${de(t.y)}; ${I('Z', 'RB')} = ${de(t.z)}<br><b>Ges.:</b> ${I('X', 'WE')}; ${I('Y', 'WE')}; ${I('Z', 'WE')}</p>`;
  }
  function sol(t) {
    const w = t.phi * Math.PI / 180, c = Math.cos(w), s = Math.sin(w), p = t.phi + '°';
    return `<div class="kt-sol"><p>${I('Z', 'WE')} = ${I('Z', 'RB')} = <b>${de(t.Z)}</b> (kein Versatz in Z-Richtung)</p>`
      + `<p>Taschenrechner (DEG): cos ${p} = ${d4(c)} · sin ${p} = ${d4(s)}</p>`
      + `<p>${I('X', 'WE')} = cos ${p} · ${I('X', 'RB')} − sin ${p} · ${I('Y', 'RB')} + ${de(t.a)}<br>= ${d4(c)} · ${par(t.x)} − ${d4(s)} · ${par(t.y)} + ${de(t.a)}<br>= ${de(c * t.x)} − ${par(s * t.y)} + ${de(t.a)} = <b>${de(t.X)}</b></p>`
      + `<p>${I('Y', 'WE')} = sin ${p} · ${I('X', 'RB')} + cos ${p} · ${I('Y', 'RB')} + ${de(t.b)}<br>= ${d4(s)} · ${par(t.x)} + ${d4(c)} · ${par(t.y)} + ${de(t.b)}<br>= ${de(s * t.x)} + ${par(c * t.y)} + ${de(t.b)} = <b>${de(t.Y)}</b></p>`
      + (t.phi === 0 ? '<p>Ohne Drehung: cos 0° = 1 und sin 0° = 0 → einfach nur verschieben.</p>' : t.phi === 90 ? '<p>Bei 90°: cos 90° = 0 und sin 90° = 1.</p>' : '') + '</div>';
  }
  const parse = v => { const s = String(v).trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(',', '.'); return /^[-+]?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN; };
  const check = (t, k, v) => Math.abs(v - t[k]) <= TOL;
  // Typische Fehler erkennen und gezielt erklären
  const MSG = {
    rad: () => '🧮 Dein Ergebnis passt zum Taschenrechner im <b>RAD</b>-Modus. Stell ihn auf <b>DEG</b> (Grad) um! Test: sin 30 = 0,5.',
    vz: () => '➖ Vorzeichen! Nur in der X-Zeile steht ein Minus: <b>− sin φ · Y<sub>RB,P</sub></b>. In der Y-Zeile wird alles addiert.',
    tausch: () => '🔁 sin und cos vertauscht? <b>X:</b> cos · X<sub>RB,P</sub> − sin · Y<sub>RB,P</sub> · <b>Y:</b> sin · X<sub>RB,P</sub> + cos · Y<sub>RB,P</sub>',
    off: (t, k) => `↗️ Verschiebung vergessen: Am Ende kommt noch <b>+ ${de(k === 'X' ? t.a : t.b)}</b> dazu – die Lage des RB-Ursprungs im Welt-KS.`,
    off2: () => '↔️ Falsche Verschiebung: Zu X gehört der Versatz in X-Richtung, zu Y der Versatz in Y-Richtung.',
  };
  function diag(t, k, v) {
    if (k === 'Z') return 'Z: Es gibt <b>keinen Versatz in Z-Richtung</b>, und gedreht wird um die Z-Achse → Z<sub>WE,P</sub> = Z<sub>RB,P</sub>.';
    const w = t.phi * Math.PI / 180, c = Math.cos(w), s = Math.sin(w), [rx, ry] = calc(t.phi, t.a, t.b, t.x, t.y, false);
    const cand = k === 'X'
      ? [[rx, 'rad'], [c * t.x + s * t.y + t.a, 'vz'], [s * t.x - c * t.y + t.a, 'tausch'], [s * t.x + c * t.y + t.a, 'tausch'], [c * t.x - s * t.y, 'off'], [c * t.x - s * t.y + t.b, 'off2']]
      : [[ry, 'rad'], [-s * t.x + c * t.y + t.b, 'vz'], [s * t.x - c * t.y + t.b, 'vz'], [c * t.x + s * t.y + t.b, 'tausch'], [c * t.x - s * t.y + t.b, 'tausch'], [s * t.x + c * t.y, 'off'], [s * t.x + c * t.y + t.a, 'off2']];
    const hit = cand.find(([val]) => Math.abs(val - t[k]) > .02 && Math.abs(v - val) <= TOL);
    return hit ? MSG[hit[1]](t, k) : '';
  }
  return { round, make, text, sol, parse, check, diag, de, TAFEL, KINDS: ['std', 'neg', 'shift', 'q90'] };
})();

const Kreuz = (() => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  // [Lösung, Hinweis] – Umlaute als ein Buchstabe, ß als SS
  const POOL = [
    ['HOHLLÄUFER', '…motor: Motor mit geringer Trägheit'],
    ['SCHEIBENLÄUFER', '…motor: zweites Beispiel für geringe Trägheit'],
    ['TRÄGHEIT', 'Soll bei den Motoren im Roboter möglichst gering sein'],
    ['ÜBERSETZUNG', 'i = n Antrieb / n Abtrieb'],
    ['DREHZAHL', 'n – beim E-Motor z. B. 3000 1/min'],
    ['ANTRIEB', 'Die Seite, an der der Motor sitzt'],
    ['ABTRIEB', 'Die Seite, die zum Roboterarm geht'],
    ['LANGSAME', 'i = 100 : 1 übersetzt ins …'],
    ['SCHNELLE', 'i = 1 : 100 übersetzt ins …'],
    ['GETRIEBE', 'Wird gebraucht, weil der Motor viel schneller dreht als der Arm'],
    ['SONNENRAD', 'Zahnrad in der Mitte des Planetengetriebes'],
    ['PLANETENRAD', 'Läuft um das Sonnenrad herum'],
    ['HOHLRAD', 'Rad mit Innenverzahnung'],
    ['PLANETENTRÄGER', 'Ist in der Anwendung aus der Mitschrift fest'],
    ['MEHRSTUFIG', 'So erreicht das Planetengetriebe 100 : 1'],
    ['STUFE', 'Ein mehrstufiges Getriebe hat mehrere davon'],
    ['MONDAUTO', 'Dafür wurde das Harmonic-Drive entwickelt'],
    ['HÜLSE', 'Flexibles, außenverzahntes Teil mit 200 Zähnen'],
    ['ZÄHNE', 'Die Hülse bleibt pro Umdrehung 2 davon zurück'],
    ['RING', 'Innenverzahnt, unbeweglich, 202 Zähne'],
    ['OVAL', 'Form der Antriebsscheibe im Harmonic-Drive'],
    ['UHRZEIGERSINN', 'Hülse dreht sich gegen den …'],
    ['LÄNGSSCHNITT', 'Ansicht der Harmonic-Drive-Skizze'],
    ['HYDRAULIK', '…zylinder und -motoren erzeugen große Kräfte'],
    ['EXPLOSION', 'Bei …sgefahr sind hydraulische Antriebe geeignet'],
    ['KRÄFTE', 'Hydraulische Antriebe erzeugen große …'],
    ['DREHMOMENTE', 'Hydraulische Antriebe erzeugen große Kräfte und …'],
    ['ZYLINDER', 'Hydraulik-… für geradlinige Bewegungen'],
    ['VAKUUM', '…-Sauggreifer für glatte Oberflächen'],
    ['SAUGGREIFER', 'Vakuum-… für glatte Oberflächen'],
    ['GLATT', 'Oberflächen für den Vakuum-Sauggreifer sind …'],
    ['MEHRFINGER', '…greifsystem für universelle und komplexe Aufgaben'],
    ['PNEUMATISCH', 'Greiferantrieb mit Druckluft'],
    ['ELEKTRISCH', 'Greiferantrieb mit Strom'],
    ['KARTESISCH', 'Koordinatensystem mit geraden X-, Y-, Z-Achsen'],
    ['RAUMFEST', 'KS bleibt immer am selben Ort'],
    ['KÖRPERFEST', 'KS bewegt sich mit dem Roboter'],
    ['WELT', '…-KS: Ursprung an einem bestimmten Punkt der Arbeitszelle'],
    ['FLANSCH', 'Daran wird der Effektor befestigt'],
    ['BOHRBILD', 'Legt X- und Y-Achse des Flansch-KS fest'],
    ['WERKZEUG', '…-KS: Ursprung = TCP'],
    ['WERKSTÜCK', '…-KS: Ursprung = charakteristischer Punkt des …s'],
    ['SPANNPLATTE', 'Werkstückbasis-KS: Punkt eines Tisches oder einer …'],
    ['TISCH', 'Werkstückbasis-KS: charakteristischer Punkt eines …es'],
    ['SENKRECHT', 'So zeigt die Z-Achse des Welt-KS nach oben'],
    ['URSPRUNG', 'Beim Werkzeug-KS ist das der TCP'],
    ['TRANSFORMATION', 'Koordinaten-…: Punkt in anderes KS umrechnen'],
    ['STOSSRICHTUNG', 'Werkzeug-…: dahin zeigt die Z-Achse des Werkzeug-KS'],
    ['ANSCHRAUBFLÄCHE', 'Roboterbasis-KS: Ursprung in der Mitte der …'],
    ['BEDIENFELD', 'Neben PHG und PC mit der Steuerung verbunden'],
    ['ACHSE', 'Sechs davon hängen an der zentralen Informationsverarbeitung'],
    ['LAGEREGELKREIS', 'Regelkreis an den Achsen (neben dem Geschwindigkeits-…)'],
    ['BINÄR', 'Tastschalter und Lampe sind … Signale'],
    ['ANALOG', 'Blechdicke und Schweißstrom sind … Signale'],
    ['TASTSCHALTER', 'Beispiel für einen binären Eingang'],
    ['LAMPE', 'Beispiel für einen binären Ausgang'],
    ['BLECHDICKE', 'Beispiel für einen analogen Eingang'],
    ['SCHWEISSSTROM', 'Beispiel für einen analogen Ausgang'],
    ['PROGRAMM', '…verwaltung: Aufgabe der zentralen Informationsverarbeitung'],
    ['STETIG', 'CP = continuous path = … Bahn'],
    ['INTERPOLATION', 'Berechnung von Zwischenpunkten im CP-Betrieb'],
    ['HILFSPUNKT', 'Linearinterpolation: Der TCP fährt von … zu …'],
    ['ZIRKULAR', '…interpolation = Kreisinterpolation'],
    ['KREIS', '…interpolation = Zirkularinterpolation'],
    ['PARABEL', 'Interpolationsart c) in der Mitschrift'],
    ['SPLINE', 'Interpolationsart d) in der Mitschrift'],
    ['GERADE', 'Linearinterpolation = …ninterpolation'],
    ['ZIELPOSITION', 'PTP: wird in möglichst kurzer Zeit erreicht'],
    ['HAUPTACHSEN', 'Sorgen dafür, dass der TCP am richtigen Ort ist'],
    ['HANDACHSEN', 'Sorgen dafür, dass der Effektor richtig orientiert ist'],
    ['ORIENTIERUNG', 'Werkzeug-…: Ort und Ausrichtung des Effektors'],
    ['EFFEKTOR', 'Muss richtig orientiert sein (z. B. Greifer)'],
    ['ÜBERSCHLEIFEN', 'Anderer Name für Bahnverschleifen'],
    ['GESCHONT', 'Beim Überschleifen werden die Bauteile …'],
    ['WEICHER', 'Beim Überschleifen ist die Bewegung …'],
    ['ZEIT', 'Überschleifen spart …, weil der Weg kürzer ist'],
  ];
  const SOLS = ['GETRIEBE', 'ROBOTER', 'FLANSCH', 'GREIFER', 'STEUERUNG', 'ANTRIEB', 'HYDRAULIK', 'PLANET', 'WERKZEUG', 'ZAHNRAD', 'SPLINE', 'ACHSEN', 'HOHLRAD', 'BAHN', 'MOTOR'];
  const norm = s => String(s).toUpperCase().replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS').replace(/[^A-Z]/g, '');

  function tryBuild(sol) {
    const used = new Set(), rows = [];
    for (const ch of sol) {
      const cand = POOL.filter(([w]) => !used.has(w) && w.includes(ch) && !w.includes(sol) && !sol.includes(w));
      if (!cand.length) return null;
      const [w, clue] = pick(cand), pos = [...w].map((c, i) => (c === ch ? i : -1)).filter(i => i >= 0);
      used.add(w); rows.push({ w, clue, k: pick(pos) });
    }
    const L = Math.max(...rows.map(r => r.k)), Rt = Math.max(...rows.map(r => r.w.length - 1 - r.k));
    return { sol, rows, L, width: L + 1 + Rt };
  }
  function build(sol) {
    sol = sol || pick(SOLS);
    let best = null;
    for (let i = 0; i < 80; i++) { const b = tryBuild(sol); if (b && (!best || b.width < best.width)) best = b; }
    return best;
  }
  return { build, norm, SOLS, POOL };
})();
