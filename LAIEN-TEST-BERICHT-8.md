# Laien-Test 8: Online-Kurs „Fahrschule“ der Piercing Akademie

Testperson: absoluter Laie. Ich kenne Piercen nur von der Ohrlochpistole beim Juwelier. Ich habe die Fahrschule gekauft und will danach selbst Menschen stechen, und zwar alle Piercings der Gruppe A, nicht nur das Ohrläppchen.

**Was ich durchgearbeitet habe (nur Deutsch):**
- Module 1 bis 11 mit allen Lektionsfragen
- die erzeugten Zusatzfragen (`fragen-generiert.js`, nur gelesen)
- Glossar und alle Checklisten (`glossar-checklisten.js`)
- Praxislabor mit Materialliste, Übungsset, Trocken- und allen 17 Stichübungen (`praxislabor.js`)
- die Texte aller 19 Animationen (`animationen.js`)
- die deutschen Grafiktexte (`grafiken-text.js`)
- Abschluss-Seite und Starterpaket (`abschluss.js`)
- die deutschen Texte in `kurs.js` und `inhalte/ui.js`
- `AUSBILDER-ENTSCHEIDUNGEN.md`
- die fünf Vorlagen-PDFs in `kurs-prototyp/vorlagen/` (mit `pdftotext`)
- **Stichproben in `inhalte/en` und `inhalte/es`:** Knorpelregel (L10-1, L10-2, L1-4, L3-2, Glossar, Checkliste), Tray-Satz (Praxislabor, Checkliste), Übungsregel (L11-7, Praxislabor), Übungspad und Einweg-Liste (L11-5, L11-7), Bauchnabel und Brustwarze (L8-12, L8-13, Stichübung). Die neuen Regeln stehen dort inhaltlich gleich wie im Deutschen.

**Schwerpunkt dieses Tests:** die Stellen, die nach Bericht 7 geändert wurden: Knorpelpflege, Tray-Aufbau, Übungsregel Paket Basis, Einweg-/Mehrweg-Instrumente, Übungspad, Brustwarze, Bauchnabel.

**App-Prüfung mit Playwright** (Chromium, `kurs-prototyp/index.html?lang=de`, `#alles`, 390 px breit; die Dateien kamen direkt von der Festplatte, nichts ging nach außen): Übersicht, Modul 8 und 9, Lektionen L8-1, L8-2, L8-4, L8-5, L8-7, L8-8, L8-9, L8-10, L8-12, L8-13, L9-2, L9-3, L10-1, L10-2, L10-6, L11-5, L11-7, L5-1, L5-10, L5-16, L7-5, L7-7, L1-4, L3-2, Modulprüfungen 8, 9 und 10, Praxislabor, Materialliste, Glossar, Checklisten, Prüfungssimulation, Fehler-Training, „Geschafft“ und Bescheinigung. Alle Seiten laden, keine läuft über den Rand. Alle 17 Animationen im Praxislabor habe ich Schritt für Schritt durchgeklickt: Jeder Schritt hat eine Grafik. Bildschirmfotos angesehen: `labor-ablauf` Schritt 2, `labor-augenbraue` Schritt 12, `labor-brustwarze` Schritt 5, `labor-bauchnabel` Schritt 2. Für alle 19 Animationen gibt es genau so viele mp3 wie Schritte.

**Konsolenfehler:** 0. Keine fehlgeschlagenen Anfragen, keine fehlenden Dateien.

**Nicht gelesen:** `buch/`, `stimme-privat/`. `werkzeuge/fragen-erzeugen.js` habe ich weder ausgeführt noch geladen. Die Videos (`beispiele/*.mp4`) habe ich nicht geprüft, sie werden gerade neu gebaut.

**Wie Fundstellen angegeben sind** (wie in Bericht 5 bis 7):
- „L9-2“ heißt Modul 9, Lektion 2, gezählt wie in der App ab 1.
- Erzeugte Fragen stehen mit ihrem Schlüssel aus `fragen-generiert.js`: „8-6“ heißt Modul 8, Lektionsindex 6 ab 0.
- Zeilenangaben („Z.“) beziehen sich auf die Quelldatei.
- Bei Animationen nenne ich die Id und den Schritt, gezählt wie in der App ab 1.

**Was ich nicht als Fehler melde:**
- Die festen Regeln des Ausbilders (Alkoholtupfer vor dem Stich, nach dem Anzeichnen „nochmals“ mit Alkohol tupfen, Kodan erst danach, Mund mit Chlorhexamed; Handschuhe vor dem Aufbau und den ganzen Vorgang an; Aufbau des Arbeitsplatzes; Kugeln mit Kodan; Reihenfolge Nadel → Abwurf → Klemme ab → Ansatz ab, Schmuck schieben; Tragus-Röhrchen herausziehen; Helix mit Klemmkugelring; Mindestalter wie in `modul-02.js`; Eiswürfel aus Kamillentee; keine Händlernamen für Trays und Kochsalzlösung; Snaptile ist eine durchsichtige Plastikpinzette).
- Die Gruppen A bis D und dass Gruppe B erst nach sicherem Stechen der Gruppe A kommt.
- Dass „mit Erfahrung“ keine feste Zahl hat (bewusste Entscheidung, AUSBILDER-ENTSCHEIDUNGEN Z. 28).
- Dass die Animationen schematisch sind und die echten Clips später kommen.
- **Neu:** Die Shopnamen Youlindo und Murostar im Starterpaket und in L11-5 (erlaubt).
- **Neu:** Die Videos `beispiele/*.mp4` (werden gerade neu gebaut, nicht geprüft).

---

## 1. Gesamteindruck und Note

Seit Bericht 7 ist der Kurs wieder besser geworden. Von den sechs Widersprüchen aus Bericht 7 sind vier ganz und zwei weitgehend behoben. Vor allem der wichtigste Punkt ist erledigt: Das Kundenblatt sagt zur Knorpelpflege jetzt nur noch eine Sache.

**Was jetzt stimmt:**
- **Knorpelpflege (W1 aus Bericht 7):** Überall gleich und widerspruchsfrei: „Bei Knorpelpiercings (zum Beispiel Helix, Tragus, Conch, Rook, Nasenflügel) bis zur Abheilung kein Leitungswasser an die Wunde: zum Abspülen nur sterile Kochsalzlösung; Prontolind bleibt erlaubt. Ab dem ersten Tag. Beim Duschen das Piercing nicht direkt abbrausen; danach mit steriler Kochsalzlösung nachspülen und trocken tupfen.“ (L10-1, Checkliste, `pflegehinweise.pdf`, `checklisten.pdf`, AUSBILDER-ENTSCHEIDUNGEN Abschnitt 9). L10-2, L1-4, L3-2, Glossar „Prontolind“ und „Kochsalzlösung“ und `abschluss.js` passen dazu. Nasenflügel und Duschen sind drin. Die Quizfragen L10-2 F3 und L1-4 F5 bleiben richtig. Englisch und Spanisch sagen dasselbe.
- **Tray-Aufbau (W2):** Die Instrumente bleiben in ihrer Sterilverpackung im Tray, die Kugeln kommen ausgepackt in die kleinen Fächer und werden dort mit Kodan desinfiziert. Das steht jetzt gleich in L9-2 Schritt 5, Checkliste „Arbeitsplatz vor jedem Kunden“, Praxislabor Trockenübung 1 und `labor-ablauf` Schritt 2. (Ein Rest bleibt, siehe W1 unten.)
- **Mehrweg-Kennzeichnung (W3):** Einführhilfen, Messschieber und Pinzette tragen jetzt auch „wiederverwendbar – nur mit Autoklav ab dem ersten Kunden; sonst sterile Einwegware nutzen“.
- **Aufbereitung (W4):** Die Hygieneplan-Vorlage hat jetzt zwei Zeilen („Instrumente, Einweg: Nach Gebrauch entsorgen“ / „Instrumente, Mehrweg: … autoklavieren (selbst oder über einen Sterilisations-Dienstleister mit Nachweis)“). L5-16 nennt den Dienstleister, AUSBILDER-ENTSCHEIDUNGEN Z. 13 und Z. 486 sind angepasst.
- **Übungspad (W5):** steht im Starterpaket und in L11-5.
- **Übungsregel (W6):** L11-7, Praxislabor (Einleitung und Sicherheit) und Übungsvorlage sagen jetzt: „Am Menschen stichst du nur Piercings, die du vorher genau so am passenden Silikonmodell geübt hast. Ohne Silikonnase, -mund, -zunge oder -bauchnabel bleiben diese Piercings für dich tabu, bis du sie geübt hast.“ Das ist klar.
- **Neu und hilfreich:** die Liste „Einweg-Ausstattung pro Kunde (ohne Autoklav)“ in L11-7, der Satz „Plane so viele Instrumenten-Sets, wie du Kunden zwischen zwei Autoklav-Durchläufen hast“, bei der Brustwarze „Die Stichrichtung (von außen oder von innen) ist nicht entscheidend … Stich von der Seite, die du besser siehst“ und „stich deine erste Brustwarze am Praxistag unter Aufsicht“, beim Bauchnabel „Standard ist oberhalb des Nabels. Unterhalb (inverse) … ist nichts für den Anfang“.
- **Kleinigkeiten aus Bericht 7:** gebogene Banane in `labor-augenbraue` Schritt 12 (Bildschirmfoto geprüft), „(Gruppe B)“ im Titel von `labor-rook` und `labor-christina`, „Instrumentenschale“ in L5-10 F2 ersetzt, „Sterile Kochsalzlösung“ im Starterpaket, Messschieber in der Tray-Liste (L9-2, Checkliste), Übersichtstext „Am Menschen wird erst am Praxistag gestochen“.

**Was mich noch stört, nach Wichtigkeit:**

1. **Tray, Schritt 5: Ersteinsatz und Kugeln liegen bereit, bevor ich den Schmuck überhaupt gewählt habe** (W1). Schritt 7 sagt, die Schmuckart wählst du erst dort und die Länge erst nach dem Messen.
2. **Einweg-Liste unvollständig** (W2): Die Klemmzange fehlt, und „Kugelgreifer oder Pinzette“ passt nicht zum Ablauf, der beides bzw. Kugelgreifer plus Klemmzange braucht.
3. **Messschieber: drei verschiedene Aussagen** (W3): Starterpaket „nur mit Autoklav, sonst Einweg“, Einweg-Liste „pro Kunde“, aber Hygieneplan und Modul 5/7 „ohne Hautkontakt nur wischdesinfizieren“ und L9-2 „bei Bedarf“.
4. **„Freiwillig“ gegen „tabu“** (W4): Die Übungen 11–16 heißen weiter „freiwillig“ und „den Ablauf zeigt dir in jedem Fall die Animation“.
5. **Autoklav ohne Alternative auf der Abschluss-Seite** (W5).

**Note: 1– (sehr gut, diesmal knapp an der glatten 1).**
- Was in Bericht 7 für die glatte 1 gefehlt hat, ist zur Hälfte erledigt: Die Knorpelpflege ist eindeutig, auch auf dem Kundenblatt. Schritt 5 ist deutlich besser, hat aber noch einen Reihenfolge-Haken (W1).
- Alle fünf neuen Widersprüche sind kleiner als die in Bericht 7. Keiner steht auf einem Kundenblatt. W2 und W3 betreffen nur den Einkauf, W4 und W5 nur die Wortwahl.
- Für die glatte 1: W1 bis W3 klären. Das sind wenige Sätze.

---

## 2. Fühle ich mich bereit? Gruppe A je Piercing

**Legende** (wie in Bericht 5 bis 7):
- **bereit:** Ich kenne Stelle, Kanüle, Klemme, Schmuck, Richtung und Reihenfolge. Ich habe eine Animation gesehen und es am Silikonmodell geübt.
- **fast:** Datenblatt und Animation sind da, aber die Übung fehlt oder eine Angabe ist unklar.
- **nicht bereit:** Es gibt nur das Datenblatt, keine Animation und keine Übung.

**Für alle Zeilen gilt:**
- Pflege: Bei Helix, Tragus, Conch und Nostril weiß ich jetzt genau, was ich der Kundin sage (kein Leitungswasser, sterile Kochsalzlösung, Prontolind erlaubt, beim Duschen nicht abbrausen).
- Instrumente: Ohne Autoklav nehme ich Einweg. Welche genau, steht jetzt in L11-7, nur die Klemmzange fehlt (W2).
- Tray: Wann ich Ersteinsatz und Kugeln bereitlege, ist noch unklar (W1).

| Piercing | Datenblatt | Animation | Stichübung | Urteil | Was fehlt |
|---|---|---|---|---|---|
| Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **ja, bereit** | nichts |
| Upper Lobe | ✓ 18G, Snaptile, Labret 1,2 × 8, ab 14 | ✓ | ✓ | **ja, bereit** | nichts |
| Helix | ✓ 18G, Snaptile, BCR 1,2 / 10 mm | ✓ | ✓ | **ja, bereit** | nichts; die Pflegeregel ist jetzt eindeutig. Ohne Autoklav: Einweg-Pinzette **und** Einweg-Ringöffnungszange nötig, die Liste sagt „Kugelgreifer oder Pinzette“ (W2) |
| Tragus | ✓ 18G, Snaptile, Labret 1,2 × 8 | ✓ | ✓ | **ja, bereit** | nichts |
| Conch | ✓ 18G, Snaptile, Labret 1,2 × 9, Standard innen | ✓ | ✓ (innen und außen) | **ja, bereit** | nichts |
| Nostril | ✓ 18G, Snaptile, Labret 1,2 × 7, Platte innen, ab 18 | ✓ | ✓ (Silikonnase) | **ja, bereit** | Knorpelregel gilt jetzt ausdrücklich („Nasenflügel“). Nur mit Silikonnase, sonst tabu; trotzdem empfiehlt L11-7 das Nostril schon als fünftes Piercing (4.1) |
| Septum | ✓ 18G, Septum-Zange, Hufeisen 1,2 / 8 mm | ✓ | ✓ (Silikonnase) | **ja, bereit** | Den Sweet Spot ertasten lerne ich an der Silikonnase nur bedingt |
| Augenbraue | ✓ 18G, Snaptile, Banane 1,2 × 12, von unten, nicht rasieren | ✓ (Banane jetzt gebogen) | ✓ (Übungspad) | **ja, bereit** | nichts; Übungspad jetzt im Starterpaket |
| Labret | ✓ 18G, Snaptile, Labret 1,2 × 10 | ✓ | ✓ (Silikonmund) | **ja, bereit** | nichts |
| Medusa / Monroe / Madonna | ✓ im Labret-Datenblatt, Lage beschrieben | ✓ (Medusa) | ✓ (Silikonmund) | **ja, bereit** | nichts |
| Zunge | ✓ 16G, Gazeklemme, Barbell Titan 1,6 × 20 | ✓ | ✓ (Silikonzunge) | **ja, bereit** | nichts |
| Bauchnabel | ✓ 16G, Gazeklemme, Banane PTFE 1,6 × 14, Standard oberhalb | ✓ | ✓ (Silikonbauchnabel) | **ja, bereit** | nichts; „unterhalb (inverse)“ hat keine Gruppe (4.1) |
| Brustwarze | ✓ 16G, Gazeklemme, Barbell 1,6 × 16, horizontal, Seite egal | ✓ | ✓ (Übungspad) | **ja, bereit (knapp)** | Seite jetzt geklärt, Pad im Starterpaket. Geübt wird aber nur an einer flachen Hautfalte; der Kurs rät selbst zur ersten Brustwarze unter Aufsicht. Im Paket Basis gibt es diesen Praxistag nicht (4.2) |

**Bilanz Gruppe A:**
- bereit: 13 (Lobe, Upper Lobe, Helix, Tragus, Conch, Nostril, Septum, Augenbraue, Labret, Medusa/Monroe/Madonna, Zunge, Bauchnabel, Brustwarze)
- fast: 0
- nicht bereit: 0

Bericht 7 hatte: bereit 12, fast 1, nicht bereit 0. Die Brustwarze ist aufgestiegen, weil Einstichseite und Übungspad geklärt sind. Ehrlich gesagt bleibt sie mein unsicherstes Piercing.

**Ehrlicher Zusatz zum Paket Basis:** Bericht 7 schrieb, dass ich ohne Silikonnase, -mund, -zunge und -bauchnabel sechs Piercings nur aus der Animation kenne. Das ist jetzt geregelt: Diese sechs sind dann „tabu, bis du sie geübt hast“. Das finde ich richtig und verständlich. Nur das Wort „freiwillig“ passt nicht mehr dazu (W4).

**Sind die Gruppen B, C und D klar erkennbar?** Ja.
- L8-1 hat die Liste, jedes Datenblatt beginnt mit der Gruppe.
- Die Stichübung Industrial heißt „Industrial (Gruppe B – erst mit Erfahrung am Menschen)“.
- `labor-rook` und `labor-christina` tragen „(Gruppe B)“ jetzt im Titel.

---

## 3. Widersprüche

Gefunden habe ich **5**. Alle sind neu oder erst durch die Änderungen seit Bericht 7 entstanden. W1 betrifft den Ablauf am Kunden, W2 und W3 den Einkauf, W4 und W5 nur die Wortwahl.

### W1. Tray, Schritt 5: Ersteinsatz und Kugeln liegen bereit, bevor der Schmuck gewählt ist

- **Seite A (Schritt 5, Aufbau während der Kunde unterschreibt):**
  - `modul-09.js` L9-2 Schritt 5 (Z. 34): „Die Kugeln kommen beim Aufbau ausgepackt in die kleinen Fächer und werden dort mit Kodan desinfiziert. Das Snaptile kommt oben über das Tray, der Ersteinsatz links daneben.“
  - Ebenso `labor-ablauf` Schritt 2 („Die Kugeln legst du ausgepackt in die kleinen Fächer und desinfizierst sie mit Kodan“), Checkliste „Arbeitsplatz vor jedem Kunden“ (`glossar-checklisten.js` Z. 123–124: „Schmuckstab des Ersteinsatzes (mit Überlänge) bereitgelegt“, „Kugeln ausgepackt in den kleinen Fächern“) und Praxislabor Trockenübung 1 (`praxislabor.js` Z. 24).
- **Seite B (Schritt 7, erst nachdem der Kunde den Raum betreten hat):**
  - `modul-09.js` L9-2 Schritt 7 (Z. 36): „Die Stelle begutachten und den passenden Ersteinsatz wählen (Überlänge!): Hier wählst du die Schmuckart; die genaue Länge legst du nach dem Messen (zwischen 9 und 9a) fest, erst dann öffnest du die Verpackung.“
  - Ebenso `labor-ablauf` Schritt 3 („Die genaue Länge mit Überlänge legst du erst nach dem Messen fest“) und L6 (`modul-06.js` Z. 181).
- **Problem für mich:**
  - In Schritt 5 kenne ich weder die Schmuckart noch die Länge. Welchen Ersteinsatz lege ich dann „links daneben“, und welchen „Schmuckstab mit Überlänge“ hake ich in der Checkliste ab?
  - Die Kugelgröße hängt vom Schmuck ab (Starterpaket: 1,2 × 3 mm, 1,6 × 4 mm, 1,6 × 5 mm). Packe ich in Schritt 5 Kugeln aus, die ich in Schritt 7 vielleicht nicht brauche? Was passiert dann mit den ausgepackten, mit Kodan besprühten Kugeln?
  - Dazu passt die Selbstkontrolle der Trockenübung nicht ganz: „Das Sterilgut lag verpackt bereit“ (`praxislabor.js` Z. 34), obwohl die Kugeln ausgepackt sind.
  - Die Grafik zu `labor-ablauf` Schritt 2 zeigt die Instrumente unverpackt im Tray und den Ersteinsatz mit Kugel im Beutel. Der Text sagt „in ihrer Sterilverpackung“.
- **Vorschlag:** `[Ausbilder]` Einen Satz zur Reihenfolge, zum Beispiel: „In Schritt 5 legst du nur die Instrumente bereit. Ersteinsatz und passende Kugeln legst du nach Schritt 7 (Schmuckart gewählt) dazu; die Kugeln kommen dann ausgepackt ins Fach und werden mit Kodan desinfiziert. Die Verpackung des Schmuckstabs öffnest du erst nach dem Messen.“ Oder Schritt 5 und 7 so umstellen, dass die Schmuckwahl vor dem Aufbau liegt (zum Beispiel im Gespräch in Schritt 1–4). Die Kodan-Regel selbst melde ich nicht. In der Trockenübung die Kontrolle in „Die Instrumente lagen verpackt bereit, die Kugeln ausgepackt im Fach“ ändern.

### W2. „Einweg-Ausstattung pro Kunde“: Klemmzange fehlt, „Kugelgreifer oder Pinzette“ passt nicht zum Ablauf

- **Seite A:** `modul-11.js` L11-7 Z. 175–182: „Sterile Einweg-Klemme bzw. Snaptile oder Gazeklemme“, „Einwegschere“, „Einweg-Kugelgreifer oder Einweg-Pinzette“, „Einweg-Messschieber aus Kunststoff“, „Bei Septum: Einweg-Septumzange“, „Bei Ringen: Einweg-Ringöffnungszange“, „Einführhilfe, steril und einzeln verpackt“.
- **Seite B:**
  - `modul-09.js` L9-3 Z. 90–91 (Schritte 18–19): „Kugel greifen.“ „Schmuck mit der Klemmzange festhalten und die Kugel fest aufdrehen.“ Ebenso jede Stichübung („die zweite Kugel mit dem Kugelgreifer aufdrehen und den Stab dabei mit der Klemmzange halten“) und alle Animationen.
  - `modul-07.js` L7-7 Z. 150: Steril sein müssen „… Kugelgreifer, Pinzette, Klemmzange, Ringöffnungs- und Ringschließzange …“.
  - Starterpaket (`abschluss.js` Z. 16): „Klemmzangen (wiederverwendbar – nur mit Autoklav …; sonst sterile Einwegware nutzen)“. Eine Einweg-Klemmzange muss ich also auch kaufen.
- **Problem für mich:**
  - Bei Labret, Barbell und Banane brauche ich Kugelgreifer **und** Klemmzange. Die Klemmzange steht nicht in der Liste. „Einweg-Klemme“ verstehe ich als Klemme mit Fenster (Snaptile, Gazeklemme), so wie das Wort im ganzen Kurs gebraucht wird.
  - Beim Helix brauche ich Pinzette **und** Ringöffnungszange, aber keinen Kugelgreifer. „Kugelgreifer oder Pinzette“ klingt, als dürfte ich eins von beiden weglassen.
  - Kleinigkeit: Die Einführhilfe brauche ich beim Erststich nach dem Kurs gar nicht (nur bei Schmuckwechsel oder Zunge kürzen). Sie steht trotzdem „pro Kunde“ in der Liste.
- **Vorschlag:** Liste so schreiben: „Klemme (Snaptile, Gazeklemme oder Septum-Zange, je nach Datenblatt)“, „Einwegschere“, „Einweg-Klemmzange“, „Einweg-Kugelgreifer (bei Stäben)“, „Einweg-Pinzette und Einweg-Ringöffnungszange (bei Klemmkugelringen, z. B. Helix)“, „Einweg-Messschieber, wenn du am Kunden misst“, „Einführhilfe nur bei Schmuckwechsel“.

### W3. Messschieber: Autoklav-Pflicht, Einweg pro Kunde oder nur wischdesinfizieren?

- **Seite A (immer steril):**
  - Starterpaket (`abschluss.js` Z. 18): „Messschieber aus Edelstahl (wiederverwendbar – nur mit Autoklav ab dem ersten Kunden; sonst sterile Einwegware nutzen)“. Ebenso L11-5 (`modul-11.js` Z. 99: „… Messschieber und Einführhilfen sind wiederverwendbar: nur mit Autoklav ab dem ersten Kunden; sonst sterile Einwegware nutzen“).
  - L11-7 Z. 179: „Einweg-Messschieber aus Kunststoff“ als Teil der „Einweg-Ausstattung pro Kunde“.
- **Seite B (steril nur bei Hautkontakt, sonst desinfizieren oder gar nicht):**
  - `vorlagen/hygieneplan-vorlage.pdf`: „Werkzeuge ohne Hautkontakt außerhalb des Sterilfelds (z. B. Taschenlampe, Messschieber) – nach Gebrauch – Reinigen und wischdesinfizieren“.
  - `modul-05.js` L5-1 Z. 19: „Reinigung und Desinfektion von Gegenständen ohne Kontakt zum Sterilfeld (zum Beispiel Taschenlampe oder ein Messschieber, der nur Schmuck misst)“; L5-13 Frage (Z. 320): „Gereinigt und desinfiziert, z. B. Taschenlampe oder Messschieber“; L7-7 Z. 151.
  - `modul-09.js` L9-2 Z. 44: „Ohne sterilen Messschieber misst du ohne Hautkontakt mit einem sterilen Lineal oder nach Augenmaß.“ L9-2 Schritt 5: „bei Bedarf den sterilen Messschieber“.
- **Problem für mich:** Ohne Autoklav weiß ich nicht: Darf ich den Edelstahl-Messschieber aus dem Paket überhaupt benutzen (zum Beispiel nur am Schmuck, wischdesinfiziert), oder muss ich ihn weglegen und pro Kunde einen Einweg-Messschieber kaufen? Und wo bekomme ich ein „steriles Lineal“? Das steht in keiner Liste.
- **Vorschlag:** Im Starterpaket und in L11-5 beim Messschieber ergänzen: „am Kunden (Hautkontakt) nur steril: autoklaviert oder als Einweg-Messschieber; zum Messen von Schmuck reicht Wischdesinfektion“. In der Einweg-Liste „Einweg-Messschieber, wenn du am Kunden misst (sonst Augenmaß)“. Das „sterile Lineal“ entweder in die Materialliste aufnehmen oder streichen.

### W4. „Freiwillig“ und „den Ablauf zeigt dir in jedem Fall die Animation“ gegen „tabu, bis du sie geübt hast“

- **Seite A (neu):** L11-7 (`modul-11.js` Z. 143), Praxislabor Einleitung und Sicherheit (`praxislabor.js` Z. 532, 539), Übungsvorlage: „Ohne Silikonnase, -mund, -zunge oder -bauchnabel bleiben diese Piercings für dich tabu, bis du sie geübt hast.“
- **Seite B:**
  - Materialliste (`praxislabor.js` Z. 508): „Silikon-Nase, -Mund, -Zunge und -Bauchnabel … sonst freiwillig selbst kaufen; den Ablauf zeigt dir in jedem Fall die Animation“.
  - Material jeder Übung 11–16 (Z. 760, 783, 806, 829, 853, 876): „Im Paket Komplett im Übungsset, sonst freiwillig selbst kaufen. Ansehen kannst du dir den Ablauf in jedem Fall in der Animation.“
  - Die Übungen heißen weiter „(freiwillig)“ (Praxislabor und Übungsprotokoll in `uebungsvorlage.pdf`).
- **Problem für mich:** Der neue Satz ist eindeutig. Wer aber nur die Materialliste oder eine einzelne Übung liest, versteht „freiwillig“ und „die Animation reicht“. Das ist kein echter Regelwiderspruch mehr, aber eine Falle für Leute wie mich, die nur querlesen.
- **Vorschlag:** „(freiwillig)“ ersetzen durch „(Pflicht, bevor du dieses Piercing am Menschen stichst)“, und den Satz „Ansehen kannst du dir den Ablauf in jedem Fall in der Animation“ ergänzen um „; am Menschen stichst du es erst, wenn du es am Modell geübt hast“.

### W5. Abschluss-Seite: „Außerdem brauchst du … Autoklav“ ohne die anderen zwei Wege

- **Seite A:** `modul-11.js` L11-7 Z. 173: zwei Wege, sterile Einweg-Instrumente oder Mehrweg mit Autoklav „oder du lässt die Instrumente über einen Dienstleister sterilisieren“. Ebenso Hygieneplan-Vorlage und L5-16.
- **Seite B:**
  - `abschluss.js` Z. 53–58 unter „Außerdem brauchst du für dein Studio“: Gruppe „Aufbereitung wiederverwendbarer Instrumente“ mit „Ultraschallbad …“, „Autoklav“, „Sterilisationsbeutel …“, „Schutzbrille …“, ohne Hinweis auf Einweg oder Dienstleister.
  - `modul-07.js` L7-7 Z. 150: „wiederverwendbare Instrumente werden nach jedem Kunden aufbereitet und im Autoklav sterilisiert“ (ohne Dienstleister).
  - Checkliste „Instrumente aufbereiten“ (`glossar-checklisten.js` Z. 142 ff., `checklisten.pdf`): nur der eigene Autoklav.
- **Problem für mich:** Nach „Außerdem brauchst du“ kaufe ich einen Autoklav, obwohl L11-7 sagt, dass es auch ohne geht.
- **Vorschlag:** In `abschluss.js` die Gruppe überschreiben mit „Nur wenn du wiederverwendbare Instrumente selbst aufbereitest (sonst Einweg oder Sterilisations-Dienstleister, Modul 11)“. In L7-7 „im Autoklav sterilisiert (selbst oder über einen Dienstleister)“.

---

## 4. Unklare oder fehlende Erklärungen für Laien

### 4.1 Unklar

- **Nostril als frühes Piercing, aber Silikonnase „freiwillig“:** L11-7 (Z. 141) sagt „zuerst Lobe und Upper Lobe, dann Helix, Tragus und Nostril“. Das Nostril darf ich aber nur stechen, wenn ich die Silikonnase habe (Z. 143). Wer im Paket Basis keine Nase kauft, darf das fünfte Piercing der Liste nicht stechen. Ein Halbsatz „(Nostril nur, wenn du es an der Silikonnase geübt hast)“ würde helfen.
- **Bauchnabel unterhalb (inverse):** „nichts für den Anfang“ ist klar, aber in welche Gruppe gehört es (B oder C)? Die Gruppenliste in L8-1 nennt nur „Bauchnabel“ in Gruppe A.
- **Stift im Tray:** L9-2 Schritt 5 legt den „Stift“ steril verpackt ins Tray. Die Checkliste führt den Einmal-Hautmarker getrennt vom Tray (Z. 125), und AUSBILDER-ENTSCHEIDUNGEN Z. 150 nennt „ein Stift außerhalb des Trays“ unsteril. Ist der Hautmarker steril verpackt oder nicht?
- **Klemme im Tray:** L9-2 Schritt 5 nennt nur „Das Snaptile kommt oben über das Tray“. Bei Zunge, Bauchnabel und Brustwarze ist es die Gazeklemme, beim Septum die Septum-Zange. Ein „bzw. die Klemme aus dem Datenblatt“ würde reichen.

### 4.2 Lücken für das Ziel „Gruppe A sicher an Menschen“

- **Einweg oder Mehrweg: Was empfiehlt die Akademie dem Anfänger?** L11-7 erklärt beide Wege sauber. AUSBILDER-ENTSCHEIDUNGEN Z. 13 zitiert sogar München: „Es ist daher zu empfehlen, verpackt sterilisierte Einmalprodukte zu verwenden“. Das Starterpaket liefert aber Mehrweg-Instrumente, die ich ohne Autoklav, Sachkunde (30–40 Stunden laut L11-7) oder Dienstleister nicht benutzen darf. Ein klarer Satz „Für den Anfang empfehlen wir …“ fehlt mir. `[Ausbilder]`
- **Brustwarze im Paket Basis:** Der Kurs rät „Wenn du kannst, stich deine erste Brustwarze am Praxistag unter Aufsicht“. Im Paket Basis gibt es keinen Praxistag. Was soll ich dann tun: einzeln einen Praxistag buchen (geht das?), aufsteigen oder warten? `[Ausbilder]`
- **Pflegegespräch Helix (Trockenübung 14):** Die Selbstkontrolle (`praxislabor.js` Z. 294) fragt nur „ein Pflegemittel …, das für Knorpel geeignet ist, und kein Octenisept“. Die neue Regel „kein Leitungswasser, beim Duschen nicht abbrausen“ wird gerade hier nicht abgefragt. Ein Kontrollpunkt mehr würde sie festigen.
- **Fotos** (aus Bericht 3 bis 7, weiter offen): Snaptile, Gazeklemme und Septum-Zange sehe ich nicht einzeln, nur im Sammelfoto (L7-4). In der Galerie „Die Hilfswerkzeuge“ (L7-5, `modul-07.js` Z. 114) fehlt die Pinzette weiter.

### 4.3 Quizfragen

Ich habe keine unfaire oder falsche Frage gefunden, auch nicht in `fragen-generiert.js`. Die Fragen hängen nicht an den neuen Regeln: L10-2 F3 („Ja, Prontolind darf er auch am Knorpel nehmen“) und L1-4 F5 sind weiter richtig, weil Prontolind ausdrücklich erlaubt bleibt. L10-6 F5 („Warum empfiehlst du zur Pflege sterile Kochsalzlösung statt Leitungswasser?“) passt jetzt besser denn je. Zur neuen Knorpelregel (Duschen, ab dem ersten Tag) und zur Übungsregel gibt es noch keine Frage; eine je Regel würde sich lohnen.

---

## 5. Kleinigkeiten (Tippfehler, Format, Technik)

- **`labor-ablauf` Schritt 2, Grafik:** Das vierte Instrument heißt im Bild „Klemme“, im Text „Klemmzange“. Im Kurs ist „Klemme“ sonst Snaptile/Gazeklemme. Und die Instrumente sind unverpackt gezeichnet (siehe W1).
- **`labor-ablauf` Schritt 2, Text:** Der Messschieber „bei Bedarf“ fehlt hier, in L9-2 und Checkliste steht er jetzt.
- **Einverständniserklärung (PDF):** „Wildfleischbildung (rote, fleischähnliche Wucherung am Stichkanal, siehe Modul 10)“. Der Kunde hat kein Modul 10; „siehe Modul 10“ streichen.
- **Glossar:** Kein Eintrag für „Übungspad“ und keiner für „Einweg / Mehrweg (wiederverwendbar)“, obwohl beide Wörter jetzt oft vorkommen.
- **AUSBILDER-ENTSCHEIDUNGEN** (intern, für Kunden unsichtbar): Die Stichpunkte „1. Womit anfangen“ (Z. 448 ff.) haben die neue Regel „nur, was du am passenden Modell geübt hast“ noch nicht. Die „Ergänzung zu L9-2 Schritt 5“ (Z. 163 ff.) sagt „Sterilverpackungen öffnest du erst unmittelbar vor der Benutzung“, die Ausnahme für die Kugeln steht dort nicht.
- **Spanisch, Stichprobe Einweg-Liste:** „Pinza estéril de un solo uso“ (Klemme) und „Pinza para bolas o pinzas de un solo uso“ (Kugelgreifer oder Pinzette). „Pinza“ steht im Spanischen für Klemme, Klemmzange („pinza de sujeción“) und Pinzette; das macht W2 dort noch unklarer.

---

## 6. Abgleich mit Bericht 7: Was ist behoben, was ist offen, was ist neu?

### 6.1 Widersprüche W1–W6 aus Bericht 7

| Bericht 7 | Thema | Stand |
|---|---|---|
| W1 | Knorpelpflege: „nur sterile Kochsalzlösung“ gegen „Prontolind auch am Knorpel“ | **behoben** („kein Leitungswasser …; Prontolind bleibt erlaubt. Ab dem ersten Tag“, überall gleich, auch PDF, en, es) |
| W2 | Tray Schritt 5: Instrumente verpackt oder ausgepackt, Kugeln offen oder verpackt | **weitgehend behoben** (Instrumente verpackt, Kugeln ausgepackt, überall gleich). Neu daraus: W1 (Reihenfolge zu Schritt 7) |
| W3 | Messschieber, Einführhilfen, Pinzette ohne Mehrweg-Hinweis | **behoben** (alle drei gekennzeichnet). Neu daraus: W3 (Messschieber ohne Hautkontakt) |
| W4 | Aufbereitung: drei Wege nur in L11-7 | **weitgehend behoben** (Hygieneplan zweigeteilt, L5-16 mit Dienstleister, AUSBILDER-ENTSCHEIDUNGEN Z. 13 und 486). Rest: W5 (Abschluss-Seite, L7-7, Checkliste) |
| W5 | Übungspad fehlt im Starterpaket und in L11-5 | **behoben** |
| W6 | Paket Basis: Üben als Bedingung, aber sechs Übungen freiwillig | **behoben** (Regel „tabu, bis du sie geübt hast“ in L11-7, Praxislabor, Übungsvorlage). Rest: W4 (Wort „freiwillig“) |

**Bilanz:** 4 behoben, 2 weitgehend behoben, 0 offen.

### 6.2 Übrige Punkte aus Bericht 7 (Abschnitte 4 und 5)

| Bericht 7 | Punkt | Stand |
|---|---|---|
| 4.1 | Nostril und Knorpelregel | behoben („Nasenflügel“ in der Beispielliste) |
| 4.1 | Duschen mit Knorpelpiercing | behoben („nicht direkt abbrausen; danach mit steriler Kochsalzlösung nachspülen“) |
| 4.1 | Brustwarze: von welcher Seite | behoben („nicht entscheidend … Stich von der Seite, die du besser siehst“) |
| 4.1 | Bauchnabel oberhalb oder unterhalb | behoben („Standard ist oberhalb“); Gruppe für „inverse“ fehlt (4.1) |
| 4.1 | Messschieber im Tray | behoben in L9-2 und Checkliste; fehlt noch in `labor-ablauf` (5.) |
| 4.2 | Einkaufsliste Einweg-Instrumente | behoben, aber unvollständig (W2) |
| 4.2 | Anzahl Mehrweg-Sets | behoben („Plane so viele Instrumenten-Sets …“) |
| 4.2 | Brustwarze nur am Pad | teilweise behoben (Rat zum Praxistag; im Paket Basis offen, 4.2) |
| 4.2 | Fotos Snaptile, Gazeklemme, Septum-Zange, Pinzette | **offen** |
| 5 | Augenbraue: Banane gerade gezeichnet | behoben |
| 5 | Titel Rook/Christina ohne „Gruppe B“ | behoben |
| 5 | „Instrumentenschale“ in L5-10 F2 | behoben |
| 5 | „Kochsalzlösung“ ohne „steril“ im Starterpaket | behoben |
| 5 | AUSBILDER-ENTSCHEIDUNGEN Abschnitt 9 veraltet | behoben |
| 5 | Übersicht „Gestochen wird erst am Praxistag“ | behoben („Am Menschen wird erst am Praxistag gestochen“) |
| 4.3 | Quizfragen hängen an W1 | erledigt (Prontolind bleibt erlaubt, Fragen richtig) |

**Bilanz:** 14 behoben bzw. erledigt, 2 teilweise, 1 offen (Fotos).

### 6.3 Neu in diesem Bericht

- **W1** Tray: Ersteinsatz und Kugeln in Schritt 5, Schmuckwahl erst in Schritt 7
- **W2** Einweg-Ausstattung pro Kunde: Klemmzange fehlt, „Kugelgreifer oder Pinzette“
- **W3** Messschieber: Autoklav-Pflicht und Einweg pro Kunde gegen Wischdesinfektion
- **W4** „freiwillig“ und „die Animation reicht“ gegen „tabu, bis du sie geübt hast“
- **W5** Abschluss-Seite, L7-7 und Checkliste: nur der Autoklav als Weg
- **Unklar:** Nostril als frühes Piercing trotz „freiwilliger“ Silikonnase, Gruppe für Bauchnabel inverse, Stift im Tray steril oder nicht, Klemme im Tray
- **Lücken:** Empfehlung Einweg oder Mehrweg für Anfänger, Brustwarze im Paket Basis ohne Praxistag, Pflegegespräch Helix ohne Leitungswasser-Regel
- **Format:** „Klemme“ statt „Klemmzange“ in der Ablauf-Grafik, Messschieber fehlt in `labor-ablauf` Schritt 2, „siehe Modul 10“ in der Einverständniserklärung, Glossar ohne „Übungspad“ und „Einweg/Mehrweg“, AUSBILDER-ENTSCHEIDUNGEN Z. 163 ff. und Z. 448 ff., „pinza“ im Spanischen

---

## 7. Nötige Änderungen, nach Priorität

1. **W1 Tray-Reihenfolge** `[Ausbilder]`: In L9-2 Schritt 5, `labor-ablauf` Schritt 2, Checkliste „Arbeitsplatz vor jedem Kunden“ und Trockenübung 1 festlegen, dass Ersteinsatz und passende Kugeln erst nach der Schmuckwahl (Schritt 7) bereitgelegt werden, oder die Schmuckwahl vor den Aufbau ziehen. Selbstkontrolle „Das Sterilgut lag verpackt bereit“ anpassen; Grafik mit verpackten Instrumenten zeichnen.
2. **W2 Einweg-Liste**: Einweg-Klemmzange ergänzen; „Kugelgreifer (bei Stäben)“ und „Pinzette plus Ringöffnungszange (bei Ringen)“ trennen; Einführhilfe nur „bei Schmuckwechsel“. Auch in en/es (dort „pinza“ eindeutig machen).
3. **W3 Messschieber**: Im Starterpaket, L11-5 und Einweg-Liste unterscheiden: am Kunden steril (autoklaviert oder Einweg), am Schmuck reicht Wischdesinfektion. „Steriles Lineal“ in die Materialliste oder streichen.
4. **W4 „freiwillig“**: In Praxislabor (Übungen 11–16, Materialliste) und Übungsvorlage „freiwillig“ durch „Pflicht, bevor du es am Menschen stichst“ ersetzen; L11-7 beim Nostril auf die Silikonnase hinweisen.
5. **W5 Autoklav**: Abschluss-Seite „Aufbereitung wiederverwendbarer Instrumente“ als „nur wenn du selbst aufbereitest“ kennzeichnen; L7-7 um den Dienstleister ergänzen.
6. **Empfehlung für Anfänger** `[Ausbilder]`: Ein Satz in L11-5/L11-7, ob die Akademie zum Start Einweg oder Mehrweg empfiehlt; und was Paket-Basis-Kunden für die erste Brustwarze tun sollen.
7. **Kleinigkeiten**: „Klemmzange“ in der Ablauf-Grafik, Messschieber in `labor-ablauf` Schritt 2, „siehe Modul 10“ aus der Einverständniserklärung streichen, Glossar „Übungspad“ und „Einweg/Mehrweg“, Kontrollpunkt Leitungswasser im Pflegegespräch Helix, Gruppe für Bauchnabel inverse, je eine Quizfrage zur Knorpelregel und zur Übungsregel, AUSBILDER-ENTSCHEIDUNGEN Z. 163 ff. und Z. 448 ff. nachziehen, Einzelfotos der Klemmen und der Pinzette in L7-4/L7-5.
