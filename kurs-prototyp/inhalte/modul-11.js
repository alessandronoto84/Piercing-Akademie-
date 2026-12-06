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
        { typ: "praxis", text: "Plane Wege (nur bei Mehrweg-Instrumenten): Vom Aufbereitungsplatz (unrein) zum Sterilgutlager (rein) sollen sich saubere und benutzte Instrumente nicht kreuzen." }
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
          "Prüfprotokolle des Autoklaven (nur wenn du selbst autoklavierst; Tests und Prüfungen nach Anleitung des Geräts und Vorgabe des Gesundheitsamts)",
          "Einverständniserklärungen jedes Kunden, sicher aufbewahrt (bei Minderjährigen mindestens 10 Jahre)",
          "Foto-Einwilligungen, bevor du Kundenbilder veröffentlichst"
        ] }
      ],
      fragen: [
        ["Was dokumentierst du für jede Sterilgut-Charge?", ["Sterilisierdatum und Chargennummer", "Nur das Sterilisierdatum", "Den Namen des Kunden", "Die Temperatur des Ultraschallbads"], "So lässt sich jede Charge nachverfolgen.", "S. 46"],
        ["Was gehört in die Dokumentation deines Studios?", ["Hygieneplan, Sterilgut-Chargen, Autoklav-Prüfungen (nur wenn du selbst autoklavierst), Einverständniserklärungen", "Nur die Einverständniserklärungen der Kunden", "Nur Rechnungen, Kassenbuch und Steuerunterlagen", "Nur die Prüfprotokolle des Autoklaven"], "Gesundheitsamt und Versicherung wollen im Zweifel alles lückenlos sehen.", "Entwurf"],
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
          "Deine Arbeitszeit, inklusive Beratung, Einverständniserklärung und Aufbereitung (nur bei Mehrweg-Instrumenten)",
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
        { typ: "liste", titel: "Vorschau: Starterpaket der Akademie", punkte: [
          "Kanülen: 50 × 18G und 50 × 16G, dazu 50 Snaptiles und 1 Nadelauffangrohr. 14G brauchst du am Anfang nicht.",
          "Werkzeug: 5 sterile Einweg-Gazeklemmen (Zunge, Bauchnabel, Brustwarze, Christina), 2 sterile Einweg-Septumzangen, 2 Klemmzangen (optional), Schere, Kugelgreifer (2, 3, 4 und 5 mm), Messschieber aus Edelstahl, Ringöffnungs- und Ringschließzange, Einführhilfen 1,2 und 1,6 mm. Kugelgreifer, Messschieber, Klemmzangen und Ringzangen haben keinen Blutkontakt: wiederverwendbar, nach jedem Kunden reinigen und desinfizieren. Das gilt auch für die Pinzette für Klemmkugelringe, die du dazukaufst. Schere, Nadelauffangrohr und Einführhilfen haben Blutkontakt: Am Kunden nimmst du sie steril (Einweg). Gazeklemmen und Septumzangen bei Bedarf nachkaufen.",
          "Einmalmaterial: 100 Paar sterile Einmalhandschuhe, 50 sterile Einmal-Hautmarker (einer pro Kunde), 50 Einmal-Instrumententrays, Alkoholtupfer, Einmalunterlagen, Liegenüberzüge, sterile Pflaster.",
          "Desinfektion und Pflege: Kodan, Flächen- und Instrumentendesinfektion, 20 × sterile Kochsalzlösung, Nadelabwurfbehälter.",
          "Ersteinsätze, steril, aus Titan oder PTFE: Labrets 1,2 mm (7 bis 12 mm), Barbells 1,2 und 1,6 mm (Zunge: Titan 1,6 × 20 mm), Bananen 1,2 und 1,6 mm (1,6 mm in 14 und 18 mm), Hufeisen 1,2 mm (6, 8 und 9 mm), 4 Klemmkugelringe 1,2 mm mit 10 mm Innendurchmesser (Helix), dazu Kugeln aus Titan.",
          "Silikon-Übungsmodelle: Ohr und Nase (Pflicht zum Üben); Mund, Zunge, Bauchnabel und ein Silikon-Übungspad (Übungshaut) für Augenbraue und Brustwarze sind optional.",
          "Außerdem: Handspiegel, Haargummis und Haarklammern, Taschenlampe (idealerweise mit Grünlicht)."
        ] },
        { typ: "praxis", text: "Oben siehst du schon jetzt eine Vorschau des Starterpakets. Die vollständige Materialliste mit Mengen und das Angebot zum Paketwechsel stehen auf der Abschluss-Seite „Abschluss: Materialliste und Angebot“; sie öffnet sich, sobald du die Prüfungssimulation bestanden hast. Dort stehen auch die Shops, bei denen wir einkaufen: Youlindo (Partner-Shop der Akademie, www.youlindo.de) für fast alles und Murostar (www.murostar.com) für Nadeln bzw. Kanülen, Schmuck und Schmuckdisplays. Instrumententrays und Kochsalzlösung gibt es bei verschiedenen Händlern günstig; vergleiche die Preise selbst. Am Silikonohr und an der Silikonnase übst du so lange, bis du dich sicher fühlst; die anderen Modelle und das Übungspad sind optional. Die Silikonmodelle sind im Starterpaket und im Übungsset (Paket Komplett) enthalten. Ohne beides besorgst du sie selbst." }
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
          "Alter prüfen (Modul 2): Die Akademie empfiehlt Ohrlöcher (Lobe) ab 10, andere Piercings ab 14, Knorpel, Brust und Intim ab 18 Jahren; unter 18 nur mit schriftlicher Einwilligung der Erziehungsberechtigten, und ein Erziehungsberechtigter ist persönlich dabei und unterschreibt vor Ort. Ab welchem Alter du stichst, entscheidest du für dein Studio selbst.",
          "Keine Heilversprechen und keine Werbung damit.",
          "Piercings, die du nicht sicher beherrschst, lehnst du ab: Als Anfänger stichst du nur Gruppe A, Gruppe C lehnst du ab; Piercings mit „Nicht durchführen“ (Gruppe D) stichst du nie (Modul 8).",
          "Bei Komplikationen verweist du den Kunden an einen Arzt."
        ] }
      ],
      fragen: [
        ["Was tust du mit einem Piercing, das du nicht sicher beherrschst?", ["Ich lehne es ab", "Ich steche es mit Nadelauffangrohr", "Ich steche es nach einem Video", "Ich steche es freihand"], "Sicherheit des Kunden geht vor.", "S. 91–93"],
        ["Was machst du mit Piercings, die mit „Nicht durchführen“ markiert sind?", ["Ich steche sie nie", "Ich steche sie nur bei Stammkunden", "Ich steche sie mit Betäubung", "Ich steche sie nach schriftlicher Einwilligung"], "Gefahr einer ernsthaften Schädigung.", "S. 103–110"],
        ["Ersetzt das Zertifikat der Akademie eine behördliche Erlaubnis?", ["Nein, es ist ein Teilnahme- und Trainingsnachweis", "Ja, in Niedersachsen", "Ja, zusammen mit der Gewerbeanmeldung", "Ja, es ist staatlich anerkannt"], "Gewerbeamt und Gesundheitsamt entscheiden.", "Akademie"],
        ["Wann veröffentlichst du Fotos von Kundenpiercings?", ["Erst nach schriftlicher Einwilligung", "Sofort, wenn das Gesicht nicht zu sehen ist", "Nach mündlicher Zustimmung", "Nach Ablauf der Widerrufsfrist"], "Siehe Modul 2.", "S. 1"],
        ["Fall: Ein 16-Jähriger kommt allein und möchte ein Piercing. Was tust du?", ["Du stichst nicht; er kommt mit einem Erziehungsberechtigten wieder, der vor Ort unterschreibt", "Du stichst, wenn er seinen Ausweis zeigt", "Du stichst ein Lobe, das ist immer erlaubt", "Du stichst, wenn er die Einverständniserklärung selbst unterschreibt"], "Unter 18 nur mit schriftlicher Einwilligung der Erziehungsberechtigten, und ein Erziehungsberechtigter ist persönlich dabei; ein mitgebrachter Zettel genügt nicht. Knorpel, Brust und Intim empfiehlt die Akademie erst ab 18 (Modul 2).", "Modul 2 und 8"]
      ]
    },
    {
      titel: "Wie geht es nach dem Kurs weiter?",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Hier siehst du die nächsten Schritte nach dem Kurs. Die Kosten sind grobe Richtwerte; was in deinem Bundesland gilt, klärst du mit den Behörden vor Ort." },
        { typ: "liste", titel: "Womit du anfängst", punkte: [
          "Nur Gruppe A aus Modul 8: zuerst Lobe und Upper Lobe, dann Helix, Tragus und Nostril (Nostril, sobald du es an der Silikonnase geübt hast). Danach empfehlen wir diese Reihenfolge: Conch, Labret, Medusa/Monroe/Madonna, Septum, Augenbraue, Bauchnabel, Zunge und zuletzt Brustwarze.",
          "Im Paket Basis stichst du an Menschen erst, wenn du den Kurs abgeschlossen und an den Silikonmodellen so lange geübt hast, bis du dich sicher fühlst. Für die erste Brustwarze empfehlen wir, vorher am Übungspad zu üben. Einen Praxistag kannst du nach dem Kurs dazubuchen: Auf der Abschluss-Seite bekommst du ihn als Absolvent zum Exklusivpreis.",
          "Ohr- und Nasen-Piercings (Lobe, Upper Lobe, Helix, Tragus, Conch, Nostril, Septum) stichst du am Menschen erst, wenn du sie am passenden Modell geübt hast: am Silikonohr bzw. an der Silikonnase (Ausnahme: am Praxistag unter Aufsicht des Ausbilders). Für Mund (Labret, Medusa, Monroe, Madonna), Zunge, Bauchnabel, Augenbraue und Brustwarze empfehlen wir Übung am Modell bzw. am Übungspad; Pflicht ist sie nicht. Wenn du dafür noch Übung willst, hol dir das passende Modell dazu.",
          "Mit Paket Praxis oder Komplett stichst du zuerst am Praxistag unter Aufsicht; dort gilt die Übungsregel nicht, weil der Ausbilder neben dir steht. Nach dem Praxistag gilt allein wieder die Übungsregel: Ohr- und Nasen-Piercings, die du allein stichst, musst du vorher am passenden Modell geübt haben, auch wenn du sie am Praxistag schon gestochen hast.",
          "Jedes Piercing dokumentieren: Foto, Datum, Abheilung."
        ] },
        { typ: "liste", titel: "Gewerbe anmelden", punkte: [
          "In der Regel gibt es keine besondere Erlaubnispflicht: Die Gewerbeanmeldung beim Gewerbeamt genügt. Sie kostet je nach Stadt etwa 20–60 €."
        ] },
        { typ: "liste", titel: "Gesundheitsamt", punkte: [
          "Vor der Eröffnung Kontakt aufnehmen: Hygieneplan, Hygieneschulung, Abnahme der Räume.",
          "Das Studio wird nach § 36 Infektionsschutzgesetz überwacht, auch unangemeldet.",
          "Die Regeln sind Landesrecht: Lies die Hygieneverordnung deines Bundeslandes.",
          "Frag das Gesundheitsamt: Welche Hygieneschulung oder Sachkunde wird anerkannt? Reichen sterile Einwegware und desinfizierte Mehrweg-Instrumente ohne Blutkontakt, oder gelten strengere Vorgaben (zum Beispiel ein Autoklav)? Welche Anforderungen gelten für Raum und Waschplatz? Wie soll der Hygieneplan aussehen?"
        ] },
        { typ: "liste", titel: "Sachkunde und Hygieneschulung", punkte: [
          "Eine Hygieneschulung ist je nach Land bzw. Gesundheitsamt verlangt oder dringend empfohlen.",
          "Nur falls du Mehrweg-Instrumente mit Blutkontakt selbst aufbereitest (Autoklav), brauchst du in der Regel eine Sachkunde zur Aufbereitung; die Kurse dauern etwa 30–40 Stunden.",
          "Nimmst du für alles mit Blutkontakt sterile Einwegware, entfällt die Sterilisation; Instrumente ohne Blutkontakt reinigst und desinfizierst du nur.",
          "Die Kosten erfragst du beim Anbieter."
        ] },
        { typ: "liste", titel: "Erste Hilfe", punkte: [
          "Ein Erste-Hilfe-Kurs mit 9 Unterrichtseinheiten (1 Tag), alle 2 Jahre auffrischen; Kosten etwa 45–70 €."
        ] },
        { typ: "liste", titel: "Haftpflicht", punkte: [
          "Eine Betriebshaftpflicht, die Piercing ausdrücklich einschließt, ist gesetzlich nicht vorgeschrieben, aber dringend nötig.",
          "Nicht jeder Versicherer deckt Piercing ab.",
          "Kosten: etwa einige hundert Euro im Jahr; alle Versicherungen eines Studios zusammen etwa 1.000–2.000 € im Jahr. Die Beiträge hängen stark vom Einzelfall ab."
        ] },
        { typ: "liste", titel: "Grobe Kosten", punkte: [
          "Das Starterpaket (Vorschau in der Lektion „Einkauf“).",
          "Material pro Piercing: Kanüle, Klemme laut Datenblatt (Snaptile, Gazeklemme oder Septumzange), Tray, Handschuhe, steriler Einmal-Hautmarker, Tupfer, steriler Ersteinsatz, Pflegemittel und die übrigen sterilen Einweg-Instrumente (Liste unten). Setz dafür deine eigenen Einkaufspreise ein.",
          "Grundlage ist die Checkliste Piercen des Gesundheitsreferats München: Instrumente mit Blutkontakt müssen steril sein; Instrumente ohne Blutkontakt, die nur intakte Haut berühren, werden gereinigt und desinfiziert. Steril als Einwegware (zum Beispiel bei Youlindo erhältlich) nimmst du Kanülen, Ersteinsätze, Klemmen (Snaptile, Gazeklemme, Septumzange) und alles, was Blut berührt oder in den Stichkanal geht (Nadelauffangrohr, Einführhilfe, Einwegschere). Mehrweg-Instrumente ohne Blutkontakt (Kugelgreifer, Messschieber, Klemmzange (optional), Ringöffnungs- und Ringschließzange, Pinzette) reinigst und desinfizierst du nach jedem Kunden. Damit brauchst du für den Anfang keinen Autoklav. Dein Gesundheitsamt kann strengere Vorgaben machen; frag dort vor der Eröffnung nach."
        ] },
        { typ: "liste", titel: "Sterile Einweg-Ausstattung pro Kunde", punkte: [
          "Sterile Einweg-Klemme: Snaptile oder Gazeklemme",
          "Einwegschere",
          "Nadelauffangrohr, steril (Einweg), wenn das Datenblatt es nennt (zum Beispiel Rook und Daith)",
          "Kugelgreifer, Klemmzange (optional), Pinzette und Ringöffnungszange brauchst du nicht als Einweg: Sie haben keinen Blutkontakt (Mehrweg, nach jedem Kunden reinigen und desinfizieren)",
          "Messschieber ebenso: Mehrweg aus Edelstahl, nach jedem Kunden reinigen und desinfizieren",
          "Bei Septum: sterile Einweg-Septumzange (eine Kunststoff-Klemme wie das Snaptile, nur dreieckig)",
          "Einführhilfe, steril und einzeln verpackt (nur wenn du sie brauchst, zum Beispiel beim Schmuckwechsel)"
        ] },
        { typ: "liste", titel: "Rechtliches", punkte: [
          "Schriftliche Aufklärung und Einwilligung; ohne Aufklärung ist der Eingriff eine Körperverletzung (Modul 2).",
          "Bei Minderjährigen: Einwilligung der Erziehungsberechtigten.",
          "Keine Betäubung und kein Eisspray (Modul 4).",
          "Keine Heilversprechen, zum Beispiel beim Daith oder beim Allergiepiercing."
        ] }
      ],
      fragen: [
        ["Mit welchen Piercings fängst du nach dem Kurs an?", ["Nur mit Gruppe A, zuerst Lobe und Upper Lobe", "Mit allen Piercings aus Modul 8", "Zuerst mit Gruppe B, weil man daran am meisten lernt", "Mit Surface und Dermal Anchor"], "Danach Helix, Tragus und Nostril. Gruppe B erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst.", "Akademie"],
        ["Was klärst du vor der Eröffnung mit dem Gesundheitsamt?", ["Hygieneplan, Hygieneschulung und die Abnahme der Räume", "Nur die Preise für deine Piercings", "Die Gewerbeanmeldung", "Nichts, das Amt meldet sich von selbst"], "Die Regeln sind Landesrecht. Das Studio wird nach dem Infektionsschutzgesetz überwacht, auch unangemeldet.", "Ergänzung"],
        ["Ist eine Betriebshaftpflicht für Piercing gesetzlich vorgeschrieben?", ["Nein, aber sie ist dringend nötig; nicht jeder Versicherer deckt Piercing ab", "Ja, ohne sie gibt es keine Gewerbeanmeldung", "Nein, und sie ist auch nicht nötig", "Nur in Niedersachsen"], "Lass dich vor dem ersten Kunden beraten (Lektion „Versicherung und Preise“).", "Ergänzung"],
        ["Du hast keine Silikonnase. Darfst du nach dem Kurs ein Nostril stechen?", ["Nein, erst wenn du es an einer Silikonnase geübt hast", "Ja, die Animation zeigt dir den Ablauf", "Ja, wenn du Lobe und Helix schon sicher stichst", "Ja, wenn der Kunde schriftlich einwilligt"], "Ohr- und Nasen-Piercings stichst du am Menschen erst, wenn du sie am passenden Modell geübt hast (Ausnahme: Praxistag unter Aufsicht). Für Mund, Zunge, Bauchnabel, Augenbraue und Brustwarze ist Übung am Modell empfohlen, aber keine Pflicht.", "Akademie"]
      ]
    }
  ],
  uebung: [
    "Notiere die Kontaktdaten deines Gewerbeamts und deines Gesundheitsamts.",
    "Stelle eine Liste der Unterlagen zusammen, die du dem Gesundheitsamt vorlegen würdest.",
    "Kalkuliere den Preis für ein Helix-Piercing mit allen Kosten."
  ]
});
