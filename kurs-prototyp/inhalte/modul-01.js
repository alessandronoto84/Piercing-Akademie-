/* Modul 01 – Berufsbild und Geschichte. Quelle: Kursbuch Kap. 2 (S. 3–6), Nostril/Septum S. 85 und 88.
   Aufbau jeder Lektion: inhalt (Erklärung) und fragen (Pflichtfragen nach der Erklärung).
   Frageformat: [Frage, [richtige Antwort, falsch, falsch], Erklärung, Seite]; die richtige Antwort steht zuerst, im Kurs wird gemischt.
   Inhaltstypen: text, liste, merke, achtung, ergaenzung, praxis, schritte, tabelle, datenblatt (siehe kurs.js). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 1,
  titel: "Berufsbild und Geschichte",
  quelle: "Kursbuch Kap. 2, S. 3–6",
  ziel: "Du weißt, was Piercing ist, woher es kommt, wie heute professionell gestochen wird und warum die Ohrlochpistole nicht ins Studio gehört.",
  lektionen: [
    {
      titel: "Was Piercing ist",
      seite: "S. 3",
      inhalt: [
        { typ: "text", text: "Das Wort „Piercing“ bedeutet einfach Loch in der Haut. Viele setzen es fälschlich mit dem Schmuck gleich. Gemeint ist aber das Durchstechen selbst." },
        { typ: "text", text: "Piercing ist eine Form von Bodymodding oder Körperkunst. Ringe, Stäbe und andere Schmuckstücke werden an verschiedenen Körperstellen angebracht, indem der Schmuck durch die Haut und das darunterliegende Fett- oder Knorpelgewebe geführt wird." },
        { typ: "merke", text: "Piercings sind so alt wie die menschliche Zivilisation selbst." },
        { typ: "praxis", text: "Kunden fragen oft nach „einem Piercing“ und meinen ein bestimmtes Schmuckstück. Kläre im Gespräch immer beides: die Stelle, die gestochen wird, und den Schmuck, der hinein soll." }
      ],
      fragen: [
        ["Was bedeutet das Wort „Piercing“ laut Kursbuch?", ["Loch in der Haut (das Durchstechen selbst)", "Das Schmuckstück im Stichkanal", "Den Heilungsprozess nach dem Stich", "Den Ersteinsatz mit Überlänge"], "Oft wird es fälschlich mit dem Schmuck gleichgesetzt.", "S. 3"],
        ["Zu welcher Form der Körperkunst zählt Piercing?", ["Bodymodding", "Scarification", "Tätowierung", "Permanent Make-up"], "Piercing ist eine Form von Bodymodding oder Körperkunst.", "S. 3"],
        ["Durch welches Gewebe wird der Schmuck beim Piercing geführt?", ["Durch die Haut und das darunterliegende Fett- oder Knorpelgewebe", "Nur durch die Oberhaut, ohne tiefere Schichten", "Durch Haut und Muskelgewebe", "Nur durch Knorpel, nie durch Fettgewebe"], "Je nach Stelle durch Haut und Fettgewebe (zum Beispiel Ohrläppchen) oder durch Haut und Knorpel (zum Beispiel Helix).", "S. 3"],
        ["Wie alt sind Piercings laut Kursbuch?", ["So alt wie die menschliche Zivilisation", "Etwa so alt wie das Römische Reich", "Sie stammen aus dem Mittelalter", "Sie entstanden mit der Punkbewegung der 1970er"], "Merksatz aus Kap. 2.1.", "S. 3"]
      ]
    },
    {
      titel: "Die frühen Spuren: Afrika und Ägypten",
      seite: "S. 3",
      inhalt: [
        { typ: "text", text: "Die frühesten Spuren des Piercings führen in die jüngere Steinzeit Afrikas. Das Kursbuch nennt neolithische Funde aus Algerien: Menschen sollen dort schon vor über 7000 Jahren Gehänge aus Tierknochen und Zähnen in den Ohrläppchen getragen haben." },
        { typ: "ergaenzung", text: "Den ältesten direkten Nachweis beschreibt eine Studie von 2022 (Fachzeitschrift Antiquity): In Gräbern von Boncuklu Tarla in der Südosttürkei lag Schmuck aus Stein, Obsidian und Kupfer noch an Ohr und Kinn der Toten, etwa 10.000 bis 8.000 v. Chr. Für die Algerien-Angabe des Kursbuchs haben wir keine unabhängige Quelle gefunden." },
        { typ: "text", text: "Auch auf alten Pharaonendarstellungen aus Ägypten (etwa 1400 bis 1300 v. Chr.) findet man Hinweise auf Ohrenschmuck. Die berühmte Goldmaske des Tutanchamun zeigt Ohrlöcher. Dazu kommen prächtige Goldohrringe, die als Grabbeigabe gefunden wurden." },
        { typ: "tabelle", kopf: ["Fund", "Alter", "Was er zeigt"], zeilen: [
          ["Neolithische Funde in Algerien", "über 7000 Jahre", "Ohrgehänge aus Tierknochen und Zähnen"],
          ["Pharaonendarstellungen in Ägypten", "ca. 1400–1300 v. Chr.", "Ohrenschmuck"],
          ["Goldmaske des Tutanchamun", "ca. 3300 Jahre", "Ohrlöcher; Goldohrringe als Grabbeigabe"]
        ] }
      ],
      fragen: [
        ["Wie alt ist der älteste direkt belegte Fund von Körperschmuck an Ohr und Kinn?", ["Etwa 10.000 bis 8.000 v. Chr. (Boncuklu Tarla, Türkei)", "Etwa 1400 bis 1300 v. Chr. (Ägypten)", "Etwa 2600 Jahre (Hallstattkultur)", "Etwa 500 v. Chr. (griechische Antike)"], "Studie in der Fachzeitschrift Antiquity, 2022.", "Ergänzung"],
        ["Was gilt für die Algerien-Funde (über 7000 Jahre), die das Kursbuch nennt?", ["Eine unabhängige Quelle dafür wurde nicht gefunden", "Sie sind die ältesten belegten Funde weltweit", "Sie bestanden aus Gold und Bronze", "Sie stammen aus der Römerzeit"], "Laut Kursbuch Ohrgehänge aus Tierknochen und Zähnen. Sicher belegt sind ältere Funde aus Boncuklu Tarla (Türkei).", "Ergänzung"],
        ["Aus welcher Zeit stammen die ältesten bekannten Piercing-Spuren?", ["Aus der Jungsteinzeit (Neolithikum)", "Aus der Bronzezeit Europas", "Aus der Zeit der Pharaonen", "Aus der griechischen Antike"], "Neolithikum bedeutet jüngere Steinzeit.", "S. 3"],
        ["Welche berühmte Maske zeigt Ohrlöcher?", ["Die Goldmaske des Tutanchamun", "Die Goldmaske des Agamemnon", "Die Totenmaske Napoleons", "Die Maske des Pakal aus Palenque"], "Dazu kamen Goldohrringe als Grabbeigabe.", "S. 3"],
        ["Aus welcher Zeit stammen die ägyptischen Pharaonendarstellungen mit Ohrenschmuck?", ["Etwa 1400 bis 1300 v. Chr.", "Etwa 3000 bis 2900 v. Chr.", "Etwa 500 bis 400 v. Chr.", "Etwa 100 bis 200 n. Chr."], "So datiert sie das Kursbuch.", "S. 3"]
      ]
    },
    {
      titel: "Europa, Antike und andere Kulturen",
      seite: "S. 4, 85, 88",
      inhalt: [
        { typ: "text", text: "In Europa findet man nicht so viele Spuren des frühen Piercings. Als einen der wenigen Belege nennt das Kursbuch die etwa 2600 Jahre alte Bronzemaske aus der Hallstattkultur (Kleinklein, Steiermark), die mehrere Ohrlöcher auf beiden Seiten zeigen soll. Im antiken Griechenland und in Rom dagegen war ein unversehrter Körper das Idealbild." },
        { typ: "liste", titel: "Geschichte einzelner Piercings", punkte: [
          "Nasenpiercing (Nostril): erstmals vor etwa 4000 Jahren im Mittleren Osten, im 16. Jahrhundert nach Indien übernommen. Dort wird es vorzugsweise am linken Nasenflügel getragen.",
          "Septum: eines der ältesten Piercings, weltweit in vielen Kulturen traditionell vertreten. Der Name kommt vom lateinischen „Septum nasi“."
        ] },
        { typ: "text", text: "Piercings sind ein universelles Phänomen und finden sich in fast allen Kulturen, als Initiationsritus oder als Schmuck. Von den frühesten Tagen an haben Menschen sich damit dekoriert: Sie wollten ihre Zugehörigkeit zu einer Gruppe zeigen und sich zugleich aus ihr hervorheben. Ob mit Tattoos, Piercings, Scarifications, Frisuren oder Kleidung, jeder Mensch hat seine eigene Art, sich auszudrücken." }
      ],
      fragen: [
        ["Welchen europäischen Fund mit Ohrlöchern nennt das Kursbuch?", ["Eine Bronzemaske aus der Hallstattkultur", "Eine römische Marmorbüste", "Ein römisches Grabrelief", "Eine griechische Vasenmalerei"], "Die Maske ist etwa 2600 Jahre alt.", "S. 4"],
        ["Wie alt ist die Bronzemaske aus der Hallstattkultur etwa?", ["Etwa 2600 Jahre", "Etwa 7000 Jahre", "Etwa 4000 Jahre", "Etwa 1200 Jahre"], "Sie zeigt mehrere Ohrlöcher auf beiden Seiten.", "S. 4"],
        ["Welches Körperideal galt im antiken Griechenland und in Rom?", ["Der unversehrte Körper", "Ein möglichst reich geschmückter Körper", "Ein Körper mit Zeichen der Zugehörigkeit wie Ohrringen", "Ein tätowierter Körper als Zeichen von Mut"], "Deshalb gibt es dort kaum Piercing-Spuren.", "S. 4"],
        ["Wo wurde das Nasenpiercing erstmals praktiziert?", ["Im Mittleren Osten, vor etwa 4000 Jahren", "In Indien, vor etwa 4000 Jahren", "In Ägypten, vor etwa 7000 Jahren", "In Indien, im 16. Jahrhundert"], "Im 16. Jahrhundert kam es nach Indien.", "S. 85"],
        ["Was gilt für das Septum-Piercing?", ["Es ist eines der ältesten Piercings und in vielen Kulturen verbreitet", "Es kam erst im 16. Jahrhundert aus Indien", "Es wird durch den Nasenscheidewandknorpel gestochen", "Es ist nur in Europa traditionell"], "Der Name kommt von „Septum nasi“.", "S. 88"],
        ["Warum haben sich Menschen schon früh geschmückt?", ["Um Zugehörigkeit zu zeigen und sich zugleich hervorzuheben", "Vor allem aus medizinischen Gründen", "Hauptsächlich als Schutz vor Krankheiten", "Nur um den sozialen Rang zu verbergen"], "Piercings waren Initiationsritus oder Schmuck.", "S. 4"]
      ]
    },
    {
      titel: "Wie heute gestochen wird",
      seite: "S. 5",
      inhalt: [
        { typ: "text", text: "Heute stechen wir Piercings mit einer sogenannten Venenverweilkanüle, auch Braunüle genannt. Die Nadel steckt in einem Kunststoffüberzug." },
        { typ: "schritte", punkte: [
          "Die Nadel wird mit dem Kunststoffüberzug durch die Haut gestochen.",
          "Die Nadel wird herausgezogen und sofort fachgerecht im Nadelabwurfbehälter entsorgt.",
          "Im Stichkanal bleibt nur der Kunststoffüberzug (das Röhrchen).",
          "Der Schmuck wird nur 2–3 mm in das Röhrchen gesteckt und schiebt es dann vor sich her durch den Stichkanal."
        ] },
        { typ: "achtung", text: "Schieben, niemals ziehen. Beim Ziehen ist die Gefahr zu groß, dass der Schmuck während des Einführens abgleitet." },
        { typ: "praxis", text: "Das Röhrchen schützt den frischen Stichkanal. Wenn du sauber schiebst, gleitet der Schmuck ohne zusätzlichen Schmerz hinein. Lass den Kunden dabei ausatmen (mehr dazu in Modul 9)." }
      ],
      fragen: [
        ["Womit werden Piercings heute professionell gestochen?", ["Mit einer Venenverweilkanüle (Braunüle)", "Mit einer Ohrlochpistole mit Einweg-Kartusche", "Mit einer massiven Piercingnadel ohne Überzug", "Mit einer Biopsiestanze bei jedem Piercing"], "Die Nadel steckt in einem Kunststoffüberzug.", "S. 5"],
        ["Was ist eine Braunüle?", ["Eine Venenverweilkanüle: Stahlnadel im Kunststoffüberzug", "Eine Piercingzange mit Fenster zum Fixieren", "Ein Nadelauffangrohr für Rook und Daith", "Eine sterile Einwegspritze mit Stahlnadel"], "So nennt das Kursbuch die Kanüle.", "S. 5"],
        ["Was passiert mit der Nadel nach dem Stich?", ["Sie wird herausgezogen und sofort im Nadelabwurfbehälter entsorgt", "Sie bleibt im Kunststoffüberzug, bis der Schmuck sitzt", "Sie wird in die Schutzkappe gesteckt und später entsorgt", "Sie wird desinfiziert und für den Zweitstich verwendet"], "Fachgerechte Entsorgung im Nadelabwurfbehälter.", "S. 5"],
        ["Was bleibt nach dem Stich im Stichkanal?", ["Der Kunststoffüberzug (das Röhrchen)", "Die Stahlnadel", "Die Nadel samt Überzug", "Das Nadelauffangrohr"], "In das Röhrchen wird der Schmuck eingeführt.", "S. 5"],
        ["Wie bringst du den Schmuck in den Stichkanal?", ["Ich schiebe ihn durch das Röhrchen", "Ich ziehe ihn am Röhrchen hinterher", "Ich drehe ihn ohne Röhrchen hinein", "Ich führe ihn über die liegende Stahlnadel ein"], "Schieben, nicht ziehen.", "S. 5"],
        ["Warum wird der Schmuck nicht gezogen?", ["Die Gefahr, dass er abgleitet, wäre zu groß", "Ziehen erzeugt Reibung, die den Schmuck zerkratzt", "Beim Ziehen bleibt immer das Röhrchen stecken", "Ziehen ist nur bei Ringen erlaubt"], "Merksatz aus Kap. 2.2.", "S. 5"]
      ]
    },
    {
      titel: "Hygiene, Pflege und Abheilung",
      seite: "S. 5–6",
      inhalt: [
        { typ: "text", text: "Beim Piercen und in der Nachsorge muss auf ausreichende Hygiene geachtet werden, sonst kann sich das Piercing entzünden. Der Piercingraum ist wie ein OP-Raum im Krankenhaus sauber und steril zu halten, und die Instrumente müssen steril sein." },
        { typ: "ergaenzung", text: "Genau genommen lässt sich ein Raum nicht sterilisieren. Gemeint ist: Der Raum ist hygienisch einwandfrei gereinigt und desinfiziert, und alles, was den Stichkanal berührt, ist steril." },
        { typ: "text", text: "Auf die richtige Pflege und die Abheilzeiten musst du den Kunden zwingend hinweisen. Das frische Piercing sollte etwa zwei Wochen lang zwei- bis dreimal am Tag vom Kunden selbst mit einem geeigneten Mittel gereinigt werden, zum Beispiel mit Kochsalzlösung, Prontolind oder Octenisept." },
        { typ: "achtung", text: "Octenisept niemals bei Knorpelpiercings empfehlen. Es enthält Octenidin, das in Laborstudien Knorpelzellen schädigt. Prontolind (Wirkstoff Polihexanid) darfst du dagegen auch bei Knorpelpiercings empfehlen." },
        { typ: "text", text: "Der Schmuck darf bis zu mehreren Monaten nach dem Piercen nicht gewechselt werden. Ein zu früher Wechsel kann die Heilung stören und Infektionen auslösen." }
      ],
      fragen: [
        ["Womit vergleicht das Kursbuch den Piercingraum?", ["Mit einem OP-Raum im Krankenhaus", "Mit einer Zahnarztpraxis", "Mit einem Labor", "Mit einem Kosmetikstudio"], "Er ist sauber und steril zu halten.", "S. 5"],
        ["Wie lange soll ein frisches Piercing etwa gereinigt werden?", ["Etwa 2 Wochen, 2- bis 3-mal täglich", "Etwa 2 Wochen, einmal täglich", "Bis zur vollständigen Abheilung, stündlich", "3 Tage lang, 5-mal täglich"], "Vom Kunden selbst, mit einem geeigneten Mittel.", "S. 6"],
        ["Welches Pflegemittel darf bei Knorpelpiercings nie empfohlen werden?", ["Octenisept", "Prontolind", "Kochsalzlösung", "Sterile Kochsalzlösung aus der Sprühflasche"], "Octenisept enthält Octenidin, das Knorpelzellen schädigt. Prontolind ist am Knorpel erlaubt.", "S. 6"],
        ["Wie lange darf der Schmuck nach dem Piercen nicht gewechselt werden?", ["Bis zu mehreren Monaten, bis zur vollständigen Abheilung", "Etwa 2 Wochen, bis die Pflege endet", "Bis die Rötung verschwunden ist", "Nur in den ersten 3 Tagen"], "Ein früher Wechsel kann Infektionen auslösen.", "S. 6"],
        ["Fall: Eine Kundin mit frischem Helix fragt, ob sie Octenisept zur Pflege nehmen kann. Was antwortest du?", ["Nein, beim Knorpel nicht; ich empfehle Kochsalzlösung oder Prontolind", "Ja, verdünnt ist es für Knorpel geeignet", "Ja, wenn sie es nur abends nimmt", "Ja, aber nur in der ersten Woche"], "Der Helix ist Knorpel; Octenidin ist knorpeltoxisch. Prontolind ist erlaubt.", "S. 6"]
      ]
    },
    {
      titel: "Warum keine Ohrlochpistole",
      seite: "S. 6",
      inhalt: [
        { typ: "text", text: "Juweliere bieten bis heute Ohrloch- oder Nasenpiercings an, die mit einer Ohrlochpistole geschossen werden. Davon ist grundsätzlich abzuraten." },
        { typ: "liste", titel: "Die Gründe", punkte: [
          "Bei dieser Technik kann das Hautgewebe einreißen, Knorpel kann sogar splittern.",
          "Die Pistolen lassen sich nicht vollständig sterilisieren.",
          "Beim Schießen fliegen Keime durch den Raum.",
          "Die verwendeten Ersteinsätze sind je nach Material ungeeignet bis gefährlich für den Kunden."
        ] },
        { typ: "grafik", id: "pistole", titel: "Pistole oder Kanüle: was im Gewebe passiert" },
        { typ: "ergaenzung", text: "Ergänzung der Akademie: Der Stecker der Pistole ist stumpf und wird mit Federkraft durch das Gewebe gedrückt. Das Gewebe wird dabei nicht geschnitten, sondern verdrängt und gequetscht; das bedeutet mehr Schwellung und eine langsamere Heilung. Dazu ist der Stecker kurz, und der Verschluss sitzt eng an, sodass für die Schwellung kein Platz bleibt. Die Kanüle schneidet mit ihrem scharfen Schliff einen glatten Kanal, ist steril verpackt und wird nur einmal verwendet." },
        { typ: "praxis", text: "Kommt ein Kunde mit einem geschossenen Ohrloch, das nicht heilt, erklärst du ihm sachlich, warum die Methode ungeeignet ist, und berätst ihn zur Pflege. Schlechtreden von Kollegen ist dabei nicht nötig, die Fakten reichen." }
      ],
      fragen: [
        ["Warum gehört die Ohrlochpistole nicht ins Studio?", ["Gewebe kann einreißen, und sie ist nicht vollständig sterilisierbar", "Sie ist in Deutschland ausdrücklich gesetzlich verboten", "Sie funktioniert nur am Ohrläppchen, nicht am Knorpel", "Sie lässt sich nur mit Schmuck aus Stahl laden"], "Dazu kommen ungeeignete Ersteinsätze.", "S. 6"],
        ["Was kann mit Knorpel beim Schießen passieren?", ["Er kann splittern", "Er kann sich verformen und weicher werden", "Er verkalkt an der Stichstelle", "Er bildet sofort wildes Fleisch"], "Hautgewebe kann einreißen, Knorpel splittern.", "S. 6"],
        ["Was passiert mit Keimen beim Schießen mit der Pistole?", ["Sie fliegen durch den Raum", "Sie werden durch die Reibungswärme abgetötet", "Sie bleiben auf der Einweg-Kartusche", "Sie werden durch den Ohrstecker abgedichtet"], "Die Pistole ist zudem nicht vollständig sterilisierbar.", "S. 6"],
        ["Was gilt für die Ersteinsätze der Ohrlochpistole?", ["Sie sind je nach Material ungeeignet bis gefährlich", "Sie entsprechen immer der Norm ASTM F136", "Sie haben immer 4 mm Überlänge", "Sie sind aus PTFE"], "Pistolen-Stecker sind oft aus ungeeignetem Material und ohne Überlänge; je nach Material ungeeignet bis gefährlich.", "S. 6"]
      ]
    },
    {
      titel: "Vorbereitung des Kunden",
      seite: "S. 6",
      inhalt: [
        { typ: "text", text: "Vor dem Piercen soll der Kunde zwei Tage (48 Stunden) lang keinen Alkohol und keine Drogen zu sich nehmen, 24 Stunden lang kein Koffein und 10 Tage lang keine blutverdünnenden Mittel wie Aspirin/ASS (ärztlich verordnete Blutverdünner siehe unten). Diese Mittel können den Kreislauf und die Blutgerinnung beeinträchtigen." },
        { typ: "ergaenzung", text: "ASS (Aspirin) hemmt die Blutplättchen dauerhaft: Die Wirkung hält nach einer Tablette etwa 7 bis 10 Tage an, so lange, bis neue Blutplättchen gebildet sind. Deshalb gilt für ASS die längere Frist von 10 Tagen; ein oder zwei Tage Pause beseitigen die Wirkung nicht. Wer in den 10 Tagen vor dem Termin ASS genommen hat, kann stärker bluten." },
        { typ: "ergaenzung", text: "Ärztlich verordnete Blutverdünner (zum Beispiel Marcumar oder Xarelto) darf der Kunde nicht eigenmächtig absetzen. Wer solche Medikamente nimmt, klärt das Piercing vorher mit seinem Arzt. Im Zweifel wird nicht gestochen." },
        { typ: "praxis", text: "Sag das schon bei der Terminvergabe. So kommt der Kunde vorbereitet und du musst niemanden wieder nach Hause schicken." }
      ],
      fragen: [
        ["Was soll der Kunde vor dem Piercen meiden?", ["Alkohol, Drogen, Koffein und blutverdünnende Mittel", "Alkohol und Sport, Koffein ist erlaubt", "Nur Alkohol und Drogen", "Feste Nahrung und Getränke"], "Alkohol und Drogen 2 Tage vorher, Koffein 24 Stunden vorher, blutverdünnende Mittel wie ASS 10 Tage vorher. Sie beeinflussen Kreislauf und Blutgerinnung.", "S. 6"],
        ["Welches Mittel zählt zu den Blutverdünnern?", ["Aspirin (ASS)", "Paracetamol", "Magnesium", "Vitamin C"], "Blutverdünner beeinträchtigen die Gerinnung.", "S. 6"],
        ["Wie lange vor dem Piercen soll der Kunde auf Koffein verzichten?", ["24 Stunden", "2 Stunden", "48 Stunden", "1 Woche"], "Auf Alkohol und Drogen verzichtet er 2 Tage vorher, auf blutverdünnende Mittel wie ASS 10 Tage vorher.", "S. 6"],
        ["Fall: Ein Kunde nimmt täglich ein vom Arzt verordnetes Blutverdünnungsmittel. Was tust du?", ["Er klärt das Piercing vorher mit seinem Arzt; im Zweifel steche ich nicht", "Er setzt das Mittel einfach ein paar Tage vor dem Termin ab", "Ich steche mit einer dünneren Kanüle, dann blutet es weniger", "Ich steche wie immer und drücke danach etwas länger ab"], "Verordnete Medikamente nie eigenmächtig absetzen.", "Ergänzung"]
      ]
    }
  ],
  uebung: [
    "Erkläre einer Freundin in zwei Sätzen, was das Wort „Piercing“ bedeutet.",
    "Zähle drei Gründe auf, warum im Studio keine Ohrlochpistole verwendet wird.",
    "Schreibe auf, was ein Kunde vor dem Termin meiden sollte und wie lange vorher."
  ]
});
