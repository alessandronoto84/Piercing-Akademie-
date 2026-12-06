/* Module 07 – Tools and instruments. Source: course book ch. 9 (pp. 64–73), sterile/clean p. 35.
   Cannula sizes according to the manufacturer B. Braun (1.3 / 1.7 / 2.2 mm); the book gives 1.2 / 1.6 / 2.1 mm (see KURS-RECHERCHE.md).
   Academy standard (confirmed 24.10.2026): 18G cannula for 1.2 mm jewelry, 16G cannula for 1.6 mm jewelry. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 7,
  titel: "Tools and instruments",
  quelle: "Course book ch. 9, pp. 64–73",
  ziel: "You know the piercer’s tools, you know what you use them for, and you can tell what has to be sterile and what only has to be clean.",
  lektionen: [
    {
      titel: "Cannulas",
      seite: "S. 64",
      inhalt: [
        { typ: "text", text: "Piercings are done with IV cannulas (catheter needles, “Braunüle”), mainly in three needle sizes. The color of the hub shows the size. The higher the gauge number (G), the thinner the cannula." },
        { typ: "grafik", id: "kanuele" },
        { typ: "tabelle", kopf: ["Size", "Outer diameter", "Color"], zeilen: [["18G", "1.3 mm", "Green"], ["16G", "1.7 mm", "Gray"], ["14G", "2.2 mm", "Orange"]] },
        { typ: "foto", id: "kanuelen", text: "IV cannulas in their identification colors." },
        { typ: "merke", text: "Do not mix them up: 1.2 and 1.6 mm are jewelry sizes. The Academy pierces them with 18G and 16G respectively (next lesson)." }
      ],
      fragen: [
        ["In how many sizes do you mainly work when piercing?", ["Three", "Two", "Five", "One"], "18G, 16G and 14G.", "S. 64"],
        ["What does a higher gauge number mean?", ["A thinner cannula", "A thicker cannula", "A longer cannula", "A shorter cannula"], "18G 1.3 mm, 14G 2.2 mm.", "S. 64"],
        ["How can you quickly tell the size?", ["By the color of the hub", "By the length of the needle", "By the color of the packaging", "By the bevel of the needle tip"], "Green, gray, orange.", "S. 64"],
        ["Which part of the IV cannula stays in the piercing channel after piercing?", ["The plastic sheath", "The steel needle", "The grip with the hub", "Needle and sheath together"], "It guides the jewelry.", "S. 112"]
      ]
    },
    {
      titel: "Cannula size and jewelry size",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Cannulas and jewelry are both specified in gauge, but the same number does not mean the same diameter in millimeters. Mix them up and you’ll order the wrong jewelry." },
        { typ: "tabelle", kopf: ["Gauge", "Cannula (outer diameter)", "Jewelry (bar thickness)"], zeilen: [
          ["20G", "–", "0.8 mm"], ["18G", "1.3 mm", "1.0 mm"], ["16G", "1.7 mm", "1.2 mm"], ["14G", "2.2 mm", "1.6 mm"], ["12G", "–", "2.0 mm"]
        ] },
        { typ: "tabelle", kopf: ["Jewelry thickness", "Academy cannula", "Outer diameter of the cannula"], zeilen: [
          ["1.2 mm (sold as 16G)", "18G (green)", "1.3 mm"],
          ["1.6 mm (sold as 14G)", "16G (gray)", "1.7 mm"],
          ["Prince Albert (BCR)", "14G (orange)", "2.2 mm"],
          ["Lobe, only if a tunnel is wanted", "14G (orange)", "2.2 mm"]
        ] },
        { typ: "grafik", id: "gauge" },
        { typ: "merke", text: "Academy standard: 18G cannula for 1.2 mm jewelry, 16G cannula for 1.6 mm jewelry. The Academy uses the 14G cannula only for the Prince Albert (data sheet p. 98) and for the Lobe when a tunnel is wanted; otherwise the Lobe is pierced with 18G. So the cannula is labeled one gauge step thinner than the jewelry, but is slightly thicker in diameter. You do not need 14G (Prince Albert, tunnel) at the start: both belong to Group C (module 8)." },
        { typ: "liste", punkte: [
          "The higher the gauge number, the thinner: this applies equally to cannulas and jewelry.",
          "The jewelry is inserted into the plastic sheath of the cannula. That is why the cannula is slightly thicker than the jewelry that passes through it.",
          "Risk of confusion when ordering: 1.2 mm jewelry is sold as 16G, but it is pierced with the 18G cannula."
        ] },
        { typ: "praxis", text: "Try out every combination of cannula and initial jewelry on the practice model first, not on a client." }
      ],
      fragen: [
        ["What bar thickness does 16G jewelry have?", ["1.2 mm", "1.7 mm", "1.6 mm", "1.0 mm"], "A 16G cannula, by contrast, is 1.7 mm.", "Ergänzung"],
        ["What bar thickness does 14G jewelry have?", ["1.6 mm", "2.2 mm", "1.2 mm", "2.0 mm"], "A 14G cannula is 2.2 mm.", "Ergänzung"],
        ["Which cannula does the Academy use for 1.2 mm jewelry?", ["18G", "16G", "14G", "20G"], "18G cannula with 1.3 mm outer diameter.", "Akademie"],
        ["Which cannula does the Academy use for 1.6 mm jewelry?", ["16G", "18G", "14G", "12G"], "16G cannula with 1.7 mm outer diameter.", "Akademie"],
        ["Case: You order initial jewelry in 16G. Which cannula do you pierce it with?", ["The 18G cannula, as 16G jewelry is 1.2 mm", "The 16G cannula, same number", "The 14G cannula, one step thicker", "The 20G cannula"], "Jewelry gauge and cannula gauge do not correspond to the same millimeters.", "Akademie"],
        ["Which cannula does the Academy use to pierce a normal Lobe?", ["18G", "16G", "14G", "Biopsy punch"], "14G only if a tunnel is wanted.", "S. 74"],
        ["When do you use the 14G cannula for a Lobe?", ["Only if a tunnel is wanted", "For every Lobe", "For clients with thick earlobes", "For an Upper Lobe"], "Otherwise the Academy pierces the Lobe with 18G.", "S. 74"],
        ["Which cannula does the Academy use to pierce the Prince Albert?", ["14G", "16G", "18G", "12G"], "According to the data sheet; the initial jewelry is a BCR.", "S. 98"],
        ["Does 16G mean the same diameter for cannula and jewelry?", ["No, the 16G cannula (1.7 mm) is thicker than 16G jewelry (1.2 mm)", "Yes, both are 1.6 mm", "No, the 16G cannula is thinner than 16G jewelry", "Yes, gauge is a uniform standard"], "Cannulas and jewelry are measured differently.", "Ergänzung"],
        ["Why is the cannula thicker than the jewelry?", ["Because the jewelry is inserted into the plastic sheath", "So the channel is larger than the jewelry and heals faster", "So that less blood escapes", "Because thicker cannulas hurt less"], "See module 9, The piercing.", "Ergänzung"],
        ["What applies to jewelry: the higher the gauge number …", ["… the thinner the bar", "… the thicker the bar", "… the longer the bar", "… the bigger the ball"], "As with cannulas.", "Ergänzung"],
        ["Where do you try out a new combination of cannula and jewelry?", ["On the practice model first", "Directly on the first client", "On your own ear", "Not at all, supplier charts are enough"], "Not on a client.", "Ergänzung"]
      ]
    },
    {
      titel: "Biopsy punches",
      seite: "S. 65",
      inhalt: [
        { typ: "text", text: "Skin biopsy punches are designed for single use and are available in various sizes and diameters. The punching itself causes only minor trauma to the skin tissue. Unlike the cannula, however, the punch removes a piece of tissue, in the conch a piece of cartilage: it bleeds more and takes longer to heal." },
        { typ: "text", text: "They are mainly used for dermal anchors and tunnels, sometimes also for Tragus, Conch and Surface; as a beginner, you pierce those with the cannula. Every punch technique belongs to Group C (module 8)." },
        { typ: "foto", id: "biopsiestanze", text: "Biopsy punch." }
      ],
      fragen: [
        ["What are biopsy punches designed for?", ["For punching the skin once (single use)", "For repeated use after autoclaving", "For stretching healed piercing channels", "For shortening the plastic sheath"], "Available in various diameters.", "S. 65"],
        ["What are biopsy punches mainly used for?", ["Dermal anchor and tunnel", "Tongue, lip and eyebrow", "Tongue and lip frenulum", "Navel and nipple"], "They punch the skin once.", "S. 65"],
        ["Why do you not use the punch as a beginner?", ["The punch removes tissue: it bleeds more and takes longer to heal", "Because a punch may only be used once", "Because the punch bends the jewelry", "Because a punch is only allowed on the earlobe"], "Every punch technique belongs to Group C (module 8); as a beginner you pierce with the cannula.", "Akademie"]
      ]
    },
    {
      titel: "Forceps, clamps and receiving tube",
      seite: "S. 65, 68",
      inhalt: [
        { typ: "video", id: "instrumente", text: "Piercing clamp, IV cannula (“Braunüle”), receiving tube and ball grabber on a sterile drape.", schleife: true },
        { typ: "text", text: "Piercing clamps hold the area to be pierced so that the skin stays in position while you pierce. There are different clamps for different piercings, for example Snaptile, gauze clamp, septum forceps, tragus forceps or tongue forceps. Which one fits is stated in the respective data sheet (module 8). You only remove the clamp once the steel needle has been pulled out and is in the sharps container (module 9, steps 13 and 13a)." },
        { typ: "merke", text: "Single-use or reusable: the Snaptile is a sterile single-use tool and is thrown away after the client. So is the septum clamp: it is a sterile plastic clamp like the Snaptile, only triangular. The gauze clamp is sterile too, most simply as a single-use gauze clamp. A reusable gauze clamp has blood contact and must be sterilised after every client (autoclave or sterilisation service provider). The Academy standard is the Snaptile; you use the gauze clamp where the Snaptile is too small, for example for tongue, navel and nipple. The data sheet tells you which applies." },
        { typ: "text", text: "Some piercings cannot be done with a clamp. For piercings in the inner part of the ear, for example Rook and Daith, you use the receiving tube. It prevents the cannula from injuring the surrounding tissue." },
        { typ: "galerie", titel: "Clamps and receiving tube", bilder: [["piercingzange", "Piercing clamps"], ["snaptile", "Snaptile (sterile, single-use)"], ["gazeklemme", "Gauze clamp"], ["septumzange", "Septum clamp (sterile, single-use; like the Snaptile, triangular shape)"], ["nadelauffangrohr", "Receiving tube"]] },
        { typ: "praxis", text: "For some piercings the data sheet gives “freehand” as the standard, for example for the Industrial (Group B). That requires a steady hand, so you practice freehand piercing on the practice model (silicone ear) before you do it on a client." }
      ],
      fragen: [
        ["What is a piercing clamp for?", ["It holds the area so the skin stays in position while piercing", "It holds the jewelry while the ball is screwed on", "It catches the cannula for Rook and Daith", "It spreads ball closure rings"], "There are many clamps for different piercings.", "S. 65"],
        ["What do you use a receiving tube for?", ["For areas such as Rook and Daith where no clamp fits", "For shortening the plastic sheath after piercing", "For carefully stretching the piercing channel", "For storing used needles"], "It protects the surrounding tissue.", "S. 68"],
        ["Where can you find out which clamp suits a piercing?", ["In the piercing’s data sheet", "On the cannula packaging", "In the framework hygiene plan", "In the consent form"], "See module 8.", "S. 74–110"]
      ]
    },
    {
      titel: "Auxiliary tools",
      seite: "S. 66–69, 73",
      inhalt: [
        { typ: "tabelle", kopf: ["Tool", "What for"], zeilen: [
          ["Insertion taper", "Pointed bar that gradually widens; used to carefully stretch healed piercing channels or to reopen channels that have closed up"],
          ["Holding pliers (optional)", "Holds the tube, for example with the tragus, to pull it out a little. You do not need it to screw on the ball"],
          ["Scissors", "Cuts off the hub of the cannula after piercing (it adds weight) so that only the transparent tube stays in the piercing channel; if needed, shortens the tube slightly so the jewelry goes in"],
          ["Ball grabber", "Holds piercing balls and makes screwing them on easier"],
          ["Caliper", "Measures jewelry and adjusts the position of the piercing"],
          ["Ring opening and ring closing pliers", "Ring opening pliers: open the ball closure ring (BCR) slightly so the ball can go in or come out. Ring closing pliers: bend back a ring that was opened too far and bent in the process"],
          ["Tweezers", "Insert small parts, for example the ball into the opening of a ball closure ring (BCR)"],
          ["Flashlight (green light)", "Shines through the ear, for example, to identify blood vessels"],
          ["Mini side cutter", "Cuts through jewelry when a ball can no longer be loosened"]
        ] },
        { typ: "achtung", text: "Always proceed very carefully with the insertion taper to avoid injury." },
        { typ: "galerie", titel: "The auxiliary tools", bilder: [["einfuehrhilfe", "Insertion taper"], ["klemmzange", "Holding pliers (optional)"], ["schere", "Scissors"], ["kugelgreifer", "Ball grabber"], ["pinzette", "Tweezers for captive bead rings"], ["messschieber", "Caliper"], ["ringoeffnungszange", "Ring opening pliers"], ["ringschliesszange", "Ring closing pliers"], ["taschenlampe", "Flashlight (with green-light mode or attachment)"], ["seitenschneider", "Mini side cutter"]] }
      ],
      fragen: [
        ["What are the scissors for when piercing?", ["For cutting off the cannula hub after piercing", "For shortening the initial jewelry", "For cutting hair at the piercing site", "For opening the sterile packaging"], "Only the transparent tube stays in the piercing channel; the jewelry is inserted into the tube.", "S. 67"],
        ["What do you pay attention to with the insertion taper?", ["Proceed very carefully to avoid injuries", "Use it only on fresh piercing channels", "Twist it with pressure until it goes through", "Use it without lubricant"], "Carefully stretch healed channels.", "S. 66"],
        ["What do you use to cut through jewelry whose ball will not loosen?", ["The mini side cutter", "The ring opening pliers", "The ball grabber", "The scissors"], "The jewelry is destroyed in the process.", "S. 73"],
        ["When do you need the ring closing pliers?", ["When a ball closure ring was opened too far and bent in the process: they bend it back", "For every ball closure ring, to insert the ball", "To open a clicker ring", "To screw the ball onto a labret"], "To insert the ball, you open the ring only slightly with the ring opening pliers; the ball is then held by the ring’s tension.", "S. 66–73"],
      ]
    },
    {
      titel: "Single-use materials",
      seite: "S. 69–72",
      inhalt: [
        { typ: "liste", titel: "New for every client", punkte: [
          "Sterile-packed single-use skin marker (surgical marker; there are also non-sterile ones – take the sterile ones): mark the entry and exit points before piercing",
          "Alcohol swab: disinfect the area to be pierced",
          "Disposable razor: remove hair from the area where possible, because hair always carries germs and can impair healing",
          "Disposable gloves: always work on the client with disinfected hands and fresh, sterile disposable gloves",
          "Face mask: for your own safety and the client’s safety",
          "Disposable underpads: single-use mats as a base at the workstation"
        ] },
        { typ: "text", text: "You lay out your sterile tools and instruments ready in the disposable instrument tray." },
        { typ: "galerie", titel: "Single-use materials and workstation", bilder: [["hautmarker", "Sterile single-use skin marker"], ["alkoholtupfer", "Alcohol swab"], ["einmalrasierer", "Disposable razor"], ["handschuhe", "Disposable gloves"], ["mundschutz", "Face mask"], ["einmalunterlage", "Disposable underpad"], ["instrumentenschale", "Disposable instrument tray"]] },
        { typ: "text", text: "There are countless tools, aids and versions; here you see the most important ones." }
      ],
      fragen: [
        ["Why is hair removed from the piercing site?", ["Hair carries germs and can impair healing", "So the skin marker holds better", "So the client feels less pain", "Because otherwise the clamp slips"], "That is what disposable razors are for.", "S. 70"],
        ["What do you use to mark the entry and exit points?", ["A sterile single-use skin marker", "A disinfected ballpoint pen", "A kohl pencil", "Iodine solution"], "Sterile-packed surgical marker.", "S. 69"],
        ["What do you use to disinfect the area to be pierced?", ["An alcohol swab", "Saline solution", "Octenisept for every piercing", "Surface disinfectant"], "See single-use materials.", "S. 70"],
        ["How do you work on the client?", ["Always with disinfected hands and fresh, sterile disposable gloves", "With disposable gloves; hands need not be disinfected", "With disinfected hands, without gloves", "With reusable, disinfected gloves"], "Gloves do not replace hand disinfection: disinfect first, then put on gloves.", "S. 71"]
      ]
    },
    {
      titel: "Sterile or just clean?",
      seite: "S. 35",
      inhalt: [
        { typ: "merke", text: "Everything that injures the skin, comes into contact with blood or goes into the piercing channel must be sterile: cannulas, initial jewelry, clamps (Snaptile, gauze clamp, septum clamp), receiving tube, insertion taper and scissors. You use these as sterile single-use items (available from Youlindo, for example). Reusable instruments without blood contact, which only touch intact skin, the ball or the tube (ball grabber, caliper, holding pliers (optional), ring opening and ring closing pliers, tweezers), are cleaned and disinfected after every client. This means you do not need an autoclave to start with. Your public health office may set stricter requirements; ask there before you open. This is based on the piercing checklist of the Munich health department." },
        { typ: "text", text: "Items without skin contact, such as the flashlight, are also cleaned and disinfected. Used cannula needles go straight into the sharps container. Only if you use reusable instruments with blood contact (instead of single-use items) must they be sterilized in the autoclave after every client, either by you (with a certificate of competence) or by a sterilisation service provider (module 5)." },
        { typ: "text", text: "Why the scissors must be sterile: they cut off the cannula hub right at the sheath that sits in the fresh channel. The ball grabber, caliper and holding pliers, on the other hand, only touch the ball, the tube or intact skin, not blood." }
      ],
      fragen: [
        ["What must be sterile?", ["Everything that touches blood or goes into the piercing channel", "Only the cannulas; everything else is disinfected", "Everything, including ball grabber and caliper", "Only the initial jewelry and its balls"], "So clamps, receiving tube, insertion taper and scissors too. Instruments without blood contact are cleaned and disinfected.", "Ergänzung"],
        ["How is a reusable ball grabber reprocessed?", ["Cleaned and disinfected after every client", "Sterilized in the autoclave after every client", "Only wiped with a dry cloth", "It does not need reprocessing"], "It only holds the ball and has no blood contact. Basis: piercing checklist of the Munich health department.", "Ergänzung"],
        ["Where does a used cannula needle go?", ["Into the sharps container", "Into the disposable instrument tray for reprocessing", "Into the step trash can", "Into its protective cap, then into the trash"], "Right after piercing.", "S. 27"]
      ]
    }
  ],
  uebung: [
    "Lay out your instrument set in the disposable instrument tray and name every part.",
    "Match each cannula size to its color without looking it up.",
    "Sort your tools into two groups: must be sterile / must be clean and disinfected."
  ]
});
