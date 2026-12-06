# Laien-Test 6: Online-Kurs „Fahrschule“ der Piercing Akademie

Testperson: absoluter Laie. Ich kenne Piercen nur von der Ohrlochpistole beim Juwelier. Ich habe die Fahrschule gekauft und will danach selbst Menschen stechen, und zwar alle Piercings der Gruppe A, nicht nur das Ohrläppchen.

**Was ich durchgearbeitet habe (nur Deutsch):**
- Module 1 bis 11 mit allen Lektionsfragen
- die erzeugten Zusatzfragen (`fragen-generiert.js`, nur gelesen)
- Glossar und alle Checklisten (`glossar-checklisten.js`)
- Praxislabor mit Materialliste, Trocken- und Stichübungen (`praxislabor.js`)
- die Texte aller 19 Animationen (`animationen.js`), auch die neuen `labor-conch`, `labor-augenbraue` und `labor-medusa`
- die deutschen Grafiktexte (`grafiken-text.js`)
- Abschluss-Seite und Starterpaket (`abschluss.js`)
- die deutschen Texte in `kurs.js` und `inhalte/ui.js`
- die fünf Vorlagen-PDFs in `kurs-prototyp/vorlagen/` (mit `pdftotext`)

**App-Prüfung mit Playwright** (`index.html?lang=de`, `#alles`): Übersicht, Modul 8 und 9, Lektionen L8-2, L8-5, L8-8, L8-9, L9-2, L9-3, L10-1, L11-5, L11-7 und L2-3, Modulprüfung 8, Praxislabor, Materialliste, Glossar, Checklisten, Prüfungssimulation, Fehler-Training, „Geschafft“ und Bescheinigung. Alle Seiten laden. Die drei neuen Animationen habe ich Schritt für Schritt durchgeklickt (je 13 Schritte, jeder Schritt hat eine Grafik) und Bildschirmfotos angesehen. Auf dem Handy (390 px breit) läuft nichts über den Rand.

**Konsolenfehler:** 3, alle bei den neuen Animationen. Die Tondateien fehlen: `inhalte/ton/conch/01.mp3`, `inhalte/ton/augenbraue/01.mp3` und `inhalte/ton/medusa/01.mp3` („ERR_FILE_NOT_FOUND“). Die Ordner `ton/conch`, `ton/augenbraue` und `ton/medusa` gibt es nicht. Der Knopf „Ton an“ wird trotzdem angezeigt (siehe 5.).

**Nicht gelesen:** `buch/`, `stimme-privat/`, `inhalte/en`, `inhalte/es`. `werkzeuge/fragen-erzeugen.js` habe ich weder ausgeführt noch geladen.

**Wie Fundstellen angegeben sind** (wie in Bericht 5):
- „L9-2“ heißt Modul 9, Lektion 2, gezählt wie in der App ab 1.
- Erzeugte Fragen stehen mit ihrem Schlüssel aus `fragen-generiert.js`: „8-6“ heißt Modul 8, Lektionsindex 6 ab 0.
- Zeilenangaben („Z.“) beziehen sich auf die Quelldatei.
- Bei Animationen nenne ich die Id und den Schritt, gezählt wie in der App ab 1.

**Was ich nicht als Fehler melde:**
- Die festen Regeln des Ausbilders (Alkoholtupfer vor dem Stich, Kodan erst danach, Mund mit Chlorhexamed; Handschuhe vor dem Aufbau und den ganzen Vorgang an; Aufbau des Arbeitsplatzes; Reihenfolge Nadel → Abwurf → Klemme ab → Ansatz ab, Schmuck schieben; Tragus-Röhrchen herausziehen; Helix mit Klemmkugelring; Mindestalter wie in `modul-02.js`; Eiswürfel aus Kamillentee; keine Händlernamen für Trays und Kochsalzlösung).
- Die Gruppen A bis D und dass Gruppe B erst nach sicherem Stechen der Gruppe A kommt.
- Dass die Animationen schematisch sind und die echten Clips später kommen.

---

## 1. Gesamteindruck und Note

Der Kurs ist seit Bericht 5 wieder deutlich besser geworden. Fast alles, was ich in Bericht 5 als Widerspruch gemeldet habe, ist behoben.

**Was jetzt stimmt:**
- **Darf ich als Basis-Kunde Menschen stechen?** Startseite, L11-7, Praxislabor und Übungsvorlage sagen jetzt alle dasselbe: im Praxislabor nur ins Silikon, am Menschen im Paket Basis nach dem Kurs und dem Üben am Silikon, nur Gruppe A. Das war mein größtes Problem in Bericht 5.
- **Handschuhe:** Die Regel „Was zum Ablauf gehört, machst du mit ihnen: Platz und Liege desinfizieren, Haut desinfizieren, rasieren“ (L9-2) beantwortet meine Fragen. Den Spiegel hält der Kunde selbst, für das Foto im Praxislabor ziehe ich die Handschuhe aus.
- **Sterilgut** bleibt verpackt, das Tray abgedeckt, bis direkt vor der Benutzung. Das steht jetzt klar in L9-2, `labor-ablauf`, Praxislabor und Checkliste.
- **Eine Klemme je Piercing:** Keine Animation und keine Übung bietet mehr eine zweite Klemme an.
- **Die fünf Vorlagen-PDFs** sind neu und passen zum Kurs: Checkliste „Der Stich“ mit Alkoholtupfer und Klemme ab, Hygieneplan mit „Kodan erst nach dem Einsetzen“, vollständige Pflegehinweise, Übungsvorlage mit allen 11 Stichübungen, Einverständniserklärung mit Feld für Minderjährige, Einwilligung in Gesundheitsdaten und 10 Jahren Aufbewahrung.
- **Drei neue Animationen:** Conch, Augenbraue und Medusa. Jetzt hat jedes Piercing der Gruppe A eine Animation. Die drei sind klar: Stichrichtung, Platte und Kugel, Abstand zum Lippenrot, Auge beim Kodan abdecken.
- **Quizfragen:** Alle fünf unfairen Fragen aus Bericht 5 sind repariert.
- **Kleinere Klärungen:** Christina-Richtung, Brustwarzen-Punkte, Daith, Begleitperson, Kamille, „spülen“, Mindestalter Upper Lobe, Abheilzeit Medusa, Taschenlampe, Tragus-Röhrchen, Zunge anzeichnen, Titan oder PTFE.

**Was mich noch daran hindert, mich „bereit für Menschen“ zu fühlen, nach Wichtigkeit:**

1. **Brauche ich vor dem ersten Kunden einen Autoklav oder nicht?** (W1) L11-7 sagt: Autoklav „später gegebenenfalls … nur, wenn du wiederverwendbare Instrumente nutzt“. Im Starterpaket stecken aber 1 Schere, 2 Klemmzangen, 2 Septumzangen, Kugelgreifer, 1 Nadelauffangrohr, Messschieber und Ringzangen. Diese Teile müssen laut L5-13 und L7-7 bei jedem Kunden steril sein. Mit einer einzigen Schere für 50 Kunden geht das nur mit Autoklav. Ich weiß also nicht, ob ich ohne Autoklav anfangen darf.
2. **Sechs Piercings der Gruppe A haben weiter keine Stichübung:** Tragus, Conch, Septum, Augenbraue, Medusa/Monroe/Madonna und Brustwarze. Für Tragus und Conch (Silikonohr), Septum (Silikonnase) und Medusa (Silikonmund) gibt es das Modell schon, es fehlt nur der Übungstext. Für Augenbraue und Brustwarze gibt es kein Modell.
3. **Das Übungsset passt nicht zu den Übungen:** Es enthält nur „eine Klemme (Snaptile oder Gazeklemme)“ und als Schmuck nur „drei Labrets, Klemmkugelring, Barbell 38 mm“. Für Zunge und Bauchnabel brauche ich eine Gazeklemme, Barbell 1,6 × 20 und Banane 1,6 × 14, für Lobe und Labret ein Snaptile. Eine Septum-Zange fehlt ganz.
4. **Neue kleine Widersprüche** (W2 bis W7): Leitungswasser am Knorpel, „hinter der Conch liegt nichts“, Prinz Albert „nachgezogen“, Christina-Banane, Reihenfolge beim Upper Lobe, Schwimmen.
5. **„Mit Erfahrung“ hat weiter keine Zahl.** Wann darf ich mit Gruppe B anfangen? AUSBILDER-ENTSCHEIDUNGEN Punkt 1 nennt „mindestens 50 Piercings aus Gruppe A“, im Kurs steht das nirgends.

**Note: 2+ (gut, auf dem Weg zur 1).**
- Als Wissenskurs ist er jetzt eine 1–. Fast alle Widersprüche sind weg, und die Ausdrucke stimmen.
- Für eine 1 fehlen: die Klärung zum Autoklav (W1), die sechs Stichübungen mit passendem Übungsset und die Tondateien der neuen Animationen.

---

## 2. Fühle ich mich bereit? Gruppe A je Piercing

**Legende** (wie in Bericht 5):
- **bereit:** Ich kenne Stelle, Kanüle, Klemme, Schmuck, Richtung und Reihenfolge. Ich habe eine Animation gesehen und es am Silikonmodell geübt.
- **fast:** Datenblatt und Animation sind da, aber die Übung fehlt oder eine Angabe ist unklar.
- **nicht bereit:** Es gibt nur das Datenblatt, keine Animation und keine Übung.

**Für alle Zeilen gilt:** Solange W1 offen ist, weiß ich nicht, ob ich ohne Autoklav den ersten Kunden stechen darf.

| Piercing | Datenblatt | Animation | Stichübung | Urteil | Was fehlt |
|---|---|---|---|---|---|
| Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **ja, bereit** | nichts |
| Upper Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8, ab 14 | ✓ | ✓ | **ja, bereit** | Kleinigkeit: In der Animation kommt der Spiegel vor dem Messen (W6). |
| Helix | ✓ 18G, Snaptile, BCR 1,2 / 10 mm | ✓ | ✓ | **ja, bereit** | Im Übungsset ist der BCR ohne Größe. Pflege nach 2 Wochen: Leitungswasser oder nicht (W2)? |
| Tragus | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | – | **nein, fast** | Keine Stichübung, obwohl das Silikonohr da ist. Gerade der Tragus (Nadel nah am Gehörgang, Röhrchen herausziehen) braucht Übung. |
| Conch | ✓ 18G, Snaptile, Labret 1,2 × 9 | ✓ neu | – | **nein, fast** | Keine Stichübung. Das Datenblatt sagt „innere oder äußere Ohrmuschel“, die Animation zeigt nur die innere: Ist die innere der Standard? Darf ich zügig stechen oder nicht (W3)? |
| Nostril | ✓ 18G, Snaptile, Labret 1,2 × 7, Platte innen, ab 18 | ✓ | ✓ (freiwillig) | **ja, bereit** | Die Übung ist im Paket Basis freiwillig, das Modell muss ich selbst kaufen. |
| Septum | ✓ 18G, Septum-Zange, Hufeisen 1,2 / 8 mm | ✓ | – | **nein, fast** | Keine Stichübung, obwohl die Silikonnase da ist. Die Septum-Zange ist nicht im Übungsset. Den Sweet Spot ertasten lerne ich nur aus dem Text. |
| Augenbraue | ✓ 18G, Snaptile, Banane 1,2 × 12, von unten | ✓ neu | – | **nein, fast** | Keine Stichübung und kein Übungsmodell. Muss ich in der Augenbraue rasieren (8a) oder nicht? |
| Labret | ✓ 18G, Snaptile, Labret 1,2 × 10 | ✓ | ✓ (freiwillig) | **ja, bereit** | wie Nostril: Übung freiwillig |
| Medusa / Monroe / Madonna | ✓ im Labret-Datenblatt | ✓ neu (Medusa) | – | **nein, fast** | Keine Stichübung, obwohl der Silikonmund da ist. Monroe und Madonna werden in der Animation nur in einem Satz erwähnt („seitlich versetzt“). |
| Zunge | ✓ 16G, Gazeklemme, Barbell Titan 1,6 × 20 | ✓ | ✓ (freiwillig) | **ja, bereit** | Gazeklemme und Barbell 1,6 × 20 fehlen im Übungsset. |
| Bauchnabel | ✓ 16G, Gazeklemme, Banane PTFE 1,6 × 14 | ✓ | ✓ (freiwillig) | **ja, bereit** | Gazeklemme und Banane fehlen im Übungsset. |
| Brustwarze | ✓ 16G, Gazeklemme, Barbell 1,6 × 16, horizontal | ✓ | – | **nein, fast** | Keine Stichübung und kein Silikonmodell. |

**Bilanz Gruppe A:**
- bereit: 7 (Lobe, Upper Lobe, Helix, Nostril, Labret, Zunge, Bauchnabel)
- fast: 6 (Tragus, Conch, Septum, Augenbraue, Medusa/Monroe/Madonna, Brustwarze)
- nicht bereit: 0

Bericht 5 hatte: bereit 7, fast 4, nicht bereit 2. Conch und Augenbraue sind durch die neuen Animationen von „nicht bereit“ auf „fast“ gestiegen.

**Sind die Gruppen B, C und D klar erkennbar?** Ja.
- L8-1 hat die Liste, jedes Datenblatt beginnt mit der Gruppe.
- Die Stichübung Industrial heißt jetzt „Industrial (Gruppe B – erst mit Erfahrung am Menschen)“ und steht am Ende.
- `labor-rook` und `labor-christina` sagen in Schritt 2 „Gruppe B: erst mit Erfahrung“ (im Titel steht es noch nicht).
- L2-7 schickt das Daith als Anfänger an einen erfahrenen Piercer.
- Offen bleibt nur: „Erfahrung“ hat keine Zahl (siehe 4.2).

---

## 3. Widersprüche

Gefunden habe ich **7**. Alle sind neu oder erst jetzt sichtbar. W1 halte ich für wichtig, weil es um die Frage geht, ob ich überhaupt anfangen darf. W2 und W3 betreffen Gruppe A. W4 bis W7 sind klein.

### W1. Starterpaket mit Mehrweg-Instrumenten, aber „Autoklav erst später“

- **Seite A:**
  - `modul-11.js` L11-7 Z. 158: „Mit reinem Einweg-Instrumentarium entfällt die Aufbereitung weitgehend.“
  - Z. 172: „Später gegebenenfalls ein Autoklav (Dampfsterilisator Klasse B) und ein Ultraschallbad, aber nur, wenn du wiederverwendbare Instrumente nutzt.“
  - Z. 153: „Frag das Gesundheitsamt: … Reicht reines Einweg-Instrumentarium ohne Autoklav?“
- **Seite B:**
  - `abschluss.js` Z. 16–18 (Starterpaket): „Septumzange 2“, „Klemmzangen 2“, „Schere 1“, „Nadelauffangrohr 1“, „Kugelgreifer 2, 3, 4 und 5 mm“, „Messschieber 1“, „Ringöffnungszange und Ringschließzange je 1“, „Einführhilfen“. Ebenso `modul-11.js` L11-5 Z. 99. Nur Snaptiles, Gazeklemmen, Trays, Handschuhe und Marker sind als Einweg mit Menge 50 bzw. 5 angegeben.
  - `modul-05.js` L5-13 Z. 312: Wiederverwendbare Instrumente, die Haut, Stichkanal, Überzug oder Ersteinsatz berühren (Klemmen, Schere, Kugelgreifer, Klemmzange), „werden nach jeder Behandlung aufbereitet, im Autoklav sterilisiert“.
  - `modul-07.js` L7-7 Z. 150: Steril sein muss auch Nadelauffangrohr, Schere, Kugelgreifer, Klemmzange, Ringzangen.
  - `modul-09.js` L9-2 Z. 34: „das Einmal-Instrumententray mit Kugelgreifer, Stift, Nadel, Klemmzange und Schere“. Ich kann nicht erkennen, ob im Einmal-Tray schon Einweg-Instrumente stecken oder ob ich meine eigenen hineinlege.
- **Problem für mich:** Mit 1 Schere und 2 Klemmzangen kann ich nicht 50 Kunden steril bedienen, ohne zu autoklavieren. Dann brauche ich den Autoklav ab dem ersten Kunden, nicht „später“.
- **Vorschlag:** `[Ausbilder]` Entweder im Starterpaket schreiben „Schere, Klemmzange, Kugelgreifer, Septumzange, Nadelauffangrohr: steril verpackt, Einweg, je 50“ (dann stimmt L11-7). Oder in L11-7 schreiben: „Mit dem Starterpaket brauchst du ab dem ersten Kunden einen Autoklav, weil Schere, Klemmzangen, Kugelgreifer und Septumzange wiederverwendet werden.“ In L9-2 Schritt 5 einen Satz ergänzen, ob das Einmal-Tray die Instrumente schon enthält.

### W2. Pflege nach 2 Wochen mit Leitungswasser, aber am Knorpel „Kochsalzlösung statt Leitungswasser“

- **Seite A:** `modul-10.js` L10-1 Z. 23: „Nach den 2 Wochen bis zur vollständigen Abheilung: einmal täglich beim Duschen mit klarem Wasser abspülen oder mit Kochsalzlösung besprühen“. Ebenso Checkliste „Pflegehinweise für den Kunden“ (`glossar-checklisten.js` Z. 156) und `vorlagen/pflegehinweise.pdf`. Das gilt für alle Piercings, also auch für Helix, Tragus und Conch.
- **Seite B:** `modul-10.js` L10-6 Z. 126–127: Häufigster Erreger der Perichondritis ist Pseudomonas, „es lebt … in Wasserleitungen, Waschbecken und Duschen“. „Vorbeugen: … zur Pflege sterile Kochsalzlösung statt Leitungswasser empfehlen“. Dazu die Frage Z. 136.
- **Problem für mich:** Was sage ich einer Kundin mit Helix nach 2 Wochen: unter der Dusche abspülen oder nicht?
- **Vorschlag:** `[Ausbilder]` In L10-1, Checkliste und PDF ergänzen: „Bei Knorpelpiercings bis zur Abheilung nur sterile Kochsalzlösung, nicht mit Leitungswasser abspülen.“ Oder in L10-6 klarstellen, dass „statt Leitungswasser“ nur für die ersten 2 Wochen gilt.

### W3. „Hinter der Conch liegt nichts“ gegen „hinter dem Ohr liegt der Kopf“

- **Seite A:** `modul-09.js` L9-3 Z. 73 (merke): „Wo hinter der Stichstelle nichts liegt, in das man aus Versehen stechen könnte (zum Beispiel Lobe, Helix oder Conch), stechen erfahrene Piercer zügig.“
- **Seite B:** `animationen.js` `labor-conch` Schritt 5 (Z. 1725): „Hinter dem Ohr liegt der Kopf, deshalb nur so weit, dass die Spitze hinten sicher herauskommt.“
- **Vorschlag:** Seite B ist richtig, die innere Conch liegt direkt vor dem Kopf. In L9-3 „oder Conch“ streichen, zum Beispiel: „(zum Beispiel Lobe oder Helix)“.

### W4. Prinz Albert: Ring „nachgezogen“

- **Seite A:** `modul-08.js` L8-15, Datenblatt Prinz Albert (Z. 221): „… danach wird der Ring durch das Röhrchen nachgezogen.“
- **Seite B:** `modul-01.js` L1-3 Z. 53: „Schieben, niemals ziehen.“ `modul-09.js` L9-3 Schritt 16 (Z. 70): „Durch den Stichkanal drücken, nicht ziehen“. Feste Regel: Schmuck wird geschoben, nicht gezogen.
- **Vorschlag:** Seite B gilt. „nachgezogen“ → „nachgeschoben“. (Gruppe C, für mich als Anfänger nicht wichtig, aber es widerspricht einer Grundregel.)

### W5. Christina: Greiftest 14 mm, aber Banane 14 mm „nur, wenn sie passt“

- **Seite A:** `modul-08.js` L8-16, Datenblatt Christina (Z. 238): Greiftest „so tief, dass zwischen den beiden Punkten etwa 14 mm Stichkanal entstehen“. Ersteinsatz „Banane 1,6 mm in passender Länge (gemessener Stichkanal + etwa 4 mm)“. „Die 14-mm-Banane aus dem Starterpaket nimmst du nur, wenn sie passt.“
- **Seite B:** Nach der Regel passt die 14-mm-Banane nur bei etwa 10 mm Stichkanal. Bei 10 mm besteht die Stelle den Greiftest aber nicht („etwa 14 mm“). Im Starterpaket (`abschluss.js` Z. 25) gibt es nur Bananen 1,6 × 14 mm. L11-5 Z. 99 nennt Gazeklemmen ausdrücklich „für … Christina“.
- **Vorschlag:** `[Ausbilder]` Entweder im Greiftest „mindestens etwa 10 mm Stichkanal“ schreiben, oder ins Starterpaket eine Banane 1,6 × 18 mm aufnehmen und den Satz „die 14-mm-Banane … nur, wenn sie passt“ streichen. (Gruppe B, also nicht dringend.)

### W6. Upper Lobe: Spiegel vor dem Messen

- **Seite A:** `modul-09.js` L9-2: Schritt 9 anzeichnen, dann messen („Gemessen wird nur zwischen dem Anzeichnen (9) und dem zweiten Alkoholtupfer (9a)“, Z. 44), dann 9a, dann Schritt 10 Spiegel. So auch `labor-lobe` Schritt 2 und `labor-ablauf` Schritt 5.
- **Seite B:** `animationen.js` `labor-upper-lobe` Schritt 2 (Z. 437): anzeichnen und „Mit dem Kunden im Spiegel abstimmen“. Erst Schritt 3 (Z. 441): „Erst nachmessen … Dann nochmals mit einem Alkoholtupfer darüber tupfen“.
- **Vorschlag:** Seite A ist richtig. In `labor-upper-lobe` den Satz zum Spiegel von Schritt 2 ans Ende von Schritt 3 setzen.

### W7. Schwimmen: „möglichst meiden“, „nicht schwimmen“ oder „mit Pflaster“?

- **Seite A:** `modul-10.js` L10-1 Z. 20: „In der Heilungszeit Schwimmbad, Badesee, Sauna und Solarium möglichst meiden.“ Z. 22: „Lässt sich Schwimmen in der Heilungszeit nicht vermeiden, ein wasserdichtes Wundpflaster nehmen.“
- **Seite B:** Derselbe Abschnitt, Z. 23: „Weiter nicht drehen, nicht wechseln, nicht baden oder schwimmen.“ Alles steht genauso in `vorlagen/pflegehinweise.pdf`, also auf demselben Blatt, das der Kunde bekommt.
- **Vorschlag:** Eine Linie wählen, zum Beispiel überall „möglichst nicht baden oder schwimmen; wenn es sich nicht vermeiden lässt, mit wasserdichtem Wundpflaster“.

---

## 4. Unklare oder fehlende Erklärungen für Laien

### 4.1 Unklar

- **Conch: innere oder äußere?** Das Datenblatt (`modul-08.js` Z. 75) und das Glossar sagen „innere oder äußere Ohrmuschel“. Die Animation zeigt nur die innere Conch („in der Mulde vor dem Gehörgang“). Vorschlag: im Datenblatt „Standard: innere Conch, wie in der Animation; äußere Conch erst mit Erfahrung“ (oder was der Ausbilder will).
- **Augenbraue: rasieren?** Weder Datenblatt noch `labor-augenbraue` sagen, ob ich Brauenhaare an der Stichstelle rasiere (8a) oder nur zur Seite streiche. Als Laie würde ich nicht an der Augenbraue rasieren, ohne zu fragen. Ein Satz genügt. `[Ausbilder]`
- **Monroe und Madonna:** Im Datenblatt steht „Monroe … auf der linken Gesichtsseite des Kunden, Madonna auf der rechten“. Die Animation sagt nur „genauso, nur seitlich versetzt“. Wie weit seitlich? Ein Satz wie „etwa über dem Mundwinkel bzw. mittig zwischen Philtrum und Mundwinkel, gleicher Abstand zum Lippenrot“ würde helfen. `[Ausbilder]`
- **Einmal-Instrumententray:** Siehe W1. Ich weiß nicht, ob es leer ist oder Einweg-Instrumente enthält.
- **„Der Alkoholtupfer“:** L9-2 Schritt 5 (Z. 34): „Im großen Fach liegt der Alkoholtupfer.“ Ich brauche aber mindestens zwei, bei Rasur drei (Schritt 8, 8a, 9a), bei Lobe „von beiden Seiten“ noch mehr. Besser: „die Alkoholtupfer“.
- **Kugeln mit Kodan:** Laut Ausbilder liegen die Kugeln „mit Kodan“ in den kleinen Fächern. Im Kurs steht nur „in den kleinen Fächern die Kugeln“ (L9-2 Z. 34, `labor-ablauf` Schritt 2). Wenn die Kugeln in Kodan liegen sollen, gehört das in den Text.
- **Bescheinigung im Paket Basis:** `kurs.js` Z. 804: „Das Zertifikat der Piercing Akademie erhältst du nach den Praxistagen im Studio.“ Als Basis-Kunde habe ich keinen Praxistag. Bekomme ich nie ein Zertifikat? Ein Halbsatz „Im Paket Basis bleibt es bei dieser Bescheinigung; das Zertifikat gibt es mit einem Praxistag“ würde das klären (aus Bericht 5, weiter offen).

### 4.2 Lücken für das Ziel „Gruppe A sicher an Menschen“

- **Stichübungen fehlen** für Tragus, Conch, Septum, Augenbraue, Medusa/Monroe/Madonna und Brustwarze (`praxislabor.js` `stich.aufgaben`). Für Tragus, Conch, Septum und Medusa gibt es das Modell schon (Silikonohr, -nase, -mund). Die Animationen liefern die Schritte, die Übungstexte ließen sich fast abschreiben.
- **Übungsmodelle fehlen** für Augenbraue/Gesicht und Brust (Übungsset, Materialliste, Starterpaket). `[Ausbilder]`
- **Übungsset und Materialliste passen nicht zu den Übungen** (`praxislabor.js` Z. 364, 435, 514):
  - nur „Klemme (Snaptile oder Gazeklemme)“, also eine. Lobe, Upper Lobe, Helix, Nostril und Labret brauchen das Snaptile, Zunge und Bauchnabel die Gazeklemme. Eine Septum-Zange fehlt.
  - Schmuck nur „drei Labrets, Klemmkugelring (BCR), Barbell 38 mm“. Es fehlen Barbell Titan 1,6 × 20 (Zunge), Banane 1,6 × 14 (Bauchnabel), Labret 1,2 × 10 (Labret), Labret 1,2 × 7 (Nostril). Die Upper-Lobe-Übung braucht „drei Labrets“, danach ist für Lobe keins mehr übrig.
- **Gazeklemmen:** Im Starterpaket sind 5 Einweg-Gazeklemmen für Zunge, Bauchnabel, Brustwarze und Christina, aber 50 Kanülen 16G. Nach 5 Kunden ist Schluss. Ein Hinweis „nachkaufen“ oder eine größere Menge würde helfen.
- **„Mit Erfahrung“ hat keine Zahl.** L8-1 und L11-7 sagen nur „wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst“. AUSBILDER-ENTSCHEIDUNGEN Punkt 1: „mindestens 50 Piercings aus Gruppe A, … ohne Komplikationen abgeheilt“. Vorschlag: diesen Satz in L8-1 übernehmen.
- **Fotos** (aus Bericht 3 bis 5, weiter offen): Snaptile, Gazeklemme und Septum-Zange sehe ich nirgends einzeln, nur im Sammelfoto „Piercing-Zangen und Klemmen“ (L7-4). In der Galerie „Die Hilfswerkzeuge“ (L7-5) fehlt die Pinzette, obwohl sie in der Tabelle steht.

### 4.3 Quizfragen

Ich habe keine unfaire oder falsche Frage mehr gefunden, auch nicht in `fragen-generiert.js`. Die fünf Fragen aus Bericht 5 (L5-3 F4, L6-10 F3, L2-7 F3, L11-6 F5, L5-8 F1) sind repariert.

---

## 5. Kleinigkeiten (Tippfehler, Format, Technik)

- **Ton der neuen Animationen fehlt** (siehe oben, 3 Konsolenfehler). `labor-conch`, `labor-augenbraue` und `labor-medusa` haben `ton: "inhalte/ton/…/"`, aber die Ordner fehlen. Der Knopf „Ton an“ erscheint trotzdem und tut nichts. Entweder vertonen oder `ton` weglassen, bis die Dateien da sind. Alle anderen 16 Animationen haben genau so viele mp3 wie Schritte.
- **„Loch“ statt „Fenster“:** Die neuen Animationen sagen „das Loch liegt genau auf der Markierung“ (`labor-conch` Schritt 3 und 4, `labor-augenbraue` Schritt 3, `labor-medusa` Schritt 3 und 4). Überall sonst und im Glossar heißt es „Fenster“. In Bericht 5 wurde genau das bei `labor-lobe` behoben.
- **Augenbraue, Bild Schritt 12:** Die Banane ist als gerader Stab gezeichnet. Für einen Laien sieht das wie ein Barbell aus. Eine leichte Biegung würde helfen.
- **`labor-helix` Schritt 11:** „Mit Kodan einsprühen und dem Kunden das Piercing im Spiegel zeigen. Gestochen wird hier nur ins Silikonohr.“ Der letzte Satz passt nicht zu „dem Kunden“; in den anderen 18 Animationen steht er nicht.
- **„Clips“:** Die Übersichtskarte „Praxislabor“ sagt „{n} von {m} Übungen und Clips, wie gestochen wird“ (`kurs.js` Z. 451). Gemeint sind Animationen.
- **„Silikonohr“ für alles:** „Teil 2: Stichübungen am Silikonohr“ (`ui.js`) und „nur ins Übungsmodell (Silikon- oder Gummiohr)“ (`praxislabor.js` Z. 8, 506, 509). Es gibt auch Nase, Mund, Zunge und Bauchnabel. Besser „am Silikonmodell“.
- **Instrumentenschale oder Tray:** L7-6 (Text und Übung), Galerie „Instrumentenschale“ und Grafik `studio3d` sagen „Instrumentenschale“, Modul 9 und Starterpaket „Einmal-Instrumententray“. Das Starterpaket verbindet beides („Einmal-Instrumententrays (Instrumentenschale)“). Ein Wort reicht.
- **Hygieneplan-PDF:** Zeile „Werkzeuge ohne Hautkontakt – Ultraschallbad, Desinfektionsbad“. Laut L5-13 werden Taschenlampe und Messschieber außerhalb des Sterilfelds nur „gereinigt und desinfiziert“. Eine Taschenlampe gehört nicht ins Ultraschallbad. Besser: „reinigen und wischdesinfizieren“.
- **Starterpaket ohne Menge:** „Sterile Pflaster 5 × 7 cm“, „Haargummis und Haarklammern“, „Handspiegel“ und die Glitzerkugeln haben ein leeres Mengenfeld (`abschluss.js` Z. 20 und 32).
- **Titel `labor-rook` und `labor-christina`:** Der Hinweis „Gruppe B“ steht erst in Schritt 2, nicht im Titel. Beim Industrial steht er im Titel der Übung.

---

## 6. Abgleich mit Bericht 5: Was ist behoben, was ist offen, was ist neu?

### 6.1 Widersprüche W1–W19 aus Bericht 5

| Bericht 5 | Thema | Stand |
|---|---|---|
| W1 | Paket Basis und Menschen | **behoben** (Praxislabor `einleitung`, `sicherheit`, `stich.zuschauen`, Materialliste, Übungsvorlage) |
| W2 | Sterile Handschuhe ab 4a, danach unsterile Arbeiten | **behoben** (L9-2 achtung: „Was zum Ablauf gehört, machst du mit ihnen“) |
| W3 | Rasieren mit Handschuhen | **behoben** |
| W4 | Sterilverpackung und Tray | **behoben** („alles verpackt, das Tray abgedeckt“) |
| W5 | Begleitperson | **behoben** (L4-3) |
| W6 | Minderjährige persönlich | **behoben** (L2-3, L8-1, L11-6 mit F5, Checkliste, PDF) |
| W7 | Zwei Klemmen | **behoben** (keine Alternativen mehr in Animationen und Übungen) |
| W8 | Christina-Richtung | **behoben** (Datenblatt und Animation: Einstich oben, Austritt unten) |
| W9 | Christina-Länge | **teilweise**: Regel „Stichkanal + 4 mm“ steht jetzt drin, Rest siehe W5 neu |
| W10 | Brustwarze: Punkte | **behoben** („an der Basis der Brustwarze“) |
| W11 | Daith als Anfänger | **behoben** |
| W12 | Einreiben (Quiz) | **behoben** |
| W13 | Augenmaß (Quiz) | **behoben** |
| W14 | Kamille | **behoben** (L10-7: „kein Kamillentee“) |
| W15 | „spülen“ | **behoben** (L5-15 und Checkliste „Gründlich spülen und trocknen“, passend zur Grafik) |
| W16 | `checklisten.pdf` | **behoben** |
| W17 | `hygieneplan-vorlage.pdf` | **behoben** |
| W18 | `pflegehinweise.pdf` | **behoben** (neu ist nur W7 Schwimmen, das auch in L10-1 steht) |
| W19 | `uebungsvorlage.pdf` | **behoben** |

**Bilanz:** 18 behoben, 1 teilweise, 0 offen.

### 6.2 Änderungsliste 1–31 aus Bericht 5

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Vorlagen-PDFs neu erzeugen | behoben (jetzt mit `werkzeuge/vorlagen-erzeugen.mjs` aus den Kursdaten) |
| 2 | W1 Paket Basis | behoben; nur der Zertifikat-Satz in `kurs.js` Z. 804 ist offen (siehe 4.1) |
| 3 | Ablauf und Handschuh-Regel | behoben (Spiegel, Foto, Rasur) |
| 4 | Sterilverpackung und Tray | behoben |
| 5 | Eine Klemme je Piercing | behoben |
| 6 | Christina | teilweise: Richtung ✓, Länge siehe W5 |
| 7 | Animationen Conch, Augenbraue, Medusa | behoben; Ton fehlt (siehe 5.) |
| 8 | Stichübungen ergänzen | **offen** (Tragus, Conch, Septum, Augenbraue, Medusa, Brustwarze) |
| 9 | Übungsset an die Übungen anpassen | **offen** |
| 10 | Starterpaket: BCR, Gazeklemme, Septumzange, Snaptiles 50, Vorschau L11-5 | behoben (neu daraus: W1 Autoklav) |
| 11 | Gruppen-Hinweise | teilweise: Industrial ✓, Rook/Christina in Schritt 2 ✓; Faustregel „50 Piercings“ fehlt |
| 12 | Brustwarze Animation | behoben |
| 13 | Begleitperson L4-3 | behoben |
| 14 | Minderjährige persönlich | behoben |
| 15 | Daith | behoben |
| 16 | Quiz L5-3 F4 und L6-10 F3 | behoben |
| 17 | Quiz L5-8 F1 | behoben |
| 18 | Kamille | behoben |
| 19 | Grafik `kreislauf` / „spülen“ | behoben |
| 20 | Mindestalter Upper Lobe, Nostril im Datenblatt | behoben |
| 21 | „Währenddessen“ in L9-2 | behoben |
| 22 | Taschenlampe nur in Schutzhülle | behoben |
| 23 | Ersteinsatz wählen und messen | behoben (L9-2 Schritt 7, L6-10, `labor-ablauf`) |
| 24 | Tragus: Röhrchen ziehen, Schmuck schieben | behoben |
| 25 | Zunge: unten anzeichnen? | behoben („den Einstich unten zeichnest du nicht an“) |
| 26 | Grafik `augenbraue` | behoben („etwa 8 mm Stichkanal“) |
| 27 | `labor-lobe` „Fenster“ | behoben; aber die drei neuen Animationen sagen wieder „Loch“ |
| 28 | Glitzerkugel-Maß | behoben („Kugeldurchmesser 2,5 mm“) |
| 29 | Abheilzeit Medusa/Monroe/Madonna | behoben |
| 30 | „Clips“ → „Animationen“ | teilweise: Praxislabor ✓, Übersichtskarte offen |
| 31 | Sammelpunkt aus Bericht 3 und 4 | teilweise: Titan/PTFE wann ✓ (L6-6); Fotos je Zange und Pinzetten-Foto offen; L5-2, L5-5 und L5-6 weiter getrennt |

**Bilanz: 25 behoben, 4 teilweise, 2 offen.** Bericht 5 hatte bei seiner Liste 34 / 8 / 3 (aus 45 Punkten).

### 6.3 Unklares und Quiz aus Bericht 5 (Abschnitt 4)

- **4.1 Unverständlich:** alle 11 Punkte behoben (Währenddessen, Taschenlampe, Spiegel, „was ist unsteril“, Messen, Tragus, Zunge, Augenbraue, „Löcher“, Glitzer, Titan/PTFE). „Clips“ nur teilweise.
- **4.2 Lücken:** Animationen ✓, Starterpaket ✓, Mindestalter ✓, Einverständnis-Muster ✓, Abheilzeit Medusa ✓. Offen: Stichübungen, Übungsmodelle Brust und Gesicht, Übungsset, Zahl für „Erfahrung“, Fotos.
- **4.3 Quiz:** alle 5 behoben.

### 6.4 Neu in diesem Bericht

- **W1** Autoklav: Starterpaket mit Mehrweg-Instrumenten gegen „Autoklav erst später“
- **W2** Leitungswasser am Knorpel
- **W3** „Hinter der Conch liegt nichts“
- **W4** Prinz Albert „nachgezogen“
- **W5** Christina-Banane 14 mm gegen Greiftest 14 mm
- **W6** Upper Lobe: Spiegel vor dem Messen
- **W7** Schwimmen: drei verschiedene Aussagen
- **Technik:** Tondateien der drei neuen Animationen fehlen (3 Konsolenfehler)
- **Unklar:** Conch innen oder außen, Augenbraue rasieren, Lage von Monroe und Madonna, Inhalt des Einmal-Trays, „der Alkoholtupfer“, Kugeln mit Kodan, Gazeklemmen-Menge
- **Format:** „Loch“ statt „Fenster“ in den neuen Animationen, gerade gezeichnete Banane, Satz „nur ins Silikonohr“ in `labor-helix`
