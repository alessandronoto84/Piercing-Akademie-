/* Modul 08 – Piercing-Arten. Quelle: Kursbuch Kap. 10 (S. 74–110). Datenblätter nach Buch; Intimbereich ohne Bilder.
   Zu jedem Datenblatt erzeugt werkzeuge/fragen-erzeugen.js zusätzlich Fragen zu Ersteinsatz, Kanüle und Klemme (fragen-generiert.js). */
window.KURS = window.KURS || { module: [] };
(function () {
  function db(name, beschreibung, ersteinsatz, kanuele, klemme, hinweis, seite) {
    return { typ: "datenblatt", name: name, beschreibung: beschreibung, ersteinsatz: ersteinsatz, kanuele: kanuele, klemme: klemme, hinweis: hinweis || "", seite: seite };
  }
  var NICHT = "NICHT DURCHFÜHREN. Gefahr einer ernsthaften Schädigung.";
  KURS.module.push({
    nr: 8,
    titel: "Piercing-Arten",
    quelle: "Kursbuch Kap. 10, S. 74–110",
    ziel: "Du kennst für jedes Piercing Lage, Ersteinsatz, Kanüle und Klemme, und du weißt, welche Piercings du als Anfänger ablehnst oder grundsätzlich nicht durchführst.",
    lektionen: [
      {
        titel: "So liest du ein Datenblatt",
        seite: "S. 74",
        inhalt: [
          { typ: "text", text: "Zu jedem Piercing gibt es ein Datenblatt mit vier Angaben: wo es sitzt, welcher Ersteinsatz passt, welche Kanülenstärke du nimmst und womit du die Stelle hältst (Klemme, Nadelauffangrohr oder freihand). Im Hinweis stehen die Gruppe (A bis D, siehe Liste unten) und genau ein Standard der Akademie: eine Kanüle, eine Klemme (oder freihand) und ein Ersteinsatz mit Stärke und Länge bzw. Innendurchmesser. Andere Möglichkeiten stehen höchstens als „Alternative“ dabei." },
          { typ: "achtung", text: "Der Ersteinsatz braucht stets eine Überlänge von etwa 4 mm, weil der frische Stichkanal anschwellen kann. Er darf während der Heilung nie durch Kugeln oder Plättchen eingeengt werden. Das gilt für Stäbe; bei Ringen (zum Beispiel Helix, Septum, Prinz Albert) kommt es auf einen ausreichend großen Innendurchmesser an." },
          { typ: "text", text: "Mindestalter (Empfehlung der Akademie, Modul 2): Ohrlöcher (Lobe) ab 10 Jahren, andere Piercings ab 14, Knorpelpiercings sowie Brust und Intim ab 18. Unter 18 nur mit schriftlicher Einwilligung der Erziehungsberechtigten; ein Erziehungsberechtigter ist persönlich dabei. Upper Lobe und Septum ab 14, Nostril (Knorpel) ab 18. Ab welchem Alter du stichst, entscheidest du für dein Studio selbst." },
          { typ: "liste", titel: "Welche Piercings du als Anfänger stichst", punkte: ["Gruppe A – als Anfänger: ja. Lobe, Upper Lobe, Helix, Tragus, Conch (nur mit Kanüle), Nostril, Septum, Augenbraue (vertikal), Labret (Unterlippe), Medusa, Monroe, Madonna, Zunge, Bauchnabel, Brustwarze (horizontal).", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Rook, Daith, Anti-Tragus, Snug, Industrial, Allergiepiercing, Lippenbändchen (Smiley), Christina, Klitorisvorhaut (vertikal), Schamlippe, Frenulum, Hafada, Guiche, Bauchnabel unterhalb (inverse), Brustwarze bei Schlupfwarzen. Gruppe B übst du zusätzlich am Silikonmodell, idealerweise mit einem Praxistag oder Coaching.", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Bridge, Cheek, vertikales Labret, Surface, Dermal Anchor, jede Punch-Technik (auch Conch und Tragus mit Punch), Prinz Albert, Dydoe, Pubic.", "Gruppe D – nie. Ampallang, Apadravya, Klitoris direkt, Prinzessin Albertina, Fourchette."] },
          { typ: "merke", text: "So liest du den Standard: Bei Stäben gilt Länge = gemessener Stichkanal + etwa 4 mm; das Datenblatt nennt die Startgröße, die meist passt. Kanüle und Schmuckstärke gehören zusammen: 18G → 1,2 mm, 16G → 1,6 mm. Snaptile heißt immer: Einweg, steril. Septumzange heißt: Einweg, steril (eine Kunststoff-Klemme wie das Snaptile, nur dreieckig). Gazeklemme heißt: steril, am einfachsten als Einweg-Gazeklemme (eine Mehrweg-Gazeklemme nur, falls du sie nach jedem Kunden sterilisierst: Autoklav oder Sterilisations-Dienstleister); sie kommt nur dort zum Einsatz, wo das Snaptile zu klein ist. Ersteinsätze sind immer aus Titan oder PTFE. 14G (Prinz Albert, Tunnel) brauchst du am Anfang nicht." },
          { typ: "merke", text: "In den folgenden Lektionen lernst du jedes Piercing einzeln. Nach jeder Lektion fragt der Kurs den Standard aus den Datenblättern ab: Ersteinsatz, Kanüle und Klemme." }
        ],
        fragen: [
          ["Welche Informationen enthält jedes Datenblatt?", ["Lage, Ersteinsatz, Kanüle und Klemme", "Lage, Preis und Abheilzeit", "Ersteinsatz, Pflegemittel und Preis", "Nur Kanüle und Klemme"], "So sind alle Datenblätter aufgebaut.", "S. 74"],
          ["Fall: Der Stichkanal ist 8 mm lang. Wie lang wählst du den Stab des Ersteinsatzes?", ["Etwa 12 mm", "Genau 8 mm", "Etwa 9 mm", "Etwa 20 mm"], "Stichkanal plus etwa 4 mm Überlänge, weil der frische Stichkanal anschwellen kann.", "S. 74"],
          ["Was bedeutet „Freihand“ im Datenblatt?", ["Gestochen wird ohne Klemme oder Nadelauffangrohr", "Der Kunde hält die Stelle selbst", "Gestochen wird ohne Handschuhe", "Gestochen wird ohne Markierung"], "Statt Klemme oder Nadelauffangrohr.", "S. 74–110"]
        ]
      },
      {
        titel: "Lobe und Upper Lobe",
        seite: "S. 74–75",
        inhalt: [
          { typ: "grafik", id: "ohr" },
          db("Lobe", "Ohrläppchen. Kann zu einem Tunnel gepuncht oder gedehnt werden: mit Gleitgel und Dehnstab bzw. Dehnschnecke den abgeheilten Stichkanal um 1 bis 2 mm pro Monat dehnen.", "Labret 1,2 × 8 mm", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Labret 1,2 × 8 mm. Ein Tunnel (14G oder Punch) gehört zu Gruppe C und ist kein Anfänger-Thema.", "S. 74"),
          db("Upper Lobe", "Durch das obere Ohrläppchen. Neben dem herkömmlichen Ohrloch werden oft mehrere Upper Lobes in einer Reihe getragen.", "Labret 1,2 × 8 mm", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Labret 1,2 × 8 mm. Mindestalter: ab 14 (weiches Gewebe, aber kein normales Ohrloch; Modul 2).", "S. 75")
        ],
        fragen: [
          ["Wie dehnst du einen abgeheilten Lobe?", ["Mit Gleitgel und Dehnstab um 1 bis 2 mm pro Monat", "Mit Dehnstab um 1 bis 2 mm pro Woche", "Direkt nach dem Stechen mit 14G", "Um 5 mm pro Monat"], "Oder zu einem Tunnel punchen.", "S. 74"],
          ["Wo sitzt das Upper Lobe?", ["Im oberen Ohrläppchen", "Am Übergang zum Helix", "Im Anti-Tragus", "Im Knorpel über dem Ohrläppchen"], "Oft mehrere in einer Reihe.", "S. 75"]
        ]
      },
      {
        titel: "Tragus und Anti-Tragus",
        seite: "S. 76–77",
        inhalt: [
          db("Tragus", "Knorpelfortsatz am Gehöreingang.", "Labret 1,2 × 8 mm", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Labret 1,2 × 8 mm. Gestochen wird wie in der Animation. Alternative: Traguszange. Zum Herausziehen des Röhrchens kannst du die Klemmzange nehmen (optional; sie berührt nur das Röhrchen, nach jedem Kunden reinigen und desinfizieren). Kein Punch (Gruppe C).", "S. 76"),
          { typ: "animation", id: "labor-tragus" },
          db("Anti-Tragus", "Der dem Tragus gegenüberliegende Knorpelfortsatz.", "Banane 1,2 × 10 mm", "18G", "Nadelauffangrohr", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 18G-Kanüle, Nadelauffangrohr, Banane 1,2 × 10 mm.", "S. 77")
        ],
        fragen: [
          ["Was ist der Tragus?", ["Der Knorpelfortsatz am Gehöreingang", "Der Knorpelfortsatz gegenüber dem Gehöreingang", "Die innere Ohrmuschel", "Die Helixwurzel"], "Datenblatt Tragus.", "S. 76"],
          ["Wo liegt der Anti-Tragus?", ["Gegenüber dem Tragus, über dem Ohrläppchen", "Am oberen Ohrrand", "Vor dem Gehöreingang", "In der inneren Ohrmuschel"], "Ebenfalls ein Knorpelfortsatz.", "S. 77"]
        ]
      },
      {
        titel: "Helix, Industrial und Allergiepiercing",
        seite: "S. 78, 83–84",
        inhalt: [
          db("Helix", "Überall an der Ohrkante möglich, von direkt oberhalb des Ohrläppchens bis oberhalb um die Ohrmuschel-Rundung herum.", "Klemmkugelring (BCR) 1,2 mm, Innendurchmesser 10 mm", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Klemmkugelring (BCR) 1,2 mm, Innendurchmesser 10 mm. Den Ring nur mit der Ringöffnungszange leicht öffnen und die Kugel mit der Pinzette einsetzen, wie in der Animation; beide Instrumente kommen dafür gereinigt und desinfiziert ins Tray (sie haben keinen Blutkontakt). Alternative: Labret 1,2 × 8 mm.", "S. 78"),
          db("Industrial", "Auch Scaffold. Der obere Rand der Ohrmuschel wird nahe dem Kopf und gegenüberliegend am äußeren Rand durchstochen, sodass ein langer Barbell durch beide Stichkanäle geht. Anatomisch sind es zwei Helix-Piercings.", "Barbell 1,6 × 38 mm", "16G", "Freihand", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 16G-Kanüle, freihand, Barbell 1,6 × 38 mm. Gestochen wird wie in der Animation.", "S. 84"),
          db("Allergiepiercing", "Oben mittig durch die Wölbung des Helix, am Akupunkturpunkt „Antihistamin“. Durch die dauerhafte Stimulation sollen Allergien gemildert werden.", "Banane 1,2 × 8 mm", "18G", "Nadelauffangrohr", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 18G-Kanüle, Nadelauffangrohr, Banane 1,2 × 8 mm. Keine Heilversprechen geben oder damit werben.", "S. 83")
        ],
        fragen: [
          ["Wo kann ein Helix gestochen werden?", ["Überall an der Ohrkante", "Nur am oberen Ohrrand", "Nur in der Antihelix", "Nur an der Helixwurzel"], "Von oberhalb des Ohrläppchens bis um die Rundung.", "S. 78"],
          ["Wie viele Helix-Piercings ist ein Industrial anatomisch?", ["Zwei", "Eins", "Drei", "Ein Helix und ein Rook"], "Ein langer Barbell geht durch beide.", "S. 84"],
        ]
      },
      {
        titel: "Conch und Snug",
        seite: "S. 79, 82",
        inhalt: [
          db("Conch", "Durch die innere oder äußere Ohrmuschel. Standard ist die innere Conch, wie in der Animation; die äußere Conch stichst du genauso, ebenfalls nur mit der Kanüle.", "Labret 1,2 × 9 mm", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Labret 1,2 × 9 mm. Gestochen wird in der Regel von vorn, von der sichtbaren Seite, nach hinten. Nur mit der Kanüle: Ein Conch mit Punch gehört zu Gruppe C.", "S. 79"),
          { typ: "animation", id: "labor-conch" },
          db("Snug", "Durch den Ohrknorpel in der inneren Knorpelauswölbung parallel zur Ohrkante. Nur möglich, wenn der Bereich der Ohrmuschel ausreichend ausgeprägt ist.", "Banane 1,2 × 10 mm", "18G", "Nadelauffangrohr", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 18G-Kanüle, Nadelauffangrohr, Banane 1,2 × 10 mm.", "S. 82")
        ],
        fragen: [
          ["Wo sitzt das Conch?", ["In der inneren oder äußeren Ohrmuschel", "In der Helixwurzel", "Im Knorpelsteg der Antihelix", "Am Gehöreingang"], "Datenblatt Conch.", "S. 79"],
          ["Wann ist ein Snug möglich?", ["Nur wenn dieser Bereich der Ohrmuschel ausgeprägt genug ist", "Bei jedem Ohr, die Form spielt keine Rolle", "Nur bei Kunden ohne Helix-Piercing", "Nur mit Biopsiestanze statt Kanüle"], "Datenblatt Snug.", "S. 82"]
        ]
      },
      {
        titel: "Rook und Daith",
        seite: "S. 80–81",
        inhalt: [
          db("Rook", "Senkrecht in der Antihelix, dem Knorpelsteg, der die Ohrmuschelhöhle nach hinten umrandet.", "Banane 1,2 × 10 mm", "18G", "Nadelauffangrohr", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 18G-Kanüle, Nadelauffangrohr, Banane 1,2 × 10 mm. Gestochen wird wie in der Animation. Einen Ring (Innendurchmesser 8–10 mm) erst nach der Heilung.", "S. 80"),
          { typ: "animation", id: "labor-rook" },
          db("Daith", "Durch die Helixwurzel, die Knorpelfalte direkt über dem Gehörgang. Die Wirkung gegen Migräne ist wissenschaftlich nicht belegt.", "Banane 1,2 × 8 mm", "18G, gerade", "Nadelauffangrohr", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 18G-Kanüle, Nadelauffangrohr, Banane 1,2 × 8 mm. Gestochen wird gerade: Die sterile Kanüle nie von Hand biegen, sonst kann der Kunststoffüberzug abknicken und die Sterilität ist gefährdet. Einen Ring (Innendurchmesser 8–10 mm) erst nach der Heilung. Keine Heilversprechen geben oder damit werben.", "S. 81")
        ],
        fragen: [
          ["Wo sitzt der Rook?", ["Senkrecht in der Antihelix", "Waagerecht in der Helixwurzel", "Im Tragus", "In der inneren Conch"], "Der Knorpelsteg um die Ohrmuschelhöhle.", "S. 80"],
          ["Warum werden Rook und Daith mit Nadelauffangrohr gestochen?", ["In der inneren Ohrmuschel passt keine Zange", "Weil sie besonders stark bluten", "Weil sie mit Punch gestochen werden", "Weil sie besonders dicke Kanülen brauchen"], "Das Rohr schützt das umliegende Gewebe.", "S. 68"],
          ["Darfst du das Daith als Mittel gegen Migräne bewerben?", ["Nein", "Ja, mit „kann helfen“", "Ja, wenn Studien zitiert werden", "Nur mündlich, nicht schriftlich"], "Keine Heilversprechen.", "S. 81"]
        ]
      },
      {
        titel: "Nase: Nostril und Septum",
        seite: "S. 85, 88",
        inhalt: [
          db("Nase (Nostril)", "Durch den Nasenflügel.", "Labret 1,2 × 7 mm, Platte innen", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Labret 1,2 × 7 mm, Platte innen. Knorpel: ab 18 (Modul 2).", "S. 85"),
          { typ: "animation", id: "labor-nostril" },
          db("Septum", "Durch das Bindegewebe unterhalb des Nasenscheidewandknorpels, den „Sweet Spot“, den du vor dem Stich ertastest. Dehnbar für größeren Schmuck.", "Hufeisen 1,2 mm, Innendurchmesser 8 mm (große Nase: 9 mm)", "18G", "Septumzange", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Septumzange, Hufeisen 1,2 mm, Innendurchmesser 8 mm (große Nase: 9 mm). Die Septumzange ist steril und Einweg: eine Kunststoff-Klemme wie das Snaptile, nur in dreieckiger Form. Gestochen wird wie in der Animation.", "S. 88"),
          { typ: "animation", id: "labor-septum" }
        ],
        fragen: [
          ["Wodurch wird das Nostril gestochen?", ["Durch den Nasenflügel", "Durch die Nasenscheidewand", "Durch den Nasenrücken", "Durch die Nasenspitze"], "Datenblatt Nostril.", "S. 85"],
          ["Durch welches Gewebe wird das Septum gestochen?", ["Durch das Bindegewebe unterhalb des Scheidewandknorpels", "Mitten durch den Knorpel der Nasenscheidewand", "Durch das Nasenbein oberhalb des Knorpels", "Durch den Nasenflügel von außen nach innen"], "Dehnbar für größeren Schmuck.", "S. 88"]
        ]
      },
      {
        titel: "Augenbraue und Bridge",
        seite: "S. 89, 91",
        inhalt: [
          { typ: "grafik", id: "augenbraue" },
          db("Augenbraue", "Nur vertikal, also senkrecht oder leicht schräg der Wuchsrichtung folgend. Die beiden Punkte liegen etwa 8 mm auseinander (etwa 8 mm Stichkanal).", "Banane 1,2 × 12 mm", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Banane 1,2 × 12 mm. Gestochen wird vertikal, in der Regel von unten nach oben. Brauenhaare nicht rasieren, nur glatt streichen. Nur im äußeren Drittel der Augenbraue stechen: Innen treten Nerven und Gefäße aus (siehe Modul 3). Horizontal ist es ein Surface-Piercing (Gruppe C).", "S. 89"),
          { typ: "animation", id: "labor-augenbraue" },
          db("Bridge", "Auch Erl. Am oberen Ende des Nasenrückens, waagerecht auf dem Nasenbein zwischen den Augen. Zu tief kann es auf Nervenbahnen drücken, zu oberflächlich wächst es heraus.", "Barbell 1,2 × 12 mm", "18G", "Snaptile", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Standard der Akademie (erst für Erfahrene): 18G-Kanüle, Snaptile, Barbell 1,2 × 12 mm (nicht im Starterpaket).", "S. 91")
        ],
        fragen: [
          ["Wie lang ist der Stichkanal beim Augenbrauenpiercing etwa?", ["8 mm", "4 mm", "12 mm", "2 cm"], "Datenblatt Augenbraue.", "S. 89"],
          ["Fall: Eine Kundin möchte das Augenbrauenpiercing ganz innen, nahe der Nasenwurzel. Was tust du?", ["Ich lehne ab und biete das äußere Drittel an", "Ich steche dort, aber besonders oberflächlich", "Ich steche dort mit einer dünneren Kanüle", "Ich steche dort, wenn sie dafür unterschreibt"], "Innen treten Nerven und Gefäße aus; eine Verletzung kann Taubheit an Stirn und Oberlid verursachen.", "S. 89"],
          ["Wie verhältst du dich als Anfänger beim Wunsch nach einem Bridge?", ["Ich lehne ab", "Ich steche es besonders oberflächlich", "Ich steche es besonders tief", "Ich steche es mit 14G"], "Als Anfänger ablehnen.", "S. 91"]
        ]
      },
      {
        titel: "Lippe: Labret, vertikales Labret und Medusa",
        seite: "S. 86, 93",
        inhalt: [
          db("Labret", "Im engeren Sinn ein Piercing der Unterlippe; an der Oberlippe heißt es Medusa (mittig im Philtrum, der Rinne unter der Nase) bzw. Madonna oder Monroe (seitlich versetzt). Mehr als 3 mm Abstand zum Lippenrot.", "Labret 1,2 × 10 mm", "18G", "Snaptile", "Gruppe A – als Anfänger: ja. Standard der Akademie: 18G-Kanüle, Snaptile, Labret 1,2 × 10 mm. Medusa, Monroe und Madonna stichst du wie das Labret: 18G, Snaptile, Labret 1,2 × 10 mm, Stich von außen, Platte innen, Kugel außen. Medusa sitzt mittig im Philtrum, Monroe über der Oberlippe auf der linken Gesichtsseite des Kunden, Madonna auf der rechten. Monroe und Madonna sitzen etwa über dem Eckzahn, zwischen Philtrum und Mundwinkel, mit demselben Abstand zum Lippenrot. An der Oberlippe prüfst du vorher innen das Lippenbändchen: Ist es im Weg, lehnst du ab. Abstand zum Lippenrot mehr als 3 mm; die Platte darf nicht auf das Zahnfleisch drücken. Mund: Vorher spült der Kunde 1 Minute mit Chlorhexamed, innen tupfst du trocken. Außen desinfizierst du die Haut vor dem Anzeichnen mit Alkoholtupfern, innen nicht; nach dem Anzeichnen wischst du nicht mehr darüber (9a). Kodan sprühst du nur außen auf die Haut, mit einem Tupfer vor dem Mund; der Kunde hält den Mund geschlossen.", "S. 86"),
          { typ: "animation", id: "labor-labret" },
          { typ: "animation", id: "labor-medusa" },
          db("Vertikales Labret", "Senkrecht durch die Mitte der Unterlippe: ein Ende sitzt oben auf der Lippe, das andere unterhalb der Lippe. Falsch gestochen kann die Lippe einreißen oder dauerhaft einfallen.", "Banane 1,2 × 10 mm", "18G", "Freihand", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Standard der Akademie (erst für Erfahrene): 18G-Kanüle, freihand, Banane 1,2 × 10 mm. Als Lernender stichst du nicht ins Lippenrot.", "S. 93")
        ],
        fragen: [
          ["Wie viel Abstand hält ein Labret-Piercing zum Lippenrot?", ["Mehr als 3 mm", "Genau 1 mm", "Kein Abstand, direkt am Lippenrot", "Mehr als 1 cm"], "Datenblatt Labret.", "S. 86"],
          ["Wie heißt ein Piercing mittig in der Oberlippe, im Philtrum?", ["Medusa", "Monroe", "Smiley", "Vertikales Labret"], "Labret im engeren Sinn ist die Unterlippe.", "S. 86"],
          ["Was kann ein falsch gestochenes vertikales Labret verursachen?", ["Einreißen oder dauerhaftes Einfallen der Lippe", "Druck auf Nervenbahnen der Stirn", "Schäden am Zungenbändchen", "Eine Perichondritis"], "Als Anfänger ablehnen.", "S. 93"]
        ]
      },
      {
        titel: "Lippenbändchen und Zunge",
        seite: "S. 87, 90",
        inhalt: [
          db("Lippenbändchen (Smiley)", "Durch das Frenulum, das die Oberlippe in der Mitte mit dem Zahnfleisch verbindet; nur beim Lächeln sichtbar.", "Hufeisen 1,2 mm, Innendurchmesser 6 mm (hohes Bändchen: 8 mm)", "18G", "Septumzange", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 18G-Kanüle, Septumzange, Hufeisen 1,2 mm, Innendurchmesser 6 mm (hohes Bändchen: 8 mm). Im Mund kein Alkoholtupfer und kein Kodan: Vorher spült der Kunde 1 Minute mit Chlorhexamed, danach tupfst du die Stelle mit einem sterilen Tupfer trocken.", "S. 87"),
          db("Zunge", "Vertikal durch die Mitte der Zunge, von unten nach oben gestochen. Der Einstich liegt unten mittig vor dem Zungenbändchen, zwischen den beiden sichtbaren Venen; weder das Bändchen noch die Venen dürfen verletzt werden. Der Austritt liegt oben mittig, etwa 1,5–2 cm hinter der Zungenspitze. Die Venen vorher mit der Taschenlampe ansehen. Kein Alkoholtupfer und kein Kodan an der Zunge: Vorher spült der Kunde 1 Minute mit Chlorhexamed, danach tupfst du die Zunge mit einem sterilen Tupfer trocken. Sofort mit Eiswürfel kühlen (Eiswürfel aus Kamillentee empfehlen), auf mögliche Zahnschäden hinweisen.", "Barbell 1,6 × 20 mm aus Titan, nie PTFE (mindestens 19 mm; nach 10 bis 14 Tagen ggf. kürzer)", "16G", "Gazeklemme", "Gruppe A – als Anfänger: ja. Standard der Akademie: 16G-Kanüle, Gazeklemme, Barbell 1,6 × 20 mm aus Titan, nie PTFE (mindestens 19 mm; nach 10 bis 14 Tagen ggf. kürzer). Kürzen nur durch den Piercer, steril und mit Ersteinsatz-Material (siehe unten und Modul 10).", "S. 90"),
          { typ: "animation", id: "labor-zunge" },
          { typ: "schritte", titel: "Zunge kürzen nach 10 bis 14 Tagen", punkte: [
            "Der Kunde kommt nach 10 bis 14 Tagen wieder. Gekürzt wird nur, wenn die Schwellung abgeklungen ist und die Kugeln nicht mehr eindrücken.",
            "Hände desinfizieren und sterile Handschuhe anziehen. Der Kunde spült mit Chlorhexamed.",
            "Einen neuen sterilen Titan-Barbell 1,6 × 16 mm vorbereiten. Die Länge ist Zungendicke + etwa 2–3 mm.",
            "Die Zunge mit einem sterilen Tupfer festhalten und die obere Kugel abdrehen.",
            "Die Einführhilfe 1,6 mm unten in den alten Stab schrauben bzw. stecken. Den alten Stab nach oben herausschieben, sodass die Einführhilfe im Kanal bleibt.",
            "Den neuen Barbell auf die Einführhilfe setzen, nach unten durchschieben und die obere Kugel fest aufdrehen.",
            "Nicht mit Kodan behandeln, den Kunden mit Chlorhexamed spülen lassen."
          ] }
        ],
        fragen: [
          ["Warum heißt das Lippenbändchen-Piercing auch Smiley?", ["Weil es nur beim Lächeln sichtbar ist", "Weil es ein Lächeln formt", "Weil es durch die Mundwinkel geht", "Weil es ein Labret mit Smiley-Kugel ist"], "Durch das Frenulum.", "S. 87"],
          ["In welche Richtung wird die Zunge gestochen?", ["Von unten nach oben", "Von oben nach unten", "Seitlich von links", "Schräg von vorn"], "Datenblatt Zunge.", "S. 90"],
          ["Womit kühlt der Kunde nach dem Zungenpiercing?", ["Mit Eiswürfeln, am besten aus Kamillentee", "Mit Eisspray direkt auf die Zunge", "Mit kalter Milch oder Joghurt", "Mit Lidocain-Spray aus der Apotheke"], "Sofort nach dem Stechen.", "S. 90"],
          ["Wann kann der Barbell beim Zungenpiercing gekürzt werden?", ["Nach etwa 10 bis 14 Tagen, wenn die Schwellung abgeklungen ist", "Nach 2 Tagen", "Nach 3 Monaten", "Nie, die Länge bleibt"], "Ersteinsatz: Barbell 1,6 × 20 mm aus Titan. Gekürzt wird nur durch den Piercer, steril, mit einem neuen Titan-Barbell, zum Beispiel 1,6 × 16 mm.", "S. 90"],
          ["Wie lang ist der Barbell beim Zungenpiercing?", ["Mindestens 19 mm; die Akademie nimmt 20 mm", "Mindestens 12 mm; die Akademie nimmt 14 mm", "Genau 16 mm", "Mindestens 38 mm"], "Datenblatt Zunge: Die Zunge schwillt an, deshalb braucht der Barbell Überlänge.", "S. 90"]
        ]
      },
      {
        titel: "Cheek",
        seite: "S. 92",
        inhalt: [
          { typ: "grafik", id: "wange" },
          db("Cheek", "Wangenpiercing, oft an der Stelle eines Grübchens. Hier verlaufen wichtige Arterien und Nerven; es droht eine Verunstaltung, durchs Piercen entstandene Grübchen können dauerhaft bleiben.", "Labret 1,2 × 12 mm", "18G", "Snaptile", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Standard der Akademie (erst für Erfahrene): 18G-Kanüle, Snaptile, Labret 1,2 × 12 mm. Nur durch professionelle Piercer.", "S. 92")
        ],
        fragen: [
          ["Was droht laut Datenblatt bei einem Cheek-Piercing?", ["Eine Verunstaltung des Gesichts", "Ein Verlust des Geschmackssinns", "Eine Lähmung der Zunge", "Ein Einriss des Lippenrots"], "Dort verlaufen wichtige Arterien und Nerven; Anfänger lehnen das Cheek ab.", "S. 92"],
          ["Fall: Ein Kunde wünscht sich Cheek-Piercings, du bist noch Anfänger. Was tust du?", ["Ich lehne ab und verweise an einen erfahrenen Piercer", "Ich steche sie mit der 18G-Kanüle", "Ich steche sie freihand ohne Klemme", "Ich steche zuerst nur eine Seite"], "Datenblatt Cheek: nur durch professionelle Piercer.", "S. 92"]
        ]
      },
      {
        titel: "Bauchnabel",
        seite: "S. 94",
        inhalt: [
          db("Bauchnabel", "Vertikal, etwa 1 cm Stichkanallänge. Standard ist oberhalb des Nabels. Unterhalb (inverse) ist seltener, heilt schwerer und gehört zu Gruppe B: erst, wenn du die Gruppe A sicher stichst. Im Liegen stechen: Das erleichtert die Arbeit und beugt Kreislaufproblemen vor. Die Markierung vorher im Stehen kontrollieren, weil sich der Nabel im Liegen verschiebt. Danach immer mit sterilem Pflaster abkleben. Der Kunde schützt die Stelle die nächsten 3 Tage mit frischem Pflaster, vor allem gegen Reibung durch die Kleidung; in der Heilungszeit möglichst nicht baden oder schwimmen, lässt sich Schwimmen nicht vermeiden, mit wasserdichtem Wundpflaster.", "Banane PTFE 1,6 × 14 mm", "16G", "Gazeklemme", "Gruppe A – als Anfänger: ja. Standard der Akademie: 16G-Kanüle, Gazeklemme, Banane PTFE 1,6 × 14 mm. Gestochen wird wie in der Animation. Ein Glitzerstein am Ersteinsatz nur, wenn er fest gefasst ist (nicht geklebt) und außen sitzt (Modul 6).", "S. 94"),
          { typ: "animation", id: "labor-bauchnabel" }
        ],
        fragen: [
          ["Wie wird ein Bauchnabelpiercing gestochen?", ["Im Liegen, um Kreislaufproblemen vorzubeugen", "Im Stehen, damit der Nabel richtig sitzt", "Im Sitzen", "Im Stehen, danach im Liegen kontrollieren"], "Erleichtert auch die Arbeit.", "S. 94"],
          ["Wie lang ist der Stichkanal beim Bauchnabel etwa?", ["1 cm", "5 mm", "2 cm", "3 cm"], "Datenblatt Bauchnabel.", "S. 94"],
          ["Wie lange soll der Kunde ein Pflaster tragen?", ["Die nächsten 3 Tage", "Nur am ersten Tag", "2 Wochen", "Bis zur vollständigen Abheilung"], "Steriles Pflaster.", "S. 94"]
        ]
      },
      {
        titel: "Brustwarze",
        seite: "S. 95",
        inhalt: [
          db("Brustwarze", "Abheilzeit 3 bis 12 Monate. Als Anfänger stichst du nur horizontal, durch die Basis der Brustwarze, dort, wo sie in den Warzenhof übergeht. Die beiden Punkte liegen auf gleicher Höhe; ihr Abstand ist die Breite der Brustwarze an der Basis. Die Stichrichtung (von außen oder von innen) ist nicht entscheidend. Wichtig ist, dass die Nadel waagerecht genau durch beide Punkte geht. Stich von der Seite, die du besser siehst. Bei Frauen und Männern möglich. Es gibt Schlupfwarzen (Hohlwarzen), die nach innen gezogen sind. Man kann versuchen, sie vorsichtig herauszudrücken. Als Anfänger gehören Schlupfwarzen aber zu Gruppe B. Normale Brustwarzen stichst du wie beschrieben. Zum Anzeichnen den Oberkörper komplett frei machen. Danach immer mit sterilem Pflaster abkleben und Pflaster für 3 Tage empfehlen.", "Barbell 1,6 × 16 mm (kleine Brustwarze: 14 mm)", "16G", "Gazeklemme", "Gruppe A – als Anfänger: ja. Standard der Akademie: 16G-Kanüle, Gazeklemme, Barbell 1,6 × 16 mm (kleine Brustwarze: 14 mm). Gestochen wird horizontal durch die Basis der Brustwarze, wie in der Animation. Vertikal nur mit Erfahrung und nur, wenn die Brustwarze hoch genug ist. Wenn du kannst, stich deine erste Brustwarze am Praxistag unter Aufsicht. Wenn du dafür noch Übung willst, hol dir das Übungspad dazu und übe dort vorher (empfohlen). Einen Praxistag kannst du nach dem Kurs dazubuchen: Auf der Abschluss-Seite bekommst du ihn als Absolvent zum Exklusivpreis.", "S. 95"),
          { typ: "animation", id: "labor-brustwarze" }
        ],
        fragen: [
          ["Was muss zum Anzeichnen eines Brustwarzenpiercings geschehen?", ["Den Oberkörper komplett frei machen", "Nur die eine Seite frei machen", "Den Kunden hinlegen", "Die Brustwarze vorher kühlen"], "Datenblatt Brustwarze.", "S. 95"],
          ["Wie lange heilt ein Brustwarzenpiercing?", ["3 bis 12 Monate", "1 bis 2 Monate", "Etwa 2 Wochen", "Etwa 1 Monat"], "Datenblatt Brustwarze; alle Abheilzeiten in Modul 10.", "S. 49"]
        ]
      },
      {
        titel: "Surface",
        seite: "S. 96",
        inhalt: [
          db("Surface", "Oberflächenpiercing an Stellen, die weder konvex noch konkav sind; Ein- und Austritt liegen auf einer Ebene. Wird häufiger abgestoßen und wächst heraus, die Heilung dauert deutlich länger. Passender Schmuck und präzise Platzierung senken das Risiko.", "Surface Bar 1,6 mm, Länge nach Messung", "16G", "Freihand", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Standard der Akademie (erst für Erfahrene): 16G-Kanüle, freihand, Surface Bar 1,6 mm, Länge nach Messung (nicht im Starterpaket). Dermal Anchor: nicht für Anfänger (Gruppe C), wie jede Punch-Technik.", "S. 96")
        ],
        fragen: [
          ["Was ist typisch für Surface-Piercings?", ["Sie werden häufiger abgestoßen und heilen deutlich länger", "Sie heilen schneller als Lobe", "Sie liegen immer an gewölbten Stellen", "Sie werden nur mit Nadelauffangrohr gestochen"], "Ein- und Austritt auf einer Ebene.", "S. 96"],
          ["Was senkt das Risiko des Herauswachsens beim Surface?", ["Passender Schmuck und präzise Platzierung", "Ein besonders dünner Ring", "Ein früher Schmuckwechsel", "Ein besonders kurzer Stab"], "Datenblatt Surface.", "S. 96"]
        ]
      },
      {
        titel: "Intimbereich Männer (nur für Volljährige)",
        seite: "S. 97–102",
        inhalt: [
          { typ: "text", text: "Diese Lektion behandelt die Intimpiercings beim Mann, ohne Abbildungen." },
          db("Frenulum", "Etwas unterhalb des Vorhautbändchens, damit das Bändchen nicht ausreißt. Heilt meist in vier bis acht Wochen; bei beschnittenen Männern nur möglich, wenn genug Bändchen vorhanden ist.", "Barbell 1,6 × 14 mm", "16G", "Freihand", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 16G-Kanüle, freihand, Barbell 1,6 × 14 mm.", "S. 97"),
          db("Prinz Albert", "Von der Harnröhre bis zur Unterseite des Penis. Die Kunststoffkanüle wird mit zurückgezogener Nadel vorsichtig in die Harnröhrenöffnung eingeführt, bis ihre Spitze an der Unterseite des Penis knapp hinter der Eichel unter der Haut liegt. Dann wird die Nadel vorgeschoben und tritt dort an der markierten Stelle aus; danach wird der Ring durch das Röhrchen nachgeschoben. Der Kunststoffüberzug darf nicht abknicken.", "Klemmkugelring (BCR) 2,0 mm, Innendurchmesser etwa 12–14 mm", "14G", "Freihand", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Standard der Akademie (erst für Erfahrene): 14G-Kanüle, freihand, Klemmkugelring (BCR) 2,0 mm, Innendurchmesser etwa 12–14 mm (nicht im Starterpaket). Üblich ist sonst ein Auffangrohr in der Harnröhre.", "S. 98"),
          db("Dydoe", "Durch den Rand der Eichel, überwiegend bei beschnittenen Männern.", "Banane 1,6 × 12 mm", "16G", "Freihand", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Standard der Akademie (erst für Erfahrene): 16G-Kanüle, freihand, Banane 1,6 × 12 mm (nicht im Starterpaket).", "S. 99"),
          db("Pubic", "Am Penisansatz, meist waagerecht genau an der Übergangsstelle. Oberflächenpiercing, neigt zum Herauswachsen; Schambehaarung vorher entfernen.", "Surface Bar 1,6 × 16 mm", "16G", "Freihand", "Gruppe C – als Anfänger ablehnen und an einen erfahrenen Piercer verweisen. Standard der Akademie (erst für Erfahrene): 16G-Kanüle, freihand, Surface Bar 1,6 × 16 mm (nicht im Starterpaket). Alternative: Banane 1,6 × 16 mm.", "S. 100"),
          db("Hafada", "Auch Scrotal. In der Haut des Hodensacks, nicht sehr tief; geringe Gefahr des Herauswachsens.", "Banane PTFE 1,6 × 14 mm", "16G", "Snaptile", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 16G-Kanüle, Snaptile, Banane PTFE 1,6 × 14 mm.", "S. 101"),
          db("Guiche", "Durch die Raphe (Damm), quer zur Naht; auch bei Frauen möglich.", "Barbell 1,6 × 16 mm", "16G", "Freihand", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 16G-Kanüle, freihand, Barbell 1,6 × 16 mm.", "S. 102")
        ],
        fragen: [
          ["Was ist beim Prinz Albert besonders zu beachten?", ["Die Kunststoffkanüle darf beim Vorschieben nicht abknicken", "Er wird mit 18G und Klemme gestochen", "Er wird mit Barbell gestochen", "Er wird durch die Schwellkörper gestochen"], "Sonst kann die Nadel die Kanüle durchstechen.", "S. 98"],
          ["Was ist vor einem Pubic-Piercing zu tun?", ["Den Bereich von Schambehaarung befreien", "Den Bereich mit Eisspray kühlen", "Lidocain auftragen", "Eine Biopsiestanze vorbereiten"], "Oberflächenpiercing am Penisansatz.", "S. 100"],
          ["Wie schnell heilt ein Frenulumpiercing meist?", ["In vier bis acht Wochen", "In 3 bis 6 Monaten", "In einer Woche", "In 6 bis 12 Monaten"], "Datenblatt Frenulum.", "S. 97"]
        ]
      },
      {
        titel: "Intimbereich Frauen (nur für Volljährige)",
        seite: "S. 105–107",
        inhalt: [
          { typ: "text", text: "Diese Lektion behandelt die Intimpiercings bei der Frau, ohne Abbildungen." },
          db("Christina", "Vertikal von oben nach unten, wie in der Animation: Einstich oben am Venushügel, Austritt unten in der Falte, wo die großen Schamlippen oben zusammenlaufen. Nicht bei jeder Frau anatomisch möglich. So prüfst du es: Dort, wo die großen Schamlippen oben zusammenlaufen, muss sich eine deutliche, weiche Falte mit zwei Fingern greifen lassen (Greiftest), so tief, dass zwischen den beiden Punkten etwa 14 mm Stichkanal entstehen. Über der Klitorisvorhaut muss eine deutliche Mulde sein. Ist die Stelle flach, lässt sich kaum Gewebe greifen oder liegen sichtbare Adern im Weg, lehnst du ab.", "Banane 1,6 mm in passender Länge (gemessener Stichkanal + etwa 4 mm)", "16G", "Gazeklemme", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 16G-Kanüle, Gazeklemme, Banane 1,6 mm in passender Länge (gemessener Stichkanal + etwa 4 mm). Den Stichkanal misst du. Bei etwa 14 mm Stichkanal nimmst du die 18-mm-Banane aus dem Starterpaket. Keine Bauchnabel-Banane: Ihre große untere Kugel bzw. ihr großer Stein ist für den Bauchnabel gemacht.", "S. 105"),
          { typ: "animation", id: "labor-christina" },
          db("Klitorisvorhaut", "Durch die Klitorisvorhaut, vertikal oder horizontal; die Klitoris selbst wird nicht durchstochen.", "Banane 1,6 × 10 mm", "16G", "Freihand", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 16G-Kanüle, freihand, Banane 1,6 × 10 mm (nicht im Starterpaket). Gestochen wird vertikal. Die Anatomie vorher sicher beurteilen.", "S. 106"),
          db("Schamlippe", "In den inneren oder äußeren Schamlippen.", "Klemmkugelring (BCR) 1,6 mm, Innendurchmesser 10 mm", "16G", "Snaptile", "Gruppe B – erst, wenn du die Piercings aus Gruppe A sicher und ohne Komplikationen stichst. Standard der Akademie: 16G-Kanüle, Snaptile, Klemmkugelring (BCR) 1,6 mm, Innendurchmesser 10 mm (nicht im Starterpaket).", "S. 107")
        ],
        fragen: [
          ["Was gilt für das Christina-Piercing?", ["Es ist nicht bei jeder Frau anatomisch möglich", "Es wird durch die Klitorisvorhaut gestochen", "Es ist mit „Nicht durchführen“ markiert", "Es heilt in 2 Wochen"], "Datenblatt Christina.", "S. 105"],
          ["Wird beim Klitorisvorhautpiercing die Klitoris durchstochen?", ["Nein, nur die Vorhaut", "Ja, vertikal", "Ja, horizontal", "Ja, wenn gewünscht"], "Nur die Vorhaut.", "S. 106"]
        ]
      },
      {
        titel: "Diese Piercings führst du nicht durch",
        seite: "S. 103–110",
        inhalt: [
          { typ: "text", text: "Einige Intimpiercings sind ausdrücklich mit „Nicht durchführen“ markiert. Sie bilden Gruppe D: Du stichst sie nie, auch nicht auf ausdrücklichen Wunsch." },
          db("Ampallang", "Horizontal durch die Eichel.", "–", "–", "–", NICHT, "S. 103"),
          db("Apadravya", "Vertikal durch die Eichel.", "–", "–", "–", NICHT + " Nie durch die Schwellkörper stechen: es drohen ernsthafte Schäden bis zum Verbluten.", "S. 104"),
          db("Klitoris direkt", "Durch die Klitoris selbst.", "–", "–", "–", "NICHT DURCHFÜHREN. Gefahr einer Schädigung der Libido.", "S. 108"),
          db("Prinzessin Albertina", "Vertikal von der Harnröhrenöffnung zur Vaginalöffnung.", "–", "–", "–", "NICHT DURCHFÜHREN. Gefahr einer Schädigung.", "S. 109"),
          db("Fourchette", "Vertikal an der unteren Stelle des Zusammentreffens der kleinen Schamlippen; stark anatomieabhängig.", "–", "–", "–", "NICHT DURCHFÜHREN. Gefahr einer Schädigung.", "S. 110")
        ],
        fragen: [
          ["Welches Piercing führst du grundsätzlich nicht durch?", ["Ampallang", "Christina", "Frenulum", "Hafada"], "Gefahr einer ernsthaften Schädigung.", "S. 103"],
          ["Warum stichst du nie durch die Schwellkörper des Penis?", ["Es drohen ernsthafte Schäden bis zum Verbluten", "Es heilt nur langsamer", "Es verursacht eine Nickelallergie", "Es wächst sofort heraus"], "Hinweis beim Apadravya.", "S. 104"],
          ["Was droht beim Piercing der Klitoris direkt?", ["Eine Schädigung der Libido", "Ein Herauswachsen", "Eine Perichondritis", "Nur eine längere Heilung"], "Nicht durchführen.", "S. 108"],
          ["Fall: Ein Kunde bietet dir viel Geld für ein Ampallang. Was tust du?", ["Ich lehne ab", "Ich steche es mit Betäubung", "Ich steche es, wenn er einen Haftungsausschluss unterschreibt", "Ich steche es mit dünnerer Kanüle"], "Nicht durchführen, auch nicht auf Wunsch.", "S. 103"]
        ]
      }
    ],
    uebung: [
      "Schreibe für Lobe, Helix, Tragus und Nostril die Datenblätter aus dem Gedächtnis auf.",
      "Übe am Silikon-Ohr: Stelle anzeichnen, Klemme setzen, Kanüle ansetzen (ohne zu stechen).",
      "Liste alle Piercings auf, die du als Anfänger ablehnst, und alle, die du nie durchführst."
    ]
  });
})();
