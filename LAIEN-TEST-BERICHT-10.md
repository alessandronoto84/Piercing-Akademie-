# Laien-Test 10: Online-Kurs „Fahrschule“ der Piercing Akademie

Testperson: absoluter Laie. Ich kenne Piercen nur von der Ohrlochpistole beim Juwelier. Ich habe die Fahrschule gekauft und will danach selbst Menschen stechen, und zwar alle Piercings der Gruppe A, nicht nur das Ohrläppchen.

**Was ich durchgearbeitet habe (nur Deutsch):**
- Module 1 bis 11 mit allen Lektionsfragen, mit Schwerpunkt auf den seit Bericht 9 geänderten Stellen
- die erzeugten Zusatzfragen (`fragen-generiert.js`, nur gelesen)
- Glossar und alle Checklisten (`glossar-checklisten.js`)
- Praxislabor mit Materialliste, Übungsset, Trocken- und allen 17 Stichübungen (`praxislabor.js`)
- die Texte aller 19 Animationen (`animationen.js`)
- die deutschen Grafiktexte (`grafiken-text.js`)
- Abschluss-Seite und Starterpaket (`abschluss.js`)
- die deutschen Texte in `kurs.js` und `inhalte/ui.js`
- `AUSBILDER-ENTSCHEIDUNGEN.md`
- die fünf Vorlagen-PDFs in `kurs-prototyp/vorlagen/` (mit `pdftotext`)
- **Stichproben in `inhalte/en` und `inhalte/es`:** L11-7 „Womit du anfängst“ und Einweg-Liste (en, es), Einweg-Gruppe und Etiketten „Autoklav oder Dienstleister“ auf der Abschluss-Seite (en, es), Satz zu den Pflicht-Modellen (en, es), Einleitung der Stichübungen („ersetzt das Üben nicht“, en, es), L9-2 Schritt 5 mit Helix-Zusatz (en, es), Checkliste „Der Stich“ mit Messen (en), Glossar „Übungspad“ (en), Materialliste „Übungsohr oder Übungshaut“ (en, es). Inhaltlich gleich wie im Deutschen.

**Schwerpunkt dieses Tests:** die Stellen, die nach Bericht 9 geändert wurden: Abschluss-Seite (neue Gruppe „Sterile Einweg-Instrumente“, Etiketten „Autoklav oder Sterilisations-Dienstleister“, Satz zu den Pflicht-Modellen), L11-7 (Einweg-Liste, Material pro Piercing, Paket-Regeln, Brustwarze, Praxistag), L11-5, L11-3, L9-2 Schritte 5 und 7, L7-7, Datenblatt Helix, Checklisten „Arbeitsplatz vor jedem Kunden“, „Der Stich“ und „Vor dem ersten Kunden des Tages“, Hygieneplan-PDF, Praxislabor (Einleitung, Brustwarze, Bauchnabel, Augenbraue, Rollenspiel-Trockenübung), `labor-ablauf` Schritte 1–3, Glossar.

**App-Prüfung mit Playwright** (Chromium, `kurs-prototyp/index.html?lang=de`, `#alles`, 390 px breit; die Dateien kamen direkt von der Festplatte, alle Anfragen nach außen und nach `buch/` waren gesperrt): Übersicht, Modul 9 und 11, Lektionen L7-7, L8-2, L8-13, L8-14, L9-1, L9-2, L9-3, L9-4, L11-3, L11-5, L11-7, Modulprüfungen 9 und 11, Praxislabor, Materialliste, Glossar, Checklisten, Prüfungssimulation, Fehler-Training, „Geschafft“ (mit bestandener Simulation im Browser-Speicher, damit die Materialliste erscheint) und Bescheinigung. Alle Seiten laden, keine läuft über den Rand (`scrollWidth` überall 390). Alle 17 Animationen im Praxislabor habe ich Schritt für Schritt durchgeklickt: Jeder Schritt hat Grafik und Text, und für jede Animation gibt es genau so viele mp3 wie Schritte (`labor-ablauf`: 10 Schritte, 10 mp3; die mp3 sind nach der Textänderung neu erzeugt). Bildschirmfotos angesehen: `labor-ablauf` Schritte 1 bis 3 (Schritt 2 und 3 auch vergrößert), „Geschafft“ mit Materialliste und neuer Einweg-Gruppe.

**Konsolenfehler:** 0. Keine fehlgeschlagenen Anfragen, keine fehlenden Dateien.

**Nicht gelesen:** `buch/`, `stimme-privat/`. `werkzeuge/fragen-erzeugen.js` habe ich weder ausgeführt noch geladen. Die Videos (`beispiele/*.mp4`) habe ich nicht geprüft. Den Inhalt der mp3 habe ich nicht abgehört (nur Anzahl und Stand).

**Wie Fundstellen angegeben sind** (wie in Bericht 5 bis 9):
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
- Die offenen Ausbilder-Fragen: Gruppe für Bauchnabel inverse, Hautmarker steril oder nicht, ob man einen Praxistag einzeln dazubuchen kann, Einzelfotos der Klemmen und der Pinzette, **neu:** Zusammenstellung und Kaufbarkeit des Starterpakets (enthält es die Silikonmodelle, kann man es bei der Akademie kaufen?). Diese führe ich nur als „noch offen“ (Abschnitt 6 und 7).

---

## 1. Gesamteindruck und Note

Seit Bericht 9 sind alle sieben Widersprüche behoben, und zwar sauber und überall gleich, auch in en/es, in den PDFs und im Ton der Ablauf-Animation. Bei Einkauf, Tray und Autoklav habe ich als Laie jetzt keine echte Frage mehr: Ich weiß, dass ich als Anfänger mit Einweg-Instrumenten arbeite, welche ich pro Kunde brauche (sie stehen jetzt auch auf der Liste, die ich ausdrucke), dass die Mehrweg-Instrumente aus dem Starterpaket erst mit Autoklav oder Dienstleister dran sind, und dass der Bowie-Dick-Test mich nur betrifft, wenn ich selbst autoklaviere.

**Was jetzt stimmt:**
- **Verdrehter Satz (W1 aus Bericht 9):** „Die Animation zeigt dir den Ablauf, sie ersetzt das Üben aber nicht.“ (`praxislabor.js` Z. 534).
- **Einweg-Instrumente auf der Materialliste (W2):** neue Gruppe „Sterile Einweg-Instrumente (für den Anfang empfohlen)“ mit Menge „pro Kunde ein Satz, je nach Piercing“ (`abschluss.js` Z. 41–51); L11-7 „Material pro Piercing … und, solange du ohne Autoklav oder Dienstleister arbeitest, die sterilen Einweg-Instrumente (Liste unten)“ (`modul-11.js` Z. 172).
- **Etiketten (W3):** überall „nur mit Autoklav oder Sterilisations-Dienstleister ab dem ersten Kunden“ (Starterpaket, Pinzette, L11-5, en, es).
- **Hufeisen (W4):** „Bei Septum: Einweg-Septumzange; für das Hufeisen den Einweg-Kugelgreifer“; „Für Ringe (Klemmkugelring, Helix)“.
- **Helix-Tray (W5):** L9-2 Schritt 5, Checkliste „Arbeitsplatz“ (App und PDF) und Datenblatt Helix („beide Instrumente kommen dafür steril ins Tray“).
- **Autoklav-Reste (W6):** „(nur wenn du selbst autoklavierst)“ in Checkliste „Vor dem ersten Kunden des Tages“ (App und PDF), Hygieneplan-PDF und L11-3 (Liste und Frage F2).
- **Ablauf-Animation (W7):** Schritt 1 „… die Schmuckart besprechen …“, Sprechblase „Welches Piercing, welcher Schmuck?“, Grafik Schritt 2 mit gestrichelten Sterilbeuteln und Hinweis „in Sterilverpackung“, Ton neu.
- **Aus Abschnitt 4 und 5 von Bericht 9:** Brustwarzen-Regel neu und ohne Bauchnabel-Abhängigkeit, jetzt auch in L11-7; Praxistag-Regel in L11-7; Kugeln bei unpassender Schmuckart (L9-2 Schritt 7); Packung tauschen, wenn eine andere Länge bereitliegt; „Lineal nur am Modell“; Messen in der Checkliste „Der Stich“; Schmuckart im Rollenspiel (Trockenübung 10); Glossar „Übungspad“; „prüfen“ statt „wählen“; Quizfragen L9-2 F2 und L7-7 F2; englische Einweg-Liste.

**Was mich noch stört, nach Wichtigkeit:**

1. **Muss ich ein Silikonohr haben?** (W1) Die Übungsregel gilt für jedes Piercing, aber als Pflicht-Modelle werden nur Nase, Mund, Zunge und Bauchnabel genannt, und die Materialliste sagt „Silikon-Übungsohr **oder** Übungshaut“.
2. **Gilt die Übungsregel am Praxistag oder nicht?** (W2) Nur L11-7 sagt „dort gilt die Übungsregel nicht“; Praxislabor, Materialliste und Übungsvorlage nennen die Regel ohne Ausnahme.
3. **Starterpaket gegen „nur im Paket Komplett“** (noch offen, Ausbilder): Auf derselben Abschluss-Seite steht im Einleitungssatz, die Pflicht-Modelle gebe es nur im Paket Komplett, direkt darunter listet das „Starterpaket der Akademie“ genau diese Modelle.
4. Lücken: Reihenfolge der übrigen Gruppe-A-Piercings nach den ersten fünf; Checkliste „Der Stich“ (und L9-4) kennt nur das Aufdrehen der Kugel, nicht den Klemmkugelring.

**Note: 1 (glatt, knapp erreicht).**
- Die sieben Widersprüche aus Bericht 9 sind erledigt. Alles, was am Kunden passiert (Beratung, Tray, Messen, Stich, Pflege, Hygiene, Kundenblätter), ist jetzt in App, PDFs, Animationen und Quiz in sich stimmig. Ich habe keinen Widerspruch mehr gefunden, der den Stich selbst oder ein Kundenblatt betrifft.
- Die zwei neuen Widersprüche sind klein und betreffen nur die Frage, **welche Übungsmodelle Pflicht sind** und **wann die Übungsregel nicht gilt**. Beide lassen sich mit je einem Halbsatz lösen.
- Ehrlich: Die 1 ist knapp. Damit sie unangreifbar ist, fehlen genau drei Dinge: W1 (Ohr und Pad als Pflicht-Modelle nennen, „oder“ streichen), W2 (Praxistag-Ausnahme dort ergänzen, wo die Regel steht) und eine Klarstellung zum Starterpaket auf der Abschluss-Seite (sobald der Ausbilder entschieden hat). Kommt bei der nächsten Änderung nichts Neues hinzu, ist der Kurs aus Laien-Sicht fertig.

---

## 2. Fühle ich mich bereit? Gruppe A je Piercing

**Legende** (wie in Bericht 5 bis 9):
- **bereit:** Ich kenne Stelle, Kanüle, Klemme, Schmuck, Richtung und Reihenfolge. Ich habe eine Animation gesehen und es am Silikonmodell geübt.
- **fast:** Datenblatt und Animation sind da, aber die Übung fehlt oder eine Angabe ist unklar.
- **nicht bereit:** Es gibt nur das Datenblatt, keine Animation und keine Übung.

**Für alle Zeilen gilt:**
- Beratung und Tray: Schmuckart im Gespräch, Ersteinsatz verpackt neben das Tray, Kugeln mit Kodan; passt die Schmuckart in Schritt 7 nicht, Kugeln entsorgen und neue vorbereiten; Länge nach dem Messen, sonst Packung tauschen. Klar.
- Messen: am Kunden nur mit sterilem Messschieber, sonst nach Augenmaß; das Lineal nur am Modell. Klar.
- Instrumente: für den Anfang Einweg, pro Kunde ein Satz; die Liste steht jetzt in L11-7 und auf der Abschluss-Seite. Klar.
- Pflege: Knorpelregel mit Quizfrage und Kontrollpunkt. Klar.

| Piercing | Datenblatt | Animation | Stichübung | Urteil | Was fehlt |
|---|---|---|---|---|---|
| Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ (Silikonohr) | **ja, bereit** | nichts; ob ich das Silikonohr kaufen muss oder die Übungshaut reicht, ist nicht eindeutig (W1) |
| Upper Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8, ab 14 | ✓ | ✓ | **ja, bereit** | wie Lobe (W1) |
| Helix | ✓ 18G, Snaptile, BCR 1,2 / 10 mm, Pinzette und Ringöffnungszange ins Tray | ✓ | ✓ | **ja, bereit** | Die Checkliste „Der Stich“ zum Ausdrucken sagt beim Sichern nur „Kugel aufdrehen“ (4.2) |
| Tragus | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **ja, bereit** | nichts |
| Conch | ✓ 18G, Snaptile, Labret 1,2 × 9, Standard innen | ✓ | ✓ (innen und außen) | **ja, bereit** | nichts |
| Nostril | ✓ 18G, Snaptile, Labret 1,2 × 7, Platte innen, ab 18 | ✓ | ✓ (Silikonnase, Pflicht) | **ja, bereit** | nichts |
| Septum | ✓ 18G, Septum-Zange, Hufeisen 1,2 / 8 mm | ✓ | ✓ (Silikonnase, Pflicht) | **ja, bereit** | Einweg-Kugelgreifer fürs Hufeisen steht jetzt in der Liste; den Sweet Spot lerne ich an der Silikonnase nur bedingt |
| Augenbraue | ✓ 18G, Snaptile, Banane 1,2 × 12, von unten, nicht rasieren | ✓ | ✓ (Übungspad) | **ja, bereit** | nichts |
| Labret | ✓ 18G, Snaptile, Labret 1,2 × 10 | ✓ | ✓ (Silikonmund, Pflicht) | **ja, bereit** | nichts |
| Medusa / Monroe / Madonna | ✓ im Labret-Datenblatt, Lage beschrieben | ✓ (Medusa) | ✓ (Silikonmund, Pflicht) | **ja, bereit** | nichts |
| Zunge | ✓ 16G, Gazeklemme, Barbell Titan 1,6 × 20 | ✓ | ✓ (Silikonzunge, Pflicht) | **ja, bereit** | nichts |
| Bauchnabel | ✓ 16G, Gazeklemme, Banane PTFE 1,6 × 14, Standard oberhalb | ✓ | ✓ (Silikonbauchnabel, Pflicht) | **ja, bereit** | nichts; Gruppe für „inverse“ noch offen (Ausbilder) |
| Brustwarze | ✓ 16G, Gazeklemme, Barbell 1,6 × 16, horizontal, Seite egal | ✓ | ✓ (Übungspad) | **ja, bereit (knapp)** | Regel für Paket Basis jetzt klar und in L11-7 („erst, wenn du die Augenbraue am Übungspad sicher stichst“). Im Datenblatt L8-13 steht sie nicht (4.1). Bleibt mein unsicherstes Piercing |

**Bilanz Gruppe A:**
- bereit: 13 (Lobe, Upper Lobe, Helix, Tragus, Conch, Nostril, Septum, Augenbraue, Labret, Medusa/Monroe/Madonna, Zunge, Bauchnabel, Brustwarze)
- fast: 0
- nicht bereit: 0

Bericht 9 hatte: bereit 13, fast 0, nicht bereit 0. Die Bilanz bleibt gleich. Die beiden Einschränkungen aus Bericht 9 (Helix-Tray, Hufeisen beim Septum) sind weg. Ich fühle mich nach dem Kurs kompetent und bereit für jedes Gruppe-A-Piercing, mit der ehrlichen Einschränkung, die der Kurs selbst macht: Die Brustwarze würde ich am liebsten am Praxistag zum ersten Mal stechen.

**Ehrlicher Zusatz zum Paket Basis:** Dass ich ohne Silikonnase, -mund, -zunge und -bauchnabel sechs Piercings nicht stechen darf, ist unübersehbar (Pflicht-Titel, Quizfrage, neuer Satz auf der Abschluss-Seite). Unklar ist nur, ob für die fünf Ohr-Piercings ein Silikonohr Pflicht ist oder die Übungshaut reicht (W1).

**Sind die Gruppen B, C und D klar erkennbar?** Ja.
- L8-1 hat die Liste, jedes Datenblatt beginnt mit der Gruppe.
- Die Stichübung Industrial heißt „Industrial (Gruppe B – erst mit Erfahrung am Menschen)“, auch in der Übungsvorlage.
- `labor-rook` und `labor-christina` tragen „(Gruppe B)“ im Titel.

---

## 3. Widersprüche

Gefunden habe ich **2**. Beide sind klein und betreffen den Geltungsbereich der Übungsregel, nicht den Stich, die Hygiene oder ein Kundenblatt.

### W1. Pflicht-Modelle: nur Nase, Mund, Zunge, Bauchnabel genannt, Materialliste „Silikon-Übungsohr oder Übungshaut“

- **Seite A (die Regel gilt für jedes Piercing):**
  - `praxislabor.js` Einleitung (Z. 534), Sicherheit (Z. 541), L11-7 (`modul-11.js` Z. 143), Übungsvorlage-PDF: „Am Menschen stichst du nur Piercings, die du vorher genau so am passenden Silikonmodell geübt hast.“
  - Alle Ohr-Stichübungen (Lobe, Upper Lobe, Helix, Tragus, Conch, `praxislabor.js` Z. 566–673) nennen im Material „Silikonohr“; Augenbraue und Brustwarze „Silikon-Übungspad“.
- **Seite B:**
  - Materialliste (`praxislabor.js` Z. 338): „**Silikon-Übungsohr oder Übungshaut** – Anzeichnen, Klemme setzen und in den Stichübungen hineinstechen“. Ebenso die Materialangabe der Trockenübungen (Z. 14): „Silikon- oder Gummiohr oder Übungshaut aus dem Fachhandel“.
  - Neuer Satz auf der Abschluss-Seite (`abschluss.js` Z. 12): „Die Silikonmodelle für **Nase, Mund, Zunge und Bauchnabel**, an denen du vor diesen Piercings üben musst, sind nur im Paket Komplett (Übungsset) enthalten; in den Paketen Basis und Praxis besorgst du sie selbst.“ Ohr und Pad fehlen.
  - Sicherheit (Z. 541), L11-7 (Z. 143), Übungsvorlage: „Ohne Silikonnase, -mund, -zunge oder -bauchnabel bleiben diese Piercings für dich tabu“. Ohr und Pad fehlen auch hier.
- **Problem für mich:** Im Paket Basis kaufe ich selbst ein. Nach der Materialliste reicht mir „Übungsohr **oder** Übungshaut“. Kaufe ich nur die Übungshaut, habe ich Lobe, Helix, Tragus und Conch nie „genau so“ an einem Ohr geübt, und trotzdem sagt mir keine Pflicht-Liste, dass das Ohr fehlt. Umgekehrt: Kaufe ich nur das Ohr, fehlt das Pad für Augenbraue und Brustwarze.
- **Vorschlag:** Materialliste trennen: „Silikon-Übungsohr (für Lobe, Upper Lobe, Helix, Tragus, Conch)“ und das Pad als eigener Punkt (steht schon in Z. 517). Den Satz auf der Abschluss-Seite und die Tabu-Sätze ergänzen: „Ohne passendes Silikonmodell (Ohr, Nase, Mund, Zunge, Bauchnabel) oder ohne Übungspad (Augenbraue, Brustwarze) …“. Auch in en/es (dort steht ebenfalls „practice ear or practice skin“ bzw. „oreja … o piel de práctica“).

### W2. Übungsregel und Praxistag: Ausnahme nur in L11-7

- **Seite A:** L11-7 (`modul-11.js` Z. 144): „Mit Paket Praxis oder Komplett stichst du zuerst am Praxistag unter Aufsicht; **dort gilt die Übungsregel nicht**, weil der Ausbilder neben dir steht.“ (ebenso AUSBILDER-ENTSCHEIDUNGEN Z. 456)
- **Seite B (Regel ohne Ausnahme):**
  - `praxislabor.js` Sicherheit der Stichübungen (Z. 541) und Einleitung (Z. 534): „Am Menschen stichst du nur Piercings, die du vorher genau so am passenden Silikonmodell geübt hast. Ohne Silikonnase, -mund, -zunge oder -bauchnabel bleiben diese Piercings für dich tabu, bis du sie geübt hast.“
  - Materialliste (Z. 510) und Material jeder Pflicht-Übung 11–16: „Am Menschen stichst du diese Piercings aber erst, wenn du sie am passenden Modell geübt hast.“
  - Titel der Übungen 11–16 in App und Übungsvorlage: „(Pflicht, bevor du dieses Piercing am Menschen stichst)“.
  - `uebungsvorlage.pdf`: „… mit Paket Praxis oder Komplett zuerst am Praxistag unter Aufsicht. Am Menschen stichst du nur Piercings, die du vorher genau so am passenden Silikonmodell geübt hast.“
  - Abschluss-Seite (`abschluss.js` Z. 12): „… an denen du vor diesen Piercings üben **musst** …“
- **Problem für mich:** Mit Paket Praxis lese ich im Praxislabor fünfmal „Pflicht“ und „tabu“, in L11-7 dann „gilt nicht“. Und L11-7 sagt nicht, was **nach** dem Praxistag gilt: Wenn ich am Praxistag unter Aufsicht eine Zunge gestochen habe, aber nie an einer Silikonzunge, darf ich danach allein Zungen stechen? Nach der Praxislabor-Regel nein, nach L11-7 vielleicht.
- **Vorschlag:** Einen Halbsatz an die Regel hängen, überall wo sie steht (Praxislabor Z. 534 und 541, Übungsvorlage, L11-7 Z. 143): „… Ausnahme: am Praxistag unter Aufsicht des Ausbilders. Allein stichst du danach nur, was du am passenden Modell oder am Praxistag geübt hast.“ `[Ausbilder]` für den zweiten Satz, falls er es anders will.

---

## 4. Unklare oder fehlende Erklärungen für Laien

### 4.1 Unklar

- **Helix-Tray: „kommen dazu“ oder „statt“?** L9-2 Schritt 5 und Checkliste „Arbeitsplatz“: „je nach Piercing kommen laut Datenblatt weitere Instrumente **dazu**, zum Beispiel beim Helix Pinzette und Ringöffnungszange“. Die Einweg-Liste teilt dagegen „Für Stäbe: Kugelgreifer und Klemmzange“ / „Für Ringe: Pinzette und Ringöffnungszange“ und sagt „pro Kunde ein Satz, je nach Piercing“. Lege ich beim Helix also vier Einweg-Instrumente ins Tray (und werfe zwei ungeöffnete danach weg?) oder nur die zwei für Ringe? Ein Halbsatz „beim Helix statt Kugelgreifer und Klemmzange“ oder „ungeöffnete Verpackungen darfst du weiterverwenden, wenn …“ würde reichen.
- **Brustwarzen-Regel nur im Praxislabor und in L11-7:** Das Datenblatt L8-13 sagt nur „Wenn du kannst, stich deine erste Brustwarze am Praxistag unter Aufsicht.“ Die neue Regel „erst, wenn du die Augenbraue am Übungspad sicher stichst“ würde ich auch dort erwarten, weil ich beim Kunden das Datenblatt aufschlage.
- **„Material pro Piercing“ zählt das Snaptile doppelt:** L11-7 Z. 172 nennt „Snaptile“ und zusätzlich die Einweg-Instrumente, deren erster Punkt „Sterile Einweg-Klemme: Snaptile oder Gazeklemme“ ist. Bei Zunge, Bauchnabel und Brustwarze ist es aber gar kein Snaptile. Besser: „Kanüle, Klemme laut Datenblatt (Snaptile, Gazeklemme oder Septumzange), Tray …“.

### 4.2 Lücken für das Ziel „Gruppe A sicher an Menschen“

- **Reihenfolge nach Lobe, Upper Lobe, Helix, Tragus, Nostril:** L11-7 nennt weiter nur diese fünf (und jetzt die Brustwarzen-Regel). Wann Conch, Septum, Augenbraue, Labret, Medusa/Monroe/Madonna, Zunge und Bauchnabel dran sind, steht nicht da. Eine grobe zweite Stufe würde mir Halt geben. `[Ausbilder]`
- **Checkliste „Der Stich“ und L9-4 nur für Stäbe:** Der vorletzte Punkt der Checkliste (`glossar-checklisten.js` Z. 183, ebenso `checklisten.pdf`) und L9-4 Schritt 19 sagen „Kugel greifen, Schmuck mit der Klemmzange halten, Kugel fest aufdrehen“. Beim Helix (Klemmkugelring) ist es „Ring mit der Ringöffnungszange leicht öffnen, Kugel mit der Pinzette einsetzen“. Die Checkliste „Arbeitsplatz“ kennt den Helix jetzt, die Checkliste, die neben der Liege liegt, noch nicht. Ein Zusatz „(beim Klemmkugelring: Ring leicht öffnen, Kugel mit der Pinzette einsetzen)“ reicht.
- **Checkliste „Der Stich“ ohne „Ersteinsatz prüfen“:** Der Punkt „Stelle begutachten; … Taschenlampe“ (Z. 168) lässt den zweiten Teil von L9-2 Schritt 7 weg: „den bereitgelegten Ersteinsatz prüfen (Überlänge!): Passt die besprochene Schmuckart zur Stelle?“. Gerade das ist seit Bericht 8 der Kontrollpunkt für die Schmuckart.

### 4.3 Quizfragen

Ich habe keine falsche Frage gefunden, auch nicht in `fragen-generiert.js`.
- Die geänderten Fragen sind gut: L9-2 F2 („Prüfen des Ersteinsatzes … Die genaue Länge legst du erst nach dem Messen fest“), L7-7 F2 („wiederverwendbarer Kugelgreifer … Ein Einweg-Kugelgreifer wird nach dem Kunden entsorgt“), L11-3 F2 („Autoklav-Prüfungen (nur wenn du selbst autoklavierst)“).
- Die erzeugte Frage 9-1 F1 zitiert Schritt 7 jetzt im neuen Wortlaut („den bereitgelegten Ersteinsatz prüfen“).
- Kleine Anregung: Eine Frage zur Praxistag-Regel aus L11-7 („Gilt die Übungsregel am Praxistag?“) gibt es nicht. Nach der Klärung von W2 wäre sie ein guter Anker.

---

## 5. Kleinigkeiten (Tippfehler, Format, Technik)

- **Rollenspiel (Trockenübung 10):** Der neue Schritt „Besprich mit deinem ‚Kunden‘ auch die Schmuckart …“ (`praxislabor.js` Z. 204) hat keinen passenden Kontrollpunkt. Vorschlag: „Ich habe die Schmuckart besprochen und mit dem Datenblatt begründet.“
- **Materialliste „Lineal mit Millimetereinteilung“** (`praxislabor.js` Z. 473): Modulbezug 8 und 9, ohne den neuen Zusatz „nur am Modell“, der jetzt bei Augenbraue, Brustwarze und Bauchnabel steht.
- **`labor-ablauf` Schritt 3, Grafik:** Sie zeigt einen ausgepackten Labret mit Kugel quer durch das Ohrläppchen („Überlänge ca. 4 mm“), also vor dem Stich und vor dem Messen. Der Text sagt richtig „Die genaue Länge … legst du erst nach dem Messen fest“, und L9-2 sagt „Erst dann öffnest du die Verpackung“. Als Laie lese ich das Bild kurz als „Schmuck vorher anhalten“. Ein Hinweis „Schema“ oder eine Packung im Bild würde helfen.
- **Aufbereitung ohne „nur wenn“:** L11-2 Praxis (`modul-11.js` Z. 41) „Plane Wege: Vom Aufbereitungsplatz (unrein) zum Sterilgutlager (rein)“, L5 „Der Arbeitsplatz“ (`modul-05.js` Z. 206) „Behandlung und Aufbereitung trennst du räumlich“, L11-4 (Z. 77) und Trockenübung 15 (`praxislabor.js` Z. 313) „Arbeitszeit … mit … Aufbereitung“. Als Einweg-Anfänger habe ich keine Aufbereitung. Ein „(wenn du selbst aufbereitest)“ würde die Linie aus Bericht 9 vollenden.
- **Gazeklemme ohne Dienstleister:** Glossar „Gazeklemme“ (Z. 26), L7-2 (`modul-07.js` Z. 87) und L8-Einleitung (`modul-08.js` Z. 23): „als Einweg-Gazeklemme oder … autoklaviert“. Sonst steht überall „Autoklav oder Dienstleister“.
- **L11-7 Titel** „Einweg-Ausstattung pro Kunde (ohne Autoklav)“, darüber „solange du ohne Autoklav oder Dienstleister arbeitest“. Einheitlich „(ohne Autoklav oder Dienstleister)“.
- **Materialliste „Snaptiles“** (`praxislabor.js` Z. 367): „… Labret und Medusa“, Monroe und Madonna fehlen.
- **Schreibweise** „Septum-Zange“ (Datenblatt, Glossar, Praxislabor) und „Septumzange“ (Starterpaket, Einweg-Liste, L9-3 Merke). Einheitlich wäre schöner.

---

## 6. Abgleich mit Bericht 9: Was ist behoben, was ist offen, was ist neu?

### 6.1 Widersprüche W1–W7 aus Bericht 9

| Bericht 9 | Thema | Stand |
|---|---|---|
| W1 | „das Üben ersetzt sie nicht“ (verdreht) | **behoben** („sie ersetzt das Üben aber nicht“) |
| W2 | Abschluss-Materialliste ohne Einweg-Instrumente | **behoben** (neue Gruppe mit Menge pro Kunde; L11-7 „Material pro Piercing“ ergänzt) |
| W3 | Etiketten „nur mit Autoklav“ | **behoben** (alle Etiketten mit „oder Sterilisations-Dienstleister“, auch L11-5, en, es) |
| W4 | Hufeisen: Ring oder Stab? | **behoben** („für das Hufeisen den Einweg-Kugelgreifer“; „Für Ringe (Klemmkugelring, Helix)“) |
| W5 | Tray ohne Pinzette und Ringöffnungszange für den Helix | **behoben** (L9-2 Schritt 5, Checkliste App und PDF, Datenblatt Helix). Rest: „dazu“ oder „statt“ (4.1), Checkliste „Der Stich“ (4.2) |
| W6 | Bowie-Dick, Hygieneplan, L11-3 ohne „nur mit eigenem Autoklav“ | **behoben** (alle drei Stellen, App und PDF). Rest: Aufbereitung in L11-2, L5, L11-4 (Abschnitt 5) |
| W7 | `labor-ablauf` Schritt 1 ohne Schmuckart, Grafik Schritt 2 | **behoben** (Text, Sprechblase, Sterilbeutel in der Grafik, Ton neu). Der Messschieber ist nicht gezeichnet; da er „bei Bedarf“ dazukommt, ist das in Ordnung |

**Bilanz:** 7 behoben, 0 offen.

### 6.2 Übrige Punkte aus Bericht 9 (Abschnitte 4 und 5)

| Bericht 9 | Punkt | Stand |
|---|---|---|
| 4.1 | Brustwarze hängt am Bauchnabel | behoben (neue Regel „Augenbraue am Übungspad“, auch in L11-7 und AUSBILDER-ENTSCHEIDUNGEN); fehlt noch im Datenblatt (4.1) |
| 4.1 | Paket Praxis und Übungspflicht | in L11-7 beantwortet; an den anderen Stellen fehlt die Ausnahme (neu W2) |
| 4.1 | Kugeln bei unpassender Schmuckart | behoben (L9-2 Schritt 7) |
| 4.1 | Welche Länge in Schritt 5 | behoben („liegt eine andere Länge bereit, tauschst du die Packung“) |
| 4.1 | Starterpaket und Übungsset | teilweise: neuer Satz auf der Abschluss-Seite und im Glossar; Zusammenstellung und Kaufbarkeit **noch offen** (Ausbilder, siehe unten) |
| 4.1 | Lineal am Kunden | behoben (Stichübungen Augenbraue, Brustwarze, Bauchnabel); Rest: Materialliste (Abschnitt 5) |
| 4.2 | Reihenfolge nach den ersten fünf Piercings | **noch offen** (4.2, `[Ausbilder]`) |
| 4.2 | Beratungsgespräch zur Schmuckart üben | behoben (Trockenübung 10); Kontrollpunkt fehlt (Abschnitt 5) |
| 4.2 | Checkliste „Der Stich“ ohne Messen | behoben (App und PDF) |
| 4.3 | Quizfragen L9-2 F2 und L7-7 F2 | behoben |
| 5 | Glossar „Übungspad“ | behoben |
| 5 | „wählen“ → „prüfen“ in L9-2 Schritt 7 | behoben (auch in der erzeugten Frage 9-1) |
| 5 | Wortlaut Brustwarze in AUSBILDER-ENTSCHEIDUNGEN | behoben |
| 5 | Englische Einweg-Liste | behoben |

**Bilanz:** 12 behoben bzw. weitgehend behoben, 1 teilweise, 1 noch offen (Reihenfolge, Ausbilder).

**Noch offen beim Ausbilder** (nicht als Fehler gezählt):
- Gruppe für Bauchnabel inverse.
- Hautmarker steril oder nicht (der Kurs legt ihn „in der Sterilverpackung“ ins Tray, AUSBILDER-ENTSCHEIDUNGEN Z. 152 nennt weiter „ein Stift außerhalb des Trays“ unsteril).
- Ob man einen Praxistag einzeln dazubuchen kann (die Brustwarzen-Regel sagt weiter „Im Paket Basis ohne Praxistag“).
- Einzelfotos von Snaptile, Gazeklemme, Septum-Zange und Pinzette in L7-4/L7-5.
- **Starterpaket-Zusammenstellung und Kaufbarkeit:** Durch den neuen Satz ist die Frage sichtbarer geworden. `abschluss.js` Z. 12: „Die Silikonmodelle für Nase, Mund, Zunge und Bauchnabel … sind nur im Paket Komplett (Übungsset) enthalten“. Direkt darunter (Z. 28–29) listet das „Starterpaket der Akademie“ Silikon-Ohr, -Nase, -Mund, -Zunge, -Bauchnabel und Übungspad; L11-5 (Z. 103 und 106) ebenso („Mit den Silikon-Übungsmodellen und dem Übungspad übst du …“). Als Laie verstehe ich: Wenn ich das Starterpaket kaufe, habe ich die Modelle doch. Ob das Starterpaket eine Einkaufsliste zum Selbstkaufen ist oder ein Paket der Akademie, steht nirgends. Ohne Ausbilder-Entscheidung würde schon ein Satz helfen, siehe Abschnitt 7, Punkt 3.

### 6.3 Neu in diesem Bericht

- **W1** Pflicht-Modelle nur Nase, Mund, Zunge, Bauchnabel; Materialliste „Silikon-Übungsohr oder Übungshaut“
- **W2** Praxistag-Ausnahme von der Übungsregel nur in L11-7, nicht bei der Regel selbst (Praxislabor, Materialliste, Übungsvorlage, Abschluss-Seite); unklar, was nach dem Praxistag gilt
- **Unklar:** Helix-Tray „dazu“ oder „statt“; Brustwarzen-Regel nicht im Datenblatt; Snaptile doppelt in „Material pro Piercing“
- **Lücken:** Reihenfolge der übrigen Gruppe A (aus Bericht 9); Checkliste „Der Stich“ und L9-4 ohne Klemmkugelring; Checkliste „Der Stich“ ohne „Ersteinsatz prüfen“
- **Format:** Kontrollpunkt Rollenspiel, Lineal in der Materialliste, Grafik `labor-ablauf` Schritt 3, Aufbereitung ohne „nur wenn“ (L11-2, L5, L11-4, Trockenübung 15), Gazeklemme ohne Dienstleister, Titel Einweg-Liste, Snaptiles ohne Monroe/Madonna, Schreibweise Septum-Zange

---

## 7. Nötige Änderungen, nach Priorität

1. **W1 Pflicht-Modelle vollständig nennen:** Materialliste `praxislabor.js` Z. 338 in „Silikon-Übungsohr (Lobe, Upper Lobe, Helix, Tragus, Conch)“ ändern, „oder Übungshaut“ streichen (das Pad steht schon in Z. 517); Z. 14 entsprechend. Satz auf der Abschluss-Seite (`abschluss.js` Z. 12) und die Tabu-Sätze (Praxislabor Z. 534 und 541, L11-7 Z. 143, Übungsvorlage) um „Ohr“ und „Übungspad“ ergänzen. de/en/es.
2. **W2 Praxistag-Ausnahme an die Regel hängen:** Praxislabor Z. 534 und 541, Übungsvorlage, L11-7 Z. 143: „Ausnahme: am Praxistag unter Aufsicht des Ausbilders.“ Dazu ein Satz, was danach gilt `[Ausbilder]`. Optional eine Quizfrage dazu in L11-7.
3. **Starterpaket klarstellen** `[Ausbilder]`: Entscheiden, ob das Starterpaket die Silikonmodelle enthält und ob man es bei der Akademie kaufen kann. Bis dahin genügt auf der Abschluss-Seite und in L11-5 ein Satz wie „Das Starterpaket ist unsere Einkaufsliste; die Silikonmodelle darin sind im Paket Komplett schon im Übungsset, in Basis und Praxis kaufst du sie selbst.“
4. **Checkliste „Der Stich“ ergänzen (App und PDF):** „Stelle begutachten und den bereitgelegten Ersteinsatz prüfen: passt die Schmuckart?“; beim Sichern „(beim Klemmkugelring: Ring mit der Ringöffnungszange leicht öffnen, Kugel mit der Pinzette einsetzen)“. Gleicher Zusatz in L9-4 Schritt 19.
5. **Helix-Tray eindeutig machen:** In L9-2 Schritt 5 und Checkliste „Arbeitsplatz“ „dazu“ durch „statt Kugelgreifer und Klemmzange“ ersetzen oder sagen, was mit ungeöffneten Einweg-Packungen passiert.
6. **Brustwarzen-Regel ins Datenblatt L8-13** übernehmen; „Material pro Piercing“ in L11-7 auf „Klemme laut Datenblatt“ umstellen.
7. **Reihenfolge der übrigen Gruppe-A-Piercings** in L11-7 `[Ausbilder]`.
8. **Kleinigkeiten:** Kontrollpunkt Schmuckart im Rollenspiel; „nur am Modell“ beim Lineal in der Materialliste; Grafik `labor-ablauf` Schritt 3 als Schema kennzeichnen; „(wenn du selbst aufbereitest)“ in L11-2, L5 „Der Arbeitsplatz“, L11-4 und Trockenübung 15; „oder Dienstleister“ bei der Gazeklemme (Glossar, L7-2, L8-Einleitung); Titel der Einweg-Liste; Monroe/Madonna bei den Snaptiles; einheitlich „Septum-Zange“.
9. **Noch offen beim Ausbilder** (nicht als Fehler gezählt): Gruppe für Bauchnabel inverse, Hautmarker steril oder nicht, Praxistag einzeln dazubuchen, Einzelfotos von Snaptile, Gazeklemme, Septum-Zange und Pinzette in L7-4/L7-5, Starterpaket-Zusammenstellung und Kaufbarkeit.
