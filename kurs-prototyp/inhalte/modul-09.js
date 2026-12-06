/* Modul 09 – Ablauf, Kundengespräch, Notfälle. Quelle: Kursbuch Kap. 11 (S. 111–113), Erste Hilfe S. 26, Nachbluten S. 50.
   Fragen zur Reihenfolge der Schritte erzeugt werkzeuge/fragen-erzeugen.js zusätzlich (fragen-generiert.js). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 9,
  titel: "Ablauf, Kundengespräch, Notfälle",
  quelle: "Kursbuch Kap. 11, S. 111–113",
  ziel: "Du kennst den Ablauf vom Betreten des Studios bis zur Nachsorge Schritt für Schritt und weißt, was du bei Kreislaufproblemen tust.",
  lektionen: [
    {
      titel: "Empfang und Kundengespräch",
      seite: "S. 111",
      inhalt: [
        { typ: "schritte", start: 1, punkte: [
          "Der Kunde betritt das Piercingstudio.",
          "Begrüßung, Small Talk.",
          "Fragen, welche Piercings gewünscht sind, und mit dem Kunden die Schmuckart besprechen; eventuell Angst nehmen.",
          "Einverständniserklärung ausfüllen lassen."
        ] },
        { typ: "praxis", text: "Das Gespräch ist mehr als Höflichkeit. Hier erfährst du, was der Kunde wirklich will, und du erkennst Unsicherheit, Angst oder Risiken wie Medikamente, bevor jemand auf der Liege liegt." }
      ],
      fragen: [
        ["Womit beginnt das Gespräch, wenn der Kunde das Studio betritt?", ["Begrüßung und Small Talk", "Einverständniserklärung ausfüllen", "Arbeitsplatz vorbereiten", "Gewünschtes Piercing klären"], "Schritt 2.", "S. 111"],
        ["Was klärst du in Schritt 3?", ["Welche Piercings gewünscht sind und welche Schmuckart, eventuell Angst nehmen", "Welche Kanüle du nimmst", "Wie viel Zeit er mitgebracht hat", "Welches Pflegemittel er hat"], "Schritt 3.", "S. 111"],
        ["Wann lässt du die Einverständniserklärung ausfüllen?", ["Vor dem Stich, in Schritt 4", "Nach dem Anzeichnen, kurz vor dem Stich", "Nach dem Stich, zusammen mit den Pflegehinweisen", "Bei der Terminvereinbarung am Telefon"], "Parallel bereitest du den Arbeitsplatz vor.", "S. 111"]
      ]
    },
    {
      titel: "Vorbereitung und Anzeichnen",
      seite: "S. 111",
      inhalt: [
        { typ: "schritte", start: 5, punkte: [
          { nr: "4a", text: "Bevor du den Arbeitsplatz vorbereitest: hygienische Händedesinfektion (ein VAH-gelistetes Mittel auf Alkoholbasis, etwa 3 ml, also eine Hohlhand voll, 30 Sekunden nach der Einreibemethode EN 1500 einreiben, bis die Hände trocken sind) und frische, sterile Handschuhe anziehen. Die Handschuhe bleiben den ganzen Vorgang über an." },
          "Während der Kunde die Einverständniserklärung ausfüllt, den Arbeitsplatz vorbereiten: Platz desinfizieren, Einmal-Unterlage hinlegen, darauf das Einmal-Instrumententray. Das Tray ist leer; du legst die Instrumente hinein, von links: Kugelgreifer, Stift (steriler Einmal-Hautmarker), Nadel und Schere, bei Bedarf den Messschieber. Je nach Piercing kommen laut Datenblatt weitere Instrumente dazu, zum Beispiel beim Helix Pinzette und Ringöffnungszange (zusätzlich zum Kugelgreifer). Kugelgreifer und Messschieber berühren kein Blut; sie sind gereinigt und desinfiziert. Die sterilen Instrumente legst du in ihrer Sterilverpackung ins Tray; jede Verpackung öffnest du erst unmittelbar vor der Benutzung. Im großen Fach liegen die Alkoholtupfer. Die passenden Kugeln kommen beim Aufbau ausgepackt in die kleinen Fächer und werden dort mit Kodan desinfiziert. Das Snaptile (bzw. die Klemme aus dem Datenblatt, zum Beispiel die Gazeklemme) kommt oben über das Tray, der Ersteinsatz in der mit dem Kunden besprochenen Schmuckart, noch verpackt, links daneben. Kodan, Tücher und ein Treteimer stehen griffbereit, der Nadelabwurfbehälter in Reichweite der Arbeitshand. Kanüle, Snaptile und der Schmuckstab des Ersteinsatzes bleiben bis direkt vor der Benutzung verpackt. Die Schutzkappe der Kanüle ziehst du erst direkt vor dem Stich ab.",
          "Der Kunde betritt den Piercingraum: für eine angenehme Atmosphäre sorgen, dem Kunden die Angst nehmen.",
          "Die Stelle begutachten und den bereitgelegten Ersteinsatz prüfen (Überlänge!): Passt die besprochene Schmuckart zur Stelle? Passt sie doch nicht, werden die schon desinfizierten Kugeln entsorgt und frische vorbereitet. Die genaue Länge legst du nach dem Messen (nach dem Anzeichnen, Schritt 9) fest; liegt eine andere Länge bereit, tauschst du die Packung. Erst dann öffnest du die Verpackung. Bei Ohrknorpel, Nasenflügel und Lippe mit der Taschenlampe (Grünlicht) durchleuchten, bei der Zunge die Unterseite ableuchten, damit du Adern siehst und nicht hineinstichst. Die Lampe fasst du nur in einer Einweg-Schutzhülle an; sonst wechselst du danach die Handschuhe. Am besten legst du sie schon vor 4a bereit.",
          "Die Stelle desinfizieren (Alkoholtupfer) und kurz trocknen lassen. Ausnahme Mund: An Zunge und Mundschleimhaut kein Alkoholtupfer. Vor Zunge, Smiley und Lippenpiercings (Labret, Medusa, Monroe, Madonna) spült der Kunde 1 Minute mit Chlorhexamed; danach tupfst du die Stelle mit einem sterilen Tupfer trocken. Bei Lippenpiercings desinfizierst du außen die Haut wie gewohnt mit Alkoholtupfern.",
          { nr: "8a", text: "Bei Bedarf rasieren (Einmalrasierer), danach erneut desinfizieren und kurz trocknen lassen." },
          "Ein- und Austrittsstelle der Kanüle mit dem Einmalstift markieren.",
          { nr: "9a", text: "Nach dem Anzeichnen nicht mehr über die Stelle wischen, auch nicht mit Alkohol: Sonst wischst du die Markierung weg. Desinfiziert hast du schon vorher (Schritt 8). Vor dem Stich wird die Haut immer mit Alkoholtupfern desinfiziert, nicht mit Kodan. An Zunge und Mundschleimhaut entfällt der Alkoholtupfer (siehe Schritt 8)." },
          "Den Kunden schauen lassen, ob es so passt. Den Spiegel hält der Kunde selbst."
        ] },
        { typ: "achtung", text: "Die sterilen Handschuhe aus 4a bleiben den ganzen Vorgang über an. Was zum Ablauf gehört, machst du mit ihnen: Platz und Liege desinfizieren, die Haut des Kunden desinfizieren, rasieren. Wechseln musst du sie nur, wenn sie etwas berühren, das nicht zum Ablauf gehört (zum Beispiel Mülleimer, Handy, Türklinke, dein eigenes Gesicht oder deine Haare), oder wenn ein Handschuh beschädigt ist: Handschuhe ausziehen, Hände hygienisch desinfizieren, neue sterile Handschuhe anziehen. Behandschuhte Hände werden nicht desinfiziert. Hat ein solcher Handschuh ein Sterilteil berührt (Kanüle, Schmuck, Snaptile), ersetzt du es ebenfalls. Den Spiegel hält der Kunde selbst." },
        { typ: "merke", text: "Der Messschieber berührt nur intakte Haut, kein Blut: Du reinigst und desinfizierst ihn nach jedem Kunden. Willst du am Kunden messen, nimmst du ihn aus dem Tray. Gemessen wird nach dem Anzeichnen (9), vor dem Stich. Setz ihn vorsichtig auf und wisch nicht über die Markierung." },
        { typ: "merke", text: "Schritt 10 ist dein Sicherheitsnetz: Der Kunde sieht die Markierung, bevor gestochen wird. Was jetzt nicht passt, lässt sich noch ändern." },
        { typ: "achtung", text: "Händedesinfektion und frische, sterile Handschuhe (4a), Rasur bei Bedarf (8a), nach dem Anzeichnen nicht mehr drüberwischen (9a) und der sofortige Nadelabwurf (13a) sind Pflicht. Lass keinen dieser Schritte aus." }
      ],
      fragen: [
        ["Wann bereitest du Arbeitsplatz und Instrumente vor?", ["Während der Kunde die Einverständniserklärung ausfüllt", "Bevor der Kunde das Studio betritt, für den ganzen Tag", "Nach dem Anzeichnen", "Wenn der Kunde schon auf der Liege liegt"], "Schritt 5.", "S. 111"],
        ["Worauf achtest du beim Prüfen des Ersteinsatzes?", ["Auf die Überlänge", "Auf eine möglichst große Kugel", "Auf ein möglichst kurzes Modell", "Auf ein Außengewinde"], "Schritt 7. Die genaue Länge legst du erst nach dem Messen fest (nach dem Anzeichnen, Schritt 9).", "S. 111"],
        ["Womit desinfizierst du die Stelle in Schritt 8?", ["Mit einem Alkoholtupfer", "Mit Kochsalzlösung", "Mit Kodan", "Mit Octenisept"], "Ablauf Schritt 8. Ausnahme Mund: An Zunge und Mundschleimhaut kein Alkoholtupfer, dort spült der Kunde vorher mit Chlorhexamed.", "S. 111"],
        ["Womit markierst du Ein- und Austrittsstelle?", ["Mit dem sterilen Einmalstift", "Mit einem desinfizierten Kugelschreiber", "Mit der Kanülenspitze", "Mit einem Kajalstift"], "Schritt 9.", "S. 111"],
        ["Warum lässt du den Kunden nach dem Anzeichnen schauen?", ["Damit er prüft, ob es so passt", "Damit er sich an die Nadel gewöhnt", "Damit die Desinfektion einwirkt", "Damit er die Pflegehinweise sieht"], "Schritt 10.", "S. 111"],
        ["Was tust du, bevor du den Arbeitsplatz vorbereitest?", ["Hände desinfizieren und frische, sterile Handschuhe anziehen", "Den Kunden die Pflegehinweise unterschreiben lassen", "Die Kanüle schon aus der Verpackung nehmen", "Die Stelle mit Kochsalzlösung abwaschen"], "Schritt 4a.", "Ergänzung"],
        ["Was tust du nach dem Anzeichnen, bevor gestochen wird?", ["Nicht mehr über die Stelle wischen, auch nicht mit Alkohol", "Nochmals mit einem Alkoholtupfer darüber tupfen", "Die Markierung mit Alkohol nachziehen, damit sie hält", "Die Stelle mit einem Pflaster abdecken"], "Schritt 9a: Alkohol würde die Markierung wegwischen. Desinfiziert wird vor dem Anzeichnen (Schritt 8).", "Ergänzung"]
      ]
    },
    {
      titel: "Der Stich",
      seite: "S. 112",
      inhalt: [
        { typ: "foto", id: "stechen", text: "Arbeit mit Handschuhen und Klemme am Ohr." },
        { typ: "schritte", start: 11, punkte: [
          "Klemme bzw. Nadelauffangrohr anlegen.",
          "Stechen, im Idealfall immer in die sichtbare Seite, beim Labret zum Beispiel dort, wo die Kugel sitzt. Ausnahmen: Zunge von unten, Septum seitlich (siehe Datenblatt und Animation in Modul 8). Sauber und kontrolliert stechen.",
          "Stahlnadel am Griff herausziehen; der Kunststoffüberzug bleibt im Stichkanal. Klemme bzw. Nadelauffangrohr bleiben noch angelegt.",
          { nr: "13a", text: "In derselben Bewegung die Stahlnadel sofort in den Nadelabwurfbehälter werfen. Erst danach die Klemme (Snaptile, Gazeklemme, Septumzange) bzw. das Nadelauffangrohr abnehmen." },
          "Den Ansatz der Kanüle (bei 18G grün, bei 16G grau) mit der Schere abschneiden, denn er hat Gewicht; im Stichkanal bleibt nur das transparente Röhrchen (der Kunststoffüberzug). Geht der Schmuck schwer hinein, das Röhrchen bei Bedarf mit der Schere leicht kürzen.",
          "Ersteinsatz nur 2–3 mm in den Kunststoffüberzug stecken. Der Schmuck schiebt das Röhrchen dann vor sich her durch den Stichkanal. Von welcher Seite der Schmuck eingesetzt wird, hängt vom Piercing ab (siehe Animationen in Modul 8 und im Praxislabor).",
          "Durch den Stichkanal drücken, nicht ziehen, sonst kann der Schmuck abrutschen. Das ist schmerzhaft: den Kunden dabei ausatmen lassen."
        ] },
        { typ: "merke", text: "Die Klemme (Snaptile, Gazeklemme, Septumzange) bzw. das Nadelauffangrohr bleibt beim Stich sitzen. Du nimmst sie erst ab, wenn die Stahlnadel herausgezogen und im Nadelabwurfbehälter ist (Schritte 13 und 13a). So hast du nie eine offene Nadel in der Hand, während du die Klemme löst." },
        { typ: "merke", text: "Gut zu wissen: Wo hinter der Stichstelle nichts liegt, in das man aus Versehen stechen könnte (zum Beispiel Lobe oder Helix), stechen erfahrene Piercer zügig. Je zügiger, desto weniger spürt der Kunde. Als Anfänger stichst du aber immer sauber und kontrolliert." },
        { typ: "grafik", id: "stich" }
      ],
      fragen: [
        ["Wohin stichst du im Idealfall?", ["In die sichtbare Seite, beim Labret dort, wo die Kugel sitzt", "Immer von der Innenseite nach außen", "Immer von hinten nach vorn", "Dorthin, wo die Platte sitzt"], "Schritt 12. Ausnahmen: Zunge von unten, Septum seitlich.", "S. 112"],
        ["Was gilt für die Geschwindigkeit des Stichs?", ["Sauber und kontrolliert stechen", "So schnell wie möglich, dann tut es weniger weh", "Langsam stechen, damit das Gewebe nachgibt", "Schnell nur bei Knorpel, sonst langsam"], "Schritt 12: Als Anfänger stichst du immer sauber und kontrolliert.", "S. 112"],
        ["Was schneidest du in Schritt 14 mit der Schere ab?", ["Den Ansatz der Kanüle, sodass nur das transparente Röhrchen im Stichkanal bleibt", "Das transparente Röhrchen direkt an der Haut", "Die Spitze der Stahlnadel", "Ein Stück vom Ersteinsatz"], "Schritt 14: Danach wird der Schmuck in das Röhrchen gesteckt.", "S. 112"],
        ["Was lässt du den Kunden beim Durchdrücken des Schmucks tun?", ["Ausatmen", "Einatmen und die Luft anhalten", "Laut zählen", "Die Augen schließen und schlucken"], "Schritt 16.", "S. 112"],
        ["Wann nimmst du die Klemme bzw. das Nadelauffangrohr ab?", ["Nachdem du die Stahlnadel herausgezogen und in den Nadelabwurfbehälter geworfen hast", "Direkt nach dem Einstich, solange die Nadel noch steckt", "Erst wenn der Schmuck eingesetzt ist", "Vor dem Stich, sobald die Markierung im Fenster liegt"], "Schritte 13 und 13a: erst die Stahlnadel herausziehen und sofort in den Abwurf, danach die Klemme abnehmen. Der Kunststoffüberzug bleibt im Stichkanal.", "Akademie"]
      ]
    },
    {
      titel: "Schmuck sichern",
      seite: "S. 112",
      inhalt: [
        { typ: "schritte", start: 17, punkte: [
          "Röhrchen vorsichtig vom Schmuck abziehen.",
          "Kugel greifen.",
          "Die Kugel mit dem Kugelgreifer oder mit den Fingern im Handschuh fest aufdrehen; auf der anderen Seite mit dem Finger gegenhalten, damit sich der Stab nicht mitdreht. Beim Klemmkugelring die Kugel mit der Pinzette einsetzen (den Ring vorher mit der Ringöffnungszange leicht öffnen).",
          "Mit Kodan einsprühen. Ausnahme Mund: An Zunge und Lippenbändchen kein Kodan; bei Lippenpiercings sprühst du nur außen auf die Haut, mit einem Tupfer vor dem Mund, und der Kunde hält den Mund geschlossen.",
          "Dem Kunden das Piercing im Spiegel zeigen."
        ] }
      ],
      fragen: [
        ["Wie verhinderst du, dass sich der Stab beim Aufdrehen der Kugel mitdreht?", ["Auf der anderen Seite mit dem Finger gegenhalten", "Den Stab mit dem Messschieber festklemmen", "Die Kugel nur ganz locker aufdrehen", "Den Stab mit Kodan einsprühen"], "Schritt 19: Die Kugel drehst du mit dem Kugelgreifer oder mit den Fingern im Handschuh auf.", "S. 112"],
        ["Womit wird nach dem Einsetzen eingesprüht?", ["Mit Kodan", "Mit Octenisept", "Mit Eisspray", "Mit Kochsalzlösung"], "Schritt 20.", "S. 112"],
        ["Was tust du, wenn die Kugel fest sitzt und du mit Kodan eingesprüht hast?", ["Dem Kunden das Piercing im Spiegel zeigen", "Mit Kodan einsprühen", "Die Kugel fest aufdrehen", "Mit Pflaster abkleben"], "Schritt 21.", "S. 112"]
      ]
    },
    {
      titel: "Nachsorge und Abschluss",
      seite: "S. 113",
      inhalt: [
        { typ: "schritte", start: 22, punkte: [
          "Bei Brustwarze und Bauchnabel immer mit sterilem Pflaster abkleben.",
          "Bei Mundpiercings, also Zunge und Lippe (Labret, Medusa, Monroe, Madonna, Smiley), einen Eiswürfel geben.",
          "Pflegemittel mitgeben und Pflegehinweise mündlich erklären.",
          "Pflegehinweise am besten auch schriftlich aushändigen.",
          "Bei Wundheilstörungen soll der Kunde zur Beratung wiederkommen (siehe Modul 10)."
        ] }
      ],
      fragen: [
        ["Bei welchen Piercings klebst du mit sterilem Pflaster ab?", ["Bei Brustwarze und Bauchnabel", "Bei Lobe und Helix", "Bei Zunge und Lippe", "Bei allen Knorpelpiercings"], "Schritt 22.", "S. 113"],
        ["Was bekommt der Kunde nach einem Zungenpiercing?", ["Einen Eiswürfel", "Ein steriles Pflaster", "Eine Lidocain-Lutschtablette", "Ein Glas warmen Tee"], "Schritt 23: Den Eiswürfel gibt es nach allen Mundpiercings, also Zunge und Lippe.", "S. 113"],
        ["Wie gibst du die Pflegehinweise weiter?", ["Mündlich und am besten auch schriftlich", "Nur mündlich", "Nur per Link auf die Website", "Nur auf Nachfrage"], "Schritte 24 und 25.", "S. 113"],
        ["Was soll der Kunde bei Wundheilstörungen tun?", ["Zur Beratung wiederkommen", "Den Schmuck selbst herausnehmen", "Mit Teebaumöl pur behandeln", "Den Schmuck gegen Stahl tauschen"], "Schritt 26.", "S. 113"]
      ]
    },
    {
      titel: "Kreislaufprobleme und Notfälle",
      seite: "S. 26, 50, 113",
      inhalt: [
        { typ: "achtung", text: "Bekommt der Kunde während des Vorgangs einen Kreislaufabfall (immer nachfragen!): sofort abbrechen, flach hinlegen und die Beine hochlagern. Erst wenn der Kunde wieder klar ist und sicher schlucken kann, gibst du ihm Traubenzucker (zum Beispiel Dextro Energy) und etwas zu trinken. Bei Bewusstlosigkeit sofort 112. Warum zuerst hinlegen: Wer ohnmächtig zu werden droht, kann stürzen oder sich verschlucken. Flach liegend mit hochgelagerten Beinen fließt das Blut zum Kopf zurück." },
        { typ: "liste", titel: "Vorbereitet sein", punkte: [
          "Ein aktueller Erste-Hilfe-Kasten hängt gut sichtbar und schnell erreichbar im Studio.",
          "Notfallnummern (Notarzt, Hausarzt, Feuerwehr) sind ausgehängt.",
          "Bauchnabelpiercings werden im Liegen gestochen, auch um Kreislaufproblemen vorzubeugen.",
          "Bei ständigem Nachbluten soll ein Arzt aufgesucht werden. Mögliche Ursachen sind Diabetes, Bindegewebsschwäche, eine Bluterkrankheit oder, häufig, blutverdünnende Medikamente (siehe Modul 3)."
        ] },
        { typ: "ergaenzung", text: "Bei Bewusstlosigkeit, Atemnot oder einer starken allergischen Reaktion sofort den Notruf 112 wählen. Ein Erste-Hilfe-Kurs, regelmäßig aufgefrischt, gehört zur Grundausstattung jedes Piercers." }
      ],
      fragen: [
        ["Was hilft bei einem Kreislaufabfall?", ["Hinlegen, Beine hoch, ruhen lassen; dann Traubenzucker und etwas trinken", "Aufrecht hinsetzen und Kaffee geben", "Weiterstechen, damit es schnell vorbei ist", "Kaltes Wasser ins Gesicht und aufstehen lassen"], "Siehe S. 113.", "S. 113"],
        ["Wie erkennst du rechtzeitig einen Kreislaufabfall?", ["Ich frage während des Vorgangs immer nach", "Ich messe vorher den Blutdruck", "Ich achte nur auf Schweiß", "Gar nicht, der Kunde meldet sich"], "„Immer fragen!“", "S. 113"],
        ["Welche Notfallnummern sollten aushängen?", ["Notarzt, Hausarzt, Feuerwehr", "Polizei und Gesundheitsamt", "Nur die 110", "Gesundheitsamt und Gewerbeamt"], "Siehe Liste „Vorbereitet sein“.", "S. 26"],
        ["Welche Nummer wählst du bei Bewusstlosigkeit?", ["112", "110", "116 117", "Die Nummer des Hausarztes"], "112 erreicht in ganz Europa Rettungsdienst und Feuerwehr. 110 ist die Polizei, 116 117 der ärztliche Bereitschaftsdienst.", "Ergänzung"],
        ["Fall: Beim Stechen wird die Kundin blass und ihr wird schwindelig. Was tust du?", ["Abbrechen, hinlegen, Beine hoch, später Traubenzucker", "Schnell zu Ende stechen, dann ausruhen lassen", "Sie aufstehen und ein paar Schritte gehen lassen", "Sofort Traubenzucker und ein Glas Wasser geben"], "Kreislaufabfall, siehe S. 113.", "S. 113"]
      ]
    }
  ],
  uebung: [
    "Spiele den Ablauf mit einer Übungsperson bis Schritt 10 durch, ohne zu stechen.",
    "Formuliere, wie du in Schritt 3 einem ängstlichen Kunden die Angst nimmst.",
    "Lege Traubenzucker, Getränk und Erste-Hilfe-Kasten an deinem Arbeitsplatz bereit."
  ]
});
