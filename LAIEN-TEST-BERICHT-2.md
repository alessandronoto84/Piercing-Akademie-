# Laien-Test 2: Online-Kurs der Piercing Akademie (Paket Basis)

Testperson: absoluter Laie. Vorwissen: Meine Cousine hat ihre Ohrlöcher beim Juwelier mit der Ohrlochpistole bekommen. Dass Piercer mit einer Venenverweilkanüle stechen, wusste ich nicht.
Durchgearbeitet: Module 1 bis 11 mit allen Lektionsfragen und den automatisch erzeugten Fragen (`fragen-generiert.js`), Praxislabor mit Materialliste, alle 16 Schritt-Animationen (`animationen.js`), die Texte in den Grafiken (`grafiken.js`), Glossar, Checklisten, die PDF-Vorlage „Pflegehinweise“ und die Abschluss-Seite (`abschluss.js`). Die App habe ich mit Playwright geöffnet (Prüfmodus `#alles`, die Abschluss-Seite mit simulierter bestandener Prüfung). Screenshots liegen im Scratchpad-Ordner `laie2/`.
Den ersten Bericht (`LAIEN-TEST-BERICHT.md`) habe ich erst nach meinem eigenen Durchgang gelesen.
Nicht gelesen: `kurs-prototyp/buch/` und `stimme-privat/`.

Hinweis zu den Fundstellen: „L5-17“ heißt Modul 5, Lektion 17 (so wie die App zählt, ab 1). Automatisch erzeugte Fragen nenne ich mit ihrem Schlüssel aus `fragen-generiert.js` (dort zählt der Index ab 0, „8-13“ ist also Modul 8, Lektion 14).

---

## 1. Gesamteindruck

Der Kurs ist gründlich und fast überall in einfacher Sprache geschrieben. Modul 1 hat mich sofort abgeholt: Nach der Lektion zur Ohrlochpistole verstehe ich, warum das Ohrloch meiner Cousine so lange gebraucht hat. Die Schritt-Animationen sind das Beste am Kurs. Erst dort habe ich verstanden, wie Nadel, Röhrchen, Ansatz und Schmuck zusammenspielen. Gegenüber dem ersten Test ist viel aufgeräumt: Die Biochemie in Modul 4, die lateinischen Nervennamen in den Fragen, die „Das Kursbuch sagt X, richtig ist Y“-Stellen und die Widersprüche beim Stichtempo sind weg. Was mich noch stört: Der Umfang ist ungleich verteilt. Modul 5 (18 Lektionen, 89 Fragen) und Modul 8 (17 Lektionen, 123 Fragen) erschlagen mich mit Autoklav-Phasen, Lagerfristen und über 30 Datenblättern, während beim wichtigsten Teil, dem Stich (Modul 9), Kleinigkeiten fehlen, die ich als Anfänger brauche: Wann nehme ich die Klemme ab? Wann ziehe ich frische Handschuhe an? Von welcher Seite kommt der Schmuck ins Röhrchen? Ausgerechnet die Grafik „Der Stich in vier Bildern“ zeigt das anders als alle Animationen. Auf der Abschluss-Seite stehen außerdem „Ersteinsätze (immer Titan)“ und gleich darunter eine „Banane Bioplast“, obwohl ich gelernt habe: nur G23-Titan oder PTFE.

**Zufriedenheitsnote: 2,5** (zwischen gut und befriedigend). Mit den Punkten aus Abschnitt 6, Gruppe A und B wäre es für mich eine 1,5; mit Gruppe C und D eine 1.

---

## 2. Die Module einzeln

### Modul 1 – Berufsbild und Geschichte (`modul-01.js`, 6 Lektionen, 26 Fragen)
**Verständlich:** Ja, sehr. Kanüle statt Pistole, Vorbereitung des Kunden (48 Stunden kein Alkohol, 24 Stunden kein Koffein, 10 Tage kein ASS) jetzt mit klaren Zahlen.
**Hängen geblieben:**
- L1-3 „Wie heute gestochen wird“: „Die Nadel steckt in einem Kunststoffüberzug.“ Ich hatte kein Bild davon im Kopf. Die Grafik `kanuele` (Aufbau der Braunüle) kommt erst in Modul 7. Außerdem fehlt hier der Schritt „Ansatz abschneiden“: Laut Text steckt man den Schmuck direkt ins Röhrchen. Erst in Modul 9 erfahre ich, dass vorher der farbige Ansatz ab muss.
- L1-4: „etwa zwei Wochen lang zwei- bis dreimal am Tag … reinigen“. Die Heilung dauert laut Modul 3 und 10 aber 1 bis 12 Monate. Was macht der Kunde ab Woche 3?
**Unerklärte Begriffe:** Bodymodding (wird sogar abgefragt), Initiationsritus, Scarification, Prontolind und Octenisept (was ist das: Spray, Lösung?).
**Zu viel Theorie:** Nein, Modul 1 ist angenehm.

### Modul 2 – Recht, Haftung, Einverständnis (`modul-02.js`, 8 Lektionen, 35 Fragen)
**Verständlich:** Ja. „Piercen ist eine gewollte Körperverletzung, deshalb immer schriftlich einwilligen lassen“ sitzt.
**Hängen geblieben:**
- L2-2 „Was als Körperverletzung gilt“: die Tabelle „Körperliche Misshandlung“ / „Gesundheitsschädigung“ mit 5 Fragen. Für die Praxis reicht mir der Satz „Ohne Einwilligung ist jeder Stich strafbar.“
- L2-5, Frage „Was kann zur Ablehnung des Piercings führen?“: Die falsche Antwort „Eine bekannte Nickelallergie bei Titan-Schmuck“ hat mich verunsichert. In Modul 2 weiß ich noch nicht, dass Titan nickelfrei ist; für mich klang „Nickelallergie“ nach einem echten Ablehnungsgrund.
**Unerklärte Begriffe:** Wildfleischbildung, Abstoßreaktion, Parodontose (L2-6, Komplikationsliste), Allergiepiercing (wo sitzt das? erst in Modul 8).
**Zu viel Theorie:** L2-2 kann auf zwei Sätze schrumpfen.

### Modul 3 – Anatomie, Haut und Wundheilung (`modul-03.js`, 6 Lektionen, 32 Fragen)
**Verständlich:** Ja. Drei Hautschichten, „Knorpel hat keine Blutgefäße, deshalb heilt er langsam“, Risikozonen im Gesicht mit Grafiken, Wundheilung in drei Phasen.
**Hängen geblieben:**
- L3-2: Die Tabelle nennt „Tragus, Helix, Conch“. Wo die liegen, sehe ich nur in der Ohrgrafik, erklärt wird es erst in Modul 8. Die Übung „Sortiere zehn Piercings aus Modul 8 nach Gewebeart“ verweist ebenfalls nach vorn.
- L3-3 Augenbraue: Text: „Am inneren Rand der Augenbraue treten Gefühlsnerven … aus“. Die Grafik `augenbraue` sagt: „Über dem inneren und mittleren Drittel“, das Glossar („N. supraorbitalis“): „ungefähr über der Pupille“. Die Regel „nur äußeres Drittel“ ist klar, die Begründung schwankt.
- L3-4: „Taschenlampe mit grünem Licht“. Warum grün, und wo kaufe ich so etwas?
**Unerklärte Begriffe:** Schwellkörper (geht gerade noch), Philtrum (erst in Modul 8).
**Zu viel Theorie:** Die lateinischen Namen sind aus den Fragen raus, gut. In der Grafik `wange` und im Glossar stehen sie aber noch (N. facialis, Ductus parotideus, A. facialis, N. supratrochlearis). Für mich reicht „Gesichtsnerv, Speichelgang, Gesichtsarterie“.

### Modul 4 – Schmerz und Betäubung (`modul-04.js`, 6 Lektionen, 29 Fragen)
**Verständlich:** Ja, viel besser als im ersten Test. Reflex und Zucken, ehrlich antworten, keine Spritzen.
**Hängen geblieben:**
- Lidocain füllt drei von sechs Lektionen (L4-4, L4-5, L4-6) mit Nebenwirkungstabelle, Überdosierung, Wechselwirkungen und Anwendung, obwohl die Akademie es „nicht empfiehlt“. Dazu sollen die Übung von Modul 4 und das Rollenspiel im Praxislabor („Stell alle Fragen zur Verträglichkeit, bevor du etwas anbietest“) genau diese Abfrage trainieren. Das passt nicht zusammen.
- Eisspray: Erlaubt ja, aber empfohlen oder nicht? Das sagt der Kurs nicht.
**Unerklärte Begriffe:** Betablocker, EMLA, Xylocain, Vitalfunktionen.
**Zu viel Theorie:** L4-3 Tabelle Vollnarkose / Teilbetäubung und der Absatz über den Anästhesisten; L4-5 komplett (Nebenwirkungen „bei Einnahme“, „mäßige“ und „starke Überdosierung“, Antiepileptika, Beruhigungsmittel). Die Fragen dazu („Welche Nebenwirkungen zeigen sich bei mäßiger Überdosierung?“) prüfen Wissen über ein Mittel, das ich nicht einsetzen soll.

### Modul 5 – Hygiene und steriles Arbeiten (`modul-05.js`, 18 Lektionen, 89 Fragen)
**Verständlich:** Die Grundlagen ja: kein Schmuck an den Händen, desinfizieren, Nadel sofort in den Abwurf, Vorgehen nach einem Nadelstich, Autoklav als „Dampfkochtopf“, die Grafik „reinigen, desinfizieren, sterilisieren“.
**Hängen geblieben:**
- Welche Händedesinfektion mache ich vor dem Piercen: die hygienische (L5-3) oder die chirurgische (L5-4)? Das steht nirgends.
- L5-13: „sofern du kein steriles Einwegmaterial verwendest“. Heißt das, ich kann ganz ohne Autoklav arbeiten, wenn ich nur Einwegklemmen und Einweg-Instrumente nehme? Die Abschluss-Seite listet den Autoklav als Pflicht.
- L5-13 „Desinfektionsmittel … werden in keinem Fall umgefüllt oder aufgefüllt“ gegen L5-7 „Spender für Waschlotion und Pflegemittel vor jedem Befüllen leeren, desinfizieren und reinigen“.
- L5-13 nennt einen „Nadelhalter“. Den gibt es in Modul 7 nicht.
- L5-1, Frage „Wo werden medizinische Instrumente gespült?“ → „Getrennt vom OP“. Ein Studio hat keinen OP. Gemeint ist wohl der Piercingraum.
**Unerklärte Begriffe:** Nadelhalter, Sporenbildner, Säureschutzmantel, Sachkundenachweis (wo, wie lange, was kostet das?), Chargennummer, Spontistreifen, Erdsporenproben, Typ S / Typ B / Typ N, fraktioniertes Vorvakuum, Antikörper-Titer, S1-Leitlinie, Berufsgenossenschaft, ELMACLEAN, MELAG (nur in einer Antworterklärung).
**Zu viel Theorie (konkret):**
- L5-15: Tabelle „Vakuumverfahren / Gravitationsverfahren“.
- L5-17: die vier Phasen mit „etwa 2 bar Überdruck (3 bar absolut), bei 121 °C etwa 1 bar“ und den Fragen „Wie viele Abschnitte …?“ und „Welcher Überdruck …?“.
- L5-18: Lagertabelle (doppelt verpackt 5 Jahre), „halbjährlich bzw. nach 400 Chargen“, TÜV, Bowie-Dick täglich, plus 6 Fragen dazu.
- L5-2 Zielliste (transient, resident) und L5-6 die 7-Punkte-Liste „Vermeiden“ (zum Beispiel „zu harte Einmalhandtücher“).
- L5-4 chirurgische Händedesinfektion, falls sie beim Piercen gar nicht verlangt ist.
Das alles kann in eine Lektion „Autoklav: was du als Betreiber wissen musst“ mit dem Hinweis „Details regelt die Anleitung deines Geräts und das Gesundheitsamt“, ohne Prüfungsfragen zu Zahlen.

### Modul 6 – Material und Schmuck (`modul-06.js`, 10 Lektionen, 39 Fragen)
**Verständlich:** Die Kernregel „Ersteinsatz immer G23-Titan oder PTFE, mit etwa 4 mm Überlänge“ ist klar. Die Grafiken zu Stäben, Ringen, Gewinde und Überlänge helfen.
**Hängen geblieben:**
- Wann nehme ich Titan, wann PTFE? Und warum kein PTFE bei der Zunge? Beides bleibt offen (L6-6: „Ausnahme: Beim Zungenpiercing kein PTFE verwenden“, ohne Grund).
- Welche Stärke hat ein normaler Ersteinsatz? Das steht hier nicht, sondern erst in Modul 7 und auf der Abschluss-Seite (1,2 mm und 1,6 mm).
- L6-10: „bei Ringen … kommt es auf einen ausreichend großen Innendurchmesser an“. Wie groß ist ausreichend?
- L6-5, Fallfrage „Drei Tage nach einem Schmuckwechsel …“: Die falsche Antwort „Perichondritis“ kenne ich erst aus Modul 10.
**Unerklärte Begriffe:** Ti6Al4V ELI, Vanadium (Antwortmöglichkeit), PVD, Kugelreihenringe, Dermal Anchor, Bars, Nose Studs, Push-Pin (nur in der Grafikunterschrift), Kontaktekzem, Niob, Cadmium. Spreizzange und Ringöffnungszange sind dasselbe Werkzeug mit zwei Namen.
**Zu viel Theorie (konkret):** L6-2 Blackline und Zirkon-Gold (beides kein Ersteinsatz, also für mich als Anfänger unwichtig); L6-1 die Eigenschaftstabelle und die Anodisier-Grafik mit Volt-Angaben; das Periodensystem-Foto in L6-5; in L6-4 die Frage nach „0,2 µg pro cm² und Woche“; in L6-7 die Frage nach dem Gold der Fachverbände (die Akademie nimmt gar kein Gold).

### Modul 7 – Werkzeuge und Instrumente (`modul-07.js`, 7 Lektionen, 41 Fragen)
**Verständlich:** Kanülenfarben, Werkzeugtabelle mit Fotos, „steril oder nur sauber“, und die Schere schneidet den Ansatz ab. Das ist jetzt eindeutig.
**Hängen geblieben:**
- L7-2 „Kanülenstärke und Schmuckstärke“ ist noch immer die schwerste Lektion (12 Fragen). „1,2-mm-Schmuck heißt im Handel 16G, wird aber mit der 18G-Kanüle gestochen“: verstanden habe ich es erst nach dem dritten Lesen und mit der Grafik `gauge`.
- L7-4: Zu Snaptile, Gazeklemme, Septum-Zange, Traguszange und Zungenklemme gibt es nur ein Sammelfoto. Was das „Fenster“ einer Klemme ist, erfahre ich erst in den Animationen.
- L7-3: Biopsiestanze „hauptsächlich für Dermal Anchor, Tunnel und Conch“. In Modul 8 steht Punch aber auch bei Tragus und Surface, beim Conch erst an dritter Stelle.
**Unerklärte Begriffe:** Dermal Anchor (nirgends erklärt, auch nicht im Glossar), Instrumentenschale (nur Foto), Fenster.
**Zu viel Theorie:** Nein. Aber die Gauge-Lektion würde ich entlasten (siehe Abschnitt 6).

### Modul 8 – Piercing-Arten (`modul-08.js`, 17 Lektionen, 123 Fragen)
**Verständlich:** Die Datenblätter sind übersichtlich, und klar markiert ist, was ich ablehne und was ich nie steche. Mit den Animationen zu Tragus, Rook, Nostril, Septum, Labret, Zunge, Bauchnabel, Brustwarze und Christina verstehe ich die Datenblätter.
**Hängen geblieben:**
- Mehrfachangaben ohne Standard: Tragus „Punch, 18G, 16G“, Upper Lobe „18G, 16G“, Septum „18G, 16G“, fast alle Intimpiercings „16G, 18G“. Nur beim Lobe steht „Standard der Akademie: 18G“. Was nehme ich als Anfänger?
- Schmuckstärke und Länge fehlen in den Datenblättern (außer Industrial 38 mm und Zunge 20 mm).
- Daith: Kanüle „18G (evtl. biegen)“. Was biege ich, und wie?
- Christina (Animation): „Die Kanüle, 16G oder 18G, mit der Kundin absprechen“. Woher soll die Kundin das wissen?
- Prinz Albert: „Die Nadel zuerst etwas in die Kanüle zurückziehen … dann durch Vorschieben der Nadel stechen.“ Nicht verstanden. Dazu heißt es in der Frage „Kunststoffkanüle“, sonst überall „Kunststoffüberzug“.
- Abheilzeiten fehlen in den Datenblättern (außer Brustwarze und Frenulum).
- Das Ausmaß: über 30 Datenblätter mit je 2 bis 3 automatisch erzeugten Fragen („Welches Instrument nennt das Datenblatt für das Guiche-Piercing?“). Für Hafada, Guiche, Dydoe oder Pubic brauche ich als Anfänger kein Auswendigwissen; nachschlagen würde reichen.
**Unerklärte Begriffe:** Dehnschnecke, Dehnstab, Bar und Surface Bar, Dermal Anchor, Sweet Spot (nur in Animation und Glossar, nicht im Datenblatt Septum).
**Zu viel Theorie:** Keine Theorie, aber zu viel Stoff zum Auswendiglernen (siehe oben).

### Modul 9 – Ablauf, Kundengespräch, Notfälle (`modul-09.js`, 6 Lektionen, 55 Fragen)
**Verständlich:** Der Ablauf in nummerierten Schritten, Schritt 10 als Sicherheitsnetz, Notfall „hinlegen, Beine hoch, erst dann Traubenzucker, bei Bewusstlosigkeit 112“. Sehr gut.
**Hängen geblieben:**
- L9-3 Schritt 13: „**Kanüle** herausziehen; der Kunststoffüberzug bleibt“. Laut Glossar ist die Kanüle Nadel plus Überzug. Gemeint ist die Stahlnadel (Schritt 13a sagt es richtig).
- L9-3 Schritt 15: „Von welcher Seite der Schmuck eingesetzt wird, hängt vom **Schmuck** ab.“ Die Animationen zeigen bei jedem Piercing dasselbe Prinzip (Schmuck von der Austrittsseite rein, Röhrchen zur Einstichseite raus). Die Grafik `stich` direkt darunter zeigt in Bild 4 das Gegenteil: Der Schmuck wird von oben, also von der Einstichseite, hineingedrückt.
- Wann nehme ich die Klemme oder das Nadelauffangrohr ab? Schritt 11 legt sie an, danach kommt sie nicht mehr vor.
- Handschuhe: In 7a ziehe ich sie an, danach fasse ich Tupfer, Rasierer, Stift und die Haut des Kunden an, und dann die sterile Kanüle. Wechsle ich die Handschuhe? Müssen sie steril sein? Wann öffne ich die Sterilverpackungen, wann ziehe ich die Schutzkappe ab?
- Schritt 12 „im Idealfall immer in die sichtbare Seite“: Bei der Zunge wird von unten gestochen, beim Septum von rechts nach links. Die Ausnahmen werden nicht genannt.
- Warum zweimal desinfizieren (Alkoholtupfer in Schritt 8, Kodan in 9a)? Was Kodan ist, steht nur im Glossar.
**Unerklärte Begriffe:** Kodan (im Text), Chlorhexamed (Antwortmöglichkeit), Dextro Energy, „Piercing-Zange mit Fenster“ (Antwortmöglichkeit).
**Zu viel Theorie:** Nein. Aber 37 automatisch erzeugte Fragen der Form „Schritt X … Was kommt als Nächstes?“ prüfen Nummern statt Verständnis.

### Modul 10 – Pflege und Wundheilstörungen (`modul-10.js`, 7 Lektionen, 33 Fragen)
**Verständlich:** Pflegemittel-Tabelle (Octenisept nie am Knorpel), Abheilzeiten-Diagramm, Perichondritis mit Grafik, wildes Fleisch in fünf Wegen.
**Hängen geblieben:**
- L10-1 „Pflege anleiten“ sagt nur, *dass* ich anleite, nicht *was*. Die guten Inhalte (nicht drauf schlafen, Schwimmbad, Sauna und Solarium meiden, nicht drehen) stehen nur in der PDF-Vorlage `vorlagen/pflegehinweise.pdf`. Die Pflegedauer („etwa 2 Wochen“) steht nur in Modul 1 und in der Checkliste.
- L10-5: Hausmittel wie Teebaumöl „sind nicht sicher belegt … nur verdünnt“. L10-7 (wildes Fleisch): „Kochsalzlösung, Kamillentee, Teebaumöl oder Eukalyptusöl helfen“. Was denn nun?
- L10-3, Ergänzung: „Andere Quellen nennen teils deutlich längere Zeiten (Knorpel 3 bis 12 Monate …)“. Welche Zahl sage ich dem Kunden, welche gilt in der Prüfung?
**Unerklärte Begriffe:** Polihexanid, Octenidin, Chlorhexidin (Wirkstoffnamen, die ich nicht brauche), Tyrosur (Salbe, aber wofür genau?), Hypergranulation, Dermatologe, HNO-Arzt.
**Zu viel Theorie:** Das Staphylococcus-Foto in L10-5 bringt mir nichts.

### Modul 11 – Studio starten (`modul-11.js`, 6 Lektionen, 22 Fragen)
**Verständlich:** Gewerbeamt, Gesundheitsamt, Haftpflicht, Preiskalkulation, Einkauf mit Nachweisen.
**Hängen geblieben:**
- L11-6: „unter 18 nur mit Einverständnis der Erziehungsberechtigten, **besser gar nicht**“. In Modul 2 steht nur „mit Einverständnis der Eltern“. Was ist die Regel der Akademie?
- Nach wie vor fehlt: Wie komme ich vom Kurs zum ersten echten Kunden? Wie viele Übungsstiche, welche Piercings zuerst? Wo mache ich Sachkundenachweis und Erste-Hilfe-Kurs?
- Keine Kosten (Autoklav, Ultraschallbad, Haftpflicht), obwohl die Übung „Kalkuliere den Preis für ein Helix-Piercing“ verlangt.
- Nur Niedersachsen wird konkret genannt; was frage ich mein Gesundheitsamt in einem anderen Bundesland?
**Zu viel Theorie:** Nein, eher zu wenig.

### Praxislabor (`praxislabor.js`) und Animationen (`animationen.js`)
- Die Trockenübungen mit Selbstkontrolle („höchstens 1 mm Abweichung“) sind sehr gut. Dass auch Basis-Kunden ins Silikonohr stechen dürfen, ist jetzt klar gesagt.
- Einleitung: „Bring die ausgefüllte Übungsvorlage zum Praxistag mit.“ Im Paket Basis habe ich keinen Praxistag.
- Stichübung „Lobe“: In „Du brauchst“ fehlen Kugelgreifer, Nadelabwurfbehälter, Handschuhe und Alkoholtupfer.
- Stichübung „Schmuck sichern und wechseln“ und Animation `labor-helix` brauchen eine Pinzette; in Materialliste und Übungsset fehlt sie.
- Die Clips fehlen noch („Den echten Clip aus dem Studio gibt es bald“).

### Glossar und Checklisten (`glossar-checklisten.js`)
- Das Glossar ist mit 80 Begriffen jetzt sehr hilfreich. Es fehlen noch: Dermal Anchor, Bar / Surface Bar, Bodymodding, Antihelix, Anti-Tragus, Snaptile (wie es aussieht), Fenster (der Klemme), Septum-Zange, Traguszange, Zungenklemme, Octenisept, Chlorhexamed, Tyrosur, Kochsalzlösung, Hypergranulation, Sachkundenachweis, Chargennummer, Dehnschnecke, Bioplast.
- Überflüssig für Laien: „Algesie“, „Nozizeptoren“ (kommen im Kurstext nicht vor), N. facialis, N. supraorbitalis, Ductus parotideus.
- Eine Checkliste „Der Stich“ (Schritte 7a bis 21 zum Ausdrucken neben der Liege) fehlt weiterhin.

### Abschluss-Seite (`abschluss.js`, aktueller Stand mit Starterpaket, Silikon-Set und Shop-Empfehlung)
- Gut: Das Starterpaket hat jetzt Mengen und Schmuckmaße (Labret 1,2 × 8 mm usw.). So kann ich bestellen. Neu und hilfreich: ein Silikon-Übungsset (Ohr, Nase, Mund, Zunge, Bauchnabel) und der Abschnitt „Hier kaufen wir ein“ mit Murostar (Kanülen, Werkzeug, Hygienebedarf, Schmuck). Damit ist meine Frage „Wo kaufe ich als Privatperson Kanülen?“ endlich beantwortet.
- Aber: Das Praxislabor empfiehlt einen anderen Shop („unser Partner Youlindo“, Knopf „Zum Shop von Youlindo“, auch in der Übung „Preis kalkulieren“). Als Anfänger frage ich mich: Wo kaufe ich denn nun, und warum zwei verschiedene? Und warum erfahre ich von Murostar erst nach der Prüfungssimulation, obwohl ich schon im Praxislabor Kanülen fürs Silikonohr kaufen soll?
- Das Silikon-Set (Nase, Mund, Zunge, Bauchnabel) passt nicht zum Praxislabor: Dort wird nur am Silikonohr geübt (Materialliste „Silikon-Übungsohr oder Übungshaut“, alle Stichübungen am Ohr). Wofür sind Nase, Mund, Zunge und Bauchnabel gedacht, und gibt es dafür Übungen?
- Ein kleiner Schönheitsfehler im Code-Kommentar ist für Lernende unsichtbar („zweiter Shop folgt“); für mich zählt nur: Auf der Seite steht bisher genau ein Shop.
- „Ersteinsätze, steril (immer Titan)“: In Modul 6 heißt es „G23-Titan oder PTFE“. PTFE fehlt ganz.
- „Banane Bioplast 1,6 × 14 mm“: Bioplast kommt im Kurs nirgends vor und ist weder Titan noch PTFE.
- „Bauchnabel-Banane mit Glitzer“: Was ist das, darf ein Ersteinsatz Steine haben? Die Christina-Animation sagt „keine Bauchnabel-Banane“, ohne Erklärung.
- „Flächen- und Instrumentendesinfektion: 1“ (ein Mittel). Modul 5 (L5-12): „Für Instrumente, Oberflächen und für Haut und Hände sind unterschiedliche Desinfektionsmittel zu verwenden.“
- Es fehlen Taschenlampe (grünes Licht), Traguszange, Zungenklemme, Mini-Seitenschneider, PTFE-Ersteinsätze, Prontolind im Starterpaket.
- „Das brauchst du, um als Piercer zu arbeiten“: Für mich als Basis-Kunden fehlt ein ehrlicher Satz, ob ich nach dem Online-Kurs schon an Menschen stechen sollte. Das Angebot sagt nur „Wenn du jetzt unter Anleitung im Studio üben möchtest …“.

---

## 3. Widersprüche

| Nr. | Was gegen was | Fundstellen |
|---|---|---|
| W1 | **Schmuckrichtung:** Grafik „Der Stich in vier Bildern“, Bild 4: Schmuck wird von oben (Einstichseite) hineingedrückt. Alle Animationen: Schmuck von der Austrittsseite, Röhrchen wird zur Einstichseite hinausgeschoben. | `grafiken.js` (`stich`), eingebunden in `modul-09.js` L9-3; `animationen.js` `labor-lobe` Schritt 8–9, `labor-tragus` 10–11, `labor-nostril` 9–10 u. a. |
| W2 | **„hängt vom Schmuck ab“** gegen die Festlegung „hängt vom Piercing ab“; die Regel wird nirgends in Worten erklärt. | `modul-09.js` L9-3, Schritt 15 |
| W3 | **Kanülenansatz beim Industrial:** Ansatz wird nicht abgeschnitten (Animation und Übung), überall sonst immer. In der Übung fehlt auch „Röhrchen abziehen“. | `animationen.js` `labor-industrial` Schritt 4–5; `praxislabor.js` Stichübung „Industrial“; dagegen `modul-09.js` Schritt 14 |
| W4 | **Kanüle oder Nadel herausziehen:** „Kanüle herausziehen“ gegen „Stahlnadel“ und Glossar „Kanüle = Nadel im Überzug“. | `modul-09.js` L9-3 Schritt 13 und die zugehörigen erzeugten Fragen „9-2“, „9-3“; `modul-01.js` L1-3; Glossar „Kanüle“ |
| W5 | **Klemme abnehmen:** nie erwähnt in Modul 9; vor dem Herausziehen der Nadel (Tragus, Nostril, Septum, Labret, Zunge, Bauchnabel, Brustwarze, Christina); nach dem Abwurf (Rook); gar nicht (Lobe, Upper Lobe, Helix). | `modul-09.js` L9-3; `animationen.js` |
| W6 | **Desinfektion und Handschuhe in den Animationen:** Animationen beginnen mit Alkoholtupfer, ohne Händedesinfektion, Handschuhe und Kodan nach dem Anzeichnen (bei Lobe nur „markiert und desinfiziert“). Modul 9 nennt 7a und 9a „Pflicht“. | `animationen.js` Schritt 1–3 fast aller Animationen; `modul-09.js` L9-2 (Achtung-Box) |
| W7 | **Zahl der Ablaufschritte:** „25 Schritte“ und „Schritte 22–25“ gegen „Alle 26 Schritte“ und Modul 9 (Schritt 1 bis 26). | `animationen.js` `labor-ablauf` (Hinweis, Schritt 10); `praxislabor.js` Aufgabe „Den ganzen Ablauf aus dem Gedächtnis“; `modul-09.js` L9-5 |
| W8 | **Zunge:** Datenblatt „20 mm Barbell“, „vertikal“, kein Chlorhexamed-Spülen; Animation „mindestens 19 mm“, „leicht schräg nach oben“, „mit Chlorhexamed spülen lassen“. | `modul-08.js` L8-10 Datenblatt Zunge; `animationen.js` `labor-zunge` Schritt 1, 5, 10; `abschluss.js` (Chlorhexamed zum Spülen) |
| W9 | **Helix-Ring schließen:** Übung „mit der Ringschließzange so schließen, dass die Kugel fest einrastet“; Animation „Ring … wieder leicht öffnen … Kugel mit der Pinzette … hält sie mit seiner Spannung“. | `praxislabor.js` Stichübung „Helix“; `animationen.js` `labor-helix` Schritt 9–10 |
| W10 | **Teebaumöl:** „nicht sicher belegt, nur verdünnt“ gegen „Teebaumöl oder Eukalyptusöl helfen“. | `modul-10.js` L10-5 gegen L10-7 |
| W11 | **Ersteinsatz-Material:** „G23-Titan oder PTFE“ gegen „immer Titan“ plus „Banane Bioplast“. | `modul-06.js` L6-4; `abschluss.js` Starterpaket |
| W12 | **Desinfektionsmittel:** „unterschiedliche Mittel für Instrumente, Oberflächen, Haut“ gegen ein Produkt „Flächen- und Instrumentendesinfektion“. | `modul-05.js` L5-12; `abschluss.js` |
| W13 | **Nachfüllen:** „in keinem Fall umgefüllt oder aufgefüllt“ gegen „Spender … vor jedem Befüllen leeren, desinfizieren und reinigen“. | `modul-05.js` L5-13 gegen L5-7 |
| W14 | **Minderjährige:** „mit Einverständnis der Eltern“ gegen „besser gar nicht“ (auch als Fallfrage abgefragt). | `modul-02.js` L2-4; `modul-11.js` L11-6 |
| W15 | **Abheilzeit Intim:** „Intim 2 bis 3 Monate“ gegen Datenblatt Frenulum „vier bis acht Wochen“. | `modul-03.js` L3-2, `modul-10.js` L10-3; `modul-08.js` L8-15 |
| W16 | **Augenbraue, Nervenaustritt:** „am inneren Rand“ gegen „über dem inneren und mittleren Drittel“ gegen „über der Pupille“. | `modul-03.js` L3-3; `grafiken.js` `augenbraue`; Glossar „N. supraorbitalis“ |
| W17 | **Lidocain:** „erlaubt, aber nicht empfohlen“ gegen Übung und Rollenspiel, die das Anbieten trainieren. | `modul-04.js` L4-4; Übung von Modul 4; `praxislabor.js` „Gespräch mit einem ängstlichen Kunden“ |
| W18 | **Überlänge Lippe:** „etwa 4 mm“ gegen „Viel Überlänge wählen, die Lippe schwillt stark an“ (ohne Zahl). | `modul-06.js` L6-10; `animationen.js` `labor-labret` Schritt 9 |
| W19 | **Biopsiestanze:** „hauptsächlich für Dermal Anchor, Tunnel und Conch“ gegen Datenblätter mit Punch bei Tragus (an erster Stelle) und Surface. | `modul-07.js` L7-3; `modul-08.js` L8-3, L8-14 |
| W20 | **Farbe in der Materialliste:** „Den grünen Kanülenansatz … abschneiden“, die Industrial-Übung sticht aber mit 16G (grau). | `praxislabor.js` einkauf.liste „Schere“ |
| W21 | **Sicherheitshinweis Praxislabor:** „Benutze Kanülen nur als Trockenübung mit aufgesetzter Schutzkappe“ (allgemeiner Teil) gegen Teil 2, wo ohne Kappe ins Silikon gestochen wird. Gemeint ist wohl nur Teil 1. | `praxislabor.js` `sicherheit` gegen `stich.aufgaben` |
| W22 | **Händewaschen:** „Ausgiebiges Händewaschen“ als Hygienemaßnahme gegen „im Routinefall nicht nötig, es reduziert die Wirkung der Desinfektion“. | `modul-05.js` L5-1 gegen L5-5 |
| W24 | **Shop-Empfehlung:** Praxislabor „unser Partner Youlindo“ gegen Abschluss-Seite „Hier kaufen wir ein: Murostar“. | `praxislabor.js` (einkauf.partner, Übung „Preis kalkulieren“); `abschluss.js` (shops) |
| W25 | **Übungsmodelle:** Abschluss-Seite: Silikon-Set mit Ohr, Nase, Mund, Zunge, Bauchnabel; Praxislabor: nur Silikonohr bzw. Übungshaut, alle Stichübungen am Ohr. | `abschluss.js` „Silikon-Übungsmodelle (Set)“; `praxislabor.js` einkauf.liste und stich.set |
| W23 | **Abheilzeiten-Ergänzung:** Die Tabelle gilt, die Ergänzung nennt „deutlich längere Zeiten“. | `modul-10.js` L10-3 |

---

## 4. Unfaire oder missverständliche Quizfragen

| Fundstelle | Frage | Problem |
|---|---|---|
| `fragen-generiert.js` „8-13“ | „Welcher Schmuck ist laut Datenblatt ein passender Ersteinsatz für das Surface-Piercing?“ → Dermal Anchor; falsche Antwort u. a. „Barbell“ | Im Datenblatt steht „Bar“. Ich halte „Bar“ für die Kurzform von „Barbell“ und kreuze „Barbell“ an. Was ein Dermal Anchor ist, erklärt der Kurs nie. |
| `fragen-generiert.js` „8-14“ | „… Ersteinsatz für das Pubic-Piercing?“ → „Surface Bar“ | „Surface Bar“ steht nirgends im Kurs, im Datenblatt steht „Bar“. Raten. |
| `fragen-generiert.js` „9-0“ bis „9-4“ (37 Fragen) | „Ablauf, Schritt X … Was kommt als Nächstes?“ | Prüft die Reihenfolge der Nummern. Schritt 4 → 5 heißt „Währenddessen“, läuft also parallel; „als Nächstes“ ist dort falsch. |
| `modul-09.js` L9-3 und erzeugte Frage „9-2“ | „Kanüle herausziehen; der Kunststoffüberzug bleibt“ als richtige Antwort | Widerspricht der Glossar-Definition (siehe W4). |
| `modul-09.js` L9-3 | „Wohin stichst du im Idealfall?“ → „In die sichtbare Seite …“ | Mehrdeutig („in“ oder „von“?), und die Ausnahmen (Zunge, Septum) fehlen. |
| `modul-02.js` L2-5 | „Was kann zur Ablehnung des Piercings führen?“, falsche Antwort „Eine bekannte Nickelallergie bei Titan-Schmuck“ | Dass Titan nickelfrei ist, lerne ich erst in Modul 6. Für einen Anfänger klingt das wie eine richtige Antwort. |
| `modul-11.js` L11-6 | Fall 16-Jähriger → „Ohne Einverständnis … stichst du nicht; besser gar nicht“ | Widerspricht der Regel aus Modul 2 (W14). |
| `modul-05.js` L5-1 | „Wo werden medizinische Instrumente gespült?“ → „Getrennt vom OP“ | „OP“ gibt es im Studio nicht. |
| `modul-05.js` L5-8 | „Warum werden Behandlung und Aufbereitung räumlich getrennt?“ | Steht nicht im Lektionstext, nur in der Bildunterschrift der Grafik `studio3d`. |
| `modul-05.js` L5-17, L5-18 | „Welcher Überdruck … etwa 2 bar“, „Wie oft werden Sporenproben ausgewertet? halbjährlich bzw. nach 400 Chargen“, „Wie oft wird die Gerätesicherheit geprüft?“, „Doppelt verpackt … 5 Jahre“ | Zahlenwissen ohne Praxisnutzen. Bei der strengen Hygiene-Hürde in der Simulation („höchstens ein Fehler“) besonders ärgerlich. |
| `modul-05.js` L5-16 | Erklärung „Zum Beispiel bei MELAG-Folien“ | Markenname, der vorher nicht vorkommt. |
| `modul-04.js` L4-5 | „Welche Nebenwirkungen zeigen sich bei mäßiger Überdosierung?“, „Was bewirken Beruhigungsmittel zusammen mit Lidocain?“ | Detailwissen über ein Mittel, das die Akademie nicht empfiehlt. |
| `modul-06.js` L6-4 | „Wie viel Nickel darf Schmuck … nach EU-Recht höchstens abgeben?“ → „0,2 µg pro cm² und Woche“ | Reine Zahl; die Akademie-Regel (nur G23 oder PTFE) macht sie für mich überflüssig. |
| `modul-06.js` L6-7 | „Welches Gold lassen Fachverbände … zu?“ | Die Akademie verwendet kein Gold. |
| `modul-10.js` L10-5 | „Welche Salbe … empfiehlst du?“ → Tyrosur; falsch u. a. „Bepanthen“ | Ich kenne Bepanthen als Wundsalbe und hätte es angekreuzt. Markenname ohne Erklärung, wofür Tyrosur gut ist. |
| `modul-01.js` L1-1 | „Zu welcher Form der Körperkunst zählt Piercing?“ → Bodymodding; falsch u. a. „Tätowierung“ | Bodymodding wird nicht erklärt; „Körperkunst“ passt für mich auch zu Tätowierung. |
| `modul-08.js` L8-3 | „Wo liegt der Anti-Tragus?“ → „… über dem Ohrläppchen“ | „über dem Ohrläppchen“ steht nicht im Datenblatt, nur in der Grafik. Klein, aber merkbar. |
| `modul-07.js` L7-2 | 12 Fragen zur Gauge-Verwechslung | Fair, aber zu viele für eine einzige verwirrende Regel. |

---

## 5. Abgleich mit dem ersten Bericht

Legende: **behoben** / **teilweise** / **offen**. „Entscheidung“ heißt: Der Ausbilder hat es bewusst so festgelegt, das zähle ich als erledigt.

### Abschnitt 2 (pro Modul)

| Punkt aus Bericht 1 | Stand |
|---|---|
| M1: Schmuck 2–3 mm ins Röhrchen, Seite unklar | **teilweise** – Animationen zeigen es, Modul 1 noch ohne Bild und ohne den Schritt „Ansatz abschneiden“ |
| M1: „ausatmen (mehr dazu in Modul 9)“ | **behoben** – Verweis entfernt |
| M1: Pflege 2 Wochen gegen Heilung 1–12 Monate | **offen** |
| M1: ASS 24 Stunden gegen 7–10 Tage | **behoben** – jetzt 10 Tage |
| M1: unerklärte Begriffe (Ersteinsatz, Nadelabwurfbehälter, Helix …) | **teilweise** – Ersteinsatz, Nadelabwurfbehälter, Helix erklärt; Prontolind/Octenisept nicht |
| M1: Foto/Grafik der Kanüle schon in Modul 1 | **offen** |
| M2: DSGVO-Artikel | **behoben** |
| M2: Übung verweist auf Kursbuch S. 114–115 | **behoben** – jetzt „Checklisten und Vorlagen“ |
| M2: 2 Tage gegen 24 Stunden Alkohol | **behoben** – einheitlich 2 Tage/48 Stunden |
| M2: Begriffe Daith, 18G, Nadelauffangrohr, Lobe in Fragen; Wildfleisch, Abstoßreaktion, Parodontose | **teilweise** – Fragen bereinigt, Daith erklärt; die drei medizinischen Begriffe weiter offen |
| M3: lateinische Nervennamen abgefragt | **behoben** – Lektion neu, Fragen ohne Latein (Latein noch in Grafik und Glossar) |
| M3: Überlänge vor Modul 6 | **behoben** – kurz erklärt mit Verweis |
| M3: Warum grünes Licht, wo kaufen | **offen** |
| M3: Tragus, Conch, Rook, Snug, Lippenrot, Granulationsgewebe … | **teilweise** – Lippenrot, Granulationsgewebe, Bridge erklärt; Ohrnamen erst in Modul 8 (Glossar hilft) |
| M4: Biochemie-Lektion (COX, NGF …) | **behoben** – gestrichen |
| M4: Lidocain über drei Lektionen, empfohlen oder nicht; Eisspray | **teilweise** – „erlaubt, nicht empfohlen“ steht da; Umfang gleich; Eisspray-Haltung fehlt |
| M4: Klemme ohne Bild | **teilweise** – Verweis auf Modul 7 |
| M4: peripheres Nervensystem, Muskelrelaxanzien … | **behoben** (Betablocker bleibt unerklärt) |
| M5: Werkzeuge in Lektion 1 vor Modul 7, „Buch irrt“ | **teilweise** – Hinweis „lernst du in Modul 7“, Buch-Satz weg; „Nadelhalter“ steht noch in L5-13 |
| M5: hygienische oder chirurgische Händedesinfektion | **offen** |
| M5: umfüllen gegen nachfüllen | **offen** (W13) |
| M5: Ultraschallbad 80 °C im Buch | **behoben** |
| M5: SAL, Geobacillus, Prionen, DIN, IHO | **behoben** – gestrichen (Autoklav-Zahlen bleiben, siehe 6.C) |
| M5: Helix-Test verwirrend | **behoben** – erklärt, auch im Glossar |
| M5: Nadelhalter, Sporenbildner, Kodan, Sachkundenachweis, Chargennummer | **teilweise** – Kodan im Glossar; Rest offen |
| M6: Titan oder PTFE wann; PTFE nicht Zunge warum | **offen** |
| M6: Schmuckstärke fehlt | **teilweise** – in Modul 7 und auf der Abschluss-Seite, nicht in Modul 6 |
| M6: Innendurchmesser bei Ringen | **offen** |
| M6: Messschieber vor Modul 7 | **behoben** |
| M6: Stichkanallänge messen | **offen** |
| M6: PTFE-Geschichte | **behoben** – gestrichen |
| M6: Implantanium, Duroplast …, Dermal Anchor, Bars, Nose Studs | **teilweise** – erstere weg, letztere drei unerklärt |
| M7: Gauge-Lektion schwer | **teilweise** – Grafik und Glossar besser, Lektion weiter schwer |
| M7: Wie passt 1,2 mm in 1,3 mm Außendurchmesser | **teilweise** – Satz „Kanüle etwas dicker als der Schmuck“ ergänzt |
| M7: Punch auch bei Tragus/Surface; Tunnel, Dermal Anchor | **teilweise** – Tunnel im Glossar; Dermal Anchor und Punch-Widerspruch offen (W19) |
| M7: Foto pro Zange, „Fenster“ | **offen** |
| M7: Freihand für Anfänger gegen Industrial freihand | **behoben** |
| M7: Nadelhalter, Pinzette, Instrumentenschale | **teilweise** – Pinzette in der Tabelle; Nadelhalter (Modul 5) und Instrumentenschale offen |
| M8: Mehrere Kanülen ohne Standard; Christina „absprechen“ | **teilweise** – nur Lobe hat einen Standard; Christina unverändert |
| M8: Schmuckstärke und Länge fehlen | **teilweise** – nur in der Abschlussliste |
| M8: Daith „evtl. biegen“ | **offen** |
| M8: Prinz Albert unverständlich | **offen** |
| M8: Abheilzeiten fehlen im Datenblatt | **offen** |
| M8: Zunge Kamillentee, kein PTFE ohne Begründung | **offen** |
| M8: Antihelix, Cavum conchae, Crus helicis, Raphe, Frenulum, Sweet Spot, Dehnschnecke, Bar, Scaffold | **teilweise** – Latein weg, Antihelix/Raphe/Frenulum erklärt, Sweet Spot im Glossar; Dehnschnecke, Bar offen |
| M9: „sichtbare Seite“ mehrdeutig, Zunge als Ausnahme | **teilweise** – Praxislabor sagt „also von vorn“; Ausnahmen fehlen |
| M9: Handschuhwechsel, steril | **offen** |
| M9: Sterilverpackung öffnen, Schutzkappe, Klemme abnehmen | **offen** (W5) |
| M9: Kodan zum ersten Mal, warum zweimal desinfizieren | **teilweise** – Glossar erklärt Kodan; „warum zweimal“ offen |
| M9: „26 Schritte“ gegen 30 | **teilweise** – Modulziel ohne Zahl; neu: 25 gegen 26 (W7) |
| M9: Grafik `stich` überdeckte Beschriftungen | **behoben** – Beschriftungen lesbar |
| M10: Was Prontolind, Chlorhexamed, Tyrosur, Kodan sind | **teilweise** – Chlorhexamed (Mundspülung), Tyrosur (Salbe), Kodan (Glossar); Prontolind-Form und Bezugsquelle offen |
| M10: Pflegedauer | **offen** (nur PDF und Checkliste) |
| M10: Wasserstoffperoxid | **behoben** |
| M10: Wildfleischdisk wo kaufen | **offen** (klein) |
| M11: nur Niedersachsen | **teilweise** – Satz „entscheiden die Behörden vor Ort“ ergänzt |
| M11: Platzhalter beim Einkauf | **behoben** |
| M11: keine Preise | **offen** |
| M11: Weg zum ersten echten Kunden | **offen** |
| Praxislabor: Übungsset für Basis | **behoben** (Entscheidung: alle Pakete üben am Silikonohr) |
| Praxislabor: Clips „gibt es bald“ | **offen** |
| Praxislabor: Lobe-Material unvollständig | **offen** |
| Glossar: fehlende Grundbegriffe | **behoben** – 80 Begriffe (Rest siehe Abschnitt 2) |
| Glossar: Gauge nur Kanüle | **behoben** |
| Checkliste für den Stich | **offen** |

### Abschnitt 3 (Top 10)

| Nr. | Stand |
|---|---|
| 1 Modul 9 und Animationen angleichen (Tempo, Schmuckrichtung, Schere) | **teilweise** – Tempo „sauber und kontrolliert“ überall (Entscheidung), Schere einheitlich (außer Industrial); Schmuckrichtung in Grafik `stich` weiter falsch herum |
| 2 Handschuhwechsel, Klemme abnehmen, Art der Händedesinfektion | **offen** |
| 3 Datenblätter mit Standard, Stärke, Länge | **teilweise** (nur Lobe; Maße nur in der Abschlussliste) |
| 4 Glossar erweitern | **behoben** |
| 5 Werkzeug-Steckbrief in Modul 1 | **offen** |
| 6 Kursbuch-gegen-Akademie-Korrekturen | **behoben** (Seitenangaben bleiben, Entscheidung) |
| 7 Theorie entschlacken | **teilweise** – Biochemie, Prionen, PTFE-Geschichte, DSGVO-Artikel raus; Lidocain und Autoklav-Zahlen bleiben |
| 8 Pakete ehrlich erklären | **teilweise** – Entscheidung: alle Pakete stechen ins Silikonohr; ob das Kursbuch im Basis-Paket enthalten ist, sagt der Kurs nicht; „Praxistag“ im Labor auch für Basis |
| 9 Materialliste mit Preisen früher | **teilweise** – Mengen und Maße da, aber erst nach der Simulation, ohne Preise |
| 10 Pflegedauer und Abheilzeit zusammenführen | **offen** |

### Abschnitt 4 (Quizfragen)

| Frage aus Bericht 1 | Stand |
|---|---|
| Tragus „Punch“ | **behoben** – jetzt 18G |
| „Schritt X … Was kommt als Nächstes?“ | **offen** |
| „Wohin stichst du im Idealfall?“ | **offen** |
| „Was passiert in Schritt 2/21?“ | **teilweise** – umformuliert, aber weiter mit Schrittnummern |
| Biochemie-Fragen Modul 4 | **behoben** |
| „peripheres Nervensystem“ | **behoben** |
| „Thalamus“ | **behoben** |
| Überlänge in Modul 3 | **behoben** |
| Nervus supraorbitalis | **behoben** |
| Pistolen-Ersteinsätze mit ASTM/PTFE | **behoben** |
| Algerien-Funde | **behoben** |
| Allergiepiercing mit 18G/Nadelauffangrohr | **behoben** |
| DSGVO Art. 6 | **behoben** |
| IfSG, IHO, Prionen, Faktor 10⁵ | **behoben** (Autoklav-Zahlen siehe Abschnitt 4) |
| „Welche Werkzeuge müssen steril sein?“ gegen Buch | **behoben** |
| Messschieber in Modul 6 | **behoben** |
| Plunkett, ASTM F138/F67 | **behoben** |
| „Welche Salbe nennt das Kursbuch? Tyrosur“ | **teilweise** – umformuliert, bleibt Markenraten |

### Abschnitt 5 (Widersprüche A–W)

| Punkt | Stand |
|---|---|
| A Stichtempo | **behoben** (Entscheidung: sauber und kontrolliert; Nebeninfo zügig in L9-3) |
| B Schmuckrichtung | **offen** – Grafik `stich` Bild 4 (W1), Text „hängt vom Schmuck ab“ (W2) |
| C Was die Schere abschneidet | **behoben** (Entscheidung) – Ausnahme Industrial (W3) |
| D Farbe des Ansatzes bei 16G | **behoben** – „grau“ in Zunge, Bauchnabel, Brustwarze (Rest: W20) |
| E Nadel oder Kanüle herausziehen | **offen** (W4) |
| F Klemme Datenblatt gegen Animation (Tragus, Bauchnabel) | **behoben** |
| G Zungen-Barbell 20 gegen 19 mm | **offen** (W8) |
| H Stichrichtung Zunge | **offen** (W8) |
| I Chlorhexamed vor Zunge | **teilweise** – jetzt in der Abschlussliste, nicht im Datenblatt und nicht in Modul 9 |
| J Pinzette | **teilweise** – Modul 7, Glossar, Abschlussliste; fehlt im Praxislabor |
| K Ringschließzange | **offen** (W9) |
| L Wann Klemme abnehmen | **offen** (W5) |
| M Reihenfolge Desinfizieren/Anzeichnen in Animationen | **offen** (W6) |
| N Freihand für Anfänger | **behoben** |
| O Punch | **teilweise** (W19) |
| P Kanülendurchmesser Buch/Kurs | **teilweise** – Buchwerte raus, Gauge bleibt verwirrend |
| Q Alkohol und Blutverdünner | **behoben** |
| R Desinfektionsmittel nachfüllen | **offen** (W13) |
| S Ersteinsatz-Material Abschlussliste | **offen**, sogar verschärft (W11: Bioplast) |
| T Pflegedauer | **offen** |
| U Zahl der Ablaufschritte | **teilweise** (W7) |
| V Helix-Test | **behoben** |
| W Kursbuch gegen Akademie | **behoben** |

### Abschnitt 6 („Was mir am Ende fehlt“)

| Punkt | Stand |
|---|---|
| Materialliste erst nach der Simulation | **offen** |
| Listen passen nicht zusammen | **teilweise** – Einführhilfe, Ringschließzange, Pinzette ergänzt; Taschenlampe, Traguszange, Zungenklemme, Seitenschneider, PTFE fehlen |
| Mengen, Stärken, Preise | **teilweise** – Mengen und Stärken da, Preise fehlen |
| Kanülen als Privatperson kaufen, wo | **teilweise** – Abschluss-Seite nennt jetzt Murostar für Kanülen, Werkzeug, Hygiene und Schmuck; aber erst nach der Simulation, und das Praxislabor nennt einen anderen Shop (W24) |
| Kodan, Prontolind … was und wo | **teilweise** |
| Studiokosten | **offen** |
| Basis darf nicht stechen | **behoben** (Entscheidung) |
| Wie viele Übungsstiche, Begleitung nach dem Kurs | **offen** |
| Welche Piercings zuerst | **offen** |
| Sachkundenachweis, Erste-Hilfe-Kurs wo | **offen** |
| Nicht Niedersachsen: Musterfragen ans Gesundheitsamt | **offen** |
| Spickzettel neben der Liege | **offen** |

**Bilanz:** Von rund 110 Einzelpunkten des ersten Berichts sind etwa 45 behoben, 35 teilweise und 30 offen. Die offenen Punkte liegen fast alle in Modul 9 (Stichdetails), in den Datenblättern und in der Frage „Wie geht es nach dem Kurs weiter?“.

---

## 6. Alle Änderungen, damit ich vollkommen zufrieden bin (nach Wichtigkeit)

`[Ausbilder]` = braucht eine fachliche Entscheidung. Alles andere ist ohne Rückfrage umsetzbar.

### A. Der Stich selbst (wichtigste Gruppe)

1. **`grafiken.js`, Grafik `stich`, Bild 4:** Den Schmuck von unten (Austrittsseite) ins Röhrchen stecken, Pfeil nach oben, Röhrchen oben hinausschieben, wie in allen Animationen. Unter Bild 3 klein „Ansatz abschneiden“ ergänzen. Bildunterschrift: „Schritte 11 bis 17“.
2. **`modul-09.js` L9-3, Schritt 13:** „Kanüle herausziehen“ → „Stahlnadel am Griff herausziehen; der Kunststoffüberzug bleibt im Stichkanal.“ Ebenso die erzeugten Fragen neu erzeugen (`werkzeuge/fragen-erzeugen.js`).
3. **`modul-09.js` L9-3, Schritt 15:** „hängt vom Schmuck ab“ → „hängt vom Piercing ab (siehe Animationen in Modul 8 und im Praxislabor)“. `[Ausbilder]`, wenn zusätzlich eine Faustregel hinein soll, etwa: „Meist steckst du den Schmuck auf der Austrittsseite ins Röhrchen; er schiebt es zur Einstichseite hinaus.“
4. **`modul-09.js` L9-3, neuer Schritt „Klemme bzw. Nadelauffangrohr abnehmen“** an der richtigen Stelle, dann alle Animationen angleichen (`labor-lobe`, `labor-upper-lobe`, `labor-helix` ergänzen; `labor-rook` gegen die übrigen). `[Ausbilder]` für den Zeitpunkt (vor oder nach dem Herausziehen der Nadel, Ausnahme Nadelauffangrohr?).
5. **`modul-09.js` L9-2, Handschuhe und Sterilgut:** Einen Satz oder Schritt ergänzen: wann frische (sterile?) Handschuhe, wann die Sterilverpackungen geöffnet werden, wann die Schutzkappe abkommt. Dazu in Modul 5 klar sagen, welche Händedesinfektion vor dem Piercen gilt. `[Ausbilder]`
6. **`animationen.js` `labor-industrial` und `praxislabor.js` Stichübung „Industrial“:** Schritt „grauen Ansatz abschneiden“ nach jedem Stich ergänzen; in der Übung außerdem „Röhrchen abziehen“.
7. **`modul-09.js` L9-3, Schritt 12:** Satz ergänzen: „Ausnahmen: Zunge von unten, Septum seitlich (siehe Datenblatt und Animation).“
8. **`modul-09.js` L9-2, Schritt 9a:** einen Halbsatz „warum zweimal“: zum Beispiel „Der Alkoholtupfer reinigt grob, Kodan desinfiziert nach dem Anzeichnen die fertige Stichstelle.“ `[Ausbilder]` für die Begründung.
9. **`animationen.js`, alle Stich-Animationen, Schritt 1:** Vorweg einen Satz „Hände desinfiziert, Handschuhe an“ und nach dem Anzeichnen „mit Kodan desinfizieren, Markierung nicht abwischen“ zeigen oder als Hinweis einblenden („wie in Modul 9, hier nicht gezeigt“).
10. **Zunge vereinheitlichen:** `modul-08.js` Datenblatt Zunge und `animationen.js` `labor-zunge` auf eine Länge (20 mm oder „mindestens 19 mm“), eine Richtung („vertikal“ oder „leicht schräg“) und den Schritt „mit Chlorhexamed spülen, trocken tupfen“ auch ins Datenblatt. `[Ausbilder]`
11. **Helix-Ring:** `praxislabor.js` Stichübung „Helix“ und `animationen.js` `labor-helix` auf einen Ablauf bringen (Ringschließzange ja oder nein). `[Ausbilder]`
12. **Schrittzahl:** `animationen.js` `labor-ablauf`: Hinweis „25 Schritte“ → „26 Schritte“, Schritt 10 „Schritte 22–26“. In `praxislabor.js` einheitlich „26 Schritte und die vier Ergänzungen 7a, 8a, 9a, 13a“.
13. **Neue Checkliste „Der Stich“** in `glossar-checklisten.js` (Schritte 7a bis 21, kurz, zum Ausdrucken neben der Liege).

### B. Widersprüche bei Material, Pflege und Regeln

14. **`abschluss.js` Starterpaket:** „Ersteinsätze, steril (immer Titan)“ → „Ersteinsätze, steril (G23-Titan oder PTFE)“. „Banane Bioplast“ streichen oder erklären und mit der Regel aus Modul 6 versöhnen; „Bauchnabel-Banane mit Glitzer“ erklären (darf ein Ersteinsatz Steine haben?). `[Ausbilder]`
15. **`abschluss.js`:** „Flächen- und Instrumentendesinfektion: 1“ in zwei Zeilen teilen (Flächendesinfektion, Instrumentendesinfektion), passend zu L5-12. Taschenlampe (grünes Licht), Prontolind und, falls gewünscht, PTFE-Ersteinsätze, Traguszange, Zungenklemme, Mini-Seitenschneider ergänzen. `[Ausbilder]` für die Auswahl.
16. **`modul-10.js` L10-7:** Teebaumöl und Eukalyptusöl beim wilden Fleisch streichen oder mit derselben Einschränkung wie in L10-5 versehen („nicht sicher belegt, nur verdünnt“). `[Ausbilder]`
17. **`modul-10.js` L10-1 „Pflege anleiten“:** Die Punkte aus `vorlagen/pflegehinweise.pdf` als Liste übernehmen (Hände waschen, nicht drehen, nicht drauf schlafen, Schwimmbad, Sauna und Solarium meiden, 2 Wochen 2–3× täglich reinigen). Dazu ein Satz, was nach den 2 Wochen bis zur Abheilung gilt. `[Ausbilder]` für diesen letzten Satz.
18. **`modul-10.js` L10-3:** Die Ergänzung „Andere Quellen nennen teils deutlich längere Zeiten“ entweder streichen oder in eine klare Regel umwandeln: „Nenne dem Kunden die Zahl aus der Tabelle und sag dazu: Bei manchen dauert es länger.“ `[Ausbilder]`
19. **Minderjährige:** `modul-02.js` L2-4 und `modul-11.js` L11-6 (Text und Fallfrage) auf eine Regel bringen. `[Ausbilder]`
20. **`modul-05.js` L5-13 gegen L5-7:** Formulierung trennen: „Desinfektionsmittel nie in andere Flaschen umfüllen. Spender nur mit Einmalflaschen bestücken oder vor dem Befüllen leeren, desinfizieren, reinigen.“
21. **Intim-Abheilzeit:** `modul-03.js` L3-2 / `modul-10.js` L10-3 („Intim 2 bis 3 Monate“) und Datenblatt Frenulum („vier bis acht Wochen“) angleichen oder Frenulum als Ausnahme kennzeichnen. `[Ausbilder]`
22. **Augenbraue:** `modul-03.js` L3-3 Text an die Grafik anpassen: „Über dem inneren und mittleren Drittel treten Nerven aus, deshalb nur im äußeren Drittel.“ Glossar „N. supraorbitalis“ dazu passend oder streichen.
23. **Lidocain-Übungen:** Übung in `modul-04.js` („Schreibe die Fragen auf, mit denen du vor dem Einsatz von Lidocain …“) und `praxislabor.js` „Gespräch mit einem ängstlichen Kunden“ so umschreiben, dass ich lerne, *warum* die Akademie darauf verzichtet und was ich stattdessen tue. Eisspray: empfohlen ja oder nein, einen Satz ergänzen. `[Ausbilder]`
24. **Lippe:** `animationen.js` `labor-labret` „Viel Überlänge“ mit einer Zahl versehen. `[Ausbilder]`
25. **Biopsiestanze:** `modul-07.js` L7-3 ergänzen: „Im Datenblatt steht Punch auch bei Tragus und Surface; als Anfänger stichst du dort mit der Kanüle.“ `[Ausbilder]`
26. **Praxislabor Kleinigkeiten (`praxislabor.js`):** Sicherheitssatz „nur mit aufgesetzter Schutzkappe“ auf „bei den Trockenübungen (Teil 1)“ einschränken; „Den grünen Kanülenansatz“ → „Den Kanülenansatz (grün bei 18G, grau bei 16G)“; Pinzette in Materialliste und Übungsset; Stichübung „Lobe“ um Kugelgreifer, Nadelabwurfbehälter, Handschuhe, Alkoholtupfer ergänzen; Einleitung „Bring die Übungsvorlage zum Praxistag mit“ → „… falls du einen Praxistag gebucht hast“.
27. **`modul-05.js` L5-13:** „Nadelhalter“ streichen (das Werkzeug kommt sonst nirgends vor).
28. **`modul-05.js` L5-1:** Frage „Getrennt vom OP“ → „Getrennt vom Piercingraum“; Liste „Ausgiebiges Händewaschen“ an L5-5 anpassen („vor Dienstbeginn und bei Verschmutzung“).

### C. Umfang: was raus kann oder „nicht prüfungsrelevant“ werden sollte

29. **`modul-04.js`:** L4-5 ganz streichen und L4-6 auf drei Sätze kürzen (Lidocain nicht in Augen, nicht verschlucken, Wirkzeit), in L4-3 die Tabelle Vollnarkose/Teilbetäubung und den Anästhesisten-Absatz streichen. Fragen zu Überdosierung und Wechselwirkungen aus dem Pool nehmen.
30. **`modul-05.js`:** L5-15 (Tabelle Vakuum/Gravitation), L5-17 (vier Phasen mit bar-Werten) und L5-18 (Lagertabelle, 400 Chargen, TÜV, Sporenproben) zu einer Lektion „Autoklav: deine Pflichten als Betreiber“ zusammenfassen, ohne Zahlenfragen. L5-2 Zielliste und L5-6 „Vermeiden“-Liste kürzen. L5-4 (chirurgische Händedesinfektion) als „Hintergrund“ markieren, wenn sie beim Piercen nicht verlangt ist. `[Ausbilder]` dazu: Kann ein Anfänger mit Einweg-Instrumenten ganz ohne Autoklav starten? Dann diesen Weg nennen.
31. **`modul-06.js`:** L6-2 (Blackline, Zirkon-Gold) auf zwei Sätze kürzen („beschichtet, kein Ersteinsatz“) und die drei Fragen streichen; Frage zu „0,2 µg pro cm²“ und Frage zum Gold der Fachverbände streichen; Anodisier-Grafik ohne Volt-Angaben; Periodensystem-Foto streichen.
32. **`modul-08.js`:** Eine Kernliste für Anfänger festlegen (zum Beispiel Lobe, Upper Lobe, Helix, Tragus, Nostril, Labret, Augenbraue, Bauchnabel, Zunge) mit Quizfragen; alle übrigen Datenblätter als „Zum Nachschlagen“ ohne erzeugte Pflichtfragen. `[Ausbilder]`
33. **`modul-02.js` L2-2:** Tabelle „Körperliche Misshandlung / Gesundheitsschädigung“ und die fünf Fragen dazu durch einen Merksatz ersetzen.
34. **Glossar:** „Algesie“, „Nozizeptoren“, „N. facialis“, „N. supraorbitalis“, „Ductus parotideus“ streichen oder als „Fachwort, musst du nicht lernen“ kennzeichnen. In `grafiken.js` (`wange`, `augenbraue`) die deutschen Namen nach vorn.
35. **Erzeugte Ablauf-Fragen (`fragen-generiert.js` „9-0“ bis „9-4“):** auf wenige Fragen zu den Pflichtschritten kürzen (7a, 9a, 13a, 14, 16) und die „Währenddessen“-Stelle (Schritt 4 → 5) herausnehmen.

### D. Vollständigkeit aus Anfängersicht

36. **Datenblätter (`modul-08.js`):** Je Datenblatt ein Feld „Standard der Akademie“ mit Kanüle, Schmuckstärke, typischer Länge und Abheilzeit; bei Mehrfachangaben sagen, was der Anfänger nimmt. Daith „evtl. biegen“ erklären oder streichen; Christina „mit der Kundin absprechen“ durch eine Regel ersetzen; Prinz Albert in zwei einfachen Sätzen erklären. `[Ausbilder]`
37. **`modul-01.js` L1-3:** Die Grafik `kanuele` aus Modul 7 hier schon zeigen und in den Schritten „Ansatz abschneiden“ ergänzen (eine Zeile, Details in Modul 9).
38. **`modul-06.js` L6-4/L6-6:** Einen Satz, wann Titan und wann PTFE, und warum kein PTFE bei der Zunge. Bei Ringen eine Faustregel zum Innendurchmesser. `[Ausbilder]`
39. **`modul-07.js` L7-4:** Je ein Foto mit Namen für Snaptile, Gazeklemme, Septum-Zange, Traguszange, Zungenklemme; das „Fenster“ der Klemme im Bild zeigen.
40. **Quizfragen reparieren:** `fragen-generiert.js` „8-13“ und „8-14“: „Bar“ und „Surface Bar“ vereinheitlichen und in Modul 6 erklären, Dermal Anchor erklären (oder diese Antworten nicht verwenden); `modul-02.js` L2-5: falsche Antwort „Nickelallergie bei Titan-Schmuck“ ersetzen; `modul-10.js` L10-5: in der Lektion sagen, was Tyrosur ist (Wirkung), oder die Frage nach dem Prinzip stellen („Salbe aus der Apotheke, bei Verschlechterung zum Arzt“); `modul-01.js` L1-1: „Bodymodding“ im Text in einem Halbsatz erklären; `modul-05.js` L5-16: „MELAG“ aus der Erklärung nehmen.
41. **Glossar ergänzen (`glossar-checklisten.js`):** Dermal Anchor, Bar/Surface Bar, Bodymodding, Antihelix, Anti-Tragus, Fenster (Klemme), Septum-Zange, Traguszange, Zungenklemme, Octenisept, Chlorhexamed, Tyrosur, Kochsalzlösung, Hypergranulation, Sachkundenachweis, Chargennummer, Dehnschnecke.
42. **„Wie geht es nach dem Kurs weiter?“** als eigene Lektion in `modul-11.js` oder oben auf der Abschluss-Seite: Was darf ich mit Paket Basis (nur Silikonohr), wie viele Übungsstiche vor dem ersten Menschen, mit welchen Piercings fange ich an, wo mache ich Sachkundenachweis und Erste-Hilfe-Kurs, eine Musterfrageliste fürs Gesundheitsamt (auch außerhalb Niedersachsens), grobe Kosten (Autoklav, Ultraschallbad, Haftpflicht, Material pro Piercing). `[Ausbilder]`
43. **Materialliste und Shop früher zeigen:** Die Liste aus `abschluss.js` (Starterpaket, Silikon-Set, „Hier kaufen wir ein“) zusätzlich in Modul 11 (Lektion „Einkauf“) und in der Materialliste des Praxislabors verlinken, nicht erst nach der Simulation.
43a. **Ein Shop oder klare Rollen:** `praxislabor.js` (Youlindo) und `abschluss.js` (Murostar) angleichen oder in einem Satz erklären, was man wo kauft (zum Beispiel „Übungsmaterial bei X, Studiobedarf bei Y“). `[Ausbilder]`
43b. **Silikon-Set nutzen:** Entweder im Praxislabor Übungen für Nase, Mund, Zunge und Bauchnabel ergänzen (zu den vorhandenen Animationen Nostril, Labret, Zunge, Bauchnabel passend) und das Set in die Materialliste aufnehmen, oder auf der Abschluss-Seite sagen, wofür die Modelle gedacht sind. `[Ausbilder]`
44. **Fehlende Begriffe direkt im Text erklären** (je ein Halbsatz): Modul 2 L2-6 Wildfleischbildung, Abstoßreaktion, Parodontose; Modul 3 L3-4 warum grünes Licht; Modul 5 Sporenbildner, Sachkundenachweis, Chargennummer; Modul 10 was Prontolind ist (Lösung/Spray) und wo man es kauft.
45. **Clips:** Die echten Studio-Clips nachliefern, auf die das Praxislabor verweist („gibt es bald“). `[Ausbilder]`
46. **Kursbuch im Paket Basis:** Auf der Startseite einen Satz, ob das Kursbuch im Basis-Paket enthalten ist; es wird in jeder Lektion verlinkt. `[Ausbilder]`
