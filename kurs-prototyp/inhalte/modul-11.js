/* Modul 11 – Studio starten (neu, kein Kapitel im Kursbuch). Entwurf; Quellen und offene Punkte siehe KURS-RECHERCHE.md, Abschnitte 3, 4 und 6. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 11,
  titel: "Studio starten",
  quelle: "Ergänzung der Akademie auf Grundlage des Kursbuchs (S. 36–39) und der Merkblätter der Gesundheitsämter",
  entwurf: true,
  ziel: "Du weißt, welche Schritte vor dem Start deines eigenen Piercing-Angebots anstehen: Gewerbe, Gesundheitsamt, Hygieneplan, Dokumentation, Versicherung, Preise und Einkauf.",
  lektionen: [
    {
      titel: "Gewerbe und Behörden",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "In Deutschland gibt es für Piercer keine geregelte Ausbildung und kein offiziell anerkanntes Gütesiegel. Ob und unter welchen Auflagen du Piercings anbieten darfst, entscheiden die Behörden vor Ort. Dieser Kurs zeigt dir, worauf es ankommt; die Klärung vor Ort ersetzt er nicht." },
        { typ: "schritte", punkte: [
          "Gewerbe beim zuständigen Gewerbeamt anmelden.",
          "Das örtliche Gesundheitsamt kontaktieren: Anforderungen an Räume und Hygiene erfragen und nach dem Rahmenhygieneplan für Piercingstudios fragen.",
          "In Niedersachsen gilt für Piercing eine eigene Hygieneverordnung; das Gesundheitsamt überwacht die Studios auf dieser Grundlage. Lies die aktuelle Fassung und lass dir die Anforderungen bestätigen."
        ] }
      ],
      fragen: [
        ["Wo meldest du dein Gewerbe an?", ["Beim zuständigen Gewerbeamt", "Beim Gesundheitsamt", "Bei der Handwerkskammer", "Beim Finanzamt"], "Erster Schritt vor dem Start.", "Entwurf"],
        ["Wen fragst du nach dem Rahmenhygieneplan für dein Studio?", ["Das örtliche Gesundheitsamt", "Das Gewerbeamt", "Die Berufsgenossenschaft", "Die IHK"], "Das Gesundheitsamt kennt die Anforderungen vor Ort.", "S. 36"],
        ["Gibt es in Deutschland eine staatlich geregelte Piercer-Ausbildung?", ["Nein", "Ja, als dreijährige Ausbildung", "Ja, über die Handwerkskammer", "Nur in Niedersachsen"], "Das Zertifikat der Akademie ist ein Teilnahme- und Trainingsnachweis.", "Entwurf"],
        ["Wer überwacht Piercingstudios in Niedersachsen auf Grundlage der Hygieneverordnung?", ["Das Gesundheitsamt", "Das Gewerbeamt", "Die Berufsgenossenschaft", "Die Handwerkskammer"], "Die Hygieneverordnung wird vom Gesundheitsamt überwacht. Das Gewerbeamt ist nur für die Anmeldung zuständig.", "Entwurf"]
      ]
    },
    {
      titel: "Räume planen",
      seite: "S. 25–26, 38",
      inhalt: [
        { typ: "liste", punkte: [
          "Arbeitsplatz baulich oder mindestens durch eine Trennwand vom Wartebereich getrennt, am besten ein eigener Raum.",
          "Handwaschbecken mit fließendem Wasser, Spendern für Desinfektion, Waschlotion und Einmalhandtücher, ohne Handkontakt bedienbar und ohne Spritzer am Arbeitsplatz.",
          "Liege und Möbel mit glatter, abwaschbarer Oberfläche.",
          "Separate Toilette mit Handwaschbecken, Spendern, Abfallbehälter mit Deckel und Hygieneeimer.",
          "Erste-Hilfe-Kasten und Notfallnummern gut sichtbar."
        ] },
        { typ: "grafik", id: "studio3d" },
        { typ: "praxis", text: "Plane Wege: Vom Aufbereitungsplatz (unrein) zum Sterilgutlager (rein) sollen sich saubere und benutzte Instrumente nicht kreuzen." }
      ],
      fragen: [
        ["Wie wird der Arbeitsplatz vom Wartebereich getrennt?", ["Baulich oder mindestens durch eine Trennwand", "Durch einen Vorhang", "Durch eine Markierung am Boden", "Durch einen Paravent mit Stoffbespannung"], "Laut den Merkblättern der Gesundheitsämter.", "S. 26"],
        ["Was gehört an den Handwaschplatz?", ["Spender für Desinfektion, Waschlotion und Einmalhandtücher", "Ein Stück Seife und ein Stoffhandtuch", "Nur ein Desinfektionsspender", "Eine Nagelbürste und ein Handtuch"], "Ohne Handkontakt bedienbar.", "S. 25"],
        ["Welche Oberfläche brauchen Liege und Möbel?", ["Glatt und abwaschbar", "Weich gepolstert mit Stoffbezug", "Unbehandeltes Holz", "Egal, solange sie sauber aussehen"], "Nur so lassen sie sich gründlich reinigen.", "S. 25–26, 38"],
        ["Warum planst du die Wege zwischen Aufbereitungsplatz und Sterilgutlager?", ["Damit sich saubere und benutzte Instrumente nicht kreuzen", "Damit der Kunde bei der Aufbereitung zusehen kann", "Damit der Autoklav nah am Wartebereich steht", "Damit du schneller am Empfang bist"], "Unrein und rein bleiben getrennt.", "S. 25–26, 38"]
      ]
    },
    {
      titel: "Hygieneplan und Dokumentation",
      seite: "S. 36–39, 46–47",
      entwurf: true,
      inhalt: [
        { typ: "liste", titel: "Das führst du schriftlich", punkte: [
          "Rahmenhygieneplan mit Reinigungs- und Desinfektionsplan (mit dem Gesundheitsamt abstimmen)",
          "Sterilgut: jede Charge mit Sterilisierdatum und Chargennummer",
          "Prüfprotokolle des Autoklaven (Tests und Prüfungen nach Anleitung des Geräts und Vorgabe des Gesundheitsamts)",
          "Einverständniserklärungen jedes Kunden, sicher aufbewahrt",
          "Foto-Einwilligungen, bevor du Kundenbilder veröffentlichst"
        ] }
      ],
      fragen: [
        ["Was dokumentierst du für jede Sterilgut-Charge?", ["Sterilisierdatum und Chargennummer", "Nur das Sterilisierdatum", "Den Namen des Kunden", "Die Temperatur des Ultraschallbads"], "So lässt sich jede Charge nachverfolgen.", "S. 46"],
        ["Was gehört in die Dokumentation deines Studios?", ["Hygieneplan, Sterilgut-Chargen, Autoklav-Prüfungen, Einverständniserklärungen", "Nur die Einverständniserklärungen der Kunden", "Nur Rechnungen, Kassenbuch und Steuerunterlagen", "Nur die Prüfprotokolle des Autoklaven"], "Gesundheitsamt und Versicherung wollen im Zweifel alles lückenlos sehen.", "Entwurf"],
        ["Wem legst du die Prüfungen des Autoklavs auf Verlangen vor?", ["Den örtlichen Behörden", "Den Kunden", "Dem Hersteller", "Der Krankenkasse"], "Siehe Modul 5.", "S. 47"]
      ]
    },
    {
      titel: "Versicherung und Preise",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Lass dich zu einer Betriebs- bzw. Berufshaftpflicht für Piercing beraten, bevor du den ersten Kunden stichst." },
        { typ: "liste", titel: "In die Preiskalkulation gehören", punkte: [
          "Material: Schmuck, Kanüle, Einmalmaterial, Pflegemittel",
          "Deine Arbeitszeit, inklusive Beratung, Einverständniserklärung und Aufbereitung",
          "Laufende Kosten: Raum, Geräte, Prüfungen, Versicherung"
        ] }
      ],
      fragen: [
        ["Was solltest du vor dem ersten Kunden klären?", ["Eine Betriebs- bzw. Berufshaftpflicht", "Eine Rechtsschutzversicherung genügt", "Eine Hausratversicherung", "Nichts, die Einverständniserklärung reicht"], "Lass dich beraten.", "Entwurf"],
        ["Was gehört in die Preiskalkulation?", ["Material, Arbeitszeit mit Beratung und Aufbereitung, laufende Kosten", "Nur Schmuck und Kanüle, der Rest ist Gewinn", "Nur die reine Arbeitszeit am Kunden", "Nur Miete und Versicherung des Studios"], "Nur so deckt dein Preis auch Beratung, Aufbereitung und laufende Kosten.", "Entwurf"],
        ["Fall: Du kalkulierst den Preis für ein Helix-Piercing und rechnest nur Schmuck und Kanüle. Was fehlt?", ["Einmalmaterial, Pflegemittel, deine Arbeitszeit und die laufenden Kosten", "Nichts, Schmuck und Kanüle decken den Preis", "Nur die Miete", "Nur die Zeit für den Stich selbst"], "Raum, Geräte, Prüfungen und Versicherung gehören auch in den Preis.", "Entwurf"]
      ]
    },
    {
      titel: "Einkauf",
      seite: "S. 34, 56",
      inhalt: [
        { typ: "liste", punkte: [
          "Ersteinsätze nur aus G23-Titan oder PTFE, mit Materialnachweis des Herstellers. Der Schmuck muss die EU-Grenzwerte für Nickel einhalten.",
          "Desinfektionsmittel aus der VAH-Liste mit nachgewiesener Wirksamkeit.",
          "Kanülen, Klemmen und Verbrauchsmaterial aus dem Fachhandel für medizinischen bzw. Studiobedarf."
        ] },
        { typ: "merke", text: "Kaufe nur bei Händlern, die dir die oben genannten Nachweise liefern: Materialnachweis für Ersteinsätze, VAH-Listung für Desinfektionsmittel, sterile Einzelverpackung für Kanülen." },
        { typ: "praxis", text: "Eine fertige Materialliste mit Mengen (Starterpaket der Akademie und Silikon-Übungsmodelle) bekommst du auf der Abschluss-Seite „Abschluss: Materialliste und Angebot“; sie öffnet sich, sobald du die Prüfungssimulation bestanden hast. Dort stehen auch die Shops, bei denen wir einkaufen: Youlindo (Partner-Shop der Akademie, www.youlindo.de) für fast alles und Murostar (www.murostar.com) für Nadeln bzw. Kanülen, Schmuck und Schmuckdisplays. Instrumententrays und Kochsalzlösung kaufst du woanders. Mit den Silikon-Übungsmodellen übst du so lange, bis du dich sicher fühlst." }
      ],
      fragen: [
        ["Welche Ersteinsätze kaufst du ein?", ["G23-Titan oder PTFE mit Materialnachweis", "316L, weil er günstiger ist", "Zirkon-Gold-Titan", "303er Stahl"], "Siehe Modul 6.", "S. 56"],
        ["Welche Desinfektionsmittel kaufst du?", ["Produkte aus der VAH-Liste mit nachgewiesener Wirksamkeit", "Produkte mit möglichst hohem Alkoholgehalt", "Haushaltsreiniger mit Chlor", "Beliebige Mittel aus dem Drogeriemarkt"], "Siehe Modul 5.", "S. 34"],
        ["Wo kaufst du Kanülen, Klemmen und Verbrauchsmaterial?", ["Im Fachhandel für medizinischen bzw. Studiobedarf", "Im Baumarkt", "Auf einem beliebigen Online-Marktplatz ohne Nachweise", "Im Drogeriemarkt"], "Dort bekommst du die nötigen Nachweise, zum Beispiel die sterile Einzelverpackung der Kanülen.", "S. 34, 56"]
      ]
    },
    {
      titel: "Regeln für dein Studio",
      seite: "Modul 2 und 8",
      inhalt: [
        { typ: "liste", punkte: [
          "Vor jedem Piercing eine schriftliche Einverständniserklärung (Modul 2).",
          "Alter prüfen (Modul 2): Die Akademie empfiehlt Ohrlöcher (Lobe) ab 10, andere Piercings ab 14, Knorpel, Brust und Intim ab 18 Jahren; unter 18 nur mit schriftlicher Einwilligung der Erziehungsberechtigten. Ab welchem Alter du stichst, entscheidest du für dein Studio selbst.",
          "Keine Heilversprechen und keine Werbung damit.",
          "Piercings, die du nicht sicher beherrschst, lehnst du ab; Piercings mit „Nicht durchführen“ stichst du nie (Modul 8).",
          "Bei Komplikationen verweist du den Kunden an einen Arzt."
        ] }
      ],
      fragen: [
        ["Was tust du mit einem Piercing, das du nicht sicher beherrschst?", ["Ich lehne es ab", "Ich steche es mit Nadelauffangrohr", "Ich steche es nach einem Video", "Ich steche es freihand"], "Sicherheit des Kunden geht vor.", "S. 91–93"],
        ["Was machst du mit Piercings, die mit „Nicht durchführen“ markiert sind?", ["Ich steche sie nie", "Ich steche sie nur bei Stammkunden", "Ich steche sie mit Betäubung", "Ich steche sie nach schriftlicher Einwilligung"], "Gefahr einer ernsthaften Schädigung.", "S. 103–110"],
        ["Ersetzt das Zertifikat der Akademie eine behördliche Erlaubnis?", ["Nein, es ist ein Teilnahme- und Trainingsnachweis", "Ja, in Niedersachsen", "Ja, zusammen mit der Gewerbeanmeldung", "Ja, es ist staatlich anerkannt"], "Gewerbeamt und Gesundheitsamt entscheiden.", "Akademie"],
        ["Wann veröffentlichst du Fotos von Kundenpiercings?", ["Erst nach schriftlicher Einwilligung", "Sofort, wenn das Gesicht nicht zu sehen ist", "Nach mündlicher Zustimmung", "Nach Ablauf der Widerrufsfrist"], "Siehe Modul 2.", "S. 1"],
        ["Fall: Ein 16-Jähriger kommt allein und möchte ein Piercing. Was tust du?", ["Ohne schriftliche Einwilligung der Erziehungsberechtigten stichst du nicht", "Du stichst, wenn er seinen Ausweis zeigt", "Du stichst ein Lobe, das ist immer erlaubt", "Du stichst, wenn er die Einverständniserklärung selbst unterschreibt"], "Unter 18 nur mit schriftlicher Einwilligung der Erziehungsberechtigten; Knorpel, Brust und Intim empfiehlt die Akademie erst ab 18 (Modul 2).", "Modul 2 und 8"]
      ]
    }
  ],
  uebung: [
    "Notiere die Kontaktdaten deines Gewerbeamts und deines Gesundheitsamts.",
    "Stelle eine Liste der Unterlagen zusammen, die du dem Gesundheitsamt vorlegen würdest.",
    "Kalkuliere den Preis für ein Helix-Piercing mit allen Kosten."
  ]
});
