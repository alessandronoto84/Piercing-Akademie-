# Laien-Test 9: Online-Kurs „Fahrschule“ der Piercing Akademie

Testperson: absoluter Laie. Ich kenne Piercen nur von der Ohrlochpistole beim Juwelier. Ich habe die Fahrschule gekauft und will danach selbst Menschen stechen, und zwar alle Piercings der Gruppe A, nicht nur das Ohrläppchen.

**Was ich durchgearbeitet habe (nur Deutsch):**
- Module 1 bis 11 mit allen Lektionsfragen, mit Schwerpunkt auf den seit Bericht 8 geänderten Stellen
- die erzeugten Zusatzfragen (`fragen-generiert.js`, nur gelesen)
- Glossar und alle Checklisten (`glossar-checklisten.js`)
- Praxislabor mit Materialliste, Übungsset, Trocken- und allen 17 Stichübungen (`praxislabor.js`)
- die Texte aller 19 Animationen (`animationen.js`)
- die deutschen Grafiktexte (`grafiken-text.js`)
- Abschluss-Seite und Starterpaket (`abschluss.js`)
- die deutschen Texte in `kurs.js` und `inhalte/ui.js`
- `AUSBILDER-ENTSCHEIDUNGEN.md`
- die fünf Vorlagen-PDFs in `kurs-prototyp/vorlagen/` (mit `pdftotext`)
- **Stichproben in `inhalte/en` und `inhalte/es`:** Schmuckart in L9-1 Schritt 3, Pflicht-Titel der Stichübungen 11–16, Einleitung der Stichübungen, Einweg-Liste L11-7, neue Glossar-Einträge („Übungspad“, „Einweg-/Mehrweg-Instrumente“, „Messschieber“), Checkliste „Arbeitsplatz vor jedem Kunden“, Gruppentitel „Nur wenn du Mehrweg-Instrumente selbst aufbereitest“ auf der Abschluss-Seite. Inhaltlich gleich wie im Deutschen, mit einer Ausnahme zugunsten von en/es (siehe W1).

**Schwerpunkt dieses Tests:** die Stellen, die nach Bericht 8 geändert wurden: Schmuckart im Beratungsgespräch (L9-1 Schritt 3, L9-2 Schritte 5 und 7, Checkliste Arbeitsplatz, Trockenübung 1, L6-10, `labor-ablauf` Schritte 2–3), Einweg-Liste L11-7, Messschieber-Regel (L5-1, L5-13, L7-7, L9-2, Glossar, Hygieneplan-PDF), Pflicht-Übungen 11–16 und Übungsvorlage, Autoklav nur bei Mehrweg (Abschluss-Seite, L7-7, L11-7, Checkliste), Brustwarze im Paket Basis, neue Glossar-Einträge, neue Quizfragen in L10-1 und L11-7.

**App-Prüfung mit Playwright** (Chromium, `kurs-prototyp/index.html?lang=de`, `#alles`, 390 px breit; die Dateien kamen direkt von der Festplatte, alle Anfragen nach außen waren gesperrt): Übersicht, Modul 9 und 11, Lektionen L9-1, L9-2, L9-3, L9-4, L5-1, L5-13, L6-9, L7-4, L7-5, L7-7, L8-1, L8-12, L8-13, L10-1, L10-2, L11-5, L11-7, Modulprüfungen 9, 10 und 11, Praxislabor, Materialliste, Glossar, Checklisten, Prüfungssimulation, Fehler-Training, „Geschafft“ (mit bestandener Simulation im Browser-Speicher, damit die Materialliste erscheint) und Bescheinigung. Alle Seiten laden, keine läuft über den Rand (`scrollWidth` überall 390). Alle 17 Animationen im Praxislabor habe ich Schritt für Schritt durchgeklickt: Jeder Schritt hat eine Grafik, und für jede Animation gibt es genau so viele mp3 wie Schritte (`labor-ablauf`: 10 Schritte, 10 mp3). Bildschirmfotos angesehen: `labor-ablauf` Schritte 1 bis 4 (Schritt 1 und 2 auch vergrößert), Praxislabor, „Geschafft“ mit Materialliste, L11-7.

**Konsolenfehler:** 0. Keine fehlgeschlagenen Anfragen, keine fehlenden Dateien.

**Nicht gelesen:** `buch/`, `stimme-privat/`. `werkzeuge/fragen-erzeugen.js` habe ich weder ausgeführt noch geladen. Die Videos (`beispiele/*.mp4`) habe ich nicht geprüft.

**Wie Fundstellen angegeben sind** (wie in Bericht 5 bis 8):
- „L9-2“ heißt Modul 9, Lektion 2, gezählt wie in der App ab 1.
- Erzeugte Fragen stehen mit ihrem Schlüssel aus `fragen-generiert.js`: „9-1“ heißt Modul 9, Lektionsindex 1 ab 0.
- Zeilenangaben („Z.“) beziehen sich auf die Quelldatei.
- Bei Animationen nenne ich die Id und den Schritt, gezählt wie in der App ab 1.

**Was ich nicht als Fehler melde:**
- Die festen Regeln des Ausbilders (Alkoholtupfer vor dem Stich, nach dem Anzeichnen „nochmals“ mit Alkohol tupfen, Kodan erst danach, Mund mit Chlorhexamed; Handschuhe vor dem Aufbau und den ganzen Vorgang an; Aufbau des Arbeitsplatzes; Kugeln mit Kodan; Reihenfolge Nadel → Abwurf → Klemme ab → Ansatz ab, Schmuck schieben; Tragus-Röhrchen herausziehen; Helix mit Klemmkugelring; Mindestalter wie in `modul-02.js`; Eiswürfel aus Kamillentee; keine Händlernamen für Trays und Kochsalzlösung; Snaptile ist eine durchsichtige Plastikpinzette).
- Die Gruppen A bis D und dass Gruppe B erst nach sicherem Stechen der Gruppe A kommt.
- Dass „mit Erfahrung“ keine feste Zahl hat (bewusste Entscheidung, AUSBILDER-ENTSCHEIDUNGEN Z. 30).
- Dass die Animationen schematisch sind und die echten Clips später kommen.
- Die Shopnamen Youlindo und Murostar im Starterpaket, in L11-5 und in der Materialliste (erlaubt).
- Die Videos `beispiele/*.mp4` (nicht geprüft).
- **Neu:** Die offenen Ausbilder-Fragen aus Bericht 8 (Gruppe für Bauchnabel inverse, Hautmarker steril oder nicht, ob man einen Praxistag einzeln dazubuchen kann, Einzelfotos der Klemmen und der Pinzette). Diese führe ich nur als „noch offen“ (Abschnitt 6).

---

## 1. Gesamteindruck und Note

Seit Bericht 8 ist der Kurs wieder ein Stück runder. Alle fünf Widersprüche aus Bericht 8 sind behoben oder weitgehend behoben. Die zwei Punkte, die mir als Laie am meisten Kopfzerbrechen gemacht haben, sind jetzt klar: **wann ich den Schmuck auswähle** (im Gespräch, vor dem Aufbau) und **wie ich mit dem Messschieber umgehe** (am Kunden immer steril, sonst Augenmaß).

**Was jetzt stimmt:**
- **Schmuckart (W1 aus Bericht 8):** L9-1 Schritt 3 „Fragen, welche Piercings gewünscht sind, und mit dem Kunden die Schmuckart besprechen“. L9-2 Schritt 5 legt den Ersteinsatz „in der mit dem Kunden besprochenen Schmuckart, noch verpackt, links daneben“, Schritt 7 „prüfst du, ob die besprochene Schmuckart zur Stelle passt“. Checkliste, Trockenübung 1 („Für die Übung legst du vorher eine Schmuckart fest, zum Beispiel ein Labret fürs Lobe“), L6-10, `labor-ablauf` Schritte 2–3 und AUSBILDER-ENTSCHEIDUNGEN Z. 169 sagen dasselbe. Die Kontrolle der Trockenübung heißt jetzt richtig „Die Instrumente lagen in ihrer Sterilverpackung bereit“. Die Quizfrage L9-1 F2 ist angepasst.
- **Einweg-Liste (W2):** Klemmzange ist drin, Stäbe und Ringe sind getrennt, die Einführhilfe steht „nur wenn du sie brauchst“. (Ein Rest zum Hufeisen, siehe W4.)
- **Messschieber (W3):** Ein Satz überall gleich: „Am Kunden ist der Messschieber immer steril: Einweg aus Kunststoff, steril verpackt, oder Edelstahl, autoklaviert.“ (L5-1, L5-13 Text und Frage, L6-10 Text und Frage, L7-7, L9-2, Glossar, Hygieneplan-PDF). Die Taschenlampe ist jetzt das einzige Beispiel für „nur desinfizieren“. Das „sterile Lineal“ ist gestrichen. Für mich als Laie jetzt eindeutig.
- **Pflicht-Übungen (W4):** Die Übungen 11–16 heißen in App und Übungsvorlage „(Pflicht, bevor du dieses Piercing am Menschen stichst)“; Materialliste und Material jeder Übung sagen „Am Menschen stichst du diese Piercings aber erst, wenn du sie am passenden Modell geübt hast“. Das Wort „freiwillig“ kommt nur noch bei der Foto-Einwilligung vor.
- **Autoklav (W5):** Die Gruppe auf der Abschluss-Seite heißt „Nur wenn du Mehrweg-Instrumente selbst aufbereitest (sonst Einweg-Instrumente oder ein Sterilisations-Dienstleister, Modul 11)“, die Checkliste „Instrumente aufbereiten“ ebenso (App und PDF), L7-7 nennt den Dienstleister.
- **Neu und hilfreich:** „Für den Anfang empfehlen wir sterile Einweg-Instrumente“ (L11-7, Abschluss-Seite, Glossar); die Brustwarzen-Regel für Paket Basis; Glossar „Übungspad“ und „Einweg-/Mehrweg-Instrumente“; der neue Kontrollpunkt Leitungswasser im Pflegegespräch Helix; die neuen Quizfragen zur Knorpelregel (L10-1) und zur Übungsregel (L11-7); „Nostril, sobald du es an der Silikonnase geübt hast“; „bzw. die Klemme aus dem Datenblatt, zum Beispiel die Gazeklemme“ im Tray; „siehe Pflegehinweise“ statt „siehe Modul 10“ in der Einverständniserklärung; Beschriftung „Klemmzange“ in der Ablauf-Grafik.

**Was mich noch stört, nach Wichtigkeit:**

1. **Ein Satz sagt im Deutschen das Gegenteil** (W1): „Die Animation zeigt dir den Ablauf, das Üben ersetzt sie nicht.“ Gemeint ist: Die Animation ersetzt das Üben nicht. Englisch und Spanisch sagen es richtig.
2. **Die Abschluss-Materialliste empfiehlt Einweg, listet aber keine Einweg-Instrumente** (W2). Wer nach „Das brauchst du, um als Piercer zu arbeiten“ einkauft, hat Mehrweg-Instrumente, die er nicht benutzen darf, und keine Einweg-Instrumente.
3. **„Nur mit Autoklav“ gegen „Autoklav oder Dienstleister“** (W3): Die Etiketten im Starterpaket und in L11-5 kennen den Dienstleister nicht.
4. **Hufeisen beim Septum: Ring oder Stab?** (W4) und **Pinzette und Ringöffnungszange fehlen im Tray für den Helix** (W5).
5. Kleinere Reste: Bowie-Dick-Test und Autoklav-Prüfungen ohne „nur bei eigenem Autoklav“ (W6), `labor-ablauf` Schritt 1 ohne Schmuckart (W7).

**Note: 1– (sehr gut, wieder knapp an der glatten 1).**
- Die fünf Widersprüche aus Bericht 8 sind erledigt; die Regeln am Kunden (Schmuckwahl, Tray, Messschieber, Pflege, Übungspflicht) sind jetzt in sich stimmig.
- Die sieben neuen Widersprüche sind klein. Keiner steht auf einem Kundenblatt, keiner betrifft den Stich selbst. W1 ist ein Formulierungsfehler mit umgekehrtem Sinn, W2 bis W5 betreffen Einkauf und Tray, W6 und W7 sind Reste.
- Für die glatte 1: W1 bis W4 klären. Das sind wenige Sätze und eine Ergänzung der Materialliste.

---

## 2. Fühle ich mich bereit? Gruppe A je Piercing

**Legende** (wie in Bericht 5 bis 8):
- **bereit:** Ich kenne Stelle, Kanüle, Klemme, Schmuck, Richtung und Reihenfolge. Ich habe eine Animation gesehen und es am Silikonmodell geübt.
- **fast:** Datenblatt und Animation sind da, aber die Übung fehlt oder eine Angabe ist unklar.
- **nicht bereit:** Es gibt nur das Datenblatt, keine Animation und keine Übung.

**Für alle Zeilen gilt:**
- Beratung und Tray: Die Schmuckart bespreche ich im Gespräch, lege den passenden Ersteinsatz verpackt neben das Tray und die passenden Kugeln mit Kodan in die Fächer. Die Länge lege ich nach dem Messen fest. Das ist jetzt klar.
- Messen: am Kunden nur mit sterilem Messschieber, sonst nach Augenmaß. Klar.
- Pflege: Bei Helix, Tragus, Conch und Nostril weiß ich, was ich der Kundin sage (kein Leitungswasser, sterile Kochsalzlösung, Prontolind erlaubt, beim Duschen nicht abbrausen); jetzt auch mit Quizfrage und Kontrollpunkt.
- Instrumente: Für den Anfang Einweg. Welche genau, steht in L11-7; auf der Abschluss-Materialliste fehlen sie (W2).

| Piercing | Datenblatt | Animation | Stichübung | Urteil | Was fehlt |
|---|---|---|---|---|---|
| Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **ja, bereit** | nichts |
| Upper Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8, ab 14 | ✓ (steriler Messschieber aus dem Tray) | ✓ | **ja, bereit** | nichts |
| Helix | ✓ 18G, Snaptile, BCR 1,2 / 10 mm | ✓ | ✓ | **ja, bereit** | Im Tray stehen nur Kugelgreifer und Klemmzange; dass Pinzette und Ringöffnungszange ins Tray gehören, muss ich mir selbst denken (W5) |
| Tragus | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **ja, bereit** | nichts |
| Conch | ✓ 18G, Snaptile, Labret 1,2 × 9, Standard innen | ✓ | ✓ (innen und außen) | **ja, bereit** | nichts |
| Nostril | ✓ 18G, Snaptile, Labret 1,2 × 7, Platte innen, ab 18 | ✓ | ✓ (Silikonnase, Pflicht) | **ja, bereit** | nichts; L11-7 sagt jetzt „sobald du es an der Silikonnase geübt hast“ |
| Septum | ✓ 18G, Septum-Zange, Hufeisen 1,2 / 8 mm | ✓ | ✓ (Silikonnase, Pflicht) | **ja, bereit** | Ohne Autoklav: Nach der Einweg-Liste kaufe ich für das Hufeisen („Ring“) Pinzette und Ringöffnungszange, gebraucht wird aber der Kugelgreifer (W4). Den Sweet Spot lerne ich an der Silikonnase nur bedingt |
| Augenbraue | ✓ 18G, Snaptile, Banane 1,2 × 12, von unten, nicht rasieren | ✓ | ✓ (Übungspad) | **ja, bereit** | nichts |
| Labret | ✓ 18G, Snaptile, Labret 1,2 × 10 | ✓ | ✓ (Silikonmund, Pflicht) | **ja, bereit** | nichts |
| Medusa / Monroe / Madonna | ✓ im Labret-Datenblatt, Lage beschrieben | ✓ (Medusa) | ✓ (Silikonmund, Pflicht) | **ja, bereit** | nichts |
| Zunge | ✓ 16G, Gazeklemme, Barbell Titan 1,6 × 20 | ✓ | ✓ (Silikonzunge, Pflicht) | **ja, bereit** | nichts; neue Quizfrage L11-7 macht die Übungsregel greifbar |
| Bauchnabel | ✓ 16G, Gazeklemme, Banane PTFE 1,6 × 14, Standard oberhalb | ✓ | ✓ (Silikonbauchnabel, Pflicht) | **ja, bereit** | nichts; Gruppe für „inverse“ noch offen (Ausbilder) |
| Brustwarze | ✓ 16G, Gazeklemme, Barbell 1,6 × 16, horizontal, Seite egal | ✓ | ✓ (Übungspad) | **ja, bereit (knapp)** | Jetzt mit Regel für Paket Basis („erst, wenn du Augenbraue und Bauchnabel sicher stichst“). Dass ich dafür auch den Silikonbauchnabel brauche, steht nicht dabei (4.1) |

**Bilanz Gruppe A:**
- bereit: 13 (Lobe, Upper Lobe, Helix, Tragus, Conch, Nostril, Septum, Augenbraue, Labret, Medusa/Monroe/Madonna, Zunge, Bauchnabel, Brustwarze)
- fast: 0
- nicht bereit: 0

Bericht 8 hatte: bereit 13, fast 0, nicht bereit 0. Die Bilanz bleibt gleich, aber die Sicherheit dahinter ist größer: Bei Beratung, Tray und Messen habe ich jetzt keine offene Frage mehr. Die Brustwarze bleibt mein unsicherstes Piercing, ist aber jetzt mit einer klaren Reihenfolge versehen.

**Ehrlicher Zusatz zum Paket Basis:** Mit den Pflicht-Titeln und der Quizfrage „Du hast im Paket Basis keine Silikonzunge gekauft …“ ist die Regel unübersehbar. Ohne Silikonnase, -mund, -zunge und -bauchnabel darf ich sechs Piercings nicht stechen, und das verstehe ich auch so. Nur ein Satz in der Einleitung sagt im Deutschen versehentlich das Gegenteil (W1).

**Sind die Gruppen B, C und D klar erkennbar?** Ja.
- L8-1 hat die Liste, jedes Datenblatt beginnt mit der Gruppe.
- Die Stichübung Industrial heißt „Industrial (Gruppe B – erst mit Erfahrung am Menschen)“, auch in der Übungsvorlage.
- `labor-rook` und `labor-christina` tragen „(Gruppe B)“ im Titel.

---

## 3. Widersprüche

Gefunden habe ich **7**. Alle sind klein. W1 ist ein Formulierungsfehler mit umgekehrtem Sinn, W2 bis W5 betreffen Einkauf und Tray, W6 und W7 sind Reste älterer Fassungen.

### W1. „Die Animation zeigt dir den Ablauf, das Üben ersetzt sie nicht“: im Deutschen verdreht

- **Seite A (die Regel):**
  - `praxislabor.js` Sicherheit (Z. 540) und L11-7 (`modul-11.js` Z. 143): „Am Menschen stichst du nur Piercings, die du vorher genau so am passenden Silikonmodell geübt hast.“
  - Material jeder Übung 11–16 und Materialliste (Z. 509): „Die Animation zeigt dir den Ablauf. Am Menschen stichst du diese Piercings aber erst, wenn du sie am passenden Modell geübt hast.“
  - Quizfrage L11-7 F4: falsche Antwort „Ja, die Animation zeigt dir den Ablauf“.
- **Seite B:** `praxislabor.js` Einleitung der Stichübungen (Z. 533): „… bleiben diese Piercings für dich tabu, bis du sie geübt hast. **Die Animation zeigt dir den Ablauf, das Üben ersetzt sie nicht.**“
- **Problem für mich:** Wörtlich heißt das: Das Üben ersetzt die Animation nicht. Gemeint ist das Umgekehrte. Englisch („but it does not replace practising“) und Spanisch („pero no sustituye la práctica“) sagen es richtig. Wer schnell liest, versteht im Deutschen: „Die Animation ist das Wichtige.“
- **Vorschlag:** „Die Animation zeigt dir den Ablauf, ersetzt aber das Üben nicht.“

### W2. Abschluss-Materialliste: „Für den Anfang empfehlen wir sterile Einweg-Instrumente“, aber keine Einweg-Instrumente in der Liste

- **Seite A:**
  - `abschluss.js` Z. 12 (Einleitung der Materialliste): „Das brauchst du, um als Piercer zu arbeiten. … Für den Anfang empfehlen wir sterile Einweg-Instrumente. Die Mehrweg-Instrumente aus dem Starterpaket nutzt du, sobald du einen Autoklav (mit Sachkunde) oder einen Dienstleister hast.“
  - L11-7 (`modul-11.js` Z. 175–183): „Einweg-Ausstattung pro Kunde (ohne Autoklav)“ mit Einwegschere, Einweg-Kugelgreifer und -Klemmzange, Einweg-Pinzette und -Ringöffnungszange, Einweg-Messschieber, Einweg-Septumzange.
- **Seite B:**
  - Starterpaket (`abschluss.js` Z. 16–18): Septumzangen, Klemmzangen, Schere, Kugelgreifer, Messschieber, Ringzangen, Einführhilfen, Nadelauffangrohr, alle Mehrweg. Einweg sind nur Snaptiles und 5 Gazeklemmen.
  - „Außerdem brauchst du für dein Studio“ (`abschluss.js` Z. 41–70): unter „Klemmen und Instrumente“ steht nur „Pinzette für Klemmkugelringe (wiederverwendbar …)“. Keine Einwegschere, kein Einweg-Kugelgreifer, keine Einweg-Klemmzange, kein Einweg-Messschieber.
  - L11-7 „Grobe Kosten“ (Z. 172): „Material pro Piercing: Kanüle, Snaptile, Tray, Handschuhe, Hautmarker, Tupfer, steriler Ersteinsatz und Pflegemittel.“ Die Einweg-Instrumente fehlen auch hier, obwohl sie pro Kunde anfallen.
- **Problem für mich:** Ich kaufe nach der Liste ein, die ausdrücklich „Das brauchst du“ heißt. Dann habe ich einen Satz Mehrweg-Instrumente, die ich ohne Autoklav oder Dienstleister nicht benutzen darf, und keinen einzigen Einweg-Kugelgreifer. Was ich für den empfohlenen Weg wirklich brauche, steht nur in einer Lektion in Modul 11, nicht auf der Liste, die ich ausdrucke. Auch beim Preis pro Piercing (Trockenübung 15) vergesse ich so die Einweg-Instrumente.
- **Vorschlag:** In `abschluss.js` unter „Außerdem brauchst du“ eine Gruppe „Einweg-Instrumente pro Kunde (empfohlen für den Anfang, ohne Autoklav)“ mit der Liste aus L11-7 und einem Hinweis zur Menge („je Kunde ein Satz“). In L11-7 „Material pro Piercing“ um „sterile Einweg-Instrumente (wenn du ohne Autoklav arbeitest)“ ergänzen. `[Ausbilder]`, falls das Starterpaket für Einweg-Starter anders zusammengestellt werden soll.

### W3. Etiketten „nur mit Autoklav ab dem ersten Kunden“ gegen „Autoklav oder Dienstleister“

- **Seite A (zwei Wege für Mehrweg):**
  - `abschluss.js` Z. 12: „… sobald du einen Autoklav (mit Sachkunde) oder einen Dienstleister hast.“
  - L7-7 (`modul-07.js` Z. 150): „… im Autoklav sterilisiert, selbst oder über einen Sterilisations-Dienstleister.“
  - L11-7 Z. 173, Glossar „Einweg-/Mehrweg-Instrumente“, L5-16, Hygieneplan-PDF („selbst oder über einen Sterilisations-Dienstleister mit Nachweis“), Abschluss-Gruppe „Nur wenn du Mehrweg-Instrumente selbst aufbereitest“.
- **Seite B (nur Autoklav):**
  - Starterpaket (`abschluss.js` Z. 16–18), bei Nadelauffangrohr, Septumzangen, Klemmzangen, Schere, Einführhilfen, Kugelgreifer, Messschieber, Ringzangen: „wiederverwendbar – nur mit Autoklav ab dem ersten Kunden; sonst sterile Einwegware nutzen“. Ebenso Pinzette (Z. 44).
  - L11-5 Vorschau (`modul-11.js` Z. 99): „… sind wiederverwendbar: nur mit Autoklav ab dem ersten Kunden; sonst sterile Einwegware nutzen.“
- **Problem für mich:** Zwei Zeilen über der Tabelle steht „Autoklav oder Dienstleister“, in jeder Tabellenzeile „nur mit Autoklav“. Ich frage mich: Gilt der Dienstleister für die Starterpaket-Instrumente nun oder nicht?
- **Vorschlag:** Das Etikett kürzen auf „wiederverwendbar – nur steril aufbereitet (Autoklav oder Dienstleister); sonst sterile Einwegware nutzen“, in `abschluss.js` (alle Zeilen, auch die Übersetzungsschlüssel) und in L11-5.

### W4. Einweg-Liste „Für Ringe: Pinzette und Ringöffnungszange“: Gilt das auch für das Hufeisen beim Septum?

- **Seite A:** L11-7 (`modul-11.js` Z. 178–179): „Für Stäbe: Einweg-Kugelgreifer und Einweg-Klemmzange“, „Für Ringe: Einweg-Pinzette und Einweg-Ringöffnungszange“.
- **Seite B:**
  - Glossar (`glossar-checklisten.js` Z. 29): „Hufeisen (Threaded Ring): Offener Ring mit Gewinde an beiden Enden.“ L6-10 (`modul-06.js` Z. 178): „bei Ringen (zum Beispiel Helix, Septum, Prinz Albert)“.
  - Stichübung Septum (`praxislabor.js` Z. 791) und Animation `labor-septum`: „Röhrchen abziehen und die zweite Kugel mit dem **Kugelgreifer** aufdrehen.“
- **Problem für mich:** Das Septum bekommt einen „Ring“, also kaufe ich nach der Liste Pinzette und Ringöffnungszange. Gebraucht wird aber ein Kugelgreifer, weil die Kugel beim Hufeisen geschraubt wird, nicht geklemmt. Die Zeile „Bei Septum: Einweg-Septumzange“ hilft dabei nicht.
- **Vorschlag:** „Für Stäbe und Hufeisen (Kugeln zum Schrauben): Einweg-Kugelgreifer und Einweg-Klemmzange“, „Für Klemmkugelringe (BCR, z. B. Helix): Einweg-Pinzette und Einweg-Ringöffnungszange“. Auch in en/es.

### W5. Tray: Pinzette und Ringöffnungszange für den Helix fehlen

- **Seite A (Tray-Inhalt, immer gleich):**
  - L9-2 Schritt 5 (`modul-09.js` Z. 34): „du legst die sterilen Instrumente hinein: Kugelgreifer, Stift, Nadel, Klemmzange und Schere (von links), bei Bedarf den sterilen Messschieber.“
  - Checkliste „Arbeitsplatz vor jedem Kunden“ (`glossar-checklisten.js` Z. 129, ebenso `checklisten.pdf`) und `labor-ablauf` Schritt 2 (Text und Grafik): dieselben fünf Instrumente.
- **Seite B:**
  - Stichübung Helix (`praxislabor.js` Z. 612): Material „Ringöffnungszange“, „Pinzette“; kein Kugelgreifer und keine Klemmzange.
  - Neue Einweg-Liste L11-7 Z. 179: „Für Ringe: Einweg-Pinzette und Einweg-Ringöffnungszange“.
- **Problem für mich:** Bei meinem dritten Piercing nach dem Kurs (Helix) baue ich nach Checkliste auf und habe Kugelgreifer und Klemmzange im Tray, aber nicht die beiden Instrumente, die ich wirklich brauche. Die Einweg-Liste unterscheidet seit diesem Stand Stäbe und Ringe, Tray und Checkliste noch nicht.
- **Vorschlag:** In L9-2 Schritt 5 und in der Checkliste ergänzen: „bei Klemmkugelringen (Helix) statt Kugelgreifer und Klemmzange: Pinzette und Ringöffnungszange“. Die Animation kann bleiben (sie zeigt den Lobe).

### W6. „Autoklav nur bei Mehrweg“ noch nicht überall: Bowie-Dick-Test, Hygieneplan, Dokumentation

- **Seite A:** Abschluss-Seite, Checkliste „Instrumente aufbereiten“, L7-7, L11-7: Den Autoklav brauchst du nur, wenn du Mehrweg-Instrumente selbst aufbereitest. Für den Anfang empfiehlt die Akademie Einweg.
- **Seite B:**
  - Checkliste „Vor dem ersten Kunden des Tages“ (`glossar-checklisten.js` Z. 116, ebenso `checklisten.pdf`): „Bowie-Dick-Test am Autoklav, wenn er fällig ist …“, ohne „nur wenn du einen eigenen Autoklav hast“.
  - `hygieneplan-vorlage.pdf`: Zeile „Autoklav – nach Anleitung des Geräts … Bowie-Dick- bzw. Helix-Test, Sporenprobe, Geräteprüfung; Protokoll führen“, ohne Einschränkung; direkt darüber steht die Zeile „Instrumente, Einweg“.
  - L11-3 (`modul-11.js` Z. 57) „Prüfprotokolle des Autoklaven“ und Frage L11-3 F2 (Z. 65): richtige Antwort „Hygieneplan, Sterilgut-Chargen, Autoklav-Prüfungen, Einverständniserklärungen“.
- **Problem für mich:** Als Einweg-Anfänger arbeite ich die tägliche Checkliste ab und stolpere jeden Morgen über einen Test an einem Gerät, das ich nicht habe. Im Quiz lerne ich, dass Autoklav-Prüfungen zur Dokumentation „meines“ Studios gehören. Das ist kein echter Regelbruch, aber es lässt mich zweifeln, ob ich nicht doch einen Autoklav brauche.
- **Vorschlag:** Je ein Zusatz „(nur mit eigenem Autoklav)“ in der Checkliste, in der Hygieneplan-Zeile und in L11-3 (Liste und Antwort: „… Autoklav-Prüfungen, wenn du selbst sterilisierst …“).

### W7. `labor-ablauf` Schritt 1 ohne Schmuckart, Grafik Schritt 2 ohne Sterilverpackung und Messschieber

- **Seite A:** L9-1 Schritt 3: „… und mit dem Kunden die Schmuckart besprechen“. `labor-ablauf` Schritt 2 (`animationen.js` Z. 809): „der Ersteinsatz in der mit dem Kunden besprochenen Schmuckart links daneben, noch verpackt. Die Instrumente bleiben dabei in ihrer Sterilverpackung … Bei Bedarf kommt der sterile Messschieber dazu.“
- **Seite B:**
  - `labor-ablauf` Schritt 1 (`animationen.js` Z. 805): „Schritte 1–4: Begrüßen, klären, welches Piercing gewünscht ist, Angst nehmen.“ Die Sprechblase in der Grafik heißt „Welches Piercing?“ (Z. 250). Von der Schmuckart ist keine Rede; der Ton zu Schritt 1 ist unverändert.
  - Grafik zu Schritt 2 (Bildschirmfoto `ablauf2-gross.png`): Kugelgreifer, Stift, Nadel, Klemmzange und Schere liegen ohne Verpackung im Tray; ein Messschieber ist nicht zu sehen. (Die Beschriftung „Klemmzange“ ist jetzt richtig.)
- **Problem für mich:** Schritt 2 spricht von der „besprochenen“ Schmuckart, die ich in Schritt 1 nie habe besprechen sehen. Und Bild und Text sagen beim Tray weiter Verschiedenes.
- **Vorschlag:** Schritt 1: „Begrüßen, klären, welches Piercing gewünscht ist und welche Schmuckart, Angst nehmen.“ Sprechblase „Welches Piercing, welcher Schmuck?“. In der Grafik die Instrumente in Sterilbeuteln zeichnen (z. B. gestrichelter Rahmen wie beim Ersteinsatz). Ton zu Schritt 1 neu.

---

## 4. Unklare oder fehlende Erklärungen für Laien

### 4.1 Unklar

- **Brustwarze im Paket Basis hängt am Bauchnabel:** `praxislabor.js` Z. 709: „stich die erste Brustwarze erst, wenn du Augenbraue und Bauchnabel sicher stichst“. Den Bauchnabel darf ich aber nur stechen, wenn ich ihn am Silikonbauchnabel geübt habe. Ohne Silikonbauchnabel darf ich also auch nie eine Brustwarze stechen, obwohl ich die Brustwarze am Pad geübt habe. Wenn das so gemeint ist, sollte es dastehen („dafür brauchst du auch den Silikonbauchnabel“). Außerdem steht die Regel nur in der Stichübung, nicht in L11-7 „Womit du anfängst“ und nicht im Datenblatt L8-13.
- **Paket Praxis und die Übungspflicht:** L11-7 sagt „Mit Paket Praxis oder Komplett stichst du zuerst am Praxistag unter Aufsicht“ und „Ohne Silikonnase … tabu, bis du sie geübt hast“. Im Paket Praxis gibt es kein Übungsset. Darf ich am Praxistag unter Aufsicht ein Nostril stechen, ohne es vorher an der Nase geübt zu haben? Ein Halbsatz würde helfen.
- **Was, wenn in Schritt 7 die Schmuckart nicht passt?** Die Kugeln liegen dann schon ausgepackt und mit Kodan im Fach. Darf ich sie für einen anderen Ersteinsatz gleicher Stärke nehmen, oder werfe ich sie weg? Ein Satz in L9-2 Schritt 7 reicht.
- **Welche Länge lege ich in Schritt 5 hin?** Der Ersteinsatz liegt „noch verpackt“ bereit, die Länge lege ich aber „erst nach dem Messen“ fest. Ich verstehe es so: Ich lege eine Packung hin und tausche sie nach dem Messen gegen die passende Länge. Das steht nirgends ausdrücklich.
- **Starterpaket und Übungsset:** Das Starterpaket (`abschluss.js`, L11-5) enthält das ganze Silikon-Set mit Nase, Mund, Zunge, Bauchnabel und Pad. Das Praxislabor sagt für Basis und Praxis „besorgst du die Modelle selbst“, das Glossar sagt beim Übungspad „aus dem Fachhandel“. Kann ich das Starterpaket bei der Akademie kaufen, und habe ich damit die Pflicht-Modelle? Das wird nirgends gesagt.
- **Lineal am Kunden:** In den Stichübungen Brustwarze und Bauchnabel steht „Lineal“ im Material (`praxislabor.js` Z. 701, 877). Am Kunden darf nur der sterile Messschieber an die Haut, sonst Augenmaß. Ein Halbsatz „das Lineal nur am Modell“ verhindert, dass ich es zum Kunden mitnehme.

### 4.2 Lücken für das Ziel „Gruppe A sicher an Menschen“

- **Reihenfolge nach Lobe, Upper Lobe, Helix, Tragus, Nostril:** L11-7 nennt nur diese fünf. Wann Conch, Septum, Augenbraue, Labret, Zunge, Bauchnabel und Brustwarze dran sind, steht nicht da; nur die Brustwarze hat jetzt eine Regel (siehe 4.1). Eine grobe zweite Stufe würde mir als Anfänger Halt geben.
- **Beratungsgespräch zur Schmuckart üben:** Schritt 3 ist jetzt wichtig (Schmuckart vor dem Aufbau), aber keine Trockenübung spielt es durch. Trockenübung 10 (Einverständniserklärung im Rollenspiel) oder 12 (ängstlicher Kunde) könnten einen Punkt „Schmuckart besprechen und begründen“ bekommen.
- **Checkliste „Der Stich“ ohne Messen:** Die Liste zum Ausdrucken neben der Liege springt von „Ein- und Austrittsstelle markieren“ direkt zu „Nochmals mit einem Alkoholtupfer desinfizieren“. Der Punkt „bei Bedarf mit sterilem Messschieber messen, Länge festlegen, erst dann Ersteinsatz auspacken“ fehlt, obwohl L9-2 genau dort misst.

### 4.3 Quizfragen

Ich habe keine falsche Frage gefunden, auch nicht in `fragen-generiert.js`.
- Die neuen Fragen sind gut: L10-1 F3 (Helix und Duschen: „Nicht direkt abbrausen; danach mit steriler Kochsalzlösung nachspülen und trocken tupfen“) und L11-7 F4 (Paket Basis ohne Silikonzunge: „Nein, erst wenn du es an einer Silikonzunge geübt hast“). Die falschen Antworten sind fair.
- L9-1 F2 und L5-13 F5 sind an die neuen Regeln angepasst.
- Kleine Unschärfen: L9-2 F2 „Worauf achtest du beim Wählen des Ersteinsatzes? Auf die Überlänge“ mit der Erklärung „Schritt 7“; die Länge legst du aber laut neuem Text erst nach dem Messen fest (zwischen 9 und 9a). L7-7 F2 „Wie wird ein Kugelgreifer aufbereitet? Gereinigt, desinfiziert und im Autoklav sterilisiert“; für den empfohlenen Einweg-Kugelgreifer stimmt das nicht. „Ein wiederverwendbarer Kugelgreifer“ in der Frage würde reichen.
- Die erzeugte Frage 9-1 F1 zitiert Schritt 7 noch mit dem alten Wortlaut „den passenden Ersteinsatz wählen (Überlänge!)“. Das ist der Anfang des aktuellen Satzes und damit nicht falsch.

---

## 5. Kleinigkeiten (Tippfehler, Format, Technik)

- **Glossar „Übungspad“:** „Flaches Silikon-Übungspad aus dem Fachhandel“, das Pad ist aber auch im Starterpaket und im Übungsset. „aus dem Fachhandel oder im Starterpaket bzw. Übungsset“.
- **L9-2 Schritt 7:** Der Satz beginnt weiter mit „den passenden Ersteinsatz wählen (Überlänge!)“ und sagt dann „Hier prüfst du, ob die besprochene Schmuckart zur Stelle passt“. „wählen“ durch „prüfen“ ersetzen.
- **AUSBILDER-ENTSCHEIDUNGEN** (intern): Die Brustwarzen-Regel heißt dort „wenn Augenbraue und Bauchnabel sicher sitzen“ (Z. 457), im Praxislabor „wenn du Augenbraue und Bauchnabel sicher stichst“. Inhaltlich gleich, nur zur Einheitlichkeit.
- **Englisch, Einweg-Liste:** „Sterile single-use clamp, or Snaptile or gauze clamp“ liest sich, als wären es drei verschiedene Dinge. Das Spanische („Pinza de piercing estéril de un solo uso: Snaptile o pinza de gasa“) ist klarer und hat die „pinza“-Unklarheit aus Bericht 8 gelöst.

---

## 6. Abgleich mit Bericht 8: Was ist behoben, was ist offen, was ist neu?

### 6.1 Widersprüche W1–W5 aus Bericht 8

| Bericht 8 | Thema | Stand |
|---|---|---|
| W1 | Tray Schritt 5: Ersteinsatz und Kugeln vor der Schmuckwahl | **behoben** (Schmuckart in Schritt 3, überall gleich). Rest: `labor-ablauf` Schritt 1 und Grafik Schritt 2 (neu W7) |
| W2 | Einweg-Liste: Klemmzange fehlt, „Kugelgreifer oder Pinzette“ | **behoben** (Klemmzange drin, Stäbe/Ringe getrennt, Einführhilfe nur bei Bedarf, es ohne „pinza“-Verwechslung). Neu daraus: W4 (Hufeisen), W5 (Tray für Ringe) |
| W3 | Messschieber: drei Aussagen | **behoben** (ein Satz überall, Lineal gestrichen) |
| W4 | „freiwillig“ gegen „tabu“ | **behoben** (Pflicht-Titel in App und PDF, Materialtexte angepasst). Rest: ein verdrehter Satz in der Einleitung (neu W1) |
| W5 | Autoklav ohne Alternative auf der Abschluss-Seite | **behoben** (Gruppe „Nur wenn du Mehrweg-Instrumente selbst aufbereitest“, L7-7 mit Dienstleister, Checkliste). Rest: Etiketten (neu W3), Bowie-Dick und Dokumentation (neu W6) |

**Bilanz:** 5 behoben, 0 offen.

### 6.2 Übrige Punkte aus Bericht 8 (Abschnitte 4 und 5)

| Bericht 8 | Punkt | Stand |
|---|---|---|
| 4.1 | Nostril als frühes Piercing trotz Silikonnase | behoben („Nostril, sobald du es an der Silikonnase geübt hast“) |
| 4.1 | Bauchnabel inverse: welche Gruppe | **noch offen** (Ausbilder) |
| 4.1 | Stift im Tray: Hautmarker steril oder nicht | **noch offen** (Ausbilder; der Kurs legt ihn jetzt auch in der Checkliste „in der Sterilverpackung“ ins Tray, AUSBILDER-ENTSCHEIDUNGEN Z. 152 nennt weiter „ein Stift außerhalb des Trays“ unsteril) |
| 4.1 | Klemme im Tray (Gazeklemme, Septum-Zange) | behoben („bzw. die Klemme aus dem Datenblatt“) |
| 4.2 | Empfehlung Einweg oder Mehrweg für Anfänger | behoben („Für den Anfang empfehlen wir sterile Einweg-Instrumente“); Rest: Materialliste (neu W2) |
| 4.2 | Brustwarze im Paket Basis ohne Praxistag | behoben (Regel im Praxislabor); ob man einen Praxistag einzeln dazubuchen kann: **noch offen** (Ausbilder) |
| 4.2 | Pflegegespräch Helix ohne Leitungswasser-Regel | behoben (neuer Kontrollpunkt) |
| 4.2 | Einzelfotos Snaptile, Gazeklemme, Septum-Zange, Pinzette | **noch offen** (Ausbilder) |
| 4.3 | Quizfrage zur Knorpelregel und zur Übungsregel | behoben (L10-1 F3, L11-7 F4) |
| 5 | „Klemme“ statt „Klemmzange“ in der Ablauf-Grafik | behoben |
| 5 | Messschieber fehlt in `labor-ablauf` Schritt 2 | behoben im Text; in der Grafik nicht gezeichnet (W7) |
| 5 | „siehe Modul 10“ in der Einverständniserklärung | behoben („siehe Pflegehinweise“) |
| 5 | Glossar ohne „Übungspad“ und „Einweg/Mehrweg“ | behoben |
| 5 | AUSBILDER-ENTSCHEIDUNGEN Z. 163 ff. und Z. 448 ff. | behoben (Kugel-Ausnahme, Schmuckart, Übungsregel, Brustwarze) |
| 5 | „pinza“ im Spanischen | behoben |

**Bilanz:** 11 behoben bzw. erledigt, 4 noch offen (alle vier sind die Ausbilder-Fragen, die ich bewusst nicht als Fehler zähle).

### 6.3 Neu in diesem Bericht

- **W1** Praxislabor-Einleitung: „das Üben ersetzt sie nicht“ (verdreht, nur Deutsch)
- **W2** Abschluss-Materialliste und L11-7 „Material pro Piercing“ ohne Einweg-Instrumente, obwohl Einweg empfohlen wird
- **W3** Etiketten „nur mit Autoklav“ im Starterpaket und L11-5 gegen „Autoklav oder Dienstleister“
- **W4** Einweg-Liste „Für Ringe“ gegen Hufeisen mit Kugelgreifer (Septum)
- **W5** Tray und Checkliste ohne Pinzette und Ringöffnungszange für den Helix
- **W6** Bowie-Dick-Test, Hygieneplan-Zeile Autoklav und L11-3 ohne „nur mit eigenem Autoklav“
- **W7** `labor-ablauf` Schritt 1 ohne Schmuckart; Grafik Schritt 2 ohne Sterilverpackung und Messschieber
- **Unklar:** Brustwarze hängt am Bauchnabel (Silikonbauchnabel), Paket Praxis und Übungspflicht, Kugeln bei unpassender Schmuckart, Länge des bereitgelegten Ersteinsatzes, Starterpaket und Übungsset, Lineal am Kunden
- **Lücken:** Reihenfolge nach den ersten fünf Piercings, keine Übung zum Beratungsgespräch über die Schmuckart, Checkliste „Der Stich“ ohne Messen
- **Format:** Glossar „Übungspad … aus dem Fachhandel“, „wählen“ in L9-2 Schritt 7, Quizfragen L9-2 F2 und L7-7 F2, Wortlaut Brustwarze in AUSBILDER-ENTSCHEIDUNGEN, englische Einweg-Liste

---

## 7. Nötige Änderungen, nach Priorität

1. **W1 verdrehter Satz**: `praxislabor.js` Z. 533: „Die Animation zeigt dir den Ablauf, ersetzt aber das Üben nicht.“ (Ein Satz, nur Deutsch.)
2. **W2 Einweg-Instrumente auf die Materialliste**: In `abschluss.js` eine Gruppe „Einweg-Instrumente pro Kunde (empfohlen für den Anfang)“ mit der Liste aus L11-7; in L11-7 „Material pro Piercing“ die Einweg-Instrumente ergänzen. `[Ausbilder]`, ob das Starterpaket für Einweg-Starter angepasst wird.
3. **W3 Etiketten**: „nur mit Autoklav ab dem ersten Kunden“ in `abschluss.js` (Starterpaket, Pinzette, Übersetzungsschlüssel en/es) und L11-5 durch „nur steril aufbereitet (Autoklav oder Dienstleister)“ ersetzen.
4. **W4 und W5 Ringe**: Einweg-Liste in „Stäbe und Hufeisen: Kugelgreifer und Klemmzange“ / „Klemmkugelringe (Helix): Pinzette und Ringöffnungszange“ teilen (de/en/es); in L9-2 Schritt 5 und Checkliste „Arbeitsplatz“ (App und PDF) den Zusatz für Klemmkugelringe aufnehmen.
5. **W6 Autoklav-Reste**: „(nur mit eigenem Autoklav)“ in Checkliste „Vor dem ersten Kunden des Tages“ (App und PDF), Hygieneplan-Zeile „Autoklav“ und L11-3 (Liste und Frage F2).
6. **W7 Ablauf-Animation**: Schritt 1 Text, Sprechblase und Ton um die Schmuckart ergänzen; Grafik Schritt 2 mit verpackten Instrumenten und Messschieber.
7. **Unklares und Lücken**: Brustwarzen-Regel um „dafür brauchst du auch den Silikonbauchnabel“ ergänzen und in L11-7 aufnehmen; Halbsatz zu Paket Praxis und Übungspflicht `[Ausbilder]`; Satz zu Kugeln bei unpassender Schmuckart; „Lineal nur am Modell“; Messen in die Checkliste „Der Stich“; Schmuckart-Gespräch in eine Trockenübung; grobe Reihenfolge der übrigen Gruppe-A-Piercings `[Ausbilder]`; sagen, ob und wo man das Starterpaket kauft.
8. **Kleinigkeiten**: Glossar „Übungspad“, „wählen“ → „prüfen“ in L9-2 Schritt 7, Quizfragen L9-2 F2 und L7-7 F2 schärfen, englische Einweg-Liste glätten.
9. **Noch offen beim Ausbilder** (nicht als Fehler gezählt): Gruppe für Bauchnabel inverse, Hautmarker steril oder nicht, Praxistag einzeln dazubuchen, Einzelfotos von Snaptile, Gazeklemme, Septum-Zange und Pinzette in L7-4/L7-5.
