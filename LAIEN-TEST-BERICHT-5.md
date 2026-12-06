# Laien-Test 5: Online-Kurs „Fahrschule“ der Piercing Akademie

Testperson: absoluter Laie. Ich kenne Piercen nur von der Ohrlochpistole, mit der meiner Cousine beim Juwelier die Ohrlöcher geschossen wurden. Ich habe die Fahrschule gekauft und will danach selbst Menschen stechen.

**Was ich durchgearbeitet habe (nur Deutsch):**
- Module 1 bis 11 mit allen Lektionsfragen
- die erzeugten Zusatzfragen (`fragen-generiert.js`)
- Glossar und alle Checklisten (`glossar-checklisten.js`)
- Praxislabor mit Materialliste, Trocken- und Stichübungen (`praxislabor.js`)
- die Texte aller 16 Animationen (`animationen.js`)
- die deutschen Grafiktexte (`grafiken-text.js`)
- Abschluss-Seite und Starterpaket (`abschluss.js`)
- Startseite und Bescheinigung (`kurs.js`)

Die **fünf Vorlagen-PDFs** habe ich zusätzlich mit `pdftotext` gelesen, weil die App sie auf der Seite „Checklisten und Vorlagen“ zum Herunterladen anbietet (`kurs-prototyp/vorlagen/*.pdf`).

**App-Prüfung mit Playwright:** `#alles`, Übersicht, Modul 8 und 9, Lektionen 8-10, 9-2 und 11-7, Praxislabor, Glossar, Checklisten und Prüfungssimulation. Es gab keine Konsolenfehler.

**Nicht gelesen:** `buch/`, `stimme-privat/`, `inhalte/en`, `inhalte/es`. `werkzeuge/fragen-erzeugen.js` habe ich weder ausgeführt noch geladen.

**Wie Fundstellen angegeben sind:**
- „L9-2“ heißt Modul 9, Lektion 2, gezählt wie in der App ab 1.
- Erzeugte Fragen stehen mit ihrem Schlüssel aus `fragen-generiert.js`: „8-6“ heißt Modul 8, Lektionsindex 6 ab 0.
- Zeilenangaben („Z.“) beziehen sich auf die Quelldatei.

**Was ich nicht als Fehler melde:**
- Die festen Regeln des Ausbilders (siehe Auftrag).
- Die vier Abweichungen von AUSBILDER-ENTSCHEIDUNGEN.md: Helix-Standard Klemmkugelring, Mindestalter wie in `modul-02.js`, Eiswürfel aus Kamillentee, keine Händler für Trays und Kochsalz.
- Die Gruppen B, C und D, also „erst mit Erfahrung“ und „abgelehnt“.

---

## 1. Gesamteindruck und Note

Der Kurs ist seit Bericht 4 sehr viel besser geworden.

**Was jetzt stimmt:**
- **Datenblätter:** Jedes hat genau einen Standard: Kanüle, Klemme und Ersteinsatz mit Maß. Jedes nennt seine Gruppe A, B, C oder D.
- **Gruppen:** L8-1 erklärt sie in einer Liste, die ich verstehe.
- **Reihenfolge nach dem Stich** (Nadel herausziehen → sofort in den Abwurf → Klemme ab → Ansatz abschneiden): Sie ist jetzt in Modul 9, in allen Animationen, im Praxislabor, in der Checkliste und im Quiz gleich.
- **Schritt 9a** (zweiter Alkoholtupfer nach dem Anzeichnen) steht überall.
- **Zunge und Mund:** Es gibt eine klare Regel: Chlorhexamed statt Alkoholtupfer, kein Kodan im Mund, Kodan bei der Lippe nur außen.
- **Neu geklärt:** Handschuhwechsel, Messschieber, Abheilzeiten, Pflege nach 2 Wochen, Eisspray, 14G, Glitzerstein, Hautmarker, Begleitperson und Taschenlampe.
- **Neue Lektion** „Wie geht es nach dem Kurs weiter?“
- **Quizfragen:** Alle unfairen Fragen aus Bericht 4 sind repariert.

Als Wissenskurs ist das jetzt eine glatte 1–2.

**Was mich daran hindert, mich „bereit für Menschen“ zu fühlen, in der Reihenfolge der Wichtigkeit:**

1. **Das Praxislabor sagt mir weiter, dass ich Menschen erst am Praxistag stechen lerne.** Startseite und L11-7 sagen dagegen: „Im Paket Basis übst du vorher am Silikonmodell, bis du dich sicher fühlst“ (W1). Als Basis-Kunde lese ich drei Mal „nie in Menschen … das lernst du am Praxistag“ und einmal „Der Online-Kurs und das Praxislabor ersetzen keine praktische Anleitung“. Danach traue ich mich nicht.
2. **Die Vorlagen-PDFs sind veraltet** (W16 bis W19). Ich würde mir die Checkliste „Der Stich“ neben die Liege hängen. Dort steht aber: „Mit Hautantiseptikum (zum Beispiel Kodan) desinfizieren, Markierung nicht abwischen“, also Kodan vor dem Stich. Das Abnehmen der Klemme fehlt dort ganz. Der Hygieneplan-Vordruck sagt ebenfalls „Alkoholtupfer, Kodan“ vor dem Stich. Genau das ist der wichtigste Fehler, den der Kurs abgestellt hat, und er steckt jetzt in den Papieren, die ich ausdrucke.
3. **Die neue Handschuh-Regel passt nicht zum Ablauf** (W2 bis W4). Ich ziehe in 4a sterile Handschuhe an. Danach soll ich in Schritt 5 den Platz desinfizieren und in Schritt 8a Haare rasieren. Laut der Regel direkt darunter muss ich aber bei „Liege, Haare, …“ die Handschuhe wechseln. Wann ziehe ich also die Handschuhe an?
4. **Drei Piercings der Gruppe A haben keine Animation:** Conch, Augenbraue, Medusa/Monroe/Madonna. **Sechs haben keine Stichübung:** Tragus, Conch, Septum, Augenbraue, Medusa/Monroe/Madonna, Brustwarze. Für Brust und Augenbraue gibt es auch kein Übungsmodell. Gleichzeitig hat das Industrial (Gruppe B) eine Stichübung.
5. **Bei Nostril, Labret, Bauchnabel, Brustwarze und Christina** nennen Animation und Übung wieder zwei Klemmen. Das Datenblatt sagt dagegen „genau ein Standard“ (W7).

**Note: 2 (gut), knapp, eher eine 2–.**
- Mit den Punkten 1 bis 6 aus Abschnitt 6 wäre es eine glatte 2.
- Eine 1 gibt es, wenn auch Conch, Augenbraue, Medusa und die fehlenden Stichübungen da sind (Punkte 7 bis 10).

---

## 2. Fühle ich mich bereit? Gruppe A je Piercing

**Legende:**
- **bereit:** Ich kenne Stelle, Kanüle, Klemme, Schmuck, Richtung und Reihenfolge. Ich habe eine Animation gesehen und es am Silikonmodell geübt.
- **fast:** Datenblatt und Animation sind da, aber die Übung fehlt oder eine Angabe widerspricht sich.
- **nicht bereit:** Es gibt nur das Datenblatt, keine Animation und keine Übung.

**Für alle Zeilen gilt:** Solange das Praxislabor sagt „In Menschen … stichst du nie; das lernst du am Praxistag unter Anleitung“ (W1), fühle ich mich als Basis-Kunde bei keinem Piercing frei, an Menschen zu stechen.

| Piercing | Datenblatt | Animation | Stichübung | Urteil | Was fehlt |
|---|---|---|---|---|---|
| Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **bereit** | nur W1 |
| Upper Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **bereit** | Mindestalter: Gilt „Ohrlöcher (Lobe) ab 10“ oder „andere Piercings ab 14“? L2-3 sagt es nicht. |
| Helix | ✓ 18G, Snaptile, BCR 1,2 mm / 10 mm | ✓ | ✓ | **bereit** | Den Standard-Ring gibt es im Starterpaket nur unter „Außerdem“, ohne Menge. Im Übungsset ist ein BCR ohne Größe. |
| Tragus | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | – | **fast** | Keine Stichübung, obwohl das Silikonohr da ist. Schritt 10 „Röhrchen … mit der Klemmzange ein Stück herausziehen“ verträgt sich für mich schlecht mit „niemals ziehen“ (4.1). |
| Conch | ✓ 18G, Snaptile, Labret 1,2 × 9 | – | – | **nicht bereit** | Innere oder äußere Conch? Wie bekomme ich das Snaptile an die innere Ohrmuschel? Von vorn oder von hinten stechen, wo sitzt die Platte? |
| Nostril | ✓ 18G, Snaptile, Labret 1,2 × 7, Platte innen | ✓ | ✓ (freiwillig) | **bereit** | Das Mindestalter steht nicht im Datenblatt (nur über L3-2 „Nasenflügel = Knorpel“ → 18). Die Animation bietet Gazeklemme als zweite Klemme an (W7). |
| Septum | ✓ 18G, Septum-Zange, Hufeisen 1,2 / 8 mm | ✓ | – | **fast** | Keine Stichübung, obwohl die Silikonnase da ist. Die Septum-Zange steht im Starterpaket nur unter „Außerdem“ und ist nicht im Übungsset. Wie ertaste ich den Sweet Spot? |
| Augenbraue | ✓ 18G, Snaptile, Banane 1,2 × 12, vertikal, äußeres Drittel | – | – | **nicht bereit** | Steche ich von oben oder von unten? Wo sitzt die Kugel? Die Grafik sagt „oberflächlich“, das Datenblatt 8 mm Stichkanal. Es gibt kein Übungsmodell. |
| Labret | ✓ | ✓ | ✓ (freiwillig) | **bereit** | Die Animation bietet Gazeklemme als zweite Klemme an (W7). |
| Medusa / Monroe / Madonna | ✓ als Satz im Labret-Datenblatt | – | – | **fast** | Es steht nur „wie das Labret“. Gerade die Lage im Philtrum bzw. links oder rechts über der Oberlippe würde ich gern einmal gezeigt bekommen. |
| Zunge | ✓ 16G, Gazeklemme, Barbell Titan 1,6 × 20 | ✓ | ✓ (freiwillig) | **bereit** | Angezeichnet wird nur der obere Punkt. Markiere ich den Einstich unten auch? (4.1) |
| Bauchnabel | ✓ 16G, Gazeklemme, Banane PTFE 1,6 × 14 | ✓ | ✓ (freiwillig) | **bereit** | Animation und Übung bieten das Snaptile als Ersatz an. L7-4 sagt aber, beim Bauchnabel sei das Snaptile zu klein (W7). |
| Brustwarze | ✓ 16G, Gazeklemme, Barbell 1,6 × 16, horizontal | ✓ | – | **fast** | Keine Stichübung und kein Silikonmodell. Die Animation setzt die Punkte „neben der Brustwarze“, das Datenblatt „durch die Basis“ (W10). Auch hier wird ein Snaptile als Ersatz angeboten (W7). |

**Bilanz Gruppe A:**
- bereit: 7 (Lobe, Upper Lobe, Helix, Nostril, Labret, Zunge, Bauchnabel)
- fast: 4 (Tragus, Septum, Medusa/Monroe/Madonna, Brustwarze)
- nicht bereit: 2 (Conch, Augenbraue)

Bericht 4 hatte über alle Piercings gezählt: bereit 2, fast 11, nicht bereit 19.

**Sind die Gruppen B, C und D klar erkennbar?** Ja, weitgehend:
- L8-1 hat die Liste.
- Jedes Datenblatt beginnt den Hinweis mit „Gruppe B – erst, wenn …“, „Gruppe C – als Anfänger ablehnen“ oder „NICHT DURCHFÜHREN“.
- Dazu kommen L11-6 und L11-7.

**Vier Stellen verwischen das:**
- **Praxislabor, Stichübung „Industrial“:** Sie steht zwischen Helix und „Schmuck sichern“, ohne Hinweis „Gruppe B“. Als Laie halte ich das Industrial deshalb für ein Anfänger-Piercing.
- **Animationen `labor-rook` und `labor-christina`:** Sie tragen im Titel keinen Gruppen-Hinweis.
- **L2-7:** Hier soll ich ein Daith „als Schmuckpiercing stechen“, und „Ich lehne jedes Daith ab“ zählt als falsch (W11).
- **„Erst mit Erfahrung“** wird nirgends mit einer Zahl greifbar. AUSBILDER-ENTSCHEIDUNGEN Punkt 1 nennt „mindestens 50 Piercings aus Gruppe A“, im Kurs steht nur „sicher und ohne Komplikationen“.

---

## 3. Verbleibende Widersprüche

Gefunden habe ich **19**. W1 bis W4 und W16 bis W19 halte ich für die wichtigsten, weil sie den Stich selbst oder die Grundfrage „Darf ich Menschen stechen?“ betreffen.

| Nr. | Was gegen was | Stelle A (Zitat) | Stelle B (Zitat) |
|---|---|---|---|
| W1 | **Paket Basis und Menschen** | `kurs.js` Z. 438 (Startseite, Basis): „Fang erst an zu stechen, wenn du den Online-Kurs abgeschlossen und an den Silikonmodellen geübt hast. Und erst dann, wenn du dich sicher fühlst.“ `modul-11.js` L11-7 (Z. 142): „Im Paket Basis übst du vorher am Silikonmodell, bis du dich sicher fühlst.“ Dazu das Ziel des Ausbilders. | `praxislabor.js` Z. 10 (`sicherheit[0]`): „In Menschen oder Tiere stichst du nie; das lernst du am Praxistag unter Anleitung.“ Z. 12: „Der Online-Kurs und das Praxislabor ersetzen keine praktische Anleitung.“ Z. 506 (`stich.zuschauen`): „am Menschen stechen lernst du erst am Praxistag unter Anleitung.“ Z. 8 (`einleitung`): „Hier übst du die Handgriffe, die du am Praxistag brauchst.“ `kurs.js` Z. 804: „Das Zertifikat der Piercing Akademie erhältst du nach den Praxistagen im Studio.“ |
| W2 | **Sterile Handschuhe ab 4a, danach unsterile Arbeiten** | `modul-09.js` L9-2 Z. 33 (4a): „Bevor du den Arbeitsplatz vorbereitest: … frische, sterile Handschuhe anziehen. Die Handschuhe bleiben den ganzen Vorgang über an.“ Z. 34 (Schritt 5): „Währenddessen den Arbeitsplatz vorbereiten: Platz desinfizieren, Einmal-Unterlage hinlegen, … Kodan, Tücher und ein Treteimer stehen griffbereit …“. Ebenso `labor-ablauf` Schritt 2. `praxislabor.js` Aufgabe „Arbeitsplatz aufbauen“: Handschuhe an, dann „Foto von oben machen“. | `modul-09.js` Z. 43 (achtung): „Berührt ein Handschuh etwas Unsteriles, zum Beispiel Mülleimer, Telefon, Spiegel, Liege, Haare, Kleidung …, wechselst du ihn“. Den Platz desinfizieren, Flaschen hinstellen und das Handy anfassen ist aber unsteril. |
| W3 | **Rasieren mit sterilen Handschuhen** | `modul-09.js` Z. 38 (8a): „Bei Bedarf rasieren (Einmalrasierer) und danach erneut desinfizieren.“ Ein Handschuhwechsel wird nicht verlangt. | `modul-09.js` Z. 43: „… Haare … wechselst du ihn“. |
| W4 | **Sterilverpackung erst unmittelbar vor der Benutzung, Tray aber schon in Schritt 5** | `modul-09.js` Z. 34, erster Teil von Schritt 5 (also bevor der Kunde den Raum betritt): „darauf das Einmal-Instrumententray mit Kugelgreifer, Stift, Nadel, Klemmzange und Schere (von links) … Das Snaptile kommt oben über das Tray, der Ersteinsatz links daneben.“ | Derselbe Schritt, letzter Teil: „Sterilverpackungen öffnest du erst unmittelbar vor der Benutzung und legst den Inhalt ohne Berührung auf die sterile Unterlage oder ins Tray.“ Wann liegen Nadel, Snaptile und Ersteinsatz denn nun offen im Tray? |
| W5 | **Begleitperson** | `modul-04.js` L4-3 Z. 49 (merke): „… in einem abgegrenzten, ruhigen Raum, zu dem nur der Kunde und du Zutritt haben“. | `modul-02.js` L2-3 Z. 51: „Er [der Erziehungsberechtigte] … darf beim Stechen dabei sein.“ `modul-05.js` L5-8 Z. 208: „Ausnahme: Bei Minderjährigen darf der Erziehungsberechtigte dabei sein.“ |
| W6 | **Minderjährige: schriftlich oder persönlich?** | `modul-02.js` L2-3 Z. 51: „Bei unter 18-Jährigen kommt ein Erziehungsberechtigter immer persönlich mit.“ Checkliste „Einverständniserklärung vollständig?“: „Der Erziehungsberechtigte ist persönlich da“. | `modul-11.js` L11-6 F5 (Z. 131): „Ein 16-Jähriger kommt allein …“ → richtig: „Ohne schriftliche Einwilligung der Erziehungsberechtigten stichst du nicht“. Das klingt so, als dürfe er mit einem mitgebrachten Zettel allein gestochen werden. Ebenso L8-1 (Z. 21) und L11-6 (Z. 120): „Unter 18 nur mit schriftlicher Einwilligung“, ohne „persönlich“. |
| W7 | **Ein Standard je Datenblatt gegen zwei Klemmen in Animation und Übung** | `modul-08.js` L8-1 Z. 19: „Im Hinweis stehen … genau ein Standard der Akademie: … eine Klemme (oder freihand) … Andere Möglichkeiten stehen höchstens als ‚Alternative‘ dabei.“ Datenblätter Nostril und Labret: nur „Snaptile“. Bauchnabel, Brustwarze, Christina: nur „Gazeklemme“. `modul-07.js` L7-4 Z. 87: „die Gazeklemme nimmst du dort, wo das Snaptile zu klein ist, zum Beispiel bei Zunge, Bauchnabel und Brustwarze.“ | `animationen.js` Z. 1225 (Nostril) und Z. 1329 (Labret): „Statt des Snaptiles geht auch eine Gazeklemme“. Z. 1473 (Bauchnabel), Z. 1543 (Brustwarze), Z. 1605 (Christina): „Statt der Gazeklemme geht auch ein Snaptile“. `praxislabor.js` Z. 662, 685: „Snaptile oder Gazeklemme anlegen“; Z. 731: „Gazeklemme oder Snaptile über beide Punkte anlegen“. Dazu Z. 1225: „die Gazeklemme wird nach jedem Kunden sterilisiert und wiederverwendet“, aber L7-4: „als Einweg-Gazeklemme oder … autoklaviert“. |
| W8 | **Christina: Stichrichtung** | `modul-08.js` L8-16 Z. 235 (Datenblatt): „Vertikal in die Falte der oben zusammenlaufenden großen Schamlippen, Austritt am Venushügel.“ Die Nadel kommt also oben heraus. | `animationen.js` `labor-christina` Z. 1609: „Mit der 16G-Kanüle … von oben in den Spalt stechen“. Hier ist der Einstich oben. Schritt 9: Banane „von unten in das Röhrchen“. |
| W9 | **Christina: Länge und Überlänge** | Datenblatt Christina: „… so tief, dass zwischen den beiden Punkten etwa 14 mm Stichkanal entstehen“. Ersteinsatz „Banane PTFE 1,6 × 14 mm“. | L8-1 merke: „Bei Stäben gilt Länge = gemessener Stichkanal + etwa 4 mm“, bei 14 mm Kanal also 18 mm. L6-10: „stets eine Überlänge von etwa 4 mm“. `labor-christina` Schritt 2: Punkte „1 cm“ auseinander. Das passt zur 14-mm-Banane, aber nicht zum Datenblatt. |
| W10 | **Brustwarze: wo die Punkte sitzen** | `modul-08.js` Z. 193 (Datenblatt): „durch die Basis der Brustwarze, dort, wo sie in den Warzenhof übergeht … ihr Abstand ist die Breite der Brustwarze an der Basis.“ | `animationen.js` Z. 1539: „Einen Punkt links und einen rechts neben der Brustwarze anzeichnen“. „Neben“ lese ich als „im Warzenhof, außerhalb der Brustwarze“. |
| W11 | **Daith als Anfänger stechen?** | `modul-02.js` L2-7 Z. 135 (praxis): „Du stichst das Daith als Schmuckpiercing.“ Z. 140, F3: richtig „Ich verspreche nichts und steche es als Schmuckpiercing“, falsch „Ich lehne jedes Daith ab“. | `modul-08.js` L8-1: Daith gehört zu Gruppe B, „erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst“. |
| W12 | **Wie lange Hände einreiben (Quiz)** | `modul-05.js` L5-3 merke (Z. 87): „30 Sekunden nach der Einreibemethode EN 1500 einreiben, bis die Hände trocken sind“. Ebenso L9-2 Schritt 4a. | `modul-05.js` L5-3 F4 (Z. 93): „Wie lange wird eingerieben?“ → falsch: „Bis die Hände trocken sind, egal wie lange“. |
| W13 | **Messen nach Augenmaß (Quiz)** | `modul-09.js` L9-2 merke (Z. 44): „Ohne sterilen Messschieber misst du ohne Hautkontakt mit einem sterilen Lineal oder nach Augenmaß.“ | `modul-06.js` L6-10 F3 (Z. 187): „Womit misst du die Stelle für den Schmuck?“ → falsch: „Mit dem Augenmaß und dem Hautmarker“. |
| W14 | **Kamille** (der Eiswürfel aus Kamillentee ist ausgenommen) | `modul-10.js` L10-5 Z. 98: „Hausmittel wie Kamille, Teebaumöl oder Manukahonig sind nicht sicher belegt.“ F4 gleich. | `modul-10.js` L10-7 Z. 146 (wildes Fleisch): „Dehydrieren: Kochsalzlösung oder Kamillentee können helfen, es zurückzudrängen.“ |
| W15 | **Aufbereitung: „spülen“** (aus Bericht 4, offen) | `grafiken.js` Z. 261 bzw. `grafiken-text.js` (Grafik `kreislauf`): „3 Desinfizieren / spülen, trocknen“, Alt-Text „desinfizieren, spülen und trocknen“. | `modul-05.js` L5-15 und Checkliste „Instrumente aufbereiten“: „Im Ultraschallbad … reinigen und desinfizieren“ → „Gründlich trocknen“. Spülen kommt nicht vor. |
| W16 | **`vorlagen/checklisten.pdf` gegen `glossar-checklisten.js`** | `checklisten.pdf`, „Der Stich“: „Hände desinfizieren, Handschuhe anziehen“ steht erst nach dem Aufbau. Dann „Mit Hautantiseptikum (zum Beispiel Kodan) desinfizieren, Markierung nicht abwischen“. Kein Schritt „Klemme abnehmen“. „Nochmals mit Kodan einsprühen“. Weiter: „Bowie-Dick-Test am Autoklav (bei Vorvakuum täglich)“, „Bei Zungenpiercing: Eiswürfel aus Kamillentee“, „Desinfizieren und gründlich spülen“, „Volljährigkeit bestätigt (bei unter 18: Unterschrift …)“. | `glossar-checklisten.js` „Der Stich“: 4a vor dem Aufbau, „Nochmals mit einem Alkoholtupfer desinfizieren“, „Erst dann die Klemme … abnehmen“, „Mit Kodan einsprühen (nicht im Mund …)“. „Vor dem ersten Kunden“: Bowie-Dick „wie oft, steht in der Anleitung deines Geräts“. Pflegehinweise: „Bei Zunge und Lippe“. Glossar „Kodan“: „Vor dem Stich desinfizierst du die Haut nicht mit Kodan“. |
| W17 | **`vorlagen/hygieneplan-vorlage.pdf`** | Zeile „Haut des Kunden – vor dem Anzeichnen und vor dem Stich – Hautantiseptikum (z. B. Alkoholtupfer, Kodan)“. Zeile „Autoklav – täglich / halbjährlich / jährlich – Bowie-Dick- bzw. Helix-Test / Sporenprobe / Geräteprüfung“. | `modul-09.js` 9a: „Vor dem Stich wird die Haut immer mit Alkoholtupfern desinfiziert, nicht mit Kodan.“ `modul-05.js` L5-16: „Wie oft welche Prüfung fällig ist, steht in der Anleitung deines Geräts“. |
| W18 | **`vorlagen/pflegehinweise.pdf`** | Es fehlt: „Nach den 2 Wochen bis zur vollständigen Abheilung: einmal täglich … abspülen …; Chlorhexamed absetzen …“. Es fehlt das wasserdichte Wundpflaster. In der Abheilzeiten-Tabelle fehlen Septum, Nostril, Surface und die Intim-Ausnahmen. | `modul-10.js` L10-1 merke: „Die Vorlage ‚Pflegehinweise‘ im Bereich Vorlagen enthält alle Punkte oben zum Ausdrucken.“ L10-3: Tabelle mit Septum, Nostril, Surface und den Ausnahmen bei Intim. |
| W19 | **`vorlagen/uebungsvorlage.pdf`** | „Ins Silikonohr stichst du nur mit dem Übungsset (Paket Komplett)“. „Die Stichübungen gehören zum Paket Komplett“. „Ergänzungen der Akademie (7a, 8a, 9a, 13a)“. Im Protokoll fehlen die Stichübungen Nostril, Labret, Zunge und Bauchnabel. | `praxislabor.js` Z. 10: Stichübungen „in jedem Paket, auch im Paket Basis“. Aufgabe „ablauf“: „die vier Ergänzungen 4a, 8a, 9a, 13a“. `stich.aufgaben`: 11 Stichübungen. |

---

## 4. Unverständliches, Lücken, unfaire Quizfragen

### 4.1 Unverständlich

- **L9-2 Schritt 5 „Währenddessen“:** Das steht direkt hinter 4a („Bevor du den Arbeitsplatz vorbereitest: Händedesinfektion …“). Ich lese: während ich mir die Hände desinfiziere. Erst L9-2 F1 und `labor-ablauf` sagen: während der Kunde die Erklärung ausfüllt.
- **L9-2 Schritt 7, Taschenlampe:** „Die Lampe legst du vor 4a bereit oder fasst sie in einer Einweg-Schutzhülle an; sonst musst du danach die Handschuhe wechseln.“ Auch wenn ich sie vorher hinlege, fasse ich sie in Schritt 7 mit den sterilen Handschuhen an. Also hilft nur die Schutzhülle, oder?
- **Spiegel vor dem Stich:** Alle Animationen sagen „Mit dem Kunden im Spiegel abstimmen“ (Schritt 10). Laut L9-2 achtung ist der Spiegel unsteril. Wer hält ihn? Muss ich danach vor dem Stich die Handschuhe wechseln?
- **Was ist am Kunden „unsteril“?** Haare (8a), Kleidung (Bauchnabel, Brustwarze), Liege (Bauchnabel: „Dann legt sich der Kunde hin“), der Sweet Spot in der Nase (Septum „ertasten“) und Haargummis aus dem Starterpaket. Wann darf ich das mit den sterilen Handschuhen anfassen?
- **Ersteinsatz wählen und messen:** Schritt 7 sagt „den passenden Ersteinsatz wählen (Überlänge!)“. Gemessen wird laut merke aber erst zwischen 9 und 9a. L6-10 sagt außerdem „Miss die Stelle … bevor du den Ersteinsatz aus der Sterilverpackung nimmst.“ Wähle ich in Schritt 7 nur ungefähr und lege nach 9 die Länge fest?
- **Tragus Schritt 10:** „das Röhrchen hinten mit der Klemmzange ein Stück herausziehen“. Gleichzeitig steht überall fett „Schieben, niemals ziehen“. Ein Satz, dass sich das nur auf den Schmuck bezieht, würde helfen.
- **Zunge:** Angezeichnet wird nur „ein Punkt mittig auf die Zunge“. Der Einstich unten „vor dem Zungenbändchen, zwischen den Venen“ wird nicht markiert. Ist das Absicht?
- **Augenbraue:** Die Grafik `augenbraue` sagt „nur im äußeren Drittel und oberflächlich“. Das Datenblatt sagt „8 mm Stichkanal“ und „Horizontal ist es ein Surface-Piercing (Gruppe C)“. Für mich klingt „oberflächlich“ wie „Surface“.
- **Lobe-Animation Schritt 3:** „Die Markierungen liegen genau in seinen beiden Löchern.“ Überall sonst heißt es „Fenster“, so auch im Glossar „Fenster (Klemme)“.
- **Glitzerkugel:** „Glitzer 1,2 × 3 mm (Kugeldurchmesser 2,5 mm)“. Was ist dann die 3?
- **„Clips“:** Das Praxislabor sagt „In Teil 2 zeigen dir Clips, wie gestochen wird“. Zu sehen sind Animationen, darunter steht „Den echten Clip aus dem Studio gibt es bald“.
- **Titan oder PTFE:** Wann nehme ich was? Beim Bauchnabel und beim Christina steht PTFE, sonst nur „Titan oder PTFE“. Warum kein PTFE an der Zunge? (aus Bericht 3 und 4 weiter offen)

### 4.2 Lücken für das Ziel „Gruppe A sicher an Menschen“

- **Animationen fehlen** für Conch, Augenbraue und Medusa/Monroe/Madonna. Alle drei sind Gruppe A. Rook, Industrial und Christina (Gruppe B) haben dagegen eine.
- **Stichübungen fehlen** für Tragus, Conch, Septum, Augenbraue, Medusa/Monroe/Madonna und Brustwarze. Silikonohr und Silikonnase gibt es im Set, für Tragus, Conch und Septum wäre also nur der Text nötig.
- **Übungsmodelle fehlen** für Brust und Augenbraue/Gesicht (Set und Materialliste).
- **Übungsset passt nicht zu den Übungen:**
  - Der Schmuck ist weiter nur „drei Labrets, Klemmkugelring (BCR), Barbell 38 mm“. Für die Übungen Zunge, Bauchnabel und Septum fehlen Barbell 1,6 × 20, Banane 1,6 × 14 und Hufeisen. Für die Lippe fehlt ein Labret 1,2 × 10.
  - „Klemme (Snaptile oder Gazeklemme)“ ist nur eine. Die Zunge braucht die Gazeklemme, das Septum die Septum-Zange.
- **Starterpaket gegen Gruppe A:**
  - Der Standard-Ring für den Helix sowie Gazeklemme und Septumzange stehen nur unter „Außerdem“, ohne Menge.
  - Hufeisen 6 mm für das Smiley (Gruppe B) steht dagegen mit Menge drin.
  - 30 Snaptiles stehen gegen 50 Trays und 50 Hautmarker „einer pro Kunde“.
  - Die Vorschau in L11-5 nennt Gazeklemme und Septum-Zange gar nicht.
- **„Mit Erfahrung“** hat keine Zahl. AUSBILDER-ENTSCHEIDUNGEN Punkt 1 nennt „mindestens 50 Piercings aus Gruppe A … ohne Komplikationen abgeheilt“.
- **Mindestalter Upper Lobe:** `modul-02.js` hat nur „Ohrlöcher (Lobe) ab 10“ und „Andere Piercings ab 14“. Zu welcher Gruppe gehört das Upper Lobe? Beim Nostril steht die Antwort nur indirekt in L3-2 (Nasenflügel = Knorpel → 18).
- **Einverständnis-Muster (PDF):**
  - Es fehlt ein Feld „Erziehungsberechtigter persönlich anwesend, Ausweis geprüft“.
  - Es fehlt der Hinweis „mindestens 10 Jahre aufbewahren“.
  - Es fehlt die ausdrückliche Einwilligung in die Verarbeitung der Gesundheitsdaten, die L2-6 verlangt („Ihre Verarbeitung braucht eine ausdrückliche Einwilligung“). Im Muster steht nur ein Datenschutz-Hinweis.
- **Abheilzeit Medusa/Monroe/Madonna** fehlt in L10-3. Ich nehme an „wie Labret“, es steht aber nicht da.
- **Fotos:** Weiter gibt es nur ein Sammelfoto „Piercing-Zangen und Klemmen“ (L7-4). Ein Foto der Pinzette fehlt in der Galerie „Die Hilfswerkzeuge“. Snaptile, Gazeklemme und Septum-Zange sehe ich nirgends einzeln.

### 4.3 Unfaire oder missverständliche Quizfragen

| Fundstelle | Frage | Problem |
|---|---|---|
| `modul-05.js` L5-3 F4 | „Wie lange wird eingerieben?“, falsch: „Bis die Hände trocken sind, egal wie lange“ | Die merke derselben Lektion und 4a sagen „30 Sekunden … einreiben, bis die Hände trocken sind“ (W12). Besser: richtig „Mindestens 30 Sekunden bzw. die Einwirkzeit, bis die Hände trocken sind“; den Ablenker in „Nur ein paar Sekunden, bis es nicht mehr kalt ist“ ändern. |
| `modul-06.js` L6-10 F3 | „Womit misst du die Stelle?“, falsch: „Mit dem Augenmaß und dem Hautmarker“ | Laut L9-2 ist Augenmaß erlaubt (W13). Ablenker ändern, zum Beispiel in „Mit dem Nadelauffangrohr“ (steht schon da) und „Mit einem unsterilen Maßband auf der Haut“. |
| `modul-02.js` L2-7 F3 | Daith gegen Migräne → richtig: „steche es als Schmuckpiercing“ | Für einen Anfänger ist das laut L8-1 falsch, weil Daith Gruppe B ist (W11). |
| `modul-11.js` L11-6 F5 | 16-Jähriger allein → „Ohne schriftliche Einwilligung … stichst du nicht“ | Das klingt, als reiche die Unterschrift. L2-3 verlangt „immer persönlich“ (W6). |
| `modul-05.js` L5-8 F1 | „Wer darf sich … aufhalten?“ → „Nur der Piercer und der Kunde“ | Die Ausnahme für Erziehungsberechtigte steht nur in der Erklärung. Besser: „Piercer und Kunde, bei Minderjährigen auch der Erziehungsberechtigte“. |

Alle Quizprobleme aus Bericht 4 sind behoben (siehe 5.2).

---

## 5. Abgleich mit Bericht 4

### 5.1 Widersprüche W1–W26 aus Bericht 4

| Bericht 4 | Thema | Stand |
|---|---|---|
| W1 | Paket Basis und Menschen | **teilweise**: Startseite und neue L11-7 sind klar, das Praxislabor widerspricht weiter (W1 neu) |
| W2 | Reihenfolge Abwurf/Klemme | **behoben** (Modul 9, alle Animationen, Praxislabor, Checkliste, Quiz) |
| W3 | Zunge Stichrichtung | **behoben** |
| W4 | Septum Kanüle | **behoben** (18G überall) |
| W5 | Christina Kanüle | **behoben** (16G); neu: Richtung und Länge (W8, W9) |
| W6 | Chlorhexamed vor Mundpiercings | **behoben** |
| W7 | Zunge Alkoholtupfer | **behoben** |
| W8 | 9a in Animationen und Übungen | **behoben** |
| W9 | 4a im Praxislabor | **behoben**; neu: 4a gegen unsterile Arbeiten danach (W2) |
| W10 | „Hautantiseptikum“ | **behoben** im Kurs; steckt aber noch in `checklisten.pdf` und `hygieneplan-vorlage.pdf` (W16, W17) |
| W11 | Handschuhe und Mülleimer | **behoben** (Regel in L5-3, L9-2, Quiz); neu: W2, W3 |
| W12 | Messschieber steril | **behoben** |
| W13 | Glossar Antisepsis | **behoben** |
| W14 | Hautmarker-Menge | **behoben** (50) |
| W15 | Kodan Helix/Industrial/Zunge | **behoben** |
| W16 | Eiswürfel Zunge/Lippe | **behoben** im Kurs; `checklisten.pdf` noch alt (W16 neu) |
| W17 | Pflaster eventuell/immer | **behoben** |
| W18 | Kamille | **teilweise**: Eiswürfel bleibt (Ausnahme), L10-5 gegen L10-7 bleibt (W14) |
| W19 | Abheilzeit Intim/Frenulum | **behoben**; `pflegehinweise.pdf` noch alt (W18) |
| W20 | Conch und Punch | **behoben** |
| W21 | Industrial Instrument | **behoben** |
| W22 | Dermal Anchor | **behoben** |
| W23 | Aufbereitung „spülen“ | **offen** (W15) |
| W24 | Traguszange/Tragusklemme | **behoben** |
| W25 | 14G | **behoben** |
| W26 | Glitzer am Ersteinsatz | **behoben** |

**Bilanz:** 23 behoben, 2 teilweise, 1 offen. Drei der behobenen (W10, W16, W19) sind nur in der App behoben; in den PDFs stehen sie noch.

### 5.2 Änderungsliste 1–45 aus Bericht 4

| Nr. | Punkt | Stand |
|---|---|---|
| 1 | Paket Basis und Menschen | teilweise (Praxislabor) |
| 2 | Anfänger-Liste A–D | behoben |
| 3 | Standard je Datenblatt | behoben (Animationen bieten aber Alternativen, W7) |
| 4 | Animation je Anfänger-Piercing | teilweise: Conch, Augenbraue, Medusa/Monroe/Madonna fehlen |
| 5 | Stichübung je Animation, Modelle, Übungsschmuck | offen |
| 6 | Reihenfolge Abwurf/Klemme | behoben |
| 7 | 9a überall | behoben |
| 8 | 4a im Praxislabor | behoben |
| 9 | „Hautantiseptikum“ und Quiz L9-2 | behoben (PDFs offen) |
| 10 | Zunge und Mund | behoben |
| 11 | Kodan Helix/Industrial | behoben |
| 12 | Handschuhe bei Verschmutzung | behoben (Folgeproblem W2/W3) |
| 13 | Messschieber | behoben |
| 14 | L9-2 Schritt 5 umformulieren | teilweise: Klemmzange, Abwurf, Sterilverpackung, Schutzkappe ✓; „Währenddessen“ bleibt; W4 neu |
| 15 | Daith „biegen“ | behoben |
| 16 | Prinz Albert | behoben |
| 17 | Christina | teilweise: Standard, Greiftest und Glossar ✓; Richtung und Länge widersprüchlich (W8, W9) |
| 18 | Zunge kürzen | behoben |
| 19 | Ringgrößen | behoben |
| 20 | Medusa/Monroe/Madonna | behoben im Datenblatt (Animation fehlt, siehe 4) |
| 21 | Brustwarze, Augenbraue | behoben im Datenblatt |
| 22 | Conch/Punch | behoben |
| 23 | Surface/Dermal Anchor | behoben |
| 24 | Abheilzeiten | behoben (PDF offen) |
| 25 | Mindestalter | teilweise: Upper Lobe unklar |
| 26 | Begleitperson | teilweise: L2-3 und L5-8 ✓, L4-3 nicht (W5) |
| 27 | 14G | behoben |
| 28 | Hautmarker | behoben |
| 29 | Glitzer | behoben |
| 30 | Bezugsquelle Trays/Kochsalz | behoben (nach Entscheidung: „verschiedene Händler, Preise selbst vergleichen“) |
| 31 | Materialliste vor der Simulation | behoben (Vorschau in L11-5) |
| 32 | Starterpaket: Mengen Septum-Zange, Gazeklemme, BCR | offen (Barbell „Zunge: kein PTFE“ ✓) |
| 33 | Quiz L9-2 F3/F7 | behoben |
| 34 | Quiz L5-3 F5 | behoben |
| 35 | Generator fragt Standard ab | behoben |
| 36 | `fragen-generiert.js` neu | behoben |
| 37 | Quiz L7-3 F2 | behoben |
| 38 | Glossar Antisepsis | behoben |
| 39 | Eiswürfel | behoben |
| 40 | Pflaster | behoben |
| 41 | Kamille | teilweise (W14) |
| 42 | Grafik `kreislauf` | offen (W15) |
| 43 | Traguszange | behoben |
| 44 | Sammelpunkt aus Bericht 3 | teilweise: Pflege nach 2 Wochen ✓, Eisspray ✓, Lektion „Wie geht es weiter?“ ✓; Titan/PTFE wann, Fotos je Zange, Pinzetten-Foto, L5-2/5-5/5-6, echte Clips offen |
| 45 | Taschenlampe in Schritt 7 | behoben (Satz zur Lampe aber unklar, siehe 4.1) |

**Bilanz: 34 behoben, 8 teilweise, 3 offen.** Bericht 4 hatte 21 / 9 / 13.

**Neu seit Bericht 4 (eingeschleppt oder jetzt erst sichtbar):**
- W2 bis W4: Handschuh-Regel gegen Ablauf, Zeitpunkt der Sterilverpackung
- W5 und W6: Begleitperson, schriftlich oder persönlich
- W7: zwei Klemmen
- W8 bis W10: Christina, Brustwarze
- W11 bis W13: Daith, Einreiben, Augenmaß
- W16 bis W19: veraltete PDFs

---

## 6. Konkrete Änderungsliste nach Wichtigkeit

`[Ausbilder]` steht nur dort, wo AUSBILDER-ENTSCHEIDUNGEN.md die Frage noch nicht beantwortet. Alles andere lässt sich direkt umsetzen.

### A. Muss vor dem Verkauf geändert werden

1. **Vorlagen-PDFs neu erzeugen** (W16–W19), `kurs-prototyp/vorlagen/`:
   - `checklisten.pdf` 1:1 aus `glossar-checklisten.js` erzeugen (4a zuerst, 9a mit Alkoholtupfer, Nadel → Abwurf → Klemme ab, Kodan nur danach und nicht im Mund, Bowie-Dick nach Anleitung, Eiswürfel bei Zunge und Lippe, kein „spülen“).
   - `hygieneplan-vorlage.pdf`, Zeile „Haut des Kunden“: „Alkoholtupfer, vor dem Anzeichnen und nach dem Anzeichnen (9a); Kodan erst nach dem Einsetzen“. Zeile „Autoklav“: „nach Anleitung des Geräts und Vorgabe des Gesundheitsamts“.
   - `pflegehinweise.pdf`: alle Punkte aus L10-1 übernehmen (Nach-2-Wochen-Pflege, wasserdichtes Pflaster) und die volle Tabelle aus L10-3.
   - `uebungsvorlage.pdf`: „Stichübungen in jedem Paket, nur ins Silikon“, „4a, 8a, 9a, 13a“, alle 11 Stichübungen im Protokoll.
   - `einverstaendniserklaerung-muster.pdf`: Ankreuzfeld „Erziehungsberechtigter persönlich anwesend, beide Ausweise geprüft“, eine eigene ausdrückliche Einwilligung in die Verarbeitung der Gesundheitsdaten und die Aufbewahrung von mindestens 10 Jahren.
   - Am besten die PDFs künftig aus den JS-Daten erzeugen, damit sie nicht wieder auseinanderlaufen.
2. **W1 schließen** (`praxislabor.js`, `kurs.js`). Die Entscheidung steht schon in AUSBILDER-ENTSCHEIDUNGEN Punkt 17 und in L11-7.
   - `einleitung` (Z. 8): „Hier übst du die Handgriffe, die du am Praxistag brauchst“ → „Hier übst du die Handgriffe, bevor du am Menschen stichst.“
   - `sicherheit[0]` (Z. 10): „…; das lernst du am Praxistag unter Anleitung“ → „Am Menschen stichst du erst nach dem Kurs: im Paket Basis, wenn du alle Stichübungen geschafft hast und dich sicher fühlst, nur Gruppe A (Modul 11, ‚Wie geht es nach dem Kurs weiter?‘); mit Paket Praxis oder Komplett zuerst am Praxistag unter Aufsicht.“
   - `sicherheit[2]` (Z. 12) streichen oder ersetzen durch „Ein Praxistag mit Anleitung ist der sicherste Weg; im Paket Basis übst du dafür besonders gründlich am Silikon.“
   - `stich.zuschauen` (Z. 506), `stich.einleitung` (Z. 505), `einkauf.selbst`/`prototyp` (Z. 330/331) und Materialliste Z. 345: „nie in Menschen“ jeweils auf „im Praxislabor nur ins Silikon“ ändern.
   - `kurs.js` Z. 804: Satz zum Zertifikat ergänzen: „Im Paket Basis bestätigt dir diese Bescheinigung den Online-Teil; das Zertifikat gibt es mit Praxistag.“
3. **Ablauf und Handschuh-Regel in Einklang bringen** (W2, W3), `modul-09.js` L9-2, `animationen.js` `labor-ablauf` Schritt 2, `praxislabor.js` Aufgabe „Arbeitsplatz aufbauen“, Checkliste „Der Stich“:
   - Schritt 5 aufteilen. Zuerst, noch ohne Handschuhe: Platz desinfizieren, Einmalunterlage hinlegen, Kodan, Tücher, Treteimer, Abwurfbehälter, Taschenlampe (in Schutzhülle) und Spiegel hinstellen. Dann 4a. Dann nur noch Sterilgut (Tray, Snaptile, Ersteinsatz) ablegen. So steht 4a weiter „vor dem Aufbau des sterilen Arbeitsplatzes“.
   - Praxislabor Aufgabe 1, Schritt 5: „Foto von oben machen“ → „Handschuhe ausziehen, dann Foto machen“.
   - Spiegel: „Den Spiegel hält der Kunde selbst; du fasst ihn mit den sterilen Handschuhen nicht an.“
   - Rasur (8a) mit Handschuhen: Gilt das Anfassen der Haare an der Stichstelle beim Rasieren als Ausnahme, oder werden danach die Handschuhe gewechselt? Gleiche Frage für Kleidung hochhalten (Bauchnabel), Hinlegen auf die Liege und Sweet Spot in der Nase ertasten. Ein Satz in L9-2 achtung. `[Ausbilder]`
4. **Sterilverpackung und Tray** (W4), `modul-09.js` Schritt 5: „In Schritt 5 legst du die verpackten Sterilteile bereit. Tray, Kanüle, Snaptile und Ersteinsatz öffnest du erst nach Schritt 10, unmittelbar vor Schritt 11.“ Das folgt aus AUSBILDER-ENTSCHEIDUNGEN Punkt 5. Wenn das Einmal-Tray schon in Schritt 5 offen liegen soll: `[Ausbilder]`
5. **Eine Klemme je Piercing** (W7), `animationen.js` Z. 1225, 1329, 1473, 1543, 1605 und `praxislabor.js` Z. 658/662, 681/685, 727/731, 363, 513:
   - „Statt des Snaptiles geht auch eine Gazeklemme“ bzw. „Statt der Gazeklemme geht auch ein Snaptile“ streichen. In den Übungen nur die Standard-Klemme nennen.
   - Soll die Gazeklemme bei Nostril und Labret Alternative bleiben, gehört „Alternative: Gazeklemme“ ins Datenblatt.
   - Beim Bauchnabel und bei der Brustwarze widerspricht das Snaptile L7-4 („zu klein“), dort also auf jeden Fall streichen.
   - Z. 1225/1329 „wird … sterilisiert und wiederverwendet“ → „als Einweg-Gazeklemme oder nach jedem Kunden autoklaviert“.
6. **Christina** (W8, W9), `modul-08.js` Z. 235 und `animationen.js` `labor-christina`:
   - Einstich oben am Venushügel oder unten in der Falte? Datenblatt und Animation angleichen.
   - Greiftest „etwa 14 mm Stichkanal“ zur Banane 14 mm passend machen: entweder „etwa 10 mm Stichkanal (Banane 14 mm)“ oder Standard „Banane 1,6 × 18 mm“.
   - `[Ausbilder]`, weil AUSBILDER-ENTSCHEIDUNGEN Punkt 14 beide Zahlen nebeneinander stehen hat.

### B. Damit sich Gruppe A „bereit“ anfühlt

7. **Animationen ergänzen** (`animationen.js`) für Conch, Augenbraue und Medusa/Monroe/Madonna. Kanüle, Klemme und Ersteinsatz stehen schon im Datenblatt. Neu festzulegen sind nur Stichrichtung und Schmuckseite:
   - Conch: innere oder äußere als Standard, von vorn oder hinten, Platte hinten?
   - Augenbraue: von unten nach oben, Kugeln oben und unten?
   - Medusa: von außen, Platte innen, steht schon im Datenblatt.
   - `[Ausbilder]` nur für Conch und Augenbraue.
8. **Stichübungen ergänzen** (`praxislabor.js` `stich.aufgaben`): Tragus, Conch und Septum (Silikonohr und Silikonnase sind im Set), Augenbraue, Medusa/Monroe/Madonna und Brustwarze. Für die beiden letzten braucht es ein Silikon-Gesicht und eine Silikon-Brust in `einkauf.liste` und `stich.set`. `[Ausbilder]` nur für die zusätzlichen Modelle.
9. **Übungsset an die Übungen anpassen** (`praxislabor.js` Z. 513 und die Materialliste), für die Paket-Komplett-Kalkulation `[Ausbilder]`:
   - Labret 1,2 × 10, Barbell Titan 1,6 × 20, Banane PTFE 1,6 × 14, Banane 1,2 × 12, Barbell 1,6 × 16, Hufeisen 1,2 / 8 mm, BCR 1,2 / 10 mm
   - je ein Snaptile, eine Gazeklemme und eine Septum-Zange
10. **Starterpaket** (`abschluss.js`, `modul-11.js` L11-5), Mengen `[Ausbilder]`:
    - BCR 1,2 mm / 10 mm (Helix, Gruppe A) mit Menge in die Gruppe „Ersteinsätze“
    - Gazeklemme und Septumzange mit Menge in die Werkzeuge
    - Snaptiles auf 50 (wie Trays und Marker)
    - Die Vorschau in L11-5 um Gazeklemme, Septumzange und BCR ergänzen.
11. **Gruppen-Hinweise:**
    - Praxislabor Stichübung „Industrial“: Titel „Industrial (Gruppe B: erst mit Erfahrung)“. Am besten ans Ende der Liste.
    - Animationstitel `labor-rook` und `labor-christina` um „(Gruppe B)“ ergänzen.
    - In L8-1 die Faustregel aus AUSBILDER-ENTSCHEIDUNGEN Punkt 1 übernehmen: „Erfahrung heißt: mindestens 50 Piercings aus Gruppe A, ohne Komplikationen abgeheilt.“
12. **Brustwarze** (W10), `animationen.js` Z. 1539: „Einen Punkt links und einen rechts an der Basis der Brustwarze, dort, wo sie in den Warzenhof übergeht, auf gleicher Höhe anzeichnen.“

### C. Widersprüche in Texten und Quiz

13. **Begleitperson** (W5), `modul-04.js` L4-3 Z. 49: „… zu dem nur der Kunde und du Zutritt haben (bei Minderjährigen auch der Erziehungsberechtigte)“.
14. **Minderjährige persönlich** (W6): In `modul-08.js` L8-1 (Z. 21), `modul-11.js` L11-6 (Z. 120) und L11-6 F5 nach „schriftlicher Einwilligung“ ergänzen: „; ein Erziehungsberechtigter ist persönlich dabei“. F5 richtig: „Er kommt mit einem Erziehungsberechtigten wieder, der vor Ort unterschreibt“.
15. **Daith** (W11), `modul-02.js` L2-7 praxis und F3: „Du versprichst nichts. Als Anfänger verweist du das Daith (Gruppe B) an einen erfahrenen Piercer; mit Erfahrung stichst du es als Schmuckpiercing.“ Richtige Antwort entsprechend, den Ablenker „Ich lehne jedes Daith ab“ ersetzen.
16. **L5-3 F4** (W12) und **L6-10 F3** (W13) wie in 4.3 umformulieren.
17. **L5-8 F1:** richtige Antwort „Piercer und Kunde; bei Minderjährigen auch der Erziehungsberechtigte“.
18. **Kamille** (W14), `modul-10.js` L10-7 Z. 146: „oder Kamillentee“ streichen, oder in L10-5 schreiben „Kamille als Umschlag oder Salbe ist nicht belegt; Eiswürfel aus Kamillentee siehe Modul 9“. `[Ausbilder]`, weil die Entscheidung bisher nur den Eiswürfel betrifft.
19. **Grafik `kreislauf`** (W15), `grafiken.js` Z. 261 und `grafiken-text.js`: „spülen“ streichen, passend zu L5-15 und der Checkliste, oder „spülen“ in L5-15 und der Checkliste ergänzen. `[Ausbilder]`
20. **Mindestalter Upper Lobe** (`modul-02.js` L2-3): in die Liste schreiben, ob das Upper Lobe unter „Ohrlöcher (Lobe)“ oder unter „andere Piercings“ fällt. `[Ausbilder]` Ins Datenblatt Nostril „Knorpel: ab 18 (Modul 2)“ schreiben; das folgt schon aus L3-2.

### D. Klarheit

21. L9-2 Schritt 5: „Währenddessen“ → „Während der Kunde die Einverständniserklärung ausfüllt“.
22. L9-2 Schritt 7: „Die Lampe fasst du nur in einer Einweg-Schutzhülle an; sonst wechselst du danach die Handschuhe.“ Den Teil „vor 4a bereitlegen“ als Zusatz lassen, aber nicht als Ersatz für die Hülle.
23. L9-2 Schritt 7 und L6-10 praxis: „In Schritt 7 wählst du die Schmuckart; die genaue Länge legst du nach dem Messen (zwischen 9 und 9a) fest, erst dann öffnest du die Verpackung.“
24. `labor-tragus` Schritt 10: Satz ergänzen: „Das Röhrchen darfst du ziehen; den Schmuck schiebst du immer.“
25. `labor-zunge` Schritt 2 und Stichübung Zunge: sagen, ob der Einstich unten mitmarkiert wird. `[Ausbilder]`
26. Grafik `augenbraue`: „nur im äußeren Drittel und oberflächlich“ → „nur im äußeren Drittel, etwa 8 mm Stichkanal“.
27. `labor-lobe` Schritt 3: „in seinen beiden Löchern“ → „im Fenster“.
28. `abschluss.js` Glitzerkugeln: Angabe „1,2 × 3 mm (Kugeldurchmesser 2,5 mm)“ auflösen.
29. L10-3: Zeile „Medusa, Monroe, Madonna: wie Labret, ca. 1 bis 2 Monate“.
30. Praxislabor: „Clips“ → „Animationen (der echte Clip folgt)“, solange es keine Clips gibt.
31. Aus Bericht 3 und 4 weiter offen: Titan oder PTFE wann, und warum kein PTFE an der Zunge (L6-6) `[Ausbilder]`; Fotos je Zange und Pinzetten-Foto (L7-4, L7-5); L5-2, L5-5 und L5-6 zusammenlegen; echte Clips.
