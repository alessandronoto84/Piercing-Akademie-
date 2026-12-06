/* Module 11 – Starting a studio (new, no chapter in the course book). Draft; sources and open points see KURS-RECHERCHE.md, sections 3, 4 and 6. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 11,
  titel: "Starting a studio",
  quelle: "Academy note based on the course book (pp. 36–39) and the information sheets of the local public health offices (Gesundheitsämter)",
  entwurf: true,
  ziel: "You know which steps come before you launch your own piercing service: business registration, local public health office (Gesundheitsamt), hygiene plan, documentation, insurance, prices and purchasing.",
  lektionen: [
    {
      titel: "Business registration and authorities",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "In Germany there is no regulated training for piercers and no officially recognized quality seal. Whether, and under which conditions, you may offer piercings is decided by the local authorities. This course shows you what matters; it does not replace clarifying things with the authorities locally." },
        { typ: "schritte", punkte: [
          "Register your business with the responsible trade office (Gewerbeamt).",
          "Contact the local public health office (Gesundheitsamt): ask about the requirements for premises and hygiene, and ask for the framework hygiene plan for piercing studios.",
          "In Niedersachsen (Lower Saxony), piercing is covered by its own hygiene regulation (Hygieneverordnung); the local public health office monitors studios on this basis. Read the current version and have the requirements confirmed to you."
        ] }
      ],
      fragen: [
        ["Where do you register your business?", ["At the responsible trade office (Gewerbeamt)", "At the local public health office (Gesundheitsamt)", "At the chamber of crafts (Handwerkskammer)", "At the tax office (Finanzamt)"], "The first step before you start.", "Entwurf"],
        ["Whom do you ask about the framework hygiene plan for your studio?", ["The local public health office", "The trade office", "The statutory accident insurance (Berufsgenossenschaft)", "The chamber of commerce and industry (IHK)"], "The local public health office knows the local requirements.", "S. 36"],
        ["Is there state-regulated training for piercers in Germany?", ["No", "Yes, as three-year vocational training", "Yes, through the chamber of crafts", "Only in Niedersachsen"], "The Academy’s certificate is proof of participation and training.", "Entwurf"],
        ["Who monitors piercing studios in Niedersachsen on the basis of the hygiene regulation?", ["The local public health office", "The trade office", "The statutory accident insurance", "The chamber of crafts"], "The hygiene regulation is monitored by the local public health office. The trade office is only responsible for registration.", "Entwurf"]
      ]
    },
    {
      titel: "Planning the premises",
      seite: "S. 25–26, 38",
      inhalt: [
        { typ: "liste", punkte: [
          "Workstation separated from the waiting area structurally or at least by a partition wall; ideally a separate room.",
          "Hand sink with running water and dispensers for disinfectant, liquid soap and disposable towels, operable without hand contact and without splashes reaching the workstation.",
          "Couch and furniture with smooth, wipeable surfaces.",
          "Separate toilet with hand sink, dispensers, trash can with a lid and sanitary disposal bin.",
          "First aid kit and emergency numbers clearly visible."
        ] },
        { typ: "grafik", id: "studio3d" },
        { typ: "praxis", text: "Plan the routes (only with reusable instruments): from the reprocessing area (unclean) to the sterile goods storage (clean), clean and used instruments should never cross paths." }
      ],
      fragen: [
        ["How is the workstation separated from the waiting area?", ["Structurally or at least by a partition wall", "By a curtain", "By a marking on the floor", "By a fabric-covered folding screen"], "According to the information sheets of the local public health offices.", "S. 26"],
        ["What belongs at the hand-washing station?", ["Dispensers for disinfectant, liquid soap and disposable towels", "A bar of soap and a cloth towel", "Only a disinfectant dispenser", "A nail brush and a towel"], "Operable without hand contact.", "S. 25"],
        ["What kind of surface do the couch and furniture need?", ["Smooth and wipeable", "Soft padding with a fabric cover", "Untreated wood", "It doesn’t matter as long as they look clean"], "Only then can they be cleaned thoroughly.", "S. 25–26, 38"],
        ["Why do you plan the routes between the reprocessing area and the sterile goods storage?", ["So that clean and used instruments never cross paths", "So the client can watch the reprocessing", "So the autoclave is close to the waiting area", "So you can get to reception faster"], "Unclean and clean stay separate.", "S. 25–26, 38"]
      ]
    },
    {
      titel: "Hygiene plan and documentation",
      seite: "S. 36–39, 46–47",
      entwurf: true,
      inhalt: [
        { typ: "liste", titel: "What you keep in writing", punkte: [
          "Framework hygiene plan with cleaning and disinfection plan (agree it with the local public health office)",
          "Sterile goods: every batch with sterilization date and batch number",
          "Autoclave test records (only if you autoclave yourself; tests and inspections as set out in the device manual and by the health authority)",
          "Every client’s consent form, stored securely (for minors at least 10 years)",
          "Photo consents, before you publish any client pictures"
        ] }
      ],
      fragen: [
        ["What do you document for every batch of sterile goods?", ["Sterilization date and batch number", "Only the sterilization date", "The client’s name", "The temperature of the ultrasonic bath"], "This way every batch can be traced.", "S. 46"],
        ["What belongs in your studio’s documentation?", ["Hygiene plan, sterile goods batches, autoclave tests (only if you autoclave yourself), consent forms", "Only the clients’ consent forms", "Only invoices, the cash book and tax records", "Only the autoclave test reports"], "If in doubt, the local public health office and the insurer will want to see everything without gaps.", "Entwurf"],
        ["To whom do you present the autoclave tests on request?", ["The local authorities", "The clients", "The manufacturer", "The health insurance fund"], "See module 5.", "S. 47"]
      ]
    },
    {
      titel: "Insurance and prices",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Get advice on business or professional liability insurance for piercing before you pierce your first client." },
        { typ: "liste", titel: "What belongs in your price calculation", punkte: [
          "Materials: jewelry, cannula, disposables, aftercare products",
          "Your working time, including consultation, consent form and reprocessing (only with reusable instruments)",
          "Running costs: premises, equipment, inspections, insurance"
        ] }
      ],
      fragen: [
        ["What should you sort out before your first client?", ["Business or professional liability insurance", "Legal expenses insurance is enough", "Home contents insurance", "Nothing, the consent form is enough"], "Get advice.", "Entwurf"],
        ["What belongs in the price calculation?", ["Materials, working time with consultation and reprocessing, running costs", "Only jewelry and cannula; the rest is profit", "Only the pure working time with the client", "Only the studio’s rent and insurance"], "Only then does your price also cover consultation, reprocessing and running costs.", "Entwurf"],
        ["Case: You calculate the price for a helix piercing and only include the jewelry and cannula. What is missing?", ["Disposables, aftercare product, your working time and running costs", "Nothing, jewelry and cannula cover the price", "Only the rent", "Only the time for the piercing itself"], "Premises, equipment, inspections and insurance also belong in the price.", "Entwurf"]
      ]
    },
    {
      titel: "Purchasing",
      seite: "S. 34, 56",
      inhalt: [
        { typ: "liste", punkte: [
          "Initial jewelry only made of G23 titanium or PTFE, with the manufacturer’s material certificate. The jewelry must comply with the EU limits for nickel.",
          "Disinfectants from the VAH list (German Association for Applied Hygiene) with proven efficacy.",
          "Cannulas, clamps and consumables from specialist suppliers of medical or studio supplies."
        ] },
        { typ: "merke", text: "Only buy from suppliers who provide the proof listed above: material certificates for initial jewelry, VAH listing for disinfectants, sterile individual packaging for cannulas." },
        { typ: "liste", titel: "Preview: the Academy starter kit", punkte: [
          "Cannulas: 50 × 18G and 50 × 16G, plus 50 Snaptiles and 1 receiving tube. You do not need 14G at the start.",
          "Tools: 5 sterile single-use gauze clamps (tongue, navel, nipple, Christina), 2 sterile single-use septum clamps, 2 holding pliers (optional), scissors, ball grabbers (2, 3, 4 and 5 mm), stainless steel caliper, ring-opening and ring-closing pliers, insertion tapers 1.2 and 1.6 mm. Ball grabbers, caliper, holding pliers and ring pliers have no blood contact: reusable, clean and disinfect after every client. The same applies to the tweezers for ball closure rings, which you buy separately. Scissors, receiving tube and insertion tapers have blood contact: on the client you use them sterile (single-use). Buy more gauze clamps and septum clamps as needed.",
          "Disposables: 100 pairs of sterile disposable gloves, 50 sterile single-use skin markers (one per client), 50 disposable instrument trays, alcohol swabs, disposable pads, couch covers, sterile plasters.",
          "Disinfection and care: Kodan, surface and instrument disinfectant, 20 × sterile saline solution, sharps container.",
          "Initial jewelry, sterile, titanium or PTFE: labrets 1.2 mm (7 to 12 mm), barbells 1.2 and 1.6 mm (tongue: titanium 1.6 × 20 mm), curved barbells 1.2 and 1.6 mm (1.6 mm in 14 and 18 mm), horseshoes 1.2 mm (6, 8 and 9 mm), 4 ball closure rings 1.2 mm with 10 mm inner diameter (helix), plus titanium balls.",
          "Silicone practice models: ear and nose (mandatory for practice); mouth, tongue, navel and a silicone practice pad (practice skin) for eyebrow and nipple are optional.",
          "Also: hand mirror, hair ties and hair clips, flashlight (ideally with green light)."
        ] },
        { typ: "praxis", text: "You can already see a preview of the starter kit above. The complete materials list with quantities and the offer to switch packages are on the final page “Final stage: material list and offer”; it opens once you have passed the practice exam. It also lists the shops we buy from: Youlindo (the Academy’s partner shop, www.youlindo.de) for almost everything and Murostar (www.murostar.com) for needles/cannulas, jewelry and jewelry displays. Instrument trays and saline solution are available cheaply from various suppliers; compare prices yourself. You practise on the silicone ear and the silicone nose until you feel confident; the other models and the practice pad are optional. The silicone models are included in the starter kit and in the practice set (Complete package). Without either, you get them yourself." }
      ],
      fragen: [
        ["Which initial jewelry do you buy?", ["G23 titanium or PTFE with material certificate", "316L, because it is cheaper", "Zircon gold titanium", "303 steel"], "See module 6.", "S. 56"],
        ["Which disinfectants do you buy?", ["Products from the VAH list with proven efficacy", "Products with the highest possible alcohol content", "Household cleaners with chlorine", "Any products from the drugstore"], "See module 5.", "S. 34"],
        ["Where do you buy cannulas, clamps and consumables?", ["From specialist suppliers of medical or studio supplies", "At a DIY store", "On any online marketplace without certificates", "At a drugstore"], "That is where you get the necessary proof, for example sterile individual packaging of the cannulas.", "S. 34, 56"]
      ]
    },
    {
      titel: "Rules for your studio",
      seite: "Modul 2 und 8",
      inhalt: [
        { typ: "liste", punkte: [
          "A written consent form before every piercing (module 2).",
          "Check age (module 2): the Academy recommends ear lobes (lobe) from 10, other piercings from 14, cartilage, nipple and intimate piercings from 18; under 18 only with the written consent of the parents or legal guardians, and a parent or legal guardian is present in person and signs on site. You decide for your own studio from what age you pierce.",
          "No health claims, and no advertising based on them.",
          "You turn down piercings you have not safely mastered: as a beginner you only pierce Group A and turn down Group C; you never perform piercings marked “Do not perform” (Group D, module 8).",
          "If complications occur, you refer the client to a doctor."
        ] }
      ],
      fragen: [
        ["What do you do with a piercing you have not safely mastered?", ["I turn it down", "I pierce it with a receiving tube", "I pierce it following a video", "I pierce it freehand"], "The client’s safety comes first.", "S. 91–93"],
        ["What do you do with piercings marked “Do not perform”?", ["I never perform them", "I perform them only for regular clients", "I perform them with anesthesia", "I perform them after written consent"], "Risk of serious harm.", "S. 103–110"],
        ["Does the Academy’s certificate replace an official permit?", ["No, it is proof of participation and training", "Yes, in Niedersachsen", "Yes, together with the business registration", "Yes, it is state-recognized"], "The trade office and the local public health office decide.", "Akademie"],
        ["When do you publish photos of clients’ piercings?", ["Only after written consent", "Immediately, if the face can’t be seen", "After verbal agreement", "After the withdrawal period has expired"], "See module 2.", "S. 1"],
        ["Case: A 16-year-old comes in alone and wants a piercing. What do you do?", ["You don’t pierce; he comes back with a parent or legal guardian who signs on site", "You pierce if he shows his ID", "You pierce a lobe, that is always allowed", "You pierce if he signs the consent form himself"], "Under 18 only with the written consent of the parents or legal guardians, and a parent or legal guardian is present in person; a note brought along is not enough. The Academy recommends cartilage, nipple and intimate piercings only from 18 (module 2).", "Modul 2 und 8"]
      ]
    },
    {
      titel: "What happens after the course?",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Here you see the next steps after the course. The costs are rough guide values; what applies in your federal state you clarify with the local authorities." },
        { typ: "liste", titel: "Where to start", punkte: [
          "Only Group A from module 8: first lobe and upper lobe, then helix, tragus and nostril (nostril once you have practised it on the silicone nose). After that we recommend this order: conch, labret, Medusa/Monroe/Madonna, septum, eyebrow, navel, tongue and finally nipple.",
          "In the Basic package, you only pierce people once you have completed the course and practised on the silicone models until you feel confident. For your first nipple we recommend practising on the practice pad first. You can add a practice day after the course: on the final page you get it at an exclusive price for graduates.",
          "You only pierce ear and nose piercings (lobe, upper lobe, helix, tragus, conch, nostril, septum) on people once you have practised them on the matching model: on the silicone ear or the silicone nose (exception: on the practice day under the supervision of the instructor). For mouth (labret, Medusa, Monroe, Madonna), tongue, navel, eyebrow and nipple we recommend practising on the model or the practice pad; it is not mandatory. If you want more practice for these, get the matching model.",
          "With the Practice or Complete package, you first pierce under supervision on the practice day; the practice rule does not apply there, because the instructor is standing next to you. After the practice day, only the practice rule applies again: ear and nose piercings you pierce on your own, you must first have practised on the matching model, even if you already pierced them on the practice day.",
          "Document every piercing: photo, date, healing."
        ] },
        { typ: "liste", titel: "Registering your business", punkte: [
          "As a rule there is no special permit requirement: registering your business with the trade office is enough. Depending on the city it costs about €20–60."
        ] },
        { typ: "liste", titel: "Public health office", punkte: [
          "Contact them before opening: hygiene plan, hygiene training, inspection of the premises.",
          "The studio is monitored under § 36 of the German Infection Protection Act, including unannounced visits.",
          "The rules are state law: read the hygiene regulation of your federal state.",
          "Ask the public health office: Which hygiene training or certificate of competence is recognized? Are sterile single-use items plus disinfected reusable instruments without blood contact enough, or do stricter requirements apply (for example an autoclave)? What requirements apply to the room and the washbasin? What should the hygiene plan look like?"
        ] },
        { typ: "liste", titel: "Certificate of competence and hygiene training", punkte: [
          "Depending on the state or public health office, hygiene training is required or strongly recommended.",
          "Only if you reprocess reusable instruments with blood contact yourself (autoclave) do you usually need a certificate of competence for reprocessing; the courses take about 30–40 hours.",
          "If you use sterile single-use items for everything with blood contact, there is no sterilisation; you only clean and disinfect instruments without blood contact.",
          "Ask the provider about the costs."
        ] },
        { typ: "liste", titel: "First aid", punkte: [
          "A first-aid course of 9 teaching units (1 day), refreshed every 2 years; costs about €45–70."
        ] },
        { typ: "liste", titel: "Liability insurance", punkte: [
          "Business liability insurance that explicitly covers piercing is not required by law, but it is urgently needed.",
          "Not every insurer covers piercing.",
          "Costs: about a few hundred euros a year; all of a studio’s insurance policies together about €1,000–2,000 a year. The premiums depend heavily on the individual case."
        ] },
        { typ: "liste", titel: "Rough costs", punkte: [
          "The starter kit (preview in the lesson “Purchasing”).",
          "Material per piercing: cannula, clamp as per the data sheet (Snaptile, gauze clamp or septum clamp), tray, gloves, sterile single-use skin marker, swabs, sterile initial jewelry, aftercare product and the other sterile single-use instruments (list below). Use your own purchase prices for this.",
          "This is based on the piercing checklist of the Munich health department: instruments with blood contact must be sterile; instruments without blood contact, which only touch intact skin, are cleaned and disinfected. As sterile single-use items (available from Youlindo, for example) you use cannulas, initial jewelry, clamps (Snaptile, gauze clamp, septum clamp) and everything that touches blood or goes into the piercing channel (receiving tube, insertion taper, single-use scissors). Reusable instruments without blood contact (ball grabber, caliper, holding pliers (optional), ring-opening and ring-closing pliers, tweezers) are cleaned and disinfected after every client. This means you do not need an autoclave to start with. Your public health office may set stricter requirements; ask there before you open."
        ] },
        { typ: "liste", titel: "Sterile single-use equipment per client", punkte: [
          "Sterile single-use clamp: Snaptile or gauze clamp",
          "Single-use scissors",
          "Receiving tube, sterile (single-use), if the data sheet names it (for example rook and daith)",
          "You do not need the ball grabber, holding pliers (optional), tweezers or ring-opening pliers as single-use items: they have no blood contact (reusable, clean and disinfect after every client)",
          "Caliper likewise: reusable stainless steel, clean and disinfect after every client",
          "For septum: sterile single-use septum clamp (a plastic clamp like the Snaptile, only triangular)",
          "Insertion taper, sterile and individually packed (only if you need it, for example when changing jewelry)"
        ] },
        { typ: "liste", titel: "Legal matters", punkte: [
          "Written information and consent; without information the procedure is bodily harm (module 2).",
          "For minors: consent of the parents or legal guardians.",
          "No anesthesia and no ice spray (module 4).",
          "No health claims, for example for the daith or the allergy piercing."
        ] }
      ],
      fragen: [
        ["Which piercings do you start with after the course?", ["Only Group A, starting with lobe and upper lobe", "All piercings from module 8", "Group B first, because you learn most from it", "Surface and dermal anchor"], "Then helix, tragus and nostril. Group B only once you pierce the Group A piercings confidently and without complications.", "Akademie"],
        ["What do you clarify with the public health office before opening?", ["Hygiene plan, hygiene training and the inspection of the premises", "Only the prices of your piercings", "Your business registration", "Nothing, the office will get in touch by itself"], "The rules are state law. The studio is monitored under the Infection Protection Act, including unannounced visits.", "Ergänzung"],
        ["Is business liability insurance for piercing required by law?", ["No, but it is urgently needed; not every insurer covers piercing", "Yes, without it you cannot register your business", "No, and it is not needed either", "Only in Niedersachsen"], "Get advice before your first client (lesson “Insurance and prices”).", "Ergänzung"],
        ["You do not have a silicone nose. May you pierce a nostril after the course?", ["No, only once you have practised it on a silicone nose", "Yes, the animation shows you the procedure", "Yes, if you already pierce lobe and helix confidently", "Yes, if the client consents in writing"], "You only pierce ear and nose piercings on people once you have practised them on the matching model (exception: practice day under supervision). For mouth, tongue, navel, eyebrow and nipple, practising on a model is recommended but not mandatory.", "Akademie"]
      ]
    }
  ],
  uebung: [
    "Write down the contact details of your trade office (Gewerbeamt) and your local public health office (Gesundheitsamt).",
    "Put together a list of the documents you would present to the local public health office.",
    "Calculate the price of a helix piercing including all costs."
  ]
});
