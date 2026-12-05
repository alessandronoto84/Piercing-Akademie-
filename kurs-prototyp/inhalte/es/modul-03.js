/* Módulo 03 – Anatomía, piel y cicatrización de heridas (nuevo, sin capítulo propio en el libro del curso).
   Fundamentos como borrador (pendiente de revisión técnica); zonas de riesgo del libro del curso págs. 73, 89–92, 104; tiempos de cicatrización pág. 49; epitelización pág. 50. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 3,
  titel: "Anatomía, piel y cicatrización de heridas",
  quelle: "Nota de la Academia, con partes del libro del curso (págs. 48–50, 73, 89–92 y 104)",
  entwurf: true,
  ziel: "Entiendes qué tejidos atraviesa un canal de perforación, por qué el cartílago cicatriza más despacio que un lóbulo y dónde los vasos y los nervios suponen un riesgo.",
  lektionen: [
    {
      titel: "La estructura de la piel",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "La piel es el órgano más grande del ser humano. Está formada por tres capas, y un canal de perforación atraviesa las tres." },
        { typ: "tabelle", kopf: ["Capa", "Estructura", "Importancia al perforar"], zeilen: [
          ["Epidermis", "Capa más externa, queratinizada, sin vasos sanguíneos propios", "Barrera protectora frente a los gérmenes. Se desinfecta antes de perforar y, durante la cicatrización, vuelve a crecer desde el borde de la herida."],
          ["Dermis", "Tejido conjuntivo con vasos sanguíneos, nervios, raíces del pelo y glándulas", "Aquí sangra y duele la perforación. Aquí están los vasos que buscas con la linterna."],
          ["Hipodermis (tejido subcutáneo)", "Sobre todo tejido graso", "Amortigua. En zonas como el ombligo determina la longitud del canal de la perforación."]
        ] },
        { typ: "grafik", id: "haut" },
        { typ: "grafik", id: "haut3d" },
        { typ: "foto", id: "frei-haut-3d", text: "Representación tridimensional de las capas de la piel: epidermis, dermis e hipodermis con pelos, glándulas y vasos (rotulado en inglés)." },
        { typ: "merke", text: "Cuantas más capas y tejidos atraviese el canal de la perforación, más tiempo necesitará para cicatrizar." }
      ],
      fragen: [
        ["¿De cuántas capas está formada la piel?", ["Tres: epidermis, dermis, hipodermis", "Dos: epidermis y dermis", "Cuatro: capa córnea, epidermis, dermis, hipodermis", "Cinco, según los estratos de la epidermis"], "Epidermis, dermis, hipodermis.", "Entwurf"],
        ["¿Cómo se llama la capa más externa de la piel?", ["Epidermis", "Dermis", "Hipodermis", "Pericondrio (envoltura del cartílago)"], "Está queratinizada.", "Entwurf"],
        ["¿Qué capa de la piel contiene vasos sanguíneos y nervios?", ["La dermis", "La epidermis", "Solo la hipodermis", "La capa córnea"], "La epidermis no tiene vasos sanguíneos propios.", "Entwurf"],
        ["¿De qué está formada principalmente la hipodermis?", ["De tejido graso", "De cartílago", "De células córneas", "De fibras musculares"], "Amortigua.", "Entwurf"],
        ["¿Qué capas atraviesa un canal de perforación?", ["Las tres capas", "Solo la epidermis y la dermis", "Solo la epidermis", "La dermis y la hipodermis; la epidermis se desplaza"], "Atraviesa la epidermis, la dermis y la hipodermis (o el cartílago).", "Entwurf"]
      ]
    },
    {
      titel: "Cartílago, tejido blando y mucosa",
      seite: "S. 48–49",
      inhalt: [
        { typ: "text", text: "No todos los tejidos cicatrizan igual de rápido. Eso explica las grandes diferencias en los tiempos de cicatrización que indicas a tus clientes." },
        { typ: "tabelle", kopf: ["Tejido", "Ejemplos", "Tiempo de cicatrización"], zeilen: [
          ["Cartílago", "Pabellón auricular, tragus, helix, conch, aleta de la nariz", "al menos 3 meses"],
          ["Tejido blando", "Lóbulo, ceja, ombligo", "Lobe aprox. 2 meses, ceja aprox. 1 mes, ombligo aprox. 4 a 6 meses"],
          ["Mucosa", "Lengua, frenillo labial, zona íntima", "Lengua y frenillo labial aprox. 1 mes, zona íntima 2 a 3 meses"]
        ] },
        { typ: "grafik", id: "ohr" },
        { typ: "text", text: "El cartílago no tiene vasos sanguíneos propios. Por eso cicatriza despacio y es sensible a la irritación." },
        { typ: "achtung", text: "Nunca recomiendes Octenisept en piercings de cartílago: puede dañar las células del cartílago. Prontolind está permitido en cartílago." }
      ],
      fragen: [
        ["¿Por qué los piercings de cartílago cicatrizan más despacio que un lobe (lóbulo)?", ["El cartílago no tiene vasos sanguíneos propios", "El cartílago tiene una cantidad especialmente alta de nervios", "El cartílago es más fino que el lóbulo", "El cartílago se aplasta más al perforar"], "Sin vasos sanguíneos propios, cicatriza despacio.", "Entwurf"],
        ["¿Qué tiempo de cicatrización se aplica a los piercings de cartílago?", ["Al menos 3 meses", "Unas 4 a 6 semanas", "Unos 2 meses", "De 1 a 2 meses"], "Para comparar: lobe aprox. 2 meses.", "S. 49"],
        ["¿Qué piercings cicatrizan más rápido (aprox. 1 mes)?", ["Lengua, frenillo labial y ceja", "Lobe, helix y tragus", "Ombligo y pezón", "Conch, rook y daith"], "El cartílago necesita al menos 3 meses; el ombligo y el pezón, aún más.", "S. 49"],
        ["¿A qué tipo de tejido pertenece el helix?", ["Cartílago", "Tejido blando", "Mucosa", "Tejido graso"], "El helix está en el borde de la oreja, que es cartílago.", "S. 78"],
        ["¿A qué tipo de tejido pertenece el piercing de lengua?", ["Mucosa", "Cartílago", "Tejido blando sin mucosa", "Tejido conjuntivo de la piel"], "La mucosa cicatriza rápido.", "S. 49"],
        ["¿Por qué no recomiendas Octenisept en piercings de cartílago?", ["Puede dañar las células del cartílago", "Decolora el cartílago", "No actúa contra los gérmenes en el cartílago", "Provoca alergias al níquel en el cartílago"], "Prontolind está permitido en cartílago.", "S. 48"],
        ["¿Qué parte del pabellón auricular no contiene cartílago?", ["El lóbulo", "El tragus", "El anti-tragus", "El conch"], "El lóbulo es tejido blando y cicatriza más rápido.", "S. 49"]
      ]
    },
    {
      titel: "Zonas de riesgo en la cara",
      seite: "S. 89–92",
      inhalt: [
        { typ: "text", text: "En algunas zonas de la cara hay vasos y nervios importantes justo debajo de la piel." },
        { typ: "tabelle", kopf: ["Piercing", "Riesgo", "Regla"], zeilen: [
          ["Ceja", "Sobre los tercios interno y medio salen nervios y vasos (entumecimiento, sangrado)", "Perforar solo en el tercio externo de la ceja"],
          ["Cheek (mejilla)", "Arterias y nervios importantes, riesgo de desfiguración; pueden quedar hoyuelos", "Solo por piercers profesionales; recházalo si eres principiante"],
          ["Bridge (en horizontal sobre el dorso de la nariz, entre los ojos)", "Demasiado profundo: presión sobre vías nerviosas; demasiado superficial: expulsión", "Recházalo si eres principiante"],
          ["Labret vertical (en vertical a través del labio inferior)", "Desgarro o hundimiento permanente del labio", "Recházalo si eres principiante; no perforar en el bermellón (la parte roja del labio)"]
        ] },
        { typ: "grafik", id: "augenbraue" },
        { typ: "text", text: "Ceja: sobre los tercios interno y medio de la ceja salen del hueso nervios sensitivos y pequeños vasos. Una lesión puede causar entumecimiento, hormigueo o sensaciones anómalas permanentes en la frente y el párpado superior. En el tercio externo no hay puntos de salida importantes. Por eso solo perforas ahí." },
        { typ: "grafik", id: "wange" },
        { typ: "text", text: "Mejilla: por aquí pasan el nervio facial, que controla la mímica (una lesión puede paralizar partes de la cara), el conducto salival de la glándula parótida y la arteria facial. Un piercing de cheek se sitúa justo en medio de esta zona." },
        { typ: "merke", text: "La posición de nervios y vasos varía de una persona a otra. Los dibujos muestran dónde hay peligro, no dónde hay seguridad garantizada." },
        { typ: "praxis", text: "Decir que no a una petición arriesgada es profesional. Es mejor recomendar a un cliente un colega con experiencia que perforar algo que no dominas con seguridad." }
      ],
      fragen: [
        ["¿Dónde se puede perforar un piercing de ceja?", ["Solo en el tercio externo", "En el tercio interno, cerca de la nariz", "En el tercio medio, sobre la pupila", "En cualquier sitio, si se perfora superficialmente"], "Sobre los tercios interno y medio salen nervios y vasos; una lesión puede causar entumecimiento en la frente y el párpado superior.", "S. 89"],
        ["¿Qué puede causar una lesión de los nervios situados sobre los tercios interno y medio de la ceja?", ["Entumecimiento o sensaciones anómalas en la frente y el párpado superior", "Trastornos de la visión", "Salida de saliva por la herida", "Un desgarro del labio"], "Ahí salen nervios sensitivos.", "Ergänzung"],
        ["¿Por qué los principiantes rechazan el piercing de cheek?", ["Por ahí pasan arterias y nervios importantes y el conducto salival", "Solo se puede hacer con punch de biopsia", "Cicatriza más rápido que otros piercings", "Siempre requiere anestesia"], "Además, hay riesgo de desfiguración.", "S. 92"],
        ["¿Qué puede causar un bridge perforado demasiado profundo?", ["Presión sobre vías nerviosas", "Expulsión", "Entumecimiento de la lengua", "Un desgarro del labio"], "Si es demasiado superficial, se expulsa.", "S. 91"],
        ["¿Qué ocurre si un bridge se perfora con demasiado poca profundidad?", ["Se expulsa", "Presiona sobre vías nerviosas", "Atraviesa el hueso nasal", "Cicatriza especialmente rápido"], "Recházalo si eres principiante.", "S. 91"],
        ["¿Qué puede quedar de forma permanente tras un piercing de cheek?", ["Hoyuelos causados por la perforación", "Una decoloración de los dientes", "Un hundimiento del labio", "Un entumecimiento permanente de la lengua"], "Ficha técnica Cheek.", "S. 92"],
        ["Caso: Un cliente quiere un cheek y sería el primer piercing que haces en tu vida. ¿Qué haces?", ["Lo rechazo y le recomiendo un piercer con experiencia", "Lo perforo con la cánula más fina", "Lo perforo si firma", "Lo perforo a mano alzada para ser flexible"], "Recházalo si eres principiante.", "S. 92"]
      ]
    },
    {
      titel: "Reconocer vasos, evitar los cuerpos cavernosos",
      seite: "S. 73, 90, 104",
      inhalt: [
        { typ: "text", text: "Con una linterna de luz verde puedes, por ejemplo, iluminar la oreja por transparencia y así reconocer los vasos sanguíneos. La luz verde es la ideal porque en ella las venas se ven con más claridad. Nunca perfores a través de un vaso sanguíneo; de lo contrario, el cliente puede sangrar mucho." },
        { typ: "liste", titel: "Otras zonas en las que debes tener especial cuidado", punkte: [
          "Lengua: no lesionar el frenillo lingual (pág. 90).",
          "Pene: nunca perforar a través de los cuerpos cavernosos. Hay riesgo de daños graves, incluso de que el cliente muera desangrado (pág. 104)."
        ] },
        { typ: "merke", text: "Primero mirar, luego marcar, luego perforar. Quien revisa a fondo la zona antes evita la mayoría de las complicaciones." }
      ],
      fragen: [
        ["¿Qué luz te ayuda a reconocer los vasos sanguíneos de la oreja?", ["Luz verde", "Luz UV", "Flash blanco", "Luz infrarroja"], "Iluminas la oreja por transparencia con una linterna de luz verde.", "S. 73"],
        ["¿Por qué no perforas a través de un vaso sanguíneo?", ["De lo contrario, el cliente puede sangrar mucho", "La cánula se desafila", "La sangre emborrona la marca", "Los vasos cicatrizan peor que la piel"], "Reconocer los vasos antes.", "S. 73"],
        ["¿Qué no se debe lesionar en un piercing de lengua?", ["El frenillo lingual", "La punta de la lengua", "Las papilas gustativas del borde de la lengua", "El frenillo labial"], "Perforar de abajo hacia arriba.", "S. 90"],
        ["¿Qué puede ocurrir al perforar a través de los cuerpos cavernosos del pene?", ["Daños graves, incluso morir desangrado", "Solo un tiempo de cicatrización más largo", "Una alergia al níquel", "La expulsión de la joya"], "Totalmente desaconsejado.", "S. 104"]
      ]
    },
    {
      titel: "Las fases de la cicatrización de heridas",
      seite: "S. 50",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Un piercing nuevo es una herida. Cicatriza en fases que se solapan entre sí." },
        { typ: "schritte", punkte: [
          "Fase inflamatoria o de limpieza (primeros días): enrojecimiento, ligera hinchazón, calor y algo de secreción clara son normales. Por eso la joya inicial (la primera joya en el canal recién perforado) necesita longitud extra, es decir, una barra algo más larga (más en el módulo 6).",
          "Fase proliferativa o de granulación: un tejido nuevo, delicado y húmedo (tejido de granulación) rellena el canal de la perforación.",
          "Epitelización (fase de regeneración): desde el borde de la herida crece epidermis nueva (epitelio) que cubre la herida; debajo, el tejido de granulación se convierte en tejido cicatricial firme. La herida se hace cada vez más pequeña."
        ] },
        { typ: "grafik", id: "wundheilung" },
        { typ: "grafik", id: "lobe3d" },
        { typ: "merke", text: "Bueno saberlo: un canal de perforación es una herida larga y estrecha que tiene que cicatrizar en toda su longitud. De ahí los largos tiempos de cicatrización del módulo 10." },
        { typ: "achtung", text: "Si la epitelización no comienza, el cliente debe acudir al médico pasados entre 10 y 14 días." }
      ],
      fragen: [
        ["¿Qué es normal en los primeros días tras la perforación?", ["Ligero enrojecimiento, hinchazón, calor y algo de secreción clara", "Pus amarillo y fiebre", "Un enrojecimiento que se extiende por todo el pabellón auricular", "Ausencia total de dolor y nada de hinchazón"], "Fase inflamatoria o de limpieza.", "Entwurf"],
        ["¿Por qué la joya inicial (la primera joya en el canal recién perforado) necesita longitud extra, es decir, una barra algo más larga?", ["Porque el canal recién perforado puede hincharse", "Para que el cliente pueda cambiar la joya más fácilmente", "Para que el canal de la perforación se dilate", "Porque las barras cortas se expulsan antes"], "Unos 4 mm de longitud extra.", "S. 74"],
        ["¿Cómo se llama el tejido nuevo y delicado del canal de la perforación?", ["Tejido de granulación", "Tejido epitelial", "Tejido cicatricial", "Tejido cartilaginoso"], "Más tarde se convierte en tejido cicatricial.", "S. 50"],
        ["¿Qué es la epitelización?", ["Crece epidermis nueva desde el borde de la herida y esta se hace más pequeña", "La fase inflamatoria con enrojecimiento y secreción", "La formación de hipergranulación", "La joya incrustándose en el tejido"], "También se llama fase de regeneración.", "S. 50"],
        ["¿Cuándo debe ir el cliente al médico si no hay epitelización?", ["Pasados entre 10 y 14 días", "Pasados entre 3 y 4 días", "Pasadas entre 4 y 6 semanas", "No antes de 3 meses"], "Si pasados entre 10 y 14 días no hay epitelización, algo va mal en la cicatrización. Debe valorarlo un médico.", "S. 50"],
        ["¿De qué está revestido por dentro un canal de perforación ya cicatrizado?", ["De epidermis (epitelio)", "De cartílago", "De tejido de granulación", "De tejido graso"], "La epidermis crece desde el borde hacia el interior del canal.", "S. 50"]
      ]
    },
    {
      titel: "Quién cicatriza peor",
      seite: "S. 50",
      inhalt: [
        { typ: "text", text: "Los fumadores, las personas con un consumo elevado de alcohol y los diabéticos forman parte de los grupos de riesgo: en ellos, las complicaciones en el proceso de cicatrización aparecen antes. La diabetes, sobre todo, retrasa la cicatrización y aumenta el riesgo de infección." },
        { typ: "text", text: "Si un piercing sangra una y otra vez, la causa suele ser un medicamento anticoagulante (por ejemplo, AAS) o un trastorno de la coagulación. En ese caso, hay que acudir al médico." },
        { typ: "praxis", text: "El formulario de consentimiento pregunta por enfermedades y medicamentos. Lee esos datos antes de perforar, no después, y habla abiertamente de los factores de riesgo." }
      ],
      fragen: [
        ["¿Qué grupos tienen un mayor riesgo de complicaciones en la cicatrización?", ["Fumadores, personas que beben mucho alcohol y diabéticos", "Deportistas y personas con piel seca", "Personas con fiebre del heno", "Personas menores de 25 años"], "En ellos, las complicaciones aparecen antes.", "S. 50"],
        ["¿Qué suele haber detrás cuando un piercing sangra una y otra vez?", ["Un medicamento anticoagulante como el AAS o un trastorno de la coagulación", "Una alergia al níquel o una alergia de contacto", "Una joya demasiado corta, sin longitud extra", "El cuidado diario con solución salina"], "En ese caso, acudir al médico.", "Ergänzung"],
        ["Caso: Un cliente indica que tiene diabetes. ¿Qué es lo correcto?", ["Le informo del mayor riesgo en la cicatrización antes de perforar", "Solo perforo con titanio; así no hay riesgo", "La diabetes no influye en el piercing", "Duplico la longitud extra"], "Los diabéticos forman parte de los grupos de riesgo.", "S. 50"]
      ]
    }
  ],
  uebung: [
    "Dibuja un corte transversal de la piel con las tres capas y un canal de perforación.",
    "Clasifica diez piercings del módulo 8 según el tipo de tejido: cartílago, tejido blando o mucosa.",
    "Practica con una linterna a reconocer los vasos sanguíneos de tu propia oreja."
  ]
});
