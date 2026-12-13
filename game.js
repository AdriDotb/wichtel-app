/* Stefanie: Edition Verschlafen – ein Wichtel-Geschenkspiel (Version 3.4).
   Klassisches Script (kein Modul), läuft per file://. Kein Audio, kein Netz. */
'use strict';

/* =====================================================================
   DATEN: Texte und Werte
   ===================================================================== */

const TEXT = {
  start: {
    title: 'STEFANIE',
    subtitle: 'Edition Verschlafen',
    hint: 'iPhone ins Querformat drehen. Ton brauchst du keinen – das Spiel ist stumm, im Gegensatz zu dir.',
    tip: 'Tipp: Teilen → „Zum Home-Bildschirm“ für Vollbild.',
    button: 'SPIEL STARTEN',
    footer: 'Ein Wichtel-Geschenk. Schwierigkeitsgrad: Schwägerin.',
    footerAgain: 'Zweiter Durchgang? Adrian gewinnt trotzdem.',
    // nur wenn der vorige Durchgang die Bim per Toni verlassen hat (game.bimPrev === 'toni')
    footerBim: 'Zweiter Durchgang? In der Bim wartet noch ein Rätsel.',
    copyright: '© 2026 Wichtel-Soft · Version 3.4'
  },
  rotate: {
    title: 'Dreh dein iPhone!',
    text: 'Dieses Meisterwerk läuft nur im Querformat. Ja, auch bei dir, Stefanie.',
    small: '(Ausrichtungssperre im Kontrollzentrum ausschalten.)'
  },
  pickTitle: 'TEAM – Wen schickst du vor?',
  pickState: { fit: 'FIT', fought: 'WILL APPLAUS', watched: 'HAT ZUGESCHAUT' },
  go: 'Los, {P}!',
  heroGo: 'Na gut. Dann eben ich. Wie schwer kann das sein?',
  prompt: 'Was soll {P} tun?',
  subStrong: 'stark',
  subWeak: 'verwirrt den Gegner',
  subEffUp: 'sitzt gewaltig',
  subEffDown: 'bringt wenig',
  subTrick: 'Trick durchschaut',
  playerAttack: '{P} setzt {A} ein!',
  enemyAttack: '{G} setzt {A} ein!',
  miss: '{G} ist völlig aus dem Konzept. Daneben!',
  miss2: '{G} ist noch durcheinander. Nur Luft.',
  trotzig: 'Alma wird TROTZIG und setzt {A} ein!',
  trotzLabel: 'TROTZIG',
  polster: 'Die Windel federt ab. Toni merkt nur die Hälfte.',
  clamp: '{P} hält mit 1 HP durch. Aus purem Trotz.',
  piep: 'Piep. Piep. Piep. (Warnton bitte dazudenken.)',
  defeated: '{G} wurde besiegt!',
  banner: 'AUFGABE {n} GESCHAFFT',
  bagAgain: 'Immer noch dasselbe drin. Nachschauen kostet aber nix.',
  perplex: 'PERPLEX',
  green: 'GRÜN',
  openGift: 'GESCHENK ÖFFNEN',
  credits: 'ABSPANN',
  replay: 'NOCHMAL VERSCHLAFEN'
};

const TEAM = {
  alma: {
    key: 'alma', name: 'ALMA', short: 'Alma', type: 'Trotz', lv: 5, hp: 40,
    attacks: ['Rotzglocke', 'Schmollmund'], // [stark, schwach mit Bonus]
    card: ['ALMA · Typ Trotz · Lv. {L} · HP 40', 'Rotzglocke · Schmollmund', 'Klein, blond, gnadenlos.'],
    talent: 'trotz', talentLine: 'TROTZ: wird stärker, wenn’s wehtut.',
    go: {
      christof: ['ALMA', 'Papa stinkt. Ich mach das. Deal ist Deal.'],
      schaffner: ['ALMA', 'Der schreit ja lauter als ich. Das geht so nicht.'],
      sandler: ['ALMA', 'Mama, der riecht wie der Papa heute früh. Das kann ich.']
    },
    // Index = Anzahl bisheriger Aufstiege dieses Kindes
    levelUp: [
      'ALMA erreicht Lv. {L}! Ihr Trotz wächst. Gott steh uns bei.',
      'ALMA erreicht Lv. {L}! Sie verhandelt jetzt mit dem Erzähler.',
      'ALMA erreicht Lv. {L}! Hunger: weiterhin MAX.'
    ],
    stats: [['TROTZ', '+3'], ['LAUTSTÄRKE', '+2'], ['GEDULD', '−1'], ['SÜSSHEIT', 'MAX']]
  },
  toni: {
    key: 'toni', name: 'TONI', short: 'Toni', type: 'Windel', lv: 1, hp: 36,
    attacks: ['Furzkanone', 'Lachanfall'],
    card: ['TONI · Typ Windel · Lv. {L} · HP 36', 'Furzkanone · Lachanfall', 'Baby. Unterschätz ihn nicht.'],
    talent: 'polster', talentLine: 'WINDELPOLSTER: der erste Treffer federt ab.',
    go: {
      christof: [null, 'Toni krabbelt los. Die Windel knistert bedrohlich.'],
      schaffner: [null, 'Toni mustert den Schnauzer. Er hat einen Plan.'],
      sandler: [null, 'Toni schnuppert. Endlich ein würdiger Gegner.']
    },
    levelUp: [
      'TONI erreicht Lv. {L}! Er lernt nichts Neues. Er ist ein Baby.',
      'TONI erreicht Lv. {L}! Die Windel hält. Noch.',
      'TONI erreicht Lv. {L}! Er kann jetzt fast „Mama“. Fast.'
    ],
    stats: [['WINDEL', '+2'], ['LUNGE', '+3'], ['SCHLAF', '−2'], ['SÜSSHEIT', 'MAX']]
  }
};

/* Stefanie als Kämpferin: nur im Endkampf, kein Eintrag in TEAM, nie auf der Teamwahl */
const HERO = {
  key: 'stefanie', name: 'STEFANIE', short: 'Stefanie', lv: 12, hp: 60, status: 'MÜDE',
  attacks: ['Schwaches Argument', 'Verzweifelter Angriff'], back: 'stefanieBack'
};

const ENEMIES = {
  christof: {
    key: 'christof', n: 1, name: 'KATER-CHRISTOF', label: 'CHRISTOF', lv: 38, hp: 40, ep: 38,
    sprite: 'christof', bg: 'bedroom', ch: 'bedroom', status: 'VERKATERT',
    start: 'Ein wildes KATER-CHRISTOF blockiert den Autoschlüssel!',
    intro: 'Chrrr… nur noch fünf Minuten… chrrr…',
    attacks: [
      { name: 'Ultraschnarcher', dmg: 9, text: 'Das Bett bebt. In Wien schlägt ein Seismograf aus.',
        text2: 'Die Fenster klirren. Der Nachbar klopft zurück.' },
      { name: 'Todesfurz', dmg: 13, green: true, text: 'Die Tapete löst sich. {P} bereut, eine Nase zu haben.',
        text2: 'Sogar der Wecker beschlägt. {P} atmet durch den Mund.' }
    ],
    // je Attacke drei Varianten [A, B, C], reihum (keine Wiederholung in einem Kampf)
    hit: {
      Rotzglocke: ['Die Rotzglocke klebt an Christofs Wange. Volltreffer!',
        'Noch eine. Ins Ohr. Christof träumt ab jetzt schlecht.',
        'Dritte Glocke, aufs Kissen. Christof kuschelt sich hinein. Pfui.'],
      Schmollmund: ['Alma schmollt. Christofs schlechtes Gewissen erwacht vor ihm.',
        'Alma schmollt lauter. Geht das? Bei Alma geht das.',
        'Alma schmollt mit Unterlippe. Christof murmelt: „Entschuldigung.“'],
      Furzkanone: ['Volltreffer. Christof riecht es sogar im Schlaf!',
        'Zweite Salve. Christof dreht sich weg. Vergeblich.',
        'Dritte Salve. Christof wedelt im Schlaf. Es hilft ihm nichts.'],
      Lachanfall: ['Toni kichert ihm ins Ohr. Aus mit dem Tiefschlaf.',
        'Toni gluckst. Christof lächelt im Schlaf. Dann fällt’s ihm ein.',
        'Toni prustet los. Christof zuckt und murmelt: „Bin eh wach.“']
    },
    mult: { Furzkanone: 150 }, // Wirkungsfaktor in Prozent, fehlend = 100
    eff: { Furzkanone: 'Das sitzt gewaltig! Gleich und gleich riecht sich gern.' },
    gag: 'BEUTEL',
    bag: ['Im Beutel: 1 Schnuller, 3 Feuchttücher, Brösel. Nichts weckt Christof.', TEXT.bagAgain],
    win: {
      bg: 'bedroom', ch: 'bedroom', clock: '07:56',
      actors: [
        { id: 'christof', sprite: 'christof', x: 50, y: 8, h: 52, cls: 'rolled' },
        { id: 'wecker', sprite: 'wecker', x: 84.5, y: 28, h: 20 },
        { id: 'key', sprite: 'key', x: 46, y: 30, h: 18, cls: 'keyfree', nobreath: true },
        { id: 'stefanie', sprite: 'stefanie', x: 2, y: 0, h: 62 },
        { id: 'alma', sprite: 'alma', x: 21, y: 0, h: 40 },
        { id: 'toni', sprite: 'toni', x: 35, y: 0, h: 33 }
      ],
      steps: [
        ['STEFANIE', 'Schlaf weiter, Schatz. Und lüfte. Bitte.'],
        ['CHRISTOF', 'Bringst mir vom Wichteln was zum Essen mit…? Chrrrr…'],
        [null, 'Stefanie erhält: AUTOSCHLÜSSEL! Er ist warm. Frag nicht.', ['hide:key', 'loot:key', 'mood:stefanie:joy']]
      ]
    }
  },
  schaffner: {
    key: 'schaffner', n: 2, name: 'GRANTIGER SCHAFFNER', label: 'SCHAFFNER', lv: 52, hp: 45, ep: 52,
    sprite: 'schaffner', bg: 'train', ch: 'train', status: 'GRANTIG',
    start: 'Aufgabe 2: GRANTIGER SCHAFFNER möchte kämpfen! Mit Würde. Oder ohne.',
    intro: 'Kinder unter sechs fahren gratis. Aber NICHT mit diesem Blick!',
    attacks: [
      { name: 'Unnötiges Anschreien', dmg: 11, text: '„DAS IST EINE RUHEZONE!!!“ – {P} klingeln die Ohren.',
        text2: '„UND FÜSSE VOM SITZ!!!“ – {P} hat die Füße gar nicht oben.' },
      { name: 'Strafzettel des Todes', dmg: 15, text: '135 Euro wegen „zu frechem Schauen“. Das tut weh.',
        text2: 'Noch einer: 135 Euro wegen „Atmen in der Ruhezone“. Autsch.' }
    ],
    hit: {
      Rotzglocke: ['Rotz auf der frisch gebügelten Uniform. Er erstarrt.',
        'Zweiter Knopf. Die Uniform ist jetzt Privatsache.',
        'Dritter Treffer, aufs Kapperl. Er salutiert vor Schreck.'],
      Schmollmund: ['Alma schmollt. Sogar ein Schaffner hat irgendwo ein Herz.',
        'Alma schmollt weiter. Er schaut betreten auf sein Zangerl.',
        'Alma schmollt auf Anschlag. Er locht vor Rührung daneben.'],
      Furzkanone: ['Der Waggon füllt sich. Die Klimaanlage gibt offiziell auf.',
        'Noch eine Ladung. Nebenan greift wer zur Notbremse. Fast.',
        'Dritte Ladung. Die Fenster beschlagen. Er wedelt mit dem Fahrplan.'],
      Lachanfall: ['Toni lacht ihn aus. Seine Autorität bröckelt sichtbar.',
        'Toni lacht noch lauter. Der Schnauzer zittert.',
        'Toni kriegt Schluckauf vor Lachen. Dem Schaffner entgleist die Miene.']
    },
    mult: { Rotzglocke: 150, Lachanfall: 150 },
    eff: {
      Rotzglocke: 'Das sitzt gewaltig! Uniformen vertragen keinen Rotz.',
      Lachanfall: 'Das sitzt gewaltig! Autorität hält Gelächter nicht aus.'
    },
    gag: 'BEUTEL',
    bag: ['Im Beutel: 1 Handy mit 4 % Akku. Das Ticket lädt … lädt … lädt …',
      'Auch drin: AUTOSCHLÜSSEL. Immer noch warm. Hilft im Zug nicht.', TEXT.bagAgain],
    win: {
      bg: 'train', ch: 'train', clock: '10:41',
      actors: [
        { id: 'stefanie', sprite: 'stefanie', x: 8, y: 0, h: 62 },
        { id: 'alma', sprite: 'alma', x: 27, y: 0, h: 40 },
        { id: 'toni', sprite: 'toni', x: 41, y: 0, h: 33 },
        { id: 'schaffner', sprite: 'schaffner', x: 62, y: 0, h: 70 }
      ],
      steps: [
        ['SCHAFFNER', 'Na gut, fahrts weiter. Aber DAS da nehmen S’ mit. Aus Prinzip!'],
        [null, 'Stefanie erhält: STRAFZETTEL! 135 Euro. Fürs freche Schauen.', ['loot:ticket', 'mood:stefanie:hit']],
        [null, 'Durchsage: „Nächster Halt: Wien. Bitte … ach, steigts einfach aus.“']
      ]
    }
  },
  sandler: {
    key: 'sandler', n: 3, name: 'SANDLER', label: 'SANDLER', lv: 61, hp: 50, ep: 61,
    sprite: 'sandler', bg: 'street', ch: 'wien', status: 'ENTSPANNT',
    start: 'Aufgabe 3: SANDLER möchte im Weg stehen! Da hilft nur Rotz und Windel.',
    intro: 'I war Wiener Meister im Im-Weg-Stehen. Dreimal. Bitte sehr.',
    attacks: [
      { name: 'Achselschweiß des Jahrhunderts', dmg: 15, text: 'Jahrgang 1998, im Mantel gereift. {P} tränen die Augen.',
        text2: 'Er hebt den anderen Arm. Jahrgang 2003. {P} wird schwindlig.' },
      { name: 'Biorülpser', dmg: 18, green: true, text: '100 % biologisch, 0 % auszuhalten. {P} wird grün.',
        text2: 'Nachschlag mit Zwiebelnote. {P} wird noch ein bisserl grüner.' }
    ],
    hit: {
      Rotzglocke: ['Treffer. Der Sandler nickt anerkennend: „Respekt, Kleine.“',
        'Der Sandler wischt sich ab: „Na servas. Die hat an Zug.“',
        'Volltreffer am Mantel. „Den wasch i eh nie.“ Trotzdem: Aua.'],
      Schmollmund: ['Alma schmollt. Der Sandler schmilzt: „Na geh, Mauserl, net so schaun.“',
        'Alma schmollt nach. Er sucht in der Dose nach einem Zuckerl.',
        'Alma schmollt mit Kulleraugen. Er schnäuzt sich: „Is nur der Wind.“'],
      Furzkanone: ['Treffer. Der Sandler wankt: „Der hat Talent, der Bua!“',
        'Er hält die Haube fest: „Bua, des is a Gabe.“',
        'Der Sandler schnuppert fachmännisch: „Na bumm. Mit Abgang.“'],
      Lachanfall: ['Toni lacht ansteckend. Der Sandler vergisst die Deckung.',
        'Toni quietscht. Der Sandler lacht mit. Deckung: null.',
        'Toni gackert. Der Sandler haut sich aufs Knie. Das tut ihm weh.']
    },
    mult: { Furzkanone: 75, Schmollmund: 160 },
    eff: {
      Furzkanone: 'Bringt wenig. Er kennt Schlimmeres.',
      Schmollmund: 'Das sitzt gewaltig! Er schmilzt: „Na geh, Mauserl, net so schaun.“'
    },
    gag: 'BEUTEL',
    bag: ['Im Beutel: Taschentücher. Der Sandler winkt ab: „Hab i selber.“',
      'Auch drin: STRAFZETTEL, 135 €. Der Sandler pfeift anerkennend.', TEXT.bagAgain],
    win: {
      bg: 'street', ch: 'wien', clock: '10:57',
      actors: [
        { id: 'stefanie', sprite: 'stefanie', x: 6, y: 0, h: 62 },
        { id: 'alma', sprite: 'alma', x: 25, y: 0, h: 40 },
        { id: 'toni', sprite: 'toni', x: 38, y: 0, h: 33 },
        { id: 'taube', sprite: 'taube', x: 52, y: 3, h: 14 },
        { id: 'sandler', sprite: 'sandler', x: 64, y: 2, h: 68 }
      ],
      steps: [
        ['SANDLER', 'Respekt. Da, a Glücksjeton. Wirst ihn brauchen, Gnädigste.', 'bow:sandler'],
        [null, 'Stefanie erhält: GLÜCKSJETON! Riecht streng. Glück ist Glück.', ['loot:chip', 'mood:stefanie:joy', 'exit:sandler', 'hop:taube']]
      ]
    }
  },
  adrian: {
    key: 'adrian', n: 4, name: 'ENDGEGNER ADRIAN', label: 'ADRIAN', lv: 99, hp: 999, ep: 0,
    sprite: 'adrian', bg: 'living', ch: 'flat', status: 'HAT RECHT',
    scripted: true,
    start: 'ENDGEGNER ADRIAN möchte „nur kurz was anmerken“!',
    intro: 'Drei Punkte, je drei Unterpunkte. Und sei sanft: Ich hab Muskelkater.',
    attacks: [{ name: 'Dumme Fragen' }, { name: 'Unschlagbare Argumente' }],
    bounceDmg: [0, 0, 0, 1],
    // Abpralltext pro Runde und gewählter Stefanie-Attacke
    bounceBy: [
      { 'Schwaches Argument': '„Ich bin nicht zu spät, eure Uhr geht vor!“ Adrian zeigt aufs Handy.',
        'Verzweifelter Angriff': 'Stefanie wirft ein Couchkissen. Es prallt an Adrians Bizeps ab.' },
      { 'Schwaches Argument': '„Ich hatte heute schon DREI Kämpfe!“ – „Und wer hat gekämpft?“ Stille.',
        'Verzweifelter Angriff': 'Stefanie kitzelt Adrian. Kitzlig? Hat er wegtrainiert.' },
      { 'Schwaches Argument': 'Nein. Nur sein Muskelkater. „Au.“ Dann holt er Luft – für ein Diagramm.',
        'Verzweifelter Angriff': 'Nein. Nur sein Muskelkater. „Au.“ Ihr Schubser: null Millimeter.' },
      { 'Schwaches Argument': '„Christof hat Kater, du hast Muskelkater. Männer!“ 1 HP weg. Das saß.',
        'Verzweifelter Angriff': 'Stefanie piekst in seinen Oberarm. „AU! Muskelkater!“ 1 HP weg.' }
    ],
    // f = Stefanies HP danach in Prozent von M; sub = Unterzeilen der beiden Buttons;
    // after (optional) = Zusatzseiten direkt nach der Angriffsseite: [{ label, say }] (label = Sprecher-Etikett)
    script: [
      { atk: 0, f: 66, sub: ['schwach', 'verzweifelt'],
        text: '„Warum fährst du nicht einfach früher los?“ Das saß.' },
      { atk: 1, f: 33, sub: ['immer noch schwach', 'verzweifelter'], status: 'GENERVT',
        text: 'Er spannt an. Links: Logik. Rechts: Fakten. In der Mitte: ein Geni–',
        after: [{ label: 'Christina', say: 'Halts zamm, Adrian. Zwölf Minuten zu spät. Nicht zwölf Jahre.' }] },
      { atk: 0, f: 10, sub: ['hauchdünn', 'sehr verzweifelt'], status: 'SPRACHLOS', prompt: '(Es ist egal.)',
        preAnim: 'hope', pre: ['Adrian zögert. Stille. Hat Mama etwa einen Punkt?!'],
        text: '„Und wie fühlst du dich dabei?“ Er wartet die Antwort nicht ab.' },
      { atk: 1, f: 0, sub: ['egal', 'auch egal'], prompt: '(Wirklich egal.)',
        preAnim: 'chip', pre: ['Stefanie zückt den GLÜCKSJETON! Adrian: „Heb den auf. Für später.“'],
        text: '„Und außerdem hab ich recht.“ Bizeps links. Bizeps rechts. QED.' }
    ],
    gag: 'FLUCHT',
    bag: ['„Weglaufen ist auch kein Argument.“ Die Flucht ist gescheitert.', 'Christina aus der Küche: „Hab ich probiert. Er kommt mit. Und redet.“',
      'Im Rucksack klimpert der GLÜCKSJETON. Noch nicht. Noch nicht.']
  }
};

/* Sitzplätze auf der Couch (Szene 4 ab Schritt 8, Niederlage-Szene) */
const COUCH = { alma: { x: 30, y: 16, h: 30 }, toni: { x: 40, y: 16, h: 26 } };

/* Bim-Rätsel „IN ORDNUNG – Die Wortkontrolle“ (v3.4). Die Regel steht nur in inOrder() und wird nie vorab gesagt:
   Ein Wort ist in Ordnung, wenn seine Buchstaben im ABC nie zurückspringen. Alle Rätselwörter nur A–Z. */
const BIM = {
  // Tafel: 18 Fahrscheine, 6 × 3, zeilenweise; die ersten beiden sind vorab gezwickt
  board: ['VOGEL', 'DEPP', 'BIM', 'ZUG', 'KLO', 'TOR', 'MOPS', 'TAUBE', 'CHIPS', 'BROT', 'ORT', 'ALMA', 'ALM', 'LOK', 'DINO', 'ACHT', 'ELF', 'OBST'],
  pre: ['VOGEL', 'DEPP'],
  // Spruch je Schein; das Urteil davor setzt bimVerdict() zusammen
  say: {
    VOGEL: 'Bleibt so. Auch wenn’s lieb gemeint war.',
    DEPP: 'Sag’s ruhig. Ich besteh sogar darauf.',
    BIM: 'Tadellos. Darum fahr ich seit 1987 im Kreis.',
    ZUG: 'Fährt komplett verkehrt herum. Frag den Schaffner.',
    KLO: 'Ja, wirklich. Schau nicht so, holde Magd.',
    TOR: 'Da hat sich einer ganz nach vorn gedrängelt.',
    MOPS: 'So ein braver Mops. Er ist nur leider fort.',
    TAUBE: 'Fährt schwarz und schaut auch noch weg.',
    CHIPS: 'Nein, Kleine, ich hab keine. Ich prüfe nur.',
    BROT: 'So knapp! In der Mitte raufen zwei.',
    ORT: 'Ein Ort, an dem alles seinen Platz hat.',
    ALMA: 'Tadellose Alm. Dann kommt hinten noch wer.',
    ALM: 'Kühe, Ruhe, alles steht, wo es hingehört.',
    LOK: 'Ein Klo, in dem wer umgeräumt hat.',
    DINO: 'Ausgestorben, aber in Ordnung. Das geht beides.',
    ACHT: 'Um acht war die Welt überhaupt noch in Ordnung.',
    ELF: 'Elf Freunde? Der Letzte tanzt aus der Reihe.',
    OBST: 'Finden Kinder auch. Schuld ist der ganz vorn.'
  },
  // Prüfung: zwei Sätze im Wechsel (4 bzw. 5 richtige – auch die Anzahl verrät nichts)
  exam: [
    ['FILM', 'BLEI', 'BEGINN', 'ABEND', 'AKKU', 'FROST', 'BOSS', 'OPA'],
    ['GIPS', 'BIER', 'AMOR', 'KNOPF', 'BEEHRT', 'BART', 'CHOR', 'DORT']
  ],
  // Meisterstück: Startreihenfolge der acht Sitze; geordnet ergibt sie BEKLOPPT
  master: 'PTLBOPEK',
  // Schlussfrage: seine drei Sprüche vom Anfang – nur der dritte ist nicht in Ordnung
  cards: [
    'Fix! Dein Mops ist fort! Er hopst im Klo! Los, Mops, hops!',
    'Ach! Der Abt ist beim Most, der Adel ehrt Chips. Er ist hin!',
    'Holde Magd, bereit für ein Rätsel?'
  ],
  hint: ['KLO', 'LOK'], // Tipp zwei zwickt dieses Paar
  text: {
    who: '???',
    title: { tafel: 'WORTKONTROLLE', pruef: 'PRÜFUNG', meister: 'MEISTERSTÜCK', frage: 'LETZTE FRAGE' },
    count: 'gezwickt {n}/{m}',
    ok: '✓ IN ORDNUNG', no: '✗ NICHT', stamp: 'IN ORDNUNG ✓',
    verdict: ['{W}: in Ordnung. {S}', '{W}: nicht in Ordnung. {S}'],
    btn: { exam: 'PRÜFUNG', tip: 'TIPP', submit: 'ABGEBEN', back: 'ZURÜCK' },
    intro: [
      'WORTKONTROLLE! Tipp ein Wort an. Ich sage dir, ob es in Ordnung ist.',
      'Zwei Scheine sind schon gezwickt. Kennst du meine Regel? Dann: PRÜFUNG.'
    ],
    early: 'Prüfung? Du hast ja kaum geschaut. Zwick erst fünf selber, holde Magd.',
    all: 'Alle Scheine gezwickt. Mehr hab ich nicht. Jetzt du: PRÜFUNG oder TIPP.',
    exam: 'Acht Fahrscheine. Tipp alle an, die in Ordnung sind. Dann ABGEBEN.',
    fail: ['Fast, holde Magd. Fast ist die Vorstadt von Daneben.', 'Mindestens ein Schein sitzt falsch. Welcher? Sag ich nicht.'],
    // einmalig nach dem ersten Fehlversuch: [Erzähler, ???]
    gag: ['Der Erzähler hätte das längst gelöst. Trotz Muskelkater. Schwerem.', 'MUSKELKATER? Nicht in Ordnung. Sein Gejammer auch nicht. Weiter!'],
    pass: 'Alle acht richtig. Ei, ei, ei. Die holde Magd hat Augen im Kopf.',
    master: {
      intro: 'Meisterstück! Acht Fahrgäste, ein Saustall. Bring sie in Ordnung.',
      how: 'Zwei antippen, und sie tauschen die Plätze.',
      tip: 'Tipp: Wer im ABC früher dran ist, sitzt weiter vorn.',
      auto: 'Lass gut sein. Ich setz sie selber um. Schau zu.',
      done: 'B-E-K-L-O-P-P-T. Bekloppt! Tadellos in Ordnung. Genau wie ich.'
    },
    ask: 'Letzte Frage. Drei Sprüche von mir. Einer war nicht in Ordnung. Welcher?',
    // Antwort je Karte; die dritte ist die richtige
    answer: [
      'Der Mops-Spruch? F-I-X. D-E-I-N. M-O-P-S. Schau hin: alles in Ordnung.',
      'Der Abt-Spruch? A-B-T. M-O-S-T. Sogar C-H-I-P-S. Alles in Ordnung.',
      'H-O-L-D-E purzelt sofort. Richtig! Nur meine Frage war Unordnung.'
    ],
    askTip: 'Tipp: Zwei Sprüche klangen wirr, einer vernünftig. Buchstabier nach.',
    // Hinweisleiter der Tafel, Stufen 1–3: [Sprecher, Text]; Stufe 4 ist die Rückfrage reveal
    tips: [
      ['???', 'Tipp eins: Was ein Wort bedeutet, ist mir herzlich egal.'],
      ['???', 'Tipp zwei: KLO und LOK. Dieselben drei Fahrgäste. Wer sitzt wo?'],
      [null, 'Alma summt das ABC-Lied. Der Herr wippt mit. Bei jedem Buchstaben.']
    ],
    reveal: ['Der Herr seufzt mitfühlend. Soll er es auflösen?', 'JA, BITTE', 'NEIN, ICH SCHAFF DAS'],
    solve: ['Na gut. In Ordnung ist ein Wort, das dem ABC folgt. Von vorn bis hinten.', 'B, dann I, dann M: Bim. Aber Z vor U vor G? Zug? Niemals.'],
    quit: ['Rätsel abbrechen und Toni fragen?', 'JA, TONI!', 'NEIN, WEITER']
  }
};

const SCENES = {
  intro: {
    bg: 'bedroom', ch: 'bedroom', clock: null,
    actors: [
      { id: 'stefanie', sprite: 'stefanieSleep', x: 26, y: 8, h: 52, nobreath: true },
      { id: 'christof', sprite: 'christof', x: 50, y: 8, h: 52 },
      { id: 'wecker', sprite: 'wecker', x: 84.5, y: 28, h: 20 },
      { id: 'key', sprite: 'key', x: 63, y: 4, h: 18, hidden: true },
      { id: 'alma', sprite: 'alma', x: 21, y: 0, h: 40, hidden: true },
      { id: 'toni', sprite: 'toni', x: 35, y: 0, h: 33, hidden: true }
    ],
    steps: [
      ['WECKER', 'RRRRRIIIING!!!', 'ring'],
      ['?', 'Der Wecker läutet. Stefanie schläft. Was tut sie?', ['AUFSTEHEN', 'SCHLUMMERN'], [
        [[null, 'Ihr Körper überstimmt sie 1:0. „Nur noch fünf Minu…“']],
        [['STEFANIE', 'Nur noch fünf Minu…']]
      ]],
      [null, 'Das sagt sie seit 06:30 Uhr. Es ist 07:41 Uhr.', 'clock:07:41'],
      ['STEFANIE', 'WIE SPÄT?! Um 08:05 fährt der Zug nach Wien – Wichteln bei Adrian!', ['stopRing', 'wake', 'emote:stefanie:!', 'mood:stefanie:hit']],
      [null, 'Neben ihr schnarcht ein wildes, verkatertes CHRISTOF.', ['mood:stefanie:idle', 'quake', 'curtain']],
      ['STEFANIE', 'Wo ist der Autoschlüssel? … Nein. Bitte nicht.', ['emote:stefanie:?', 'mood:stefanie:hit']],
      [null, 'Doch. Er liegt drauf. Aufgabe 1: Kater weg, Schlüssel her.', ['enter:key', 'keyflash']],
      ['STEFANIE', 'Alma! Toni! Wer räumt den Papa weg?', ['enter:alma', 'enter:toni', 'mood:stefanie:idle']],
      ['ALMA', 'Wir! Aber danach gibt’s Frühstück. Das ist der Deal.', ['mood:alma:joy', 'hop:toni']]
    ]
  },
  train: {
    bg: 'train', ch: 'train', clock: '08:05',
    actors: [
      { id: 'stefanie', sprite: 'stefanie', x: 8, y: 0, h: 62 },
      { id: 'alma', sprite: 'alma', x: 27, y: 0, h: 40 },
      { id: 'toni', sprite: 'toni', x: 41, y: 0, h: 33 },
      { id: 'schaffner', sprite: 'schaffner', x: 62, y: 0, h: 70, hidden: true }
    ],
    steps: [
      ['STEFANIE', 'Zug erwischt! Pünktlich. Also fast. Zählt trotzdem.', 'mood:stefanie:joy'],
      ['ALMA', 'Mama, ich hab Hunger.', 'mood:stefanie:idle'],
      ['STEFANIE', 'In Wien gibt’s was. Versprochen. Irgendwann.', 'emote:stefanie:sweat'],
      ['SCHAFFNER', 'FAHRSCHEINE! Und zwar sofort, nicht irgendwann!', ['tunnel', 'light', 'enter:schaffner', 'emote:schaffner:zorn', 'emote:stefanie:!', 'mood:stefanie:hit', 'mood:alma:hit']],
      ['?', 'Der Schaffner will den Fahrschein. Und jetzt?', ['HANDY ZÜCKEN', 'NETT LÄCHELN'], [
        [],
        [[null, 'Stefanie lächelt. Er ist dagegen immun. Seit 1987.']]
      ]],
      ['STEFANIE', 'Moment, das Ticket ist am Handy, ich hab gleich…'],
      ['SCHAFFNER', '„Gleich“ steht in keiner Beförderungsbedingung, junge Dame!', ['mood:stefanie:idle', 'mood:alma:idle']]
    ]
  },
  wien: {
    bg: 'street', ch: 'wien', clock: '10:47',
    actors: [
      { id: 'stefanie', sprite: 'stefanie', x: 6, y: 0, h: 62 },
      { id: 'alma', sprite: 'alma', x: 25, y: 0, h: 40 },
      { id: 'toni', sprite: 'toni', x: 38, y: 0, h: 33 },
      { id: 'taube', sprite: 'taube', x: 52, y: 3, h: 14 },
      { id: 'sandler', sprite: 'sandler', x: 64, y: 2, h: 68, hidden: true }
    ],
    steps: [
      ['STEFANIE', 'Wien! Nur noch zwei Stationen mit der Straßenbahn bis zu Adrian. Easy.'],
      [null, 'Der Erzähler möchte kurz anmerken: Das heißt Bim. Und easy wird’s nicht.'],
      ['STEFANIE', 'Wer redet da eigentlich die ganze Zeit?', ['emote:stefanie:?', 'lookup:stefanie']],
      [null, 'Niemand. Weitergehen.', 'lookdown:stefanie'],
      [null, 'Ein Sandler. Er schaut Stefanie an. Sie ihn. Die Taube schaut weg.', ['enter:sandler', 'emote:stefanie:…', 'emote:sandler:…', 'flip:taube']],
      ['?', 'Der Sandler rührt sich nicht. Was tut Stefanie?', ['HÖFLICH BITTEN', 'VORBEIDRÄNGELN'], [
        [[null, 'Stefanie bittet höflich. Er dankt höflich. Und bleibt stehen.']],
        [[null, 'Stefanie drängelt. Er steht wie eine Eins. Er ist Profi.', 'mood:stefanie:hit']]
      ]],
      ['ALMA', 'Mama, der Mann hat eine Dose. Ist da Essen drin?', 'mood:stefanie:idle']
    ]
  },
  /* In der Bim (v3.4, gehört zu Kapitel 3): gemeinsamer Anfang in steps, danach verzweigt bim().
     Der Herr heißt bis zur Vorstellung „???“; { who: 'benno' } lässt trotzdem seine Figur sprechen. */
  bim: {
    bg: 'bim', ch: 'wien', clock: '11:02',
    actors: [
      { id: 'stefanie', sprite: 'stefanie', x: 6, y: 0, h: 62 },
      { id: 'alma', sprite: 'alma', x: 25, y: 0, h: 40 },
      { id: 'toni', sprite: 'toni', x: 38, y: 0, h: 33 },
      { id: 'benno', sprite: 'benno', x: 68, y: 0, h: 66, hidden: true, cls: 'wirr' }
    ],
    steps: [
      ['STEFANIE', 'Straßenbahn erwischt! Bitte kein Kontrolleur.', 'mood:stefanie:joy'],
      [null, 'Ein Herr torkelt heran. Völlig hinüber, urteilt der Erzähler.', ['mood:stefanie:idle', 'enter:benno', 'emote:stefanie:…']],
      [BIM.text.who, BIM.cards[0], ['hop:benno', 'mood:alma:joy'], { who: 'benno' }],
      [BIM.text.who, BIM.cards[1], ['mood:alma:idle', 'emote:stefanie:?'], { who: 'benno' }]
    ],
    // Auswahl: [Etikett, Frage, Knöpfe] – Knopf 1 = Rätsel, Knopf 2 = Toni (derselbe Wortlaut wie der Dauer-Ausgang im Rätsel)
    ask: [BIM.text.who, '„' + BIM.cards[2] + '“', ['Ja, her damit, du Vogel …', 'Toni, bereit?']],
    yes: [
      [BIM.text.who, '„Vogel“? Nicht in Ordnung. „Depp“ wäre in Ordnung gewesen.', 'emote:stefanie:!', { who: 'benno' }]
    ],
    // Abbruch aus dem Rätsel heraus: diese Seite, dann der Toni-Weg
    quit: [
      [null, 'Stefanie, die große Rätselfreundin, lässt ihr Baby antworten.']
    ],
    toni: [
      [null, 'Toni ist immer bereit. Er lässt einen fahren. FURZKANONE!', 'hop:toni'],
      [BIM.text.who, 'Fix! Adios! Er ist fort!', ['furz', 'weg:benno', 'quake'], { auto: true, who: 'benno' }],
      [null, 'Den Herrn haut’s glatt weg. Bis in den Beiwagen. Dort zieht er den Hut.', ['wait:1000', 'clock:11:03', 'mood:alma:joy']],
      ['STEFANIE', 'Danke, Toni. Das bleibt unter uns.', ['mood:alma:idle', 'mood:stefanie:joy', 'hop:toni']]
    ],
    // Ausgang „gelöst“ / „mit Hilfe“
    out: [
      [null, 'Er steht kerzengerade. Geschwankt hat nur die Bim. Der Erzähler schweigt.', 'gerade:benno'],
      ['STEFANIE', { solved: 'Mops, Abt, Most: alles nach dem ABC! Ich LIEBE Rätsel!', helped: 'Die Sprüche waren gar nicht wirr! Ich war ganz knapp dran.' }, ['mood:stefanie:joy', 'hop:stefanie']],
      ['BENNO', { solved: 'Benno, angenehm. B-E-N-N-O. Hut ab, holde Magd. Den Zettel, bitte.', helped: 'Benno, angenehm. B-E-N-N-O. Die Tipps bleiben unter uns. Den Zettel!' }, 'bow:benno'],
      [null, 'Benno zwickt den STRAFZETTEL. Jetzt steht drauf: „IN ORDNUNG“.', 'zwick'],
      ['BENNO', 'Ein Rat: Wo du heute hinfährst, ist Verlieren in Ordnung. Adios!', 'clock:11:09'],
      ['ALMA', 'Mama? C-H-I-P-S ist in Ordnung. Ich hätte gern welche.', ['exit:benno', 'mood:stefanie:idle']]
    ]
  },
  wohnung: {
    bg: 'stairs', ch: 'flat', clock: '11:12',
    actors: [
      { id: 'stefanie', sprite: 'stefanie', x: 6, y: 0, h: 62 },
      { id: 'alma', sprite: 'alma', x: 25, y: 0, h: 40 },
      { id: 'toni', sprite: 'toni', x: 38, y: 0, h: 33 },
      { id: 'taube', sprite: 'taube', x: 33.5, y: 53.5, h: 14 }
    ],
    after: {
      bg: 'living', ch: 'flat', clock: '11:12',
      actors: [
        { id: 'stefanie', sprite: 'stefanie', x: 4, y: 0, h: 62 },
        { id: 'alma', sprite: 'alma', x: 22, y: 0, h: 40 },
        { id: 'toni', sprite: 'toni', x: 34, y: 0, h: 33 },
        { id: 'waffel', sprite: 'waffel', x: 47.5, y: 25, h: 9, hidden: true, nobreath: true },
        { id: 'adrian', sprite: 'adrian', x: 60, y: 0, h: 72 },
        { id: 'christina', sprite: 'christina', x: 84, y: 30, h: 30, hidden: true, nobreath: true }
      ]
    },
    steps: [
      ['CHRISTINA', 'Psst: Er hat ein Flipchart. Und Muskelkater. Er sumst seit Tagen.', 'slit'],
      ['ADRIAN', 'Stefanie! Schön, dass du da bist. Du bist zwölf Minuten zu spät.', ['openDoor', 'pose:adrian:flex', 'emote:adrian:idee', 'clockblink', 'mood:stefanie:hit']],
      // Varianten je Bim-Ergebnis (pickVar): Alma zählt mit, was in der Bim passiert ist
      ['ALMA', { def: 'Drei Leute besiegt. Gibt’s jetzt endlich Essen?',
        solved: 'Drei Leute besiegt, ein Rätsel gelöst. Gibt’s jetzt endlich Essen?',
        helped: 'Drei Leute besiegt, ein Rätsel fast gelöst. Gibt’s jetzt Essen?',
        toni: 'Vier Leute besiegt. Einen davon nur mit Luft. Gibt’s jetzt Essen?' }, ['pose:adrian:idle', 'mood:stefanie:idle']],
      ['ADRIAN', 'Interessant. Darüber sollten wir zuerst diskutieren.', 'mood:alma:hit'],
      ['STEFANIE', { def: 'Alma! Toni! Macht ihn fertig!', toni: 'Toni! Wie in der Straßenbahn! Hau ihn weg!' }, ['mood:stefanie:joy', 'mood:alma:idle', 'hop:stefanie']],
      ['ALMA', { def: 'Nein. Der hat ein Flipchart. Das ist ein Erwachsenen-Problem.',
        toni: 'Nein. Toni ist leer. Und der hat ein Flipchart. Erwachsenen-Problem.' }, ['emote:stefanie:sweat', 'mood:stefanie:hit']],
      ['ADRIAN', 'Recht hat sie. Das klären wir unter Erwachsenen, Stefanie.', ['move:alma:couch', 'move:toni:couch', 'enter:waffel', 'pose:adrian:flex', 'emote:stefanie:!']],
      [null, 'LETZTE AUFGABE: Stefanie gegen Adrian. Der Erzähler ist befangen.', ['pose:adrian:idle', 'enter:christina', 'mood:stefanie:idle']],
      ['CHRISTINA', 'Es ist ein Wichteln, Adrian. Kein Endkampf. Ich mach derweil Kaffee.', 'emote:adrian:sweat']
    ]
  },
  // Diese Seite läuft noch im (entsättigten) Kampfbild.
  defeatBattle: [
    'Stefanie will nur noch fünf Minuten. Die Couch applaudiert. Für Adrian.'
  ],
  // Stefanie sitzt k. o. am Teppich; Alma und Toni sind wach und sitzen auf der Couch.
  defeat: {
    bg: 'living', ch: 'flat', clock: '11:12',
    actors: [
      { id: 'stefanie', sprite: 'stefanie', x: 7, y: 4, h: 62, cls: 'sit face-ko' },
      { id: 'alma', sprite: 'alma', x: COUCH.alma.x, y: COUCH.alma.y, h: COUCH.alma.h },
      { id: 'toni', sprite: 'toni', x: COUCH.toni.x, y: COUCH.toni.y, h: COUCH.toni.h },
      { id: 'waffel', sprite: 'waffel', x: 47.5, y: 25, h: 9, nobreath: true },
      { id: 'adrian', sprite: 'adrian', x: 60, y: 0, h: 72 },
      { id: 'christina', sprite: 'christina', x: 84, y: 30, h: 30, nobreath: true }
    ],
    steps: [
      ['STEFANIE', 'Das ist unfair! Gegen den kann man nicht gewinnen!', ['clock:11:31', 'mood:stefanie:hit']],
      ['ADRIAN', 'Stimmt. Kann keiner. Darum gibt’s fürs Probieren einen Trostpreis.', ['mood:stefanie:idle', 'flexonce:adrian']],
      ['CHRISTINA', 'Willkommen im Klub. Ich verlier seit Jahren. Du erst 19 Minuten.'],
      // Auszahlung der Bim, je Ergebnis drei Seiten (pickVar; ohne passende Variante entfällt der Schritt).
      // Rätsel gelöst oder mit Hilfe: Stefanie verliert den Kampf, gewinnt aber mit Bennos Regel das letzte Wort.
      ['STEFANIE', { solved: 'Eins weiß ich aus der Straßenbahn: A-D-R-I-A-N ist nicht in Ordnung.',
        helped: 'Eins weiß ich aus der Straßenbahn: A-D-R-I-A-N ist nicht in Ordnung.' }, ['mood:stefanie:joy', 'emote:adrian:!']],
      ['ADRIAN', { solved: 'Einspruch! Dazu hab ich drei Punkte. Mit je drei Unterpunkten. Erst–',
        helped: 'Einspruch! Dazu hab ich drei Punkte. Mit je drei Unterpunkten. Erst–' }, 'pose:adrian:flex'],
      ['CHRISTINA', { solved: 'Halts zamm, Adrian. Sie hat recht. Ich hab’s nachbuchstabiert.',
        helped: 'Halts zamm, Adrian. Sie hat recht. Auch wenn wer vorgesagt hat.' }, ['pose:adrian:idle', 'emote:adrian:sweat']],
      // Toni-Weg: Toni wird gefeiert
      ['CHRISTINA', { toni: 'Gewonnen hat nur Toni. Alma sagt, er hat in der Bim wen weggefurzt.' }, 'hop:toni'],
      ['ADRIAN', { toni: 'Nur fürs Protokoll: Ein Furz ist kein Argument. Ich hätte ihn mit–' }, 'pose:adrian:flex'],
      ['CHRISTINA', { toni: 'Halts zamm, Adrian. Der Toni hat heute mehr geleistet als du.' }, ['pose:adrian:idle', 'emote:adrian:sweat']],
      ['?', 'Christina hält die Kanne hoch. Kaffee?', ['JA', 'DOPPELT'], [
        [['CHRISTINA', 'Bis zum Rand, ich kenn das. Adrian: Gib ihr endlich das Sackerl.']],
        [['CHRISTINA', 'Doppelt, ich versteh alles. Adrian: Gib ihr endlich das Sackerl.']]
      ]]
    ]
  },
  finale: {
    // Übergabe (automatische Zeile): Adrian will werfen, stellt das Sackerl dann aber hin
    give: ['ADRIAN', 'Fang! … Nein. Muskelkater. Ich stell’s lieber hin.'],
    a: [
      [null, 'Stefanie erhält: ein goldenes Apapika-Sackerl! Frag nicht.', 'loot:sackerl'],
      [null, 'Diesmal schaut die Taube nicht weg: Im Sackerl raschelt was!', ['flip:taube', 'emote:taube:!']]
    ],
    // drei Wackler, Eingabe gesperrt
    rustle: ['Raschel.', 'Raschel. Raschel.', 'Raschel. Raschel. RASCHEL.'],
    // Die herzliche Sekunde: ernst gemeint, kein Witz in derselben Zeile – Christina bestätigt sie, statt sie wegzuwischen
    b: [
      ['ADRIAN', 'Spaß beiseite, Stefanie: Schön, dass es dich gibt. Genau so.', ['enter:adrian', 'enter:stefanie', 'mood:adrian:joy']],
      ['ADRIAN', 'Verschlafen, laut, mit Rotz und Windel im Gepäck. Wir tauschen nix um.'],
      ['ADRIAN', 'Und weil ich es viel zu selten sage: Ich hab dich sehr gern, Stefanie.', ['mood:adrian:joy', 'mood:stefanie:joy']],
      ['CHRISTINA', 'Das meint er ernst. Schnell aufmachen, bevor er’s wieder zerredet!', ['mood:adrian:idle', 'mood:stefanie:joy', 'shakeMore']]
    ]
  }
};

const CHAPTERS = [
  { k: 'KAPITEL 1 · 07:41 UHR', t: 'DER SCHLÜSSEL UNTER DEM KATER', s: 'Ort: Schlafzimmer. Lage: verschlafen.', ch: 'bedroom' },
  { k: 'KAPITEL 2 · 08:05 UHR', t: 'FAHRSCHEIN ODER LEBEN', s: 'Ort: Zug nach Wien. Lage: angespannt.', ch: 'train' },
  { k: 'KAPITEL 3 · 10:47 UHR', t: 'EINE GASSE, EIN SANDLER', s: 'Ort: Wien. Lage: geruchsintensiv.', ch: 'wien' },
  { k: 'KAPITEL 4 · 11:12 UHR', t: 'DIE ANMERKUNG', s: 'Ort: Bei Adrian & Christina. Lage: aussichtslos.', ch: 'flat' },
  { k: 'FINALE · 11:31 UHR', t: 'TROSTPREIS', s: 'Ort: unklar. Lage: golden.', ch: 'finale' }
];

const VOUCHER = {
  head: ['GUTSCHEIN', 'für', 'STEFANIE'],
  sub: 'Frohes Wichteln, Stefanie! Verloren – und trotzdem gewonnen.',
  stamp: 'GÜLTIG',
  cols: [
    { icons: ['dice', 'chip'], title: 'CASINOABEND MIT ADRIAN', heads: ['stefanie', 'adrian'],
      text: 'Ein Abend im Casino, geteiltes Budget. Glücksjeton mitbringen! Verluste und Strafzettel werden wegdiskutiert.' },
    { icons: ['bike', 'sushi'], title: 'SPORTTAG MIT ADRIAN', heads: ['stefanie', 'christof', 'alma', 'toni', 'christina', 'adrian'],
      text: 'Erst schwitzen bei Supercycle, dann All-You-Can-Eat beim Ebi – mit der ganzen Familie. Ja, Alma: endlich Essen.' }
  ],
  foot: 'Beides gilt. Einlösbar bei Adrian. Pünktlichkeit erwünscht, nicht erwartet. Keine Barablöse, keine Diskussion.',
  mini: 'Weil ich dich sehr gern hab: dein Wichtel, Schwager und Erzähler Adrian.',
  // Christinas handschriftliche Randnotiz, eigenes kleines Element neben der Mini-Zeile
  note: 'Muskelkater inklusive. – C.'
};

// '' = Leerzeile; erstes Zeichen '#' = Überschrift; '!' = groß; '~' = herzliche Zeile (hervorgehoben).
// Ein Eintrag darf Varianten je Bim-Ergebnis sein ({ def, solved, helped, toni }, siehe pickVar).
const CREDITS = [
  '#BESETZUNG',
  'Schwaches Argument, starker Auftritt – STEFANIE',
  'Rotzglocke & Verhandlungen – ALMA',
  'Furzkanone & Charme – TONI',
  'Kater – CHRISTOF (schläft noch, kommt aber zum Essen)',
  'Fahrscheine! – DER SCHAFFNER',
  'Stil – DER SANDLER',
  { solved: 'Wortkontrolle – BENNO (tadellos in Ordnung)', helped: 'Wortkontrolle – BENNO (tadellos in Ordnung)',
    toni: 'Wortkontrolle – ein Herr (weggeweht, wohlauf)' },
  'Kaffee & Vernunft – CHRISTINA',
  'Dumme Fragen & unschlagbare Argumente – ADRIAN',
  'Erzähler – auch ADRIAN',
  'Taube – eine Taube',
  'Autoschlüssel – immer noch warm',
  '',
  'Catering – Ebi',
  'Bei den Dreharbeiten wurde kein Schaffner verletzt.',
  'Nur sein Stolz.',
  '',
  'Danke fürs Spielen. Und fürs Verschlafen.',
  '',
  '',
  '~Ohne Witz: Ich hab dich sehr gern, Stefanie. – ADRIAN',
  '!Frohes Wichteln, Stefanie!',
  '',
  'Der Erzähler möchte abschließend noch anmer–',
  '„Halts zamm, Adrian.“ – CHRISTINA',
  '#ENDE'
];

const LOOT = ['key', 'ticket', 'chip', 'sackerl'];

// Zustandsmaschine (linear)
const FLOW = [
  'start',
  'card:1', 'intro', 'pick', 'battle:christof', 'win:christof',
  'card:2', 'train', 'pick', 'battle:schaffner', 'win:schaffner',
  'card:3', 'wien', 'pick', 'battle:sandler', 'win:sandler', 'bim',
  'card:4', 'wohnung', 'battle:adrian', 'defeat',
  'card:5', 'finale'
];

/* =====================================================================
   SPRITES (inline-SVG, 64x64, Chibi/Pixel-Look, eigene Gestaltung)
   ===================================================================== */

const O = '#2b2b3a';
const N = 'stroke="none"';
const SKIN = '#ffd9b8';
const SKIN2 = '#ffe0c2';
const FONT = 'font-family="Courier New,monospace" font-weight="bold"';

function S(inner, vb, cls) {
  return '<svg class="' + (cls || '') + '" viewBox="' + (vb || '0 0 64 64') + '" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<g stroke="' + O + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + inner + '</g></svg>';
}
function G(k, s) { return '<g class="f f-' + k + '">' + s + '</g>'; }
function EYE(x, y, h) {
  return '<rect x="' + x + '" y="' + y + '" width="3" height="' + h + '" fill="' + O + '" ' + N + '/><rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#fff" ' + N + '/>';
}
/* Vier Gesichter: idle, hit (> <), ko (X X), joy (^ ^) */
function face(c) {
  const x1 = c.x1, x2 = c.x2, y = c.y, h = c.eh || 5, mx = c.mx, my = c.my;
  const m = c.m || {}, x = c.x || {}, e = c.e || {};
  const idle = (e.idle || '<g class="eyes">' + EYE(x1, y, h) + EYE(x2, y, h) + '</g>') +
    (m.idle !== undefined ? m.idle : '<path d="M' + (mx - 3) + ' ' + my + ' Q' + mx + ' ' + (my + 3) + ' ' + (mx + 3) + ' ' + my + '" fill="none"/>') + (x.idle || '');
  const hit = '<path d="M' + x1 + ' ' + y + ' l3 2 l-3 2 M' + (x2 + 3) + ' ' + y + ' l-3 2 l3 2" fill="none"/>' +
    (m.hit !== undefined ? m.hit : '<ellipse cx="' + mx + '" cy="' + (my + 1) + '" rx="2" ry="2.5" fill="#7a2b2b"/>') + (x.hit || '');
  const ko = '<path d="M' + (x1 - .5) + ' ' + y + ' l4 4 m0 -4 l-4 4 M' + (x2 - .5) + ' ' + y + ' l4 4 m0 -4 l-4 4" fill="none"/>' +
    (m.ko !== undefined ? m.ko : '<path d="M' + (mx - 3) + ' ' + my + ' h6" fill="none"/><rect x="' + mx + '" y="' + my + '" width="3" height="4" rx="1" fill="#ff8a9a"/>') + (x.ko || '');
  const joy = '<path d="M' + (x1 - .5) + ' ' + (y + 3) + ' q2 -4 4 0 M' + (x2 - .5) + ' ' + (y + 3) + ' q2 -4 4 0" fill="none"/>' +
    (m.joy !== undefined ? m.joy : '<path d="M' + (mx - 4) + ' ' + (my - 1) + ' h8 q-1 6 -4 6 q-3 0 -4 -6 Z" fill="#7a2b2b"/>') + (x.joy || '');
  return G('idle', idle) + G('hit', hit) + G('ko', ko) + G('joy', joy);
}
function Z(x, y) {
  const t = (dx, dy, s, k) => '<text class="z ' + k + '" x="' + (x + dx) + '" y="' + (y + dy) + '" ' + FONT + ' font-size="' + s + '" fill="#fff" stroke="' + O + '" stroke-width="1" paint-order="stroke">' + (s > 9 ? 'Z' : 'z') + '</text>';
  return t(0, 10, 8, 'z1') + t(6, 4, 10, 'z2') + t(13, -3, 13, 'z3');
}
function starPts(cx, cy, R, r) {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r : R;
    p.push((cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1));
  }
  return p.join(' ');
}

const PAC = '<g class="schnulli"><rect x="26" y="28" width="12" height="5" rx="2" fill="#ff9ec7"/><circle cx="32" cy="30.5" r="2" fill="#6ec6ff"/><circle cx="32" cy="36" r="2.5" fill="none" stroke="#6ec6ff"/></g>';
const PACB = '<g class="schnulli"><rect x="45" y="25" width="6" height="5" rx="2" fill="#ff9ec7"/><circle cx="53.5" cy="27.5" r="2.5" fill="none" stroke="#6ec6ff"/></g>';

/* Adrians Kopf in den alten Koordinaten (x 11–47, y 7–36): für HEAD.adrian unverändert,
   in ART.adrian eine Spur kleiner auf den kräftigen Hals gesetzt. */
const ASKIN = '#f0c8a0';
const ADRIAN_HEAD = `
    <rect x="11" y="20" width="5" height="8" rx="2" fill="${ASKIN}"/><rect x="42" y="20" width="5" height="8" rx="2" fill="${ASKIN}"/>
    <rect x="14" y="7" width="30" height="29" rx="12" fill="${ASKIN}"/>
    <g class="glanz"><rect x="20" y="10" width="6" height="3" fill="#fff" ${N}/><rect x="27" y="10" width="2" height="2" fill="#fff" ${N}/></g>
    <path d="M16 24 Q16 36 29 36 Q42 36 42 24 Q38 31 29 31 Q20 31 16 24 Z" fill="#7a5c48" opacity=".4" ${N}/>
    <rect x="19" y="30" width="1" height="1" fill="#6b4f3d" ${N}/><rect x="23" y="33" width="1" height="1" fill="#6b4f3d" ${N}/><rect x="35" y="33" width="1" height="1" fill="#6b4f3d" ${N}/><rect x="39" y="30" width="1" height="1" fill="#6b4f3d" ${N}/><rect x="29" y="34" width="1" height="1" fill="#6b4f3d" ${N}/>
    ${G('idle', '<path d="M19 19 L25 18" fill="none"/><path d="M32 16 L38 17" fill="none"/><g class="eyes">' + EYE(21, 21, 4) + EYE(33, 21, 4) + '</g><path d="M24 29 Q30 32 35 27" fill="none"/>')}
    ${G('hit', '<path d="M19 19 L25 18" fill="none"/><path d="M32 12 L38 14" fill="none" stroke-width="2.5"/>' + EYE(21, 21, 4) + EYE(33, 20, 5) + '<path d="M24 29 Q30 32 35 27" fill="none"/>')}
    ${G('ko', '<path d="M19 18 L25 19" fill="none"/><path d="M32 19 L38 18" fill="none"/>' + EYE(21, 21, 4) + EYE(33, 21, 4) + '<path d="M26 30 H33" fill="none"/>')}
    ${G('joy', '<path d="M20.5 24 q2 -4 4 0 M32.5 24 q2 -4 4 0" fill="none"/><path d="M23 28 Q29 35 36 27" fill="none"/>')}`;
/* Kräftige Gliedmaßen: dicke Linie mit Kontur; Bizeps-Hügel mit Glanzbogen und dunkler Unterkante */
function LIMB(d, w) {
  return '<path d="' + d + '" fill="none" stroke-width="' + (w + 4) + '"/><path d="' + d + '" fill="none" stroke="' + ASKIN + '" stroke-width="' + w + '"/>';
}
function BIC(cx, cy, rx, ry) {
  return '<g class="bic"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + ASKIN + '"/>' +
    '<path d="M' + (cx - rx + 1.5) + ' ' + (cy - .5) + ' Q' + cx + ' ' + (cy - ry - .5) + ' ' + (cx + rx - 1.5) + ' ' + (cy - .5) + '" fill="none" stroke="#ffe0c2" stroke-width="1.5"/>' +
    '<path d="M' + (cx - rx + 1.5) + ' ' + (cy + ry - 1.5) + ' H' + (cx + rx - 1.5) + '" fill="none" stroke="#d9a880" stroke-width="1"/></g>';
}

const ART = {
  stefanie: `
    <rect x="12" y="16" width="40" height="34" rx="8" fill="#6b4226"/>
    <rect x="9" y="35" width="10" height="17" rx="3" fill="#8a5a2b"/><rect x="11" y="39" width="6" height="2" fill="#f5c542" ${N}/>
    <rect x="24" y="52" width="6" height="8" fill="#34406b"/><rect x="34" y="52" width="6" height="8" fill="#34406b"/>
    <rect x="22" y="57" width="9" height="5" rx="1" fill="#5a3a2a"/><rect x="33" y="57" width="9" height="5" rx="1" fill="#5a3a2a"/>
    <rect x="21" y="37" width="22" height="17" rx="3" fill="#3f88c5"/>
    <rect x="24" y="38" width="3" height="14" fill="#8a5a2b" ${N}/>
    <rect x="16" y="39" width="6" height="12" rx="2" fill="${SKIN}"/><rect x="42" y="39" width="6" height="12" rx="2" fill="${SKIN}"/>
    <rect x="18" y="12" width="28" height="26" rx="8" fill="${SKIN}"/>
    <path d="M18 24 Q18 12 32 12 Q46 12 46 24 L42 19 L37 22 L32 18 L27 22 L22 19 Z" fill="#6b4226"/>
    <g class="kappe"><rect x="15" y="5" width="34" height="11" rx="5" fill="#d63a3a"/>
    <rect x="40" y="13" width="13" height="4" rx="2" fill="#b02a2a"/>
    <rect x="28" y="7" width="8" height="5" fill="#fff" ${N}/></g>
    <rect x="21" y="30" width="4" height="2" fill="#f59a9a" ${N}/><rect x="39" y="30" width="4" height="2" fill="#f59a9a" ${N}/>
    ${face({ x1: 25, x2: 36, y: 24, mx: 32, my: 32 })}`,

  /* Kampf-Sprite für den Endkampf: Dreiviertel-Rücken, Blick nach rechts oben */
  stefanieBack: `
    <rect x="9" y="41" width="8" height="13" rx="3" fill="#3f88c5"/><rect x="8" y="51" width="9" height="8" rx="3" fill="${SKIN}"/>
    <rect x="47" y="41" width="8" height="13" rx="3" fill="#3f88c5"/><rect x="47" y="51" width="9" height="8" rx="3" fill="${SKIN}"/>
    <path d="M15 42 Q15 36 22 36 H42 Q49 36 49 42 V70 H15 Z" fill="#3f88c5"/>
    <g class="skopf">
      <rect x="38" y="15" width="18" height="23" rx="7" fill="${SKIN}"/>
      <rect x="49" y="32" width="4" height="2" fill="#f59a9a" ${N}/>
      ${G('idle', '<g class="eyes">' + EYE(49, 25, 5) + '</g><path d="M51 35 h3" fill="none"/>')}
      ${G('hit', '<path d="M48 24 l4 2.5 l-4 2.5" fill="none"/><ellipse cx="52.5" cy="35" rx="1.5" ry="2" fill="#7a2b2b"/><path d="M56 19 Q59 23 57.5 25 Q56 26 54.5 25 Q53 23 56 19 Z" fill="#9fd3ff" stroke-width="1"/>')}
      ${G('ko', '<path d="M51 35 h3" fill="none"/><rect x="52" y="35" width="3" height="4" rx="1" fill="#ff8a9a"/>')}
      ${G('joy', '<path d="M48 28 q2 -4 4 0" fill="none"/><path d="M50 33 h5 q0 4 -3 4 Z" fill="#7a2b2b"/>')}
      <path d="M11 22 Q11 8 28 8 Q46 8 46 22 V44 Q46 50 40 50 H17 Q11 50 11 44 Z" fill="#6b4226"/>
      <path d="M19 22 Q17 34 20 47 M28 22 Q27 36 29 48 M37 22 Q38 34 36 47" fill="none" stroke="#55331c"/>
      <g class="kappe"><path d="M10 21 Q10 4 28 4 Q47 4 47 19 V21 Z" fill="#d63a3a"/>
      <path d="M21 21 Q28 12 35 21 Z" fill="#6b4226"/><path d="M22 19 H34" fill="none" stroke="#b02a2a" stroke-width="2.5"/>
      <path d="M45 16 L59 11 L61 15 L47 21 Z" fill="#b02a2a"/></g>
    </g>
    <path d="M21 49 L12 44 L14 55 L21 58 Z" fill="#a06a3a"/>
    <rect x="20" y="46" width="24" height="26" rx="4" fill="#8a5a2b"/>
    <ellipse cx="32" cy="49" rx="9" ry="3" fill="#3b2416"/>
    <rect x="25" y="57" width="14" height="9" rx="2" fill="#a06a3a"/>
    <g class="jeton"><path d="M44 51 V55" fill="none" stroke="#f5c542" stroke-width="1.5"/><circle cx="44" cy="57" r="2.5" fill="#f5c542"/></g>`,

  stefanieSleep: `
    <rect x="2" y="30" width="30" height="16" rx="6" fill="#fff"/>
    <ellipse cx="17" cy="37" rx="15" ry="10" fill="#6b4226"/>
    <rect x="9" y="28" width="18" height="16" rx="6" fill="${SKIN}"/>
    <path d="M9 34 Q11 26 19 27 Q26 28 27 33 L22 30 L16 32 Z" fill="#6b4226"/>
    <path d="M12 37 Q14 39 16 37" fill="none"/><path d="M20 37 Q22 39 24 37" fill="none"/>
    <rect x="16" y="41" width="4" height="1" fill="#c07070" ${N}/>
    <rect x="11" y="39" width="3" height="2" fill="#f59a9a" ${N}/><rect x="23" y="39" width="3" height="2" fill="#f59a9a" ${N}/>
    <rect x="24" y="38" width="38" height="22" rx="5" fill="#f2a0b8"/>
    <path d="M27 45 H59" fill="none" stroke="#d27f98"/>
    <rect x="34" y="49" width="4" height="4" fill="#fff" ${N}/><rect x="46" y="51" width="4" height="4" fill="#fff" ${N}/>
    ${Z(30, 14)}`,

  christof: `
    <rect x="2" y="28" width="30" height="16" rx="6" fill="#fff"/>
    <path d="M7 31 L3 21 L10 25 L10 16 L16 23 L19 14 L22 23 L28 17 L27 26 L33 24 L29 32 Z" fill="#4a3426"/>
    <rect x="8" y="25" width="22" height="20" rx="7" fill="#c9e3a4"/>
    <rect x="11" y="35" width="5" height="1" fill="#8aa86a" ${N}/><rect x="21" y="35" width="5" height="1" fill="#8aa86a" ${N}/>
    <rect x="10" y="40" width="1" height="1" fill="#6b7a52" ${N}/><rect x="13" y="43" width="1" height="1" fill="#6b7a52" ${N}/><rect x="24" y="42" width="1" height="1" fill="#6b7a52" ${N}/>
    ${G('idle', '<path d="M11 32 L16 33" fill="none"/><path d="M21 33 L26 32" fill="none"/><ellipse cx="18" cy="40" rx="3.5" ry="3" fill="#7a2b2b"/>')}
    ${G('joy', '<path d="M11 32 L16 33" fill="none"/><path d="M21 33 L26 32" fill="none"/><ellipse cx="18" cy="40" rx="3.5" ry="3" fill="#7a2b2b"/>')}
    ${G('hit', '<path d="M11 30 l4 2 l-4 2 M26 30 l-4 2 l4 2" fill="none"/><ellipse cx="18" cy="40" rx="2.5" ry="3.5" fill="#7a2b2b"/>')}
    ${G('ko', '<path d="M11 32 L16 33" fill="none"/><rect x="20.5" y="30" width="6" height="4" rx="1" fill="#fff"/><rect x="23" y="32" width="2" height="2" fill="' + O + '" ' + N + '/><path d="M14 40 q2 -2 4 0 q2 2 4 0" fill="none"/>')}
    <rect class="sabber" x="21" y="42" width="2" height="4" fill="#9fd3ff" ${N}/>
    <rect x="26" y="36" width="36" height="24" rx="5" fill="#5b7bd5"/>
    <rect x="31" y="41" width="5" height="5" fill="#7f9be6" ${N}/><rect x="44" y="44" width="5" height="5" fill="#7f9be6" ${N}/><rect x="53" y="40" width="5" height="5" fill="#7f9be6" ${N}/>
    <rect x="24" y="52" width="14" height="5" rx="2" fill="#f0c8a0"/>
    <g class="fliege" style="transform-origin:17px 15px"><rect x="27" y="12" width="2" height="2" fill="${O}" ${N}/></g>
    <g class="fliege f2" style="transform-origin:22px 18px"><rect x="9" y="10" width="2" height="2" fill="${O}" ${N}/></g>
    ${Z(34, 14)}`,

  alma: `
    <g class="zopf zopf-l"><circle cx="10" cy="26" r="7" fill="#f4d35e"/></g><g class="zopf zopf-r"><circle cx="54" cy="26" r="7" fill="#f4d35e"/></g>
    <rect x="14" y="22" width="4" height="6" fill="#ff6fa5"/><rect x="46" y="22" width="4" height="6" fill="#ff6fa5"/>
    <rect x="25" y="52" width="5" height="7" fill="${SKIN2}"/><rect x="34" y="52" width="5" height="7" fill="${SKIN2}"/>
    <rect x="23" y="57" width="8" height="5" rx="1" fill="#d63a3a"/><rect x="33" y="57" width="8" height="5" rx="1" fill="#d63a3a"/>
    <path d="M24 38 H40 L47 54 H17 Z" fill="#f78fb3"/>
    <rect x="30" y="42" width="4" height="3" fill="#fff" ${N}/>
    <rect x="17" y="40" width="5" height="9" rx="2" fill="${SKIN2}"/><rect x="42" y="40" width="5" height="9" rx="2" fill="${SKIN2}"/>
    <rect x="15" y="10" width="34" height="30" rx="10" fill="${SKIN2}"/>
    <path d="M15 26 Q14 8 32 8 Q50 8 49 26 L45 18 L39 21 L33 15 L27 21 L21 17 Z" fill="#f4d35e"/>
    <path d="M21 22 L28 25" fill="none" stroke-width="2.5"/><path d="M36 24 L43 21" fill="none" stroke-width="2.5"/>
    <rect x="19" y="33" width="4" height="2" fill="#f59a9a" ${N}/><rect x="41" y="33" width="4" height="2" fill="#f59a9a" ${N}/>
    ${face({ x1: 24, x2: 37, y: 27, mx: 32, my: 35,
      m: { idle: '<path d="M28 35 Q33 37 37 33" fill="none"/>' },
      x: { hit: '<rect x="24" y="33" width="2" height="5" rx="1" fill="#6ec6ff" ' + N + '/><rect x="38" y="33" width="2" height="5" rx="1" fill="#6ec6ff" ' + N + '/>' } })}`,

  almaBack: `
    <g class="zopf zopf-l"><circle cx="8" cy="30" r="7" fill="#f4d35e"/></g><g class="zopf zopf-r"><circle cx="57" cy="21" r="6" fill="#f4d35e"/></g>
    <rect x="12" y="25" width="4" height="6" fill="#ff6fa5"/>
    <path d="M21 38 H43 L53 68 H11 Z" fill="#f78fb3"/>
    <rect x="13" y="42" width="6" height="13" rx="2" fill="${SKIN2}"/><rect x="45" y="42" width="6" height="13" rx="2" fill="${SKIN2}"/>
    <rect x="29" y="50" width="3" height="9" fill="#fff"/><rect x="33" y="50" width="3" height="10" fill="#fff"/>
    <path d="M32 47 L23 42 V52 Z" fill="#fff"/><path d="M32 47 L41 42 V52 Z" fill="#fff"/><rect x="30" y="45" width="4" height="4" fill="#ffe3ee"/>
    <rect x="37" y="16" width="19" height="23" rx="7" fill="${SKIN2}"/>
    <rect x="49" y="32" width="4" height="2" fill="#f59a9a" ${N}/>
    ${G('idle', '<g class="eyes">' + EYE(49, 25, 5) + '</g><path d="M51 35 h3" fill="none"/>')}
    ${G('hit', '<path d="M48 24 l4 2.5 l-4 2.5" fill="none"/><rect x="50" y="31" width="2" height="5" rx="1" fill="#6ec6ff" ' + N + '/>')}
    ${G('ko', '<path d="M48 24 l4 4 m0 -4 l-4 4" fill="none"/><path d="M51 35 h3" fill="none"/>')}
    ${G('joy', '<path d="M48 28 q2 -4 4 0" fill="none"/><path d="M50 33 h5 q0 4 -3 4 Z" fill="#7a2b2b"/>')}
    <rect x="10" y="7" width="36" height="33" rx="13" fill="#f4d35e"/>
    <rect x="41" y="10" width="5" height="5" fill="#ff6fa5"/>
    <path d="M20 12 Q18 24 21 36 M28 9 Q27 24 29 38 M37 12 Q38 24 36 36" fill="none" stroke="#d9b63f"/>`,

  toni: `
    <ellipse cx="20" cy="56" rx="8" ry="5" fill="#a8d8f0"/><ellipse cx="44" cy="56" rx="8" ry="5" fill="#a8d8f0"/>
    <rect x="9" y="53" width="6" height="6" rx="2" fill="${SKIN2}"/><rect x="49" y="53" width="6" height="6" rx="2" fill="${SKIN2}"/>
    <rect x="18" y="36" width="28" height="20" rx="9" fill="#a8d8f0"/>
    <path d="M22 47 H42 L38 58 H26 Z" fill="#fff"/>
    <rect x="25" y="49" width="2" height="2" fill="#a8d8f0" ${N}/><rect x="37" y="49" width="2" height="2" fill="#a8d8f0" ${N}/>
    <rect x="11" y="40" width="9" height="6" rx="3" fill="#a8d8f0"/><rect x="44" y="40" width="9" height="6" rx="3" fill="#a8d8f0"/>
    <rect x="8" y="40" width="5" height="6" rx="2" fill="${SKIN2}"/><rect x="51" y="40" width="5" height="6" rx="2" fill="${SKIN2}"/>
    <rect x="14" y="20" width="5" height="7" rx="2" fill="${SKIN2}"/><rect x="45" y="20" width="5" height="7" rx="2" fill="${SKIN2}"/>
    <circle cx="32" cy="23" r="16" fill="${SKIN2}"/>
    <path d="M31 8 Q33 2 38 4 Q41 7 37 10 Q34 11 34 8" fill="none" stroke="#c98b3a" stroke-width="2.5"/>
    <rect x="20" y="27" width="4" height="2" fill="#f59a9a" ${N}/><rect x="40" y="27" width="4" height="2" fill="#f59a9a" ${N}/>
    ${face({ x1: 25, x2: 36, y: 20, eh: 4, mx: 32, my: 30, m: { idle: PAC, hit: PAC, ko: PAC },
      x: { joy: '<g class="schnulli-weg"><rect x="42" y="30" width="8" height="4" rx="2" fill="#ff9ec7"/></g>' } })}`,

  toniBack: `
    <ellipse cx="52" cy="58" rx="8" ry="5" fill="#a8d8f0"/><rect x="57" y="55" width="6" height="6" rx="2" fill="${SKIN2}"/>
    <ellipse cx="13" cy="59" rx="7" ry="5" fill="#a8d8f0"/>
    <rect x="9" y="40" width="9" height="6" rx="3" fill="#a8d8f0"/><rect x="46" y="40" width="9" height="6" rx="3" fill="#a8d8f0"/>
    <rect x="6" y="40" width="5" height="6" rx="2" fill="${SKIN2}"/><rect x="53" y="40" width="5" height="6" rx="2" fill="${SKIN2}"/>
    <rect x="16" y="34" width="32" height="26" rx="10" fill="#a8d8f0"/>
    <path d="M17 51 Q32 45 47 51 L45 64 Q32 70 19 64 Z" fill="#fff"/>
    <path d="M32 49 V66" fill="none" stroke="#b9b9c6" stroke-width="1.5" stroke-dasharray="2 2"/>
    <rect x="13" y="19" width="5" height="7" rx="2" fill="${SKIN2}"/><rect x="46" y="18" width="5" height="7" rx="2" fill="${SKIN2}"/>
    <circle cx="32" cy="21" r="16" fill="${SKIN2}"/>
    <path d="M30 6 Q32 0 37 2 Q40 5 36 8 Q33 9 33 6" fill="none" stroke="#c98b3a" stroke-width="2.5"/>
    <path d="M25 31 Q32 34 39 31" fill="none" stroke="#f0c8a0"/>
    <rect x="41" y="25" width="4" height="2" fill="#f59a9a" ${N}/>
    ${G('idle', '<g class="eyes">' + EYE(43, 18, 4) + '</g>' + PACB)}
    ${G('hit', '<path d="M42 17 l4 2 l-4 2" fill="none"/>' + PACB)}
    ${G('ko', '<path d="M42 17 l4 4 m0 -4 l-4 4" fill="none"/>' + PACB)}
    ${G('joy', '<path d="M42 21 q2 -4 4 0" fill="none"/><path d="M44 25 h4 q0 4 -3 4 Z" fill="#7a2b2b"/>')}`,

  schaffner: `
    <rect x="23" y="54" width="7" height="6" fill="#16264a"/><rect x="34" y="54" width="7" height="6" fill="#16264a"/>
    <rect x="21" y="58" width="10" height="4" rx="1" fill="#111"/><g class="fuss"><rect x="33" y="58" width="10" height="4" rx="1" fill="#111"/></g>
    <rect x="17" y="36" width="30" height="20" rx="3" fill="#1f3a6e"/>
    <path d="M27 36 L32 44 L37 36 Z" fill="#fff"/>
    <rect x="31" y="38" width="2" height="5" fill="#d63a3a" ${N}/>
    <rect x="31" y="47" width="2" height="2" fill="#f5c542" ${N}/><rect x="31" y="51" width="2" height="2" fill="#f5c542" ${N}/>
    <rect x="11" y="38" width="7" height="14" rx="2" fill="#1f3a6e"/><rect x="11" y="50" width="7" height="5" rx="2" fill="#f2c9a0"/>
    <rect x="46" y="38" width="7" height="11" rx="2" fill="#1f3a6e"/>
    <path d="M51 50 L56 59 M54 48 L61 55" fill="none" stroke="#9aa3ad" stroke-width="2.5"/>
    <rect x="47" y="46" width="7" height="6" rx="2" fill="#f2c9a0"/>
    <rect x="53" y="43" width="5" height="4" fill="#c0c8d2"/>
    <rect x="18" y="14" width="28" height="24" rx="7" fill="#f2c9a0"/>
    <g class="cap"><rect x="17" y="4" width="30" height="11" rx="3" fill="#1f3a6e"/>
    <rect x="15" y="14" width="34" height="4" rx="1" fill="#111a33"/>
    <rect x="29" y="7" width="6" height="4" fill="#f5c542"/></g>
    <path d="M21 21 L29 24" fill="none" stroke-width="3"/><path d="M43 21 L35 24" fill="none" stroke-width="3"/>
    <path d="M23 31 Q28 28 32 31 Q36 28 41 31 Q37 34 32 32 Q27 34 23 31 Z" fill="#5a4030"/>
    ${face({ x1: 25, x2: 36, y: 25, eh: 3, mx: 32, my: 35,
      m: { idle: '<path d="M29 36 Q32 34 35 36" fill="none"/>', ko: '<path d="M28 36 q2 -2 4 0 q2 2 4 0" fill="none"/>' } })}`,

  sandler: `
    <rect x="23" y="54" width="7" height="6" fill="#4a4a5a"/><rect x="34" y="54" width="7" height="6" fill="#4a4a5a"/>
    <rect x="21" y="58" width="10" height="4" rx="1" fill="#3b2b22"/><rect x="33" y="58" width="10" height="4" rx="1" fill="#3b2b22"/>
    <rect x="38" y="59" width="2" height="2" fill="#f0c8a0" ${N}/>
    <rect x="14" y="36" width="36" height="21" rx="4" fill="#7a6a4f"/>
    <rect x="18" y="46" width="7" height="6" fill="#a0885e"/>
    <rect x="31" y="42" width="3" height="3" fill="#d14b3a" ${N}/><rect x="31" y="49" width="3" height="3" fill="#4d7fd1" ${N}/>
    <rect x="9" y="38" width="7" height="13" rx="2" fill="#7a6a4f"/><rect x="9" y="49" width="7" height="5" rx="2" fill="#f0c8a0"/>
    <rect x="48" y="37" width="7" height="9" rx="2" fill="#7a6a4f"/>
    <g class="dose"><rect x="49" y="42" width="8" height="12" rx="1" fill="#d14b3a"/><rect x="49" y="45" width="8" height="3" fill="#f5c542" ${N}/>
    <rect x="47" y="47" width="5" height="5" rx="2" fill="#f0c8a0"/></g>
    <rect x="18" y="14" width="28" height="24" rx="8" fill="#f0c8a0"/>
    <g class="haube"><path d="M16 19 Q16 5 32 5 Q48 5 48 19 Z" fill="#2f8f5b"/>
    <rect x="16" y="15" width="32" height="5" rx="2" fill="#256f47"/>
    <circle cx="32" cy="5" r="3.5" fill="#e9e9e9"/></g>
    <path d="M18 28 L18 38 L22 44 L26 40 L29 47 L32 42 L35 47 L38 40 L42 44 L46 38 L46 28 Q40 33 32 33 Q24 33 18 28 Z" fill="#9a8a78"/>
    <circle cx="32" cy="28" r="2.5" fill="#e8857a"/>
    ${face({ x1: 23.5, x2: 37.5, y: 22, mx: 32, my: 35,
      e: { idle: '<g class="eyes"><path d="M22 25 Q25 22 28 25" fill="none"/><path d="M36 25 Q39 22 42 25" fill="none"/></g>' },
      m: { idle: '<path d="M24 33 Q32 42 40 33 Z" fill="#fff"/><rect x="34" y="34" width="3" height="3" fill="' + O + '" ' + N + '/>',
           joy: '<path d="M24 33 Q32 43 40 33 Z" fill="#fff"/><rect x="34" y="34" width="3" height="3" fill="' + O + '" ' + N + '/>' } })}`,

  /* Benno, der Wortkontrollor (v3.4): gepflegter älterer Herr – Trachtenhut mit Feder, runde Brille, grauer Schnurrbart,
     schiefe Fliege, brauner Mantel, Zwickzange. Keine Mienen-Gruppen; Zustände per Klasse am Container:
     wirr (schwankt, Brille beschlagen, Hut schief, Zange in der Tasche) · zange (Zange gezückt) · gerade (still, Brille klar, Zange erhoben). */
  benno: `
    <g class="bwank">
    <rect x="23" y="54" width="7" height="6" fill="#55555f"/><rect x="34" y="54" width="7" height="6" fill="#55555f"/>
    <rect x="21" y="58" width="10" height="4" rx="1" fill="#3b2b22"/><rect x="33" y="58" width="10" height="4" rx="1" fill="#3b2b22"/>
    <rect x="15" y="36" width="34" height="21" rx="4" fill="#8a5a3a"/>
    <path d="M26 36 L32 47 L38 36 Z" fill="#fff"/>
    <path d="M32 47 V57" fill="none" stroke="#6b4226"/>
    <rect x="34" y="49" width="2" height="2" fill="#f5c542" ${N}/><rect x="34" y="53" width="2" height="2" fill="#f5c542" ${N}/>
    <g transform="rotate(-16 32 39)"><path d="M32 39 L25 35 V43 Z" fill="#d63a3a"/><path d="M32 39 L39 35 V43 Z" fill="#d63a3a"/><rect x="30.5" y="37.5" width="3" height="3" fill="#b02a2a"/></g>
    <rect x="9" y="38" width="7" height="13" rx="2" fill="#8a5a3a"/><rect x="9" y="49" width="7" height="5" rx="2" fill="#f2c9a0"/>
    <g class="bz-tasche">
      <rect x="48" y="38" width="7" height="13" rx="2" fill="#8a5a3a"/><rect x="48" y="49" width="7" height="5" rx="2" fill="#f2c9a0"/>
      <path d="M40 49 V44 M44 49 V45" fill="none" stroke="#d63a3a" stroke-width="2"/>
    </g>
    <rect x="38" y="48" width="8" height="6" fill="#7a4d30"/>
    <g class="bz-hoch">
      <rect x="47" y="37" width="9" height="7" rx="2" fill="#8a5a3a"/><rect x="51" y="27" width="7" height="14" rx="2" fill="#8a5a3a"/>
      <path d="M53 26 L52 16 M57 26 L59 16" fill="none" stroke="#d63a3a" stroke-width="2.5"/>
      <rect x="50" y="9" width="10" height="7" rx="1" fill="#c0c8d2"/><rect x="54" y="8" width="2" height="5" fill="${O}" ${N}/>
      <rect x="51" y="22" width="7" height="6" rx="2" fill="#f2c9a0"/>
    </g>
    <rect x="16" y="21" width="4" height="9" rx="1" fill="#d9d9e3"/><rect x="44" y="21" width="4" height="9" rx="1" fill="#d9d9e3"/>
    <rect x="18" y="14" width="28" height="24" rx="8" fill="#f2c9a0"/>
    <g class="bhut"><path d="M20 15 Q20 4 32 4 Q44 4 44 15 Z" fill="#2f7a5a"/>
    <rect x="21" y="11" width="22" height="3" fill="#f5c542" ${N}/>
    <path d="M43 12 Q50 8 49 1 Q42 4 43 12 Z" fill="#fff4d6"/><path d="M44 10 L48 3" fill="none" stroke="#d63a3a" stroke-width="1"/>
    <rect x="13" y="14" width="38" height="4" rx="2" fill="#256048"/></g>
    <rect x="31" y="27" width="2" height="3" fill="#dba983" ${N}/>
    <circle cx="25.5" cy="25" r="5" fill="#eaf6ff"/><circle cx="38.5" cy="25" r="5" fill="#eaf6ff"/><path d="M30.5 25 H33.5" fill="none"/>
    <g class="bpup eyes">${EYE(24, 23, 4)}${EYE(37, 23, 4)}</g>
    <g class="beschlag" ${N}><circle cx="25.5" cy="25" r="4" fill="#fff"/><circle cx="38.5" cy="25" r="4" fill="#fff"/>
    <path d="M23 24 h3 M24 27 h2 M36 26 h4 M37 23 h2" fill="none" stroke="#c4d3de" stroke-width="1"/></g>
    <path d="M22 32 Q27 29 32 32 Q37 29 42 32 Q38 36 32 33 Q26 36 22 32 Z" fill="#d9d9e3"/>
    <path d="M29 36 Q32 37.5 35 36" fill="none"/>
    </g>`,

  /* Adrian, muskulös: Schrank oben, Zahnstocher unten. Zwei Arm-Gruppen (idle / Doppelbizeps). */
  adrian: `
    <rect x="25" y="53" width="5" height="7" fill="#2e3a5c"/><rect x="34" y="53" width="5" height="7" fill="#2e3a5c"/>
    <rect x="22" y="58" width="9" height="4" rx="1" fill="#222"/><rect x="33" y="58" width="9" height="4" rx="1" fill="#222"/>
    <rect x="21" y="48" width="22" height="7" rx="2" fill="#2e3a5c"/>
    <path d="M27 25 V30 L15 35 H49 L37 30 V25 Z" fill="${ASKIN}"/>
    <path d="M27 30 L21 33 M37 30 L43 33" fill="none" stroke="#d9a880" stroke-width="1.5"/>
    <path d="M14 33 H50 Q55 33 55 38 L52 43 L43 51 H21 L12 43 L9 38 Q9 33 14 33 Z" fill="#3a6b8c"/>
    <path d="M26 33 Q32 39 38 33 Z" fill="${ASKIN}"/>
    <path d="M18 42 Q24 46 31 42 M33 42 Q40 46 46 42" fill="none" stroke="#2e5670" stroke-width="1.5"/>
    <path d="M23 37 L29 38 M41 37 L35 38" fill="none" stroke="#2e5670" stroke-width="1"/>
    <g class="arms-idle">
      ${LIMB('M12 39 L5 47', 8)}${LIMB('M5 47 L16 50', 7)}
      ${BIC(5, 42, 4.5, 4.5)}
      <rect x="14" y="46.5" width="7" height="7" rx="2" fill="${ASKIN}"/>
      <path d="M11 33.5 Q16 32.5 17 37 L14 41.5 L8.5 37.5 Z" fill="#3a6b8c"/><path d="M9 38 L14 41.5" fill="none" stroke="#2e5670"/>
      ${LIMB('M52 39 L58 46', 8)}${LIMB('M58 46 L57 34', 7)}
      ${BIC(54.5, 42.5, 3.5, 3.5)}
      <path d="M53 33.5 Q48 32.5 47 37 L50 41.5 L55.5 37.5 Z" fill="#3a6b8c"/><path d="M55 38 L50 41.5" fill="none" stroke="#2e5670"/>
      <g class="finger"><rect x="55.5" y="15" width="3" height="12" rx="1" fill="${ASKIN}"/></g>
      <g class="openhand"><rect x="53" y="19" width="2.5" height="8" rx="1" fill="${ASKIN}"/><rect x="55.8" y="18" width="2.5" height="9" rx="1" fill="${ASKIN}"/><rect x="58.6" y="19" width="2.5" height="8" rx="1" fill="${ASKIN}"/></g>
      <rect x="53" y="25" width="8" height="8" rx="2" fill="${ASKIN}"/>
    </g>
    <g class="arms-flex">
      ${LIMB('M12 38 L3 38', 9)}${LIMB('M3 38 L3 25', 7)}
      ${BIC(7.5, 33, 5.5, 5.5)}
      <rect x="-1" y="15" width="8" height="8" rx="2" fill="${ASKIN}"/>
      <path d="M13 33.5 Q16.5 32.5 17 37 L16 43 H13 Z" fill="#3a6b8c"/><path d="M13 34.5 V42.5" fill="none" stroke="#2e5670"/>
      ${LIMB('M52 38 L61 38', 9)}${LIMB('M61 38 L61 25', 7)}
      ${BIC(56.5, 33, 5.5, 5.5)}
      <rect x="57" y="15" width="8" height="8" rx="2" fill="${ASKIN}"/>
      <path d="M51 33.5 Q47.5 32.5 47 37 L48 43 H51 Z" fill="#3a6b8c"/><path d="M51 34.5 V42.5" fill="none" stroke="#2e5670"/>
      <text class="spark" x="8" y="26" text-anchor="middle" font-size="7" fill="#fff" ${N}>✦</text>
      <text class="spark" x="56" y="26" text-anchor="middle" font-size="7" fill="#fff" ${N}>✦</text>
    </g>
    <g class="kopf"><g transform="translate(6.8 -3) scale(.87)">${ADRIAN_HEAD}</g></g>`,

  christina: `
    <rect x="40" y="26" width="26" height="11" fill="#7a5aa6"/>
    <path class="steam" d="M14 12 q-3 -4 0 -8 M22 13 q3 -4 0 -8" fill="none" stroke="#fff"/>
    <rect x="13" y="15" width="16" height="6" rx="2" fill="${O}"/>
    <path d="M11 21 H31 L33 52 H9 Z" fill="#e8e8f0"/>
    <path d="M11 28 L3 23 L5 33 Z" fill="#e8e8f0"/>
    <path d="M32 27 Q43 30 33 46" fill="none" stroke-width="5"/><path d="M32 27 Q43 30 33 46" fill="none" stroke="#c0c8d2" stroke-width="2"/>
    <rect x="13" y="27" width="3" height="18" fill="#fff" ${N}/>
    <rect x="31" y="25" width="11" height="13" rx="3" fill="${SKIN}"/>
    <path d="M33 29 H40 M33 33 H40" fill="none" stroke="#e0b090" stroke-width="1"/>`,

  cup: `
    <rect x="38" y="30" width="26" height="11" fill="#7a5aa6"/>
    <path class="steam" d="M18 14 q-3 -4 0 -8 M26 14 q3 -4 0 -8" fill="none" stroke="#fff"/>
    <path d="M10 20 H34 L32 48 H12 Z" fill="#fff"/><rect x="10" y="20" width="24" height="5" fill="#6b4226"/>
    <rect x="30" y="28" width="12" height="14" rx="3" fill="${SKIN}"/>`,

  waffel: `
    <path d="M12 32 A20 20 0 1 1 46 46 L40 40 L42 32 L34 34 L32 26 Z" fill="#f4e6c2"/>
    <rect x="18" y="26" width="3" height="3" fill="#d9c79a" ${N}/><rect x="26" y="18" width="3" height="3" fill="#d9c79a" ${N}/><rect x="24" y="38" width="3" height="3" fill="#d9c79a" ${N}/><rect x="38" y="20" width="3" height="3" fill="#d9c79a" ${N}/><rect x="16" y="38" width="3" height="3" fill="#d9c79a" ${N}/>`,

  wecker: `
    <rect x="16" y="53" width="5" height="7" fill="${O}"/><rect x="43" y="53" width="5" height="7" fill="${O}"/>
    <circle cx="17" cy="15" r="7" fill="#f5c542"/><circle cx="47" cy="15" r="7" fill="#f5c542"/>
    <rect x="29" y="10" width="6" height="6" fill="${O}"/>
    <circle cx="32" cy="36" r="20" fill="#e74c3c"/><circle cx="32" cy="36" r="14" fill="#fff"/>
    <path d="M32 36 V26 M32 36 L39 40" fill="none"/>
    <rect x="31" y="23" width="2" height="2" fill="${O}" ${N}/><rect x="44" y="35" width="2" height="2" fill="${O}" ${N}/><rect x="31" y="47" width="2" height="2" fill="${O}" ${N}/><rect x="18" y="35" width="2" height="2" fill="${O}" ${N}/>`,

  key: `
    <rect x="4" y="20" width="20" height="24" rx="5" fill="#2b2b3a"/>
    <circle cx="14" cy="32" r="4" fill="#d63a3a"/>
    <rect x="24" y="28" width="30" height="8" fill="#d9d9e3"/>
    <rect x="42" y="36" width="4" height="5" fill="#d9d9e3"/><rect x="49" y="36" width="4" height="4" fill="#d9d9e3"/>
    <circle cx="8" cy="14" r="5" fill="none" stroke="#f5c542" stroke-width="2.5"/>`,

  ticket: `
    <rect x="13" y="5" width="38" height="54" fill="#fff"/>
    <rect x="13" y="5" width="38" height="11" fill="#d63a3a"/>
    <path d="M19 24 H45 M19 30 H38" fill="none" stroke="#9a9aa6"/>
    <text x="32" y="48" text-anchor="middle" ${FONT} font-size="12" fill="${O}" stroke="none">135 €</text>`,

  chip: `
    <circle cx="32" cy="32" r="24" fill="#d63a3a"/>
    <rect x="29" y="8" width="6" height="8" fill="#fff" ${N}/><rect x="29" y="48" width="6" height="8" fill="#fff" ${N}/>
    <rect x="8" y="29" width="8" height="6" fill="#fff" ${N}/><rect x="48" y="29" width="8" height="6" fill="#fff" ${N}/>
    <circle cx="32" cy="32" r="14" fill="#fff"/>
    <path d="M32 33 Q35 40 39 41" fill="none" stroke="#2f8f5b"/>
    <g fill="#3ecf5a" stroke="#2f8f5b" stroke-width="1"><circle cx="28" cy="28" r="4"/><circle cx="36" cy="28" r="4"/><circle cx="28" cy="35" r="4"/><circle cx="36" cy="35" r="4"/></g>`,

  taube: `
    <rect x="26" y="50" width="2" height="8" fill="#e07a3a" ${N}/><rect x="34" y="50" width="2" height="8" fill="#e07a3a" ${N}/>
    <ellipse cx="30" cy="42" rx="18" ry="11" fill="#9aa0b4"/>
    <path d="M12 40 L4 46 L14 46 Z" fill="#7d8398"/>
    <path d="M22 40 Q30 34 38 42" fill="none" stroke="#7d8398"/>
    <circle cx="46" cy="28" r="8" fill="#9aa0b4"/>
    <rect x="42" y="33" width="8" height="5" fill="#6fae9a" ${N}/>
    <rect x="47" y="25" width="3" height="3" fill="${O}" ${N}/>
    <path d="M53 28 L59 30 L53 32 Z" fill="#e0a23a"/>`,

  /* Goldenes Apapika-Sackerl: zwei Teile wie früher der Ball (Oberteil klappt beim Öffnen weg). Kein Schriftzug, kein Logo. */
  sackerlTop: `
    <path d="M24 14 Q32 0 40 14" fill="none" stroke="#a0693a" stroke-width="3"/>
    <path d="M12 26 L14 14 L18 18 L22 12 L26 18 L30 12 L34 18 L38 12 L42 18 L46 12 L50 16 L52 26 Z" fill="#ffd95a"/>
    <g fill="#fff6c8" ${N}><polygon points="${starPts(20, 8, 3, 1.3)}"/><polygon points="${starPts(46, 6, 3, 1.3)}"/></g>`,
  sackerlBottom: `
    <path d="M14 26 L50 26 L54 58 Q32 62 10 58 Z" fill="#f5c542"/>
    <path d="M14 26 L20 58 M50 26 L44 58" fill="none" stroke="#d9a520" stroke-width="2"/>
    <path d="M18 44 Q24 52 34 53" fill="none" stroke="#fff6c8" stroke-width="2"/>
    <polygon points="${starPts(32, 42, 8, 3.6)}" fill="#d63a3a"/>
    <polygon points="${starPts(32, 42, 3.5, 1.6)}" fill="#fff4d6" ${N}/>`,

  giftBox: `
    <rect x="10" y="30" width="44" height="30" rx="2" fill="#d63a3a"/>
    <rect x="29" y="30" width="6" height="30" fill="#f5c542"/>
    <rect x="14" y="34" width="3" height="20" fill="#e86a6a" ${N}/>`,
  giftLid: `
    <ellipse cx="23" cy="15" rx="9" ry="6" fill="#f5c542"/><ellipse cx="41" cy="15" rx="9" ry="6" fill="#f5c542"/>
    <rect x="6" y="21" width="52" height="11" rx="2" fill="#e04848"/>
    <rect x="29" y="21" width="6" height="11" fill="#f5c542"/>
    <rect x="28" y="12" width="8" height="9" rx="2" fill="#e0b030"/>`,

  dice: `
    <rect x="10" y="10" width="44" height="44" rx="8" fill="#fff"/>
    <circle cx="22" cy="22" r="4" fill="${O}" ${N}/><circle cx="42" cy="22" r="4" fill="${O}" ${N}/>
    <circle cx="32" cy="32" r="4" fill="#d63a3a" ${N}/>
    <circle cx="22" cy="42" r="4" fill="${O}" ${N}/><circle cx="42" cy="42" r="4" fill="${O}" ${N}/>`,
  bike: `
    <circle cx="32" cy="32" r="24" fill="none" stroke-width="5"/>
    <circle cx="32" cy="32" r="24" fill="none" stroke="#7a7a8c" stroke-width="2"/>
    <path d="M32 10 V54 M10 32 H54 M16 16 L48 48 M48 16 L16 48" fill="none" stroke="#9aa3ad" stroke-width="1.5"/>
    <circle cx="32" cy="32" r="5" fill="#f5c542"/>`,
  sushi: `
    <rect x="8" y="30" width="48" height="20" rx="8" fill="#fff"/>
    <path d="M8 34 Q10 20 32 20 Q54 20 56 34 Z" fill="#ff8a5c"/>
    <path d="M18 24 L22 32 M30 22 L34 32 M42 23 L45 32" fill="none" stroke="#ffd0b8" stroke-width="2"/>
    <rect x="28" y="20" width="8" height="30" fill="${O}"/>`
};

const SPR = {};
Object.keys(ART).forEach(k => { SPR[k] = S(ART[k]); });
SPR.sackerl = S(ART.sackerlBottom + ART.sackerlTop);
SPR.phone = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="20" y="6" width="24" height="52" rx="5" fill="#fff" stroke="' + O + '" stroke-width="3"/><rect x="24" y="12" width="16" height="38" fill="#f2a0b8"/><circle cx="32" cy="54" r="2" fill="' + O + '"/></svg>';

/* Köpfe (Ausschnitte der Figuren) für Reiseroute und Gutschein */
const HEAD = {
  stefanie: S(ART.stefanie, '9 2 46 40'),
  christof: S(ART.christof, '0 10 38 38'),
  alma: S(ART.alma, '2 4 60 38'),
  toni: S(ART.toni, '12 2 40 38'),
  christina: S(ART.cup, '0 2 64 50'),
  adrian: S(ADRIAN_HEAD, '8 4 42 34'),
  benno: S(ART.benno, '14 2 40 36') // Kopfbild in der Leiste des Bim-Rätsels
};

/* Kleine Zeichen */
function ico(inner) { return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2">' + inner + '</g></svg>'; }
const ICON = {
  bed: ico('<path d="M2 13 V4 M2 10 H14 V13 M5 8 h4"/>'),
  train: ico('<rect x="3" y="2" width="10" height="9"/><path d="M3 6 H13 M5 14 L6 11 M11 14 L10 11"/>'),
  dom: ico('<path d="M8 1 L5 8 V15 H11 V8 Z M2 15 V11 L5 9 M14 15 V11 L11 9"/>'),
  door: ico('<rect x="4" y="2" width="8" height="13"/><path d="M10 9 h.5"/>')
};
const EMOTE = {
  zorn: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6 Q6 6 6 3 M10 3 Q10 6 13 6 M3 10 Q6 10 6 13 M10 13 Q10 10 13 10" fill="none" stroke="#d63a3a" stroke-width="2" stroke-linecap="round"/></svg>',
  sweat: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 Q13 9 11 12 Q8 15 5 12 Q3 9 8 2 Z" fill="#9fd3ff" stroke="' + O + '" stroke-width="1.5"/></svg>',
  idee: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="6.5" r="4.5" fill="#ffe680" stroke="' + O + '" stroke-width="1.5"/><rect x="6" y="11" width="4" height="3" fill="#9a9aa6" stroke="' + O + '" stroke-width="1"/></svg>'
};

const FLIPCHART = '<svg viewBox="0 0 60 96" shape-rendering="crispEdges" aria-hidden="true"><g stroke="' + O + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' +
  '<path d="M30 54 L11 95 M30 54 L49 95 M30 54 V92" fill="none" stroke-width="3"/>' +
  '<rect x="3" y="3" width="54" height="55" fill="#fff"/><rect x="3" y="1" width="54" height="5" fill="#8a5a2b"/>' +
  '<g class="blatt" stroke="none">' +
    '<g class="pg pg1"><text x="30" y="16" text-anchor="middle" ' + FONT + ' font-size="6.4" fill="' + O + '">WARUM ICH</text><text x="30" y="23" text-anchor="middle" ' + FONT + ' font-size="6.4" fill="#d63a3a">RECHT HABE</text>' +
      '<g fill="' + O + '"><rect x="8" y="30" width="2" height="2"/><rect x="12" y="30" width="13" height="2"/><rect x="8" y="37" width="2" height="2"/><rect x="12" y="37" width="10" height="2"/><rect x="8" y="44" width="2" height="2"/><rect x="12" y="44" width="12" height="2"/></g>' +
      '<circle cx="42" cy="40" r="11" fill="#3f88c5" stroke="' + O + '" stroke-width="1.5"/><path d="M42 40 L42 29 A11 11 0 0 1 45.4 29.5 Z" fill="#d63a3a" stroke="' + O + '" stroke-width="1"/></g>' +
    '<g class="pg pg2"><circle cx="23" cy="32" r="14" fill="#3f88c5" opacity=".7"/><circle cx="37" cy="32" r="14" fill="#f5c542" opacity=".7"/><text x="16" y="34" text-anchor="middle" ' + FONT + ' font-size="5" fill="#fff">ICH</text><text x="43" y="34" text-anchor="middle" ' + FONT + ' font-size="4.6" fill="' + O + '">RECHT</text><text x="30" y="54" text-anchor="middle" ' + FONT + ' font-size="5" fill="' + O + '">= dasselbe</text></g>' +
    '<g class="pg pg3"><path d="M10 50 V12 M10 50 H52" fill="none" stroke="' + O + '" stroke-width="2"/><path d="M12 46 L22 40 L30 34 L38 24 L48 12" fill="none" stroke="#d63a3a" stroke-width="2.5"/><path d="M48 12 l-6 1 M48 12 l-1 6" fill="none" stroke="#d63a3a" stroke-width="2.5"/><text x="32" y="56" text-anchor="middle" ' + FONT + ' font-size="4.6" fill="' + O + '">Rechthaben/Zeit</text></g>' +
    '<g class="pg pg4"><text x="30" y="38" text-anchor="middle" ' + FONT + ' font-size="19" fill="' + O + '">QED</text><path d="M12 44 H48" stroke="#d63a3a" stroke-width="2.5" fill="none"/></g>' +
  '</g></g></svg>';

/* Hintergründe (CSS-Formen plus kleine SVGs) */
const BG = {
  title: `<div class="bg bg-title"><div class="stars"></div><div class="est e1">✦</div><div class="est e2">✦</div>
      <svg class="horizon" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true"><g fill="#1b1b2f">
        <rect x="0" y="36" width="400" height="8"/>
        <path d="M22 36 V22 L36 11 L50 22 V36 Z"/><rect x="42" y="10" width="5" height="9"/>
        <circle cx="66" cy="27" r="7"/><rect x="65" y="28" width="2" height="9"/>
        <path d="M84 35 H262" stroke="#1b1b2f" stroke-width="1.5" stroke-dasharray="3 3"/>
        <g class="zug"><rect x="96" y="26" width="15" height="9"/><rect x="99" y="21" width="5" height="6"/><rect x="113" y="28" width="12" height="7"/><rect x="127" y="28" width="12" height="7"/></g>
        <rect x="270" y="24" width="14" height="12"/><rect x="286" y="18" width="12" height="18"/>
        <path d="M300 36 V24 L305 19 L310 24 L315 19 L320 24 L325 19 L330 24 V36 Z"/>
        <rect x="331" y="12" width="9" height="24"/><path d="M329 13 L335.5 -2 L342 13 Z"/>
        <rect x="344" y="20" width="14" height="16"/><rect x="360" y="26" width="16" height="10"/><rect x="378" y="16" width="12" height="20"/><rect x="392" y="28" width="8" height="8"/>
      </g></svg></div>`,
  bedroom: `<div class="bg bg-bedroom">
      <div class="win"><div class="sun"></div></div>
      <div class="stange"></div><div class="vorhang"></div>
      <div class="wanduhr"><i class="hh"></i><i class="mm"></i></div>
      <div class="pic"></div>
      <div class="bed"><div class="headboard"></div><div class="mattress"></div></div>
      <div class="hut"></div>
      <div class="nightstand"></div><div class="glas"></div><div class="blister"></div>
      <div class="rug"></div>
      <div class="lacke"></div><div class="flasche"></div><div class="pizza"></div><div class="socke"></div>
    </div>`,
  train: `<div class="bg bg-train ruckel">
      <div class="boden"></div>
      <div class="koffer"></div><div class="ablage"></div>
      <div class="twin">
        <div class="lay berge"></div><div class="lay huegel"></div>
        <div class="vorbei kirche"><svg viewBox="0 0 32 32" shape-rendering="crispEdges"><g stroke="${O}" stroke-width="1.5"><rect x="6" y="18" width="20" height="14" fill="#fff4d6"/><rect x="12" y="8" width="8" height="24" fill="#fff4d6"/><path d="M11 9 Q11 3 16 1 Q21 3 21 9 Z" fill="#7a2b3a"/><rect x="14" y="22" width="4" height="10" fill="#6b4226"/></g></svg></div>
        <div class="vorbei kuh"><svg viewBox="0 0 32 32" shape-rendering="crispEdges"><g stroke="${O}" stroke-width="1.5"><rect x="5" y="12" width="20" height="11" rx="2" fill="#fff"/><rect x="2" y="9" width="8" height="8" rx="2" fill="#fff"/><rect x="13" y="13" width="6" height="5" fill="${O}" stroke="none"/><path d="M8 23 V29 M12 23 V29 M19 23 V29 M23 23 V29"/><rect x="2" y="14" width="4" height="3" fill="#f59a9a" stroke="none"/></g></svg></div>
        <div class="lay masten"></div>
        <div class="sprosse"></div><div class="sprosse2"></div>
        <div class="tunnel"></div>
      </div>
      <div class="ruhe"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="10" rx="2" fill="#3f88c5" stroke="${O}" stroke-width="1.5"/><path d="M8 15 L7 19 L12 15" fill="#3f88c5" stroke="${O}" stroke-width="1.5"/><path d="M3 21 L21 3" stroke="#d63a3a" stroke-width="3"/></svg></div>
      <div class="led"><i>NÄCHSTER HALT: WIEN</i></div>
      <div class="tuer"></div>
      <div class="sitz"></div>
    </div>`,
  street: `<div class="bg bg-street">
      <svg class="dom" viewBox="0 0 60 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="#7088a8">
        <path d="M20 120 V44 L24 40 V26 L27 22 V10 L30 0 L33 10 V22 L36 26 V40 L40 44 V120 Z"/>
        <path d="M0 120 V84 L5 76 L10 84 L15 76 L20 84 V120 Z M40 120 V84 L45 76 L50 84 L55 76 L60 84 V120 Z"/></g>
        <path d="M2 96 l4 -6 l4 6 l4 -6 l4 6 M42 96 l4 -6 l4 6 l4 -6 l4 6" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/></svg>
      <div class="haus h1"><div class="fen"></div></div>
      <div class="haus h2"><div class="fen"></div></div>
      <div class="haus h3"><div class="fen"></div></div>
      <div class="haus h4"><div class="fen"></div></div>
      <div class="gasse">SCHLAWINERGASSE</div>
      <div class="bim"><svg viewBox="0 0 150 40" preserveAspectRatio="none" shape-rendering="crispEdges"><g stroke="${O}" stroke-width="2"><path d="M60 8 L70 1 H84" fill="none"/><rect x="2" y="8" width="146" height="26" rx="5" fill="#fff"/><rect x="2" y="21" width="146" height="13" fill="#d63a3a"/><g fill="#9fd3ff"><rect x="8" y="11" width="16" height="10"/><rect x="28" y="11" width="16" height="10"/><rect x="48" y="11" width="16" height="10"/><rect x="86" y="11" width="16" height="10"/><rect x="106" y="11" width="16" height="10"/><rect x="126" y="11" width="16" height="10"/></g><rect x="68" y="11" width="14" height="22" fill="#f1e4c8"/><circle cx="26" cy="35" r="4" fill="${O}"/><circle cx="124" cy="35" r="4" fill="${O}"/></g></svg></div>
      <div class="wurst"><div class="markise"></div><i class="dampf"></i><i class="dampf d2"></i><i class="dampf d3"></i><div class="tafel">KÄSEKRAINER<br>4,90</div></div>
      <div class="mist"></div>
      <div class="gehsteig"></div>
      <div class="kanal"></div>
      <div class="karton"></div>
    </div>`,
  /* In der Bim (v3.4): Wiener Rot-Weiß, Fensterband mit durchlaufender Häuserzeile, Halteschlaufen, Entwerter */
  bim: `<div class="bg bg-bim ruckel">
      <div class="boden"></div>
      <div class="fenster"><div class="lay haeuser"></div><i class="holm"></i><i class="holm h2"></i><i class="holm h3"></i></div>
      <div class="led"><i>LINIE 12 · NÄCHSTER HALT: 4. STOCK (KEIN LIFT)</i></div>
      <div class="rail"></div>
      <div class="schlaufe"></div><div class="schlaufe l2"></div><div class="schlaufe l3"></div><div class="schlaufe l4"></div><div class="schlaufe l5"></div>
      <div class="bsitz"></div><div class="bsitz s2"></div>
      <div class="stange"></div><div class="stange st2"><div class="entwerter"></div></div>
    </div>`,
  stairs: `<div class="bg bg-stairs">
      <div class="fliesen"></div>
      <div class="stock">4. STOCK (KEIN LIFT)</div>
      <div class="swin"></div><div class="sims"></div>
      <div class="doorway"><div class="inside"></div><div class="cs-eye"></div><div class="door"><div class="schild">ADRIAN &amp; CHRISTINA</div><div class="spion"></div><div class="knauf"></div></div><div class="cs-hand"></div></div>
      <div class="matte">BITTE ARGUMENTE ABSTREIFEN</div>
    </div>`,
  living: `<div class="bg bg-living">
      <div class="brays"></div>
      <div class="regal"></div>
      <div class="buch">RHETORIK</div>
      <div class="pokal"><svg viewBox="0 0 20 22" shape-rendering="crispEdges"><g stroke="${O}" stroke-width="1.5" fill="#f5c542"><path d="M5 2 H15 V8 Q15 13 10 13 Q5 13 5 8 Z"/><path d="M5 4 H2 V7 Q2 9 5 9 M15 4 H18 V7 Q18 9 15 9" fill="none"/><rect x="9" y="13" width="2" height="4"/><rect x="6" y="17" width="8" height="3"/></g></svg></div>
      <div class="postit">Sei lieb zu ihr! – C.</div>
      <div class="lwin"></div>
      <div class="kueche"></div>
      <div class="couch"></div>
      <div class="pflanze"><svg viewBox="0 0 64 64" shape-rendering="crispEdges"><g stroke="${O}" stroke-width="2"><path d="M32 40 Q14 30 10 12 Q26 18 32 40 Z" fill="#4caf6a"/><path d="M32 40 Q50 28 56 10 Q38 18 32 40 Z" fill="#3e9a5a"/><path d="M32 40 Q30 20 34 4 Q40 22 32 40 Z" fill="#5cc27a"/><path d="M20 40 H44 L40 62 H24 Z" fill="#c8693a"/></g></svg></div>
      <div class="flipc" data-p="1">${FLIPCHART}</div>
      <div class="teppich"></div>
      <div class="hantel"></div>
      <div class="tisch"></div>
    </div>`,
  finale: `<div class="bg bg-finale"><div class="rays"><i></i></div><div class="spot"></div><div class="ffenster"></div><div class="fsims"></div></div>`
};

/* =====================================================================
   SPIELLOGIK (rein, ohne DOM – auch in node testbar)
   ===================================================================== */

function fillText(s, vars) {
  return String(s).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] !== undefined && vars[k] !== null) ? vars[k] : '');
}

/* Schaden = ceil(B × F × GegnerMaxHP / 10000); B = 45 (stark) / 34 (schwach),
   F = Wirkungsfaktor in Prozent (enemy.mult[atk], sonst 100). Ganzzahlig gerechnet. */
function playerDamage(enemy, idx, atk) {
  const f = (enemy.mult && atk && enemy.mult[atk]) || 100;
  return Math.ceil((idx === 0 ? 45 : 34) * f * enemy.hp / 10000);
}

/* Varianten je Bim-Ergebnis: Ein Text (Story-Schritt, Abspannzeile) darf ein Objekt { def, solved, helped, toni } sein.
   key = game.bim; fehlt die Variante, gilt def. Kein Treffer (undefined) = der Eintrag entfällt für dieses Ergebnis. */
function pickVar(t, key) {
  return (t && typeof t === 'object') ? (t[key] ?? t.def) : t;
}

/* Bim-Rätsel: die Regel. In Ordnung = die Buchstaben springen im ABC nie zurück (gleiche Nachbarn erlaubt). */
function inOrder(w) {
  for (let i = 1; i < w.length; i++) if (w[i] < w[i - 1]) return false;
  return true;
}
/* Urteil zu einem Schein der Tafel, z. B. „KLO: in Ordnung. Ja, wirklich. …“ */
function bimVerdict(w) {
  return fillText(BIM.text.verdict[inOrder(w) ? 0 : 1], { W: w, S: BIM.say[w] });
}
/* Prüfung: bestanden, wenn genau die Scheine des Satzes gewählt sind, die in Ordnung sind (Mengen-Vergleich) */
function bimExamOk(setIdx, picked) {
  const want = BIM.exam[setIdx].filter(inOrder), got = new Set(picked);
  return got.size === want.length && want.every(w => got.has(w));
}
/* Meisterstück: neue Sitzreihe, in der die Plätze i und j getauscht sind */
function bimSwap(seats, i, j) {
  const s = seats.slice();
  s[i] = seats[j]; s[j] = seats[i];
  return s;
}

/* Level sind rein kosmetisch: Start-Lv. + eigene Aufstiege dieses Kindes */
function displayLevel(teamKey, ups) { return TEAM[teamKey].lv + (ups || 0); }

function newBattle(enemyKey, teamKey, ups) {
  const e = ENEMIES[enemyKey], p = TEAM[teamKey] || HERO; // Endkampf: Stefanie selbst
  return {
    e: e, p: p, eHP: e.hp, pHP: p.hp, bonus: false, eTurn: 0, round: 0, turns: 0, over: false, result: null,
    lv: p.lv + (ups || 0), pStatus: p.status || null, effShown: {},
    perplexLast: false, used: {}, eShown: {}, padded: false, trotzShown: false, clampShown: false,
    misses: 0
  };
}

/* Unterzeile eines Attacken-Buttons (Rangfolge laut Spec §3.3) */
function subLine(st, idx) {
  // Endkampf: Unterzeilen pro Runde aus dem Skript (werden von Runde zu Runde hoffnungsloser)
  if (st.e.scripted) return st.e.script[Math.min(st.round, st.e.script.length - 1)].sub[idx];
  const atk = st.p.attacks[idx];
  if (idx === 1 && st.perplexLast) return TEXT.subTrick;
  if (st.effShown[atk]) return ((st.e.mult && st.e.mult[atk]) || 100) > 100 ? TEXT.subEffUp : TEXT.subEffDown;
  return idx === 0 ? TEXT.subStrong : TEXT.subWeak;
}

/* Ein Spielerzug inkl. Gegnerantwort. Liefert Ereignisliste für die Engine.
   Ereignisse: {say[,auto][,label]} {anim[,round][,val]} {hp,val} {fx,by[,round]} {status,val} {dmg,val[,size]} {sub,val} {low}
   Zuschauer-Couch im Endkampf: {anim:'fans', val:'duck'|'gasp'|'cheer'} */
function battleTurn(st, idx) {
  const ev = [];
  const v = { P: st.p.short, G: st.e.name };
  const atkName = st.p.attacks[idx];
  st.turns++;

  if (st.e.scripted) {
    // Endkampf Stefanie gegen Adrian: alles geskriptet. Kein PERPLEX, keine Talente, kein Clamp.
    // Das Status-Etikett bleibt stehen, bis das Skript ein neues setzt (MÜDE → GENERVT → SPRACHLOS).
    const r = st.round;
    const sc = st.e.script[r];
    const dmg = st.e.bounceDmg[r];
    ev.push({ say: fillText(TEXT.playerAttack, { P: v.P, A: atkName }), auto: true });
    ev.push({ fx: atkName, by: 'p', round: r });
    ev.push({ anim: 'playerAttack' });
    if (sc.preAnim) ev.push({ anim: sc.preAnim });
    if (sc.preAnim === 'hope') ev.push({ anim: 'fans', val: 'gasp' });
    (sc.pre || []).forEach(t => ev.push({ say: fillText(t, v) }));
    st.eHP -= dmg;
    ev.push({ dmg: 'e', val: dmg });
    ev.push({ anim: dmg ? 'enemyHit' : 'enemyBlock' });
    ev.push({ hp: 'e', val: st.eHP });
    // Adrian reagiert in jeder Runde auf die gewählte Attacke
    ev.push({ say: fillText(st.e.bounceBy[r][atkName], v) });
    (sc.post || []).forEach(t => ev.push({ say: fillText(t, v) }));
    const atk = st.e.attacks[sc.atk].name;
    ev.push({ say: fillText(TEXT.enemyAttack, { G: v.G, A: atk }), auto: true });
    ev.push({ fx: atk, by: 'e', round: r });
    ev.push({ anim: 'enemyAttack', round: r });
    const hp = Math.round(sc.f * st.p.hp / 100);
    ev.push({ dmg: 'p', val: st.pHP - hp });
    st.pHP = hp;
    ev.push({ anim: 'fans', val: 'duck' }); // läuft gleichzeitig mit dem Treffer
    ev.push({ anim: 'playerHit' });
    ev.push({ hp: 'p', val: st.pHP });
    if (sc.status) { st.pStatus = sc.status; ev.push({ status: 'p', val: sc.status }); }
    ev.push({ say: fillText(sc.text, v), label: atk });
    (sc.after || []).forEach(a => ev.push({ say: fillText(a.say, v), label: a.label }));
    if (st.pHP > 0 && st.pHP * 5 < st.p.hp) ev.push({ low: true });
    st.round++;
    if (st.round >= 4) {
      ev.push({ anim: 'playerKO' });
      ev.push({ anim: 'fans', val: 'cheer' });
      st.over = true; st.result = 'lose';
    }
    return ev;
  }

  // Talent TROTZ: unter 50 % HP zu Beginn des eigenen Zugs
  const trotz = st.p.talent === 'trotz' && st.pHP * 2 < st.p.hp;
  const firstTrotz = trotz && !st.trotzShown;
  if (firstTrotz) st.trotzShown = true;
  if (st.pStatus || firstTrotz) {
    st.pStatus = null; // GRÜN endet; TROTZIG bleibt bis Kampfende
    ev.push({ status: 'p', val: st.trotzShown ? TEXT.trotzLabel : null });
  }
  // Ansage ohne Tap; beim ersten TROTZ-Zug trägt sie das Talent gleich mit
  ev.push({ say: fillText(firstTrotz ? TEXT.trotzig : TEXT.playerAttack, { P: v.P, A: atkName }), auto: true });
  ev.push({ fx: atkName, by: 'p' });
  ev.push({ anim: 'playerAttack' });

  const f = (st.e.mult && st.e.mult[atkName]) || 100;
  let dmg = playerDamage(st.e, idx, atkName);
  if (trotz) dmg = Math.ceil(dmg * 13 / 10);
  st.eHP = Math.max(0, st.eHP - dmg);
  const ko = st.eHP <= 0;
  if (ko) ev.push({ anim: 'finisher' });
  const size = (ko || trotz || f > 100) ? 'big' : (f < 100 ? 'small' : null);
  const de = { dmg: 'e', val: dmg }; if (size) de.size = size;
  ev.push(de);
  ev.push({ anim: 'enemyHit' });
  ev.push({ hp: 'e', val: st.eHP });
  // Schwache Attacke: PERPLEX – aber nie in zwei Spielerzügen hintereinander
  if (idx === 1 && !ko) {
    if (!st.perplexLast) { st.bonus = true; st.perplexLast = true; ev.push({ status: 'e', val: TEXT.perplex }); }
    else st.perplexLast = false;
  } else st.perplexLast = false;
  const n = st.used[atkName] || 0;
  st.used[atkName] = n + 1;

  if (ko) {
    // K.-o.-Treffer: weder Treffertext noch Wirkungs-Meldung
    ev.push({ anim: 'enemyKO' });
    ev.push({ say: fillText(TEXT.defeated, v), auto: true });
    st.over = true; st.result = 'win';
    return ev;
  }

  if (st.e.eff && st.e.eff[atkName] && !st.effShown[atkName]) {
    // Die Wirkungs-Meldung ersetzt beim ersten Mal den Treffertext
    st.effShown[atkName] = true;
    ev.push({ say: st.e.eff[atkName] });
    ev.push({ sub: idx, val: f > 100 ? TEXT.subEffUp : TEXT.subEffDown });
  } else {
    const variants = [].concat(st.e.hit[atkName]);
    ev.push({ say: fillText(variants[n % variants.length], v) });
  }

  const ea = st.e.attacks[st.eTurn % 2];
  st.eTurn++;
  ev.push({ say: fillText(TEXT.enemyAttack, { G: v.G, A: ea.name }), auto: true });
  if (st.bonus) {
    st.bonus = false;
    ev.push({ anim: 'enemyMiss' });
    ev.push({ anim: 'playerDodge' });
    ev.push({ say: fillText(st.misses % 2 ? TEXT.miss2 : TEXT.miss, v), label: ea.name });
    st.misses++;
    ev.push({ status: 'e', val: st.e.status });
  } else {
    ev.push({ fx: ea.name, by: 'e' });
    ev.push({ anim: 'enemyAttack' });
    // Talent WINDELPOLSTER: der erste Treffer pro Kampf wird halbiert
    let d = ea.dmg, pad = false;
    if (st.p.talent === 'polster' && !st.padded) { st.padded = true; pad = true; d = Math.ceil(d / 2); }
    let hp = st.pHP - d, clamped = false;
    if (hp < 1) { hp = 1; clamped = true; }
    const dp = { dmg: 'p', val: st.pHP - hp }; if (pad) dp.size = 'small';
    ev.push(dp);
    st.pHP = hp;
    ev.push({ anim: 'playerHit' });
    ev.push({ hp: 'p', val: st.pHP });
    if (ea.green) { st.pStatus = TEXT.green; ev.push({ status: 'p', val: TEXT.green }); }
    // Windelpolster: die Polster-Seite ersetzt den Effekttext der Gegner-Attacke
    // Zweiter Treffer derselben Gegner-Attacke bekommt den zweiten Text (text2), danach wieder reihum
    const shown = st.eShown[ea.name] || 0;
    if (!pad) st.eShown[ea.name] = shown + 1;
    ev.push({ say: pad ? TEXT.polster : fillText((shown % 2 && ea.text2) || ea.text, v), label: ea.name });
    if (clamped && !st.clampShown) { st.clampShown = true; ev.push({ say: fillText(TEXT.clamp, v) }); }
    if (st.pHP * 5 < st.p.hp) ev.push({ low: true });
  }
  return ev;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TEXT, TEAM, HERO, ENEMIES, SCENES, CHAPTERS, VOUCHER, CREDITS, FLOW, LOOT, SPR, BG, fillText, playerDamage, displayLevel, newBattle, subLine, battleTurn,
    BIM, pickVar, inOrder, bimVerdict, bimExamOk, bimSwap };
}

/* =====================================================================
   ENGINE (DOM)
   ===================================================================== */

if (typeof document !== 'undefined') (function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  let paused = false;
  let typing = false, finishType = null, pending = null, typeTimer = null, skipper = null;
  let activeButtons = [];
  let drizzle = null, drizzleStart = null, drizzleEnd = null;
  let pKeyCur = null;
  function newGame(done) {
    // bim: Ergebnis der Bim-Szene ('solved' | 'helped' | 'toni'), bimPrev: das des vorigen Durchgangs, ticketOk: Strafzettel gezwickt
    return { wins: 0, loot: [], pieped: false, last: null, done: !!done,
      lv: { alma: 0, toni: 0 }, hpLeft: { alma: TEAM.alma.hp, toni: TEAM.toni.hp },
      bim: null, bimPrev: null, ticketOk: false };
  }
  let game = newGame(false);

  /* ---------- Hilfen ---------- */
  function sleep(ms) {
    return new Promise(res => {
      let left = ms, last = performance.now();
      (function tick() {
        const now = performance.now();
        if (!paused) left -= now - last;
        last = now;
        if (left <= 0) res(); else setTimeout(tick, Math.min(left, 50));
      })();
    });
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function other(k) { return k === 'alma' ? 'toni' : 'alma'; }
  function showScreen(id) { $$('.screen').forEach(s => s.classList.toggle('active', s.id === id)); }
  function setChapter(ch) { if (ch) $('#stage').dataset.ch = ch; }
  async function fadeOut() { $('#fade').classList.add('on'); await sleep(400); }
  async function fadeIn() { $('#fade').classList.remove('on'); await sleep(400); }
  // soft = gedämpfter Blitz (Standardtreffer); voll nur, wo er etwas bedeutet
  async function flash(soft) {
    const f = $('#flash'); f.classList.remove('on'); f.classList.toggle('soft', !!soft); void f.offsetWidth; f.classList.add('on');
    await sleep(150); f.classList.remove('on');
  }
  async function flashTwice() {
    const f = $('#flash');
    for (let i = 0; i < 2; i++) {
      f.classList.add('hard'); await sleep(80);
      f.classList.remove('hard'); await sleep(80);
    }
  }
  async function animate(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    await sleep(ms); el.classList.remove(cls);
  }
  function addEl(parent, cls, html) {
    const d = document.createElement('div');
    d.className = cls; if (html) d.innerHTML = html;
    parent.appendChild(d);
    return d;
  }
  function btnHTML(label, sub) { return '<span class="bl">' + esc(label) + '</span>' + (sub ? '<small>' + esc(sub) + '</small>' : ''); }
  /* Wartet auf einen von mehreren Buttons; liefert den Index. */
  function waitButtons(btns) {
    return new Promise(res => {
      const t0 = performance.now();
      const hs = btns.map((b, i) => {
        const h = e => {
          e.stopPropagation();
          if (paused || performance.now() - t0 < 250) return;
          btns.forEach((x, j) => x.removeEventListener('click', hs[j]));
          activeButtons = [];
          res(i);
        };
        b.addEventListener('click', h);
        return h;
      });
      activeButtons = btns;
    });
  }
  /* Automatische Pause, die ein Tap abkürzen darf (Kapitelkarte, Abspann). */
  function waitSkippable(ms) {
    return new Promise(res => {
      let done = false;
      const t0 = performance.now();
      const fin = () => { if (done) return; done = true; skipper = null; res(); };
      skipper = () => { if (performance.now() - t0 > 250) fin(); };
      sleep(ms).then(fin);
    });
  }

  /* ---------- Uhr und Beutel ---------- */
  function hud(clock, bag) {
    const g = $('#screen-game');
    g.classList.toggle('hud-clock', !!clock);
    g.classList.toggle('hud-bag', !!bag);
  }
  /* Die Wanduhr im Schlafzimmer folgt der Uhr-Plakette (ohne Wert: CSS-Standard 07:41). */
  function setWallClock(v) {
    const s = $('#stage').style;
    const p = v ? v.split(':') : [];
    if (p.length < 2) { s.removeProperty('--hh'); s.removeProperty('--mm'); return; }
    const h = +p[0], m = +p[1];
    s.setProperty('--hh', (h % 12 * 30 + m / 2) + 'deg');
    s.setProperty('--mm', (m * 6) + 'deg');
  }
  function setClock(v, blink) {
    const c = $('#clock');
    setWallClock(v);
    if (!v) { c.textContent = ''; $('#screen-game').classList.remove('hud-clock'); return; }
    const changed = c.textContent !== v;
    c.textContent = v;
    $('#screen-game').classList.add('hud-clock');
    if (blink && (changed || blink === 'force')) { c.classList.remove('blink'); void c.offsetWidth; c.classList.add('blink'); }
  }
  function renderBag() {
    // Platz 2 (Strafzettel) trägt nach dem Bim-Rätsel ein goldenes ✓: Benno hat ihn „IN ORDNUNG“ gezwickt
    $('#bag').innerHTML = LOOT.map((k, i) => game.loot.indexOf(k) >= 0
      ? '<div class="slot' + (i === 1 && game.ticketOk ? ' ok' : '') + '">' + SPR[k] + '</div>'
      : '<div class="slot empty">' + (i === 3 ? '?' : SPR[k]) + '</div>').join('');
  }
  async function lootFly(k) {
    const run = game;
    if (game.loot.indexOf(k) < 0) game.loot.push(k);
    const i = LOOT.indexOf(k), wrap = $('#scenewrap'), slot = $$('#bag .slot')[i];
    if (slot && !reduced) {
      const wr = wrap.getBoundingClientRect(), sr = slot.getBoundingClientRect();
      const x = sr.left - wr.left, y = sr.top - wr.top;
      const el = addEl(wrap, 'lootfly', SPR[k]);
      el.style.left = x + 'px'; el.style.top = y + 'px';
      el.style.setProperty('--fx', (wr.width / 2 - x - 11) + 'px');
      el.style.setProperty('--fy', (wr.height * 0.46 - y - 11) + 'px');
      await sleep(1500);
      el.remove();
    }
    if (run !== game) return;
    renderBag();
    const s = $$('#bag .slot')[i]; if (s) s.classList.add('got');
  }

  /* ---------- Textbox ---------- */
  function resetTextbox() {
    const tb = $('#textbox');
    tb.classList.remove('choice', 'single');
    $('#tb-label').textContent = '';
    $('#tb-label').dataset.sp = '';
    $('#tb-typed').textContent = '';
    $('#tb-ghost').textContent = '';
    $('#tb-arrow').classList.add('hidden');
    $('#tb-buttons').innerHTML = '';
  }
  function setTalking(speaker, on) {
    if (!speaker) return;
    const a = $('#scene [data-id="' + speaker.toLowerCase() + '"]');
    if (a) a.classList.toggle('talk', on);
  }
  /* opts: auto (schnell, kein Tap, 200 ms Nachlauf) · dots · nowait (schnell, kein Pfeil, wartet auf nichts – die Zeile bleibt
     stehen, bis die nächste kommt) · who (Figur, die spricht, wenn das Etikett sie nicht nennt, z. B. „???“ → benno) */
  function say(speaker, text, opts) {
    if (typing && finishType) finishType(); // läuft noch eine Zeile (nowait), endet sie sofort
    resetTextbox();
    const label = $('#tb-label');
    label.textContent = speaker || '';
    label.dataset.sp = speaker || '';
    const typed = $('#tb-typed'), ghost = $('#tb-ghost'), arrow = $('#tb-arrow');
    const chars = Array.from(text);
    const who = (opts && opts.who) || speaker;
    let i = 0;
    setTalking(who, true);
    return new Promise(res => {
      typing = true;
      ghost.textContent = text;
      const done = () => {
        clearTimeout(typeTimer);
        typing = false; finishType = null;
        typed.textContent = text; ghost.textContent = '';
        setTalking(who, false);
        if (opts && opts.nowait) { res(); return; }
        if (opts && opts.auto) {
          // Automatische Zeile: kein Pfeil, kein Tap – bleibt stehen, bis die nächste Seite kommt
          sleep(200).then(res);
          return;
        }
        if (opts && opts.dots) {
          // Punkte tippen nach, dann geht es von selbst weiter (Eingabe gesperrt)
          (async () => {
            for (let d = 0; d < 3; d++) { await sleep(400); typed.textContent += ' .'; }
            await sleep(300);
            res();
          })();
          return;
        }
        arrow.classList.remove('hidden');
        pending = () => { pending = null; arrow.classList.add('hidden'); res(); };
      };
      finishType = done;
      const tick = opts && (opts.auto || opts.nowait) ? 9 : 16;
      const step = () => {
        if (paused) { typeTimer = setTimeout(step, 60); return; }
        i++;
        typed.textContent = chars.slice(0, i).join('');
        ghost.textContent = chars.slice(i).join('');
        if (i >= chars.length) done(); else typeTimer = setTimeout(step, tick);
      };
      typeTimer = setTimeout(step, tick);
    });
  }
  /* items: Strings oder {label, sub, cls}; speaker (optional) = Etikett, wenn eine Figur die Frage stellt */
  function choose(items, prompt, speaker) {
    if (typing && finishType) finishType();
    resetTextbox();
    if (speaker) { $('#tb-label').textContent = speaker; $('#tb-label').dataset.sp = speaker; }
    const tb = $('#textbox');
    tb.classList.add('choice');
    tb.classList.toggle('single', !prompt);
    $('#tb-prompt').textContent = prompt || '';
    const box = $('#tb-buttons');
    return new Promise(res => {
      const t0 = performance.now();
      const btns = items.map((it, i) => {
        if (typeof it === 'string') it = { label: it };
        const b = document.createElement('button');
        b.className = 'btn' + (it.cls ? ' ' + it.cls : ''); b.type = 'button';
        b.innerHTML = btnHTML(it.label, it.sub);
        b.addEventListener('click', e => {
          e.stopPropagation();
          if (paused || performance.now() - t0 < 250) return;
          activeButtons = [];
          resetTextbox();
          res(i);
        });
        box.appendChild(b);
        return b;
      });
      activeButtons = btns;
    });
  }
  function onTap() {
    if (paused) return;
    if (skipper) { skipper(); return; }
    if (typing && finishType) { finishType(); return; }
    if (pending) pending();
  }

  /* ---------- Szenen ---------- */
  function setFace(el, mood) {
    if (!el) return;
    el.classList.remove('face-hit', 'face-ko', 'face-joy');
    if (mood && mood !== 'idle') el.classList.add('face-' + mood);
  }
  function actorHTML(a) {
    const key = a.sprite, id = a.id;
    return '<div class="actor spr' + (a.nobreath ? '' : ' breath') + (a.cls ? ' ' + a.cls : '') + (a.hidden ? ' gone' : '') +
      '" data-id="' + id + '" style="left:' + a.x + '%;bottom:' + a.y + '%;height:' + a.h + '%"><div class="in">' + SPR[key] + '</div></div>';
  }
  function setScene(sc, pKey) {
    const el = $('#scene');
    $$('.lootfly').forEach(e => e.remove()); // ein Beute-Flug der vorigen Szene fliegt nicht ins neue Bild
    el.className = '';
    el.innerHTML = BG[sc.bg] + (sc.extra || '') + '<div class="tint"></div>' + (sc.actors || []).map(a => actorHTML(a)).join('');
    setChapter(sc.ch);
    if (sc.hud === false) hud(false, false);
    else { hud(!!sc.clock, true); renderBag(); setClock(sc.clock || null, false); }
  }
  const actor = id => $('#scene [data-id="' + id + '"]');
  function emote(id, sym) {
    const a = actor(id); if (!a) return;
    const e = addEl(a, 'emote', EMOTE[sym] || esc(sym));
    sleep(900).then(() => e.remove());
  }

  const FX = {
    dots: () => {},
    enter: id => { const a = actor(id); if (a) a.classList.remove('gone'); },
    exit: id => { const a = actor(id); if (a) a.classList.add('exit'); },
    exitL: id => { const a = actor(id); if (a) a.classList.add('exitL'); },
    hide: id => { const a = actor(id); if (a) a.classList.add('hid'); },
    flip: id => { const a = actor(id); if (a) a.classList.toggle('flip'); },
    hop: id => { animate(actor(id), 'hop', 900); },
    lookup: id => { const a = actor(id); if (a) a.classList.add('lookup'); },
    lookdown: id => { const a = actor(id); if (a) a.classList.remove('lookup'); },
    mood: (id, m) => setFace(actor(id), m),
    // Adrians Posen: pose:adrian:flex (Doppelbizeps) / pose:adrian:idle
    pose: (id, p) => { const a = actor(id); if (a) a.classList.toggle('pose-flex', p === 'flex'); },
    flexonce: id => { animate(actor(id), 'pose-flex', 800); },
    // move:figur:couch – die Figur hüpft auf ihren Platz auf der Couch und bleibt dort sitzen
    move: async (id, where) => {
      const a = actor(id), c = where === 'couch' && COUCH[id];
      if (!a || !c) return;
      a.style.left = c.x + '%'; a.style.bottom = c.y + '%'; a.style.height = c.h + '%';
      animate(a, 'hop', 900);
      await sleep(reduced ? 0 : 250);
    },
    emote: (id, sym) => emote(id, sym),
    clock: (h, m) => setClock(h + ':' + m, true),
    clockblink: () => setClock($('#clock').textContent, 'force'),
    loot: k => { lootFly(k); },
    ring: () => {
      const w = actor('wecker'); if (!w) return;
      w.classList.add('ringing');
      if (!$('.rrring', w)) w.insertAdjacentHTML('beforeend', '<span class="rrring">RRRING!</span>');
    },
    stopRing: () => {
      const w = actor('wecker'); if (!w) return;
      w.classList.remove('ringing');
      const r = $('.rrring', w); if (r) r.remove();
    },
    wake: async () => {
      const a = actor('stefanie'); if (!a) return;
      $('.in', a).innerHTML = SPR.stefanie;
      a.classList.add('breath');
      a.style.left = '2%'; a.style.bottom = '0%'; a.style.height = '62%';
      await animate(a, 'pop', 300);
    },
    quake: () => { animate($('#scene'), 'quake', 700); },
    curtain: () => { animate($('#scene .vorhang'), 'flutter', 700); },
    keyflash: () => { animate(actor('key'), 'keyflash', 900); },
    tunnel: async () => {
      const s = $('#scene');
      s.classList.add('tunnel-on', 'dark');
      await sleep(600);
      s.classList.remove('tunnel-on');
    },
    light: () => { $('#scene').classList.remove('dark'); },
    bow: async id => { await animate(actor(id), 'bow', 800); },
    slit: async () => { $('#scene').classList.add('slit'); await sleep(700); },
    openDoor: async () => {
      const s = $('#scene');
      s.classList.remove('slit'); s.classList.add('dooropen');
      await sleep(900);
      await fadeOut();
      setScene(SCENES.wohnung.after, pKeyCur);
      await fadeIn();
    },
    shakeMore: () => { const g = $('#scene .gift'); if (g) g.classList.add('more'); },
    wait: async ms => { await sleep(+ms); },
    // Bim: Tonis Furzkanone in groß – Knall-Blase über Toni, sieben wachsende Wolken zum Herrn, Druckwelle bei ihm
    // (entfällt bei reduzierter Bewegung)
    furz: async () => {
      fxPart({ at: [45, 70], move: 'grow', dur: 900, html: '<b class="fx-shout furz">PFFFRRT!</b>' });
      for (let i = 0; i < 7; i++) {
        fxPart({ at: [45, 87], to: [79, 56 + (i % 3) * 6], move: 'puff', s0: .6, s1: 1.6 + i * .28, dur: 520, delay: i * 70, html: '<i class="fx-cloud"></i>' });
      }
      fxPart({ at: [79, 60], move: 'wave', s1: 3.2, dur: 600, delay: 470, html: '<i class="fx-cloud death"></i>' });
      await sleep(reduced ? 0 : 620);
    },
    weg: id => { const a = actor(id); if (a) a.classList.add('weg'); },
    gerade: id => { const a = actor(id); if (a) { a.classList.remove('wirr', 'zange'); a.classList.add('gerade'); } },
    // Benno entwertet den Strafzettel: goldenes ✓ auf Platz 2 im Beutel
    zwick: () => {
      game.ticketOk = true; renderBag();
      const s = $$('#bag .slot')[1]; if (s) s.classList.add('got');
      emote('benno', '✓');
    }
  };
  async function runFx(fx) {
    if (!fx) return;
    for (const f of [].concat(fx)) {
      const parts = f.split(':');
      const fn = FX[parts[0]];
      if (fn) await fn(parts[1], parts[2]);
    }
  }
  /* Schritt: [Sprecher, Text, Effekte, Optionen für say()] oder ['?', Frage, Knöpfe, Zweige].
     Text/Frage dürfen Varianten je Bim-Ergebnis sein (pickVar); ohne Text entfällt der Schritt samt Effekten. */
  async function runSteps(steps, vars) {
    for (const st of steps) {
      const t = pickVar(st[1], game.bim);
      if (!t) continue;
      if (st[0] === '?') {
        const i = await choose(st[2], t);
        await runSteps(st[3][i], vars);
        continue;
      }
      await runFx(st[2]);
      await say(st[0], fillText(t, vars), Object.assign({ dots: [].concat(st[2] || []).indexOf('dots') >= 0 }, st[3]));
    }
  }
  async function story(sc, pKey) {
    await fadeOut();
    showScreen('screen-game'); resetTextbox();
    setScene(sc, pKey);
    await fadeIn();
    await runSteps(sc.steps, pKey ? { P: TEAM[pKey].short, Q: TEAM[other(pKey)].short } : {});
  }

  /* ---------- Bim: Szene und Rätsel „IN ORDNUNG – Die Wortkontrolle“ ---------- */
  async function bim() {
    const sc = SCENES.bim;
    await story(sc, null);
    let res = await choose(sc.ask[2].map(l => ({ label: l, cls: 'say' })), sc.ask[1], sc.ask[0]) === 0 ? null : 'toni';
    if (!res) {
      await runSteps(sc.yes);
      res = await bimPuzzle();
      if (res === 'toni') await runSteps(sc.quit);
    }
    game.bim = res;
    await runSteps(res === 'toni' ? sc.toni : sc.out);
  }
  /* Das Rätsel läuft als Overlay #bimwrap im Szenenbild; die Textbox darunter zeigt Urteile und Seiten.
     Vier Phasen: tafel (Regel entdecken) → pruef (anwenden) → meister (herstellen) → frage (die versteckte Ebene).
     Liefert 'solved', 'helped' (Regel per Tipp 4 aufgelöst) oder 'toni' (Dauer-Ausgang).
     Tipp-Sicherheit: Jeder Klick im Overlay läuft über einen einzigen Handler und zählt nur, solange die Schleife
     auf eine Eingabe wartet; während Tipp-Seiten und Rückfragen ist das Overlay gesperrt (Taps gehen an die Textbox). */
  async function bimPuzzle() {
    const T = BIM.text, Q = T.who;
    const S = { phase: 'tafel', punched: new Set(BIM.pre), taps: 0, fails: 0, tip: 0, revealed: false, tried: false,
      examSet: game.bimPrev ? 1 : 0, picked: new Set(), gagDone: false,
      seats: BIM.master.split(''), sel: -1, swaps: 0, mTip: 0, gone: new Set(), bang: false };
    const wrap = addEl($('#scenewrap'), 'lock', '<div class="bim-bar"><div class="bim-kopf wirr">' + HEAD.benno + '</div>' +
      '<div class="bim-titel"></div><div class="bim-btns"></div></div><div class="bim-grid"></div>');
    wrap.id = 'bimwrap';
    const kopf = $('.bim-kopf', wrap), bar = $('.bim-btns', wrap), grid = $('.bim-grid', wrap);
    let waiter = null, t0 = 0, line = 0, last = null, alive = true, res = null, glideNo = 0;

    const lock = () => { wrap.classList.add('lock'); activeButtons = []; };
    // Freigabe mit 250-ms-Schutz; Tasten 1/2/3 = Knopfleiste, in der Schlussfrage = die drei Karten
    const arm = () => {
      wrap.classList.remove('lock'); t0 = performance.now();
      activeButtons = S.phase === 'frage' ? $$('.bc', grid) : $$('.btn', bar);
    };
    const page = (sp, text) => say(sp, text, { who: sp === Q ? 'benno' : '' });
    // Dauerzeile ohne Tipp-Pflicht; die letzte wird gemerkt und nach einer verneinten Rückfrage wieder gezeigt
    const tell = (sp, text) => { last = [sp, text]; line++; say(sp, text, { nowait: true, who: sp === Q ? 'benno' : '' }); };
    const react = ok => { if (!reduced) animate(kopf, ok ? 'nick' : 'schuettel', 300); };
    const klar = () => { kopf.classList.remove('wirr'); kopf.classList.add('gerade'); };
    const bang = on => { S.bang = on; const b = $('[data-a="tipp"]', bar); if (b) b.classList.toggle('bang', on); };
    const blink = ws => ws.forEach(w => { animate($('[data-w="' + w + '"]', grid), 'blink', 900); });
    const next = () => new Promise(r => { waiter = r; });
    wrap.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('button');
      if (!b || b.disabled || paused || !waiter || wrap.classList.contains('lock') || performance.now() - t0 < 250) return;
      const w = waiter; waiter = null;
      w(b.dataset);
    });

    const btn = (a, label, cls) => '<button type="button" class="btn' + (cls ? ' ' + cls : '') + '" data-a="' + a + '">' + btnHTML(label) + '</button>';
    const title = () => {
      $('.bim-titel', wrap).innerHTML = '<b>' + esc(T.title[S.phase]) + '</b>' +
        (S.phase === 'tafel' ? '<small>' + esc(fillText(T.count, { n: S.punched.size, m: BIM.board.length })) + '</small>' : '');
    };
    function render() {
      const p = S.phase, toni = btn('toni', SCENES.bim.ask[2][1], 'say gag');
      grid.className = 'bim-grid ' + p;
      if (p === 'tafel') {
        grid.innerHTML = BIM.board.map(w => {
          const z = S.punched.has(w), ok = inOrder(w);
          return '<button type="button" class="bt' + (z ? ' zw ' + (ok ? 'ok' : 'no') : '') + '" data-a="word" data-w="' + w + '"><b>' + w + '</b>' +
            '<small>' + (z ? esc(ok ? T.ok : T.no) : '') + '</small></button>';
        }).join('');
        bar.innerHTML = btn('pruef', T.btn.exam, 'w1') + btn('tipp', T.btn.tip) + toni;
      } else if (p === 'pruef') {
        grid.innerHTML = BIM.exam[S.examSet].map(w => '<button type="button" class="bt" data-a="pick" data-w="' + w + '" aria-pressed="false"><b>' + w + '</b>' +
          '<small>' + esc(T.stamp) + '</small></button>').join('');
        bar.innerHTML = btn('abgeben', T.btn.submit, 'w1') + btn('zurueck', T.btn.back) + toni;
      } else if (p === 'meister') {
        grid.innerHTML = S.seats.map((c, i) => '<button type="button" class="bs" data-a="seat" data-i="' + i + '"><b>' + c + '</b></button>').join('');
        bar.innerHTML = btn('tipp', T.btn.tip) + toni;
      } else {
        grid.innerHTML = BIM.cards.map((c, i) => '<button type="button" class="bc" data-a="card" data-i="' + i + '"><i>' + (i + 1) + '</i><span>' + esc(c) + '</span></button>').join('');
        bar.innerHTML = btn('tipp', T.btn.tip);
      }
      title(); bang(S.bang);
    }
    // Schein zwicken (bleibt markiert); true, wenn er noch nicht gezwickt war
    const punch = w => {
      if (S.punched.has(w)) return false;
      S.punched.add(w);
      const b = $('[data-w="' + w + '"]', grid), ok = inOrder(w);
      b.classList.add('zw', ok ? 'ok' : 'no'); $('small', b).textContent = ok ? T.ok : T.no;
      title();
      return true;
    };
    const mark = () => $$('.bs', grid).forEach((b, i) => b.classList.toggle('sel', i === S.sel));
    /* Zwei Sitze tauschen: Die Sitze bleiben stehen, die Buchstaben (Fahrgäste) gleiten vom alten auf den neuen Platz
       (reduzierte Bewegung: sofort). Der Tausch gilt sofort, das Gleiten läuft nebenher (das Promise endet mit ihm) –
       so geht kein Tipp verloren, der währenddessen kommt, und weil kein Knopf wandert, trifft auch keiner den falschen.
       Tauscht ein Sitz erneut, während sein Buchstabe noch gleitet, beginnt das Gleiten neu (glideNo schützt das jüngste). */
    function swap(i, j) {
      const bs = $$('.bs', grid), d = bs[j].offsetLeft - bs[i].offsetLeft;
      S.seats = bimSwap(S.seats, i, j);
      [i, j].forEach(k => { $('b', bs[k]).textContent = S.seats[k]; });
      if (reduced) return Promise.resolve();
      const no = String(++glideNo);
      [[i, d], [j, -d]].forEach(([k, x]) => { bs[k].classList.remove('glide'); $('b', bs[k]).style.transform = 'translateX(' + x + 'px)'; bs[k].dataset.g = no; });
      void grid.offsetWidth;
      [i, j].forEach(k => { bs[k].classList.add('glide'); $('b', bs[k]).style.transform = ''; });
      return sleep(260).then(() => { [i, j].forEach(k => { if (bs[k].dataset.g === no) bs[k].classList.remove('glide'); }); });
    }
    async function meister() {
      S.phase = 'meister'; S.bang = false; render();
      await page(Q, T.master.intro);
      arm(); tell(Q, T.master.how);
      sleep(60000).then(() => { if (alive && S.phase === 'meister') bang(true); });
    }
    // Die Reihe ist in Ordnung: Sitze rasten nacheinander ein, dann geht es zur Schlussfrage
    async function ordnung() {
      lock();
      for (const b of $$('.bs', grid)) { b.classList.add('ok'); await sleep(reduced ? 0 : 90); }
      react(true);
      await page(Q, T.master.done);
      S.phase = 'frage'; S.bang = false; render();
      await page(Q, T.ask);
      arm();
    }
    // Rückfrage in der Textbox; bei Nein (Knopf 2) bleibt alles, wie es war
    async function confirm(q) {
      lock();
      if (await choose(q.slice(1), q[0]) === 0) return true;
      arm(); if (last) tell(last[0], last[1]);
      return false;
    }

    render();
    actor('benno').classList.add('zange'); // er zückt die Zwickzange
    await page(Q, T.intro[0]);
    blink(BIM.pre);
    await page(Q, T.intro[1]);
    last = [Q, T.intro[1]]; // bleibt stehen und kommt nach einer verneinten Rückfrage wieder
    arm();
    sleep(90000).then(() => { if (alive && S.phase === 'tafel') bang(true); });

    while (!res) {
      const a = await next(), p = S.phase;
      if (a.a === 'toni') { if (await confirm(T.quit)) res = 'toni'; }
      else if (a.a === 'word') {
        const neu = punch(a.w), v = bimVerdict(a.w);
        if (neu) S.taps++;
        react(inOrder(a.w)); tell(Q, v);
        if (neu && S.taps === 12 && !S.tried) bang(true);
        if (neu && S.punched.size === BIM.board.length) {
          // der letzte Schein: erst sein Urteil lesen lassen, dann – wenn inzwischen nichts anderes kam – der Wink zur Prüfung
          const n = line;
          sleep(500 + 54 * Array.from(v).length).then(() => { if (alive && n === line && !wrap.classList.contains('lock')) tell(Q, T.all); });
        }
      } else if (a.a === 'pruef') {
        if (S.taps < 5) tell(Q, T.early);
        else { S.tried = true; S.phase = 'pruef'; S.picked.clear(); render(); arm(); tell(Q, T.exam); }
      } else if (a.a === 'zurueck') { S.phase = 'tafel'; render(); arm(); tell(Q, T.intro[0]); }
      else if (a.a === 'pick') {
        const on = !S.picked.has(a.w), b = $('[data-w="' + a.w + '"]', grid);
        S.picked[on ? 'add' : 'delete'](a.w);
        b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on);
      } else if (a.a === 'abgeben') {
        if (!S.picked.size) { tell(Q, T.exam); continue; } // leere Abgabe zählt nicht als Versuch
        lock();
        if (bimExamOk(S.examSet, Array.from(S.picked))) {
          klar(); react(true);
          await page(Q, T.pass);
          await meister();
        } else {
          // nur bestanden / nicht bestanden – nie, welcher Schein oder wie viele
          S.fails++; react(false);
          if (S.fails === 1) await page(Q, T.fail[0]);
          await page(Q, T.fail[1]);
          if (!S.gagDone) { S.gagDone = true; await page(null, T.gag[0]); await page(Q, T.gag[1]); }
          S.examSet = 1 - S.examSet;
          if (S.fails === 2) S.bang = true;
          // zurück an die Tafel, mit ihrer Dauerzeile (sonst käme nach einer verneinten Rückfrage die Zeile der Prüfung wieder)
          S.phase = 'tafel'; render(); arm(); tell(Q, T.intro[0]);
        }
      } else if (a.a === 'tipp' && p === 'tafel') {
        bang(false);
        if (S.tip < T.tips.length) {
          const t = T.tips[S.tip++];
          if (S.tip === 2) { BIM.hint.forEach(punch); blink(BIM.hint); }
          tell(t[0], t[1]);
        } else if (await confirm(T.reveal)) {
          S.revealed = true; klar();
          await page(Q, T.solve[0]); await page(Q, T.solve[1]);
          await meister();
        }
      } else if (a.a === 'tipp' && p === 'meister') {
        bang(false);
        if (++S.mTip === 1) tell(Q, T.master.tip);
        else {
          // er setzt sie selber um: Platz für Platz der richtige Fahrgast
          lock(); S.sel = -1; mark();
          await say(Q, T.master.auto, { auto: true, who: 'benno' });
          const ziel = S.seats.slice().sort();
          for (let i = 0; i < ziel.length; i++) {
            if (S.seats[i] === ziel[i]) continue;
            await sleep(reduced ? 300 : 160);
            await swap(i, S.seats.indexOf(ziel[i], i + 1));
          }
          await ordnung();
        }
      } else if (a.a === 'tipp') tell(Q, T.askTip);
      else if (a.a === 'seat') {
        const i = +a.i, j = S.sel;
        if (j < 0 || j === i) { S.sel = j === i ? -1 : i; mark(); }
        else {
          S.sel = -1; mark(); S.swaps++;
          const g = swap(j, i); // nicht abwarten: Tipps während des Gleitens zählen
          if (inOrder(S.seats.join(''))) { await g; await ordnung(); }
          else if (S.swaps === 10) bang(true);
        }
      } else if (a.a === 'card') {
        const i = +a.i, b = $$('.bc', grid)[i];
        lock();
        if (i === BIM.cards.length - 1) {
          b.classList.add('hit'); react(true);
          await page(Q, T.answer[i]);
          res = S.revealed ? 'helped' : 'solved';
        } else {
          // kein Irrtum kostet etwas: die Karte bekommt ihr ✓ und ist gesperrt
          S.gone.add(i); b.classList.add('gone'); b.disabled = true; react(false);
          await page(Q, T.answer[i]);
          arm();
        }
      }
    }
    alive = false; activeButtons = [];
    wrap.classList.add('lock', 'out');
    await sleep(reduced ? 0 : 250);
    wrap.remove();
    return res;
  }

  /* ---------- Start ---------- */
  function renderStart() {
    const t = TEXT.start;
    // Zweiter Durchgang: Wer die Bim zuletzt per Toni verlassen hat, wird an das offene Rätsel erinnert
    const foot = !game.done ? t.footer : (game.bimPrev === 'toni' ? t.footerBim : t.footerAgain);
    const arr = Array.from(t.title);
    const logo = arr.map((ch, i) => {
      const k = i - (arr.length - 1) / 2;
      const extra = i === arr.length - 2 ? '<i class="logo-wecker">' + SPR.wecker + '</i>'
        : (i === arr.length - 1 ? '<span class="logo-z"><i>z</i><i>z</i><i>z</i></span>' : '');
      return '<span class="lt" style="--i:' + i + ';--ty:' + Math.round(k * k * 0.8) + 'px;--r:' + (k * 2).toFixed(1) + 'deg">' + esc(ch) + extra + '</span>';
    }).join('');
    $('#screen-start').innerHTML = BG.title +
      '<div class="st-top">' +
        '<div class="st-left">' +
          '<h1 class="logo" aria-label="' + esc(t.title) + '">' + (game.done ? '<span class="logo-star">★</span>' : '') + logo + '</h1>' +
          '<h2 class="sublogo">' + esc(t.subtitle) + '</h2>' +
        '</div>' +
        '<div class="st-right">' +
          '<div class="hint frame"><div class="hint-icon">' + SPR.phone + '</div><p>' + esc(t.hint) + '</p></div>' +
          '<p class="tip">' + esc(t.tip) + '</p>' +
          '<button type="button" class="btn big" id="btn-start">' + btnHTML(t.button) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="st-team"><div class="s s-alma spr">' + SPR.alma + '</div><div class="s s-stef spr">' + SPR.stefanieSleep + '</div><div class="s s-toni spr">' + SPR.toni + '</div></div>' +
      '<footer class="st-foot">' + esc(foot) + '<small>' + esc(t.copyright) + '</small></footer>';
  }
  async function startScreen() {
    setChapter('bedroom');
    renderStart();
    showScreen('screen-start');
    if ($('#fade').classList.contains('on')) await fadeIn();
    await waitButtons([$('#btn-start')]);
  }

  /* ---------- Kapitelkarte ---------- */
  async function chapterCard(n) {
    const c = CHAPTERS[n - 1];
    await fadeOut();
    setChapter(c.ch);
    const icons = ['bed', 'train', 'dom', 'door'];
    const names = ['BETT', 'ZUG', 'WIEN', 'TÜR'];
    const pts = icons.map((k, i) => '<div class="pt' + (i < n - 1 ? ' done' : '') + '" style="left:' + (i * 25) + '%">' + ICON[k] + '<span class="lb">' + names[i] + '</span></div>').join('') +
      '<div class="pt star" style="left:100%">★</div>';
    const from = Math.max(0, n - 2) * 25, to = (n - 1) * 25;
    $('#screen-card').innerHTML =
      '<p class="cc-k">' + esc(c.k) + '</p><p class="cc-t">' + esc(c.t) + '</p><p class="cc-s">' + esc(c.s) + '</p>' +
      '<div class="route"><div class="line"></div>' + pts +
      '<div class="head" style="--x:' + from + '%"><div class="h">' + HEAD.stefanie + '</div></div></div>';
    showScreen('screen-card');
    const head = $('#screen-card .head');
    void head.offsetWidth;
    head.style.setProperty('--x', to + '%');
    sleep(reduced ? 0 : 800).then(() => { const p = $$('#screen-card .pt')[n - 1]; if (p) p.classList.add('done'); });
    $('#fade').classList.remove('on');
    await waitSkippable(1800);
  }

  /* ---------- Teamwahl ---------- */
  function renderPick(enemyKey) {
    const ps = TEXT.pickState;
    const hk = healKey();
    // Hintergrund = aktueller Ort, abgedunkelt
    $('#screen-pick').innerHTML = BG[ENEMIES[enemyKey].bg] + '<div class="pick-dim"></div>' +
      '<h2 class="pick-title">' + esc(TEXT.pickTitle) + '</h2>' +
      '<div class="cards">' + Object.keys(TEAM).map(k => {
        const p = TEAM[k];
        let lab = ps.fit, lc = '';
        if (game.wins > 0) { if (game.last === k) { lab = ps.fought; lc = ' applaus'; } else { lab = ps.watched; lc = ' zu'; } }
        return '<button type="button" class="card frame" data-key="' + k + '">' +
          '<i class="cl' + lc + '">' + esc(lab) + '</i>' +
          '<div class="cspr spr breath" data-id="' + k + '">' + SPR[k] + '</div>' +
          '<b>' + esc(fillText(p.card[0], { L: displayLevel(k, game.lv[k]) })) + '</b>' +
          '<div class="hprow"><b>HP</b><div class="hp"><i' + (k === hk && !reduced
            ? ' class="' + hpClass(game.hpLeft[k], p.hp) + '" style="transform:scaleX(' + (game.hpLeft[k] / p.hp) + ')"' : '') + '></i></div></div>' +
          '<span>' + esc(p.card[1]) + '</span><u class="tal">' + esc(p.talentLine) + '</u><em>' + esc(p.card[2]) + '</em></button>';
      }).join('') + '</div>';
  }
  /* Heil-Ritual: Wer zuletzt gekämpft hat, wird auf der Teamwahl sichtbar geheilt. */
  function healKey() {
    const k = game.last;
    return (game.wins > 0 && k && game.hpLeft[k] < TEAM[k].hp) ? k : null;
  }
  async function healRitual(k) {
    const card = k && $('#screen-pick .card[data-key="' + k + '"]');
    if (!card) return;
    const max = TEAM[k].hp, left = game.hpLeft[k];
    const bar = $('.hp i', card);
    const num = document.createElement('span');
    num.className = 'heal'; num.textContent = '+' + (max - left) + ' HP';
    $('.hprow', card).appendChild(num);
    if (!reduced) {
      for (let i = 1; i <= 12; i++) {
        const v = left + (max - left) * i / 12;
        bar.style.transform = 'scaleX(' + (v / max) + ')';
        bar.className = hpClass(v, max);
        await sleep(50);
      }
    }
    await sleep(reduced ? 600 : 500);
    num.remove();
  }
  async function pickScreen(enemyKey) {
    await fadeOut();
    setChapter(ENEMIES[enemyKey].ch);
    renderPick(enemyKey); showScreen('screen-pick');
    // Karten sind schon während des Aufblendens tippbar (nur die 250-ms-Sperre aus waitButtons bleibt)
    const cards = $$('#screen-pick .card');
    const pick = waitButtons(cards);
    const shown = fadeIn().then(() => { healRitual(healKey()); }); // Heil-Ritual läuft nebenher
    const i = await pick;
    cards[i].classList.add('picked');
    await Promise.all([shown, sleep(200)]);
    return cards[i].dataset.key;
  }

  /* ---------- Kampf ---------- */
  const PT = { p: [17, 62], e: [84, 30] };
  const BIZ = [76, 37]; // Adrians Bizeps (der Arm, der Stefanie zugewandt ist)
  function hpClass(v, max) { const r = v / max; return r > 0.5 ? 'g' : (r > 0.2 ? 'y' : 'r'); }
  function infoHTML(side, name, lv, status, hpText, ep) {
    return '<div class="info frame ' + side + '-info off"><div class="nm"><b>' + esc(name) + '</b><span class="lv a">Lv. ' + lv + '</span>' +
      '<em class="st" data-st="' + esc(status || '') + '">' + esc(status || '') + '</em></div>' +
      '<div class="hprow"><b>HP</b><div class="hp"><i></i></div><span class="lv b">Lv. ' + lv + '</span></div>' +
      (hpText ? '<div class="hpnum">' + hpText + '</div>' : '') + (ep ? '<div class="ep"><i></i></div>' : '') + '</div>';
  }
  function renderBattle(st) {
    const e = st.e, p = st.p, boss = !!e.scripted;
    const sc = $('#scene');
    sc.className = 'battle';
    sc.innerHTML = BG[e.bg].replace('class="bg ', 'class="bg dim ' + (boss ? 'boss ' : '')) + '<div class="tint"></div>' +
      '<div class="plat e-plat ' + e.key + '"></div><div class="plat p-plat ' + e.key + '"></div>' +
      '<div class="bspr e-spr off" data-id="' + e.key + '"><div class="inner spr breath">' + SPR[e.sprite] + '</div></div>' +
      '<div class="bspr p-spr off" data-id="' + p.key + '"><div class="inner spr breath">' + SPR[p.back || p.key + 'Back'] + '</div></div>' +
      // Zuschauer-Couch (nur Endkampf): Alma und Toni schauen über die Lehne, sie kämpfen nicht
      (boss ? '<div class="b-fans off"><div class="fh fa" data-id="alma">' + HEAD.alma + '</div><div class="fh ft" data-id="toni">' + HEAD.toni + '</div><div class="lehne"></div></div>' : '') +
      infoHTML('e', e.name, e.lv, e.status, boss ? 'HP ' + e.hp + '/' + e.hp : '', false) +
      infoHTML('p', p.name, st.lv, st.pStatus || '', 'HP ' + p.hp + '/' + p.hp, true) +
      '<div class="desat"></div><div class="vign"></div>';
    st.shown = { e: e.hp, p: p.hp };
  }
  function setStatus(side, val, st) {
    const el = $('#scene .' + side + '-info .st'); if (!el) return;
    const v = val || (side === 'e' ? st.e.status : '');
    el.textContent = v; el.dataset.st = v;
    if (side === 'p') $('#scene .p-spr').classList.toggle('green', v === TEXT.green);
    else {
      // PERPLEX: Sternchen kreisen über dem Gegner
      const sp = $('#scene .e-spr'), dz = $('.dizzy', sp);
      if (v === TEXT.perplex) { if (!dz) addEl(sp, 'dizzy', '<i>✦</i><i>?</i><i>✦</i>'); }
      else if (dz) dz.remove();
    }
  }
  async function setHP(side, val, st) {
    const max = side === 'e' ? st.e.hp : st.p.hp;
    const from = st.shown[side];
    const box = $('#scene .' + side + '-info');
    const hp = $('.hp', box), bar = $('.hp i', box), num = $('.hpnum', box);
    const boss = side === 'e' && st.e.scripted;
    const put = v => {
      bar.style.transform = 'scaleX(' + (boss && v < max ? 0.985 : Math.max(0, v / max)) + ')';
      bar.className = hpClass(v, max);
      if (num) num.textContent = 'HP ' + Math.round(v) + '/' + max;
    };
    if (from === val) { animate(hp, 'zuck', 300); return; }
    if (boss) {
      // 999 -> 998: feierlich, 0,9 s
      animate(hp, 'zuck', 300); await sleep(450);
      put(val); animate(num, 'blink', 400); await sleep(450);
    } else {
      // Dauer nach Wucht: kleine Treffer laufen kürzer, nie länger als 600 ms
      const dur = reduced ? 150 : Math.min(600, Math.round(250 + 700 * Math.abs(val - from) / max));
      const n = reduced ? 3 : 12;
      for (let i = 1; i <= n; i++) { put(from + (val - from) * i / n); await sleep(dur / n); }
    }
    st.shown[side] = val;
    // Wenig HP: Kind unter 20 %, Gegner 1–3 ab einem Drittel (Balken blinkt, Figur schnauft, Gegner schwitzt einmal)
    if (!boss) {
      const low = val > 0 && (side === 'p' ? val * 5 < max : !st.e.scripted && val * 3 <= max);
      const spr = $('#scene .' + side + '-spr');
      if (side === 'e' && low && !spr.classList.contains('lowhp')) emote(st.e.key, 'sweat');
      box.classList.toggle('low', low);
      spr.classList.toggle('lowhp', low);
    }
  }
  function showDmg(side, val, size) {
    if (reduced && val === 0) return;
    // Position per CSS (.dmgnum.p / .dmgnum.e, Endkampf eigene Lage)
    const d = addEl($('#scene'), 'dmgnum ' + side + (size ? ' ' + size : ''), val ? '-' + val : '0');
    sleep(900).then(() => d.remove());
  }

  /* Attacken-Effekte: Partikel mit festen Start-/Zielpunkten, laufen parallel zum Angriffs-Ruck */
  function fxPart(o) {
    if (reduced) return;
    const sc = $('#scene');
    const a = o.at || PT[o.from], b = o.to ? (typeof o.to === 'string' ? PT[o.to] : o.to) : a;
    const el = document.createElement('div');
    el.className = 'fxp';
    el.style.left = (a[0] + (o.ox || 0)) + '%';
    el.style.top = (a[1] + (o.oy || 0)) + '%';
    el.style.setProperty('--dx', ((b[0] - a[0]) / 100 * sc.clientWidth) + 'px');
    el.style.setProperty('--dy', ((b[1] - a[1]) / 100 * sc.clientHeight) + 'px');
    if (o.dx !== undefined) { el.style.setProperty('--dx', o.dx + 'px'); el.style.setProperty('--dy', o.dy + 'px'); }
    if (o.s0 !== undefined) el.style.setProperty('--s0', o.s0);
    if (o.s1 !== undefined) el.style.setProperty('--s1', o.s1);
    el.innerHTML = '<div class="fxi"><div class="fxc">' + o.html + '</div></div>';
    const dur = o.dur || 550, delay = o.delay || 0, t = dur + 'ms ';
    if (o.move === 'arc') {
      el.style.opacity = '0';
      el.style.animation = 'fx-x ' + t + 'linear ' + delay + 'ms both, fx-show 1ms linear ' + delay + 'ms forwards';
      el.firstChild.style.animation = 'fx-arcy ' + t + 'linear ' + delay + 'ms both';
      if (o.spin) el.firstChild.firstChild.style.animation = 'fx-spin ' + t + 'linear ' + delay + 'ms both';
      else if (o.fade) el.firstChild.firstChild.style.animation = 'fx-wilt ' + t + 'linear ' + delay + 'ms both';
    } else {
      el.style.animation = 'fx-' + o.move + ' ' + t + (o.move === 'slam' ? 'ease-in ' : 'ease-out ') + delay + 'ms both';
    }
    sc.appendChild(el);
    const life = delay + dur + (o.stay || 0);
    sleep(life).then(() => el.remove()); // pausierbar, kein Echtzeit-Timer
  }
  const three = fn => { for (let i = 0; i < 3; i++) fn(i); };
  const FXDEF = {
    'Rotzglocke': () => fxPart({ from: 'p', to: 'e', move: 'arc', dur: 450, stay: 1000, html: '<i class="fx-rotz"></i>' }),
    'Schmollmund': () => {
      three(i => fxPart({ from: 'p', ox: (i - 1) * 5, oy: -30, move: 'rise', dur: 650, delay: i * 130, html: '<i class="fx-cloud dark"></i>' }));
      fxPart({ from: 'e', ox: 5, oy: -20, move: 'rise', dur: 700, delay: 250, html: '<i class="fx-drop"></i>' });
    },
    'Furzkanone': () => three(i => fxPart({ from: 'p', to: 'e', oy: 12, move: 'puff', dur: 470, delay: i * 90, html: '<i class="fx-cloud"></i>' })),
    'Lachanfall': () => {
      three(i => fxPart({ from: 'p', to: 'e', move: 'arc', dur: 450, delay: i * 110, html: '<b class="fx-word">' + ['HA', 'HI', 'HA'][i] + '</b>' }));
      animate($('#scene .p-spr'), 'wiggle', 500);
    },
    'Ultraschnarcher': () => {
      three(i => fxPart({ from: 'e', to: 'p', move: 'puff', s0: .8, s1: 1.5, dur: 470, delay: i * 100, html: '<b class="fx-word z">Z</b>' }));
      FX.quake(); FX.curtain();
    },
    'Todesfurz': () => {
      fxPart({ at: [50, 50], move: 'wave', s1: 9, dur: 650, html: '<i class="fx-cloud death"></i>' });
      animate($('#scene .tint'), 'on', 600);
    },
    'Unnötiges Anschreien': () => {
      fxPart({ from: 'e', ox: -15, oy: 4, move: 'grow', dur: 650, html: '<b class="fx-shout">!!!</b>' });
      animate($('#scene .p-info'), 'wackel', 400);
    },
    'Strafzettel des Todes': () => fxPart({ from: 'e', to: 'p', move: 'arc', spin: true, dur: 450, stay: 600, html: '<i class="fx-ticket">135 €</i>' }),
    'Achselschweiß des Jahrhunderts': () => {
      three(i => fxPart({ from: 'e', to: 'p', oy: (i - 1) * 7, move: 'puff', s0: .8, s1: 1.3, dur: 470, delay: i * 100, html: '<b class="fx-dunst">~~~</b>' }));
      three(i => fxPart({ from: 'e', to: 'p', oy: (i - 1) * 9 + 4, ox: -3, move: 'puff', s0: .8, s1: 1.2, dur: 470, delay: 60 + i * 100, html: '<i class="fx-drop gelb"></i>' }));
    },
    'Biorülpser': () => {
      fxPart({ from: 'e', ox: -6, move: 'wave', s1: 3.4, dur: 680, html: '<b class="fx-burp">BÖÖÖRP</b>' });
      fxPart({ from: 'e', to: 'p', move: 'arc', spin: true, dur: 450, html: '<i class="fx-blatt"></i>' });
    },
    // Endkampf – Stefanie: die Sprechblase erreicht Adrian nie, sie plumpst vor seinen Füßen zu Boden
    'Schwaches Argument': ev => {
      const word = ['äh …', 'äh …', 'weil halt', '…'][(ev && ev.round) || 0];
      fxPart({ from: 'p', oy: -18, to: [64, 60], move: 'arc', fade: true, dur: 620, stay: 250, html: '<b class="fx-bubble">' + word + '</b>' });
      fxPart({ at: [64, 62], move: 'puff', dx: 0, dy: -8, s0: .5, s1: 1.2, dur: 420, delay: 600, html: '<i class="fx-cloud staub"></i>' });
    },
    // Couchkissen fliegt hin, prallt am Bizeps ab und segelt über Stefanies Kopf hinaus
    'Verzweifelter Angriff': () => {
      animate(pSpr(), 'zappel', 420);
      fxPart({ from: 'p', ox: 6, oy: -24, move: 'puff', dx: 26, dy: -26, s0: .7, s1: 1, dur: 420, html: '<i class="fx-drop"></i>' });
      fxPart({ from: 'p', ox: -2, oy: -26, move: 'puff', dx: -24, dy: -24, s0: .7, s1: 1, dur: 420, delay: 80, html: '<i class="fx-drop"></i>' });
      fxPart({ from: 'p', oy: -10, to: BIZ, move: 'arc', spin: true, dur: 430, html: '<i class="fx-kissen"></i>' });
      fxPart({ at: BIZ, to: [6, -24], move: 'arc', spin: true, dur: 560, delay: 430, html: '<i class="fx-kissen"></i>' });
    },
    // Endkampf – Adrian: drei wachsende Fragezeichen hüpfen hinüber und kreisen über Stefanies Kapperl
    'Dumme Fragen': () => {
      three(i => fxPart({ from: 'e', ox: -8, to: [19, 34], move: 'arc', dur: 430, delay: i * 130, html: '<b class="fx-frage q' + i + '">?</b>' }));
      three(i => fxPart({ at: [19, 34], move: 'orbit', dur: 600, delay: 690, html: '<b class="fx-frage q' + i + ' o' + i + '">?</b>' }));
      animate(eSpr(), 'ask', 650);
      sleep(450).then(() => { if (pSpr()) emote('stefanie', '?'); });
    },
    // Doppelbizeps: links ein Argument, rechts ein Argument – je ein § staucht auf Stefanie
    'Unschlagbare Argumente': ev => {
      const last = !!ev && ev.round === 3;
      animate(eSpr(), 'pose-flex', 1000);
      fxPart({ from: 'p', ox: -3, oy: -6, move: 'slam', dur: 520, stay: 150, html: '<b class="fx-para">§</b>' });
      fxPart({ from: 'p', ox: 5, oy: -6, move: 'slam', dur: 520, delay: 200, stay: 250, html: '<b class="fx-para' + (last ? ' gross' : '') + '">§</b>' });
      animate($('#scene .p-info'), 'wackel', 400);
      if (last) sleep(520).then(() => FX.quake());
    }
  };
  function spawnFx(name, ev) { const f = FXDEF[name]; if (f && $('#scene.battle')) f(ev); }

  const eSpr = () => $('#scene .e-spr'), pSpr = () => $('#scene .p-spr');
  const ANIM = {
    playerAttack: () => animate($('.inner', pSpr()), 'lunge-p', 450),
    enemyAttack: async (st, ev) => {
      // Flipchart blättert erst ab Runde 2; QED klappt mit dem letzten Schlag auf
      if (st.e.scripted && ev.round > 0) flipChart();
      await animate($('.inner', eSpr()), 'lunge-e', 450);
    },
    // K.-o.-Treffer: Doppelblitz, dann Bühnen-Ruck
    finisher: async () => {
      await flashTwice();
      if (!reduced) await animate($('#scene'), 'finish', 350);
    },
    enemyMiss: () => animate($('.inner', eSpr()), 'whiff', 400),
    enemyHit: async st => {
      const s = eSpr(); flash(st.hitSize !== 'big'); setFace(s, 'hit');
      await animate($('.inner', s), 'hit', 460);
      sleep(350).then(() => { if (!s.classList.contains('face-ko')) setFace(s, null); });
    },
    playerHit: async st => {
      const s = pSpr(); flash(!st.e.scripted); setFace(s, 'hit');
      await animate($('.inner', s), 'hit', 460);
      sleep(450).then(() => { if (!s.classList.contains('face-ko')) setFace(s, null); });
    },
    // 0 Schaden: Adrian spannt kurz den getroffenen Arm an – der Bizeps ist der Schild
    enemyBlock: async () => {
      const s = eSpr(); setFace(s, 'hit'); // Augenbraue hoch
      const ping = addEl(s, 'bizping', '✦');
      animate(s, 'tense', 500);
      await animate($('.inner', s), 'block', 500);
      ping.remove();
      sleep(250).then(() => setFace(s, null));
    },
    // Zuschauer-Couch: duck (Treffer an Stefanie), gasp (falsche Hoffnung), cheer (K. o. – für Adrian)
    fans: (st, ev) => {
      const f = $('#scene .b-fans'); if (!f) return;
      if (ev.val === 'duck') animate(f, 'duck', 400);
      else if (ev.val === 'gasp') {
        animate(f, 'gasp', 600);
        const e = addEl($('.fa', f), 'emote', '!');
        sleep(900).then(() => e.remove());
      } else if (ev.val === 'cheer') {
        setFace(f, 'joy');
        animate(f, 'cheer', 900);
      }
    },
    playerDodge: () => animate($('.inner', pSpr()), 'dodge', 400),
    enemyKO: async () => { const s = eSpr(); setFace(s, 'ko'); $('#scene .e-info').classList.add('weg'); await sleep(300); s.classList.add('ko'); await sleep(650); },
    playerKO: async st => {
      const s = pSpr(); setFace(s, 'ko'); s.classList.add('kotip');
      if (st.e.scripted) animate(eSpr(), 'pose-flex', 900); // Adrian posiert einmal
      await sleep(700);
    },
    hope: async () => { setFace(eSpr(), 'ko'); await sleep(600); animate($('#scene .e-info .hp'), 'zuck', 300); },
    chip: async () => { const c = addEl($('#scene'), 'chipblitz', SPR.chip); await sleep(900); c.remove(); }
  };
  function flipChart() {
    const f = $('#scene .flipc'); if (!f) return;
    const cur = +f.dataset.p || 1;
    if (cur >= 4) return; // QED ist die letzte Seite
    const p = cur + 1;
    animate(f, 'turn', 450);
    sleep(180).then(() => { f.dataset.p = p; });
  }
  async function play(evs, st) {
    for (const ev of evs) {
      if (ev.say) await say(ev.label ? ev.label.toUpperCase() : null, ev.say, { auto: ev.auto });
      else if (ev.fx) spawnFx(ev.fx, ev);
      else if (ev.anim) await ANIM[ev.anim](st, ev);
      else if (ev.dmg) { if (ev.dmg === 'e') st.hitSize = ev.size || null; showDmg(ev.dmg, ev.val, ev.size); }
      else if (ev.hp) await setHP(ev.hp, ev.val, st);
      else if (ev.status) setStatus(ev.status, ev.val, st);
      // Piep-Seite nicht in einem Kampf, der schon die Clamp-Seite (1 HP) hatte – sie kommt dann beim nächsten Anlass
      else if (ev.low && !game.pieped && !st.clampShown) { game.pieped = true; await say(null, TEXT.piep); }
    }
  }

  async function battleIntro(st) {
    const boss = !!st.e.scripted, wipe = $('#wipe');
    if (!boss) await flashTwice();
    else { animate($('#stage'), 'jolt', 250); await flash(); } // erster Schlag im Endkampf
    wipe.className = (boss ? 'v ' : '') + 'close';
    await sleep(420);
    setChapter(st.e.ch);
    showScreen('screen-game'); resetTextbox(); hud(false, false);
    renderBattle(st);
    if (boss) {
      // VS-Banner: Stefanie (erschrocken) gegen Adrian in der Bizeps-Pose
      const vs = $('#vs');
      vs.innerHTML = '<div class="half l"><span class="nm">STEFANIE</span><div class="fig spr face-hit">' + SPR.stefanie + '</div></div>' +
        '<div class="half r"><span class="nm">ADRIAN</span><div class="fig spr pose-flex">' + SPR.adrian + '</div></div><b class="vsm">VS</b>';
      vs.classList.add('on');
      await sleep(1000);
      vs.classList.remove('on'); vs.innerHTML = '';
    }
    wipe.className = (boss ? 'v ' : '') + 'open';
    await sleep(420);
    wipe.className = '';
    // Gegner gleitet als Silhouette herein und wird aufgedeckt
    const es = eSpr();
    es.classList.remove('off'); es.classList.add('sil', 'slidein');
    await sleep(520);
    es.classList.remove('sil', 'slidein');
    if (boss) await animate(es, 'pose-flex', 600); // einmal anspannen, dann zurück
    const ei = $('#scene .e-info');
    ei.classList.remove('off'); await animate(ei, 'in-l', 350);
    await say(null, st.e.start);
    await say(st.e.label, st.e.intro);
    const ps = pSpr(), pi = $('#scene .p-info');
    if (boss) {
      // Endkampf: Stefanie tritt selbst an – kein Rucksack-Hüpfer, sie bleibt stehen
      ps.classList.remove('off');
      await animate(ps, 'slidein', 520);
      pi.classList.remove('off'); await animate(pi, 'in-r', 350);
      await say(st.p.name, TEXT.heroGo);
      // Alma und Toni schauen von der Couch aus zu
      const fans = $('#scene .b-fans');
      fans.classList.remove('off');
      await sleep(reduced ? 0 : 300);
      return;
    }
    // Stefanie gleitet herein, das Kind hüpft aus dem Rucksack
    const stef = addEl($('#scene'), 'b-stef spr breath', '<div class="in">' + SPR.stefanie + '</div>');
    stef.dataset.id = 'stefanie';
    // Team-Leiste: sechs Plätze, zwei Bälle (Alma, Toni) – steht, wo gleich die Infobox des Kindes einfährt
    const tb = addEl($('#scene'), 'teambar', Object.keys(TEAM).map(k => '<i class="on' + (k === st.p.key ? ' pick' : '') + '"></i>').join('') + '<i></i><i></i><i></i><i></i>');
    await sleep(520);
    await say('STEFANIE', fillText(TEXT.go, { P: st.p.short }), { auto: true });
    tb.classList.add('go'); // der Ball des gewählten Kindes springt aus der Leiste
    const puff = addEl($('#scene'), 'puffcloud');
    ps.classList.remove('off'); ps.classList.add('hopout');
    stef.classList.add('out');
    await sleep(560);
    ps.classList.remove('hopout'); puff.remove(); stef.remove(); tb.remove();
    pi.classList.remove('off'); await animate(pi, 'in-r', 350);
    const go = st.p.go[st.e.key];
    await say(go[0], go[1]);
  }

  async function victory(st) {
    const ps = pSpr(), sc = $('#scene');
    setFace(ps, 'joy');
    animate(ps, 'jubel', 900);
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * 2 * i / 6;
      fxPart({ from: 'p', oy: -8, move: 'puff', s0: .6, s1: 1.3, dur: 700, delay: i * 40, html: '<b class="fx-stern">✦</b>',
        dx: Math.round(Math.cos(a) * 70), dy: Math.round(Math.sin(a) * 50 - 20) });
    }
    // EP-Balken füllt sich schon unter dem Banner (0,7 s) – die Level-Seite beginnt mit dem fertigen Sprung
    const ep = $('.p-info .ep', sc);
    ep.classList.add('full');
    const b = addEl(sc, 'banner', esc(fillText(TEXT.banner, { n: st.e.n })));
    await sleep(reduced ? 900 : 800);
    b.remove();
    // Level-up auf einer Seite (rein kosmetisch; nur das Kind, das gekämpft hat)
    const ups = game.lv[st.p.key];
    game.wins++; game.last = st.p.key; game.lv[st.p.key] = ups + 1;
    const L = displayLevel(st.p.key, ups + 1);
    // Level springt mit dem ersten Zeichen der Level-Seite um (EP-Blitz dazu) – Box und Text stimmen immer überein
    animate(ep, 'blitz', 600);
    $$('.p-info .lv', sc).forEach(x => { x.textContent = 'Lv. ' + L; x.classList.add('up'); });
    const box = addEl(sc, 'statbox frame', st.p.stats.map(s => '<div><span>' + esc(s[0]) + '</span><b data-v="' + esc(s[1]) + '">' + esc(s[1]) + '</b></div>').join(''));
    $$('b', box).forEach(el => {
      const m = /^([+−])(\d+)$/.exec(el.dataset.v);
      if (!m || reduced) return;
      (async () => { for (let i = 0; i <= +m[2]; i++) { el.textContent = m[1] + i; await sleep(110); } })();
    });
    await say(null, fillText(st.p.levelUp[Math.min(ups, st.p.levelUp.length - 1)], { EP: st.e.ep, L: L }));
    box.remove();
  }

  async function defeat(st) {
    const sc = $('#scene');
    sc.classList.add('lost');
    await sleep(1000);
    for (let i = 0; i < SCENES.defeatBattle.length; i++) {
      if (i === SCENES.defeatBattle.length - 1) {
        ANIM.fans(st, { val: 'cheer' }); // Applaus von der Couch – für Adrian
        animate($('.p-info .ep', sc), 'zuck', 300);
      }
      await say(null, SCENES.defeatBattle[i]);
    }
  }

  async function battle(enemyKey, pKey) {
    const st = newBattle(enemyKey, pKey, game.lv[pKey] || 0);
    await battleIntro(st);
    let gagTaps = 0;
    while (!st.over) {
      const sc = st.e.scripted ? st.e.script[st.round] : null;
      const prompt = fillText(TEXT.prompt, { P: st.p.short }) + (sc && sc.prompt ? ' ' + sc.prompt : '');
      const idx = await choose([
        { label: st.p.attacks[0], sub: subLine(st, 0) },
        { label: st.p.attacks[1], sub: subLine(st, 1) },
        { label: st.e.gag, cls: 'gag' }
      ], prompt);
      if (idx === 2) { // Gag-Button: kostet keinen Zug
        await say(null, st.e.bag[Math.min(gagTaps, st.e.bag.length - 1)]);
        gagTaps++;
        continue;
      }
      await play(battleTurn(st, idx), st);
    }
    if (TEAM[pKey]) game.hpLeft[pKey] = Math.max(1, st.pHP); // Reststand fürs Heil-Ritual der nächsten Teamwahl
    if (st.result === 'win') await victory(st); else await defeat(st);
    return st.result;
  }

  /* ---------- Finale ---------- */
  function renderVoucher() {
    const v = VOUCHER;
    $('#voucher').innerHTML =
      '<div class="v-frame"></div>' +
      '<div class="v-top"><div class="v-loot">' + LOOT.map(k => SPR[k]).join('') + '</div>' +
      '<div class="v-head">' + esc(v.head[0]) + ' <small>' + esc(v.head[1]) + '</small> <b>' + esc(v.head[2]) + '</b></div></div>' +
      '<div class="v-stamp">' + esc(v.stamp) + '</div>' +
      '<div class="v-sub">' + esc(v.sub) + '</div>' +
      '<div class="v-cols">' + v.cols.map((c, n) =>
        '<div class="v-col c' + (n + 1) + '"><h3>' + esc(c.title) + '</h3>' +
        '<div class="v-pics"><div class="v-icons">' + c.icons.map(i => S(ART[i], null, 'i-' + i)).join('') + '</div>' +
        (c.heads ? '<div class="v-heads">' + c.heads.map(h => HEAD[h]).join('') + '</div>' : '') + '</div>' +
        // Wörter mit mehreren Bindestrichen (All-You-Can-Eat) nicht umbrechen
        '<p>' + esc(c.text).replace(/\S+-\S+-\S+/g, m => '<span class="nw">' + m + '</span>') + '</p>' +
        '</div>').join('<div class="v-plus">+</div>') + '</div>' +
      '<div class="v-foot">' + esc(v.foot) + '</div>' +
      '<div class="v-mini">' + esc(v.mini) + ' <i class="v-note">' + esc(v.note).replace(' – ', '&nbsp;–&nbsp;') + '</i></div>' +
      '<div class="v-btns"><button type="button" class="btn" id="btn-credits">' + btnHTML(TEXT.credits) + '</button>' +
      '<button type="button" class="btn alt" id="btn-replay">' + btnHTML(TEXT.replay) + '</button></div>';
  }
  const COLORS = ['#ff5a5f', '#ffcb05', '#3ecf8e', '#4da3ff', '#b06cff', '#ff8ad8', '#ff9f1c'];
  function confettiPiece(mode) {
    const c = document.createElement('i');
    const w = 5 + Math.random() * 6;
    c.className = 'cf';
    c.style.width = w + 'px';
    c.style.height = (w * (0.5 + Math.random())) + 'px';
    c.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
    c.style.setProperty('--rot', ((Math.random() - 0.5) * 1440) + 'deg');
    if (mode === 'L' || mode === 'R') {
      c.classList.add('up');
      c.style.left = (mode === 'L' ? Math.random() * 6 : 94 + Math.random() * 6) + '%';
      c.style.setProperty('--dx', ((mode === 'L' ? 1 : -1) * (60 + Math.random() * 280)) + 'px');
      c.style.setProperty('--up', (-150 - Math.random() * 200) + 'px');
      c.style.animationDelay = (0.2 + Math.random() * 0.4) + 's';
    } else {
      // Niesel nur an den Rändern, damit der Gutschein lesbar bleibt
      const dz = mode === 'drizzle';
      c.style.left = (dz ? (Math.random() < .5 ? Math.random() * 10 : 90 + Math.random() * 10) : Math.random() * 100) + '%';
      c.style.setProperty('--dx', ((Math.random() - 0.5) * (dz ? 40 : 120)) + 'px');
      c.style.animationDuration = (mode === 'burst' ? 2.6 + Math.random() * 1.4 : 3.5 + Math.random() * 2) + 's';
      c.style.animationDelay = (mode === 'burst' ? Math.random() * 0.6 : 0) + 's';
    }
    c.addEventListener('animationend', () => c.remove());
    $('#confetti').appendChild(c);
  }
  function confetti() {
    const n = reduced ? 20 : 80;
    for (let i = 0; i < n; i++) confettiPiece('burst');
    if (!reduced) {
      for (let i = 0; i < 14; i++) { confettiPiece('L'); confettiPiece('R'); }
      drizzleStart = setTimeout(() => {
        if (drizzle) clearInterval(drizzle);
        drizzle = setInterval(() => { if (!paused) confettiPiece('drizzle'); }, 420);
        // Niesel endet von selbst, damit der Gutschein frei lesbar bleibt
        drizzleEnd = setTimeout(() => { clearInterval(drizzle); drizzle = null; }, 9000);
      }, 4000);
    }
  }
  function stopConfetti() {
    if (drizzle) clearInterval(drizzle);
    clearTimeout(drizzleStart); clearTimeout(drizzleEnd);
    drizzle = null;
    $('#confetti').innerHTML = '';
  }
  // Dauer des Abspanns; die CSS-Animationen crroll (gleiche Dauer) sowie crfries und crgroup (80 % davon) gehören dazu
  const CREDITS_MS = 24000;
  async function credits() {
    const c = $('#credits');
    const fr = (k, cls, extra) => '<div class="c ' + (cls || '') + '"' + (extra || '') + '>' + SPR[k] + '</div>';
    // Zeilen dürfen Varianten je Bim-Ergebnis sein (pickVar); ohne Treffer entfällt die Zeile
    c.innerHTML = '<div class="cr-roll">' + CREDITS.map(l => pickVar(l, game.bim)).filter(l => l != null).map(l =>
      l === '' ? '<p class="sp"></p>' : (l[0] === '#' ? '<p class="h">' + esc(l.slice(1)) + '</p>' : (l[0] === '!' ? '<p class="xl">' + esc(l.slice(1)) + '</p>' : (l[0] === '~' ? '<p class="hz">' + esc(l.slice(1)) + '</p>' : '<p>' + esc(l) + '</p>')))).join('') + '</div>' +
      '<div class="cr-fade"></div><div class="cr-fries">' +
      fr('stefanie') + fr('alma', 'k') + fr('toni', 't') + fr('christof', 'bett') + fr('schaffner') + fr('sandler') +
      fr('taube', 'tb', ' style="transform:scaleX(-1)"') + fr('adrian', 'flexmarch') + '<div class="c fc flipc" data-p="4">' + FLIPCHART + '</div></div>' +
      // Gruppenbild: blendet ein, sobald die Rolle hält – das letzte Bild ist nie leer
      '<div class="cr-group face-joy">' + fr('stefanie') + fr('alma', 'k') + fr('toni', 't') + fr('adrian', 'pose-flex nofinger') +
      fr('sackerl', 'bl') + fr('taube', 'tb') + '</div>';
    c.classList.add('on');
    await waitSkippable(CREDITS_MS);
    c.classList.remove('on'); c.innerHTML = '';
  }
  async function finale() {
    await fadeOut();
    setChapter('finale');
    showScreen('screen-game'); resetTextbox();
    const sc = $('#scene');
    sc.className = '';
    sc.innerHTML = BG.finale + '<div class="lightcol"></div>' +
      actorHTML({ id: 'taube', sprite: 'taube', x: 5, y: 30.5, h: 15, cls: 'flip' }) +
      actorHTML({ id: 'stefanie', sprite: 'stefanie', x: 20, y: 14, h: 62 }) +
      actorHTML({ id: 'adrianBig', sprite: 'adrian', x: 68, y: 14, h: 70 }) +
      actorHTML({ id: 'adrian', sprite: 'adrian', x: 76, y: 14, h: 46, cls: 'nofinger', hidden: true }) +
      '<div class="ballwrap"><div class="bshadow"></div><div class="ball" style="opacity:0"><div class="half bottom">' + SPR.sackerlBottom + '</div><div class="half top">' + SPR.sackerlTop + '</div></div>' +
      // drei Lichtstrahlen aus der Öffnung des Sackerls (beim dritten Rascheln)
      '<div class="cracks"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 22 L50 4 M38 26 L28 10 M62 26 L72 10" fill="none" stroke="#fff6a8" stroke-width="3" stroke-linecap="round"/></svg></div></div>' +
      '<div class="giftwrap"><div class="bshadow"></div><div class="gift"><div class="gbox">' + SPR.giftBox + '</div><div class="rib l"></div><div class="rib r"></div><div class="glid">' + SPR.giftLid + '</div></div></div>';
    hud(false, true); renderBag(); setClock(null);
    await fadeIn();
    const ball = $('.ball', sc), bw = $('.ballwrap', sc);
    // Übergabe: Adrian spannt an wie zum Wurf, überlegt es sich (Muskelkater) und stellt das Sackerl hin
    const big = actor('adrianBig'), give = SCENES.finale.give;
    big.classList.add('pose-flex');
    await sleep(reduced ? 0 : 600);
    big.classList.remove('pose-flex');
    emote('adrianBig', 'sweat');
    big.classList.add('talk');
    await say(give[0], give[1], { auto: true });
    big.classList.remove('talk');
    await sleep(reduced ? 1400 : 800); // Lesezeit: die Zeile bleibt stehen, bis das Sackerl steht
    ball.style.opacity = ''; bw.classList.add('has');
    ball.classList.add('setdown'); await sleep(reduced ? 300 : 1200);
    ball.classList.remove('setdown');
    actor('stefanie').classList.add('fadeout'); actor('adrianBig').classList.add('fadeout');
    sc.classList.add('bright');
    await sleep(600);
    // Stefanie bleibt in der Szene: klein geparkt, tritt mit Adrian wieder ins Bild
    const stef = actor('stefanie');
    stef.classList.add('gone'); stef.classList.remove('fadeout');
    stef.style.left = '20%'; stef.style.height = '46%';
    actor('adrianBig').remove();
    await runSteps(SCENES.finale.a, {});
    // Drei Wackler mit Spannungspausen (Eingabe gesperrt): es raschelt im Sackerl
    resetTextbox();
    const typed = $('#tb-typed');
    for (let i = 0; i < 3; i++) {
      if (i === 2) { $('.cracks', sc).classList.add('on'); sc.classList.add('fast', 'spoton'); }
      typed.textContent = SCENES.finale.rustle[i];
      const dust = addEl(bw, 'dust');
      await animate(ball, 'wob', 500);
      dust.remove();
      if (i < 2) await sleep(700);
    }
    await sleep(500);
    // Öffnen
    resetTextbox();
    flash();
    const burst = addEl(bw, 'burst', Array.from({ length: 12 }, (x, i) => '<i style="--a:' + (i * 30) + 'deg">✦</i>').join(''));
    ball.classList.add('open'); bw.classList.remove('has');
    $('.cracks', sc).classList.remove('on');
    $('.lightcol', sc).classList.add('on');
    await sleep(350);
    const gw = $('.giftwrap', sc), gift = $('.gift', sc);
    gw.classList.add('show');
    await sleep(750);
    burst.remove();
    gift.classList.add('shaking');
    await runSteps(SCENES.finale.b, {});
    await choose([{ label: TEXT.openGift }], '');
    // Schleife löst sich, Deckel fliegt weg
    gift.classList.remove('shaking', 'more'); gift.classList.add('opening');
    await sleep(400);
    gift.classList.add('lidoff');
    animate(actor('stefanie'), 'hop', 900);
    await sleep(350);
    await flash();
    gift.classList.add('vanish'); gw.classList.add('empty');
    await sleep(450);
    confetti();
    hud(false, false);
    // Gutschein entrollt sich, Stempel knallt drauf
    renderVoucher();
    const v = $('#voucher');
    v.classList.remove('hidden'); fitVoucher(); v.classList.remove('roll'); void v.offsetWidth; v.classList.add('roll');
    await sleep(reduced ? 300 : 1000);
    $('.v-stamp', v).classList.add('on');
    animate($('#stage'), 'jolt', 250);
    await sleep(350);
    for (const col of $$('.v-col, .v-plus', v)) { col.classList.add('on'); await sleep(col.classList.contains('v-plus') ? 200 : 350); }
    // Der Gutschein bleibt stehen; Abspann optional
    $('.v-btns', v).classList.add('on');
    for (;;) {
      const i = await waitButtons([$('#btn-credits'), $('#btn-replay')]);
      if (i === 0) await credits(); else break;
    }
    await fadeOut();
    stopConfetti();
    v.classList.add('hidden'); v.classList.remove('roll');
    resetTextbox();
    $('#scene').innerHTML = '';
  }

  /* ---------- Hauptschleife ---------- */
  function resetGame() {
    const prev = game.bim;
    game = newGame(true);
    game.bimPrev = prev; // zweiter Durchgang: die Prüfung beginnt mit dem anderen Satz
    pKeyCur = null;
    $$('.lootfly, #bimwrap').forEach(e => e.remove());
    $('#scene').className = ''; $('#scene').innerHTML = '';
    $('#credits').classList.remove('on'); $('#credits').innerHTML = '';
    $('#wipe').className = ''; $('#vs').classList.remove('on');
    hud(false, false); setClock(null); renderBag();
  }
  async function main() {
    for (;;) {
      let pKey = null;
      for (let i = 0; i < FLOW.length; i++) {
        const parts = FLOW[i].split(':'), kind = parts[0], arg = parts[1];
        if (kind === 'start') await startScreen();
        else if (kind === 'card') await chapterCard(+arg);
        else if (kind === 'pick') {
          const next = FLOW.slice(i).find(s => s.indexOf('battle:') === 0).split(':')[1];
          pKey = await pickScreen(next);
          pKeyCur = pKey;
        }
        // Endkampf: Stefanie tritt selbst an – unabhängig von der letzten Teamwahl
        else if (kind === 'battle') await battle(arg, ENEMIES[arg].scripted ? HERO.key : pKey);
        else if (kind === 'win') await story(ENEMIES[arg].win, pKey);
        else if (kind === 'bim') await bim();
        else if (kind === 'finale') await finale();
        else { pKeyCur = pKey; await story(SCENES[kind], pKey); }
      }
      resetGame();
    }
  }

  /* ---------- Hochformat ---------- */
  function renderRotate() {
    const t = TEXT.rotate;
    $('#rotate').innerHTML = '<div class="rot-icon">' + SPR.phone + '</div><h2>' + esc(t.title) + '</h2><p>' + esc(t.text) + '</p><small>' + esc(t.small) + '</small>';
  }
  // Gutschein-Sicherheitsnetz: Bilder, die nur noch als Streifen Platz hätten, ganz ausblenden
  function fitVoucher() {
    $$('#voucher .v-pics').forEach(p => {
      p.classList.remove('cut');
      if (p.scrollHeight > p.clientHeight + 6) p.classList.add('cut');
    });
  }
  function checkOrientation() {
    const portrait = window.innerHeight > window.innerWidth;
    document.body.classList.toggle('portrait', portrait);
    paused = portrait;
    // Kompaktklassen nach Bühnenhöhe (Notch/Safe-Area verkleinern die Bühne, nicht den Viewport)
    const sh = $('#stage').clientHeight;
    $('#stage').classList.toggle('short', sh < 400);
    $('#stage').classList.toggle('tiny', sh < 345);
    // Breite Bühne (große iPhones): Infoboxen, Etiketten und Talent-Zeile dürfen wachsen
    $('#stage').classList.toggle('wide', $('#stage').clientWidth >= 780);
    $('#stage').classList.toggle('vwide', $('#stage').clientWidth >= 792);
    fitVoucher();
  }

  /* ---------- Boot ---------- */
  function boot() {
    renderRotate(); renderBag();
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', () => { checkOrientation(); setTimeout(checkOrientation, 250); });
    $('#stage').addEventListener('click', onTap);
    document.addEventListener('dblclick', e => e.preventDefault(), { passive: false });
    document.addEventListener('gesturestart', e => e.preventDefault(), { passive: false });
    document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
    document.addEventListener('touchstart', () => {}, { passive: true }); // iOS Safari: aktiviert :active-Styles
    document.addEventListener('keydown', e => {
      if (paused || e.repeat) return;
      if (e.key === ' ' || e.key === 'Enter') {
        // Fokus auf einem Knopf im (freigegebenen) Bim-Rätsel: der Browser klickt ihn selbst (Tab + Enter)
        if (e.target && e.target.closest && e.target.closest('#bimwrap:not(.lock) button')) return;
        e.preventDefault();
        if (activeButtons.length === 1) activeButtons[0].click();
        else if (!activeButtons.length) onTap();
      } else if (e.key === '1' || e.key === '2' || e.key === '3') {
        const b = activeButtons[+e.key - 1];
        if (b) b.click();
      }
    });
    main();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
