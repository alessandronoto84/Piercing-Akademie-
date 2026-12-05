/* Module 03 – Anatomy, skin and wound healing (new, no chapter of its own in the course book).
   Basics as a draft (to be checked professionally); risk zones from course book pp. 73, 89–92, 104; healing times p. 49; epithelialization p. 50. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 3,
  titel: "Anatomy, skin and wound healing",
  quelle: "Academy note, with parts from the course book (pp. 48–50, 73, 89–92 and 104)",
  entwurf: true,
  ziel: "You understand which tissues a piercing channel passes through, why cartilage heals more slowly than an earlobe and where blood vessels and nerves pose a risk.",
  lektionen: [
    {
      titel: "The structure of the skin",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "The skin is the largest organ of the human body. It consists of three layers, and a piercing channel passes through all three." },
        { typ: "tabelle", kopf: ["Layer", "Structure", "Relevance for piercing"], zeilen: [
          ["Epidermis (outer skin)", "Outermost, keratinized layer without its own blood vessels", "Protective barrier against germs. It is disinfected before piercing and grows back from the wound edge during healing."],
          ["Dermis (true skin)", "Connective tissue with blood vessels, nerves, hair roots and glands", "This is where the piercing bleeds and hurts. This is where the vessels are that you check for with the flashlight."],
          ["Subcutis (subcutaneous tissue)", "Mainly fatty tissue", "Provides cushioning. In places such as the navel, it determines how long the piercing channel will be."]
        ] },
        { typ: "grafik", id: "haut" },
        { typ: "grafik", id: "haut3d" },
        { typ: "foto", id: "frei-haut-3d", text: "Three-dimensional illustration of the skin layers: epidermis, dermis and hypodermis with hairs, glands and vessels (labeled in English)." },
        { typ: "merke", text: "The more layers and tissues the piercing channel crosses, the longer it takes to heal." }
      ],
      fragen: [
        ["How many layers does the skin consist of?", ["Three: epidermis, dermis, subcutis", "Two: epidermis and dermis", "Four: horny layer, epidermis, dermis, subcutis", "Five, corresponding to the layers of the epidermis"], "Epidermis, dermis, subcutis.", "Entwurf"],
        ["What is the outermost layer of the skin called?", ["Epidermis", "Dermis", "Subcutis", "Perichondrium (cartilage covering)"], "It is keratinized.", "Entwurf"],
        ["Which skin layer contains blood vessels and nerves?", ["Dermis", "Epidermis", "Only the subcutis", "The horny layer"], "The epidermis has no blood vessels of its own.", "Entwurf"],
        ["What does the subcutis mainly consist of?", ["Fatty tissue", "Cartilage", "Keratinocytes", "Muscle fibers"], "It provides cushioning.", "Entwurf"],
        ["Which layers does a piercing channel pass through?", ["All three layers", "Only the epidermis and dermis", "Only the epidermis", "The dermis and subcutis; the epidermis is pushed aside"], "It passes through the epidermis, dermis and subcutis (or cartilage).", "Entwurf"]
      ]
    },
    {
      titel: "Cartilage, soft tissue and mucous membrane",
      seite: "S. 48–49",
      inhalt: [
        { typ: "text", text: "Not every tissue heals equally fast. This explains the big differences in the healing times you give your clients." },
        { typ: "tabelle", kopf: ["Tissue", "Examples", "Healing time"], zeilen: [
          ["Cartilage", "Auricle, tragus, helix, conch, nostril", "at least 3 months"],
          ["Soft tissue", "Earlobe, eyebrow, navel", "Lobe approx. 2 months, eyebrow approx. 1 month, navel approx. 4 to 6 months"],
          ["Mucous membrane", "Tongue, lip frenulum, intimate area", "Tongue and lip frenulum approx. 1 month, intimate area 2 to 3 months"]
        ] },
        { typ: "grafik", id: "ohr" },
        { typ: "text", text: "Cartilage has no blood vessels of its own. That is why it heals slowly and is sensitive to irritation." },
        { typ: "achtung", text: "Never recommend Octenisept for cartilage piercings; it can damage cartilage cells. Prontolind is allowed on cartilage." }
      ],
      fragen: [
        ["Why do cartilage piercings heal more slowly than a lobe (earlobe)?", ["Cartilage has no blood vessels of its own", "Cartilage has a particularly large number of nerves", "Cartilage is thinner than the earlobe", "Cartilage is crushed more during piercing"], "Without its own blood vessels, it heals slowly.", "Entwurf"],
        ["What healing time applies to cartilage piercings?", ["At least 3 months", "About 4 to 6 weeks", "About 2 months", "1 to 2 months"], "For comparison: lobe approx. 2 months.", "S. 49"],
        ["Which piercings heal fastest (approx. 1 month)?", ["Tongue, lip frenulum and eyebrow", "Lobe, helix and tragus", "Navel and nipple", "Conch, rook and daith"], "Cartilage needs at least 3 months, navel and nipple even longer.", "S. 49"],
        ["Which type of tissue does the helix belong to?", ["Cartilage", "Soft tissue", "Mucous membrane", "Fatty tissue"], "The helix sits on the rim of the ear, which is cartilage.", "S. 78"],
        ["What type of tissue does a tongue piercing go through?", ["Mucous membrane", "Cartilage", "Soft tissue without mucous membrane", "Connective tissue of the skin"], "Mucous membrane heals quickly.", "S. 49"],
        ["Why don’t you recommend Octenisept for cartilage piercings?", ["It can damage cartilage cells", "It discolors the cartilage", "It does not work against germs on cartilage", "It triggers nickel allergies on cartilage"], "Prontolind is allowed on cartilage.", "S. 48"],
        ["Which part of the outer ear contains no cartilage?", ["The earlobe", "The tragus", "The anti-tragus", "The conch"], "The earlobe is soft tissue and heals faster.", "S. 49"]
      ]
    },
    {
      titel: "Risk zones on the face",
      seite: "S. 89–92",
      inhalt: [
        { typ: "text", text: "In some places on the face, important vessels and nerves lie just beneath the skin." },
        { typ: "tabelle", kopf: ["Piercing", "Risk", "Rule"], zeilen: [
          ["Eyebrow", "Above the inner and middle thirds, nerves and vessels emerge (numbness, bleeding)", "Only pierce in the outer third of the eyebrow"],
          ["Cheek", "Important arteries and nerves, risk of disfigurement; dimples may remain", "Only by professional piercers; refuse as a beginner"],
          ["Bridge (horizontally on the bridge of the nose between the eyes)", "Too deep: pressure on nerve pathways; too shallow: growing out", "Refuse as a beginner"],
          ["Vertical labret (vertically through the lower lip)", "Tearing or permanent sinking-in of the lip", "Refuse as a beginner; do not pierce into the vermilion (the red part of the lip)"]
        ] },
        { typ: "grafik", id: "augenbraue" },
        { typ: "text", text: "Eyebrow: above the inner and middle thirds of the eyebrow, sensory nerves and small vessels emerge from the bone. An injury can cause numbness, tingling or permanent abnormal sensations in the forehead and upper eyelid. In the outer third there are no major exit points. That is why you only pierce there." },
        { typ: "grafik", id: "wange" },
        { typ: "text", text: "Cheek: this is where the facial nerve runs, which controls facial expression (an injury can paralyze parts of the face), as well as the duct of the parotid salivary gland and the facial artery. A cheek piercing lies right in the middle of this area." },
        { typ: "merke", text: "The position of nerves and vessels varies from person to person. The drawings show where danger lies, not where it is guaranteed to be safe." },
        { typ: "praxis", text: "Saying no to a risky request is professional. It is better to recommend an experienced colleague to a client than to pierce something you have not safely mastered." }
      ],
      fragen: [
        ["Where may an eyebrow piercing be placed?", ["Only in the outer third", "In the inner third near the nose", "In the middle third above the pupil", "Anywhere, as long as it is pierced shallowly"], "Above the inner and middle thirds, nerves and vessels emerge; an injury can cause numbness of the forehead and upper eyelid.", "S. 89"],
        ["What can an injury to the nerves above the inner and middle thirds of the eyebrow cause?", ["Numbness or abnormal sensations in the forehead and upper eyelid", "Visual disturbances", "Saliva leaking from the wound", "A tear in the lip"], "Sensory nerves emerge there.", "Ergänzung"],
        ["Why should beginners turn down cheek piercings?", ["Important arteries, nerves and the salivary duct run there", "It can only be done with a biopsy punch", "It heals faster than other piercings", "It always requires anesthesia"], "In addition, there is a risk of disfigurement.", "S. 92"],
        ["What can a bridge piercing that is too deep cause?", ["Pressure on nerve pathways", "Growing out", "Numbness of the tongue", "A tear in the lip"], "If too shallow, it grows out.", "S. 91"],
        ["What happens if a bridge is pierced too shallowly?", ["It grows out", "It presses on nerve pathways", "It pierces the nasal bone", "It heals particularly quickly"], "Refuse as a beginner.", "S. 91"],
        ["What can remain permanently after a cheek piercing?", ["Dimples created by the piercing", "Discoloration of the teeth", "Sinking-in of the lip", "Permanent numbness of the tongue"], "Cheek data sheet.", "S. 92"],
        ["Case: A client wants a cheek piercing, and it would be the very first piercing you ever do. What do you do?", ["I refuse and recommend an experienced piercer", "I pierce it with the thinnest cannula", "I pierce it if he signs", "I pierce it freehand so that I stay flexible"], "Refuse as a beginner.", "S. 92"]
      ]
    },
    {
      titel: "Recognizing vessels, avoiding erectile tissue",
      seite: "S. 73, 90, 104",
      inhalt: [
        { typ: "text", text: "With a flashlight with green light, you can, for example, shine through the ear and thus recognize blood vessels. Green light is ideal because the veins show up most clearly in it. Never pierce through a blood vessel, otherwise the client may bleed heavily." },
        { typ: "liste", titel: "Other places where you take particular care", punkte: [
          "Tongue: do not injure the frenulum of the tongue (p. 90).",
          "Penis: never pierce through the erectile tissue (corpora cavernosa). There is a risk of serious damage, up to the client bleeding to death (p. 104)."
        ] },
        { typ: "merke", text: "Look first, then mark, then pierce. Checking the spot thoroughly beforehand avoids most complications." }
      ],
      fragen: [
        ["What light helps you recognize blood vessels in the ear?", ["Green light", "UV light", "White flash", "Infrared light"], "You shine through the ear with a flashlight with green light.", "S. 73"],
        ["Why do you not pierce through a blood vessel?", ["Otherwise the client may bleed heavily", "It makes the cannula blunt", "Blood smudges the marking", "Vessels heal less well than skin"], "Recognize vessels beforehand.", "S. 73"],
        ["What must not be injured during a tongue piercing?", ["The frenulum of the tongue", "The tip of the tongue", "The taste buds at the edge of the tongue", "The lip frenulum"], "Pierce from bottom to top.", "S. 90"],
        ["What can happen when piercing through the erectile tissue of the penis?", ["Serious damage, up to bleeding to death", "Only a longer healing time", "A nickel allergy", "The jewelry growing out"], "Strongly advised against.", "S. 104"]
      ]
    },
    {
      titel: "The phases of wound healing",
      seite: "S. 50",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "A fresh piercing is a wound. It heals in phases that merge into one another." },
        { typ: "schritte", punkte: [
          "Inflammatory or cleansing phase (first few days): redness, slight swelling, warmth and a little clear wound fluid are normal. That is why the initial jewelry (the first jewelry in the fresh piercing channel) needs extra length, i.e. a slightly longer bar (more on this in module 6).",
          "Proliferative or granulation phase: new, delicate, moist tissue (granulation tissue) fills the piercing channel.",
          "Epithelialization (regeneration phase): new epidermis (epithelium) grows in from the wound edge and covers the wound; underneath, the granulation tissue turns into firm scar tissue. The wound keeps getting smaller."
        ] },
        { typ: "grafik", id: "wundheilung" },
        { typ: "grafik", id: "lobe3d" },
        { typ: "merke", text: "Good to know: a piercing channel is a long, narrow wound that has to heal along its entire length. Hence the long healing times in module 10." },
        { typ: "achtung", text: "If epithelialization does not set in, the client should see a doctor after 10 to 14 days." }
      ],
      fragen: [
        ["What is normal in the first few days after piercing?", ["Slight redness, swelling, warmth and a little clear fluid", "Yellow pus and fever", "Redness spreading over the whole outer ear", "Complete absence of pain and no swelling"], "Inflammatory or cleansing phase.", "Entwurf"],
        ["Why does the initial jewelry (the first jewelry in the fresh piercing channel) need extra length, i.e. a slightly longer bar?", ["Because the fresh piercing channel can swell", "So that the client can change the jewelry more easily", "So that the piercing channel stretches", "Because short bars grow out faster"], "About 4 mm of extra length.", "S. 74"],
        ["What is the delicate new tissue in the piercing channel called?", ["Granulation tissue", "Epithelial tissue", "Scar tissue", "Cartilage tissue"], "It later becomes scar tissue.", "S. 50"],
        ["What is epithelialization?", ["New epidermis grows in from the wound edge and the wound gets smaller", "The inflammatory phase with redness and fluid", "The formation of hypergranulation", "The jewelry growing into the tissue"], "Also called the regeneration phase.", "S. 50"],
        ["When should the client see a doctor if epithelialization does not occur?", ["After 10 to 14 days", "After 3 to 4 days", "After 4 to 6 weeks", "Only after 3 months"], "If epithelialization has not occurred after 10 to 14 days, something is wrong with the healing. This needs to be checked by a doctor.", "S. 50"],
        ["What lines the inside of a healed piercing channel?", ["Epidermis (epithelium)", "Cartilage", "Granulation tissue", "Fatty tissue"], "The epidermis grows into the channel from the edge.", "S. 50"]
      ]
    },
    {
      titel: "Who heals more slowly",
      seite: "S. 50",
      inhalt: [
        { typ: "text", text: "Smokers, people who drink heavily and diabetics are among the risk groups: they are more prone to complications during healing. Diabetes mainly delays wound healing and increases the risk of infection." },
        { typ: "text", text: "If a piercing keeps bleeding, the cause is usually blood-thinning medication (for example ASA) or a clotting disorder. In this case, a doctor should be consulted." },
        { typ: "praxis", text: "The consent form asks about illnesses and medication. Read this information before piercing, not afterwards, and address risk factors openly." }
      ],
      fragen: [
        ["Which groups have a higher risk of healing complications?", ["Smokers, heavy drinkers and diabetics", "Athletes and people with dry skin", "People with hay fever", "People under 25"], "They are more prone to complications.", "S. 50"],
        ["What is usually behind it when a piercing keeps bleeding?", ["Blood-thinning medication such as ASA or a clotting disorder", "A nickel allergy or a contact allergy", "Jewelry that is too short, without extra length", "Daily aftercare with saline solution"], "Then see a doctor.", "Ergänzung"],
        ["Case: A client states that he has diabetes. What is correct?", ["I inform him about the higher healing risk before I pierce", "I only pierce with titanium, then there is no risk", "Diabetes is irrelevant to piercing", "I double the extra length"], "Diabetics are one of the risk groups.", "S. 50"]
      ]
    }
  ],
  uebung: [
    "Draw a cross-section of the skin with the three layers and a piercing channel.",
    "Sort ten piercings from module 8 by tissue type: cartilage, soft tissue or mucous membrane.",
    "Practice recognizing blood vessels in your own ear with a flashlight."
  ]
});
