/* Modul 03 – Anatomie, Haut und Wundheilung (neu, kein eigenes Kapitel im Kursbuch).
   Grundlagen als Entwurf (fachlich prüfen); Risikozonen aus Kursbuch S. 73, 89–92, 104; Abheilzeiten S. 49; Epithelisierung S. 50. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 3,
  titel: "Anatomie, Haut und Wundheilung",
  quelle: "Ergänzung der Akademie, mit Teilen aus dem Kursbuch (S. 48–50, 73, 89–92 und 104)",
  entwurf: true,
  ziel: "Du verstehst, durch welche Gewebe ein Stichkanal führt, warum Knorpel langsamer heilt als ein Ohrläppchen und wo Gefäße und Nerven ein Risiko sind.",
  lektionen: [
    {
      titel: "Der Aufbau der Haut",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Die Haut ist das größte Organ des Menschen. Sie besteht aus drei Schichten, und ein Stichkanal führt durch alle drei." },
        { typ: "tabelle", kopf: ["Schicht", "Aufbau", "Bedeutung beim Piercen"], zeilen: [
          ["Oberhaut (Epidermis)", "Äußerste, verhornte Schicht ohne eigene Blutgefäße", "Schutzbarriere gegen Keime. Sie wird vor dem Stich desinfiziert und wächst bei der Heilung vom Wundrand her nach."],
          ["Lederhaut (Dermis)", "Bindegewebe mit Blutgefäßen, Nerven, Haarwurzeln und Drüsen", "Hier blutet und schmerzt der Stich. Hier liegen die Gefäße, die du mit der Taschenlampe suchst."],
          ["Unterhaut (Subcutis)", "Vor allem Fettgewebe", "Polstert. An Stellen wie dem Bauchnabel bestimmt sie, wie lang der Stichkanal wird."]
        ] },
        { typ: "grafik", id: "haut" },
        { typ: "grafik", id: "haut3d" },
        { typ: "foto", id: "frei-haut-3d", text: "Dreidimensionale Darstellung der Hautschichten: Oberhaut (Epidermis), Lederhaut (Dermis) und Unterhaut (Hypodermis) mit Haaren, Drüsen und Gefäßen (englisch beschriftet)." },
        { typ: "merke", text: "Je mehr Schichten und Gewebe der Stichkanal durchquert, desto länger braucht er zum Heilen." }
      ],
      fragen: [
        ["Aus wie vielen Schichten besteht die Haut?", ["Drei: Oberhaut, Lederhaut, Unterhaut", "Zwei: Oberhaut und Lederhaut", "Vier: Hornschicht, Oberhaut, Lederhaut, Unterhaut", "Fünf, entsprechend den Schichten der Oberhaut"], "Oberhaut, Lederhaut, Unterhaut.", "Entwurf"],
        ["Wie heißt die äußerste Hautschicht?", ["Oberhaut (Epidermis)", "Lederhaut (Dermis)", "Unterhaut (Subcutis)", "Knorpelhaut"], "Sie ist verhornt.", "Entwurf"],
        ["Welche Hautschicht enthält Blutgefäße und Nerven?", ["Lederhaut (Dermis)", "Oberhaut (Epidermis)", "Nur die Unterhaut (Subcutis)", "Die Hornschicht"], "Die Oberhaut hat keine eigenen Blutgefäße.", "Entwurf"],
        ["Woraus besteht die Unterhaut vor allem?", ["Aus Fettgewebe", "Aus Knorpel", "Aus Hornzellen", "Aus Muskelfasern"], "Sie polstert.", "Entwurf"],
        ["Durch welche Schichten führt ein Stichkanal?", ["Durch alle drei Schichten", "Nur durch Ober- und Lederhaut", "Nur durch die Oberhaut", "Durch Lederhaut und Unterhaut, die Oberhaut wird verdrängt"], "Er durchquert Oberhaut, Lederhaut und Unterhaut (bzw. Knorpel).", "Entwurf"]
      ]
    },
    {
      titel: "Knorpel, Weichgewebe und Schleimhaut",
      seite: "S. 48–49",
      inhalt: [
        { typ: "text", text: "Nicht jedes Gewebe heilt gleich schnell. Das erklärt die großen Unterschiede bei den Abheilzeiten, die du deinen Kunden nennst." },
        { typ: "tabelle", kopf: ["Gewebe", "Beispiele", "Abheilzeit"], zeilen: [
          ["Knorpel", "Ohrmuschel, Tragus, Helix, Conch, Nasenflügel", "mindestens 3 Monate"],
          ["Weichgewebe", "Ohrläppchen, Augenbraue, Bauchnabel", "Lobe ca. 2 Monate, Augenbraue ca. 1 Monat, Bauchnabel ca. 4 bis 6 Monate"],
          ["Schleimhaut", "Zunge, Lippenbändchen, Intimbereich", "Zunge und Lippenbändchen ca. 1 Monat, Intim 2 bis 3 Monate"]
        ] },
        { typ: "grafik", id: "ohr" },
        { typ: "text", text: "Knorpel hat keine eigenen Blutgefäße. Deshalb heilt er langsam und reagiert empfindlich auf Reizung." },
        { typ: "achtung", text: "Octenisept empfiehlst du nie bei Knorpelpiercings, es kann Knorpelzellen schädigen. Prontolind ist am Knorpel erlaubt." }
      ],
      fragen: [
        ["Warum heilen Knorpelpiercings langsamer als ein Lobe (Ohrläppchen)?", ["Knorpel hat keine eigenen Blutgefäße", "Knorpel hat besonders viele Nerven", "Knorpel ist dünner als das Ohrläppchen", "Knorpel wird beim Stich stärker gequetscht"], "Ohne eigene Blutgefäße heilt er langsam.", "Entwurf"],
        ["Welche Abheilzeit gilt für Knorpelpiercings?", ["Mindestens 3 Monate", "Etwa 4 bis 6 Wochen", "Etwa 2 Monate", "1 bis 2 Monate"], "Zum Vergleich: Lobe ca. 2 Monate.", "S. 49"],
        ["Welche Piercings heilen am schnellsten (ca. 1 Monat)?", ["Zunge, Lippenbändchen und Augenbraue", "Lobe, Helix und Tragus", "Bauchnabel und Brustwarze", "Conch, Rook und Daith"], "Knorpel braucht mindestens 3 Monate, Bauchnabel und Brustwarze noch länger.", "S. 49"],
        ["Zu welcher Gewebeart gehört der Helix?", ["Knorpel", "Weichgewebe", "Schleimhaut", "Fettgewebe"], "Der Helix sitzt an der Ohrkante, und die ist Knorpel.", "S. 78"],
        ["Zu welcher Gewebeart gehört das Zungenpiercing?", ["Schleimhaut", "Knorpel", "Weichgewebe ohne Schleimhaut", "Bindegewebe der Haut"], "Schleimhaut heilt schnell.", "S. 49"],
        ["Warum empfiehlst du Octenisept bei Knorpelpiercings nicht?", ["Es kann Knorpelzellen schädigen", "Es verfärbt den Knorpel", "Es wirkt am Knorpel nicht gegen Keime", "Es löst am Knorpel Nickelallergien aus"], "Prontolind ist am Knorpel erlaubt.", "S. 48"],
        ["Welcher Teil der Ohrmuschel enthält keinen Knorpel?", ["Das Ohrläppchen", "Der Tragus", "Der Anti-Tragus", "Die Conch"], "Das Ohrläppchen ist Weichgewebe und heilt schneller.", "S. 49"]
      ]
    },
    {
      titel: "Risikozonen im Gesicht",
      seite: "S. 89–92",
      inhalt: [
        { typ: "text", text: "An einigen Stellen im Gesicht liegen wichtige Gefäße und Nerven dicht unter der Haut." },
        { typ: "tabelle", kopf: ["Piercing", "Risiko", "Regel"], zeilen: [
          ["Augenbraue", "Über dem inneren und mittleren Drittel treten Nerven und Gefäße aus (Taubheit, Blutung)", "Nur im äußeren Drittel der Augenbraue stechen"],
          ["Cheek (Wange)", "Wichtige Arterien und Nerven, Gefahr einer Verunstaltung; Grübchen können bleiben", "Nur durch professionelle Piercer; als Anfänger ablehnen"],
          ["Bridge (waagerecht auf dem Nasenrücken zwischen den Augen)", "Zu tief: Druck auf Nervenbahnen; zu oberflächlich: Herauswachsen", "Als Anfänger ablehnen"],
          ["Vertikales Labret (senkrecht durch die Unterlippe)", "Einreißen oder dauerhaftes Einfallen der Lippe", "Als Anfänger ablehnen, nicht ins Lippenrot (den roten Teil der Lippe) stechen"]
        ] },
        { typ: "grafik", id: "augenbraue" },
        { typ: "text", text: "Augenbraue: Über dem inneren und mittleren Drittel der Augenbraue treten Gefühlsnerven und kleine Gefäße aus dem Knochen. Eine Verletzung kann Taubheit, Kribbeln oder dauerhafte Missempfindungen an Stirn und Oberlid verursachen. Im äußeren Drittel liegen keine größeren Austrittspunkte. Deshalb stichst du nur dort." },
        { typ: "grafik", id: "wange" },
        { typ: "text", text: "Wange: Hier verlaufen der Gesichtsnerv, der die Mimik steuert (eine Verletzung kann Teile des Gesichts lähmen), der Speichelgang der Ohrspeicheldrüse und die Gesichtsarterie. Ein Cheek-Piercing liegt mitten in diesem Gebiet." },
        { typ: "merke", text: "Die Lage von Nerven und Gefäßen ist von Mensch zu Mensch verschieden. Die Zeichnungen zeigen, wo Gefahr liegt, nicht, wo es garantiert sicher ist." },
        { typ: "praxis", text: "Ein Nein zu einem riskanten Wunsch ist professionell. Empfiehl einem Kunden lieber einen erfahrenen Kollegen, als ein Piercing zu stechen, das du nicht sicher beherrschst." }
      ],
      fragen: [
        ["Wo darf ein Augenbrauenpiercing gestochen werden?", ["Nur im äußeren Drittel", "Im inneren Drittel nahe der Nase", "Im mittleren Drittel über der Pupille", "Überall, wenn oberflächlich gestochen wird"], "Über dem inneren und mittleren Drittel treten Nerven und Gefäße aus; eine Verletzung kann Taubheit an Stirn und Oberlid verursachen.", "S. 89"],
        ["Was kann eine Verletzung der Nerven über dem inneren und mittleren Drittel der Augenbraue verursachen?", ["Taubheit oder Missempfindungen an Stirn und Oberlid", "Sehstörungen", "Speichelfluss aus der Wunde", "Einen Einriss der Lippe"], "Dort treten Gefühlsnerven aus.", "Ergänzung"],
        ["Warum lehnen Anfänger das Cheek-Piercing ab?", ["Dort verlaufen wichtige Arterien, Nerven und der Speichelgang", "Es lässt sich nur mit Biopsiestanze stechen", "Es heilt schneller als andere Piercings", "Es braucht immer eine Betäubung"], "Zudem droht eine Verunstaltung.", "S. 92"],
        ["Was kann ein zu tief gestochenes Bridge verursachen?", ["Druck auf Nervenbahnen", "Herauswachsen", "Taubheit der Zunge", "Einen Einriss der Lippe"], "Zu oberflächlich wächst es heraus.", "S. 91"],
        ["Was passiert, wenn ein Bridge zu oberflächlich gestochen wird?", ["Es wächst heraus", "Es drückt auf Nervenbahnen", "Es durchsticht das Nasenbein", "Es heilt besonders schnell"], "Als Anfänger ablehnen.", "S. 91"],
        ["Was kann beim Cheek-Piercing dauerhaft bleiben?", ["Durchs Piercen entstandene Grübchen", "Eine Verfärbung der Zähne", "Ein Einfallen der Lippe", "Ein dauerhaftes Taubheitsgefühl der Zunge"], "Datenblatt Cheek.", "S. 92"],
        ["Fall: Ein Kunde wünscht als erstes Piercing, das du je stichst, ein Cheek. Was tust du?", ["Ich lehne ab und empfehle einen erfahrenen Piercer", "Ich steche es mit der dünnsten Kanüle", "Ich steche es, wenn er unterschreibt", "Ich steche es freihand, damit ich flexibel bin"], "Als Anfänger ablehnen.", "S. 92"]
      ]
    },
    {
      titel: "Gefäße erkennen, Schwellkörper meiden",
      seite: "S. 73, 90, 104",
      inhalt: [
        { typ: "text", text: "Mit einer Taschenlampe mit grünem Licht kannst du zum Beispiel das Ohr durchleuchten und so Blutgefäße erkennen. Grünes Licht ist ideal, weil sich die Adern darin am deutlichsten abzeichnen. Stich nie durch ein Blutgefäß, sonst kann der Kunde stark bluten." },
        { typ: "liste", titel: "Weitere Stellen, an denen du besonders aufpasst", punkte: [
          "Zunge: das Zungenbändchen nicht verletzen (S. 90).",
          "Penis: nie durch die Schwellkörper stechen. Es drohen ernsthafte Schäden bis zum Verbluten des Kunden (S. 104)."
        ] },
        { typ: "merke", text: "Erst schauen, dann anzeichnen, dann stechen. Wer die Stelle vorher gründlich prüft, vermeidet die meisten Komplikationen." }
      ],
      fragen: [
        ["Welches Licht hilft dir, Blutgefäße im Ohr zu erkennen?", ["Grünes Licht", "UV-Licht", "Weißes Blitzlicht", "Infrarotlicht"], "Mit einer Taschenlampe mit grünem Licht durchleuchtest du das Ohr.", "S. 73"],
        ["Warum stichst du nicht durch ein Blutgefäß?", ["Der Kunde kann sonst stark bluten", "Die Kanüle wird dadurch stumpf", "Blut verwischt die Markierung", "Gefäße heilen schlechter als Haut"], "Gefäße vorher erkennen.", "S. 73"],
        ["Was darf beim Zungenpiercing nicht verletzt werden?", ["Das Zungenbändchen", "Die Zungenspitze", "Die Geschmacksknospen am Zungenrand", "Das Lippenbändchen"], "Von unten nach oben stechen.", "S. 90"],
        ["Was kann beim Stich durch die Schwellkörper des Penis passieren?", ["Ernsthafte Schäden bis zum Verbluten", "Nur eine längere Heilungszeit", "Eine Nickelallergie", "Ein Herauswachsen des Schmucks"], "Dringend davon abzuraten.", "S. 104"]
      ]
    },
    {
      titel: "Die Phasen der Wundheilung",
      seite: "S. 50",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Ein frisches Piercing ist eine Wunde. Sie heilt in Phasen, die ineinander übergehen." },
        { typ: "schritte", punkte: [
          "Entzündungs- oder Reinigungsphase (erste Tage): Rötung, leichte Schwellung, Wärme und etwas klares Wundsekret sind normal. Deshalb braucht der Ersteinsatz (der erste Schmuck im frischen Stichkanal) Überlänge, also einen etwas längeren Stab (mehr dazu in Modul 6).",
          "Aufbau- oder Granulationsphase: Neues, zartes, feuchtes Gewebe (Granulationsgewebe) füllt den Stichkanal.",
          "Epithelisierung (Regenerationsphase): Vom Wundrand wächst neue Oberhaut (Epithel) ein und deckt die Wunde ab; darunter wird das Granulationsgewebe zu festem Narbengewebe. Die Wunde wird immer kleiner."
        ] },
        { typ: "grafik", id: "wundheilung" },
        { typ: "grafik", id: "lobe3d" },
        { typ: "merke", text: "Gut zu wissen: Ein Stichkanal ist eine lange, schmale Wunde, die auf ganzer Länge ausheilen muss. Daher die langen Abheilzeiten in Modul 10." },
        { typ: "achtung", text: "Setzt die Epithelisierung nicht ein, soll der Kunde nach 10 bis 14 Tagen einen Arzt aufsuchen." }
      ],
      fragen: [
        ["Was ist in den ersten Tagen nach dem Stich normal?", ["Leichte Rötung, Schwellung, Wärme und etwas klares Sekret", "Gelber Eiter und Fieber", "Eine sich ausbreitende Rötung über die ganze Ohrmuschel", "Völlige Schmerzfreiheit und keine Schwellung"], "Entzündungs- bzw. Reinigungsphase.", "Entwurf"],
        ["Warum braucht der Ersteinsatz (der erste Schmuck im frischen Stichkanal) Überlänge, also einen etwas längeren Stab?", ["Weil der frische Stichkanal anschwellen kann", "Damit der Kunde den Schmuck leichter wechseln kann", "Damit sich der Stichkanal dehnt", "Weil kurze Stäbe schneller herauswachsen"], "Etwa 4 mm Überlänge.", "S. 74"],
        ["Wie heißt das zarte neue Gewebe im Stichkanal?", ["Granulationsgewebe", "Epithelgewebe", "Narbengewebe", "Knorpelgewebe"], "Es wird später zu Narbengewebe.", "S. 50"],
        ["Was ist die Epithelisierung?", ["Neue Oberhaut wächst vom Wundrand ein, die Wunde wird kleiner", "Die Entzündungsphase mit Rötung und Sekret", "Die Bildung von wildem Fleisch", "Das Einwachsen des Schmucks ins Gewebe"], "Auch Regenerationsphase genannt.", "S. 50"],
        ["Wann soll der Kunde bei fehlender Epithelisierung zum Arzt?", ["Nach 10 bis 14 Tagen", "Nach 3 bis 4 Tagen", "Nach 4 bis 6 Wochen", "Erst nach 3 Monaten"], "Bleibt die Epithelisierung nach 10 bis 14 Tagen aus, stimmt etwas mit der Heilung nicht. Das gehört ärztlich abgeklärt.", "S. 50"],
        ["Womit ist ein abgeheilter Stichkanal innen ausgekleidet?", ["Mit Oberhaut (Epithel)", "Mit Knorpel", "Mit Granulationsgewebe", "Mit Fettgewebe"], "Die Oberhaut wächst vom Rand in den Kanal ein.", "S. 50"]
      ]
    },
    {
      titel: "Wer schlechter heilt",
      seite: "S. 50",
      inhalt: [
        { typ: "text", text: "Raucher, Menschen mit hohem Alkoholkonsum und Diabetiker gehören zu den Risikogruppen: Bei ihnen treten Komplikationen im Heilungsprozess schneller auf. Diabetes verzögert vor allem die Wundheilung und erhöht das Infektionsrisiko." },
        { typ: "text", text: "Blutet ein Piercing ständig nach, steckt meist ein blutverdünnendes Medikament (zum Beispiel ASS) oder eine Gerinnungsstörung dahinter. In diesem Fall sollte ein Arzt aufgesucht werden." },
        { typ: "praxis", text: "Die Einverständniserklärung fragt Krankheiten und Medikamente ab. Lies diese Angaben vor dem Stich, nicht erst danach, und sprich Risikofaktoren offen an." }
      ],
      fragen: [
        ["Welche Gruppen haben ein höheres Risiko für Heilungskomplikationen?", ["Raucher, Menschen mit hohem Alkoholkonsum, Diabetiker", "Sportler und Menschen mit trockener Haut", "Menschen mit Heuschnupfen", "Menschen unter 25 Jahren"], "Bei ihnen treten Komplikationen schneller auf.", "S. 50"],
        ["Was steckt meist dahinter, wenn ein Piercing ständig nachblutet?", ["Ein blutverdünnendes Medikament wie ASS oder eine Gerinnungsstörung", "Eine Nickelallergie oder eine Kontaktallergie", "Zu kurzer Schmuck ohne Überlänge", "Die tägliche Pflege mit Kochsalzlösung"], "Dann einen Arzt aufsuchen.", "Ergänzung"],
        ["Fall: Ein Kunde gibt Diabetes an. Was ist richtig?", ["Ich kläre ihn über das höhere Heilungsrisiko auf, bevor ich steche", "Ich steche nur mit Titan, dann gibt es kein Risiko", "Diabetes spielt beim Piercen keine Rolle", "Ich verdopple die Überlänge"], "Diabetiker zählen zu den Risikogruppen.", "S. 50"]
      ]
    }
  ],
  uebung: [
    "Zeichne einen Querschnitt durch die Haut mit den drei Schichten und einem Stichkanal.",
    "Sortiere zehn Piercings aus Modul 8 nach Gewebeart: Knorpel, Weichgewebe oder Schleimhaut.",
    "Übe mit einer Taschenlampe, an deinem eigenen Ohr Blutgefäße zu erkennen."
  ]
});
