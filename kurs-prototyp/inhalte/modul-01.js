/* Modul 01 – Berufsbild und Geschichte. Quelle: Kursbuch Kap. 2 (S. 3–6).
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
        { typ: "praxis", text: "Kunden fragen oft nach „einem Piercing“ und meinen ein bestimmtes Schmuckstück. Kläre im Gespräch immer beides: die Stelle, die gestochen wird, und den Schmuck, der hinein soll." }
      ],
      fragen: [
        ["Was bedeutet das Wort „Piercing“?", ["Loch in der Haut (das Durchstechen selbst)", "Das Schmuckstück im Stichkanal", "Den Heilungsprozess nach dem Stich", "Den ersten Schmuck nach dem Stich"], "Oft wird es fälschlich mit dem Schmuck gleichgesetzt.", "S. 3"],
        ["Zu welcher Form der Körperkunst zählt Piercing?", ["Bodymodding", "Scarification", "Tätowierung", "Permanent Make-up"], "Piercing ist eine Form von Bodymodding oder Körperkunst.", "S. 3"],
        ["Durch welches Gewebe wird der Schmuck beim Piercing geführt?", ["Durch die Haut und das darunterliegende Fett- oder Knorpelgewebe", "Nur durch die Oberhaut, ohne tiefere Schichten", "Durch Haut und Muskelgewebe", "Nur durch Knorpel, nie durch Fettgewebe"], "Je nach Stelle durch Haut und Fettgewebe (zum Beispiel Ohrläppchen) oder durch Haut und Knorpel (zum Beispiel die Ohrkante).", "S. 3"]
      ]
    },
    {
      titel: "Ein kurzer Blick in die Geschichte",
      seite: "S. 3–4",
      inhalt: [
        { typ: "text", text: "Piercings gibt es seit Jahrtausenden und in fast allen Kulturen, als Initiationsritus (Aufnahmeritual) oder als Schmuck. Menschen wollten damit ihre Zugehörigkeit zu einer Gruppe zeigen und sich zugleich aus ihr hervorheben." },
        { typ: "text", text: "Ob mit Tattoos, Piercings, Scarifications (Schmucknarben), Frisuren oder Kleidung: Jeder Mensch hat seine eigene Art, sich auszudrücken." },
        { typ: "merke", text: "Gut zu wissen: Schon die berühmte Goldmaske des ägyptischen Pharaos Tutanchamun zeigt Ohrlöcher." }
      ],
      fragen: [
        ["Seit wann gibt es Piercings?", ["Seit Jahrtausenden, in fast allen Kulturen", "Erst seit der Punkbewegung der 1970er", "Seit dem Mittelalter, nur in Europa", "Seit etwa 100 Jahren"], "Piercings sind ein universelles Phänomen.", "S. 4"],
        ["Wozu dienten Piercings in vielen Kulturen?", ["Als Initiationsritus oder als Schmuck", "Vor allem als Heilmittel gegen Krankheiten", "Nur als Erkennungszeichen für Sklaven", "Nur als Zahlungsmittel"], "Piercings finden sich in fast allen Kulturen.", "S. 4"],
        ["Warum haben sich Menschen schon früh geschmückt?", ["Um Zugehörigkeit zu zeigen und sich zugleich hervorzuheben", "Vor allem aus medizinischen Gründen", "Hauptsächlich als Schutz vor Krankheiten", "Nur um den sozialen Rang zu verbergen"], "Jeder Mensch hat seine eigene Art, sich auszudrücken.", "S. 4"]
      ]
    },
    {
      titel: "Wie heute gestochen wird",
      seite: "S. 5",
      inhalt: [
        { typ: "text", text: "Heute stechen wir Piercings mit einer sogenannten Venenverweilkanüle, auch Braunüle genannt. Die Nadel steckt in einem Kunststoffüberzug." },
        { typ: "grafik", id: "kanuele" },
        { typ: "schritte", punkte: [
          "Die Nadel wird mit dem Kunststoffüberzug durch die Haut gestochen.",
          "Die Nadel wird herausgezogen und sofort fachgerecht im Nadelabwurfbehälter entsorgt, einem bruchsicheren Behälter für gebrauchte Nadeln.",
          "Der farbige Ansatz der Kanüle wird mit der Schere abgeschnitten (mehr dazu in Modul 9).",
          "Im Stichkanal bleibt nur der Kunststoffüberzug (das Röhrchen).",
          "Der Schmuck wird nur 2–3 mm in das Röhrchen gesteckt und schiebt es dann vor sich her durch den Stichkanal."
        ] },
        { typ: "achtung", text: "Schieben, niemals ziehen. Beim Ziehen ist die Gefahr zu groß, dass der Schmuck während des Einführens abgleitet." },
        { typ: "praxis", text: "Das Röhrchen schützt den frischen Stichkanal. Wenn du sauber schiebst, gleitet der Schmuck ohne zusätzlichen Schmerz hinein. Lass den Kunden dabei ausatmen." }
      ],
      fragen: [
        ["Womit werden Piercings heute professionell gestochen?", ["Mit einer Venenverweilkanüle (Braunüle)", "Mit einer Ohrlochpistole mit Einweg-Kartusche", "Mit einer massiven Piercingnadel ohne Überzug", "Mit einer Biopsiestanze bei jedem Piercing"], "Die Nadel steckt in einem Kunststoffüberzug.", "S. 5"],
        ["Was ist eine Braunüle?", ["Eine Venenverweilkanüle: Stahlnadel im Kunststoffüberzug", "Eine Zange zum Festhalten der Haut", "Ein Behälter für gebrauchte Nadeln", "Eine sterile Einwegspritze mit Stahlnadel"], "Braunüle ist ein anderer Name für die Venenverweilkanüle.", "S. 5"],
        ["Was passiert mit der Nadel nach dem Stich?", ["Sie wird herausgezogen und sofort im Nadelabwurfbehälter entsorgt", "Sie bleibt im Kunststoffüberzug, bis der Schmuck sitzt", "Sie wird in die Schutzkappe gesteckt und später entsorgt", "Sie wird desinfiziert und für den Zweitstich verwendet"], "Fachgerechte Entsorgung im Nadelabwurfbehälter.", "S. 5"],
        ["Was bleibt nach dem Stich im Stichkanal?", ["Der Kunststoffüberzug (das Röhrchen)", "Die Stahlnadel", "Die Nadel samt Überzug", "Nichts, der Kanal bleibt leer"], "In das Röhrchen wird der Schmuck eingeführt.", "S. 5"],
        ["Wie bringst du den Schmuck in den Stichkanal?", ["Ich schiebe ihn durch das Röhrchen", "Ich ziehe ihn am Röhrchen hinterher", "Ich drehe ihn ohne Röhrchen hinein", "Ich führe ihn über die liegende Stahlnadel ein"], "Schieben, nicht ziehen.", "S. 5"],
        ["Warum wird der Schmuck nicht gezogen?", ["Die Gefahr, dass er abgleitet, wäre zu groß", "Ziehen erzeugt Reibung, die den Schmuck zerkratzt", "Beim Ziehen bleibt immer das Röhrchen stecken", "Ziehen ist nur bei Ringen erlaubt"], "Deshalb gilt: schieben, niemals ziehen.", "S. 5"]
      ]
    },
    {
      titel: "Hygiene, Pflege und Abheilung",
      seite: "S. 5–6",
      inhalt: [
        { typ: "text", text: "Beim Piercen und in der Nachsorge muss auf ausreichende Hygiene geachtet werden, sonst kann sich das Piercing entzünden. Der Piercingraum muss so sauber sein wie ein OP-Raum im Krankenhaus: gründlich gereinigt und desinfiziert. Alles, was den Stichkanal berührt, ist steril, auch die Instrumente." },
        { typ: "text", text: "Auf die richtige Pflege und die Abheilzeiten musst du den Kunden zwingend hinweisen. Das frische Piercing sollte etwa zwei Wochen lang zwei- bis dreimal am Tag vom Kunden selbst mit einem geeigneten Mittel gereinigt werden, zum Beispiel mit Kochsalzlösung, Prontolind oder Octenisept." },
        { typ: "achtung", text: "Octenisept niemals bei Knorpelpiercings empfehlen, es kann Knorpelzellen schädigen. Prontolind darfst du dagegen auch bei Knorpelpiercings empfehlen. Bei Knorpelpiercings kommt bis zur Abheilung kein Leitungswasser an die Wunde: zum Abspülen nur sterile Kochsalzlösung, ab dem ersten Tag (mehr in Modul 10)." },
        { typ: "text", text: "Der Schmuck darf bis zu mehreren Monaten nach dem Piercen nicht gewechselt werden. Ein zu früher Wechsel kann die Heilung stören und Infektionen auslösen." }
      ],
      fragen: [
        ["Wie sauber muss der Piercingraum sein?", ["So sauber wie ein OP-Raum: gereinigt und desinfiziert; was den Stichkanal berührt, ist steril", "Wie ein Kosmetikstudio: sauber, aber ohne Desinfektion", "Der ganze Raum wird vor jedem Kunden sterilisiert", "Nur die Liege muss sauber sein"], "Einen Raum kann man nicht sterilisieren, wohl aber gründlich reinigen und desinfizieren.", "S. 5"],
        ["Wie lange soll ein frisches Piercing etwa gereinigt werden?", ["Etwa 2 Wochen, 2- bis 3-mal täglich", "Etwa 2 Wochen, einmal täglich", "Bis zur vollständigen Abheilung, stündlich", "3 Tage lang, 5-mal täglich"], "Vom Kunden selbst, mit einem geeigneten Mittel.", "S. 6"],
        ["Welches Pflegemittel darf bei Knorpelpiercings nie empfohlen werden?", ["Octenisept", "Prontolind", "Kochsalzlösung", "Sterile Kochsalzlösung aus der Sprühflasche"], "Octenisept kann Knorpelzellen schädigen. Prontolind ist am Knorpel erlaubt.", "S. 6"],
        ["Wie lange darf der Schmuck nach dem Piercen nicht gewechselt werden?", ["Bis zu mehreren Monaten, bis zur vollständigen Abheilung", "Etwa 2 Wochen, bis die Pflege endet", "Bis die Rötung verschwunden ist", "Nur in den ersten 3 Tagen"], "Ein früher Wechsel kann Infektionen auslösen.", "S. 6"],
        ["Fall: Eine Kundin mit frischem Helix (Piercing an der Ohrkante, also im Knorpel) fragt, ob sie Octenisept zur Pflege nehmen kann. Was antwortest du?", ["Nein, beim Knorpel nicht; ich empfehle Kochsalzlösung oder Prontolind", "Ja, verdünnt ist es für Knorpel geeignet", "Ja, wenn sie es nur abends nimmt", "Ja, aber nur in der ersten Woche"], "Octenisept kann Knorpelzellen schädigen. Prontolind ist erlaubt.", "S. 6"]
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
          "Die verwendeten Ersteinsätze (der erste Schmuck im frischen Stichkanal) sind je nach Material ungeeignet bis gefährlich für den Kunden."
        ] },
        { typ: "grafik", id: "pistole", titel: "Pistole oder Kanüle: was im Gewebe passiert" },
        { typ: "text", text: "Der Stecker der Pistole ist stumpf und wird mit Federkraft durch das Gewebe gedrückt. Das Gewebe wird gequetscht statt geschnitten; das bedeutet mehr Schwellung und eine langsamere Heilung. Dazu ist der Stecker kurz und sitzt eng an, sodass für die Schwellung kein Platz bleibt. Die Kanüle schneidet mit ihrem scharfen Schliff einen glatten Kanal, ist steril verpackt und wird nur einmal verwendet." },
        { typ: "praxis", text: "Kommt ein Kunde mit einem geschossenen Ohrloch, das nicht heilt, erklärst du ihm sachlich, warum die Methode ungeeignet ist, und berätst ihn zur Pflege. Schlechtreden von Kollegen ist dabei nicht nötig, die Fakten reichen." }
      ],
      fragen: [
        ["Warum gehört die Ohrlochpistole nicht ins Studio?", ["Gewebe kann einreißen, und sie ist nicht vollständig sterilisierbar", "Sie ist in Deutschland ausdrücklich gesetzlich verboten", "Sie funktioniert nur am Ohrläppchen, nicht am Knorpel", "Sie lässt sich nur mit Schmuck aus Stahl laden"], "Dazu kommen ungeeignete Ersteinsätze.", "S. 6"],
        ["Was kann mit Knorpel beim Schießen passieren?", ["Er kann splittern", "Er kann sich verformen und weicher werden", "Er verkalkt an der Stichstelle", "Er bildet sofort wildes Fleisch"], "Hautgewebe kann einreißen, Knorpel splittern.", "S. 6"],
        ["Was passiert mit Keimen beim Schießen mit der Pistole?", ["Sie fliegen durch den Raum", "Sie werden durch die Reibungswärme abgetötet", "Sie bleiben auf der Einweg-Kartusche", "Sie werden durch den Ohrstecker abgedichtet"], "Die Pistole ist zudem nicht vollständig sterilisierbar.", "S. 6"],
        ["Was gilt für die Ersteinsätze der Ohrlochpistole?", ["Sie sind je nach Material ungeeignet bis gefährlich", "Sie sind immer aus hochwertigem Titan", "Sie sind besonders lang, damit die Schwellung Platz hat", "Sie werden vor jedem Schuss sterilisiert"], "Die Stecker sind oft aus ungeeignetem Material und zu kurz.", "S. 6"],
        ["Warum heilt ein geschossenes Ohrloch oft langsamer?", ["Der stumpfe Stecker quetscht das Gewebe, statt es zu schneiden", "Der Stecker ist zu lang und bewegt sich zu viel", "Die Pistole kühlt das Gewebe zu stark ab", "Das Loch wird zu groß geschossen"], "Gequetschtes Gewebe schwillt stärker an. Die Kanüle schneidet einen glatten Kanal.", "Ergänzung"]
      ]
    },
    {
      titel: "Vorbereitung des Kunden",
      seite: "S. 6",
      inhalt: [
        { typ: "text", text: "Vor dem Piercen soll der Kunde zwei Tage (48 Stunden) lang keinen Alkohol und keine Drogen zu sich nehmen, 24 Stunden lang kein Koffein und 10 Tage lang keine blutverdünnenden Mittel wie Aspirin/ASS. Diese Mittel können den Kreislauf und die Blutgerinnung beeinträchtigen." },
        { typ: "text", text: "Ärztlich verordnete Blutverdünner (zum Beispiel Marcumar oder Xarelto) darf der Kunde nicht eigenmächtig absetzen. Wer solche Medikamente nimmt, klärt das Piercing vorher mit seinem Arzt. Im Zweifel wird nicht gestochen." },
        { typ: "merke", text: "Gut zu wissen: Eine einzige ASS-Tablette wirkt etwa 7 bis 10 Tage nach. Deshalb gilt für ASS die längere Frist." },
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
