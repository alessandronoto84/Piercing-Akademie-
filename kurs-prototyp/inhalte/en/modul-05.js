/* Module 05 – Hygiene and sterile working. Source: course book ch. 5 (pp. 16–47). For the Lower Saxony note see KURS-RECHERCHE.md, section 3. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 5,
  titel: "Hygiene and sterile working",
  quelle: "Course book ch. 5, pp. 16–47",
  ziel: "You work as if in an operating room: with correct hand hygiene, a properly equipped workstation, correct disinfection, a framework hygiene plan and safe sterilization in the autoclave.",
  lektionen: [
    {
      titel: "Hygiene measures in the piercing room",
      seite: "S. 16",
      inhalt: [
        { typ: "liste", titel: "Hygiene measures include", punkte: [
          "(Sterile) disposable gloves, disposable face mask and safety goggles",
          "Surface and equipment disinfectants",
          "Thorough hand washing with skin-friendly soap and drying with disposable towels",
          "Hand disinfection with a special product (at least 30 seconds) from a suitable dispenser",
          "Sterile or single-use tools that come into contact with the skin (forceps, needles, initial jewelry)",
          "Cleaning and disinfecting items without contact with the sterile field (for example a flashlight or caliper)",
          "Rinsing medical instruments separately from the procedure room",
          "Washing work clothes regularly on a very hot wash with detergent",
          "Cleaning the floor and work surfaces with suitable products"
        ] },
        { typ: "merke", text: "Sterile (individually packed and sterilized, or sterile single-use material) means everything that touches skin, mucosa, the piercing channel, the cannula or plastic sheath, or the initial jewelry. This also includes clamps, receiving tube, scissors, ball grabber, the pliers and the insertion taper; you will get to know these tools in Module 7. Only items with no contact with the sterile field, for example a flashlight or a caliper used outside the sterile field, are cleaned and disinfected." }
      ],
      fragen: [
        ["What is the minimum time for disinfecting your hands?", ["30 seconds", "10 seconds", "90 seconds", "3 minutes"], "At least 30 seconds or as specified by the manufacturer.", "S. 16"],
        ["Which tools must be sterile or single-use?", ["Everything that touches skin, channel or initial jewelry, incl. scissors", "Only the needles; forceps and clamps are disinfected", "Only the initial jewelry; everything else is disinfected", "Only instruments with visible blood on them"], "So clamps, ball grabbers and holding pliers too. They touch the sheath, the ball or the initial jewelry.", "Ergänzung"],
        ["Where are medical instruments rinsed?", ["Separately from the procedure room", "At the hand-wash basin in the work area", "Directly in the instrument tray", "In the ultrasonic bath next to the couch"], "List of hygiene measures.", "S. 16"],
        ["What are work clothes washed with?", ["A very hot wash with detergent", "At 40 °C with a laundry sanitizer", "At 60 °C without detergent", "Cold with disinfectant"], "If soiled, at least 90 °C.", "S. 16, 39"],
        ["What do you dry your hands with after washing?", ["Disposable towels", "A cloth towel changed daily", "The hand dryer", "Let them air-dry"], "Cloth towels are used several times and spread germs; disposable towels don’t.", "S. 16"]
      ]
    },
    {
      titel: "Aims and prerequisites of hand hygiene",
      seite: "S. 17–18",
      inhalt: [
        { typ: "text", text: "Hand hygiene is one of the most important measures for preventing infections. In everyday work, the piercer’s hands are constantly in contact with clients and objects; this is how pathogens can be transmitted." },
        { typ: "liste", titel: "Aims", punkte: [
          "Preventing the spread of contamination from the skin",
          "Removing or killing temporary (transient) microorganisms",
          "Reducing the permanently present (resident) skin flora",
          "Removing dirt",
          "Protecting and caring for the hands"
        ] },
        { typ: "schritte", titel: "Prerequisites for effective hygiene", punkte: [
          "No jewelry, watches or rings on hands and forearms.",
          "Nail polish and long fingernails are prohibited.",
          "Always work with bare forearms (T-shirt or sleeves rolled up).",
          "Only well-cared-for, intact skin can be disinfected reliably: skin protection and regular skin care are mandatory.",
          "Disinfectant always within reach (wall dispenser).",
          "Use a step trash can so that waste is disposed of without touching anything."
        ] }
      ],
      fragen: [
        ["What is one aim of hand hygiene?", ["Removing or killing transient microorganisms", "Completely destroying the resident skin flora", "Sterilizing the skin", "Making gloves unnecessary"], "Plus protecting and caring for the hands.", "S. 17"],
        ["What applies to jewelry on hands and forearms?", ["It is not permitted, nor are watches and rings", "Plain wedding rings are permitted", "Watches are permitted if they are disinfected", "Jewelry is permitted under gloves"], "No jewelry, watches or rings.", "S. 18"],
        ["What applies to nail polish and long fingernails?", ["They are prohibited", "Clear nail polish is permitted", "Long nails are permitted under gloves", "Gel nails are permitted"], "Prerequisite no. 2.", "S. 18"],
        ["Why are skin protection and skin care mandatory?", ["Only intact skin can be disinfected reliably", "Because otherwise disinfectant doesn’t evaporate", "So that the gloves fit better", "Because they replace disinfection"], "Prerequisite no. 4.", "S. 18"],
        ["Why do you use a step trash can?", ["So that waste can be disposed of without touching anything", "Because it closes airtight", "Because it is approved for cannulas", "So that the waste doesn’t smell"], "Prerequisite no. 6.", "S. 18"],
        ["Case: You’re wearing your wedding ring. What do you do before piercing?", ["I take it off", "I disinfect it along with my hands", "I pull the glove over it", "I turn the stone inwards"], "No jewelry on hands and forearms.", "S. 18"]
      ]
    },
    {
      titel: "Hygienic hand disinfection",
      seite: "S. 19–20",
      inhalt: [
        { typ: "text", text: "The primary purpose of hygienic hand disinfection is to eliminate the transient skin flora. It prevents microorganisms from being transmitted from one client to the next." },
        { typ: "liste", titel: "When", punkte: [
          "before and after contact with the client",
          "before tasks in a sterile environment",
          "after contact with potentially infectious materials",
          "after contact with the client’s immediate surroundings"
        ] },
        { typ: "text", text: "The disinfectant is rubbed into all areas of the hand. Make particularly sure that wrists, thumbs, fingertips and the spaces between the fingers stay wet the whole time. The procedure lasts as long as the contact time recommended by the manufacturer. The pictures show the eight-step rubbing technique." },
        { typ: "galerie", titel: "Eight-step rubbing technique", bilder: [
          ["haende-1", "Step 1"],
          ["haende-2", "Step 2"],
          ["haende-3", "Step 3"],
          ["haende-4", "Step 4"],
          ["haende-5", "Step 5"],
          ["haende-6", "Step 6"],
          ["haende-7", "Step 7"],
          ["haende-8", "Step 8"]
        ], text: "Each step is repeated several times until the contact time has been reached." }
      ],
      fragen: [
        ["What is hygienic hand disinfection mainly meant to eliminate?", ["The transient skin flora", "The resident skin flora", "Bacterial spores", "Visible dirt"], "It prevents transmission between clients.", "S. 19"],
        ["When do you carry out hygienic hand disinfection?", ["Before and after contact with the client", "Only before contact with the client", "Only after taking off the gloves", "Once in the morning before starting work"], "Also before sterile tasks and after contact with infectious material.", "S. 19"],
        ["Which areas of the hand need particular attention?", ["Wrists, thumbs, fingertips and the spaces between the fingers", "Palms and backs of the hands; the rest follows by itself", "Only the fingertips and the nails", "Only the nail folds and the palms"], "They must stay wet the whole time.", "S. 19"],
        ["How long do you rub?", ["For the contact time recommended by the manufacturer", "Until the hands are dry, however long that takes", "Exactly 10 seconds", "Up to the elbow, then gloves on immediately"], "At least 30 seconds.", "S. 19"],
        ["Case: You’ve touched the trash can and want to prepare the cannula. What do you do?", ["Disinfect your hands again", "Changing gloves without disinfecting is enough", "Briefly rinse your hands with water", "Keep working, because the lid is disinfected"], "Disinfect after contact with the surroundings and before sterile tasks.", "S. 19"]
      ]
    },
    {
      titel: "Surgical hand disinfection",
      seite: "S. 21",
      inhalt: [
        { typ: "text", text: "The purpose of surgical hand disinfection is to destroy the transient skin flora and reduce the resident skin flora. It is carried out before surgical procedures. Although the surgeon wears sterile gloves, disinfection prevents germs from being transmitted via the glove cuff." },
        { typ: "text", text: "Prerequisite: fingernails cut short and round, no injuries to the nail bed. If needed, there are disinfected plastic brushes for the fingernails." },
        { typ: "schritte", punkte: [
          "Put disinfectant into the dry, clean hand; operate the dispenser with your elbow.",
          "Rub hands and forearms up to the elbow; all surfaces of the hands must be wet.",
          "Rub for the contact time recommended by the manufacturer and keep moist.",
          "Hold your hands above elbow level during and after rubbing. They must be dry before you put on the surgical gloves."
        ] }
      ],
      fragen: [
        ["What is surgical hand disinfection meant to achieve?", ["Destroy the transient flora and reduce the resident flora", "Completely destroy the entire skin flora", "Remove only the transient flora", "Sterilize the hands"], "Before surgical procedures.", "S. 21"],
        ["How do you operate the dispenser during surgical hand disinfection?", ["With your elbow", "With the disinfected hand", "With the back of your hand", "With a paper towel"], "Step 1.", "S. 21"],
        ["How far are hands and forearms rubbed?", ["Up to the elbow", "Only up to the wrist", "Up to the middle of the forearm", "Up to the shoulder"], "Step 2.", "S. 21"],
        ["How do you hold your hands during and after rubbing?", ["Above elbow level", "Below elbow level", "At the sides of the body", "Resting on the work surface"], "Step 4.", "S. 21"],
        ["What condition must your hands be in before putting on gloves?", ["Dry", "Still slightly damp from the disinfectant", "Freshly moisturized", "Moistened with water"], "Step 4.", "S. 21"]
      ]
    },
    {
      titel: "Wash or disinfect?",
      seite: "S. 22",
      inhalt: [
        { typ: "text", text: "As a rule, the washing phase before surgical hand disinfection can be omitted. If hands look clean, hand washing is no longer generally necessary, because it reduces the effect of alcohol-based disinfectants. Before starting work, however, hand washing is still mandatory, because alcohol is not sufficiently effective against bacterial spores." },
        { typ: "tabelle", kopf: [
          "Skin flora",
          "What it is",
          "Aim"
        ], zeilen: [["Transient skin flora", "Temporary colonization by organisms foreign to the skin, including pathogens", "Largely remove by washing, kill by disinfection"], ["Resident skin flora", "The body’s own flora, protects against pathogens", "Do not destroy, only reduce"]] },
        { typ: "achtung", text: "If you have washed your hands, dry them completely before disinfecting. Never apply disinfectant to damp skin, otherwise it is diluted and works less well." }
      ],
      fragen: [
        ["Why is hand washing before disinfection not routinely necessary?", ["Washing reduces the effect of alcohol-based disinfectants", "Water contains more germs than the hands", "Washing doesn’t dry out the skin", "Disinfectant also removes dirt completely"], "If hands look clean.", "S. 22"],
        ["When is hand washing still mandatory?", ["Before starting work, because alcohol hardly works against spores", "Before every client, instead of disinfection", "After every hygienic hand disinfection", "Only after finishing work, before going home"], "Alcohol is not sufficiently effective against spores.", "S. 22"],
        ["What is the transient skin flora?", ["Temporary colonization by organisms foreign to the skin, incl. pathogens", "The body’s own protective flora", "The germs in deeper layers of the skin", "The germs that only surgical disinfection reaches"], "It can be removed and killed.", "S. 22"],
        ["What is the resident skin flora?", ["The body’s own flora, which protects against pathogens", "Temporary colonization by pathogens", "The flora that disappears completely with washing", "A fungal infection of the skin"], "It is only reduced.", "S. 22"],
        ["What applies to disinfectant and damp skin?", ["Never apply it to damp skin", "Damp skin increases the effect", "Only permitted for surgical disinfection", "Damp skin doesn’t matter if you rub longer"], "Dry first.", "S. 22"]
      ]
    },
    {
      titel: "Hand washing",
      seite: "S. 23–24",
      inhalt: [
        { typ: "text", text: "Hand washing means washing the hands with water and liquid soap. Before and after work it is sufficient as a hygiene measure; in most situations, however, hygienic hand disinfection with an alcohol-based product is preferable." },
        { typ: "liste", titel: "When to wash", punkte: [
          "before starting and after finishing work",
          "when the hands are visibly dirty",
          "when the hands have been exposed to spore-forming organisms",
          "after using the toilet",
          "if hands are sweaty or sticky"
        ] },
        { typ: "schritte", titel: "In five steps", punkte: [
          "Wet your hands with lukewarm water.",
          "Take liquid soap from a dispenser or pump and lather it with water.",
          "If necessary, clean under the fingernails with a soft brush.",
          "Rinse your hands carefully until no liquid soap is left on them.",
          "Dry thoroughly with a disposable towel."
        ] },
        { typ: "liste", titel: "Avoid", punkte: [
          "water that is too hot: removes the skin’s natural oily film",
          "intensive brushing: damages the upper layers of the skin",
          "alkaline soap (bar soap): disrupts the skin’s acid mantle",
          "washing for too long",
          "insufficient rinsing",
          "disposable towels that are too rough",
          "insufficient drying"
        ] }
      ],
      fragen: [
        ["What is meant by hand washing?", ["Washing the hands with water and liquid soap", "Rubbing in an alcohol-based product", "Rinsing with hot water", "Brushing the nails"], "It is sufficient before and after work; otherwise hand disinfection is usually preferable.", "S. 23"],
        ["When do you wash your hands?", ["After using the toilet and when visibly dirty", "Before every client instead of disinfecting", "Only after contact with blood", "Only before starting work"], "Also before and after work.", "S. 23"],
        ["What water do you wet your hands with?", ["Lukewarm", "As hot as possible", "Cold", "Boiled water"], "Step 1.", "S. 24"],
        ["Why shouldn’t the water be too hot?", ["It removes the skin’s natural oily film", "It dissolves the liquid soap", "It opens the pores to germs", "It makes disinfectant ineffective"], "See “Avoid”.", "S. 24"],
        ["Why don’t you use alkaline bar soap?", ["It disrupts the skin’s acid mantle", "It doesn’t work against bacteria", "It isn’t available in dispensers", "It clogs the basins"], "Liquid soap is better.", "S. 24"],
        ["What do you dry your hands with?", ["A single-use towel", "A cloth towel, changed daily", "A warm-air hand dryer", "Your work clothes"], "Step 5.", "S. 24"]
      ]
    },
    {
      titel: "The hand-wash station",
      seite: "S. 25",
      inhalt: [
        { typ: "text", text: "Even operating a disinfectant dispenser correctly has to be learned. Contact with dispensers, bottles and wash stations carries an increased risk of transmitting pathogens. Touching should therefore be avoided: the wash station equipment must be operable without hand contact." },
        { typ: "liste", punkte: [
          "Easily accessible washing facility with dispensers",
          "Basin with cold and hot water (for example a single-lever mixer faucet)",
          "One dispenser each for hand disinfection and liquid soap; bars of soap are not permitted",
          "Additional dispensers or tubes for skin protection and skin care",
          "Faucets and dispensers operable by foot, elbow or sensor",
          "Dispensers easy to clean; empty, disinfect and clean dispensers for liquid soap and care products before every refill. Disposable bottles are better.",
          "Towel dispenser with disposable towels",
          "Step trash can"
        ] }
      ],
      fragen: [
        ["Are bars of soap permitted at the wash station?", ["No", "Yes, if they are changed daily", "Yes, for clients", "Yes, with a soap dish"], "One dispenser each for disinfectant and liquid soap.", "S. 25"],
        ["How are the faucet and dispensers operated?", ["By foot, elbow or sensor", "By hand, then disinfect", "With a paper towel", "With the back of the hand"], "Without hand contact.", "S. 25"],
        ["What applies to liquid soap dispensers before refilling?", ["Empty, disinfect and clean thoroughly", "Simply top up when half empty", "Clean only once a year", "Dilute with water and top up"], "Disposable bottles are better.", "S. 25"],
        ["Why should the wash station be operable without hand contact?", ["Because pathogens are easily transmitted at dispensers and wash stations", "Because the local public health office only requires it for doctors", "So that less water is used", "Because otherwise gloves tear"], "Touching should be avoided.", "S. 25"]
      ]
    },
    {
      titel: "The workstation",
      seite: "S. 26",
      inhalt: [
        { typ: "liste", punkte: [
          "The workstation is clearly separated from the rest of the studio, ideally a separate room.",
          "The work area contains only the furniture and objects that are absolutely necessary for piercing.",
          "During piercing, only the piercer and the client are there: no pets or onlookers.",
          "The couch and furniture that may come into contact with blood or secretions have a smooth, washable surface (possibly disposable couch covers).",
          "Nearby, a basin with running water, wall dispensers and disposable towels, operable without hand contact and without water splashing onto the work area."
        ] },
        { typ: "grafik", id: "studio3d" },
        { typ: "achtung", text: "An up-to-date first aid kit must hang in the studio where it is clearly visible and quickly accessible. Emergency numbers (emergency doctor, family doctor, fire brigade) should be posted." },
        { typ: "merke", text: "All reusable instruments, devices, tools and work surfaces that were or may have been contaminated with blood or other body fluids during treatment are carefully disinfected afterwards." }
      ],
      fragen: [
        ["Who may be in the work area during piercing?", ["Only the piercer and the client", "A companion, if they keep their distance", "Trainees without gloves", "A companion, if the client is anxious"], "No onlookers.", "S. 26"],
        ["What must be kept in the studio where it is clearly visible and quickly accessible?", ["An up-to-date first aid kit", "The framework hygiene plan", "The price list", "The trade license"], "Plus the emergency numbers.", "S. 26"],
        ["What surface do the couch and furniture need?", ["Smooth and washable", "Faux leather with decorative stitching", "Fabric with a protective cover", "Varnished wood with joints"], "Possibly disposable couch covers.", "S. 26"],
        ["Why are treatment and reprocessing kept spatially separate?", ["So that used instruments and sterile goods don’t cross paths", "So that clients don’t see the reprocessing", "So that you don’t have to walk as far", "Because the autoclave gives off heat"], "The dirty and clean sides stay separate.", "Ergänzung"],
        ["Case: The client’s friend wants to watch the piercing. What do you say?", ["She waits outside; only the client and the piercer are allowed in the work area", "She may watch if she wears a face mask", "She may hold the client’s hand", "She may film if the client agrees"], "No onlookers in the work area.", "S. 26"]
      ]
    },
    {
      titel: "Sharps disposal and face masks",
      seite: "S. 27",
      inhalt: [
        { typ: "text", text: "After piercing, the used needle must be disposed of directly and immediately in a sharps container. The full container is closed and can then be disposed of with regular trash, but only when completely closed." },
        { typ: "foto", id: "frei-abwurf", text: "Puncture-resistant sharps container for cannulas with a warning label." },
        { typ: "text", text: "The surgical face mask is borrowed from medicine. It prevents germs from being transmitted through droplets of secretion when breathing, or from reaching surfaces that must be kept clean. It significantly reduces the spread of germs but is not a perfect solution: it does not filter 100 percent of the breath, air flows past at the sides, and free-floating germs are not fully captured because of the size of the filter pores." }
      ],
      fragen: [
        ["When does a used needle go into the sharps container?", ["Directly and immediately after piercing", "After the jewelry has been secured", "At the end of the treatment together with the waste", "At the end of the working day"], "Every second a used needle lies around uncovered is a risk of needlestick injury.", "S. 27"],
        ["How is a full sharps container disposed of?", ["Completely closed, in regular trash", "Open, in the yellow recycling bag", "In the yellow recycling bag, closed", "Emptied; the container is reused"], "Only when completely closed.", "S. 27"],
        ["Does a face mask filter 100 percent of the breath?", ["No, air flows past at the sides", "Yes, if it fits properly", "Yes, with surgical masks", "Only for the first 2 hours"], "But it significantly reduces germs.", "S. 27"],
        ["What is the surgical face mask for?", ["It prevents transmission of germs through droplets of secretion", "It replaces hand disinfection", "It fully protects against airborne viruses", "It protects against disinfectant fumes"], "A tool borrowed from medicine.", "S. 27"]
      ]
    },
    {
      titel: "Protection against blood contact: vaccination and needlestick injuries",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "When piercing, you come into contact with blood. Hepatitis B, hepatitis C and HIV can be transmitted through blood, most often through a needlestick injury with a used cannula. That’s why you protect yourself twice over: by working safely and by getting vaccinated." },
        { typ: "liste", titel: "Prevention", punkte: [
          "Get vaccinated against hepatitis B and have a doctor check that the vaccination has worked (antibody titer). The hygiene guideline for tattooing and piercing recommends the vaccination for everyone who pierces.",
          "There is no vaccination against hepatitis C and HIV. Here, only gloves, safe working and immediate sharps disposal protect you.",
          "Never put used cannulas back into the protective cap; put them straight into the sharps container within reach.",
          "Never reach across the workstation with an uncovered cannula in your hand or pass it to anyone."
        ] },
        { typ: "schritte", titel: "If you have pricked yourself on a used cannula", punkte: [
          "Stop work immediately, take off the glove.",
          "Encourage bleeding: press on the tissue around the wound for at least one minute; do not squeeze directly at the puncture site.",
          "Disinfect the wound with an alcohol-based skin antiseptic.",
          "See a doctor immediately; after an accident at work, a doctor authorized by the accident insurance (Durchgangsarzt, D-Arzt). Preventive treatment against HIV works best if it starts within a few hours.",
          "Document the incident: when, with what, with which client. The doctor will find out whether the client is willing to have a blood test."
        ] },
        { typ: "ergaenzung", text: "Based on: the S1 guideline on hygiene requirements for tattooing and piercing and the recommendations of the accident insurance institutions. Before you open your studio, find out which statutory accident insurance (Berufsgenossenschaft) you are insured with." }
      ],
      fragen: [
        ["Against which blood-borne disease is there a vaccination?", ["Hepatitis B", "Hepatitis C", "HIV", "Against all three"], "Have a doctor check that the vaccination has worked.", "Ergänzung"],
        ["What do you do with a used cannula?", ["Straight into the sharps container, never back into the cap", "Back into the protective cap, then into the container", "Secure the jewelry first, then dispose of it", "Put it in the instrument tray"], "Putting it back into the protective cap is a common cause of needlestick injuries.", "S. 27"],
        ["What do you do after a needlestick injury, once you have stopped working?", ["Encourage bleeding by pressing on the tissue around the wound", "Immediately tie off the wound tightly", "Squeeze hard directly at the puncture site", "Suck out the wound"], "Then disinfect.", "Ergänzung"],
        ["What do you disinfect a puncture wound with?", ["An alcohol-based skin antiseptic", "Surface disinfectant", "Saline solution", "Hydrogen peroxide"], "Then see a doctor immediately.", "Ergänzung"],
        ["Who do you go to after a needlestick injury at work?", ["A doctor immediately; after an accident at work, an accident insurance doctor (D-Arzt)", "Your family doctor on the next working day", "The local public health office, which records the report", "A doctor only if symptoms appear later"], "HIV prevention works best within a few hours.", "Ergänzung"],
        ["Why do you have the success of the hepatitis B vaccination checked?", ["Because not every vaccination produces enough antibodies", "Because the vaccination expires after one year", "Because the trade office requires proof", "Because it is also supposed to protect against hepatitis C"], "Checked via the antibody titer.", "Ergänzung"]
      ]
    },
    {
      titel: "Disinfection, sterilization and antisepsis",
      seite: "S. 28–29",
      inhalt: [
        { typ: "text", text: "Disinfection means reducing germs so much that an item can no longer cause infection. Sterilization goes further: it also kills bacterial spores." },
        { typ: "grafik", id: "keimreduktion" },
        { typ: "text", text: "When you reduce germs on living tissue, i.e. on skin, mucous membranes and wounds, this is called antisepsis. For surfaces and instruments, the term disinfection is used." },
        { typ: "merke", text: "Complete freedom from germs can never be achieved on body surfaces, because skin and mucous membranes cannot be sterilized." }
      ],
      fragen: [
        ["Which statement about disinfection and sterilization is correct?", ["Sterilization goes further and also kills bacterial spores", "Both are the same", "Disinfection kills more germs than sterilization", "Sterilization is only meant for surfaces"], "Disinfection reduces germs so much that nothing can cause infection any more, but it does not reliably reach spores.", "S. 28"],
        ["What is germ reduction on skin, mucous membranes and wounds called?", ["Antisepsis", "Sterilization", "Reprocessing", "Validation"], "For surfaces and instruments, the term disinfection is used.", "S. 29"],
        ["Can skin and mucous membranes be sterilized?", ["No, complete freedom from germs is never achievable there", "Yes, with an alcohol-based skin antiseptic", "Yes, after surgical hand disinfection", "Yes, with a wound spray"], "Skin and mucous membranes can only be disinfected.", "S. 29"]
      ]
    },
    {
      titel: "Disinfectants and the VAH list",
      seite: "S. 30–34",
      inhalt: [
        { typ: "tabelle", kopf: [
          "Area",
          "What matters"
        ], zeilen: [["Skin disinfection", "Usually alcohol-based. The contact time depends on the product and on the skin; follow the manufacturer’s instructions."], ["Surface disinfection", "A fixed part of the disinfection plan; routinely and after contact with blood, vomit, etc."], ["Instrument disinfection", "The product must reach the tiniest recesses and bores, be readily water-soluble and dry quickly."]] },
        { typ: "merke", text: "Different disinfectants must be used for instruments, surfaces and for skin and hands. The products must have proven efficacy." },
        { typ: "text", text: "The VAH list is the compilation of all products that hold a valid certificate from the Verbund für Angewandte Hygiene (VAH) e. V., the German Association for Applied Hygiene (www.vah-online.de). A certificate is issued if the quality requirements of the Disinfectants Commission are met." }
      ],
      fragen: [
        ["What is important in instrument disinfection?", ["The product must reach the tiniest recesses and bores", "The product must dry onto the instruments", "The product must foam heavily", "The product must be alcohol-based"], "Readily water-soluble, quick-drying.", "S. 33"],
        ["Can you use the same product for skin, surfaces and instruments?", ["No, different products must be used", "Yes, if it is VAH-listed", "Yes, if it is virucidal", "Only for skin and surfaces"], "There are separate products for instruments, surfaces and skin.", "S. 34"],
        ["What is the VAH list?", ["The list of products with a valid certificate from the Association for Applied Hygiene", "The list of disinfection products ordered by the RKI", "The BfArM list of medical devices", "The trade office’s list"], "www.vah-online.de", "S. 34"],
        ["When is an unscheduled surface disinfection carried out?", ["After contact with blood or other organic material", "Only during the thorough cleaning in the evening", "Only when ordered by the local public health office", "Only after intimate piercings"], "See surface disinfection.", "S. 33"]
      ]
    },
    {
      titel: "Handling instruments correctly",
      seite: "S. 35",
      inhalt: [
        { typ: "liste", titel: "Remember", punkte: [
          "Disinfectants for surfaces and instruments should also be effective against viruses (virucidal).",
          "When using them, pay particular attention to contact time, material compatibility and concentration.",
          "Disinfectants stay in their original packaging and are never decanted or topped up.",
          "Dispensers need a viewing window through which the label can be seen."
        ] },
        { typ: "achtung", text: "Cannulas and needles are always sterile single-use material and go into the sharps container right after piercing; they are never reprocessed. Reusable instruments that touch skin, the piercing channel, the sheath or the initial jewelry (clamps, needle holders, scissors, ball grabber, holding pliers) are reprocessed after every treatment, sterilized in the autoclave and stored in sterile packaging, unless you use sterile single-use material. Only the autoclave also kills bacterial spores." },
        { typ: "text", text: "Ideally, the devices to be sterilized are packed and stored individually in sterilization pouches. If they are stored unwrapped in containers, the container must also be sterilized. Before sterilization, the instruments are cleaned in an ultrasonic bath and disinfected; do not mix different metals in the process. Only items without contact with the sterile field, such as a flashlight or caliper, are merely cleaned and disinfected." }
      ],
      fragen: [
        ["What does “virucidal” mean?", ["Effective against viruses", "Effective against fungi", "Effective against bacterial spores", "Effective against bacteria"], "Products for surfaces and instruments should be virucidal.", "S. 35"],
        ["Can disinfectant be decanted into other containers?", ["No, it stays in the original packaging", "Yes, into labeled spray bottles", "Yes, if it is not diluted", "Yes, into dispensers without a viewing window"], "Dispensers with a viewing window for the label.", "S. 35"],
        ["What must be sterilized in the autoclave if no sterile single-use material is used?", ["Reusable instruments such as clamps, scissors and ball grabbers", "Used cannulas too, so that they can be reused", "Only the instrument tray and the storage surfaces", "Only instruments with visible blood on them"], "Reprocess after every treatment and store in sterile packaging. Cannulas are single-use material and are never reprocessed.", "Ergänzung"],
        ["What does only sterilization kill, but not disinfection?", ["Bacterial spores", "Enveloped viruses", "Fungi", "Transient skin germs"], "Only the autoclave also kills bacterial spores.", "S. 35"],
        ["How are items without contact with the sterile field reprocessed?", ["Cleaned and disinfected, e.g. a flashlight or caliper", "Not at all, because they never touch the client", "They are thrown away after every client", "Just briefly rinsed under running water"], "Scissors, ball grabber and holding pliers are not among them: they touch the sheath, ball or initial jewelry and must be sterile. Do not mix different metals.", "Ergänzung"]
      ]
    },
    {
      titel: "The framework hygiene plan",
      seite: "S. 36–39",
      inhalt: [
        { typ: "text", text: "Your studio needs a hygiene plan (framework hygiene plan) with a cleaning and disinfection plan. It must set out every work step and all hygiene measures. The local public health office (Gesundheitsamt) can monitor piercing studios, because pathogens can be transmitted via blood during the work. The hygiene plan is required by state regulations and the public health offices." },
        { typ: "liste", titel: "A sample plan covers", punkte: [
          "Rooms: hand-wash station, work area (damp-clean every working day, disinfect immediately if there is blood), toilets",
          "Disinfection: hands, skin disinfection on the client (with an alcohol swab, observe contact time, shave, disinfect again), instruments, surfaces (cover with film, change after every client)",
          "Work clothes: dispose of protective gloves after every client; change soiled clothing and wash it at 90 °C for at least 30 minutes",
          "Waste disposal: needles in a closable sharps container, other waste in liquid-tight, tear-resistant plastic sacks",
          "Illness: anyone suffering from a contagious disease calls in sick."
        ] },
        { typ: "achtung", text: "Templates for the cleaning and disinfection plan and the framework hygiene plan are only examples and must not be adopted blindly. For a correct plan, contact your local public health office." },
        { typ: "ergaenzung", text: "In Niedersachsen, piercing is subject to its own hygiene ordinance, under which the public health offices monitor the studios. More on this in module 11." }
      ],
      fragen: [
        ["What must be attached to the framework hygiene plan?", ["A cleaning and disinfection plan", "The business registration", "The consent forms", "A fire safety plan"], "Every work step must be set out.", "S. 36"],
        ["Who do you ask about the framework hygiene plan for piercing studios?", ["The responsible local public health office", "The trade office", "The statutory accident insurance", "The chamber of crafts"], "In addition to the knowledge learned in the course.", "S. 36"],
        ["How are work surfaces protected before piercing?", ["With moisture-proof film, changed after every client", "With a cloth, changed daily", "With paper, changed once a day", "By disinfecting once in the morning"], "Sample plan.", "S. 38"],
        ["How are soiled work clothes washed?", ["At 90 °C for at least 30 minutes", "At 60 °C for at least 30 minutes", "Briefly at 40 °C with a laundry sanitizer", "At 30 °C with disinfectant"], "Sample plan, work clothes.", "S. 39"],
        ["Can you adopt a sample plan unchanged?", ["No, it must be agreed with the public health office", "Yes, it is generally valid", "Yes, in Niedersachsen", "Yes, if you sign it"], "Only as an example.", "S. 39"]
      ]
    },
    {
      titel: "The autoclave",
      seite: "S. 40–41",
      inhalt: [
        { typ: "video", id: "autoklav", text: "Benchtop autoclave in the studio, next to it packaged sterile goods with indicator strips.", schleife: true },
        { typ: "text", text: "An autoclave is a pressure vessel that can be sealed gas-tight and airtight. In medicine, it is a device in which instruments and jewelry are sterilized by means of steam and overpressure. The basic principle is similar to a pressure cooker." },
        { typ: "foto", id: "autoklav", text: "Autoclave in the studio." },
        { typ: "text", text: "A steam autoclave has at least one thermometer and one manometer (pressure gauge); modern devices have digital displays." },
        { typ: "tabelle", kopf: [
          "Process",
          "How the air is removed"
        ], zeilen: [["Vacuum process (fractionated pre-vacuum)", "Repeated pumping out alternating with steam injection"], ["Flow or gravity process", "Saturated steam displaces the air (pressure cooker principle)"]] },
        { typ: "merke", text: "If you don’t work with single-use instruments, you need an autoclave with pre-vacuum and an automatic recorder: type S or, better, type B. For wrapped and hollow instruments, type B is the standard. What is binding is set by your federal state’s hygiene ordinance and the public health office. Proof of competence (Sachkundenachweis) is increasingly required to operate one." }
      ],
      fragen: [
        ["What can the basic principle of the autoclave be compared to?", ["A pressure cooker", "An oven", "A dishwasher", "An ultrasonic bath"], "Sterilization with steam and overpressure.", "S. 40"],
        ["What gauges does a steam autoclave have as a minimum?", ["Thermometer and manometer", "Only a timer", "Thermometer and hygrometer", "Manometer and scales"], "Modern devices have digital displays.", "S. 40"],
        ["How is the air removed in the vacuum process?", ["By repeated pumping out alternating with steam", "Saturated steam pushes the air downwards", "By heating without steam", "By opening a valve at the end"], "Fractionated pre-vacuum.", "S. 41"],
        ["Which autoclave do you need if you don’t use single-use instruments?", ["Type S or, better, type B with pre-vacuum and recorder", "Type N with gravity process, without pre-vacuum", "Any steam autoclave, even without a recorder", "Hot-air sterilizers with a timer"], "For wrapped and hollow instruments, type B is the standard.", "S. 41"],
        ["What is increasingly required to operate a steam autoclave?", ["Proof of competence", "A master craftsman’s exam", "A TÜV inspection sticker on the device", "Approval from the statutory accident insurance"], "Anyone who reprocesses medical devices must be able to prove the necessary competence. Many public health offices ask about it.", "S. 41"]
      ]
    },
    {
      titel: "Reprocessing and packaging instruments",
      seite: "S. 42–43",
      inhalt: [
        { typ: "text", text: "The piercer’s sterile instruments must always be handled carefully. A large part of a piercing’s success depends on the precision of the material and its sterility." },
        { typ: "schritte", punkte: [
          "Self-protection: at least safety goggles, gloves and face mask, including during cleaning right through to sterilization.",
          "Clean the instruments in the ultrasonic bath with a correctly dosed instrument cleaner (for example ELMACLEAN), time and temperature as specified by the manufacturer. This removes oil, grease, shavings, blood and secretions. Important: not too hot. Above about 45 °C, blood and protein residues bake onto the instruments.",
          "Dry thoroughly so that no stains or rust form.",
          "Pack in suitable units in steam-permeable tubular film or sterilization pouches. An indicator strip on the side shows the status of the packaging.",
          "Sterilize in the autoclave without delay."
        ] },
        { typ: "foto", id: "sterilgut", text: "Instruments in a sterilization pouch with indicator strip." },
        { typ: "foto", id: "frei-ultraschall", text: "Heated ultrasonic bath for pre-cleaning instruments." },
        { typ: "grafik", id: "kreislauf" }
      ],
      fragen: [
        ["What self-protection do you wear during reprocessing?", ["At least safety goggles, gloves and face mask", "Only gloves, because nothing gets spilled", "Gloves and an apron", "Only a face mask against fumes"], "During cleaning too.", "S. 42"],
        ["What do you watch out for regarding temperature in the ultrasonic bath?", ["Not above about 45 °C, otherwise blood residues bake on", "80 °C if possible, so that everything is germ-free", "Heat to 134 °C as in the autoclave", "Temperature doesn’t matter"], "Heat before cleaning fixes protein. Time and temperature as specified for the cleaning agent.", "Ergänzung"],
        ["Why are the instruments dried after pre-cleaning?", ["To prevent stains and rust", "Because wet instruments cannot be sterilized", "So that the disinfectant takes effect", "So that the indicator strip changes color"], "Then they are packed.", "S. 43"],
        ["What does the indicator strip on the sterilization pouch show?", ["The status of the packaging", "The expiry date", "The batch number", "The device type"], "For example with MELAG film.", "S. 43"],
        ["Are used cannulas reprocessed?", ["No, they go straight into the sharps container", "Yes, in the ultrasonic bath and autoclave", "Yes, if they were only used briefly", "Only the plastic sheath is reprocessed"], "Only reusable instruments such as clamps are reprocessed.", "S. 27"]
      ]
    },
    {
      titel: "The four phases of sterilization",
      seite: "S. 44–45",
      inhalt: [
        { typ: "text", text: "The autoclave sterilizes with moist heat, i.e. with saturated steam under pressure. A cycle has four phases:" },
        { typ: "schritte", punkte: [
          "Heat-up time (fractionated vacuum): the autoclave reaches the set temperature. In type B, temperature, pressure and steam content only rise after the internal air has been pumped out.",
          "Equilibration time: the items also reach the necessary temperature at every point.",
          "Sterilization phase: the duration depends on temperature, device type and microorganisms. All internal air must have been replaced by saturated steam; at 134 °C the overpressure is about 2 bar (3 bar absolute), at 121 °C about 1 bar.",
          "Drying phase: after the pressure has dropped to 0 bar and the steam has been released in a controlled way, the load is dried, in type B with pulsed vacuum drying."
        ] },
        { typ: "grafik", id: "autoklav" },
        { typ: "achtung", text: "Only completely dry sterile goods are considered sterile after removal." }
      ],
      fragen: [
        ["How does an autoclave sterilize?", ["By moist heat", "By dry heat", "By UV light", "By ultrasound"], "Saturated steam.", "S. 44"],
        ["How many stages does sterilization in the autoclave have?", ["Four", "Three", "Five", "Six"], "Heat-up time, equilibration time, sterilization phase, drying phase.", "S. 44"],
        ["What happens during the equilibration time?", ["The items also reach the necessary temperature everywhere", "The air is pumped out of the chamber several times", "The steam is released in a controlled way", "The sterile goods dry under vacuum"], "Then the sterilization phase begins.", "S. 45"],
        ["Roughly what overpressure is there in the 134 °C program?", ["About 2 bar", "About 0.5 bar", "About 1 bar", "About 5 bar"], "The internal air must be completely replaced.", "S. 45"],
        ["When are sterile goods considered sterile after removal?", ["Only if they are completely dry", "As soon as the indicator has changed color", "Immediately after the end of the sterilization phase", "If they are still warm"], "Drying phase.", "S. 45"]
      ]
    },
    {
      titel: "Storage and function checks",
      seite: "S. 46–47",
      inhalt: [
        { typ: "text", text: "The sterilization packaging is marked with the date of sterilization and the batch number. It is advisable to store sterile goods in closed drawers." },
        { typ: "tabelle", kopf: [
          "Storage",
          "Open shelf",
          "Closed drawer"
        ], zeilen: [["Single-wrapped", "max. 48 hours", "max. 6 months"], ["Double-wrapped", "max. 48 hours", "max. 5 years, only with additional dust-protective storage packaging"]] },
        { typ: "text", text: "If in doubt: protected in a cupboard or drawer for at most 6 months, on an open shelf only for immediate use." },
        { typ: "liste", titel: "Function checks (required by medical devices law, in particular the Medical Devices Operator Ordinance (MPBetreibV), and by the statutory accident insurance (Berufsgenossenschaft))", punkte: [
          "Electrical and mechanical device safety annually by an inspection engineer (TÜV)",
          "Physical indicators: thermometers, pressure gauges and timers in the chamber",
          "Ongoing checks with chemical indicators on packaging or adhesive strips (Sponti strips) that change color, usually to brown",
          "Every six months or after 400 batches: run biological indicators (spore tests) through the autoclave and have them evaluated in a certified laboratory",
          "For devices with pre-vacuum, the Bowie-Dick test daily (depending on the device, as a helix test: a test device for the autoclave that has nothing to do with the helix piercing)"
        ] },
        { typ: "merke", text: "These tests can be requested from the responsible public health office and must be presented to the local authorities on request." }
      ],
      fragen: [
        ["What is the sterilization packaging labeled with?", ["Date of sterilization and batch number", "The client’s name", "The autoclave’s expiry date", "The piercer’s name"], "Storage in closed drawers.", "S. 46"],
        ["How long can sterile goods be stored on an open shelf?", ["Max. 48 hours", "Max. 6 months", "Max. 1 week", "Max. 5 years"], "Whether single- or double-wrapped.", "S. 46"],
        ["How long can single-wrapped sterile goods be stored in a closed drawer?", ["6 months", "48 hours", "5 years", "4 weeks"], "Double-wrapped and additionally dust-protected up to 5 years.", "S. 46"],
        ["How often is device safety checked?", ["Annually by an inspection engineer (TÜV)", "Every 5 years", "Every six months by the operator", "Daily with the Bowie-Dick test"], "Function check.", "S. 47"],
        ["How often are spore samples evaluated?", ["Every six months or after 400 batches", "Monthly", "Annually", "After every 50th batch"], "In a certified laboratory.", "S. 47"],
        ["How often is the Bowie-Dick test carried out on devices with pre-vacuum?", ["Daily", "Weekly", "Every six months", "After 400 batches"], "It checks the vacuum function.", "S. 47"]
      ]
    }
  ],
  uebung: [
    "Carry out hygienic hand disinfection following the eight-step rubbing technique and time yourself.",
    "Check your future workstation using the checklist from the lesson “The workstation”.",
    "Draft the first page of a cleaning and disinfection plan for your studio.",
    "Write down the four phases of sterilization from memory."
  ]
});
