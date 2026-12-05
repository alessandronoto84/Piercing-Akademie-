# Laien-Test 3: Online-Kurs der Piercing Akademie (Paket Basis)

Testperson: absoluter Laie. Vorwissen: Die Ohrlöcher meiner Cousine hat der Juwelier mit der Ohrlochpistole geschossen. Mehr weiß ich nicht. Ich will Piercer werden und habe das Paket Basis gekauft.

Durchgearbeitet: Module 1 bis 11 mit allen Lektionsfragen, die automatisch erzeugten Fragen (`fragen-generiert.js`), Praxislabor mit Materialliste und allen Stichübungen, die Texte der 16 Animationen (`animationen.js`) und der Grafiken (`grafiken-text.js`), Glossar, Checklisten, Prüfungssimulation, Bescheinigung und Abschluss-Seite (`abschluss.js`). Die App habe ich mit Playwright geöffnet (`#alles`; Abschluss-Seite mit simulierter bestandener Prüfung). Screenshots: `/tmp/claude-0/-home-user-piercing-akademie-/7b4345a6-a335-53ff-9b9b-49e887a3bccd/scratchpad/laie3/`.
Die beiden ersten Berichte habe ich erst nach meinem eigenen Durchgang gelesen. Nicht gelesen: `kurs-prototyp/buch/` und `stimme-privat/`.

Fundstellen: „L5-16“ = Modul 5, Lektion 16 (so zählt die App, ab 1). Erzeugte Fragen nenne ich mit ihrem Schlüssel aus `fragen-generiert.js` (Index ab 0, „8-2“ ist also Modul 8, Lektion 3).

Die Entscheidungen des Ausbilders (sauber und kontrolliert stechen, Seite des Schmucks hängt vom Piercing ab, Ansatz immer abschneiden, Klemme erst nach der Nadel ab, frische sterile Handschuhe, Ringöffnungs- und Ringschließzange, Titan oder PTFE, Zunge 19/20 mm, Lippe 4 mm, Mindestalter als Empfehlung, Shops, Silikonmodelle, Kursbuch nur online, Modul 8 komplett abfragbar) melde ich nicht als Fehler. Wo eine Datei diesen Entscheidungen noch widerspricht, melde ich das.

---

## 1. Gesamteindruck

Der Kurs ist jetzt richtig gut lesbar: kurze Sätze, fast jeder Fachbegriff wird beim ersten Auftreten in einem Halbsatz erklärt, und das Glossar (94 Begriffe) fängt den Rest auf. Den Stich selbst verstehe ich: Kanüle, Nadel raus, Klemme ab, Ansatz abschneiden, Schmuck 2–3 mm ins Röhrchen, schieben statt ziehen. Modul 9 und die neue Checkliste „Der Stich“ erklären das Schritt für Schritt. Viele Widersprüche aus dem zweiten Test sind weg (Teebaumöl, Minderjährige, Bioplast, Ringschließzange, Lidocain-Ballast, Autoklav-Zahlen). Was noch stört, sind vor allem Reste in den Animationen: Beim Industrial wird der Ansatz nicht abgeschnitten, bei Lobe, Upper Lobe und Helix wird die Klemme nie abgenommen, und der Gesamtablauf spricht von 25 statt 26 Schritten. Auf der Startseite steht „Die Handgriffe übst du ohne zu stechen im Praxislabor“, im Praxislabor steche ich aber ins Silikon. Beim Einkauf bin ich fast am Ziel: Die Materialliste ist konkret, aber erst nach der Prüfungssimulation sichtbar, die Handschuhe heißen dort nicht „steril“, und wo ich Instrumententrays und Kochsalzlösung kaufe, steht nirgends. Offen bleibt die wichtigste Frage für mich als Basis-Kunden: Darf ich nach dem Kurs und genug Übung am Silikon irgendwann einen echten Kunden stechen, oder geht das nur über einen Praxistag?

**Zufriedenheitsnote: 2** (gut). Mit den Punkten 1 bis 12 aus Abschnitt 6 wäre es eine 1,5; mit dem Rest eine 1.

---

## 2. Die Module einzeln

### Modul 1 – Berufsbild und Geschichte (`modul-01.js`, 6 Lektionen, 26 Fragen)
**Verständlich:** Ja, sehr. Die Kanülen-Grafik steht jetzt schon in L1-3, der Schritt „Ansatz abschneiden“ auch. Die Ohrlochpistole erklärt mir endlich die Probleme meiner Cousine.
**Stört noch:**
- L1-2: „Initiationsritus“ und „Scarifications“ werden nicht erklärt (kein Prüfungsstoff, aber ich bin gestolpert).

### Modul 2 – Recht, Haftung, Einverständnis (`modul-02.js`, 7 Lektionen, 35 Fragen)
**Verständlich:** Ja. Die Mindestalter-Liste mit dem Satz „entscheidest du für dein Studio selbst“ ist klar.
**Stört noch:**
- L2-4, Frage „Was kann zur Ablehnung des Piercings führen?“: falsche Antwort „Eine bekannte Nickelallergie bei Titan-Schmuck“. In Modul 2 weiß ich noch nicht, dass Titan nickelfrei ist (siehe Abschnitt 4).
- L2-4, Tabelle „Personalien“: „Bestätigung ‚mindestens 18 Jahre alt‘“, direkt nach der Lektion über Kunden ab 10 und ab 14. Ich verstehe: Das ist ein Kästchen im Muster für Volljährige. Ein Halbsatz „(bei Minderjährigen füllen zusätzlich die Eltern aus)“ würde helfen.

### Modul 3 – Anatomie, Haut und Wundheilung (`modul-03.js`, 6 Lektionen, 32 Fragen)
**Verständlich:** Ja. Drei Hautschichten, Knorpel ohne Blutgefäße, Risikozonen im Gesicht, Wundheilung in drei Phasen.
**Stört noch:**
- Das ganze Modul und L3-1, L3-5 tragen in der App sichtbar das Etikett „ENTWURF“. Als zahlender Kunde frage ich mich: Gilt das, oder ändert sich das noch?
- L3-1 zeigt drei Bilder vom selben Hautaufbau (Grafik `haut`, Grafik `haut3d`, Foto `frei-haut-3d` mit englischer Beschriftung). Eins oder zwei reichen.

### Modul 4 – Schmerz und Betäubung (`modul-04.js`, 5 Lektionen, 23 Fragen)
**Verständlich:** Ja, deutlich schlanker als im zweiten Test. „Erlaubt, aber nicht empfohlen“ bei Lidocain ist klar begründet, und die Übung trainiert jetzt das Richtige.
**Stört noch:**
- L4-4, Tabelle: Eisspray hat als Hinweis nur „Wirkt direkt“, Lidocain „laut Akademie nicht empfohlen“. Soll ich Eisspray kaufen und benutzen oder nicht? Es steht auch in keiner Materialliste.

### Modul 5 – Hygiene und steriles Arbeiten (`modul-05.js`, 16 Lektionen, 83 Fragen)
**Verständlich:** Die Grundlagen ja. Die neue Lektion L5-16 „Autoklav: deine Pflichten als Betreiber“ ist genau richtig: Pflichten, dazu „schlag die Zahlen nach“.
**Stört noch:**
- Welche Händedesinfektion mache ich vor dem Piercen: die hygienische (L5-3) oder die chirurgische (L5-4)? Das steht weiterhin nirgends. L5-4 (chirurgisch, Ellenbogen, Hände über Ellenbogenniveau) liest sich wie eine OP-Anleitung.
- L5-8, Frage „Warum werden Behandlung und Aufbereitung räumlich getrennt?“: Die Antwort „reine und unreine Seite“ steht nicht im Lektionstext, nur in der Bildunterschrift der Grafik `studio3d` (und später in Modul 11).
- L5-15, Frage zum Indikationsstreifen: Erklärung „Zum Beispiel bei MELAG-Folien.“ MELAG kommt sonst nirgends vor.
- L5-2, Frage „Fall: Du trägst deinen Ehering“: falsche Antwort „Ich desinfiziere ihn mit“ (Satz bricht ab).
- L5-16 sagt „Arbeitest du nicht mit Einweginstrumenten, brauchst du einen Autoklav“. Kann ich also mit Einweg-Klemmen, Einweg-Schere usw. ganz ohne Autoklav starten? Die Abschluss-Seite listet den Autoklav ohne Einschränkung unter „Außerdem brauchst du“.
**Zu viel Theorie:** L5-2 (Ziele: transient, resident), L5-5 (Hautflora-Tabelle) und L5-6 („Vermeiden“-Liste mit „zu harte Einmalhandtücher“) könnten zusammen eine Lektion sein. Die Grafik mit dem Druckverlauf eines Typ-B-Autoklaven brauche ich nicht.

### Modul 6 – Material und Schmuck (`modul-06.js`, 10 Lektionen, 35 Fragen)
**Verständlich:** Ja. Die Regel „Ersteinsatz G23-Titan oder PTFE, etwa 4 mm Überlänge“ sitzt, die Grafiken zu Stäben, Ringen, Gewinde und Überlänge helfen.
**Stört noch:**
- Wann nehme ich Titan, wann PTFE? Und warum kein PTFE bei der Zunge (L6-6)? Weiter ohne Grund.
- L6-3 „Chirurgenstahl 316L, seltener 316 LVM oder Implantatstahl“ (klingt nach zwei Dingen) gegen L6-7 „Implantatstahl 316LVM“ (ein Ding).
- L6-9, Tabelle und Frage: „Spreizzange“. In Modul 7 heißt dasselbe Werkzeug „Ringöffnungszange“. Die Frage schreibt beides („Spreizzange (Ringöffnungszange)“), die Tabelle nur „Spreizzange“.
- L6-10: „bei Ringen … ausreichend großer Innendurchmesser“. Wie groß ist ausreichend?
- L6-7: „Push-Pin“ steht nur in der Bildunterschrift der Gewinde-Grafik.
**Zu viel Theorie:** Die Anodisier-Grafik mit Volt-Angaben (15 V Bronze … 95 V Grün).

### Modul 7 – Werkzeuge und Instrumente (`modul-07.js`, 7 Lektionen, 42 Fragen)
**Verständlich:** Ja. Kanülenfarben, Werkzeugtabelle, „steril oder nur sauber“. Die Gauge-Lektion L7-2 verstehe ich mit der Grafik `gauge` beim zweiten Lesen.
**Stört noch:**
- L7-7 „Steril oder nur sauber?“: Die Liste der sterilen Instrumente nennt die Pinzette nicht, obwohl sie laut L7-5 die Kugel in den Klemmkugelring setzt. Kugelgreifer ja, Pinzette nein?
- L7-3: „Im Datenblatt steht der Punch auch bei Tragus und Surface; als Anfänger stichst du dort mit der Kanüle.“ Und beim Conch? Dort steht der Punch auch im Datenblatt, und laut L7-3 ist der Punch „hauptsächlich“ für Conch da.
- L7-4: Ein Sammelfoto für alle Zangen; wie ein Snaptile oder eine Gazeklemme aussieht und was das „Fenster“ ist, sehe ich erst in den Animationen (das Glossar erklärt „Fenster“ inzwischen).
- L7-2 ist als Entwurf markiert.

### Modul 8 – Piercing-Arten (`modul-08.js`, 17 Lektionen, 124 Fragen)
**Verständlich:** Ja. Die Datenblätter sind übersichtlich, die Ablehn- und „Nicht durchführen“-Listen klar. Mit den Animationen verstehe ich die Datenblätter.
**Stört noch:**
- Mehrfachangaben ohne Standard (Upper Lobe „18G, 16G“, Septum „18G, 16G“, Intim „16G, 18G“). Nur Lobe und Prinz Albert haben „Standard der Akademie“.
- L8-10 Zunge: Das Datenblatt sagt „Vertikal in der Mitte“, die Animation und das Praxislabor sagen „knapp neben dem Zungenbändchen, leicht schräg nach oben“ und „vorher mit Chlorhexamed spülen lassen“. Das Spülen steht weder im Datenblatt noch im Ablauf (Modul 9).
- L8-6 Daith: „18G (evtl. biegen)“. Was wird wie gebogen?
- L8-7 Septum: Der „Sweet Spot“ steht nur in der Animation und im Glossar, nicht im Datenblatt.
- L8-14 Surface und L8-15 Pubic: „Bar“ im Datenblatt, im Glossar heißt es „Surface Bar“.
- L8-15 Prinz Albert: „Die Nadel zuerst etwas in die Kanüle zurückziehen …“ verstehe ich nicht.
**Zu viel Stoff:** bleibt bewusst (Entscheidung), deshalb kein Punkt.

### Modul 9 – Ablauf, Kundengespräch, Notfälle (`modul-09.js`, 6 Lektionen, 32 Fragen)
**Verständlich:** Ja, das ist jetzt das beste Modul. Stahlnadel statt „Kanüle herausziehen“, Klemme erst danach ab, Ausnahmen „Zunge von unten, Septum seitlich“, Pflichtschritte 7a, 8a, 9a, 13a.
**Stört noch:**
- L9-2 Schritt 9a: Warum zweimal desinfizieren (Alkoholtupfer in Schritt 8, Kodan in 9a)?
- L9-2: Wann öffne ich die Sterilverpackungen und ziehe die Schutzkappe ab, vor oder nach den sterilen Handschuhen? Nach 7a fasse ich Tupfer, Rasierer und Stift an; bleiben die Handschuhe dabei steril?
- Erklärungen „Ablauf Kap. 11“ (L9-1, L9-4) und „Kap. 5.4.“ (L9-6): Ich bin in Modul 9 und denke bei „11“ an Modul 11. Gemeint ist das Kursbuch.

### Modul 10 – Pflege und Wundheilstörungen (`modul-10.js`, 7 Lektionen, 33 Fragen)
**Verständlich:** Ja. L10-1 hat jetzt die komplette Pflegeliste, Prontolind wird erklärt, Teebaumöl ist überall gleich eingeordnet, die Abheilzeiten-Tabelle gilt.
**Stört noch:**
- L10-1: „Etwa 2 Wochen lang 2- bis 3-mal täglich reinigen“. Die Heilung dauert 1 bis 12 Monate. Was macht der Kunde ab Woche 3: gar nichts mehr, einmal täglich?
- L10-3: „Intim 2 bis 3 Monate“ gegen Datenblatt Frenulum (L8-15) „vier bis acht Wochen“.
- L10-6 (Perichondritis) ist als Entwurf markiert.

### Modul 11 – Studio starten (`modul-11.js`, 6 Lektionen, 22 Fragen)
**Verständlich:** Ja. Gewerbe, Gesundheitsamt, Dokumentation, Haftpflicht, Preise, Einkauf mit Shops. Die Rollen der Shops sind jetzt klar.
**Stört noch:**
- Das ganze Modul ist als „ENTWURF“ markiert.
- L11-5: „Instrumententrays und Kochsalzlösung kaufst du woanders.“ Wo? Apotheke, Sanitätshaus, medizinischer Großhandel?
- L11-5: Die Materialliste mit Mengen öffnet sich erst nach der Prüfungssimulation. Ich will aber vorher wissen, was mein Studio kostet.
- Es fehlt eine Seite „Wie geht es nach dem Kurs weiter?“: Was darf ich mit Paket Basis (nur Silikon, und dann?), mit welchen Piercings fange ich an, wo mache ich Sachkundenachweis und Erste-Hilfe-Kurs, grobe Kosten (Autoklav, Ultraschallbad, Haftpflicht).

### Praxislabor (`praxislabor.js`) und Animationen (`animationen.js`)
- Sehr gut: Teil 1 ohne Stechen, Teil 2 Stechen nur ins Silikon, für jedes Paket klar gesagt. Übungen für Nase, Mund, Zunge und Bauchnabel sind dazugekommen.
- `labor-industrial` (Animation): Nach den beiden Stichen wird der graue Ansatz nicht abgeschnitten; der Stab geht direkt ins Röhrchen. Die Stichübung „Industrial“ im Praxislabor schneidet ihn ab.
- `labor-lobe`, `labor-upper-lobe`, `labor-helix`: Das Snaptile wird nie abgenommen. Bei Tragus, Nostril, Septum, Labret, Zunge, Bauchnabel, Brustwarze, Christina und Rook steht „danach die Klemme abnehmen“.
- `labor-ablauf`: „Schematische Übersicht der 25 Schritte“ und „Schritte 22–25“. Modul 9 und das Praxislabor haben 26 Schritte.
- Alle Einzel-Animationen beginnen mit dem Alkoholtupfer, ohne „Hände desinfizieren, sterile Handschuhe“ und ohne Kodan nach dem Anzeichnen. Ein Hinweis „wie in Modul 9, hier nicht gezeigt“ würde reichen.
- `labor-christina`: „Die Kanüle, 16G oder 18G, mit der Kundin absprechen.“ Woher soll die Kundin das wissen?
- Kleinigkeiten in „Du brauchst“: Lobe nennt den Alkoholtupfer, aber kein Schritt benutzt ihn; Industrial und Zunge nennen keine Klemmzange bzw. keinen Kugelgreifer, obwohl Kugeln aufgedreht werden.
- Die echten Clips fehlen weiter („gibt es bald“).

### Glossar und Checklisten (`glossar-checklisten.js`)
- Glossar: vollständig für meine Bedürfnisse. Einzig „Bowie-Dick-Test: Täglicher Test … mit fraktioniertem Vorvakuum“ widerspricht L5-16 („wie oft, steht in der Anleitung deines Geräts“), und „fraktioniert“ ist unerklärt.
- Checkliste „Vor dem ersten Kunden des Tages“: „Bowie-Dick-Test am Autoklav (bei Vorvakuum täglich)“, gleicher Widerspruch.
- Checkliste „Instrumente aufbereiten“: „Desinfizieren und gründlich spülen“ und „Charge freigeben: Indikator und Prozessdaten prüfen, Freigabe dokumentieren“ stehen so nicht in L5-15. Was ist eine Freigabe?
- Checkliste „Der Stich“: genau, was ich wollte.

### Startseite, Prüfungssimulation, Bescheinigung, Abschluss-Seite (`kurs.js`, `abschluss.js`)
- Startseite (`kurs.js`, Box „Wissen ist nicht Können“): „Gestochen wird erst am Praxistag, unter Aufsicht. Steche nach dem Online-Kurs niemanden allein. Die Handgriffe übst du vorher ohne zu stechen im Praxislabor.“ Das letzte Wort stimmt nicht mehr (Teil 2 sticht ins Silikon). Und für mich als Basis-Kunden ohne Praxistag heißt der erste Satz: nie. Dann gehört das ehrlich auch in Modul 11 und auf die Abschluss-Seite.
- Simulation: klar (50 Fragen, ab 40 bestanden, strengere Hürde für Hygiene und Ablauf).
- Bescheinigung: klar, mit dem ehrlichen Satz „kein staatlich anerkannter Abschluss“.
- Abschluss-Seite: Starterpaket mit Mengen und Maßen, „Titan oder PTFE“, Silikon-Set, zwei Shops. Was mich noch verwirrt:
  - „Einmalhandschuhe 100“: Laut Modul 5, 7 und 9 brauche ich *sterile* Handschuhe. Soll ich sterile bestellen?
  - Youlindo: „Ausnahmen: Nadeln bzw. Kanülen gibt es bei Murostar“. Murostar: „Nadeln bzw. Kanülen, Schmuck und Schmuckdisplays“. Wo kaufe ich die Ersteinsätze?
  - „Kugeln aus Titan: Silber 1,2 × 3 mm“: Silber ist die Farbe, nicht das Material? „(2,5 mm)“ verstehe ich nicht.
  - „Bauchnabel-Banane mit Glitzer“: Darf ein Ersteinsatz Steine haben? Die Christina-Animation sagt „keine Bauchnabel-Banane“.
  - „Hufeisen 1,2 × 6 mm“: Sind 6 mm der Innendurchmesser?
  - „Flächen- und Instrumentendesinfektion: 1“, obwohl L5-12 sagt: verschiedene Mittel für Flächen und Instrumente.
  - Keine 14G-Kanülen, obwohl Modul 7 und 8 sie für Prinz Albert und Tunnel lehren (vielleicht Absicht für Anfänger, dann bitte sagen).
  - Taschenlampe mit Grünlicht fehlt im Starterpaket und in „Außerdem brauchst du“ (sie steht nur in der Praxislabor-Liste).
  - „Einmal-Instrumententrays“ in der Liste, im Kurs heißt es „Instrumentenschale“. Ist das dasselbe?

---

## 3. Verbliebene Widersprüche

| Nr. | Was gegen was | Fundstellen |
|---|---|---|
| W1 | **Ansatz beim Industrial:** Animation schneidet den grauen Ansatz nicht ab; Modul 9 (Schritt 14), Praxislabor-Stichübung und die Regel des Ausbilders: immer abschneiden. | `animationen.js` `labor-industrial` (Schritte „Oben entlang des Strichs …“ bis „Vorher auf einer Seite …“); `praxislabor.js` Stichübung „Industrial“; `modul-09.js` L9-3 |
| W2 | **Klemme abnehmen:** In drei Animationen fehlt der Schritt; Modul 9 Schritt 13 und die übrigen Animationen haben ihn. | `animationen.js` `labor-lobe`, `labor-upper-lobe`, `labor-helix`; `modul-09.js` L9-3 |
| W3 | **25 gegen 26 Schritte.** | `animationen.js` `labor-ablauf` (hinweis, Zeile ~1673; Schritt „Schritte 22–25“, Zeile ~751); `praxislabor.js` Aufgabe „Den ganzen Ablauf aus dem Gedächtnis“; `modul-09.js` L9-5 |
| W4 | **„ohne zu stechen im Praxislabor“** gegen Stichübungen am Silikon in Teil 2. | `kurs.js` Zeile 436 (Box „Wissen ist nicht Können“, Text auch in `inhalte/ui.js`); `praxislabor.js` `stich` |
| W5 | **Sterile Handschuhe:** „vor jedem Kunden frische, sterile Handschuhe“ gegen Starterpaket „Einmalhandschuhe 100“ (ohne „steril“). | `modul-05.js` L5-1; `modul-07.js` L7-6; `modul-09.js` L9-2 (7a); `abschluss.js` Zeile 17 |
| W6 | **Bowie-Dick-Test täglich** gegen „Wie oft welche Prüfung fällig ist, steht in der Anleitung deines Geräts … schlägst du nach“. | `glossar-checklisten.js` Zeile 12 (Glossar) und 113 (Checkliste); `modul-05.js` L5-16 |
| W7 | **Pinzette steril?** Sie setzt die Kugel ein (wie der Kugelgreifer), fehlt aber in der Liste „Steril sein muss …“. | `modul-07.js` L7-5 (Tabelle) gegen L7-7 (merke) |
| W8 | **Zunge:** Datenblatt „vertikal in der Mitte“, ohne Chlorhexamed; Animation und Praxislabor „knapp neben dem Zungenbändchen, leicht schräg“, „vorher mit Chlorhexamed spülen“; Abschluss-Seite „Chlorhexamed zum Spülen vor Zungen- und Mundpiercings“. | `modul-08.js` L8-10; `animationen.js` `labor-zunge`; `praxislabor.js` Stichübung „Zunge“; `abschluss.js` |
| W9 | **Wo kaufe ich Schmuck?** Youlindo-Text nennt als Ausnahme nur Nadeln; Modul 11, Praxislabor und der Murostar-Eintrag sagen: Nadeln, Schmuck und Displays bei Murostar. | `abschluss.js` Zeile 38 (Youlindo-`wofuer`) gegen Murostar-Eintrag; `modul-11.js` L11-5; `praxislabor.js` `einkauf` |
| W10 | **Abheilzeit Intim** „2 bis 3 Monate“ gegen Frenulum „vier bis acht Wochen“. | `modul-03.js` L3-2; `modul-10.js` L10-3; `modul-08.js` L8-15 |
| W11 | **Implantatstahl:** „316 LVM oder Implantatstahl“ gegen „Implantatstahl 316LVM“. | `modul-06.js` L6-3 (Zeile 48) gegen L6-7 (Zeile 112) |
| W12 | **Punch als Anfänger:** „als Anfänger stichst du dort [Tragus, Surface] mit der Kanüle“; Conch fehlt in diesem Satz, obwohl „hauptsächlich für … Conch“; die erzeugte Frage zum Surface verlangt als richtige Antwort „Biopsiestanze (Punch)“. | `modul-07.js` L7-3; `modul-08.js` L8-5 (Conch); `fragen-generiert.js` „8-13“ Frage 2 |
| W13 | **Einweg oder Autoklav:** „Arbeitest du nicht mit Einweginstrumenten, brauchst du einen Autoklav“ gegen Abschluss-Seite „Außerdem brauchst du … Autoklav“ ohne Bedingung. | `modul-05.js` L5-16 (merke); `abschluss.js` `material` |
| W14 | **Desinfektionsmittel:** „unterschiedliche Mittel für Instrumente, Oberflächen, Haut“ gegen ein Posten „Flächen- und Instrumentendesinfektion: 1“. | `modul-05.js` L5-12; `abschluss.js` Starterpaket |
| W15 | **Aufbereitung:** Checkliste mit „Desinfizieren und gründlich spülen“ und „Charge freigeben“ gegen die fünf Schritte in L5-15. | `glossar-checklisten.js` Checkliste „Instrumente aufbereiten“; `modul-05.js` L5-15 |
| W16 | **Spreizzange / Ringöffnungszange:** zwei Namen für ein Werkzeug. | `modul-06.js` L6-9 (Tabelle, Frage 4); `modul-07.js` L7-5 |
| W17 | **Paket Basis und Menschen:** Startseite „Gestochen wird erst am Praxistag … niemanden allein“; Modul 11 „Studio starten“ und „Mit den Silikon-Übungsmodellen übst du so lange, bis du dich sicher fühlst“ lassen offen, ob ich danach ohne Praxistag Kunden steche. | `kurs.js` Zeile 436; `modul-11.js` L11-5; `abschluss.js` `angebotText` |
| W18 | **Eisspray:** Idealfall „ohne Betäubung“, Tabelle aber neutral „Wirkt direkt“, ohne Empfehlung. Kein echter Widerspruch, aber eine offene Haltung. | `modul-04.js` L4-4 |

---

## 4. Unfaire oder missverständliche Quizfragen

| Fundstelle | Frage | Problem |
|---|---|---|
| `fragen-generiert.js` „8-2“, Frage 3 | „Welches Instrument nennt das Datenblatt für das Tragus-Piercing?“ → Traguszange; falsch: „Gazeklemme“ | Das Datenblatt nennt Snaptile, und L7-4 sagt: Snaptile und Gazeklemme „halten die Stelle gleich gut, du kannst sie austauschen“. Gazeklemme als falsche Antwort ist unfair. Generell im Generator Snaptile/Gazeklemme nicht als Ablenker nehmen, wenn das andere im Datenblatt steht. |
| `fragen-generiert.js` „8-13“, Frage 2 | „Womit wird das Surface-Piercing laut Datenblatt gestochen?“ → „Biopsiestanze (Punch)“ | L7-3 sagt: als Anfänger beim Surface mit der Kanüle. Richtig sollte 16G oder 18G sein. |
| `modul-02.js` L2-4, Frage 5 | „Was kann zur Ablehnung des Piercings führen?“, falsch: „Eine bekannte Nickelallergie bei Titan-Schmuck“ | Dass Titan nickelfrei ist, lerne ich erst in Modul 6. Klingt für Anfänger richtig. |
| `modul-08.js` L8-13, Frage 2 | „Wie lange heilt ein Brustwarzenpiercing?“ → 3 bis 12 Monate; falsch: „4 bis 6 Monate“ und „Mindestens 3 Monate wie Knorpel“ | Beide falschen Antworten liegen innerhalb von 3 bis 12 Monaten und sind nicht wirklich falsch. |
| `modul-05.js` L5-8, Frage 4 | „Warum werden Behandlung und Aufbereitung räumlich getrennt?“ | Antwort steht nicht im Lektionstext, nur in der Grafik-Unterschrift `studio3d`. |
| `fragen-generiert.js` „7-4“, Fragen 1–6 | „Wozu dient …?“ mit kompletten Tabellenzeilen als Antworten | Die Antworten sind sehr lang; bei Frage 2 („Kugelgreifer“) beginnt eine falsche Antwort mit „Ringöffnungszange: …“ und verrät sich selbst. Lieber kurze Antworten („Hält Kugeln beim Aufschrauben“). |
| `modul-07.js` L7-3, Frage 2 | „Wofür werden Biopsiestanzen vor allem eingesetzt?“, falsch: „Lobe, Helix und Tragus“ | Beim Tragus steht der Punch im Datenblatt; „Lobe“ (Tunnel) auch. Knapp fair, aber verwirrend. |
| `modul-05.js` L5-15, Frage 4 | Erklärung „Zum Beispiel bei MELAG-Folien.“ | Unbekannter Markenname. |
| `modul-05.js` L5-2, Frage 6 | falsche Antwort „Ich desinfiziere ihn mit“ | Satz unvollständig. |

---

## 5. Abgleich mit Bericht 2, Abschnitt 6

Legende: **behoben**, **teilweise**, **offen**. „Entscheidung“ = vom Ausbilder bewusst so festgelegt, zählt als erledigt.

| Nr. | Punkt aus Bericht 2 | Stand |
|---|---|---|
| 1 | Grafik `stich`, Bild 4 (Schmuckrichtung) | **behoben (Entscheidung)** – Bild ist als „Beispiel – die Seite hängt vom Piercing ab“ beschriftet |
| 2 | Schritt 13 „Stahlnadel“ statt „Kanüle“, Fragen neu erzeugt | **behoben** |
| 3 | Schritt 15 „hängt vom Piercing ab“ | **behoben** |
| 4 | Klemme abnehmen in Modul 9 und Animationen | **teilweise** – Modul 9 ✓; `labor-lobe`, `labor-upper-lobe`, `labor-helix` ohne den Schritt (W2) |
| 5 | Handschuhe, Sterilgut, Art der Händedesinfektion | **teilweise** – 7a „frische, sterile Handschuhe“ ✓; hygienisch oder chirurgisch, Öffnen der Sterilverpackung, Schutzkappe weiter offen |
| 6 | Industrial: Ansatz abschneiden, Röhrchen abziehen | **teilweise** – Praxislabor ✓, Animation `labor-industrial` weiter ohne Ansatz (W1) |
| 7 | Ausnahmen in Schritt 12 | **behoben** |
| 8 | „Warum zweimal desinfizieren“ in 9a | **offen** |
| 9 | Hände/Handschuhe/Kodan in den Animationen | **offen** (nur die Übersichts-Animation `labor-ablauf` nennt 7a–9a) |
| 10 | Zunge vereinheitlichen | **teilweise** – Länge 19/20 mm überall ✓; Richtung und Chlorhexamed nicht im Datenblatt (W8) |
| 11 | Helix-Ring (Ringschließzange) | **behoben** |
| 12 | Schrittzahl 25 → 26 | **offen** (W3) |
| 13 | Checkliste „Der Stich“ | **behoben** |
| 14 | Starterpaket „Titan oder PTFE“, Bioplast, Glitzer-Banane | **teilweise** – Titan oder PTFE ✓, Bioplast → PTFE ✓; Glitzer-Banane unerklärt |
| 15 | Desinfektion in zwei Posten, Taschenlampe, Prontolind u. a. | **teilweise** – Prontolind unter „Für den Kunden“ ✓; Flächen/Instrumente weiter ein Posten, Taschenlampe fehlt |
| 16 | Teebaumöl beim wilden Fleisch | **behoben** |
| 17 | Pflegeliste in L10-1, Satz zu „nach 2 Wochen“ | **teilweise** – Liste ✓; was nach 2 Wochen gilt, offen |
| 18 | Ergänzung „andere Quellen …“ | **behoben** |
| 19 | Minderjährige einheitlich | **behoben (Entscheidung)** |
| 20 | Umfüllen / Nachfüllen | **behoben** |
| 21 | Intim-Abheilzeit gegen Frenulum | **offen** (W10) |
| 22 | Augenbraue Text an Grafik | **behoben** |
| 23 | Lidocain-Übungen, Eisspray-Haltung | **teilweise** – Übungen ✓; Eisspray offen |
| 24 | Lippe mit Zahl | **behoben** (etwa 4 mm) |
| 25 | Biopsiestanze für Anfänger | **teilweise** – Satz da; Conch fehlt darin, Frage „8-13“ widerspricht (W12) |
| 26 | Praxislabor-Kleinigkeiten | **behoben** |
| 27 | „Nadelhalter“ streichen | **behoben** |
| 28 | „Getrennt vom OP“, Händewaschen | **behoben** |
| 29 | Modul 4 kürzen | **behoben** |
| 30 | Modul 5: Autoklav zusammenfassen, L5-2/L5-6 kürzen, L5-4 als Hintergrund, Einweg ohne Autoklav | **teilweise** – Autoklav-Lektion ✓, Zahlenfragen weg ✓; L5-2, L5-5, L5-6 und L5-4 unverändert; Einweg-Frage offen (W13) |
| 31 | Modul 6 entschlacken | **teilweise** – Blackline/Zirkon kurz ✓, Nickel-µg- und Gold-Frage weg ✓, Periodensystem-Foto weg ✓; Anodisier-Grafik mit Volt bleibt |
| 32 | Modul 8 Kernliste | **erledigt (Entscheidung: Modul 8 bleibt komplett abfragbar)** |
| 33 | Modul 2 Tabelle Körperverletzung | **behoben** |
| 34 | Glossar ohne Latein, Grafiken deutsch zuerst | **behoben** |
| 35 | Erzeugte Ablauf-Fragen kürzen | **behoben** (nur noch 7a, 9a, 13a, 14, 16) |
| 36 | Datenblätter mit Standard, Stärke, Länge, Abheilzeit; Daith, Christina, Prinz Albert | **teilweise** – Standard nur bei Lobe und Prinz Albert; Daith „evtl. biegen“, Christina „absprechen“, Prinz Albert unverändert |
| 37 | Kanülen-Grafik und „Ansatz abschneiden“ in Modul 1 | **behoben** |
| 38 | Titan oder PTFE wann, warum kein PTFE an der Zunge, Innendurchmesser | **offen** |
| 39 | Fotos je Zange, „Fenster“ | **teilweise** – „Fenster“ im Glossar; Fotos je Zange fehlen |
| 40 | Quizfragen reparieren | **teilweise** – „8-13“/„8-14“ ✓, Dermal Anchor ✓, Tyrosur ✓, Bodymodding (Glossar) ✓; Nickel-Titan-Ablenker und MELAG offen |
| 41 | Glossar ergänzen | **behoben** |
| 42 | „Wie geht es nach dem Kurs weiter?“ | **teilweise** – „üben bis du dich sicher fühlst“, Gesundheitsamt-Hinweise ✓; keine eigene Seite, keine Kosten, keine Antwort für Paket Basis (W17) |
| 43 | Materialliste früher zeigen | **offen** – Modul 11 und Praxislabor verweisen nur auf die Seite nach der Simulation |
| 43a | Shops mit klaren Rollen | **behoben (Entscheidung)**; Rest-Unschärfe im Youlindo-Text (W9) |
| 43b | Silikon-Set nutzen | **behoben** |
| 44 | Begriffe direkt im Text erklären | **behoben** |
| 45 | Echte Clips | **offen** |
| 46 | Kursbuch im Paket Basis | **behoben (Entscheidung: Kursbuch nur online; Paket „Online-Kurs mit Kursbuch“)** |

Bilanz: 26 behoben bzw. Entscheidung, 15 teilweise, 7 offen.

---

## 6. Restliche Änderungen bis zur vollen Zufriedenheit (nach Wichtigkeit)

`[Ausbilder]` = braucht eine fachliche Entscheidung. Alles andere ist ohne Rückfrage umsetzbar.

### A. Widersprüche zu den Regeln des Ausbilders (zuerst)

1. **`animationen.js` `labor-industrial`:** Nach jedem der beiden Stiche einen Schritt „Den grauen Ansatz mit der Schere abschneiden, sodass nur das Röhrchen bleibt“ einfügen (wie in der Praxislabor-Übung und Schritt 14).
2. **`animationen.js` `labor-lobe`, `labor-upper-lobe`, `labor-helix`:** Nach „Stahlnadel herausziehen“ ergänzen: „danach das Snaptile abnehmen“ (Lobe, Helix: eigener Text; Upper Lobe: in die Aufzählung „Snaptile, Stich von vorn, Nadel heraus, Snaptile ab, Nadel in den Abwurf …“).
3. **`abschluss.js` Starterpaket (Zeile 17):** „Einmalhandschuhe“ → „Sterile Einmalhandschuhe (paarweise verpackt, in deiner Größe)“; Menge ggf. in Paaren angeben. Im Praxislabor reichen unsterile Nitrilhandschuhe, das kann dort so bleiben, mit dem Zusatz „zum Üben am Silikon“.
4. **`kurs.js` Zeile 436 (plus `inhalte/ui.js` en/es):** „Die Handgriffe übst du vorher ohne zu stechen im Praxislabor.“ → „Die Handgriffe übst du im Praxislabor: erst ohne zu stechen, dann am Silikonmodell, nie an Menschen.“
5. **`animationen.js` `labor-ablauf`:** Hinweis „25 Schritte“ → „26 Schritte“, Schritt „Schritte 22–25“ → „Schritte 22–26“ (auch in en/es).
6. **Paket Basis und echte Kunden** `[Ausbilder]`: Einen klaren Satz an drei Stellen (Startseite `kurs.js`, `modul-11.js` L11-1 oder L11-6, `abschluss.js` `angebotText`), zum Beispiel: „Mit Paket Basis stichst du nur Silikonmodelle. An Menschen stichst du erst nach einem Praxistag unter Aufsicht.“ (oder was die Akademie tatsächlich will).

### B. Der Stich und die Hygiene

7. **`modul-05.js` L5-3/L5-4 und `modul-09.js` L9-2 (7a):** Sagen, welche Händedesinfektion vor dem Piercen gilt (vermutlich die hygienische, L5-3) und L5-4 als „Hintergrund, beim Piercen nicht verlangt“ kennzeichnen oder ihre Fragen aus dem Pflichtpool nehmen. `[Ausbilder]`
8. **`modul-09.js` L9-2:** Einen Satz ergänzen, wann die Sterilverpackungen geöffnet werden und wann die Schutzkappe abkommt (zum Beispiel: „Sterilgut erst nach 7a öffnen und auf die sterile Unterlage legen; Schutzkappe erst direkt vor dem Stich abziehen“), und ob nach Tupfer, Rasierer und Stift die Handschuhe gewechselt werden. `[Ausbilder]`
9. **`modul-09.js` L9-2, Schritt 9a:** Halbsatz „warum zweimal“, zum Beispiel „Der Alkoholtupfer reinigt die Stelle vor dem Anzeichnen; Kodan desinfiziert danach die fertig markierte Stichstelle.“ `[Ausbilder]`
10. **`animationen.js`, alle Einzel-Animationen, erster Schritt:** Hinweis „Hände desinfiziert und sterile Handschuhe an (Modul 9, Schritt 7a); nach dem Anzeichnen mit Kodan desinfizieren (9a). Hier nicht gezeigt.“
11. **`modul-08.js` L8-10, Datenblatt Zunge:** „Vorher mit Chlorhexamed spülen lassen, Zunge trocken tupfen“ ergänzen und die Richtung angleichen („mittig, Einstich unten knapp neben dem Zungenbändchen, leicht schräg nach oben“ oder umgekehrt die Animation an das Datenblatt). `[Ausbilder]` für die Richtung.
12. **`modul-07.js` L7-7 (merke):** „Pinzette“ in die Liste der sterilen Instrumente aufnehmen; in L7-5 die Galerie um ein Pinzetten-Foto ergänzen.

### C. Einkauf und Abschluss-Seite

13. **`abschluss.js` Zeile 38 (Youlindo-`wofuer`, auch en/es Zeilen 140/268):** „Ausnahmen: Nadeln bzw. Kanülen, Schmuck und Schmuckdisplays gibt es bei Murostar“ und sagen, wo Instrumententrays und Kochsalzlösung herkommen (zum Beispiel Apotheke oder medizinischer Fachhandel). Den gleichen Satz in `modul-11.js` L11-5 und `praxislabor.js` `einkauf`. `[Ausbilder]` für die Bezugsquelle.
14. **`modul-11.js` L11-5 und `praxislabor.js` Materialliste:** Das Starterpaket schon vor der Simulation zeigen (oder als Druckversion verlinken). Ich will die Kosten kennen, bevor ich fertig bin. `[Ausbilder]`
15. **`abschluss.js` Starterpaket:** „Flächen- und Instrumentendesinfektion: 1“ in zwei Zeilen teilen; „Taschenlampe mit Grünlicht“ ergänzen; bei den Kugeln „Silber“ → „silberfarben“ und „(2,5 mm)“ erklären; „Bauchnabel-Banane mit Glitzer“ mit Halbsatz erklären (ist ein Stein am Ersteinsatz erlaubt?); bei Hufeisen „Innendurchmesser“ dazuschreiben; „Einmal-Instrumententrays“ mit „(Instrumentenschale)“ verbinden. `[Ausbilder]` für Glitzer und Taschenlampe.
16. **`abschluss.js` bzw. `modul-05.js` L5-16:** Klären, ob ein Anfänger mit reinem Einweg-Instrumentarium ohne Autoklav starten kann; dann „Autoklav“ in „Außerdem brauchst du“ mit „(wenn du wiederverwendbare Instrumente nutzt)“ versehen. `[Ausbilder]`
17. **14G-Kanülen** (Prinz Albert, Tunnel): entweder ins Starterpaket oder in Modul 8/Abschluss-Seite ein Satz „14G brauchst du am Anfang nicht“. `[Ausbilder]`

### D. Quizfragen

18. **`werkzeuge/fragen-erzeugen.js` → `fragen-generiert.js` „8-2“ Frage 3:** Snaptile und Gazeklemme nicht als falsche Antwort verwenden, wenn das jeweils andere im Datenblatt steht (Tragus: „Gazeklemme“ ersetzen durch „Zungenklemme“ oder „Septum-Zange“).
19. **`fragen-generiert.js` „8-13“ Frage 2 (Surface):** richtige Antwort „16G-Kanüle“ oder „18G-Kanüle“ statt „Biopsiestanze (Punch)“, passend zu L7-3.
20. **`modul-02.js` L2-4 Frage 5:** falsche Antwort „Eine bekannte Nickelallergie bei Titan-Schmuck“ ersetzen, zum Beispiel durch „Ein Tattoo in der Nähe der Stichstelle“.
21. **`modul-08.js` L8-13 Frage 2 (Brustwarze):** falsche Antworten „4 bis 6 Monate“ und „Mindestens 3 Monate wie Knorpel“ ersetzen durch „Etwa 2 Wochen“ und „Etwa 1 Monat“.
22. **`fragen-generiert.js` „7-4“:** Antworten kürzen (eine Kurzbeschreibung je Werkzeug statt der ganzen Tabellenzeile, ohne „Ringöffnungszange:“-Präfix).
23. **`modul-05.js` L5-8:** In den Lektionstext einen Satz aufnehmen: „Behandlung und Aufbereitung trennst du räumlich, damit sich benutzte Instrumente und Sterilgut nicht kreuzen.“ Dann ist Frage 4 fair.
24. **`modul-05.js` L5-15 Frage 4:** „Zum Beispiel bei MELAG-Folien“ streichen. L5-2 Frage 6: „Ich desinfiziere ihn mit“ → „Ich desinfiziere ihn zusammen mit den Händen“.

### E. Kleinere Widersprüche und Klarheit

25. **`glossar-checklisten.js` Zeile 12 und 113:** „Täglicher“ / „(bei Vorvakuum täglich)“ → „wie oft, steht in der Anleitung deines Geräts“; „fraktioniert“ streichen.
26. **`glossar-checklisten.js` Checkliste „Instrumente aufbereiten“:** an die Schritte in L5-15 angleichen oder „Charge freigeben“ in L5-16 kurz erklären.
27. **Abheilzeit Intim / Frenulum** (`modul-03.js` L3-2, `modul-10.js` L10-3, `modul-08.js` L8-15): angleichen oder Frenulum als Ausnahme kennzeichnen. `[Ausbilder]`
28. **`modul-10.js` L10-1:** Einen Satz, was nach den 2 Wochen bis zur Abheilung gilt (zum Beispiel „danach einmal täglich beim Duschen abspülen, weiter nicht drehen“). `[Ausbilder]`
29. **`modul-04.js` L4-4:** Eisspray-Haltung in einem Satz („erlaubt, die Akademie setzt es nur auf Wunsch ein“ o. Ä.). `[Ausbilder]`
30. **`modul-07.js` L7-3:** Satz um Conch ergänzen („… bei Tragus, Conch und Surface; als Anfänger stichst du dort mit der Kanüle“). `[Ausbilder]`
31. **`modul-06.js`:** L6-3 „316 LVM oder Implantatstahl“ → „Implantatstahl 316 LVM“; L6-9 „Spreizzange“ → „Ringöffnungszange“ (auch in der Frage); L6-4/L6-6 je ein Satz: wann Titan, wann PTFE, warum kein PTFE an der Zunge; L6-10 Faustregel für den Innendurchmesser von Ringen. `[Ausbilder]` für die drei Sätze.
32. **`modul-08.js` Datenblätter:** bei Mehrfachangaben „Standard der Akademie“ ergänzen (Upper Lobe, Tragus, Conch, Septum, Intim); Septum um „Sweet Spot“; „Bar“ → „Surface Bar“; Daith „evtl. biegen“ erklären oder streichen; Prinz Albert in zwei einfachen Sätzen. `[Ausbilder]`
33. **`animationen.js` `labor-christina`:** „mit der Kundin absprechen“ durch eine Regel ersetzen (zum Beispiel „Standard 16G; bei sehr zartem Gewebe 18G“). `[Ausbilder]`
34. **Etikett „Entwurf“** (`modul-03.js`, `modul-11.js` sowie L5-10, L6-7, L7-2, L10-6): nach der fachlichen Freigabe entfernen; bis dahin für Kunden ausblenden. `[Ausbilder]`
35. **`modul-11.js`, neue Lektion „Wie geht es nach dem Kurs weiter?“:** mit welchen Piercings anfangen, wo Sachkundenachweis und Erste-Hilfe-Kurs, grobe Kosten (Autoklav, Ultraschallbad, Haftpflicht, Material pro Piercing), Fragenliste fürs Gesundheitsamt. `[Ausbilder]`

### F. Feinschliff (optional)

36. **`modul-09.js` Erklärungen „Ablauf Kap. 11“ und „Kap. 5.4.“:** „Kursbuch Kap. 11“ schreiben, damit man es nicht mit Modul 11 verwechselt (die Kursbuch-Angabe selbst bleibt).
37. **`modul-01.js` L1-2:** „Initiationsritus (Aufnahmeritual)“ und „Scarifications (Schmucknarben)“ in Klammern erklären.
38. **`modul-03.js` L3-1:** eines der drei Hautbilder streichen (am ehesten das englisch beschriftete Foto).
39. **`modul-05.js`:** L5-2, L5-5 und L5-6 zu einer Lektion zusammenfassen; Grafik „Druckverlauf Typ B“ in L5-16 als „zum Anschauen“ kennzeichnen oder streichen.
40. **`grafiken.js` Anodisieren:** Volt-Angaben weglassen.
41. **`praxislabor.js` Stichübungen „Du brauchst“:** Lobe: Alkoholtupfer in einen Schritt einbauen oder streichen; Industrial und Zunge: Klemmzange bzw. Kugelgreifer ergänzen.
42. **`modul-07.js` L7-4:** je ein Foto mit Namen für Snaptile, Gazeklemme, Septum-Zange, Traguszange, Zungenklemme.
43. **Echte Studio-Clips** nachliefern, auf die Praxislabor und Animationen verweisen. `[Ausbilder]`
