/* Module 08 – Types of piercing. Source: course book ch. 10 (pp. 74–110). Data sheets as in the book; intimate area without images.
   For each data sheet, werkzeuge/fragen-erzeugen.js also generates questions on initial jewelry, cannula and clamp (fragen-generiert.js). */
window.KURS = window.KURS || { module: [] };
(function () {
  function db(name, beschreibung, ersteinsatz, kanuele, klemme, hinweis, seite) {
    return { typ: "datenblatt", name: name, beschreibung: beschreibung, ersteinsatz: ersteinsatz, kanuele: kanuele, klemme: klemme, hinweis: hinweis || "", seite: seite };
  }
  var NICHT = "DO NOT PERFORM. Risk of serious harm.";
  KURS.module.push({
    nr: 8,
    titel: "Types of piercing",
    quelle: "Course book ch. 10, pp. 74–110",
    ziel: "For every piercing you know the placement, initial jewelry, cannula and clamp, and you know which piercings you turn down as a beginner or never perform at all.",
    lektionen: [
      {
        titel: "How to read a data sheet",
        seite: "S. 74",
        inhalt: [
          { typ: "text", text: "Every piercing has a data sheet with four details: where it is placed, which initial jewelry fits, which cannula size you use and what you hold the area with (clamp, receiving tube or freehand). The note gives the group (A to D, see the list below) and exactly one Academy standard: one cannula, one clamp (or freehand) and one initial jewelry item with gauge and length or inner diameter. Other options appear at most as an “Alternative”." },
          { typ: "achtung", text: "Initial jewelry always needs an extra length of about 4 mm, because the fresh piercing channel can swell. During healing it must never be constricted by balls or discs. This applies to bars; for rings (for example helix, septum, Prince Albert), what matters is a sufficiently large inner diameter." },
          { typ: "text", text: "Minimum age (the Academy’s recommendation, module 2): ear lobes (lobe) from age 10, other piercings from 14, cartilage piercings as well as nipple and intimate piercings from 18. Under 18 only with the written consent of the parents or legal guardians; a parent or legal guardian is present in person. Upper lobe and septum from 14, nostril (cartilage) from 18. You decide for your own studio from what age you pierce." },
          { typ: "liste", titel: "Which piercings you do as a beginner", punkte: ["Group A – as a beginner: yes. Lobe, Upper Lobe, Helix, Tragus, Conch (cannula only), Nostril, Septum, eyebrow (vertical), Labret (lower lip), Medusa, Monroe, Madonna, tongue, navel, nipple (horizontal).", "Group B – only once you pierce the Group A piercings confidently and without complications. Rook, Daith, Anti-Tragus, Snug, Industrial, allergy piercing, lip frenulum (Smiley), Christina, clitoral hood (vertical), labia, Frenulum, Hafada, Guiche, navel below (inverse), nipple with inverted nipples. You also practise Group B on the silicone model, ideally with a practice day or coaching.", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Bridge, Cheek, vertical labret, Surface, dermal anchor, every biopsy-punch technique (including conch and tragus with a punch), Prince Albert, Dydoe, Pubic.", "Group D – never. Ampallang, Apadravya, clitoris (direct), Princess Albertina, Fourchette."] },
          { typ: "merke", text: "How to read the standard: for bars, length = measured piercing channel + about 4 mm; the data sheet gives the starting size that usually fits. Cannula and jewelry gauge belong together: 18G → 1.2 mm, 16G → 1.6 mm. Snaptile always means: single-use, sterile. Septum clamp means: single-use, sterile (a plastic clamp like the Snaptile, only triangular). Gauze clamp means: sterile, most simply a single-use gauze clamp (a reusable gauze clamp only if you sterilise it after every client: autoclave or sterilisation service provider); it is only used where the Snaptile is too small. Initial jewelry is always titanium or PTFE. You do not need 14G (Prince Albert, tunnel) at the start." },
          { typ: "merke", text: "In the following lessons you learn each piercing individually. After each lesson, the course tests you on the standard from the data sheets: initial jewelry, cannula and clamp." }
        ],
        fragen: [
          ["What information does every data sheet contain?", ["Placement, initial jewelry, cannula and clamp", "Placement, price and healing time", "Initial jewelry, aftercare product and price", "Only cannula and clamp"], "All data sheets are structured this way.", "S. 74"],
          ["Case: The piercing channel is 8 mm long. How long do you choose the bar of the initial jewelry?", ["About 12 mm", "Exactly 8 mm", "About 9 mm", "About 20 mm"], "Channel length plus about 4 mm extra length, because the fresh channel can swell.", "S. 74"],
          ["What does “freehand” mean in the data sheet?", ["You pierce without a clamp or receiving tube", "The client holds the area themselves", "You pierce without gloves", "You pierce without marking"], "Instead of a clamp or receiving tube.", "S. 74–110"]
        ]
      },
      {
        titel: "Lobe and Upper Lobe",
        seite: "S. 74–75",
        inhalt: [
          { typ: "grafik", id: "ohr" },
          db("Lobe", "Earlobe. Can be punched into a tunnel or stretched: using lubricating gel and a taper or spiral stretcher, stretch the healed piercing channel by 1 to 2 mm per month.", "labret 1.2 × 8 mm", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, labret 1.2 × 8 mm. A tunnel (14G or biopsy punch) belongs to Group C and is not a beginner topic.", "S. 74"),
          db("Upper Lobe", "Through the upper earlobe. Alongside the conventional ear piercing, several Upper Lobes are often worn in a row.", "labret 1.2 × 8 mm", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, labret 1.2 × 8 mm. Minimum age: from 14 (soft tissue, but not a normal ear lobe piercing; module 2).", "S. 75")
        ],
        fragen: [
          ["How do you stretch a healed Lobe?", ["With lubricating gel and a taper, by 1 to 2 mm per month", "With a taper, by 1 to 2 mm per week", "With 14G straight after piercing", "By 5 mm per month"], "Or punch it into a tunnel.", "S. 74"],
          ["Where is the Upper Lobe placed?", ["In the upper earlobe", "At the transition to the Helix", "In the Anti-Tragus", "In the cartilage above the earlobe"], "Often several in a row.", "S. 75"]
        ]
      },
      {
        titel: "Tragus and Anti-Tragus",
        seite: "S. 76–77",
        inhalt: [
          db("Tragus", "Cartilage projection at the entrance to the ear canal.", "labret 1.2 × 8 mm", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, labret 1.2 × 8 mm. Pierce as shown in the animation. Alternative: tragus forceps. To pull out the tube you can use the holding pliers (optional; they only touch the tube, clean and disinfect them after every client). No biopsy punch (Group C).", "S. 76"),
          { typ: "animation", id: "labor-tragus" },
          db("Anti-Tragus", "The cartilage projection opposite the Tragus.", "curved barbell (banana) 1.2 × 10 mm", "18G", "receiving tube", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 18G cannula, receiving tube, curved barbell (banana) 1.2 × 10 mm.", "S. 77")
        ],
        fragen: [
          ["What is the Tragus?", ["The cartilage projection at the ear canal entrance", "The cartilage projection opposite the ear canal entrance", "The inner concha", "The root of the helix"], "Tragus data sheet.", "S. 76"],
          ["Where is the Anti-Tragus?", ["Opposite the Tragus, above the earlobe", "On the upper rim of the ear", "In front of the ear canal entrance", "In the inner concha"], "Also a cartilage projection.", "S. 77"]
        ]
      },
      {
        titel: "Helix, Industrial and allergy piercing",
        seite: "S. 78, 83–84",
        inhalt: [
          db("Helix", "Possible anywhere along the rim of the ear, from just above the earlobe up and around the curve of the outer ear.", "ball closure ring (BCR) 1.2 mm, inner diameter 10 mm", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, ball closure ring (BCR) 1.2 mm, inner diameter 10 mm. Only open the ring slightly with the ring-opening pliers and insert the ball with the tweezers, as in the animation; both instruments go into the tray cleaned and disinfected for this (they have no blood contact). Alternative: labret 1.2 × 8 mm.", "S. 78"),
          db("Industrial", "Also called Scaffold. The upper rim of the outer ear is pierced close to the head and opposite on the outer rim, so that a long barbell runs through both piercing channels. Anatomically, these are two Helix piercings.", "barbell 1.6 × 38 mm", "16G", "freehand", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 16G cannula, freehand, barbell 1.6 × 38 mm. Pierce as shown in the animation.", "S. 84"),
          db("Allergy piercing", "At the top center through the curve of the Helix, at the “antihistamine” acupuncture point. The permanent stimulation is said to relieve allergies.", "curved barbell (banana) 1.2 × 8 mm", "18G", "receiving tube", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 18G cannula, receiving tube, curved barbell (banana) 1.2 × 8 mm. Do not make health claims or use them in advertising.", "S. 83")
        ],
        fragen: [
          ["Where can a Helix be pierced?", ["Anywhere along the rim of the ear", "Only on the upper rim of the ear", "Only in the antihelix", "Only at the root of the helix"], "From above the earlobe around the curve.", "S. 78"],
          ["Anatomically, how many Helix piercings is an Industrial?", ["Two", "One", "Three", "One Helix and one Rook"], "A long barbell runs through both.", "S. 84"],
        ]
      },
      {
        titel: "Conch and Snug",
        seite: "S. 79, 82",
        inhalt: [
          db("Conch", "Through the inner or outer concha. The standard is the inner conch, as in the animation; you pierce the outer conch the same way, also only with the cannula.", "labret 1.2 × 9 mm", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, labret 1.2 × 9 mm. As a rule you pierce from the front, the visible side, to the back. Only with the cannula: a conch done with a biopsy punch belongs to Group C.", "S. 79"),
          { typ: "animation", id: "labor-conch" },
          db("Snug", "Through the ear cartilage in the inner cartilage ridge, parallel to the rim of the ear. Only possible if this area of the ear is sufficiently pronounced.", "curved barbell (banana) 1.2 × 10 mm", "18G", "receiving tube", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 18G cannula, receiving tube, curved barbell (banana) 1.2 × 10 mm.", "S. 82")
        ],
        fragen: [
          ["Where is the Conch placed?", ["In the inner or outer concha", "In the root of the helix", "In the cartilage ridge of the antihelix", "At the ear canal entrance"], "Conch data sheet.", "S. 79"],
          ["When is a Snug possible?", ["Only if this area of the ear is sufficiently pronounced", "On every ear; the shape does not matter", "Only for clients without a Helix piercing", "Only with a biopsy punch instead of a cannula"], "Snug data sheet.", "S. 82"]
        ]
      },
      {
        titel: "Rook and Daith",
        seite: "S. 80–81",
        inhalt: [
          db("Rook", "Vertically in the antihelix, the cartilage ridge that borders the bowl of the ear at the back.", "curved barbell (banana) 1.2 × 10 mm", "18G", "receiving tube", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 18G cannula, receiving tube, curved barbell (banana) 1.2 × 10 mm. Pierce as shown in the animation. A ring (inner diameter 8–10 mm) only after healing.", "S. 80"),
          { typ: "animation", id: "labor-rook" },
          db("Daith", "Through the root of the helix, the cartilage fold directly above the ear canal. There is no scientific evidence that it helps against migraine.", "curved barbell (banana) 1.2 × 8 mm", "18G, straight", "receiving tube", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 18G cannula, receiving tube, curved barbell (banana) 1.2 × 8 mm. Pierce straight: never bend the sterile cannula by hand, otherwise the plastic sheath can kink and sterility is at risk. A ring (inner diameter 8–10 mm) only after healing. Do not make health claims or use them in advertising.", "S. 81")
        ],
        fragen: [
          ["Where is the Rook placed?", ["Vertically in the antihelix", "Horizontally in the root of the helix", "In the Tragus", "In the inner Conch"], "The cartilage ridge around the bowl of the ear.", "S. 80"],
          ["Why are Rook and Daith pierced with a receiving tube?", ["No clamp fits inside the ear there", "Because they bleed particularly heavily", "Because they are pierced with a punch", "Because they need especially thick cannulas"], "The tube protects the surrounding tissue.", "S. 68"],
          ["Are you allowed to advertise the Daith as a remedy for migraine?", ["No", "Yes, with “may help”", "Yes, if studies are cited", "Only verbally, not in writing"], "No health claims.", "S. 81"]
        ]
      },
      {
        titel: "Nose: Nostril and Septum",
        seite: "S. 85, 88",
        inhalt: [
          db("Nose (Nostril)", "Through the side of the nose (nasal ala).", "labret 1.2 × 7 mm, disc inside", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, labret 1.2 × 7 mm, disc inside. Cartilage: from 18 (module 2).", "S. 85"),
          { typ: "animation", id: "labor-nostril" },
          db("Septum", "Through the connective tissue below the cartilage of the nasal septum, the “sweet spot” you feel for before piercing. Can be stretched for larger jewelry.", "horseshoe (circular barbell) 1.2 mm, inner diameter 8 mm (large nose: 9 mm)", "18G", "septum forceps", "Group A – as a beginner: yes. Academy standard: 18G cannula, septum forceps, horseshoe (circular barbell) 1.2 mm, inner diameter 8 mm (large nose: 9 mm). The septum forceps are sterile and single-use: a plastic clamp like the Snaptile, only triangular. Pierce as shown in the animation.", "S. 88"),
          { typ: "animation", id: "labor-septum" }
        ],
        fragen: [
          ["What is the Nostril pierced through?", ["The side of the nose (nasal ala)", "The nasal septum", "The bridge of the nose", "The tip of the nose"], "Nostril data sheet.", "S. 85"],
          ["Through which tissue is the Septum pierced?", ["The connective tissue below the septal cartilage", "Right through the septal cartilage", "The nasal bone above the cartilage", "The side of the nose, from outside in"], "Can be stretched for larger jewelry.", "S. 88"]
        ]
      },
      {
        titel: "Eyebrow and Bridge",
        seite: "S. 89, 91",
        inhalt: [
          { typ: "grafik", id: "augenbraue" },
          db("Eyebrow", "Vertical only, i.e. straight up and down or slightly slanted following the direction of hair growth. The two points are about 8 mm apart (piercing channel about 8 mm).", "curved barbell (banana) 1.2 × 12 mm", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, curved barbell (banana) 1.2 × 12 mm. You pierce vertically, as a rule from the bottom up. Do not shave the eyebrow hairs, just smooth them flat. Only pierce in the outer third of the eyebrow: nerves and vessels emerge on the inner side (see module 3). Done horizontally, it is a surface piercing (Group C).", "S. 89"),
          { typ: "animation", id: "labor-augenbraue" },
          db("Bridge", "Also called Erl. At the top of the bridge of the nose, horizontally on the nasal bone between the eyes. If it is too deep, it can press on nerve pathways; if it is too shallow, it grows out.", "barbell 1.2 × 12 mm", "18G", "Snaptile", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Academy standard (only for experienced piercers): 18G cannula, Snaptile, barbell 1.2 × 12 mm (not in the starter kit).", "S. 91")
        ],
        fragen: [
          ["About how long is the piercing channel in an eyebrow piercing?", ["8 mm", "4 mm", "12 mm", "2 cm"], "Eyebrow data sheet.", "S. 89"],
          ["Case: A client wants her eyebrow piercing right on the inside, near the bridge of the nose. What do you do?", ["I decline and offer the outer third instead", "I pierce there, but especially shallowly", "I pierce there with a thinner cannula", "I pierce there if she signs for it"], "Nerves and vessels emerge on the inner side; injuring them can cause numbness of the forehead and upper eyelid.", "S. 89"],
          ["As a beginner, how do you respond to a request for a Bridge?", ["I turn it down", "I pierce it especially shallowly", "I pierce it especially deep", "I pierce it with 14G"], "Turn it down as a beginner.", "S. 91"]
        ]
      },
      {
        titel: "Lip: Labret, Vertical Labret and Medusa",
        seite: "S. 86, 93",
        inhalt: [
          db("Labret", "Strictly speaking, a piercing of the lower lip; on the upper lip it is called Medusa (centered in the philtrum, the groove below the nose) or Madonna or Monroe (offset to the side). More than 3 mm away from the vermilion border.", "labret 1.2 × 10 mm", "18G", "Snaptile", "Group A – as a beginner: yes. Academy standard: 18G cannula, Snaptile, labret 1.2 × 10 mm. You pierce Medusa, Monroe and Madonna like the labret: 18G, Snaptile, labret 1.2 × 10 mm, pierced from the outside, disc inside, ball outside. The Medusa sits in the center of the philtrum, the Monroe above the upper lip on the left side of the client’s face, the Madonna on the right. The Monroe and the Madonna sit roughly above the canine tooth, between the philtrum and the corner of the mouth, with the same distance from the vermilion border. On the upper lip, check the lip frenulum on the inside first: if it is in the way, you turn the piercing down. More than 3 mm from the vermilion border; the disc must not press on the gum. Mouth: first the client rinses with Chlorhexamed for 1 minute and you dab the inside dry. Outside you disinfect the skin with alcohol swabs before marking, inside you do not; after marking you no longer wipe over it (9a). You spray Kodan only on the skin outside, holding a swab in front of the mouth; the client keeps their mouth closed.", "S. 86"),
          { typ: "animation", id: "labor-labret" },
          { typ: "animation", id: "labor-medusa" },
          db("Vertical labret", "Straight down through the center of the lower lip: one end sits on top of the lip, the other below the lip. If pierced incorrectly, the lip can tear or sink in permanently.", "curved barbell (banana) 1.2 × 10 mm", "18G", "freehand", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Academy standard (only for experienced piercers): 18G cannula, freehand, curved barbell (banana) 1.2 × 10 mm. As a trainee you do not pierce into the vermilion.", "S. 93")
        ],
        fragen: [
          ["How far from the vermilion border is a Labret piercing placed?", ["More than 3 mm", "Exactly 1 mm", "No distance, right on the vermilion", "More than 1 cm"], "Labret data sheet.", "S. 86"],
          ["What is a piercing centered in the upper lip, in the philtrum, called?", ["Medusa", "Monroe", "Smiley", "Vertical labret"], "Strictly speaking, a Labret is in the lower lip.", "S. 86"],
          ["What can an incorrectly pierced vertical labret cause?", ["Tearing or permanent sinking of the lip", "Pressure on nerve pathways of the forehead", "Damage to the tongue frenulum", "Perichondritis"], "Turn it down as a beginner.", "S. 93"]
        ]
      },
      {
        titel: "Lip frenulum and tongue",
        seite: "S. 87, 90",
        inhalt: [
          db("Lip frenulum (Smiley)", "Through the frenulum that connects the middle of the upper lip to the gum; only visible when smiling.", "horseshoe (circular barbell) 1.2 mm, inner diameter 6 mm (high frenulum: 8 mm)", "18G", "septum forceps", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 18G cannula, septum forceps, horseshoe (circular barbell) 1.2 mm, inner diameter 6 mm (high frenulum: 8 mm). No alcohol swab and no Kodan in the mouth: first the client rinses with Chlorhexamed for 1 minute, then you dab the area dry with a sterile swab.", "S. 87"),
          db("Tongue", "Vertically through the middle of the tongue, pierced from below upwards. The entry point is underneath, in the center in front of the tongue frenulum, between the two visible veins; neither the frenulum nor the veins may be injured. The exit is on top in the center, about 1.5–2 cm behind the tip of the tongue. Look at the veins with the flashlight beforehand. No alcohol swab and no Kodan on the tongue: first the client rinses with Chlorhexamed for 1 minute, then you dab the tongue dry with a sterile swab. Cool with ice cubes immediately (recommend ice cubes made from chamomile tea), point out possible dental damage.", "titanium barbell 1.6 × 20 mm, never PTFE (at least 19 mm; shorter after 10 to 14 days if needed)", "16G", "gauze clamp", "Group A – as a beginner: yes. Academy standard: 16G cannula, gauze clamp, titanium barbell 1.6 × 20 mm, never PTFE (at least 19 mm; shorter after 10 to 14 days if needed). Only the piercer shortens it, under sterile conditions and with initial-jewelry material (see below and module 10).", "S. 90"),
          { typ: "animation", id: "labor-zunge" },
          { typ: "schritte", titel: "Shortening the tongue barbell after 10 to 14 days", punkte: [
            "The client comes back after 10 to 14 days. You only shorten it once the swelling has gone down and the balls no longer press in.",
            "Disinfect your hands and put on sterile gloves. The client rinses with Chlorhexamed.",
            "Prepare a new sterile titanium barbell 1.6 × 16 mm. The length is the thickness of the tongue + about 2–3 mm.",
            "Hold the tongue with a sterile swab and unscrew the upper ball.",
            "Screw or push the 1.6 mm insertion taper into the old bar from below. Push the old bar out upwards so that the taper stays in the channel.",
            "Put the new barbell onto the taper, push it through downwards and screw the upper ball on firmly.",
            "Do not treat with Kodan; have the client rinse with Chlorhexamed."
          ] }
        ],
        fragen: [
          ["Why is the lip frenulum piercing also called Smiley?", ["Because it is only visible when smiling", "Because it forms a smile", "Because it goes through the corners of the mouth", "Because it is a labret with a smiley ball"], "Through the frenulum.", "S. 87"],
          ["In which direction is the tongue pierced?", ["From below upwards", "From above downwards", "Sideways from the left", "Diagonally from the front"], "Tongue data sheet.", "S. 90"],
          ["What does the client use to cool the area after a tongue piercing?", ["Ice cubes, ideally made from chamomile tea", "Cold spray directly on the tongue", "Cold milk or yogurt", "Lidocaine spray from the pharmacy"], "Immediately after piercing.", "S. 90"],
          ["When can the barbell in a tongue piercing be shortened?", ["After about 10 to 14 days, once the swelling has gone down", "After 2 days", "After 3 months", "Never, the length stays the same"], "Initial jewelry: titanium barbell 1.6 × 20 mm. Only the piercer shortens it, under sterile conditions, with a new titanium barbell, for example 1.6 × 16 mm.", "S. 90"],
          ["How long is the barbell for a tongue piercing?", ["At least 19 mm; the Academy uses 20 mm", "At least 12 mm; the Academy uses 14 mm", "Exactly 16 mm", "At least 38 mm"], "Tongue data sheet: the tongue swells, so the barbell needs extra length.", "S. 90"]
        ]
      },
      {
        titel: "Cheek",
        seite: "S. 92",
        inhalt: [
          { typ: "grafik", id: "wange" },
          db("Cheek", "Cheek piercing, often at the site of a dimple. Important arteries and nerves run here; there is a risk of disfigurement, and dimples created by the piercing can remain permanently.", "labret 1.2 × 12 mm", "18G", "Snaptile", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Academy standard (only for experienced piercers): 18G cannula, Snaptile, labret 1.2 × 12 mm. Only by professional piercers.", "S. 92")
        ],
        fragen: [
          ["According to the data sheet, what is the risk with a Cheek piercing?", ["Disfigurement of the face", "Loss of the sense of taste", "Paralysis of the tongue", "A tear in the red of the lip"], "Important arteries and nerves run there; beginners turn the Cheek down.", "S. 92"],
          ["Case: A client wants Cheek piercings and you are still a beginner. What do you do?", ["I decline and refer him to an experienced piercer", "I pierce them with the 18G cannula", "I pierce them freehand without a clamp", "I pierce only one side first"], "Cheek data sheet: only by professional piercers.", "S. 92"]
        ]
      },
      {
        titel: "Navel",
        seite: "S. 94",
        inhalt: [
          db("Navel", "Vertically, piercing channel about 1 cm long. The standard is above the navel. Below (inverse) is less common, heals with more difficulty and belongs to group B: only once you pierce group A confidently. Pierce with the client lying down: this makes the work easier and prevents circulatory problems. Check the marking beforehand while the client is standing, because the navel shifts when lying down. Afterwards always cover with a sterile bandage. The client protects the area with a fresh bandage for the next 3 days, especially against friction from clothing; during healing, if possible no baths or swimming, and if swimming cannot be avoided, a waterproof wound dressing.", "PTFE curved barbell (banana) 1.6 × 14 mm", "16G", "gauze clamp", "Group A – as a beginner: yes. Academy standard: 16G cannula, gauze clamp, PTFE curved barbell (banana) 1.6 × 14 mm. Pierce as shown in the animation. A sparkling stone on the initial jewelry only if it is securely set (not glued) and sits on the outside (module 6).", "S. 94"),
          { typ: "animation", id: "labor-bauchnabel" }
        ],
        fragen: [
          ["How is a navel piercing done?", ["Lying down, to prevent circulatory problems", "Standing, so the navel is positioned correctly", "Sitting", "Standing, then checked lying down"], "It also makes the work easier.", "S. 94"],
          ["About how long is the piercing channel in a navel piercing?", ["1 cm", "5 mm", "2 cm", "3 cm"], "Navel data sheet.", "S. 94"],
          ["How long should the client wear a bandage?", ["For the next 3 days", "Only on the first day", "2 weeks", "Until completely healed"], "Sterile bandage.", "S. 94"]
        ]
      },
      {
        titel: "Nipple",
        seite: "S. 95",
        inhalt: [
          db("Nipple", "Healing time 3 to 12 months. As a beginner you only pierce horizontally, through the base of the nipple, where it meets the areola. The two points are at the same height; the distance between them is the width of the nipple at its base. The piercing direction (from the outside or from the inside) does not matter. What matters is that the needle goes horizontally exactly through both points. Pierce from the side you can see better. Possible in women and men. There are inverted nipples, which are drawn inwards. You can try to press them out carefully. As a beginner, however, inverted nipples belong to Group B. You pierce normal nipples as described. For marking, the upper body must be completely uncovered. Afterwards always cover with a sterile bandage and recommend bandages for 3 days.", "barbell 1.6 × 16 mm (small nipple: 14 mm)", "16G", "gauze clamp", "Group A – as a beginner: yes. Academy standard: 16G cannula, gauze clamp, barbell 1.6 × 16 mm (small nipple: 14 mm). Pierce horizontally through the base of the nipple, as shown in the animation. Vertically only with experience and only if the nipple is tall enough. If you can, pierce your first nipple on the practice day under supervision. If you want more practice for it, get the practice pad and practise on it first (recommended). You can add a practice day after the course: on the final page you get it at an exclusive price for graduates.", "S. 95"),
          { typ: "animation", id: "labor-brustwarze" }
        ],
        fragen: [
          ["What has to happen before marking a nipple piercing?", ["The upper body must be completely uncovered", "Only the one side is uncovered", "The client lies down", "The nipple is cooled beforehand"], "Nipple data sheet.", "S. 95"],
          ["How long does a nipple piercing take to heal?", ["3 to 12 months", "1 to 2 months", "About 2 weeks", "About 1 month"], "Nipple data sheet; all healing times are in module 10.", "S. 49"]
        ]
      },
      {
        titel: "Surface",
        seite: "S. 96",
        inhalt: [
          db("Surface", "Surface piercing in areas that are neither convex nor concave; entry and exit points lie on one plane. It is rejected and grows out more often, and healing takes considerably longer. Suitable jewelry and precise placement reduce the risk.", "surface bar 1.6 mm, length as measured", "16G", "freehand", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Academy standard (only for experienced piercers): 16G cannula, freehand, surface bar 1.6 mm, length as measured (not in the starter kit). Dermal anchor: not for beginners (Group C), like every biopsy-punch technique.", "S. 96")
        ],
        fragen: [
          ["What is typical of surface piercings?", ["They are rejected more often and take much longer to heal", "They heal faster than a Lobe", "They are always on curved areas", "They are only pierced with a receiving tube"], "Entry and exit on one plane.", "S. 96"],
          ["What reduces the risk of a surface piercing growing out?", ["Suitable jewelry and precise placement", "A particularly thin ring", "An early change of jewelry", "A particularly short bar"], "Surface data sheet.", "S. 96"]
        ]
      },
      {
        titel: "Male intimate area (adults only)",
        seite: "S. 97–102",
        inhalt: [
          { typ: "text", text: "This lesson covers male intimate piercings, without images." },
          db("Frenulum", "Slightly below the frenulum of the foreskin, so the frenulum does not tear. Usually heals in four to eight weeks; in circumcised men only possible if there is enough frenulum left.", "barbell 1.6 × 14 mm", "16G", "freehand", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 16G cannula, freehand, barbell 1.6 × 14 mm.", "S. 97"),
          db("Prince Albert", "From the urethra to the underside of the penis. With the needle pulled back, the plastic cannula is carefully inserted into the urethral opening until its tip lies under the skin on the underside of the penis just behind the glans. Then the needle is pushed forward and exits there at the marked spot; after that the ring is pushed through the tube. The plastic sheath must not kink.", "ball closure ring (BCR) 2.0 mm, inner diameter about 12–14 mm", "14G", "freehand", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Academy standard (only for experienced piercers): 14G cannula, freehand, ball closure ring (BCR) 2.0 mm, inner diameter about 12–14 mm (not in the starter kit). Otherwise a receiving tube in the urethra is common.", "S. 98"),
          db("Dydoe", "Through the rim of the glans, mostly in circumcised men.", "curved barbell (banana) 1.6 × 12 mm", "16G", "freehand", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Academy standard (only for experienced piercers): 16G cannula, freehand, curved barbell (banana) 1.6 × 12 mm (not in the starter kit).", "S. 99"),
          db("Pubic", "At the base of the penis, usually horizontally, exactly at the transition. Surface piercing, tends to grow out; remove pubic hair beforehand.", "surface bar 1.6 × 16 mm", "16G", "freehand", "Group C – turn it down as a beginner and refer the client to an experienced piercer. Academy standard (only for experienced piercers): 16G cannula, freehand, surface bar 1.6 × 16 mm (not in the starter kit). Alternative: curved barbell (banana) 1.6 × 16 mm.", "S. 100"),
          db("Hafada", "Also called scrotal. In the skin of the scrotum, not very deep; low risk of growing out.", "PTFE curved barbell (banana) 1.6 × 14 mm", "16G", "Snaptile", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 16G cannula, Snaptile, PTFE curved barbell (banana) 1.6 × 14 mm.", "S. 101"),
          db("Guiche", "Through the raphe (perineum), across the seam; also possible in women.", "barbell 1.6 × 16 mm", "16G", "freehand", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 16G cannula, freehand, barbell 1.6 × 16 mm.", "S. 102")
        ],
        fragen: [
          ["What do you need to pay particular attention to with a Prince Albert?", ["The plastic cannula must not kink when pushed forward", "It is pierced with 18G and a clamp", "It is pierced with a barbell", "It is pierced through the erectile tissue"], "Otherwise the needle can pierce through the cannula.", "S. 98"],
          ["What needs to be done before a Pubic piercing?", ["Remove pubic hair from the area", "Cool the area with cold spray", "Apply lidocaine", "Prepare a biopsy punch"], "Surface piercing at the base of the penis.", "S. 100"],
          ["How quickly does a Frenulum piercing usually heal?", ["In four to eight weeks", "In 3 to 6 months", "In one week", "In 6 to 12 months"], "Frenulum data sheet.", "S. 97"]
        ]
      },
      {
        titel: "Female intimate area (adults only)",
        seite: "S. 105–107",
        inhalt: [
          { typ: "text", text: "This lesson covers female intimate piercings, without images." },
          db("Christina", "Vertically from top to bottom, as in the animation: entry at the top on the mons pubis, exit below in the fold where the outer labia meet at the top. Not anatomically possible in every woman. How to check: where the outer labia meet at the top, you must be able to grasp a distinct, soft fold with two fingers (grip test), deep enough to give about 14 mm of piercing channel between the two points. There must be a distinct hollow above the clitoral hood. If the area is flat, you can hardly grasp any tissue, or visible veins are in the way, you turn it down.", "curved barbell (banana) 1.6 mm of the right length (measured piercing channel + about 4 mm)", "16G", "gauze clamp", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 16G cannula, gauze clamp, curved barbell (banana) 1.6 mm of the right length (measured piercing channel + about 4 mm). You measure the piercing channel. With a piercing channel of about 14 mm, you use the 18 mm curved barbell from the starter kit. No navel curved barbell: its large lower ball or large stone is made for the navel.", "S. 105"),
          { typ: "animation", id: "labor-christina" },
          db("Clitoral hood", "Through the clitoral hood, vertically or horizontally; the clitoris itself is not pierced.", "curved barbell (banana) 1.6 × 10 mm", "16G", "freehand", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 16G cannula, freehand, curved barbell (banana) 1.6 × 10 mm (not in the starter kit). It is pierced vertically. Assess the anatomy carefully beforehand.", "S. 106"),
          db("Labia", "In the inner or outer labia.", "ball closure ring (BCR) 1.6 mm, inner diameter 10 mm", "16G", "Snaptile", "Group B – only once you pierce the Group A piercings confidently and without complications. Academy standard: 16G cannula, Snaptile, ball closure ring (BCR) 1.6 mm, inner diameter 10 mm (not in the starter kit).", "S. 107")
        ],
        fragen: [
          ["What is true of the Christina piercing?", ["It is not anatomically possible in every woman", "It is pierced through the clitoral hood", "It is marked “Do not perform”", "It heals in 2 weeks"], "Christina data sheet.", "S. 105"],
          ["Is the clitoris pierced in a clitoral hood piercing?", ["No, only the hood", "Yes, vertically", "Yes, horizontally", "Yes, if requested"], "Only the hood.", "S. 106"]
        ]
      },
      {
        titel: "Piercings you do not perform",
        seite: "S. 103–110",
        inhalt: [
          { typ: "text", text: "Some intimate piercings are explicitly marked “Do not perform”. They form Group D: you never pierce them, not even at the client’s explicit request." },
          db("Ampallang", "Horizontally through the glans.", "–", "–", "–", NICHT, "S. 103"),
          db("Apadravya", "Vertically through the glans.", "–", "–", "–", NICHT + " Never pierce through the erectile tissue: there is a risk of serious damage, even bleeding to death.", "S. 104"),
          db("Clitoris (direct)", "Through the clitoris itself.", "–", "–", "–", "DO NOT PERFORM. Risk of damage to the libido.", "S. 108"),
          db("Princess Albertina", "Vertically from the urethral opening to the vaginal opening.", "–", "–", "–", "DO NOT PERFORM. Risk of harm.", "S. 109"),
          db("Fourchette", "Vertically at the lower point where the inner labia meet; highly dependent on anatomy.", "–", "–", "–", "DO NOT PERFORM. Risk of harm.", "S. 110")
        ],
        fragen: [
          ["Which piercing do you never perform?", ["Ampallang", "Christina", "Frenulum", "Hafada"], "Risk of serious harm.", "S. 103"],
          ["Why do you never pierce through the erectile tissue of the penis?", ["There is a risk of serious damage, even bleeding to death", "It only heals more slowly", "It causes a nickel allergy", "It grows out immediately"], "Note on the Apadravya.", "S. 104"],
          ["What is the risk of piercing the clitoris directly?", ["Damage to the libido", "Growing out", "Perichondritis", "Only longer healing"], "Do not perform.", "S. 108"],
          ["Case: A client offers you a lot of money for an Ampallang. What do you do?", ["I turn it down", "I pierce it under anesthetic", "I pierce it if he signs a liability waiver", "I pierce it with a thinner cannula"], "Do not perform, not even on request.", "S. 103"]
        ]
      }
    ],
    uebung: [
      "Write down the data sheets for Lobe, Helix, Tragus and Nostril from memory.",
      "Practice on the silicone ear: mark the area, position the clamp, place the cannula (without piercing).",
      "List all piercings you turn down as a beginner and all piercings you never perform."
    ]
  });
})();
