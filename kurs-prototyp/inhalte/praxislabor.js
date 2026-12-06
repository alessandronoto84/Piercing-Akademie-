/* Praxislabor: Übungsaufgaben am Silikon-Übungsmodell mit Selbstkontrolle.
   Grundlage: Ablauf aus Modul 9 (Schritte 1–26, Kursbuch S. 111–112), Checklisten aus Modul 5 und die Übung aus Modul 8
   („Übe am Silikon-Ohr: Stelle anzeichnen, Klemme setzen, Kanüle ansetzen (ohne zu stechen)“).
   Bei den Trockenübungen wird nicht gestochen; in den Stichübungen (labor.stich) wird in jedem Paket, auch im Paket Basis, nur ins Übungsmodell (Silikonmodell) gestochen. Am Menschen sticht man erst nach dem Kurs (Paket Basis: nach Kursabschluss und Üben am Silikon, bis man sich sicher fühlt; Paket Praxis/Komplett: am Praxistag unter Aufsicht).
   Format: { id, titel, modul (Bezug), material: [...], schritte: [...], kontrolle: [...] } */
window.KURS = window.KURS || { module: [] };
window.KURS.labor = {
  einleitung: "Hier übst du die Handgriffe, bevor du am Menschen stichst. Teil 1 sind Trockenübungen ohne Stechen: am Silikon-Übungsmodell, auf Papier und am Arbeitsplatz. In Teil 2 zeigen dir Animationen (der echte Clip folgt), wie gestochen wird, und du stichst selbst. Im Praxislabor stichst du nur ins Silikonmodell (Übungsmodell aus Silikon oder Gummi), in jedem Paket, auch im Paket Basis. Jede Aufgabe hat eine Selbstkontrolle. Hake nur ab, was du wirklich geschafft hast. Falls du einen Praxistag gebucht hast, bring die ausgefüllte Übungsvorlage mit.",
  sicherheit: [
    "Bei den Trockenübungen wird nicht gestochen. In den Stichübungen (Teil 2) stichst du nur ins Übungsmodell, also ins Silikonmodell (aus Silikon oder Gummi); das gilt in jedem Paket, auch im Paket Basis. Am Menschen stichst du erst nach dem Kurs: Im Paket Basis, wenn du den Kurs abgeschlossen und an den Silikonmodellen so lange geübt hast, bis du dich sicher fühlst, und nur Piercings aus Gruppe A (Modul 11, „Wie geht es nach dem Kurs weiter?“). Im Paket Praxis oder Komplett stichst du zuerst am Praxistag unter Aufsicht. In Tiere stichst du nie.",
    "Bei den Trockenübungen (Teil 1) benutzt du Kanülen nur mit aufgesetzter Schutzkappe. Gebrauchte oder offene Kanülen gehören sofort in den Nadelabwurfbehälter.",
    "Ein Praxistag mit Anleitung ist der sicherste Weg zum ersten Stich am Menschen; im Paket Basis übst du dafür besonders gründlich am Silikon."
  ],
  material: "Silikon-Übungsmodell (z. B. Silikon-Übungsohr und Übungspad (Übungshaut) aus dem Fachhandel für Piercing- und Tattoobedarf; im Paket Komplett ist ein Übungsset dabei, mit Silikonmodellen von Ohr, Nase, Mund, Zunge und Bauchnabel und einem Silikon-Übungspad (Übungshaut)), Einmal-Hautmarker, Lineal mit Millimetereinteilung, Klemme (Snaptile, Gazeklemme oder Septumzange), Kanüle mit Schutzkappe, Einmalunterlage, Handschuhe, die Übungsvorlage zum Ausdrucken.",
  aufgaben: [
    {
      id: "arbeitsplatz",
      titel: "Arbeitsplatz aufbauen",
      modul: 5,
      material: ["Händedesinfektionsmittel", "Sterile Handschuhe", "Einmalunterlage", "Alles aus der Checkliste „Arbeitsplatz vor jedem Kunden“ (soweit vorhanden, sonst Platzhalter mit Beschriftung)"],
      schritte: [
        "Schmuck an Händen und Unterarmen ablegen. Zuerst Hände desinfizieren und sterile Handschuhe anziehen (Schritt 4a aus Modul 9, geübt in Aufgabe 2); sie bleiben beim Aufbau an. Erst dann den Arbeitsplatz aufbauen.",
        "Arbeitsfläche mit der Einmalunterlage abdecken.",
        "Alles aus der Checkliste „Arbeitsplatz vor jedem Kunden“ bereitlegen, ohne in die Liste zu schauen. Ins Tray kommen von links Kugelgreifer (gereinigt und desinfiziert), Stift, Nadel und Schere; die sterilen Teile in ihrer Sterilverpackung. Den Ersteinsatz legst du in der mit dem Kunden besprochenen Schmuckart, noch verpackt, links daneben, die passenden Kugeln ausgepackt in die kleinen Fächer, dort mit Kodan desinfiziert (Modul 9, Schritt 5). Für die Übung legst du vorher eine Schmuckart fest, zum Beispiel ein Labret fürs Lobe.",
        "Bei jeder Sterilgut-Verpackung den Blick üben: Verpackung unbeschädigt, Indikator umgeschlagen, Lagerfrist eingehalten.",
        "Handschuhe ausziehen, denn das Handy gehört nicht zum Ablauf. Dann ein Foto von oben machen und mit der Checkliste vergleichen. Dreimal wiederholen, jedes Mal mit Händedesinfektion und neuen sterilen Handschuhen."
      ],
      kontrolle: [
        "Ich hatte Hände desinfiziert und sterile Handschuhe an, bevor ich mit dem Aufbau begonnen habe.",
        "Beim dritten Aufbau fehlte nichts aus der Checkliste.",
        "Der Nadelabwurfbehälter steht in Reichweite.",
        "Nichts liegt auf einer ungeschützten Fläche.",
        "Ich kann zu jeder Sterilgut-Verpackung sagen, worauf ich geachtet habe.",
        "Die sterilen Instrumente lagen in ihrer Sterilverpackung bereit, und fürs Foto habe ich die Handschuhe ausgezogen."
      ]
    },
    {
      id: "haende",
      titel: "Hände vorbereiten und Handschuhe anziehen",
      modul: 5,
      material: ["Händedesinfektionsmittel", "Einmalhandschuhe in deiner Größe"],
      schritte: [
        "Nägel kurz, kein Nagellack, kein Schmuck an Händen und Unterarmen.",
        "Hände desinfizieren, wie in Modul 5 beschrieben; die Einwirkzeit steht auf dem Desinfektionsmittel.",
        "Warten, bis die Hände vollständig trocken sind.",
        "Handschuhe anziehen, ohne die Außenseite mit der bloßen Hand mehr als nötig zu berühren.",
        "Handschuhe ausziehen, ohne die Außenseite mit der Haut zu berühren, und entsorgen. Danach Hände desinfizieren."
      ],
      kontrolle: [
        "Die Hände waren trocken, bevor ich die Handschuhe angezogen habe.",
        "Ich habe die Einwirkzeit auf dem Etikett nachgelesen und eingehalten.",
        "Beim Ausziehen hat die Außenseite meine Haut nicht berührt.",
        "Ich kann erklären, warum ein Handschuhwechsel ohne Händedesinfektion nicht genügt."
      ]
    },
    {
      id: "anzeichnen-papier",
      titel: "Anzeichnen auf Papier",
      modul: 9,
      material: ["Übungsvorlage (Seite 1)", "Einmal-Hautmarker oder feiner Stift", "Lineal"],
      schritte: [
        "Übungsvorlage in Originalgröße drucken (100 %, nicht „an Seite anpassen“). Die Kontrollstrecke muss genau 100 mm messen.",
        "Für jede Zeile das vorgegebene Punktpaar abmessen und rechts daneben auf der Linie nachzeichnen.",
        "Bei der Symmetrie-Übung die Punkte links auf die rechte Seite spiegeln: gleicher Abstand zur Mittellinie, gleiche Höhe.",
        "Erst wenn alles gezeichnet ist, nachmessen und die Abweichung in Millimetern notieren."
      ],
      kontrolle: [
        "Meine Punkte sind klein und deutlich, kein großer Fleck.",
        "Bei allen Paaren weiche ich höchstens 1 mm ab.",
        "Bei der Symmetrie-Übung liegen alle gespiegelten Punkte höchstens 1 mm daneben.",
        "Ich habe die Abweichungen auf der Vorlage notiert."
      ]
    },
    {
      id: "anzeichnen-modell",
      titel: "Anzeichnen am Übungsmodell",
      modul: 8,
      material: ["Silikon-Übungsmodell", "Einmal-Hautmarker", "Datenblätter aus Modul 8"],
      schritte: [
        "Datenblatt für Lobe, Helix und Tragus in Modul 8 lesen.",
        "Ein- und Austrittsstelle für jedes dieser Piercings am Modell markieren (Ablauf Schritt 9).",
        "Bei Lobe beidseitig: Ohrläppchen links und rechts auf gleicher Höhe markieren und von vorn kontrollieren, zum Beispiel mit einem Foto.",
        "Jemanden die Markierung ansehen lassen, als wäre er der Kunde (Schritt 10), und bei Bedarf korrigieren."
      ],
      kontrolle: [
        "Jede Markierung passt zum Datenblatt in Modul 8.",
        "Bei Lobe beidseitig sind beide Punkte auf dem Foto von vorn auf gleicher Höhe.",
        "Ich habe die Markierung zeigen lassen und erklärt, warum sie dort sitzt.",
        "Ich weiß, was ich tue, wenn die Markierung dem Kunden nicht gefällt."
      ]
    },
    {
      id: "klemme-kanuele",
      titel: "Klemme setzen und Kanüle ansetzen, ohne zu stechen",
      modul: 8,
      material: ["Silikon-Übungsmodell mit Markierung aus Aufgabe 4", "Klemme bzw. Nadelauffangrohr", "Kanüle mit aufgesetzter Schutzkappe"],
      schritte: [
        "Handschuhe anziehen (Aufgabe 2).",
        "Klemme an der Markierung ansetzen (Ablauf Schritt 11), sodass Ein- und Austrittspunkt in der Öffnung liegen.",
        "Kanüle mit Schutzkappe an der Eintrittsstelle ansetzen, Richtung Austrittspunkt, von der sichtbaren Seite aus (Schritt 12). Nicht stechen.",
        "Laut sagen, was als Nächstes käme: Schritte 13 bis 19 aus Modul 9.",
        "Kanüle mit Schutzkappe ablegen, danach die Klemme lösen (wie in den Schritten 13 und 13a: erst die Nadel in den Abwurf, dann die Klemme). Fünfmal wiederholen, auch an anderen Stellen."
      ],
      kontrolle: [
        "Die Markierungen lagen jedes Mal in der Öffnung der Klemme.",
        "Die Kanüle zeigte von der sichtbaren Seite gerade auf den Austrittspunkt.",
        "Die Schutzkappe blieb die ganze Zeit auf der Kanüle.",
        "Ich konnte die Schritte 13 bis 19 in der richtigen Reihenfolge sagen."
      ]
    },
    {
      id: "ablauf",
      titel: "Den ganzen Ablauf aus dem Gedächtnis",
      modul: 9,
      material: ["Übungsvorlage (Seite 2) oder ein leeres Blatt"],
      schritte: [
        "Alle 26 Schritte und die vier Ergänzungen 4a, 8a, 9a, 13a aus Modul 9 aus dem Gedächtnis aufschreiben.",
        "Mit Modul 9 vergleichen und Fehlendes rot ergänzen.",
        "Am nächsten Tag wiederholen, bis alles ohne Rot stimmt.",
        "Die Pflegehinweise (Schritte 24 und 25) einer anderen Person laut erklären, als wäre sie dein Kunde."
      ],
      kontrolle: [
        "Alle 26 Schritte und die vier Ergänzungen 4a, 8a, 9a, 13a stimmen, in der richtigen Reihenfolge.",
        "Ich kann erklären, warum der Schmuck durch den Stichkanal gedrückt und nicht gezogen wird (Schritt 16).",
        "Ich habe die Pflegehinweise ohne Spickzettel erklärt."
      ]
    },
    {
      id: "notfall",
      titel: "Notfall durchspielen",
      modul: 9,
      material: ["Checkliste „Nach einer Nadelstichverletzung“", "Modul 9, Lektion „Kreislaufprobleme und Notfälle“"],
      schritte: [
        "Mit einer zweiten Person durchspielen: Der „Kunde“ wird während der Vorbereitung blass und sagt, ihm sei schwindelig. Was tust du, Schritt für Schritt?",
        "Danach mit der Lektion „Kreislaufprobleme und Notfälle“ in Modul 9 vergleichen.",
        "Die Checkliste „Nach einer Nadelstichverletzung“ aus dem Gedächtnis aufsagen und vergleichen."
      ],
      kontrolle: [
        "Ich habe richtig reagiert, ohne nachzuschauen.",
        "Ich weiß, wo in meinem Übungsraum Erste-Hilfe-Kasten und Telefon sind, und kenne die Notrufnummer 112.",
        "Ich konnte die Checkliste nach einer Nadelstichverletzung vollständig aufsagen."
      ]
    }
  ]
};

/* Praxisaufgaben für die Module 1–4, 6, 10 und 11 (Trockenübungen, ohne Stechen). Grundlage: die jeweiligen Lektionen.
   Die Modulseite zeigt alle Aufgaben mit passendem „modul“; das Praxislabor zeigt sie nach Modulen sortiert. */
window.KURS.labor.aufgaben = window.KURS.labor.aufgaben.concat([
  {
    "id": "werkzeug-sortieren",
    "titel": "Werkzeug benennen und sortieren: steril oder sauber",
    "modul": 7,
    "material": [
      "dein Übungsmaterial: Kanülen mit Schutzkappe, Klemme, Schere, Kugelgreifer, Klemmzange (falls vorhanden), Hautmarker, Messschieber, Einmalhandschuhe, Einmalunterlage (soweit vorhanden)",
      "Zettel mit zwei Spalten: „muss steril sein“ und „muss sauber und desinfiziert sein“"
    ],
    "schritte": [
      "Leg alles auf die Einmalunterlage und benenne jedes Teil laut.",
      "Lies auf jeder Kanülenverpackung die Stärke ab und ordne sie der passenden Schmuckstärke zu (Lektion „Kanülenstärke und Schmuckstärke“).",
      "Sortiere jedes Teil in eine der beiden Spalten auf deinem Zettel.",
      "Vergleiche deine Spalten mit der Lektion „Steril oder nur sauber?“ und korrigiere, was falsch war."
    ],
    "kontrolle": [
      "Ich konnte jedes Teil richtig benennen.",
      "Ich habe jeder Kanüle die passende Schmuckstärke zugeordnet.",
      "Meine Einteilung stimmt mit der Lektion überein: Alles, was Blut berührt oder in den Stichkanal geht (Kanüle, Klemme, Schere), steht unter „muss steril sein“; Kugelgreifer, Klemmzange und Messschieber stehen unter „muss sauber und desinfiziert sein“."
    ]
  },
  {
    "id": "pistole-kanuele",
    "titel": "Kanüle statt Pistole: erklären können",
    "modul": 1,
    "material": [
      "Kanüle mit Schutzkappe",
      "ein Stück Übungsschmuck",
      "Handy zum Aufnehmen",
      "eine zweite Person als Zuhörer"
    ],
    "schritte": [
      "Leg die Kanüle (Schutzkappe bleibt drauf) und den Übungsschmuck vor dich.",
      "Erkläre deinem Zuhörer in höchstens einer Minute, warum im Studio mit einer sterilen Einmalkanüle gestochen wird und nicht mit der Ohrlochpistole. Nimm dich dabei mit dem Handy auf.",
      "Hör dir die Aufnahme an und vergleiche sie mit der Lektion „Warum keine Ohrlochpistole“ (Modul 1).",
      "Wiederhole die Erklärung, bis du alles ohne Zettel sagen kannst."
    ],
    "kontrolle": [
      "Ich habe alle vier Gründe aus der Lektion genannt: Gewebe reißt ein, Pistole nicht sterilisierbar, Keime fliegen durch den Raum, ungeeigneter Ersteinsatz.",
      "Ich habe erklärt, was beim Stechen mit der Kanüle im Gewebe anders ist.",
      "Die Kanüle hatte die ganze Zeit ihre Schutzkappe."
    ]
  },
  {
    "id": "einverstaendnis-rollenspiel",
    "titel": "Einverständniserklärung im Rollenspiel",
    "modul": 2,
    "material": [
      "Einverständniserklärung (Vorlage, ausgedruckt)",
      "Stift",
      "eine zweite Person als „Kunde“"
    ],
    "schritte": [
      "Druck die Muster-Einverständniserklärung aus dem Bereich Vorlagen aus.",
      "Spiel das Aufklärungsgespräch durch: Erkläre die Komplikationen aus der Lektion „Aufklärung über Komplikationen“ in eigenen Worten, bevor dein „Kunde“ etwas unterschreibt.",
      "Besprich mit deinem „Kunden“ auch die Schmuckart, zum Beispiel beim Helix Klemmkugelring oder Labret, und begründe deine Wahl mit dem Datenblatt aus Modul 8. Im Studio machst du das vor dem Aufbau (Modul 9, Schritt 3).",
      "Lass den Bogen ausfüllen. Trag für die Übung erfundene Ausweisdaten ein, keine echten.",
      "Prüf am Ende Feld für Feld: Ist alles ausgefüllt, ist das Alter geprüft, ist unterschrieben?"
    ],
    "kontrolle": [
      "Ich habe die Komplikationen erklärt, bevor unterschrieben wurde.",
      "Ich habe das Alter geprüft und weiß, was bei Minderjährigen zusätzlich nötig wäre.",
      "Alle Felder sind ausgefüllt und unterschrieben.",
      "Auf dem Übungsbogen stehen keine echten Ausweisdaten.",
      "Ich habe die Schmuckart besprochen und mit dem Datenblatt begründet."
    ]
  },
  {
    "id": "anatomie-ohr",
    "titel": "Ohr-Anatomie am Modell",
    "modul": 3,
    "material": [
      "Silikon-Übungsohr (oder ein ausgedrucktes Ohr)",
      "Einmal-Hautmarker",
      "Taschenlampe"
    ],
    "schritte": [
      "Markiere am Silikon-Übungsohr mit dem Hautmarker die Stellen für Lobe, Helix, Tragus, Conch, Rook und Daith und beschrifte sie.",
      "Schreib zu jeder Stelle die Gewebeart dazu: Weichgewebe oder Knorpel.",
      "Vergleiche deine Markierungen mit den Piercing-Arten in Modul 8.",
      "Leuchte mit der Taschenlampe von hinten durch dein eigenes Ohr und such die Blutgefäße."
    ],
    "kontrolle": [
      "Alle sechs Stellen sind richtig markiert (mit Modul 8 verglichen).",
      "Ich weiß: Das Lobe ist Weichgewebe, die anderen fünf Stellen liegen im Knorpel.",
      "Ich habe an meinem Ohr Blutgefäße erkannt."
    ]
  },
  {
    "id": "schmerz-gespraech",
    "titel": "Gespräch mit einem ängstlichen Kunden",
    "modul": 4,
    "material": [
      "eine zweite Person als „Kunde“",
      "Modul 4 zum Nachlesen"
    ],
    "schritte": [
      "Dein „Kunde“ ist nervös und fragt: „Tut das weh?“ Antworte ehrlich (jeder empfindet es anders, es ist ein kurzer Moment) und erkläre ruhig, was gleich passiert.",
      "Der „Kunde“ fragt nach einer Betäubungssalbe. Erkläre, warum die Akademie Lidocain nicht empfiehlt: Es ist rezeptfrei erlaubt, bringt aber Neben- und Wechselwirkungen mit sich. Der bessere Weg ist, dem Kunden die Angst zu nehmen.",
      "Beruhige ihn ohne Betäubung: Sorg für eine ruhige, angenehme Atmosphäre, zeig ihm die Markierung (Schritt 10) und sag ihm, dass er beim Durchdrücken des Schmucks ausatmen soll (Schritt 16).",
      "Erkläre, welche Betäubung du als Piercer nicht einsetzen darfst.",
      "Tauscht die Rollen und sprecht danach darüber, was beruhigt hat."
    ],
    "kontrolle": [
      "Ich habe nichts versprochen wie „Das tut garantiert nicht weh“.",
      "Ich konnte erklären, warum die Akademie auf Lidocain verzichtet.",
      "Ich habe den Kunden ohne Betäubung beruhigt: ruhige Atmosphäre, Markierung gezeigt, Ausatmen angekündigt.",
      "Ich habe richtig erklärt: verschreibungspflichtige Anästhetika und Nervenblockaden sind nichts für Piercer, das macht nur ein Arzt."
    ]
  },
  {
    "id": "schmuck-messen",
    "titel": "Schmuck bestimmen und messen",
    "modul": 6,
    "material": [
      "Übungsschmuck (Labret, Klemmkugelring, Barbell, wenn möglich ein Hufeisen)",
      "Messschieber",
      "Lieferschein oder Materialnachweis des Schmucks, falls vorhanden"
    ],
    "schritte": [
      "Sortiere deinen Übungsschmuck nach Form und benenne jedes Stück.",
      "Miss mit dem Messschieber Stärke und Länge (bei Ringen den Innendurchmesser) und schreib die Werte auf.",
      "Prüf die Materialangabe: Steht eine Norm für Implantate dabei, zum Beispiel ASTM F136, und gibt es einen Nachweis?",
      "Plan für einen Stab als Ersteinsatz die Überlänge von etwa 4 mm ein (Lektion „Überlänge beim Ersteinsatz“)."
    ],
    "kontrolle": [
      "Jedes Stück ist mit der richtigen Form benannt.",
      "Stärke und Länge bzw. Innendurchmesser sind gemessen und notiert.",
      "Ich habe geprüft, ob ein Materialnachweis vorliegt, statt mich auf „Titan“ auf dem Etikett zu verlassen."
    ]
  },
  {
    "id": "pflege-gespraech",
    "titel": "Pflegegespräch nach dem Stich",
    "modul": 10,
    "material": [
      "Pflegehinweise (Vorlage, ausgedruckt)",
      "Stift",
      "eine zweite Person als „Kunde“"
    ],
    "schritte": [
      "Füll die Pflegehinweise für ein frisch gestochenes Helix-Piercing aus: Piercing, Datum, Schmuck, Pflegemittel.",
      "Erkläre deinem „Kunden“ die Pflege in höchstens drei Minuten.",
      "Lass dich fragen: „Wann muss ich zum Arzt?“ Antworte, ohne auf das Blatt zu schauen.",
      "Vergleiche deine Antworten mit dem Blatt und der Lektion „Pflege anleiten“."
    ],
    "kontrolle": [
      "Ich habe ein Pflegemittel genannt, das für Knorpel geeignet ist, und kein Octenisept.",
      "Ich habe die Abheilzeit für Knorpelpiercings aus der Tabelle genannt.",
      "Ich habe die Warnzeichen genannt, bei denen der Kunde sofort zum Arzt geht.",
      "Ich habe gesagt: bis zur Abheilung kein Leitungswasser an die Wunde, zum Abspülen nur sterile Kochsalzlösung, beim Duschen nicht direkt abbrausen."
    ]
  },
  {
    "id": "preis-kalkulieren",
    "titel": "Preis kalkulieren und Einkauf planen",
    "modul": 11,
    "material": [
      "Materialliste aus dem Praxislabor",
      "aktuelle Preise aus einem Shop, zum Beispiel bei unserem Partner Youlindo",
      "Taschenrechner oder Tabelle"
    ],
    "schritte": [
      "Schreib alles auf, was du für ein Helix-Piercing verbrauchst: Schmuck, Kanüle, Einmalmaterial, Pflegemittel.",
      "Such die aktuellen Preise heraus und rechne die Materialkosten für ein Piercing aus.",
      "Schätz deine Arbeitszeit mit Beratung, Einverständniserklärung und Aufbereitung (nur bei Mehrweg-Instrumenten) und setz einen Stundensatz an.",
      "Rechne einen Anteil für laufende Kosten dazu (Raum, Geräte, Prüfungen, Versicherung) und vergleiche das Ergebnis mit deinem geplanten Preis."
    ],
    "kontrolle": [
      "Alle drei Bereiche aus der Lektion sind drin: Material, Arbeitszeit, laufende Kosten.",
      "Ich kenne meine Materialkosten für ein Helix-Piercing.",
      "Ich weiß, ob mein geplanter Preis die Kosten deckt."
    ]
  }
]);

/* Materialliste: Material gibt es nur im Paket Komplett per Post (imSet = im Übungsset enthalten, Inhalt laut CLIPS-PRAXISLABOR.md).
   Basis und Praxis kaufen selbst; Partner-Shop: Youlindo. Gezielte Produktlinks lassen sich je Eintrag mit "link" ergänzen. */
window.KURS.labor.einkauf = {
  "titel": "Materialliste",
  "partner": {
    "name": "Youlindo",
    "url": "https://www.youlindo.de"
  },
  "komplett": "Im Paket Komplett schicken wir dir das Übungsset per Post. Was mit „im Übungsset“ markiert ist, ist darin enthalten; den Rest besorgst du dir selbst. Eine Vorschau des Starterpakets mit Mengen siehst du schon jetzt in Modul 11, Lektion „Einkauf“. Die vollständige Materialliste mit dem Angebot zum Paketwechsel steht auf der Abschluss-Seite „Abschluss: Materialliste und Angebot“, die sich nach bestandener Prüfungssimulation öffnet. Wir kaufen fast alles bei Youlindo (Partner-Shop der Akademie), Nadeln bzw. Kanülen, Schmuck und Schmuckdisplays bei Murostar (www.murostar.com); Instrumententrays und Kochsalzlösung gibt es bei verschiedenen Händlern günstig, Preise selbst vergleichen; siehe auch Modul 11, Lektion „Einkauf“.",
  "selbst": "In den Paketen Basis und Praxis besorgst du das Material selbst. Damit stichst du in den Stichübungen im Praxislabor nur ins Silikonmodell (Übungsmodell). Eine Vorschau des Starterpakets mit Mengen siehst du schon jetzt in Modul 11, Lektion „Einkauf“. Die vollständige Materialliste mit dem Angebot zum Paketwechsel steht auf der Abschluss-Seite „Abschluss: Materialliste und Angebot“, die sich nach bestandener Prüfungssimulation öffnet. Wir kaufen fast alles bei Youlindo (Partner-Shop der Akademie), Nadeln bzw. Kanülen, Schmuck und Schmuckdisplays bei Murostar (www.murostar.com); Instrumententrays und Kochsalzlösung gibt es bei verschiedenen Händlern günstig, Preise selbst vergleichen; siehe auch Modul 11, Lektion „Einkauf“.",
  "prototyp": "Im Paket Komplett schicken wir dir das Übungsset per Post. In den Paketen Basis und Praxis besorgst du das Material selbst (gestochen wird damit im Praxislabor nur ins Silikonmodell). Eine Vorschau des Starterpakets mit Mengen siehst du schon jetzt in Modul 11, Lektion „Einkauf“. Die vollständige Materialliste mit dem Angebot zum Paketwechsel steht auf der Abschluss-Seite „Abschluss: Materialliste und Angebot“, die sich nach bestandener Prüfungssimulation öffnet. Wir kaufen fast alles bei Youlindo (Partner-Shop der Akademie), Nadeln bzw. Kanülen, Schmuck und Schmuckdisplays bei Murostar (www.murostar.com); Instrumententrays und Kochsalzlösung gibt es bei verschiedenen Händlern günstig, Preise selbst vergleichen; siehe auch Modul 11, Lektion „Einkauf“.",
  "knopf": "Zum Shop von Youlindo",
  "liste": [
    {
      "name": "Silikon-Übungsohr (Pflicht) und Übungspad (Übungshaut, optional)",
      "wofuer": "Anzeichnen, Klemme setzen und in den Stichübungen hineinstechen",
      "module": [
        3,
        8
      ],
      "imSet": true
    },
    {
      "name": "Venenverweilkanülen 18G und 16G, steril (für alle Stichübungen am Silikonmodell mindestens 30 × 18G und 10 × 16G)",
      "wofuer": "Kanüle handhaben (Trockenübung mit Schutzkappe) und in den Stichübungen ins Silikonmodell stechen (im Praxislabor nur ins Silikon)",
      "module": [
        1,
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Kleiner Nadelabwurfbehälter",
      "wofuer": "Kanülen sicher entsorgen",
      "module": [
        5,
        7
      ],
      "imSet": true
    },
    {
      "name": "Snaptiles (Einweg)",
      "wofuer": "Gewebe fixieren bei Lobe, Upper Lobe, Helix, Tragus, Conch, Augenbraue, Nostril, Labret, Medusa, Monroe und Madonna",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Gazeklemmen",
      "wofuer": "Gewebe fixieren bei Zunge, Bauchnabel und Brustwarze",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Septumzange",
      "wofuer": "Die Nasenscheidewand beim Septum fixieren",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Schere (für den Kanülenansatz)",
      "wofuer": "Den Kanülenansatz (grün bei 18G, grau bei 16G) nach dem Stich abschneiden",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Klemmzange (optional)",
      "wofuer": "Beim Tragus das Röhrchen ein Stück herausziehen; zum Aufdrehen der Kugel brauchst du sie nicht",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Kugelgreifer",
      "wofuer": "Kugeln greifen und aufschrauben",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Pinzette",
      "wofuer": "Kugel in den Klemmkugelring einsetzen",
      "module": [
        7
      ],
      "imSet": true
    },
    {
      "name": "Ringöffnungs- und Ringschließzange",
      "wofuer": "Ringöffnungszange: Klemmkugelring leicht öffnen, damit die Kugel hinein- oder herauskommt. Ringschließzange: nur nötig, wenn ein Ring zu weit geöffnet und dabei verbogen wurde; dann biegst du ihn damit zurück",
      "module": [
        6,
        7
      ],
      "imSet": true
    },
    {
      "name": "Einmal-Hautmarker",
      "wofuer": "Stellen anzeichnen; am Kunden nimmst du einen sterilen Einmal-Hautmarker, am Silikonmodell reicht ein normaler Stift",
      "module": [
        3,
        8,
        9
      ],
      "imSet": true
    },
    {
      "name": "Einmalhandschuhe (Nitril, zum Üben am Silikon) und Einmalunterlagen",
      "wofuer": "Arbeitsplatz und Handschuhe anziehen",
      "module": [
        5
      ],
      "imSet": true
    },
    {
      "name": "Übungsschmuck: 5 Labrets 1,2 × 8 mm (3 für Upper Lobe, je 1 für Lobe und Tragus), 1 Labret 1,2 × 7 mm (Nostril), 2 Labrets 1,2 × 9 mm (Conch innen und außen), 4 Labrets 1,2 × 10 mm (Labret, Medusa, Monroe, Madonna), 1 Klemmkugelring (BCR) 1,2 mm, Innendurchmesser 10 mm (Helix), 1 Hufeisen 1,2 mm, Innendurchmesser 8 mm (Septum), 1 Banane 1,2 × 12 mm (Augenbraue), 1 Barbell Titan 1,6 × 20 mm (Zunge), 1 Banane 1,6 × 14 mm (Bauchnabel), 1 Barbell 1,6 × 16 mm (Brustwarze), 1 Barbell 1,6 × 38 mm (Industrial)",
      "wofuer": "Schmuck bestimmen, messen und einsetzen",
      "module": [
        1,
        6,
        7
      ],
      "imSet": true
    },
    {
      "name": "Händedesinfektionsmittel",
      "wofuer": "Hände vorbereiten",
      "module": [
        5
      ],
      "imSet": false
    },
    {
      "name": "Lineal mit Millimetereinteilung (nur am Modell)",
      "wofuer": "Abstände und Symmetrie anzeichnen",
      "module": [
        8,
        9
      ],
      "imSet": false
    },
    {
      "name": "Messschieber",
      "wofuer": "Schmuckstärke und Länge messen",
      "module": [
        6
      ],
      "imSet": false
    },
    {
      "name": "Taschenlampe (idealerweise mit Grünlicht)",
      "wofuer": "Blutgefäße am Ohr erkennen",
      "module": [
        3
      ],
      "imSet": false
    },
    {
      "name": "Ausdrucke der Vorlagen (Übungsvorlage, Einverständniserklärung, Pflegehinweise)",
      "wofuer": "Rollenspiele und Übungsprotokoll",
      "module": [
        2,
        9,
        10
      ],
      "imSet": false,
      "vorlage": true
    },
    {
      "name": "Silikon-Nase, -Mund, -Zunge und -Bauchnabel",
      "wofuer": "Stichübungen Nostril, Septum, Labret, Medusa/Monroe/Madonna, Zunge und Bauchnabel: im Paket Komplett im Übungsset; in den Paketen Basis und Praxis besorgst du die Modelle selbst. Die Silikonnase ist Pflicht: Nostril und Septum stichst du am Menschen erst, wenn du sie daran geübt hast (Ausnahme: am Praxistag unter Aufsicht des Ausbilders). Mund, Zunge und Bauchnabel sind optional: Wenn du dafür noch Übung willst, hol dir das passende Modell dazu.",
      "module": [
        8
      ],
      "imSet": true
    },
    {
      "name": "Silikon-Übungspad (Übungshaut)",
      "wofuer": "Stichübungen Augenbraue und Brustwarze (optional, empfohlen)",
      "module": [
        8
      ],
      "imSet": true
    }
  ]
};

/* Stichübungen am Silikonmodell: selbst gestochen wird in jedem Paket, auch im Paket Basis (Entscheidung des Ausbilders), aber nur ins Silikonmodell.
   Komplett mit dem Übungsset der Akademie, Basis und Praxis mit selbst gekauftem Material. Wer nicht in pakete steht, sieht die Übungen als „Zuschauen“.
   Gestochen wird ausschließlich ins Silikon. Ablauf nach Kursbuch S. 111–112 (Schritte 9–19), Werte aus den Datenblättern (Modul 8).
   clip: Id eines Clips in inhalte/clips.js. Fehlt der Clip noch, sehen Teilnehmer nichts; im Prüfmodus erscheint ein Hinweis.
   Drehliste für die Clips: CLIPS-PRAXISLABOR.md im Hauptordner. */
window.KURS.labor.stich = {
  pakete: ["basis", "praxis", "komplett"],
  einleitung: "Jetzt stichst du selbst, im Praxislabor nur ins Silikonmodell (Übungsmodell), nach dem Ablauf aus Modul 9 und den Datenblättern aus Modul 8. Im Paket Komplett nimmst du dein Übungsset, in den Paketen Basis und Praxis das Material aus der Materialliste. Schau dir zuerst die Animation an (der echte Clip folgt), dann übst du. Am Silikonmodell übst du so lange, bis du dich sicher fühlst. Für Augenbraue und Brustwarze übst du am Silikon-Übungspad (Übungshaut). Am Ende findest du Übungen für Nase (Nostril, Septum), Mund (Labret, Medusa, Monroe, Madonna), Zunge und Bauchnabel am jeweiligen Silikonmodell: Im Paket Komplett sind diese Modelle im Übungsset; in den Paketen Basis und Praxis besorgst du die Modelle selbst. Pflicht-Übungsmodelle sind nur Silikonohr und Silikonnase: Ohr- und Nasen-Piercings (Lobe, Upper Lobe, Helix, Tragus, Conch, Nostril, Septum) stichst du am Menschen erst, wenn du sie am passenden Modell geübt hast (Ausnahme: am Praxistag unter Aufsicht des Ausbilders). Für Mund, Zunge, Bauchnabel, Augenbraue und Brustwarze ist Übung am Modell bzw. Übungspad empfohlen, aber keine Pflicht: Wenn du dafür noch Übung willst, hol dir das passende Modell dazu. Die Animation zeigt dir den Ablauf, sie ersetzt das Üben aber nicht. Ganz am Schluss steht das Industrial: Es gehört zu Gruppe B, am Menschen stichst du es erst mit Erfahrung. Hast du einen Praxistag gebucht, bring deine gestochenen Silikonmodelle und das Übungsprotokoll mit: Dort schauen wir uns deine Stichkanäle gemeinsam an.",
  zuschauen: "In diesen Animationen (der echte Clip folgt) siehst du, wie gestochen wird: am Silikonmodell, Schritt für Schritt nach dem Ablauf aus Modul 9 und den Datenblättern aus Modul 8. Schau genau hin und sprich die Schritte mit. Selbst stichst du im Praxislabor nur ins Silikonmodell. Am Menschen stichst du im Paket Basis erst, wenn du den Kurs abgeschlossen und am Silikon geübt hast, bis du dich sicher fühlst; mit Paket Praxis oder Komplett zuerst am Praxistag unter Aufsicht.",
  sicherheit: [
    "Im Praxislabor wird nur ins Silikonmodell (Übungsmodell) gestochen, in jedem Paket: nicht in dich, nicht in andere und nicht in Tiere, auch nicht „nur zum Ausprobieren“.",
    "Kanülen nie zurück in die Schutzkappe stecken. Die Stahlnadel kommt direkt nach dem Herausziehen in den Nadelabwurfbehälter; der volle Behälter wird fest verschlossen im Restmüll entsorgt.",
    "Arbeite mit Handschuhen auf einer Einmalunterlage, ohne Ablenkung und außer Reichweite von Kindern. Kanülen und Abwurfbehälter bewahrst du verschlossen auf.",
    "Stichst du dich doch einmal, gilt die Checkliste „Nach einer Nadelstichverletzung“ aus Modul 5.",
    "Pflicht-Übungsmodelle sind nur Silikonohr und Silikonnase: Ohr- und Nasen-Piercings (Lobe, Upper Lobe, Helix, Tragus, Conch, Nostril, Septum) stichst du am Menschen erst, wenn du sie am passenden Modell geübt hast (Ausnahme: am Praxistag unter Aufsicht des Ausbilders). Für Mund (Labret, Medusa, Monroe, Madonna), Zunge, Bauchnabel, Augenbraue und Brustwarze ist Übung am Modell bzw. Übungspad empfohlen, aber keine Pflicht: Wenn du dafür noch Übung willst, hol dir das passende Modell dazu."
  ],
  set: ["Silikonohr (Pflicht zum Üben)", "Silikonnase (Pflicht zum Üben); Silikonmodelle Mund, Zunge und Bauchnabel (optional)", "Silikon-Übungspad (Übungshaut) für Augenbraue und Brustwarze (optional)", "Venenverweilkanülen: mindestens 30 × 18G und 10 × 16G", "kleiner Nadelabwurfbehälter", "Snaptiles", "Gazeklemmen", "Septumzange", "Einmal-Hautmarker", "Einmalhandschuhe und Einmalunterlage", "Übungsschmuck: 5 Labrets 1,2 × 8 mm (3 für Upper Lobe, je 1 für Lobe und Tragus), 1 Labret 1,2 × 7 mm (Nostril), 2 Labrets 1,2 × 9 mm (Conch innen und außen), 4 Labrets 1,2 × 10 mm (Labret, Medusa, Monroe, Madonna), 1 Klemmkugelring (BCR) 1,2 mm, Innendurchmesser 10 mm (Helix), 1 Hufeisen 1,2 mm, Innendurchmesser 8 mm (Septum), 1 Banane 1,2 × 12 mm (Augenbraue), 1 Barbell Titan 1,6 × 20 mm (Zunge), 1 Banane 1,6 × 14 mm (Bauchnabel), 1 Barbell 1,6 × 16 mm (Brustwarze), 1 Barbell 1,6 × 38 mm (Industrial)", "Schere für den Kanülenansatz", "Klemmzange (optional, zum Beispiel für den Tragus)", "Kugelgreifer", "Ringöffnungs- und Ringschließzange", "Pinzette"],
  aufgaben: [
    {
      id: "stich-kanuele",
      titel: "Die Kanüle sicher handhaben",
      modul: 7,
      clip: "labor-kanuele",
      clipText: "Kanüle aus der Verpackung nehmen, Schutzkappe ab, Stahlnadel nach dem Stich direkt in den Abwurfbehälter.",
      material: ["18G-Kanüle", "Nadelabwurfbehälter", "Handschuhe"],
      schritte: [
        "Abwurfbehälter so hinstellen, dass du ihn mit der Arbeitshand ohne Umgreifen erreichst.",
        "Kanüle aus der Verpackung nehmen, ohne die Nadel zu berühren. Schutzkappe gerade abziehen und weglegen.",
        "Kanüle am Griff halten und ins Silikon stechen (irgendwo, nur zum Üben der Bewegung).",
        "Stahlnadel am Griff herausziehen, der Kunststoffüberzug bleibt im Silikon. Nadel sofort in den Abwurfbehälter.",
        "Wiederholen, bis die Bewegung von der Verpackung bis zum Abwurf flüssig sitzt und du dich sicher fühlst."
      ],
      kontrolle: [
        "Ich habe die Schutzkappe kein einziges Mal zurückgesteckt.",
        "Die Nadel war nach dem Herausziehen sofort im Abwurfbehälter, nie auf dem Tisch.",
        "Der Kunststoffüberzug ist jedes Mal im Silikon geblieben."
      ]
    },
    {
      id: "stich-lobe",
      titel: "Lobe stechen und Labret einsetzen (Pflicht, bevor du dieses Piercing am Menschen stichst)",
      modul: 9,
      clip: "labor-lobe",
      clipText: "Lobe am Silikonohr: anzeichnen, Klemme, 18G stechen, Nadel heraus und in den Abwurf, Klemme ab, Kanülenansatz abschneiden, Labret durchdrücken, Kugel aufdrehen.",
      material: ["Silikonohr", "Handschuhe", "Alkoholtupfer", "18G-Kanüle", "Nadelabwurfbehälter", "Snaptile", "Hautmarker", "Schere", "Labret 1,2 × 8 mm", "Kugelgreifer"],
      schritte: [
        "Das Ohrläppchen mit dem Alkoholtupfer abwischen und kurz trocknen lassen (Schritt 8), dann Ein- und Austrittsstelle markieren (Schritt 9), nicht mehr darüber wischen, auch nicht mit Alkohol (Schritt 9a), und die Markierung prüfen (Schritt 10).",
        "Klemme anlegen, die Markierung liegt im Fenster (Schritt 11).",
        "Sauber und kontrolliert in die sichtbare Seite stechen, also von vorn, wo später die Kugel sitzt (Schritt 12).",
        "Stahlnadel herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; der Kunststoffüberzug bleibt im Stichkanal (Schritte 13 und 13a).",
        "Den grünen Ansatz der Kanüle mit der Schere abschneiden, sodass nur das transparente Röhrchen im Stichkanal bleibt, und den Labret nur 2–3 mm hineinstecken (Schritte 14 und 15).",
        "Den Labret durch den Stichkanal drücken, nicht ziehen (Schritt 16). Röhrchen vorsichtig abziehen (Schritt 17).",
        "Kugel greifen und mit dem Kugelgreifer oder mit den Fingern im Handschuh fest aufdrehen; auf der anderen Seite mit dem Finger gegenhalten, damit sich der Stab nicht mitdreht (Schritte 18 und 19).",
        "An verschiedenen Stellen des Ohrläppchens wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Der Austritt liegt höchstens 1 mm neben meiner hinteren Markierung.",
        "Der Stab steht gerade durch das Ohrläppchen, nicht schräg.",
        "Ich habe den Schmuck gedrückt, nicht gezogen.",
        "Die Kugel sitzt fest, und die Platte liegt hinten flach an."
      ]
    },
    {
      id: "stich-upperlobe",
      titel: "Upper Lobe: drei Stiche in einer Reihe (Pflicht, bevor du dieses Piercing am Menschen stichst)",
      modul: 8,
      clip: "labor-upper-lobe",
      clipText: "Drei Upper-Lobe-Punkte in gleichem Abstand anzeichnen, nachmessen und nacheinander stechen.",
      material: ["Silikonohr", "Alkoholtupfer", "drei 18G-Kanülen", "Snaptile", "Hautmarker", "Messschieber oder Lineal", "drei Labrets 1,2 × 8 mm"],
      schritte: [
        "Die Stelle mit dem Alkoholtupfer reinigen (Schritt 8). Drei Punkte im oberen Ohrläppchen in gleichem Abstand anzeichnen und mit dem Messschieber nachmessen. Dann nicht mehr darüber wischen, auch nicht mit Alkohol (Schritt 9a).",
        "Erst wenn die Abstände stimmen: jeden Punkt nach dem Ablauf aus der vorigen Aufgabe stechen und mit einem Labret versehen.",
        "Von vorn ein Foto machen und die Reihe beurteilen."
      ],
      kontrolle: [
        "Die drei Abstände weichen höchstens 1 mm voneinander ab.",
        "Die Reihe folgt einer gleichmäßigen Linie, keiner der Punkte springt heraus.",
        "Jeder Austritt liegt höchstens 1 mm neben der hinteren Markierung."
      ]
    },
    {
      id: "stich-helix",
      titel: "Helix mit Klemmkugelring (BCR) (Pflicht, bevor du dieses Piercing am Menschen stichst)",
      modul: 8,
      clip: "labor-helix",
      clipText: "Helix am Silikonohr stechen und einen Klemmkugelring einsetzen; die Kugel sitzt auf Spannung.",
      material: ["Silikonohr", "Alkoholtupfer", "18G-Kanüle", "Snaptile", "Hautmarker", "Schere", "Klemmkugelring (BCR) 1,2 mm, Innendurchmesser 10 mm", "Ringöffnungszange", "Pinzette"],
      schritte: [
        "Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen, dann die Stelle an der Ohrkante anzeichnen (Datenblatt Helix, Modul 8), nicht mehr darüber wischen, auch nicht mit Alkohol, und mit der Klemme fixieren (Schritte 8, 9, 9a und 11).",
        "Stechen, Stahlnadel herausziehen und sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; Kanülenansatz abschneiden.",
        "Ring mit der Ringöffnungszange vorsichtig öffnen, ein Ende in den Überzug stecken und durch den Stichkanal schieben.",
        "Röhrchen abziehen, den Ring mit der Ringöffnungszange wieder leicht öffnen und die Kugel mit der Pinzette einsetzen. Der Ring hält sie mit seiner Spannung; eine Ringschließzange brauchst du dafür nicht."
      ],
      kontrolle: [
        "Der Ring sitzt rund und ohne Knick; ich habe ihn nicht überdehnt.",
        "Die Kugel sitzt durch die Spannung des Rings fest und fällt beim Drehen nicht heraus.",
        "Der Stichkanal verläuft gerade durch den Knorpel des Silikonohrs."
      ]
    },
    {
      id: "stich-tragus",
      titel: "Tragus mit Labret (Pflicht, bevor du dieses Piercing am Menschen stichst)",
      modul: 8,
      clip: "labor-tragus",
      clipText: "Tragus am Silikonohr: anzeichnen, Snaptile, den Tragus vom Gehörgang wegbiegen, mit 18G von vorn stechen, Nadel heraus und in den Abwurf, Klemme ab, Kanülenansatz abschneiden, Röhrchen hinten ein Stück herausziehen, Labret von hinten durchschieben, Kugel vorn aufdrehen.",
      material: ["Silikonohr", "Handschuhe", "Alkoholtupfer", "18G-Kanüle", "Nadelabwurfbehälter", "Snaptile", "Hautmarker", "Schere", "Labret 1,2 × 8 mm", "Kugelgreifer", "Klemmzange (optional, zum Herausziehen des Röhrchens)"],
      schritte: [
        "Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen, dann die Stelle mitten auf dem Tragus anzeichnen (Datenblatt Tragus, Modul 8), nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Snaptile anlegen, das Fenster liegt auf der Markierung; den Tragus damit leicht vom Gehörgang wegbiegen (Schritt 11).",
        "Mit der 18G-Kanüle sauber und kontrolliert von vorn durch das Fenster stechen, nur so weit, dass die Spitze hinten knapp austritt. So sticht die Nadel nicht ins Ohr (Schritt 12).",
        "Stahlnadel nach vorn herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Vorn den grünen Ansatz mit der Schere abschneiden. Das Röhrchen hinten mit der Klemmzange ein Stück herausziehen, dann hast du mehr Platz. Das Labret nur 2–3 mm von hinten in das Röhrchen stecken; die Platte bleibt hinten am Gehörgang (Schritte 14 und 15). Das Röhrchen darfst du ziehen, den Schmuck schiebst du immer.",
        "Das Labret durchschieben, nicht ziehen. Röhrchen abziehen, die Kugel vorn mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19).",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Die Spitze trat hinten nur knapp aus; ich habe nicht in den Gehörgang gestochen.",
        "Die Kugel sitzt vorn, die Platte hinten am Gehörgang.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen.",
        "Ich habe das Röhrchen gezogen, das Labret aber geschoben."
      ]
    },
    {
      id: "stich-conch",
      titel: "Conch mit Labret (Pflicht, bevor du dieses Piercing am Menschen stichst)",
      modul: 8,
      clip: "labor-conch",
      clipText: "Conch am Silikonohr: innere Ohrmuschel und hinten die Austrittsstelle anzeichnen, Snaptile, mit 18G von vorn gerade nach hinten stechen, Nadel heraus und in den Abwurf, Klemme ab, Kanülenansatz abschneiden, Labret von hinten durchschieben, Kugel vorn aufdrehen.",
      material: ["Silikonohr", "Handschuhe", "Alkoholtupfer", "18G-Kanüle", "Nadelabwurfbehälter", "Snaptile", "Hautmarker", "Schere", "Labret 1,2 × 9 mm", "Kugelgreifer"],
      schritte: [
        "Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen. Dann die Stelle mitten in der inneren Ohrmuschel anzeichnen, in der Mulde vor dem Gehörgang, und hinten am Ohr die Austrittsstelle gegenüber (Datenblatt Conch, Modul 8). Nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Snaptile anlegen, das Fenster liegt genau auf der Markierung (Schritt 11).",
        "Mit der 18G-Kanüle sauber und kontrolliert von vorn gerade nach hinten durch den Knorpel stechen. Beim Kunden liegt hinter dem Ohr der Kopf: nur so weit, dass die Spitze hinten sicher herauskommt (Schritt 12).",
        "Stahlnadel nach vorn herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Vorn den grünen Ansatz mit der Schere abschneiden. Das Ohr leicht nach vorn klappen und das Labret nur 2–3 mm von hinten in das Röhrchen stecken; die Platte bleibt hinten am Ohr (Schritte 14 und 15).",
        "Das Labret durchschieben, nicht ziehen. Röhrchen abziehen, die Kugel vorn mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19).",
        "Wenn du dich bei der inneren Conch sicher fühlst, übe auch die äußere Conch: Du stichst sie genauso, ebenfalls nur mit der Kanüle.",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Ein- und Austritt liegen höchstens 1 mm neben meinen Markierungen.",
        "Ich habe gerade von vorn nach hinten gestochen und nur so weit, dass die Spitze hinten sicher herauskam.",
        "Die Kugel sitzt vorn in der Ohrmuschel, die Platte hinten am Ohr.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen."
      ]
    },
    {
      id: "stich-augenbraue",
      titel: "Augenbraue am Silikon-Übungspad (empfohlen)",
      modul: 8,
      clip: "labor-augenbraue",
      clipText: "Augenbraue: zwei Punkte senkrecht übereinander, etwa 8 mm auseinander, mit dem Snaptile eine kleine Falte anheben, mit 18G von unten nach oben stechen, Nadel heraus und in den Abwurf, Klemme ab, Kanülenansatz abschneiden, Banane von oben durchschieben, untere Kugel aufdrehen.",
      material: ["Silikon-Übungspad (Übungshaut)", "Handschuhe", "Alkoholtupfer", "18G-Kanüle", "Nadelabwurfbehälter", "Snaptile", "Hautmarker", "Lineal oder Messschieber (Lineal nur am Modell; am Kunden der desinfizierte Messschieber)", "Schere", "Banane 1,2 × 12 mm", "Kugelgreifer"],
      schritte: [
        "Beim Kunden stichst du nur im äußeren Drittel der Augenbraue, zur Schläfe hin. Die Brauenhaare nicht rasieren, nur glatt streichen. Am Übungspad: Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen und zwei Punkte senkrecht übereinander anzeichnen, etwa 8 mm auseinander: unten der Einstich, oben der Austritt (Datenblatt Augenbraue, Modul 8). Nachmessen, nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Snaptile anlegen und das Pad damit als kleine Falte leicht anheben; beide Markierungen liegen im Fenster übereinander (Schritt 11).",
        "Mit der 18G-Kanüle sauber und kontrolliert von unten nach oben durch beide Markierungen stechen, bis die Spitze oben herauskommt (Schritt 12).",
        "Stahlnadel nach unten herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Unten den grünen Ansatz mit der Schere abschneiden. Die Banane (die obere Kugel ist schon aufgedreht) nur 2–3 mm von oben in das Röhrchen stecken (Schritte 14 und 15).",
        "Die Banane durchschieben, nicht ziehen; sie schiebt das Röhrchen unten hinaus. Röhrchen abziehen, die untere Kugel mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19). Beim Kunden deckst du beim Kodan das Auge mit einem Tupfer ab.",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Die beiden Punkte liegen senkrecht übereinander, etwa 8 mm auseinander.",
        "Ich habe von unten nach oben gestochen; die Spitze kam oben genau auf der Markierung heraus.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen.",
        "Ich weiß: Beim Kunden nur im äußeren Drittel stechen, die Brauenhaare nicht rasieren und beim Kodan das Auge abdecken."
      ]
    },
    {
      id: "stich-brustwarze",
      titel: "Brustwarze am Silikon-Übungspad (empfohlen)",
      modul: 8,
      clip: "labor-brustwarze",
      clipText: "Brustwarze: zwei Punkte auf gleicher Höhe anzeichnen, Gazeklemme, mit 16G waagerecht durch beide Punkte stechen, Nadel heraus und in den Abwurf, Klemme ab, Kanülenansatz abschneiden, Barbell von der Austrittsseite durchschieben, zweite Kugel aufdrehen, mit Pflaster abkleben.",
      material: ["Silikon-Übungspad (Übungshaut)", "Handschuhe", "Alkoholtupfer", "16G-Kanüle", "Nadelabwurfbehälter", "Gazeklemme", "Hautmarker", "Lineal (nur am Modell; am Kunden der desinfizierte Messschieber)", "Schere", "Barbell 1,6 × 16 mm", "Kugelgreifer", "Steriles Pflaster"],
      schritte: [
        "Beim Kunden macht er den Oberkörper frei, und du zeichnest an der Basis der Brustwarze an, dort, wo sie in den Warzenhof übergeht. Es gibt Schlupfwarzen (Hohlwarzen), die nach innen gezogen sind. Man kann versuchen, sie vorsichtig herauszudrücken. Als Anfänger gehören Schlupfwarzen aber zu Gruppe B. Normale Brustwarzen stichst du wie beschrieben. Am Übungspad: Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen, einen Punkt links und einen rechts auf gleicher Höhe anzeichnen (Datenblatt Brustwarze, Modul 8), nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Die Gazeklemme über beide Punkte anlegen; am Pad hebst du damit eine Falte an, so wie später die Brustwarze (Schritt 11).",
        "Mit der 16G-Kanüle sauber und kontrolliert waagerecht durch beide Punkte stechen (Schritt 12). Die Stichrichtung (von außen oder von innen) ist nicht entscheidend. Wichtig ist, dass die Nadel waagerecht genau durch beide Punkte geht. Stich von der Seite, die du besser siehst.",
        "Stahlnadel zur Einstichseite herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Auf der Einstichseite den grauen Ansatz mit der Schere abschneiden. Den Barbell (auf dieser Seite ist die Kugel schon drauf) nur 2–3 mm von der Austrittsseite in das Röhrchen stecken (Schritte 14 und 15).",
        "Den Barbell nachschieben, nicht ziehen; er schiebt das Röhrchen auf der Einstichseite hinaus. Röhrchen abziehen, die zweite Kugel mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19). Zum Schluss mit einem sterilen Pflaster abkleben (Schritt 22).",
        "Wiederholen, bis du dich sicher fühlst. Wenn du kannst, stich deine erste Brustwarze am Praxistag unter Aufsicht. Ohne Praxistag empfehlen wir, am Pad besonders gründlich zu üben. Einen Praxistag kannst du nach dem Kurs dazubuchen: Auf der Abschluss-Seite bekommst du ihn als Absolvent zum Exklusivpreis."
      ],
      kontrolle: [
        "Beide Punkte liegen auf gleicher Höhe, der Stichkanal verläuft waagerecht.",
        "Ein- und Austritt liegen höchstens 1 mm neben meinen Markierungen.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen.",
        "Der Barbell hat Überlänge für die Schwellung."
      ]
    },
    {
      id: "stich-schmuck",
      titel: "Schmuck sichern und wechseln",
      modul: 7,
      clip: "labor-schmuck",
      clipText: "Kugel mit dem Kugelgreifer aufdrehen und mit dem Finger gegenhalten, Klemmkugelring öffnen und die Kugel mit der Pinzette einsetzen, Schmuck am Silikonohr wechseln.",
      material: ["Silikonohr mit gestochenen Kanälen", "Kugelgreifer", "Ringöffnungszange", "Pinzette", "Übungsschmuck"],
      schritte: [
        "Eine Kugel mit dem Kugelgreifer aufnehmen und auf den Stab drehen; auf der anderen Seite mit dem Finger gegenhalten, damit sich der Stab nicht mitdreht.",
        "Einen Klemmkugelring mit der Ringöffnungszange leicht öffnen, die Kugel herausnehmen und mit der Pinzette wieder einsetzen. Der Ring hält sie mit seiner Spannung.",
        "In einem fertigen Stichkanal den Labret gegen einen BCR tauschen und zurück.",
        "Merke dir: Beim echten Kunden wird der Ersteinsatz erst nach vollständiger Abheilung gewechselt (Modul 10)."
      ],
      kontrolle: [
        "Keine Kugel ist mir heruntergefallen oder weggesprungen.",
        "Der Ring ist rund und die Kugel sitzt fest in der Lücke.",
        "Ich kann erklären, warum der Ersteinsatz beim Kunden nicht früh gewechselt wird."
      ]
    },
    {
      id: "stich-ablauf",
      titel: "Der ganze Ablauf in Echtzeit",
      modul: 9,
      clip: "labor-ablauf",
      clipText: "Der komplette Ablauf am Silikonohr, vom Arbeitsplatz bis zu den Pflegehinweisen, in normaler Geschwindigkeit.",
      material: ["Übungsset komplett", "eine zweite Person als „Kunde“", "Einverständniserklärung und Pflegehinweise (Vorlagen)"],
      schritte: [
        "Spiele den Ablauf aus Modul 9 von Schritt 4 bis 26 durch, mit den Ergänzungen 4a, 8a, 9a, 13a: Die zweite Person füllt die Einverständniserklärung aus, du bereitest den Arbeitsplatz vor.",
        "Gestochen wird ins Silikonohr, das neben der Person liegt; alles andere (Gespräch, Markierung zeigen, Pflegehinweise) machst du mit ihr.",
        "Lass die Person auf die Uhr schauen und am Ende sagen, was ihr aufgefallen ist."
      ],
      kontrolle: [
        "Ich habe keinen Schritt ausgelassen und die Reihenfolge eingehalten.",
        "Ich habe zwischendurch nach dem Befinden gefragt (Kreislauf).",
        "Die Pflegehinweise habe ich mündlich erklärt und schriftlich mitgegeben."
      ]
    },
    {
      id: "stich-nostril",
      titel: "Nostril an der Silikonnase (Pflicht, bevor du dieses Piercing am Menschen stichst)",
      modul: 8,
      clip: "labor-nostril",
      clipText: "Nostril an der Silikonnase: anzeichnen, Snaptile, mit 18G von außen stechen, Nadel heraus und in den Abwurf, Klemme ab, Kanülenansatz abschneiden, Labret von innen durchschieben, Kugel außen aufdrehen.",
      material: ["Im Paket Komplett im Übungsset; in den Paketen Basis und Praxis besorgst du das Modell selbst, wenn du dieses Piercing stechen willst. Die Animation zeigt dir den Ablauf. Am Menschen stichst du dieses Piercing aber erst, wenn du es am passenden Modell geübt hast (Ausnahme: am Praxistag unter Aufsicht des Ausbilders).", "Silikonnase", "Handschuhe", "Alkoholtupfer", "18G-Kanüle", "Nadelabwurfbehälter", "Snaptile", "Hautmarker", "Schere", "Labret 1,2 × 7 mm", "Kugelgreifer"],
      schritte: [
        "Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen, dann die Stelle am Nasenflügel anzeichnen (Datenblatt Nostril, Modul 8), nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Snaptile anlegen, das Fenster liegt auf der Markierung; den Nasenflügel damit leicht nach oben biegen (Schritt 11).",
        "Mit der 18G-Kanüle sauber und kontrolliert von außen durch das Fenster stechen; die Spitze kommt innen im Nasenloch heraus (Schritt 12).",
        "Stahlnadel nach außen herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Außen den grünen Ansatz mit der Schere abschneiden. Das Labret nur 2–3 mm von innen, aus dem Nasenloch, in das Röhrchen stecken; die Platte bleibt innen (Schritte 14 und 15).",
        "Das Labret durchschieben, nicht ziehen. Röhrchen abziehen, die Kugel außen mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19).",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Die Kugel sitzt außen, die Platte innen im Nasenloch.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen.",
        "Ich habe das Labret durchgeschoben, nicht gezogen.",
        "Der Stab hat Überlänge für die Schwellung."
      ]
    },
    {
      id: "stich-septum",
      titel: "Septum an der Silikonnase (Pflicht, bevor du dieses Piercing am Menschen stichst)",
      modul: 8,
      clip: "labor-septum",
      clipText: "Septum an der Silikonnase: Sweet Spot ertasten und anzeichnen, Septumzange, mit 18G von rechts nach links stechen, Nadel heraus und in den Abwurf, Zange ab, Kanülenansatz abschneiden, Hufeisen von der Austrittsseite durchschieben, zweite Kugel aufdrehen.",
      material: ["Im Paket Komplett im Übungsset; in den Paketen Basis und Praxis besorgst du das Modell selbst, wenn du dieses Piercing stechen willst. Die Animation zeigt dir den Ablauf. Am Menschen stichst du dieses Piercing aber erst, wenn du es am passenden Modell geübt hast (Ausnahme: am Praxistag unter Aufsicht des Ausbilders).", "Silikonnase", "Handschuhe", "Alkoholtupfer", "18G-Kanüle", "Nadelabwurfbehälter", "Septumzange", "Hautmarker", "Schere", "Hufeisen 1,2 mm, Innendurchmesser 8 mm", "Kugelgreifer"],
      schritte: [
        "Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen. Den Sweet Spot ertasten, die dünne Stelle zwischen dem Knorpel der Nasenscheidewand und der Nasenspitze, und anzeichnen (Datenblatt Septum, Modul 8). Nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Die Septumzange gerade in den Sweet Spot anlegen, das Fenster liegt genau auf der dünnen Stelle (Schritt 11).",
        "Mit der 18G-Kanüle sauber und kontrolliert von rechts nach links durch das Fenster stechen (Schritt 12).",
        "Stahlnadel zur Einstichseite herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Septumzange abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Auf der Einstichseite den grünen Ansatz mit der Schere abschneiden. Am Hufeisen ist auf einer Seite schon eine Kugel drauf: das freie Ende nur 2–3 mm von der Austrittsseite in das Röhrchen stecken (Schritte 14 und 15).",
        "Das Hufeisen durch den Stichkanal schieben, nicht ziehen; das Röhrchen geht auf der Einstichseite hinaus. Röhrchen abziehen und die zweite Kugel mit dem Kugelgreifer aufdrehen (Schritte 16 bis 19). Die Kugeln zeigen nach unten.",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Der Stichkanal liegt im Sweet Spot, nicht im Knorpel.",
        "Ich habe gerade von rechts nach links gestochen.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Septumzange abgenommen.",
        "Das Hufeisen sitzt, die Kugeln zeigen nach unten."
      ]
    },
    {
      id: "stich-labret",
      titel: "Labret am Silikonmund (empfohlen)",
      modul: 8,
      clip: "labor-labret",
      clipText: "Labret am Silikonmund: mittig unter der Unterlippe anzeichnen, Snaptile, mit 18G von außen in den Mund stechen, Nadel heraus und in den Abwurf, Klemme ab, Labret mit etwa 4 mm Überlänge von innen durchschieben, Kugel außen aufdrehen.",
      material: ["Im Paket Komplett im Übungsset; in den Paketen Basis und Praxis besorgst du das Modell selbst, wenn du dieses Piercing üben willst. Die Animation zeigt dir den Ablauf. Übung am Modell ist hier empfohlen, aber keine Pflicht: Wenn du dafür noch Übung willst, hol dir das passende Modell dazu.", "Silikonmund", "Handschuhe", "Alkoholtupfer", "18G-Kanüle", "Nadelabwurfbehälter", "Snaptile", "Hautmarker", "Schere", "Labret 1,2 × 10 mm (etwa 4 mm Überlänge)", "Kugelgreifer"],
      schritte: [
        "Beim Kunden spült er vorher 1 Minute mit Chlorhexamed, und du tupfst die Innenseite mit einem sterilen Tupfer trocken. Außen die Haut mit dem Alkoholtupfer reinigen, innen im Mund nicht. Dann die Stelle mittig unter der Unterlippe anzeichnen, mit mehr als 3 mm Abstand zum Lippenrot (Datenblatt Labret, Modul 8), nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Snaptile anlegen, das Fenster liegt auf der Markierung (Schritt 11).",
        "Mit der 18G-Kanüle sauber und kontrolliert von außen durch das Fenster in den Mund stechen. Dahinter liegt das Zahnfleisch (Schritt 12).",
        "Stahlnadel nach außen herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Außen den grünen Ansatz mit der Schere abschneiden. Das Labret mit etwa 4 mm Überlänge nur 2–3 mm von innen aus dem Mund in das Röhrchen stecken; die Platte bleibt innen (Schritte 14 und 15).",
        "Das Labret durchschieben, nicht ziehen. Röhrchen abziehen, die Kugel außen mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19).",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Die Markierung liegt mittig und mehr als 3 mm vom Lippenrot entfernt.",
        "Die Kugel sitzt außen, die Platte innen im Mund.",
        "Ich habe ein Labret mit etwa 4 mm Überlänge gewählt, weil die Lippe stark anschwellen kann.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen."
      ]
    },
    {
      id: "stich-medusa",
      titel: "Medusa, Monroe und Madonna am Silikonmund (empfohlen)",
      modul: 8,
      clip: "labor-medusa",
      clipText: "Medusa am Silikonmund: mittig im Philtrum anzeichnen, Snaptile, mit 18G von außen in den Mund stechen, Nadel heraus und in den Abwurf, Klemme ab, Kanülenansatz abschneiden, Labret mit etwa 4 mm Überlänge von innen durchschieben, Kugel außen aufdrehen. Monroe und Madonna genauso, nur seitlich versetzt.",
      material: ["Im Paket Komplett im Übungsset; in den Paketen Basis und Praxis besorgst du das Modell selbst, wenn du diese Piercings üben willst. Die Animation zeigt dir den Ablauf. Übung am Modell ist hier empfohlen, aber keine Pflicht: Wenn du dafür noch Übung willst, hol dir das passende Modell dazu.", "Silikonmund", "Handschuhe", "Alkoholtupfer", "Steriler Tupfer", "18G-Kanülen (je Piercing eine)", "Nadelabwurfbehälter", "Snaptile", "Hautmarker", "Schere", "Labrets 1,2 × 10 mm (je Piercing eins)", "Kugelgreifer"],
      schritte: [
        "Beim Kunden spült er vorher 1 Minute mit Chlorhexamed, und du tupfst die Innenseite der Lippe mit einem sterilen Tupfer trocken; innen kein Alkoholtupfer. Prüf innen das Lippenbändchen: Ist es im Weg, lehnst du ab. Außen die Haut mit dem Alkoholtupfer reinigen. Dann die Stelle mittig im Philtrum anzeichnen, der Rinne zwischen Nase und Oberlippe, mit mehr als 3 mm Abstand zum Lippenrot (Datenblatt Labret, Modul 8). Nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10).",
        "Snaptile anlegen, das Fenster liegt auf der Markierung; die Oberlippe damit leicht nach vorn ziehen, weg von den Zähnen (Schritt 11).",
        "Mit der 18G-Kanüle sauber und kontrolliert von außen durch das Fenster in den Mund stechen. Dahinter liegen Zähne und Zahnfleisch (Schritt 12).",
        "Stahlnadel nach außen herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Außen den grünen Ansatz mit der Schere abschneiden. Das Labret mit etwa 4 mm Überlänge nur 2–3 mm von innen aus dem Mund in das Röhrchen stecken; die Platte bleibt innen (Schritte 14 und 15).",
        "Das Labret durchschieben, nicht ziehen. Röhrchen abziehen, die Kugel außen mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19).",
        "Danach Monroe und Madonna üben, jedes mit neuer Kanüle und neuem Labret: Du stichst sie genauso, nur seitlich versetzt, etwa über dem Eckzahn, zwischen Philtrum und Mundwinkel, mit demselben Abstand zum Lippenrot. Monroe sitzt auf der linken Gesichtsseite, Madonna auf der rechten.",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Die Medusa sitzt mittig im Philtrum, mehr als 3 mm vom Lippenrot entfernt.",
        "Monroe und Madonna sitzen etwa über dem Eckzahn, mit demselben Abstand zum Lippenrot.",
        "Die Kugel sitzt außen, die Platte innen; ich habe etwa 4 mm Überlänge gewählt.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen."
      ]
    },
    {
      id: "stich-zunge",
      titel: "Zunge an der Silikonzunge (empfohlen)",
      modul: 8,
      clip: "labor-zunge",
      clipText: "Zunge am Silikonmodell: Punkt mittig anzeichnen, Gazeklemme, mit 16G von unten vor dem Zungenbändchen stechen, Nadel heraus und in den Abwurf, Klemme ab, Barbell (mindestens 19 mm, wir nehmen 20 mm) von unten durchschieben, Kugel oben aufdrehen.",
      material: ["Im Paket Komplett im Übungsset; in den Paketen Basis und Praxis besorgst du das Modell selbst, wenn du dieses Piercing üben willst. Die Animation zeigt dir den Ablauf. Übung am Modell ist hier empfohlen, aber keine Pflicht: Wenn du dafür noch Übung willst, hol dir das passende Modell dazu.", "Silikonzunge", "Handschuhe", "Steriler Tupfer", "16G-Kanüle", "Nadelabwurfbehälter", "Gazeklemme", "Hautmarker", "Schere", "Barbell Titan 1,6 × 20 mm (mindestens 19 mm)", "Kugelgreifer"],
      schritte: [
        "Beim Kunden spült er zuerst 1 Minute mit Chlorhexamed, danach tupfst du die Zunge mit einem sterilen Tupfer trocken; an der Zunge kein Alkoholtupfer und kein Kodan. Am Modell tupfst du sie nur trocken. Dann einen Punkt mittig auf die Zunge zeichnen, etwa 1,5–2 cm hinter der Zungenspitze (Datenblatt Zunge, Modul 8). Nur dieser Punkt oben wird markiert; den Einstich unten zeichnest du nicht an. Die Markierung prüfen (Schritte 9 und 10).",
        "Die Gazeklemme auf den Punkt anlegen, oben und unten mittig (Schritt 11).",
        "Mit der 16G-Kanüle von unten sauber und kontrolliert, leicht schräg nach oben stechen: Der Einstich liegt unten mittig vor dem Zungenbändchen, zwischen den beiden Venen, die Spitze kommt oben genau auf dem Punkt heraus (Schritt 12).",
        "Stahlnadel nach unten herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Unten den grauen Ansatz mit der Schere abschneiden. Den Barbell (mindestens 19 mm, wir nehmen 20 mm; die untere Kugel ist schon drauf) nur 2–3 mm von unten in das Röhrchen stecken (Schritte 14 und 15).",
        "Den Barbell von unten durchschieben, nicht ziehen; er schiebt das Röhrchen oben hinaus. Röhrchen abnehmen, oben die Kugel aufdrehen und unten mit dem Finger gegenhalten (Schritte 16 bis 19).",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Ich habe von unten nach oben gestochen, das Zungenbändchen ist unverletzt.",
        "Die Spitze kam oben genau auf dem Punkt heraus.",
        "Der Barbell ist mindestens 19 mm lang.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen."
      ]
    },
    {
      id: "stich-bauchnabel",
      titel: "Bauchnabel am Silikon-Bauchnabel (empfohlen)",
      modul: 8,
      clip: "labor-bauchnabel",
      clipText: "Bauchnabel am Silikonmodell: zwei Punkte anzeichnen, Gazeklemme, mit 16G von oben nach unten stechen, Nadel heraus und in den Abwurf, Klemme ab, Banane von unten durchschieben, obere Kugel aufdrehen, mit Pflaster abkleben.",
      material: ["Im Paket Komplett im Übungsset; in den Paketen Basis und Praxis besorgst du das Modell selbst, wenn du dieses Piercing üben willst. Die Animation zeigt dir den Ablauf. Übung am Modell ist hier empfohlen, aber keine Pflicht: Wenn du dafür noch Übung willst, hol dir das passende Modell dazu.", "Silikon-Bauchnabel", "Handschuhe", "Alkoholtupfer", "16G-Kanüle", "Nadelabwurfbehälter", "Gazeklemme", "Hautmarker", "Lineal (nur am Modell; am Kunden der desinfizierte Messschieber)", "Schere", "Banane 1,6 × 14 mm", "Kugelgreifer", "Steriles Pflaster"],
      schritte: [
        "Ein- und Austrittsstelle mit dem Alkoholtupfer reinigen. Einen Punkt oben im Nabel und einen zweiten 1 cm darüber anzeichnen, gerade auf der Körpermitte (Datenblatt Bauchnabel, Modul 8), nicht mehr darüber wischen, auch nicht mit Alkohol, und die Markierung prüfen (Schritte 8, 9, 9a und 10). Beim Kunden zeichnest du im Stehen an und stichst im Liegen.",
        "Gazeklemme über beide Punkte anlegen (Schritt 11).",
        "Mit der 16G-Kanüle sauber und kontrolliert von oben nach unten durch beide Punkte stechen, bis die Spitze im Nabel herauskommt (Schritt 12).",
        "Stahlnadel nach oben herausziehen und in derselben Bewegung sofort in den Abwurfbehälter, erst dann die Klemme abnehmen; das Röhrchen bleibt im Stichkanal (Schritte 13 und 13a).",
        "Oben den grauen Ansatz mit der Schere abschneiden. Die Banane nur 2–3 mm von unten, aus dem Nabel, in das Röhrchen stecken; die untere Kugel ist schon drauf (Schritte 14 und 15).",
        "Die Banane durchschieben, nicht ziehen. Röhrchen abziehen, die obere Kugel mit dem Kugelgreifer aufdrehen und dabei auf der anderen Seite mit dem Finger gegenhalten (Schritte 16 bis 19). Zum Schluss mit einem sterilen Pflaster abkleben (Schritt 22).",
        "Wiederholen, bis du dich sicher fühlst."
      ],
      kontrolle: [
        "Beide Punkte liegen gerade auf der Körpermitte, 1 cm auseinander.",
        "Ich habe von oben nach unten gestochen; die Spitze kam im Nabel heraus.",
        "Ich habe die Stahlnadel herausgezogen und sofort in den Abwurf geworfen, erst danach die Klemme abgenommen.",
        "Die Banane hat Überlänge für die Schwellung."
      ]
    },
    {
      id: "stich-industrial",
      titel: "Industrial (Gruppe B – erst mit Erfahrung am Menschen): zwei Stichkanäle auf einer Linie",
      modul: 8,
      clip: "labor-industrial",
      clipText: "Industrial am Silikonohr: beide Punkte so anzeichnen, dass ein 38-mm-Barbell gerade hindurchpasst, dann mit 16G stechen.",
      material: ["Silikonohr", "Alkoholtupfer", "zwei 16G-Kanülen", "Nadelabwurfbehälter", "Hautmarker", "Schere", "Barbell 1,6 × 38 mm", "Kugelgreifer"],
      schritte: [
        "Beide Stellen mit dem Alkoholtupfer reinigen (Schritt 8). Dann beide Punkte am oberen Ohrrand anzeichnen (Datenblatt Industrial): nahe dem Kopf und gegenüber am äußeren Rand. Nicht mehr darüber wischen, auch nicht mit Alkohol (Schritt 9a).",
        "Den Barbell probehalber über die Markierungen halten: Er muss beide Punkte gerade verbinden, ohne das Ohr zu verbiegen.",
        "Beide Stellen mit der 16G-Kanüle stechen (Freihand, wie im Datenblatt). Nadeln jeweils sofort entsorgen.",
        "Nach jedem Stich den grauen Ansatz der Kanüle mit der Schere abschneiden, sodass nur das transparente Röhrchen im Stichkanal bleibt.",
        "Den Barbell durch beide Röhrchen schieben; er schiebt sie vor sich her. Jedes Röhrchen abziehen, sobald es heraus ist. Dann die Kugeln mit dem Kugelgreifer greifen und aufdrehen; auf der anderen Seite mit dem Finger gegenhalten."
      ],
      kontrolle: [
        "Der Barbell liegt gerade und drückt die Ohrmuschel nicht zusammen.",
        "Beide Stichkanäle zeigen in dieselbe Richtung; der Stab gleitet ohne Kraft hindurch.",
        "Ich habe vorher geprüft, ob die Markierungen zur Schmucklänge passen."
      ]
    }
  ]
};
