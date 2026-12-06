/* Modul 07 – Werkzeuge und Instrumente. Quelle: Kursbuch Kap. 9 (S. 64–73), steril/sauber S. 35.
   Kanülenmaße nach Herstellerangabe B. Braun (1,3 / 1,7 / 2,2 mm); das Buch nennt 1,2 / 1,6 / 2,1 mm (siehe KURS-RECHERCHE.md).
   Standard der Akademie (bestätigt 24.10.2026): 18G-Kanüle für 1,2-mm-Schmuck, 16G-Kanüle für 1,6-mm-Schmuck. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 7,
  titel: "Werkzeuge und Instrumente",
  quelle: "Kursbuch Kap. 9, S. 64–73",
  ziel: "Du kennst die Werkzeuge des Piercers, weißt, wofür du sie einsetzt, und unterscheidest, was steril sein muss und was nur sauber.",
  lektionen: [
    {
      titel: "Kanülen",
      seite: "S. 64",
      inhalt: [
        { typ: "text", text: "Gestochen wird mit Venenverweilkanülen (Braunülen), hauptsächlich in drei Nadelstärken. Die Farbe des Ansatzes zeigt die Stärke. Je größer die Gauge-Zahl (G), desto dünner die Kanüle." },
        { typ: "grafik", id: "kanuele" },
        { typ: "tabelle", kopf: ["Stärke", "Außendurchmesser", "Farbe"], zeilen: [["18G", "1,3 mm", "Grün"], ["16G", "1,7 mm", "Grau"], ["14G", "2,2 mm", "Orange"]] },
        { typ: "foto", id: "kanuelen", text: "Venenverweilkanülen in den Kennfarben." },
        { typ: "merke", text: "Nicht verwechseln: 1,2 und 1,6 mm sind Schmuckstärken. Die Akademie sticht sie mit 18G bzw. 16G (nächste Lektion)." }
      ],
      fragen: [
        ["In wie vielen Stärken arbeitet man beim Piercen hauptsächlich?", ["In drei", "In zwei", "In fünf", "In einer"], "18G, 16G und 14G.", "S. 64"],
        ["Was bedeutet eine größere Gauge-Zahl?", ["Eine dünnere Kanüle", "Eine dickere Kanüle", "Eine längere Kanüle", "Eine kürzere Kanüle"], "18G 1,3 mm, 14G 2,2 mm.", "S. 64"],
        ["Woran erkennst du die Stärke schnell?", ["An der Farbe des Ansatzes", "An der Länge der Nadel", "An der Farbe der Verpackung", "Am Schliff der Nadelspitze"], "Grün, grau, orange.", "S. 64"],
        ["Welcher Teil der Venenverweilkanüle bleibt nach dem Stich im Stichkanal?", ["Der Kunststoffüberzug", "Die Stahlnadel", "Der Griff mit dem Ansatz", "Nadel und Überzug zusammen"], "Er führt den Schmuck.", "S. 112"]
      ]
    },
    {
      titel: "Kanülenstärke und Schmuckstärke",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Kanülen und Schmuck werden beide in Gauge angegeben, aber dieselbe Zahl bedeutet nicht dieselben Millimeter. Wer das verwechselt, bestellt falschen Schmuck." },
        { typ: "tabelle", kopf: ["Gauge", "Kanüle (Außendurchmesser)", "Schmuck (Stabstärke)"], zeilen: [
          ["20G", "–", "0,8 mm"], ["18G", "1,3 mm", "1,0 mm"], ["16G", "1,7 mm", "1,2 mm"], ["14G", "2,2 mm", "1,6 mm"], ["12G", "–", "2,0 mm"]
        ] },
        { typ: "tabelle", kopf: ["Schmuckstärke", "Kanüle der Akademie", "Außendurchmesser der Kanüle"], zeilen: [
          ["1,2 mm (im Handel 16G)", "18G (grün)", "1,3 mm"],
          ["1,6 mm (im Handel 14G)", "16G (grau)", "1,7 mm"],
          ["Prinz Albert (BCR)", "14G (orange)", "2,2 mm"],
          ["Lobe, nur wenn ein Tunnel gewünscht ist", "14G (orange)", "2,2 mm"]
        ] },
        { typ: "grafik", id: "gauge" },
        { typ: "merke", text: "Standard der Akademie: 18G-Kanüle für 1,2-mm-Schmuck, 16G-Kanüle für 1,6-mm-Schmuck. Die 14G-Kanüle nimmt die Akademie nur für das Prinz Albert (Datenblatt S. 98) und beim Lobe, wenn ein Tunnel gewünscht ist; sonst wird das Lobe mit 18G gestochen. Die Kanüle ist also eine Gauge-Stufe dünner benannt als der Schmuck, aber im Durchmesser etwas dicker. 14G (Prinz Albert, Tunnel) brauchst du am Anfang nicht: Beides gehört zu Gruppe C (Modul 8)." },
        { typ: "liste", punkte: [
          "Je größer die Gauge-Zahl, desto dünner: Das gilt für Kanülen und Schmuck gleichermaßen.",
          "Der Schmuck wird in den Kunststoffüberzug der Kanüle gesteckt. Die Kanüle ist deshalb etwas dicker als der Schmuck, der durch sie hindurchgeht.",
          "Verwechslungsgefahr beim Bestellen: Schmuck mit 1,2 mm heißt im Handel 16G, gestochen wird er aber mit der 18G-Kanüle."
        ] },
        { typ: "praxis", text: "Probiere jede Kombination aus Kanüle und Ersteinsatz vorher am Übungsmodell aus, nicht erst am Kunden." }
      ],
      fragen: [
        ["Welche Stabstärke hat Schmuck in 16G?", ["1,2 mm", "1,7 mm", "1,6 mm", "1,0 mm"], "Eine 16G-Kanüle hat dagegen 1,7 mm.", "Ergänzung"],
        ["Welche Stabstärke hat Schmuck in 14G?", ["1,6 mm", "2,2 mm", "1,2 mm", "2,0 mm"], "Eine 14G-Kanüle hat 2,2 mm.", "Ergänzung"],
        ["Welche Kanüle nimmt die Akademie für Schmuck mit 1,2 mm?", ["18G", "16G", "14G", "20G"], "18G-Kanüle mit 1,3 mm Außendurchmesser.", "Akademie"],
        ["Welche Kanüle nimmt die Akademie für Schmuck mit 1,6 mm?", ["16G", "18G", "14G", "12G"], "16G-Kanüle mit 1,7 mm Außendurchmesser.", "Akademie"],
        ["Fall: Du bestellst Ersteinsätze in 16G. Mit welcher Kanüle stichst du sie?", ["Mit der 18G-Kanüle, denn 16G-Schmuck hat 1,2 mm", "Mit der 16G-Kanüle, gleiche Zahl", "Mit der 14G-Kanüle, eine Stufe dicker", "Mit der 20G-Kanüle"], "Schmuck-Gauge und Kanülen-Gauge sind nicht dieselben Millimeter.", "Akademie"],
        ["Mit welcher Kanüle sticht die Akademie ein normales Lobe?", ["18G", "16G", "14G", "Punch"], "14G nur, wenn ein Tunnel gewünscht ist.", "S. 74"],
        ["Wann nimmst du beim Lobe die 14G-Kanüle?", ["Nur wenn ein Tunnel gewünscht ist", "Bei jedem Lobe", "Bei Kunden mit dickem Ohrläppchen", "Bei einem Upper Lobe"], "Sonst sticht die Akademie das Lobe mit 18G.", "S. 74"],
        ["Mit welcher Kanüle sticht die Akademie das Prinz Albert?", ["14G", "16G", "18G", "12G"], "Laut Datenblatt; der Ersteinsatz ist ein BCR.", "S. 98"],
        ["Bedeutet 16G bei Kanüle und Schmuck dieselben Millimeter?", ["Nein, die 16G-Kanüle ist mit 1,7 mm dicker als 16G-Schmuck mit 1,2 mm", "Ja, beide haben 1,6 mm", "Nein, die 16G-Kanüle ist dünner als 16G-Schmuck", "Ja, Gauge ist eine einheitliche Norm"], "Kanülen und Schmuck werden unterschiedlich gemessen.", "Ergänzung"],
        ["Warum ist die Kanüle dicker als der Schmuck?", ["Weil der Schmuck in den Kunststoffüberzug gesteckt wird", "Damit der Stichkanal größer ist als der Schmuck und schneller heilt", "Damit weniger Blut austritt", "Weil dickere Kanülen weniger schmerzen"], "Siehe Modul 9, Der Stich.", "Ergänzung"],
        ["Was gilt für Schmuck: Je größer die Gauge-Zahl …", ["… desto dünner der Stab", "… desto dicker der Stab", "… desto länger der Stab", "… desto größer die Kugel"], "Wie bei Kanülen.", "Ergänzung"],
        ["Wo probierst du eine neue Kombination aus Kanüle und Schmuck aus?", ["Vorher am Übungsmodell", "Direkt am ersten Kunden", "Am eigenen Ohr", "Gar nicht, Händlertabellen genügen"], "Nicht erst am Kunden.", "Ergänzung"]
      ]
    },
    {
      titel: "Biopsiestanzen",
      seite: "S. 65",
      inhalt: [
        { typ: "text", text: "Biopsiestanzen (Biopsy Punch) für die Haut sind für die einmalige Stanzung konzipiert und in verschiedenen Größen bzw. Durchmessern erhältlich. Die Stanzung selbst traumatisiert das Hautgewebe nur geringfügig. Anders als die Kanüle entfernt die Stanze aber ein Stück Gewebe, beim Conch ein Stück Knorpel: Es blutet stärker, und die Heilung dauert länger." },
        { typ: "text", text: "Eingesetzt werden sie hauptsächlich für Dermal Anchor und Tunnel, manchmal auch bei Tragus, Conch und Surface; als Anfänger stichst du dort mit der Kanüle. Jede Punch-Technik gehört zu Gruppe C (Modul 8)." },
        { typ: "foto", id: "biopsiestanze", text: "Biopsiestanze (Biopsy Punch)." }
      ],
      fragen: [
        ["Wofür sind Biopsiestanzen konzipiert?", ["Für die einmalige Stanzung der Haut", "Für mehrfache Verwendung nach Autoklavieren", "Zum Dehnen abgeheilter Stichkanäle", "Zum Kürzen des Kunststoffüberzugs"], "In verschiedenen Durchmessern erhältlich.", "S. 65"],
        ["Wofür werden Biopsiestanzen vor allem eingesetzt?", ["Dermal Anchor und Tunnel", "Zunge, Lippe und Augenbraue", "Zunge und Lippenbändchen", "Bauchnabel und Brustwarze"], "Sie stanzen die Haut einmalig.", "S. 65"],
        ["Warum stichst du als Anfänger nicht mit dem Punch?", ["Die Stanze entfernt Gewebe: Es blutet stärker und heilt länger", "Weil eine Stanze nur einmal verwendet werden darf", "Weil die Stanze den Schmuck verbiegt", "Weil ein Punch nur am Ohrläppchen erlaubt ist"], "Jede Punch-Technik gehört zu Gruppe C (Modul 8); als Anfänger stichst du mit der Kanüle.", "Akademie"]
      ]
    },
    {
      titel: "Zangen, Klemmen und Nadelauffangrohr",
      seite: "S. 65, 68",
      inhalt: [
        { typ: "video", id: "instrumente", text: "Piercingzange, Braunüle, Nadelauffangrohr und Kugelgreifer auf steriler Abdeckung.", schleife: true },
        { typ: "text", text: "Piercing-Zangen bzw. Klemmen halten die zu piercende Stelle, damit die Haut beim Stechen in Position bleibt. Für verschiedene Piercings gibt es verschiedene Zangen, zum Beispiel Snaptile, Gazeklemme, Septumzange, Traguszange oder Zungenklemme. Welche passt, steht im jeweiligen Datenblatt (Modul 8). Die Klemme nimmst du erst ab, wenn die Stahlnadel herausgezogen und im Nadelabwurfbehälter ist (Modul 9, Schritte 13 und 13a)." },
        { typ: "merke", text: "Einmal- oder Dauerwerkzeug: Das Snaptile ist ein steriles Einmalwerkzeug und wird nach dem Kunden entsorgt. Die Septumzange auch: Sie ist eine sterile Kunststoff-Klemme wie das Snaptile, nur in dreieckiger Form. Die Gazeklemme ist ebenfalls steril, am einfachsten als Einweg-Gazeklemme. Eine Mehrweg-Gazeklemme hat Blutkontakt und muss nach jedem Kunden sterilisiert werden (Autoklav oder Sterilisations-Dienstleister). Standard der Akademie ist das Snaptile; die Gazeklemme nimmst du dort, wo das Snaptile zu klein ist, zum Beispiel bei Zunge, Bauchnabel und Brustwarze. Was gilt, steht im Datenblatt." },
        { typ: "text", text: "Einige Piercings lassen sich nicht mit einer Zange stechen. Bei Piercings in der inneren Ohrmuschel, zum Beispiel Rook und Daith, nutzt man das Nadelauffangrohr (Receiving Tube). Es verhindert, dass die Kanüle das umliegende Gewebe verletzt." },
        { typ: "galerie", titel: "Zangen und Nadelauffangrohr", bilder: [["piercingzange", "Piercing-Zangen und Klemmen"], ["snaptile", "Snaptile (steril, Einweg)"], ["gazeklemme", "Gazeklemme"], ["septumzange", "Septumzange (steril, Einweg; wie das Snaptile, dreieckige Form)"], ["nadelauffangrohr", "Nadelauffangrohr"]] },
        { typ: "praxis", text: "Bei manchen Piercings nennt das Datenblatt als Standard „freihand“, zum Beispiel beim Industrial (Gruppe B). Das setzt eine sichere Hand voraus, deshalb übst du das Freihandstechen am Übungsmodell (Silikonohr), bevor du es am Kunden machst." }
      ],
      fragen: [
        ["Wozu dient eine Piercing-Zange bzw. Klemme?", ["Sie hält die Stelle, damit die Haut beim Stechen in Position bleibt", "Sie hält den Schmuck beim Aufdrehen der Kugel", "Sie fängt die Kanüle bei Rook und Daith auf", "Sie spreizt Klemmkugelringe"], "Es gibt viele Zangen für verschiedene Piercings.", "S. 65"],
        ["Wofür nutzt du ein Nadelauffangrohr?", ["Für Stellen wie Rook und Daith, an denen keine Zange passt", "Zum Kürzen des Kunststoffüberzugs nach dem Stich", "Zum vorsichtigen Dehnen des Stichkanals", "Zum Aufbewahren benutzter Nadeln"], "Es schützt das umliegende Gewebe.", "S. 68"],
        ["Wo steht, welche Klemme zu einem Piercing passt?", ["Im Datenblatt des Piercings", "Auf der Verpackung der Kanüle", "Im Rahmenhygieneplan", "In der Einverständniserklärung"], "Siehe Modul 8.", "S. 74–110"]
      ]
    },
    {
      titel: "Hilfswerkzeuge",
      seite: "S. 66–69, 73",
      inhalt: [
        { typ: "tabelle", kopf: ["Werkzeug", "Wofür"], zeilen: [
          ["Einführhilfe", "Spitzer, langsam breiter werdender Stab; abgeheilte Stichkanäle vorsichtig dehnen oder verklebte Kanäle freischieben"],
          ["Klemmzange (optional)", "Hält zum Beispiel beim Tragus das Röhrchen, um es ein Stück herauszuziehen. Zum Aufdrehen der Kugel brauchst du sie nicht"],
          ["Schere", "Schneidet nach dem Stich den Ansatz der Kanüle ab (er hat Gewicht), sodass nur das transparente Röhrchen im Stichkanal bleibt; bei Bedarf kürzt sie das Röhrchen leicht, damit der Schmuck hineingeht"],
          ["Kugelgreifer", "Hält Piercingkugeln und erleichtert das Aufschrauben"],
          ["Messschieber", "Misst Schmuck und justiert die Position des Piercings"],
          ["Ringöffnungs- und Ringschließzange", "Ringöffnungszange: öffnet den Klemmkugelring (BCR) leicht, damit die Kugel hinein- oder herauskommt. Ringschließzange: biegt einen Ring zurück, der zu weit geöffnet und dabei verbogen wurde"],
          ["Pinzette", "Setzt kleine Teile ein, zum Beispiel die Kugel in die Öffnung eines Klemmkugelrings (BCR)"],
          ["Taschenlampe (grünes Licht)", "Durchleuchtet zum Beispiel das Ohr, um Blutgefäße zu erkennen"],
          ["Mini-Seitenschneider", "Trennt Schmuck auf, wenn sich eine Kugel nicht mehr lösen lässt"]
        ] },
        { typ: "achtung", text: "Mit der Einführhilfe immer sehr vorsichtig vorgehen, um eine Verletzung zu vermeiden." },
        { typ: "galerie", titel: "Die Hilfswerkzeuge", bilder: [["einfuehrhilfe", "Einführhilfe"], ["klemmzange", "Klemmzange (optional)"], ["schere", "Schere"], ["kugelgreifer", "Kugelgreifer"], ["pinzette", "Pinzette für Klemmkugelringe"], ["messschieber", "Messschieber"], ["ringoeffnungszange", "Ringöffnungszange"], ["ringschliesszange", "Ringschließzange"], ["taschenlampe", "Taschenlampe (mit Grünlicht-Modus bzw. -Aufsatz)"], ["seitenschneider", "Mini-Seitenschneider"]] }
      ],
      fragen: [
        ["Wofür ist die Schere beim Piercen da?", ["Zum Abschneiden des Kanülenansatzes nach dem Stich", "Zum Kürzen des Ersteinsatzes", "Zum Abschneiden von Haaren an der Stichstelle", "Zum Öffnen der Sterilverpackung"], "Nur das transparente Röhrchen bleibt im Stichkanal; in das Röhrchen wird der Schmuck gesteckt.", "S. 67"],
        ["Worauf achtest du bei der Einführhilfe?", ["Sehr vorsichtig vorgehen, um Verletzungen zu vermeiden", "Sie nur bei frischen Stichkanälen verwenden", "Sie mit Druck drehen, bis sie durchgeht", "Sie ohne Gleitmittel verwenden"], "Abgeheilte Kanäle vorsichtig dehnen.", "S. 66"],
        ["Womit trennst du Schmuck auf, dessen Kugel sich nicht löst?", ["Mit dem Mini-Seitenschneider", "Mit der Ringöffnungszange", "Mit dem Kugelgreifer", "Mit der Schere"], "Der Schmuck wird dabei zerstört.", "S. 73"],
        ["Wann brauchst du die Ringschließzange?", ["Wenn ein Klemmkugelring zu weit geöffnet und dabei verbogen wurde: Sie biegt ihn zurück", "Bei jedem Klemmkugelring, um die Kugel einzusetzen", "Zum Öffnen eines Clicker-Rings", "Zum Aufschrauben der Kugel auf ein Labret"], "Zum Einsetzen der Kugel öffnest du den Ring mit der Ringöffnungszange nur leicht; die Kugel hält dann durch die Spannung des Rings.", "S. 66–73"],
      ]
    },
    {
      titel: "Einmalmaterial",
      seite: "S. 69–72",
      inhalt: [
        { typ: "liste", titel: "Bei jedem Kunden neu", punkte: [
          "Steril verpackter Einmal-Hautmarker (Chirurgenstift; es gibt auch unsterile – nimm die sterilen): Ein- und Ausstichpunkt vor dem Stechen markieren",
          "Alkoholtupfer: die zu piercende Stelle desinfizieren",
          "Einmalrasierer: Haare an der Stelle möglichst entfernen, denn Haare enthalten stets Keime und können die Heilung beeinträchtigen",
          "Einmalhandschuhe: die Arbeit am Kunden stets mit desinfizierten Händen und frischen, sterilen Einmalhandschuhen durchführen",
          "Mund-Nasen-Schutz: zur eigenen Sicherheit und zur Sicherheit des Kunden",
          "Einmalunterlagen: Einweg-Matten als Unterlage am Arbeitsplatz"
        ] },
        { typ: "text", text: "Im Einmal-Instrumententray legst du dir die sterilen Werkzeuge und Instrumente parat." },
        { typ: "galerie", titel: "Einmalmaterial und Arbeitsplatz", bilder: [["hautmarker", "Steriler Einmal-Hautmarker"], ["alkoholtupfer", "Alkoholtupfer"], ["einmalrasierer", "Einmalrasierer"], ["handschuhe", "Einmalhandschuhe"], ["mundschutz", "Mund-Nasen-Schutz"], ["einmalunterlage", "Einmalunterlage"], ["instrumentenschale", "Einmal-Instrumententray"]] },
        { typ: "text", text: "Es gibt unzählige Werkzeuge, Hilfsmittel und Ausführungen; hier siehst du die wichtigsten." }
      ],
      fragen: [
        ["Warum werden Haare an der Stichstelle entfernt?", ["Haare enthalten Keime und können die Heilung stören", "Damit der Hautmarker besser hält", "Damit der Kunde weniger Schmerz spürt", "Weil die Klemme sonst abrutscht"], "Dafür gibt es Einmalrasierer.", "S. 70"],
        ["Womit markierst du Ein- und Ausstichpunkt?", ["Mit einem sterilen Einmal-Hautmarker", "Mit einem desinfizierten Kugelschreiber", "Mit einem Kajalstift", "Mit Jodlösung"], "Steril verpackter Chirurgenstift.", "S. 69"],
        ["Womit desinfizierst du die zu piercende Stelle?", ["Mit einem Alkoholtupfer", "Mit Kochsalzlösung", "Mit Octenisept bei jedem Piercing", "Mit Flächendesinfektionsmittel"], "Siehe Einmalmaterial.", "S. 70"],
        ["Wie arbeitest du am Kunden?", ["Stets mit desinfizierten Händen und frischen, sterilen Einmalhandschuhen", "Mit Einmalhandschuhen, die Hände müssen nicht desinfiziert sein", "Mit desinfizierten Händen ohne Handschuhe", "Mit wiederverwendbaren, desinfizierten Handschuhen"], "Handschuhe ersetzen die Händedesinfektion nicht: erst desinfizieren, dann Handschuhe anziehen.", "S. 71"]
      ]
    },
    {
      titel: "Steril oder nur sauber?",
      seite: "S. 35",
      inhalt: [
        { typ: "merke", text: "Steril sein muss alles, was die Haut verletzt, mit Blut in Kontakt kommt oder in den Stichkanal geht: Kanülen, Ersteinsätze, Klemmen (Snaptile, Gazeklemme, Septumzange), Nadelauffangrohr, Einführhilfe und Schere. Das nimmst du als sterile Einwegware (zum Beispiel bei Youlindo erhältlich). Mehrweg-Instrumente ohne Blutkontakt, die nur intakte Haut, die Kugel oder das Röhrchen berühren (Kugelgreifer, Messschieber, Klemmzange (optional), Ringöffnungs- und Ringschließzange, Pinzette), reinigst und desinfizierst du nach jedem Kunden. Damit brauchst du für den Anfang keinen Autoklav. Dein Gesundheitsamt kann strengere Vorgaben machen; frag dort vor der Eröffnung nach. Grundlage ist die Checkliste Piercen des Gesundheitsreferats München." },
        { typ: "text", text: "Auch Gegenstände ohne Hautkontakt, etwa die Taschenlampe, werden gereinigt und desinfiziert. Benutzte Kanülennadeln kommen sofort in den Nadelabwurfbehälter. Nur falls du Mehrweg-Instrumente mit Blutkontakt nutzt (statt Einwegware), müssen sie nach jedem Kunden im Autoklav sterilisiert werden, selbst (mit Sachkunde) oder über einen Sterilisations-Dienstleister (Modul 5)." },
        { typ: "text", text: "Warum die Schere steril sein muss: Sie schneidet den Kanülenansatz direkt am Überzug ab, der im frischen Stichkanal steckt. Kugelgreifer, Messschieber und Klemmzange berühren dagegen nur die Kugel, das Röhrchen oder intakte Haut, kein Blut." }
      ],
      fragen: [
        ["Was muss steril sein?", ["Alles, was Blut berührt oder in den Stichkanal geht", "Nur die Kanülen, alles andere wird desinfiziert", "Alles, auch Kugelgreifer und Messschieber", "Nur die Ersteinsätze und ihre Kugeln"], "Also auch Klemmen, Nadelauffangrohr, Einführhilfe und Schere. Instrumente ohne Blutkontakt werden gereinigt und desinfiziert.", "Ergänzung"],
        ["Wie wird ein wiederverwendbarer Kugelgreifer aufbereitet?", ["Nach jedem Kunden gereinigt und desinfiziert", "Nach jedem Kunden im Autoklav sterilisiert", "Nur mit einem trockenen Tuch abgewischt", "Er muss nicht aufbereitet werden"], "Er hält nur die Kugel und hat keinen Blutkontakt. Grundlage: Checkliste Piercen des Gesundheitsreferats München.", "Ergänzung"],
        ["Wohin kommt eine benutzte Kanülennadel?", ["In den Nadelabwurfbehälter", "Ins Einmal-Instrumententray zur Aufbereitung", "In den Trittmülleimer", "In die Schutzkappe und dann in den Müll"], "Direkt nach dem Stich.", "S. 27"]
      ]
    }
  ],
  uebung: [
    "Lege dein Instrumentenset im Einmal-Instrumententray bereit und benenne jedes Teil.",
    "Ordne jeder Kanülenstärke die Farbe zu, ohne nachzusehen.",
    "Sortiere deine Werkzeuge in zwei Gruppen: muss steril sein / muss sauber und desinfiziert sein."
  ]
});
