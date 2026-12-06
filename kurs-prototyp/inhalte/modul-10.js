/* Modul 10 – Pflege und Wundheilstörungen. Quelle: Kursbuch Kap. 6 (S. 48–51). Korrektur: „Octenisept“ statt „Octinesept“.
   Fragen zu den Abheilzeiten erzeugt werkzeuge/fragen-erzeugen.js zusätzlich (fragen-generiert.js). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 10,
  titel: "Pflege und Wundheilstörungen",
  quelle: "Kursbuch Kap. 6, S. 48–51",
  ziel: "Du gibst die richtigen Pflegehinweise, kennst die Abheilzeiten und erkennst Wundheilstörungen, bevor sie zum Problem werden.",
  lektionen: [
    {
      titel: "Pflege anleiten",
      seite: "S. 48",
      inhalt: [
        { typ: "text", text: "Nach dem Stechen ist eine richtige Behandlung und Pflege durch den Kunden selbst unumgänglich, damit die Abheilung bestmöglich verläuft. Deshalb musst du den Kunden in jedem Fall darauf hinweisen, wie das neu gestochene Piercing behandelt und gepflegt wird." },
        { typ: "liste", titel: "Das erklärst du dem Kunden", punkte: [
          "Vor jedem Berühren die Hände gründlich waschen.",
          "Den Schmuck nicht unnötig drehen oder bewegen.",
          "Etwa 2 Wochen lang 2- bis 3-mal täglich mit dem mitgegebenen Pflegemittel reinigen (welches, steht in der nächsten Lektion).",
          "Bei Knorpelpiercings (zum Beispiel Helix, Tragus, Conch, Rook, Nasenflügel) bis zur Abheilung kein Leitungswasser an die Wunde: zum Abspülen nur sterile Kochsalzlösung; Prontolind bleibt erlaubt. Ab dem ersten Tag. Beim Duschen das Piercing nicht direkt abbrausen; danach mit steriler Kochsalzlösung nachspülen und trocken tupfen.",
          "Nicht auf dem frischen Piercing schlafen; Druck und Reibung vermeiden (Kleidung, Haare, Kopfhörer, Telefon).",
          "In der Heilungszeit möglichst nicht baden, schwimmen, in die Sauna oder ins Solarium; lässt sich Schwimmen nicht vermeiden, mit wasserdichtem Wundpflaster.",
          "Nach Zungen- und Lippenpiercings: Eiswürfel (zum Beispiel aus Kamillentee) gegen die Schwellung; in der Heilungszeit möglichst nicht rauchen und keinen Alkohol trinken.",
          "Bei Bauchnabel und Brustwarze: in den ersten 3 Tagen mit frischem Pflaster schützen, vor allem gegen Reibung durch die Kleidung.",
          "Nach den 2 Wochen bis zur vollständigen Abheilung: einmal täglich beim Duschen mit klarem Wasser abspülen oder mit Kochsalzlösung besprühen und mit Einmal-Papier trocken tupfen (bei Knorpelpiercings nur sterile Kochsalzlösung, siehe oben). Weiter nicht drehen und nicht wechseln. Im Mund wird Chlorhexamed nach den 2 Wochen abgesetzt; danach spült der Kunde nach dem Essen mit Wasser oder einer alkoholfreien Mundspülung.",
          "Den Schmuck erst nach vollständiger Abheilung wechseln.",
          "Sofort zum Arzt bei Fieber, sich ausbreitender Rötung, starker oder zunehmender Schwellung und Schmerzen, Eiter oder wenn am Ohrknorpel die ganze Ohrmuschel heiß und rot wird. Den Schmuck nicht selbst herausnehmen, das entscheidet der Arzt."
        ] },
        { typ: "merke", text: "Gib dem Kunden direkt das richtige Pflegemittel und die Pflegehinweise in schriftlicher Form mit. Die Vorlage „Pflegehinweise“ im Bereich Vorlagen enthält alle Punkte oben zum Ausdrucken." }
      ],
      fragen: [
        ["Wer pflegt das frische Piercing nach dem Stechen?", ["Der Kunde selbst", "Der Piercer bei täglichen Terminen", "Der Hausarzt", "Niemand, es heilt von selbst"], "Deshalb muss er genau angeleitet werden.", "S. 48"],
        ["Wie gibst du Pflegehinweise am besten weiter?", ["Mündlich und zusätzlich schriftlich, mit dem Pflegemittel", "Nur mündlich, damit der Kunde zuhört", "Nur per Social Media", "Erst beim Nachkontrolltermin"], "Wie im Ablauf, Schritte 24 und 25.", "S. 48"],
        ["Eine Kundin mit frischem Helix-Piercing fragt, ob sie das Piercing beim Duschen abspülen darf. Was sagst du?", ["Nicht direkt abbrausen; danach mit steriler Kochsalzlösung nachspülen und trocken tupfen", "Ja, klares Leitungswasser reicht ab dem ersten Tag", "Ja, nach den ersten 2 Wochen mit Leitungswasser", "Nein, bis zur Abheilung darf sie gar nicht duschen"], "Bei Knorpelpiercings bis zur Abheilung kein Leitungswasser an die Wunde, ab dem ersten Tag. Zum Abspülen nur sterile Kochsalzlösung; Prontolind bleibt erlaubt.", "Ergänzung"]
      ]
    },
    {
      titel: "Die richtigen Pflegemittel",
      seite: "S. 48",
      inhalt: [
        { typ: "text", text: "Prontolind ist ein fertiges Pflegemittel mit dem Wirkstoff Polihexanid; es gibt ihn als Lösung, Spray oder Gel, zum Beispiel bei Piercing-Händlern." },
        { typ: "tabelle", kopf: ["Pflegemittel", "Einsatz"], zeilen: [
          ["Prontolind (Polihexanid)", "Für alle Piercings geeignet, auch für Knorpel"],
          ["Octenisept (Octenidin)", "Nicht auf Knorpel anwenden: Es kann Knorpelzellen schädigen"],
          ["Sterile Kochsalzlösung", "Für alle Piercings geeignet; bei Knorpelpiercings zum Abspülen die einzige Wahl, kein Leitungswasser"],
          ["Chlorhexamed (Chlorhexidin)", "Für den Mundbereich; nur wenige Tage bis etwa 2 Wochen, längere Anwendung kann Zähne und Zunge verfärben"]
        ] },
        { typ: "praxis", text: "Frag vor der Empfehlung immer, wo das Piercing sitzt. Beim Knorpel sind sterile Kochsalzlösung und Prontolind die richtige Wahl, Octenisept nie. Und bis zur Abheilung kein Leitungswasser an die Wunde, ab dem ersten Tag." }
      ],
      fragen: [
        ["Welches Pflegemittel empfiehlst du bei einem Knorpelpiercing nie?", ["Octenisept", "Prontolind", "Kochsalzlösung", "Keins davon, alle sind am Knorpel erlaubt"], "Octenisept kann Knorpelzellen schädigen. Am Knorpel nimmst du Kochsalzlösung oder Prontolind.", "S. 48"],
        ["Welches Pflegemittel empfiehlst du für den Mundbereich?", ["Chlorhexamed", "Octenisept", "Teebaumöl pur", "Tyrosur-Gel"], "Chlorhexamed ist eine Mundspüllösung mit Chlorhexidin und für die Mundschleimhaut gedacht.", "S. 48"],
        ["Fall: Ein Kunde mit frischem Conch-Piercing fragt nach Prontolind. Was antwortest du?", ["Ja, Prontolind darf er auch am Knorpel nehmen", "Nein, am Knorpel nur Octenisept", "Nein, am Knorpel gar kein Pflegemittel", "Nur verdünnt mit Leitungswasser"], "Prontolind (Polihexanid) ist am Knorpel erlaubt, Octenisept nicht.", "S. 48"]
      ]
    },
    {
      titel: "Abheilzeiten",
      seite: "S. 49",
      inhalt: [
        { typ: "text", text: "Jeder Mensch heilt anders, und einige Umstände beeinflussen die Heilungszeit. Die folgenden Zeiten sind Richtwerte, wenn das Piercing optimal und ohne Komplikationen verheilt." },
        { typ: "tabelle", kopf: ["Piercing", "Abheilzeit"], zeilen: [
          ["Knorpelpiercings", "mindestens 3 Monate"], ["Lobe", "ca. 2 Monate"], ["Bauchnabel", "ca. 4 bis 6 Monate"], ["Labret", "ca. 1 bis 2 Monate"], ["Medusa, Monroe, Madonna", "wie Labret, ca. 1 bis 2 Monate"], ["Lippenbändchen", "ca. 1 Monat"], ["Zunge", "ca. 1 Monat"], ["Brustwarze", "3 bis 12 Monate"], ["Augenbraue", "ca. 1 Monat"], ["Septum", "ca. 2 bis 3 Monate"], ["Nostril", "ca. 3 bis 6 Monate (wie Knorpel: mindestens 3 Monate)"], ["Surface", "6 bis 12 Monate, oft länger"], ["Intim", "2 bis 3 Monate (Ausnahmen: Frenulum schneller, etwa 1 bis 2 Monate; Christina und Pubic langsamer, wie Surface 6 bis 12 Monate)"]
        ] },
        { typ: "diagramm", titel: "Abheilzeiten im Vergleich", einheit: "Monate, Richtwerte bei komplikationsfreier Heilung", max: 12, schritt: 1,
          alt: "Balkendiagramm der Abheilzeiten in Monaten: Zunge, Lippenbändchen und Augenbraue etwa 1, Labret 1 bis 2, Lobe etwa 2, Septum 2 bis 3, Intim 2 bis 3, Knorpel mindestens 3, Nostril 3 bis 6, Bauchnabel 4 bis 6, Surface 6 bis 12, Brustwarze 3 bis 12 Monate.",
          text: "Dunkel: Richtwert bzw. Untergrenze, hell: Spanne. Zunge, Lippenbändchen und Augenbraue heilen am schnellsten; Knorpel, Bauchnabel, Surface und Brustwarze brauchen am längsten.",
          zeilen: [["Zunge", 1, null, false, "ca. 1"], ["Lippenbändchen", 1, null, false, "ca. 1"], ["Augenbraue", 1, null, false, "ca. 1"], ["Labret", 1, 2, false, "1–2"], ["Lobe", 2, null, false, "ca. 2"], ["Septum", 2, 3, false, "2–3"], ["Intim", 2, 3, false, "2–3"], ["Knorpel", 3, null, true, "mindestens 3"], ["Nostril", 3, 6, false, "3–6"], ["Bauchnabel", 4, 6, false, "4–6"], ["Surface", 6, 12, false, "6–12"], ["Brustwarze", 3, 12, false, "3–12"]] },
        { typ: "ergaenzung", text: "Nenne dem Kunden die Zeit aus der Tabelle und sag dazu: Bei manchen dauert es länger. Die Angaben in den Quellen streuen stark; die Akademie wählt jeweils die vorsichtigere Mitte. Lieber zu lange warten als zu früh wechseln." },
        { typ: "achtung", text: "Erst nach vollständiger Ausheilung darf der Schmuck gewechselt werden, sonst besteht die Gefahr von Komplikationen wie einer Infektion. Ausnahmen sind das Kürzen des Ersteinsatzes (zum Beispiel bei der Zunge nach 10 bis 14 Tagen, Ablauf im Datenblatt Zunge in Modul 8) und ein Wechsel wegen Komplikationen: Das macht nur der Piercer, steril und mit Material, das als Ersteinsatz geeignet ist." }
      ],
      fragen: [
        ["Sind die Abheilzeiten feste Garantien?", ["Nein, es sind Richtwerte bei optimaler Heilung", "Ja, für gesunde Erwachsene", "Ja, wenn die Pflege eingehalten wird", "Nur bei PTFE-Schmuck"], "Jeder Mensch heilt anders.", "S. 49"],
        ["Wann darf der Schmuck gewechselt werden?", ["Erst nach vollständiger Ausheilung", "Nach 2 Wochen, wenn die Pflege endet", "Wenn die Schwellung weg ist", "Nach 4 Wochen bei allen Piercings"], "Sonst droht eine Infektion.", "S. 49"],
        ["Welches Piercing hat die größte Spanne bei der Abheilzeit?", ["Brustwarze, 3 bis 12 Monate", "Bauchnabel, 4 bis 6 Monate", "Intim, 2 bis 3 Monate", "Labret, 1 bis 2 Monate"], "Siehe Diagramm.", "S. 49"],
        ["Fall: Eine Kundin will ihr 4 Wochen altes Helix-Piercing gegen einen Ring tauschen. Was rätst du?", ["Warten: Knorpel braucht mindestens 3 Monate", "Wechseln ist ok, wenn es nicht mehr rot ist", "Wechseln, aber nur auf Titan", "Wechseln nach 6 Wochen"], "Erst nach vollständiger Ausheilung wechseln.", "S. 49"]
      ]
    },
    {
      titel: "Fehlende Epithelisierung und Nachbluten",
      seite: "S. 50",
      inhalt: [
        { typ: "tabelle", kopf: ["Störung", "Was tun"], zeilen: [
          ["Fehlende Epithelisierung", "Epithelisierung heißt: Vom Wundrand wächst neue Haut über die Wunde, die Wunde wird kleiner. Passiert das nicht, nach 10 bis 14 Tagen einen Arzt aufsuchen."],
          ["Nachbluten", "Bei ständigem Nachbluten einen Arzt aufsuchen. Mögliche Ursachen: Diabetes, Bindegewebsschwäche, eine Bluterkrankheit oder blutverdünnende Medikamente."]
        ] }
      ],
      fragen: [
        ["Was kann ständiges Nachbluten verursachen?", ["Diabetes, Bindegewebsschwäche oder eine Bluterkrankheit", "Eine Nickelallergie oder Kontaktallergie", "Die tägliche Pflege mit Kochsalzlösung", "Zu viel Überlänge beim Ersteinsatz"], "Dann einen Arzt aufsuchen.", "S. 50"],
        ["Was passiert bei der Epithelisierung?", ["Vom Wundrand wächst neue Haut ein, die Wunde wird kleiner", "Granulationsgewebe wuchert aus dem Kanal", "Der Knorpel bildet sich neu", "Die Entzündungsphase beginnt"], "Bleibt das nach 10 bis 14 Tagen aus, schickst du den Kunden zum Arzt.", "S. 50"]
      ]
    },
    {
      titel: "Entzündungen",
      seite: "S. 50",
      inhalt: [
        { typ: "text", text: "Entzündet sich ein Piercing und eitert, muss gehandelt werden. Meist sind Keime oder Fremdstoffe, zum Beispiel von den Haaren, in die Wunde gelangt." },
        { typ: "foto", id: "frei-staph", text: "Staphylococcus aureus, stark vergrößert: ein häufiger Erreger von Haut- und Wundinfektionen." },
        { typ: "liste", punkte: [
          "Eiter muss abfließen können, sonst besteht die Gefahr einer Blutvergiftung.",
          "Täglich reinigen.",
          "Hausmittel wie Kamille, Teebaumöl oder Manukahonig sind nicht sicher belegt. Teebaumöl nur verdünnt: Es kann Kontaktallergien auslösen.",
          "Die Salbe „Tyrosur“ aus der Apotheke kann sehr helfen; lege dem Kunden nahe, sie zu kaufen. Wird es nach einigen Tagen nicht besser, schickst du ihn zum Arzt."
        ] },
        { typ: "ergaenzung", text: "Bei Fieber, sich ausbreitender Rötung, starken oder zunehmenden Schmerzen schickst du den Kunden sofort zum Arzt." },
        { typ: "merke", text: "Raucher, Menschen mit hohem Alkoholkonsum und Diabetiker gehören zu den Risikogruppen; bei ihnen treten Komplikationen schneller auf." }
      ],
      fragen: [
        ["Was ist meist die Ursache einer Entzündung?", ["Keime oder Fremdstoffe in der Wunde", "Zu viel Überlänge", "Die Kochsalzlösung", "Ein Ersteinsatz aus PTFE"], "Zum Beispiel von den Haaren.", "S. 50"],
        ["Was droht, wenn Eiter nicht abfließen kann?", ["Eine Blutvergiftung", "Eine Nickelallergie", "Wildes Fleisch", "Eine schnellere Heilung"], "Eiter muss abfließen können.", "S. 50"],
        ["Was rätst du bei einer leichten Entzündung?", ["Täglich reinigen, Tyrosur-Salbe aus der Apotheke; ohne Besserung zum Arzt", "Den Schmuck herausnehmen, damit die Wunde schnell zugeht", "Teebaumöl unverdünnt auftragen", "Nichts tun, eine Entzündung heilt immer von selbst"], "Eiter muss abfließen können. Bei Fieber oder sich ausbreitender Rötung geht der Kunde sofort zum Arzt.", "S. 50"],
        ["Was gilt für Hausmittel wie Kamille, Teebaumöl oder Manukahonig?", ["Ihre Wirkung ist nicht sicher belegt; wichtig ist das tägliche Reinigen", "Sie wirken besser als jedes Mittel aus der Apotheke", "Teebaumöl wirkt am besten unverdünnt", "Bei Fieber ersetzen sie den Arztbesuch"], "Teebaumöl nur verdünnt, es kann Kontaktallergien auslösen. Bei Fieber oder sich ausbreitender Rötung geht der Kunde zum Arzt.", "S. 50"],
        ["Fall: Ein Kunde ruft an, das Piercing ist stark gerötet, und er hat Fieber. Was tust du?", ["Ich schicke ihn sofort zum Arzt", "Ich empfehle Teebaumöl und 3 Tage abwarten", "Ich wechsle den Schmuck auf PTFE", "Ich empfehle Tyrosur und Ruhe"], "Fieber zeigt, dass sich die Entzündung im Körper ausbreitet. Das gehört sofort in ärztliche Hände, nicht in die Hausapotheke.", "Ergänzung"]
      ]
    },
    {
      titel: "Perichondritis: Notfall am Ohrknorpel",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Eine Perichondritis ist eine Entzündung der Knorpelhaut, meist an der Ohrmuschel. Sie ist die gefährlichste Komplikation von Knorpelpiercings: Knorpel hat keine eigenen Blutgefäße, wehrt Keime schlecht ab und kann dauerhaft zerstört werden." },
        { typ: "grafik", id: "perichondritis" },
        { typ: "liste", titel: "Daran erkennst du sie", punkte: [
          "Die Ohrmuschel ist großflächig gerötet, geschwollen, heiß und sehr schmerzhaft, oft einige Tage bis Wochen nach dem Stich.",
          "Das Ohrläppchen bleibt meist ausgespart, weil es keinen Knorpel enthält. Das unterscheidet die Perichondritis von einer einfachen Hautentzündung.",
          "Später können Fieber, Eiter oder eine Eiteransammlung unter der Knorpelhaut dazukommen."
        ] },
        { typ: "achtung", text: "Bei Verdacht schickst du den Kunden sofort zum Arzt, am besten zum HNO-Arzt. Eine Perichondritis braucht in der Regel ein Antibiotikum vom Arzt. Ob der Schmuck entfernt wird, entscheidet der Arzt. Unbehandelt droht eine bleibende Verformung, das sogenannte Blumenkohlohr." },
        { typ: "liste", titel: "Ursache und Vorbeugen", punkte: [
          "Häufigster Erreger ist das Bakterium Pseudomonas. Es lebt in feuchter Umgebung, zum Beispiel in Wasserleitungen, Waschbecken und Duschen.",
          "Vorbeugen: steril arbeiten, zur Pflege sterile Kochsalzlösung statt Leitungswasser empfehlen, kein Octenidin auf Knorpel, Druck und Reibung auf das frische Piercing vermeiden (zum Beispiel nicht darauf schlafen)."
        ] },
        { typ: "ergaenzung", text: "Grundlage: medizinische Fachliteratur zu Knorpelentzündungen nach Ohrpiercings." }
      ],
      fragen: [
        ["Was ist eine Perichondritis?", ["Eine Entzündung der Knorpelhaut, meist an der Ohrmuschel", "Eine Nickelallergie am Knorpel", "Wildes Fleisch am Knorpelpiercing", "Eine Entzündung des Ohrläppchens"], "Gefährlichste Komplikation von Knorpelpiercings.", "Ergänzung"],
        ["Welcher Teil des Ohrs bleibt bei einer Perichondritis meist ausgespart?", ["Das Ohrläppchen, weil es keinen Knorpel enthält", "Der Helix, weil er gut durchblutet ist", "Der Tragus, weil er vor dem Gehörgang liegt", "Die Conch, weil sie geschützt in der Mitte liegt"], "Typisches Erkennungszeichen.", "Ergänzung"],
        ["Was tust du bei Verdacht auf eine Perichondritis?", ["Den Kunden sofort zum Arzt schicken", "Mit Tyrosur behandeln und eine Woche warten", "Den Schmuck selbst entfernen", "Kühlen und Kochsalzlösung empfehlen"], "Am besten zum HNO-Arzt.", "Ergänzung"],
        ["Was droht, wenn eine Perichondritis nicht behandelt wird?", ["Eine bleibende Verformung (Blumenkohlohr)", "Nur eine Narbe am Stichkanal", "Ein Herauswachsen des Schmucks", "Eine Nickelallergie"], "Der Knorpel kann zerstört werden.", "Ergänzung"],
        ["Warum empfiehlst du zur Pflege sterile Kochsalzlösung statt Leitungswasser?", ["Weil Pseudomonas in feuchter Umgebung wie Wasserleitungen lebt", "Weil Leitungswasser zu viel Kalk enthält", "Weil Kochsalzlösung Knorpel aufbaut", "Weil Leitungswasser den Schmuck verfärbt"], "Vorbeugung gegen Perichondritis.", "Ergänzung"]
      ]
    },
    {
      titel: "Wildes Fleisch",
      seite: "S. 51",
      inhalt: [
        { typ: "text", text: "Wildes Fleisch (Fachbegriff: Hypergranulation) entsteht durch dauerhafte Reizung der Wunde, zum Beispiel durch Druck, Reibung oder Bewegung des Schmucks: Das Granulationsgewebe wächst über den Wundrand hinaus und bildet eine rote, fleischähnliche Masse, sodass sich die Wunde nicht mehr mit Haut schließen kann." },
        { typ: "schritte", titel: "So kannst du vorgehen", punkte: [
          "Nichts tun: Es kann von selbst verschwinden; meist stößt der Körper es ab.",
          "Keine Hausmittel: kein Kamillentee, kein Teebaumöl oder Eukalyptusöl und kein Wasserstoffperoxid (es schädigt auch gesundes Gewebe). Der Kunde pflegt weiter wie gewohnt, zum Beispiel mit Kochsalzlösung, und kommt zu dir als Piercer; du entscheidest über die nächsten Wege oder schickst ihn zum Arzt.",
          "Wildfleischdisk: eine Kunststoffscheibe, die auf den Schmuck gestülpt wird.",
          "Schmuckform oder Material ändern, zum Beispiel ein Titan-Labret gegen einen PTFE-Barbell tauschen. Das macht nur der Piercer, steril und mit Ersteinsatz-Material.",
          "Hilft nichts davon: Der Kunde geht zum Arzt oder Dermatologen, der das wilde Fleisch chirurgisch entfernt."
        ] }
      ],
      fragen: [
        ["Wodurch entsteht wildes Fleisch?", ["Durch dauerhafte Reizung der Wunde, etwa Druck oder Reibung", "Durch eine Nickelallergie auf den Ersteinsatz", "Durch eine Infektion mit Pseudomonas", "Durch zu viel Überlänge am Schmuck"], "Rote, fleischähnliche Masse.", "S. 51"],
        ["Was ist der erste Weg bei wildem Fleisch?", ["Nichts tun, oft stößt der Körper es ab", "Sofort mit der Wildfleischdisk behandeln", "Zum Dermatologen schicken", "Den Schmuck entfernen"], "Weg 1 von 5.", "S. 51"],
        ["Was ist eine Wildfleischdisk?", ["Eine Kunststoffscheibe, die auf den Schmuck gestülpt wird", "Ein Pflaster mit Silberionen für die Wunde", "Eine Salbe gegen Granulationsgewebe", "Eine spezielle flache Kugel aus Titan"], "Weg 3 von 5.", "S. 51"],
        ["Welcher Schmuckwechsel kann helfen?", ["Zum Beispiel ein Titan-Labret gegen einen PTFE-Barbell tauschen", "Ein kürzerer Stab ohne Überlänge", "Ein schwererer Stahlring", "Ein dünnerer Schmuck mit Außengewinde"], "Weg 4 von 5.", "S. 51"],
        ["Wer entfernt wildes Fleisch, wenn nichts hilft?", ["Ein Arzt bzw. Dermatologe, chirurgisch", "Der Piercer mit der sterilen Schere", "Der Kunde mit Wasserstoffperoxid", "Der Kunde selbst mit einer Pinzette"], "Weg 5 von 5.", "S. 51"]
      ]
    }
  ],
  uebung: [
    "Schreibe ein Pflegeblatt für ein frisches Helix-Piercing, das du einem Kunden mitgeben würdest.",
    "Lerne die Abheilzeiten-Tabelle auswendig und frag dich selbst ab.",
    "Überlege, welche Fragen du einem Kunden mit geröteter Einstichstelle stellst."
  ]
});
