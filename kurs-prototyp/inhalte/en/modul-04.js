/* Module 04 – Pain and anesthesia. Source: course book ch. 3 (pp. 7–10) and ch. 4 (pp. 11–15). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 4,
  titel: "Pain and anesthesia",
  quelle: "Course book ch. 3 and 4, pp. 7–15",
  ziel: "You can explain to the client what happens during the piercing, and you know which anesthesia you may use as a piercer and what you have to watch out for when doing so.",
  lektionen: [
    {
      titel: "“Does it hurt?”",
      seite: "S. 7",
      inhalt: [
        { typ: "text", text: "You will be asked this question a lot in the future. There is no clear answer to it: everyone perceives pain differently, and nobody knows exactly how the nerve pathways and nerve endings run. Experience shows that some piercings are more painful than others, but there is no rule of thumb." },
        { typ: "text", text: "Pain is a complex sensory perception, often with a strong psychological component." },
        { typ: "praxis", text: "Answer honestly and calmly: “It’s a short, distinct moment, and everyone feels it differently.” Clients who don’t hear false promises trust you more." }
      ],
      fragen: [
        ["Is there a rule of thumb for how much a given piercing hurts?", ["No, everyone perceives it differently", "Yes: cartilage always hurts the most", "Yes: the thicker the cannula, the more it hurts", "Yes: mucous membrane never hurts"], "Experience shows some are more painful, but there is no rule.", "S. 7"],
        ["What is pain?", ["A complex sensory perception, often with a strong psychological component", "A purely reflex reaction of the spinal cord", "An inflammatory reaction of the skin", "The result of a circulatory disorder"], "That’s why the client’s fear and mood also play a part.", "S. 7"],
        ["Case: A client asks whether his tragus piercing will hurt. Which answer is appropriate?", ["Honestly: everyone feels it differently, it’s a short moment", "“You won’t feel a thing.”", "“Cartilage always hurts the most.”", "“With lidocaine it’s guaranteed not to hurt.”"], "There is no rule of thumb; no false promises.", "S. 7"]
      ]
    },
    {
      titel: "What happens in the body during the piercing",
      seite: "S. 7–10",
      inhalt: [
        { typ: "text", text: "Pain arises at pain receptors in the skin, mostly free nerve endings. They report a stimulus such as the puncture via the nerves and spinal cord to the brain. Only there does the pain become conscious." },
        { typ: "text", text: "In rare cases, clients feel pain even before the actual piercing, just from the skin being touched. So pain can also be felt without any physical damage, for example as anticipatory pain caused by fear." },
        { typ: "text", text: "After the puncture, the injured tissue releases messenger substances. The blood vessels widen, a slight swelling forms, and the tissue around the piercing site also becomes sensitive to pain for a while." },
        { typ: "grafik", id: "schmerzleitung" },
        { typ: "text", text: "In the spinal cord, reflexes trigger an escape movement before the pain is consciously perceived, for example pulling your hand back before you realize the stove is hot." },
        { typ: "praxis", text: "If a client flinches during the piercing, this is often that reflex. It is faster than any intention. That’s why the clamp holds the spot in place (more about the clamp in Module 7), and you pierce cleanly and in a controlled way." },
        { typ: "merke", text: "Pain receptors need a comparatively strong stimulus to be excited." }
      ],
      fragen: [
        ["What is the prerequisite for pain to be felt?", ["Pain receptors and undisturbed transmission to the brain", "Only an open wound with visible bleeding", "An existing inflammation in the tissue", "Endorphins released by the body"], "Only in the brain does the pain become conscious.", "S. 7"],
        ["Can pain be felt without physical damage?", ["Yes, some clients feel pain just from being touched", "No, pain always requires tissue damage", "Only in children", "Only after anesthesia"], "For example as anticipatory pain caused by fear.", "S. 7"],
        ["What happens in the tissue right after the puncture?", ["The blood vessels widen and a slight swelling forms", "The blood vessels narrow and the spot turns pale", "The nerve endings are numb for hours", "The wound closes completely right away"], "The injured tissue releases messenger substances.", "S. 8"],
        ["Why is the tissue around the piercing site also sensitive after the puncture?", ["The messenger substances make the surrounding area sensitive to pain too", "Because the cannula burned the tissue", "Because the jewelry is too tight", "Because the spot became inflamed immediately"], "This is part of the tissue’s normal reaction to the injury.", "S. 9"],
        ["What does the reflex in the spinal cord trigger?", ["An escape movement before the pain becomes conscious", "The conscious evaluation of the pain", "Local anesthesia", "The release of histamine"], "As with the hot stove.", "S. 10"],
        ["Case: A client flinches briefly at the moment of the puncture. What is usually behind it?", ["A reflex in the spinal cord that is faster than any intention", "She wants to stop the piercing", "An allergic reaction", "A blunt cannula"], "That’s why the clamp holds the spot in place and you pierce in a controlled way.", "S. 10"]
      ]
    },
    {
      titel: "Local anesthesia and its limits",
      seite: "S. 11–12",
      inhalt: [
        { typ: "achtung", text: "In piercing it is unusual, and in Germany prohibited, to use prescription anesthetics and painkillers, for example opiates. Regional anesthesia of the spinal cord, nerve plexuses or individual nerves may only be performed by a doctor. Over-the-counter products for external use from the pharmacy are permitted, for example lidocaine creams such as EMLA. Any injection is reserved for doctors." },
        { typ: "tabelle", kopf: [
          "Procedure",
          "Effect",
          "Who"
        ], zeilen: [["General anesthesia", "Affects the brain", "Only a specialist doctor (anesthesiologist)"], ["Regional anesthesia", "Inhibits parts of the spinal cord, nerve plexuses or individual nerves for a limited time", "Only a doctor"], ["Local anesthesia in the broadest sense", "Blocks transmission from a small area directly at the nerve endings", "Piercer, with permitted products"]] },
        { typ: "text", text: "In addition to relieving pain, an anesthesiologist makes sure that the vital functions are maintained and that the body is protected from stress factors, such as people coming and going, the telephone or the doorbell." },
        { typ: "merke", text: "This is another reason, not just hygiene, why you only ever work in a separate, quiet room that only the client and you have access to. In that moment, nothing is important enough to disturb this calm." }
      ],
      fragen: [
        ["Are piercers allowed to use prescription anesthetics or painkillers such as opiates?", ["No", "Yes, with written consent", "Only for intimate piercings", "Yes, if a doctor has prescribed them"], "Unusual and prohibited in Germany.", "S. 11"],
        ["Which anesthesia may only be performed by a doctor?", ["Regional anesthesia of nerves, nerve plexuses or spinal cord", "Cooling with ice spray", "Applying an over-the-counter ointment", "Cooling with ice cubes"], "This is reserved for doctors.", "S. 11"],
        ["Which anesthesia may you use yourself as a piercer?", ["Over-the-counter products for external use from the pharmacy", "An injection of an anesthetic", "Opiates, if the client consents in writing", "Regional anesthesia of a single nerve"], "Every injection is reserved for doctors.", "S. 11"],
        ["Why do you work in a separate, quiet room?", ["For hygiene and to protect against stress factors", "Because the trade office requires it", "So that you can work faster", "Only because of how loud the autoclave is"], "Telephone, doorbell and people coming and going are disruptive.", "S. 12"],
        ["Case: The studio phone rings during the piercing. What do you do?", ["I let it ring and stay with the client", "I answer briefly and disinfect my hands afterwards", "I ask the client to wait a moment", "I answer it with my gloves on"], "Nothing may disturb the calm at this moment.", "S. 12"]
      ]
    },
    {
      titel: "Ice spray and lidocaine ointment",
      seite: "S. 13",
      inhalt: [
        { typ: "text", text: "First and foremost, the experienced piercer tries to take away the client’s fear and create a calm, harmonious environment. Ideally, the client is then free of fear and can be pierced without anesthesia." },
        { typ: "tabelle", kopf: [
          "Product",
          "Effect",
          "Note"
        ], zeilen: [["Ice spray", "The intense, brief cold numbs the nerve endings for a short time", "Takes effect immediately"], ["Lidocaine ointment (Xylocaine)", "Available over the counter at the pharmacy, for example as EMLA cream; well absorbed through mucous membranes (mouth, intimate area), also available as a spray", "Permitted (over the counter, external use), but not recommended by the Academy"]] },
        { typ: "achtung", text: "When using lidocaine, always allow time for it to take effect, point out side effects and rule out interactions with other medicines (for example beta blockers), especially in the mouth. You must ask the client about tolerance beforehand: in writing and once again verbally." }
      ],
      fragen: [
        ["What is the ideal case?", ["Taking away the client’s fear and piercing without anesthesia", "Cooling every client with ice spray", "Lidocaine ointment for every mucous membrane piercing", "Piercing as slowly as possible"], "Calm, harmonious environment.", "S. 13"],
        ["How does ice spray work?", ["Intense, brief cold numbs the nerve endings", "It numbs the spot for about an hour", "It disinfects and numbs at the same time", "It constricts the vessels so the spot doesn’t bleed"], "Takes effect immediately and wears off quickly.", "S. 13"],
        ["Where can you get lidocaine ointment (Xylocaine)?", ["At the pharmacy", "Only from wholesalers for doctors", "At the drugstore", "From specialist piercing suppliers"], "Lidocaine ointment is a medicinal product and only available at the pharmacy.", "S. 13"],
        ["What is the Piercing Akademie’s position on lidocaine ointment?", ["Permitted, but not recommended", "Recommended for all cartilage piercings", "Prohibited", "Mandatory for intimate piercings"], "The Academy relies on a calm atmosphere instead of anesthesia, because lidocaine carries a risk of side effects and interactions.", "Akademie"],
        ["What must you do before using lidocaine?", ["Ask the client about tolerance in writing and verbally", "Just wait for it to take effect; nothing else is needed", "Additionally cool the spot with ice spray first", "Call the client’s family doctor beforehand"], "Also consider side effects and interactions.", "S. 13"]
      ]
    },
    {
      titel: "Side effects and interactions of lidocaine",
      seite: "S. 14",
      inhalt: [
        { typ: "tabelle", kopf: [
          "Situation",
          "Possible side effects"
        ], zeilen: [["If ingested", "Dizziness, restlessness, gastrointestinal disorders, allergic reactions, rise in temperature"], ["On the skin", "in rare cases hypersensitivity reactions"], ["On mucous membranes", "occasionally swelling in the throat and larynx area, very rarely hoarseness"], ["Moderate overdose", "Tingling and numbness, metallic taste, dizziness, slight drowsiness, increased sensitivity to noise, ringing in the ears"], ["Severe overdose", "Effects on brain activity and circulation"]] },
        { typ: "liste", titel: "Interactions", punkte: [
          "Medicines that affect heart rhythm or heart rate (for example beta blockers) can increase or reduce the effect of lidocaine on the heart.",
          "Other anesthetics, some heart and blood pressure medicines and vasoconstricting substances such as adrenaline increase the effect. This raises the risk of side effects.",
          "Sedatives increase the side effects.",
          "Medicines for epilepsy reduce the effect.",
          "Details are given in the product’s package leaflet."
        ] },
        { typ: "praxis", text: "You don’t have to memorize a list of medicines. What matters is this: if a client reports taking medication and you cannot reliably clarify tolerance, you do without lidocaine." }
      ],
      fragen: [
        ["Which side effects occur with a moderate overdose?", ["Tingling, numbness, metallic taste, dizziness", "A rash all over the body with itching", "High blood pressure, racing heart and headache", "Severe tiredness lasting several days"], "Also ringing in the ears. With a severe overdose, effects on brain and circulation.", "S. 14"],
        ["What can lidocaine occasionally cause on mucous membranes?", ["Swelling in the throat and larynx area", "Discoloration of the mucous membrane", "Bleeding", "A nickel allergy"], "Very rarely hoarseness.", "S. 14"],
        ["What does a severe overdose cause?", ["Effects on brain activity and circulation", "Only slight tingling", "Longer numbness without risk", "Faster wound healing"], "That’s why the dose must be exact.", "S. 14"],
        ["Which medicines can lidocaine interact with dangerously?", ["With heart rhythm medicines, e.g. beta blockers", "With antibiotics such as penicillin or amoxicillin", "With vitamin and mineral supplements", "With the contraceptive pill and other hormones"], "Especially when used in the mouth.", "S. 14"],
        ["What do sedatives do together with lidocaine?", ["They increase the side effects", "They reduce the effect", "They cancel the numbing", "They have no influence"], "This is another reason to ask about all medication beforehand.", "S. 14"],
        ["Case: A client takes beta blockers and wants lidocaine ointment for a tongue piercing. What is correct?", ["I do without lidocaine because an interaction is possible", "I only use half the amount", "I apply it, because ointment isn’t absorbed in the mouth", "Beta blockers don’t matter with ointments"], "Interactions must be ruled out, especially in the mouth.", "S. 13–14"]
      ]
    },
    {
      titel: "Using lidocaine safely",
      seite: "S. 15",
      inhalt: [
        { typ: "schritte", punkte: [
          "The product must not get into the eyes or onto injured skin. If it does: rinse immediately with running water.",
          "Apply the ointment with a cotton swab before the procedure.",
          "Wait a few minutes until it takes full effect.",
          "When used in the mouth and throat, swallowing is impaired and the risk of bite injuries increases. Food can also be inhaled accidentally."
        ] },
        { typ: "achtung", text: "When used in the mouth, the product must not be swallowed." }
      ],
      fragen: [
        ["What do you do if lidocaine gets into the eye?", ["Rinse immediately with running water", "Dab with saline solution and wait", "Neutralize with disinfectant", "Cover the eye and keep working"], "Not into the eyes or onto injured skin.", "S. 15"],
        ["What do you use to apply lidocaine ointment?", ["A cotton swab", "Your gloved finger", "An alcohol swab", "Straight from the tube onto the spot"], "Then wait a few minutes.", "S. 15"],
        ["What is the danger of lidocaine in the mouth?", ["Bite injuries and accidental inhalation of food", "Discoloration of the teeth", "Permanent loss of the sense of taste", "Hypergranulation (“proud flesh”) on the tongue piercing"], "Swallowing is impaired.", "S. 15"],
        ["Can lidocaine be swallowed when used in the mouth?", ["No", "Yes, in small amounts", "Yes, if you drink water afterwards", "Only with sprays"], "That’s what the warning says.", "S. 15"]
      ]
    }
  ],
  uebung: [
    "Write three sentences you can use to calm an anxious client before the piercing.",
    "Write down the questions you use to check tolerance before using lidocaine.",
    "Explain to a client in two sentences why they might flinch briefly during the piercing and why the clamp holds the spot in place."
  ]
});
