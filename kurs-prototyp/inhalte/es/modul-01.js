/* Módulo 01 – La profesión y su historia. Fuente: libro del curso cap. 2 (págs. 3–6).
   Estructura de cada lección: inhalt (explicación) y fragen (preguntas obligatorias tras la explicación).
   Formato de pregunta: [pregunta, [respuesta correcta, incorrecta, incorrecta], explicación, página]; la respuesta correcta va primero, el curso las mezcla.
   Tipos de contenido: text, liste, merke, achtung, ergaenzung, praxis, schritte, tabelle, datenblatt (ver kurs.js). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 1,
  titel: "La profesión y su historia",
  quelle: "Libro del curso cap. 2, págs. 3–6",
  ziel: "Sabes qué es el piercing, de dónde viene, cómo se perfora hoy de forma profesional y por qué la pistola de perforar orejas no tiene cabida en el estudio.",
  lektionen: [
    {
      titel: "Qué es el piercing",
      seite: "S. 3",
      inhalt: [
        { typ: "text", text: "La palabra «piercing» significa simplemente agujero en la piel. Muchas personas la confunden con la joya. Pero lo que designa es la perforación en sí." },
        { typ: "text", text: "El piercing es una forma de body modding o arte corporal. Aros, barras y otras joyas se colocan en distintas partes del cuerpo haciendo pasar la joya a través de la piel y del tejido graso o cartilaginoso que hay debajo." },
        { typ: "praxis", text: "Los clientes a menudo piden «un piercing» y se refieren a una joya concreta. En la conversación aclara siempre ambas cosas: la zona que se va a perforar y la joya que se va a colocar." }
      ],
      fragen: [
        ["¿Qué significa la palabra «piercing»?", ["Agujero en la piel (la perforación en sí)", "La joya que está en el canal de la perforación", "El proceso de cicatrización tras la perforación", "La primera joya tras la perforación"], "A menudo se confunde erróneamente con la joya.", "S. 3"],
        ["¿A qué forma de arte corporal pertenece el piercing?", ["Al body modding", "A la escarificación", "Al tatuaje", "Al maquillaje permanente"], "El piercing es una forma de body modding o arte corporal.", "S. 3"],
        ["¿A través de qué tejido se pasa la joya en un piercing?", ["A través de la piel y del tejido graso o cartilaginoso subyacente", "Solo a través de la epidermis, sin capas más profundas", "A través de la piel y del tejido muscular", "Solo a través del cartílago, nunca del tejido graso"], "Según la zona, a través de piel y tejido graso (por ejemplo, el lóbulo) o de piel y cartílago (por ejemplo, el borde de la oreja).", "S. 3"]
      ]
    },
    {
      titel: "Un breve repaso a la historia",
      seite: "S. 3–4",
      inhalt: [
        { typ: "text", text: "Los piercings existen desde hace miles de años y en casi todas las culturas, como rito de iniciación (ritual de admisión en un grupo) o como adorno. Con ellos, las personas querían mostrar su pertenencia a un grupo y, al mismo tiempo, destacar dentro de él." },
        { typ: "text", text: "Ya sea con tatuajes, piercings, escarificaciones (cicatrices decorativas), peinados o ropa: cada persona tiene su propia forma de expresarse." },
        { typ: "merke", text: "Bueno saberlo: ya la famosa máscara de oro del faraón egipcio Tutankamón muestra orificios en las orejas." }
      ],
      fragen: [
        ["¿Desde cuándo existen los piercings?", ["Desde hace miles de años, en casi todas las culturas", "Solo desde el movimiento punk de los años 70", "Desde la Edad Media, solo en Europa", "Desde hace unos 100 años"], "Los piercings son un fenómeno universal.", "S. 4"],
        ["¿Para qué servían los piercings en muchas culturas?", ["Como rito de iniciación o como adorno", "Sobre todo como remedio contra enfermedades", "Solo como marca para esclavos", "Solo como medio de pago"], "Los piercings se encuentran en casi todas las culturas.", "S. 4"],
        ["¿Por qué las personas se adornaban ya desde muy pronto?", ["Para mostrar pertenencia y destacar al mismo tiempo", "Sobre todo por motivos médicos", "Principalmente como protección contra enfermedades", "Solo para ocultar su rango social"], "Cada persona tiene su propia forma de expresarse.", "S. 4"]
      ]
    },
    {
      titel: "Cómo se perfora hoy",
      seite: "S. 5",
      inhalt: [
        { typ: "text", text: "Hoy perforamos con una cánula intravenosa (catéter, «Braunüle»). La aguja está dentro de una vaina de plástico." },
        { typ: "grafik", id: "kanuele" },
        { typ: "schritte", punkte: [
          "La aguja se introduce a través de la piel junto con la vaina de plástico.",
          "La aguja se retira y se desecha de inmediato y correctamente en el contenedor para objetos punzantes, un recipiente a prueba de pinchazos para agujas usadas.",
          "El cono de color de la cánula se corta con tijeras (más detalles en el módulo 9).",
          "En el canal de la perforación solo queda la vaina de plástico (el tubito).",
          "La joya se introduce solo 2–3 mm en el tubito y luego lo empuja por delante a través del canal de la perforación."
        ] },
        { typ: "achtung", text: "Empujar, nunca tirar. Si se tira, el riesgo de que la joya se escape durante la inserción es demasiado grande." },
        { typ: "praxis", text: "El tubito protege el canal recién perforado. Si empujas con limpieza, la joya entra deslizándose sin dolor adicional. Pide al cliente que suelte el aire mientras tanto." }
      ],
      fragen: [
        ["¿Con qué se perforan hoy los piercings de forma profesional?", ["Con una cánula intravenosa («Braunüle»)", "Con una pistola de perforar orejas con cartucho desechable", "Con una aguja de piercing maciza sin vaina", "Con un punch de biopsia en cada piercing"], "La aguja está dentro de una vaina de plástico.", "S. 5"],
        ["¿Qué es una «Braunüle»?", ["Una cánula intravenosa: aguja de acero en una vaina de plástico", "Una pinza para sujetar la piel", "Un recipiente para agujas usadas", "Una jeringa estéril desechable con aguja de acero"], "«Braunüle» es otro nombre de la cánula intravenosa.", "S. 5"],
        ["¿Qué ocurre con la aguja tras la perforación?", ["Se retira y se desecha de inmediato en el contenedor para objetos punzantes", "Se queda en la vaina de plástico hasta que la joya está colocada", "Se vuelve a poner en su capuchón y se desecha más tarde", "Se desinfecta y se usa para la segunda perforación"], "Eliminación correcta en el contenedor para objetos punzantes.", "S. 5"],
        ["¿Qué queda en el canal de la perforación tras perforar?", ["La vaina de plástico (el tubito)", "La aguja de acero", "La aguja junto con la vaina", "Nada, el canal queda vacío"], "En el tubito se introduce la joya.", "S. 5"],
        ["¿Cómo introduces la joya en el canal de la perforación?", ["La empujo a través del tubito", "La arrastro tirando detrás del tubito", "La enrosco sin tubito", "La introduzco sobre la aguja de acero aún colocada"], "Empujar, no tirar.", "S. 5"],
        ["¿Por qué no se tira de la joya?", ["El riesgo de que se escape sería demasiado grande", "Tirar produce fricción que raya la joya", "Al tirar, el tubito siempre se queda atascado", "Tirar solo está permitido con aros"], "Por eso la regla es: empujar, nunca tirar.", "S. 5"]
      ]
    },
    {
      titel: "Higiene, cuidado y cicatrización",
      seite: "S. 5–6",
      inhalt: [
        { typ: "text", text: "Al perforar y durante el cuidado posterior hay que mantener una higiene suficiente; de lo contrario, el piercing puede inflamarse. La sala de piercing debe estar tan limpia como un quirófano de hospital: limpiada a fondo y desinfectada. Todo lo que entra en contacto con el canal de la perforación es estéril, también los instrumentos." },
        { typ: "text", text: "Es obligatorio que informes al cliente sobre el cuidado correcto y los tiempos de cicatrización. Durante unas dos semanas, el propio cliente debe limpiar el piercing nuevo dos o tres veces al día con un producto adecuado, por ejemplo, solución salina, Prontolind u Octenisept." },
        { typ: "achtung", text: "Nunca recomiendes Octenisept en piercings de cartílago: puede dañar las células del cartílago. Prontolind, en cambio, sí puedes recomendarlo también en piercings de cartílago. En los piercings de cartílago, hasta la cicatrización nada de agua del grifo en la herida: para enjuagar, solo solución salina estéril, desde el primer día (más en el módulo 10)." },
        { typ: "text", text: "La joya no debe cambiarse hasta varios meses después de la perforación. Un cambio demasiado temprano puede alterar la cicatrización y provocar infecciones." }
      ],
      fragen: [
        ["¿Cómo de limpia debe estar la sala de piercing?", ["Como un quirófano: limpia y desinfectada; lo que toca el canal de la perforación es estéril", "Como un centro de estética: limpia, pero sin desinfección", "Toda la sala se esteriliza antes de cada cliente", "Solo la camilla tiene que estar limpia"], "Una sala no se puede esterilizar, pero sí limpiar a fondo y desinfectar.", "S. 5"],
        ["¿Durante cuánto tiempo aproximado debe limpiarse un piercing nuevo?", ["Unas 2 semanas, 2 o 3 veces al día", "Unas 2 semanas, una vez al día", "Hasta la cicatrización completa, cada hora", "Durante 3 días, 5 veces al día"], "Lo hace el propio cliente, con un producto adecuado.", "S. 6"],
        ["¿Qué producto de cuidado nunca debe recomendarse en piercings de cartílago?", ["Octenisept", "Prontolind", "Solución salina", "Solución salina estéril en espray"], "Octenisept puede dañar las células del cartílago. Prontolind está permitido en cartílago.", "S. 6"],
        ["¿Durante cuánto tiempo no debe cambiarse la joya tras la perforación?", ["Hasta varios meses, hasta la cicatrización completa", "Unas 2 semanas, hasta que termina el cuidado", "Hasta que desaparece el enrojecimiento", "Solo durante los 3 primeros días"], "Un cambio temprano puede provocar infecciones.", "S. 6"],
        ["Caso: Una clienta con un helix recién hecho (piercing en el borde de la oreja, es decir, en cartílago) pregunta si puede usar Octenisept para el cuidado. ¿Qué le respondes?", ["No, en cartílago no; le recomiendo solución salina o Prontolind", "Sí, diluido es adecuado para el cartílago", "Sí, si solo lo usa por la noche", "Sí, pero solo la primera semana"], "Octenisept puede dañar las células del cartílago. Prontolind está permitido.", "S. 6"]
      ]
    },
    {
      titel: "Por qué no usar pistola de perforar orejas",
      seite: "S. 6",
      inhalt: [
        { typ: "text", text: "Todavía hoy hay joyerías que ofrecen perforaciones de orejas o de nariz hechas con una pistola de perforar orejas. Por principio, no es recomendable en absoluto." },
        { typ: "liste", titel: "Los motivos", punkte: [
          "Con esta técnica, el tejido cutáneo puede desgarrarse e incluso el cartílago puede astillarse.",
          "Las pistolas no se pueden esterilizar por completo.",
          "Al disparar, los gérmenes salen despedidos por la sala.",
          "Según el material, las joyas iniciales utilizadas (la primera joya en el canal recién perforado) van de inadecuadas a peligrosas para el cliente."
        ] },
        { typ: "grafik", id: "pistole", titel: "Pistola o cánula: qué ocurre en el tejido" },
        { typ: "text", text: "El pendiente de la pistola es romo y se introduce a presión en el tejido mediante la fuerza de un muelle. El tejido se aplasta en lugar de cortarse; esto supone más hinchazón y una cicatrización más lenta. Además, el pendiente es corto y queda muy ajustado, de modo que no queda espacio para la hinchazón. La cánula corta un canal liso con su bisel afilado, viene en envase estéril y se usa una sola vez." },
        { typ: "praxis", text: "Si llega un cliente con un agujero hecho con pistola que no cicatriza, explícale de forma objetiva por qué el método no es adecuado y asesóralo sobre el cuidado. No hace falta hablar mal de colegas; bastan los hechos." }
      ],
      fragen: [
        ["¿Por qué la pistola de perforar orejas no tiene cabida en el estudio?", ["El tejido puede desgarrarse y no se puede esterilizar del todo", "Está expresamente prohibida por ley en Alemania", "Solo funciona en el lóbulo, no en el cartílago", "Solo se puede cargar con joyas de acero"], "A esto se suman joyas iniciales inadecuadas.", "S. 6"],
        ["¿Qué puede ocurrirle al cartílago al disparar?", ["Puede astillarse", "Puede deformarse y ablandarse", "Se calcifica en el punto de perforación", "Forma de inmediato hipergranulación"], "El tejido cutáneo puede desgarrarse y el cartílago, astillarse.", "S. 6"],
        ["¿Qué ocurre con los gérmenes al disparar con la pistola?", ["Salen despedidos por la sala", "Mueren por el calor de la fricción", "Se quedan en el cartucho desechable", "Quedan sellados por el pendiente"], "Además, la pistola no se puede esterilizar por completo.", "S. 6"],
        ["¿Qué es cierto sobre las joyas iniciales de la pistola de perforar orejas?", ["Según el material, van de inadecuadas a peligrosas", "Siempre son de titanio de alta calidad", "Son especialmente largas para que la hinchazón tenga espacio", "Se esterilizan antes de cada disparo"], "Los pendientes suelen ser de material inadecuado y demasiado cortos.", "S. 6"],
        ["¿Por qué un agujero hecho con pistola suele cicatrizar más despacio?", ["El pendiente romo aplasta el tejido en lugar de cortarlo", "El pendiente es demasiado largo y se mueve demasiado", "La pistola enfría demasiado el tejido", "El agujero sale demasiado grande"], "El tejido aplastado se hincha más. La cánula corta un canal liso.", "Ergänzung"]
      ]
    },
    {
      titel: "Preparación del cliente",
      seite: "S. 6",
      inhalt: [
        { typ: "text", text: "Antes de la perforación, el cliente no debe consumir alcohol ni drogas durante dos días (48 horas), cafeína durante 24 horas, ni medicamentos anticoagulantes como la aspirina/AAS durante 10 días. Estas sustancias pueden afectar a la circulación y a la coagulación de la sangre." },
        { typ: "text", text: "El cliente no debe dejar por su cuenta los anticoagulantes recetados por el médico (por ejemplo, Marcumar o Xarelto). Quien tome estos medicamentos debe consultar antes el piercing con su médico. En caso de duda, no se perfora." },
        { typ: "merke", text: "Bueno saberlo: una sola pastilla de AAS sigue actuando unos 7 a 10 días. Por eso para el AAS rige el plazo más largo." },
        { typ: "praxis", text: "Díselo ya al dar la cita. Así el cliente llega preparado y no tienes que mandar a nadie de vuelta a casa." }
      ],
      fragen: [
        ["¿Qué debe evitar el cliente antes de la perforación?", ["Alcohol, drogas, cafeína y medicamentos anticoagulantes", "Alcohol y deporte; la cafeína está permitida", "Solo alcohol y drogas", "Alimentos sólidos y bebidas"], "Alcohol y drogas 2 días antes, cafeína 24 horas antes, anticoagulantes como el AAS 10 días antes. Influyen en la circulación y la coagulación.", "S. 6"],
        ["¿Cuál de estos es un anticoagulante?", ["Aspirina (AAS)", "Paracetamol", "Magnesio", "Vitamina C"], "Los anticoagulantes afectan a la coagulación.", "S. 6"],
        ["¿Cuánto tiempo antes de la perforación debe el cliente renunciar a la cafeína?", ["24 horas", "2 horas", "48 horas", "1 semana"], "Al alcohol y las drogas renuncia 2 días antes, a los anticoagulantes como el AAS 10 días antes.", "S. 6"],
        ["Caso: Un cliente toma a diario un anticoagulante recetado por su médico. ¿Qué haces?", ["Que consulte antes el piercing con su médico; en caso de duda, no perforo", "Que deje el medicamento sin más unos días antes de la cita", "Perforo con una cánula más fina para que sangre menos", "Perforo como siempre y después presiono un poco más de tiempo"], "Nunca dejar por cuenta propia un medicamento recetado.", "Ergänzung"]
      ]
    }
  ],
  uebung: [
    "Explica a una amiga en dos frases qué significa la palabra «piercing».",
    "Enumera tres motivos por los que en el estudio no se usa pistola de perforar orejas.",
    "Anota qué debe evitar un cliente antes de la cita y durante cuánto tiempo."
  ]
});
