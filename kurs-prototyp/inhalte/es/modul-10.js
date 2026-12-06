/* Módulo 10 – Cuidados y trastornos de la cicatrización. Fuente: libro del curso cap. 6 (págs. 48–51). Corrección: «Octenisept» en lugar de «Octinesept».
   Las preguntas sobre los tiempos de cicatrización las genera además werkzeuge/fragen-erzeugen.js (fragen-generiert.js). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 10,
  titel: "Cuidados y trastornos de la cicatrización",
  quelle: "Libro del curso cap. 6, págs. 48–51",
  ziel: "Das las instrucciones de cuidado correctas, conoces los tiempos de cicatrización y reconoces los trastornos de la cicatrización antes de que se conviertan en un problema.",
  lektionen: [
    {
      titel: "Explicar los cuidados",
      seite: "S. 48",
      inhalt: [
        { typ: "text", text: "Después de perforar, es imprescindible que el propio cliente trate y cuide correctamente el piercing para que la cicatrización transcurra de la mejor manera posible. Por eso, en todos los casos debes explicarle al cliente cómo tratar y cuidar el piercing recién hecho." },
        { typ: "liste", titel: "Lo que le explicas al cliente", punkte: [
          "Lavarse bien las manos antes de cada contacto.",
          "No girar ni mover la joya sin necesidad.",
          "Durante unas 2 semanas, limpiar 2 o 3 veces al día con el producto de cuidado entregado (cuál, lo ves en la lección siguiente).",
          "En los piercings de cartílago (por ejemplo, hélix, trago, conch, rook, ala de la nariz), hasta la cicatrización nada de agua del grifo en la herida: para enjuagar, solo solución salina estéril; Prontolind sigue permitido. Desde el primer día. En la ducha, no dirigir el chorro directamente al piercing; después enjuagarlo con solución salina estéril y secarlo a toques.",
          "No dormir sobre el piercing recién hecho; evitar presión y roce (ropa, pelo, auriculares, teléfono).",
          "Durante la cicatrización, en lo posible no bañarse, no nadar y no ir a la sauna ni al solárium; si no se puede evitar nadar, usar un apósito impermeable.",
          "Tras piercings de lengua y labio: cubitos de hielo (por ejemplo, de infusión de manzanilla) contra la hinchazón; durante la cicatrización, en lo posible no fumar ni beber alcohol.",
          "En ombligo y pezón: proteger con un apósito nuevo los primeros 3 días, sobre todo del roce de la ropa.",
          "Después de las 2 semanas y hasta la cicatrización completa: una vez al día enjuagar con agua limpia en la ducha o rociar con solución salina y secar con papel desechable (en los piercings de cartílago, solo solución salina estéril; ver arriba). Seguir sin girar ni cambiar la joya. En la boca, el Chlorhexamed se deja tras las 2 semanas; después, el cliente se enjuaga tras comer con agua o con un enjuague bucal sin alcohol.",
          "Cambiar la joya solo cuando haya cicatrizado por completo.",
          "Ir al médico de inmediato si hay fiebre, enrojecimiento que se extiende, hinchazón o dolor fuertes o en aumento, pus, o si en un piercing de cartílago de la oreja todo el pabellón se pone caliente y rojo. No quitar la joya uno mismo: lo decide el médico."
        ] },
        { typ: "merke", text: "Entrega al cliente en el momento el producto de cuidado adecuado y las instrucciones de cuidado por escrito. La plantilla «Instrucciones de cuidado» de la sección de plantillas contiene todos los puntos anteriores, lista para imprimir." }
      ],
      fragen: [
        ["¿Quién cuida el piercing recién hecho después de la perforación?", ["El propio cliente", "El piercer, en citas diarias", "El médico de cabecera", "Nadie, se cura solo"], "Por eso hay que darle instrucciones precisas.", "S. 48"],
        ["¿Cuál es la mejor forma de transmitir las instrucciones de cuidado?", ["De palabra y además por escrito, con el producto de cuidado", "Solo de palabra, para que el cliente escuche", "Solo por redes sociales", "Solo en la cita de control"], "Como en el procedimiento, pasos 24 y 25.", "S. 48"],
        ["Una clienta con un piercing helix recién hecho pregunta si puede enjuagarlo en la ducha. ¿Qué le dices?", ["No dirigir el chorro directamente al piercing; después enjuagar con solución salina estéril y secar a toques", "Sí, el agua del grifo basta desde el primer día", "Sí, con agua del grifo después de las 2 primeras semanas", "No, hasta la cicatrización no puede ducharse"], "En los piercings de cartílago, nada de agua del grifo en la herida hasta la cicatrización, desde el primer día. Para enjuagar, solo solución salina estéril; Prontolind sigue permitido.", "Ergänzung"]
      ]
    },
    {
      titel: "Los productos de cuidado adecuados",
      seite: "S. 48",
      inhalt: [
        { typ: "text", text: "Prontolind es un producto de cuidado listo para usar con el principio activo polihexanida; existe como solución, espray o gel, por ejemplo en tiendas de piercing." },
        { typ: "tabelle", kopf: ["Producto de cuidado", "Uso"], zeilen: [
          ["Prontolind (polihexanida)", "Adecuado para todos los piercings, también para cartílago"],
          ["Octenisept (octenidina)", "No aplicar en cartílago: puede dañar las células del cartílago"],
          ["Solución salina estéril", "Adecuada para todos los piercings; en los piercings de cartílago, la única opción para enjuagar, nada de agua del grifo"],
          ["Chlorhexamed (clorhexidina)", "Para la zona de la boca; solo unos pocos días hasta unas 2 semanas, un uso más prolongado puede manchar los dientes y la lengua"]
        ] },
        { typ: "praxis", text: "Antes de recomendar algo, pregunta siempre dónde está el piercing. En el cartílago, la solución salina estéril y Prontolind son la opción correcta; Octenisept, nunca. Y hasta la cicatrización nada de agua del grifo en la herida, desde el primer día." }
      ],
      fragen: [
        ["¿Qué producto de cuidado no recomiendas nunca para un piercing de cartílago?", ["Octenisept", "Prontolind", "Solución salina", "Ninguno, todos están permitidos en el cartílago"], "Octenisept puede dañar las células del cartílago. En el cartílago usas solución salina o Prontolind.", "S. 48"],
        ["¿Qué producto de cuidado recomiendas para la zona de la boca?", ["Chlorhexamed", "Octenisept", "Aceite de árbol de té puro", "Gel Tyrosur"], "Chlorhexamed es un enjuague bucal con clorhexidina y está pensado para la mucosa oral.", "S. 48"],
        ["Caso: un cliente con un piercing conch recién hecho pregunta por Prontolind. ¿Qué le respondes?", ["Sí, Prontolind también puede usarse en el cartílago", "No, en el cartílago solo Octenisept", "No, en el cartílago ningún producto de cuidado", "Solo diluido con agua del grifo"], "Prontolind (polihexanida) está permitido en el cartílago; Octenisept, no.", "S. 48"]
      ]
    },
    {
      titel: "Tiempos de cicatrización",
      seite: "S. 49",
      inhalt: [
        { typ: "text", text: "Cada persona cicatriza de forma distinta, y algunas circunstancias influyen en el tiempo de cicatrización. Los tiempos siguientes son valores orientativos cuando el piercing cicatriza de forma óptima y sin complicaciones." },
        { typ: "tabelle", kopf: ["Piercing", "Tiempo de cicatrización"], zeilen: [
          ["Piercings de cartílago", "al menos 3 meses"], ["Lobe", "aprox. 2 meses"], ["Ombligo", "aprox. 4 a 6 meses"], ["Labret", "aprox. 1 a 2 meses"], ["Medusa, Monroe, Madonna", "como el labret, aprox. 1 a 2 meses"], ["Frenillo labial", "aprox. 1 mes"], ["Lengua", "aprox. 1 mes"], ["Pezón", "3 a 12 meses"], ["Ceja", "aprox. 1 mes"], ["Septum", "aprox. 2 a 3 meses"], ["Nostril", "aprox. 3 a 6 meses (como el cartílago: al menos 3 meses)"], ["Surface", "6 a 12 meses, a menudo más"], ["Genital", "2 a 3 meses (excepciones: Frenulum más rápido, unos 1 a 2 meses; Christina y Pubic más lentos, como surface 6 a 12 meses)"]
        ] },
        { typ: "diagramm", titel: "Comparación de tiempos de cicatrización", einheit: "Meses, valores orientativos con cicatrización sin complicaciones", max: 12, schritt: 1,
          alt: "Gráfico de barras de los tiempos de cicatrización en meses: lengua, frenillo labial y ceja aprox. 1, labret 1 a 2, lobe aprox. 2, septum 2 a 3, genital 2 a 3, cartílago al menos 3, nostril 3 a 6, ombligo 4 a 6, surface 6 a 12, pezón 3 a 12 meses.",
          text: "Oscuro: valor orientativo o límite inferior; claro: rango. La lengua, el frenillo labial y la ceja cicatrizan más rápido; el cartílago, el ombligo, el surface y el pezón son los que más tardan.",
          zeilen: [["Lengua", 1, null, false, "aprox. 1"], ["Frenillo labial", 1, null, false, "aprox. 1"], ["Ceja", 1, null, false, "aprox. 1"], ["Labret", 1, 2, false, "1–2"], ["Lobe", 2, null, false, "aprox. 2"], ["Septum", 2, 3, false, "2–3"], ["Genital", 2, 3, false, "2–3"], ["Cartílago", 3, null, true, "al menos 3"], ["Nostril", 3, 6, false, "3–6"], ["Ombligo", 4, 6, false, "4–6"], ["Surface", 6, 12, false, "6–12"], ["Pezón", 3, 12, false, "3–12"]] },
        { typ: "ergaenzung", text: "Dile al cliente el tiempo de la tabla y añade: en algunas personas tarda más. Los datos de las fuentes varían mucho; la Academia elige siempre el término medio más prudente. Mejor esperar demasiado que cambiar demasiado pronto." },
        { typ: "achtung", text: "La joya solo puede cambiarse cuando el piercing haya cicatrizado por completo; de lo contrario, existe riesgo de complicaciones como una infección. Las excepciones son acortar la joya inicial (por ejemplo, en la lengua tras 10 a 14 días; el procedimiento está en la ficha técnica Lengua del módulo 8) y un cambio por complicaciones: solo lo hace el piercer, en condiciones estériles y con material apto como joya inicial." }
      ],
      fragen: [
        ["¿Los tiempos de cicatrización son garantías fijas?", ["No, son valores orientativos con cicatrización óptima", "Sí, para adultos sanos", "Sí, si se siguen los cuidados", "Solo con joyas de PTFE"], "Cada persona cicatriza de forma distinta.", "S. 49"],
        ["¿Cuándo puede cambiarse la joya?", ["Solo tras la cicatrización completa", "A las 2 semanas, cuando terminan los cuidados", "Cuando ha bajado la hinchazón", "A las 4 semanas en todos los piercings"], "De lo contrario, hay riesgo de infección.", "S. 49"],
        ["¿Qué piercing tiene el mayor rango en el tiempo de cicatrización?", ["Pezón, 3 a 12 meses", "Ombligo, 4 a 6 meses", "Genital, 2 a 3 meses", "Labret, 1 a 2 meses"], "Ver gráfico.", "S. 49"],
        ["Caso: una clienta quiere cambiar la joya de su piercing helix de 4 semanas por un aro. ¿Qué le aconsejas?", ["Esperar: el cartílago necesita al menos 3 meses", "Cambiarlo está bien si ya no está rojo", "Cambiarlo, pero solo por titanio", "Cambiarlo a las 6 semanas"], "Cambiar solo tras la cicatrización completa.", "S. 49"]
      ]
    },
    {
      titel: "Falta de epitelización y sangrado posterior",
      seite: "S. 50",
      inhalt: [
        { typ: "tabelle", kopf: ["Trastorno", "Qué hacer"], zeilen: [
          ["Falta de epitelización", "Epitelización significa: desde el borde de la herida crece piel nueva sobre ella y la herida se hace más pequeña. Si no ocurre, acudir a un médico pasados entre 10 y 14 días."],
          ["Sangrado posterior", "Si el sangrado no para, acudir a un médico. Posibles causas: diabetes, debilidad del tejido conjuntivo, un trastorno de la coagulación (hemofilia) o medicamentos anticoagulantes."]
        ] }
      ],
      fragen: [
        ["¿Qué puede causar un sangrado posterior persistente?", ["Diabetes, debilidad del tejido conjuntivo o un trastorno de la coagulación", "Una alergia al níquel o de contacto", "El cuidado diario con solución salina", "Demasiada longitud extra en la joya inicial"], "En ese caso, acudir a un médico.", "S. 50"],
        ["¿Qué ocurre en la epitelización?", ["Desde el borde de la herida crece piel nueva y la herida se hace más pequeña", "El tejido de granulación prolifera fuera del canal", "El cartílago se regenera", "Comienza la fase inflamatoria"], "Si no ocurre en 10 a 14 días, envías al cliente al médico.", "S. 50"]
      ]
    },
    {
      titel: "Inflamaciones",
      seite: "S. 50",
      inhalt: [
        { typ: "text", text: "Si un piercing se inflama y supura, hay que actuar. Normalmente han entrado en la herida gérmenes o sustancias extrañas, por ejemplo del pelo." },
        { typ: "foto", id: "frei-staph", text: "Staphylococcus aureus, muy ampliado: un causante frecuente de infecciones de la piel y de heridas." },
        { typ: "liste", punkte: [
          "El pus debe poder drenar; de lo contrario, existe riesgo de septicemia.",
          "Limpiar a diario.",
          "Los remedios caseros como la manzanilla, el aceite de árbol de té o la miel de manuka no están demostrados con seguridad. El aceite de árbol de té, solo diluido: puede provocar alergias de contacto.",
          "La pomada «Tyrosur» de la farmacia puede ayudar mucho; recomiéndale al cliente que la compre. Si en unos días no mejora, envíalo al médico."
        ] },
        { typ: "ergaenzung", text: "Si hay fiebre, enrojecimiento que se extiende o dolor intenso o creciente, envía al cliente de inmediato al médico." },
        { typ: "merke", text: "Los fumadores, las personas con un consumo elevado de alcohol y los diabéticos pertenecen a los grupos de riesgo; en ellos las complicaciones aparecen antes." }
      ],
      fragen: [
        ["¿Cuál suele ser la causa de una inflamación?", ["Gérmenes o sustancias extrañas en la herida", "Demasiada longitud extra", "La solución salina", "Una joya inicial de PTFE"], "Por ejemplo, del pelo.", "S. 50"],
        ["¿Qué riesgo hay si el pus no puede drenar?", ["Una septicemia", "Una alergia al níquel", "Hipergranulación", "Una cicatrización más rápida"], "El pus debe poder drenar.", "S. 50"],
        ["¿Qué aconsejas ante una inflamación leve?", ["Limpiar a diario y pomada Tyrosur de la farmacia; si no mejora, al médico", "Quitar la joya para que la herida se cierre rápido", "Aplicar aceite de árbol de té sin diluir", "No hacer nada, una inflamación siempre se cura sola"], "El pus tiene que poder salir. Con fiebre o enrojecimiento que se extiende, el cliente va de inmediato al médico.", "S. 50"],
        ["¿Qué se puede decir de remedios caseros como la manzanilla, el aceite de árbol de té o la miel de manuka?", ["Su efecto no está demostrado con seguridad; lo importante es limpiar a diario", "Funcionan mejor que cualquier producto de farmacia", "El aceite de árbol de té funciona mejor sin diluir", "Si hay fiebre, sustituyen la visita al médico"], "El aceite de árbol de té, solo diluido: puede provocar alergias de contacto. Si hay fiebre o enrojecimiento que se extiende, el cliente va al médico.", "S. 50"],
        ["Caso: un cliente llama; el piercing está muy enrojecido y tiene fiebre. ¿Qué haces?", ["Lo envío de inmediato al médico", "Le recomiendo aceite de árbol de té y esperar 3 días", "Cambio la joya por una de PTFE", "Le recomiendo Tyrosur y reposo"], "La fiebre indica que la inflamación se está extendiendo por el cuerpo. Esto debe ponerse de inmediato en manos de un médico, no tratarse con el botiquín de casa.", "Ergänzung"]
      ]
    },
    {
      titel: "Pericondritis: emergencia en el cartílago de la oreja",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "La pericondritis es una inflamación del pericondrio (la membrana que recubre el cartílago), normalmente en el pabellón auricular. Es la complicación más peligrosa de los piercings de cartílago: el cartílago no tiene vasos sanguíneos propios, se defiende mal de los gérmenes y puede destruirse de forma permanente." },
        { typ: "grafik", id: "perichondritis" },
        { typ: "liste", titel: "Cómo reconocerla", punkte: [
          "El pabellón auricular está enrojecido en una zona amplia, hinchado, caliente y muy doloroso, a menudo entre unos días y unas semanas después de la perforación.",
          "El lóbulo suele quedar respetado porque no contiene cartílago. Esto distingue la pericondritis de una simple inflamación de la piel.",
          "Más tarde pueden aparecer fiebre, pus o una acumulación de pus bajo el pericondrio."
        ] },
        { typ: "achtung", text: "Ante la sospecha, envía al cliente de inmediato al médico, preferiblemente al otorrinolaringólogo. La pericondritis requiere por lo general un antibiótico recetado por el médico. El médico decide si se retira la joya. Sin tratamiento, puede quedar una deformación permanente, la llamada oreja en coliflor." },
        { typ: "liste", titel: "Causa y prevención", punkte: [
          "El patógeno más frecuente es la bacteria Pseudomonas. Vive en entornos húmedos, por ejemplo en tuberías de agua, lavabos y duchas.",
          "Prevención: trabajar de forma estéril, recomendar solución salina estéril en lugar de agua del grifo para el cuidado, nada de octenidina en el cartílago, evitar presión y roce sobre el piercing recién hecho (por ejemplo, no dormir sobre él)."
        ] },
        { typ: "ergaenzung", text: "Fuente: literatura médica especializada sobre inflamaciones del cartílago tras piercings en la oreja." }
      ],
      fragen: [
        ["¿Qué es la pericondritis?", ["Una inflamación del pericondrio, normalmente en el pabellón auricular", "Una alergia al níquel en el cartílago", "Hipergranulación en un piercing de cartílago", "Una inflamación del lóbulo de la oreja"], "La complicación más peligrosa de los piercings de cartílago.", "Ergänzung"],
        ["¿Qué parte de la oreja suele quedar respetada en una pericondritis?", ["El lóbulo, porque no contiene cartílago", "El helix, porque está bien irrigado", "El tragus, porque está delante del conducto auditivo", "El conch, porque está protegido en el centro"], "Signo típico para reconocerla.", "Ergänzung"],
        ["¿Qué haces ante la sospecha de una pericondritis?", ["Enviar al cliente de inmediato al médico", "Tratarla con Tyrosur y esperar una semana", "Quitar la joya tú mismo", "Recomendar frío y solución salina"], "Preferiblemente al otorrinolaringólogo.", "Ergänzung"],
        ["¿Qué riesgo hay si una pericondritis no se trata?", ["Una deformación permanente (oreja en coliflor)", "Solo una cicatriz en el canal de la perforación", "Que la joya sea expulsada", "Una alergia al níquel"], "El cartílago puede destruirse.", "Ergänzung"],
        ["¿Por qué recomiendas solución salina estéril en lugar de agua del grifo para el cuidado?", ["Porque Pseudomonas vive en entornos húmedos como las tuberías", "Porque el agua del grifo tiene demasiada cal", "Porque la solución salina regenera el cartílago", "Porque el agua del grifo decolora la joya"], "Prevención de la pericondritis.", "Ergänzung"]
      ]
    },
    {
      titel: "Hipergranulación («carne salvaje»)",
      seite: "S. 51",
      inhalt: [
        { typ: "text", text: "La hipergranulación («carne salvaje») se produce por una irritación continua de la herida, por ejemplo por presión, roce o movimiento de la joya: el tejido de granulación crece más allá del borde de la herida y forma una masa roja con aspecto de carne, de modo que la herida ya no puede cerrarse con piel." },
        { typ: "schritte", titel: "Cómo puedes proceder", punkte: [
          "No hacer nada: puede desaparecer por sí sola; normalmente el cuerpo la elimina.",
          "Nada de remedios caseros: ni infusión de manzanilla, ni aceite de árbol de té o de eucalipto, ni agua oxigenada (también daña el tejido sano). El cliente sigue con el cuidado habitual, por ejemplo con solución salina, y vuelve a ti como piercer; tú decides los siguientes pasos o lo envías al médico.",
          "Disco para hipergranulación: un disco de plástico que se coloca sobre la joya.",
          "Cambiar la forma o el material de la joya, por ejemplo sustituir un labret de titanio por un barbell de PTFE. Solo lo hace el piercer, en condiciones estériles y con material de joya inicial.",
          "Si nada de esto ayuda: el cliente acude a un médico o dermatólogo, que extirpa la hipergranulación quirúrgicamente."
        ] }
      ],
      fragen: [
        ["¿Qué causa la hipergranulación?", ["Una irritación continua de la herida, p. ej. presión o roce", "Una alergia al níquel de la joya inicial", "Una infección por Pseudomonas", "Demasiada longitud extra en la joya"], "Masa roja con aspecto de carne.", "S. 51"],
        ["¿Cuál es la primera vía ante la hipergranulación?", ["No hacer nada; a menudo el cuerpo la elimina", "Tratarla de inmediato con el disco para hipergranulación", "Enviar al cliente al dermatólogo", "Quitar la joya"], "Vía 1 de 5.", "S. 51"],
        ["¿Qué es un disco para hipergranulación?", ["Un disco de plástico que se coloca sobre la joya", "Un apósito con iones de plata para la herida", "Una pomada contra el tejido de granulación", "Una bola plana especial de titanio"], "Vía 3 de 5.", "S. 51"],
        ["¿Qué cambio de joya puede ayudar?", ["Por ejemplo, sustituir un labret de titanio por un barbell de PTFE", "Una barra más corta sin longitud extra", "Un aro de acero más pesado", "Una joya más fina con rosca externa"], "Vía 4 de 5.", "S. 51"],
        ["¿Quién extirpa la hipergranulación si nada ayuda?", ["Un médico o dermatólogo, quirúrgicamente", "El piercer con tijeras estériles", "El cliente con agua oxigenada", "El propio cliente con unas pinzas"], "Vía 5 de 5.", "S. 51"]
      ]
    }
  ],
  uebung: [
    "Redacta una hoja de cuidados para un piercing helix recién hecho que le darías a un cliente.",
    "Apréndete de memoria la tabla de tiempos de cicatrización y ponte a prueba.",
    "Piensa qué preguntas le harías a un cliente con el punto de perforación enrojecido."
  ]
});
