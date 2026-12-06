# Laien-Test 7: Online-Kurs „Fahrschule“ der Piercing Akademie

Testperson: absoluter Laie. Ich kenne Piercen nur von der Ohrlochpistole beim Juwelier. Ich habe die Fahrschule gekauft und will danach selbst Menschen stechen, und zwar alle Piercings der Gruppe A, nicht nur das Ohrläppchen.

**Was ich durchgearbeitet habe (nur Deutsch):**
- Module 1 bis 11 mit allen Lektionsfragen
- die erzeugten Zusatzfragen (`fragen-generiert.js`, nur gelesen)
- Glossar und alle Checklisten (`glossar-checklisten.js`)
- Praxislabor mit Materialliste, Übungsset, Trocken- und allen 17 Stichübungen (`praxislabor.js`), auch die neuen Übungen Tragus, Conch, Augenbraue, Brustwarze, Septum und Medusa/Monroe/Madonna
- die Texte aller 19 Animationen (`animationen.js`)
- die deutschen Grafiktexte (`grafiken-text.js`)
- Abschluss-Seite und Starterpaket (`abschluss.js`)
- die deutschen Texte in `kurs.js` und `inhalte/ui.js`
- `AUSBILDER-ENTSCHEIDUNGEN.md`
- die fünf Vorlagen-PDFs in `kurs-prototyp/vorlagen/` (mit `pdftotext`)

**App-Prüfung mit Playwright** (`index.html?lang=de` über einen lokalen HTTP-Server, `#alles`): Übersicht, Modul 8 und 9, Lektionen L8-1, L8-3, L8-5, L8-7, L8-8, L8-9, L8-10, L8-12, L8-13, L9-2, L9-3, L10-1, L10-2, L10-6, L11-5, L11-7, L5-13, L7-6, L1-4, Modulprüfung 8 und 9, Praxislabor, Materialliste, Glossar, Checklisten, Prüfungssimulation, Fehler-Training, „Geschafft“ und Bescheinigung. Alle Seiten laden. Alle 17 Animationen im Praxislabor habe ich Schritt für Schritt durchgeklickt (jeder Schritt hat eine Grafik), dazu Bildschirmfotos von Conch, Augenbraue, Medusa, Upper Lobe, Helix, Brustwarze und `labor-ablauf` angesehen. Die Tondateien von Conch, Augenbraue, Medusa, Upper Lobe und Helix habe ich im Browser geladen: alle spielbar. Für alle 19 Animationen gibt es genau so viele mp3 wie Schritte. Auf dem Handy (390 px breit) läuft keine Seite über den Rand; nur die Grafik „Der Stich“ in L9-3 ist breiter, liegt aber in einem eigenen, seitlich scrollbaren Feld (gewollt).

**Konsolenfehler:** 0. Keine fehlgeschlagenen Anfragen, keine fehlenden Dateien.

**Nicht gelesen:** `buch/`, `stimme-privat/`, `inhalte/en`, `inhalte/es`. `werkzeuge/fragen-erzeugen.js` habe ich weder ausgeführt noch geladen.

**Wie Fundstellen angegeben sind** (wie in Bericht 5 und 6):
- „L9-2“ heißt Modul 9, Lektion 2, gezählt wie in der App ab 1.
- Erzeugte Fragen stehen mit ihrem Schlüssel aus `fragen-generiert.js`: „8-6“ heißt Modul 8, Lektionsindex 6 ab 0.
- Zeilenangaben („Z.“) beziehen sich auf die Quelldatei.
- Bei Animationen nenne ich die Id und den Schritt, gezählt wie in der App ab 1.

**Was ich nicht als Fehler melde:**
- Die festen Regeln des Ausbilders (Alkoholtupfer vor dem Stich, nach dem Anzeichnen „nochmals“ mit Alkohol tupfen, Kodan erst danach, Mund mit Chlorhexamed; Handschuhe vor dem Aufbau und den ganzen Vorgang an; Aufbau des Arbeitsplatzes; Kugeln mit Kodan; Reihenfolge Nadel → Abwurf → Klemme ab → Ansatz ab, Schmuck schieben; Tragus-Röhrchen herausziehen; Helix mit Klemmkugelring; Mindestalter wie in `modul-02.js`; Eiswürfel aus Kamillentee; keine Händlernamen für Trays und Kochsalzlösung; Snaptile ist eine durchsichtige Plastikpinzette).
- Die Gruppen A bis D und dass Gruppe B erst nach sicherem Stechen der Gruppe A kommt.
- Dass „mit Erfahrung“ keine feste Zahl hat. Das ist jetzt eine bewusste Entscheidung (AUSBILDER-ENTSCHEIDUNGEN Z. 28: „Eine feste Zahl gibt die Akademie bewusst nicht vor“).
- Dass die Animationen schematisch sind und die echten Clips später kommen.

---

## 1. Gesamteindruck und Note

Seit Bericht 6 ist der Kurs nochmals klar besser geworden. Alle sieben Widersprüche aus Bericht 6 sind behoben. Die drei großen Punkte, die mir für eine 1 gefehlt haben, sind erledigt.

**Was jetzt stimmt:**
- **Autoklav:** L11-7, L11-5 und das Starterpaket sagen jetzt dasselbe: Schere, Klemmzangen, Septumzangen, Kugelgreifer, Nadelauffangrohr und Ringzangen sind wiederverwendbar, also „nur mit Autoklav ab dem ersten Kunden; sonst sterile Einwegware nutzen“. Damit weiß ich: Ohne Autoklav kaufe ich Einweg-Instrumente.
- **Knorpel und Leitungswasser:** L10-1, Checkliste und Pflegehinweise-PDF sagen jetzt: Bei Knorpelpiercings „nur sterile Kochsalzlösung, nicht mit Leitungswasser abspülen“. Das passt zu L10-6 (Pseudomonas).
- **Schwimmen:** überall gleich: „möglichst nicht baden, schwimmen …; lässt sich Schwimmen nicht vermeiden, mit wasserdichtem Wundpflaster“ (L10-1, Datenblatt Bauchnabel, Checkliste, PDF).
- **Stichübungen:** Tragus, Conch (innen und außen), Augenbraue und Brustwarze (am Übungspad), Septum und Medusa/Monroe/Madonna sind neu. Jetzt hat jedes Piercing der Gruppe A Datenblatt, Animation und Stichübung.
- **Übungsset:** passt jetzt genau zu den Übungen: Snaptiles, Gazeklemmen, Septum-Zange, Pinzette, Übungspad und 18 Schmuckstücke mit Maß und Zweck („5 Labrets 1,2 × 8 mm (3 für Upper Lobe, je 1 für Lobe und Tragus)“ usw.).
- **Einmal-Instrumententray:** Ein Wort im ganzen Kurs, und L9-2 sagt jetzt: „Das Tray ist leer; du legst die sterilen Instrumente hinein.“
- **Datenblätter:** Conch „Standard ist die innere Conch“, Augenbraue „Brauenhaare nicht rasieren, nur glatt streichen“, Monroe/Madonna „etwa über dem Eckzahn, zwischen Philtrum und Mundwinkel“ und Lippenbändchen prüfen.
- **Ton:** Conch, Augenbraue und Medusa sind vertont. 0 Konsolenfehler.
- **Kleinigkeiten aus Bericht 6:** „Fenster“ statt „Loch“, Spiegel erst nach dem Messen beim Upper Lobe, „nur ins Silikonohr“ aus `labor-helix` gestrichen, „Animationen“ statt „Clips“, „Stichübungen am Silikonmodell“, Zertifikat im Paket Basis, Hygieneplan „wischdesinfizieren“, Mengen im Starterpaket, Prinz Albert „nachgeschoben“, Christina mit 18-mm-Banane, „hinter der Conch liegt nichts“ gestrichen.

**Was mich noch stört, nach Wichtigkeit:**

1. **Knorpelpflege: „nur sterile Kochsalzlösung“ oder auch Prontolind?** (W1) Die neue Regel sagt „nur sterile Kochsalzlösung“, an sechs anderen Stellen steht „Prontolind auch am Knorpel“. Die Kundin bekommt beides auf demselben Blatt.
2. **Tray-Aufbau in Schritt 5 widerspricht sich selbst** (W2): Lege ich die Instrumente hinein oder bleiben sie verpackt? Liegen die Kugeln schon offen im Fach?
3. **Mehrweg-Kennzeichnung unvollständig** (W3): Messschieber, Einführhilfen und Pinzette müssen steril sein, sind aber im Starterpaket nicht als „wiederverwendbar – nur mit Autoklav“ markiert.
4. **Aufbereitung: drei Wege in L11-7, nur ein Weg in Hygieneplan, L5-16 und Checkliste** (W4).
5. **Übungsmodelle** (W5, W6): Das Übungspad fehlt im Starterpaket, und sechs Stichübungen sind im Paket Basis „freiwillig“, obwohl ich im Paket Basis erst nach dem Üben „an den Silikonmodellen“ Menschen stechen darf.

**Note: 1– (sehr gut, mit kleinen Abzügen).**
- Als Wissenskurs ist er jetzt sehr gut. Was mir in Bericht 6 für die 1 gefehlt hat (Autoklav, sechs Stichübungen mit passendem Übungsset, Ton), ist erledigt.
- Für eine glatte 1 fehlen: eine eindeutige Knorpel-Pflegeregel auf dem Kundenblatt (W1) und ein widerspruchsfreier Schritt 5 (W2). Der Rest ist Feinschliff.

---

## 2. Fühle ich mich bereit? Gruppe A je Piercing

**Legende** (wie in Bericht 5 und 6):
- **bereit:** Ich kenne Stelle, Kanüle, Klemme, Schmuck, Richtung und Reihenfolge. Ich habe eine Animation gesehen und es am Silikonmodell geübt.
- **fast:** Datenblatt und Animation sind da, aber die Übung fehlt oder eine Angabe ist unklar.
- **nicht bereit:** Es gibt nur das Datenblatt, keine Animation und keine Übung.

**Für alle Zeilen gilt:** Die Autoklav-Frage aus Bericht 6 ist geklärt. Ohne Autoklav brauche ich sterile Einweg-Instrumente; welche und wie viele, muss ich selbst herausfinden (siehe 4.2).

| Piercing | Datenblatt | Animation | Stichübung | Urteil | Was fehlt |
|---|---|---|---|---|---|
| Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **ja, bereit** | nichts |
| Upper Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8, ab 14 | ✓ | ✓ | **ja, bereit** | nichts; Spiegel kommt jetzt nach dem Messen |
| Helix | ✓ 18G, Snaptile, BCR 1,2 / 10 mm | ✓ | ✓ | **ja, bereit** | Pflegehinweis: nach 2 Wochen Prontolind erlaubt oder nicht (W1)? |
| Tragus | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ neu | **ja, bereit** | nichts; die Übung trainiert genau das Wegbiegen und „Spitze tritt hinten nur knapp aus“ |
| Conch | ✓ 18G, Snaptile, Labret 1,2 × 9, Standard innen | ✓ | ✓ neu (innen und außen) | **ja, bereit** | Pflege wie Helix (W1) |
| Nostril | ✓ 18G, Snaptile, Labret 1,2 × 7, Platte innen, ab 18 | ✓ | ✓ (freiwillig) | **ja, bereit** | Übung im Paket Basis freiwillig (W6). Gilt die Knorpel-Pflegeregel auch für den Nasenflügel (4.1)? |
| Septum | ✓ 18G, Septum-Zange, Hufeisen 1,2 / 8 mm | ✓ | ✓ neu (freiwillig) | **ja, bereit** | Übung im Paket Basis freiwillig (W6). Den Sweet Spot ertasten lerne ich an der Silikonnase nur bedingt. |
| Augenbraue | ✓ 18G, Snaptile, Banane 1,2 × 12, von unten, nicht rasieren | ✓ | ✓ neu (Übungspad) | **ja, bereit** | Übungspad fehlt im Starterpaket (W5). Banane in der Animation weiter gerade gezeichnet (5.). |
| Labret | ✓ 18G, Snaptile, Labret 1,2 × 10 | ✓ | ✓ (freiwillig) | **ja, bereit** | wie Nostril: Übung freiwillig |
| Medusa / Monroe / Madonna | ✓ im Labret-Datenblatt, Lage jetzt beschrieben | ✓ (Medusa, Schritt 12 erklärt Monroe/Madonna) | ✓ neu (freiwillig) | **ja, bereit** | Übung freiwillig |
| Zunge | ✓ 16G, Gazeklemme, Barbell Titan 1,6 × 20 | ✓ | ✓ (freiwillig) | **ja, bereit** | Übung freiwillig; Gazeklemme und Barbell jetzt im Übungsset |
| Bauchnabel | ✓ 16G, Gazeklemme, Banane PTFE 1,6 × 14 | ✓ | ✓ (freiwillig) | **ja, bereit** | Übung freiwillig. Datenblatt „oberhalb oder unterhalb des Nabels“, gezeigt wird nur oberhalb (4.1). |
| Brustwarze | ✓ 16G, Gazeklemme, Barbell 1,6 × 16, horizontal | ✓ | ✓ neu (Übungspad) | **nein, fast** | Geübt wird nur an einer flachen Hautfalte, nicht an einer Brustwarze. Von welcher Seite gestochen wird (links oder rechts), steht nirgends (4.1). Übungspad fehlt im Starterpaket (W5). |

**Bilanz Gruppe A:**
- bereit: 12 (Lobe, Upper Lobe, Helix, Tragus, Conch, Nostril, Septum, Augenbraue, Labret, Medusa/Monroe/Madonna, Zunge, Bauchnabel)
- fast: 1 (Brustwarze)
- nicht bereit: 0

Bericht 6 hatte: bereit 7, fast 6, nicht bereit 0. Tragus, Conch, Septum, Augenbraue und Medusa/Monroe/Madonna sind durch die neuen Stichübungen auf „bereit“ gestiegen.

**Ehrlicher Zusatz:** Wer im Paket Basis die freiwilligen Modelle (Nase, Mund, Zunge, Bauchnabel) nicht kauft, hat Nostril, Septum, Labret, Medusa/Monroe/Madonna, Zunge und Bauchnabel nur in der Animation gesehen. Für diese Person wären es sechs Mal „fast“ (siehe W6).

**Sind die Gruppen B, C und D klar erkennbar?** Ja.
- L8-1 hat die Liste, jedes Datenblatt beginnt mit der Gruppe.
- Die Stichübung Industrial heißt „Industrial (Gruppe B – erst mit Erfahrung am Menschen)“ und steht am Ende.
- `labor-rook` und `labor-christina` sagen in Schritt 2 „Gruppe B: erst mit Erfahrung“; im Titel steht es weiter nicht (5.).
- „Mit Erfahrung“ hat bewusst keine Zahl (Ausbilder-Entscheidung, kein Fehler).

---

## 3. Widersprüche

Gefunden habe ich **6**. Alle sind neu oder erst durch die Änderungen seit Bericht 6 entstanden. W1 und W2 halte ich für wichtig, weil sie auf dem Kundenblatt bzw. im Ablauf am Kunden stehen. W3 bis W6 betreffen Einkauf und Üben.

### W1. Knorpelpflege: „nur sterile Kochsalzlösung“ gegen „Prontolind auch am Knorpel“

- **Seite A (neu):**
  - `modul-10.js` L10-1 Z. 23: „Bei Knorpelpiercings (zum Beispiel Helix, Tragus, Conch, Rook) bis zur Abheilung nur sterile Kochsalzlösung, nicht mit Leitungswasser abspülen.“
  - Ebenso Checkliste „Pflegehinweise für den Kunden“ (`glossar-checklisten.js` Z. 156), `vorlagen/pflegehinweise.pdf` und `vorlagen/checklisten.pdf`.
- **Seite B:**
  - Dieselbe Checkliste, zwei Zeilen darüber (Z. 153–154): „Kochsalzlösung oder Prontolind für alle Piercings“, „Octenisept nie bei Knorpelpiercings (Prontolind ist erlaubt)“.
  - `pflegehinweise.pdf`: „Geeignet: Kochsalzlösung oder Prontolind“, also auf demselben Blatt wie Seite A.
  - `modul-10.js` L10-2 Z. 40 („Prontolind … Für alle Piercings geeignet, auch für Knorpel“), Z. 45 („Beim Knorpel sind Kochsalzlösung und Prontolind die richtige Wahl“), Frage Z. 50 („Fall: Ein Kunde mit frischem Conch-Piercing fragt nach Prontolind“ → „Ja, Prontolind darf er auch am Knorpel nehmen“).
  - `modul-01.js` L1-4 Z. 71 und Frage Z. 79 („ich empfehle Kochsalzlösung oder Prontolind“), `modul-03.js` L3-2 Z. 46, Glossar „Polihexanid“ (Z. 40) und „Prontolind“ (Z. 82), `abschluss.js` Z. 62.
- **Problem für mich:** Steht „nur“ gegen Leitungswasser oder auch gegen Prontolind? Und gilt „bis zur Abheilung“ ab dem ersten Tag oder erst nach den 2 Wochen? Der Satz steht im Absatz „Nach den 2 Wochen …“. Die Kundin mit Conch liest auf ihrem Blatt beides.
- **Vorschlag:** `[Ausbilder]` Eine der zwei Fassungen wählen und an allen Stellen gleich schreiben, zum Beispiel: „Bei Knorpelpiercings bis zur Abheilung kein Leitungswasser: zum Abspülen nur sterile Kochsalzlösung; Prontolind bleibt erlaubt.“ Oder, wenn Prontolind nach 2 Wochen wegfallen soll: „Ab der 3. Woche bei Knorpel nur noch sterile Kochsalzlösung, auch kein Prontolind mehr“, und L10-2, L1-4, Glossar und Checkliste entsprechend anpassen.

### W2. L9-2 Schritt 5: Instrumente ins Tray legen oder verpackt lassen? Kugeln offen oder verpackt?

- **Seite A:** `modul-09.js` L9-2 Schritt 5 (Z. 34): „Das Tray ist leer; du legst die sterilen Instrumente hinein: Kugelgreifer, Stift, Nadel, Klemmzange und Schere (von links). Im großen Fach liegen die Alkoholtupfer, in den kleinen Fächern die Kugeln, mit Kodan desinfiziert.“
- **Seite B:** Derselbe Schritt weiter: „Dabei kommt alles verpackt bereit: die Instrumente in ihrer Sterilverpackung, das Tray abgedeckt. Kanüle, Snaptile, Ersteinsatz usw. nimmst du erst unmittelbar vor der Benutzung aus der Verpackung und legst sie ohne Berührung auf die sterile Unterlage oder ins Tray.“ Ebenso `labor-ablauf` Schritt 2: „In die Fächer von links: … Alles bleibt noch in seiner Sterilverpackung, das Tray abgedeckt.“ Checkliste „Arbeitsplatz vor jedem Kunden“ (`glossar-checklisten.js` Z. 123): „… Ersteinsatz … noch steril verpackt (Tray abgedeckt); erst unmittelbar vor der Benutzung auspacken“.
- **Problem für mich:**
  - Lege ich in Schritt 5 die Instrumente **in ihrer Verpackung** in die Fächer, oder packe ich sie dann schon aus? Der Satz „legst sie … ins Tray“ steht zweimal, einmal für Schritt 5 und einmal für „unmittelbar vor der Benutzung“.
  - Die Kugeln gehören zum Ersteinsatz. Laut Seite A liegen sie aber schon in Schritt 5 ausgepackt und mit Kodan desinfiziert im Fach, laut Seite B packe ich den Ersteinsatz erst unmittelbar vor der Benutzung aus.
- **Vorschlag:** `[Ausbilder]` Einen Satz klarstellen, zum Beispiel: „In Schritt 5 legst du die Instrumente noch in ihrer Sterilverpackung neben bzw. auf das abgedeckte Tray. Die Kugeln legst du erst nach dem Anzeichnen ausgepackt in die kleinen Fächer und desinfizierst sie mit Kodan.“ (Die Kodan-Regel selbst melde ich nicht als Fehler.)

### W3. Starterpaket: Messschieber, Einführhilfen und Pinzette ohne Mehrweg-Hinweis

- **Seite A:** `abschluss.js` Z. 16–18 und `modul-11.js` L11-5 Z. 99 kennzeichnen Nadelauffangrohr, Septumzangen, Klemmzangen, Schere, Kugelgreifer und Ringzangen als „wiederverwendbar – nur mit Autoklav ab dem ersten Kunden; sonst sterile Einwegware nutzen“.
- **Seite B:**
  - „Messschieber (steril, wenn er am Kunden die Haut berührt)“ und „Einführhilfen 1,2 mm und 1,6 mm“ stehen ohne diesen Hinweis (`abschluss.js` Z. 17–18). Die „Pinzette für Klemmkugelringe“ steht unter „Außerdem brauchst du“ (Z. 44), ebenfalls ohne Hinweis.
  - Alle drei müssen am Kunden steril sein: `modul-05.js` L5-1 Z. 24 (Einführhilfe; Messschieber „steriler Einweg-Messschieber aus Kunststoff oder … im Sterilbeutel autoklaviert“), `modul-07.js` L7-7 Z. 150 (Pinzette, Einführhilfe). `labor-upper-lobe` Schritt 3 nimmt „den sterilen Messschieber aus dem Tray“, `labor-helix` Schritt 10 setzt die Kugel „mit der Pinzette“, L8-10 „Zunge kürzen“ nutzt die Einführhilfe am Kunden.
- **Problem für mich:** Ohne Autoklav weiß ich nicht, ob der Messschieber aus dem Paket aus Einweg-Kunststoff ist und was ich mit Einführhilfe und Pinzette mache.
- **Vorschlag:** `[Ausbilder]` Im Starterpaket den Messschieber genau benennen („Einweg-Messschieber aus Kunststoff, steril“ oder „Edelstahl, wiederverwendbar – nur mit Autoklav …“) und Einführhilfen und Pinzette mit demselben Hinweis versehen wie die anderen Instrumente.

### W4. Aufbereitung: drei Wege in L11-7, aber nur der Autoklav in Hygieneplan, L5-16 und Checkliste

- **Seite A:** `modul-11.js` L11-7 Z. 172: „Entweder du nimmst sterile Einweg-Instrumente …, oder du nimmst wiederverwendbare Instrumente. Dann brauchst du ab dem ersten Kunden einen Autoklav … mit Ultraschallbad, oder du lässt die Instrumente über einen Dienstleister sterilisieren.“
- **Seite B:**
  - `vorlagen/hygieneplan-vorlage.pdf`, Zeile „Instrumente – nach jedem Gebrauch – Ultraschallbad …, verpacken, autoklavieren“. Kein Hinweis auf Einweg oder Dienstleister.
  - `modul-05.js` L5-16 Z. 377: „Arbeitest du nicht mit Einweginstrumenten, brauchst du einen Autoklav“; der Dienstleister kommt nur in L11-7 vor.
  - `AUSBILDER-ENTSCHEIDUNGEN.md` Z. 13 („Die Akademie wählt für Anfänger wo möglich Einwegwerkzeug … Dann ist zum Start kein Autoklav nötig“) und Z. 484 („Später gegebenenfalls ein Autoklav …“) sind noch der alte Stand. Das Starterpaket der Akademie liefert aber Mehrweg-Schere und -Klemmzangen, also braucht man mit dem Paket den Autoklav (oder den Dienstleister) ab dem ersten Kunden.
- **Problem für mich:** Wer nur Einweg nutzt, findet in seinem Hygieneplan-Muster keine passende Zeile. Wer den Dienstleister nutzen will, findet in Modul 5 nichts dazu (Lagerung, Nachweis).
- **Vorschlag:** In der Hygieneplan-Vorlage die Zeile „Instrumente“ zweiteilen: „Einweg: nach Gebrauch entsorgen“ / „Mehrweg: … autoklavieren (selbst oder Dienstleister)“. In L5-16 einen Halbsatz zum Dienstleister ergänzen. AUSBILDER-ENTSCHEIDUNGEN Z. 13 und Z. 484 an L11-7 anpassen. `[Ausbilder]` Prüfen, ob das Starterpaket für Anfänger nicht besser Einweg-Instrumente enthält, wie es Z. 13 als Grundsatz nennt.

### W5. Übungspad: im Übungsset ja, im Starterpaket und in L11-5 nein

- **Seite A:** `praxislabor.js` Z. 515 und Z. 540 (Übungsset): „Silikon-Übungspad (Übungshaut) für Augenbraue und Brustwarze“; Stichübungen Augenbraue und Brustwarze (Z. 672, 695) sind nicht freiwillig.
- **Seite B:** `abschluss.js` Z. 28–29, Starterpaket „Silikon-Übungsmodelle (Set)“: Ohr, Nase, Mund, Zunge, Bauchnabel, kein Pad. Ebenso `modul-11.js` L11-5 Z. 103 („Silikon-Übungsmodelle: Ohr, Nase, Mund, Zunge, Bauchnabel“) und Z. 106 („Mit den Silikon-Übungsmodellen übst du so lange, bis du dich sicher fühlst“).
- **Vorschlag:** Das Übungspad ins Starterpaket und in die Vorschau L11-5 aufnehmen. `[Ausbilder]`

### W6. Paket Basis: Menschen erst nach dem Üben „an den Silikonmodellen“, aber sechs Übungen sind freiwillig

- **Seite A:** `modul-11.js` L11-7 Z. 142: „Im Paket Basis stichst du an Menschen erst, wenn du den Kurs abgeschlossen und an den Silikonmodellen so lange geübt hast, bis du dich sicher fühlst.“ Ebenso Praxislabor `sicherheit` und Übungsvorlage.
- **Seite B:** `praxislabor.js` Z. 532: „Am Ende findest du Übungen für Nase (Nostril, Septum), Mund (Labret, Medusa, Monroe, Madonna), Zunge und Bauchnabel …: Im Paket Komplett sind diese Modelle im Übungsset, sonst sind die Übungen freiwillig.“ Die Stichübungen 11–16 heißen „(freiwillig)“ (Z. 755–848 und Übungsvorlage).
- **Problem für mich:** Darf ich im Paket Basis eine Zunge oder ein Septum am Menschen stechen, ohne es je am Modell geübt zu haben? Nach Seite A nein, nach Seite B ist die Übung ja freiwillig.
- **Vorschlag:** `[Ausbilder]` Einen Satz ergänzen, zum Beispiel in L11-7 und im Praxislabor: „Ein Piercing stichst du am Menschen erst, wenn du genau dieses Piercing am passenden Silikonmodell geübt hast. Ohne Silikonnase, -mund, -zunge oder -bauchnabel bleiben diese Piercings für dich tabu.“ Oder die Modelle für alle Pakete zur Pflicht machen.

---

## 4. Unklare oder fehlende Erklärungen für Laien

### 4.1 Unklar

- **Nostril und die Knorpel-Pflegeregel:** Die Leitungswasser-Regel nennt „zum Beispiel Helix, Tragus, Conch, Rook“ (L10-1 Z. 23). Der Nasenflügel ist laut L2-3 und Pflegehinweise-PDF („Octenisept nie bei Knorpelpiercings: alle Ohr- und Nasenknorpel (z. B. … Nasenflügel)“) ebenfalls Knorpel. Gilt „kein Leitungswasser“ auch fürs Nostril? Einfach „Nasenflügel“ in die Beispielliste aufnehmen.
- **Duschen mit Knorpelpiercing:** L10-1 sagt „einmal täglich beim Duschen mit klarem Wasser abspülen“ und für Knorpel „nicht mit Leitungswasser abspülen“. Was sage ich der Kundin mit Helix zum Haarewaschen unter der Dusche? Ein Halbsatz wie „Beim Duschen das Ohr möglichst nicht direkt abbrausen; danach mit steriler Kochsalzlösung nachspülen und trocken tupfen“ würde helfen. `[Ausbilder]`
- **Brustwarze: von welcher Seite?** Datenblatt, `labor-brustwarze` und Stichübung sagen „waagerecht durch beide Punkte“, aber nicht, ob ich von der Körpermitte nach außen oder umgekehrt steche. Die Animation zeigt den Einstich von links im Bild. Ein Satz genügt. `[Ausbilder]`
- **Bauchnabel: oberhalb oder unterhalb?** Datenblatt L8-12 (`modul-08.js` Z. 183): „Vertikal oberhalb oder unterhalb des Nabels“. Animation und Übung zeigen nur oberhalb. Ist oberhalb der Standard und unterhalb „erst mit Erfahrung“? (Wie bei der Conch, die jetzt „Standard ist die innere Conch“ sagt.)
- **Messschieber im Tray:** `labor-upper-lobe` Schritt 3 nimmt „den sterilen Messschieber aus dem Tray“, die Tray-Liste in L9-2 Schritt 5 und `labor-ablauf` Schritt 2 nennt ihn nicht. Ein Halbsatz „bei Bedarf den sterilen Messschieber“ würde reichen.

### 4.2 Lücken für das Ziel „Gruppe A sicher an Menschen“

- **Einweg-Instrumente einkaufen:** L11-7 sagt jetzt klar, dass ich ohne Autoklav „sterile Einweg-Instrumente (zum Beispiel Einwegschere und Einweg-Klemmen)“ brauche. Im Starterpaket sind aber nur Mehrweg-Instrumente (außer Gazeklemmen und Snaptiles). Welche Einweg-Teile brauche ich pro Kunde (Schere, Klemmzange, Kugelgreifer, Septumzange, Ringöffnungszange, Pinzette)? Eine kurze Liste „Einweg-Ausstattung pro Kunde“ würde meinen Einkauf sehr vereinfachen. `[Ausbilder]`
- **Mehrweg mit 1 Schere:** Wer den Autoklav-Weg wählt, hat 1 Schere und 2 Klemmzangen. Ein Durchlauf dauert. Ein Satz wie „Plane so viele Sets, wie du Kunden zwischen zwei Autoklav-Durchläufen hast“ fehlt.
- **Brustwarze am Übungspad:** Das Pad simuliert nur eine Hautfalte. Ein Brust-Übungsmodell oder ein Hinweis „Die erste Brustwarze möglichst am Praxistag unter Aufsicht“ würde mir mehr Sicherheit geben. `[Ausbilder]`
- **Fotos** (aus Bericht 3 bis 6, weiter offen): Snaptile, Gazeklemme und Septum-Zange sehe ich nicht einzeln, nur im Sammelfoto „Piercing-Zangen und Klemmen“ (L7-4). In der Galerie „Die Hilfswerkzeuge“ (L7-5) fehlt die Pinzette, obwohl sie in der Tabelle steht und jetzt bei Helix und Schmuckwechsel gebraucht wird.

### 4.3 Quizfragen

Ich habe keine unfaire oder falsche Frage gefunden, auch nicht in `fragen-generiert.js` (100 Fragen). Zwei Fragen hängen an W1: L10-2 F3 („Fall: … Conch-Piercing fragt nach Prontolind“ → „Ja“) und L1-4 F5 („Kochsalzlösung oder Prontolind“). Sie sind richtig, solange Prontolind am Knorpel erlaubt bleibt. Falls der Ausbilder W1 anders entscheidet, müssen sie mit.

---

## 5. Kleinigkeiten (Tippfehler, Format, Technik)

- **Augenbraue, Bild Schritt 12** (aus Bericht 6, offen): Die Banane ist weiter als gerader Stab gezeichnet und sieht wie ein Barbell aus.
- **Titel `labor-rook` und `labor-christina`** (aus Bericht 6, offen): „Gruppe B“ steht erst in Schritt 2, nicht im Titel („Animation: Rook mit Banane“).
- **„Instrumentenschale“:** Einmal übrig, als falsche Antwort in L5-10 F2 (`modul-05.js` Z. 262: „In die Instrumentenschale legen“). Sonst heißt es überall „Einmal-Instrumententray“.
- **„Kochsalzlösung“ ohne „steril“:** Das Starterpaket nennt „Kochsalzlösung 20“ (`abschluss.js` Z. 19), die Knorpelregel verlangt „sterile Kochsalzlösung“. Im Starterpaket „sterile Kochsalzlösung“ schreiben.
- **AUSBILDER-ENTSCHEIDUNGEN Abschnitt 9** (Z. 231–234) hat noch den alten Stand: „nicht baden oder schwimmen“ und keine Knorpelregel. Interne Unterlage, für Kunden unsichtbar, aber sie widerspricht jetzt dem Kurs.
- **Übersicht für Praxis/Komplett** (`kurs.js` Z. 438): „Gestochen wird erst am Praxistag, unter Aufsicht.“ Im Praxislabor sticht man aber in jedem Paket ins Silikon. Besser: „Am Menschen wird erst am Praxistag gestochen, unter Aufsicht.“

---

## 6. Abgleich mit Bericht 6: Was ist behoben, was ist offen, was ist neu?

### 6.1 Widersprüche W1–W7 aus Bericht 6

| Bericht 6 | Thema | Stand |
|---|---|---|
| W1 | Starterpaket mit Mehrweg-Instrumenten, aber „Autoklav erst später“ | **behoben** (L11-7 Z. 172, L11-5 Z. 99, Starterpaket „wiederverwendbar – nur mit Autoklav ab dem ersten Kunden“; L9-2 „Das Tray ist leer“). Reste: W3, W4 neu |
| W2 | Leitungswasser am Knorpel | **behoben** (L10-1, Checkliste, PDF). Neu daraus: W1 (Prontolind) |
| W3 | „Hinter der Conch liegt nichts“ | **behoben** (L9-3 nur noch „Lobe oder Helix“) |
| W4 | Prinz Albert „nachgezogen“ | **behoben** („nachgeschoben“) |
| W5 | Christina-Banane 14 mm | **behoben** („Bei etwa 14 mm Stichkanal nimmst du die 18-mm-Banane“, Banane 1,6 × 18 im Starterpaket) |
| W6 | Upper Lobe: Spiegel vor dem Messen | **behoben** (`labor-upper-lobe` Schritt 3: messen, tupfen, dann Spiegel) |
| W7 | Schwimmen | **behoben** (überall dieselbe Formulierung) |

**Bilanz:** 7 behoben, 0 teilweise, 0 offen.

### 6.2 Übrige Punkte aus Bericht 6 (Abschnitte 4 und 5)

| Bericht 6 | Punkt | Stand |
|---|---|---|
| 4.1 | Conch innen oder außen | behoben („Standard ist die innere Conch“, Übung innen und außen) |
| 4.1 | Augenbraue rasieren | behoben („nicht rasieren, nur glatt streichen“, Datenblatt, Animation, Übung) |
| 4.1 | Lage Monroe und Madonna | behoben („etwa über dem Eckzahn …“) |
| 4.1 | Einmal-Instrumententray leer oder voll | behoben („Das Tray ist leer“); neu daraus W2 |
| 4.1 | „der Alkoholtupfer“ | behoben („liegen die Alkoholtupfer“) |
| 4.1 | Kugeln mit Kodan | behoben (L9-2, Grafik `labor-ablauf`) |
| 4.1 | Zertifikat im Paket Basis | behoben (`kurs.js` Z. 804) |
| 4.2 | Stichübungen Tragus, Conch, Septum, Augenbraue, Medusa, Brustwarze | behoben (6 neue Übungen) |
| 4.2 | Übungsmodelle Augenbraue/Brust | behoben über das Übungspad; fehlt aber im Starterpaket (W5) |
| 4.2 | Übungsset passt nicht zu den Übungen | behoben |
| 4.2 | Gazeklemmen nur 5 | behoben („bei Bedarf nachkaufen“) |
| 4.2 | „Mit Erfahrung“ ohne Zahl | erledigt durch Ausbilder-Entscheidung (bewusst keine Zahl) |
| 4.2 | Fotos Snaptile, Gazeklemme, Septum-Zange, Pinzette | **offen** |
| 5 | Ton Conch, Augenbraue, Medusa | behoben (0 Konsolenfehler) |
| 5 | „Loch“ statt „Fenster“ | behoben |
| 5 | Augenbraue: Banane gerade gezeichnet | **offen** |
| 5 | `labor-helix` „nur ins Silikonohr“ | behoben |
| 5 | „Clips“ auf der Übersichtskarte | behoben |
| 5 | „Silikonohr“ für alles | behoben („Stichübungen am Silikonmodell“) |
| 5 | Instrumentenschale oder Tray | fast behoben (ein Rest in L5-10 F2) |
| 5 | Hygieneplan: Taschenlampe ins Ultraschallbad | behoben („reinigen und wischdesinfizieren“) |
| 5 | Starterpaket ohne Menge | behoben (20, 1 Set, 1, 1 Set) |
| 5 | Titel Rook/Christina ohne „Gruppe B“ | **offen** |

**Bilanz:** 19 behoben bzw. erledigt, 1 fast behoben, 3 offen (Fotos, gerade Banane, Titel Rook/Christina).

### 6.3 Neu in diesem Bericht

- **W1** Knorpelpflege: „nur sterile Kochsalzlösung“ gegen „Prontolind auch am Knorpel“ (auch auf dem Kundenblatt)
- **W2** L9-2 Schritt 5: Instrumente hineinlegen oder verpackt lassen, Kugeln offen oder verpackt
- **W3** Messschieber, Einführhilfen, Pinzette ohne Mehrweg-Hinweis
- **W4** Aufbereitung: drei Wege in L11-7, nur Autoklav in Hygieneplan, L5-16 und AUSBILDER-ENTSCHEIDUNGEN
- **W5** Übungspad fehlt im Starterpaket und in L11-5
- **W6** Paket Basis: Üben an den Silikonmodellen als Bedingung, aber sechs Übungen freiwillig
- **Unklar:** Nostril und Knorpelregel, Duschen mit Knorpelpiercing, Brustwarze Einstichseite, Bauchnabel oberhalb/unterhalb, Messschieber im Tray
- **Lücken:** Einkaufsliste für Einweg-Instrumente, Anzahl Mehrweg-Sets, Brustwarze nur am Pad
- **Format:** „Instrumentenschale“ in L5-10 F2, „Kochsalzlösung“ ohne „steril“ im Starterpaket, AUSBILDER-ENTSCHEIDUNGEN Abschnitt 9 veraltet, Übersichtstext „Gestochen wird erst am Praxistag“

---

## 7. Nötige Änderungen, nach Priorität

1. **W1 Knorpelpflege** `[Ausbilder]`: entscheiden, ob Prontolind am Knorpel nach 2 Wochen erlaubt bleibt, und L10-1, L10-2, L1-4, L3-2, Glossar, Checkliste „Pflegehinweise“, `pflegehinweise.pdf`, `checklisten.pdf` und `abschluss.js` gleich formulieren. Nasenflügel in die Beispielliste aufnehmen; einen Satz zum Duschen ergänzen.
2. **W2 Schritt 5** `[Ausbilder]`: in L9-2, `labor-ablauf` Schritt 2 und Checkliste festlegen, wann Instrumente ausgepackt ins Tray kommen und wann die Kugeln ausgepackt und mit Kodan desinfiziert werden.
3. **W6 Paket Basis** `[Ausbilder]`: Regel „am Menschen nur, was du am passenden Modell geübt hast“ in L11-7 und Praxislabor, oder Modelle für alle Pakete verpflichtend.
4. **W3 und 4.2 Instrumente**: Messschieber, Einführhilfen und Pinzette im Starterpaket kennzeichnen; kurze Liste „Einweg-Ausstattung pro Kunde“ für den Weg ohne Autoklav.
5. **W4 Aufbereitung**: Hygieneplan-Vorlage zweiteilen (Einweg / Mehrweg mit Autoklav oder Dienstleister), Halbsatz in L5-16, AUSBILDER-ENTSCHEIDUNGEN Z. 13, 231–234 und 484 nachziehen.
6. **W5 Übungspad** ins Starterpaket und in L11-5.
7. **Brustwarze**: Einstichseite nennen; Hinweis, die erste Brustwarze möglichst unter Aufsicht zu stechen (oder Brustmodell). **Bauchnabel**: Standard „oberhalb“ festlegen.
8. **Kleinigkeiten**: „Instrumentenschale“ in L5-10 F2, „sterile Kochsalzlösung“ im Starterpaket, Messschieber in der Tray-Liste, Text der Übersicht für Praxis/Komplett, Titel Rook/Christina mit „Gruppe B“, gebogene Banane in `labor-augenbraue` Schritt 12, Einzelfotos der Klemmen und Pinzette in L7-4/L7-5.
