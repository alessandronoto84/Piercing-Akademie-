/* Module 06 – Materials and jewelry. Source: course book ch. 7 (pp. 52–60) and ch. 8 (pp. 61–63), extra length p. 74.
   Corrections compared with the book: “Chirurgenstahl” instead of “Chirurgiestahl”, “Niob” instead of “Nionium” (see KURS-RECHERCHE.md). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 6,
  titel: "Materials and jewelry",
  quelle: "Course book ch. 7 and 8, pp. 52–63",
  ziel: "You know which materials are suitable as initial jewelry, you recognize the common jewelry types and you know the basic rule on extra length.",
  lektionen: [
    {
      titel: "Titanium G23",
      seite: "S. 52–53",
      inhalt: [
        { typ: "text", text: "Not every titanium alloy is suitable for body piercing. High-quality piercing jewelry is mainly made from G23 titanium (grade 23 titanium, also sold as “Ti6Al4V ELI”). There is also implant-grade commercially pure titanium. G23 titanium is standardized as an implant material, is used for example for artificial joints and is considered well tolerated by the body." },
        { typ: "foto", id: "titan-schmuck", text: "Jewelry examples (beaded rings and a curved nose screw), not typical initial jewelry." },
        { typ: "tabelle", kopf: ["Property", "What it means"], zeilen: [
          ["Weighs only half as much as steel", "Comfortable to wear, even with long bars"],
          ["Can be colored by anodizing", "Colored jewelry without a coating, thanks to stable oxide layers"],
          ["Nickel-free", "Hypoallergenic, ideal as initial jewelry"],
          ["Conducts hardly any heat or cold", "Pleasant on the skin"],
          ["Strong oxide layer", "Corrosion-resistant and permanently colorfast"]
        ] },
        { typ: "grafik", id: "anodisieren" },
        { typ: "foto", id: "frei-anodisiert", text: "Anodized titanium sheets and a pendant: the colors come from the oxide layer alone." }
      ],
      fragen: [
        ["How much does G23 titanium weigh compared with steel?", ["About half as much", "About a quarter as much", "About the same", "About twice as much"], "One of its properties.", "S. 52"],
        ["How can G23 titanium be colored?", ["By anodizing", "By electroplating with color pigments", "By powder coating", "By stove enamelling"], "An electrochemical process.", "S. 52"],
        ["Why is G23 titanium hypoallergenic?", ["It is nickel-free", "It is coated with PTFE", "It contains vanadium, which inhibits allergies", "It is gold-plated"], "That is why it is ideal as initial jewelry.", "S. 52"],
        ["Why is G23 titanium permanently colorfast?", ["Because of its strong oxide layer", "Because the color is baked on", "Because it is PVD-coated", "Because it conducts hardly any heat"], "Corrosion-resistant.", "S. 53"],
        ["What else is G23 titanium approved for?", ["For implants such as artificial joints", "Only for jewelry and watches", "Only for surgical instruments", "Only for spectacle frames"], "Standardized as an implant material.", "S. 53"]
      ]
    },
    {
      titel: "Blackline and zircon gold",
      seite: "S. 54",
      inhalt: [
        { typ: "text", text: "Blackline titanium (black) and zircon gold titanium (gold-colored) are G23 titanium with a thin coating. Coatings can wear off, so neither is used as initial jewelry." }
      ],
      fragen: [
        ["Are Blackline or zircon gold titanium suitable as initial jewelry?", ["No, they are coated, and coatings can wear off", "Yes, because they are made of G23 titanium", "Yes, but only for a lobe", "Only zircon gold, because it contains no nickel"], "For initial jewelry you use uncoated G23 titanium or PTFE.", "S. 54"]
      ]
    },
    {
      titel: "Surgical steel",
      seite: "S. 55",
      inhalt: [
        { typ: "text", text: "For jewelry, piercers mainly use surgical steel 316L, less often implant steel 316 LVM. These steels can meet the EU limits for nickel and are then suitable as second jewelry (after complete healing)." },
        { typ: "achtung", text: "Surgical steel 316L contains 10 to 14 percent nickel and is unsuitable as initial jewelry. As second jewelry it is usually safe." }
      ],
      fragen: [
        ["How much nickel does surgical steel 316L contain?", ["10 to 14 percent", "0 percent", "2 to 4 percent", "18 to 20 percent"], "That is why it is not used as initial jewelry.", "S. 55"],
        ["What is surgical steel 316L suitable for?", ["As second jewelry after complete healing", "As initial jewelry for people with nickel allergy", "As initial jewelry in cartilage piercings", "Only for tools, not for jewelry"], "As second jewelry it is usually safe.", "S. 55"]
      ]
    },
    {
      titel: "The rule for initial jewelry",
      seite: "S. 56",
      inhalt: [
        { typ: "merke", text: "As a piercer, you never put your client’s health at risk." },
        { typ: "text", text: "Some suppliers sell body jewelry made of 303 stainless steel, a steel that is easy to machine. 303 steel causes considerable reactions in nickel-sensitive people and must be avoided under all circumstances." },
        { typ: "achtung", text: "Because many people have a nickel allergy, often without knowing it, we always use G23 titanium or PTFE as initial jewelry." },
        { typ: "text", text: "Niobium or high-purity gold would also be possible, but they are not economically viable." },
        { typ: "ergaenzung", text: "Under EU law, metal parts inserted into pierced parts of the body may release no more than 0.2 µg of nickel per cm² per week. The Academy’s rule goes beyond this." }
      ],
      fragen: [
        ["Which materials do you use as initial jewelry?", ["G23 titanium or PTFE", "G23 titanium or 316L", "PTFE or zircon gold", "316 LVM or Blackline titanium"], "Many people have a nickel allergy without knowing it.", "S. 56"],
        ["What applies to 303 steel?", ["It causes considerable reactions in nickel-sensitive people and must be avoided", "It is safe as second jewelry", "It is nickel-free but hard to machine", "It is identical to 316L"], "Unsuitable for piercing jewelry.", "S. 56"],
        ["Which materials would be possible but do not make economic sense?", ["Niobium or high-purity gold", "PTFE and G23 titanium", "316L and 303 steel", "Blackline and zircon gold titanium"], "Possible but expensive: niobium and high-purity gold. In practice, G23 titanium and PTFE remain the choice.", "S. 56"],
        ["Case: A client brings his own surgical steel jewelry for his fresh piercing. What do you do?", ["I insert G23 titanium or PTFE as initial jewelry", "I insert his jewelry after autoclaving it", "I insert it if it has 4 mm extra length", "I insert it if the client signs a form"], "316L is unsuitable as initial jewelry.", "S. 55–56"]
      ]
    },
    {
      titel: "Recognizing a nickel allergy",
      seite: "S. 57",
      inhalt: [
        { typ: "text", text: "When the skin of an allergic person comes into contact with nickel, it reddens, swells, becomes rough and dry and itches. Sometimes these so-called contact eczemas scale or weep, or swell painfully. The rash may stay limited to small areas or spread over large areas of skin, even over the whole body." },
        { typ: "text", text: "Eczema can appear on any part of the body that has come into contact with nickel, for example the hands, face, arms, legs, the oral mucosa or the genitals." },
        { typ: "merke", text: "The symptoms only appear around 48 to 72 hours after contact. Doctors call this a delayed-type allergy. This makes it hard to recognize." }
      ],
      fragen: [
        ["How do you recognize a nickel allergy on the skin?", ["Redness, swelling, rough, dry and itchy skin", "Blue discoloration around the piercing channel", "Hypergranulation at the piercing channel", "Immediate swelling within minutes"], "Sometimes weeping contact eczema.", "S. 57"],
        ["When do the symptoms of a nickel allergy appear?", ["About 48 to 72 hours after contact", "Within minutes", "After 2 to 6 hours", "Only after 2 to 3 weeks"], "Delayed-type allergy.", "S. 57"],
        ["What do you call an allergy that only appears days after contact?", ["Delayed-type allergy", "Immediate-type allergy", "Cross-allergy", "Pseudo-allergy"], "Typical of nickel.", "S. 57"],
        ["Can the rash spread over the whole body?", ["Yes, in some of those affected", "No, it always stays around the jewelry", "Only with cartilage piercings", "Only in children"], "With strong sensitization, the allergy can also flare up on other parts of the body.", "S. 57"],
        ["Case: Three days after switching to steel jewelry, the area itches and weeps. What do you suspect?", ["A nickel allergy (delayed type)", "Hypergranulation", "A normal inflammatory phase", "Perichondritis"], "Symptoms after 48 to 72 hours.", "S. 57"]
      ]
    },
    {
      titel: "PTFE",
      seite: "S. 58–60",
      inhalt: [
        { typ: "text", text: "PTFE is a plastic that many people know by the trade name Teflon." },
        { typ: "liste", titel: "Special features", punkte: ["chemically very resistant", "very smooth, with very low friction", "practically nothing sticks to PTFE, which makes it the ideal initial jewelry", "in practice, piercings with PTFE as initial jewelry often heal faster than with titanium; this has not been proven by studies", "thanks to its high heat resistance, it can be autoclaved without any problem"] },
        { typ: "merke", text: "For initial jewelry, the Academy always uses titanium or PTFE. Both are allowed; unless the data sheet says otherwise, you can choose." },
        { typ: "achtung", text: "Exception: for the tongue you always use titanium, not PTFE. PTFE is too soft and can be bitten through (p. 90)." }
      ],
      fragen: [
        ["Why is PTFE ideal initial jewelry?", ["Practically nothing sticks to PTFE", "It is particularly rigid and keeps its shape", "It releases silver ions that kill germs", "It is heavier than titanium and sits more securely"], "In practice, the channel often heals faster with it.", "S. 60"],
        ["Can PTFE be autoclaved?", ["Yes, without any problem", "No, it melts at 134 °C", "Only at 121 °C", "Only in a hot-air sterilizer"], "High heat resistance.", "S. 60"],
        ["For which piercing do you not use PTFE?", ["Tongue piercing", "Lobe", "Helix", "Navel"], "Always titanium for the tongue: PTFE is too soft and can be bitten through (tongue data sheet).", "S. 90"]
      ]
    },
    {
      titel: "How to recognize good initial jewelry",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "“Titanium” or “surgical steel” on the label says little. What matters is whether the material meets an implant standard and whether the manufacturer proves this with a certificate." },
        { typ: "tabelle", kopf: ["Material", "How this course rates it"], zeilen: [
          ["Implant-grade titanium G23", "Standard for initial jewelry"],
          ["Implant-grade commercially pure titanium (unalloyed)", "implant-grade and nickel-free; not used as initial jewelry at the Academy"],
          ["Implant steel 316 LVM", "contains nickel; not used as initial jewelry at the Academy"],
          ["Gold: solid, at least 14 carat, nickel- and cadmium-free", "accepted by professional associations; not used as initial jewelry at the Academy"],
          ["Medical-grade PTFE", "initial jewelry, not for the tongue"]
        ] },
        { typ: "grafik", id: "gewinde" },
        { typ: "liste", titel: "Check when buying", punkte: [
          "Material certificate (proof of material) from the manufacturer for the respective batch.",
          "Internally threaded or threadless (push-pin): the bar is smooth and does not scrape through the fresh piercing channel.",
          "Mirror-polished surface without scratches, burrs or casting seams; rounded edges.",
          "Autoclavable; sterile-packed or sterilized before use.",
          "Nickel release under EU law: no more than 0.2 µg per cm² per week for jewelry in fresh piercings (module 11).",
          "A sparkling stone on initial jewelry only if it is securely set (with prongs or in a bezel, i.e. a setting all round), the whole piece is sterile, made of implant-grade titanium or PTFE, and the stone sits on the outside, not in the piercing channel. Glitter balls with resin and glued stones are not allowed as initial jewelry; if a stone falls out, replace the whole piece."
        ] },
        { typ: "ergaenzung", text: "Professional piercing associations also accept implant steel and gold as initial jewelry. The Academy sticks to its stricter rule: G23 titanium or PTFE." }
      ],
      fragen: [
        ["Why is an internal thread better for initial jewelry?", ["The bar is smooth and does not scrape the channel", "The ball is easier to lose", "It is cheaper to manufacture", "It allows thicker balls"], "An external thread scrapes during insertion.", "Ergänzung"],
        ["What do you ask the manufacturer for when buying?", ["A material certificate", "A CE marking for fashion jewelry", "A photo of the jewelry on a model", "A return guarantee"], "Only a certificate proves the material.", "Ergänzung"],
        ["What must the surface of initial jewelry be like?", ["Mirror-polished, without scratches or burrs", "Matt brushed so it does not slip", "Slightly roughened for better grip in the tissue", "With a casting seam, which is normal for titanium"], "Rough spots irritate the piercing channel.", "Ergänzung"]
      ]
    },
    {
      titel: "Jewelry types: bars and studs",
      seite: "S. 61–62",
      inhalt: [
        { typ: "text", text: "Different types of jewelry are used for different areas of the body, both as initial jewelry and as second jewelry." },
        { typ: "tabelle", kopf: ["Jewelry", "Description", "Typical use"], zeilen: [
          ["Curved barbell (banana)", "Slightly curved bar with balls", "Navel, eyebrow, Rook"],
          ["Barbell", "Threaded metal bar with screw-on balls (named after the weightlifting bar)", "Tongue, Industrial, nipple"],
          ["Labret stud", "Bar with a disc on one side and a thread for a ball or decorative top", "Labret, Tragus, Conch, Lobe, Nostril"]
        ] },
        { typ: "grafik", id: "staebe" }
      ],
      fragen: [
        ["What is the slightly curved bar with balls called?", ["Curved barbell (banana)", "Circular barbell", "Labret stud", "Threaded ring"], "Mostly for navel, eyebrow, Rook.", "S. 61"],
        ["What is a barbell?", ["A straight threaded bar with screw-on balls", "A curved bar with two balls", "A stud with a flat disc on one side", "An open ring threaded at both ends"], "Named after the weightlifting bar.", "S. 61"],
        ["What does a labret stud have at one end?", ["A disc", "A ball with dimples", "A hinge", "A segment"], "A thread at the other end.", "S. 62"],
        ["In which piercings is a labret stud also worn?", ["For example, Tragus and Conch", "Mainly in the Industrial", "Mainly in the navel", "Mainly in the Septum"], "Not only in the Labret.", "S. 62"]
      ]
    },
    {
      titel: "Jewelry types: rings",
      seite: "S. 62–63",
      inhalt: [
        { typ: "tabelle", kopf: ["Jewelry", "How it closes"], zeilen: [
          ["Segment ring", "Two parts: a segment with pins is inserted into the recesses of the ring with pliers, creating a continuous ring."],
          ["Clicker ring", "Two parts permanently joined by a hinge; opens and closes without tools with a “click”."],
          ["Ball closure ring (BCR)", "Also called a captive bead ring. The ball has two small dimples and snaps into the ring opening. For insertion, the ring is carefully opened slightly with ring opening pliers. The ball is then held in place by the ring’s tension; you do not need ring closing pliers for this. You only need them to bend back a ring that was opened too far and bent."],
          ["Threaded ring (horseshoe)", "Open ring with a thread at both ends for balls, spikes and other closures."]
        ] },
        { typ: "grafik", id: "ringe" },
        { typ: "text", text: "Other types include surface bars, dermal anchors and nose studs." }
      ],
      fragen: [
        ["How is a segment ring closed?", ["The segment is inserted into the recesses with pliers", "With a hinge and a click", "A ball snaps into the opening", "With threaded balls at both ends"], "It consists of two parts.", "S. 62"],
        ["How does a clicker ring open and close?", ["With a hinge and a “click”, without tools", "With ring opening pliers", "By unscrewing a ball", "By inserting a segment"], "Two permanently joined parts.", "S. 62"],
        ["What is the ring whose ball snaps into the ring opening called?", ["Ball closure ring (BCR)", "Clicker", "Segment ring", "Threaded ring"], "Also called a captive bead ring.", "S. 63"],
        ["What do you use to open a BCR to insert the ball?", ["Ring opening pliers", "The ball grabber", "The holding pliers", "The side cutter"], "Open it carefully and only slightly.", "S. 63"],
        ["What is the threaded ring also called?", ["Horseshoe", "Banana", "Clicker", "Captive ring"], "Open ring with a thread at both ends.", "S. 63"]
      ]
    },
    {
      titel: "Extra length of initial jewelry",
      seite: "S. 74",
      inhalt: [
        { typ: "achtung", text: "Initial jewelry must always have an extra length of about 4 mm. The fresh piercing channel can swell and must never be closed off or constricted by balls or discs during the healing phase. This applies to bars; for rings (for example helix, septum, Prince Albert), what matters is a sufficiently large inner diameter." },
        { typ: "grafik", id: "ueberlaenge" },
        { typ: "grafik", id: "lobe3d" },
        { typ: "praxis", text: "Measure the area with the caliper (a measuring tool that measures jewelry and distances to the millimeter; more on this in module 7) and plan the extra length before you take the initial jewelry out of its sterile packaging. In the procedure (module 9) you agree on the type of jewelry with the client in the initial conversation; in step 7 you check whether it suits the area; you fix the exact length after measuring (between 9 and 9a), and only then do you open the packaging. On the client the caliper is always sterile: single-use plastic, sterile-packed, or stainless steel, autoclaved (module 9). After healing, shorter second jewelry can follow." },
        { typ: "merke", text: "Rule of thumb for rings: inner diameter = twice the distance from the piercing channel to the edge + about 2 mm, rounded up to the next available size. The Academy’s starting values: septum horseshoe 1.2 mm with 8 mm (large nose: 9 mm), Smiley horseshoe 1.2 mm with 6 mm (high frenulum: 8 mm), helix ball closure ring 1.2 mm with 10 mm. Rook and daith first get a curved barbell, a ring (about 8–10 mm) only after healing. The rule of thumb is deliberately above the values for healed piercings." }
      ],
      fragen: [
        ["How much extra length does initial jewelry need?", ["About 4 mm", "About 1 mm", "About 8 mm", "About 1 cm"], "The fresh piercing channel can swell.", "S. 74"],
        ["Why must initial jewelry not be too short?", ["Because otherwise balls or discs would constrict the swollen channel", "Because otherwise it would fall out more easily", "Because short bars release more nickel", "Because otherwise it would be harder to clean"], "If the channel swells, nothing may constrict it.", "S. 74"],
        ["What do you use to measure the area for the jewelry?", ["The caliper", "A non-sterile tape measure on the skin", "The receiving tube", "The tip of the cannula"], "See tools in module 7. On the client the caliper is always sterile; without a sterile caliper you judge by eye (module 9).", "S. 68"]
      ]
    }
  ],
  uebung: [
    "Sort your practice jewelry into barbell, curved barbell (banana), labret, BCR and horseshoe.",
    "Explain to a client in two sentences why you do not use 316L as initial jewelry.",
    "Use the caliper to measure the length of an initial jewelry piece and plan the extra length."
  ]
});
