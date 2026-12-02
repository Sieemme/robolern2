'use strict';
/* Lerninhalte – RoboLern 2 · Robotertechnik Kap. 2.3–2.5
   (Antriebe & Getriebe · Koordinatensysteme · Robotersteuerung), aus der handschriftlichen Mitschrift.
   Grundsatz: Der Lehrer will Fachbegriffe und genau das, was in der Mitschrift steht.
     [[Begriff]]           = Fachbegriff/Schlüsselwort (wird markiert; bei „Wortlaut“-Karten automatisch geprüft)
     [[Anzeige|Alternative]] = Schlüsselwort mit erlaubter anderer Schreibweise
     z: 1 = Ergänzung über die Mitschrift hinaus (nur sichtbar, wenn im Profil eingeschaltet; nie in der Prüfung)
   Kartentypen: say (Wortlaut aufsagen/aufschreiben) · type (Fachbegriff eintippen; ans = Gruppen von Schreibweisen)
     · num (Rechnen; ans, unit, ratio = Antwort als „? : 1“) · flash · mc (o, c) · tf (c) · cloze (___, o, c)
     · match (pairs) · cat (cats, items) · multi (items: [Text, richtig?])
   Keine Reihenfolge-Karten, nichts, was man ohne Wissen beantworten kann.
   WICHTIG: Karten-IDs sind die Fortschritts-Schlüssel – nie umbenennen. */

const TOPICS = [
  { id: 'grund', name: 'Antriebe & Übersetzung', art: 'motor', desc: '2.3 · Motoren mit geringer Trägheit · i = n<sub>An</sub> / n<sub>Ab</sub> · warum i = 100 : 1?' },
  { id: 'planet', name: 'Planetengetriebe', art: 'planet', desc: '2.3.1 a) · Sonnenrad, Planetenrad, Hohlrad, Planetenträger · mehrstufig' },
  { id: 'harmonic', name: 'Harmonic-Drive-Getriebe', art: 'hdf', desc: '2.3.1 b) · Mondauto · Längsschnitt · 200/202 Zähne · „2 Zähne zurück“' },
  { id: 'hydro', name: 'Hydraulische Antriebe & Greiferantriebe', art: 'greifer', desc: '2.3.2 / 2.3.3 · große Kräfte · Explosionsgefahr · Sauggreifer & Mehrfinger' },
  { id: 'ks', name: 'Koordinatensysteme: Grundbegriffe', art: 'rk', desc: '2.4 · kartesisch · raumfest & körperfest · die KS in der Arbeitszelle' },
  { id: 'ks2', name: 'Die Koordinatensysteme im Detail', art: 'ks', desc: 'Welt, Roboterbasis, Flansch, Werkzeug, Werkstück · Koordinatentransformation' },
  { id: 'trafo', name: 'Koordinatentransformation rechnen', art: 'ktrafo', desc: '2.4 · Tafel: 2. Beispiel · RB-KS verschoben + um Z gedreht · cos/sin · TR auf DEG' },
  { id: 'steuer', name: 'Robotersteuerung: Aufbau', art: 'steuer', desc: '2.5 · PHG, PC, Bedienfeld · zentrale Informationsverarbeitung · Ein-/Ausgänge' },
  { id: 'bew', name: 'Aufgaben der Steuerung & Bewegungsarten', art: 'ptpcp', desc: 'PTP und CP · Interpolation · Linearinterpolation mit Hilfspunkten' },
  { id: 'bahn', name: 'Werkzeugorientierung & Bahnverschleifen', art: 'schleif', desc: 'Haupt- und Handachsen · Überschleifen und seine Vorteile' },
  { id: 'mix', name: 'Prüfungstraining & Transfer', art: 'pruefung', desc: 'Prüfungsfragen in eigenen Worten · Anwendungsfälle · Vergleiche' },
];

const ANTRIEB = 'n<sub>Antrieb</sub>', ABTRIEB = 'n<sub>Abtrieb</sub>';

const CARDS = [
  // ───────────── 2.3 Antriebe & Übersetzung ─────────────
  { id: 'gr1', topic: 'grund', t: 'say', q: 'Was steht in deiner Mitschrift zu den <b>Elektromotoren</b> im Roboter? (zwei Sätze)', a: 'Die Elektromotoren werden, wenn es möglich ist, in der [[Mitte des Arbeitsraumes]] angebracht, damit die [[Drehbewegungen]] [[einfacher]] werden. Die [[Trägheit]] der verwendeten Motoren soll [[möglichst gering]] sein.' },
  { id: 'gr2', topic: 'grund', t: 'type', q: 'Nenne die <b>zwei Motorarten</b> mit geringer Trägheit aus der Mitschrift.', ans: [['Hohlläufermotor', 'Hohlläufer', 'Hohlläufermotoren'], ['Scheibenläufermotor', 'Scheibenläufer', 'Scheibenläufermotoren']] },
  { id: 'gr3', topic: 'grund', t: 'mc', q: 'Warum werden die Elektromotoren möglichst in der <b>Mitte des Arbeitsraumes</b> angebracht?', o: ['damit die Drehbewegungen einfacher werden', 'damit die Kabel zum Schaltschrank kurz bleiben', 'damit die Motoren im Betrieb besser gekühlt werden', 'damit der Roboter beim Arbeiten leiser ist'], c: 0 },
  { id: 'gr4', topic: 'grund', t: 'mc', q: 'Welche Eigenschaft sollen die Motoren im Roboter laut Mitschrift haben?', o: ['möglichst geringe Trägheit', 'möglichst großes Eigengewicht für einen sicheren Stand', 'möglichst hohe Spannung', 'möglichst große Baugröße'], c: 0 },
  { id: 'gr5', topic: 'grund', t: 'type', q: 'i = ' + ANTRIEB + ' / ' + ABTRIEB + ' – wie heißt die Größe <b>i</b>?', ans: [['Übersetzung', 'Übersetzungsverhältnis']] },
  { id: 'gr6', topic: 'grund', t: 'cloze', q: 'Formel der Übersetzung: i = ___', o: [ANTRIEB + ' / ' + ABTRIEB, ABTRIEB + ' / ' + ANTRIEB, ANTRIEB + ' · ' + ABTRIEB, ANTRIEB + ' − ' + ABTRIEB], c: 0, x: 'i = Antriebsdrehzahl geteilt durch Abtriebsdrehzahl.' },
  { id: 'gr7', topic: 'grund', t: 'match', q: 'Was bedeutet die Übersetzung? (Tabelle aus der Mitschrift)', pairs: [['i = 100 : 1', 'ins Langsame'], ['i = 1 : 1', 'keine Drehzahländerung'], ['i = 1 : 100', 'ins Schnelle']], art: 'uebers' },
  { id: 'gr8', topic: 'grund', t: 'tf', q: 'Bei <b>i = 1 : 100</b> wird ins Langsame übersetzt.', c: false, x: 'i = 1 : 100 → <b>ins Schnelle</b>. Ins Langsame ist i = 100 : 1 – der Antrieb dreht sich 100-mal, der Abtrieb einmal.' },
  { id: 'gr9', topic: 'grund', t: 'num', q: '3000 1/min sind wie viele Umdrehungen <b>pro Sekunde</b>?', ans: 50, unit: '1/s', x: '1 min = 60 s → 3000 : 60 = <b>50</b> → 3000 1/min ≙ 50 1/s' },
  { id: 'gr10', topic: 'grund', t: 'say', q: 'Begründe mit dem <b>Beispiel aus der Mitschrift</b>, warum ein Roboter ein Getriebe braucht.', a: 'Drehzahl [[E-Motor]] im Roboter: [[3000]] 1/min (≙ 50 1/s). [[Roboterarm]]: [[0,5]] 1/s.<br>Also: [[Getriebe erforderlich]] mit einer Übersetzung in der Größenordnung [[i = 100 : 1|100]].' },
  { id: 'gr11', topic: 'grund', t: 'num', ratio: true, q: 'E-Motor: 3000 1/min · Roboterarm: 0,5 1/s.<br>Welche Übersetzung ist nötig? <b>i = ? : 1</b>', ans: 100, art: 'motor', x: 'Erst gleiche Einheit: 3000 1/min = 50 1/s → i = 50 1/s : 0,5 1/s = <b>100</b> → i = 100 : 1 (ins Langsame).' },
  { id: 'gr12', topic: 'grund', t: 'flash', q: 'Was sagt <b>i = 100 : 1</b> konkret aus?', a: 'Der [[Antrieb]] (Motor) dreht sich [[100-mal]], während sich der [[Abtrieb]] [[einmal]] dreht → Übersetzung [[ins Langsame]].' },
  { id: 'gr13', topic: 'grund', t: 'multi', q: 'Was gilt laut Mitschrift für die Elektromotoren im Roboter? (alle richtigen)', items: [['möglichst geringe Trägheit', true], ['wenn möglich in der Mitte des Arbeitsraumes', true], ['z. B. Hohlläufer- oder Scheibenläufermotor', true], ['möglichst schwer, damit der Roboter sicher steht', false], ['immer direkt im Greifer eingebaut', false]] },
  { id: 'gr14', topic: 'grund', t: 'num', q: 'Motor 2400 1/min, Getriebe i = 80 : 1.<br>Drehzahl am <b>Abtrieb</b> in 1/min?', ans: 30, unit: '1/min', x: 'i = n<sub>An</sub> / n<sub>Ab</sub> → n<sub>Ab</sub> = n<sub>An</sub> / i = 2400 / 80 = <b>30 1/min</b>' },
  { id: 'gr15', topic: 'grund', t: 'type', q: 'Übersetzung i = 1 : 100 – das ist eine Übersetzung <b>ins …</b>', ans: [['Schnelle', 'ins Schnelle']] },
  { id: 'gr16', topic: 'grund', t: 'flash', z: 1, q: 'Warum haben Hohlläufer- und Scheibenläufermotoren eine <b>geringe Trägheit</b>?', a: 'Ihr Läufer (Rotor) hat [[kein Eisen]] – er ist sehr leicht. Kleine bewegte Masse → kleines [[Trägheitsmoment]] → der Motor kann sehr schnell [[beschleunigen und bremsen]].' },

  // ───────────── 2.3.1 a) Planetengetriebe ─────────────
  { id: 'pl1', topic: 'planet', t: 'type', art: ['planet', { ask: 0 }], q: 'Wie heißt das markierte Zahnrad in der Mitte?', ans: [['Sonnenrad']] },
  { id: 'pl2', topic: 'planet', t: 'type', art: ['planet', { ask: 1 }], q: 'Wie heißen die markierten Räder, die um das Sonnenrad laufen?', ans: [['Planetenrad', 'Planetenräder']] },
  { id: 'pl3', topic: 'planet', t: 'type', art: ['planet', { ask: 2 }], q: 'Wie heißt das markierte äußere Rad?', ans: [['Hohlrad', 'Hohlrad mit Innenverzahnung']], x: 'Vollständig: <b>Hohlrad mit Innenverzahnung</b> – die Zähne zeigen nach innen.' },
  { id: 'pl4', topic: 'planet', t: 'type', art: ['planet', { ask: 3 }], q: 'Wie heißt das markierte Bauteil, das die Planetenräder trägt?', ans: [['Planetenträger']] },
  { id: 'pl5', topic: 'planet', t: 'match', art: ['planet', { q: true }], q: 'Beschrifte das Planetengetriebe: Ordne die Nummern zu.', pairs: [['①', 'Sonnenrad'], ['②', 'Planetenrad'], ['③', 'Hohlrad (Innenverzahnung)'], ['④', 'Planetenträger']] },
  { id: 'pl6', topic: 'planet', t: 'say', q: 'Nenne die <b>mögliche Anwendung</b> des Planetengetriebes aus der Mitschrift: Was treibt an, was steht fest, wo geht es heraus?', a: 'Das Planetengetriebe kann auf [[verschiedene Weise]] genutzt werden. Eine mögliche Anwendung: [[Sonnenrad]] = [[Antrieb]], [[Planetenträger]] ist [[fest]], [[Hohlrad]] = [[Abtrieb]].', x: '✍️ In der Mitschrift steht beim Hohlrad „Antrieb“ – gemeint ist der <b>Abtrieb</b>: Ein Teil treibt an, eins steht fest, eins gibt die Bewegung ab.' },
  { id: 'pl7', topic: 'planet', t: 'cat', q: 'Die mögliche Anwendung aus der Mitschrift: Was ist was?', cats: ['Antrieb', 'fest', 'Abtrieb'], items: [['Sonnenrad', 0], ['Planetenträger', 1], ['Hohlrad', 2]] },
  { id: 'pl8', topic: 'planet', t: 'say', q: 'Wie kann mit einem Planetengetriebe die Übersetzung <b>100 : 1</b> erreicht werden? (Satz aus der Mitschrift)', a: 'Die Übersetzung 100 : 1 kann erreicht werden, wenn das Getriebe [[mehrstufig]] [[ausgeführt]] wird.' },
  { id: 'pl9', topic: 'planet', t: 'cloze', q: 'Gesamtübersetzung eines mehrstufigen Getriebes: i = ___', o: ['i<sub>1</sub> · i<sub>2</sub> · i<sub>3</sub>', 'i<sub>1</sub> + i<sub>2</sub> + i<sub>3</sub>', 'i<sub>1</sub> / i<sub>2</sub> / i<sub>3</sub>', '(i<sub>1</sub> + i<sub>2</sub> + i<sub>3</sub>) / 3'], c: 0, x: 'Die Übersetzungen der Stufen werden <b>multipliziert</b>: 5 · 5 · 5 = 125.' },
  { id: 'pl10', topic: 'planet', t: 'num', ratio: true, art: ['stufen', { noTotal: true }], q: 'Drei Stufen mit je i = 5 : 1 (Beispiel aus der Mitschrift).<br><b>Gesamtübersetzung i = ? : 1</b>', ans: 125, x: 'i = i<sub>1</sub> · i<sub>2</sub> · i<sub>3</sub> = 5 · 5 · 5 = <b>125</b> → i = 125 : 1' },
  { id: 'pl11', topic: 'planet', t: 'num', art: ['stufen', { hide: [2], noTotal: true }], q: 'Eingang 125 1/min, drei Stufen je i = 5 : 1.<br>Welche Drehzahl liegt <b>nach der 2. Stufe</b> an?', ans: 5, unit: '1/min', x: '125 : 5 = 25 1/min (nach Stufe 1) → 25 : 5 = <b>5 1/min</b> (nach Stufe 2) → 5 : 5 = 1 1/min am Ende.' },
  { id: 'pl12', topic: 'planet', t: 'tf', q: 'Bei einem mehrstufigen Getriebe werden die Übersetzungen der einzelnen Stufen <b>addiert</b>.', c: false, x: 'Sie werden <b>multipliziert</b>: i = i<sub>1</sub> · i<sub>2</sub> · i<sub>3</sub>.' },
  { id: 'pl13', topic: 'planet', t: 'multi', q: 'Welche Bauteile gehören zum Planetengetriebe?', items: [['Sonnenrad', true], ['Planetenrad', true], ['Hohlrad', true], ['Planetenträger', true], ['ovale Antriebsscheibe', false], ['flexible Hülse', false]] },
  { id: 'pl14', topic: 'planet', t: 'tf', q: 'Das Planetengetriebe kann nur auf eine einzige Weise genutzt werden.', c: false, x: 'Mitschrift: Es kann auf <b>verschiedene Weise</b> genutzt werden – je nachdem, welches Teil antreibt, festgehalten wird oder abtreibt.' },
  { id: 'pl15', topic: 'planet', t: 'type', q: 'Wie muss ein Planetengetriebe ausgeführt werden, damit es i = 100 : 1 schafft?', ans: [['mehrstufig', 'mehrstufiges Getriebe', 'mehrere Stufen']] },
  { id: 'pl16', topic: 'planet', t: 'flash', z: 1, q: 'Warum dreht sich das Hohlrad bei festem Planetenträger <b>entgegengesetzt</b> zum Sonnenrad?', a: 'Die Planetenräder drehen sich nur um ihre eigene Achse (der Träger steht still). Sie wirken wie [[Zwischenräder]] – und [[kehren die Drehrichtung um]].' },

  // ───────────── 2.3.1 b) Harmonic-Drive-Getriebe ─────────────
  { id: 'hd1', topic: 'harmonic', t: 'type', q: 'Für welches Fahrzeug wurde das Harmonic-Drive-Getriebe entwickelt?', ans: [['Mondauto', 'Mondfahrzeug', 'Mondautos']] },
  { id: 'hd2', topic: 'harmonic', t: 'match', art: ['hd', { q: true }], q: 'Längsschnitt: Ordne die Nummern zu.', pairs: [['①', 'Antriebswelle'], ['②', 'ovale Antriebsscheibe'], ['③', 'flexible Hülse'], ['④', 'innenverzahnter Ring'], ['⑥', 'Abtrieb']] },
  { id: 'hd3', topic: 'harmonic', t: 'type', art: ['hd', { ask: 1 }], q: 'Wie heißt das markierte Bauteil direkt auf der Antriebswelle?', ans: [['ovale Antriebsscheibe', 'Antriebsscheibe']] },
  { id: 'hd4', topic: 'harmonic', t: 'type', art: ['hd', { ask: 2 }], q: 'Wie heißt das markierte, außenverzahnte Bauteil?', ans: [['flexible Hülse', 'Hülse']] },
  { id: 'hd5', topic: 'harmonic', t: 'type', art: ['hd', { ask: 3 }], q: 'Wie heißt das markierte äußere Bauteil?', ans: [['innenverzahnter Ring', 'Ring']] },
  { id: 'hd6', topic: 'harmonic', t: 'mc', q: 'Wie viele Zähne haben Hülse und Ring im Beispiel der Mitschrift?', o: ['Hülse 200, Ring 202', 'Hülse 202, Ring 200', 'Hülse 100, Ring 102', 'Hülse 200, Ring 200'], c: 0 },
  { id: 'hd7', topic: 'harmonic', t: 'cat', q: 'Ordne die Eigenschaften zu.', cats: ['flexible Hülse', 'innenverzahnter Ring'], items: [['außenverzahnt', 0], ['200 Zähne', 0], ['mit dem Abtrieb verbunden', 0], ['innenverzahnt', 1], ['unbeweglich', 1], ['202 Zähne', 1]] },
  { id: 'hd8', topic: 'harmonic', t: 'say', q: 'Beschreibe die <b>Funktion</b> des Harmonic-Drive-Getriebes (Mitschrift).', a: 'Die [[Hülse]] bleibt bei einer Umdrehung der [[Antriebsscheibe]] „[[2 Zähne zurück]]“.<br>Wenn man die Antriebsscheibe [[100 mal|100]] [[mit dem Uhrzeigersinn]] dreht, dann dreht sich die Hülse [[einmal]] [[gegen den Uhrzeigersinn]].', art: 'hdf' },
  { id: 'hd9', topic: 'harmonic', t: 'mc', q: 'Die Antriebsscheibe dreht sich <b>100-mal im Uhrzeigersinn</b>. Was macht die Hülse?', o: ['1 Umdrehung gegen den Uhrzeigersinn', '1 Umdrehung im Uhrzeigersinn', '100 Umdrehungen gegen den Uhrzeigersinn', '2 Umdrehungen im Uhrzeigersinn'], c: 0 },
  { id: 'hd10', topic: 'harmonic', t: 'num', ratio: true, q: 'Hülse 200 Zähne, Ring 202 Zähne.<br><b>Übersetzung i = ? : 1</b>', ans: 100, x: 'Pro Umdrehung bleibt die Hülse 202 − 200 = <b>2 Zähne</b> zurück. Für eine volle Hülsen-Umdrehung (200 Zähne) braucht man 200 : 2 = <b>100</b> Umdrehungen → i = 100 : 1.' },
  { id: 'hd11', topic: 'harmonic', t: 'tf', q: 'Beim Harmonic-Drive-Getriebe dreht sich der innenverzahnte Ring mit.', c: false, x: 'Der Ring ist <b>unbeweglich</b>. Die flexible Hülse dreht sich – sie ist mit dem <b>Abtrieb</b> verbunden.' },
  { id: 'hd12', topic: 'harmonic', t: 'say', q: 'Was ermöglichen <b>beide Getriebe</b> (Planeten- und Harmonic-Drive-Getriebe)? (Satz aus der Mitschrift)', a: 'Beide Getriebe ermöglichen [[große Übersetzungen]] auf [[kleinem Raum]] mit [[wenig Gewicht]].' },
  { id: 'hd13', topic: 'harmonic', t: 'multi', q: 'Was ermöglichen Planeten- und Harmonic-Drive-Getriebe laut Mitschrift?', items: [['große Übersetzungen', true], ['kleiner Raum', true], ['wenig Gewicht', true], ['große Kräfte bei Explosionsgefahr', false], ['keine Drehzahländerung', false]] },
  { id: 'hd14', topic: 'harmonic', t: 'type', q: 'In welcher <b>Ansicht</b> wurde das Harmonic-Drive-Getriebe in der Mitschrift skizziert?', ans: [['Längsschnitt']] },
  { id: 'hd15', topic: 'harmonic', t: 'mc', art: 'hdf', q: 'Warum greift die Hülse nur an <b>zwei Stellen</b> in den Ring?', o: ['Die ovale Antriebsscheibe drückt die Hülse oval auseinander', 'Der Ring ist an zwei Stellen nach innen eingedellt', 'Die Hülse hat nur an zwei Stellen Zähne', 'Zwei zusätzliche Planetenräder drücken die Hülse von innen nach außen'], c: 0 },
  { id: 'hd16', topic: 'harmonic', t: 'num', q: 'Die Antriebsscheibe dreht sich <b>300-mal</b> (Hülse 200 Zähne, Ring 202 Zähne). Wie viele Umdrehungen macht die Hülse?', ans: 3, unit: 'Umdrehungen', x: 'i = 100 : 1 → 300 : 100 = <b>3</b> Umdrehungen – <b>gegen</b> den Uhrzeigersinn (entgegengesetzt zur Antriebsscheibe).' },
  { id: 'hd17', topic: 'harmonic', t: 'flash', z: 1, q: 'Wie heißen die drei Teile des Harmonic-Drive (deutsch: <b>Wellgetriebe</b>) auf Englisch?', a: '[[Wave Generator]] = ovale Antriebsscheibe<br>[[Flexspline]] = flexible Hülse<br>[[Circular Spline]] = innenverzahnter Ring' },
  { id: 'hd18', topic: 'harmonic', t: 'tf', z: 1, q: 'Harmonic-Drive-Getriebe arbeiten nahezu <b>spielfrei</b> – ideal für genaue Roboterbewegungen.', c: true, x: 'Weil immer viele Zähne gleichzeitig im Eingriff sind, gibt es kaum Spiel.' },

  // ───────────── 2.3.2 Hydraulische Antriebe · 2.3.3 Greiferantriebe ─────────────
  { id: 'hy1', topic: 'hydro', t: 'say', q: 'Was steht in der Mitschrift zu <b>hydraulischen Antrieben</b>? (3 Punkte)', a: '– erzeugen [[große Kräfte]] und [[Drehmomente]]<br>– Antrieb durch [[Hydraulikzylinder]] und [[-motoren|motoren]]<br>– bei [[Explosionsgefahr]] [[geeignet]]', art: 'hydro' },
  { id: 'hy2', topic: 'hydro', t: 'type', q: 'Hydraulische Antriebe sind laut Mitschrift besonders geeignet bei …', ans: [['Explosionsgefahr', 'Explosionsgefahr geeignet']] },
  { id: 'hy3', topic: 'hydro', t: 'type', q: 'Wodurch wird bei hydraulischen Antrieben angetrieben? (2 Begriffe)', ans: [['Hydraulikzylinder', 'Zylinder'], ['Hydraulikmotoren', 'Hydraulikmotor', 'Motoren']] },
  { id: 'hy4', topic: 'hydro', t: 'mc', q: 'Was erzeugen hydraulische Antriebe laut Mitschrift?', o: ['große Kräfte und Drehmomente', 'sehr hohe Drehzahlen bei wenig Kraft', 'besonders genaue Bahnen ohne Getriebe', 'nur kleine Kräfte, dafür sehr leise'], c: 0 },
  { id: 'hy5', topic: 'hydro', t: 'say', q: 'Was steht in der Mitschrift zu den <b>Greiferantrieben</b>? (3 Punkte)', a: '– [[pneumatische]], [[hydraulische]], [[elektrische]] Antriebe sind möglich<br>– [[Vakuum-Sauggreifer|Sauggreifer]] für [[glatte Oberflächen]]<br>– [[Mehrfingergreifsystem]] für [[universelle]] und [[komplexe]] Aufgaben', art: 'greifer' },
  { id: 'hy6', topic: 'hydro', t: 'type', q: 'Welche <b>drei Antriebsarten</b> sind für Greifer möglich?', ans: [['pneumatisch', 'pneumatische'], ['hydraulisch', 'hydraulische'], ['elektrisch', 'elektrische']] },
  { id: 'hy7', topic: 'hydro', t: 'type', art: ['greifer', { ask: 0 }], q: 'Welcher Greifer ist für <b>glatte Oberflächen</b> gedacht?', ans: [['Vakuum-Sauggreifer', 'Vakuumsauggreifer', 'Sauggreifer', 'Vakuumgreifer']] },
  { id: 'hy8', topic: 'hydro', t: 'type', art: ['greifer', { ask: 1 }], q: 'Welches Greifsystem nimmt man für <b>universelle und komplexe</b> Aufgaben?', ans: [['Mehrfingergreifsystem', 'Mehrfingergreifer', 'Mehrfinger-Greifsystem']] },
  { id: 'hy9', topic: 'hydro', t: 'match', q: 'Was gehört zusammen?', pairs: [['Vakuum-Sauggreifer', 'glatte Oberflächen'], ['Mehrfingergreifsystem', 'universelle und komplexe Aufgaben'], ['hydraulischer Antrieb', 'große Kräfte, Explosionsgefahr']] },
  { id: 'hy10', topic: 'hydro', t: 'tf', q: 'Ein Vakuum-Sauggreifer ist laut Mitschrift für raue, poröse Oberflächen gedacht.', c: false, x: 'Für <b>glatte Oberflächen</b>.' },
  { id: 'hy11', topic: 'hydro', t: 'cat', q: 'Hydraulische Antriebe oder Greiferantriebe?', cats: ['Hydraulische Antriebe', 'Greiferantriebe'], items: [['erzeugen große Kräfte und Drehmomente', 0], ['bei Explosionsgefahr geeignet', 0], ['Hydraulikzylinder und -motoren', 0], ['Vakuum-Sauggreifer für glatte Oberflächen', 1], ['Mehrfingergreifsystem', 1], ['pneumatisch, hydraulisch oder elektrisch möglich', 1]] },
  { id: 'hy12', topic: 'hydro', t: 'mc', q: 'Ein Roboter soll in einem Raum mit <b>Explosionsgefahr</b> große Kräfte aufbringen. Welche Antriebsart passt laut Mitschrift?', o: ['hydraulischer Antrieb', 'Scheibenläufermotor', 'Hohlläufermotor', 'Vakuum-Sauggreifer'], c: 0 },
  { id: 'hy13', topic: 'hydro', t: 'flash', z: 1, q: 'Warum sind hydraulische Antriebe bei <b>Explosionsgefahr</b> geeignet?', a: 'Am Roboter gibt es [[keine elektrischen Funken]] von Motoren – die Energie kommt über das [[Hydrauliköl]].' },
  { id: 'hy14', topic: 'hydro', t: 'flash', z: 1, q: 'Wie hält ein <b>Vakuum-Sauggreifer</b> ein Teil fest?', a: 'Zwischen Sauger und Oberfläche wird ein [[Unterdruck]] erzeugt – der äußere Luftdruck presst das Teil an. Das klappt nur, wenn die Oberfläche [[glatt und luftdicht]] ist.' },

  // ───────────── 2.4 Koordinatensysteme: Grundbegriffe ─────────────
  { id: 'ks1', topic: 'ks', t: 'say', q: 'Welche Arten von Koordinatensystemen verwendet man? (erster Satz in 2.4)', a: 'Man verwendet [[kartesische]] und [[nichtkartesische]] KS (Koordinatensysteme).' },
  { id: 'ks2', topic: 'ks', t: 'say', q: 'Definiere <b>raumfeste KS</b> (Mitschrift).', a: 'Raumfeste KS: Das KS [[bleibt]] [[immer]] am [[selben Ort|gleichen Ort]].', art: ['rk', { mark: 0 }] },
  { id: 'ks3', topic: 'ks', t: 'say', q: 'Definiere <b>körperfeste KS</b> (Mitschrift).', a: 'Körperfeste KS: Das KS [[bewegt sich]] [[mit dem Roboter]].', art: ['rk', { mark: 1 }] },
  { id: 'ks4', topic: 'ks', t: 'type', q: 'Ein KS, das <b>immer am selben Ort</b> bleibt, nennt man …', ans: [['raumfest', 'raumfestes KS', 'raumfestes Koordinatensystem', 'raumfeste KS']] },
  { id: 'ks5', topic: 'ks', t: 'type', q: 'Ein KS, das sich <b>mit dem Roboter bewegt</b>, nennt man …', ans: [['körperfest', 'körperfestes KS', 'körperfestes Koordinatensystem', 'körperfeste KS']] },
  { id: 'ks6', topic: 'ks', t: 'cat', q: 'raumfest oder körperfest?', cats: ['raumfest', 'körperfest'], items: [['Welt-KS', 0], ['Roboterbasis-KS', 0], ['Flansch-KS', 1], ['Werkzeug-KS', 1], ['Werkstückbasis-KS', 0], ['Werkstück-KS', 0]] },
  { id: 'ks7', topic: 'ks', t: 'type', q: 'Wofür steht <b>TCP</b>?', ans: [['Tool Center Point', 'Toolcenterpoint']] },
  { id: 'ks8', topic: 'ks', t: 'match', art: ['ks', { q: true }], q: 'Koordinatensysteme in der Roboterarbeitszelle: Ordne die Nummern zu.', pairs: [['①', 'Welt-KS'], ['②', 'Roboterbasis-KS'], ['③', 'Flansch-KS'], ['④', 'Werkzeug-KS'], ['⑥', 'Werkstückbasis-KS']] },
  { id: 'ks9', topic: 'ks', t: 'type', art: ['ks', { ask: 4 }], q: 'Wie heißt der markierte Punkt an der Werkzeugspitze?', ans: [['TCP', 'Tool Center Point']] },
  { id: 'ks10', topic: 'ks', t: 'match', q: 'Bild 1 benutzt Indizes an den Achsen (z. B. X<sub>WE</sub>). Wofür stehen sie?', pairs: [['WE', 'Welt'], ['RB', 'Roboterbasis'], ['Fl', 'Flansch'], ['WZ', 'Werkzeug'], ['B', 'Werkstückbasis']] },
  { id: 'ks11', topic: 'ks', t: 'tf', q: 'Das Werkzeug-KS ist raumfest, weil das Werkzeug fest am Flansch angeschraubt ist.', c: false, x: '<b>körperfest</b> – das Werkzeug bewegt sich mit dem Roboter, also auch sein KS.' },
  { id: 'ks12', topic: 'ks', t: 'multi', q: 'Welche KS sind <b>körperfest</b>?', items: [['Flansch-KS', true], ['Werkzeug-KS', true], ['Welt-KS', false], ['Roboterbasis-KS', false], ['Werkstückbasis-KS', false]] },
  { id: 'ks13', topic: 'ks', t: 'mc', q: 'Der Roboter schwenkt seinen Arm nach links. Welches KS wandert mit?', o: ['Flansch-KS', 'Welt-KS', 'Roboterbasis-KS', 'Werkstückbasis-KS'], c: 0 },
  { id: 'ks14', topic: 'ks', t: 'tf', q: 'Das Roboterbasis-KS ist raumfest.', c: true, x: 'Der Roboter ist an seiner Anschraubfläche befestigt – das KS bleibt am selben Ort.' },
  { id: 'ks15', topic: 'ks', t: 'flash', z: 1, q: 'Was heißt <b>kartesisch</b> – und was wäre ein <b>nichtkartesisches</b> KS?', a: '[[Kartesisch]]: drei gerade Achsen X, Y, Z, die [[senkrecht aufeinander]] stehen.<br>[[Nichtkartesisch]]: z. B. Zylinder- oder Kugelkoordinaten mit [[Winkeln]] (r, φ, z).', art: 'kart' },
  { id: 'ks16', topic: 'ks', t: 'flash', z: 1, q: 'Wie hilft die <b>Rechte-Hand-Regel</b> bei Koordinatensystemen?', a: 'Rechte Hand: [[Daumen = X]], [[Zeigefinger = Y]], [[Mittelfinger = Z]]. Kennt man zwei Achsen, findet man so die dritte.' },

  // ───────────── 2.4 Die KS im Detail ─────────────
  { id: 'kd1', topic: 'ks2', t: 'say', q: '<b>Welt-KS</b>: Was steht in der Mitschrift? (raumfest/körperfest, Ursprung, Z-Achse)', a: 'Welt-KS: [[raumfest]]. Der [[Ursprung]] wird an einem [[bestimmten Punkt]] der [[Arbeitszelle]] festgelegt. Die [[Z-Achse]] geht [[senkrecht nach oben]].' },
  { id: 'kd2', topic: 'ks2', t: 'say', q: '<b>Roboterbasiskoordinatensystem</b>: Was steht in der Mitschrift?', a: 'Roboterbasiskoordinatensystem: [[raumfest]]. Ursprung an der [[Anschraubfläche]] des Roboters [[in der Mitte]]. Z-Achse = [[senkrecht]]. Gegenüber dem Weltkoordinatensystem [[verschoben]] und [[um die Z-Achse gedreht]].' },
  { id: 'kd3', topic: 'ks2', t: 'say', q: '<b>Flanschkoordinatensystem</b>: Was steht in der Mitschrift?', a: 'Flanschkoordinatensystem: [[körperfest]]. Ursprung liegt in der [[Mitte des Flansches]], an dem der [[Effektor]] befestigt ist. Die X- und die Y-Achse liegen in der [[Flanschebene]] und sind durch das [[Bohrbild]] festgelegt. Die Z-Achse [[kommt aus dem Flansch heraus]].', art: 'flansch' },
  { id: 'kd4', topic: 'ks2', t: 'say', q: '<b>Werkzeugkoordinatensystem</b>: Was steht in der Mitschrift? (mit Beispiel Greifer)', a: 'Werkzeugkoordinatensystem: [[körperfest]]. Ursprung = [[TCP]]. Im Beispiel (X nach rechts, Z nach unten): Die [[Y-Achse]] kommt [[aus der Zeichenebene heraus]]. Z zeigt in [[Werkzeugstoßrichtung]].', art: 'wzks' },
  { id: 'kd5', topic: 'ks2', t: 'say', q: '<b>Werkstückbasis-KS</b> und <b>Werkstück-KS</b>: Was steht in der Mitschrift?', a: 'Werkstückbasiskoordinatensystem: [[raumfest]]. Ursprung = [[charakteristischer Punkt]] eines [[Tisches]] oder einer [[Spannplatte]].<br>Werkstückkoordinatensystem: [[raumfest]]. Ursprung = charakteristischer Punkt [[des Werkstücks]].' },
  { id: 'kd6', topic: 'ks2', t: 'type', q: 'Wo liegt der Ursprung des <b>Werkzeug-KS</b>?', ans: [['TCP', 'Tool Center Point', 'im TCP']] },
  { id: 'kd7', topic: 'ks2', t: 'type', q: 'Wodurch sind X- und Y-Achse des <b>Flansch-KS</b> festgelegt?', ans: [['Bohrbild', 'durch das Bohrbild', 'das Bohrbild']], art: ['flansch', { ask: 0 }] },
  { id: 'kd8', topic: 'ks2', t: 'type', art: ['wzks', { ask: 2 }], q: 'Die Z-Achse des Werkzeug-KS zeigt in …', ans: [['Werkzeugstoßrichtung', 'Stoßrichtung', 'Werkzeugstoßrichtung Z']] },
  { id: 'kd9', topic: 'ks2', t: 'type', q: 'Der Ursprung des <b>Roboterbasis-KS</b> liegt in der Mitte der …', ans: [['Anschraubfläche', 'Anschraubfläche des Roboters']] },
  { id: 'kd10', topic: 'ks2', t: 'match', q: 'Wo liegt der Ursprung?', pairs: [['Welt-KS', 'bestimmter Punkt der Arbeitszelle'], ['Roboterbasis-KS', 'Mitte der Anschraubfläche'], ['Flansch-KS', 'Mitte des Flansches'], ['Werkzeug-KS', 'TCP'], ['Werkstückbasis-KS', 'Punkt eines Tisches / einer Spannplatte']] },
  { id: 'kd11', topic: 'ks2', t: 'mc', q: 'Wie liegt das Roboterbasis-KS gegenüber dem Welt-KS?', o: ['verschoben und um die Z-Achse gedreht', 'genau deckungsgleich mit ihm', 'um 90° um die X-Achse gekippt und gespiegelt', 'verschoben, aber niemals gedreht'], c: 0 },
  { id: 'kd12', topic: 'ks2', t: 'mc', art: ['wzks', { ask: 3 }], q: 'Werkzeug-KS am Greifer: X zeigt nach rechts, Z nach unten. Wohin zeigt die <b>Y-Achse</b>?', o: ['aus der Zeichenebene heraus', 'in die Zeichenebene hinein', 'senkrecht nach oben', 'nach links'], c: 0, x: 'So steht es mit Ausrufezeichen in der Mitschrift. (Rechte-Hand-Regel: X × Y = Z)' },
  { id: 'kd13', topic: 'ks2', t: 'mc', q: 'Wo liegen X- und Y-Achse des <b>Flansch-KS</b>?', o: ['in der Flanschebene', 'in der Bodenebene der Arbeitszelle', 'senkrecht zur Flanschebene', 'in der Ebene des Werkstücktisches'], c: 0 },
  { id: 'kd14', topic: 'ks2', t: 'say', q: 'Was ist eine <b>Koordinatentransformation</b>? (Mitschrift)', a: 'Man [[kennt die Koordinaten]] eines Punktes in [[einem Koordinatensystem]] und möchte die Koordinaten [[dieses Punktes]] in einem [[anderen Koordinatensystem]] [[berechnen]].' },
  { id: 'kd15', topic: 'ks2', t: 'type', q: 'Die Koordinaten eines Punktes sind in einem KS bekannt und werden für ein anderes KS berechnet. Fachbegriff?', ans: [['Koordinatentransformation']] },
  { id: 'kd16', topic: 'ks2', t: 'tf', q: 'Die Z-Achse des <b>Flansch-KS</b> zeigt immer senkrecht nach oben.', c: false, x: 'Sie <b>kommt aus dem Flansch heraus</b> und bewegt sich mit (körperfest). Senkrecht nach oben zeigt die Z-Achse des <b>Welt-KS</b>.' },
  { id: 'kd17', topic: 'ks2', t: 'cat', q: 'Welche Aussage gehört zu welchem KS?', cats: ['Welt-KS', 'Flansch-KS', 'Werkzeug-KS'], items: [['Ursprung: bestimmter Punkt der Arbeitszelle', 0], ['Z-Achse senkrecht nach oben', 0], ['Achsen durch das Bohrbild festgelegt', 1], ['Z-Achse kommt aus dem Flansch heraus', 1], ['Ursprung = TCP', 2], ['Z-Achse = Werkzeugstoßrichtung', 2]] },
  { id: 'kd18', topic: 'ks2', t: 'type', q: 'Werkstückbasis-KS: Ursprung = charakteristischer Punkt eines Tisches oder einer …', ans: [['Spannplatte']] },

  // ───────────── 2.4 Koordinatentransformation rechnen (Tafel: 2. Beispiel) ─────────────
  { id: 'kt1', topic: 'trafo', t: 'num', dec: true, tol: 0.011, unit: '', art: 'ktrafo', q: 'Tafel, 2. Beispiel: Das RB-KS ist gegenüber dem Welt-KS um 5 (X) und 2,5 (Y) verschoben und um 20° um die Z-Achse gedreht.<br>Geg.: X<sub>RB,P</sub> = 2; Y<sub>RB,P</sub> = 2,5; Z<sub>RB,P</sub> = 5.<br>Berechne <b>X<sub>WE,P</sub></b>.', ans: 6.024, x: 'X<sub>WE,P</sub> = cos 20° · X<sub>RB,P</sub> − sin 20° · Y<sub>RB,P</sub> + 5<br>= 0,9397 · 2 − 0,3420 · 2,5 + 5 = 1,879 − 0,855 + 5 = <b>6,024</b>' },
  { id: 'kt2', topic: 'trafo', t: 'num', dec: true, tol: 0.011, unit: '', art: 'ktrafo', q: 'Tafel, 2. Beispiel: Das RB-KS ist gegenüber dem Welt-KS um 5 (X) und 2,5 (Y) verschoben und um 20° um die Z-Achse gedreht.<br>Geg.: X<sub>RB,P</sub> = 2; Y<sub>RB,P</sub> = 2,5; Z<sub>RB,P</sub> = 5.<br>Berechne <b>Y<sub>WE,P</sub></b>.', ans: 5.533, x: 'Y<sub>WE,P</sub> = sin 20° · X<sub>RB,P</sub> + cos 20° · Y<sub>RB,P</sub> + 2,5<br>= 0,3420 · 2 + 0,9397 · 2,5 + 2,5 = 0,684 + 2,349 + 2,5 = <b>5,533</b>' },
  { id: 'kt3', topic: 'trafo', t: 'num', dec: true, tol: 0.011, unit: '', q: 'Tafel, 2. Beispiel: Das RB-KS ist gegenüber dem Welt-KS um 5 (X) und 2,5 (Y) verschoben und um 20° um die Z-Achse gedreht.<br>Geg.: X<sub>RB,P</sub> = 2; Y<sub>RB,P</sub> = 2,5; Z<sub>RB,P</sub> = 5.<br>Wie groß ist <b>Z<sub>WE,P</sub></b>?', ans: 5, x: '<b>Kein Versatz in Z-Richtung</b>, und gedreht wird um die Z-Achse → Z<sub>WE,P</sub> = Z<sub>RB,P</sub> = <b>5</b>' },
  { id: 'kt4', topic: 'trafo', t: 'cloze', q: 'Tafel (Verschiebung 5 | 2,5, Drehung 20°): X<sub>WE,P</sub> = ___', o: ['cos 20° · X<sub>RB,P</sub> − sin 20° · Y<sub>RB,P</sub> + 5', 'cos 20° · X<sub>RB,P</sub> + sin 20° · Y<sub>RB,P</sub> + 5', 'sin 20° · X<sub>RB,P</sub> − cos 20° · Y<sub>RB,P</sub> + 5', 'cos 20° · X<sub>RB,P</sub> − sin 20° · Y<sub>RB,P</sub> + 2,5'], c: 0, x: 'X-Zeile: <b>cos … minus sin …</b>, dann + 5 (Versatz in X-Richtung).' },
  { id: 'kt5', topic: 'trafo', t: 'cloze', q: 'Tafel (Verschiebung 5 | 2,5, Drehung 20°): Y<sub>WE,P</sub> = ___', o: ['sin 20° · X<sub>RB,P</sub> + cos 20° · Y<sub>RB,P</sub> + 2,5', 'sin 20° · X<sub>RB,P</sub> − cos 20° · Y<sub>RB,P</sub> + 2,5', 'cos 20° · X<sub>RB,P</sub> + sin 20° · Y<sub>RB,P</sub> + 2,5', 'sin 20° · X<sub>RB,P</sub> + cos 20° · Y<sub>RB,P</sub> + 5'], c: 0, x: 'Y-Zeile: <b>sin … plus cos …</b>, dann + 2,5 (Versatz in Y-Richtung).' },
  { id: 'kt6', topic: 'trafo', t: 'mc', q: 'Warum gilt im Tafelbeispiel <b>Z<sub>WE,P</sub> = Z<sub>RB,P</sub></b>?', o: ['kein Versatz in Z-Richtung und die Drehung erfolgt um die Z-Achse', 'weil Z-Koordinaten bei einem Industrieroboter grundsätzlich immer null sind', 'weil das Roboterbasis-KS um die X-Achse und nicht um die Z-Achse gedreht ist', 'weil man die Z-Koordinate vorher immer mit cos 20° multiplizieren muss'], c: 0 },
  { id: 'kt7', topic: 'trafo', t: 'tf', q: 'Für die Koordinatentransformation muss der Taschenrechner auf <b>RAD</b> stehen.', c: false, x: 'Auf <b>DEG</b> (Grad) – der Winkel ist in Grad angegeben (20°). Test: sin 30 = 0,5. Im RAD-Modus wäre cos 20 = 0,408.' },
  { id: 'kt8', topic: 'trafo', t: 'match', q: 'Tafel, 2. Beispiel: Was bedeutet was?', pairs: [['X<sub>WE,P</sub>', 'X-Koordinate von P im Welt-KS'], ['X<sub>RB,P</sub>', 'X-Koordinate von P im Roboterbasis-KS'], ['+ 5 und + 2,5', 'Verschiebung des RB-Ursprungs'], ['20°', 'Drehung um die Z-Achse']] },
  { id: 'kt9', topic: 'trafo', t: 'num', dec: true, tol: 0.011, unit: '', art: ['ktrafo', { x: 3, y: 1 }], q: 'Wie an der Tafel (verschoben um 5 | 2,5, gedreht um 20°), aber P liegt bei X<sub>RB,P</sub> = 3; Y<sub>RB,P</sub> = 1.<br>Berechne <b>X<sub>WE,P</sub></b>.', ans: 7.477, x: 'X<sub>WE,P</sub> = 0,9397 · 3 − 0,3420 · 1 + 5 = 2,819 − 0,342 + 5 = <b>7,477</b>' },
  { id: 'kt10', topic: 'trafo', t: 'num', dec: true, tol: 0.011, unit: '', art: ['ktrafo', { x: 3, y: 1 }], q: 'Wie an der Tafel (verschoben um 5 | 2,5, gedreht um 20°), aber P liegt bei X<sub>RB,P</sub> = 3; Y<sub>RB,P</sub> = 1.<br>Berechne <b>Y<sub>WE,P</sub></b>.', ans: 4.466, x: 'Y<sub>WE,P</sub> = 0,3420 · 3 + 0,9397 · 1 + 2,5 = 1,026 + 0,940 + 2,5 = <b>4,466</b>' },
  { id: 'kt11', topic: 'trafo', t: 'num', dec: true, tol: 0.011, unit: '', art: ['ktrafo', { phi: 0, a: 4, b: 1.5, x: 2, y: 3 }], q: 'Das RB-KS ist um 4 (X) und 1,5 (Y) verschoben, aber <b>nicht gedreht</b> (0°). P: X<sub>RB,P</sub> = 2; Y<sub>RB,P</sub> = 3.<br>Berechne <b>X<sub>WE,P</sub></b>.', ans: 6, x: 'cos 0° = 1, sin 0° = 0 → X<sub>WE,P</sub> = 1 · 2 − 0 · 3 + 4 = <b>6</b> – ohne Drehung einfach verschieben.' },
  { id: 'kt12', topic: 'trafo', t: 'num', dec: true, tol: 0.0006, unit: '', q: 'Taschenrechner-Check (auf DEG!): <b>cos 20°</b> = ? (4 Nachkommastellen)', ans: 0.9397, x: 'cos 20° = <b>0,9397</b> · sin 20° = 0,3420. Kommt 0,4081 heraus, steht der TR auf RAD.' },
  { id: 'kt13', topic: 'trafo', t: 'tf', art: ['ktrafo', { step: 3 }], q: 'In der Formel für X<sub>WE,P</sub> steht ein <b>Minus</b>, weil die Y<sub>RB</sub>-Achse schräg nach links oben zeigt.', c: true, x: 'Wer entlang Y<sub>RB</sub> geht, kommt ein Stück nach <b>links</b>: − sin 20° · Y<sub>RB,P</sub>.' },
  { id: 'kt14', topic: 'trafo', t: 'multi', q: 'Was braucht man, um P vom Roboterbasis-KS ins Welt-KS umzurechnen?', items: [['Koordinaten von P im RB-KS', true], ['Verschiebung des RB-Ursprungs (Tafel: 5 und 2,5)', true], ['Drehwinkel um die Z-Achse (Tafel: 20°)', true], ['Drehzahl der Roboterachsen', false], ['Übersetzung des Getriebes', false]] },
  { id: 'kt15', topic: 'trafo', t: 'mc', art: 'ktrafo', q: 'Tafelbeispiel: Wo liegt der <b>Ursprung des Roboterbasis-KS</b> im Welt-KS?', o: ['bei X = 5 und Y = 2,5', 'bei X = 2 und Y = 2,5', 'bei X = 2,5 und Y = 5', 'im Ursprung des Welt-KS'], c: 0 },

  // ───────────── 2.5 Robotersteuerung: Aufbau ─────────────
  { id: 'st1', topic: 'steuer', t: 'type', art: ['steuer', { ask: 3 }], q: 'Wie heißt der markierte Block in der Mitte der Robotersteuerung?', ans: [['zentrale Informationsverarbeitung', 'Informationsverarbeitung']] },
  { id: 'st2', topic: 'steuer', t: 'type', q: 'Wofür steht <b>PHG</b>?', ans: [['Programmierhandgerät', 'Programmier-Handgerät']] },
  { id: 'st3', topic: 'steuer', t: 'multi', q: 'Was ist laut Blockschaltbild direkt mit der <b>zentralen Informationsverarbeitung</b> verbunden?', items: [['Programmierhandgerät (PHG)', true], ['PC', true], ['Bedienfeld', true], ['Achse 1 bis Achse 6', true], ['das Welt-KS', false], ['der Planetenträger', false]] },
  { id: 'st4', topic: 'steuer', t: 'type', q: 'Welche <b>zwei Regelkreise</b> sind im Blockschaltbild an den Achsen eingezeichnet?', ans: [['Lageregelkreis'], ['Geschwindigkeitsregelkreis']] },
  { id: 'st5', topic: 'steuer', t: 'match', q: 'Ein- und Ausgänge: Ordne die Beispiele aus der Mitschrift zu.', pairs: [['binärer Eingang', 'Tastschalter'], ['binärer Ausgang', 'Lampe'], ['analoger Eingang', 'Blechdicke'], ['analoger Ausgang', 'Schweißstrom']] },
  { id: 'st6', topic: 'steuer', t: 'cat', q: 'Binär oder analog?', cats: ['binär', 'analog'], items: [['Tastschalter', 0], ['Lampe', 0], ['Blechdicke', 1], ['Schweißstrom', 1]] },
  { id: 'st7', topic: 'steuer', t: 'cat', q: 'Eingang oder Ausgang der Steuerung?', cats: ['Eingang', 'Ausgang'], items: [['Tastschalter', 0], ['Blechdicke', 0], ['Lampe', 1], ['Schweißstrom', 1]] },
  { id: 'st8', topic: 'steuer', t: 'mc', q: 'Warum ist die <b>Blechdicke</b> ein analoger Eingang?', o: ['Sie kann viele Werte annehmen und wird gemessen', 'Sie hat nur die zwei Zustände an und aus', 'Die Steuerung gibt sie an das Schweißgerät aus', 'Sie wird vom Bediener am Programmierhandgerät eingetippt'], c: 0 },
  { id: 'st9', topic: 'steuer', t: 'type', q: 'Der <b>Schweißstrom</b> ist ein … (Signalart + Richtung)', ans: [['analoger Ausgang', 'analog Ausgang', 'Analogausgang']] },
  { id: 'st10', topic: 'steuer', t: 'say', q: 'Beschreibe den <b>Aufbau der Robotersteuerung</b> (Blockschaltbild): Was hängt alles an der zentralen Informationsverarbeitung?', a: 'In der Mitte: [[zentrale Informationsverarbeitung]]. Verbunden mit [[Programmierhandgerät|PHG]] (PHG), [[PC]] und [[Bedienfeld]] sowie mit [[Achse 1|Achse]] bis Achse 6 – an den Achsen [[Lageregelkreis]] und [[Geschwindigkeitsregelkreis]]. Unten: [[binärer Eingang|binär]] (z. B. Tastschalter), binärer Ausgang (Lampe), [[analoger Eingang|analog]] (Blechdicke), analoger Ausgang (Schweißstrom).', art: 'steuer' },
  { id: 'st11', topic: 'steuer', t: 'type', q: 'Ein <b>Tastschalter</b> ist ein … (Signalart + Richtung)', ans: [['binärer Eingang', 'binär Eingang', 'Binäreingang']] },
  { id: 'st12', topic: 'steuer', t: 'tf', q: 'Eine <b>Lampe</b> ist ein analoger Ausgang.', c: false, x: '<b>binärer Ausgang</b> – sie ist an oder aus.' },
  { id: 'st13', topic: 'steuer', t: 'type', art: ['steuer', { ask: 0 }], q: 'Wie heißt das markierte Gerät oben links (mit Abkürzung)?', ans: [['Programmierhandgerät', 'PHG', 'Programmierhandgerät PHG']] },
  { id: 'st14', topic: 'steuer', t: 'mc', q: 'Wie viele Achsen sind im Blockschaltbild mit der zentralen Informationsverarbeitung verbunden?', o: ['6 (Achse 1 bis Achse 6)', '3 (nur die Hauptachsen)', '4 (eine je Ein-/Ausgang)', '1 (alle Achsen gemeinsam)'], c: 0 },
  { id: 'st15', topic: 'steuer', t: 'flash', z: 1, q: 'Was macht der <b>Lageregelkreis</b>, was der <b>Geschwindigkeitsregelkreis</b>?', a: 'Der [[Lageregelkreis]] vergleicht Soll- und Ist-[[Position]] der Achse und regelt nach. Der [[Geschwindigkeitsregelkreis]] regelt die [[Drehzahl]] des Achsmotors.' },
  { id: 'st16', topic: 'steuer', t: 'flash', z: 1, q: 'Was ist der Unterschied zwischen einem <b>binären</b> und einem <b>analogen</b> Signal?', a: '[[Binär]]: nur [[zwei Zustände]] (0/1, an/aus) – z. B. Tastschalter, Lampe.<br>[[Analog]]: [[stufenloser Wert]] – z. B. Blechdicke in mm, Schweißstrom in A.' },

  // ───────────── Aufgaben der Steuerung & Bewegungsarten ─────────────
  { id: 'bw1', topic: 'bew', t: 'say', q: 'Nenne die <b>weiteren Aufgaben der zentralen Informationsverarbeitung</b> (5 Stichpunkte).', a: '• [[Programmverwaltung]]<br>• [[Koordinatentransformation]]<br>• [[Erzeugung von Bewegungen|Bewegungen]] (PTP- und CP-Betrieb)<br>• [[Werkzeugorientierung]]<br>• [[Bahnverschleifen|Überschleifen]]' },
  { id: 'bw2', topic: 'bew', t: 'multi', q: 'Weitere Aufgaben der zentralen Informationsverarbeitung (alle richtigen):', items: [['Programmverwaltung', true], ['Koordinatentransformation', true], ['Erzeugung von Bewegungen', true], ['Werkzeugorientierung', true], ['Bahnverschleifen', true], ['Erzeugung des Hydraulikdrucks', false], ['Austausch der Greiferfinger', false]] },
  { id: 'bw3', topic: 'bew', t: 'type', q: 'Wofür steht <b>PTP</b>?', ans: [['Point-to-Point', 'Point to Point', 'Punkt zu Punkt']] },
  { id: 'bw4', topic: 'bew', t: 'type', q: 'Wofür steht <b>CP</b> – und wie heißt das auf Deutsch?', ans: [['continuous path', 'continous path', 'continuous-path'], ['stetige Bahn']] },
  { id: 'bw5', topic: 'bew', t: 'say', q: 'Was passiert im <b>PTP-Betrieb</b>? (Mitschrift)', a: 'PTP-Betrieb ([[Point-to-Point|Point to Point]]): Der Roboter versucht, die [[Zielposition]] in [[möglichst kurzer Zeit]] zu erreichen.', art: ['ptpcp', { mark: 0 }] },
  { id: 'bw6', topic: 'bew', t: 'say', q: 'Was passiert im <b>CP-Betrieb</b>? (Mitschrift)', a: 'CP-Betrieb ([[continuous path|continous path]], [[stetige Bahn]]): Im CP-Betrieb werden mit Hilfe von [[Interpolationen|Interpolation]] [[Zwischenpunkte]] so [[berechnet]], dass sich [[bestimmte Bahnen]] ergeben.', art: ['ptpcp', { mark: 1 }] },
  { id: 'bw7', topic: 'bew', t: 'type', q: 'Nenne die <b>4 Interpolationsarten</b> aus der Mitschrift.', ans: [['Geradeninterpolation', 'Linearinterpolation', 'Gerade', 'linear'], ['Kreisinterpolation', 'Zirkularinterpolation', 'Kreis', 'zirkular'], ['Parabelinterpolation', 'Parabel'], ['Spline-Interpolation', 'Splineinterpolation', 'Spline']] },
  { id: 'bw8', topic: 'bew', t: 'match', q: 'Welche Namen gehören zusammen?', pairs: [['Geradeninterpolation', 'Linearinterpolation'], ['Kreisinterpolation', 'Zirkularinterpolation'], ['PTP', 'Point-to-Point'], ['CP', 'continuous path (stetige Bahn)'], ['Bahnverschleifen', 'Überschleifen']] },
  { id: 'bw9', topic: 'bew', t: 'say', q: 'Erkläre die <b>Linearinterpolation</b> (Text neben der Skizze).', a: 'Man [[zerteilt die Gerade]] und erhält viele [[Hilfspunkte]] zwischen [[Anfangs- und Endpunkt|Anfangspunkt]]. Der [[TCP]] fährt [[von Hilfspunkt zu Hilfspunkt]]. Man erhält in [[ausreichender Genauigkeit]] eine Geradenbewegung, weil die Hilfspunkte [[eng beieinander]] liegen. Zwischen den Hilfspunkten ist [[keine lineare Bewegung]].', art: 'linear' },
  { id: 'bw10', topic: 'bew', t: 'tf', q: 'Bei der Linearinterpolation fährt der TCP auch <b>zwischen</b> den Hilfspunkten exakt auf einer Geraden.', c: false, x: 'Mitschrift: <b>Zwischen den Hilfspunkten ist keine lineare Bewegung.</b> Weil die Hilfspunkte eng beieinander liegen, ist die Gerade trotzdem ausreichend genau.' },
  { id: 'bw11', topic: 'bew', t: 'mc', q: 'Warum ergibt sich bei der Linearinterpolation trotzdem eine ausreichend genaue Gerade?', o: ['weil die Hilfspunkte eng beieinander liegen', 'weil der Roboter dabei im PTP-Betrieb fährt', 'weil die Handachsen die Bahn ständig korrigieren', 'weil nur Anfangs- und Endpunkt angefahren werden'], c: 0 },
  { id: 'bw12', topic: 'bew', t: 'type', art: ['linear', { ask: 1 }], q: 'Wie heißen die markierten Punkte zwischen Anfangs- und Endpunkt?', ans: [['Hilfspunkte', 'Hilfspunkt', 'Zwischenpunkte']] },
  { id: 'bw13', topic: 'bew', t: 'mc', q: 'Der Roboter soll beim <b>Schweißen</b> exakt einer geraden Naht folgen. Welcher Betrieb?', o: ['CP-Betrieb mit Linearinterpolation', 'PTP-Betrieb (Point-to-Point)', 'Programmverwaltung', 'Koordinatentransformation'], c: 0, x: 'Eine bestimmte Bahn → Zwischenpunkte per Interpolation → <b>CP</b>.' },
  { id: 'bw14', topic: 'bew', t: 'mc', q: 'Ein Teil soll nur <b>schnell von A nach B</b> umgesetzt werden, die Bahn dazwischen ist egal. Welcher Betrieb?', o: ['PTP-Betrieb', 'CP-Betrieb', 'Kreisinterpolation', 'Spline-Interpolation'], c: 0 },
  { id: 'bw15', topic: 'bew', t: 'cat', q: 'PTP oder CP?', cats: ['PTP', 'CP'], items: [['Zielposition in möglichst kurzer Zeit', 0], ['Point-to-Point', 0], ['stetige Bahn', 1], ['Zwischenpunkte per Interpolation', 1], ['bestimmte Bahnen', 1], ['continuous path', 1]] },
  { id: 'bw16', topic: 'bew', t: 'match', art: ['interp', { q: true }], q: 'Interpolationsarten: Ordne die Nummern zu.', pairs: [['①', 'Geraden-/Linearinterpolation'], ['②', 'Kreis-/Zirkularinterpolation'], ['③', 'Parabelinterpolation'], ['④', 'Spline-Interpolation']] },
  { id: 'bw17', topic: 'bew', t: 'type', q: 'Welche Aufgabe der Steuerung verwaltet die gespeicherten Roboterprogramme?', ans: [['Programmverwaltung']] },
  { id: 'bw18', topic: 'bew', t: 'flash', z: 1, q: 'Was ist eine <b>Spline-Interpolation</b>?', a: 'Eine [[glatte, geschwungene Kurve]] wird durch [[mehrere Stützpunkte]] gelegt – ohne Knicke. Gut für weiche Bahnen, z. B. beim Kleben oder Lackieren.' },
  { id: 'bw19', topic: 'bew', t: 'tf', z: 1, q: 'Im PTP-Betrieb ist die Bahn zwischen Start und Ziel nicht genau festgelegt – Vorsicht vor Kollisionen.', c: true, x: 'Jede Achse fährt für sich zum Ziel – die Bahn des TCP ergibt sich nur „nebenbei“.' },

  // ───────────── Werkzeugorientierung & Bahnverschleifen ─────────────
  { id: 'bv1', topic: 'bahn', t: 'say', q: '<b>Werkzeugorientierung</b>: Was muss erfüllt sein und wer sorgt dafür? (Mitschrift)', a: 'Der [[TCP]] muss am [[richtigen Ort]] sein. Dafür sorgen die [[Hauptachsen]].<br>Der [[Effektor]] muss auch [[richtig orientiert]] sein. Dafür sorgen die [[Handachsen]].', art: 'achsen' },
  { id: 'bv2', topic: 'bahn', t: 'match', q: 'Wer sorgt wofür?', pairs: [['Hauptachsen', 'TCP am richtigen Ort'], ['Handachsen', 'Effektor richtig orientiert'], ['TCP', 'Ursprung des Werkzeug-KS']] },
  { id: 'bv3', topic: 'bahn', t: 'type', art: ['achsen', { ask: 1 }], q: 'Welche Achsen sorgen dafür, dass der <b>Effektor richtig orientiert</b> ist?', ans: [['Handachsen', 'Handachse']] },
  { id: 'bv4', topic: 'bahn', t: 'type', art: ['achsen', { ask: 0 }], q: 'Welche Achsen sorgen dafür, dass der <b>TCP am richtigen Ort</b> ist?', ans: [['Hauptachsen', 'Hauptachse']] },
  { id: 'bv5', topic: 'bahn', t: 'tf', q: 'Die <b>Handachsen</b> bringen den TCP an den richtigen Ort.', c: false, x: 'Ort des TCP = <b>Hauptachsen</b>; Orientierung des Effektors = <b>Handachsen</b>.' },
  { id: 'bv6', topic: 'bahn', t: 'type', q: 'Anderer Name für <b>Bahnverschleifen</b>:', ans: [['Überschleifen']] },
  { id: 'bv7', topic: 'bahn', t: 'say', q: 'Welche <b>Vorteile</b> hat das Bahnverschleifen? (Mitschrift)', a: 'Man [[spart Zeit]], weil der [[Weg kürzer]] ist. Die [[Bauteile]] werden [[geschont]], die Bewegung ist [[weicher]], weil [[weniger verzögert und beschleunigt|weniger verzögert]] werden muss.', art: 'schleif' },
  { id: 'bv8', topic: 'bahn', t: 'multi', q: 'Vorteile des Bahnverschleifens (alle richtigen):', items: [['man spart Zeit', true], ['der Weg ist kürzer', true], ['die Bauteile werden geschont', true], ['die Bewegung ist weicher', true], ['der Roboter fährt exakt durch P2', false], ['die Bahn wird länger, aber genauer', false]] },
  { id: 'bv9', topic: 'bahn', t: 'mc', art: 'schleif', q: 'Was zeigt die rosa Bahn in der Skizze?', o: ['Die Ecke bei P2 wird abgerundet (überschliffen)', 'Der Roboter fährt exakt P2 an und hält dort an', 'Eine Kreisinterpolation exakt durch alle drei Punkte', 'Eine PTP-Bewegung, deren Bahn unbekannt ist'], c: 0 },
  { id: 'bv10', topic: 'bahn', t: 'mc', q: 'Warum werden beim Überschleifen die <b>Bauteile geschont</b>?', o: ['weil weniger verzögert und beschleunigt werden muss', 'weil der Roboter insgesamt mit geringerer Geschwindigkeit fährt', 'weil die Handachsen dabei abgeschaltet werden', 'weil der Weg dabei länger wird'], c: 0 },
  { id: 'bv11', topic: 'bahn', t: 'type', q: 'Wie heißt das Teil am Roboter, das „richtig orientiert“ sein muss (z. B. Greifer, Schweißbrenner)?', ans: [['Effektor', 'Endeffektor']] },
  { id: 'bv12', topic: 'bahn', t: 'flash', z: 1, q: 'Welche Achsen eines 6-Achs-Knickarmroboters sind Haupt-, welche Handachsen?', a: '[[Hauptachsen]]: Achse [[1 bis 3]] → Position des TCP.<br>[[Handachsen]]: Achse [[4 bis 6]] → Orientierung des Effektors.' },

  // ───────────── Prüfungstraining & Transfer ─────────────
  { id: 'mx1', topic: 'mix', t: 'say', q: 'Prüfungsfrage: Erkläre, warum ein Industrieroboter Getriebe benötigt, und nenne <b>zwei geeignete Getriebearten</b>.', a: 'Der [[E-Motor]] dreht sehr schnell (z. B. [[3000]] 1/min ≙ 50 1/s), der [[Roboterarm]] nur langsam (z. B. [[0,5]] 1/s). Also ist ein [[Getriebe]] mit etwa [[i = 100 : 1|100]] (ins Langsame) nötig.<br>Geeignet: [[Planetengetriebe]] (mehrstufig) und [[Harmonic-Drive|Harmonic]]-Getriebe – große Übersetzungen auf kleinem Raum mit wenig Gewicht.' },
  { id: 'mx2', topic: 'mix', t: 'mc', q: '<b>Glasplatten</b> sollen gegriffen werden. Welcher Greifer passt laut Mitschrift?', o: ['Vakuum-Sauggreifer', 'Mehrfingergreifsystem', 'hydraulischer Zangengreifer', 'Greifer mit Hohlläufermotor'], c: 0 },
  { id: 'mx3', topic: 'mix', t: 'cat', q: 'Wer sorgt wofür?', cats: ['Hauptachsen', 'Handachsen', 'Steuerung'], items: [['TCP an den richtigen Ort', 0], ['Effektor richtig orientieren', 1], ['Programmverwaltung', 2], ['Koordinatentransformation', 2]] },
  { id: 'mx4', topic: 'mix', t: 'tf', q: 'Für ein Werkstück, das auf einem Tisch festgespannt ist, nimmt man laut Mitschrift ein <b>körperfestes</b> Werkstück-KS.', c: false, x: '<b>raumfest</b> – Werkstückbasis-KS und Werkstück-KS sind laut Mitschrift raumfest.' },
  { id: 'mx5', topic: 'mix', t: 'mc', q: 'Die Steuerung kennt einen Punkt im Werkstück-KS, braucht ihn aber im Roboterbasis-KS. Welche Aufgabe ist das?', o: ['Koordinatentransformation', 'Programmverwaltung', 'Bahnverschleifen (Überschleifen)', 'Werkzeugorientierung'], c: 0 },
  { id: 'mx6', topic: 'mix', t: 'num', ratio: true, q: 'Planetengetriebe mit zwei Stufen: i<sub>1</sub> = 4 : 1 und i<sub>2</sub> = 5 : 1.<br><b>Gesamtübersetzung i = ? : 1</b>', ans: 20, x: 'i = i<sub>1</sub> · i<sub>2</sub> = 4 · 5 = <b>20</b> → i = 20 : 1' },
  { id: 'mx7', topic: 'mix', t: 'num', ratio: true, q: 'Motor 1500 1/min, der Arm soll sich mit 0,25 1/s drehen.<br><b>Nötige Übersetzung i = ? : 1</b>', ans: 100, x: '1500 1/min = 1500 : 60 = 25 1/s → i = 25 : 0,25 = <b>100</b> → i = 100 : 1' },
  { id: 'mx8', topic: 'mix', t: 'mc', q: 'Welche Aussage ist <b>falsch</b>?', o: ['Das Flansch-KS ist raumfest.', 'Das Welt-KS ist raumfest.', 'Das Werkzeug-KS ist körperfest.', 'Das Roboterbasis-KS ist raumfest.'], c: 0, x: 'Das Flansch-KS ist <b>körperfest</b> – es bewegt sich mit dem Roboter.' },
  { id: 'mx9', topic: 'mix', t: 'say', q: 'Prüfungsfrage: Vergleiche <b>PTP- und CP-Betrieb</b>.', a: '[[PTP]] (Point-to-Point): Der Roboter versucht, die [[Zielposition]] in [[möglichst kurzer Zeit]] zu erreichen.<br>[[CP]] (continuous path, [[stetige Bahn]]): Mit Hilfe von [[Interpolation]] werden [[Zwischenpunkte]] so berechnet, dass sich [[bestimmte Bahnen]] ergeben (Gerade, Kreis, Parabel, Spline).' },
  { id: 'mx10', topic: 'mix', t: 'num', ratio: true, q: 'Harmonic-Drive: Hülse 160 Zähne, Ring 162 Zähne.<br><b>Übersetzung i = ? : 1</b>', ans: 80, x: 'Pro Umdrehung 162 − 160 = 2 Zähne zurück → 160 : 2 = <b>80</b> → i = 80 : 1' },
  { id: 'mx11', topic: 'mix', t: 'tf', q: 'Beim Harmonic-Drive dreht sich der Abtrieb in <b>dieselbe Richtung</b> wie die Antriebsscheibe.', c: false, x: 'Entgegengesetzt: 100× <b>mit</b> dem Uhrzeigersinn → Hülse 1× <b>gegen</b> den Uhrzeigersinn.' },
  { id: 'mx12', topic: 'mix', t: 'cat', q: 'Zu welchem Getriebe gehört das?', cats: ['Planetengetriebe', 'Harmonic-Drive'], items: [['Sonnenrad', 0], ['Hohlrad', 0], ['Planetenträger', 0], ['ovale Antriebsscheibe', 1], ['flexible Hülse', 1], ['für das Mondauto entwickelt', 1]] },
  { id: 'mx13', topic: 'mix', t: 'say', q: 'Prüfungsfrage: Erkläre <b>raumfeste</b> und <b>körperfeste</b> KS und nenne je zwei Beispiele.', a: '[[Raumfest]]: Das KS bleibt immer am [[selben Ort]] – z. B. [[Welt-KS|Welt]], [[Roboterbasis-KS|Roboterbasis]] (auch Werkstückbasis-, Werkstück-KS).<br>[[Körperfest]]: Das KS [[bewegt sich mit dem Roboter]] – z. B. [[Flansch-KS|Flansch]], [[Werkzeug-KS|Werkzeug]].' },
  { id: 'mx14', topic: 'mix', t: 'mc', q: 'Ein Roboter soll eine <b>Kreisbahn</b> abfahren, z. B. um ein Rohr zu schweißen. Welche Interpolation?', o: ['Kreis- bzw. Zirkularinterpolation', 'Geraden- bzw. Linearinterpolation', 'keine – PTP-Betrieb genügt', 'Koordinatentransformation'], c: 0 },
];

// Für die Blitzrunde: zufällig richtige oder vertauschte Aussagen
const FACTS = [
  { tpl: (a, b) => `Das <b>${a}</b> ist <b>${b}</b>.`, pairs: [['Welt-KS', 'raumfest'], ['Roboterbasis-KS', 'raumfest'], ['Flansch-KS', 'körperfest'], ['Werkzeug-KS', 'körperfest'], ['Werkstückbasis-KS', 'raumfest'], ['Werkstück-KS', 'raumfest']] },
  { tpl: (a, b) => `Ursprung des <b>${a}</b>: ${b}`, pairs: [['Werkzeug-KS', 'TCP'], ['Flansch-KS', 'Mitte des Flansches'], ['Roboterbasis-KS', 'Mitte der Anschraubfläche'], ['Welt-KS', 'bestimmter Punkt der Arbeitszelle'], ['Werkstückbasis-KS', 'Punkt eines Tisches oder einer Spannplatte']] },
  { tpl: (a, b) => `${a} → <b>${b}</b>`, pairs: [['Tastschalter', 'binärer Eingang'], ['Lampe', 'binärer Ausgang'], ['Blechdicke', 'analoger Eingang'], ['Schweißstrom', 'analoger Ausgang']] },
  { tpl: (a, b) => `<b>${a}</b> steht für ${b}.`, pairs: [['PTP', 'Point-to-Point'], ['CP', 'continuous path (stetige Bahn)'], ['TCP', 'Tool Center Point'], ['PHG', 'Programmierhandgerät']] },
  { tpl: (a, b) => `Die <b>${a}</b> sorgen dafür, dass ${b}.`, pairs: [['Hauptachsen', 'der TCP am richtigen Ort ist'], ['Handachsen', 'der Effektor richtig orientiert ist']] },
  { tpl: (a, b) => `<b>${a}</b> gehört zum ${b}.`, pairs: [['Sonnenrad', 'Planetengetriebe'], ['Hohlrad', 'Planetengetriebe'], ['Planetenträger', 'Planetengetriebe'], ['Die flexible Hülse', 'Harmonic-Drive-Getriebe'], ['Die ovale Antriebsscheibe', 'Harmonic-Drive-Getriebe']] },
  { tpl: (a, b) => `${a} ist für <b>${b}</b> gedacht.`, pairs: [['Der Vakuum-Sauggreifer', 'glatte Oberflächen'], ['Das Mehrfingergreifsystem', 'universelle und komplexe Aufgaben']] },
  { tpl: (a, b) => `Die Übersetzung <b>${a}</b> bedeutet: ${b}.`, pairs: [['i = 100 : 1', 'ins Langsame'], ['i = 1 : 1', 'keine Drehzahländerung'], ['i = 1 : 100', 'ins Schnelle']] },
  { tpl: (a, b) => `${a} heißt auch <b>${b}</b>.`, pairs: [['Geradeninterpolation', 'Linearinterpolation'], ['Kreisinterpolation', 'Zirkularinterpolation'], ['Bahnverschleifen', 'Überschleifen']] },
];

const TIPS = [
  'KS umrechnen wie an der Tafel: <b>X: cos … − sin …</b>, <b>Y: sin … + cos …</b>, dann die Verschiebung addieren. Und den Taschenrechner auf <b>DEG</b> stellen!',
  'Das Harmonic-Drive-Getriebe wurde für das <b>Mondauto</b> entwickelt – klein, leicht und trotzdem große Übersetzung.',
  'Merksatz Übersetzung: <b>i = n<sub>Antrieb</sub> / n<sub>Abtrieb</sub></b>. Steht die große Zahl vorne (100 : 1), geht es <b>ins Langsame</b>.',
  '3000 1/min klingt viel – sind aber „nur“ <b>50 Umdrehungen pro Sekunde</b>. Der Roboterarm macht 0,5 1/s → i = 100 : 1.',
  'Mehrstufig heißt <b>multiplizieren</b>: drei Stufen mit je 5 : 1 ergeben 5 · 5 · 5 = <b>125 : 1</b>.',
  'Harmonic-Drive in einem Satz: Die Hülse bleibt pro Umdrehung der Antriebsscheibe <b>2 Zähne zurück</b> (202 − 200).',
  '<b>raumfest</b> = bleibt immer am selben Ort · <b>körperfest</b> = bewegt sich mit dem Roboter. Körperfest sind <b>Flansch-KS</b> und <b>Werkzeug-KS</b>.',
  'Der Ursprung des Werkzeug-KS ist der <b>TCP</b> (Tool Center Point). Die Z-Achse zeigt in <b>Werkzeugstoßrichtung</b>.',
  'Bei der Linearinterpolation fährt der TCP von <b>Hilfspunkt zu Hilfspunkt</b> – dazwischen ist die Bewegung nicht linear.',
  '<b>Hauptachsen</b> bringen den TCP an den richtigen Ort, <b>Handachsen</b> sorgen für die richtige Orientierung des Effektors.',
  'Überschleifen spart Zeit und schont die Bauteile – weil <b>weniger verzögert und beschleunigt</b> werden muss.',
  'Beispiele für Ein-/Ausgänge: <b>Tastschalter</b> (binär rein), <b>Lampe</b> (binär raus), <b>Blechdicke</b> (analog rein), <b>Schweißstrom</b> (analog raus).',
  'Lerntipp deines Lehrers: Fachbegriffe <b>genau so</b> können, wie sie in der Mitschrift stehen – nutze den Modus <b>„✍️ Wortlaut“</b> und <b>„🙈 Abdecken“</b> im Spickzettel.',
];

// Begriffe-Memory: [Begriff, Bedeutung, Erklärung]
const ABK = [
  ['PTP', 'Point-to-Point', 'Zielposition in möglichst kurzer Zeit – die Bahn dazwischen ist nicht festgelegt.'],
  ['CP', 'stetige Bahn', 'continuous path: Zwischenpunkte werden per Interpolation berechnet → bestimmte Bahnen.'],
  ['TCP', 'Tool Center Point', 'Werkzeugmittelpunkt – Ursprung des Werkzeug-KS.'],
  ['PHG', 'Programmier­handgerät', 'Damit wird der Roboter programmiert – verbunden mit der zentralen Informationsverarbeitung.'],
  ['KS', 'Koordinaten­system', 'kartesisch oder nichtkartesisch · raumfest oder körperfest.'],
  ['i', 'Übersetzung', 'i = n Antrieb / n Abtrieb · 100 : 1 = ins Langsame.'],
  ['raumfest', 'bleibt immer am selben Ort', 'Welt-, Roboterbasis-, Werkstückbasis- und Werkstück-KS.'],
  ['körperfest', 'bewegt sich mit dem Roboter', 'Flansch-KS und Werkzeug-KS.'],
  ['Hauptachsen', 'TCP an den richtigen Ort', 'Werkzeugorientierung: Der TCP muss am richtigen Ort sein.'],
  ['Handachsen', 'Effektor richtig orientiert', 'Der Effektor muss auch richtig orientiert sein.'],
  ['Überschleifen', 'Bahnverschleifen', 'Spart Zeit (kürzerer Weg), schont die Bauteile, weichere Bewegung.'],
  ['Zirkular­interpolation', 'Kreis­interpolation', 'Eine der vier Interpolationsarten im CP-Betrieb.'],
  ['Linear­interpolation', 'Geraden­interpolation', 'Gerade wird in viele Hilfspunkte zerteilt.'],
  ['Hohlrad', 'Innen­verzahnung', 'Äußeres Rad des Planetengetriebes – in der Anwendung der Abtrieb.'],
  ['Sonnenrad', 'Antrieb in der Mitte', 'Mögliche Anwendung: Sonnenrad = Antrieb, Planetenträger fest, Hohlrad = Abtrieb.'],
  ['flexible Hülse', '200 Zähne, außen­verzahnt', 'Harmonic-Drive: bleibt pro Umdrehung 2 Zähne zurück, ist mit dem Abtrieb verbunden.'],
  ['innenverz. Ring', '202 Zähne, unbeweglich', 'Harmonic-Drive: der feste äußere Ring.'],
  ['Harmonic-Drive', 'Mondauto', 'Wurde für das Mondauto entwickelt – große Übersetzung auf kleinem Raum.'],
  ['Flansch-KS', 'Bohrbild', 'X- und Y-Achse liegen in der Flanschebene und sind durch das Bohrbild festgelegt.'],
  ['Werkzeug-KS', 'Werkzeug­stoßrichtung', 'Ursprung = TCP, Z-Achse zeigt in Werkzeugstoßrichtung.'],
  ['Blechdicke', 'analoger Eingang', 'Ein gemessener Wert, der viele Werte annehmen kann.'],
  ['Schweißstrom', 'analoger Ausgang', 'Die Steuerung gibt einen stufenlosen Wert aus.'],
  ['Tastschalter', 'binärer Eingang', 'Nur an oder aus.'],
  ['Lampe', 'binärer Ausgang', 'Die Steuerung schaltet sie an oder aus.'],
];

// Skizzen-Trainer: Reihenfolge der Teile = Nummern in der Zeichnung (art.js). Erste Schreibweise = Fachbegriff.
const SKIZZEN = [
  { id: 'uebers', t: 'Übersetzung', topic: 'grund', art: 'uebers', parts: [['ins Langsame', 'Langsame'], ['keine Drehzahländerung', 'keine Änderung der Drehzahl'], ['ins Schnelle', 'Schnelle']] },
  { id: 'planet', t: 'Planetengetriebe', topic: 'planet', art: 'planet', parts: [['Sonnenrad'], ['Planetenrad', 'Planetenräder'], ['Hohlrad mit Innenverzahnung', 'Hohlrad'], ['Planetenträger']] },
  { id: 'hd', t: 'Harmonic-Drive – Längsschnitt', topic: 'harmonic', art: 'hd', parts: [['Antriebswelle'], ['ovale Antriebsscheibe', 'Antriebsscheibe'], ['flexible Hülse (außenverzahnt, 200 Zähne)', 'flexible Hülse', 'Hülse'], ['innenverzahnter Ring (unbeweglich, 202 Zähne)', 'innenverzahnter Ring', 'Ring'], ['Zähne', 'Verzahnung'], ['Abtrieb', 'Abtriebswelle']] },
  { id: 'hdf', t: 'Harmonic-Drive – Wirkungsweise', topic: 'harmonic', art: 'hdf', parts: [['ovale Antriebsscheibe', 'Antriebsscheibe'], ['flexible Hülse', 'Hülse'], ['innenverzahnter Ring', 'Ring']] },
  { id: 'greifer', t: 'Greiferarten', topic: 'hydro', art: 'greifer', parts: [['Vakuum-Sauggreifer', 'Sauggreifer', 'Vakuumsauggreifer'], ['Mehrfingergreifsystem', 'Mehrfingergreifer']] },
  { id: 'rk', t: 'raumfest & körperfest', topic: 'ks', art: 'rk', parts: [['raumfest', 'raumfestes KS'], ['körperfest', 'körperfestes KS']] },
  { id: 'ks', t: 'KS in der Roboterarbeitszelle', topic: 'ks', art: 'ks', parts: [['Welt-KS', 'Weltkoordinatensystem'], ['Roboterbasis-KS', 'Roboterbasiskoordinatensystem'], ['Flansch-KS', 'Flanschkoordinatensystem'], ['Werkzeug-KS', 'Werkzeugkoordinatensystem'], ['TCP', 'Tool Center Point'], ['Werkstückbasis-KS', 'Werkstückbasiskoordinatensystem']] },
  { id: 'wzks', t: 'Werkzeug-KS am Greifer', topic: 'ks2', art: 'wzks', parts: [['TCP', 'Tool Center Point'], ['X-Achse', 'X'], ['Z-Achse = Werkzeugstoßrichtung', 'Werkzeugstoßrichtung', 'Z Werkzeugstoßrichtung', 'Z-Achse Werkzeugstoßrichtung'], ['Y-Achse (kommt aus der Zeichenebene heraus)', 'Y-Achse', 'Y']] },
  { id: 'steuer', t: 'Robotersteuerung – Blockschaltbild', topic: 'steuer', art: 'steuer', parts: [['Programmierhandgerät (PHG)', 'Programmierhandgerät', 'PHG'], ['PC', 'Computer'], ['Bedienfeld'], ['zentrale Informationsverarbeitung', 'Informationsverarbeitung'], ['Achse 1 … Achse 6', 'Achsen', 'Achse'], ['Lageregelkreis'], ['Geschwindigkeitsregelkreis'], ['binärer Eingang', 'Binäreingang'], ['binärer Ausgang', 'Binärausgang'], ['analoger Eingang', 'Analogeingang'], ['analoger Ausgang', 'Analogausgang']] },
  { id: 'linear', t: 'Linearinterpolation', topic: 'bew', art: 'linear', parts: [['Anfangspunkt'], ['Hilfspunkt', 'Hilfspunkte', 'Zwischenpunkt'], ['Endpunkt']] },
  { id: 'interp', t: 'Interpolationsarten', topic: 'bew', art: 'interp', parts: [['Geradeninterpolation / Linearinterpolation', 'Geradeninterpolation', 'Linearinterpolation'], ['Kreisinterpolation / Zirkularinterpolation', 'Kreisinterpolation', 'Zirkularinterpolation'], ['Parabelinterpolation', 'Parabel'], ['Spline-Interpolation', 'Splineinterpolation', 'Spline']] },
  { id: 'achsen', t: 'Haupt- & Handachsen', topic: 'bahn', art: 'achsen', parts: [['Hauptachsen', 'Hauptachse'], ['Handachsen', 'Handachse']] },
];

// ───────────── Der rote Faden: erst das große Ganze ─────────────
const FADEN = [
  {
    id: 'warum', e: '⚙️', t: 'Warum braucht der Roboter Getriebe?', sub: 'Schneller Motor, langsamer Arm – die Übersetzung',
    slides: () => [
      `${Art.svg('motor')}<p>Ein <b>E-Motor</b> im Roboter dreht mit etwa <b>3000 1/min</b> (≙ 50 1/s). Der <b>Roboterarm</b> soll sich aber nur mit etwa <b>0,5 1/s</b> drehen.</p><p>Also: <b>Getriebe erforderlich</b> – mit einer Übersetzung in der Größenordnung <b>i = 100 : 1</b>.</p>`,
      `<p class="formel">i = n<sub>Antrieb</sub> / n<sub>Abtrieb</sub></p>${Art.svg('uebers')}<p>Die Motoren sitzen möglichst in der <b>Mitte des Arbeitsraumes</b> und haben eine <b>geringe Trägheit</b> – z. B. <b>Hohlläufer-</b> oder <b>Scheibenläufermotor</b>.</p>`,
    ],
    qs: [
      { q: 'Was bedeutet i = 100 : 1?', o: ['Übersetzung ins Langsame', 'Übersetzung ins Schnelle', 'keine Drehzahländerung', 'der Abtrieb dreht 100-mal schneller'], c: 0 },
      { q: 'Welche Motoren nennt die Mitschrift als Beispiele für geringe Trägheit?', o: ['Hohlläufer- und Scheibenläufermotor', 'Hydraulikzylinder und Hydraulikmotor', 'Planeten- und Harmonic-Drive-Motor', 'Schritt- und Linearmotor'], c: 0 },
    ],
  },
  {
    id: 'getriebe', e: '🔩', t: 'Zwei Getriebe für große Übersetzungen', sub: 'Planetengetriebe und Harmonic-Drive',
    slides: () => [
      `${Art.svg('planet')}<p><b>Planetengetriebe</b>: Sonnenrad, Planetenräder, Hohlrad mit Innenverzahnung, Planetenträger. Mögliche Anwendung: Sonnenrad = Antrieb, Planetenträger fest, Hohlrad = Abtrieb.</p><p>100 : 1 schafft es <b>mehrstufig</b>: i = i<sub>1</sub> · i<sub>2</sub> · i<sub>3</sub> (z. B. 5 · 5 · 5 = 125).</p>`,
      `${Art.svg('hd')}<p><b>Harmonic-Drive</b> (für das <b>Mondauto</b> entwickelt): Die ovale Antriebsscheibe verformt die flexible Hülse (200 Zähne). Der Ring (202 Zähne) steht fest. Pro Umdrehung bleibt die Hülse <b>2 Zähne zurück</b> → 100× im Uhrzeigersinn = Hülse 1× gegen den Uhrzeigersinn.</p><p><b>Beide</b> Getriebe: große Übersetzungen auf kleinem Raum mit wenig Gewicht.</p>`,
    ],
    qs: [
      { q: 'Wie erreicht ein Planetengetriebe die Übersetzung 100 : 1?', o: ['Es wird mehrstufig ausgeführt', 'Das Hohlrad bekommt 100 Zähne', 'Der Planetenträger dreht sich mit', 'Man verwendet einen Scheibenläufermotor'], c: 0 },
      { q: 'Was macht die Hülse, wenn die Antriebsscheibe 100-mal im Uhrzeigersinn dreht?', o: ['1 Umdrehung gegen den Uhrzeigersinn', '1 Umdrehung im Uhrzeigersinn', '2 Umdrehungen gegen den Uhrzeigersinn', 'Sie steht still, nur der Ring dreht sich'], c: 0 },
    ],
  },
  {
    id: 'hydro', e: '💧', t: 'Hydraulik & Greifer', sub: 'Große Kräfte, Explosionsgefahr, Saug- und Mehrfingergreifer',
    slides: () => [
      `${Art.svg('hydro')}<p><b>Hydraulische Antriebe</b> erzeugen <b>große Kräfte und Drehmomente</b>, angetrieben durch <b>Hydraulikzylinder und -motoren</b> – und sind bei <b>Explosionsgefahr</b> geeignet.</p>`,
      `${Art.svg('greifer')}<p><b>Greiferantriebe</b>: pneumatisch, hydraulisch oder elektrisch. <b>Vakuum-Sauggreifer</b> für glatte Oberflächen, <b>Mehrfingergreifsystem</b> für universelle und komplexe Aufgaben.</p>`,
    ],
    qs: [
      { q: 'Wann sind hydraulische Antriebe laut Mitschrift besonders geeignet?', o: ['bei Explosionsgefahr', 'bei sehr kleinen Kräften', 'bei sehr hohen Drehzahlen', 'nur für Vakuum-Sauggreifer'], c: 0 },
      { q: 'Wofür ist ein Mehrfingergreifsystem gedacht?', o: ['für universelle, komplexe Aufgaben', 'nur für glatte Oberflächen wie Glas', 'nur für Arbeiten bei Explosionsgefahr', 'als Antrieb für die Hauptachsen'], c: 0 },
    ],
  },
  {
    id: 'ks', e: '🧭', t: 'Wo ist was? Koordinatensysteme', sub: 'raumfest, körperfest – und die fünf KS der Arbeitszelle',
    slides: () => [
      `${Art.svg('rk')}<p>Man verwendet <b>kartesische</b> und <b>nichtkartesische</b> KS. <b>Raumfest</b>: Das KS bleibt immer am selben Ort. <b>Körperfest</b>: Das KS bewegt sich mit dem Roboter.</p>`,
      `${Art.svg('ks')}<p><b>Welt-KS</b>, <b>Roboterbasis-KS</b>, <b>Werkstückbasis-</b> und <b>Werkstück-KS</b> sind raumfest. <b>Flansch-KS</b> und <b>Werkzeug-KS</b> (Ursprung = <b>TCP</b>) sind körperfest.</p><p>Die Steuerung rechnet Punkte von einem KS ins andere um: <b>Koordinatentransformation</b>.</p>`,
    ],
    qs: [
      { q: 'Welches KS ist körperfest?', o: ['Werkzeug-KS', 'Welt-KS', 'Roboterbasis-KS', 'Werkstückbasis-KS'], c: 0 },
      { q: 'Wo liegt der Ursprung des Werkzeug-KS?', o: ['im TCP', 'in der Mitte der Anschraubfläche', 'an einem Punkt der Arbeitszelle', 'in der Mitte des Flansches'], c: 0 },
    ],
  },
  {
    id: 'steuer', e: '🧠', t: 'Das Gehirn: die Robotersteuerung', sub: 'Blockschaltbild mit zentraler Informationsverarbeitung',
    slides: () => [
      `${Art.svg('steuer')}<p>In der Mitte steht die <b>zentrale Informationsverarbeitung</b>. Daran hängen <b>PHG</b> (Programmierhandgerät), <b>PC</b>, <b>Bedienfeld</b> und die <b>Achsen 1–6</b> mit <b>Lage-</b> und <b>Geschwindigkeitsregelkreis</b>.</p>`,
      `<table class="tbl"><tr><th></th><th>Eingang</th><th>Ausgang</th></tr><tr><td><b>binär</b></td><td>Tastschalter</td><td>Lampe</td></tr><tr><td><b>analog</b></td><td>Blechdicke</td><td>Schweißstrom</td></tr></table><p>Weitere Aufgaben: <b>Programmverwaltung</b>, <b>Koordinatentransformation</b>, <b>Erzeugung von Bewegungen</b>, <b>Werkzeugorientierung</b>, <b>Bahnverschleifen</b>.</p>`,
    ],
    qs: [
      { q: 'Der Schweißstrom ist für die Steuerung ein …', o: ['analoger Ausgang', 'binärer Ausgang', 'analoger Eingang', 'binärer Eingang'], c: 0 },
      { q: 'Wofür steht PHG?', o: ['Programmierhandgerät', 'Planetengetriebe-Hohlrad-Getriebe', 'Positions-Hilfs-Generator', 'Programm-Hauptgruppe'], c: 0 },
    ],
  },
  {
    id: 'bahn', e: '🛤️', t: 'Wie der Roboter sich bewegt', sub: 'PTP, CP, Interpolation, Orientierung, Überschleifen',
    slides: () => [
      `${Art.svg('ptpcp')}<p><b>PTP</b> (Point-to-Point): Zielposition in möglichst kurzer Zeit. <b>CP</b> (continuous path, stetige Bahn): Zwischenpunkte werden per <b>Interpolation</b> berechnet → bestimmte Bahnen.</p>${Art.svg('interp')}`,
      `${Art.svg('achsen')}<p><b>Hauptachsen</b> → TCP am richtigen Ort · <b>Handachsen</b> → Effektor richtig orientiert.</p>${Art.svg('schleif')}<p><b>Bahnverschleifen = Überschleifen</b>: spart Zeit, schont die Bauteile, weichere Bewegung.</p>`,
    ],
    qs: [
      { q: 'Welche vier Interpolationsarten stehen in der Mitschrift?', o: ['Gerade, Kreis, Parabel, Spline', 'Gerade, Kreis, Ellipse, Welle', 'PTP, CP, Kreis, Spline', 'linear, quadratisch, kubisch, PTP'], c: 0 },
      { q: 'Warum spart das Überschleifen Zeit?', o: ['weil der Weg kürzer ist', 'weil der Roboter P2 genau anfährt', 'weil die Handachsen abschalten', 'weil im PTP-Betrieb gefahren wird'], c: 0 },
    ],
  },
];

// ───────────── Spickzettel = deine Mitschrift, sauber abgetippt ─────────────
const ms = s => `<div class="ms">${s}</div>`;      // handschriftlicher Wortlaut
const ex = s => `<div class="ex">💡 ${s}</div>`;   // Erklärung / Ergänzung
const KA_TOPICS = ['ks', 'ks2', 'trafo'];   // Tafel: KA – Stoff Kap. 2.4
const TF_FORMEL = '<div class="formel kt-f">X<sub>WE,P</sub> = cos φ · X<sub>RB,P</sub> − sin φ · Y<sub>RB,P</sub> + Δx<br>Y<sub>WE,P</sub> = sin φ · X<sub>RB,P</sub> + cos φ · Y<sub>RB,P</sub> + Δy<br>Z<sub>WE,P</sub> = Z<sub>RB,P</sub></div><p class="muted" style="font-size:.82rem;margin:4px 2px 0">φ = Drehwinkel um die Z-Achse (Tafel: 20°) · Δx, Δy = Lage des RB-Ursprungs im Welt-KS (Tafel: 5 und 2,5)</p>';
// Schritt-für-Schritt-Erklärung zum Tafelbeispiel (Skizze: Art.svg('ktrafo', { step }))
const KT_STEPS = [
  { t: 'Ausgangslage', h: 'Zwei KS: das <b>Welt-KS</b> (Index WE) und das <span class="kt-c-rb">Roboterbasis-KS</span> (Index RB). Das RB-KS ist gegenüber dem Welt-KS <b>verschoben</b> und <b>um die Z-Achse gedreht</b> – wie in der Mitschrift.<br>Von P kennt man die RB-Koordinaten: X<sub>RB,P</sub> = 2, Y<sub>RB,P</sub> = 2,5. Gesucht: Wo liegt P im Welt-KS?' },
  { t: '① Verschiebung', h: 'Der <span class="kt-c-v">Ursprung des RB-KS</span> liegt im Welt-KS bei <b>X = 5</b> und <b>Y = 2,5</b>. Diese Werte kommen am Ende jeder Zeile dazu: <b>+ 5</b> bei X, <b>+ 2,5</b> bei Y.' },
  { t: '② 2 Einheiten entlang X<sub>RB</sub>', h: 'Vom RB-Ursprung gehst du <span class="kt-c-x">2 Einheiten entlang der X<sub>RB</sub>-Achse</span>. Die Achse ist um 20° gedreht, also zerfällt der Weg:<br>→ nach rechts: <b>cos 20° · 2 = 1,879</b><br>↑ nach oben: <b>sin 20° · 2 = 0,684</b>' },
  { t: '③ 2,5 Einheiten entlang Y<sub>RB</sub>', h: 'Dann <span class="kt-c-y">2,5 Einheiten parallel zur Y<sub>RB</sub>-Achse</span>. Die zeigt schräg nach <b>links</b> oben!<br>← nach links: <b>− sin 20° · 2,5 = −0,855</b> → daher das <b>Minus</b> in der X-Formel<br>↑ nach oben: <b>cos 20° · 2,5 = 2,349</b>' },
  { t: '④ Zusammenzählen', h: 'X<sub>WE,P</sub> = 1,879 − 0,855 + 5 = <b>6,024</b><br>Y<sub>WE,P</sub> = 0,684 + 2,349 + 2,5 = <b>5,533</b><br>Z<sub>WE,P</sub> = Z<sub>RB,P</sub> = <b>5</b> – kein Versatz in Z-Richtung, und die Drehung um Z ändert Z nicht.' },
];
const NOTES = [
  {
    id: 'grund', title: '2.3 Antriebe und Getriebe', art: 'motor', html: () => `
    ${ms(`<p>Die Elektromotoren werden, wenn es möglich ist, in der [[Mitte des Arbeitsraumes]] angebracht, damit die [[Drehbewegungen einfacher]] werden. Die [[Trägheit]] der verwendeten Motoren soll [[möglichst gering]] sein.</p><p>z. B. [[Hohlläufermotor]]<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[[Scheibenläufermotor]]</p>`)}
    <h3>Übersetzung</h3>
    ${ms(`<p class="formel">[[Übersetzung]]&nbsp; i = n<sub>Antrieb</sub> / n<sub>Abtrieb</sub></p><table class="tbl"><tr><td><b>i = 100 : 1</b></td><td>[[ins Langsame]]</td></tr><tr><td><b>i = 1 : 1</b></td><td>[[keine Drehzahländerung]]</td></tr><tr><td><b>i = 1 : 100</b></td><td>[[ins Schnelle]]</td></tr></table>`)}
    <figure>${Art.svg('uebers')}</figure>
    <h3>Beispiel</h3>
    ${ms(`<p>Drehzahl [[E-Motor]] im Rob.: [[3000 1/min]] ≙ 50 1/s<br>[[Roboterarm]]: [[0,5 1/s]]</p><p>Also: [[Getriebe erforderlich]] mit einer Übersetzung in der Größenordnung [[i = 100 : 1]]</p>`)}
    <figure>${Art.svg('motor')}</figure>
    ${ex('Rechnung: 3000 1/min : 60 = 50 1/s → i = 50 : 0,5 = <b>100</b>. Erst die Einheiten angleichen, dann teilen!')}`,
  },
  {
    id: 'planet', title: '2.3.1 Mechanische Getriebe – a) Planetengetriebe', art: 'planet', html: () => `
    <figure>${Art.svg('planet')}</figure>
    ${ms(`<p>Das [[Planetengetriebe]] kann auf [[verschiedene Weise]] genutzt werden.<br>Eine mögliche Anwendung: [[Sonnenrad = Antrieb]], [[Planetenträger ist fest]], [[Hohlrad = Abtrieb]]</p><p>Die Übersetzung 100 : 1 kann erreicht werden, wenn das Getriebe [[mehrstufig]] ausgeführt wird.</p>`)}
    ${ex('In der Mitschrift steht beim Hohlrad „Antrieb“ – gemeint ist der <b>Abtrieb</b> (ein Teil treibt an, eins steht fest, eins gibt ab). Im Zweifel beim Lehrer nachfragen.')}
    <h3>Mehrstufig</h3>
    <figure>${Art.svg('stufen', { total: 'insgesamt: i = i1 · i2 · i3 = 125 : 1' })}</figure>
    ${ms(`<p>[[insgesamt]]: [[i = i<sub>1</sub> · i<sub>2</sub> · i<sub>3</sub>]]<br>i = 5 · 5 · 5 = [[125 : 1]]</p><p>125 1/min → 25 1/min → 5 1/min → 1 1/min</p>`)}`,
  },
  {
    id: 'harmonic', title: '2.3.1 b) Harmonic-Drive-Getriebe', art: 'hdf', html: () => `
    ${ms(`<p>wurde für das [[Mondauto]] entwickelt</p><p>Skizze: [[Längsschnitt]]</p>`)}
    <figure>${Art.svg('hd')}</figure>
    ${ms(`<p><b>Funktion:</b> Die [[Hülse]] bleibt bei einer Umdrehung der [[Antriebsscheibe]] „[[2 Zähne zurück]]“.<br>Wenn man die Antriebsscheibe [[100 mal mit dem Uhrzeigersinn]] dreht, dann dreht sich die Hülse [[einmal gegen den Uhrzeigersinn]].</p><p>Beide Getriebe ermöglichen [[große Übersetzungen]] auf [[kleinem Raum]] mit [[wenig Gewicht]].</p>`)}
    <h3>Wirkungsweise (Bild 2)</h3>
    <figure>${Art.svg('hdf')}</figure>
    <div id="simslot"></div>
    ${ex('Übersetzung: i = z<sub>Hülse</sub> / (z<sub>Ring</sub> − z<sub>Hülse</sub>) = 200 / (202 − 200) = <b>100</b> → i = 100 : 1. Die Hülse dreht sich <b>entgegengesetzt</b> zur Antriebsscheibe.')}`,
  },
  {
    id: 'hydro', title: '2.3.2 Hydraulische Antriebe · 2.3.3 Greiferantriebe', art: 'greifer', html: () => `
    <h3>2.3.2 Hydraulische Antriebe</h3>
    ${ms(`<p>– erzeugen [[große Kräfte und Drehmomente]]<br>– Antrieb durch [[Hydraulikzylinder]] und [[-motoren]]<br>– Bei [[Explosionsgefahr]] geeignet</p>`)}
    <figure>${Art.svg('hydro')}</figure>
    <h3>2.3.3 Greiferantriebe</h3>
    ${ms(`<p>– [[pneumatische]], [[hydraulische]], [[elektrische]] Antriebe sind möglich<br>– [[Vakuum-Sauggreifer]] für [[glatte Oberflächen]]<br>– [[Mehrfingergreifsystem]] für [[universelle und komplexe Aufgaben]]</p>`)}
    <figure>${Art.svg('greifer')}</figure>`,
  },
  {
    id: 'ks', title: '2.4 Koordinatensysteme', art: 'rk', html: () => `
    ${ms(`<p>Man verwendet [[kartesische]] und [[nichtkartesische]] KS (Koordinatensysteme).</p><p><u>[[Raumfeste KS]]</u>: Das KS [[bleibt immer am selben Ort]]<br><u>[[Körperfeste KS]]</u>: Das KS [[bewegt sich mit dem Roboter]]</p>`)}
    <figure>${Art.svg('rk')}</figure>
    <h3>Bild 1: Koordinatensysteme in einer Roboterarbeitszelle</h3>
    <figure>${Art.svg('ks')}</figure>
    <table class="tbl"><tr><th>KS</th><th>Index</th><th></th></tr>
      <tr><td>[[Weltkoordinatensystem]]</td><td>X<sub>WE</sub></td><td>raumfest</td></tr>
      <tr><td>[[Roboterbasiskoordinatensystem]]</td><td>X<sub>RB</sub></td><td>raumfest</td></tr>
      <tr><td>[[Flanschkoordinatensystem]]</td><td>X<sub>Fl</sub></td><td>körperfest</td></tr>
      <tr><td>[[Werkzeugkoordinatensystem]] (am [[TCP]] = Tool Center Point)</td><td>X<sub>WZ</sub></td><td>körperfest</td></tr>
      <tr><td>[[Werkstückbasiskoordinatensystem]]</td><td>X<sub>B</sub></td><td>raumfest</td></tr></table>`,
  },
  {
    id: 'ks2', title: '2.4 Die Koordinatensysteme im Detail', art: 'ks', html: () => `
    ${ms(`<p><b><u>Welt-KS</u>: [[raumfest]]</b><br>Der [[Ursprung]] wird an einem [[bestimmten Punkt der Arbeitszelle]] festgelegt. Die [[Z-Achse]] geht [[senkrecht nach oben]].</p>`)}
    ${ms(`<p><b>▸ <u>Roboterbasiskoordinatensystem</u>: [[raumfest]]</b><br>Ursprung an der [[Anschraubfläche]] des Roboters [[in der Mitte]]. Z-Achse = [[senkrecht]].<br>Gegenüber dem Weltkoordinatensystem [[verschoben]] und [[um die Z-Achse gedreht]].</p>`)}
    ${ms(`<p><b>▸ <u>Flanschkoordinatensystem</u>: [[körperfest]]</b><br>Ursprung liegt in der [[Mitte des Flansches]], an dem der [[Effektor]] befestigt ist. Die X- und die Y-Achse liegen in der [[Flanschebene]] und sind durch das [[Bohrbild]] festgelegt. Die Z-Achse [[kommt aus dem Flansch heraus]].</p>`)}
    <figure>${Art.svg('flansch')}</figure>
    ${ms(`<p><b>▸ <u>Werkzeugkoordinatensystem</u>: [[körperfest]]</b><br>Ursprung = [[TCP]]<br>z. B.: (Skizze) Die [[Y-Achse]] kommt [[aus der Zeichenebene heraus]]!</p>`)}
    <figure>${Art.svg('wzks')}</figure>
    ${ex('Z-Achse des Werkzeug-KS = <b>Werkzeugstoßrichtung</b>. Kreis mit Punkt (⊙) heißt: Die Achse zeigt aus dem Blatt heraus, auf dich zu.')}
    ${ms(`<p><b>▸ <u>Werkstückbasiskoordinatensystem</u>: [[raumfest]]</b><br>Ursprung = [[charakteristischer Punkt]] eines [[Tisches]] oder einer [[Spannplatte]]</p>`)}
    ${ms(`<p><b>▸ <u>Werkstückkoordinatensystem</u>: [[raumfest]]</b><br>Ursprung = charakteristischer Punkt [[des Werkstücks]]</p>`)}
    <h3>Beispiele für Koordinatentransformation</h3>
    ${ms(`<p>Man [[kennt die Koordinaten]] eines Punktes in [[einem Koordinatensystem]] und möchte die Koordinaten dieses Punktes in einem [[anderen Koordinatensystem berechnen]].</p>`)}
    ${ex('Das Rechenbeispiel von der Tafel (2. Beispiel) mit Schritt-für-Schritt-Erklärung steht auf der nächsten Seite: <b>„Koordinatentransformation – Rechenbeispiel“</b>.')}`,
  },
  {
    id: 'ktrafo', title: '2.4 Koordinatentransformation – Rechenbeispiel (Tafel)', art: 'ktrafo', html: () => `
    <div class="ka-box">📢 <b>Tafel:</b> KA – Stoff Kap. 2.4 · Hilfsmittel: TR (Taschenrechner)</div>
    <h3>2. Beispiel</h3>
    <figure>${Art.svg('ktrafo')}</figure>
    ${ms(`<p>[[Kein Versatz in Z-Richtung]]!</p><p>Geg.: Punkt P; X<sub>RB,P</sub> = 2; Y<sub>RB,P</sub> = 2,5; Z<sub>RB,P</sub> = 5<br>Ges.: X<sub>WE,P</sub>; Y<sub>WE,P</sub>; Z<sub>WE,P</sub></p><p>Lösung: [[Z<sub>WE,P</sub> = Z<sub>RB,P</sub>]]<br>Z<sub>WE,P</sub> = <u><b>5</b></u></p><p>[[X<sub>WE,P</sub> = cos 20° · X<sub>RB,P</sub> − sin 20° · Y<sub>RB,P</sub> + 5]]<br>X<sub>WE,P</sub> = <u><b>6,024</b></u></p><p>[[Y<sub>WE,P</sub> = sin 20° · X<sub>RB,P</sub> + cos 20° · Y<sub>RB,P</sub> + 2,5]]<br>Y<sub>WE,P</sub> = <u><b>5,533</b></u></p>`)}
    <h3>Was bedeuten die Bezeichnungen?</h3>
    <table class="tbl"><tr><td><b>X<sub>WE,P</sub></b></td><td>X-Koordinate des Punktes P im <b>Welt</b>-KS</td></tr><tr><td><b>X<sub>RB,P</sub></b></td><td>X-Koordinate des Punktes P im <b>Roboterbasis</b>-KS</td></tr><tr><td><b>+ 5 · + 2,5</b></td><td>Verschiebung: Dort liegt der Ursprung des RB-KS im Welt-KS</td></tr><tr><td><b>20°</b></td><td>Drehung des RB-KS um die Z-Achse</td></tr><tr><td><b>⊙ Z</b></td><td>Die Z-Achsen kommen aus der Tafel heraus – beide sind parallel</td></tr></table>
    ${ex('Das passt zur Mitschrift: Das Roboterbasis-KS ist gegenüber dem Welt-KS <b>verschoben</b> und <b>um die Z-Achse gedreht</b>. Die Koordinatentransformation rechnet einen Punkt aus dem einen KS ins andere um.')}
    <h3>Schritt für Schritt erklärt</h3>
    <div id="ktslot"></div>
    <h3>Die Formeln allgemein</h3>
    ${TF_FORMEL}
    <ul class="rules"><li><b>Merkhilfe:</b> X-Zeile „cos … <b>minus</b> sin …“, Y-Zeile „sin … <b>plus</b> cos …“ – das Minus steht nur bei X.</li><li>Am Ende jeder Zeile die <b>Verschiebung</b> addieren: bei X den Versatz in X-Richtung, bei Y den in Y-Richtung.</li><li><b>Z</b> bleibt gleich, wenn es keinen Versatz in Z-Richtung gibt – eine Drehung um die Z-Achse ändert Z nicht.</li></ul>
    <h3>Mit dem Taschenrechner</h3>
    ${ex('TR auf <b>DEG</b> (Grad) stellen – nicht RAD! Test: sin 30 = 0,5. Im RAD-Modus kommt cos 20 = 0,408 heraus, und alles wird falsch.')}
    <table class="tbl"><tr><td>cos 20°</td><td><b>0,9397</b></td></tr><tr><td>sin 20°</td><td><b>0,3420</b></td></tr></table>
    <p class="formel kt-f">X<sub>WE,P</sub> = 0,9397 · 2 − 0,3420 · 2,5 + 5<br>= 1,879 − 0,855 + 5 = 6,024<br>Y<sub>WE,P</sub> = 0,3420 · 2 + 0,9397 · 2,5 + 2,5<br>= 0,684 + 2,349 + 2,5 = 5,533</p>
    ${ex('<b>Probe</b> (freiwillig): Der Abstand von P zum RB-Ursprung bleibt gleich.<br>√(2² + 2,5²) = 3,20 und √(1,024² + 3,033²) = 3,20 ✓')}
    <h3>Sonderfälle</h3>
    <ul class="rules"><li><b>φ = 0°</b> (nur verschoben): cos 0° = 1, sin 0° = 0 → X<sub>WE,P</sub> = X<sub>RB,P</sub> + Δx und Y<sub>WE,P</sub> = Y<sub>RB,P</sub> + Δy</li><li><b>φ = 90°</b>: cos 90° = 0, sin 90° = 1 → X<sub>WE,P</sub> = −Y<sub>RB,P</sub> + Δx und Y<sub>WE,P</sub> = X<sub>RB,P</sub> + Δy</li></ul>
    <button class="btn primary block" id="ktgo" style="margin-top:12px">📐 Jetzt selbst rechnen: KS umrechnen</button>`,
  },
  {
    id: 'steuer', title: '2.5 Robotersteuerung', art: 'steuer', html: () => `
    <figure class="wide">${Art.svg('steuer')}</figure>
    ${ms(`<p>[[Programmierhandgerät (PHG)]] · [[PC]] · [[Bedienfeld]] ↔ [[zentrale Informationsverarbeitung]] ↔ [[Achse 1]] … [[Achse 6]] ↔ [[Lageregelkreis]] / [[Geschwindigkeitsregelkreis]]</p>`)}
    <table class="tbl"><tr><th></th><th>Eingang</th><th>Ausgang</th></tr><tr><td><b>binär</b></td><td>z. B. [[Tastschalter]]</td><td>[[Lampe]]</td></tr><tr><td><b>analog</b></td><td>[[Blechdicke]]</td><td>[[Schweißstrom]]</td></tr></table>
    ${ex('<b>binär</b> = nur zwei Zustände (an/aus) · <b>analog</b> = stufenloser Messwert. <b>Eingang</b> = Signal kommt in die Steuerung · <b>Ausgang</b> = Steuerung gibt etwas aus.')}`,
  },
  {
    id: 'bew', title: 'Weitere Aufgaben der zentralen Informationsverarbeitung', art: 'ptpcp', html: () => `
    ${ms(`<p>• [[Programmverwaltung]]<br>• [[Koordinatentransformation]]<br>• [[Erzeugung von Bewegungen]]</p><p>&nbsp;&nbsp;– <b>[[PTP-Betrieb]]</b> ([[Point-to-Point]])<br>&nbsp;&nbsp;&nbsp;&nbsp;Der Roboter versucht, die [[Zielposition]] in [[möglichst kurzer Zeit]] zu erreichen.</p><p>&nbsp;&nbsp;– <b>[[CP-Betrieb]]</b> ([[continuous path]], [[stetige Bahn]])<br>&nbsp;&nbsp;&nbsp;&nbsp;Im CP-Betrieb werden mit Hilfe von [[Interpolationen]] [[Zwischenpunkte]] so berechnet, dass sich [[bestimmte Bahnen]] ergeben.</p>`)}
    <figure>${Art.svg('ptpcp')}</figure>
    ${ms(`<p>a) [[Geradeninterpolation]] / [[Linearinterpolation]]<br>b) [[Kreisinterpolation]], [[Zirkularinterpolation]]<br>c) [[Parabelinterpolation]]<br>d) [[Spline-Interpolation]]</p>`)}
    <figure>${Art.svg('interp')}</figure>
    <h3>a) Geradeninterpolation / Linearinterpolation</h3>
    <figure>${Art.svg('linear')}</figure>
    ${ms(`<p>Man [[zerteilt die Gerade]] und erhält viele [[Hilfspunkte]] zwischen [[Anfangs- und Endpunkt]]. Der [[TCP]] fährt [[von Hilfspunkt zu Hilfspunkt]]. Man erhält in [[ausreichender Genauigkeit]] eine Geradenbewegung, weil die Hilfspunkte [[eng beieinander liegen]]. Zwischen den Hilfspunkten ist [[keine lineare Bewegung]].</p>`)}`,
  },
  {
    id: 'bahn', title: 'Werkzeugorientierung & Bahnverschleifen', art: 'schleif', html: () => `
    <h3>• Werkzeugorientierung</h3>
    ${ms(`<p>– Der [[TCP]] muss am [[richtigen Ort]] sein. Dafür sorgen die [[Hauptachsen]].<br>Der [[Effektor]] muss auch [[richtig orientiert]] sein. Dafür sorgen die [[Handachsen]].</p>`)}
    <figure>${Art.svg('achsen')}</figure>
    <h3>• Bahnverschleifen = Überschleifen</h3>
    <figure>${Art.svg('schleif')}</figure>
    ${ms(`<p>[[Bahnverschleifen]] = [[Überschleifen]]</p><p>Man [[spart Zeit]], weil der [[Weg kürzer]] ist. Die [[Bauteile werden geschont]], die Bewegung ist [[weicher]], weil [[weniger verzögert und beschleunigt]] werden muss.</p>`)}`,
  },
  {
    id: 'begriffe', title: 'Fachbegriffe von A bis Z', art: 'abc', html: () => `
    <p class="lead">Alle Fachbegriffe aus Kap. 2.3–2.5 – so, wie sie in der Mitschrift stehen.</p>
    <dl class="gloss">${GLOSSAR.map(([k, v]) => `<dt>[[${k}]]</dt><dd>${v}</dd>`).join('')}</dl>`,
  },
  {
    id: 'fragen', title: 'Typische Prüfungsfragen', art: 'pruefung', html: () => `
    <p class="lead">Decke die Antwort ab (🙈 oben) und sag sie laut – oder schreib sie auf.</p>
    ${CARDS.filter(c => c.t === 'say' && !c.z).map(c => `<div class="pq"><div class="pq-q">${c.q}</div>${ms(`<p>${c.a}</p>`)}</div>`).join('')}`,
  },
];

const GLOSSAR = [
  ['Abtrieb', 'Ausgangsseite des Getriebes (n<sub>Abtrieb</sub>) – z. B. Roboterarm, Hohlrad, flexible Hülse.'],
  ['analoger Eingang / Ausgang', 'stufenloses Signal · Eingang z. B. Blechdicke · Ausgang z. B. Schweißstrom.'],
  ['Antrieb', 'Eingangsseite des Getriebes (n<sub>Antrieb</sub>) – z. B. E-Motor, Sonnenrad, ovale Antriebsscheibe.'],
  ['Bahnverschleifen = Überschleifen', 'Ecke wird abgerundet: spart Zeit, schont die Bauteile, weichere Bewegung.'],
  ['Bedienfeld', 'Bedienelement, verbunden mit der zentralen Informationsverarbeitung.'],
  ['binärer Eingang / Ausgang', 'nur zwei Zustände · Eingang z. B. Tastschalter · Ausgang z. B. Lampe.'],
  ['Bohrbild', 'Lochkreis des Flansches – legt X- und Y-Achse des Flansch-KS fest.'],
  ['CP-Betrieb', 'continuous path, stetige Bahn: Zwischenpunkte per Interpolation → bestimmte Bahnen.'],
  ['Effektor', 'Werkzeug/Greifer am Flansch – muss richtig orientiert sein (Handachsen).'],
  ['Flanschkoordinatensystem', 'körperfest · Ursprung Mitte des Flansches · Z kommt aus dem Flansch heraus.'],
  ['Geschwindigkeitsregelkreis', 'gehört im Blockschaltbild zu den Achsen (neben dem Lageregelkreis).'],
  ['Handachsen', 'sorgen dafür, dass der Effektor richtig orientiert ist.'],
  ['Harmonic-Drive-Getriebe', 'für das Mondauto entwickelt · ovale Antriebsscheibe, flexible Hülse (200), innenverzahnter Ring (202).'],
  ['Hauptachsen', 'sorgen dafür, dass der TCP am richtigen Ort ist.'],
  ['Hilfspunkte', 'Punkte auf der zerteilten Geraden bei der Linearinterpolation.'],
  ['Hohlläufermotor', 'Motor mit geringer Trägheit (Beispiel aus der Mitschrift).'],
  ['Hohlrad', 'Rad mit Innenverzahnung außen am Planetengetriebe.'],
  ['Hydraulische Antriebe', 'große Kräfte und Drehmomente · Hydraulikzylinder und -motoren · bei Explosionsgefahr geeignet.'],
  ['Interpolation', 'Berechnung von Zwischenpunkten: Gerade (linear), Kreis (zirkular), Parabel, Spline.'],
  ['kartesisch / nichtkartesisch', 'die zwei Arten von Koordinatensystemen.'],
  ['Koordinatentransformation', 'Koordinaten eines Punktes aus einem KS in ein anderes KS umrechnen.'],
  ['körperfest', 'Das KS bewegt sich mit dem Roboter (Flansch-KS, Werkzeug-KS).'],
  ['Lageregelkreis', 'gehört im Blockschaltbild zu den Achsen (neben dem Geschwindigkeitsregelkreis).'],
  ['Längsschnitt', 'Ansicht der Harmonic-Drive-Skizze in der Mitschrift.'],
  ['Mehrfingergreifsystem', 'für universelle und komplexe Aufgaben.'],
  ['mehrstufig', 'mehrere Getriebestufen hintereinander: i = i<sub>1</sub> · i<sub>2</sub> · i<sub>3</sub>.'],
  ['Planetengetriebe', 'Sonnenrad, Planetenräder, Hohlrad, Planetenträger · verschieden nutzbar.'],
  ['Planetenträger', 'trägt die Planetenräder – in der Anwendung der Mitschrift fest.'],
  ['Programmierhandgerät (PHG)', 'Gerät zum Programmieren, verbunden mit der zentralen Informationsverarbeitung.'],
  ['Programmverwaltung', 'weitere Aufgabe der zentralen Informationsverarbeitung.'],
  ['PTP-Betrieb', 'Point-to-Point: Zielposition in möglichst kurzer Zeit.'],
  ['raumfest', 'Das KS bleibt immer am selben Ort (Welt, Roboterbasis, Werkstückbasis, Werkstück).'],
  ['Roboterbasiskoordinatensystem', 'raumfest · Ursprung Mitte der Anschraubfläche · gegenüber Welt-KS verschoben und um Z gedreht.'],
  ['Scheibenläufermotor', 'Motor mit geringer Trägheit (Beispiel aus der Mitschrift).'],
  ['Sonnenrad', 'Zahnrad in der Mitte des Planetengetriebes – in der Anwendung der Antrieb.'],
  ['TCP', 'Tool Center Point – Ursprung des Werkzeug-KS.'],
  ['Übersetzung', 'i = n<sub>Antrieb</sub> / n<sub>Abtrieb</sub> · 100 : 1 ins Langsame · 1 : 100 ins Schnelle.'],
  ['Weltkoordinatensystem', 'raumfest · Ursprung an bestimmtem Punkt der Arbeitszelle · Z senkrecht nach oben.'],
  ['Werkstückbasiskoordinatensystem', 'raumfest · Ursprung charakteristischer Punkt eines Tisches oder einer Spannplatte.'],
  ['Werkstückkoordinatensystem', 'raumfest · Ursprung charakteristischer Punkt des Werkstücks.'],
  ['Werkzeugkoordinatensystem', 'körperfest · Ursprung = TCP · Z in Werkzeugstoßrichtung.'],
  ['Werkzeugorientierung', 'TCP am richtigen Ort (Hauptachsen) und Effektor richtig orientiert (Handachsen).'],
  ['zentrale Informationsverarbeitung', 'Herz der Robotersteuerung: Programmverwaltung, Koordinatentransformation, Bewegungen …'],
];

const TOPIC_NOTE = { grund: 'grund', planet: 'planet', harmonic: 'harmonic', hydro: 'hydro', ks: 'ks', ks2: 'ks2', trafo: 'ktrafo', steuer: 'steuer', bew: 'bew', bahn: 'bahn', mix: 'fragen' };
