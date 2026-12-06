/* Modul 06 – Material und Schmuck. Quelle: Kursbuch Kap. 7 (S. 52–60) und Kap. 8 (S. 61–63), Überlänge S. 74.
   Korrekturen gegenüber dem Buch: „Chirurgenstahl“ statt „Chirurgiestahl“, „Niob“ statt „Nionium“ (siehe KURS-RECHERCHE.md). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 6,
  titel: "Material und Schmuck",
  quelle: "Kursbuch Kap. 7 und 8, S. 52–63",
  ziel: "Du weißt, welche Materialien als Ersteinsatz in Frage kommen, erkennst die gängigen Schmuckformen und kennst die Grundregel zur Überlänge.",
  lektionen: [
    {
      titel: "Titan G23",
      seite: "S. 52–53",
      inhalt: [
        { typ: "text", text: "Nicht jede Titanlegierung eignet sich für Bodypiercing. Für hochwertigen Piercingschmuck wird vor allem G23-Titan verwendet (Titan der Güteklasse 23, im Handel auch „Ti6Al4V ELI“). Daneben gibt es implantattaugliches Reintitan. G23-Titan ist als Werkstoff für Implantate genormt, wird zum Beispiel für künstliche Gelenke verwendet und gilt als gut verträglich für den Körper." },
        { typ: "foto", id: "titan-schmuck", text: "Schmuckbeispiele (Kugelreihenringe und gebogener Nasenstecker), keine typischen Ersteinsätze." },
        { typ: "tabelle", kopf: ["Eigenschaft", "Bedeutung"], zeilen: [
          ["Wiegt nur die Hälfte von Stahl", "Angenehm zu tragen, auch bei langen Stäben"],
          ["Anodisierend färbbar", "Farbiger Schmuck ohne Beschichtung, durch stabile Oxidschichten"],
          ["Nickelfrei", "Antiallergen, ideal als Ersteinsatz"],
          ["Leitet kaum Wärme oder Kälte", "Angenehm auf der Haut"],
          ["Starker Oxidmantel", "Korrosionsresistent und dauerhaft farbbeständig"]
        ] },
        { typ: "grafik", id: "anodisieren" },
        { typ: "foto", id: "frei-anodisiert", text: "Anodisierte Titanbleche und ein Anhänger: Die Farben entstehen allein durch die Oxidschicht." }
      ],
      fragen: [
        ["Wie viel wiegt G23-Titan im Vergleich zu Stahl?", ["Etwa die Hälfte", "Etwa ein Viertel", "Etwa gleich viel", "Etwa doppelt so viel"], "Eine der Eigenschaften.", "S. 52"],
        ["Wie lässt sich G23-Titan färben?", ["Durch Anodisieren", "Durch Galvanisieren mit Farbpigmenten", "Durch Pulverbeschichtung", "Durch Einbrennlack"], "Elektrochemisches Verfahren.", "S. 52"],
        ["Warum ist G23-Titan antiallergen?", ["Es ist nickelfrei", "Es ist mit PTFE beschichtet", "Es enthält Vanadium, das Allergien hemmt", "Es ist vergoldet"], "Deshalb ideal als Ersteinsatz.", "S. 52"],
        ["Warum ist G23-Titan dauerhaft farbbeständig?", ["Wegen seines starken Oxidmantels", "Weil die Farbe eingebrannt ist", "Weil es mit PVD beschichtet ist", "Weil es kaum Wärme leitet"], "Korrosionsresistent.", "S. 53"],
        ["Wofür ist G23-Titan ebenfalls zugelassen?", ["Für Implantate wie künstliche Gelenke", "Nur für Schmuck und Uhren", "Nur für chirurgische Instrumente", "Nur für Brillengestelle"], "Genormt als Implantatwerkstoff.", "S. 53"]
      ]
    },
    {
      titel: "Blackline und Zirkon Gold",
      seite: "S. 54",
      inhalt: [
        { typ: "text", text: "Blackline-Titan (schwarz) und Zirkon-Gold-Titan (goldfarben) sind G23-Titan mit einer dünnen Beschichtung. Beschichtungen können sich abreiben, deshalb sind beide kein Ersteinsatz." }
      ],
      fragen: [
        ["Sind Blackline- oder Zirkon-Gold-Titan als Ersteinsatz geeignet?", ["Nein, sie sind beschichtet, und Beschichtungen können sich abreiben", "Ja, weil sie aus G23-Titan bestehen", "Ja, aber nur beim Lobe", "Nur Zirkon-Gold, weil es kein Nickel enthält"], "Als Ersteinsatz nimmst du unbeschichtetes G23-Titan oder PTFE.", "S. 54"]
      ]
    },
    {
      titel: "Chirurgenstahl",
      seite: "S. 55",
      inhalt: [
        { typ: "text", text: "Als Schmuck verwenden Piercer vor allem Chirurgenstahl 316L, seltener Implantatstahl 316 LVM. Diese Stähle können die EU-Grenzwerte für Nickel einhalten und sind dann als Zweiteinsatz (nach vollständiger Abheilung) geeignet." },
        { typ: "achtung", text: "Chirurgenstahl 316L enthält 10 bis 14 Prozent Nickel und ist als Ersteinsatz ungeeignet. Als Zweiteinsatz ist er meistens bedenkenlos." }
      ],
      fragen: [
        ["Wie viel Nickel enthält Chirurgenstahl 316L?", ["10 bis 14 Prozent", "0 Prozent", "2 bis 4 Prozent", "18 bis 20 Prozent"], "Deshalb kein Ersteinsatz.", "S. 55"],
        ["Wofür ist Chirurgenstahl 316L geeignet?", ["Als Zweiteinsatz nach vollständiger Abheilung", "Als Ersteinsatz bei Nickelallergikern", "Als Ersteinsatz bei Knorpelpiercings", "Nur für Werkzeuge, nicht für Schmuck"], "Als Zweiteinsatz meist bedenkenlos.", "S. 55"]
      ]
    },
    {
      titel: "Die Regel für den Ersteinsatz",
      seite: "S. 56",
      inhalt: [
        { typ: "merke", text: "Als Piercer setzt man die Gesundheit des Kunden nicht aufs Spiel." },
        { typ: "text", text: "Einige Anbieter verkaufen Körperschmuck aus 303er rostfreiem Stahl, einem leicht zu verarbeitenden Stahl. 303er Stahl ruft bei nickelempfindlichen Menschen erhebliche Reaktionen hervor und ist unter allen Umständen zu meiden." },
        { typ: "achtung", text: "Da viele Menschen, oft ohne es zu wissen, eine Nickelallergie haben, nehmen wir als Ersteinsatz immer G23-Titan oder PTFE." },
        { typ: "text", text: "Niob oder hochreines Gold wären auch möglich, sind aber aus wirtschaftlichen Gründen nicht sinnvoll." },
        { typ: "ergaenzung", text: "Nach EU-Recht dürfen Metallteile, die in durchstochene Körperstellen eingesetzt werden, höchstens 0,2 µg Nickel pro cm² und Woche abgeben. Die Regel der Akademie geht darüber hinaus." }
      ],
      fragen: [
        ["Welche Materialien verwendest du als Ersteinsatz?", ["G23-Titan oder PTFE", "G23-Titan oder 316L", "PTFE oder Zirkon-Gold", "316 LVM oder Blackline-Titan"], "Viele Menschen haben unbemerkt eine Nickelallergie.", "S. 56"],
        ["Was gilt für 303er Stahl?", ["Er ruft bei Nickelsensitiven erhebliche Reaktionen hervor und ist zu meiden", "Er ist als Zweiteinsatz unbedenklich", "Er ist nickelfrei, aber schwer zu verarbeiten", "Er ist identisch mit 316L"], "Für Piercingschmuck ungeeignet.", "S. 56"],
        ["Welche Materialien wären möglich, sind aber wirtschaftlich nicht sinnvoll?", ["Niob oder hochreines Gold", "PTFE und G23-Titan", "316L und 303er Stahl", "Blackline- und Zirkon-Gold-Titan"], "Möglich, aber teuer: Niob und hochreines Gold. In der Praxis bleibt es bei G23-Titan und PTFE.", "S. 56"],
        ["Fall: Ein Kunde bringt eigenen Schmuck aus Chirurgenstahl für sein frisches Piercing mit. Was tust du?", ["Ich setze als Ersteinsatz G23-Titan oder PTFE ein", "Ich setze seinen Schmuck nach dem Autoklavieren ein", "Ich setze ihn ein, wenn er 4 mm Überlänge hat", "Ich setze ihn ein, wenn der Kunde unterschreibt"], "316L ist als Ersteinsatz ungeeignet.", "S. 55–56"]
      ]
    },
    {
      titel: "Nickelallergie erkennen",
      seite: "S. 57",
      inhalt: [
        { typ: "text", text: "Kommt die Haut einer allergischen Person mit Nickel in Berührung, rötet sie sich, schwillt an, wird rau und trocken und juckt. Manchmal schuppen oder nässen diese sogenannten Kontaktekzeme oder schwellen schmerzhaft an. Der Ausschlag kann auf kleine Flächen begrenzt bleiben oder sich über breite Hautareale bis über den ganzen Körper ausbreiten." },
        { typ: "text", text: "Ekzeme können an allen Körperstellen auftreten, die mit Nickel in Berührung gekommen sind, etwa an Händen, Gesicht, Armen, Beinen, in der Mundschleimhaut oder an den Genitalien." },
        { typ: "merke", text: "Die Symptome zeigen sich erst rund 48 bis 72 Stunden nach dem Kontakt. Mediziner sprechen von einer Spättyp-Allergie. Das macht sie schwer zu erkennen." }
      ],
      fragen: [
        ["Woran erkennt man eine Nickelallergie auf der Haut?", ["Rötung, Schwellung, raue, trockene und juckende Haut", "Blaue Verfärbung um den Stichkanal", "Wildes Fleisch am Stichkanal", "Sofortige Schwellung innerhalb von Minuten"], "Manchmal nässende Kontaktekzeme.", "S. 57"],
        ["Wann treten die Symptome einer Nickelallergie auf?", ["Etwa 48 bis 72 Stunden nach dem Kontakt", "Innerhalb von Minuten", "Nach 2 bis 6 Stunden", "Erst nach 2 bis 3 Wochen"], "Spättyp-Allergie.", "S. 57"],
        ["Wie nennt man eine Allergie, die erst Tage nach dem Kontakt auftritt?", ["Spättyp-Allergie", "Soforttyp-Allergie", "Kreuzallergie", "Pseudoallergie"], "Typisch für Nickel.", "S. 57"],
        ["Kann sich der Ausschlag über den ganzen Körper ausbreiten?", ["Ja, bei einigen Betroffenen", "Nein, er bleibt immer am Schmuck", "Nur bei Knorpelpiercings", "Nur bei Kindern"], "Bei starker Sensibilisierung kann die Allergie auch an anderen Körperstellen aufblühen.", "S. 57"],
        ["Fall: Drei Tage nach einem Schmuckwechsel auf Stahl juckt und nässt die Stelle. Woran denkst du?", ["An eine Nickelallergie (Spättyp)", "An wildes Fleisch", "An eine normale Entzündungsphase", "An eine Perichondritis"], "Symptome nach 48 bis 72 Stunden.", "S. 57"]
      ]
    },
    {
      titel: "PTFE",
      seite: "S. 58–60",
      inhalt: [
        { typ: "text", text: "PTFE ist ein Kunststoff, den viele unter dem Handelsnamen Teflon kennen." },
        { typ: "liste", titel: "Besonderheiten", punkte: ["chemisch sehr beständig", "sehr glatt, mit sehr geringer Reibung", "an PTFE haftet so gut wie nichts, das macht es zum idealen Ersteinsatz", "nach Erfahrung heilen Piercings mit PTFE als Ersteinsatz oft schneller als mit Titan; durch Studien belegt ist das nicht", "wegen der hohen Wärmebeständigkeit problemlos autoklavierbar"] },
        { typ: "merke", text: "Für Ersteinsätze nimmt die Akademie immer Titan oder PTFE. Beide sind erlaubt; steht im Datenblatt nichts anderes, kannst du wählen." },
        { typ: "achtung", text: "Ausnahme: An der Zunge nimmst du immer Titan, kein PTFE. PTFE ist zu weich und kann zerbissen werden (S. 90)." }
      ],
      fragen: [
        ["Warum ist PTFE ein idealer Ersteinsatz?", ["An PTFE haftet so gut wie nichts", "Es ist besonders starr und formstabil", "Es gibt Silberionen ab, die Keime töten", "Es ist schwerer als Titan und sitzt stabiler"], "Nach Erfahrung heilt der Stichkanal damit oft schneller.", "S. 60"],
        ["Lässt sich PTFE autoklavieren?", ["Ja, problemlos", "Nein, es schmilzt bei 134 °C", "Nur bei 121 °C", "Nur im Heißluftsterilisator"], "Hohe Wärmebeständigkeit.", "S. 60"],
        ["Bei welchem Piercing verwendest du kein PTFE?", ["Beim Zungenpiercing", "Beim Lobe", "Beim Helix", "Beim Bauchnabel"], "An der Zunge immer Titan: PTFE ist zu weich und kann zerbissen werden (Datenblatt Zunge).", "S. 90"]
      ]
    },
    {
      titel: "Woran du guten Ersteinsatz-Schmuck erkennst",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "„Titan“ oder „Chirurgenstahl“ auf dem Etikett sagt wenig. Entscheidend ist, ob das Material einer Norm für Implantate entspricht und ob der Hersteller das mit einem Zertifikat belegt." },
        { typ: "tabelle", kopf: ["Material", "Einordnung in diesem Kurs"], zeilen: [
          ["Titan G23 in Implantatqualität", "Standard für den Ersteinsatz"],
          ["Reintitan (unlegiert) in Implantatqualität", "implantattauglich und nickelfrei; in der Akademie kein Ersteinsatz"],
          ["Implantatstahl 316 LVM", "enthält Nickel; in der Akademie kein Ersteinsatz"],
          ["Gold: massiv, mindestens 14 Karat, nickel- und cadmiumfrei", "von Fachverbänden zugelassen; in der Akademie kein Ersteinsatz"],
          ["PTFE in medizinischer Qualität", "Ersteinsatz, nicht bei der Zunge"]
        ] },
        { typ: "grafik", id: "gewinde" },
        { typ: "liste", titel: "Prüfe beim Einkauf", punkte: [
          "Materialzertifikat (Werkstoffnachweis) des Herstellers zur jeweiligen Charge.",
          "Innengewinde oder gewindelos (Push-Pin): Der Stab ist glatt und reibt nicht durch den frischen Stichkanal.",
          "Spiegelglatt polierte Oberfläche ohne Kratzer, Grate oder Gussnähte; Kanten gerundet.",
          "Autoklavierbar; steril verpackt oder vor dem Einsatz sterilisiert.",
          "Nickelabgabe nach EU-Recht: höchstens 0,2 µg pro cm² und Woche für Schmuck in frischen Piercings (Modul 11).",
          "Glitzerstein am Ersteinsatz nur, wenn er fest gefasst ist (mit Krappen oder in einer Zarge, also einer Fassung rundum), das ganze Teil steril ist, aus Implantat-Titan bzw. PTFE besteht und der Stein außen sitzt, nicht im Stichkanal. Glitzerkugeln mit Kunstharz und geklebte Steine sind als Ersteinsatz nicht erlaubt; fällt ein Stein heraus, ersetzt du das ganze Schmuckstück."
        ] },
        { typ: "ergaenzung", text: "Fachverbände von Piercern lassen auch Implantatstahl und Gold als Ersteinsatz zu. Die Akademie bleibt bei ihrer strengeren Regel: G23-Titan oder PTFE." }
      ],
      fragen: [
        ["Warum ist ein Innengewinde beim Ersteinsatz besser?", ["Der Stab ist glatt und reibt nicht durch den Stichkanal", "Die Kugel lässt sich leichter verlieren", "Es ist günstiger herzustellen", "Es erlaubt dickere Kugeln"], "Ein Außengewinde schrammt beim Einsetzen.", "Ergänzung"],
        ["Was verlangst du beim Einkauf vom Hersteller?", ["Ein Materialzertifikat", "Eine CE-Kennzeichnung für Modeschmuck", "Ein Foto des Schmucks am Modell", "Eine Rücknahmegarantie"], "Nur so ist das Material belegt.", "Ergänzung"],
        ["Wie muss die Oberfläche eines Ersteinsatzes sein?", ["Spiegelglatt poliert, ohne Kratzer und Grate", "Matt gebürstet, damit er nicht rutscht", "Leicht angeraut für besseren Halt im Gewebe", "Mit Gussnaht, das ist bei Titan normal"], "Raue Stellen reizen den Stichkanal.", "Ergänzung"]
      ]
    },
    {
      titel: "Schmuckformen: Stäbe und Stecker",
      seite: "S. 61–62",
      inhalt: [
        { typ: "text", text: "Für verschiedene Bereiche des Körpers werden verschiedene Schmuckarten verwendet, beim Ersteinsatz wie beim Zweiteinsatz." },
        { typ: "tabelle", kopf: ["Schmuck", "Beschreibung", "Typischer Einsatz"], zeilen: [
          ["Curved Barbell (Banane)", "Leicht gebogener Stab mit Kugeln", "Bauchnabel, Augenbraue, Rook"],
          ["Barbell", "Metallstift mit Gewinde und verschraubbaren Kugeln (engl. Hantel)", "Zunge, Industrial, Brustwarze"],
          ["Labret Stud (Stecker)", "Stift mit Platte auf einer Seite und Gewinde für eine Kugel oder einen Schmuckaufsatz", "Labret, Tragus, Conch, Lobe, Nostril"]
        ] },
        { typ: "grafik", id: "staebe" }
      ],
      fragen: [
        ["Wie heißt der leicht gebogene Stab mit Kugeln?", ["Curved Barbell (Banane)", "Circular Barbell", "Labret Stud", "Threaded Ring"], "Meist für Bauchnabel, Augenbraue, Rook.", "S. 61"],
        ["Was ist ein Barbell?", ["Ein gerader Stab mit Gewinde und verschraubbaren Kugeln", "Ein gebogener Stab mit zwei Kugeln", "Ein Stecker mit flacher Platte auf einer Seite", "Ein offener Ring mit Gewinde an beiden Enden"], "Engl. Hantel.", "S. 61"],
        ["Was hat ein Labret Stud an einem Ende?", ["Eine Platte", "Eine Kugel mit Einbuchtungen", "Ein Scharnier", "Ein Segment"], "Am anderen Ende ein Gewinde.", "S. 62"],
        ["Bei welchen Piercings wird ein Labret-Stecker auch getragen?", ["Zum Beispiel Tragus und Conch", "Vor allem beim Industrial", "Vor allem beim Bauchnabel", "Vor allem beim Septum"], "Nicht nur beim Labret.", "S. 62"]
      ]
    },
    {
      titel: "Schmuckformen: Ringe",
      seite: "S. 62–63",
      inhalt: [
        { typ: "tabelle", kopf: ["Schmuck", "Wie er schließt"], zeilen: [
          ["Segmentring", "Zwei Teile: Ein Segment mit Stiften wird mit einer Zange in die Vertiefungen des Rings eingesetzt; so entsteht ein durchlaufender Ring."],
          ["Clicker-Ring", "Zwei Teile, mit Scharnier fest verbunden; öffnet und schließt ohne Werkzeug mit einem „Klick“."],
          ["Ball Closure Ring (BCR)", "Auch Klemmkugelring oder Captive Ring. Die Kugel hat zwei kleine Einbuchtungen und rastet in die Ringöffnung ein. Zum Einsetzen wird der Ring vorsichtig mit einer Ringöffnungszange leicht geöffnet. Danach sitzt die Kugel auf Spannung; eine Ringschließzange brauchst du dafür nicht. Die brauchst du nur, um einen zu weit geöffneten, verbogenen Ring zurückzubiegen."],
          ["Threaded Ring (Hufeisen)", "Offener Ring mit Gewinde an beiden Enden für Kugeln, Spitzen und andere Verschlüsse."]
        ] },
        { typ: "grafik", id: "ringe" },
        { typ: "text", text: "Weitere Formen sind zum Beispiel Bars, Dermal Anchor und Nose Studs." }
      ],
      fragen: [
        ["Wie wird ein Segmentring geschlossen?", ["Das Segment wird mit einer Zange in die Vertiefungen eingesetzt", "Mit einem Scharnier und Klick", "Eine Kugel rastet in die Öffnung ein", "Mit Gewindekugeln an beiden Enden"], "Er besteht aus zwei Teilen.", "S. 62"],
        ["Wie öffnet und schließt ein Clicker-Ring?", ["Mit Scharnier und „Klick“, ohne Werkzeug", "Mit der Ringöffnungszange", "Durch Herausdrehen einer Kugel", "Durch Einsetzen eines Segments"], "Zwei fest verbundene Teile.", "S. 62"],
        ["Wie nennt man den Ring, dessen Kugel in die Ringöffnung einrastet?", ["Ball Closure Ring (BCR)", "Clicker", "Segmentring", "Threaded Ring"], "Auch Klemmkugelring.", "S. 63"],
        ["Womit wird ein BCR zum Einsetzen der Kugel geöffnet?", ["Mit einer Ringöffnungszange", "Mit dem Kugelgreifer", "Mit der Klemmzange", "Mit dem Seitenschneider"], "Vorsichtig und nur leicht öffnen.", "S. 63"],
        ["Wie nennt man den Threaded Ring auch?", ["Hufeisen", "Banane", "Clicker", "Captive Ring"], "Offener Ring mit Gewinde an beiden Enden.", "S. 63"]
      ]
    },
    {
      titel: "Überlänge beim Ersteinsatz",
      seite: "S. 74",
      inhalt: [
        { typ: "achtung", text: "Der Ersteinsatz muss stets eine Überlänge von etwa 4 mm haben. Der frische Stichkanal kann anschwellen und darf während der Heilungsphase niemals durch Kugeln oder Plättchen verschlossen bzw. eingeengt werden. Das gilt für Stäbe; bei Ringen (zum Beispiel Helix, Septum, Prinz Albert) kommt es auf einen ausreichend großen Innendurchmesser an." },
        { typ: "grafik", id: "ueberlaenge" },
        { typ: "grafik", id: "lobe3d" },
        { typ: "praxis", text: "Miss die Stelle mit dem Messschieber (einem Messwerkzeug, das Schmuck und Abstände millimetergenau misst; mehr dazu in Modul 7) und plane die Überlänge ein, bevor du den Ersteinsatz aus der Sterilverpackung nimmst. Die Schmuckart besprichst du im Ablauf (Modul 9) schon im Gespräch mit dem Kunden; in Schritt 7 prüfst du, ob sie zur Stelle passt; die genaue Länge legst du nach dem Messen (zwischen 9 und 9a) fest, erst dann öffnest du die Verpackung. Am Kunden ist der Messschieber immer steril: Einweg aus Kunststoff, steril verpackt, oder Edelstahl, autoklaviert (Modul 9). Nach der Abheilung kann ein kürzerer Zweiteinsatz folgen." },
        { typ: "merke", text: "Faustregel für Ringe: Innendurchmesser = doppelter Abstand vom Stichkanal zur Kante + etwa 2 mm, aufgerundet auf die nächste lieferbare Größe. Startwerte der Akademie: Septum Hufeisen 1,2 mm mit 8 mm (große Nase: 9 mm), Smiley Hufeisen 1,2 mm mit 6 mm (hohes Bändchen: 8 mm), Helix Klemmkugelring 1,2 mm mit 10 mm. Rook und Daith bekommen zuerst eine Banane, einen Ring (etwa 8–10 mm) erst nach der Heilung. Die Faustregel liegt bewusst über den Werten für abgeheilte Piercings." }
      ],
      fragen: [
        ["Wie viel Überlänge braucht ein Ersteinsatz?", ["Etwa 4 mm", "Etwa 1 mm", "Etwa 8 mm", "Etwa 1 cm"], "Der frische Stichkanal kann anschwellen.", "S. 74"],
        ["Warum darf der Ersteinsatz nicht zu kurz sein?", ["Weil Kugeln oder Plättchen sonst bei Schwellung einengen", "Weil er sonst leichter herausfällt", "Weil kurze Stäbe mehr Nickel abgeben", "Weil er sich sonst schlechter reinigen lässt"], "Bei einer Schwellung darf nichts den Stichkanal einengen.", "S. 74"],
        ["Womit misst du die Stelle für den Schmuck?", ["Mit dem Messschieber", "Mit einem unsterilen Maßband auf der Haut", "Mit dem Nadelauffangrohr", "Mit der Kanülenspitze"], "Siehe Werkzeuge in Modul 7. Am Kunden ist der Messschieber immer steril; ohne sterilen Messschieber misst du nach Augenmaß (Modul 9).", "S. 68"]
      ]
    }
  ],
  uebung: [
    "Sortiere deinen Übungsschmuck nach Barbell, Banane, Labret, BCR und Hufeisen.",
    "Erkläre einem Kunden in zwei Sätzen, warum du als Ersteinsatz kein 316L verwendest.",
    "Miss mit dem Messschieber die Länge eines Ersteinsatzes und plane die Überlänge."
  ]
});
