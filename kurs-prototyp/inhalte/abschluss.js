/* Abschluss der Fahrschule: Materialliste und Angebot, auf ein größeres Paket umzusteigen.
   Erscheint erst, wenn die Prüfungssimulation bestanden ist (Seite #geschafft).
   PREISE: Anzeige hier, verbindlich berechnet wird auf dem Server (server/src/index.js, PAKETE). Bei Preisänderung beide anpassen. */
window.KURS = window.KURS || { module: [] };
KURS.abschluss = {
  pakete: {
    basis: { cent: 9900, name: "Paket Basis", inhalt: "Online-Kurs" },
    praxis: { cent: 99900, name: "Paket Praxis", inhalt: "Online-Kurs + 1 Praxistag im Studio" },
    komplett: { cent: 249000, name: "Paket Komplett", inhalt: "Online-Kurs, 2 Praxistage, 1:1-Coaching und Übungsset für zu Hause" }
  },
  reihenfolge: ["basis", "praxis", "komplett"],
  materialEinleitung: "Das brauchst du, um als Piercer zu arbeiten. Zuerst das Starterpaket der Akademie mit Mengen, darunter, was du zusätzlich für dein Studio brauchst.",
  // Starterpaket der Akademie (Liste von Alessandro): [Artikel, Menge]
  starterpaket: [
    { gruppe: "Werkzeuge und Hilfsmittel", punkte: [
      ["Kanülen 18G", "50"], ["Kanülen 16G", "50"], ["Snaptiles", "30"], ["Nadelauffangrohr", "1"], ["Klemmzangen", "2"], ["Schere", "1"],
      ["Einmalhandschuhe", "100"], ["Chirurgenstifte (Einmal-Hautmarker)", "5"], ["Einführhilfen", "1,2 mm und 1,6 mm"], ["Kugelgreifer", "2, 3, 4 und 5 mm"],
      ["Messschieber", "1"], ["Ringöffnungszange und Ringschließzange", "je 1"], ["Alkoholtupfer", "1 Packung"], ["Einmalunterlagen", "1 Packung"],
      ["Liegenüberzüge", "1 Packung"], ["Kodan", "1"], ["Flächen- und Instrumentendesinfektion", "1"], ["Kochsalzlösung", "20"],
      ["Nadelabwurfbehälter", "1"], ["Sterile Pflaster 5 × 7 cm", ""], ["Haargummis und Haarklammern", ""], ["Einmal-Instrumententrays", "50"], ["Handspiegel", ""]
    ] },
    { gruppe: "Ersteinsätze, steril (immer Titan)", punkte: [
      ["Labret 1,2 × 7 mm", "5"], ["Labret 1,2 × 8 mm", "10"], ["Labret 1,2 × 9 mm", "5"], ["Labret 1,2 × 10 mm", "5"], ["Labret 1,2 × 12 mm", "3"],
      ["Barbell 1,2 × 8 mm", "5"], ["Barbell 1,2 × 10 mm", "5"], ["Barbell 1,6 × 14 mm", "6"], ["Barbell 1,6 × 16 mm", "6"], ["Barbell 1,6 × 20 mm", "4"], ["Barbell 1,6 × 38 mm", "4"],
      ["Banane 1,2 × 8 mm", "3"], ["Banane 1,2 × 10 mm", "3"], ["Banane 1,2 × 12 mm", "3"], ["Banane Bioplast 1,6 × 14 mm", "3"], ["Bauchnabel-Banane mit Glitzer 1,6 × 14 mm", "3"],
      ["Hufeisen 1,2 × 6 mm", "4"], ["Hufeisen 1,2 × 8 mm", "4"], ["Hufeisen 1,2 × 9 mm", "4"]
    ] },
    { gruppe: "Silikon-Übungsmodelle (Set)", punkte: [
      ["Silikon-Ohr", "1"], ["Silikon-Nase", "1"], ["Silikon-Mund", "1"], ["Silikon-Zunge", "1"], ["Silikon-Bauchnabel", "1"]
    ] },
    { gruppe: "Kugeln aus Titan", punkte: [
      ["Silber 1,2 × 3 mm", "20"], ["Silber 1,6 × 4 mm", "10"], ["Silber 1,6 × 5 mm", "10"], ["Silber Glitzer 1,2 × 3 mm (2,5 mm)", ""], ["Gold Glitzer 1,2 × 3 mm (2,5 mm)", ""]
    ] }
  ],
  // Empfohlene Shops der Akademie
  shopsTitel: "Hier kaufen wir ein",
  shops: [
    { name: "Youlindo", url: "https://www.youlindo.de", wofuer: "Partner-Shop der Akademie" },
    { name: "Murostar", url: "https://www.murostar.com", wofuer: "Kanülen, Werkzeug, Hygienebedarf und Schmuck" }
  ],
  zusatzTitel: "Außerdem brauchst du für dein Studio",
  material: [
    { gruppe: "Klemmen und Instrumente", punkte: [
      "Gazeklemme (wird nach jedem Kunden sterilisiert und wiederverwendet)",
      "Septumzange",
      "Pinzette für Klemmkugelringe",
      "Klemmkugelringe aus Titan (zum Beispiel für die Helix)"
    ] },
    { gruppe: "Hygiene", punkte: [
      "Händedesinfektionsmittel",
      "Mund-Nasen-Schutz",
      "Einmalrasierer",
      "Chlorhexamed zum Spülen vor Zungen- und Mundpiercings"
    ] },
    { gruppe: "Aufbereitung wiederverwendbarer Instrumente", punkte: [
      "Ultraschallbad mit Instrumenten-Reinigungsmittel",
      "Autoklav",
      "Sterilisationsbeutel mit Indikatorstreifen",
      "Schutzbrille für die Aufbereitung"
    ] },
    { gruppe: "Für den Kunden", punkte: [
      "Einverständniserklärungen",
      "Schriftliche Pflegehinweise zum Mitgeben",
      "Pflegemittel: Kochsalzlösung oder Prontolind, Chlorhexamed für den Mundbereich",
      "Erste-Hilfe-Kasten, Traubenzucker und ein Getränk"
    ] },
    { gruppe: "Zum Üben", punkte: [
      "Übungsvorlage zum Ausdrucken (kostenlos im Praxislabor)"
    ] }
  ],
  angebotTitel: "Jetzt aufsteigen: dein bisheriger Preis wird voll angerechnet",
  angebotText: "Du hast den Online-Teil geschafft. Wenn du jetzt unter Anleitung im Studio üben möchtest, steigst du auf ein größeres Paket um. Was du schon bezahlt hast, ziehen wir vom Preis ab. Du zahlst nur den Unterschied.",
  hinweisPraxis: "Den Termin für deinen Praxistag stimmen wir nach dem Kauf mit dir ab. Gestochen wird am Praxistag unter Aufsicht."
,
  // Übersetzungen (DeepL, von Hand korrigiert); fehlt ein Eintrag, bleibt der deutsche Text
  uebersetzung: {
 "en": {
  "Paket Basis": "Basic package",
  "Paket Praxis": "Practice package",
  "Paket Komplett": "Complete package",
  "Zum Stechen": "For piercing",
  "Venenverweilkanülen 18G und 16G, steril und einzeln verpackt": "18G and 16G IV cannulas, sterile and individually packed",
  "Nadelabwurfbehälter, immer in Reichweite der Arbeitshand": "Sharps container, always within reach of your working hand",
  "Klemmen und Instrumente": "Clamps and instruments",
  "Snaptiles (Einmalwerkzeug)": "Snaptiles (single-use tool)",
  "Gazeklemme (wird nach jedem Kunden sterilisiert und wiederverwendet)": "Gauze clamp (sterilised and reused after every client)",
  "Septumzange": "Septum forceps",
  "Nadelauffangrohr (zum Beispiel für den Rook)": "Needle receiving tube (for example for the rook)",
  "Klemmzange und Kugelgreifer zum Aufdrehen der Kugeln": "Clamping pliers and ball grabber for screwing on the balls",
  "Ringöffnungszange und Pinzette für Klemmkugelringe": "Ring-opening pliers and tweezers for ball closure rings",
  "Schere zum Abschneiden des Kanülenansatzes": "Scissors for cutting off the cannula hub",
  "Messschieber zum Nachmessen der Abstände": "Caliper for measuring the spacing",
  "Instrumentenschale": "Instrument tray",
  "Einmalmaterial bei jedem Kunden": "Disposables for every client",
  "Einmal-Hautmarker (Chirurgenstift)": "Disposable skin marker (surgical pen)",
  "Alkoholtupfer": "Alcohol swabs",
  "Einmalrasierer": "Disposable razors",
  "Einmalhandschuhe in deiner Größe": "Disposable gloves in your size",
  "Mund-Nasen-Schutz": "Face mask",
  "Einmalunterlagen bzw. Folie für die Arbeitsfläche, Einweg-Liegenbezug": "Disposable pads or film for the work surface, disposable couch cover",
  "Sterile Pflaster (zum Beispiel für Bauchnabel und Brustwarze)": "Sterile plasters (for example for navel and nipple)",
  "Papiertücher (zum Beispiel zum Trockentupfen der Zunge)": "Paper towels (for example for dabbing the tongue dry)",
  "Desinfektion": "Disinfection",
  "Händedesinfektionsmittel": "Hand disinfectant",
  "Hautantiseptikum, zum Beispiel Kodan": "Skin antiseptic, for example Kodan",
  "Flächendesinfektionsmittel": "Surface disinfectant",
  "Chlorhexamed zum Spülen vor Zungen- und Mundpiercings": "Chlorhexamed for rinsing before tongue and mouth piercings",
  "Aufbereitung wiederverwendbarer Instrumente": "Reprocessing reusable instruments",
  "Ultraschallbad mit Instrumenten-Reinigungsmittel": "Ultrasonic bath with instrument cleaner",
  "Autoklav": "Autoclave",
  "Sterilisationsbeutel mit Indikatorstreifen": "Sterilisation pouches with indicator strips",
  "Schutzbrille für die Aufbereitung": "Safety goggles for reprocessing",
  "Ersteinsätze aus G23-Titan oder PTFE, immer mit Überlänge": "Starter jewellery in G23 titanium or PTFE, always with extra length",
  "PTFE-Ersteinsätze als Alternative zu Titan (nicht für die Zunge)": "PTFE starter jewellery as an alternative to titanium (not for the tongue)",
  "Labrets (Lobe, Tragus, Nostril, Labret)": "Labrets (lobe, tragus, nostril, labret)",
  "Barbells, für die Zunge mindestens 19 mm": "Barbells, at least 19 mm for the tongue",
  "Bananen (Rook, Bauchnabel, Christina)": "Curved barbells (rook, navel, Christina)",
  "Klemmkugelringe (Helix)": "Ball closure rings (helix)",
  "Hufeisen (Septum)": "Horseshoes (septum)",
  "Industrial-Stab, 38 mm": "Industrial bar, 38 mm",
  "Für den Kunden": "For the client",
  "Einverständniserklärungen": "Consent forms",
  "Schriftliche Pflegehinweise zum Mitgeben": "Written aftercare instructions to hand out",
  "Pflegemittel: Kochsalzlösung oder Prontolind, Chlorhexamed für den Mundbereich": "Aftercare products: saline solution or Prontolind, Chlorhexamed for the mouth",
  "Handspiegel zum Abstimmen der Stelle": "Hand mirror for agreeing on the spot",
  "Erste-Hilfe-Kasten, Traubenzucker und ein Getränk": "First-aid kit, glucose and a drink",
  "Zum Üben": "For practising",
  "Silikon-Übungsmodell (zum Beispiel ein Silikonohr)": "Silicone practice model (for example a silicone ear)",
  "Übungsvorlage zum Ausdrucken (kostenlos im Praxislabor)": "Practice template to print (free in the practice lab)",
  "Das brauchst du, um als Piercer zu arbeiten. Die Liste fasst zusammen, was im Kurs vorkommt (vor allem Modul 5, 7, 8 und 10). Welche Marken und Mengen sinnvoll sind, besprechen wir am Praxistag.": "This is what you need to work as a piercer. The list sums up what comes up in the course (mainly modules 5, 7, 8 and 10). We will discuss sensible brands and quantities on your practice day.",
  "Jetzt aufsteigen: dein bisheriger Preis wird voll angerechnet": "Move up now: your previous price is fully credited",
  "Du hast den Online-Teil geschafft. Wenn du jetzt unter Anleitung im Studio üben möchtest, steigst du auf ein größeres Paket um. Was du schon bezahlt hast, ziehen wir vom Preis ab. Du zahlst nur den Unterschied.": "You have completed the online part. If you now want to practise under guidance in the studio, switch to a larger package. We deduct what you have already paid. You only pay the difference.",
  "Den Termin für deinen Praxistag stimmen wir nach dem Kauf mit dir ab. Gestochen wird am Praxistag unter Aufsicht.": "We will arrange the date of your practice day with you after your purchase. On the practice day you pierce under supervision.",
  "Online-Kurs": "Online course",
  "Online-Kurs + 1 Praxistag im Studio": "Online course + 1 practice day in the studio",
  "Online-Kurs, 2 Praxistage, 1:1-Coaching und Übungsset für zu Hause": "Online course, 2 practice days, 1:1 coaching and practice set for home"
 },
 "es": {
  "Paket Basis": "Paquete Básico",
  "Paket Praxis": "Paquete Práctica",
  "Paket Komplett": "Paquete Completo",
  "Zum Stechen": "Para perforar",
  "Venenverweilkanülen 18G und 16G, steril und einzeln verpackt": "Cánulas intravenosas de 18G y 16G, estériles y envasadas individualmente",
  "Nadelabwurfbehälter, immer in Reichweite der Arbeitshand": "Contenedor para objetos punzantes, siempre al alcance de la mano de trabajo",
  "Klemmen und Instrumente": "Pinzas e instrumentos",
  "Snaptiles (Einmalwerkzeug)": "Snaptiles (herramienta de un solo uso)",
  "Gazeklemme (wird nach jedem Kunden sterilisiert und wiederverwendet)": "Pinza de gasa (se esteriliza y reutiliza después de cada cliente)",
  "Septumzange": "Pinza de septum",
  "Nadelauffangrohr (zum Beispiel für den Rook)": "Tubo receptor de aguja (por ejemplo para el rook)",
  "Klemmzange und Kugelgreifer zum Aufdrehen der Kugeln": "Pinza de sujeción y agarrador de bolas para enroscar las bolas",
  "Ringöffnungszange und Pinzette für Klemmkugelringe": "Alicates para abrir aros y pinzas para aros de bola cautiva",
  "Schere zum Abschneiden des Kanülenansatzes": "Tijeras para cortar el cono de la cánula",
  "Messschieber zum Nachmessen der Abstände": "Calibre para medir las distancias",
  "Instrumentenschale": "Bandeja de instrumentos",
  "Einmalmaterial bei jedem Kunden": "Material desechable para cada cliente",
  "Einmal-Hautmarker (Chirurgenstift)": "Rotulador cutáneo desechable (rotulador quirúrgico)",
  "Alkoholtupfer": "Toallitas con alcohol",
  "Einmalrasierer": "Maquinillas de afeitar desechables",
  "Einmalhandschuhe in deiner Größe": "Guantes desechables de tu talla",
  "Mund-Nasen-Schutz": "Mascarilla",
  "Einmalunterlagen bzw. Folie für die Arbeitsfläche, Einweg-Liegenbezug": "Empapadores o film para la superficie de trabajo, funda desechable para la camilla",
  "Sterile Pflaster (zum Beispiel für Bauchnabel und Brustwarze)": "Apósitos estériles (por ejemplo para ombligo y pezón)",
  "Papiertücher (zum Beispiel zum Trockentupfen der Zunge)": "Toallitas de papel (por ejemplo para secar la lengua)",
  "Desinfektion": "Desinfección",
  "Händedesinfektionsmittel": "Desinfectante de manos",
  "Hautantiseptikum, zum Beispiel Kodan": "Antiséptico cutáneo, por ejemplo Kodan",
  "Flächendesinfektionsmittel": "Desinfectante de superficies",
  "Chlorhexamed zum Spülen vor Zungen- und Mundpiercings": "Chlorhexamed para enjuagar antes de piercings en la lengua y la boca",
  "Aufbereitung wiederverwendbarer Instrumente": "Reprocesamiento de instrumentos reutilizables",
  "Ultraschallbad mit Instrumenten-Reinigungsmittel": "Baño de ultrasonidos con limpiador de instrumentos",
  "Autoklav": "Autoclave",
  "Sterilisationsbeutel mit Indikatorstreifen": "Bolsas de esterilización con tira indicadora",
  "Schutzbrille für die Aufbereitung": "Gafas de protección para el reprocesamiento",
  "Ersteinsätze aus G23-Titan oder PTFE, immer mit Überlänge": "Joyas iniciales de titanio G23 o PTFE, siempre con longitud extra",
  "PTFE-Ersteinsätze als Alternative zu Titan (nicht für die Zunge)": "Joyas iniciales de PTFE como alternativa al titanio (no para la lengua)",
  "Labrets (Lobe, Tragus, Nostril, Labret)": "Labrets (lóbulo, trago, nostril, labret)",
  "Barbells, für die Zunge mindestens 19 mm": "Barbells, para la lengua al menos 19 mm",
  "Bananen (Rook, Bauchnabel, Christina)": "Bananas (rook, ombligo, Christina)",
  "Klemmkugelringe (Helix)": "Aros de bola cautiva (hélix)",
  "Hufeisen (Septum)": "Herraduras (septum)",
  "Industrial-Stab, 38 mm": "Barra industrial, 38 mm",
  "Für den Kunden": "Para el cliente",
  "Einverständniserklärungen": "Declaraciones de consentimiento",
  "Schriftliche Pflegehinweise zum Mitgeben": "Instrucciones de cuidado por escrito para entregar",
  "Pflegemittel: Kochsalzlösung oder Prontolind, Chlorhexamed für den Mundbereich": "Productos de cuidado: solución salina o Prontolind, Chlorhexamed para la boca",
  "Handspiegel zum Abstimmen der Stelle": "Espejo de mano para acordar el punto",
  "Erste-Hilfe-Kasten, Traubenzucker und ein Getränk": "Botiquín de primeros auxilios, glucosa y una bebida",
  "Zum Üben": "Para practicar",
  "Silikon-Übungsmodell (zum Beispiel ein Silikonohr)": "Modelo de práctica de silicona (por ejemplo una oreja de silicona)",
  "Übungsvorlage zum Ausdrucken (kostenlos im Praxislabor)": "Plantilla de práctica para imprimir (gratis en el laboratorio de práctica)",
  "Das brauchst du, um als Piercer zu arbeiten. Die Liste fasst zusammen, was im Kurs vorkommt (vor allem Modul 5, 7, 8 und 10). Welche Marken und Mengen sinnvoll sind, besprechen wir am Praxistag.": "Esto es lo que necesitas para trabajar como piercer. La lista resume lo que aparece en el curso (sobre todo los módulos 5, 7, 8 y 10). Qué marcas y cantidades tienen sentido lo hablamos en el día de práctica.",
  "Jetzt aufsteigen: dein bisheriger Preis wird voll angerechnet": "Sube de nivel ahora: te descontamos íntegramente lo que ya pagaste",
  "Du hast den Online-Teil geschafft. Wenn du jetzt unter Anleitung im Studio üben möchtest, steigst du auf ein größeres Paket um. Was du schon bezahlt hast, ziehen wir vom Preis ab. Du zahlst nur den Unterschied.": "Has completado la parte online. Si ahora quieres practicar con guía en el estudio, cámbiate a un paquete mayor. Descontamos del precio lo que ya pagaste. Solo pagas la diferencia.",
  "Den Termin für deinen Praxistag stimmen wir nach dem Kauf mit dir ab. Gestochen wird am Praxistag unter Aufsicht.": "Acordamos contigo la fecha de tu día de práctica después de la compra. En el día de práctica perforas bajo supervisión.",
  "Online-Kurs": "Curso online",
  "Online-Kurs + 1 Praxistag im Studio": "Curso online + 1 día de práctica en el estudio",
  "Online-Kurs, 2 Praxistage, 1:1-Coaching und Übungsset für zu Hause": "Curso online, 2 días de práctica, mentoría 1:1 y set de práctica para casa"
 }
}
};
