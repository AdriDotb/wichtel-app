# SPEC v3.4 – „Stefanie: Edition Verschlafen“ (Wichtel-Geschenkspiel)

Verbindliche Spezifikation, Version 3.4 (v3 plus Schnitt v3.1 plus Feinschliff v3.2 plus Tempo und Kampfwerte v3.3 plus Bim-Rätsel v3.4). Baut auf v2 auf; wo v3 etwas ändert, gilt v3; wo der Schnitt v3.1 etwas ändert, gilt v3.1; wo der Feinschliff v3.2 etwas ändert, gilt v3.2; wo v3.3 etwas ändert, gilt v3.3; wo v3.4 etwas ändert, gilt v3.4. Alle Texte sind wörtlich zu übernehmen. Ton: frech, liebevoll, österreichisch angehaucht, nie unter der Gürtellinie. Ein Erzähler mit Haltung, zwei Kinder mit Charakter, vier Gegner mit Würde.

**Unverändert fix:** Namen, Attackennamen der Kinder und der Gegner 1–3, Story-Stationen, Kampfausgänge (3 Siege, dann geskriptete Niederlage), Geschenkinhalt, kein Ton, nur Buttons, drei Dateien. **Neu vorgegeben (v3):** Der Endkampf ist ein Duell Stefanie gegen Adrian mit vier neuen Attackennamen (§0, Block V).

## Neu in v3.4 (Bim-Rätsel, Sackerl, Insider)

Wo v3.4 von älteren Abschnitten abweicht, gilt v3.4.

1. **Ablauf** – neue Szene `bim` zwischen `win:sandler` und `card:4`. Keine neue Kapitelkarte. Uhr 11:02 → 11:03 (Toni) bzw. 11:09 (Rätsel).
2. **Bim-Szene** – Stefanie: `Straßenbahn erwischt! Bitte kein Kontrolleur.` Ein Herr (Etikett `???`, später BENNO) torkelt heran und sagt
   `Fix! Dein Mops ist fort! Er hopst im Klo! Los, Mops, hops!` und `Ach! Der Abt ist beim Most, der Adel ehrt Chips. Er ist hin!`,
   dann die Frage `„Holde Magd, bereit für ein Rätsel?“` mit den Knöpfen `Ja, her damit, du Vogel …` und `Toni, bereit?`.
3. **Toni-Weg** – Toni setzt die Furzkanone ein, den Herrn weht es in den Beiwagen, er zieht den Hut. Dauer ca. 33 s. `game.bim = 'toni'`.
4. **Rätsel „IN ORDNUNG – Die Wortkontrolle“** – Regel (wird nie vorab gesagt): Ein Wort ist in Ordnung, wenn seine Buchstaben im ABC nie zurückspringen.
   - Tafel: 18 Fahrscheine (VOGEL, DEPP, BIM, ZUG, KLO, TOR / MOPS, TAUBE, CHIPS, BROT, ORT, ALMA / ALM, LOK, DINO, ACHT, ELF, OBST); Antippen zeigt das Urteil. (OBST statt ROT seit der Nachbesserung, siehe unten.)
   - Prüfung: 8 Scheine, alle „in Ordnung“ markieren, nur bestanden / nicht bestanden. Satz A: FILM, BEGINN, AKKU, BOSS richtig aus FILM, BLEI, BEGINN, ABEND, AKKU, FROST, BOSS, OPA.
     Satz B: GIPS, AMOR, BEEHRT, CHOR, DORT richtig aus GIPS, BIER, AMOR, KNOPF, BEEHRT, BART, CHOR, DORT.
   - Meisterstück: P T L B O P E K per Antippen zweier Sitze tauschen → BEKLOPPT.
   - Schlussfrage: Welcher der drei Sprüche des Herrn war nicht in Ordnung? → die Frage `Holde Magd, bereit für ein Rätsel?`
   - Hinweise nur über den Knopf TIPP (vier Stufen, die letzte löst auf). Grauer Dauer-Knopf `Toni, bereit?` als Ausgang. Keine Sackgasse.
   - Ergebnis `game.bim = 'solved'` oder `'helped'` (Regel aufgelöst). Belohnung: Der STRAFZETTEL wird „IN ORDNUNG“ gezwickt (goldenes ✓ im Beutel, Platz 2).
   - Layout: Overlay `#bimwrap` im Szenenbild, Leiste 44 px + Raster über die restliche Höhe (151 px bei 667 × 350, 161 px bei 667 × 375, 170 px bei 844 × 390), alle Ziele ≥ 44 px, passt ab 667 × 350. Einzelheiten in §7.8a.
5. **Varianten** – Schritt-Texte dürfen `{ def, solved, helped, toni }` sein. Genutzt an der Wohnungstür, in der Niederlage und im Abspann.
6. **Trostpreis** – statt des Balls ein **goldenes Apapika-Sackerl** (Schreibweise genau so, kein Schriftzug auf der Grafik, keine Erklärung).
   Adrian stellt es hin statt zu werfen; es raschelt dreimal (statt der Risse drei Lichtstrahlen aus der Öffnung) und öffnet sich wie bisher. Schlüssel `sackerl` statt `ball`. §1 „Eigenständigkeit“ und §11 Punkt 2 sind damit überholt. Einzelheiten in §4.2 und §7.11.
7. **Insider** – Muskelkater an sechs Stellen (Türschlitz, Kampf-Einleitung, Runde 3, Runde 4, Übergabe, Gutschein-Randnotiz).
   „Halts zamm, Adrian“ genau dreimal (Runde 2, Niederlage, letzte Abspannzeile). Christina bekommt die neue Zeile in der Wohnung, die FLUCHT-Zeile, die Auszahlung der Bim und die letzte Zeile vor dem Öffnen.
8. **Sprache** – Stefanie spricht kein Wienerisch und sagt „Straßenbahn“; der Name lautet immer „Stefanie“.
9. **UX-Regel** – Seiten ≤ 73 Zeichen (statt 75). Neue Engine-Optionen: `choose(items, prompt, speaker)`, `say(…, { nowait })`, Kampf-Skriptfeld `after`.
10. **Zeit** – Toni-Weg gesamt ≤ ca. 560 s (v3.3: 489 s); Rätsel-Weg ca. 11–13 min. Nachmessung in §8.
11. **Abnahme** – wie bisher, zusätzlich: drei Ergebnisse durchspielen, 667 × 350 prüfen, reduzierte Bewegung, Tasten 1/2/3, Node-Tests für `inOrder` und alle Wortlisten.
12. **Nachtrag der Auftragsleitung: herzliche Nachricht an Stefanie** (geht bei Widerspruch den Punkten 1–11 vor). Der Auftraggeber: „Am Ende auch noch ein bisschen mehr nette Message an Stefanie, dass ich sie sehr gern habe.“ Ehrlich und ohne Ironie, kein Witz in derselben Zeile, kein Abwürgen direkt darauf – an vier Stellen:
    - **Finale** (`SCENES.finale.b`, neue dritte Zeile, direkt nach `… Wir tauschen nix um.`): ADRIAN `Und weil ich es viel zu selten sage: Ich hab dich sehr gern, Stefanie.` (`mood:adrian:joy`, `mood:stefanie:joy`).
    - **Die Zeile danach** spricht jetzt CHRISTINA und bestätigt die Herzlichkeit, statt sie wegzuwischen: `Das meint er ernst. Schnell aufmachen, bevor er’s wieder zerredet!` (v3.3, Erzähler: `Das war kurz herzlich. Schnell aufmachen, bevor er’s zerredet!`). Hier fällt kein „Halts zamm, Adrian“.
    - **Gutschein**: `VOUCHER.mini` = `Weil ich dich sehr gern hab: dein Wichtel, Schwager und Erzähler Adrian.` Die herzliche Zeile steht für sich; Christinas Randnotiz ist ein eigenes kleines Element `VOUCHER.note` = `Muskelkater inklusive. – C.` (schräg, wie mit der Hand dazugeschrieben, rechts neben den Knöpfen).
    - **Abspann**: nach einer zusätzlichen Leerzeile und direkt vor `Frohes Wichteln, Stefanie!` die Zeile `Ohne Witz: Ich hab dich sehr gern, Stefanie. – ADRIAN`. Die Schlusspointe (`Der Erzähler möchte abschließend noch anmer–` / `„Halts zamm, Adrian.“ – CHRISTINA`) folgt danach unverändert; Abspann jetzt 24 s bei gleichem Lesetempo.
    - Weitere Festlegungen: „Depp“ und „BEKLOPPT“ bleiben (Benno sagt beides nur über sich selbst). „Apapika-Sackerl“ wird überall genau so geschrieben; das Sackerl trägt keinen Schriftzug.

**Umsetzung.** Alle zwölf Punkte sind umgesetzt (`game.js`, `style.css`; `index.html` bekam mit der Nachbesserung eine einzige Zeile, das leere Favicon). Die wörtlichen Texte, Maße und die Technik stehen in den nachgezogenen Abschnitten: §4.1, §4.3 und §7.8a (Bim-Szene und Rätsel), §4.2 (Sackerl), §6.3/§6.4 und §7.9–§7.12 (Wohnung, Endkampf, Niederlage, Finale, Gutschein, Abspann), §7.0 (Startbild), §8 (Zeit), §9 (Daten und Engine) und §10 (Abnahme v3.4).

**Bewusste Abweichungen vom Bauplan** (alle gemessen, Begründung jeweils dabei):
- **Randnotiz am Gutschein** steht nicht in der Mini-Zeile, sondern frei rechts neben den Knöpfen (`.v-note`, absolut am Gutschein verankert, zweizeilig, −5°). In einer Zeile mit dem herzlichen Satz bricht sie bei 667 px Breite in eine zweite Zeile um und nimmt den Bildern 6 px (gemessen: 65 px Platz für 71 px Inhalt, die Köpfe-Reihe war angeschnitten). So bleibt die herzliche Zeile einzeilig und für sich, und kein Bild verliert Platz.
- **Abspann 24 s** (Plan: 22,5 s für vier Zusatzzeilen, „entsprechend anpassen“): Es sind sechs Zeilen mehr als in v3.3 (Wortkontrolle, Leerzeile, herzliche Zeile, Leerzeile, zwei Schlusszeilen). Rollweg 813 px in 19,2 s = 42,3 px/s, praktisch das Tempo von v3.3 (670 px in 16 s = 41,9 px/s); mit 22,5 s wären es 45,2 px/s gewesen. Fries und Gruppenbild 19,2 s.
- **Abspann-Standbild**: Die herzliche Zeile steht direkt über `Frohes Wichteln, Stefanie!` (Leerzeile davor, keine dazwischen), damit beide zusammen mit der Schlusspointe und `ENDE` im Standbild bleiben (sechs Zeilen, 156 px). Auf sehr niedrigen Bühnen (`#stage.tiny`) hält die Rolle 16 px tiefer.
- **Übergabe**: Nach der automatischen Zeile `Fang! … Nein. Muskelkater. Ich stell’s lieber hin.` wartet das Spiel 0,8 s (reduzierte Bewegung 1,4 s), bevor das Sackerl kommt; sonst bliebe die Zeile bei reduzierter Bewegung nur gut eine Sekunde lesbar. Gesamt ca. 2,7 s Lesezeit in beiden Fällen.
- **Lichtstrahlen** mit Strichstärke 3 und runden Enden (Plan nennt nur Pfad und Farbe; beides wie vorgegeben).
- **Varianten an der Wohnungstür** tragen zusätzlich ein `def` (alter Wortlaut) für Testläufe, die die Bim-Szene überspringen; im normalen Ablauf ist `game.bim` immer gesetzt.
- **Abspannzeile mit `~`**: neuer Zeilentyp für die herzliche Zeile (zartrosa `#ffd9e2`), damit sie sich von den Besetzungszeilen abhebt.

**Nachbesserung nach der Abnahme (v3.4, 24 Befunde aus fünf Prüfungen).** Wo dieser Absatz von den Plantexten abweicht, gilt er; die Abschnitte unten sind nachgezogen.
- **Tafel: OBST statt ROT** (letzter Schein). Grund ist der Nachtrag der Auftragsleitung („ob eine andere Regel dieselben Urteile erklären würde“): Mit ROT erklärte die Ersatzregel „die letzten drei Buchstaben steigen auf“ alle 18 Urteile, weil kein ✗-Wort mit vier oder mehr Buchstaben nur vorn zurücksprang. OBST (O vor B, dann B-S-T aufsteigend) widerlegt sie auf der Tafel; nachgerechnet erklärt keine der 1770 geprüften Einzelregeln mehr die ganze Tafel. Es bleiben 9 ✓ und 9 ✗, die Paare KLO/LOK, ORT/TOR und ALM/ALMA; neu ist die Reihe „Rücksprung vorn / in der Mitte / hinten“ (OBST / BROT / ALMA). Urteil: `OBST: nicht in Ordnung. Finden Kinder auch. Schuld ist der ganz vorn.` Damit entfällt auch der ungenaue Fingerzeig von ROT („steht alles kopf“ – umgedreht wäre es TOR, ebenfalls ✗).
- **Texte (Lektorat):** ELF: `Elf Freunde? Der Letzte tanzt aus der Reihe.` und ZUG: `Fährt komplett verkehrt herum. Frag den Schaffner.` (nach dem Blindtest: sechs von sechs Testspielern fanden die Regel ohne Tipp, alle nannten den alten ELF-Spruch als schwächsten, zwei auch ZUG; beide Sprüche geben jetzt wie TOR, BROT, ALMA und OBST einen Lagehinweis) · zu frühe Prüfung: `… Zwick erst fünf selber, holde Magd.` (der Zähler zählt die vorab gezwickten Scheine mit) · Stefanie nach der Auflösung: `Die Sprüche waren gar nicht wirr! Ich war ganz knapp dran.` · Benno: `… Hut ab, holde Magd. …` (statt „Respekt“, das der Sandler schon zweimal sagt) · FLUCHT: `Christina aus der Küche: „Hab ich probiert. Er kommt mit. Und redet.“` · Niederlage, Toni-Weg: CHRISTINA `Gewonnen hat nur Toni. Alma sagt, er hat in der Bim wen weggefurzt.` (knüpft an „Ich verlier seit Jahren“ an, nennt die Quelle, Christina sagt „Bim“) · Sackerl: `Stefanie erhält: ein goldenes Apapika-Sackerl! Frag nicht.` (Echo des Autoschlüssels; das Rascheln ist erst die Neuigkeit der nächsten Seite) · abgebrochene Sätze einheitlich mit Halbgeviertstrich ohne Leerzeichen: `ein Geni–`, `Erst–`, `mit–`, `anmer–`. „seit 1987“ bei Benno bleibt (Echo des Schaffners).
- **Rätsel-Ablauf:** Nach einem Fehlversuch steht wieder die Dauerzeile der Tafel (`WORTKONTROLLE! Tipp ein Wort an. …`); eine verneinte Rückfrage zeigt nie mehr die Zeile der Prüfung, und direkt nach der Einleitung zeigt sie `Zwei Scheine sind schon gezwickt. …`. Im Meisterstück wartet die Eingabe nicht mehr auf das Gleiten: Der Tausch gilt sofort, es gleiten nur die Buchstaben, die Sitze (Tippziele) bleiben stehen – zehn Tipps im 105-ms-Takt ergeben BEKLOPPT (vorher gingen Tipps in den 260 ms verloren).
- **Overlay:** Die Leiste ist deckend hinterlegt (`#1b1b2f`, bis an den oberen Rand) und verdeckt Uhr, Beutel und Laufschrift ganz. Das Ausblenden am Ende findet jetzt statt (die Einblend-Animation hielt die Deckkraft fest). Sehr niedrige Bühne: Rasterabstand 4 px, damit die 44 px bis Bühnenhöhe 317 px halten (darunter geben die Zeilen nach: 41,5 px bei 667 × 320).
- **Übriges:** Ein Beute-Flug der vorigen Szene wird beim Szenenwechsel entfernt (flog bei sehr schnellem Blättern ins Bim-Bild). Der Marker `▶` beim Überfahren erscheint nur noch auf Geräten mit echter Maus (`@media (hover: hover)`), sonst blieb er am Touch-Gerät an den stehenden Leistenknöpfen kleben. Die fünfte Halteschlaufe hängt bei 76 % statt 84 % (bei 667 px Breite nicht mehr unter dem Beutel). `index.html`: `<link rel="icon" href="data:,">` – keine Favicon-Anfrage, kein 404 in der Konsole, keine neue Datei.
- **Nicht geändert:** die beiden Prüfungssätze (Schlampig-Fassungen der echten Regel bestehen sie zum Teil; das Meisterstück verlangt danach ohnehin die volle Regel) und alle Vorgaben im Wortlaut (`Holde Magd, bereit für ein Rätsel?`, `Ja, her damit, du Vogel …`, `Toni, bereit?`, `Halts zamm, Adrian`, `goldenes Apapika-Sackerl`).

## Neu in v3.3 (Tempo, Kampfwerte, Rest aus der Abnahme)

**Anlass.** Die Abnahme von v3.2 hat vier Punkte offen gelassen: (1) Nebenpfade über 480 s, (2) der Fünf-Zug-Kampf Toni/Furzkanone gegen den Sandler, (3) die in Abschnitt D zurückgestellten Vorschläge, (4) der Level-Sprung 700 ms nach Seitenbeginn. v3.3 entscheidet alle vier. Wo v3.3 von älteren Abschnitten abweicht, gilt v3.3 – das betrifft ausdrücklich „Schadenswerte und Zugzahlen sind fix“ (v3.1/v3.2), die Tabellen in §5 (Wirkungsfaktoren) und §6.2 (Schaden), „2–5 Züge“ (§6, §11) und „Tippeffekt 18 ms“ (§2, §10) sowie Abschnitt F „Bewusst nicht geändert“ (a)–(c) und Punkt 39.

**Unverändert:** Story, Namen, Attackennamen, Kampfausgänge, Endkampf (4 Runden, alle 16 Folgen ereignisgleich zu v3.2), Talente, PERPLEX-Regel, Gegner-HP und Gegner-Schaden, Geschenk, Gutschein, kein Ton, drei Dateien. Der **Referenzpfad** (Alma, starke Attacke, erster Button) hat dieselben Seiten in derselben Reihenfolge wie v3.2 (87 Seiten, 4 673 Zeichen, Zugzahlen 3/2/3, Rest-HP 18/29/7, Piep-Seite weiter in Kampf 3); nur die Schadenszahlen sind größer.

### A. Kampfwerte und Spielzeit (Punkte 1 und 2)

40. **Schadensbasis** – `game.js` `playerDamage`: `(idx === 0 ? 34 : 26)` → `(idx === 0 ? 45 : 34)`; Kommentar darüber: `B = 34 (stark) / 26 (schwach)` → `B = 45 (stark) / 34 (schwach)`. Formel sonst unverändert (`ceil(B × F × GegnerMaxHP / 10000)`). Die schwache Attacke braucht damit bei Faktor 100 drei statt vier Züge; die starke bleibt bei drei Zügen (zwei bei Faktor 150), zeigt aber sichtbar größere Zahlen – „stark“ bleibt wahr.
41. **Wirkungsfaktoren Sandler** – `ENEMIES.sandler.mult`: `{ Furzkanone: 60 }` → `{ Furzkanone: 75, Schmollmund: 160 }` (160 statt zuerst 150, siehe Abschnitt F, Punkt 50). Furzkanone gegen den Sandler: 17 statt 11 Schaden, drei statt fünf Züge, weiter kleine graue Zahl und Unterzeile `bringt wenig`. Schmollmund gegen den Sandler sitzt jetzt gewaltig (28, zwei Züge; auch Rotzglocke + Schmollmund reicht: 23 + 28 = 51). Damit hat jede der vier Kinder-Attacken genau einen Gegner, bei dem sie besonders wirkt (Furzkanone → Christof, Rotzglocke und Lachanfall → Schaffner, Schmollmund → Sandler), und jedes Kind hat mit jeder Attacke genau einen Zwei-Zug-Kampf.
42. **Wirkungs-Meldungen Sandler** – `ENEMIES.sandler.eff`: `{ Furzkanone: 'Bringt quasi nix. Er kennt Schlimmeres.' }` → `{ Furzkanone: 'Bringt wenig. Er kennt Schlimmeres.', Schmollmund: 'Das sitzt gewaltig! Er schmilzt: „Na geh, Mauserl, net so schaun.“' }` (35 bzw. 66 Z.). Die Mauserl-Pointe aus v3.2 Punkt 11 wandert damit in die Wirkungs-Meldung (S3: die Meldung ersetzt beim ersten Einsatz Variante A; `hit.Schmollmund[0]` bleibt unverändert im Code, wird aber nicht mehr erreicht).
43. **Tipptempo** – `game.js` `say()`: `const tick = opts && opts.auto ? 9 : 18;` → `… ? 9 : 16;`. Tipp-Seiten tippen mit 16 statt 18 ms pro Zeichen (automatische Zeilen weiter 9 ms). Spart auf jedem Pfad ca. 9 s reine Wartezeit, ohne Text, Seite oder Animation anzufassen, und gibt auch gemischten Button-Folgen Luft.
44. **Version** – `TEXT.start.copyright` → `© 2026 Wichtel-Soft · Version 3.3`; Kopfkommentar von `game.js` auf 3.3.

**Schaden neu** (fett = sitzt gewaltig, kursiv = bringt wenig; TROTZ weiter ×1,3 aufgerundet):

| Gegner (HP) | Rotzglocke | Schmollmund | Furzkanone | Lachanfall |
|---|---|---|---|---|
| Christof (40) | 18 | 14 | **27** | 14 |
| Schaffner (45) | **31** | 16 | 21 | **23** |
| Sandler (50) | 23 | **28** | *17* | 17 |

**Zugzahlen neu** (Node-Simulation über `module.exports`, alle Button-Folgen beider Kinder in Kampf 1–3): immer Sieg, **nie mehr als drei Züge**, nie weniger als zwei; kein Treffertext doppelt; keine Seite über 73 Zeichen.

| | nur starke Attacke | nur schwache Attacke | gemischt |
|---|---|---|---|
| Alma | 3 / 2 / 3 (Rest-HP 18 / 29 / 7) | 3 / 3 / 2 (27 / 25 / 40) | Christof immer 3; Schaffner 3 nur nach zweimal Schmollmund, sonst 2; Sandler 2, sobald unter den ersten beiden Zügen ein Schmollmund ist, sonst 3 |
| Toni | 2 / 3 / 3 (31 / 15 / 10) | 3 / 2 / 3 (29 / 36 / 27) | Christof 3 nur nach zweimal Lachanfall, sonst 2; Schaffner 2 nur mit zweimal Lachanfall, sonst 3; Sandler immer 3 |

Folgen daraus (kein Code nötig): Pro Kampf gibt es höchstens zwei Gegnerzüge. Die Clamp-Seite (`… hält mit 1 HP durch.`) wird nicht mehr erreicht (tiefster Stand 7/40 bzw. 10/36) und bleibt als Sicherheitsnetz im Code; ebenso bleiben die dritten Treffer-Varianten (Punkt 33) und die zweiten Gegnertexte (Punkt 34) als unerreichte Reserve stehen. Die Piep-Seite kommt weiter genau einmal: in Kampf 3, wenn Alma dort zwei Treffer einsteckt (Referenzpfad), sonst in Runde 3 des Endkampfs. Der Satz in §5 „der Sandler ist für beide der härteste Brocken“ gilt nicht mehr.

**Spielzeit je Pfad.** Gemessen in Echtzeit (Stand nach Abschnitt F) mit dem Autoplayer des Messverfahrens (667×375; fertige Seite: 0,5 s + 45 ms pro Zeichen, dann Leertaste; Buttons nach 0,4 s; dreimal FLUCHT; Zeit bis `#btn-credits`) in Chrome ohne Drosselung, alle neun Läufe parallel, Heartbeat-Kontrolle: größte Lücke zwischen zwei 20-ms-Ticks 26 ms, keine Lücke über 100 ms.

| Begleiter | Attacke | Button | Züge | Seiten / Zeichen | gemessen (Echtzeit) |
|---|---|---|---|---|---|
| Alma | stark | erster | 3+2+3 | 87 / 4 673 | 450,5 s |
| Alma | stark | zweiter | 3+2+3 | 88 / 4 685 | 451,9 s |
| Alma | schwach | erster | 3+3+2 | 87 / 4 674 | 449,2 s |
| Alma | schwach | zweiter | 3+3+2 | 88 / 4 686 | 450,8 s |
| Toni | stark | erster | 2+3+3 | 87 / 4 623 | 447,2 s |
| Toni | stark | zweiter | 2+3+3 | 88 / 4 635 | 448,4 s |
| Toni | schwach | erster | 3+2+3 | 87 / 4 644 | 446,9 s |
| Toni | schwach | zweiter | 3+2+3 | 88 / 4 656 | 448,1 s |

Alle acht Pfade liegen innerhalb von 5 s beieinander und mindestens 28 s unter der Grenze. Die längste überhaupt mögliche Button-Folge (neun Züge: Alma, Christof stark, Schaffner zweimal Schmollmund, Sandler dreimal Rotzglocke, zweiter Button; 90 Seiten, 4 800 Zeichen) misst 464,0 s – 16 s Reserve; das ist der knappste Pfad, jede neue Seite oder längere Animation ist zuerst gegen ihn zu prüfen. **Die Obergrenze 480 s gilt ab v3.3 für jeden Pfad.** Zur Einordnung: Eine virtuelle Uhr (alle Timer exakt, kein Rendering) liegt je nach Autoplayer 6–9 s unter der Echtzeit; die früher hier genannten Erwartungswerte (virtuell + 13 s, also 454–459 s bzw. ca. 471 s) waren zu vorsichtig geschätzt und sind durch die Messwerte oben ersetzt.

### B. Level-up (Punkt 4)

45. **Level springt mit dem ersten Zeichen der Level-Seite** – `game.js` `victory()`: (a) `const ep = $('.p-info .ep', sc); ep.classList.add('full');` wandert **vor** das Sieg-Banner (direkt nach der Sternchen-Schleife): Der EP-Balken füllt sich in den 0,7 s seiner Transition, während das Banner 0,8 s steht. (b) Nach `b.remove()` und der Level-Rechnung laufen EP-Blitz und Level-Sprung sofort und ohne Bedingung: `animate(ep, 'blitz', 600); $$('.p-info .lv', sc).forEach(x => { x.textContent = 'Lv. ' + L; x.classList.add('up'); });` – unmittelbar vor dem Aufbau der Werte-Box und dem `say(…levelUp…)`. (c) Der Block aus Punkt 39 entfällt ganz (`lvDone`, `lvUp`, der Capture-Listener auf `#stage` und `sleep(700).then(lvUp)`). Ergebnis: Box und Text zeigen vom ersten Zeichen an dieselbe Stufe; Reihenfolge wie im Genre (EP füllt sich → Blitz → neue Stufe); keine Zusatzzeit.

### C. Aus Abschnitt D neu geprüft und umgesetzt (alle ohne Zusatzzeit)

46. **Team-Leiste im Kampfauftakt (Kämpfe 1–3)** – Die Leiste steht jetzt ca. 1,4 s statt der früher befürchteten 0,5 s, weil sie die ganze Zeit von Stefanies Hereingleiten bis zum Einfahren der Kinder-Infobox überbrückt – an genau deren Platz, wie im Genre. `game.js` `battleIntro` (Zweig ohne `boss`): nach `stef.dataset.id = 'stefanie';` → `const tb = addEl($('#scene'), 'teambar', Object.keys(TEAM).map(k => '<i class="on' + (k === st.p.key ? ' pick' : '') + '"></i>').join('') + '<i></i><i></i><i></i><i></i>');` (sechs Plätze, zwei Bälle: Alma, Toni). Direkt vor `const puff = addEl($('#scene'), 'puffcloud');` → `tb.classList.add('go');` (der Ball des gewählten Kindes springt aus der Leiste). In der Zeile `ps.classList.remove('hopout'); puff.remove(); stef.remove();` zusätzlich `tb.remove();`. Kein neues `sleep`. `style.css` (nach `.p-spr.lowhp …`):
    `.teambar { position: absolute; right: 2.5%; bottom: 7%; z-index: 3; display: flex; gap: 5px; padding: 6px 10px 6px 18px; background: #fffdf5; border: 3px solid #2b2b3a; border-radius: 16px 0 0 16px; box-shadow: 3px 3px 0 rgba(43,43,58,.35); animation: infoR .35s ease-out both; pointer-events: none; }`
    `.teambar i { width: 14px; height: 14px; box-sizing: border-box; border-radius: 50%; border: 2px solid #b8b8c8; }`
    `.teambar i.on { border-color: #2b2b3a; background: linear-gradient(#e2503a 0 40%, #2b2b3a 40% 60%, #fff 60%); }`
    `.teambar.go i.pick { transform: translateY(-9px) scale(1.25); opacity: 0; transition: transform .3s ease-out, opacity .3s ease-in .1s; }`
    Reduzierte Bewegung: `.teambar { animation: none; }`, `.teambar.go i.pick { transition: none; }`. Im Endkampf keine Leiste (Stefanie tritt selbst an).
47. **Gegner bei wenig HP** – Mit den neuen Werten steht in jedem Drei-Zug-Kampf der Gegner vor dem K. o. bei 10–32 % – der frühere Ablehnungsgrund („landet nie unter 25 %“) ist weg. `game.js` `setHP`: der Block `if (side === 'p') { const low = val > 0 && val * 5 < max; box.classList.toggle('low', low); $('#scene .p-spr').classList.toggle('lowhp', low); }` wird zu
    `if (!boss) { const low = val > 0 && (side === 'p' ? val * 5 < max : !st.e.scripted && val * 3 <= max); const spr = $('#scene .' + side + '-spr'); if (side === 'e' && low && !spr.classList.contains('lowhp')) emote(st.e.key, 'sweat'); box.classList.toggle('low', low); spr.classList.toggle('lowhp', low); }`
    Schwelle Gegner 1–3: höchstens ein Drittel der HP; Kind unverändert unter 20 %; Adrian nie. Wirkung: einmal ein Schweißtropfen-Emote (vorhandenes `EMOTE.sweat`, 0,9 s, läuft neben der Treffer-Seite her), Balkenrest blinkt, Figur atmet schneller. `style.css`: `.p-info.low .hp i` → `.p-info.low .hp i, .e-info.low .hp i`; `.p-spr.lowhp .breath svg` → `.p-spr.lowhp .breath svg, .e-spr.lowhp .breath svg` (jeweils auch im Reduced-Motion-Block); neu `.e-spr .emote { left: 12%; top: 5%; }` (neben dem Kopf, frei von den PERPLEX-Sternen) und `.e-spr[data-id="christof"] .emote { left: 22%; top: 2%; }`.
48. **Hintergrund hinter den Infoboxen (Endkampf)** – Im Endkampf schaute das Post-it halb unter Adrians Infobox hervor (`zu ihr! – C.`), darüber ragte die Pokal-Gravur heraus. `style.css`: die vorhandene Regel `#scene.battle .bg-bedroom .mattress, … , #scene.battle .bg-train .led { opacity: 0; }` um `#scene.battle .bg-living .postit, #scene.battle .bg-living .pokal, #scene.battle .bg-living .buch, #scene.battle .bg-living .hantel` erweitern. Post-it und Pokal bleiben in Szene 4 und in der Niederlage-Szene voll sichtbar. Die übrigen Kampfbilder bleiben, wie sie sind (siehe D).
49. **Deko: Hantel bei Adrian** – Christinas `er war trainieren` bekommt ein Bild. `game.js` `BG.living`: zwischen `<div class="teppich"></div>` und `<div class="tisch"></div>` → `<div class="hantel"></div>`. `style.css` (vor `.bg-living .teppich`): `.bg-living .hantel { left: 86.5%; bottom: 4%; width: 30px; height: 4px; background: #9a9aa6; border: 2px solid #2b2b3a; box-sizing: content-box; }`, `.bg-living .hantel::before, .bg-living .hantel::after { content: ""; position: absolute; top: -7px; width: 7px; height: 14px; background: #3a3a4a; border: 2px solid #2b2b3a; border-radius: 3px; }`, `.bg-living .hantel::before { left: -3px; }`, `.bg-living .hantel::after { right: -3px; }`. Liegt rechts neben Adrian am Boden, frei von Figuren, Tisch und Küchentür (Szene 4 und Niederlage-Szene; im Kampf ausgeblendet, Punkt 48).

### D. Endgültig gestrichen (entschieden, nicht mehr offen)

- **Sandler vor dem Würstelstand / Wien umstellen:** Die Tafel `KÄSEKRAINER 4,90` ist in Szene 3 neben dem Sandler vollständig lesbar (im Kampf ist sie ausgeblendet, Punkt 54); ein Umstellen brächte ihn vor die Taube, deren Gag-Kette (schaut weg → hüpft → schaut nicht weg) wichtiger ist.
- **Weitere Hintergrundobjekte hinter den Infoboxen (Schlafzimmer, Zug, Wien):** Fenster und Vorhang im Schlafzimmer gehören zum Ultraschnarcher-Effekt (Vorhang flattert) und müssen sichtbar bleiben; im Zug und in Wien liegt nur Kulisse ohne Schrift unter den Boxen – die störenden Teile (Bett, Straßenschild, LED) sind seit v3 ausgeblendet. Unter der Gegner-Plattform in Wien lag noch die Würstelstand-Tafel; die blendet Punkt 54 aus.
- **Talent-Zeile und Status-Etiketten größer als 10 px auf schmalen Bühnen** (auf Bühnen ab 780 px wachsen sie, Punkt 53): 10 px ist die in v3.2 festgelegte Mindestgröße und bei 667 px gut lesbar; schon 11 px lässt `WINDELPOLSTER: der erste Treffer federt ab.` auf schmalen Bühnen (552 px) umbrechen und drängt `GRANTIGER SCHAFFNER` in die Auslassung.
- **Jeton neben dem Gutscheinsatz:** Der Jeton steht schon zweimal am Gutschein (Spalten-Icon neben dem Würfel und Beutel-Reihe oben links); ein drittes Mal im Fließtext kostet Zeilenhöhe in der knappsten Spalte.
- **Partyhut der Taube:** bei 15 % Figurenhöhe wäre der Hut ca. 8 px groß und müsste jede Spiegelung der Taube mitmachen – nicht erkennbar, aber fehleranfällig.
- **Handy mit Weckern, Schuhe:** bräuchten neue Sprites in einer Größe, in der man sie nicht erkennt; das Schlafzimmer ist mit Flasche, Pizza, Socke und Lacke schon voll.
- **Zweites Stock-Schild, Ruhezone-Schild:** bräuchten Schrift unter 10 px; `4. STOCK (KEIN LIFT)` und das Ruhe-Piktogramm samt `RUHEZONE`-Zeile des Schaffners erzählen den Witz bereits.
- **Mindeststandzeit für Gegner-Ansagen, Stempel verschieben, Container-Query:** bleiben aus den in v3.2 genannten Gründen gestrichen (Etikett aus Punkt 18 bzw. Punkt 25 lösen es).

### E. Abnahme v3.3

- Node (`module.exports`): alle Button-Folgen Kampf 1–3 für beide Kinder → immer `win`, 2–3 Züge, Schaden laut Tabelle oben, kein Treffertext doppelt, keine Seite über 73 Zeichen; Referenzpfad Alma/stark seiten- und textgleich zu v3.2; Endkampf alle 16 Folgen ereignisgleich zu v3.2 (`lose` nach genau 4 Runden).
- Messlauf im Verfahren von v3.1 für **alle acht** Pfade (Begleiter × Attacke × Button): jeder ≤ 480 s, gemessen 446,9–451,9 s; zusätzlich die Neun-Zug-Folge (oben), gemessen 464,0 s.
- Sichtprüfung 667×375: Team-Leiste in allen drei Auftakten (Alma: erster Ball springt, Toni: zweiter), Schweißtropfen bei Christof (liegend), Schaffner und Sandler ohne Überdeckung mit den PERPLEX-Sternen, Level-Seite zeigt vom ersten Zeichen an die neue Stufe (gelb hinterlegt), Endkampf ohne angeschnittenes Post-it, Hantel in Szene 4 und Niederlage-Szene frei sichtbar. Einmal mit reduzierter Bewegung.
- Weiter offen bleibt nur, was kein Code lösen kann: der Blick aufs echte iPhone (Safe-Area, Abschnitt E von v3.2).

### F. Nachbesserung nach der Abnahme v3.3

Die Abnahme hat neun kleine Punkte gemeldet (kein Verstoß). Entscheidungen:

50. **Rechenunfall Sandler (23 + 26 = 49)** – `ENEMIES.sandler.mult.Schmollmund`: `150` → `160`. Schmollmund macht 28 statt 26 Schaden; Rotzglocke + Schmollmund (in beiden Reihenfolgen) ist jetzt ein Zwei-Zug-Sieg (51 ≥ 50) statt Rest-HP 1. Standardpfade unverändert (zweimal Schmollmund war schon ein Zwei-Zug-Sieg, dreimal Rotzglocke bleibt bei drei Zügen, Rest-HP 7). Simulation: 38 Button-Folgen, immer Sieg, 2–3 Züge, Texte der vier Standardfolgen je Kind unverändert.
51. **Teamwahl sofort tippbar** – `game.js` `pickScreen`: `waitButtons(cards)` startet jetzt **vor** dem Aufblenden; `fadeIn()` läuft parallel, das Heil-Ritual startet wie bisher nach dem Aufblenden, und vor der Rückgabe wird auf das Ende des Aufblendens gewartet (`await Promise.all([shown, sleep(200)])`), damit das folgende Abblenden nicht in ein laufendes Aufblenden fällt. Es bleibt nur die allgemeine 250-ms-Sperre gegen durchgereichte Doppeltipper. Gemessen: Der erste Autoplayer-Klick (0,4 s nach Erscheinen) wird in allen drei Teamwahlen angenommen (431–443 ms vom Erscheinen bis zur markierten Karte, vorher ca. 0,85–1,2 s und zwei bis vier Klicks). Spart ca. 0,5 s pro Teamwahl.
52. **Ballsprung der Team-Leiste sichtbar** – `style.css`: `.teambar.go i.pick` nutzt statt der 0,3-s-Transition (9 px) die Animation `ballout` (0,54 s, füllt die vorhandenen 560 ms bis zum Entfernen der Leiste – keine Zusatzzeit): kurz stauchen, 30–34 px hochspringen, auf 1,7-fache Größe wachsen, gelber Ring (`box-shadow 0 0 0 3px #ffcb05`), erst im letzten Fünftel ausblenden. Reduzierte Bewegung: keine Animation, der gewählte Ball wird nur blass (`opacity: .25`).
53. **Breite Bühne (`#stage.wide`)** – `game.js` `checkOrientation`: neue Klasse `wide`, wenn die Bühne mindestens 780 px breit ist (932×430 mit und ohne Safe-Area; 667 px und 844 px mit Safe-Area – Bühne 734 px – bleiben unverändert). `style.css`: `#stage.wide .info { font-size: 14px; padding: 7px 13px 8px; }` (15 px ließe `GRANTIGER SCHAFFNER` bei 780 px Bühne in die Auslassung laufen), `.info .lv` 13 px, `.st` 12 px (Padding 1px 5px), `.hprow > b` 11 px, `.hpnum` 13 px, `.card .tal` 12 px, `.card .cl` 11 px. Geprüft bei Bühne 900×414, 828×374, 798×393 und an der Schwelle 780×350: `GRANTIGER SCHAFFNER Lv. 52 GRANTIG` und `WINDELPOLSTER: der erste Treffer federt ab.` einzeilig, ohne Auslassung. Auf schmalen Bühnen bleibt es bei 10 px (Abschnitt D).
54. **Würstelstand-Tafel im Kampf** – `style.css`: die Ausblend-Regel für Kampfbilder um `#scene.battle .bg-street .wurst .tafel` erweitert. In Kampf 3 schaut kein angeschnittenes `KÄSEKRAINER 4,90` mehr unter Plattform und Sandler hervor; der Stand selbst bleibt als schriftlose Kulisse, in Szene 3 ist die Tafel unverändert lesbar.
55. **Gutschein niedrig, aber breit** – `style.css`: `#stage.short.wide .v-col p { font-size: 13.5px; }`, `.v-col h3` 15 px, `.v-sub` 13 px. Bei Bühne 798×393 (932×430 mit Safe-Area) steht der Fließtext mit 13,5 statt 12,5 px; beide Spalten behalten 22 px Luft, kein Überlauf, keine ausgeblendeten Bilder.
56. **Spielzeit-Doku** – Tabelle in Abschnitt A durch Echtzeit-Messwerte ersetzt (siehe dort). Knappster Pfad 464,0 s (vorher 465,3–465,6 s); mehr Reserve wäre nur mit einem Eingriff in die Kampfwerte des Referenzpfads zu haben und ist nicht nötig.
57. **Nachgeholte Sichtprüfungen** – (a) Kompletter Durchlauf mit `prefers-reduced-motion: reduce` (per DevTools-Emulation, 667×375, Toni/stark): 87 Seiten, keine Fehler, Team-Leiste, Level-Seiten, Kugelphase und Gutschein in Ordnung. (b) Kugelphase als Standbilder (Wackler 1–3 und Risse) bei 667×375 normal und reduziert geprüft: goldene Kugel mittig im Lichtkegel, Beutel-Reihe oben rechts frei, Punkte-Zeile in der Textbox.
- **Weiter offen (kein Code):** der Blick aufs echte iPhone. Auf dem Entwicklungsrechner ist kein iOS-Simulator verfügbar (kein vollständiges Xcode); die Safe-Area ist weiter nur über `#wrap`-Padding simuliert (Bühne 798×393).

## Neu in v3.2 (Feinschliff)

**Anlass.** Drei Prüfberichte zu v3.1 (Lektor 8 · Genre 8,5 · Optik 8). Der Schnitt hat ein paar Löcher hinterlassen (Bezüge auf Gestrichenes), einzelne Zeilen sind schwächer als ihr Umfeld, und einige kleine Genre- und Optik-Details fehlen. v3.2 schließt die Löcher und poliert – **ohne** Story, Namen, Attackennamen, Schadenswerte, Zugzahlen oder Kampfausgänge anzufassen. Wo v3.2 von v3.1 abweicht, gilt v3.2; die Wortlaute in §6/§7 sind entsprechend zu lesen.

**Rahmen (verbindlich).** Messzeit ≤ 480 s im Verfahren von v3.1 (Stand v3.1: 459 s). Jede Seite ≤ 73 Zeichen. Seitenzahl netto **+1** (86 → 87 im Messpfad). Keine Animation wird länger; drei werden kürzer. Kein Ton, keine externen Ressourcen, drei Dateien. `battleTurn` rechnet unverändert; es bekommt nur ein zusätzliches Anzeige-Feld (`label`, Punkt 18).

**Zeitrechnung (Referenzpfad Alma/stark/erster Button).** Textänderungen +79 Zeichen ≈ +5,0 s; neue Seite (Punkt 9) 67 Zeichen ≈ +4,7 s; HP-Balken (Punkt 22) ca. −1,5 s; VS-Banner (Punkt 24) −0,05 s. Erwartung: **ca. 467 s**. **Notbremse:** Liegt die Nachmessung über 476 s, entfällt zuerst die neue Seite aus Punkt 9; danach gilt die Reserve-Liste aus v3.1.

### A. Text (`game.js`, alt → neu, wörtlich)

1. **Loch „Warum Wien?“** – `SCENES.intro.steps[3]` (STEFANIE): `WIE SPÄT?! Der Zug nach Wien fährt um 08:05!` → `WIE SPÄT?! Um 08:05 fährt der Zug nach Wien – Wichteln bei Adrian!` (66 Z.). Regie unverändert. Damit haben die Hetzjagd, `zwei Straßen bis zu Adrian` und `zwölf Minuten zu spät` ein Ziel.
2. **Toni-Pfad** – `SCENES.intro.steps[8]` (ALMA): `Ich! Aber danach gibt’s Frühstück. Das ist der Deal.` → `Wir! Aber danach gibt’s Frühstück. Das ist der Deal.` (52 Z.). Almas Kampfzeile `Deal ist Deal` passt weiter.
3. **Schwächste Attackenzeile** – `ENEMIES.christof.attacks[0].text`: `Das Bett bebt. Ohren zuhalten hilft nichts.` → `Das Bett bebt. In Wien schlägt ein Seismograf aus.` (50 Z.).
4. **Bezug auf Gestrichenes** – `ENEMIES.christof.win.steps[1]` (CHRISTOF): `Bringst mir was vom Essen mit…? Chrrrr…` → `Bringst mir vom Wichteln was zum Essen mit…? Chrrrr…` (52 Z.). Bereitet `kommt aber zum Essen` (Abspann) und das Familienessen vor.
5. **Genre-Reim Kampf 2** – `ENEMIES.schaffner.start`: `Aufgabe 2: Den GRANTIGEN SCHAFFNER überstehen. Mit Würde. Oder ohne.` → `Aufgabe 2: GRANTIGER SCHAFFNER möchte kämpfen! Mit Würde. Oder ohne.` (68 Z.).
6. **Bezug auf Gestrichenes** – `ENEMIES.schaffner.intro`: `Kinder unter sechs fahren gratis. Aber NICHT in diesem Ton!` → `Kinder unter sechs fahren gratis. Aber NICHT mit diesem Blick!` (62 Z.). Bereitet den Strafzettel fürs Schauen vor, funktioniert in beiden Pfaden.
7. **Österreichisch** – `ENEMIES.schaffner.attacks[0].text`: `„DAS IST EIN RUHEABTEIL!!!“ – {P} klingeln die Ohren.` → `„DAS IST EINE RUHEZONE!!!“ – {P} klingeln die Ohren.` (passt zum vorhandenen Ruhe-Piktogramm im Waggon).
8. **Widerspruch „Ausnahmsweise“ + Strafzettel** – `ENEMIES.schaffner.win.steps[0]` (SCHAFFNER): `Na gut. Ausnahmsweise. Aber ich merk mir Ihr Gesicht!` → `Na gut, fahrts weiter. Aber DAS da nehmen S’ mit. Aus Prinzip!` (62 Z.). `steps[1]` (Erzähler): `Stefanie erhält: STRAFZETTEL! 135 Euro. Aus Prinzip.` → `Stefanie erhält: STRAFZETTEL! 135 Euro. Fürs freche Schauen.` (60 Z.), Regie unverändert. Der Gag steht damit auch im 2-Zug-Kampf, in dem die Attacke `Strafzettel des Todes` gar nicht fällt.
9. **Neue Seite (Rückholung aus v3.1, einzige Zusatzseite)** – `ENEMIES.schaffner.win.steps[2]` neu (Erzähler, ohne Regie): `Durchsage: „Nächster Halt: Wien. Bitte … ach, steigts einfach aus.“` (67 Z.). Gibt Kapitel 2 einen Schluss und bringt die Truppe nach Wien.
10. **Genre-Reim Kampf 3** – `ENEMIES.sandler.start`: `Aufgabe 3: Am SANDLER vorbei. Mit Stil. Oder mit Rotz und Windel.` → `Aufgabe 3: SANDLER möchte im Weg stehen! Da hilft nur Rotz und Windel.` (70 Z.). `Rotz und Windel` bleibt wörtlich (Auszahlung in Punkt 15).
11. **Doppelter Witz** – `ENEMIES.sandler.hit.Schmollmund[0]`: `Alma schmollt. Der Sandler kriegt ein schlechtes Gewissen.` → `Alma schmollt. Der Sandler schmilzt: „Na geh, Mauserl, net so schaun.“` (70 Z.).
12. **Verschenkte Pointenstelle** – `ENEMIES.sandler.win.steps[1]`: `Stefanie erhält: GLÜCKSJETON! Wofür, weiß sie noch nicht.` → `Stefanie erhält: GLÜCKSJETON! Riecht streng. Glück ist Glück.` (61 Z.), Regie unverändert (Muster wie `Er ist warm. Frag nicht.`).
13. **„für alle“ stimmt nicht** – `SCENES.defeat.steps[1]` (ADRIAN): `Stimmt. Kann keiner. Darum gibt’s für alle einen Trostpreis.` → `Stimmt. Kann keiner. Darum gibt’s fürs Probieren einen Trostpreis.` (66 Z.). (Ersetzt die Anmerkung T10 `für alle` aus v3.1.)
14. **Tauben-Auszahlung** – `SCENES.finale.a[1]`: `Die Taube am Fensterbrett schaut hin: Der Pokéball wackelt!` → `Diesmal schaut die Taube nicht weg: Der Pokéball wackelt!` (57 Z.), Regie unverändert. Zahlt `Die Taube schaut weg.` (Wien) aus; Gag-Kette: schaut weg → hüpft hinterher → schaut nicht mehr weg.
15. **Pfadneutrale Liebeserklärung** – `SCENES.finale.b[1]` (ADRIAN): `Verschlafen, laut, mit Rotzglocke im Gepäck. Wir tauschen nix um.` → `Verschlafen, laut, mit Rotz und Windel im Gepäck. Wir tauschen nix um.` (70 Z.).
16. **Gutschein, Version** – `VOUCHER.cols[1].text`: `… All-You-Can-Eat bei Ebi – …` → `… All-You-Can-Eat beim Ebi – …` (Rest wörtlich). `TEXT.start.copyright` → `© 2026 Wichtel-Soft · Version 3.2`; Kopfkommentar von `game.js` auf 3.2.

### B. Kampf und Genre-Details (keine Zusatzzeit)

17. **Gegner-Infobox geht mit dem Gegner** – `game.js` `ANIM.enemyKO`: direkt nach `setFace(s, 'ko')` zusätzlich `$('#scene .e-info').classList.add('weg')` (nicht abwarten). `style.css`: `.e-info.weg { transform: translateX(-115%); transition: transform .3s ease-in; }`; unter `prefers-reduced-motion`: `.e-info.weg { transition: none; opacity: 0; }`. Das Siegbild (Banner, Werte-Box) ist damit aufgeräumt.
18. **Attackenname bleibt lesbar** – Die automatische Zeile `{G} setzt {A} ein!` steht nur 1,1–1,9 s. Lösung ohne Zeitkosten: Die folgende Wirkungsseite trägt den Attackennamen als Etikett. `game.js` `battleTurn`: drei `say`-Ereignisse bekommen ein Feld `label` – (a) Daneben-Seite: `{ say: …miss/miss2…, label: ea.name }`, (b) Trefferseite: `{ say: pad ? TEXT.polster : fillText(ea.text, v), label: ea.name }`, (c) Endkampf: `{ say: fillText(sc.text, v), label: atk }`. `play()`: `await say(ev.label ? ev.label.toUpperCase() : null, ev.say, { auto: ev.auto })`. `style.css`: `#tb-label { white-space: nowrap; }` (Standardfarbe `#2b2b3a`, kein Sprecher-Wackeln, weil kein Akteur so heißt). Ergebnis: `TODESFURZ`, `STRAFZETTEL DES TODES`, `UNSCHLAGBARE ARGUMENTE` usw. stehen bis zum Tap über dem Effekttext. Rechnung, Reihenfolge und Zahl der Ereignisse bleiben gleich.
19. **PERPLEX sichtbar am Gegner** – `game.js` `setStatus`: bei `side === 'e'` – ist `v === TEXT.perplex` und noch kein `.dizzy` da, an `#scene .e-spr` anhängen: `<div class="dizzy"><i>✦</i><i>?</i><i>✦</i></div>`; sonst `.dizzy` entfernen. `style.css`: `.dizzy { position: absolute; left: 50%; top: 6%; width: 0; height: 0; z-index: 4; pointer-events: none; }`, `.dizzy i { position: absolute; left: -6px; top: 0; font-style: normal; font-size: 15px; line-height: 1; color: #b06cff; text-shadow: 1px 0 0 #2b2b3a, -1px 0 0 #2b2b3a, 0 1px 0 #2b2b3a, 0 -1px 0 #2b2b3a; animation: dizzy 1.2s linear infinite; }`, `.dizzy i:nth-child(2) { color: #ffcb05; animation-delay: -.4s; }`, `.dizzy i:nth-child(3) { animation-delay: -.8s; }`, `@keyframes dizzy { 0%, 100% { transform: translate(-22px, 0) scale(.8); } 25% { transform: translate(0, 5px) scale(1.1); } 50% { transform: translate(22px, 0) scale(.8); } 75% { transform: translate(0, -5px) scale(.6); } }`. Bei Christof (liegt) per `.e-spr[data-id="christof"] .dizzy` über den Kopf rücken (per Screenshot einstellen). Reduzierte Bewegung: `animation: none`, die drei Zeichen stehen nebeneinander (`translateX(-16px)` / `0` / `16px`).
20. **Warnung bei wenig HP** – `style.css`: `.p-info.low .hp i { animation: lowpulse .6s steps(2, start) infinite; }` (Balkenrest blinkt im Takt des HP-Schildchens). `game.js` `setHP`: neben `box.classList.toggle('low', …)` auch `$('#scene .p-spr').classList.toggle('lowhp', …)` mit derselben Bedingung; `style.css`: `.p-spr.lowhp .breath svg { animation-duration: 1.2s; }`. Reduzierte Bewegung: beide aus.
21. **Level-Sprung mit Akzent** – `game.js` `victory()`: Das Setzen von `Lv. {L}` wandert in den vorhandenen `sleep(700).then(…)` zum EP-Blitz; dabei bekommen die `.p-info .lv`-Elemente die Klasse `up`. `style.css`: `.info .lv.up { background: #ffcb05; color: #2b2b3a; padding: 0 3px; animation: stpop .3s ease-out; }`.
22. **HP-Balken nach Wucht** – `game.js` `setHP` (nicht Endgegner-Zweig): `const dur = reduced ? 150 : Math.min(600, Math.round(250 + 700 * Math.abs(val - from) / max));` statt fest 600 ms; 12 Schritte bleiben. Nie länger als bisher, kleine Treffer deutlich flotter.
23. **Blitz nur, wo er etwas bedeutet** – `game.js` `flash(soft)`: setzt/entfernt die Klasse `soft` an `#flash`. `style.css`: `@keyframes flashSoft` aus dem Reduced-Motion-Block nach oben ziehen (dort bleibt die Regel `#flash.on`), neu `#flash.soft.on { animation-name: flashSoft; }` (Deckkraft 0,25). `play()`: bei `ev.dmg === 'e'` merkt sich `st.hitSize = ev.size || null`. `ANIM.enemyHit`: `flash(st.hitSize !== 'big')` – voller Blitz nur bei großen Treffern (verstärkt, TROTZIG, K. o.). `ANIM.playerHit`: `flash(!st.e.scripted)` – weich bei den Kindern, voll bei Adrians vier Schlägen. Sprite-Blinken und Schütteln bleiben überall.
24. **Erster Schlag im Endkampf** – `game.js` `battleIntro`: im `boss`-Fall vor der senkrechten Blende `animate($('#stage'), 'jolt', 250); await flash();` (150 ms); VS-Standzeit `sleep(1200)` → `sleep(1000)`. Netto −50 ms.

### C. Optik

25. **Gutschein läuft auf iPhones mit Notch über (wichtigster Optik-Punkt)** – Die Kompaktregeln hängen an der Viewport-Höhe, nicht an der Bühnenhöhe. `game.js` `checkOrientation()` (läuft bei Boot und jedem `resize`): `const sh = $('#stage').clientHeight; $('#stage').classList.toggle('short', sh < 400); $('#stage').classList.toggle('tiny', sh < 345);`. `style.css`: Block `@media (max-height: 385px) { #voucher …, .v-icons svg …, .v-col h3 …, .v-col p …, .v-sub … }` wird zu denselben Regeln mit Präfix `#stage.short` (ohne Media-Query), ergänzt um `#stage.short .v-heads svg { width: 30px; height: 30px; }` und `#stage.short .v-sub { padding-right: 64px; }` (Unterzeile berührt den Stempel nicht mehr). `@media (max-height: 340px) { .v-heads { display: none; } }` wird zu `#stage.tiny .v-heads { display: none; }`, dazu `#stage.tiny #voucher { padding: 10px 22px 8px; }`, `#stage.tiny .v-icons svg { width: 34px; height: 34px; }`, `#stage.tiny .v-col p { font-size: 12px; line-height: 1.2; }`. Sicherheitsnetz für alle Größen: `.v-pics { flex: 0 1 auto; min-height: 0; overflow: hidden; }`, `.v-col p { flex: 0 0 auto; }` – notfalls schrumpfen die Bilder, nie der Text. Abnahme: Bühne 651×359, 734×353 (Safe-Area simuliert), 828×303 und 552×304 – kein Text außerhalb seiner Spalte, nichts auf dem Fußtext.
26. **Gutschein lesbar** – `style.css` `.v-mini { color: #6b5a30; }` (war `#8a7a50`). `game.js` `confettiPiece`: im Niesel-Modus (`drizzle`) `left` nur in den äußeren 10 % (`Math.random() < .5 ? Math.random() * 10 : 90 + Math.random() * 10`) und `--dx` höchstens ±20 px; Start-Salve und Seitenfontänen bleiben.
27. **Reduzierte Bewegung, zwei Lücken** – `style.css` im Reduced-Motion-Block: `.bg-train.ruckel` in die `animation: none`-Liste; `.bg-train .led i { left: 4px; }` (statische Anzeige statt leerem Schild).
28. **Pointen-Schilder lesbar (10 px)** – `style.css`: `.bg-stairs .schild` 8 → 10 px (bricht auf zwei Zeilen um, gewollt), `.bg-stairs .stock` 9 → 10 px, `.bg-living .postit` 9 → 10 px und `width: 58px` → `66px`, `.bg-street .wurst .tafel` 9 → 10 px, `.route .pt .lb` 9 → 10 px. `RHETORIK` (7 px) bleibt Deko.
29. **Beutel erkennbar** – `style.css`: `#bag .slot` und `.lootfly` 22 → 26 px.
30. **Die Beschenkte ist im Bild, wenn das Geschenk aufgeht** – `game.js` `finale()`: Stefanie wird nach dem Wurf nicht mehr entfernt, sondern geparkt: nach dem Ausblenden `fadeout` weg, Klasse `gone` dazu, `style.left = '20%'`, `style.height = '46%'` (gleiche Größe wie der kleine Adrian rechts); nur `adrianBig` wird entfernt. `SCENES.finale.b[0]` Regie: `['enter:adrian', 'enter:stefanie', 'mood:adrian:joy']`; `b[2]` Regie: `['mood:adrian:idle', 'mood:stefanie:joy', 'shakeMore']`; bei `lidoff` zusätzlich `animate(actor('stefanie'), 'hop', 900)` (nicht abwarten). Adrians `Schön, dass es dich gibt` hat damit ein Gegenüber.
31. **Niederlage-Pose** – `game.js` `SCENES.defeat.actors` Stefanie: `x: 4, y: 0` → `x: 7, y: 4` (Beine frei von der Textbox-Kante, Sprecher-Etikett nicht mehr über dem Rucksack; darf Alma auf der Couch nicht verdecken – sonst `x: 6`).
32. **Pokal mit Gravur** – `style.css`: `.bg-living .pokal::after { content: "1. PLATZ\A RECHTHABEN"; white-space: pre; position: absolute; left: 100%; top: 2px; margin-left: 4px; font-size: 10px; line-height: 1.1; color: #2b2b3a; letter-spacing: 0; }`. Sichtbar in Szene 4 und in der Niederlage-Szene; im Kampf liegt Adrians Infobox darüber.

### D. Verworfen (mit Grund)

- **Lektor, Wortlaut zu 8, 12, 14:** Anliegen übernommen, Wortlaut ersetzt. `Im Zug hätt sie ihn gebraucht` ist unlogisch (ein Jeton hilft im Zug nicht); `… mitgeflogen: Der Pokéball wackelt!` verbindet zwei Sätze ohne Zusammenhang; ein zweites `junge Dame` wäre eine Wiederholung aus Szene 2.
- **Mindeststandzeit für Gegner-Ansagen:** kostet 5–8 s und frisst die Reserve; Punkt 18 löst es gratis.
- **Team-Leiste mit zwei Punkten im Auftakt:** wäre nur 520 ms sichtbar; länger zeigen kostet Zeit.
- **Gegner-Emote bei wenig HP:** unter 25 % landet im Referenzpfad kein Gegner vor dem K. o.; Aufwand ohne sichtbare Wirkung. PERPLEX-Sterne (19) und HP-Warnung (20) decken das Feedback ab.
- **Hintergrundobjekte hinter den Infoboxen ausblenden, Wien umstellen (Mistkübel, Sandler):** Positionen hängen an Choreografie und Karton; Gewinn klein, Risiko neuer Überdeckungen (Sandler verdeckt dann die Taube).
- **Talent-Zeile und Status-Etiketten größer:** `WINDELPOLSTER: …` bricht bei 11 px in der Team-Karte um.
- **Stempel verschieben:** müsste aus dem Rahmen heraus (v3: Stempel innerhalb des Rahmens); stattdessen rückt die Unterzeile (25).
- **Container-Query für den Gutschein:** die JS-Klasse (25) leistet dasselbe auf jedem iOS.
- **Jeton am Gutschein neben den Satz, Partyhut der Taube, Handy mit Weckern, Schuhe, Hantel, zweites Stock-Schild, Ruhezone-Schild:** Partyhut wäre hinter dem Gutschein unsichtbar; das Ruhe-Piktogramm gibt es schon (jetzt mit passendem Text, Punkt 7); der Rest braucht neue Sprites oder Schrift unter 10 px.

### E. Abnahme v3.2

- Messlauf wie v3.1 (667×375, 0,5 s + 45 ms/Zeichen): ≤ 480 s, erwartet ca. 467 s; sonst Notbremse (oben).
- Alle Seiten ≤ 73 Zeichen (auch mit `{P}` = `Alma`/`Toni`); keine Seite über 2 Zeilen bei 667 px.
- Je ein Durchgang Alma und Toni: kein Bezug mehr auf Ungesagtes (Punkte 1, 2, 4, 6, 15).
- `battleTurn`: gleiche Ereignisfolge und gleiche HP-Verläufe wie v3.1, einziger Unterschied das Feld `label`.
- Gutschein-Prüfung laut Punkt 25; danach einmal am echten iPhone (Safari und Home-Bildschirm) ansehen – dabei auch VS-Banner, Finisher-Ruck, Ballwurf und Deckel in Echtzeit, bevor an deren Timing gedreht wird.

### F. Nachbesserung nach der Abnahme v3.2

Die Abnahme hat acht kleine Punkte gemeldet. Geändert wurde nur, was den Referenzpfad nicht verlängert; Schadenswerte, Zugzahlen, Kampfausgänge und die Ereignisfolge von `battleTurn` sind unverändert (Node-Vergleich gegen den Stand vor der Nachbesserung: 24 592 Folgen, gleiche Ereignisse und HP, nur andere Wortlaute an den unten genannten Stellen). Die Versionsangabe bleibt `3.2`.

33. **Keine Textwiederholung in einem Kampf (Treffertexte)** – `ENEMIES.*.hit` hat je Attacke **drei** Varianten `[A, B, C]`, reihum (`n % 3`). Mit Wirkungs-Meldung lautet die Folge Meldung → B → C → A. Damit fällt in keiner der 24 576 Button-Folgen der Kämpfe 1–3 ein Treffertext zweimal (vorher 5 632 Wiederholungen über alle Folgen). Variante C, wörtlich:
    - Christof – Rotzglocke: `Dritte Glocke, aufs Kissen. Christof kuschelt sich hinein. Pfui.` · Schmollmund: `Alma schmollt mit Unterlippe. Christof murmelt: „Entschuldigung.“` · Furzkanone: `Dritte Salve. Christof wedelt im Schlaf. Es hilft ihm nichts.` · Lachanfall: `Toni prustet los. Christof zuckt und murmelt: „Bin eh wach.“`
    - Schaffner – Rotzglocke: `Dritter Treffer, aufs Kapperl. Er salutiert vor Schreck.` · Schmollmund: `Alma schmollt auf Anschlag. Er locht vor Rührung daneben.` · Furzkanone: `Dritte Ladung. Die Fenster beschlagen. Er wedelt mit dem Fahrplan.` · Lachanfall: `Toni kriegt Schluckauf vor Lachen. Dem Schaffner entgleist die Miene.`
    - Sandler – Rotzglocke: `Volltreffer am Mantel. „Den wasch i eh nie.“ Trotzdem: Aua.` · Schmollmund: `Alma schmollt mit Kulleraugen. Er schnäuzt sich: „Is nur der Wind.“` · Furzkanone: `Der Sandler schnuppert fachmännisch: „Na bumm. Mit Abgang.“` · Lachanfall: `Toni gackert. Der Sandler haut sich aufs Knie. Das tut ihm weh.`
34. **Keine Textwiederholung in einem Kampf (Gegner-Attacken)** – Jede Attacke der Gegner 1–3 hat einen zweiten Effekttext `text2`; `battleTurn` zählt pro Kampf mit (`st.eShown`), der zweite gezeigte Treffer derselben Attacke nimmt `text2`. Die Windelpolster-Seite zählt nicht mit. Wörtlich:
    - Ultraschnarcher: `Die Fenster klirren. Der Nachbar klopft zurück.` · Todesfurz: `Sogar der Wecker beschlägt. {P} atmet durch den Mund.`
    - Unnötiges Anschreien: `„UND FÜSSE VOM SITZ!!!“ – {P} hat die Füße gar nicht oben.` · Strafzettel des Todes: `Noch einer: 135 Euro wegen „Atmen in der Ruhezone“. Autsch.`
    - Achselschweiß des Jahrhunderts: `Er hebt den anderen Arm. Jahrgang 2003. {P} wird schwindlig.` · Biorülpser: `Nachschlag mit Zwiebelnote. {P} wird noch ein bisserl grüner.`
35. **Clamp und Piep nicht im selben Kampf** – `play()`: Die Piep-Seite entfällt in einem Kampf, der schon die Clamp-Seite (`… hält mit 1 HP durch.`) gezeigt hat (`!st.clampShown`); sie kommt dann beim nächsten Anlass (spätestens Runde 3 des Endkampfs). Betrifft nur den Fünf-Zug-Kampf Toni/Furzkanone gegen den Sandler, der damit eine Seite kürzer ist. Der Referenzpfad ist nicht betroffen (Piep-Seite weiter in Kampf 3).
36. **PERPLEX-Sterne auffälliger** – `style.css`: `.dizzy i` 15 → 21 px (`left: -8px`), Kreisbahn ±22/±5 → ±28/±7 px; reduzierte Bewegung: ±16 → ±22 px. Position bei Christof unverändert (links der Schnarch-Z).
37. **Gutschein bei Notch-Bühnen** – `style.css`: `#stage.short .v-col { padding-left: 5px; padding-right: 5px; }` (war 8 px). Bei Bühne 734×353 stehen beide Sätze in drei statt vier Zeilen: 9 px Luft unter dem Text, 6 px zwischen Kopfreihe und Text. 651×359 unverändert (vier Zeilen, 6 px / 4 px), 750×369, 734×303, 828×303 und 552×304 ohne Überlauf.
38. **Reduzierte Bewegung gesehen statt gelesen** – Die Regeln des Reduced-Motion-Blocks wurden im Browser als normale Regeln eingespielt und fotografiert. Dabei fiel auf: Die stehende LED-Zeile `NÄCHSTER HALT: WIEN` war rechts um 2 px abgeschnitten. Neu: `.bg-train .led i { left: 2px; letter-spacing: 0; font-size: 9px; }` (nur im Reduced-Motion-Block; die Laufschrift bleibt 10 px).
39. **Level-Sprung beim schnellen Tippen** – `victory()`: Der Sprung `Lv. {L}` samt EP-Blitz kommt wie bisher nach 700 ms, **oder sofort beim ersten Tap** auf der Level-Seite. Wer die Seite wegtippt, sieht nie `Lv. 5` in der Box neben `erreicht Lv. 6!` im Text. Bei normalem Lesen ändert sich nichts.

**Bewusst nicht geändert:** (a) Die Obergrenze 480 s gilt weiter nur für den Referenzpfad. Der längste Nebenpfad (Toni, immer die schwache Attacke, zweiter Button) hat drei Kampfzüge mehr und liegt ca. 30 s darüber; kürzen ließe er sich nur über Schadenswerte, Zugzahlen oder gestrichene Seiten, und die sind fix. (b) Der Fünf-Zug-Kampf Toni/Furzkanone gegen den Sandler bleibt fünf Züge lang (Wirkungsfaktor 60 % ist Vorgabe; die Unterzeile `bringt wenig` warnt ab dem zweiten Zug). (c) Die Punkte aus Abschnitt D bleiben verworfen. (d) Die Safe-Area ist weiter nur simuliert – die Prüfung am echten iPhone steht aus (Abschnitt E).

## Neu in v3.1 (Schnitt)

**Anlass.** Messung von v3 im Browser (667×375, gemächliches Lesen: nach fertig getippter Seite 0,5 s + 45 ms pro Zeichen): **721 s** bis zum Gutschein. Das ist für eine kleine Spielerei zu lang. **Entscheidung: Es wird gekürzt.** Ziel nach demselben Verfahren: **höchstens ca. 480 s** (ca. 6 Minuten bei normalem Lesen).

**Was der Schnitt nicht anfasst:** Namen, Attackennamen, Stationen, Kampfausgänge, Schadenswerte, Talente, PERPLEX-Regel, Zugzahlen (Kampf 1–3: 2–5 Züge, Endkampf: 4 Runden), Geschenkinhalt, Gutschein, Abspann, Optik. Geändert werden nur Texte, die Zahl der Tipp-Seiten und fünf kleine Ablaufregeln (S1–S5).

**Rechnung** (Referenzdurchgang: immer Alma, immer die starke Attacke, immer der erste Button; nachgezählt per Skript über die Daten aus `game.js`). Eine Tipp-Seite kostet im Messverfahren `0,5 s + 63 ms × Zeichen` (18 ms Tippen + 45 ms Lesen). Die Zeit hängt also an den Zeichen, nicht nur an der Seitenzahl – darum liegt der Schnitt mit 83 Tipp-Seiten unter den grob geschätzten 100–105.

| | v3 | v3.1 |
|---|---|---|
| Tipp-Seiten | 152 (+1 automatische) | **83** (+27 automatische Zeilen) |
| Zeichen auf Tipp-Seiten | 8 142 | **4 351** |
| Textzeit im Messverfahren | ca. 590 s | **ca. 331 s** |
| Rest (Blenden, Kapitelkarten, Kampf-Animationen, Finale, Klicks) | ca. 131 s (721 − 590) | ca. 127–140 s (Prolog-Blende weg, Kapitelkarten 5 × 0,6 s kürzer; Spanne, weil der gemessene Pfad nicht exakt der Referenzpfad sein muss) |
| **Summe** | **721 s gemessen** | **489 s gemessen** (Messpfad mit drei Fluchtversuchen im Endkampf: 86 Seiten, 20 Entscheidungen; erste Nachmessung vor dem Nachschnitt: 503,5 s) |

Andere Pfade (Toni, schwache Attacken, zweiter Button) liegen bei 84–91 Tipp-Seiten und ca. 15–45 s darüber (jeder zusätzliche Kampfzug kostet ca. 12 s); in v3 waren es 152–168 Seiten.

**Seitenbilanz pro Abschnitt (Referenzdurchgang, Tipp-Seiten; „+n a“ = automatische Zeilen):**

| Abschnitt | v3 | v3.1 |
|---|---|---|
| Prolog | 2 | 0 |
| Szene 1 Schlafzimmer | 14 | 9 |
| Kampf 1 Christof (3 Züge, inkl. Level-Seite) | 17 | 8 + 7 a |
| Sieg-Szene Christof | 5 | 3 |
| Szene 2 Zug | 10 | 6 |
| Kampf 2 Schaffner (2 Züge) | 13 | 6 + 5 a |
| Sieg-Szene Schaffner | 4 | 2 |
| Szene 3 Wien | 9 | 7 |
| Kampf 3 Sandler (3 Züge, inkl. Piep-Seite) | 18 | 9 + 7 a |
| Sieg-Szene Sandler | 6 | 2 |
| Szene 4 Wohnung | 15 + 1 a | 8 |
| Endkampf (Auftakt 4 → 3, Runden 19 → 10 + 8 a, Niederlage im Kampfbild 4 → 1) | 27 | 14 + 8 a |
| Niederlage-Szene | 5 | 4 |
| Finale | 7 | 5 |
| **Summe** | **152 + 1 a** | **83 + 27 a** |

**S. Ablaufregeln (klein, aber verbindlich)**
- **S1. Automatische Zeilen.** Reine Ansagen brauchen keinen Tap mehr: `{P} setzt {A} ein!`, `{G} setzt {A} ein!`, `{G} wurde besiegt!`, `Los, {P}!` und die TROTZIG-Ansage. `say(speaker, text, { auto: true })`: Tipptempo 9 ms/Zeichen, kein Weiter-Pfeil, kein `pending`; 200 ms nach dem letzten Zeichen geht es von selbst weiter; die Zeile **bleibt stehen**, bis die nächste Seite sie ersetzt (sie ist also während der ganzen folgenden Animation lesbar, mindestens ca. 1,5 s). Ein Tap während des Tippens zeigt die Zeile sofort ganz. `battleTurn` markiert diese Ereignisse mit `{ say, auto: true }`, `play()` reicht `auto` an `say` durch. Pausierbar wie alles (§2). Gezählt werden sie nicht als Seiten.
- **S2. K.-o.-Treffer ohne Treffertext.** Bringt der Spielerzug die Gegner-HP auf 0, entfallen Effekttext und Wirkungs-Meldung dieses Zugs: Ansage → `finisher` → Treffer → K.O. → `{G} wurde besiegt!` (automatisch) → Sieg-Sequenz. (In v3 stand dort meist zum zweiten Mal dieselbe Variante A.)
- **S3. Wirkungs-Meldung ersetzt den Effekttext.** Beim ersten Einsatz einer Kombination mit Wirkungsfaktor (§6.5) kommt **nur** die Wirkungs-Meldung, nicht zusätzlich Variante A. Der Einsatz-Zähler läuft weiter (2. Einsatz = Variante B, 3. = A).
- **S4. Talente ohne Zusatzseite.** TROTZ: Im Zug, in dem Alma trotzig wird, lautet die Ansage `Alma wird TROTZIG und setzt {A} ein!` (`TEXT.trotzig`, automatisch) statt `Alma setzt {A} ein!`. WINDELPOLSTER: Beim abgefederten Treffer ersetzt `Die Windel federt ab. Toni merkt nur die Hälfte.` den Effekttext der Gegner-Attacke. `TEXT.noTwice` samt Seite entfällt (die Unterzeile `Trick durchschaut` sagt es vorher).
- **S5. Sonstiges.** `FLOW` ohne `'prolog'` (`SCENES.prolog` und `.wolke` entfallen); Kapitelkarten 2,4 → 1,8 s; `TEXT.fans` entfällt (die Zuschauer-Couch schiebt sich stumm ins Bild); `defeat(st)` hat eine statt vier Seiten (Applaus der Couch und EP-Zucken auf dieser Seite); `TEXT.start.copyright` → `© 2026 Wichtel-Soft · Version 3.1`.

**T. Textschnitt (alle Wortlaute ausgeschrieben in §6 und §7)**
- T1. Prolog gestrichen (§7.1).
- T2. Szene 1: 13 → 8 Schritte plus Auswahl (§7.2). Gestrichen: Eröffnungsseite, Christofs Schnarch-Zeile (steht im Kampf-Auftritt), Tonis Zeile; zusammengelegt: `WIE SPÄT?!` + Zugzeit.
- T3. Kampf-Auftakt: `{P}, du bist dran! Zeig, was du draufhast!` → `Los, {P}!` (automatisch). Die Aufgaben-Ansagen 2 und 3 wandern aus den Szenen in den Starttext des Gegners (§7.6, §7.8).
- T4. Alle Effekttexte gestrafft (§7.4, §7.6, §7.8); Level-Zeilen ohne EP-Zahl (§6.7).
- T5. Sieg-Szenen: Christof 5 → 3, Schaffner 4 → 2, Sandler 6 → 2 Seiten.
- T6. Szene 2: 10 → 6 Schritte plus Auswahl; Szene 3: 8 → 6 Schritte plus Auswahl.
- T7. Szene 4: 15 → 8 Schritte, der Speichern-Gag ist gestrichen (keine spätere Auszahlung); `unter Erwachsenen` und `Der Erzähler ist befangen` bleiben.
- T8. Endkampf: Almas Couch-Zeile und die Küchen-Zeile gestrichen; Runden-Texte gestrafft; alle vier Runden, die falsche Hoffnung und der Jeton bleiben.
- T9. Niederlage: im Kampfbild 4 → 1 Seite; im Wohnzimmer 5 → 4 (Kaffee-Antwort und Geschenk-Aufforderung auf einer Seite).
- T10. Finale: 7 → 5 Seiten. `Also alle.` wandert als `für alle` in Adrians Trostpreis-Satz; Taube und Wackeln auf einer Seite. Die herzliche Sekunde (3 Seiten) bleibt unverändert.

**Was bewusst bleibt** (jede Auszahlung eines Running Gags): Fünf Minuten (Szene 1 → Christofs Auftritt → Niederlage), Almas Hunger (Frühstück-Deal → Zug → Dose → `endlich Essen?` → `Hunger: weiterhin MAX` → Ebi), Beute (warmer Schlüssel → Strafzettel → Jeton → Runde 4 → Casino), Taube (schaut weg → hüpft hinterher → schaut hin), Erzähler = Adrian (`Wer redet da?` → `befangen` → Gutschein/Abspann), die Begründung des Duells (`Erwachsenen-Problem` → `unter Erwachsenen`), die Piep-Seite, alle vier Schein-Entscheidungen.

**Reserve, falls die Nachmessung über 480 s liegt (in dieser Reihenfolge):** (1) Piep-Seite, (2) Szene 1 Schritt 7 (`Alma! Toni! Wer räumt den Papa weg?`), (3) Sieg Christof Seite 1. Bereits gezogen (Nachmessung 503,5 s): Speichern-Gag samt Auswahl, zweite Niederlage-Seite im Kampfbild, Tauben-Seite der Sieg-Szene Sandler. **Rückholen, falls sie unter 450 s liegt (in dieser Reihenfolge):** (1) Sieg Schaffner Seite 3 `Durchsage: „Nächster Halt: Wien. Bitte … ach, steigts einfach aus.“`, (2) Szene 4 CHRISTINA `Ich mach inzwischen Kaffee. Das dauert jetzt länger.` vor der `LETZTE AUFGABE`-Seite. Nicht angetastet werden: die vier Runden, `unter Erwachsenen`, die herzliche Sekunde, die Gag-Auszahlungen.

## 0. Neu in v3

Grundlage: eine neue, verbindliche Vorgabe des Auftraggebers (Block V) und drei Spieltests von v2 (Erstspielerin 7,5 · Genre 7 · Optik 7). Jede Zeile nennt Datei/Stelle und die genaue Änderung; die ausgeschriebenen Texte stehen in den genannten Abschnitten. Wo Block V und ein anderer Punkt sich widersprechen, gilt Block V.

**V. Verbindliche Vorgabe: Endkampf STEFANIE gegen ADRIAN (geht allem anderen vor)**
- V1. `game.js` `FLOW`: der Eintrag `'pick'` vor `'battle:adrian'` entfällt (`… 'card:4', 'wohnung', 'battle:adrian', 'defeat', …`); `main()` ruft `battle('adrian', 'stefanie')`. Vor dem Endkampf gibt es keine Teamwahl mehr; Kämpfe 1–3 behalten sie (§7.3, §7.9).
- V2. `game.js` neue Konstante `HERO` (Stefanie als Kämpferin: `STEFANIE · Lv. 12 · HP 60`, Dauerstatus `MÜDE`, Attacken `Schwaches Argument` und `Verzweifelter Angriff`); `newBattle` nimmt `TEAM[k] || HERO` (§5.1, §9).
- V3. `game.js` `ENEMIES.adrian.attacks` → `Dumme Fragen` (Index 0) und `Unschlagbare Argumente` (Index 1). `Konstruktive Kritik` und `Unschlagbares Argument` entfallen als Attackennamen überall: Daten, Effekt-Tabelle `FX`, Texte, Abspann, SPEC (§5.2, §6.3, §6.6, §7.10, §9).
- V4. `game.js` `ENEMIES.adrian.bounceBy` → Liste mit vier Runden, je ein Text pro Stefanie-Attacke (8 neue Texte); `ENEMIES.adrian.bounce` und `st.bounceUsed` entfallen; `script[r].text` (4 neue Effekttexte), `script[r].pre`, neu `script[r].sub` (Unterzeilen pro Runde) (§6.3, §7.10).
- V5. `game.js` `FX` + `style.css`: vier neue Attacken-Effekte (`Schwaches Argument`, `Verzweifelter Angriff`, `Dumme Fragen`, `Unschlagbare Argumente`); die Effekte `Konstruktive Kritik` und `Unschlagbares Argument` werden gelöscht (§6.6).
- V6. `game.js` `ART.adrian` neu gezeichnet: **muskulös** (breite Schultern, V-Oberkörper, enges Shirt, kräftige Arme, sichtbarer Bizeps), weiter Glatze und leichter Bart; zwei Arm-Gruppen `arms-idle`/`arms-flex`; `style.css` `.pose-flex`, `@keyframes flexpop`, Idle-Zucker alle 6 s. Gilt in Story, Kampf, VS-Banner, Finale, Abspann (§4.1).
- V7. `game.js` neu `ART.stefanieBack`/`SPR.stefanieBack` (Kampf-Sprite in Rückenansicht); `renderBattle`/`battleIntro`: im Endkampf eigene HP-Box `STEFANIE Lv. 12`, kein Rucksack-Hüpfer, dafür Zuschauer-Couch `.b-fans` mit Alma und Toni am Bildrand (§3.3, §4.1, §6.1).
- V8. `game.js` `SCENES.wohnung.steps`: 11 → 15 Schritte. Stefanie will die Kinder schicken, Alma weigert sich, Adrian: `Das klären wir unter Erwachsenen.`; Christina warnt neu vor Flipchart **und** Training; Erzähler-Seite 6 nennt den Bizeps (§7.9).
- V9. `game.js` `SCENES.defeatBattle` (4 neue Seiten ohne `{P}`/`{Q}`) und `SCENES.defeat.actors`: Stefanie ist k. o., Alma und Toni sitzen wach auf der Couch (§6.8, §7.10).
- V10. `game.js` gelöscht: `TEAM.alma.go.adrian`, `TEAM.toni.go.adrian`, `TEXT.pickState.last` (`AHNT NICHTS`), `TEXT.subBossStrong`, `TEXT.subBossWeak`, der `flat`-Zweig in `renderPick`. Neu: `TEXT.heroGo`, `TEXT.fans` (§6.1).
- V11. `game.js` `CREDITS`: `Verschlafene Heldin – STEFANIE` → `Schwaches Argument, starker Auftritt – STEFANIE`; `Unschlagbare Argumente – ADRIAN` → `Dumme Fragen & unschlagbare Argumente – ADRIAN` (§7.12).
- V12. `game.js` `finale()` + Abspann: Adrian wirft den Ball einarmig aus der Bizeps-Pose; im Abspann-Fries und im Gruppenbild steht er in `pose-flex` (§7.11, §7.12).

**A. Geschenk und Landung (höchste Priorität)**
1. `game.js` `VOUCHER.sub` → `Frohes Wichteln, Stefanie! Verloren – und trotzdem gewonnen.` Der herzliche Gruß steht damit am Gutschein selbst, nicht mehr nur im optionalen Abspann (§7.11).
2. `game.js` `VOUCHER.mini` → `Von Herzen: dein Wichtel, Schwager und Erzähler Adrian.` (ersetzt `Erzähler: Adrian. Wer sonst.`; die Erzähler-Auflösung bleibt erhalten).
3. `game.js` `VOUCHER.foot` beginnt neu mit `Beides gilt.`; `renderVoucher`: zwischen den Spalten ein `+` (`.v-plus`). Der Casino-Text bleibt wörtlich („geteiltes Budget“ ist Vorgabe).
4. `game.js` `renderVoucher`: `#btn-credits` wird der gelbe Hauptbutton (`class="btn"`), `#btn-replay` der blasse Zweitbutton (`class="btn alt"`).
5. `style.css` Gutschein (`.v-col`, `.v-icons`, `.v-heads`, `.v-foot`, `.v-mini`, `.v-stamp`): Ticket-Look mit farbigem Kopfbalken je Spalte, Icons 44–72 px, Köpfe 28–40 px, Kleingedrucktes 12/11 px, Stempel innerhalb des Rahmens; Köpfe-Reihe auch in der Casino-Spalte (Stefanie + Adrian) (§7.11).
6. `game.js` `CREDITS`: Schlussgruß `Frohes Wichteln, Stefanie!` statt `Frohe Weihnachten, Stefanie!`, davor neu `Danke fürs Spielen. Und fürs Verschlafen.`; `style.css` `#credits`: Verlauf statt Schwarz, am Ende bleibt ein Gruppenbild stehen (§7.12).

**B. Erzählung und Tempo**
7. `game.js` `SCENES.intro.steps`: 16 → 13 Schritte (Seite 1+2 zusammengelegt, Schnarch-Seite und „Doch …“/„Aufgabe 1“ zusammengelegt) (§7.2).
8. `game.js` `ENEMIES.christof.win.steps`: Zeile `Wasn los… is schon Montag…?` gestrichen; Seite 1 nennt das Kind: `{P} hat’s geschafft: …` (§7.4).
9. `game.js` `ENEMIES.schaffner.win.steps`: Strafzettel-Seiten 2+3 zu einer Seite (§7.6).
10. `game.js` `SCENES.wien.steps`: Seite 1+2 und Seite 6+7 zusammengelegt; das Wort „enge Gasse“ entfällt, weil das Bild eine breite Straße zeigt (§7.7).
11. `game.js` `ENEMIES.sandler.win.steps[1]` → `Der Sandler verbeugt sich galant vor {P} und macht den Weg frei.` (§7.8).
12. `game.js` `SCENES.wohnung.steps`: Stefanies Rückblick-Zeile ersetzt durch ALMA `Wir haben drei Leute besiegt. Gibt’s jetzt endlich Essen?`; Adrian antwortet `Interessant. Darüber sollten wir zuerst diskutieren.` (Hunger-Gag direkt vor der Auszahlung; danach die neuen Seiten aus V8) (§7.9).
13. `game.js` `TEAM.alma.go.adrian` (mit „Tante Christina“) entfällt ersatzlos, weil die Kinder im Endkampf nicht mehr antreten (V10). Im Spiel gibt es keine Verwandtschaftsanrede für Adrian oder Christina.
14. `game.js` `SCENES.defeat.steps`: Uhr `11:31` (blinkt auf Seite 1); Reihenfolge neu: Stefanie → Adrians `Stimmt. …` direkt danach → Christina/Kaffee-Wahl → Christinas Schlusszeile; Christina neu: `Willkommen im Klub. Ich verlier seit Jahren. Du nur 19 Minuten. Kaffee?` (§7.10).
15. `game.js` `victory()` + `TEAM.*.levelUp`: EP-Seite und Level-up-Seite sind eine Seite; je Kind drei Varianten nach Anzahl eigener Aufstiege (§6.7).
16. `game.js` Story-Schritte: neue `mood:`-Regieanweisungen für Stefanie, Alma, Adrian (Panik, Ärger, Freude statt Dauerlächeln) (§7.2–§7.11).
17. `game.js` `chapterCard()`: Standzeit 1,8 → 2,4 s; `style.css` `.route`/`#screen-card`: größere Route mit Beschriftung `BETT · ZUG · WIEN · TÜR`, Verlauf statt Schwarz (§3.5).

**C. Kampf**
18. `game.js` `ENEMIES.*.mult` + `playerDamage(enemy, idx, atk)`: Wirkungs-Meldungen stimmen jetzt mit dem Balken überein – Faktor 1,5 (Christof/Furzkanone, Schaffner/Rotzglocke, Schaffner/Lachanfall) bzw. 0,6 (Sandler/Furzkanone) (§5.2, §6.2, §6.5).
19. `game.js` `battle()`/`subLine`: Unterzeile der Attacken lernt mit – nach der ersten Wirkungs-Meldung `sitzt gewaltig` bzw. `bringt wenig`. Im Endkampf kommen die Unterzeilen aus `script[r].sub` und werden von Runde zu Runde hoffnungsloser (`schwach` → `egal`) (§3.3, §6.3).
20. `game.js` `battleTurn`: PERPLEX wirkt nie in zwei Spielerzügen hintereinander; neue Texte `TEXT.noTwice`, `TEXT.miss2`; Unterzeile dann `Trick durchschaut` (§6.2).
21. `game.js` `TEAM.*.talent` + `battleTurn`: je ein Talent – Alma `TROTZ` (unter 50 % HP +30 % Schaden, Etikett `TROTZIG`), Toni `WINDELPOLSTER` (erster Treffer jedes Kampfs halbiert); je eine Zeile auf der Team-Karte. Nur Kämpfe 1–3 (§5.1, §6.2, §7.3).
22. `game.js` `ENEMIES.*.hit`: jede der 12 Kind-Attacke/Gegner-Kombinationen hat zwei Textvarianten, die sich abwechseln (§7.4, §7.6, §7.8).
23. `game.js` `battleTurn` + `ANIM.enemyAttack`: Adrian reagiert in **jeder** Runde auf die gewählte Attacke (Texte: V4); Flipchart blättert erst ab Runde 2, `QED` klappt mit dem letzten Schlag auf (§6.3, §7.10).
24. `game.js` `game.lv`, `displayLevel`, `victory()`: Level steigt nur noch für das Kind, das gekämpft hat (§5.1).
25. `game.js` `renderPick`/`pickScreen`: HP-Balken des letzten Kämpfers läuft sichtbar vom Reststand auf voll, mit aufsteigender Zahl `+{n} HP` (vor Kampf 2 und 3) (§3.4).
26. `game.js` `battleTurn` + `ANIM.finisher`, `style.css` `#scene.finish`, `.dmgnum.big/.small`: K.-o.-Treffer mit Doppelblitz, Bühnen-Ruck und großer gelber Schadenszahl; verstärkte Treffer groß/gelb, abgeschwächte klein/grau (§6.6).
27. `game.js` `ENEMIES.*.bag` + `battle()`: BEUTEL kennt die Beute (zweiter Tap bei Schaffner und Sandler), FLUCHT bekommt eine dritte Zeile mit dem Glücksjeton (§6.4).
28. `game.js` `showDmg`, `style.css` `.dmgnum.e`: Schadenszahl am Gegner links neben dem Sprite und tiefer, steigt nur 14 px (war oben angeschnitten) (§3.3).
29. `game.js` `battleTurn`: Die 1-HP-Seite (`TEXT.clamp`) erscheint höchstens einmal pro Kampf (§6.2).

**D. Optik**
30. `style.css` `.e-spr`: Gegner `height: min(60%, 138px)`, Adrian `min(60%, 150px)` (Abnahme v3: war `min(70%, 165px)`, Füße verschwanden hinter Stefanies Infobox); Plattform wächst mit (§3.3).
31. `style.css` `#scene.battle .bg …`: im Kampf blenden störende Hintergrundteile aus (Bett-Matratze/Kopfteil, Gassenschild, Zug-Laufschrift), unten ruhiger Bodenverlauf; `#scene.lost .e-info .hp i` dunkelgrau, damit Adrians voller Balken in der Graustufe voll aussieht (§3.3, §6.8).
32. `game.js` `SCENES.prolog` + `style.css` `.wolke`: Stefanie schläft im Prolog auf einer Wolke statt frei im Himmel; `style.css` `.bg-finale`: Boden, Schatten unter Ball/Geschenk, Fensterrahmen zur Taube (§4.3, §7.1, §7.11).
33. `game.js` `renderPick`: Hintergrund des aktuellen Kapitels (abgedunkelt, `.pick-dim`) statt Titel-Abendhimmel; Karten-Sprites hüpfen versetzt (§3.4).
34. `game.js` `setClock` + `style.css` `.wanduhr`: Die Wanduhr im Schlafzimmer zeigt die Zeit der Uhr-Plakette (§4.3).
35. `game.js` `ENEMIES.christof.win` (`keyfree`): Nach dem Sieg liegt der Schlüssel sichtbar frei am Leintuch und funkelt (§7.4).
36. `style.css` `.bg-street .schild`: Gassenschild nach `left: 22%; top: 6%` (Stefanie verdeckt es nicht mehr). Die K.-o.-Positionen der Kinder entfallen (V9) (§4.3).
37. `style.css` `.bg-title .stars`: vier teilerfremde Kacheln statt sichtbarem Punktraster, zwei funkelnde Einzelsterne; Titel-Figuren ca. 26 % Bühnenhöhe (§4.3, §7.0).
38. `game.js` `TEXT.start.copyright` → `© 2026 Wichtel-Soft · Version 3.0`.

**Entschieden (vormals offene Punkte, §11)**
- **Anlass:** Wichtelgeschenk. Gruß überall `Frohes Wichteln, Stefanie!`; „Weihnachten“ kommt im Spiel nicht mehr vor.
- **Anrede:** „Tante Christina“ gestrichen – die Zeile entfällt ganz (Punkt 13). Auch der Tester-Vorschlag „Onkel Adrian“ wurde nicht übernommen.
- **Uhrzeiten:** bleiben als Gag (erfunden, in sich stimmig: 07:41 → 11:31).
- **„Pokéball“:** bleibt, wörtliche Vorgabe des Auftraggebers; die Grafik ist eigenständig.

**Bewusst NICHT in v3**
- Casino-Text umformulieren („Adrian bringt das Budget mit“): Wer zahlt, ist nicht vorgegeben – der Wortlaut „geteiltes Budget“ bleibt.
- Eigene Lob-Seiten nach jedem Sieg und eigene Heil-Seiten: kosten Spielzeit; ersetzt durch `{P}` in vorhandenen Seiten (Punkte 8, 11) und die Heil-Animation auf der Teamwahl (Punkt 25).
- `Piep`-Merker vor dem Bosskampf zurücksetzen: zusätzliche Seite ohne neuen Witz.
- Attacken-spezifische Abpralltexte für Rotzglocke, Schmollmund, Furzkanone, Lachanfall gegen Adrian (Genre-Test): hinfällig, die Kinder kämpfen nicht gegen ihn. Die Idee lebt in den acht Stefanie-Texten weiter (V4).
- Eigene Zwischenruf-Seiten der Kinder im Endkampf: Alma und Toni kommentieren nur in vorhandenen Seiten (Auftakt, Runde 3, Niederlage) und per Animation an der Zuschauer-Couch – keine Zusatzseiten.
- Hauskanten für eine „engere“ Gasse, Mond am Titel, marschierender Abspann-Fries mit Stopp-Choreografie: Aufwand ohne spürbaren Gewinn (Abspann bekommt stattdessen ein stehendes Gruppenbild).
- Weiterhin gestrichen (wie v2): Kindwechsel im Kampf, Ganzkörper-Christina, Ruhmeshalle, Typ-Etiketten der Gegner.

**Auflösung von Widersprüchen zwischen den Testern**
- „Weniger Seiten“ (Erstspielerin) gegen „mehr Rituale“ (Genre): Neue Rituale kommen nur ohne zusätzliche Story-Seite (Animation, Etikett, Unterzeile) oder werden durch Zusammenlegen bezahlt. Bilanz: ca. −6 feste Seiten (−10 aus den Kürzungen, +4 für das Duell in Szene 4), dazu im Schnitt kürzere Kämpfe; neu höchstens zwei kurze Seiten pro Kampf (Talent, Trick).
- „Schwache Attacke ist zu sicher“ gegen „Verlieren unmöglich“: PERPLEX nur jeden zweiten Zug, die 1-HP-Klemme bleibt. Sieg in Kampf 1–3 ist weiter garantiert (simuliert: alle Button-Folgen, 2–5 Züge).
- Gegnergröße: Genre (62 %/138 px) und Optik (60 %/138 px, Boss 70 %/165 px) → Optik-Werte.
- „Adrian reagiert auf nichts“ (Genre) gegen „Niederlage ist der stärkste Teil, bitte nicht verlängern“ (Erstspielerin): vier Runden bleiben, die Seitenzahl pro Runde bleibt, aber jede Runde hat pro Stefanie-Attacke einen eigenen Text.
- Zeit: Die neue Vorgabe kostet in Szene 4 vier Seiten; dafür entfällt die vierte Teamwahl. Bilanz §8.

---

## 0b. Stand v2 (Historie – wo v3 abweicht, gilt v3)

**Erzählung**
1. **Tickende Uhr:** Uhr-Plakette in jeder Story-Szene (07:41 → 11:12). „Verschlafen“ bleibt bis zum Schluss Thema; Adrian sagt exakt „zwölf Minuten zu spät“.
2. **Kapitelkarten** vor jeder Szene (Kapitel 1–4 und Finale) mit Mini-Reiseroute, auf der Stefanies Kopf weiterwandert.
3. **Prolog** (2 Seiten): Begrüßung in der „wundersamen Welt der FAMILIE“.
4. **Alma und Toni haben Stimme:** Alma spricht selbst (trotzig, verhandelt, hat Hunger). Toni spricht nie, der Erzähler übersetzt. Beide stehen in den Story-Szenen neben Stefanie und reagieren vor jedem Kampf individuell auf den Gegner.
5. **Gegner sprechen im Kampf:** ein Auftrittsspruch pro Gegner.
6. **Christina tritt auf** – als Stimme und Hand aus Türspalt und Küche (kein eigenes Ganzkörper-Sprite). Trockene Verbündete.
7. **Running Gags mit Auszahlung im Finale:** „Nur noch fünf Minuten“, Almas Hunger (→ Ebi), Beute nach jedem Kampf (Autoschlüssel, Strafzettel, Glücksjeton → Casino; Autoschlüssel → Abspann-Zeile „immer noch warm“), die Taube, der Erzähler (Auflösung: es war Adrian), Level-Gefälle (→ leerer EP-Balken gegen Lv. 99).
8. **Speichern-Gag** vor der Wohnungstür (JA/NEIN, speichert nie). *(in v3.1 gestrichen)*
9. **Eine herzliche Sekunde** vor dem Geschenk (zwei Adrian-Zeilen), dann sofort wieder frech.
10. **Abspann** (optional per Button, ca. 20 s) und Button `NOCHMAL VERSCHLAFEN` statt `NOCHMAL SPIELEN`.

**Kampf**
11. **Begegnungs-Übergang:** Doppelblitz, Streifen-Wischer, Gegner und Stefanie gleiten herein, das Kind hüpft aus Stefanies Rucksack. Die eigene Schwarzblenden-Szene nach der Teamwahl entfällt.
12. **Rückenansicht** für Alma und Toni im Kampf, größer und angeschnitten; Gegner kleiner in Frontansicht.
13. **Eigener Effekt für jede der 12 Attacken** (CSS-Partikel) plus aufsteigende Schadenszahl.
14. **HP-Balken zählt weich herunter**, Farbe kippt beim Durchlaufen; unter 20 % pulsiert die Box rot („Piep“-Gag statt Warnton).
15. **Sieg-Sequenz:** Jubel, EP-Balken, Level-up mit Gag-Statuskasten (Level rein kosmetisch).
16. **Status-Etiketten:** VERKATERT, GRANTIG, ENTSPANNT, HAT RECHT; die schwache Attacke setzt sichtbar PERPLEX.
17. **Wirkungs-Meldungen** an ausgewählten Stellen (eigene Wortwahl: „Das sitzt gewaltig!“, „Bringt quasi nix …“).
18. **Dritter Button als Gag:** `BEUTEL` (Kämpfe 1–3) bzw. `FLUCHT` (Adrian). Verbraucht keinen Zug.
19. **Adrian als echter Boss:** VS-Banner, dunkle Bühne mit Strahlen, sichtbare `HP 999/999`, Flipchart blättert, falsche Hoffnung in Runde 3, „(Es ist egal.)“-Prompt.
20. **Szenenspezifische Kampf-Plattformen** (Leintuch, Gangboden, Pflaster, Teppich) und Streifen-Overlay statt Weißschleier.

**Optik**
21. **Beutel-Leiste** oben rechts: vier Plätze, drei Beutestücke fliegen hinein, der vierte Platz wird im Finale der goldene Ball. Die vier Stücke stehen auch am Gutschein.
22. **Gesichtsausdrücke** (getroffen, K.O., Jubel) und **Blinzeln/Atmen** für alle Figuren; **Emote-Blasen** (`!`, `?`, `…`, Zornader, Schweißtropfen).
23. **Retro-Rahmen** für Textbox, Infoboxen und Buttons (eckig, gestuft, Kapitelfarbe), Auswahl-Cursor `▶`, Unterzeile unter Attackennamen.
24. **Mehr Details in jedem Hintergrund** (Kater-Requisiten, Tunnel im Zug, Dom-Silhouette und Bim in Wien, Flipchart „WARUM ICH RECHT HABE“).
25. **Titelbild mit eigenem Logo** (Creme/Himbeerrot statt Gelb/Blau), Morgendämmerung, schlafende Stefanie.
26. **Finale inszeniert:** Adrian überreicht, drei Wackler mit Spannungspausen, Lichtrisse, Gutschein entrollt sich, Stempel `GÜLTIG`.
27. **Eigenständige Ball-Grafik** (Zickzack-Naht, Stern-Verschluss) – keine Ähnlichkeit mit bekannten Vorlagen.

**Bewusst NICHT in v2** (sprengt Rahmen oder Risiko): echter Kindwechsel im Kampf, Ganzkörper-Sprite für Christina, eigener FLUCHT- plus BEUTEL-Button gleichzeitig, Ruhmeshalle, Laufzyklus-Sprite, separate Reisekarten-Screens, 50-%-HP-Zwischenrufe, Typ-Etiketten der Gegner.

**Offene Punkte:** in v3 entschieden, siehe §11.

---

## 1. Technik-Rahmen

- Nur `index.html`, `style.css`, `game.js` im Projekt-Root. Kein Build, keine Libraries, keine externen Assets, Fonts, Bilder, Sounds. **Keine Töne** (kein Audio-API, kein Vibrations-API).
- Muss per Doppelklick (`file://`) laufen: klassisches `<script src="game.js" defer>`, keine ES-Module, kein `fetch`, kein `localStorage`.
- Figuren und Requisiten als inline-SVG (Template-Strings in `game.js`, `viewBox="0 0 64 64"`, `shape-rendering="crispEdges"`, Chibi-Look: großer Kopf, Punktaugen, 2px-Kontur `#2b2b3a`). Palette aus den vorhandenen Tönen (`#ffcb05`, `#d63a3a`, `#3f88c5`, `#f4d35e`, `#a8d8f0`, Haut `#ffd9b8`).
- Hintergründe und Effekte rein per CSS oder inline-SVG. Neue Animationen nur über `transform` und `opacity`.
- Font: `"Courier New", ui-monospace, Menlo, monospace`, fett, `letter-spacing: .3px`. Textbox 16–17px, Buttons 15–16px.
- `<html lang="de">`, Titel: `Stefanie: Edition Verschlafen`. Meta-Tags wie v1 (`viewport` mit `viewport-fit=cover`, `user-scalable=no`; `apple-mobile-web-app-capable=yes`; `mobile-web-app-capable=yes`; Statusbar `black-translucent`; `theme-color=#1b1b2f`).
- `battleTurn()` bleibt DOM-frei und per `module.exports` in node prüfbar. Neue Ereignistypen: `{fx}`, `{status}`, `{dmg}`. Neu in v3: `{anim:'finisher'}`, `{dmg, val, size}` mit `size` = `big`/`small`, `{sub}` (Unterzeile eines Buttons ändern), `{anim:'fans', val}` (Zuschauer-Couch reagiert, §3.3).
- **Eigenständigkeit:** Keine Figuren, Grafiken, Logos, Schriftzüge oder Originalzeilen existierender Spiele. Im sichtbaren Text kommen die Wörter „Pokémon“, „Trainer“, „Arena“ nicht vor (bis v3.3 mit einer Ausnahme: dem vom Auftraggeber vorgegebenen „goldenen Pokéball“, §11). **v3.4:** Die Ausnahme entfällt; der Trostpreis heißt „goldenes Apapika-Sackerl“, das Wort „Pokéball“ kommt weder im sichtbaren Text noch in Daten-Schlüsseln mehr vor.

## 2. UX-Regeln

- Zielgerät: iPhone im Querformat (Referenz 667×375 und 844×390). Am Desktop: Spielfläche zentriert, max. 900×420px, Rest `#1b1b2f`.
- `html, body`: `height:100dvh` (Fallback `100vh`), `overflow:hidden`, `position:fixed`, `overscroll-behavior:none`, `touch-action:manipulation`, kein Markieren, kein Callout, kein Tap-Highlight. Safe-Area-Padding plus min. 8px.
- Nur Buttons/Taps. Alle Buttons min. 48px hoch; Attacken-Buttons min. 150px breit, Gag-Button min. 110px. Kein Scrollen, kein Zoom. Desktop-Bonus: Leertaste/Enter = Weiter, Tasten 1/2/3 = Button 1/2/3.
- Doppeltipp-Zoom unterbinden (`dblclick`/`gesturestart` mit `preventDefault`).
- Textausgabe: Tippeffekt **18 ms/Zeichen**. Tap während des Tippens = Seite sofort vollständig. Tap danach = nächste Seite. `▼` unten rechts blinkt und wippt 2px. Textbox und Szene sind Tap-Fläche; während einer Button-Auswahl ist Weitertippen deaktiviert.
- Eingaben sind während aller automatischen Sequenzen gesperrt.
- Eine Textseite = max. 73 Zeichen (2 Zeilen). **v3.4:** Die Grenze ist 73 statt 75; alle Seiten im Spiel halten sie ein (längste: 73), auch die 18 zusammengesetzten Urteile der Bim.
- **Hochformat-Overlay** wie v1: Vollbild, Spiel pausiert (auch alle CSS-Animationen: `body.portrait #stage * { animation-play-state: paused }`), Inhalt:
  - drehendes Handy-Icon
  - `Dreh dein iPhone!`
  - `Dieses Meisterwerk läuft nur im Querformat. Ja, auch bei dir, Stefanie.`
  - `(Ausrichtungssperre im Kontrollzentrum ausschalten.)`
- `prefers-reduced-motion`: Wischer → einfache Blende, Gleiten → Einblenden, Partikel/Konfetti/Idle-Animationen aus, HP-Zählen 150 ms. Tippeffekt bleibt.

## 3. Layouts und Rahmen

### 3.1 Retro-Rahmen (gilt für Textbox, Infoboxen, Team-Karten, Statuskasten)
- Eckig (`border-radius: 0`), Hintergrund `#fffdf2`, Rahmen 3px `#2b2b3a`, innen 3px Kapitelfarbe `var(--frame)`, innen 1px `#2b2b3a`. In allen vier Ecken ein 6×6px-Quadrat `#2b2b3a` („Niete“). Umsetzung über `border` + `::before` (innerer Rahmen) + `::after` (vier Nieten per mehrfachem `linear-gradient`); kein `clip-path` am Rahmen.
- Kapitelfarbe `--frame`: Schlafzimmer `#f2a0b8` (rosa), Zug `#d63a3a` (rot), Wien `#c9a84a` (graugold), Wohnung `#3f88c5` (blau), Finale `#ffcb05` (gold).
- Sprecher-Label: kleine Plakette links oben an der Textbox, Großbuchstaben, Hintergrund in Figurenfarbe: STEFANIE `#d63a3a`, ALMA `#e88aa6`, CHRISTOF `#7a9a5a`, SCHAFFNER `#2b3a6b`, SANDLER `#8a6a4a`, CHRISTINA `#7a5aa6`, ADRIAN `#3f88c5`, WECKER `#2b2b3a`; Schrift weiß. Erzähler: kein Label.
- Buttons: eckig, 3px Rahmen, 3px Schlagschatten nach unten; bei `:active` 2px eingedrückt. Vor dem Label `▶` (bei focus/active sichtbar, beim Überfahren nur auf Geräten mit echter Maus: `@media (hover: hover)`, v3.4). Teamwahl-Karten: Pfeil nur vor der Namenszeile (`.card:hover > b::before`), nicht vor dem `HP`-Etikett.

### 3.2 Story-Layout
- Oben Szene (62 % Höhe), unten Textbox (38 %).
- **Uhr-Plakette** oben links in der Szene: dunkles Feld, gelbe Ziffern `07:41`, 13px. Wechselt der Wert, blinkt sie zweimal.
- **Beutel-Leiste** oben rechts: vier Plätze à 22px in einem schmalen Rahmen. Leere Plätze: dunkle Silhouetten von Schlüssel, Zettel, Jeton, und auf Platz 4 ein `?`. Uhr und Leiste sind im Kampf, auf Kapitelkarten und im Finale-Gutschein ausgeblendet.
- Alma und Toni stehen klein (ca. 60 % von Stefanies Höhe) rechts neben Stefanie, IDs `alma`, `toni`. Wer spricht, hüpft kurz (`talk`).
- **Emote-Blasen:** weißes Bläschen mit 2px-Kontur und Dreieck über der Figur, `popin`, nach 900 ms weg. Set: `!`, `?`, `…`, Zornader (vier rote Striche), Schweißtropfen, Glühbirne.

### 3.3 Kampf-Layout
- Hintergrund der Szene bleibt erkennbar, darüber Streifen-Overlay: `repeating-linear-gradient(180deg, rgba(255,255,255,.55) 0 6px, rgba(255,255,255,.40) 6px 12px)`. Adrian-Kampf: stattdessen dunkles Overlay `rgba(27,27,47,.55)` mit langsam rotierenden hellen Strahlen hinter Adrian.
- Oben links: Gegner-Infobox (Name, `Lv.`, Status-Etikett, HP-Balken; nur bei Adrian zusätzlich Zahl `HP 999/999`). Oben rechts: Gegner-Sprite in Frontansicht, `right: 6%; top: 2%; height: min(60%, 138px)`, auf Plattform (wächst proportional mit). Adrian: `#stage[data-ch="flat"] .e-spr { height: min(60%, 150px); top: 0; }`, Plattform `#stage[data-ch="flat"] #scene.battle .e-plat { right: .5%; top: 44%; width: 40%; height: 20%; }` – Füße und Plattform müssen bei 667×375 vollständig über Stefanies Infobox sichtbar sein. – sein Sprite ist breiter als die anderen (§4.1); die Plattform im Endkampf ist deshalb 20 % breiter.
- **Ruhiger Kampfhintergrund (v3):** Im Kampf werden ausgeblendet (`opacity: 0`): im Schlafzimmer `.mattress` und `.headboard`, in Wien `.schild`, im Zug `.led`. Über dem Hintergrund liegt unten ein Bodenverlauf: `#scene.battle .bg::after { content:''; position:absolute; left:0; right:0; bottom:0; height:42%; background: linear-gradient(transparent, rgba(255,255,255,.75) 35%); }` (nicht im Adrian-Kampf).
- **Schadenszahl (v3):** am Gegner bei `left: 70%; top: 24%` (links neben dem Sprite), Aufstieg 14 px (Klasse `dmgnum e`); am Kind `.dmgnum.p { left: 24%; top: 36%; }`, Aufstieg 34 px; im Endkampf neben Stefanies Kopf und mit kurzem Aufstieg, damit die Zahl nie in Adrians Infobox ragt: `#stage[data-ch="flat"] .dmgnum.p { left: 33%; top: 47%; }`, Aufstieg 10 px (`dmgrise-kurz`). Positionen stehen nur im CSS, `showDmg` setzt keine Inline-Werte. Größen: normal 22 px weiß; `big` 34 px `#ffcb05` (Faktor > 1, TROTZIG-Treffer, K.-o.-Treffer); `small` 16 px `#b8b8c8` (Faktor < 1, abgefederter Treffer).
- Unten links: eigenes Kind in **Rückenansicht**, `height: min(72%, 150px)`, `bottom: -6%` (unten angeschnitten = nah an der Kamera). Rechts unten: eigene Infobox (Name, Lv., Status-Etikett, HP-Balken, Zahl `HP 23/40`, darunter 5px hoher blauer EP-Balken).
- **Endkampf (v3):** Unten links steht **Stefanie selbst** in Rückenansicht (`SPR.stefanieBack`, §4.1), größer als die Kinder: `#stage[data-ch="flat"] .p-spr { height: min(80%, 168px); bottom: -8%; }`. Eigene Infobox: `STEFANIE Lv. 12`, Status-Etikett `MÜDE`, HP-Balken, Zahl `HP 60/60`, EP-Balken (bleibt leer).
- **Zuschauer-Couch (v3, nur Endkampf):** Element `.b-fans` in der unteren Bildmitte zwischen Stefanie und ihrer Infobox: `left: 40%; bottom: 0; width: 16%; height: min(30%, 62px)`. Eine Couchlehne von hinten (Rechteck altrosa `#c9788f`, 3px Kontur, oben abgerundet), darüber schauen die Köpfe von Alma und Toni hervor (`HEAD.alma`, `HEAD.toni`, je ca. 26px, Blick zur Bühne). Sie kämpfen nicht, sie reagieren nur – über das Ereignis `{anim:'fans', val}`:
  - `duck`: beide Köpfe tauchen 0,4 s hinter die Lehne (bei jedem Treffer an Stefanie)
  - `gasp`: Almas Kopf hüpft, Emote `!` (Runde 3, falsche Hoffnung)
  - `cheer`: beide Köpfe hüpfen dreimal, Gesichter `joy` (nach dem K. o. – für Adrian)
  - Idle: Tonis Kopf wippt (er mampft eine Reiswaffel). Keine Partikel, nur `transform`. Die Couch darf weder die Infobox noch Stefanies Sprite überdecken; bei 667×375 notfalls `width: 14%`.
- Plattformen pro Kampf (Ellipse, zwei Farbringe): Christof weiß/rosa (Leintuch), Schaffner grau/rot (Gangboden), Sandler hellgrau/grau mit Pflaster-Textur, Adrian rosa/altrosa (Teppich).
- HP-Balken eckig mit feinen Segmentlinien; grün > 50 %, gelb > 20 %, rot darunter.
- Status-Etikett: 10px, Großbuchstaben, farbiges Feld in der Namenszeile. Reicht der Platz bei 667px nicht, rutscht `Lv.` in die HP-Zeile.
- **Auswahl:** Label-Zeile der Textbox zeigt den Prompt (`Was soll {P} tun?`). Darunter eine Reihe mit drei Buttons: `[Attacke 1] [Attacke 2] [BEUTEL]`; im Endkampf `[Schwaches Argument] [Verzweifelter Angriff] [FLUCHT]` (beide Namen müssen bei 667×375 einzeilig in den Button passen, sonst Schrift auf 14px). Attacken-Buttons haben eine Unterzeile (10px). Der Gag-Button ist schmaler und grau.
- **Unterzeilen (v3), Rangfolge von oben nach unten:**
  1. Schwache Attacke, wenn PERPLEX im letzten Zug gewirkt hat: `Trick durchschaut`
  2. Attacke, deren Wirkungs-Meldung (§6.5) in diesem Kampf schon gezeigt wurde: `sitzt gewaltig` (Faktor 1,5) bzw. `bringt wenig` (Faktor 0,6)
  3. Endkampf: Unterzeilen pro Runde aus `ENEMIES.adrian.script[r].sub` (§6.3) – die Ränge 1 und 2 gibt es dort nicht
  4. Sonst: starke Attacke `stark`, schwache Attacke `verwirrt den Gegner`

### 3.4 Teamwahl („TEAM“, nur vor Kampf 1–3)
Zwei große Karten nebeneinander im Retro-Rahmen: Sprite (Front), Name, Typ, aktuelles Level, HP-Balken, beide Attacken, **Talent-Zeile (v3)**, Spruch, Zustands-Etikett. Tap auf Karte = Auswahl.

Neu in v3:
- **Hintergrund = aktueller Ort**, abgedunkelt: statt `BG.title` der Hintergrund des Kapitels (`bedroom` → `BG.bedroom`, `train` → `BG.train`, `wien` → `BG.street`; die Wohnung hat keine Teamwahl mehr), darüber `<div class="pick-dim"></div>` mit `.pick-dim { position:absolute; inset:0; background: rgba(27,27,47,.72); }`.
- **Sprites hüpfen** auf den Karten (`hop .5s ease-in-out infinite alternate`, zweite Karte `animation-delay: .25s`).
- **Heil-Ritual:** Vor Kampf 2 und 3 startet der HP-Balken des Kindes, das zuletzt gekämpft hat, beim Reststand aus dem letzten Kampf und läuft in 600 ms auf voll; dabei erscheint rechts neben dem Balken einmal `+{n} HP` (grün, 11 px, hebt sich nur 3 px – bleibt auf Balkenhöhe, innerhalb der Karte und unter der Namenszeile). Das andere Kind hat einen vollen Balken. Kein zusätzlicher Text, kein Tap nötig; Auswahl ist währenddessen schon möglich. Bei `prefers-reduced-motion`: Balken sofort voll, Zahl 600 ms sichtbar.
- **Platz:** Wird es bei 667×375 eng, entfällt zuerst der Spruch (`em`), nie die Talent-Zeile.

### 3.5 Kapitelkarte
Screen mit dunklem Verlauf `radial-gradient(circle at 50% 60%, #2d2a55, #0d0d1a 75%)` (v2: Schwarz), drei zentrierte Zeilen (klein gelb / groß weiß / klein grau), darunter die **Reiseroute**: gestrichelte Linie mit vier Punkten (Bett, Zug, Dom, Tür) und einem Stern am Ende. Unter jedem Punkt eine 9px-Beschriftung in Grau: `BETT` · `ZUG` · `WIEN` · `TÜR`. Stefanies Kopf wandert in 0,8 s zum aktuellen Punkt; erledigte Punkte sind golden. **Dauer 2,4 s** (v2: 1,8 s), Tap überspringt. Keine Buttons.

Maße v3: `.route { width: min(78%, 620px); height: 92px; margin-top: 18px; }` · `.route .line { top: 56px; border-top-width: 4px; }` · `.route .pt { top: 40px; width: 34px; height: 34px; margin-left: -17px; }` · `.route .pt svg { width: 22px; height: 22px; }` · `.route .pt.star { font-size: 32px; }` (funkelt, sobald erreicht) · `.route .head .h { width: 40px; height: 40px; margin-left: -20px; }`. Abnahme: bei 667×375 kein Überlauf.

---

## 4. Figuren, Sprites, Hintergründe

### 4.1 Figuren

| Figur | Aussehen |
|---|---|
| Stefanie | lange braune Haare `#6b4226`, rotes Kapperl, Rucksack. Variante „schläft“ (liegend, Augen zu, `Zzz`). |
| Stefanie (Rücken, v3) | Kampf-Sprite für den Endkampf, Dreiviertel-Rücken wie bei den Kindern, aber erwachsen proportioniert. Details unter der Tabelle. |
| Alma (Front) | kleines Mädchen, blonde Haare `#f4d35e`, zwei Zöpfe (wippen ±6°), rosa Kleid, freche Augenbrauen. |
| Alma (Rücken) | Dreiviertel-Rücken: Kopf in Haarfarbe mit drei dunkleren Strähnen `#d9b63f`, rosa Spangen, Zöpfe, Kleid mit weißer Schleife hinten; am rechten Rand ein Auge und eine Wange, damit Mimik möglich bleibt. |
| Toni (Front) | Baby, Glatze mit einer Locke, hellblauer Strampler, Schnuller (pulsiert), Windel-Popo. |
| Toni (Rücken) | Kopfkreis mit Locke und Ohren, Strampler-Rücken, große weiße Windel mit Naht, ein Bein seitlich; rechts ein Auge und der Schnuller im Profil. |
| Christof | liegt im Bett, zerzauste Haare, offener Mund, `Zzz`, grünlicher Teint, Sabbertropfen wächst und platzt, zwei Fliegen kreisen. |
| Schaffner | dunkelblaue Uniform, Kappe, böse Augenbrauen, Schnauzer, Zangerl; tippt mit dem Fuß. |
| Sandler | Zottelbart, Haube, alter Mantel, Dose (schwenkt), breites Grinsen. Sympathisch gezeichnet. |
| Adrian (v3) | **muskulös:** Glatze mit Glanzpunkt, Stoppelbart-Schatten, selbstzufriedenes Lächeln; breite Schultern, V-Oberkörper, enges Shirt, kräftige Arme mit sichtbarem Bizeps. Details unter der Tabelle. |
| Christina | **kein Ganzkörper-Sprite.** Im Stiegenhaus: Türspalt mit einem Auge und einer Hand. Im Wohnzimmer: Hand mit Kaffeekanne ragt am rechten Rand aus der Küchentür, wenn sie spricht (ID `christina`). |
| Benno (v3.4) | Kontrolleur in der Bim, Etikett zuerst `???`, nach dem Rätsel `BENNO`. Grüner Trachtenhut mit gelbem Band und rot-weißer Feder, runde Brille, grauer Schnauzer, schiefes rotes Mascherl, brauner Mantel mit zwei Goldknöpfen, Umhängetasche, Zwickzange. Details unter der Tabelle. |
| Taube | grau, pickt alle 3 s. Tritt in Wien, im Stiegenhaus (Fensterbrett), im Finale und im Abspann auf. |

**Benno (v3.4) – `ART.benno`, nur in der Bim-Szene:**
- Raster 64×64, Kontur 2px `#2b2b3a` wie alle Figuren. Die ganze Figur liegt in der Gruppe `bwank` (Drehpunkt unten Mitte), der Hut in `bhut`, die Pupillen in `bpup`, der Beschlag der Brille in `beschlag`, die Zange einmal in der Tasche (`bz-tasche`) und einmal erhoben (`bz-hoch`).
- Drei Zustände per Klasse am Sprite-Container:
  - `wirr` (Auftritt): schwankt ±7° (`torkel 1.6s ease-in-out infinite alternate`), Hut schief (−11°), Brille beschlagen (keine Pupillen), Zange in der Tasche.
  - `zange` (zusätzlich, ab Beginn des Rätsels): Zange gezückt, sonst wie `wirr`.
  - `gerade` (nach dem Rätsel): steht still, Hut gerade, Brille klar mit Pupillen, Zange erhoben. Die Pointe: Geschwankt hat nur die Bim.
  - `weg` (Toni-Weg): fliegt in 0,6 s nach rechts aus dem Bild (`translateX(320%) rotate(40deg)`, blendet am Ende aus).
- Kopfbild `HEAD.benno` (Ausschnitt `14 2 40 36`) für die Leiste des Rätsels, 44 × 44 px; dort ist die Brille beschlagen, bis die Regel bestanden oder aufgelöst ist. Nickt bei „in Ordnung“ (`bimnick`), schüttelt bei „nicht in Ordnung“ (`bimnein`).
- Etikettfarben der Textbox: `???` `#4a6b5a`, `BENNO` `#2f7a5a`.
- Bei reduzierter Bewegung: kein Schwanken, kein Nicken; `weg` blendet nur aus.

**Adrian, muskulös (v3) – `ART.adrian`, gilt überall (Story, Kampf-Frontansicht, VS-Banner, Finale, Abspann):**
- Raster 64×64 wie alle Figuren, Kontur 2px `#2b2b3a`. Kopf unverändert in Form und Gesicht (Glatze `#f0c8a0`, Glanzpunkt, Stoppelbart-Schatten, Ohren), aber eine Spur kleiner (ca. 26 breit statt 30) und auf einem **kräftigen Hals** (10 breit) mit zwei schrägen Nackenmuskel-Linien – so wirkt der Körper größer.
- **Oberkörper als V:** Schultern ca. 46 Einheiten breit (x 9–55), Taille ca. 22 breit. **Enges Shirt** in `#3a6b8c`: kurze Ärmel, die schon über dem Bizeps enden und dort mit einer dunkleren Saumlinie `#2e5670` „spannen“; flacher Brust-Bogen (zwei kurze Linien), zwei Spannfalten quer über die Brust, Rundhals. Hose `#2e3a5c`, Schuhe wie bisher; Beine bewusst schmal (Chibi-Gag: oben Schrank, unten Zahnstocher).
- **Arme (Hautfarbe):** Oberarme als kräftige Ovale (ca. 11 breit), darauf je ein **Bizeps-Hügel** mit hellem Glanzbogen `#ffe0c2` und dunkler Unterkante `#d9a880`; Unterarme deutlich dicker als bei allen anderen Figuren, Faust als abgerundetes Quadrat.
- **Zwei Arm-Gruppen im SVG**, umgeschaltet per Klasse am Sprite-Container (wie die Gesichter):
  - `g.arms-idle` (Standard): linker Arm in die Hüfte gestemmt (Ellbogen steht heraus, Bizeps sichtbar), rechter Arm angewinkelt mit **erhobenem Zeigefinger** (`g.finger`, wippt weiter) – der Besserwisser bleibt erkennbar.
  - `g.arms-flex` (Klasse `pose-flex`): **Doppelbizeps-Pose** – beide Oberarme waagrecht, Unterarme senkrecht nach oben, Fäuste auf Kopfhöhe; die Bizeps-Hügel sind hier ca. 30 % größer, an jedem ein kleines `✦`.
- **Animationen (nur `transform`/`opacity`):**
  - Idle-Zucker: alle 6 s wechselt er für 0,5 s in `arms-flex` und zurück (`@keyframes flexidle`, `steps(1)`, über `opacity` der beiden Gruppen). Atmen wie bisher, der Brustkorb hebt sich dabei sichtbar (`scale(1.03, .97)`).
  - `pose-flex` gesetzt (Auftritt, Attacke `Unschlagbare Argumente`, VS-Banner, Abspann): Bizeps-Hügel poppen einmal `scale(1 → 1.25 → 1.1)` in 0,3 s (`@keyframes flexpop`), `✦` funkelt zweimal.
  - Attacke `Dumme Fragen`: `arms-idle`, der Zeigefinger tippt dreimal schnell in die Luft, Kopf neigt sich 6° zur Seite.
  - `block` (0 Schaden): Er spannt kurz den getroffenen Arm an – das Geschoss prallt am Bizeps ab (statt Schild-Bogen, §6.3).
  - Klasse `nofinger` (Finale-Zeilen, Gruppenbild): `g.finger` ausgeblendet, die Hand ist dann eine offene Hand.
- `prefers-reduced-motion`: kein Idle-Zucker, `pose-flex` ohne Pop.
- `HEAD.adrian` (Köpfe am Gutschein, Route) bleibt unverändert.

**Stefanie in Rückenansicht (v3) – `ART.stefanieBack` / `SPR.stefanieBack`:**
- Dreiviertel-Rücken, Blick nach rechts oben zum Gegner. Rotes Kapperl von hinten (Schirm zeigt schräg nach rechts, Verschluss-Bogen am Hinterkopf), lange braune Haare `#6b4226` fallen über die Schultern bis zur Rückenmitte, drei dunklere Strähnen `#55331c`.
- Der **Rucksack** sitzt am Rücken, Klappe offen und leer (die Kinder sind draußen); am Reißverschluss baumelt der Glücksjeton als kleiner goldener Punkt.
- Am rechten Rand ein Auge, eine Wange und der Mundwinkel, damit die Gesichter `idle`/`hit`/`ko`/`joy` lesbar bleiben; `hit` zusätzlich mit Schweißtropfen an der Schläfe.
- Beide Fäuste seitlich geballt, Schultern leicht hochgezogen (Kampfhaltung einer Unausgeschlafenen). Schultern etwa **halb so breit wie Adrians** – der Größenunterschied ist der Witz.
- Idle: Atmen wie alle; alle 5 s ein kurzes Gähnen (Kopf kippt 4° nach hinten, 0,6 s). `ko`: kippt zur Seite, Kapperl rutscht über das Auge.

**Gesichter:** Jede Figur hat vier Gesichts-Gruppen im SVG, umgeschaltet per Klasse am Sprite-Container: `idle`, `hit` (Augen `> <`, kleiner ovaler Mund), `ko` (X-Augen, Zunge), `joy` (Bogen-Augen `^ ^`, offener Mund). Besonderheiten: Alma `hit` mit zwei Tränen; Toni `joy` ohne Schnuller (fliegt weg); Schaffner `ko` mit schiefer Kappe; Sandler `ko` mit hängender Haube; Christof `ko` = ein Auge halb offen; Adrian hat statt `hit` ein `block` (eine Augenbraue hoch, Bizeps spannt kurz an) und kein `ko`.

**Idle:** Blinzeln alle ca. 4,2 s (Augen-Gruppe `scaleY(.1)`, pro Figur versetzt). Atmen als Squash `scale(1.02, .975)` mit Ursprung unten, 2,4 s. SVG-Untergruppen brauchen `transform-box: fill-box`.

### 4.2 Requisiten und Icons (alle 64er-Raster)
Wecker · Autoschlüssel · **Strafzettel** (weißer Zettel, rote Kopfzeile, „135 €“) · **Glücksjeton** (vorhandener Chip, mit Kleeblatt) · **Goldenes Apapika-Sackerl** (v3.4, ersetzt den goldenen Ball; zwei Teile wie zuvor, damit das Öffnen unverändert greift: `ART.sackerlBottom` = goldener Papiersack-Körper `#f5c542`, nach unten leicht breiter, zwei Falten `#d9a520`, Glanzstrich `#fff6c8`, als Siegel ein roter fünfzackiger Stern `#d63a3a` mit hellem Kern; `ART.sackerlTop` = heller Zackenrand `#ffd95a` mit braunem Kordelhenkel `#a0693a` und zwei kleinen Glitzersternen. **Kein Schriftzug, kein Logo, keine Erklärung.** `SPR.sackerl` = beide Teile; Beute-Schlüssel `sackerl`) · Geschenkbox rot mit goldener Schleife · Würfel, Rad, Sushi · Stempel `GÜLTIG`.

### 4.3 Hintergründe

**Titel:** Morgendämmerung (oben Nachtblau `#1b1b2f`, unten Orange), verblassende Pixel-Sterne. Am Horizont eine Silhouetten-Zeile der Reise: Haus → Gleise mit kleinem Zug → Stadt mit Domturm. **v3:** Sterne ohne sichtbares Raster – vier Ebenen mit teilerfremden Kacheln: `background-size: 97px 113px, 151px 89px, 211px 173px, 67px 139px; background-position: 0 0, 43px 61px, 120px 17px, 29px 83px;` (vierte Ebene `radial-gradient(#fff 1.4px, transparent 2px)`), dazu zwei funkelnde Einzelsterne `✦` (`left: 62%; top: 12%` und `left: 18%; top: 22%`, 14 px, `twinkle 1.6s steps(2) infinite`). Gilt für Titel und Prolog.

**Schlafzimmer:** Fenster mit Morgensonne und Vorhang (flattert beim Schnarchen), Doppelbett, Nachtkastl mit Wecker, Wasserglas und Tablettenblister. Am Boden: umgekippte Flasche mit Lacke, Pizzakarton, ein einzelner Socken. Party-Hütchen am Bettpfosten. **Wanduhr (v3):** zeigt immer die Zeit der Uhr-Plakette. `setClock` setzt am `#stage` die Variablen `--hh` (`h % 12 × 30 + m / 2` Grad) und `--mm` (`m × 6` Grad); die Zeiger drehen mit `transform: rotate(var(--hh))` bzw. `var(--mm)`, `transition: transform .6s`. Vor dem ersten `clock:`-Befehl steht sie auf 07:41. Die Vorhangstange sitzt 6 % tiefer, damit die Uhr-Plakette nicht darauf liegt.

**Zug:** Abteil mit rotem Sitz, Fenster mit Sprossen, drei Parallax-Ebenen (Berge, Hügel, Masten); gelegentlich zieht ein Kirchturm mit Zwiebelhaube oder eine Kuh vorbei. Gepäckablage mit Koffer. Piktogramm „Ruheabteil“ (durchgestrichene Sprechblase). Laufschrift über der Tür: `NÄCHSTER HALT: WIEN`. Leichtes Ruckeln (1px, `steps(2)`). Beim Auftritt des Schaffners fährt der Zug in einen Tunnel (Fenster 0,6 s schwarz, Szene dunkler).

**Wien:** Altbau-Fassaden, dazwischen im Dunst die Silhouette eines Domturms mit Zickzack-Dach. Würstelstand mit Preistafel `KÄSEKRAINER` und Dampfwölkchen. Grünes Gassenschild `SCHLAWINERGASSE` an der zweiten Hauswand (`left: 22%; top: 6%`, v3 – Stefanie verdeckt es nicht mehr). Oranger Mistkübel, Kanaldeckel. Alle ca. 12 s fährt hinter den Figuren eine rot-weiße Bim durch. Der Sandler steht auf einer Kartonunterlage. Eine Taube.

**Bim (v3.4) – `BG.bim`, Bauweise wie der Zug:** Innenraum einer Straßenbahn. Wand creme `#f1ead8`, darunter ein roter Streifen `#c0392b`, Boden grau mit Fugen. Ein breites Fensterband mit drei Holmen; dahinter zieht eine Häuserzeile als Silhouette durch (eine Ebene, 300-px-Kachel, 9 s). Oben eine Haltestange mit fünf Halteschlaufen (bei 13, 31, 57, 68 und 76 % – die letzte hängt auch bei 667 px Breite links vom Beutel), die versetzt pendeln (±4°, 1,3 s). Zwei gelbe Haltestangen (Mitte und rechts), an der rechten ein oranger Entwerter mit grünem Lämpchen. Links zwei rote Sitze. Über dem Fenster eine dunkle Laufschrift in Orange: `LINIE 12 · NÄCHSTER HALT: 4. STOCK (KEIN LIFT)` (läuft in 11 s durch; bei reduzierter Bewegung steht sie still am linken Rand). Leichtes Ruckeln wie im Zug (1px, `steps(2)`).

**Stiegenhaus:** Schachbrettfliesen, Wohnungstür mit Türschild `ADRIAN & CHRISTINA` und Türspion, Fußmatte `BITTE ARGUMENTE ABSTREIFEN`, Schild `4. STOCK (KEIN LIFT)`, Fenster mit Fensterbrett (dort landet die Taube).

**Wohnzimmer:** Couch, Pflanze (wippt; steht links neben der Couch vor dem Regal, `left: 19%` – nie hinter einem Kopf auf der Couch), Bücherregal mit einem quer liegenden dicken Buch `RHETORIK` und einem kleinen goldenen Pokal. **Flipchart** auf Dreibein: Überschrift `WARUM ICH RECHT HABE`, drei Aufzählungs-Striche, Tortendiagramm (95 % blau, 5 % rot). Am Regal ein Post-it: `Sei lieb zu ihr! – C.` Couchtisch mit zwei Tassen. Rechts am Rand die Küchentür. Im Kampf blättert das Flipchart bei Adrians Attacken in Runde 2, 3 und 4 um (v3; in Runde 1 bleibt Seite 1 stehen): Seite 2 Venn-Diagramm, Seite 3 aufsteigende Kurve, Seite 4 `QED`.

**Finale:** dunkel mit goldenem, rotierendem Strahlenkranz. **v3:** unten ein Boden (`.bg-finale::after`: `height: 14%; background: #241a47; border-top: 3px solid #2b2b3a`), Adrian und Stefanie stehen darauf (`bottom: 14%`). Unter Sackerl und Geschenk liegt ein ovaler Schatten (`rgba(0,0,0,.45)`, Breite 130 % des Sackerls), der beim Wackeln stehen bleibt. Unten links das Fensterbrett mit der Taube, darüber ein angeschnittener Fensterrahmen (zwei Leisten in `#2b2b3a`), damit das Brett nicht frei schwebt.

---

## 5. Werte

### 5.1 Team

| Kind | Typ | Start-Lv. | HP | Starke Attacke | Schwache Attacke (mit Bonus) | Talent (v3) |
|---|---|---|---|---|---|---|
| Alma | Trotz | 5 | 40 | Rotzglocke | Schmollmund | `TROTZ`: unter 50 % HP +30 % Schaden |
| Toni | Windel | 1 | 36 | Furzkanone | Lachanfall | `WINDELPOLSTER`: erster Treffer pro Kampf halbiert |

**Stefanie als Kämpferin (v3, nur Endkampf)** – Konstante `HERO`, kein Eintrag in `TEAM`, erscheint nie auf der Teamwahl:

| Kämpferin | Anzeige | Lv. | HP | Dauerstatus | Attacke 1 | Attacke 2 | Talent |
|---|---|---|---|---|---|---|---|
| Stefanie | `STEFANIE Lv. 12` | 12 | 60 | `MÜDE` | Schwaches Argument | Verzweifelter Angriff | – |

Lv. 12 ist ein stiller Rückbezug auf „zwölf Minuten zu spät“ und steht gegen Adrians Lv. 99. Beide Attacken richten bis Runde 3 genau 0 Schaden an (§6.3).

**Level sind rein kosmetisch – und steigen in v3 nur für das Kind, das gekämpft hat.** `game.lv = { alma: 0, toni: 0 }`; `victory()` erhöht `game.lv[st.p.key]`; angezeigtes Level = Start-Lv. + `game.lv[k]`. Alma höchstens Lv. 8, Toni höchstens Lv. 4; wer nie kämpft, bleibt auf Start-Lv. (passend zum Etikett `HAT ZUGESCHAUT`). HP-Maximum ändert sich nie. Jeder Kampf der Kinder beginnt mit vollen HP (Heil-Ritual auf der Teamwahl, §3.4); dafür merkt sich `game.hpLeft[k]` den Reststand des letzten Kampfs.

### 5.2 Gegner

| Gegner | Anzeige | HP | Dauerstatus | Attacke A (Schaden) | Attacke B (Schaden) | EP |
|---|---|---|---|---|---|---|
| Christof | `KATER-CHRISTOF Lv. 38` | 40 | `VERKATERT` | Ultraschnarcher (9) | Todesfurz (13) | 38 |
| Schaffner | `GRANTIGER SCHAFFNER Lv. 52` | 45 | `GRANTIG` | Unnötiges Anschreien (11) | Strafzettel des Todes (15) | 52 |
| Sandler | `SANDLER Lv. 61` | 50 | `ENTSPANNT` | Achselschweiß des Jahrhunderts (15) | Biorülpser (18) | 61 |
| Adrian | `ENDGEGNER ADRIAN Lv. 99` | 999 | `HAT RECHT` | Dumme Fragen (geskriptet) | Unschlagbare Argumente (geskriptet) | 0 |

**Wirkungsfaktoren (v3)** – `ENEMIES[k].mult`, in Prozent, fehlender Eintrag = 100:

| Gegner | `mult` |
|---|---|
| Christof | `{ Furzkanone: 150 }` |
| Schaffner | `{ Rotzglocke: 150, Lachanfall: 150 }` |
| Sandler | `{ Furzkanone: 60 }` |
| Adrian | – (geskriptet) |

Damit hat jedes Kind einen Lieblingsgegner: Toni räumt Christof in 2 Zügen weg, Alma den Schaffner in 2 Zügen; der Sandler ist für beide der härteste Brocken.

---

## 6. Kampfmechanik

Alles deterministisch, kein Zufall. v3 ändert die Schadensformel (Wirkungsfaktor, Talente) und die PERPLEX-Regel; Clamp und Adrian-Skript bleiben. Simuliert über alle Button-Folgen: Kampf 1–3 enden immer mit Sieg nach 2–5 Spielerzügen, eigene HP nie unter 1. Tiefste Stände bei reinem Draufhauen: Christof 18/40 (Alma) bzw. 31/36 (Toni), Schaffner 29/40 bzw. 15/36, Sandler 7/40 bzw. 1/36 (Toni nur mit Furzkanone: 5 Züge, 1-HP-Klemme). Verlieren bleibt unmöglich.

### 6.1 Kampf-Auftakt (Kämpfe 1–3; Endkampf-Variante am Ende des Abschnitts)
1. Nach der Teamwahl: Szene blitzt zweimal weiß (je 80 ms).
2. **Streifen-Wischer:** acht waagrechte schwarze Streifen schließen sich abwechselnd von links und rechts (0,35 s, `steps(6)`). Dahinter baut sich das Kampfbild auf, Streifen öffnen sich.
3. Gegner gleitet als dunkle Silhouette von links auf seine Plattform (0,5 s) und wird aufgedeckt. Gegner-Infobox fährt von links herein.
4. Textseite: Starttext des Gegners (Erzähler).
5. Textseite: Auftrittsspruch des Gegners (mit Label).
6. Stefanie gleitet von rechts auf die Spieler-Plattform. **Automatische Zeile** STEFANIE (`TEXT.go`, v3.1): `Los, {P}!` – kein Tap, läuft in den Hüpfer hinein.
7. Das Kind hüpft im Bogen **aus Stefanies Rucksack** auf die Plattform (weiße Puff-Wolke), Stefanie gleitet nach links hinaus. Eigene Infobox fährt von rechts herein.
8. Textseite: Reaktion des Kindes auf den Gegner (§7).
9. Auswahl.

**Endkampf-Variante (v3 – Stefanie tritt selbst an, kein Rucksack-Hüpfer):**
1. Direkt aus Szene 4 (keine Teamwahl): senkrechte Lamellen schließen sich, dann **VS-Banner** (1,2 s): Fläche diagonal geteilt, links Stefanie auf Rot (Gesicht `hit`), rechts Adrian auf Blau in `pose-flex`, in der Mitte stampft `VS` ein. Lamellen öffnen sich.
2. Adrian gleitet als Silhouette auf seine Plattform und wird aufgedeckt; beim Aufdecken einmal `pose-flex` (0,6 s), dann zurück in `arms-idle`. Gegner-Infobox fährt herein.
3. Textseite E: `ENDGEGNER ADRIAN möchte „nur kurz was anmerken“!`
4. Textseite ADRIAN: `Keine Sorge, ich hab nur drei Punkte. Mit je drei Unterpunkten.`
5. **Stefanie** gleitet von links in Rückenansicht auf die Spieler-Plattform und **bleibt** dort (`SPR.stefanieBack`). Eigene Infobox `STEFANIE Lv. 12 · MÜDE · HP 60/60` fährt von rechts herein. Textseite STEFANIE (`TEXT.heroGo`, v3.1): `Na gut. Dann eben ich. Wie schwer kann das sein?`
6. Die Zuschauer-Couch `.b-fans` schiebt sich von unten ins Bild (0,3 s). **v3.1: ohne Textseite** (`TEXT.fans` entfällt).
7. Auswahl.

**v3.1:** drei Tipp-Seiten vor der ersten Auswahl – in Kampf 1–3 Starttext, Auftrittsspruch, Reaktion des Kindes (dazwischen die automatische Zeile `Los, {P}!`); im Endkampf Starttext, Auftrittsspruch, Stefanies Satz.

### 6.2 Kämpfe 1–3 (Spieler gewinnt immer)
- **Schaden (v3):** `playerDamage(enemy, idx, atk)` = `ceil(B × F × GegnerMaxHP / 10000)` mit `B` = 34 (stark) bzw. 26 (schwach) und `F` = `enemy.mult[atk]` oder 100. Ganzzahlig rechnen. Ergebnisse:

  | Gegner (HP) | Rotzglocke | Schmollmund | Furzkanone | Lachanfall |
  |---|---|---|---|---|
  | Christof (40) | 14 | 11 | **21** | 11 |
  | Schaffner (45) | **23** | 12 | 16 | **18** |
  | Sandler (50) | 17 | 13 | *11* | 13 |

- **Talent TROTZ (Alma):** Liegt Almas HP zu Beginn ihres Zugs unter 50 % (`pHP × 2 < MaxHP`), gilt `Schaden = ceil(Schaden × 13 / 10)`. **v3.1:** Beim ersten Mal pro Kampf lautet die Ansage dieses Zugs `Alma wird TROTZIG und setzt {A} ein!` (`TEXT.trotzig`, automatische Zeile) statt `Alma setzt {A} ein!` – keine eigene Seite mehr; ab dann trägt sie das Etikett `TROTZIG` (bleibt bis Kampfende; ein gleichzeitiges `GRÜN` hat für seine Dauer Vorrang). TROTZIG-Treffer zeigen die Schadenszahl `big`.
- **Talent WINDELPOLSTER (Toni):** Der erste Treffer, den Toni in einem Kampf einsteckt, macht `ceil(Schaden / 2)`. Schadenszahl `small`; **v3.1:** nach dem Treffer **statt** des Effekttexts der Gegner-Attacke die Seite `Die Windel federt ab. Toni merkt nur die Hälfte.` Ein verfehlter Angriff verbraucht das Polster nicht.
- Im Endkampf gibt es keine Talente, keine Wirkungsfaktoren und kein PERPLEX: Dort kämpft Stefanie, nicht die Kinder (§6.3).
- **Bonus schwache Attacke (v3):** Gegner erhält das Etikett `PERPLEX`; seine nächste Attacke geht daneben (0 Schaden), danach verschwindet das Etikett. **PERPLEX wirkt nie in zwei Spielerzügen hintereinander:** Hat die schwache Attacke im vorigen Zug PERPLEX gesetzt, setzt sie es jetzt nicht (`st.perplexLast`); im Zug darauf wirkt sie wieder. Schaden macht sie immer.
  - Fehlschlag-Text, abwechselnd (v3.1): `{G} ist völlig aus dem Konzept. Daneben!` / `{G} ist noch durcheinander. Nur Luft.` (`TEXT.miss`, `TEXT.miss2`)
  - Wirkt der Trick nicht, kommt **keine** Seite (v3.1: `TEXT.noTwice` und `st.noTwiceShown` entfallen); die Unterzeile `Trick durchschaut` (§3.3) zeigt es vorher an.
- Gegner greift abwechselnd mit A, B, A, … an (ein Fehlschlag zählt mit).
- Eigene HP fallen nie unter 1. Wird geclampt, Zusatzseite – **höchstens einmal pro Kampf**: `{P} hält mit 1 HP durch. Aus purem Trotz.`
- **Zugfolge (v3.1):** „(a)“ = automatische Zeile ohne Tap (Schnitt S1).
  1. Auswahl → (a) `{P} setzt {ATTACKE} ein!` – im Zug, in dem Alma trotzig wird, stattdessen (a) `Alma wird TROTZIG und setzt {ATTACKE} ein!`
  2. Angriffs-Ruck (`lunge`) und Attacken-Effekt (§6.6) gleichzeitig; die Ansage bleibt dabei stehen.
  3. Ist es der K.-o.-Treffer: zuerst `finisher` (§6.6). Gegner `shake` + Gesicht `hit`, Schadenszahl steigt auf, HP-Balken zählt herunter.
  4. Gegner-HP 0 → **kein Effekttext**, direkt K.O. (§6.7).
  5. Sonst eine Seite Effekttext (§7; seit v3.2 Abschnitt F drei Varianten reihum, Punkt 33; ursprünglich zwei Varianten pro Kombination, abwechselnd nach Einsatz-Zähler: 1., 3., 5. Einsatz Variante A, 2., 4. Einsatz Variante B). Hat die Kombination eine Wirkungs-Meldung (§6.5) und wurde sie in diesem Kampf noch nicht gezeigt, kommt **statt** des Effekttexts die Wirkungs-Meldung; danach wechselt die Unterzeile des Buttons (§3.3).
  6. (a) `{G} setzt {ATTACKE} ein!` → Effekt → Treffer am Kind wie Schritt 3 → eine Seite Effekttext der Gegner-Attacke (beim abgefederten Treffer stattdessen die Windelpolster-Seite; bei PERPLEX stattdessen der Fehlschlag-Text) → ggf. Clamp-Seite → ggf. Piep-Seite → zurück zur Auswahl.
  Ein normaler Zug hat damit **zwei Tipp-Seiten** (v3: vier), der K.-o.-Zug keine.
- **Kind-Status (rein optisch):** Nach Todesfurz oder Biorülpser trägt das Kind bis zu seinem nächsten Zug das Etikett `GRÜN` und ist grün eingefärbt (`hue-rotate`).
- **Niedrige HP:** Unter 20 % pulsiert das HP-Label rot. Beim ersten Mal im ganzen Spiel einmalig die Seite (v3.1): `Piep. Piep. Piep. (Warnton bitte dazudenken.)`

### 6.3 Endkampf: STEFANIE gegen ADRIAN (Spielerin verliert immer, egal welcher Button)
Direktes Duell. Es kämpft `HERO` (Stefanie, MaxHP M = 60), nicht Alma oder Toni. Alles ist geskriptet: kein PERPLEX, keine Talente, keine Wirkungsfaktoren, kein Clamp. In allen Texten dieses Kampfs ist `{P}` = `Stefanie`.

Buttons: `[Schwaches Argument] [Verzweifelter Angriff] [FLUCHT]`.

| Runde | Prompt | Unterzeilen (Button 1 / Button 2) | Nach Stefanies Attacke | Adrian setzt ein | Stefanies HP danach | Stefanies Status |
|---|---|---|---|---|---|---|
| 1 | `Was soll Stefanie tun?` | `schwach` / `verzweifelt` | Schadenszahl `0`, Abpralltext der Attacke | Dumme Fragen | 40 (`round(0.66 × M)`) | `MÜDE` |
| 2 | `Was soll Stefanie tun?` | `immer noch schwach` / `verzweifelter` | `0`, Abpralltext (v3.1: Küchen-Zeile entfällt) | Unschlagbare Argumente, danach **v3.4** eine Christina-Seite (`after`) | 20 (`round(0.33 × M)`) | `GENERVT` |
| 3 | `Was soll Stefanie tun? (Es ist egal.)` | `hauchdünn` / `sehr verzweifelt` | falsche Hoffnung, dann `0`, Abpralltext | Dumme Fragen | 6 (`round(0.10 × M)`) | `SPRACHLOS` |
| 4 | `Was soll Stefanie tun? (Wirklich egal.)` | `egal` / `auch egal` | Jeton-Seite, dann `-1` (999 → 998), Abpralltext | Unschlagbare Argumente | 0 → K.O. | `SPRACHLOS` |

- **Ereignisfolge pro Runde** (`battleTurn`, DOM-frei; v3.1: die beiden Ansagen `… setzt {A} ein!` sind automatische Zeilen `{ say, auto: true }`, `post`-Seiten gibt es keine mehr): `say` `Stefanie setzt {A} ein!` → `fx` (Stefanies Attacke, §6.6) → `anim: playerAttack` → ggf. `preAnim` + `pre`-Seiten (Runde 3: `hope`, Runde 4: `chip`) → `dmg` → `anim: enemyBlock` (Runde 1–3) bzw. `enemyHit` (Runde 4) → `hp e` → `say` Abpralltext `bounceBy[r][A]` → `post`-Seiten → `say` `ENDGEGNER ADRIAN setzt {A} ein!` → `fx` → `anim: enemyAttack` → `dmg p` → `anim: playerHit` + `anim: fans, duck` → `hp p` → ggf. `status p` → `say` Effekttext → ggf. `low` → nach Runde 4 `anim: playerKO`.
- **Abpralltexte:** `ENEMIES.adrian.bounceBy` ist eine Liste mit vier Einträgen (Runde 1–4), jeder mit je einem Text für `Schwaches Argument` und `Verzweifelter Angriff`. Es gibt keinen allgemeinen Abpralltext mehr (`bounce` entfällt, `st.bounceUsed` entfällt). Texte in §7.10.
- **0 Schaden (Runde 1–3):** Adrian zeigt `block`: Er spannt kurz den Arm an, das Geschoss prallt sichtbar am Bizeps ab und fliegt im Bogen zurück; der HP-Balken zuckt nur. Kein Schild-Bogen mehr – der Bizeps **ist** der Schild.
- **Runde 4:** Die Zahl zählt feierlich (0,9 s) von 999 auf 998, der Balken verliert sichtbar einen Pixel.
- **Flipchart:** blättert bei Adrians Attacke in Runde 2, 3 und 4 je eine Seite weiter (`if (st.e.scripted && ev.round > 0) flipChart();`). Runde 1: Seite 1 bleibt. Mit dem letzten Schlag klappt `QED` auf.
- **Adrians Posen:** `Dumme Fragen` → Zeigefinger tippt, Kopf schief. `Unschlagbare Argumente` → `pose-flex` für die Dauer des Effekts (Doppelbizeps: links ein Argument, rechts ein Argument).
- **Zuschauer:** bei jedem Treffer an Stefanie `fans: duck`; in Runde 3 mit der Hoffnungs-Seite `fans: gasp`; nach dem K. o. `fans: cheer`.
- **Niedrige HP:** Nach Runde 3 (6/60) pulsiert das HP-Label rot; die `Piep`-Seite kommt hier, falls sie im Spiel noch nicht gezeigt wurde.
- **Seiten pro Runde (v3.1):** Runde 1 und 2 je zwei Tipp-Seiten (Abpralltext, Effekttext), Runde 3 und 4 je drei (Zusatzseite davor) – zusammen 10 statt 19. **v3.4:** Runde 2 hat drei Tipp-Seiten – nach dem Effekttext folgt `script[1].after`: `(sc.after || []).forEach(a => ev.push({ say: fillText(a.say, v), label: a.label }))` direkt nach der Angriffsseite; zusammen 11. `battleTurn` bleibt DOM-frei und ohne Zugriff auf den Spielstand.

### 6.4 Gag-Button (verbraucht keinen Zug)
Tap zeigt eine Textseite, danach öffnet sich dieselbe Auswahl wieder. `battleTurn` wird nicht aufgerufen. Tastatur: `3`. **v3:** `bag` ist eine Liste; Tap Nr. n zeigt `bag[min(n − 1, Länge − 1)]`. Der BEUTEL kennt die bisherige Beute.

| Kampf | Button | 1. Tap | 2. Tap | jeder weitere Tap |
|---|---|---|---|---|
| Christof | `BEUTEL` | `Im Beutel: 1 Schnuller, 3 Feuchttücher, Brösel. Nichts weckt Christof.` | `Immer noch dasselbe drin. Nachschauen kostet aber nix.` | wie 2. Tap |
| Schaffner | `BEUTEL` | `Im Beutel: 1 Handy mit 4 % Akku. Das Ticket lädt … lädt … lädt …` | `Auch drin: AUTOSCHLÜSSEL. Immer noch warm. Hilft im Zug nicht.` | `Immer noch dasselbe drin. Nachschauen kostet aber nix.` |
| Sandler | `BEUTEL` | `Im Beutel: Taschentücher. Der Sandler winkt ab: „Hab i selber.“` | `Auch drin: STRAFZETTEL, 135 €. Der Sandler pfeift anerkennend.` | `Immer noch dasselbe drin. Nachschauen kostet aber nix.` |
| Adrian | `FLUCHT` | `„Weglaufen ist auch kein Argument.“ Die Flucht ist gescheitert.` | `Christina aus der Küche: „Hab ich probiert. Er kommt mit. Und redet.“` (v3.4; v3.3: `Vor der eigenen Familie kann man nicht fliehen. Nie.`) | `Im Rucksack klimpert der GLÜCKSJETON. Noch nicht. Noch nicht.` |

### 6.5 Wirkungs-Meldungen
**v3.1: ersetzt** beim ersten Einsatz der Kombination den Effekttext (keine Zusatzseite mehr; Schnitt S3), pro Kampf jede höchstens einmal; beim K.-o.-Treffer entfällt sie. **v3: Die Meldung stimmt mit dem Schaden überein** (Faktor aus `mult`, §5.2). Schadenszahl bei Faktor 1,5 `big`, bei 0,6 `small`. Nach der Meldung wechselt die Unterzeile des Buttons (§3.3).

| Gegner | Attacke | Faktor | Meldung | Unterzeile danach |
|---|---|---|---|---|
| Christof | Furzkanone | 1,5 | `Das sitzt gewaltig! Gleich und gleich riecht sich gern.` | `sitzt gewaltig` |
| Schaffner | Rotzglocke | 1,5 | `Das sitzt gewaltig! Uniformen vertragen keinen Rotz.` | `sitzt gewaltig` |
| Schaffner | Lachanfall | 1,5 | `Das sitzt gewaltig! Autorität hält Gelächter nicht aus.` | `sitzt gewaltig` |
| Sandler | Furzkanone | 0,6 | `Bringt quasi nix. Er kennt Schlimmeres.` | `bringt wenig` |

### 6.6 Attacken-Effekte
Ein generischer Mechanismus `spawnFx(name)`: 3–8 Partikel-Elemente in der Szene, feste Start-/Zielpunkte in Prozent (Kind bzw. Stefanie ca. 22 %/72 %, Gegner ca. 76 %/36 %), 450–650 ms, läuft **gleichzeitig** mit `lunge`, wird danach entfernt (auch per Sicherheits-Timeout). Fünf wiederverwendbare Bewegungen: `arc` (Wurf), `puff` (Wolke), `rise` (steigt auf), `slam` (fällt und staucht), `wave` (Ringe).

| Attacke | Effekt |
|---|---|
| Rotzglocke | Grüner Tropfen mit Glanzpunkt fliegt im Bogen; bleibt 1 s als Klecks am Gegner. |
| Schmollmund | Drei dunkle Schmoll-Wölkchen steigen über Alma auf; Gegner bekommt einen Schweißtropfen. |
| Furzkanone | Drei gelbgrüne Wölkchen driften von Tonis Windel zum Gegner und wachsen dabei. |
| Lachanfall | `HA`, `HI`, `HA` hüpfen im Bogen hinüber; Toni wackelt. |
| Ultraschnarcher | Drei große `Z` fliegen quer, Szene bebt (`quake`), Vorhang flattert. |
| Todesfurz | Grüne Wolke über die ganze Szene, Szene 0,5 s grünstichig. |
| Unnötiges Anschreien | Zackige Sprechblase `!!!` wächst; die Infobox des Kindes wackelt mit. |
| Strafzettel des Todes | Weißer Zettel `135 €` rotiert herüber und klebt 0,6 s am Kind. |
| Achselschweiß des Jahrhunderts | Drei wellige Dunstlinien und gelbe Tropfen driften herüber. |
| Biorülpser | Schriftzug `BÖÖÖRP` dehnt sich als Ring aus, ein kleines Blatt fliegt mit. |
| Schwaches Argument (Stefanie) | Eine blasse, dünn umrandete Sprechblase `äh …` startet bei Stefanie (`arc`), verliert auf halber Strecke Höhe, wird durchsichtiger und plumpst vor Adrians Füßen zu Boden (kleines Staubwölkchen). Sie erreicht ihn nie. In Runde 3 steht `weil halt` in der Blase, in Runde 4 `…`. |
| Verzweifelter Angriff (Stefanie) | Stefanies Sprite zappelt (`shake`, 4 schnelle Ausschläge), zwei Schweißtropfen spritzen weg; ein rosa Couchkissen fliegt rotierend im Bogen (`arc`) zu Adrian, prallt an seinem Bizeps ab (`block`) und segelt im hohen Bogen zurück über Stefanies Kopf hinaus. |
| Dumme Fragen (Adrian) | Drei Fragezeichen `?` in wachsender Größe (16/22/30px, Blau `#3f88c5` mit dunkler Kontur) hüpfen nacheinander im Bogen (`arc`, je 130 ms versetzt) zu Stefanie und kreisen 0,6 s über ihrem Kapperl; Stefanie Emote `?`. Adrians Zeigefinger tippt dabei dreimal. |
| Unschlagbare Argumente (Adrian) | Adrian geht in `pose-flex`; bei jedem der zwei Bizeps-Pops löst sich ein Paragraf-Zeichen `§` (gold `#ffcb05`, 26px), fällt von oben und staucht auf Stefanie (`slam`, 200 ms versetzt); Stefanies Infobox wackelt mit. In Runde 4 ist das zweite `§` doppelt so groß und die Szene bebt (`quake`). |
Die Effekte `Konstruktive Kritik` und `Unschlagbares Argument` aus v2 werden gelöscht (auch die CSS-Klasse `.fx-word.num`, falls sonst unbenutzt).

**K.-o.-Treffer (v3, Kämpfe 1–3):** Bringt der Spielerzug die Gegner-HP auf 0, schiebt `battleTurn` vor `enemyHit` das Ereignis `{ anim: 'finisher' }` ein: Doppelblitz (wie Kampf-Auftakt), dann 350 ms Bühnen-Ruck (`#scene.finish { animation: finishquake .35s steps(4); }`, Ausschläge ±5 px/±2 px per `transform`). Schadenszahl `big`. Kein zusätzlicher Text. Bei `prefers-reduced-motion` nur der Doppelblitz.

### 6.7 Sieg-Sequenz (Kämpfe 1–3)
1. Gegner: Gesicht `ko`, sinkt und blendet aus (0,6 s). **Automatische Zeile** (v3.1, kein Tap): `{G} wurde besiegt!`
2. Kind: Gesicht `joy`, drei Hopser, Sternchen-Burst. Banner `AUFGABE {n} GESCHAFFT` fährt 0,8 s durch die Szene (automatisch).
3. **Eine Seite:** Level-Zeile des Kindes (unten). Dabei füllt sich der EP-Balken (0,7 s) und blitzt; gleichzeitig erscheint rechts in der Szene der **Statuskasten** (vier Zeilen à 12px, Zahlen zählen kurz hoch) und die Infobox zeigt das neue Level. Tap schließt beides. `TEXT.ep` entfällt.
4. Schwarzblende → Sieg-Szene der Story (§7).

Die Sieg-Sequenz hat damit genau **eine Tipp-Seite** (v3: zwei).

Level-Zeilen (v3.1: ohne EP-Zahl – der Balken zeigt sie; `TEAM[k].levelUp` ist eine Liste; Index = Anzahl bisheriger Aufstiege **dieses Kindes**, `{L}` = neues Level):

ALMA
1. `ALMA erreicht Lv. {L}! Ihr Trotz wächst. Gott steh uns bei.`
2. `ALMA erreicht Lv. {L}! Sie verhandelt jetzt mit dem Erzähler.`
3. `ALMA erreicht Lv. {L}! Hunger: weiterhin MAX.`

TONI
1. `TONI erreicht Lv. {L}! Er lernt nichts Neues. Er ist ein Baby.`
2. `TONI erreicht Lv. {L}! Die Windel hält. Noch.`
3. `TONI erreicht Lv. {L}! Er kann jetzt fast „Mama“. Fast.`

Statuskasten Alma: `TROTZ +3` · `LAUTSTÄRKE +2` · `GEDULD −1` · `SÜSSHEIT MAX`
Statuskasten Toni: `WINDEL +2` · `LUNGE +3` · `SCHLAF −2` · `SÜSSHEIT MAX`

### 6.8 Niederlage (Stefanie gegen Adrian)
1. Stefanie: Gesicht `ko`, kippt zur Seite um, das Kapperl rutscht (nicht nach unten wegrutschen – bewusster Kontrast zu den drei Jubel-Momenten). Adrian: einmal `pose-flex`. Zuschauer-Couch: `cheer`.
2. Szene entsättigt sich (1 s), dunkle Vignette. Adrians HP-Balken wird dabei dunkelgrau (`#scene.lost .e-info .hp i { background: #555 !important; }`), damit er bei 998/999 sichtbar voll bleibt.
3. Weiter mit der Niederlage-Szene (§7.10), die ersten **zwei** Seiten (v3.1, vorher vier) noch im Kampfbild; ab der Zeile von Stefanie zurück im Wohnzimmer.

---

## 7. Ablauf und Texte

`{P}` = gewähltes Kind (im Endkampf: Stefanie), `{Q}` = das andere Kind (nur noch in Kampf 1–3 verfügbar, in v3 unbenutzt), `E:` = Erzähler (kein Label). Jede Zeile = eine Textseite. In Klammern: Regie. **v3.1:** Alle Texte dieses Abschnitts sind der Stand nach dem Schnitt; „(a)“ kennzeichnet automatische Zeilen ohne Tap.

**Zustandsfolge (v3.1, ohne Prolog):** `start → card1 → intro → pick → battle:christof → win:christof → card2 → train → pick → battle:schaffner → win:schaffner → card3 → wien → pick → battle:sandler → win:sandler → **bim (v3.4, ohne Kapitelkarte)** → card4 → wohnung → battle:adrian (Stefanie selbst, **keine** Teamwahl) → defeat → card5 → finale → (abspann)`

### 7.0 Startbildschirm
Hintergrund Morgendämmerung (§4.3). Unten links unter dem Logo: Stefanie **schlafend**, Alma und Toni hüpfen links und rechts von ihr. **v3:** die drei Figuren ca. 26 % der Bühnenhöhe (v2: ca. 45 px), so gesetzt, dass sie weder Logo noch Hinweis-Kasten noch Button überdecken.
- Logo: `STEFANIE` – eigene Gestaltung: Buchstaben cremeweiß `#fff4d6`, Kontur himbeerrot `#d63a3a`, Blockschatten `#8f1d2c` nach rechts unten, Buchstaben fallen gestaffelt ein und stehen in leichtem Bogen. Über dem `I` sitzt ein kleiner Wecker, der alle 5 s wackelt. Hinter dem letzten `E` steigen drei kleine `z` auf.
- Untertitel auf schrägem Stoffband mit eingeschnittenen Enden: `Edition Verschlafen`
- Hinweis-Kasten mit Dreh-Icon: `iPhone ins Querformat drehen. Ton brauchst du keinen – das Spiel ist stumm, im Gegensatz zu dir.`
- Kleiner Tipp: `Tipp: Teilen → „Zum Home-Bildschirm“ für Vollbild.`
- Button (blinkt im `steps(2)`-Takt): `SPIEL STARTEN`
- Fußzeile klein: `Ein Wichtel-Geschenk. Schwierigkeitsgrad: Schwägerin.`
- Ganz klein darunter: `© 2026 Wichtel-Soft · Version 3.4`
- Nach einem kompletten Durchgang (nur im Speicher) lautet die Fußzeile: `Zweiter Durchgang? Adrian gewinnt trotzdem.` und neben dem Logo steht ein kleiner goldener Stern.
- **v3.4:** Hat der vorige Durchgang die Bim über Toni verlassen (`game.bimPrev === 'toni'`), lautet die Fußzeile stattdessen: `Zweiter Durchgang? In der Bim wartet noch ein Rätsel.` (`TEXT.start.footerBim`, Auswahl in `renderStart`). `resetGame()` reicht dazu das Ergebnis des Durchgangs als `bimPrev` weiter.

### 7.1 Prolog
**Entfällt in v3.1** (`'prolog'` aus `FLOW`, `SCENES.prolog` und `.wolke` gelöscht). Nach `SPIEL STARTEN` folgt direkt Kapitelkarte 1.

### Kapitelkarte 1
`KAPITEL 1 · 07:41 UHR` / `DER SCHLÜSSEL UNTER DEM KATER` / `Ort: Schlafzimmer. Lage: verschlafen.`

### 7.2 Szene 1 – Schlafzimmer
Stefanie schläft, daneben Christof. Alma und Toni sind noch nicht im Bild. Uhr-Plakette zunächst verborgen. Beutel-Leiste leer. **v3.1: 8 Schritte plus Auswahl (v3: 13).** Die Szene beginnt mit dem Wecker.
1. WECKER: `RRRRRIIIING!!!` (`ring`: Wecker wackelt, Schriftzug `RRRING!`)
2. E: `Der Wecker läutet. Stefanie schläft. Was tut sie?` → Buttons `[AUFSTEHEN] [SCHLUMMERN]` (Schein-Entscheidung, je eine Seite)
   - AUFSTEHEN: E: `Ihr Körper überstimmt sie 1:0. „Nur noch fünf Minu…“`
   - SCHLUMMERN: STEFANIE: `Nur noch fünf Minu…`
3. E: `Das sagt sie seit 06:30 Uhr. Es ist 07:41 Uhr.` (`clock:07:41`: Uhr-Plakette erscheint und blinkt; Wanduhr steht auf 07:41)
4. STEFANIE: `WIE SPÄT?! Der Zug nach Wien fährt um 08:05!` (`stopRing`, `wake`: Stefanie sitzt auf, Emote `!`, `mood:stefanie:hit`)
5. E: `Neben ihr schnarcht ein wildes, verkatertes CHRISTOF.` (`mood:stefanie:idle`, `quake`, Vorhang flattert)
6. STEFANIE: `Wo ist der Autoschlüssel? … Nein. Bitte nicht.` (Emote `?`, `mood:stefanie:hit`)
7. E: `Doch. Er liegt drauf. Aufgabe 1: Kater weg, Schlüssel her.` (Schlüssel blitzt unter Christof hervor: `enter:key`, `keyflash`)
8. STEFANIE: `Alma! Toni! Wer räumt den Papa weg?` (Alma und Toni hüpfen ins Bild, `mood:stefanie:idle`)
9. ALMA: `Ich! Aber danach gibt’s Frühstück. Das ist der Deal.` (`mood:alma:joy`, `hop:toni`)

Gestrichen in v3.1: E `Ein friedlicher Morgen. …`, E `Verschlafen. Natürlich. …` (in Schritt 4 aufgegangen), CHRISTOF `Chrrrrr… CHRRRRRR… pfffff…`, E `Toni sagt: „Dada! Pfrrrt.“ …`.

### 7.3 Teamwahl (vor Kampf 1, 2 und 3 – **nicht** vor Adrian)
Überschrift: `TEAM – Wen schickst du vor?`
- Karte Alma: `ALMA · Typ Trotz · Lv. {L} · HP 40` / `Rotzglocke · Schmollmund` / Talent-Zeile `TROTZ: wird stärker, wenn’s wehtut.` / `Klein, blond, gnadenlos.`
- Karte Toni: `TONI · Typ Windel · Lv. {L} · HP 36` / `Furzkanone · Lachanfall` / Talent-Zeile `WINDELPOLSTER: der erste Treffer federt ab.` / `Baby. Unterschätz ihn nicht.`
- Talent-Zeile (v3): 10px, davor ein kleiner Stern `★` in Kapitelfarbe; `{L}` = Start-Lv. + eigene Siege (§5.1).
- Zustands-Etikett pro Karte:
  - vor Kampf 1: beide `FIT`
  - vor Kampf 2 und 3: wer zuletzt gekämpft hat `WILL APPLAUS`, das andere Kind `HAT ZUGESCHAUT`
  - `AHNT NICHTS` entfällt (keine Teamwahl vor Adrian)
- Hintergrund, hüpfende Sprites und Heil-Ritual: §3.4.

Nach der Wahl folgt direkt der Kampf-Auftakt (§6.1).

### 7.4 Kampf 1 – Christof
- Start: `Ein wildes KATER-CHRISTOF blockiert den Autoschlüssel!`
- Auftritt – CHRISTOF: `Chrrr… nur noch fünf Minuten… chrrr…`
- (a) STEFANIE: `Los, {P}!`
- Reaktion ALMA: `Papa stinkt. Ich mach das. Deal ist Deal.`
- Reaktion TONI (E): `Toni krabbelt los. Die Windel knistert bedrohlich.`

Spieler-Effekttexte (je zwei Varianten, abwechselnd A, B, A, … – seit v3.2 Abschnitt F je drei, siehe Punkt 33/34; beim K.-o.-Treffer keiner; v3.1 gestrafft):
- Rotzglocke A: `Die Rotzglocke klebt an Christofs Wange. Volltreffer!`
- Rotzglocke B: `Noch eine. Ins Ohr. Christof träumt ab jetzt schlecht.`
- Schmollmund A: `Alma schmollt. Christofs schlechtes Gewissen erwacht vor ihm.`
- Schmollmund B: `Alma schmollt lauter. Geht das? Bei Alma geht das.`
- Furzkanone, 1. Einsatz: Wirkungs-Meldung (§6.5) `Das sitzt gewaltig! Gleich und gleich riecht sich gern.`
- Furzkanone A: `Volltreffer. Christof riecht es sogar im Schlaf!`
- Furzkanone B: `Zweite Salve. Christof dreht sich weg. Vergeblich.`
- Lachanfall A: `Toni kichert ihm ins Ohr. Aus mit dem Tiefschlaf.`
- Lachanfall B: `Toni gluckst. Christof lächelt im Schlaf. Dann fällt’s ihm ein.`

Gegner-Effekttexte:
- Ultraschnarcher: `Das Bett bebt. Ohren zuhalten hilft nichts.`
- Todesfurz: `Die Tapete löst sich. {P} bereut, eine Nase zu haben.`

Sieg-Szene (Schlafzimmer, Christof zur Seite gerollt, Uhr `07:56`; **v3.1: 3 Seiten, v3: 5**). Der Schlüssel liegt von Anfang an sichtbar **frei** neben Christof am Leintuch (`key` bei ca. `x: 46, y: 30`, Klasse `keyfree`, funkelt dreimal: `twinkle .6s steps(2) 3`) – nicht mehr unter der Decke.
1. STEFANIE: `Schlaf weiter, Schatz. Und lüfte. Bitte.`
2. CHRISTOF: `Bringst mir was vom Essen mit…? Chrrrr…`
3. E: `Stefanie erhält: AUTOSCHLÜSSEL! Er ist warm. Frag nicht.` (Schlüssel erscheint groß, dreht sich, fliegt auf Platz 1 der Beutel-Leiste; `mood:stefanie:joy`)

Gestrichen in v3.1: E `{P} hat’s geschafft: …` (Banner und Bild sagen es), E `07:58 Uhr. Noch sieben Minuten. …` (Kapitelkarte 2 nennt 08:05; `clock:07:58` und die drei `exit` entfallen mit der Seite). Früher gestrichen: CHRISTOF `Wasn los… is schon Montag…?`

### Kapitelkarte 2
`KAPITEL 2 · 08:05 UHR` / `FAHRSCHEIN ODER LEBEN` / `Ort: Zug nach Wien. Lage: angespannt.`

### 7.5 Szene 2 – Im Zug nach Wien
Uhr `08:05`. Stefanie, Alma, Toni im Abteil. **v3.1: 6 Schritte plus Auswahl (v3: 10).**
1. STEFANIE: `Zug erwischt! Pünktlich. Also fast. Zählt trotzdem.` (`mood:stefanie:joy`)
2. ALMA: `Mama, ich hab Hunger.` (`mood:stefanie:idle`)
3. STEFANIE: `In Wien gibt’s was. Versprochen. Irgendwann.` (Emote Schweißtropfen)
4. SCHAFFNER: `FAHRSCHEINE! Und zwar sofort, nicht irgendwann!` (Regie in dieser Reihenfolge: `tunnel` – Fenster 0,6 s schwarz, Szene dunkler –, dann `light`, Schaffner tritt auf, Emote Zornader; Stefanie Emote `!`; `mood:stefanie:hit`, `mood:alma:hit`)
5. E: `Der Schaffner will den Fahrschein. Und jetzt?` → Buttons `[HANDY ZÜCKEN] [NETT LÄCHELN]` (Schein-Entscheidung)
   - HANDY ZÜCKEN: keine Zusatzseite, direkt Schritt 6
   - NETT LÄCHELN: E: `Stefanie lächelt. Er ist dagegen immun. Seit 1987.`
6. STEFANIE: `Moment, das Ticket ist am Handy, ich hab gleich…`
7. SCHAFFNER: `„Gleich“ steht in keiner Beförderungsbedingung, junge Dame!` (`mood:stefanie:idle`, `mood:alma:idle`)

Gestrichen in v3.1: E `08:05 Uhr. In letzter Sekunde …` (in Schritt 1 aufgegangen), E `Plötzlich wird es kalt im Abteil. …` (der Tunnel bleibt als Regie), E `Toni lacht. Laut. …`, E `Aufgabe 2: …` (steht jetzt im Starttext des Kampfs).

### 7.6 Kampf 2 – Schaffner
- Start (v3.1, trägt die Aufgaben-Ansage): `Aufgabe 2: Den GRANTIGEN SCHAFFNER überstehen. Mit Würde. Oder ohne.`
- Auftritt – SCHAFFNER: `Kinder unter sechs fahren gratis. Aber NICHT in diesem Ton!`
- (a) STEFANIE: `Los, {P}!`
- Reaktion ALMA: `Der schreit ja lauter als ich. Das geht so nicht.`
- Reaktion TONI (E): `Toni mustert den Schnauzer. Er hat einen Plan.`

Spieler-Effekttexte (je zwei Varianten, abwechselnd – seit v3.2 Abschnitt F je drei, siehe Punkt 33/34; beim K.-o.-Treffer keiner; v3.1 gestrafft):
- Rotzglocke, 1. Einsatz: Wirkungs-Meldung `Das sitzt gewaltig! Uniformen vertragen keinen Rotz.`
- Rotzglocke A: `Rotz auf der frisch gebügelten Uniform. Er erstarrt.`
- Rotzglocke B: `Zweiter Knopf. Die Uniform ist jetzt Privatsache.`
- Schmollmund A: `Alma schmollt. Sogar ein Schaffner hat irgendwo ein Herz.`
- Schmollmund B: `Alma schmollt weiter. Er schaut betreten auf sein Zangerl.`
- Furzkanone A: `Der Waggon füllt sich. Die Klimaanlage gibt offiziell auf.`
- Furzkanone B: `Noch eine Ladung. Nebenan greift wer zur Notbremse. Fast.`
- Lachanfall, 1. Einsatz: Wirkungs-Meldung `Das sitzt gewaltig! Autorität hält Gelächter nicht aus.`
- Lachanfall A: `Toni lacht ihn aus. Seine Autorität bröckelt sichtbar.`
- Lachanfall B: `Toni lacht noch lauter. Der Schnauzer zittert.`

Gegner-Effekttexte:
- Unnötiges Anschreien: `„DAS IST EIN RUHEABTEIL!!!“ – {P} klingeln die Ohren.`
- Strafzettel des Todes: `135 Euro wegen „zu frechem Schauen“. Das tut weh.`

Sieg-Szene (Zug, Uhr `10:41`; **v3.1: 2 Seiten, v3: 4**):
1. SCHAFFNER: `Na gut. Ausnahmsweise. Aber ich merk mir Ihr Gesicht!`
2. E: `Stefanie erhält: STRAFZETTEL! 135 Euro. Aus Prinzip.` (Zettel fliegt auf Platz 2; `mood:stefanie:hit`)

Gestrichen in v3.1: E `Zweieinhalb Stunden später …`, E `Durchsage: „Nächster Halt: Wien. …“` (erste Rückhol-Seite, siehe „Neu in v3.1“). Der Schaffner bleibt bis zur Blende im Bild.

Der Strafzettel kommt in jedem Pfad, unabhängig davon, ob die Attacke im Kampf fiel.

### Kapitelkarte 3
`KAPITEL 3 · 10:47 UHR` / `EINE GASSE, EIN SANDLER` / `Ort: Wien. Lage: geruchsintensiv.`

### 7.7 Szene 3 – Gasse in Wien
Uhr `10:47`. **v3.1: 6 Schritte plus Auswahl (v3: 8).**
1. STEFANIE: `Wien! Nur noch zwei Stationen mit der Straßenbahn bis zu Adrian. Easy.` (v3.4; bis v3.3: `Wien! Nur noch zwei Straßen bis zu Adrian. Easy.`)
2. E: `Der Erzähler möchte kurz anmerken: Das heißt Bim. Und easy wird’s nicht.` (v3.4; bis v3.3: `Der Erzähler möchte kurz anmerken: Es wird nicht easy.`)
3. STEFANIE: `Wer redet da eigentlich die ganze Zeit?` (Emote `?`, Stefanie schaut nach oben)
4. E: `Niemand. Weitergehen.` (`lookdown:stefanie`)
5. E: `Ein Sandler. Er schaut Stefanie an. Sie ihn. Die Taube schaut weg.` (Sandler wird sichtbar; Emote `…` über beiden; Taube dreht sich weg)
6. E: `Der Sandler rührt sich nicht. Was tut Stefanie?` → Buttons `[HÖFLICH BITTEN] [VORBEIDRÄNGELN]` (Schein-Entscheidung, je eine Seite)
   - HÖFLICH BITTEN: E: `Stefanie bittet höflich. Er dankt höflich. Und bleibt stehen.`
   - VORBEIDRÄNGELN: E: `Stefanie drängelt. Er steht wie eine Eins. Er ist Profi.` (`mood:stefanie:hit`, auf der nächsten Seite `idle`)
7. ALMA: `Mama, der Mann hat eine Dose. Ist da Essen drin?` (`mood:stefanie:idle`)

Gestrichen in v3.1: SANDLER `Na, Gnädigste? Hier kommt keiner vorbei. Außer mit Stil.` (sein Auftrittsspruch im Kampf ist der bessere; „Stil“ und „Gnädigste“ bleiben im Starttext und in der Sieg-Szene), E `Aufgabe 3: …` (steht jetzt im Starttext des Kampfs).

### 7.8 Kampf 3 – Sandler
- Start (v3.1, trägt die Aufgaben-Ansage): `Aufgabe 3: Am SANDLER vorbei. Mit Stil. Oder mit Rotz und Windel.`
- Auftritt – SANDLER: `I war Wiener Meister im Im-Weg-Stehen. Dreimal. Bitte sehr.`
- (a) STEFANIE: `Los, {P}!`
- Reaktion ALMA: `Mama, der riecht wie der Papa heute früh. Das kann ich.`
- Reaktion TONI (E): `Toni schnuppert. Endlich ein würdiger Gegner.`

Spieler-Effekttexte (je zwei Varianten, abwechselnd – seit v3.2 Abschnitt F je drei, siehe Punkt 33/34; beim K.-o.-Treffer keiner; v3.1 gestrafft):
- Rotzglocke A: `Treffer. Der Sandler nickt anerkennend: „Respekt, Kleine.“`
- Rotzglocke B: `Der Sandler wischt sich ab: „Na servas. Die hat an Zug.“`
- Schmollmund A: `Alma schmollt. Der Sandler kriegt ein schlechtes Gewissen.`
- Schmollmund B: `Alma schmollt nach. Er sucht in der Dose nach einem Zuckerl.`
- Furzkanone, 1. Einsatz: Wirkungs-Meldung `Bringt quasi nix. Er kennt Schlimmeres.`
- Furzkanone A: `Treffer. Der Sandler wankt: „Der hat Talent, der Bua!“`
- Furzkanone B: `Er hält die Haube fest: „Bua, des is a Gabe.“`
- Lachanfall A: `Toni lacht ansteckend. Der Sandler vergisst die Deckung.`
- Lachanfall B: `Toni quietscht. Der Sandler lacht mit. Deckung: null.`

Gegner-Effekttexte:
- Achselschweiß des Jahrhunderts: `Jahrgang 1998, im Mantel gereift. {P} tränen die Augen.`
- Biorülpser: `100 % biologisch, 0 % auszuhalten. {P} wird grün.`

Sieg-Szene (Gasse, Uhr `10:57`; **v3.1: 2 Seiten, v3: 6**):
1. SANDLER: `Respekt. Da, a Glücksjeton. Wirst ihn brauchen, Gnädigste.` (`bow:sandler`: Verbeugung vor der Zeile, er **bleibt** im Bild)
2. E: `Stefanie erhält: GLÜCKSJETON! Wofür, weiß sie noch nicht.` (Jeton fliegt auf Platz 3; `mood:stefanie:joy`, `exit:sandler`, `hop:taube`: Taube hüpft hinterher)

Gestrichen in v3.1: SANDLER `Ha! So is noch keiner an mir vorbei. …` und SANDLER `Da, a Glücksjeton. Hab i g’funden. …` (zu Seite 1 zusammengelegt), E `Der Sandler verbeugt sich galant …` (die Verbeugung bleibt als Regie), STEFANIE `Wien ist anstrengend. …`, E `Die Taube folgt ihnen unauffällig. Für eine Taube.` (ihre Regie hängt an Seite 2; die Taube bleibt im Stiegenhaus und im Finale sichtbar).

### 7.8a Szene 3b – In der Bim (v3.4)
Hintergrund `BG.bim`, Uhr `11:02`, Routenanzeige weiter auf WIEN, **keine** Kapitelkarte davor. Zustand `bim` zwischen `win:sandler` und `card:4`. Im Bild: Stefanie, Alma, Toni links; Benno (rechts, zuerst verborgen, Zustand `wirr`). Sein Etikett ist `???`, erst nach dem Rätsel `BENNO`. Alle Seiten ≤ 73 Zeichen.

**Gemeinsamer Anfang (beide Wege):**
1. STEFANIE: `Straßenbahn erwischt! Bitte kein Kontrolleur.` (`mood:stefanie:joy`)
2. E: `Ein Herr torkelt heran. Völlig hinüber, urteilt der Erzähler.` (Benno torkelt ins Bild; Emote `…` über Stefanie)
3. ???: `Fix! Dein Mops ist fort! Er hopst im Klo! Los, Mops, hops!` (`hop:benno`; Alma lacht)
4. ???: `Ach! Der Abt ist beim Most, der Adel ehrt Chips. Er ist hin!` (Emote `?` über Stefanie)
5. ???: `„Holde Magd, bereit für ein Rätsel?“` → Buttons `[Ja, her damit, du Vogel …]` `[Toni, bereit?]` – die Frage steht mit Etikett `???` über den Knöpfen (`choose(items, prompt, speaker)`). Beide Knöpfe sind gleich gestaltet (Klasse `say`: keine Versalien, einzeilig, 14/15 px), Wortlaut genau so. Knopf 1 = Rätsel, Knopf 2 = Toni.

**Toni-Weg (Knopf 2), `game.bim = 'toni'`:**
1. E: `Toni ist immer bereit. Er lässt einen fahren. FURZKANONE!` (`hop:toni`)
2. (a) ???: `Fix! Adios! Er ist fort!` (`furz`: Knall-Blase `PFFFRRT!` über Toni, sieben wachsende grüne Wolken fliegen von Toni zu Benno, Druckwelle bei ihm, 0,62 s; dann `weg:benno`: er wirbelt in 0,75 s nach rechts oben aus dem Bild; `quake`)
3. E: `Den Herrn haut’s glatt weg. Bis in den Beiwagen. Dort zieht er den Hut.` (1,0 s Pause, Uhr springt auf `11:03`, Alma lacht)
4. STEFANIE: `Danke, Toni. Das bleibt unter uns.` (`hop:toni`)

Kein Beutel-Eintrag, kein Name: Wer Toni fragt, erfährt nie, dass der Herr Benno heißt.

**Rätsel-Weg (Knopf 1):**
- R1 ???: `„Vogel“? Nicht in Ordnung. „Depp“ wäre in Ordnung gewesen.` (Emote `!` über Stefanie) – danach blendet die Tafel ein, Benno zückt die Zange.
- R2 ???: `WORTKONTROLLE! Tipp ein Wort an. Ich sage dir, ob es in Ordnung ist.`
- R3 ???: `Zwei Scheine sind schon gezwickt. Kennst du meine Regel? Dann: PRÜFUNG.` (die beiden vorab gezwickten Scheine VOGEL und DEPP blinken)
- danach das Rätsel (unten), dann der Ausgang.

**Ausgang nach dem Rätsel (`game.bim = 'solved'` oder `'helped'`):**
1. E: `Er steht kerzengerade. Geschwankt hat nur die Bim. Der Erzähler schweigt.` (`gerade:benno`: er steht still, Brille klar, Zange erhoben)
2. STEFANIE – gelöst: `Mops, Abt, Most: alles nach dem ABC! Ich LIEBE Rätsel!` · mit Auflösung: `Die Sprüche waren gar nicht wirr! Ich war ganz knapp dran.` (`hop:stefanie`)
3. BENNO – gelöst: `Benno, angenehm. B-E-N-N-O. Hut ab, holde Magd. Den Zettel, bitte.` · mit Auflösung: `Benno, angenehm. B-E-N-N-O. Die Tipps bleiben unter uns. Den Zettel!` (`bow:benno`; ab hier Etikett `BENNO`)
4. E: `Benno zwickt den STRAFZETTEL. Jetzt steht drauf: „IN ORDNUNG“.` (`zwick`: `game.ticketOk = true`, der STRAFZETTEL auf Platz 2 des Beutels bekommt ein goldenes ✓ unten rechts und pulst einmal; Emote `✓` über Benno)
5. BENNO: `Ein Rat: Wo du heute hinfährst, ist Verlieren in Ordnung. Adios!` (Uhr springt auf `11:09`)
6. ALMA: `Mama? C-H-I-P-S ist in Ordnung. Ich hätte gern welche.` (`exit:benno`)

**Abbruch aus dem Rätsel** (grauer Dauer-Knopf `Toni, bereit?`): Rückfrage `Rätsel abbrechen und Toni fragen?` → `[JA, TONI!]` `[NEIN, WEITER]`. Bei JA: E: `Stefanie, die große Rätselfreundin, lässt ihr Baby antworten.`, dann der Toni-Weg. Bei NEIN bleibt alles, wie es war (die Dauerzeile der Ansicht wird wieder gezeigt: das letzte Urteil bzw. der letzte Tipp, sonst die Zeile der Tafel, der Prüfung oder des Meisterstücks).

#### Das Rätsel „IN ORDNUNG – Die Wortkontrolle“
**Regel** (wird nie vorab gesagt): Ein Wort ist in Ordnung, wenn seine Buchstaben im ABC nie zurückspringen (gleiche Buchstaben nebeneinander sind erlaubt). Reine Logik in `game.js`, ohne DOM und exportiert: `inOrder(w)`, `bimVerdict(w)`, `bimExamOk(satz, gewählt)`, `bimSwap(sitze, i, j)`, Daten in `BIM`.

**Phase 1 – Tafel** (Titel `WORTKONTROLLE`, darunter `gezwickt n/18`; Knöpfe `[PRÜFUNG] [TIPP] [Toni, bereit?]`). 18 Fahrscheine, 6 × 3. Antippen zwickt den Schein (bleibt markiert: `✓ IN ORDNUNG` grün oder `✗ NICHT` rot) und zeigt das Urteil als Dauerzeile ohne Tipp-Pflicht (`say(…, { nowait })`, schnelles Tippen 9 ms je Zeichen; der nächste Tipp darf mitten hinein fallen). Erneutes Antippen wiederholt das Urteil. Benno nickt oder schüttelt den Kopf. VOGEL und DEPP sind vorab gezwickt.

| Schein | Urteil (wörtlich) |
|---|---|
| VOGEL | `VOGEL: nicht in Ordnung. Bleibt so. Auch wenn’s lieb gemeint war.` |
| DEPP | `DEPP: in Ordnung. Sag’s ruhig. Ich besteh sogar darauf.` |
| BIM | `BIM: in Ordnung. Tadellos. Darum fahr ich seit 1987 im Kreis.` |
| ZUG | `ZUG: nicht in Ordnung. Fährt komplett verkehrt herum. Frag den Schaffner.` |
| KLO | `KLO: in Ordnung. Ja, wirklich. Schau nicht so, holde Magd.` |
| TOR | `TOR: nicht in Ordnung. Da hat sich einer ganz nach vorn gedrängelt.` |
| MOPS | `MOPS: in Ordnung. So ein braver Mops. Er ist nur leider fort.` |
| TAUBE | `TAUBE: nicht in Ordnung. Fährt schwarz und schaut auch noch weg.` |
| CHIPS | `CHIPS: in Ordnung. Nein, Kleine, ich hab keine. Ich prüfe nur.` |
| BROT | `BROT: nicht in Ordnung. So knapp! In der Mitte raufen zwei.` |
| ORT | `ORT: in Ordnung. Ein Ort, an dem alles seinen Platz hat.` |
| ALMA | `ALMA: nicht in Ordnung. Tadellose Alm. Dann kommt hinten noch wer.` |
| ALM | `ALM: in Ordnung. Kühe, Ruhe, alles steht, wo es hingehört.` |
| LOK | `LOK: nicht in Ordnung. Ein Klo, in dem wer umgeräumt hat.` |
| DINO | `DINO: in Ordnung. Ausgestorben, aber in Ordnung. Das geht beides.` |
| ACHT | `ACHT: in Ordnung. Um acht war die Welt überhaupt noch in Ordnung.` |
| ELF | `ELF: nicht in Ordnung. Elf Freunde? Der Letzte tanzt aus der Reihe.` |
| OBST | `OBST: nicht in Ordnung. Finden Kinder auch. Schuld ist der ganz vorn.` |

Längstes Urteil: 73 Zeichen (ZUG). Lernpaare: KLO/LOK und ORT/TOR (gleiche Buchstaben), ALM/ALMA (ein Buchstabe mehr kippt es), DEPP (Doppelbuchstabe erlaubt); Rücksprung vorn / in der Mitte / hinten: OBST / BROT / ALMA.

- `PRÜFUNG` vor fünf selbst gezwickten Scheinen (Tipp-Scheine und die zwei vorab gezwickten zählen nicht): `Prüfung? Du hast ja kaum geschaut. Zwick erst fünf selber, holde Magd.`
- Nach dem letzten Schein, sobald dessen Urteil gelesen werden konnte: `Alle Scheine gezwickt. Mehr hab ich nicht. Jetzt du: PRÜFUNG oder TIPP.`

**Phase 2 – Prüfung** (Titel `PRÜFUNG`; Knöpfe `[ABGEBEN] [ZURÜCK] [Toni, bereit?]`). Zeile: `Acht Fahrscheine. Tipp alle an, die in Ordnung sind. Dann ABGEBEN.` Acht Scheine, 4 × 2; Antippen wählt an oder ab (gelb, Stempel `IN ORDNUNG ✓`). Rückmeldung nur bestanden / nicht bestanden – nie, welcher Schein oder wie viele. Zwei Sätze im Wechsel; der erste Durchgang beginnt mit Satz A, ein zweiter Durchgang im selben Spiel (`game.bimPrev` gesetzt) mit Satz B. `ZURÜCK` führt ohne Wertung zur Tafel (derselbe Satz bleibt); eine leere Abgabe zählt nicht.
- Satz A: FILM, BLEI, BEGINN, ABEND, AKKU, FROST, BOSS, OPA → in Ordnung: **FILM, BEGINN, AKKU, BOSS**
- Satz B: GIPS, BIER, AMOR, KNOPF, BEEHRT, BART, CHOR, DORT → in Ordnung: **GIPS, AMOR, BEEHRT, CHOR, DORT**
- Nicht bestanden: beim ersten Mal ???: `Fast, holde Magd. Fast ist die Vorstadt von Daneben.`, jedes Mal ???: `Mindestens ein Schein sitzt falsch. Welcher? Sag ich nicht.`; einmalig nach dem ersten Fehlversuch E: `Der Erzähler hätte das längst gelöst. Trotz Muskelkater. Schwerem.` und ???: `MUSKELKATER? Nicht in Ordnung. Sein Gejammer auch nicht. Weiter!`. Danach zurück zur Tafel (alle Marken bleiben), der Satz wechselt; in der Textbox steht wieder die Dauerzeile der Tafel `WORTKONTROLLE! Tipp ein Wort an. Ich sage dir, ob es in Ordnung ist.` (wie nach `ZURÜCK`).
- Bestanden: ???: `Alle acht richtig. Ei, ei, ei. Die holde Magd hat Augen im Kopf.` (die Brille im Kopfbild wird klar)

**Phase 3 – Meisterstück** (Titel `MEISTERSTÜCK`; Knöpfe `[TIPP] [Toni, bereit?]`). ???: `Meisterstück! Acht Fahrgäste, ein Saustall. Bring sie in Ordnung.` Dauerzeile: `Zwei antippen, und sie tauschen die Plätze.` Acht Sitze in einer Reihe, Start `P T L B O P E K`. Ein Sitz antippen wählt ihn (gelber Rahmen, hebt sich), derselbe noch einmal hebt die Wahl auf, ein zweiter tauscht beide: Der Tausch gilt sofort, die beiden Buchstaben gleiten in 0,25 s auf ihren neuen Sitz, die Sitze selbst bleiben stehen. Auf das Gleiten wird nicht gewartet – wer zügig weitertippt, verliert keinen Tipp und trifft keinen wandernden Knopf; nur beim letzten Tausch läuft das Gleiten zu Ende, bevor die Reihe einrastet. Steht die Reihe im ABC, rasten die Sitze grün ein: ???: `B-E-K-L-O-P-P-T. Bekloppt! Tadellos in Ordnung. Genau wie ich.` Kürzester Weg: fünf Tausche; die Lösung ist eindeutig.
- Tipp 1: `Tipp: Wer im ABC früher dran ist, sitzt weiter vorn.` · Tipp 2 (a): `Lass gut sein. Ich setz sie selber um. Schau zu.` – er sortiert Platz für Platz selbst.

**Phase 4 – Schlussfrage** (Titel `LETZTE FRAGE`; Knopf `[TIPP]`, kein Ausgang mehr nötig). ???: `Letzte Frage. Drei Sprüche von mir. Einer war nicht in Ordnung. Welcher?` Drei Karten mit seinen drei Sprüchen vom Anfang (Tasten 1/2/3):
1. `Fix! Dein Mops ist fort! Er hopst im Klo! Los, Mops, hops!` → ???: `Der Mops-Spruch? F-I-X. D-E-I-N. M-O-P-S. Schau hin: alles in Ordnung.` (falsch: die Karte bekommt ein ✓ und ist gesperrt; kein Irrtum kostet etwas)
2. `Ach! Der Abt ist beim Most, der Adel ehrt Chips. Er ist hin!` → ???: `Der Abt-Spruch? A-B-T. M-O-S-T. Sogar C-H-I-P-S. Alles in Ordnung.` (falsch: die Karte bekommt ein ✓ und ist gesperrt; kein Irrtum kostet etwas)
3. `Holde Magd, bereit für ein Rätsel?` → ???: `H-O-L-D-E purzelt sofort. Richtig! Nur meine Frage war Unordnung.` (**richtig**)
- Tipp: `Tipp: Zwei Sprüche klangen wirr, einer vernünftig. Buchstabier nach.`

**Hinweisleiter der Tafel** (nur über `TIPP`):
1. ???: `Tipp eins: Was ein Wort bedeutet, ist mir herzlich egal.`
2. ???: `Tipp zwei: KLO und LOK. Dieselben drei Fahrgäste. Wer sitzt wo?` (KLO und LOK werden gezwickt und blinken)
3. E: `Alma summt das ABC-Lied. Der Herr wippt mit. Bei jedem Buchstaben.`
4. Rückfrage E: `Der Herr seufzt mitfühlend. Soll er es auflösen?` → `[JA, BITTE] [NEIN, ICH SCHAFF DAS]`. Bei NEIN bleibt die Stufe stehen. Bei JA ???: `Na gut. In Ordnung ist ein Wort, das dem ABC folgt. Von vorn bis hinten.` und `B, dann I, dann M: Bim. Aber Z vor U vor G? Zug? Niemals.` – die Prüfung entfällt, es geht mit dem Meisterstück weiter, Ergebnis `helped`.

Ein rotes „!“ am TIPP-Knopf weist ohne Worte auf die Hilfe hin: nach 12 selbst gezwickten Scheinen ohne Prüfungsversuch, nach 90 s in der Tafel, nach dem zweiten Fehlversuch, im Meisterstück nach 10 Tauschen oder 60 s. Es verschwindet beim Antippen von TIPP. Es gibt keine Sackgasse: Jede Phase hat einen Tipp, der am Ende weiterführt, und bis zur Schlussfrage den Ausgang über Toni.

#### Layout des Rätsels (gemessen)
Overlay `#bimwrap` im Szenenbild (`#scenewrap`, `z-index: 9`, Hintergrund `rgba(27,27,47,.86)`), erzeugt in `bimPuzzle()` – ohne eigenes Markup in `index.html`. Raster `44px minmax(0, 1fr)`, Abstand 6 px, Innenabstand `6px 8px` (bei `#stage.tiny` 4 px, auch zwischen den Scheinen 4 statt 6 px). Die Leiste `.bim-bar` ist deckend hinterlegt (`#1b1b2f`, mit negativem Rand bis an die Oberkante und die Seiten: 0–50 px, tiny 0–48 px) und verdeckt Uhr (bis 29 px), Beutel (bis 42 px) und Laufschrift ganz; hinter dem Raster schimmert die Bim durch. Das Overlay blendet in 0,25 s ein und am Ende in 0,25 s aus (`animation: bimin .25s ease-out` ohne Füllmodus, sonst hielte die Animation die Deckkraft fest und `.out` griffe nicht). Die Textbox darunter bleibt frei und zeigt Urteile und Seiten.

| Fenster | Bühne | Overlay | Tafel-Schein | Prüf-Schein | Sitz | Karte |
|---|---|---|---|---|---|---|
| 667 × 375 | 651 × 359 | 651 × 222,6 | 100,8 × 44 | 154,3 × 66 | 74,1 × 64 | 635 × 44 |
| 667 × 350 | 651 × 334 (`tiny`) | 651 × 207,1 | 102,5 × 44 | 155,8 × 66 | 75,9 × 64 | 635 × 44 |
| 844 × 390 | 828 × 374 | 828 × 231,9 | 130,3 × 44 | 198,5 × 66 | 96,3 × 64 | 812 × 44 |
| 667 × 333 | 651 × 317 (`tiny`) | 651 × 196,5 | 102,5 × 44 | 155,8 × 66 | 75,9 × 64 | 635 × 44 |
| 667 × 320 | 651 × 304 (`tiny`) | 651 × 188,5 | 102,5 × 41,5 | 155,8 × 64,2 | 75,9 × 64 | 635 × 41,5 |

- Leiste 44 px: Kopfbild 44 × 44, Titel zweizeilig (Titel 13 px gelb, Zähler 11 px), Knöpfe 44 px hoch (PRÜFUNG/ABGEBEN 110, TIPP/ZURÜCK 96, `Toni, bereit?` 150 px, grau). Der Titel steht in zwei Zeilen, weil `WORTKONTROLLE · gezwickt 18/18` einzeilig neben drei Knöpfen bei 635 px Breite nicht passt.
- Die Rasterzeilen sind `minmax(0, 44px)` (Tafel, Karten), `minmax(0, 66px)` (Prüfung), `minmax(0, 64px)` (Sitze): Alle Ziele sind bis hinunter zu Bühnenhöhe 317 px (Fenster 667 × 333) mindestens 44 px hoch: tiny rechnet 4 + 44 + 4 + (3 × 44 + 2 × 4) + 4 = 196 px bei 196,5 px Szenenhöhe. Erst darunter schrumpfen die Zeilen der Tafel und der Karten, statt aus dem Bild zu ragen – das ist die bewusst hingenommene Untergrenze (gemessen bei 667 × 320: 41,5 px; nichts überlappt, Leiste und Sitze bleiben 44/64 px).
- Schrift: Tafel-Wort 17 px, Prüf-Wort 19 px, Sitz-Buchstabe 28 px, Karten-Spruch 14 px einzeilig (der längste Spruch, 60 Zeichen, passt bei 635 px Breite ohne Abschneiden).

#### Technik
- `bim()` (Szene) und `bimPuzzle()` (Overlay) in der Engine; `main()` kennt den Zustand `bim`.
- **Tipp-Sicherheit:** ein einziger Klick-Handler am Overlay; ein Klick zählt nur, solange die Rätsel-Schleife auf eine Eingabe wartet, das Overlay nicht gesperrt ist (Klasse `lock` = `pointer-events: none`, Taps gehen dann an die Textbox) und seit der Freigabe 250 ms vergangen sind. Während Tipp-Seiten und Rückfragen ist das Overlay gesperrt. In der Hochformat-Pause wird nichts angenommen. Die Schleife wartet nie auf eine reine Zier-Animation: Im Meisterstück läuft das Gleiten nebenher (`swap()` liefert ein Promise, das nur der letzte Tausch und Bennos Selbstsortierung abwarten); bewegt werden nur die Buchstaben (`.bs b`, `pointer-events: none`), nie die Knöpfe.
- **Dauerzeile:** `tell()` merkt die letzte Zeile ohne Tipp-Pflicht; nach einer verneinten Rückfrage (`confirm()`) steht sie wieder da. Nach der Einleitung ist das `Zwei Scheine sind schon gezwickt. …`, nach einem Fehlversuch und nach `ZURÜCK` die Zeile der Tafel.
- **Szenenwechsel:** `setScene()` entfernt übrig gebliebene Flugobjekte (`.lootfly`) der vorigen Szene.
- **`say(sp, text, { nowait })`:** tippt schnell (9 ms), zeigt keinen Pfeil und wartet nicht; jede neue Zeile oder Auswahl beendet eine laufende. `{ who }` nennt die sprechende Figur, wenn das Etikett kein Figurenname ist (`???`).
- **`choose(items, prompt, speaker)`:** Etikett über der Frage.
- **Varianten:** `pickVar(t, key)` – ein Schritt-Text oder eine Abspannzeile darf `{ def, solved, helped, toni }` sein; gewählt wird nach `game.bim`, sonst `def`; ohne Treffer entfällt der Schritt bzw. die Zeile. Greift in `runSteps` (auch für die Frage einer Auswahl) und in `credits()`.
- **Spielstand:** `game.bim` (`null` | `'solved'` | `'helped'` | `'toni'`), `game.bimPrev` (Ergebnis des vorigen Durchgangs, bleibt über `resetGame()` erhalten), `game.ticketOk`. `renderBag()` setzt die Klasse `ok` auf Platz 2.
- **Neue Effekte:** `wait:<ms>`, `furz`, `weg:<id>`, `gerade:<id>`, `zwick`.
- **Tasten:** 1/2/3 = Knöpfe der Leiste, in der Schlussfrage die drei Karten; Leertaste/Enter blättert; liegt der Fokus auf einem Knopf des freigegebenen Overlays, klickt der Browser ihn selbst (Tab + Enter).
- **Reduzierte Bewegung:** kein Schwanken, Ruckeln, Nicken, Blinken, Gleiten; Sitze tauschen sofort; Wolken entfallen; Laufschrift steht.

### Kapitelkarte 4
`KAPITEL 4 · 11:12 UHR` / `DIE ANMERKUNG` / `Ort: Bei Adrian & Christina. Lage: aussichtslos.`

### 7.9 Szene 4 – Wohnung von Adrian und Christina
Zuerst Stiegenhaus (Uhr `11:12`, Taube am Fensterbrett). Ab Schritt 2 Wohnzimmer. **v3.4: 9 Schritte ohne Auswahl (v3.1: 8, v3: 15)** – die Szene begründet weiterhin, warum Stefanie selbst kämpfen muss. Danach folgt **keine Teamwahl**, sondern direkt der Endkampf-Auftakt (§6.1). **v3.4:** Die Schritte 3, 5 und 6 sind Varianten je Bim-Ergebnis (`game.bim`, Auswahl über `pickVar`, §7.8a).
1. CHRISTINA: `Psst: Er hat ein Flipchart. Und Muskelkater. Er sumst seit Tagen.` (`slit`: die Tür geht einen Spalt auf, Auge und Hand) – v3.4, Muskelkater Stelle 1 (v3.3: `Psst: Er hat ein Flipchart. Und er war trainieren. Viel Glück.`)
2. ADRIAN: `Stefanie! Schön, dass du da bist. Du bist zwölf Minuten zu spät.` (`openDoor`: Tür schwingt auf, Wechsel ins Wohnzimmer, Adrian steht da – der Türrahmen wirkt neben ihm schmal; `pose:adrian:flex` für die Dauer der Seite, Emote Glühbirne; Uhr blinkt; `mood:stefanie:hit`)
3. ALMA (`pose:adrian:idle`, `mood:stefanie:idle`), je nach Ergebnis der Bim:
   - gelöst: `Drei Leute besiegt, ein Rätsel gelöst. Gibt’s jetzt endlich Essen?`
   - mit Hilfe: `Drei Leute besiegt, ein Rätsel fast gelöst. Gibt’s jetzt Essen?`
   - Toni: `Vier Leute besiegt. Einen davon nur mit Luft. Gibt’s jetzt Essen?`
   - `def` (nur wenn die Bim-Szene nicht gelaufen ist, im normalen Ablauf nie): `Drei Leute besiegt. Gibt’s jetzt endlich Essen?`
4. ADRIAN: `Interessant. Darüber sollten wir zuerst diskutieren.` (`mood:alma:hit`)
5. STEFANIE: `Alma! Toni! Macht ihn fertig!` · auf dem Toni-Weg: `Toni! Wie in der Straßenbahn! Hau ihn weg!` (`mood:stefanie:joy`, `mood:alma:idle`, Stefanie zeigt auf Adrian)
6. ALMA: `Nein. Der hat ein Flipchart. Das ist ein Erwachsenen-Problem.` · auf dem Toni-Weg: `Nein. Toni ist leer. Und der hat ein Flipchart. Erwachsenen-Problem.` (Emote Schweißtropfen über Stefanie, `mood:stefanie:hit`)
7. ADRIAN: `Recht hat sie. Das klären wir unter Erwachsenen, Stefanie.` (davor hüpfen Alma und Toni auf die Couch und bleiben dort sitzen: `move:alma:couch`, `move:toni:couch`, `enter:waffel`; `pose-flex` für die Dauer der Seite, Emote `!` über Stefanie)
8. E: `LETZTE AUFGABE: Stefanie gegen Adrian. Der Erzähler ist befangen.` (`pose:adrian:idle`, `enter:christina`: Hand mit Kanne an der Küchentür, `mood:stefanie:idle`)
9. CHRISTINA (**v3.4**): `Es ist ein Wichteln, Adrian. Kein Endkampf. Ich mach derweil Kaffee.` (Emote Schweißtropfen über Adrian) – holt die große Ansage auf den Boden.

Gestrichen in v3.1: E `11:12 Uhr. Endlich! …`, STEFANIE `Drei Kämpfe vor dem Mittagessen. …`, E `Die Tür geht einen Spalt auf. …`, E `Glatze. Bart. Bizeps. …` (doppelt mit Kapitelkarte `DIE ANMERKUNG` und dem Starttext des Endkampfs; Adrians Auftritt trägt jetzt seine eigene Zeile), E `Toni klettert auf die Couch …` (Bewegung bleibt als Regie), CHRISTINA `Ich mach inzwischen Kaffee. …` (zweite Rückhol-Seite), der Speichern-Gag (E `Hinter dieser Tür wartet etwas Großes. Speichern?` samt JA/NEIN-Folgeseiten; keine spätere Auszahlung).

Couch-Positionen (`SCENES.wohnung.after`): Alma und Toni sitzen ab Schritt 8 auf der Couch (ca. `x: 30, y: 16` und `x: 40, y: 16`, Höhe 30/26), Blick zu Adrian. Sie bleiben dort bis zum Ende der Niederlage-Szene.

### 7.10 Endkampf – STEFANIE gegen ADRIAN (geskriptete Niederlage)
Auftakt nach §6.1 (Endkampf-Variante), **v3.1: drei Seiten**:
- Start – E: `ENDGEGNER ADRIAN möchte „nur kurz was anmerken“!`
- Auftritt – ADRIAN: `Drei Punkte, je drei Unterpunkte. Und sei sanft: Ich hab Muskelkater.` (v3.4, Muskelkater Stelle 2; v3.3: `Keine Sorge, ich hab nur drei Punkte. Mit je drei Unterpunkten.`)
- STEFANIE: `Na gut. Dann eben ich. Wie schwer kann das sein?`

Almas Couch-Zeile (`TEXT.fans`) entfällt in v3.1; die Reaktionen `TEAM.alma.go.adrian` und `TEAM.toni.go.adrian` gibt es seit v3 nicht mehr.

Ablauf pro Runde, jeweils nach der automatischen Zeile (a) `Stefanie setzt {ATTACKE} ein!`. **SA** = Schwaches Argument, **VA** = Verzweifelter Angriff. Egal was gedrückt wird: Ausgang und Seitenzahl sind gleich.

**Runde 1** (Prompt `Was soll Stefanie tun?` · Unterzeilen `schwach` / `verzweifelt`)
- SA – E: `„Ich bin nicht zu spät, eure Uhr geht vor!“ Adrian zeigt aufs Handy.` (Schadenszahl `0`, `block`)
- VA – E: `Stefanie wirft ein Couchkissen. Es prallt an Adrians Bizeps ab.` (Schadenszahl `0`, `block`)
- (a) `ENDGEGNER ADRIAN setzt Dumme Fragen ein!`
- E: `„Warum fährst du nicht einfach früher los?“ Das saß.` (HP 40/60)

**Runde 2** (Prompt `Was soll Stefanie tun?` · Unterzeilen `immer noch schwach` / `verzweifelter`)
- SA – E: `„Ich hatte heute schon DREI Kämpfe!“ – „Und wer hat gekämpft?“ Stille.`
- VA – E: `Stefanie kitzelt Adrian. Kitzlig? Hat er wegtrainiert.`
- (a) `ENDGEGNER ADRIAN setzt Unschlagbare Argumente ein!` (`pose-flex`)
- E: `Er spannt an. Links: Logik. Rechts: Fakten. In der Mitte: ein Geni–` (HP 20/60, Status `GENERVT`; v3.4 – er setzt zu „ein Genie“ an und wird unterbrochen; Abbruch wie überall mit Halbgeviertstrich ohne Leerzeichen)
- CHRISTINA: `Halts zamm, Adrian. Zwölf Minuten zu spät. Nicht zwölf Jahre.` (**v3.4**, Skriptfeld `after`, Etikett `CHRISTINA`; erste der drei „Halts zamm, Adrian“-Stellen)

**Runde 3** (Prompt `Was soll Stefanie tun? (Es ist egal.)` · Unterzeilen `hauchdünn` / `sehr verzweifelt`)
- E: `Adrian zögert. Stille. Hat Mama etwa einen Punkt?!` (Adrian ohne Lächeln, 0,6 s Pause, HP-Balken zuckt; `fans: gasp`)
- SA – E: `Nein. Nur sein Muskelkater. „Au.“ Dann holt er Luft – für ein Diagramm.` (Schadenszahl `0`, `block`)
- VA – E: `Nein. Nur sein Muskelkater. „Au.“ Ihr Schubser: null Millimeter.` (Schadenszahl `0`, `block`) – v3.4, Muskelkater Stelle 3: Die scheinbare Wirkung war nur der Muskelkater.
- (a) `ENDGEGNER ADRIAN setzt Dumme Fragen ein!`
- E: `„Und wie fühlst du dich dabei?“ Er wartet die Antwort nicht ab.` (HP 6/60, Status `SPRACHLOS`; spätestens hier die `Piep`-Seite, falls noch nicht gezeigt)

**Runde 4** (Prompt `Was soll Stefanie tun? (Wirklich egal.)` · Unterzeilen `egal` / `auch egal`)
- E: `Stefanie zückt den GLÜCKSJETON! Adrian: „Heb den auf. Für später.“` (Jeton blitzt in der Szene auf)
- SA – E: `„Christof hat Kater, du hast Muskelkater. Männer!“ 1 HP weg. Das saß.` (Schadenszahl `-1`, Zahl zählt auf 998)
- VA – E: `Stefanie piekst in seinen Oberarm. „AU! Muskelkater!“ 1 HP weg.` (Schadenszahl `-1`, Zahl zählt auf 998) – v3.4, Muskelkater Stelle 4: die einzige Waffe, die trifft. Stefanies Zitat ist Hochdeutsch (v3.3: `„Du bist … ur gemein!“ …`, entfernt).
- (a) `ENDGEGNER ADRIAN setzt Unschlagbare Argumente ein!` (`pose-flex`, Flipchart klappt auf `QED`, großes `§`, `quake`)
- E: `„Und außerdem hab ich recht.“ Bizeps links. Bizeps rechts. QED.` → K.O. (§6.8)

Gestrichen in v3.1: die Küchen-Zeile in Runde 2 (`post` entfällt). v3.4 bringt Christina in Runde 2 über `after` zurück – nach Adrians Angriffsseite, nicht davor. Der Satz „A-D-R-I-A-N ist nicht in Ordnung“ fällt nicht im Kampf, sondern genau einmal in der Niederlage-Szene.

Daten dazu (`ENEMIES.adrian`):
```js
attacks: [{ name: 'Dumme Fragen' }, { name: 'Unschlagbare Argumente' }],
bounceDmg: [0, 0, 0, 1],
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
]
```
`FLUCHT` bleibt wie in §6.4.

**Niederlage, noch im Kampfbild** (`SCENES.defeatBattle`, **v3.1: eine Seite**, v3: vier):
1. E: `Stefanie will nur noch fünf Minuten. Die Couch applaudiert. Für Adrian.` (`fans: cheer`; EP-Balken zuckt und bleibt leer; danach Blende zurück ins Wohnzimmer, Farbe kehrt zurück)

Gestrichen in v3.1: `Stefanie hat zum ersten Mal verloren. Gegen Argumente. Ausgerechnet.`; alle übrigen Seiten sind zu einer zusammengelegt; `Stefanie erhält 0 EP. Und ein Handout.` entfällt (der leere EP-Balken zuckt weiterhin).

**Niederlage-Szene im Wohnzimmer** (`SCENES.defeat`, Uhr startet auf `11:12`, Seite 1 stellt auf `11:31`; **v3.4: 7 Seiten** (v3.1: 4, v3: 5)):
1. STEFANIE: `Das ist unfair! Gegen den kann man nicht gewinnen!` (`clock:11:31`, Uhr blinkt; `mood:stefanie:hit`)
2. ADRIAN: `Stimmt. Kann keiner. Darum gibt’s fürs Probieren einen Trostpreis.` (direkt nach Stefanies Satz, damit sich „Stimmt.“ darauf bezieht; `mood:stefanie:idle`, `flexonce:adrian`; Wortlaut seit v3.2)
3. CHRISTINA: `Willkommen im Klub. Ich verlier seit Jahren. Du erst 19 Minuten.`
4.–6. **v3.4 – Auszahlung der Bim**, drei Seiten je Ergebnis (`pickVar`; Schritte ohne passende Variante entfallen samt Effekten):

   | Ergebnis | Sprecher | Text | Effekt |
   |---|---|---|---|
   | gelöst / mit Hilfe | STEFANIE | `Eins weiß ich aus der Straßenbahn: A-D-R-I-A-N ist nicht in Ordnung.` | `mood:stefanie:joy`, `emote:adrian:!` |
   | gelöst / mit Hilfe | ADRIAN | `Einspruch! Dazu hab ich drei Punkte. Mit je drei Unterpunkten. Erst–` | `pose:adrian:flex` |
   | gelöst | CHRISTINA | `Halts zamm, Adrian. Sie hat recht. Ich hab’s nachbuchstabiert.` | `pose:adrian:idle`, `emote:adrian:sweat` |
   | mit Hilfe | CHRISTINA | `Halts zamm, Adrian. Sie hat recht. Auch wenn wer vorgesagt hat.` | wie oben |
   | Toni | CHRISTINA | `Gewonnen hat nur Toni. Alma sagt, er hat in der Bim wen weggefurzt.` | `hop:toni` |
   | Toni | ADRIAN | `Nur fürs Protokoll: Ein Furz ist kein Argument. Ich hätte ihn mit–` | `pose:adrian:flex` |
   | Toni | CHRISTINA | `Halts zamm, Adrian. Der Toni hat heute mehr geleistet als du.` | `pose:adrian:idle`, `emote:adrian:sweat` |

   „A-D-R-I-A-N ist nicht in Ordnung“ ist nachprüfbar wahr (R steht vor I) und fällt genau hier, nie im Kampf. Stefanie verliert den Kampf, gewinnt aber mit der Regel aus der Bim das letzte Wort – bestätigt von Christina. Das ist die zweite der drei „Halts zamm, Adrian“-Stellen.
7. E: `Christina hält die Kanne hoch. Kaffee?` → Buttons `[JA] [DOPPELT]` (Schein-Entscheidung, je eine Seite, zugleich die letzte der Szene)
   - JA: CHRISTINA: `Bis zum Rand, ich kenn das. Adrian: Gib ihr endlich das Sackerl.`
   - DOPPELT: CHRISTINA: `Doppelt, ich versteh alles. Adrian: Gib ihr endlich das Sackerl.` (v3.4: `das Sackerl` statt `das Geschenk`)

Die eigene Seite CHRISTINA `Adrian. Gib ihr jetzt endlich das Geschenk.` entfällt (in den beiden Antworten aufgegangen).

Aufstellung (`SCENES.defeat.actors`, v3): Stefanie links, sitzt erschöpft am Teppich (`x: 4`, Klasse `sit`, Kapperl schief, Gesicht zu Beginn `ko`, ab Seite 1 `hit`). **Alma und Toni sind wach und unverletzt** und sitzen auf der Couch wie am Ende von Szene 4 (Toni mit Reiswaffel). Adrian rechts in `arms-idle` (bei „Stimmt.“ kurz `pose-flex`), Christinas Hand mit Kanne an der Küchentür. Die Klassen `lie face-ko` und `snooze` für die Kinder sowie die Platzhalter `P`/`Q` entfallen hier.

### Kapitelkarte 5
`FINALE · 11:31 UHR` / `TROSTPREIS` / `Ort: unklar. Lage: golden.` (Stefanies Kopf wandert zum Stern am Ende der Route)

### 7.11 Finale
Hintergrund: dunkel, goldener Strahlenkranz, Taube am Fensterbrett unten links. Beutel-Leiste sichtbar (drei Stücke, Platz 4 `?`; nach dem Bim-Rätsel trägt der Strafzettel auf Platz 2 weiter das goldene ✓), Uhr ausgeblendet. Adrian steht rechts, Stefanie links, beide auf dem Boden (§4.3); Sackerl und Geschenk haben einen Schatten.

**Übergabe (v3.4: hinstellen statt werfen).** Adrian (muskulös) spannt einmal an wie zum Wurf (`pose-flex`, 0,6 s), lässt die Arme sinken (Emote Schweißtropfen) und sagt eine automatische Zeile ohne Tipp (`SCENES.finale.give`, `say(…, { auto: true })`):
- (a) ADRIAN: `Fang! … Nein. Muskelkater. Ich stell’s lieber hin.` (Muskelkater Stelle 5)

Die Zeile bleibt 0,8 s stehen (reduzierte Bewegung: 1,4 s). Dann gleitet das goldene Apapika-Sackerl (§4.2) von Adrians Seite zur Mitte und wird abgesetzt: `.ball.setdown { animation: setdown 1.2s ease-out both; }` mit `@keyframes setdown { 0% { transform: translate(150%, -18%) scale(.9); } 55% { transform: translate(0, -18%); } 80% { transform: translate(0, 0) scale(1.06, .92); } 100% { transform: none; } }`, Wartezeit 1,2 s (reduzierte Bewegung: keine Animation, 0,3 s). `.ball.throw` und `@keyframes throw` gibt es nicht mehr; die Klassen `.ball`, `.ballwrap`, `.ball.wob`, `.ball.open` bleiben. Adrian und Stefanie blenden aus, Strahlen werden heller.
1. E: `Stefanie erhält: ein goldenes Apapika-Sackerl! Frag nicht.` (Kopie des Sackerls fliegt auf Platz 4 der Beutel-Leiste, `loot:sackerl`; die einzige Stelle im Spiel, die den Namen nennt – nichts wird erklärt)
2. E: `Diesmal schaut die Taube nicht weg: Im Sackerl raschelt was!` (Taube dreht den Kopf zum Sackerl, Emote `!`)

**v3.1: 2 statt 4 Seiten vor den Wacklern.** Gestrichen: E `Der offizielle Trostpreis für alle, …` (die Pointe `für alle` sagt jetzt Adrian in der Niederlage-Szene; „Trostpreis“ steht außerdem auf Kapitelkarte 5); Taube und Wackeln sind zusammengelegt.

**Drei Wackler (automatisch, ca. 3 s, Eingabe gesperrt):** Wackler links/rechts – 700 ms Stille – Wackler – Stille – Wackler. Bei jedem ein Staubwölkchen am Boden und ein Raschel-Text in der Textbox (`SCENES.finale.rustle`, v3.4): `Raschel.` → `Raschel. Raschel.` → `Raschel. Raschel. RASCHEL.` (v3.3: `.` → `. .` → `. . .`). Beim dritten: drei Lichtstrahlen aus der Öffnung des Sackerls (`.cracks`, Pfad `M50 22 L50 4 M38 26 L28 10 M62 26 L72 10`, Farbe `#fff6a8`, Strichstärke 3, runde Enden; v3.3: drei weiße Zickzack-Risse), die Strahlen des Hintergrunds drehen schneller (14 s → 3 s pro Umdrehung), die Bühne dunkelt bis auf einen Spot ab.

**Öffnen:** weißer Flash, Sternen-Burst (zwölf `✦` radial), das Oberteil des Sackerls (Zackenrand mit Kordelhenkel) klappt weg, der Körper sinkt, die **Geschenkbox** (rot, goldene Schleife) steigt in einer Lichtsäule auf und beginnt zu beben.

3. ADRIAN: `Spaß beiseite, Stefanie: Schön, dass es dich gibt. Genau so.` (Adrian klein rechts eingeblendet, Klasse `nofinger`, Arme locker in `arms-idle` – hier posiert er bewusst nicht; `mood:adrian:joy`)
4. ADRIAN: `Verschlafen, laut, mit Rotz und Windel im Gepäck. Wir tauschen nix um.` (Wortlaut seit v3.2)
5. ADRIAN (**v3.4, Nachtrag**): `Und weil ich es viel zu selten sage: Ich hab dich sehr gern, Stefanie.` (`mood:adrian:joy`, `mood:stefanie:joy`) – ehrlich und ohne Ironie: kein Witz in dieser Zeile, kein Abwürgen danach.
6. CHRISTINA (**v3.4**; v3.3: Erzähler mit `Das war kurz herzlich. Schnell aufmachen, bevor er’s zerredet!`): `Das meint er ernst. Schnell aufmachen, bevor er’s wieder zerredet!` (Box bebt stärker). Sie bestätigt die Herzlichkeit, statt sie wegzuwischen; hier fällt kein „Halts zamm, Adrian“.

Button: `GESCHENK ÖFFNEN`

Bei Tap: Die Schleife löst sich (zwei Band-Enden fallen), der Deckel fliegt weg, weißer Flash, Box skaliert auf 1,4 und verschwindet. Konfetti: ca. 80 bunte Partikel von oben plus zwei Stöße aus den unteren Ecken, 4 s, danach leichtes Rieseln für ca. 9 s; dann bleibt der Gutschein frei lesbar (zum Fotografieren).

**Gutscheinkarte** – entrollt sich von oben (0,7 s), 300 ms später knallt der Stempel `GÜLTIG` schräg (−12°) in die rechte obere Ecke (kurzer Bühnen-Ruck). Dann blenden die Spalten nacheinander ein, Casino zuerst, dann das `+`, dann Sporttag. Die Buttons `ABSPANN` und `NOCHMAL VERSCHLAFEN` (`.v-btns`) sind bis dahin unsichtbar und nicht antippbar (`opacity:0; pointer-events:none`); erst wenn sie reagieren, blendet `.v-btns.on` sie ein (0,25 s).

Cremefarben, goldener Doppelrahmen, gezackte Ticket-Kanten links und rechts, füllt die Spielfläche, alles ohne Scrollen lesbar:
- Kopf: `GUTSCHEIN für STEFANIE`
- Kopfzeile links, klein: die vier Beutestücke als Icons (Schlüssel, Strafzettel, Jeton, goldenes Apapika-Sackerl)
- Unterzeile (v3): `Frohes Wichteln, Stefanie! Verloren – und trotzdem gewonnen.`
- Spalte 1, Titel: `CASINOABEND MIT ADRIAN`
  Text (unverändert): `Ein Abend im Casino, geteiltes Budget. Glücksjeton mitbringen! Verluste und Strafzettel werden wegdiskutiert.`
  Icons: Würfel (kippt alle 3 s), Jeton (dreht sich); darunter Köpfe-Reihe (v3): Stefanie, Adrian
- Zwischen den Spalten (v3): ein goldenes `+` (`<div class="v-plus">+</div>`, `.v-plus { align-self:center; font-size:22px; color:#b8922e; padding:0 4px; }`)
- Spalte 2, Titel: `SPORTTAG MIT ADRIAN`
  Text (seit v3.2 `beim Ebi`): `Erst schwitzen bei Supercycle, dann All-You-Can-Eat beim Ebi – mit der ganzen Familie. Ja, Alma: endlich Essen.`
  `All-You-Can-Eat` wird nie am Bindestrich umbrochen: `renderVoucher` setzt Wörter mit mehreren Bindestrichen in `<span class="nw">` (`white-space: nowrap`).
  Icons: Rad (dreht sich), Sushi (hüpft); darunter Köpfe-Reihe: Stefanie, Christof, Alma, Toni, Christina (nur Hand mit Kaffeetasse), Adrian
- Fußzeile klein (v3): `Beides gilt. Einlösbar bei Adrian. Pünktlichkeit erwünscht, nicht erwartet. Keine Barablöse, keine Diskussion.`
- Mini-Zeile ganz unten, kursiv (**v3.4, Nachtrag**): `Weil ich dich sehr gern hab: dein Wichtel, Schwager und Erzähler Adrian.` (v3.3: `Von Herzen: dein Wichtel, Schwager und Erzähler Adrian.`). Die herzliche Zeile steht für sich und bleibt einzeilig (475 px bei 11 px Schrift).
- Randnotiz (**v3.4**, `VOUCHER.note`, Element `<i class="v-note">` innerhalb von `.v-mini`): `Muskelkater inklusive. – C.` – Christinas Handschrift und Muskelkater Stelle 6, zugleich der Vorgriff auf Supercycle. 10 px kursiv, Farbe `#7a5aa6` (Christinas Etikettfarbe), um −5° gedreht, 96 px breit und damit zweizeilig (`Muskelkater` / `inklusive. – C.`, der Gedankenstrich hängt über geschützte Leerzeichen am Kürzel). Sie ist am Gutschein verankert und steht frei rechts neben den beiden Buttons: `.v-note { position: absolute; right: 27px; bottom: 21px; width: 96px; font-size: 10px; line-height: 1.25; transform: rotate(-5deg); }`, `#stage.short`: `right: 25px; bottom: 19px`, `#stage.tiny`: `right: 23px; bottom: 15px`. Dadurch kostet sie keine Zeile: Spalten, Bilder und Fußzeilen behalten ihre Maße.
- Zwei Buttons nebeneinander am unteren Kartenrand: **`ABSPANN` (gelb, Hauptbutton, `class="btn"`)** · `NOCHMAL VERSCHLAFEN` (blass, `class="btn alt"`). Tastatur `1` = ABSPANN.

**Gestaltung v3 (Ticket-Look statt Textformular):**
- Spalten: `.v-col { border: 3px solid #2b2b3a; background: #fff; box-shadow: 4px 4px 0 #c9a227; justify-content: space-evenly; }` (kein gestrichelter Kasten mehr). Titel als farbiger Kopfbalken: `.v-col h3 { background: #d63a3a; color: #fff; padding: 3px 8px; }`, zweite Spalte `#3f88c5`.
- Icons: `.v-icons svg { width: clamp(44px, 17vh, 72px); height: clamp(44px, 17vh, 72px); }`; im Media-Query für niedrige Höhen 44 px statt 22 px.
- Köpfe: `.v-heads { gap: 6px; }` `.v-heads svg { width: clamp(28px, 9vh, 40px); height: clamp(28px, 9vh, 40px); }`.
- Kleingedrucktes: `.v-foot { font-size: 12px; }` `.v-mini { font-size: 11px; }`.
- Stempel innerhalb des Rahmens: `.v-stamp { right: 23px; top: 20px; font-size: 13px; padding: 1px 6px; }` – auch die um −12° gedrehte Box liegt vollständig innerhalb des goldenen Innenrahmens; er darf weder den Rahmen überragen noch Text verdecken.
- Buttons sitzen mit mindestens 6 px Abstand über der unteren Rahmenlinie.

Fallback bei Platznot (Reihenfolge): (1) Icon-Animationen aus, (2) Icons auf 44 px, (3) Köpfe-Reihen unter 340 px Höhe aus. **Alle Texte bleiben immer vollständig lesbar**, Buttons ≥ 48 px. Abnahme bei 667×375, 844×390 und 932×430.

**v3.4 – gemessen mit Mini-Zeile und Randnotiz** (`getBoundingClientRect`, kein Überlauf, kein abgeschnittenes Bild, `fitVoucher()` blendet nichts aus, Stempel im Rahmen):

| Fenster | Bühne | Spalte | Bilder (Platz / Inhalt) | Textzeilen je Spalte | Mini-Zeile | Abstand Randnotiz – Button | Buttons |
|---|---|---|---|---|---|---|---|
| 667 × 350 | 651 × 334 (`short tiny`) | 276,9 × 159,4 | 34 / 34 px (Köpfe-Reihe laut Fallback 3 aus) | 4 / 4 | 12 px, einzeilig | 23,1 px | 48 px |
| 667 × 375 | 651 × 359 (`short`) | 274,9 × 174,7 | 71 / 71 px | 4 / 4 | 12 px, einzeilig | 21,1 px | 48 px |
| 844 × 390 | 828 × 374 (`short wide vwide`) | 363,4 × 187,6 | 71 / 71 px | 3 / 3 | 12 px, einzeilig | 109,6 px | 48 px |
| 932 × 430 | 900 × 414 (`wide vwide`) | 397,4 × 232,1 | 97,6 / 98 px | 3 / 3 | 12 px, einzeilig | 143,6 px | 48 px |

`NOCHMAL VERSCHLAFEN` setzt alles zurück auf den Startbildschirm: `wins`, `lv`, `hpLeft`, Beutel-Leiste, Uhr (auch Wanduhr), Status-Etiketten, Partikel-Reste, Piep-Merker, BEUTEL-Zähler.

### 7.12 Abspann (optional, 24 s)
Start per Button `ABSPANN` (v3: Hauptbutton). Jeder Tap bricht ab. Am Ende oder bei Abbruch zurück zur Gutscheinkarte (sie bleibt das letzte, dauerhaft stehende Bild – zum Herzeigen).

Bühne mit Verlauf `linear-gradient(#1b1b2f, #2d2a55)` (v2: Schwarz). Unten marschiert ein Fries von rechts nach links: Stefanie, Alma, Toni, Christof (liegend, im Bett auf Rollen), Schaffner, Sandler, Taube, Adrian mit Flipchart (muskulös; er wechselt beim Marschieren alle 2 s in `pose-flex`). Darüber steigen zentrierte Zeilen auf (per `transform`, kein Scroll-Container); die Rolle hält nach 19,2 s (v3.3: ca. 16 s) so an, dass die sechs Schlusszeilen ab `Ohne Witz: …` bis `ENDE` bis zum Schluss stehen bleiben. **v3 – Gruppenbild:** Sobald die Rolle hält, blendet darunter eine stehende Reihe ein (0,5 s): Stefanie, Alma, Toni, Adrian (in `pose-flex`, `nofinger`), das goldene Apapika-Sackerl und die Taube, mittig, Gesichter `joy`. Das letzte Bild ist nie eine leere Fläche.

**v3.4 – Dauer und Zeilen.** Sechs Zeilen mehr als in v3.3: die Zeile `Wortkontrolle – …` (Variante je Bim-Ergebnis, `pickVar`), eine Leerzeile und die herzliche Zeile vor `Frohes Wichteln, Stefanie!` (Nachtrag), danach eine Leerzeile und die Schlusspointe – der Erzähler will noch etwas anmerken, Christina hat das letzte Wort des Spiels (dritte „Halts zamm, Adrian“-Stelle). Gleiches Lesetempo: 27 Zeilen, Rollweg 813 px in 19,2 s (42,3 px/s; v3.3: 21 Zeilen, 670 px in 16 s = 41,9 px/s). `CREDITS_MS = 24000` in `game.js` (`waitSkippable(CREDITS_MS)`), `style.css`: `crroll 24s`, `crfries 19.2s`, `crgroup … 19.2s`. Neuer Zeilentyp: erstes Zeichen `~` = herzliche Zeile (`<p class="hz">`, Farbe `#ffd9e2`). Standbild bei 667 × 375 (Bühne 359 px hoch): `Ohne Witz: …` 53–76 px, `Frohes Wichteln, Stefanie!` 76–107, Schlusspointe 131–178, `ENDE` 178–209, Gruppenbild ab 258 px. Sehr niedrige Bühne: `#stage.tiny .cr-roll` hält 16 px tiefer (`@keyframes crrolltiny`, `-100% - 134px`), damit die herzliche Zeile im Bild bleibt (bei 667 × 350: 44–67 px).

```
BESETZUNG
Schwaches Argument, starker Auftritt – STEFANIE
Rotzglocke & Verhandlungen – ALMA
Furzkanone & Charme – TONI
Kater – CHRISTOF (schläft noch, kommt aber zum Essen)
Fahrscheine! – DER SCHAFFNER
Stil – DER SANDLER
Wortkontrolle – BENNO (tadellos in Ordnung)        ← gelöst / mit Hilfe; auf dem Toni-Weg: Wortkontrolle – ein Herr (weggeweht, wohlauf)
Kaffee & Vernunft – CHRISTINA
Dumme Fragen & unschlagbare Argumente – ADRIAN
Erzähler – auch ADRIAN
Taube – eine Taube
Autoschlüssel – immer noch warm

Catering – Ebi
Bei den Dreharbeiten wurde kein Schaffner verletzt.
Nur sein Stolz.

Danke fürs Spielen. Und fürs Verschlafen.


Ohne Witz: Ich hab dich sehr gern, Stefanie. – ADRIAN
Frohes Wichteln, Stefanie!

Der Erzähler möchte abschließend noch anmer–
„Halts zamm, Adrian.“ – CHRISTINA
ENDE
```

---

## 8. Zeitbudget

**Stand v3.4.** Ziel: Toni-Weg gesamt höchstens ca. 560 s (bezogen auf die 489 s aus v3.3), Rätsel-Weg ca. 11–13 min. Nachmessung mit dem Verfahren unten auf virtueller Uhr (nach jeder fertig getippten Seite 0,5 s + 45 ms je Zeichen, Knöpfe nach 0,4 s; Messpfad: Alma, starke Attacke, erster Knopf, drei Fluchtversuche, in der Bim `Toni, bereit?`), 667 × 375:
- **v3.4: 512,6 s** bis zum Gutschein, 100 Tipp-Seiten mit 5 642 Zeichen, längste Seite 72 Zeichen auf diesem Pfad (73 im ganzen Spiel).
- **v3.3 im selben Messaufbau: 443,0 s**, 87 Tipp-Seiten mit 4 673 Zeichen. Zuwachs also **+69,6 s** (+13 Seiten, +969 Zeichen); auf die in v3.3 notierten 489 s bezogen ergibt das ca. 559 s – im Ziel.
- Davon Bim-Szene auf dem Toni-Weg ca. 30 s (erste Seite fertig getippt bei 263,3 s, letzte gelesen bei 292,1 s; Ziel ≤ 35 s, Rechnung 33,0 s); der Rest verteilt sich auf sechs neue Seiten (Christina in der Wohnung, Runde 2, drei Seiten in der Niederlage, die herzliche Zeile im Finale), längere Zeilen und die Übergabe.
- Der Abspann (optional, nicht Teil der Messung) dauert 24 s statt 20 s.
- Jede Tipp-Seite ≤ 73 Zeichen (statt 75).

**Stand v3.1 (Schnitt).** v3 wurde gemessen: 721 s bei gemächlichem Lesen (Verfahren: nach fertig getippter Seite 0,5 s + 45 ms pro Zeichen warten). Ziel v3.1 nach demselben Verfahren: **höchstens ca. 480 s**; das sind ca. 6 Minuten bei normalem und ca. 4½ Minuten bei zügigem Lesen.
- **Referenzdurchgang** (immer Alma, starke Attacke, erster Button): 83 Tipp-Seiten mit zusammen 4 351 Zeichen plus 27 automatische Zeilen; Textzeit ca. 331 s, Rest ca. 127–140 s. Andere Pfade: 84–91 Tipp-Seiten. Nachmessung (Messpfad mit drei Fluchtversuchen): 489 s, 86 Seiten, 20 Entscheidungen. Bilanz pro Abschnitt: „Neu in v3.1“.
- Tippeffekt 18 ms/Zeichen auf Tipp-Seiten, 9 ms/Zeichen auf automatischen Zeilen (plus 200 ms Stand, dann läuft die Animation, die Zeile bleibt lesbar).
- Automatische Sequenzen: Kapitelkarten 5 × **1,8 s** (überspringbar), Kampf-Auftakt 3 × ca. 2,5 s, Endkampf-Auftakt ca. 3,5 s (mit VS-Banner), Sieg-Sequenz 3 × ca. 2,5 s, HP-Zählen 0,6 s pro Treffer, `finisher` 0,5 s, Finale ca. 12 s. Das Heil-Ritual läuft parallel zur Teamwahl.
- Attacken-Effekte laufen parallel zum Angriffs-Ruck und verlängern keinen Zug.
- Jede Tipp-Seite ≤ 75 Zeichen (längste nach dem Schnitt: 73). **v3.4:** Grenze 73.
- **Abnahme:** Nachmessung mit demselben Verfahren im Referenzdurchgang; zusätzlich ein Durchgang mit Stoppuhr bei normalem Lesen.
- **Reserve und Rückholen:** Reihenfolgen in „Neu in v3.1“. Die Kürzungsreihenfolge aus v3 ist damit verbraucht: Prolog, Küchen-Zeile, `Toni lacht. Laut. …`, `noTwice`-Seite, `Toni klettert auf die Couch …` und die Kapitelkarten-Standzeit sind umgesetzt; der Speichern-Gag ist nach der Nachmessung ebenfalls gestrichen. Die vier Runden des Endkampfs, `unter Erwachsenen`, die herzliche Sekunde und die Gag-Auszahlungen werden nicht gekürzt. Wirkungs-Meldungen und Talente bleiben als Mechanik, kosten aber keine Zusatzseite mehr.

## 9. Umsetzungshinweise

- **Daten am Dateianfang:** `TEXT`, `TEAM` (neu: `go[enemyKey]`, `levelUp`, `stats`), `ENEMIES` (neu: `intro`, `status`, `ep`, `eff`, `bag`), `SCENES`, `CHAPTERS`, `VOUCHER`, `CREDITS`, `FLOW`. Engine darunter.
- **Story-Schritte** erhalten optionale Regie-Effekte: `clock:HH:MM`, `emote:figur:zeichen`, `mood:figur:zustand`, `loot:key|ticket|chip|sackerl` (v3.4; vorher `…|ball`), `tunnel`, `enter:figur`, `exit:figur`. Neuer Schritt-Typ Auswahl: `['?', Frage, [Antworten], [Folgeseiten]]` (für die vier Schein-Entscheidungen in Szene 1, 2, 3 und der Niederlage-Szene; sie verzweigen nur für eine Seite und halten das Tempo: nie mehr als ca. 17 reine Weiter-Seiten am Stück).
- **Sprecher-Labels** `ALMA`, `CHRISTINA` neu; `talk` sucht die Figur über die ID in Kleinbuchstaben.
- **Engine-Sequenzen** `battleIntro(st)`, `victory(st)`, `defeat(st)` liegen außerhalb von `battleTurn`. Clamp, `bounceDmg` und `script` werden nicht angefasst; `playerDamage` ändert sich in v3 nur wie in §6.2 beschrieben.
- **Adrian-Skript:** pro Runde `atk`, `f`, `text`, `sub` (zwei Unterzeilen), optional `pre` (Zusatzseiten vor dem Abpralltext), `post` (Zusatzseiten danach), `preAnim`, `prompt`, `status`. Der Abpralltext kommt immer aus `bounceBy[Runde][Attacke]`.
- **Sandler-Sieg:** `bow` darf ihn nicht mehr ausblenden; Abgang erst nach der Jeton-Seite.
- **Pausierbarkeit:** neue Zeitabläufe nur über das vorhandene pausierbare `sleep()`.
- **Eingabesperre:** automatische Sequenzen setzen weder `pending` noch `activeButtons`.
- **Performance:** höchstens acht Partikel gleichzeitig (Konfetti ausgenommen), `will-change` sparsam, keine neuen Animationen auf `left`/`background-position`.
- **Schreibweisen exakt:** `Ebi`, `Supercycle`, `Rotzglocke`, `Schmollmund`, `Furzkanone`, `Lachanfall`, `Ultraschnarcher`, `Todesfurz`, `Unnötiges Anschreien`, `Strafzettel des Todes`, `Achselschweiß des Jahrhunderts`, `Biorülpser`, `Dumme Fragen`, `Unschlagbare Argumente`, `Schwaches Argument`, `Verzweifelter Angriff`. Die Zeichenketten `Konstruktive Kritik` und `Unschlagbares Argument` kommen in `game.js`, `style.css` und `index.html` nicht mehr vor.
- **v3 – Datenstruktur:** `TEAM[k].talent` (`'trotz'`/`'polster'`), `TEAM[k].talentLine`, `TEAM[k].levelUp` als Liste (3 Einträge), `ENEMIES[k].mult`, `ENEMIES[k].hit[Attacke]` als Liste `[A, B]`, `ENEMIES[k].bag` als Liste (2–3 Einträge), `ENEMIES.adrian.bounceBy` (Liste mit 4 Runden-Objekten), `ENEMIES.adrian.script[r].sub`, `TEXT.heroGo`, `TEXT.fans`, `TEXT.miss2`, `TEXT.noTwice`, `TEXT.trotzig`, `TEXT.polster`, `TEXT.sub*`. `TEXT.ep` entfällt.
- **v3 – Zustand:** `game.lv = { alma: 0, toni: 0 }`, `game.hpLeft = { alma: 40, toni: 36 }`; im Kampf `st.perplexLast`, `st.used = {}` (Einsätze pro Attacke, für Variante A/B), `st.padded`, `st.trotzShown`, `st.clampShown`, `st.noTwiceShown`. `st.bounceUsed` entfällt. `resetGame()` setzt alles zurück.
- **v3 – `battleTurn` bleibt DOM-frei**; Talente, Faktor, PERPLEX-Regel und `finisher` liegen dort und sind per node prüfbar. Die Schadenslogik darf in v3 genau an den in §6.2 genannten Stellen geändert werden; Clamp und Adrian-Skript (`script`, `bounceDmg`) bleiben unberührt.
- **v3 – Sieg-Szenen bekommen Variablen:** `story(ENEMIES[k].win, pKey)` füllt `{P}` bereits; in den Sieg-Texten steht `{P}` für den Kurznamen (`Alma`/`Toni`).
- **v3 – Kampfhintergrund:** tatsächliche Klassennamen in `BG` verwenden (`.mattress`, `.headboard`, `.schild`, `.led`, `.wanduhr .hh/.mm`).
- **v3 – Stefanie als Kämpferin:** neue Konstante neben `TEAM`:
  ```js
  const HERO = {
    key: 'stefanie', name: 'STEFANIE', short: 'Stefanie', lv: 12, hp: 60, status: 'MÜDE',
    attacks: ['Schwaches Argument', 'Verzweifelter Angriff'], back: 'stefanieBack'
  };
  ```
  `newBattle(enemyKey, teamKey)` nimmt `TEAM[teamKey] || HERO`; `st.pStatus` startet im Endkampf mit `HERO.status`. `HERO` wird exportiert (`module.exports`). `renderBattle` nimmt für die Spielerseite `SPR[st.p.back]`, falls gesetzt, sonst wie bisher den Rücken-Sprite des Kindes. `subLine(st, idx)` liefert im Endkampf `st.e.script[st.round].sub[idx]`. Im geskripteten Zweig von `battleTurn` entfällt das Löschen des Status zu Rundenbeginn: Ein Etikett bleibt stehen, bis `script[r].status` ein neues setzt (`MÜDE` → `GENERVT` → `SPRACHLOS`).
- **v3 – `FLOW`:** `'card:4', 'wohnung', 'battle:adrian', 'defeat'` – ohne `'pick'`. `main()`: bei `battle:adrian` ist der Kämpfer immer `'stefanie'`, unabhängig von `pKey`. `battleIntro` verzweigt für `st.e.scripted` in die Endkampf-Variante (§6.1): kein `b-stef`, kein `hopout`, kein `TEAM.go`.
- **v3 – `defeat(st)`:** `SCENES.defeatBattle` enthält keine Platzhalter mehr; `SCENES.defeat.actors` ohne `P`/`Q`.
- **v3 – Zuschauer:** `.b-fans` wird nur in `renderBattle` für den Endkampf angelegt und in `resetGame`/beim Verlassen des Kampfbilds entfernt. Ereignis `{anim:'fans', val:'duck'|'gasp'|'cheer'}`.
- **v3 – Adrian-Posen:** Klasse `pose-flex` am Sprite-Container (Story-Akteur, `.e-spr`, VS-Hälfte, Fries). Neue Story-Regie `pose:adrian:flex` / `pose:adrian:idle` und `move:figur:couch`.
- **v3 – Wanduhr:** Die alte Sprung-Animation (`.wanduhr.jump`, FX `wallclock`) entfällt zugunsten von `--hh`/`--mm`.
- **v3.1 – automatische Zeilen:** `say(speaker, text, opts)` kennt neben `opts.dots` neu `opts.auto`: 9 ms/Zeichen, kein Pfeil, kein `pending`, 200 ms nach dem letzten Zeichen `resolve`; der Text bleibt in der Textbox stehen. `battleTurn` setzt `auto: true` an die `say`-Ereignisse für `TEXT.playerAttack`, `TEXT.enemyAttack`, `TEXT.trotzig` und `TEXT.defeated` (beide Zweige, auch Endkampf); `play()`: `await say(null, ev.say, { auto: ev.auto })`. `battleIntro`: `TEXT.go` mit `{ auto: true }`; im Endkampf kein `say` für die Couch.
- **v3.1 – `battleTurn` (Kämpfe 1–3):** (1) wird Alma in diesem Zug trotzig, ersetzt `fillText(TEXT.trotzig, { A })` die Ansage `TEXT.playerAttack` (kein eigenes `say` davor); (2) bei `ko` werden weder Effekttext noch Wirkungs-Meldung noch das `sub`-Ereignis erzeugt; (3) hat die Kombination eine noch nicht gezeigte Wirkungs-Meldung, wird nur diese gesagt, nicht zusätzlich `hit[…]`; der Zähler `st.used` läuft in jedem Fall weiter; (4) `TEXT.noTwice`/`st.noTwiceShown` gelöscht; (5) beim Windelpolster-Treffer wird `TEXT.polster` gesagt, `ea.text` nicht. Schadenslogik, PERPLEX, Clamp und Adrian-Skript bleiben unberührt; `script[1].post` entfällt.
- **v3.1 – Daten:** `TEXT.fans`, `TEXT.noTwice`, `SCENES.prolog` gelöscht; `FLOW` ohne `'prolog'`; `{EP}` kommt in `levelUp` nicht mehr vor (`ENEMIES[k].ep` bleibt für den Balken); Schein-Entscheidungen dürfen einen leeren Zweig haben (`[]`, Szene 2). `chapterCard`: `waitSkippable(1800)`. `defeat(st)`: Applaus (`fans: cheer`) und EP-Zucken beide bei Seite 2 (`i === 1`).

- **v3.4 – Daten:** `TEXT.start.footerBim`; `ENEMIES.adrian.script[1].after` (`[{ label, say }]`, Zusatzseiten direkt nach der Angriffsseite, `label` = Sprecher-Etikett); `SCENES.finale.give` (`[Sprecher, Text]`, automatische Übergabe-Zeile) und `SCENES.finale.rustle` (drei Raschel-Texte); `VOUCHER.note`; `CREDITS`-Einträge dürfen Varianten sein und kennen den Zeilentyp `~`; `LOOT = ['key', 'ticket', 'chip', 'sackerl']`; `ART.sackerlTop`, `ART.sackerlBottom`, `SPR.sackerl` (die Namen `ballTop`, `ballBottom`, `SPR.ball`, `loot:ball` gibt es nicht mehr).
- **v3.4 – Varianten:** `pickVar(t, key)` (DOM-frei, exportiert) liefert zu `{ def, solved, helped, toni }` den Text für `game.bim`, sonst `def`; ohne Treffer entfällt der Schritt samt Effekten (`runSteps`) bzw. die Abspannzeile (`credits`, dort bleibt `''` eine Leerzeile). Genutzt in `SCENES.bim.out`, `SCENES.wohnung.steps` (3, 5, 6), `SCENES.defeat.steps` (4–6) und `CREDITS`.
- **v3.4 – Spielstand:** `game.bim` (`'solved' | 'helped' | 'toni'`), `game.bimPrev` (Ergebnis des vorigen Durchgangs, überlebt `resetGame()`; steuert die Fußzeile am Startbild und den ersten Prüfungssatz), `game.ticketOk` (goldenes ✓ auf Platz 2 der Beutel-Leiste über `renderBag()`).
- **v3.4 – Finale:** `finale()` nutzt `.ball.setdown` statt `.ball.throw`; die Übergabe-Zeile läuft über `say(…, { auto: true })`, die Raschel-Texte werden wie zuvor die Punkte direkt in die Textbox gesetzt (Eingabe gesperrt). `renderVoucher()` hängt `VOUCHER.note` als `<i class="v-note">` an die Mini-Zeile. `credits()` wartet `CREDITS_MS` (24 000 ms); die CSS-Dauern `crroll` (24 s) sowie `crfries` und `crgroup` (19,2 s = 80 %) gehören dazu.

## 10. Abnahme

- 667×375 und 844×390: kein Überlauf, kein Scrollbalken, alle Buttons ≥ 48px hoch. Kritische Stellen: Dreier-Buttonreihe, Infobox mit Status-Etikett und EP-Balken, Statuskasten, Gutscheinkarte mit zwei Buttons.
- Node-Test der reinen Logik: alle Button-Folgen, alle vier Kämpfe, beide Kinder. Kampf 1–3 enden immer mit `win` nach 2–5 Zügen (v3), eigene HP nie unter 1. Der Endkampf (Stefanie, beide Attacken, alle 16 Folgen) endet immer mit `lose` nach genau 4 Runden, Adrian-HP am Ende 998, Stefanies HP 40 → 20 → 6 → 0.
- Jeder Pfad (jede der drei Teamwahlen, jede Attacke, JA/NEIN, beliebig viele Gag-Button-Taps) endet beim Gutschein. Die Beutel-Leiste zeigt dort vier Stücke.
- Komplette Partie in 5–8 Minuten (mit Stoppuhr gemessen, §8); v3.1: Zielwert ca. 6 Minuten.
- **v3 – Node-Test:** alle Button-Folgen in Kampf 1–3 für beide Kinder: immer `win`, 2–5 Züge, HP nie unter 1; Schadenswerte laut Tabelle §6.2; PERPLEX nie in zwei Zügen hintereinander; Windelpolster genau einmal pro Kampf; TROTZ nur unter 50 % HP; Endkampf: Kämpferin ist `HERO` (Name `STEFANIE`, HP 60), `lose` nach 4 Runden mit 998 HP bei allen 16 Button-Folgen; in jeder Runde stammt der Abpralltext aus `bounceBy[Runde][gewählte Attacke]`; Adrians Attackenfolge ist `Dumme Fragen`, `Unschlagbare Argumente`, `Dumme Fragen`, `Unschlagbare Argumente`.
- **v3.1 – Schnitt:** Nachmessung im Referenzdurchgang (Alma, starke Attacke, erster Button) nach dem Verfahren aus §8: höchstens ca. 480 s bis zum Gutschein (gemessen 489 s auf dem Messpfad mit drei Fluchtversuchen, Schwelle 500 s); 83 Tipp-Seiten. Kein `… setzt … ein!`, `… wurde besiegt!` oder `Los, …!` verlangt einen Tap; jede dieser Zeilen ist bei 667×375 vollständig sichtbar, bis die nächste Seite kommt. Kein Prolog. Node-Test zusätzlich: K.-o.-Zug enthält kein nicht-automatisches `say`; ein Zug ohne K. o. enthält genau zwei nicht-automatische `say` (plus höchstens Clamp und Piep); im Endkampf Runde 1/2 je zwei, Runde 3/4 je drei. Schadenswerte, Zugzahlen und Ausgänge wie v3.
- **v3 – Texte:** Im sichtbaren Text kommen „Tante“, „Onkel“, „Weihnachten“, „Konstruktive Kritik“ und „Unschlagbares Argument“ nicht vor. Jede neue Textseite ≤ 75 Zeichen (mit eingesetztem längstem Namen); **v3.4:** ≤ 73.
- **v3 – Endkampf-Sichtprüfung:** Vor Adrian erscheint keine Teamwahl. Im Kampfbild steht Stefanie in Rückenansicht, die Infobox zeigt `STEFANIE`; Alma und Toni sind nur als Zuschauer an der Couch zu sehen und liegen in der Niederlage-Szene nicht k. o. am Boden. Adrian ist in Szene 4, im VS-Banner, im Kampf, im Finale und im Abspann sichtbar muskulös (Schultern deutlich breiter als bei allen anderen Figuren, Bizeps erkennbar) und zeigt die Bizeps-Pose mindestens beim Auftritt und bei `Unschlagbare Argumente`. Beide Attacken-Buttons einzeilig bei 667×375.
- **v3 – Sichtprüfung:** Gutschein bei 667×375, 844×390, 932×430 ohne Überlauf, Stempel im Rahmen, Gruß lesbar; Schadenszahl am Gegner vollständig im Bild; Teamwahl zeigt den aktuellen Ort; Stefanies Gesicht wechselt an den Stellen aus §7; Wanduhr = Uhr-Plakette; kein Sternenraster am Titel.
- `NOCHMAL VERSCHLAFEN` hinterlässt keinen Zustand außer dem Durchgespielt-Merker fürs Titelbild.
- Hochformat pausiert alles, auch laufende Partikel und Kapitelkarten.
- Keine Töne, keine Netzwerkzugriffe, keine externen Dateien.
- Sichtprüfung Eigenständigkeit: Logo nicht Gelb-auf-Blau; **v3.4:** das Sackerl trägt keinen Schriftzug und kein Logo (v3.3: Ball ohne gerades Band und runden Knopf).
- **v3.4 – Abnahme:**
  - `node --check game.js`; Node-Tests der reinen Logik: Kämpfe 1–3 für beide Kinder und alle Zugfolgen immer `win` in 2–3 Zügen, HP nie unter 1; Endkampf bei allen 16 Folgen `lose` nach genau 4 Runden, Adrian 998 HP, Stefanie 40 → 20 → 6 → 0; Tipp-Seiten je Runde 2 / 3 / 3 / 3 (Runde 2 genau eine mehr als v3.3, `after` direkt nach der Angriffsseite mit Etikett `Christina`); `inOrder` gegen alle Wortlisten, Meisterstück eindeutig `BEKLOPPT`.
  - Texte per Skript über alle Daten in `game.js`: jede Seite ≤ 73 Zeichen (mit eingesetztem längstem Namen); keine STEFANIE-Zeile und kein Stefanie-Zitat im Endkampf mit Dialekt (Prüfliste u. a. `ur`, `leiwand`, `oida`, `bissl`, `net`, `gscheit`, `Bim`, `nix`, `Sackerl`); nirgends „Steffi“; kein `Pokéball`, `loot:ball`, `SPR.ball`, `ballTop`, `ballBottom`; „Apapika“ nur als „goldenes Apapika-Sackerl“ und genau an einer sichtbaren Stelle; „Halts zamm, Adrian“ je Ergebnis genau einmal im Kampf (Runde 2), einmal in der Niederlage und als letzte Abspannzeile, nie in Bim oder Finale; „Muskelkater“ an den sechs festen Stellen (plus Bonus in der Bim nach dem ersten Fehlversuch); nichts vom Geschenk (Casino, Supercycle, Ebi) vor dem Gutschein.
  - Browser, 667 × 375: zwei vollständige Durchläufe vom Start bis zum Ende des Abspanns, einmal Rätsel gelöst, einmal Toni-Weg, ohne Konsolenmeldung und ohne Überlauf; dabei die Varianten an der Wohnungstür, in der Niederlage und im Abspann, das ✓ im Beutel (bleibt bis ins Finale, nur nach dem Rätsel) und die Fußzeile am Startbild (nach dem Toni-Weg `… In der Bim wartet noch ein Rätsel.`, sonst `… Adrian gewinnt trotzdem.`).
  - Gutschein bei 667 × 350, 667 × 375 und 844 × 390 gemessen: kein Überlauf, keine abgeschnittenen Bilder, Mini-Zeile einzeilig, Randnotiz frei neben den Buttons (Tabelle in §7.11).
  - Reduzierte Bewegung: Übergabe ohne Gleiten, Zeile trotzdem lesbar; Abspann und Gutschein unverändert bedienbar.
  - **Nachbesserung:** Fairness-Rechnung über die Tafel (keine Einzelregel außer der echten erklärt alle 18 Urteile); nach Fehlversuch und verneinter Rückfrage steht die Zeile der Tafel; zehn Sitz-Tipps im 105-ms-Takt ergeben `BEKLOPPT`; im Rätsel ist an den Stellen von Uhr und Beutel nur die Leiste zu treffen; das Overlay blendet messbar aus (Deckkraft 1 → 0 in 0,25 s); Scheine 44 px hoch bei 667 × 333; keine Konsolenmeldung beim Laden (kein Favicon-404).

## 11. Entscheidungen (v3) – keine offenen Punkte mehr

Die drei offenen Punkte aus v2 sind endgültig entschieden:

1. **Uhrzeiten** bleiben, sie sind ein Gag und in sich stimmig (07:41 Aufwachen, 08:05 Abfahrt, 10:47 Wien, 11:12 an der Tür = „zwölf Minuten zu spät“, 11:31 Niederlage = „19 Minuten“). Sie behaupten nichts über die echte Strecke.
2. **„Pokéball“** bleibt an beiden Stellen im Finale – wörtliche Vorgabe des Auftraggebers. Grafik und alles Übrige sind eigenständig (§1). **Überholt durch v3.4:** Der Trostpreis ist ein **goldenes Apapika-Sackerl** (neue Vorgabe des Auftraggebers; Schreibweise genau so, kein Schriftzug auf der Grafik, keine Erklärung im Spiel). „Pokéball“ kommt nicht mehr vor.
3. **Anrede und Anlass:** Die Zeile mit „Tante Christina“ entfällt ganz (die Kinder treten gegen Adrian nicht mehr an); es gibt im Spiel keine Verwandtschaftsanrede für Adrian oder Christina. Der Gruß lautet `Frohes Wichteln, Stefanie!` (Gutschein und Abspann) und passt zum Wichtelgeschenk unabhängig vom Datum der Übergabe. „Schwager“ in der Mini-Zeile des Gutscheins folgt aus der Vorgabe „Schwägerin“ (Titelbild).

4. **Endkampf:** direktes Duell Stefanie gegen Adrian, keine Teamwahl davor; Attacken `Schwaches Argument`/`Verzweifelter Angriff` gegen `Dumme Fragen`/`Unschlagbare Argumente`; Adrian muskulös. Verbindliche Vorgabe des Auftraggebers (§0, Block V).

Hinweis ohne Handlungsbedarf: „geteiltes Budget“ am Gutschein ist der vorgegebene Wortlaut und wird nicht ausgedeutet.
