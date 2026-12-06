/* Practice lab: exercises on the silicone practice model with self-check.
   Basis: procedure from module 9 (steps 1–26, course book pp. 111–112), checklists from module 5 and the exercise from module 8
   (“Practice on the silicone ear: mark the area, apply the clamp, position the cannula (without piercing)”).
   No piercing in the dry exercises; in the piercing exercises (labor.stich), every package, including the Basic package, pierces only the practice model (silicone model). People are only pierced after the course (Basic package: after completing the course and practising on silicone until you feel confident; Practice/Complete package: on the practice day under supervision).
   Format: { id, titel, modul (reference), material: [...], schritte: [...], kontrolle: [...] } */
window.KURS = window.KURS || { module: [] };
window.KURS.labor = {
  einleitung: "Here you practice the hand movements before you pierce a person. Part 1 consists of dry exercises without piercing: on the silicone practice model, on paper and at the workstation. In part 2, animations (the real clip will follow) show you how piercing is done, and you pierce yourself. In the practice lab you only pierce the silicone model (practice model made of silicone or rubber), in every package, including the Basic package. Every exercise has a self-check. Only tick off what you have really managed. If you have booked a practice day, bring the completed practice template with you.",
  sicherheit: [
    "No piercing is done in the dry exercises. In the piercing exercises (part 2), you only pierce the practice model, i.e. the silicone model (made of silicone or rubber); this applies to every package, including the Basic package. You only pierce people after the course: with the Basic package once you have completed the course and practised on the silicone models until you feel confident, and only Group A piercings (module 11, “What happens after the course?”). With the Practice or Complete package you first pierce on the practice day under supervision. You never pierce animals.",
    "In the dry exercises (part 1), only use cannulas with the protective cap on. Used or uncapped cannulas go straight into the sharps container.",
    "A practice day with supervision is the safest way to your first piercing on a person; with the Basic package you therefore practise especially thoroughly on silicone."
  ],
  material: "Silicone practice model (e.g. a silicone practice ear and a practice pad (practice skin) from a specialist supplier of piercing and tattoo supplies; a practice set is included in the Complete package, with silicone models of ear, nose, mouth, tongue and navel and a silicone practice pad (practice skin)), single-use skin marker, ruler with millimeter markings, clamp (Snaptile, gauze clamp or septum forceps), cannula with protective cap, disposable underpad, gloves, the practice template to print out.",
  aufgaben: [
    {
      id: "arbeitsplatz",
      titel: "Setting up the workstation",
      modul: 5,
      material: ["Hand disinfectant", "Sterile gloves", "Disposable underpad", "Everything on the checklist “Workstation before every client” (whatever you have; otherwise use labeled placeholders)"],
      schritte: [
        "Remove jewelry from hands and forearms. First disinfect your hands and put on sterile gloves (step 4a from module 9, practised in task 2); they stay on while you set up. Only then set up the workstation.",
        "Cover the work surface with the disposable underpad.",
        "Lay out everything on the checklist “Workstation before every client” without looking at the list. The tray gets, from the left, the ball grabber (cleaned and disinfected), marker, needle and scissors; the sterile items in their sterile packaging. Place the initial jewelry in the type agreed with the client, still packed, to the left, and the matching balls unpacked in the small compartments, disinfected there with Kodan (module 9, step 5). For the exercise, decide on a type of jewelry beforehand, for example a labret for the lobe.",
        "Practice checking each sterile goods package: packaging undamaged, indicator changed color, storage period not exceeded.",
        "Take off your gloves, because the phone is not part of the procedure. Then take a photo from above and compare it with the checklist. Repeat three times, each time with hand disinfection and new sterile gloves."
      ],
      kontrolle: [
        "I had disinfected my hands and had sterile gloves on before I started setting up.",
        "On the third set-up, nothing from the checklist was missing.",
        "The sharps container is within reach.",
        "Nothing is lying on an unprotected surface.",
        "For every sterile goods package, I can say what I checked.",
        "The sterile instruments were laid out in their sterile packaging, and I took my gloves off for the photo."
      ]
    },
    {
      id: "haende",
      titel: "Preparing your hands and putting on gloves",
      modul: 5,
      material: ["Hand disinfectant", "Disposable gloves in your size"],
      schritte: [
        "Nails short, no nail polish, no jewelry on hands and forearms.",
        "Disinfect your hands as described in module 5; the contact time is stated on the disinfectant.",
        "Wait until your hands are completely dry.",
        "Put on the gloves without touching the outside with your bare hand more than necessary.",
        "Take off the gloves without the outside touching your skin, and dispose of them. Then disinfect your hands."
      ],
      kontrolle: [
        "My hands were dry before I put on the gloves.",
        "I read the contact time on the label and kept to it.",
        "When taking them off, the outside did not touch my skin.",
        "I can explain why changing gloves without hand disinfection is not enough."
      ]
    },
    {
      id: "anzeichnen-papier",
      titel: "Marking on paper",
      modul: 9,
      material: ["Practice template (page 1)", "Single-use skin marker or fine pen", "Ruler"],
      schritte: [
        "Print the practice template at original size (100%, not “fit to page”). The control line must measure exactly 100 mm.",
        "For each row, measure the given pair of points and copy it onto the line to the right.",
        "In the symmetry exercise, mirror the points on the left onto the right side: same distance from the center line, same height.",
        "Only once everything is drawn, measure and note the deviation in millimeters."
      ],
      kontrolle: [
        "My points are small and clear, not a big blot.",
        "For all pairs, I deviate by no more than 1 mm.",
        "In the symmetry exercise, all mirrored points are no more than 1 mm off.",
        "I have noted the deviations on the template."
      ]
    },
    {
      id: "anzeichnen-modell",
      titel: "Marking on the practice model",
      modul: 8,
      material: ["Silicone practice model", "Single-use skin marker", "Data sheets from module 8"],
      schritte: [
        "Read the data sheets for lobe, helix and tragus in module 8.",
        "Mark the entry and exit points for each of these piercings on the model (procedure step 9).",
        "For lobes on both sides: mark the left and right earlobes at the same height and check from the front, for example with a photo.",
        "Have someone look at the marking as if they were the client (step 10), and correct it if needed."
      ],
      kontrolle: [
        "Every marking matches the data sheet in module 8.",
        "For lobes on both sides, both points are at the same height in the photo from the front.",
        "I showed the marking and explained why it is placed there.",
        "I know what to do if the client doesn’t like the marking."
      ]
    },
    {
      id: "klemme-kanuele",
      titel: "Applying the clamp and positioning the cannula, without piercing",
      modul: 8,
      material: ["Silicone practice model with the marking from exercise 4", "Clamp or receiving tube", "Cannula with protective cap on"],
      schritte: [
        "Put on gloves (exercise 2).",
        "Apply the clamp at the marking (procedure step 11) so that the entry and exit points lie in the opening.",
        "Position the cannula with its protective cap at the entry point, pointing toward the exit point, from the visible side (step 12). Do not pierce.",
        "Say out loud what would come next: steps 13 to 19 from module 9.",
        "Put down the capped cannula, then release the clamp (as in steps 13 and 13a: first the needle into the sharps container, then the clamp). Repeat five times, also at other locations."
      ],
      kontrolle: [
        "Each time, the markings lay in the opening of the clamp.",
        "The cannula pointed straight at the exit point from the visible side.",
        "The protective cap stayed on the cannula the whole time.",
        "I was able to say steps 13 to 19 in the correct order."
      ]
    },
    {
      id: "ablauf",
      titel: "The whole procedure from memory",
      modul: 9,
      material: ["Practice template (page 2) or a blank sheet"],
      schritte: [
        "Write down all 26 steps and the four additions 4a, 8a, 9a, 13a from module 9 from memory.",
        "Compare with module 9 and add anything missing in red.",
        "Repeat the next day until everything is correct without red.",
        "Explain the aftercare instructions (steps 24 and 25) out loud to another person as if they were your client."
      ],
      kontrolle: [
        "All 26 steps and the four additions 4a, 8a, 9a, 13a are correct and in the right order.",
        "I can explain why the jewelry is pushed, not pulled, through the piercing channel (step 16).",
        "I explained the aftercare instructions without a cheat sheet."
      ]
    },
    {
      id: "notfall",
      titel: "Role-playing an emergency",
      modul: 9,
      material: ["Checklist “After a needlestick injury”", "Module 9, lesson “Circulatory problems and emergencies”"],
      schritte: [
        "Role-play with a second person: during the preparation the “client” turns pale and says they feel dizzy. What do you do, step by step?",
        "Afterwards, compare with the lesson “Circulatory problems and emergencies” in module 9.",
        "Recite the checklist “After a needlestick injury” from memory and compare."
      ],
      kontrolle: [
        "I reacted correctly without looking anything up.",
        "I know where the first aid kit and telephone are in my practice room, and I know the emergency number 112.",
        "I was able to recite the checklist for after a needlestick injury in full."
      ]
    }
  ]
};

/* Praxisaufgaben für die Module 1–4, 6, 10 und 11 (Trockenübungen, ohne Stechen). Grundlage: die jeweiligen Lektionen.
   Die Modulseite zeigt alle Aufgaben mit passendem „modul“; das Praxislabor zeigt sie nach Modulen sortiert. */
window.KURS.labor.aufgaben = window.KURS.labor.aufgaben.concat([
  {
    "id": "werkzeug-sortieren",
    "titel": "Name and sort your tools: sterile or clean",
    "modul": 7,
    "material": [
      "your practice materials: cannulas with protective caps, clamp, scissors, ball grabber, holding pliers (if you have them), skin marker, caliper, disposable gloves, disposable underpad (as far as available)",
      "a sheet with two columns: “must be sterile” and “must be clean and disinfected”"
    ],
    "schritte": [
      "Lay everything out on the disposable underpad and name each item out loud.",
      "Read the size on each cannula package and match it to the right jewelry gauge (lesson “Cannula size and jewelry size”).",
      "Sort each item into one of the two columns on your sheet.",
      "Compare your columns with the lesson “Sterile or just clean?” and correct anything you got wrong."
    ],
    "kontrolle": [
      "I named every item correctly.",
      "I matched each cannula to the right jewelry gauge.",
      "My sorting matches the lesson: everything that touches blood or goes into the piercing channel (cannula, clamp, scissors) is listed under “must be sterile”; ball grabber, holding pliers and caliper are listed under “must be clean and disinfected”."
    ]
  },
  {
    "id": "pistole-kanuele",
    "titel": "Cannula, not a piercing gun: explain why",
    "modul": 1,
    "material": [
      "Cannula with protective cap",
      "a piece of practice jewelry",
      "phone for recording",
      "a second person as listener"
    ],
    "schritte": [
      "Place the cannula (keep the protective cap on) and the practice jewelry in front of you.",
      "In no more than one minute, explain to your listener why studios pierce with a sterile single-use cannula and not with an ear piercing gun. Record yourself on your phone.",
      "Listen to the recording and compare it with the lesson “Why no ear-piercing gun” (module 1).",
      "Repeat the explanation until you can say everything without notes."
    ],
    "kontrolle": [
      "I named all four reasons from the lesson: the tissue tears, the gun cannot be sterilized, germs spread through the room, unsuitable initial jewelry.",
      "I explained what happens differently in the tissue when you pierce with a cannula.",
      "The cannula kept its protective cap on the whole time."
    ]
  },
  {
    "id": "einverstaendnis-rollenspiel",
    "titel": "Consent form role-play",
    "modul": 2,
    "material": [
      "Consent form (template, printed)",
      "pen",
      "a second person as “client”"
    ],
    "schritte": [
      "Print the sample consent form from the templates section.",
      "Role-play the briefing: explain the complications from the lesson “Informing clients about complications” in your own words before your “client” signs anything.",
      "Also discuss the type of jewelry with your “client”, for example a ball closure ring or a labret for the helix, and explain your choice using the data sheet from module 8. In the studio you do this before setting up (module 9, step 3).",
      "Have the form filled in. Use made-up ID details for the exercise, not real ones.",
      "At the end, check field by field: is everything filled in, has the age been checked, is it signed?"
    ],
    "kontrolle": [
      "I explained the complications before anything was signed.",
      "I checked the age and know what would additionally be required for minors.",
      "All fields are filled in and signed.",
      "There are no real ID details on the practice form.",
      "I discussed the type of jewelry and justified it with the data sheet."
    ]
  },
  {
    "id": "anatomie-ohr",
    "titel": "Ear anatomy on the model",
    "modul": 3,
    "material": [
      "Silicone practice ear (or a printed ear)",
      "single-use skin marker",
      "flashlight"
    ],
    "schritte": [
      "Using the skin marker, mark the spots for lobe, helix, tragus, conch, rook and daith on the silicone practice ear and label them.",
      "Write down the tissue type for each spot: soft tissue or cartilage.",
      "Compare your marks with the piercing types in module 8.",
      "Shine the flashlight through your own ear from behind and look for the blood vessels."
    ],
    "kontrolle": [
      "All six spots are marked correctly (checked against module 8).",
      "I know: the lobe is soft tissue; the other five spots are in cartilage.",
      "I spotted blood vessels in my own ear."
    ]
  },
  {
    "id": "schmerz-gespraech",
    "titel": "Talking to a nervous client",
    "modul": 4,
    "material": [
      "a second person as “client”",
      "module 4 for reference"
    ],
    "schritte": [
      "Your “client” is nervous and asks: “Does it hurt?” Answer honestly (everyone feels it differently, it is a short moment) and calmly explain what is about to happen.",
      "The “client” asks for a numbing cream. Explain why the Academy does not recommend lidocaine: it is allowed without a prescription, but it brings side effects and interactions. The better way is to take away the client’s fear.",
      "Calm the client without numbing: create a calm, pleasant atmosphere, show them the marking (step 10) and tell them to breathe out while the jewelry is pushed through (step 16).",
      "Explain which kinds of anesthesia you are not allowed to use as a piercer.",
      "Switch roles and talk afterwards about what helped calm you down."
    ],
    "kontrolle": [
      "I did not promise anything like “I guarantee it won't hurt.”",
      "I was able to explain why the Academy does without lidocaine.",
      "I calmed the client without numbing: calm atmosphere, marking shown, breathing out announced.",
      "I explained correctly: prescription anesthetics and nerve blocks are not for piercers; only a doctor does that."
    ]
  },
  {
    "id": "schmuck-messen",
    "titel": "Identify and measure jewelry",
    "modul": 6,
    "material": [
      "Practice jewelry (labret, ball closure ring, barbell, a horseshoe if possible)",
      "caliper",
      "delivery note or material certificate for the jewelry, if available"
    ],
    "schritte": [
      "Sort your practice jewelry by shape and name each piece.",
      "Use the caliper to measure gauge and length (inner diameter for rings) and write down the values.",
      "Check the material information: does it state an implant standard, for example ASTM F136, and is there a certificate?",
      "For a bar used as initial jewelry, plan an extra length of about 4 mm (lesson “Extra length of initial jewelry”)."
    ],
    "kontrolle": [
      "Each piece is named with the correct shape.",
      "Gauge and length or inner diameter are measured and written down.",
      "I checked for a material certificate instead of relying on “titanium” on the label."
    ]
  },
  {
    "id": "pflege-gespraech",
    "titel": "Aftercare talk after piercing",
    "modul": 10,
    "material": [
      "Aftercare instructions (template, printed)",
      "pen",
      "a second person as “client”"
    ],
    "schritte": [
      "Fill in the aftercare instructions for a freshly pierced helix: piercing, date, jewelry, aftercare product.",
      "Explain the aftercare to your “client” in no more than three minutes.",
      "Have them ask you: “When do I need to see a doctor?” Answer without looking at the sheet.",
      "Compare your answers with the sheet and the lesson “Explaining aftercare”."
    ],
    "kontrolle": [
      "I named an aftercare product suitable for cartilage, not Octenisept.",
      "I gave the healing time for cartilage piercings from the table.",
      "I named the warning signs that mean the client should see a doctor right away.",
      "I said: no tap water on the wound until it has healed, only sterile saline for rinsing, and do not hold the piercing directly under the shower."
    ]
  },
  {
    "id": "preis-kalkulieren",
    "titel": "Calculate a price and plan purchasing",
    "modul": 11,
    "material": [
      "Materials list from the practice lab",
      "current prices from a shop, for example our partner Youlindo",
      "calculator or spreadsheet"
    ],
    "schritte": [
      "Write down everything you use for a helix piercing: jewelry, cannula, disposables, aftercare product.",
      "Look up current prices and work out the material cost of one piercing.",
      "Estimate your working time, including consultation, consent form and reprocessing (only with reusable instruments), and set an hourly rate.",
      "Add a share of your running costs (premises, equipment, inspections, insurance) and compare the result with your planned price."
    ],
    "kontrolle": [
      "All three areas from the lesson are included: materials, working time, running costs.",
      "I know my material cost for a helix piercing.",
      "I know whether my planned price covers the costs."
    ]
  }
]);

/* Materialliste: Material gibt es nur im Paket Komplett per Post (imSet = im Übungsset enthalten, Inhalt laut CLIPS-PRAXISLABOR.md).
   Basis und Praxis kaufen selbst; Partner-Shop: Youlindo. Gezielte Produktlinks lassen sich je Eintrag mit "link" ergänzen. */
window.KURS.labor.einkauf = {
  "titel": "Materials list",
  "partner": {
    "name": "Youlindo",
    "url": "https://www.youlindo.de"
  },
  "komplett": "With the Complete package, we mail you the practice set. Items marked “in the practice set” are included; you get the rest yourself. You can already see a preview of the starter kit with quantities in module 11, lesson “Purchasing”. The full materials list with the offer to switch packages is on the final page “Final stage: material list and offer”, which opens once you have passed the practice exam. We buy almost everything from Youlindo (the Academy’s partner shop) and needles/cannulas, jewelry and jewelry displays from Murostar (www.murostar.com); instrument trays and saline solution are available cheaply from various suppliers, compare prices yourself; see also module 11, lesson “Purchasing”.",
  "selbst": "With the Basic and Practice packages, you get the materials yourself. In the practice lab you use them to pierce only the silicone model (practice model) in the piercing exercises. You can already see a preview of the starter kit with quantities in module 11, lesson “Purchasing”. The full materials list with the offer to switch packages is on the final page “Final stage: material list and offer”, which opens once you have passed the practice exam. We buy almost everything from Youlindo (the Academy’s partner shop) and needles/cannulas, jewelry and jewelry displays from Murostar (www.murostar.com); instrument trays and saline solution are available cheaply from various suppliers, compare prices yourself; see also module 11, lesson “Purchasing”.",
  "prototyp": "With the Complete package, we mail you the practice set. With the Basic and Practice packages, you get the materials yourself (in the practice lab you only use them to pierce the silicone model). You can already see a preview of the starter kit with quantities in module 11, lesson “Purchasing”. The full materials list with the offer to switch packages is on the final page “Final stage: material list and offer”, which opens once you have passed the practice exam. We buy almost everything from Youlindo (the Academy’s partner shop) and needles/cannulas, jewelry and jewelry displays from Murostar (www.murostar.com); instrument trays and saline solution are available cheaply from various suppliers, compare prices yourself; see also module 11, lesson “Purchasing”.",
  "knopf": "Go to the Youlindo shop",
  "liste": [
    {
      "name": "Silicone practice ear (mandatory) and practice pad (practice skin, optional)",
      "wofuer": "Marking, applying the clamp and piercing it in the piercing exercises",
      "module": [
        3,
        8
      ],
      "imSet": true
    },
    {
      "name": "IV cannulas 18G and 16G, sterile (for all piercing exercises on the silicone model at least 30 × 18G and 10 × 16G)",
      "wofuer": "Handling the cannula (dry exercise with the cap on) and piercing the silicone model in the piercing exercises (in the practice lab only silicone)",
      "module": [
        1,
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Small sharps container",
      "wofuer": "Disposing of cannulas safely",
      "module": [
        5,
        7
      ],
      "imSet": true
    },
    {
      "name": "Snaptiles (single-use)",
      "wofuer": "Holding tissue for lobe, upper lobe, helix, tragus, conch, eyebrow, nostril, labret, Medusa, Monroe and Madonna",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Gauze clamps",
      "wofuer": "Holding tissue for tongue, navel and nipple",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Septum forceps",
      "wofuer": "Holding the nasal septum for the septum",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Scissors (for the cannula hub)",
      "wofuer": "Cut off the cannula hub (green for 18G, gray for 16G) after piercing",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Holding pliers (optional)",
      "wofuer": "Pull the tube out a little with the tragus; you do not need them to screw on the ball",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Ball grabber",
      "wofuer": "Pick up balls and screw them on",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Tweezers",
      "wofuer": "Inserting the ball into the ball closure ring",
      "module": [
        7
      ],
      "imSet": true
    },
    {
      "name": "Ring opening and ring closing pliers",
      "wofuer": "Ring opening pliers: open a ball closure ring slightly so the ball can go in or come out. Ring closing pliers: only needed if a ring was opened too far and bent in the process; then you bend it back with them",
      "module": [
        6,
        7
      ],
      "imSet": true
    },
    {
      "name": "Single-use skin marker",
      "wofuer": "Marking the spots; on a client you use a sterile single-use skin marker, on the silicone model a normal pen will do",
      "module": [
        3,
        8,
        9
      ],
      "imSet": true
    },
    {
      "name": "Disposable gloves (nitrile, for practice on silicone) and disposable underpads",
      "wofuer": "Setting up the workstation, putting on gloves",
      "module": [
        5
      ],
      "imSet": true
    },
    {
      "name": "Practice jewelry: 5 labrets 1.2 × 8 mm (3 for the upper lobe, 1 each for lobe and tragus), 1 labret 1.2 × 7 mm (nostril), 2 labrets 1.2 × 9 mm (inner and outer conch), 4 labrets 1.2 × 10 mm (labret, Medusa, Monroe, Madonna), 1 ball closure ring (BCR) 1.2 mm, inner diameter 10 mm (helix), 1 horseshoe 1.2 mm, inner diameter 8 mm (septum), 1 curved barbell 1.2 × 12 mm (eyebrow), 1 titanium barbell 1.6 × 20 mm (tongue), 1 curved barbell 1.6 × 14 mm (navel), 1 barbell 1.6 × 16 mm (nipple), 1 barbell 1.6 × 38 mm (industrial)",
      "wofuer": "Identifying, measuring and inserting jewelry",
      "module": [
        1,
        6,
        7
      ],
      "imSet": true
    },
    {
      "name": "Hand sanitizer",
      "wofuer": "Preparing your hands",
      "module": [
        5
      ],
      "imSet": false
    },
    {
      "name": "Ruler with millimeter markings (only on the model)",
      "wofuer": "Marking distances and symmetry",
      "module": [
        8,
        9
      ],
      "imSet": false
    },
    {
      "name": "Caliper",
      "wofuer": "Measuring jewelry gauge and length",
      "module": [
        6
      ],
      "imSet": false
    },
    {
      "name": "Flashlight (ideally with green light)",
      "wofuer": "Spotting blood vessels in the ear",
      "module": [
        3
      ],
      "imSet": false
    },
    {
      "name": "Printouts of the templates (practice template, consent form, aftercare instructions)",
      "wofuer": "Role-plays and practice log",
      "module": [
        2,
        9,
        10
      ],
      "imSet": false,
      "vorlage": true
    },
    {
      "name": "Silicone nose, mouth, tongue and navel",
      "wofuer": "Piercing exercises nostril, septum, labret, Medusa/Monroe/Madonna, tongue and navel: in the practice set with the Complete package; with the Basic and Practice packages you get the models yourself. The silicone nose is mandatory: you only pierce nostril and septum on people once you have practised them on it (exception: on the practice day under the supervision of the instructor). Mouth, tongue and navel are optional: if you want more practice for these, get the matching model.",
      "module": [
        8
      ],
      "imSet": true
    },
    {
      "name": "Silicone practice pad (practice skin)",
      "wofuer": "Piercing exercises eyebrow and nipple (optional, recommended)",
      "module": [
        8
      ],
      "imSet": true
    }
  ]
};

/* Piercing exercises on the silicone model: every package pierces, including the Basic package (instructor’s decision), but only into the silicone model.
   Complete with the Academy’s practice set, Basic and Practice with materials bought themselves. Anyone not listed in pakete sees the exercises as “watch only”.
   Piercing is done exclusively into silicone. Procedure according to course book pp. 111–112 (steps 9–19), values from the data sheets (module 8).
   clip: id of a clip in inhalte/clips.js. If the clip is still missing, participants see nothing; in review mode a notice appears.
   Shot list for the clips: CLIPS-PRAXISLABOR.md in the main folder. */
window.KURS.labor.stich = {
  pakete: ["basis", "praxis", "komplett"],
  einleitung: "Now you pierce yourself, in the practice lab only into the silicone model (practice model), following the procedure from module 9 and the data sheets from module 8. With the Complete package, you use your practice set; with the Basic and Practice packages, the materials from the materials list. Watch the animation first (the real clip will follow), then practice. On the silicone model, you practice until you feel confident. For the eyebrow and nipple you practise on the silicone practice pad (practice skin). At the end you will find exercises for the nose (nostril, septum), mouth (labret, Medusa, Monroe, Madonna), tongue and navel on the matching silicone model: with the Complete package these models are in your practice set; with the Basic and Practice packages you get the models yourself. The only mandatory practice models are the silicone ear and the silicone nose: you only pierce ear and nose piercings (lobe, upper lobe, helix, tragus, conch, nostril, septum) on people once you have practised them on the matching model (exception: on the practice day under the supervision of the instructor). For mouth, tongue, navel, eyebrow and nipple, practising on the model or practice pad is recommended but not mandatory: if you want more practice for these, get the matching model. The animation shows you the procedure, but it does not replace practising. The industrial comes last: it belongs to Group B, so you only pierce it on people once you have experience. If you have booked a practice day, bring your pierced silicone models and the practice log with you: we’ll look at your piercing channels together there.",
  zuschauen: "In these animations (the real clip will follow) you see how piercing is done: on the silicone model, step by step, following the procedure from module 9 and the data sheets from module 8. Watch closely and say the steps along with the clip. In the practice lab you yourself only pierce the silicone model. With the Basic package you only pierce people once you have completed the course and practised on silicone until you feel confident; with the Practice or Complete package, first on the practice day under supervision.",
  sicherheit: [
    "In the practice lab you only pierce the silicone model (practice model), in every package: not yourself, not others and not animals, not even “just to try it out”.",
    "Never put cannulas back into the protective cap. The steel needle goes straight into the sharps container after you pull it out; the full container is closed tightly and disposed of with regular trash.",
    "Work with gloves on a disposable underpad, without distractions and out of reach of children. Keep cannulas and the sharps container locked away.",
    "If you do prick yourself, the checklist “After a needlestick injury” from module 5 applies.",
    "The only mandatory practice models are the silicone ear and the silicone nose: you only pierce ear and nose piercings (lobe, upper lobe, helix, tragus, conch, nostril, septum) on people once you have practised them on the matching model (exception: on the practice day under the supervision of the instructor). For mouth (labret, Medusa, Monroe, Madonna), tongue, navel, eyebrow and nipple, practising on the model or practice pad is recommended but not mandatory: if you want more practice for these, get the matching model."
  ],
  set: ["Silicone ear (mandatory for practice)", "Silicone nose (mandatory for practice); silicone models of mouth, tongue and navel (optional)", "Silicone practice pad (practice skin) for eyebrow and nipple (optional)", "IV cannulas: at least 30 × 18G and 10 × 16G", "Small sharps container", "Snaptiles", "Gauze clamps", "Septum forceps", "Single-use skin marker", "Disposable gloves and disposable underpad", "Practice jewelry: 5 labrets 1.2 × 8 mm (3 for the upper lobe, 1 each for lobe and tragus), 1 labret 1.2 × 7 mm (nostril), 2 labrets 1.2 × 9 mm (inner and outer conch), 4 labrets 1.2 × 10 mm (labret, Medusa, Monroe, Madonna), 1 ball closure ring (BCR) 1.2 mm, inner diameter 10 mm (helix), 1 horseshoe 1.2 mm, inner diameter 8 mm (septum), 1 curved barbell 1.2 × 12 mm (eyebrow), 1 titanium barbell 1.6 × 20 mm (tongue), 1 curved barbell 1.6 × 14 mm (navel), 1 barbell 1.6 × 16 mm (nipple), 1 barbell 1.6 × 38 mm (industrial)", "Scissors for the cannula hub", "Holding pliers (optional, for example for the tragus)", "Ball grabber", "Ring opening and ring closing pliers", "Tweezers"],
  aufgaben: [
    {
      id: "stich-kanuele",
      titel: "Handling the cannula safely",
      modul: 7,
      clip: "labor-kanuele",
      clipText: "Take the cannula out of the packaging, remove the protective cap, put the steel needle straight into the sharps container after piercing.",
      material: ["18G cannula", "Sharps container", "Gloves"],
      schritte: [
        "Place the sharps container so that you can reach it with your working hand without changing your grip.",
        "Take the cannula out of the packaging without touching the needle. Pull the protective cap straight off and put it aside.",
        "Hold the cannula by the hub and pierce the silicone (anywhere, just to practice the movement).",
        "Pull the steel needle out by the hub; the plastic sheath stays in the silicone. Needle straight into the sharps container.",
        "Repeat until the movement from packaging to disposal flows smoothly and you feel confident."
      ],
      kontrolle: [
        "I did not put the protective cap back on a single time.",
        "After I pulled it out, the needle went straight into the sharps container, never onto the table.",
        "The plastic sheath stayed in the silicone every time."
      ]
    },
    {
      id: "stich-lobe",
      titel: "Piercing a lobe and inserting a labret (required before you pierce this piercing on people)",
      modul: 9,
      clip: "labor-lobe",
      clipText: "Lobe on the silicone ear: mark, clamp, pierce with 18G, needle out and into the sharps container, clamp off, cut off the cannula hub, push the labret through, screw on the ball.",
      material: ["Silicone ear", "Gloves", "Alcohol swabs", "18G cannula", "Sharps container", "Snaptile", "Skin marker", "Scissors", "Labret 1.2 × 8 mm", "Ball grabber"],
      schritte: [
        "Wipe the earlobe with the alcohol swab and let it dry briefly (step 8), then mark the entry and exit points (step 9), do not wipe over it any more, not even with alcohol (step 9a) and check the marking (step 10).",
        "Apply the clamp, with the marking in the window (step 11).",
        "Pierce cleanly and in a controlled way into the visible side, i.e. from the front, where the ball will later sit (step 12).",
        "Pull out the steel needle and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The plastic sheath stays in the piercing channel (steps 13 and 13a).",
        "Cut off the green hub of the cannula with the scissors so that only the transparent tube stays in the channel, and insert the labret only 2–3 mm into it (steps 14 and 15).",
        "Push the labret through the piercing channel, don’t pull (step 16). Carefully pull off the tube (step 17).",
        "Pick up the ball and screw it on firmly with the ball grabber or your gloved fingers; hold against it with a finger on the other side so the bar does not turn (steps 18 and 19).",
        "Repeat at different points on the earlobe until you feel confident."
      ],
      kontrolle: [
        "The exit is no more than 1 mm from my rear marking.",
        "The bar goes straight through the earlobe, not at an angle.",
        "I pushed the jewelry, I didn’t pull it.",
        "The ball is firmly in place, and the disc lies flat at the back."
      ]
    },
    {
      id: "stich-upperlobe",
      titel: "Upper lobe: three piercings in a row (required before you pierce this piercing on people)",
      modul: 8,
      clip: "labor-upper-lobe",
      clipText: "Mark three upper lobe points at equal distances, measure them and pierce them one after the other.",
      material: ["Silicone ear", "Alcohol swabs", "Three 18G cannulas", "Snaptile", "Skin marker", "Caliper or ruler", "Three labrets 1.2 × 8 mm"],
      schritte: [
        "Clean the area with the alcohol swab (step 8). Mark three points in the upper earlobe at equal distances and check them with the caliper. Then do not wipe over it any more, not even with alcohol (step 9a).",
        "Only once the distances are right: pierce each point following the procedure from the previous exercise and fit it with a labret.",
        "Take a photo from the front and assess the row."
      ],
      kontrolle: [
        "The three distances differ from each other by no more than 1 mm.",
        "The row follows an even line; none of the points sticks out.",
        "Each exit is no more than 1 mm from the rear marking."
      ]
    },
    {
      id: "stich-helix",
      titel: "Helix with a ball closure ring (BCR) (required before you pierce this piercing on people)",
      modul: 8,
      clip: "labor-helix",
      clipText: "Pierce a helix on the silicone ear and insert a ball closure ring; the ball is held by the ring’s tension.",
      material: ["Silicone ear", "Alcohol swabs", "18G cannula", "Snaptile", "Skin marker", "Scissors", "Ball closure ring (BCR) 1.2 mm, inner diameter 10 mm", "Ring opening pliers", "Tweezers"],
      schritte: [
        "Clean the entry and exit points with an alcohol swab, then mark the spot on the rim of the ear (helix data sheet, module 8), do not wipe over it any more, not even with alcohol, and fix it with the clamp (steps 8, 9, 9a and 11).",
        "Pierce, pull out the steel needle and drop it straight into the sharps container, only then remove the clamp; cut off the cannula hub.",
        "Carefully open the ring with the ring opening pliers, insert one end into the sheath and push it through the piercing channel.",
        "Pull off the tube, open the ring slightly again with the ring opening pliers and insert the ball with tweezers. The ring holds it with its tension; you do not need ring closing pliers for this."
      ],
      kontrolle: [
        "The ring is round and has no kink; I did not overstretch it.",
        "The ring’s tension holds the ball firmly; it doesn’t fall out when the ring is turned.",
        "The piercing channel runs straight through the cartilage of the silicone ear."
      ]
    },
    {
      id: "stich-tragus",
      titel: "Tragus with a labret (required before you pierce this piercing on people)",
      modul: 8,
      clip: "labor-tragus",
      clipText: "Tragus on the silicone ear: mark, Snaptile, bend the tragus away from the ear canal, pierce with 18G from the front, needle out and into the sharps container, clamp off, cut off the cannula hub, pull the tube out a little at the back, push the labret through from the back, screw on the ball at the front.",
      material: ["Silicone ear", "Gloves", "Alcohol swabs", "18G cannula", "Sharps container", "Snaptile", "Skin marker", "Scissors", "Labret 1.2 × 8 mm", "Ball grabber", "Holding pliers (optional, to pull out the tube)"],
      schritte: [
        "Clean the entry and exit points with an alcohol swab, then mark the spot in the middle of the tragus (tragus data sheet, module 8), do not wipe over it any more, not even with alcohol, and check the marking (steps 8, 9, 9a and 10).",
        "Apply the Snaptile with the window over the marking; use it to bend the tragus slightly away from the ear canal (step 11).",
        "Pierce cleanly and in a controlled way with the 18G cannula from the front through the window, only so far that the tip just comes out at the back. That way the needle does not go into the ear (step 12).",
        "Pull the steel needle out towards the front and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "At the front, cut off the green hub with the scissors. Pull the tube out a little at the back with the holding pliers to give yourself more room. Insert the labret only 2–3 mm into the tube from the back; the disc stays at the back by the ear canal (steps 14 and 15). You may pull the tube, but you always push the jewelry.",
        "Push the labret through, don’t pull. Pull off the tube, screw the ball on at the front with the ball grabber while holding against it with a finger on the other side (steps 16 to 19).",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "The tip only just came out at the back; I did not pierce into the ear canal.",
        "The ball sits at the front, the disc at the back by the ear canal.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp.",
        "I pulled the tube, but I pushed the labret."
      ]
    },
    {
      id: "stich-conch",
      titel: "Conch with a labret (required before you pierce this piercing on people)",
      modul: 8,
      clip: "labor-conch",
      clipText: "Conch on the silicone ear: mark the inner concha and the exit point at the back, Snaptile, pierce with 18G straight from the front to the back, needle out and into the sharps container, clamp off, cut off the cannula hub, push the labret through from the back, screw on the ball at the front.",
      material: ["Silicone ear", "Gloves", "Alcohol swabs", "18G cannula", "Sharps container", "Snaptile", "Skin marker", "Scissors", "Labret 1.2 × 9 mm", "Ball grabber"],
      schritte: [
        "Clean the entry and exit points with an alcohol swab. Then mark the spot in the middle of the inner concha, in the hollow in front of the ear canal, and the exit point opposite it on the back of the ear (conch data sheet, module 8). Do not wipe over it any more, not even with alcohols, and check the marking (steps 8, 9, 9a and 10).",
        "Apply the Snaptile with the window exactly over the marking (step 11).",
        "Pierce cleanly and in a controlled way with the 18G cannula straight from the front to the back through the cartilage. On a client, the head is behind the ear: only go so far that the tip safely comes out at the back (step 12).",
        "Pull the steel needle out towards the front and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "At the front, cut off the green hub with the scissors. Fold the ear slightly forward and insert the labret only 2–3 mm into the tube from the back; the disc stays at the back of the ear (steps 14 and 15).",
        "Push the labret through, don’t pull. Pull off the tube, screw the ball on at the front with the ball grabber while holding against it with a finger on the other side (steps 16 to 19).",
        "Once you feel confident with the inner conch, also practise the outer conch: you pierce it the same way, also only with the cannula.",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "Entry and exit are no more than 1 mm away from my markings.",
        "I pierced straight from the front to the back and only so far that the tip safely came out at the back.",
        "The ball sits at the front in the concha, the disc at the back of the ear.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp."
      ]
    },
    {
      id: "stich-augenbraue",
      titel: "Eyebrow on the silicone practice pad (recommended)",
      modul: 8,
      clip: "labor-augenbraue",
      clipText: "Eyebrow: two dots one above the other, about 8 mm apart, lift a small fold with the Snaptile, pierce with 18G from the bottom up, needle out and into the sharps container, clamp off, cut off the cannula hub, push the curved barbell through from the top, screw on the lower ball.",
      material: ["Silicone practice pad (practice skin)", "Gloves", "Alcohol swabs", "18G cannula", "Sharps container", "Snaptile", "Skin marker", "Ruler or caliper (ruler only on the model; on a client, the disinfected caliper)", "Scissors", "Curved barbell 1.2 × 12 mm", "Ball grabber"],
      schritte: [
        "On a client, you only pierce in the outer third of the eyebrow, towards the temple. Do not shave the eyebrow hairs, just smooth them flat. On the practice pad: clean the entry and exit points with an alcohol swab and mark two dots one above the other, about 8 mm apart: entry at the bottom, exit at the top (eyebrow data sheet, module 8). Measure, do not wipe over it any more, not even with alcohols, and check the marking (steps 8, 9, 9a and 10).",
        "Apply the Snaptile and use it to lift the pad slightly into a small fold; both markings lie one above the other in the window (step 11).",
        "Pierce cleanly and in a controlled way with the 18G cannula from the bottom up through both markings until the tip comes out at the top (step 12).",
        "Pull the steel needle out downwards and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "At the bottom, cut off the green hub with the scissors. Insert the curved barbell (the upper ball is already screwed on) only 2–3 mm into the tube from the top (steps 14 and 15).",
        "Push the curved barbell through, don’t pull; it pushes the tube out at the bottom. Pull off the tube, screw on the lower ball with the ball grabber while holding against it with a finger on the other side (steps 16 to 19). With a client, you cover the eye with a swab when spraying Kodan.",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "The two dots are one above the other, about 8 mm apart.",
        "I pierced from the bottom up; the tip came out exactly on the marking at the top.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp.",
        "I know: on a client, only pierce in the outer third, do not shave the eyebrow hairs and cover the eye when spraying Kodan."
      ]
    },
    {
      id: "stich-brustwarze",
      titel: "Nipple on the silicone practice pad (recommended)",
      modul: 8,
      clip: "labor-brustwarze",
      clipText: "Nipple: mark two dots at the same height, gauze clamp, pierce horizontally with 16G through both dots, needle out and into the sharps container, clamp off, cut off the cannula hub, push the barbell through from the exit side, screw on the second ball, cover with a plaster.",
      material: ["Silicone practice pad (practice skin)", "Gloves", "Alcohol swabs", "16G cannula", "Sharps container", "Gauze clamp", "Skin marker", "Ruler (only on the model; on the client the disinfected caliper)", "Scissors", "Barbell 1.6 × 16 mm", "Ball grabber", "Sterile plaster"],
      schritte: [
        "With a client, they uncover their upper body and you mark at the base of the nipple, where it meets the areola. There are inverted nipples, which are drawn inwards. You can try to press them out carefully. As a beginner, however, inverted nipples belong to Group B. You pierce normal nipples as described. On the practice pad: clean the entry and exit points with an alcohol swab, mark one dot on the left and one on the right at the same height (nipple data sheet, module 8), do not wipe over it any more, not even with alcohols, and check the marking (steps 8, 9, 9a and 10).",
        "Apply the gauze clamp over both dots; on the pad, use it to lift a fold, just like the nipple later (step 11).",
        "Pierce cleanly and in a controlled way with the 16G cannula horizontally through both dots (step 12). The piercing direction (from the outside or from the inside) does not matter. What matters is that the needle goes horizontally exactly through both points. Pierce from the side you can see better.",
        "Pull the steel needle out towards the entry side and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "On the entry side, cut off the grey hub with the scissors. Insert the barbell (the ball is already on at this end) only 2–3 mm into the tube from the exit side (steps 14 and 15).",
        "Push the barbell through after it, don’t pull; it pushes the tube out on the entry side. Pull off the tube, screw on the second ball with the ball grabber while holding against it with a finger on the other side (steps 16 to 19). Finally cover it with a sterile plaster (step 22).",
        "Repeat until you feel confident. If you can, pierce your first nipple on the practice day under supervision. Without a practice day we recommend practising especially thoroughly on the pad. You can add a practice day after the course: on the final page you get it at an exclusive price for graduates."
      ],
      kontrolle: [
        "Both dots are at the same height, the piercing channel runs horizontally.",
        "Entry and exit are no more than 1 mm away from my markings.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp.",
        "The barbell has extra length for swelling."
      ]
    },
    {
      id: "stich-schmuck",
      titel: "Securing and changing jewelry",
      modul: 7,
      clip: "labor-schmuck",
      clipText: "Screw on a ball with the ball grabber while holding against it with a finger, open a ball closure ring and insert the ball with tweezers, change jewelry on the silicone ear.",
      material: ["Silicone ear with pierced channels", "Ball grabber", "Ring opening pliers", "Tweezers", "Practice jewelry"],
      schritte: [
        "Pick up a ball with the ball grabber and screw it onto the bar; hold against it with a finger on the other side so the bar does not turn.",
        "Open a ball closure ring slightly with the ring-opening pliers, take out the ball and put it back with tweezers. The ring holds it with its tension.",
        "In a finished piercing channel, swap the labret for a BCR and back again.",
        "Remember: with a real client, the initial jewelry is only changed after complete healing (module 10)."
      ],
      kontrolle: [
        "I didn’t drop a single ball or let one spring away.",
        "The ring is round and the ball sits firmly in the gap.",
        "I can explain why the initial jewelry is not changed early on a client."
      ]
    },
    {
      id: "stich-ablauf",
      titel: "The whole procedure in real time",
      modul: 9,
      clip: "labor-ablauf",
      clipText: "The complete procedure on the silicone ear, from the workstation to the aftercare instructions, at normal speed.",
      material: ["Complete practice set", "A second person as the “client”", "Consent form and aftercare instructions (templates)"],
      schritte: [
        "Go through the procedure from module 9 from step 4 to 26, including the additions 4a, 8a, 9a, 13a: the second person fills in the consent form while you prepare the workstation.",
        "The piercing is done into the silicone ear lying next to the person; you do everything else with them (conversation, showing the marking, aftercare instructions).",
        "Have the person keep an eye on the clock and say at the end what they noticed."
      ],
      kontrolle: [
        "I didn’t leave out a single step and kept to the order.",
        "I asked how the person was feeling along the way (circulation).",
        "I explained the aftercare instructions verbally and handed them over in writing."
      ]
    },
    {
      id: "stich-nostril",
      titel: "Nostril on the silicone nose (required before you pierce this piercing on people)",
      modul: 8,
      clip: "labor-nostril",
      clipText: "Nostril on the silicone nose: mark, Snaptile, pierce with 18G from the outside, needle out and into the sharps container, clamp off, cut off the cannula hub, push the labret through from the inside, screw on the ball on the outside.",
      material: ["In the practice set with the Complete package; with the Basic and Practice packages you get the model yourself if you want to do this piercing. The animation shows you the procedure. But you only pierce this piercing on people once you have practised it on the matching model (exception: on the practice day under the supervision of the instructor).", "Silicone nose", "Gloves", "Alcohol swabs", "18G cannula", "Sharps container", "Snaptile", "Skin marker", "Scissors", "Labret 1.2 × 7 mm", "Ball grabber"],
      schritte: [
        "Clean the entry and exit points with an alcohol swab, then mark the spot on the side of the nostril (nostril data sheet, module 8), do not wipe over it any more, not even with alcohol, and check the marking (steps 8, 9, 9a and 10).",
        "Apply the Snaptile with the window over the marking; use it to bend the side of the nostril slightly upwards (step 11).",
        "Pierce cleanly and in a controlled way with the 18G cannula from the outside through the window; the tip comes out inside the nostril (step 12).",
        "Pull the steel needle out towards the outside and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "On the outside, cut off the green hub with the scissors. Insert the labret only 2–3 mm into the tube from the inside, from the nostril; the disc stays inside (steps 14 and 15).",
        "Push the labret through, don’t pull. Pull off the tube, screw the ball on outside with the ball grabber while holding against it with a finger on the other side (steps 16 to 19).",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "The ball sits outside, the disc inside the nostril.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp.",
        "I pushed the labret through, I didn’t pull it.",
        "The bar has extra length for swelling."
      ]
    },
    {
      id: "stich-septum",
      titel: "Septum on the silicone nose (required before you pierce this piercing on people)",
      modul: 8,
      clip: "labor-septum",
      clipText: "Septum on the silicone nose: feel for the sweet spot and mark it, septum forceps, pierce with 18G from right to left, needle out and into the sharps container, forceps off, cut off the cannula hub, push the horseshoe through from the exit side, screw on the second ball.",
      material: ["In the practice set with the Complete package; with the Basic and Practice packages you get the model yourself if you want to do this piercing. The animation shows you the procedure. But you only pierce this piercing on people once you have practised it on the matching model (exception: on the practice day under the supervision of the instructor).", "Silicone nose", "Gloves", "Alcohol swabs", "18G cannula", "Sharps container", "Septum forceps", "Skin marker", "Scissors", "Horseshoe 1.2 mm, inner diameter 8 mm", "Ball grabber"],
      schritte: [
        "Clean the entry and exit points with an alcohol swab. Feel for the sweet spot, the thin area between the cartilage of the nasal septum and the tip of the nose, and mark it (septum data sheet, module 8). Do not wipe over it any more, not even with alcohol, and check the marking (steps 8, 9, 9a and 10).",
        "Place the septum forceps straight into the sweet spot, with the window exactly over the thin area (step 11).",
        "Pierce cleanly and in a controlled way with the 18G cannula from right to left through the window (step 12).",
        "Pull the steel needle out towards the entry side and, in the same movement, drop it straight into the sharps container; only then remove the septum forceps. The tube stays in the piercing channel (steps 13 and 13a).",
        "On the entry side, cut off the green hub with the scissors. One ball is already on one end of the horseshoe: insert the free end only 2–3 mm into the tube from the exit side (steps 14 and 15).",
        "Push the horseshoe through the piercing channel, don’t pull; the tube comes out on the entry side. Pull off the tube and screw on the second ball with the ball grabber (steps 16 to 19). The balls point downwards.",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "The piercing channel is in the sweet spot, not in the cartilage.",
        "I pierced straight from right to left.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the septum forceps.",
        "The horseshoe is in place, the balls point downwards."
      ]
    },
    {
      id: "stich-labret",
      titel: "Labret on the silicone mouth (recommended)",
      modul: 8,
      clip: "labor-labret",
      clipText: "Labret on the silicone mouth: mark centred below the lower lip, Snaptile, pierce with 18G from the outside into the mouth, needle out and into the sharps container, clamp off, push the labret with about 4 mm of extra length through from the inside, screw on the ball on the outside.",
      material: ["In the practice set with the Complete package; with the Basic and Practice packages you get the model yourself if you want to practise this piercing. The animation shows you the procedure. Practising on the model is recommended here but not mandatory: if you want more practice for it, get the matching model.", "Silicone mouth", "Gloves", "Alcohol swabs", "18G cannula", "Sharps container", "Snaptile", "Skin marker", "Scissors", "Labret 1.2 × 10 mm (about 4 mm of extra length)", "Ball grabber"],
      schritte: [
        "With a client, they first rinse with Chlorhexamed for 1 minute and you dab the inside dry with a sterile swab. Clean the skin outside with an alcohol swab, not inside the mouth. Then mark the spot centred below the lower lip, more than 3 mm from the red of the lip (labret data sheet, module 8), do not wipe over it any more, not even with alcohol, and check the marking (steps 8, 9, 9a and 10).",
        "Apply the Snaptile with the window over the marking (step 11).",
        "Pierce cleanly and in a controlled way with the 18G cannula from the outside through the window into the mouth. The gums are behind it (step 12).",
        "Pull the steel needle out towards the outside and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "On the outside, cut off the green hub with the scissors. Insert the labret with about 4 mm of extra length only 2–3 mm into the tube from inside the mouth; the disc stays inside (steps 14 and 15).",
        "Push the labret through, don’t pull. Pull off the tube, screw the ball on outside with the ball grabber while holding against it with a finger on the other side (steps 16 to 19).",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "The marking is centred and more than 3 mm from the red of the lip.",
        "The ball sits outside, the disc inside the mouth.",
        "I chose a labret with about 4 mm of extra length because the lip can swell a lot.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp."
      ]
    },
    {
      id: "stich-medusa",
      titel: "Medusa, Monroe and Madonna on the silicone mouth (recommended)",
      modul: 8,
      clip: "labor-medusa",
      clipText: "Medusa on the silicone mouth: mark in the center of the philtrum, Snaptile, pierce with 18G from the outside into the mouth, needle out and into the sharps container, clamp off, cut off the cannula hub, push the labret with about 4 mm extra length through from the inside, screw on the ball on the outside. Monroe and Madonna the same way, just offset to the side.",
      material: ["In the practice set with the Complete package; with the Basic and Practice packages you get the model yourself if you want to practise these piercings. The animation shows you the procedure. Practising on the model is recommended here but not mandatory: if you want more practice for them, get the matching model.", "Silicone mouth", "Gloves", "Alcohol swabs", "Sterile swab", "18G cannulas (one per piercing)", "Sharps container", "Snaptile", "Skin marker", "Scissors", "Labrets 1.2 × 10 mm (one per piercing)", "Ball grabber"],
      schritte: [
        "With a client, they first rinse with Chlorhexamed for 1 minute and you dab the inside of the lip dry with a sterile swab; no alcohol swab inside. Check the lip frenulum on the inside: if it is in the way, you turn the piercing down. Clean the skin outside with an alcohol swab. Then mark the spot in the center of the philtrum, the groove between nose and upper lip, more than 3 mm from the vermilion border (labret data sheet, module 8). Do not wipe over it any more, not even with alcohol, and check the marking (steps 8, 9, 9a and 10).",
        "Apply the Snaptile with the window over the marking; use it to pull the upper lip slightly forward, away from the teeth (step 11).",
        "Pierce cleanly and in a controlled way with the 18G cannula from the outside through the window into the mouth. Behind it are the teeth and gums (step 12).",
        "Pull the steel needle out towards the outside and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "On the outside, cut off the green hub with the scissors. Insert the labret with about 4 mm extra length only 2–3 mm into the tube from the inside, from the mouth; the disc stays inside (steps 14 and 15).",
        "Push the labret through, don’t pull. Pull off the tube, screw the ball on outside with the ball grabber while holding against it with a finger on the other side (steps 16 to 19).",
        "Then practise the Monroe and the Madonna, each with a new cannula and a new labret: you pierce them the same way, just offset to the side, roughly above the canine tooth, between the philtrum and the corner of the mouth, with the same distance from the vermilion border. The Monroe sits on the left side of the face, the Madonna on the right.",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "The Medusa sits in the center of the philtrum, more than 3 mm from the vermilion border.",
        "The Monroe and the Madonna sit roughly above the canine tooth, with the same distance from the vermilion border.",
        "The ball sits outside, the disc inside; I chose about 4 mm extra length.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp."
      ]
    },
    {
      id: "stich-zunge",
      titel: "Tongue on the silicone tongue (recommended)",
      modul: 8,
      clip: "labor-zunge",
      clipText: "Tongue on the silicone model: mark a dot in the middle, gauze clamp, pierce with 16G from below in front of the frenulum, needle out and into the sharps container, clamp off, push the barbell (at least 19 mm, we use 20 mm) through from below, screw on the ball on top.",
      material: ["In the practice set with the Complete package; with the Basic and Practice packages you get the model yourself if you want to practise this piercing. The animation shows you the procedure. Practising on the model is recommended here but not mandatory: if you want more practice for it, get the matching model.", "Silicone tongue", "Gloves", "Sterile swab", "16G cannula", "Sharps container", "Gauze clamp", "Skin marker", "Scissors", "Titanium barbell 1.6 × 20 mm (at least 19 mm)", "Ball grabber"],
      schritte: [
        "With a client, they first rinse with Chlorhexamed for 1 minute, then you dab the tongue dry with a sterile swab; no alcohol swab and no Kodan on the tongue. On the model you just dab it dry. Then draw a dot in the middle of the tongue, about 1.5–2 cm behind the tip (tongue data sheet, module 8). Only this dot on top is marked; you do not mark the entry underneath. Check the marking (steps 9 and 10).",
        "Apply the gauze clamp over the dot, centred on top and underneath (step 11).",
        "Pierce with the 16G cannula from below, cleanly and in a controlled way, angled slightly upwards: the entry point is underneath in the center, in front of the frenulum, between the two veins, the tip comes out exactly on the dot on top (step 12).",
        "Pull the steel needle out downwards and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "Underneath, cut off the grey hub with the scissors. Insert the barbell (at least 19 mm, we use 20 mm; the lower ball is already on) only 2–3 mm into the tube from below (steps 14 and 15).",
        "Push the barbell through from below, don’t pull; it pushes the tube out at the top. Remove the tube, screw on the ball at the top while holding against it with a finger at the bottom (steps 16 to 19).",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "I pierced from below upwards, and the frenulum is uninjured.",
        "The tip came out exactly on the dot on top.",
        "The barbell is at least 19 mm long.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp."
      ]
    },
    {
      id: "stich-bauchnabel",
      titel: "Navel on the silicone navel (recommended)",
      modul: 8,
      clip: "labor-bauchnabel",
      clipText: "Navel on the silicone model: mark two dots, gauze clamp, pierce with 16G from the top down, needle out and into the sharps container, clamp off, push the curved barbell through from below, screw on the upper ball, cover with a plaster.",
      material: ["In the practice set with the Complete package; with the Basic and Practice packages you get the model yourself if you want to practise this piercing. The animation shows you the procedure. Practising on the model is recommended here but not mandatory: if you want more practice for it, get the matching model.", "Silicone navel", "Gloves", "Alcohol swabs", "16G cannula", "Sharps container", "Gauze clamp", "Skin marker", "Ruler (only on the model; on the client the disinfected caliper)", "Scissors", "Curved barbell 1.6 × 14 mm", "Ball grabber", "Sterile plaster"],
      schritte: [
        "Clean the entry and exit points with an alcohol swab. Mark one dot at the top inside the navel and a second one 1 cm above it, straight on the body’s midline (navel data sheet, module 8), do not wipe over it any more, not even with alcohol, and check the marking (steps 8, 9, 9a and 10). With a client, you mark while they are standing and pierce while they are lying down.",
        "Apply the gauze clamp over both dots (step 11).",
        "Pierce cleanly and in a controlled way with the 16G cannula from the top down through both dots until the tip comes out inside the navel (step 12).",
        "Pull the steel needle out at the top and, in the same movement, drop it straight into the sharps container; only then remove the clamp. The tube stays in the piercing channel (steps 13 and 13a).",
        "At the top, cut off the grey hub with the scissors. Insert the curved barbell only 2–3 mm into the tube from below, from the navel; the lower ball is already on (steps 14 and 15).",
        "Push the curved barbell through, don’t pull. Pull off the tube, screw on the upper ball with the ball grabber while holding against it with a finger on the other side (steps 16 to 19). Finally cover it with a sterile plaster (step 22).",
        "Repeat until you feel confident."
      ],
      kontrolle: [
        "Both dots are straight on the midline, 1 cm apart.",
        "I pierced from the top down; the tip came out inside the navel.",
        "I pulled out the steel needle, dropped it straight into the sharps container and only then removed the clamp.",
        "The curved barbell has extra length for swelling."
      ]
    },
    {
      id: "stich-industrial",
      titel: "Industrial (Group B – only with experience on people): two piercing channels on one line",
      modul: 8,
      clip: "labor-industrial",
      clipText: "Industrial on the silicone ear: mark both points so that a 38 mm barbell fits straight through, then pierce with 16G.",
      material: ["Silicone ear", "Alcohol swabs", "Two 16G cannulas", "Sharps container", "Skin marker", "Scissors", "Barbell 1.6 × 38 mm", "Ball grabber"],
      schritte: [
        "Clean both spots with the alcohol swab (step 8). Then mark both points on the upper rim of the ear (industrial data sheet): close to the head and opposite on the outer rim. Do not wipe over it any more, not even with alcohol (step 9a).",
        "Hold the barbell over the markings as a test: it must connect both points in a straight line without bending the ear.",
        "Pierce both spots with the 16G cannula (freehand, as in the data sheet). Dispose of each needle immediately.",
        "After each piercing, cut off the gray hub of the cannula with the scissors so that only the transparent tube stays in the channel.",
        "Push the barbell through both tubes; it pushes them ahead of it. Pull off each tube as soon as it is out. Then pick up the balls with the ball grabber and screw them on, holding against them with a finger on the other side."
      ],
      kontrolle: [
        "The barbell sits straight and does not squeeze the auricle together.",
        "Both piercing channels point in the same direction; the bar slides through without force.",
        "I checked beforehand whether the markings match the length of the jewelry."
      ]
    }
  ]
};
