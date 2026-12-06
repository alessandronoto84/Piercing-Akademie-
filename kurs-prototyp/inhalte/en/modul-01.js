/* Module 01 – The profession and its history. Source: course book ch. 2 (pp. 3–6).
   Structure of each lesson: inhalt (explanation) and fragen (mandatory questions after the explanation).
   Question format: [question, [correct answer, wrong, wrong], explanation, page]; the correct answer comes first, the course shuffles them.
   Content types: text, liste, merke, achtung, ergaenzung, praxis, schritte, tabelle, datenblatt (see kurs.js). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 1,
  titel: "The profession and its history",
  quelle: "Course book ch. 2, pp. 3–6",
  ziel: "You know what piercing is, where it comes from, how piercings are done professionally today and why the ear-piercing gun has no place in the studio.",
  lektionen: [
    {
      titel: "What piercing is",
      seite: "S. 3",
      inhalt: [
        { typ: "text", text: "The word “piercing” simply means a hole in the skin. Many people wrongly equate it with the jewelry. What it actually refers to, however, is the act of piercing itself." },
        { typ: "text", text: "Piercing is a form of body modding or body art. Rings, bars and other pieces of jewelry are attached to various parts of the body by passing the jewelry through the skin and the underlying fatty or cartilage tissue." },
        { typ: "praxis", text: "Clients often ask for “a piercing” and mean a particular piece of jewelry. Always clarify both in the consultation: the spot that will be pierced and the jewelry that is to go into it." }
      ],
      fragen: [
        ["What does the word “piercing” mean?", ["A hole in the skin (the act of piercing itself)", "The piece of jewelry in the piercing channel", "The healing process after the piercing", "The first jewelry after the piercing"], "It is often wrongly equated with the jewelry.", "S. 3"],
        ["Which form of body art does piercing belong to?", ["Body modding", "Scarification", "Tattooing", "Permanent make-up"], "Piercing is a form of body modding or body art.", "S. 3"],
        ["Through which tissue is the jewelry passed when piercing?", ["Through the skin and the underlying fatty or cartilage tissue", "Only through the epidermis, without deeper layers", "Through skin and muscle tissue", "Only through cartilage, never through fatty tissue"], "Depending on the spot, through skin and fatty tissue (for example the earlobe) or through skin and cartilage (for example the rim of the ear).", "S. 3"]
      ]
    },
    {
      titel: "A short look at history",
      seite: "S. 3–4",
      inhalt: [
        { typ: "text", text: "Piercings have existed for thousands of years and in almost all cultures, as an initiation rite (a ritual of acceptance into a group) or as adornment. With them, people wanted to show that they belonged to a group and at the same time stand out from it." },
        { typ: "text", text: "Whether with tattoos, piercings, scarifications (decorative scars), hairstyles or clothing: every person has their own way of expressing themselves." },
        { typ: "merke", text: "Good to know: even the famous gold mask of the Egyptian pharaoh Tutankhamun shows pierced ears." }
      ],
      fragen: [
        ["How long have piercings existed?", ["For thousands of years, in almost all cultures", "Only since the punk movement of the 1970s", "Since the Middle Ages, only in Europe", "For about 100 years"], "Piercings are a universal phenomenon.", "S. 4"],
        ["What purpose did piercings serve in many cultures?", ["As an initiation rite or as adornment", "Mainly as a cure for diseases", "Only as a mark for slaves", "Only as a means of payment"], "Piercings are found in almost all cultures.", "S. 4"],
        ["Why did people adorn themselves from early on?", ["To show belonging and stand out at the same time", "Mainly for medical reasons", "Chiefly as protection against disease", "Only to hide their social rank"], "Every person has their own way of expressing themselves.", "S. 4"]
      ]
    },
    {
      titel: "How piercings are done today",
      seite: "S. 5",
      inhalt: [
        { typ: "text", text: "Today we pierce with a so-called IV cannula (catheter needle, “Braunüle”). The needle sits inside a plastic sheath." },
        { typ: "grafik", id: "kanuele" },
        { typ: "schritte", punkte: [
          "The needle is pushed through the skin together with the plastic sheath.",
          "The needle is pulled out and immediately disposed of properly in the sharps container, a puncture-proof container for used needles.",
          "The colored hub of the cannula is cut off with scissors (more on this in Module 9).",
          "Only the plastic sheath (the tube) remains in the piercing channel.",
          "The jewelry is inserted only 2–3 mm into the tube and then pushes it ahead through the piercing channel."
        ] },
        { typ: "achtung", text: "Push, never pull. When pulling, the risk of the jewelry slipping out during insertion is too great." },
        { typ: "praxis", text: "The tube protects the fresh piercing channel. If you push cleanly, the jewelry slides in without additional pain. Have the client breathe out while you do it." }
      ],
      fragen: [
        ["What are piercings professionally done with today?", ["With an IV cannula (“Braunüle”)", "With an ear-piercing gun with a disposable cartridge", "With a solid piercing needle without a sheath", "With a biopsy punch for every piercing"], "The needle sits inside a plastic sheath.", "S. 5"],
        ["What is a “Braunüle”?", ["An IV cannula: a steel needle in a plastic sheath", "A clamp for holding the skin", "A container for used needles", "A sterile disposable syringe with a steel needle"], "“Braunüle” is another name for the IV cannula.", "S. 5"],
        ["What happens to the needle after piercing?", ["It is pulled out and immediately disposed of in the sharps container", "It stays in the plastic sheath until the jewelry is in place", "It is put back into its protective cap and disposed of later", "It is disinfected and used for the second piercing"], "Proper disposal in the sharps container.", "S. 5"],
        ["What remains in the piercing channel after piercing?", ["The plastic sheath (the tube)", "The steel needle", "The needle together with the sheath", "Nothing, the channel stays empty"], "The jewelry is inserted into the tube.", "S. 5"],
        ["How do you get the jewelry into the piercing channel?", ["I push it through the tube", "I pull it along behind the tube", "I twist it in without the tube", "I insert it over the steel needle still in place"], "Push, don’t pull.", "S. 5"],
        ["Why is the jewelry not pulled?", ["The risk of it slipping out would be too great", "Pulling creates friction that scratches the jewelry", "When pulling, the tube always gets stuck", "Pulling is only allowed with rings"], "That is why the rule is: push, never pull.", "S. 5"]
      ]
    },
    {
      titel: "Hygiene, aftercare and healing",
      seite: "S. 5–6",
      inhalt: [
        { typ: "text", text: "Adequate hygiene must be ensured during piercing and aftercare, otherwise the piercing can become inflamed. The piercing room must be as clean as an operating room in a hospital: thoroughly cleaned and disinfected. Everything that touches the piercing channel is sterile, including the instruments." },
        { typ: "text", text: "You must always inform the client about proper aftercare and healing times. For about two weeks, the client should clean the fresh piercing themselves two to three times a day with a suitable product, for example saline solution, Prontolind or Octenisept." },
        { typ: "achtung", text: "Never recommend Octenisept for cartilage piercings; it can damage cartilage cells. Prontolind, on the other hand, may also be recommended for cartilage piercings. For cartilage piercings, no tap water on the wound until fully healed: for rinsing use only sterile saline solution, from the first day (more in module 10)." },
        { typ: "text", text: "The jewelry must not be changed for up to several months after piercing. Changing it too early can disrupt healing and trigger infections." }
      ],
      fragen: [
        ["How clean must the piercing room be?", ["As clean as an operating room: cleaned and disinfected; whatever touches the piercing channel is sterile", "Like a beauty salon: clean, but without disinfection", "The whole room is sterilized before every client", "Only the treatment couch has to be clean"], "A room cannot be sterilized, but it can be thoroughly cleaned and disinfected.", "S. 5"],
        ["Roughly how long should a fresh piercing be cleaned?", ["About 2 weeks, 2 to 3 times a day", "About 2 weeks, once a day", "Until fully healed, every hour", "For 3 days, 5 times a day"], "By the client themselves, with a suitable product.", "S. 6"],
        ["Which aftercare product must never be recommended for cartilage piercings?", ["Octenisept", "Prontolind", "Saline solution", "Sterile saline solution from a spray bottle"], "Octenisept can damage cartilage cells. Prontolind is allowed on cartilage.", "S. 6"],
        ["For how long must the jewelry not be changed after piercing?", ["Up to several months, until fully healed", "About 2 weeks, until aftercare ends", "Until the redness has gone", "Only for the first 3 days"], "An early change can trigger infections.", "S. 6"],
        ["Case: A client with a fresh helix (a piercing in the rim of the ear, i.e. in cartilage) asks whether she can use Octenisept for aftercare. What do you answer?", ["No, not on cartilage; I recommend saline solution or Prontolind", "Yes, diluted it is suitable for cartilage", "Yes, if she only uses it in the evening", "Yes, but only in the first week"], "Octenisept can damage cartilage cells. Prontolind is allowed.", "S. 6"]
      ]
    },
    {
      titel: "Why no ear-piercing gun",
      seite: "S. 6",
      inhalt: [
        { typ: "text", text: "To this day, jewellers offer ear or nose piercings that are shot with an ear-piercing gun. As a matter of principle, this should be avoided." },
        { typ: "liste", titel: "The reasons", punkte: [
          "With this technique, the skin tissue can tear, and cartilage can even shatter.",
          "The guns cannot be fully sterilized.",
          "When the gun is fired, germs are spread through the room.",
          "Depending on the material, the initial jewelry used (the first jewelry in the fresh piercing channel) ranges from unsuitable to dangerous for the client."
        ] },
        { typ: "grafik", id: "pistole", titel: "Gun or cannula: what happens in the tissue" },
        { typ: "text", text: "The gun’s stud is blunt and is forced through the tissue by spring pressure. The tissue is crushed instead of cut; this means more swelling and slower healing. In addition, the stud is short and sits tight, so there is no room for swelling. The cannula cuts a smooth channel with its sharp bevel, comes sterile-packed and is used only once." },
        { typ: "praxis", text: "If a client comes to you with a gun-pierced earlobe that won’t heal, explain objectively why the method is unsuitable and advise them on aftercare. There is no need to badmouth colleagues; the facts are enough." }
      ],
      fragen: [
        ["Why does the ear-piercing gun have no place in the studio?", ["Tissue can tear, and it cannot be fully sterilized", "It is expressly prohibited by law in Germany", "It only works on the earlobe, not on cartilage", "It can only be loaded with steel jewelry"], "On top of that, the initial jewelry is unsuitable.", "S. 6"],
        ["What can happen to cartilage when a gun is used?", ["It can shatter", "It can deform and become softer", "It calcifies at the piercing site", "It immediately forms hypergranulation"], "Skin tissue can tear, cartilage can shatter.", "S. 6"],
        ["What happens to germs when the gun is fired?", ["They are spread through the room", "They are killed by the frictional heat", "They stay on the disposable cartridge", "They are sealed in by the ear stud"], "In addition, the gun cannot be fully sterilized.", "S. 6"],
        ["What is true of the initial jewelry used in ear-piercing guns?", ["Depending on the material, it ranges from unsuitable to dangerous", "It is always made of high-quality titanium", "It is especially long so the swelling has room", "It is sterilized before every shot"], "The studs are often made of unsuitable material and are too short.", "S. 6"],
        ["Why does a gun-pierced ear often heal more slowly?", ["The blunt stud crushes the tissue instead of cutting it", "The stud is too long and moves too much", "The gun cools the tissue too much", "The hole is shot too large"], "Crushed tissue swells more. The cannula cuts a smooth channel.", "Ergänzung"]
      ]
    },
    {
      titel: "Preparing the client",
      seite: "S. 6",
      inhalt: [
        { typ: "text", text: "Before the piercing, the client must not consume alcohol or drugs for two days (48 hours), caffeine for 24 hours, or blood-thinning agents such as aspirin/ASA for 10 days. These substances can affect circulation and blood clotting." },
        { typ: "text", text: "The client must not stop taking prescribed blood thinners (for example Marcumar or Xarelto) on their own. Anyone taking such medication must clear the piercing with their doctor beforehand. If in doubt, do not pierce." },
        { typ: "merke", text: "Good to know: a single ASA tablet keeps working for about 7 to 10 days. That is why the longer period applies to ASA." },
        { typ: "praxis", text: "Tell clients this when they book the appointment. That way the client arrives prepared and you don’t have to send anyone home again." }
      ],
      fragen: [
        ["What should the client avoid before the piercing?", ["Alcohol, drugs, caffeine and blood-thinning agents", "Alcohol and sport; caffeine is allowed", "Only alcohol and drugs", "Solid food and drinks"], "Alcohol and drugs for 2 days, caffeine for 24 hours, blood-thinning agents such as ASA for 10 days beforehand. They affect circulation and blood clotting.", "S. 6"],
        ["Which of these is a blood thinner?", ["Aspirin (ASA)", "Paracetamol", "Magnesium", "Vitamin C"], "Blood thinners impair clotting.", "S. 6"],
        ["How long before the piercing should the client avoid caffeine?", ["24 hours", "2 hours", "48 hours", "1 week"], "Alcohol and drugs are avoided for 2 days beforehand, blood-thinning agents such as ASA for 10 days.", "S. 6"],
        ["Case: A client takes a blood thinner prescribed by his doctor every day. What do you do?", ["He clears the piercing with his doctor first; if in doubt, I don’t pierce", "He simply stops taking it a few days before the appointment", "I pierce with a thinner cannula so it bleeds less", "I pierce as usual and apply pressure a little longer afterwards"], "Never stop prescribed medication on your own.", "Ergänzung"]
      ]
    }
  ],
  uebung: [
    "Explain to a friend in two sentences what the word “piercing” means.",
    "List three reasons why no ear-piercing gun is used in the studio.",
    "Write down what a client should avoid before the appointment and for how long."
  ]
});
