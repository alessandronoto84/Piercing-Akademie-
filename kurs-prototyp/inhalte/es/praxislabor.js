/* Laboratorio de práctica: ejercicios en el modelo de práctica de silicona con autocontrol.
   Base: procedimiento del módulo 9 (pasos 1–26, libro del curso págs. 111–112), listas de control del módulo 5 y el ejercicio del módulo 8
   («Practica en la oreja de silicona: marcar la zona, colocar la pinza, posicionar la cánula (sin perforar)»).
   En los ejercicios en seco no se perfora; en los ejercicios de perforación (labor.stich), en todos los paquetes, también el Básico, solo se perfora el modelo de práctica (modelo de silicona). A personas solo se perfora después del curso (paquete Básico: tras terminar el curso y practicar en silicona hasta sentirse seguro; paquete Práctica/Completo: el día de práctica bajo supervisión).
   Formato: { id, titel, modul (referencia), material: [...], schritte: [...], kontrolle: [...] } */
window.KURS = window.KURS || { module: [] };
window.KURS.labor = {
  einleitung: "Aquí practicas los movimientos antes de perforar a una persona. La parte 1 son ejercicios en seco sin perforar: en el modelo de práctica de silicona, en papel y en el puesto de trabajo. En la parte 2, unas animaciones (el clip real llegará pronto) te muestran cómo se perfora y perforas tú mismo. En el laboratorio de práctica solo perforas el modelo de silicona (modelo de práctica de silicona o de goma), en todos los paquetes, también en el Básico. Cada ejercicio tiene un autocontrol. Marca solo lo que de verdad hayas conseguido. Si has reservado un día de práctica, lleva la plantilla de práctica rellenada.",
  sicherheit: [
    "En los ejercicios en seco no se perfora. En los ejercicios de perforación (parte 2) solo perforas el modelo de práctica, es decir, el modelo de silicona (de silicona o de goma); esto vale para todos los paquetes, también el Básico. A personas solo perforas después del curso: con el paquete Básico, cuando hayas terminado el curso y practicado en los modelos de silicona hasta sentirte seguro, y solo piercings del grupo A (módulo 11, «¿Cómo sigue después del curso?»). Con el paquete Práctica o Completo perforas primero el día de práctica bajo supervisión. A animales no perforas nunca.",
    "En los ejercicios en seco (parte 1), usa las cánulas solo con el capuchón protector puesto. Las cánulas usadas o destapadas van de inmediato al contenedor para objetos punzantes.",
    "Un día de práctica con supervisión es el camino más seguro hacia tu primera perforación en una persona; con el paquete Básico practicas por eso con especial cuidado en silicona."
  ],
  material: "Modelo de práctica de silicona (por ejemplo, una oreja de silicona de práctica y una almohadilla de práctica (piel de práctica) de un proveedor especializado en material de piercing y tatuaje; el paquete Completo incluye un kit de práctica, con modelos de silicona de oreja, nariz, boca, lengua y ombligo y una almohadilla de práctica de silicona (piel de práctica)), marcador cutáneo desechable, regla con escala milimétrica, pinza (Snaptile, pinza de gasa o pinza de septum), cánula con capuchón protector, empapador desechable, guantes y la plantilla de práctica para imprimir.",
  aufgaben: [
    {
      id: "arbeitsplatz",
      titel: "Montar el puesto de trabajo",
      modul: 5,
      material: ["Desinfectante de manos", "Guantes estériles", "Empapador desechable", "Todo lo de la lista de control «Puesto de trabajo antes de cada cliente» (en la medida en que lo tengas; si no, sustitutos con etiqueta)"],
      schritte: [
        "Quitarse las joyas de manos y antebrazos. Primero desinfectarse las manos y ponerse guantes estériles (paso 4a del módulo 9, practicado en la tarea 2); se quedan puestos durante el montaje. Solo entonces montar el puesto de trabajo.",
        "Cubrir la superficie de trabajo con el empapador desechable.",
        "Preparar todo lo de la lista de control «Puesto de trabajo antes de cada cliente» sin mirar la lista. En la bandeja van, de izquierda a derecha, la pinza para bolas (limpia y desinfectada), el rotulador, la aguja y las tijeras; lo estéril, dentro de su envase estéril. La joya inicial del tipo acordado con el cliente, aún envasada, a la izquierda, y las bolas adecuadas desenvasadas en los compartimentos pequeños, desinfectadas allí con Kodan (módulo 9, paso 5). Para el ejercicio, decide antes un tipo de joya, por ejemplo un labret para el lobe.",
        "En cada envase de material estéril, practicar la revisión: envase intacto, indicador virado, plazo de almacenamiento respetado.",
        "Quitarse los guantes, porque el móvil no forma parte del procedimiento. Después hacer una foto desde arriba y compararla con la lista de control. Repetir tres veces, cada vez con desinfección de manos y guantes estériles nuevos."
      ],
      kontrolle: [
        "Me había desinfectado las manos y llevaba guantes estériles antes de empezar el montaje.",
        "En el tercer montaje no faltaba nada de la lista de control.",
        "El contenedor para objetos punzantes está al alcance.",
        "No hay nada sobre una superficie sin proteger.",
        "De cada envase de material estéril puedo decir en qué me he fijado.",
        "Los instrumentos estériles estaban preparados en su envase estéril, y para la foto me quité los guantes."
      ]
    },
    {
      id: "haende",
      titel: "Preparar las manos y ponerse los guantes",
      modul: 5,
      material: ["Desinfectante de manos", "Guantes desechables de tu talla"],
      schritte: [
        "Uñas cortas, sin esmalte, ninguna joya en manos y antebrazos.",
        "Desinfectar las manos como se describe en el módulo 5; el tiempo de actuación figura en el desinfectante.",
        "Esperar a que las manos estén completamente secas.",
        "Ponerse los guantes sin tocar el exterior con la mano desnuda más de lo necesario.",
        "Quitarse los guantes sin que el exterior toque la piel y desecharlos. Después, desinfectarse las manos."
      ],
      kontrolle: [
        "Tenía las manos secas antes de ponerme los guantes.",
        "He leído el tiempo de actuación en la etiqueta y lo he respetado.",
        "Al quitármelos, el exterior no me ha tocado la piel.",
        "Puedo explicar por qué no basta con cambiar de guantes sin desinfectarse las manos."
      ]
    },
    {
      id: "anzeichnen-papier",
      titel: "Marcar sobre papel",
      modul: 9,
      material: ["Plantilla de práctica (página 1)", "Marcador cutáneo desechable o rotulador fino", "Regla"],
      schritte: [
        "Imprimir la plantilla de práctica a tamaño original (100 %, no «ajustar a la página»). El segmento de control debe medir exactamente 100 mm.",
        "En cada fila, medir el par de puntos indicado y copiarlo a la derecha sobre la línea.",
        "En el ejercicio de simetría, reflejar los puntos de la izquierda en el lado derecho: misma distancia a la línea central, misma altura.",
        "Solo cuando todo esté dibujado, medir y anotar la desviación en milímetros."
      ],
      kontrolle: [
        "Mis puntos son pequeños y nítidos, no una mancha grande.",
        "En todos los pares me desvío como máximo 1 mm.",
        "En el ejercicio de simetría, todos los puntos reflejados se desvían como máximo 1 mm.",
        "He anotado las desviaciones en la plantilla."
      ]
    },
    {
      id: "anzeichnen-modell",
      titel: "Marcar en el modelo de práctica",
      modul: 8,
      material: ["Modelo de práctica de silicona", "Marcador cutáneo desechable", "Fichas técnicas del módulo 8"],
      schritte: [
        "Leer las fichas técnicas de lobe, helix y tragus en el módulo 8.",
        "Marcar en el modelo los puntos de entrada y de salida de cada uno de estos piercings (procedimiento, paso 9).",
        "En lobe en ambos lados: marcar los lóbulos izquierdo y derecho a la misma altura y comprobarlo de frente, por ejemplo con una foto.",
        "Pedir a alguien que mire la marca como si fuera el cliente (paso 10) y corregirla si hace falta."
      ],
      kontrolle: [
        "Cada marca coincide con la ficha técnica del módulo 8.",
        "En lobe en ambos lados, los dos puntos están a la misma altura en la foto de frente.",
        "He mostrado la marca y he explicado por qué está ahí.",
        "Sé qué hacer si al cliente no le gusta la marca."
      ]
    },
    {
      id: "klemme-kanuele",
      titel: "Colocar la pinza y posicionar la cánula, sin perforar",
      modul: 8,
      material: ["Modelo de práctica de silicona con la marca del ejercicio 4", "Pinza o tubo receptor", "Cánula con el capuchón protector puesto"],
      schritte: [
        "Ponerse los guantes (ejercicio 2).",
        "Colocar la pinza en la marca (procedimiento, paso 11) de modo que los puntos de entrada y de salida queden en la abertura.",
        "Posicionar la cánula con capuchón en el punto de entrada, en dirección al punto de salida, desde el lado visible (paso 12). No perforar.",
        "Decir en voz alta lo que vendría a continuación: pasos 13 a 19 del módulo 9.",
        "Dejar la cánula con capuchón y después soltar la pinza (como en los pasos 13 y 13a: primero la aguja al contenedor, después la pinza). Repetir cinco veces, también en otras zonas."
      ],
      kontrolle: [
        "Cada vez, las marcas quedaban en la abertura de la pinza.",
        "La cánula apuntaba en línea recta al punto de salida desde el lado visible.",
        "El capuchón protector se ha quedado puesto en la cánula todo el tiempo.",
        "He podido decir los pasos 13 a 19 en el orden correcto."
      ]
    },
    {
      id: "ablauf",
      titel: "Todo el procedimiento de memoria",
      modul: 9,
      material: ["Plantilla de práctica (página 2) o una hoja en blanco"],
      schritte: [
        "Escribe de memoria los 26 pasos y los cuatro añadidos 4a, 8a, 9a, 13a del módulo 9.",
        "Compararlos con el módulo 9 y completar en rojo lo que falte.",
        "Repetirlo al día siguiente hasta que todo esté bien sin rojo.",
        "Explicar en voz alta las instrucciones de cuidado (pasos 24 y 25) a otra persona como si fuera tu cliente."
      ],
      kontrolle: [
        "Los 26 pasos y los cuatro añadidos 4a, 8a, 9a, 13a son correctos y están en el orden correcto.",
        "Puedo explicar por qué la joya se empuja a través del canal de la perforación y no se tira de ella (paso 16).",
        "He explicado las instrucciones de cuidado sin chuleta."
      ]
    },
    {
      id: "notfall",
      titel: "Simular una emergencia",
      modul: 9,
      material: ["Lista de control «Tras un pinchazo con aguja»", "Módulo 9, lección «Problemas circulatorios y emergencias»"],
      schritte: [
        "Simularlo con una segunda persona: durante la preparación, el «cliente» se pone pálido y dice que se marea. ¿Qué haces, paso a paso?",
        "Después, compararlo con la lección «Problemas circulatorios y emergencias» del módulo 9.",
        "Recitar de memoria la lista de control «Tras un pinchazo con aguja» y comparar."
      ],
      kontrolle: [
        "He reaccionado correctamente sin consultar nada.",
        "Sé dónde están el botiquín de primeros auxilios y el teléfono en mi sala de práctica, y conozco el número de emergencias 112.",
        "He podido recitar completa la lista de control tras un pinchazo con aguja."
      ]
    }
  ]
};

/* Praxisaufgaben für die Module 1–4, 6, 10 und 11 (Trockenübungen, ohne Stechen). Grundlage: die jeweiligen Lektionen.
   Die Modulseite zeigt alle Aufgaben mit passendem „modul“; das Praxislabor zeigt sie nach Modulen sortiert. */
window.KURS.labor.aufgaben = window.KURS.labor.aufgaben.concat([
  {
    "id": "werkzeug-sortieren",
    "titel": "Nombrar y clasificar las herramientas: estéril o limpio",
    "modul": 7,
    "material": [
      "tu material de práctica: cánulas con capuchón, pinza, tijeras, pinza para bolas, pinza de sujeción (si la tienes), marcador cutáneo, calibre, guantes desechables, empapador desechable (lo que tengas)",
      "una hoja con dos columnas: «tiene que estar estéril» y «tiene que estar limpio y desinfectado»"
    ],
    "schritte": [
      "Coloca todo sobre el empapador desechable y di en voz alta el nombre de cada pieza.",
      "Lee el calibre en cada envase de cánula y asígnale el grosor de joya que corresponde (lección «Calibre de la cánula y grosor de la joya»).",
      "Clasifica cada pieza en una de las dos columnas de tu hoja.",
      "Compara tus columnas con la lección «¿Estéril o solo limpio?» y corrige lo que esté mal."
    ],
    "kontrolle": [
      "He nombrado bien cada pieza.",
      "He asignado a cada cánula el grosor de joya correcto.",
      "Mi clasificación coincide con la lección: todo lo que toca sangre o entra en el canal (cánula, pinza, tijeras) está en «tiene que estar estéril»; la pinza para bolas, la pinza de sujeción y el calibre están en «tiene que estar limpio y desinfectado»."
    ]
  },
  {
    "id": "pistole-kanuele",
    "titel": "Cánula en lugar de pistola: saber explicarlo",
    "modul": 1,
    "material": [
      "Cánula con capuchón protector",
      "una joya de práctica",
      "móvil para grabar",
      "una segunda persona que escuche"
    ],
    "schritte": [
      "Coloca delante de ti la cánula (con el capuchón puesto) y la joya de práctica.",
      "Explica a quien te escucha, en un minuto como máximo, por qué en el estudio se perfora con una cánula estéril de un solo uso y no con la pistola de perforar orejas. Grábate con el móvil.",
      "Escucha la grabación y compárala con la lección «Por qué no la pistola de perforar orejas» (módulo 1).",
      "Repite la explicación hasta que puedas decirlo todo sin notas."
    ],
    "kontrolle": [
      "He nombrado los cuatro motivos de la lección: el tejido se desgarra, la pistola no se puede esterilizar, los gérmenes se esparcen por la sala, la joya inicial no es adecuada.",
      "He explicado qué cambia en el tejido cuando se perfora con cánula.",
      "La cánula ha tenido el capuchón puesto en todo momento."
    ]
  },
  {
    "id": "einverstaendnis-rollenspiel",
    "titel": "Consentimiento informado en un juego de roles",
    "modul": 2,
    "material": [
      "Consentimiento informado (plantilla, impresa)",
      "bolígrafo",
      "una segunda persona como «cliente»"
    ],
    "schritte": [
      "Imprime el modelo de consentimiento de la sección de plantillas.",
      "Representa la conversación informativa: explica con tus palabras las complicaciones de la lección «Información sobre complicaciones» antes de que tu «cliente» firme nada.",
      "Comenta también con tu «cliente» el tipo de joya, por ejemplo para el helix un aro de bola cautiva o un labret, y justifica tu elección con la ficha técnica del módulo 8. En el estudio lo haces antes del montaje (módulo 9, paso 3).",
      "Haz que rellene el formulario. Para el ejercicio, usa datos de documento inventados, no reales.",
      "Al final, revisa campo por campo: ¿está todo rellenado, se ha comprobado la edad, está firmado?"
    ],
    "kontrolle": [
      "He explicado las complicaciones antes de la firma.",
      "He comprobado la edad y sé qué más haría falta con menores.",
      "Todos los campos están rellenados y firmados.",
      "En el formulario de práctica no hay datos de documento reales.",
      "He hablado del tipo de joya y lo he justificado con la ficha técnica."
    ]
  },
  {
    "id": "anatomie-ohr",
    "titel": "Anatomía de la oreja en el modelo",
    "modul": 3,
    "material": [
      "Oreja de silicona de práctica (o una oreja impresa)",
      "marcador cutáneo desechable",
      "linterna"
    ],
    "schritte": [
      "Con el marcador, marca en la oreja de silicona los puntos de lobe, helix, tragus, conch, rook y daith, y ponles nombre.",
      "Escribe junto a cada punto el tipo de tejido: tejido blando o cartílago.",
      "Compara tus marcas con los tipos de piercing del módulo 8.",
      "Ilumina tu propia oreja desde atrás con la linterna y busca los vasos sanguíneos."
    ],
    "kontrolle": [
      "Los seis puntos están bien marcados (comparados con el módulo 8).",
      "Lo sé: el lobe es tejido blando; los otros cinco puntos están en cartílago.",
      "He reconocido vasos sanguíneos en mi oreja."
    ]
  },
  {
    "id": "schmerz-gespraech",
    "titel": "Conversación con un cliente nervioso",
    "modul": 4,
    "material": [
      "una segunda persona como «cliente»",
      "el módulo 4 para consultar"
    ],
    "schritte": [
      "Tu «cliente» está nervioso y pregunta: «¿Duele?». Responde con sinceridad (cada persona lo siente de forma distinta, es un momento breve) y explica con calma lo que va a pasar.",
      "El «cliente» pide una pomada anestésica. Explica por qué la Academia no recomienda la lidocaína: está permitida sin receta, pero conlleva efectos secundarios e interacciones. Lo mejor es quitarle el miedo al cliente.",
      "Tranquilízalo sin anestesia: crea un ambiente tranquilo y agradable, enséñale la marca (paso 10) y dile que exhale mientras se empuja la joya (paso 16).",
      "Explica qué anestesia no puedes usar como piercer.",
      "Intercambiad los papeles y hablad después de lo que os ha tranquilizado."
    ],
    "kontrolle": [
      "No he prometido nada como «Te garantizo que no duele».",
      "He sabido explicar por qué la Academia prescinde de la lidocaína.",
      "He tranquilizado al cliente sin anestesia: ambiente tranquilo, marca enseñada, exhalación anunciada.",
      "He explicado bien: los anestésicos con receta y los bloqueos nerviosos no son para piercers; eso solo lo hace un médico."
    ]
  },
  {
    "id": "schmuck-messen",
    "titel": "Identificar y medir joyas",
    "modul": 6,
    "material": [
      "Joyas de práctica (labret, aro de bola cautiva, barbell y, si puedes, una herradura)",
      "pie de rey",
      "albarán o certificado de material de la joya, si lo tienes"
    ],
    "schritte": [
      "Ordena tus joyas de práctica por forma y nombra cada pieza.",
      "Mide con el pie de rey el grosor y la longitud (en los aros, el diámetro interior) y anota los valores.",
      "Revisa la indicación del material: ¿figura una norma para implantes, por ejemplo ASTM F136, y hay un certificado?",
      "Para una barra que vaya a ser joya inicial, calcula una longitud extra de unos 4 mm (lección «Longitud extra de la joya inicial»)."
    ],
    "kontrolle": [
      "Cada pieza tiene el nombre de forma correcto.",
      "Grosor y longitud o diámetro interior están medidos y anotados.",
      "He comprobado si hay un certificado de material en vez de fiarme de «titanio» en la etiqueta."
    ]
  },
  {
    "id": "pflege-gespraech",
    "titel": "Conversación sobre los cuidados tras la perforación",
    "modul": 10,
    "material": [
      "Instrucciones de cuidado (plantilla, impresa)",
      "bolígrafo",
      "una segunda persona como «cliente»"
    ],
    "schritte": [
      "Rellena las instrucciones de cuidado para un helix recién perforado: piercing, fecha, joya, producto de cuidado.",
      "Explica los cuidados a tu «cliente» en tres minutos como máximo.",
      "Pide que te pregunte: «¿Cuándo tengo que ir al médico?». Responde sin mirar la hoja.",
      "Compara tus respuestas con la hoja y con la lección «Explicar los cuidados»."
    ],
    "kontrolle": [
      "He nombrado un producto de cuidado apto para cartílago, y no Octenisept.",
      "He dicho el tiempo de cicatrización de los piercings de cartílago según la tabla.",
      "He nombrado las señales de alarma por las que el cliente debe ir al médico enseguida.",
      "He dicho: hasta la cicatrización, nada de agua del grifo en la herida; para enjuagar, solo solución salina estéril; en la ducha, no dirigir el chorro directamente al piercing."
    ]
  },
  {
    "id": "preis-kalkulieren",
    "titel": "Calcular el precio y planificar las compras",
    "modul": 11,
    "material": [
      "Lista de material del laboratorio de práctica",
      "precios actuales de una tienda, por ejemplo de nuestro socio Youlindo",
      "calculadora u hoja de cálculo"
    ],
    "schritte": [
      "Anota todo lo que gastas en un piercing de helix: joya, cánula, material desechable, producto de cuidado.",
      "Busca los precios actuales y calcula el coste de material de un piercing.",
      "Calcula tu tiempo de trabajo con asesoramiento, consentimiento y reprocesamiento (solo con instrumentos reutilizables), y fija una tarifa por hora.",
      "Suma una parte de los gastos fijos (local, aparatos, revisiones, seguro) y compara el resultado con el precio que tenías pensado."
    ],
    "kontrolle": [
      "Están las tres partidas de la lección: material, tiempo de trabajo, gastos fijos.",
      "Conozco mi coste de material para un piercing de helix.",
      "Sé si el precio que tenía pensado cubre los costes."
    ]
  }
]);

/* Materialliste: Material gibt es nur im Paket Komplett per Post (imSet = im Übungsset enthalten, Inhalt laut CLIPS-PRAXISLABOR.md).
   Basis und Praxis kaufen selbst; Partner-Shop: Youlindo. Gezielte Produktlinks lassen sich je Eintrag mit "link" ergänzen. */
window.KURS.labor.einkauf = {
  "titel": "Lista de material",
  "partner": {
    "name": "Youlindo",
    "url": "https://www.youlindo.de"
  },
  "komplett": "Con el paquete Completo te enviamos el set de práctica por correo. Lo marcado con «en el set de práctica» viene incluido; el resto lo consigues tú. Una vista previa del paquete inicial con cantidades la ves ya en el módulo 11, lección «Compras». La lista completa de materiales con la oferta para cambiar de paquete está en la página final «Cierre: lista de materiales y oferta», que se abre cuando apruebas el simulacro de examen. Compramos casi todo en Youlindo (tienda asociada de la Academia) y las agujas o cánulas, las joyas y los expositores de joyas en Murostar (www.murostar.com); las bandejas de instrumental y la solución salina se encuentran a buen precio en distintos proveedores, compara tú mismo los precios; ver también el módulo 11, lección «Compras».",
  "selbst": "Con los paquetes Básico y Práctica, el material lo consigues tú. Con él, en los ejercicios de perforación del laboratorio de práctica, solo perforas el modelo de silicona (modelo de práctica). Una vista previa del paquete inicial con cantidades la ves ya en el módulo 11, lección «Compras». La lista completa de materiales con la oferta para cambiar de paquete está en la página final «Cierre: lista de materiales y oferta», que se abre cuando apruebas el simulacro de examen. Compramos casi todo en Youlindo (tienda asociada de la Academia) y las agujas o cánulas, las joyas y los expositores de joyas en Murostar (www.murostar.com); las bandejas de instrumental y la solución salina se encuentran a buen precio en distintos proveedores, compara tú mismo los precios; ver también el módulo 11, lección «Compras».",
  "prototyp": "Con el paquete Completo te enviamos el set de práctica por correo. Con los paquetes Básico y Práctica, el material lo consigues tú (con él, en el laboratorio de práctica, solo perforas el modelo de silicona). Una vista previa del paquete inicial con cantidades la ves ya en el módulo 11, lección «Compras». La lista completa de materiales con la oferta para cambiar de paquete está en la página final «Cierre: lista de materiales y oferta», que se abre cuando apruebas el simulacro de examen. Compramos casi todo en Youlindo (tienda asociada de la Academia) y las agujas o cánulas, las joyas y los expositores de joyas en Murostar (www.murostar.com); las bandejas de instrumental y la solución salina se encuentran a buen precio en distintos proveedores, compara tú mismo los precios; ver también el módulo 11, lección «Compras».",
  "knopf": "Ir a la tienda de Youlindo",
  "liste": [
    {
      "name": "Oreja de silicona de práctica (obligatoria) y almohadilla de práctica (piel de práctica, opcional)",
      "wofuer": "Marcar, colocar la pinza y perforarla en los ejercicios de perforación",
      "module": [
        3,
        8
      ],
      "imSet": true
    },
    {
      "name": "Cánulas intravenosas 18G y 16G, estériles (para todos los ejercicios de perforación en el modelo de silicona, al menos 30 × 18G y 10 × 16G)",
      "wofuer": "Manejar la cánula (ejercicio en seco con el capuchón puesto) y perforar el modelo de silicona en los ejercicios de perforación (en el laboratorio de práctica solo silicona)",
      "module": [
        1,
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Contenedor pequeño para objetos punzantes",
      "wofuer": "Desechar las cánulas con seguridad",
      "module": [
        5,
        7
      ],
      "imSet": true
    },
    {
      "name": "Snaptiles (de un solo uso)",
      "wofuer": "Sujetar el tejido en lóbulo, upper lobe, hélix, trago, conch, ceja, nostril, labret, Medusa, Monroe y Madonna",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Pinzas de gasa",
      "wofuer": "Sujetar el tejido en lengua, ombligo y pezón",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Pinza de septum",
      "wofuer": "Sujetar el tabique nasal en el septum",
      "module": [
        7,
        8
      ],
      "imSet": true
    },
    {
      "name": "Tijeras (para el cono de la cánula)",
      "wofuer": "Cortar el cono de la cánula (verde en 18G, gris en 16G) tras la perforación",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Pinza de sujeción (opcional)",
      "wofuer": "En el tragus, sacar un poco el tubito; para enroscar la bola no la necesitas",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Pinza para bolas",
      "wofuer": "Coger las bolas y enroscarlas",
      "module": [
        7,
        9
      ],
      "imSet": true
    },
    {
      "name": "Pinzas de precisión",
      "wofuer": "Colocar la bola en el aro de bola cautiva",
      "module": [
        7
      ],
      "imSet": true
    },
    {
      "name": "Pinzas para abrir y cerrar aros",
      "wofuer": "Pinza para abrir aros: abrir un poco el aro de bola cautiva para que la bola pueda entrar o salir. Pinza para cerrar aros: solo hace falta si un aro se abrió demasiado y se deformó; con ella lo enderezas",
      "module": [
        6,
        7
      ],
      "imSet": true
    },
    {
      "name": "Marcador cutáneo desechable",
      "wofuer": "Marcar los puntos; en el cliente usas un marcador cutáneo desechable estéril; en el modelo de silicona basta un bolígrafo normal",
      "module": [
        3,
        8,
        9
      ],
      "imSet": true
    },
    {
      "name": "Guantes desechables (nitrilo, para practicar con silicona) y empapadores desechables",
      "wofuer": "Preparar el puesto de trabajo y ponerse los guantes",
      "module": [
        5
      ],
      "imSet": true
    },
    {
      "name": "Joyas de práctica: 5 labrets 1,2 × 8 mm (3 para el upper lobe, 1 para el lóbulo y 1 para el trago), 1 labret 1,2 × 7 mm (nostril), 2 labrets 1,2 × 9 mm (concha interna y externa), 4 labrets 1,2 × 10 mm (labret, Medusa, Monroe, Madonna), 1 BCR (aro de bola cautiva) 1,2 mm, diámetro interior 10 mm (hélix), 1 herradura 1,2 mm, diámetro interior 8 mm (septum), 1 banana 1,2 × 12 mm (ceja), 1 barbell de titanio 1,6 × 20 mm (lengua), 1 banana 1,6 × 14 mm (ombligo), 1 barbell 1,6 × 16 mm (pezón), 1 barbell 1,6 × 38 mm (industrial)",
      "wofuer": "Identificar, medir y colocar joyas",
      "module": [
        1,
        6,
        7
      ],
      "imSet": true
    },
    {
      "name": "Desinfectante de manos",
      "wofuer": "Preparar las manos",
      "module": [
        5
      ],
      "imSet": false
    },
    {
      "name": "Regla con milímetros (solo en el modelo)",
      "wofuer": "Marcar distancias y simetría",
      "module": [
        8,
        9
      ],
      "imSet": false
    },
    {
      "name": "Pie de rey",
      "wofuer": "Medir el grosor y la longitud de las joyas",
      "module": [
        6
      ],
      "imSet": false
    },
    {
      "name": "Linterna (idealmente de luz verde)",
      "wofuer": "Reconocer vasos sanguíneos en la oreja",
      "module": [
        3
      ],
      "imSet": false
    },
    {
      "name": "Impresiones de las plantillas (plantilla de práctica, consentimiento, instrucciones de cuidado)",
      "wofuer": "Juegos de roles y registro de prácticas",
      "module": [
        2,
        9,
        10
      ],
      "imSet": false,
      "vorlage": true
    },
    {
      "name": "Nariz, boca, lengua y ombligo de silicona",
      "wofuer": "Ejercicios de perforación nostril, septum, labret, Medusa/Monroe/Madonna, lengua y ombligo: con el paquete Completo, en el kit de práctica; con los paquetes Básico y Práctica te consigues los modelos tú mismo. La nariz de silicona es obligatoria: el nostril y el septum solo los perforas en personas cuando los hayas practicado en ella (excepción: el día de práctica bajo la supervisión del instructor). Boca, lengua y ombligo son opcionales: si quieres más práctica para ellos, consigue el modelo correspondiente.",
      "module": [
        8
      ],
      "imSet": true
    },
    {
      "name": "Almohadilla de práctica de silicona (piel de práctica)",
      "wofuer": "Ejercicios de perforación ceja y pezón (opcional, recomendado)",
      "module": [
        8
      ],
      "imSet": true
    }
  ]
};

/* Ejercicios de perforación en el modelo de silicona: se perfora en todos los paquetes, también el Básico (decisión del instructor), pero solo en el modelo de silicona.
   Completo con el kit de práctica de la Academia, Básico y Práctica con material comprado por uno mismo. Quien no figure en pakete ve los ejercicios en modo «solo mirar».
   Se perfora exclusivamente en silicona. Procedimiento según el libro del curso págs. 111–112 (pasos 9–19), valores de las fichas técnicas (módulo 8).
   clip: id de un clip en inhalte/clips.js. Si el clip todavía falta, los participantes no ven nada; en el modo de revisión aparece un aviso.
   Lista de rodaje de los clips: CLIPS-PRAXISLABOR.md en la carpeta principal. */
window.KURS.labor.stich = {
  pakete: ["basis", "praxis", "komplett"],
  einleitung: "Ahora perforas tú mismo, en el laboratorio de práctica solo en el modelo de silicona (modelo de práctica), siguiendo el procedimiento del módulo 9 y las fichas técnicas del módulo 8. Con el paquete Completo usas tu kit de práctica; con los paquetes Básico y Práctica, el material de la lista de materiales. Mira primero la animación (el clip real llegará pronto) y después practica. En el modelo de silicona practicas hasta que te sientas seguro. Para la ceja y el pezón practicas en la almohadilla de práctica de silicona (piel de práctica). Al final encontrarás ejercicios para nariz (nostril, septum), boca (labret, Medusa, Monroe, Madonna), lengua y ombligo en el modelo de silicona correspondiente: con el paquete Completo, estos modelos están en tu kit de práctica; con los paquetes Básico y Práctica te consigues los modelos tú mismo. Los únicos modelos de práctica obligatorios son la oreja y la nariz de silicona: los piercings de oreja y nariz (lobe, upper lobe, helix, tragus, conch, nostril, septum) solo los perforas en personas cuando los hayas practicado en el modelo correspondiente (excepción: el día de práctica bajo la supervisión del instructor). Para boca, lengua, ombligo, ceja y pezón se recomienda practicar en el modelo o en la almohadilla, pero no es obligatorio: si quieres más práctica para ellos, consigue el modelo correspondiente. La animación te muestra el procedimiento, pero no sustituye la práctica. Al final está el industrial: pertenece al grupo B, a personas solo lo perforas con experiencia. Si has reservado un día de práctica, lleva tus modelos de silicona perforados y el registro de práctica: allí revisaremos juntos tus canales de perforación.",
  zuschauen: "En estas animaciones (el clip real llegará pronto) ves cómo se perfora: en el modelo de silicona, paso a paso, siguiendo el procedimiento del módulo 9 y las fichas técnicas del módulo 8. Fíjate bien y repite los pasos en voz alta. En el laboratorio de práctica tú mismo solo perforas el modelo de silicona. Con el paquete Básico perforas a personas solo cuando hayas terminado el curso y practicado en silicona hasta sentirte seguro; con el paquete Práctica o Completo, primero el día de práctica bajo supervisión.",
  sicherheit: [
    "En el laboratorio de práctica solo se perfora en el modelo de silicona (modelo de práctica), en todos los paquetes: ni en ti, ni en otros, ni en animales, ni siquiera «solo para probar».",
    "Nunca vuelvas a meter las cánulas en el capuchón protector. La aguja de acero va directamente al contenedor para objetos punzantes después de retirarla; el contenedor lleno se cierra bien y se desecha con los residuos generales.",
    "Trabaja con guantes sobre un empapador desechable, sin distracciones y fuera del alcance de los niños. Guarda las cánulas y el contenedor bajo llave.",
    "Si a pesar de todo te pinchas, se aplica la lista de control «Tras un pinchazo con aguja» del módulo 5.",
    "Los únicos modelos de práctica obligatorios son la oreja y la nariz de silicona: los piercings de oreja y nariz (lobe, upper lobe, helix, tragus, conch, nostril, septum) solo los perforas en personas cuando los hayas practicado en el modelo correspondiente (excepción: el día de práctica bajo la supervisión del instructor). Para boca (labret, Medusa, Monroe, Madonna), lengua, ombligo, ceja y pezón se recomienda practicar en el modelo o en la almohadilla, pero no es obligatorio: si quieres más práctica para ellos, consigue el modelo correspondiente."
  ],
  set: ["Oreja de silicona (obligatoria para practicar)", "Nariz de silicona (obligatoria para practicar); modelos de silicona de boca, lengua y ombligo (opcionales)", "Almohadilla de práctica de silicona (piel de práctica) para ceja y pezón (opcional)", "Cánulas intravenosas: al menos 30 × 18G y 10 × 16G", "Contenedor pequeño para objetos punzantes", "Snaptiles", "Pinzas de gasa", "Pinza de septum", "Marcador cutáneo desechable", "Guantes desechables y empapador desechable", "Joyas de práctica: 5 labrets 1,2 × 8 mm (3 para el upper lobe, 1 para el lóbulo y 1 para el trago), 1 labret 1,2 × 7 mm (nostril), 2 labrets 1,2 × 9 mm (concha interna y externa), 4 labrets 1,2 × 10 mm (labret, Medusa, Monroe, Madonna), 1 BCR (aro de bola cautiva) 1,2 mm, diámetro interior 10 mm (hélix), 1 herradura 1,2 mm, diámetro interior 8 mm (septum), 1 banana 1,2 × 12 mm (ceja), 1 barbell de titanio 1,6 × 20 mm (lengua), 1 banana 1,6 × 14 mm (ombligo), 1 barbell 1,6 × 16 mm (pezón), 1 barbell 1,6 × 38 mm (industrial)", "Tijeras para el cono de la cánula", "Pinza de sujeción (opcional, por ejemplo para el tragus)", "Pinza para bolas", "Pinzas para abrir y cerrar aros", "Pinzas de precisión"],
  aufgaben: [
    {
      id: "stich-kanuele",
      titel: "Manejar la cánula con seguridad",
      modul: 7,
      clip: "labor-kanuele",
      clipText: "Sacar la cánula del envase, quitar el capuchón protector y, después de perforar, llevar la aguja de acero directamente al contenedor.",
      material: ["Cánula 18G", "Contenedor para objetos punzantes", "Guantes"],
      schritte: [
        "Colocar el contenedor de forma que lo alcances con la mano de trabajo sin cambiar el agarre.",
        "Sacar la cánula del envase sin tocar la aguja. Retirar el capuchón protector en línea recta y dejarlo a un lado.",
        "Sujetar la cánula por el mango y perforar la silicona (en cualquier sitio, solo para practicar el movimiento).",
        "Retirar la aguja de acero por el mango; la vaina de plástico se queda en la silicona. La aguja, de inmediato al contenedor.",
        "Repetir hasta que el movimiento, del envase al desecho, salga con fluidez y te sientas seguro."
      ],
      kontrolle: [
        "No he vuelto a poner el capuchón protector ni una sola vez.",
        "Al retirarla, la aguja ha ido de inmediato al contenedor, nunca a la mesa.",
        "La vaina de plástico se ha quedado en la silicona cada vez."
      ]
    },
    {
      id: "stich-lobe",
      titel: "Perforar un lobe y colocar un labret (obligatorio antes de hacer este piercing en personas)",
      modul: 9,
      clip: "labor-lobe",
      clipText: "Lobe en la oreja de silicona: marcar, pinza, perforar con 18G, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, empujar el labret, enroscar la bola.",
      material: ["Oreja de silicona", "Guantes", "Toallitas con alcohol", "Cánula 18G", "Contenedor para objetos punzantes", "Snaptile", "Marcador cutáneo", "Tijeras", "Labret 1,2 × 8 mm", "Pinza para bolas"],
      schritte: [
        "Limpiar el lóbulo con la toallita con alcohol y dejar secar un momento (paso 8); después, marcar los puntos de entrada y de salida (paso 9), no volver a pasar nada por encima, tampoco alcohol (paso 9a) y comprobar la marca (paso 10).",
        "Colocar la pinza; la marca queda en la ventana (paso 11).",
        "Perforar de forma limpia y controlada hacia el lado visible, es decir, desde delante, donde después irá la bola (paso 12).",
        "Retirar la aguja de acero y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. La vaina de plástico se queda en el canal de la perforación (pasos 13 y 13a).",
        "Cortar con las tijeras el cono verde de la cánula, de modo que solo el tubito transparente quede en el canal, e introducir el labret solo 2–3 mm en él (pasos 14 y 15).",
        "Empujar el labret a través del canal de la perforación, no tirar (paso 16). Retirar con cuidado el tubito (paso 17).",
        "Tomar la bola y enroscarla firmemente con la pinza para bolas o con los dedos enguantados; al otro lado, sujetar con un dedo para que la barra no gire (pasos 18 y 19).",
        "Repetir en distintos puntos del lóbulo hasta que te sientas seguro."
      ],
      kontrolle: [
        "La salida está como máximo a 1 mm de mi marca trasera.",
        "La barra atraviesa el lóbulo en línea recta, no inclinada.",
        "He empujado la joya, no he tirado de ella.",
        "La bola está bien firme y la placa queda plana por detrás."
      ]
    },
    {
      id: "stich-upperlobe",
      titel: "Upper lobe: tres perforaciones en fila (obligatorio antes de hacer este piercing en personas)",
      modul: 8,
      clip: "labor-upper-lobe",
      clipText: "Marcar tres puntos de upper lobe a la misma distancia, medirlos y perforarlos uno tras otro.",
      material: ["Oreja de silicona", "Toallitas con alcohol", "Tres cánulas 18G", "Snaptile", "Marcador cutáneo", "Calibre o regla", "Tres labrets 1,2 × 8 mm"],
      schritte: [
        "Limpiar la zona con la toallita con alcohol (paso 8). Marcar tres puntos en la parte superior del lóbulo a la misma distancia y comprobarlos con el calibre. Después, no volver a pasar nada por encima, tampoco alcohol (paso 9a).",
        "Solo cuando las distancias sean correctas: perforar cada punto siguiendo el procedimiento del ejercicio anterior y colocarle un labret.",
        "Hacer una foto de frente y evaluar la fila."
      ],
      kontrolle: [
        "Las tres distancias difieren entre sí como máximo 1 mm.",
        "La fila sigue una línea uniforme; ninguno de los puntos se sale.",
        "Cada salida está como máximo a 1 mm de la marca trasera."
      ]
    },
    {
      id: "stich-helix",
      titel: "Helix con BCR (aro de bola cautiva) (obligatorio antes de hacer este piercing en personas)",
      modul: 8,
      clip: "labor-helix",
      clipText: "Perforar un helix en la oreja de silicona y colocar un aro de bola cautiva; la bola queda sujeta por la tensión del aro.",
      material: ["Oreja de silicona", "Toallitas con alcohol", "Cánula 18G", "Snaptile", "Marcador cutáneo", "Tijeras", "BCR (aro de bola cautiva) 1,2 mm, diámetro interior 10 mm", "Pinza para abrir aros", "Pinzas de precisión"],
      schritte: [
        "Limpiar los puntos de entrada y de salida con una toallita con alcohol, marcar después el punto en el borde de la oreja (ficha técnica Helix, módulo 8), no volver a pasar nada por encima, tampoco alcohol y fijarlo con la pinza (pasos 8, 9, 9a y 11).",
        "Perforar, retirar la aguja de acero y tirarla de inmediato al contenedor, solo entonces quitar la pinza; cortar el cono de la cánula.",
        "Abrir el aro con cuidado con la pinza para abrir aros, introducir un extremo en la vaina y empujarlo a través del canal de la perforación.",
        "Retirar el tubito, volver a abrir un poco el aro con la pinza para abrir aros y colocar la bola con las pinzas de precisión. El aro la sujeta con su tensión; para esto no necesitas la pinza para cerrar aros."
      ],
      kontrolle: [
        "El aro queda redondo y sin dobleces; no lo he abierto de más.",
        "La tensión del aro sujeta firmemente la bola; no se sale al girar el aro.",
        "El canal de la perforación atraviesa en línea recta el cartílago de la oreja de silicona."
      ]
    },
    {
      id: "stich-tragus",
      titel: "Trago con labret (obligatorio antes de hacer este piercing en personas)",
      modul: 8,
      clip: "labor-tragus",
      clipText: "Trago en la oreja de silicona: marcar, Snaptile, apartar el trago del conducto auditivo, perforar con 18G desde delante, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, sacar un poco el tubito por detrás, empujar el labret desde detrás, enroscar la bola por delante.",
      material: ["Oreja de silicona", "Guantes", "Toallitas con alcohol", "Cánula 18G", "Contenedor para objetos punzantes", "Snaptile", "Marcador cutáneo", "Tijeras", "Labret 1,2 × 8 mm", "Pinza para bolas", "Pinza de sujeción (opcional, para sacar el tubito)"],
      schritte: [
        "Limpiar los puntos de entrada y de salida con una toallita con alcohol, marcar después el punto en el centro del trago (ficha técnica Trago, módulo 8), no volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar el Snaptile con la ventana sobre la marca; con él, apartar un poco el trago del conducto auditivo (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 18G desde delante a través de la ventana, solo hasta que la punta asome por detrás. Así la aguja no entra en el oído (paso 12).",
        "Retirar la aguja de acero hacia delante y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Por delante, cortar el cono verde con las tijeras. Sacar un poco el tubito por detrás con la pinza de sujeción para tener más espacio. Introducir el labret solo 2–3 mm en el tubito desde detrás; el disco se queda detrás, junto al conducto auditivo (pasos 14 y 15). Del tubito puedes tirar; la joya siempre se empuja.",
        "Empujar el labret, no tirar. Retirar el tubito, enroscar la bola por delante con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19).",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "La punta solo asomó por detrás; no he perforado hacia el conducto auditivo.",
        "La bola queda delante y el disco detrás, junto al conducto auditivo.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza.",
        "He tirado del tubito, pero el labret lo he empujado."
      ]
    },
    {
      id: "stich-conch",
      titel: "Conch con labret (obligatorio antes de hacer este piercing en personas)",
      modul: 8,
      clip: "labor-conch",
      clipText: "Conch en la oreja de silicona: marcar la concha interna y, detrás, el punto de salida, Snaptile, perforar con 18G recto de delante hacia atrás, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, empujar el labret desde detrás, enroscar la bola por delante.",
      material: ["Oreja de silicona", "Guantes", "Toallitas con alcohol", "Cánula 18G", "Contenedor para objetos punzantes", "Snaptile", "Marcador cutáneo", "Tijeras", "Labret 1,2 × 9 mm", "Pinza para bolas"],
      schritte: [
        "Limpiar los puntos de entrada y de salida con una toallita con alcohol. Después marcar el punto en el centro de la concha interna, en la hendidura delante del conducto auditivo, y detrás de la oreja el punto de salida opuesto (ficha técnica Conch, módulo 8). No volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar el Snaptile con la ventana justo sobre la marca (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 18G recto de delante hacia atrás a través del cartílago. En un cliente, detrás de la oreja está la cabeza: solo hasta que la punta salga con seguridad por detrás (paso 12).",
        "Retirar la aguja de acero hacia delante y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Por delante, cortar el cono verde con las tijeras. Doblar la oreja un poco hacia delante e introducir el labret solo 2–3 mm en el tubito desde detrás; el disco se queda detrás de la oreja (pasos 14 y 15).",
        "Empujar el labret, no tirar. Retirar el tubito, enroscar la bola por delante con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19).",
        "Cuando te sientas seguro con la concha interna, practica también la concha externa: la perforas igual, también solo con la cánula.",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "La entrada y la salida quedan como máximo a 1 mm de mis marcas.",
        "He perforado recto de delante hacia atrás y solo hasta que la punta salió con seguridad por detrás.",
        "La bola queda delante en la concha y el disco detrás de la oreja.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza."
      ]
    },
    {
      id: "stich-augenbraue",
      titel: "Ceja en la almohadilla de práctica de silicona (recomendado)",
      modul: 8,
      clip: "labor-augenbraue",
      clipText: "Ceja: dos puntos uno encima del otro, a unos 8 mm, levantar un pequeño pliegue con el Snaptile, perforar con 18G de abajo arriba, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, empujar la banana desde arriba, enroscar la bola de abajo.",
      material: ["Almohadilla de práctica de silicona (piel de práctica)", "Guantes", "Toallitas con alcohol", "Cánula 18G", "Contenedor para objetos punzantes", "Snaptile", "Marcador cutáneo", "Regla o pie de rey (regla solo en el modelo; en el cliente, el pie de rey desinfectado)", "Tijeras", "Banana 1,2 × 12 mm", "Pinza para bolas"],
      schritte: [
        "En un cliente, solo perforas en el tercio externo de la ceja, hacia la sien. No afeites los pelos de la ceja, solo alísalos. En la almohadilla: limpiar los puntos de entrada y de salida con una toallita con alcohol y marcar dos puntos uno encima del otro, a unos 8 mm: abajo la entrada, arriba la salida (ficha técnica Ceja, módulo 8). Medir, no volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar el Snaptile y levantar con él la almohadilla formando un pequeño pliegue; las dos marcas quedan una encima de la otra en la ventana (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 18G de abajo arriba por las dos marcas hasta que la punta salga por arriba (paso 12).",
        "Retirar la aguja de acero hacia abajo y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Abajo, cortar el cono verde con las tijeras. Introducir la banana (la bola de arriba ya está enroscada) solo 2–3 mm en el tubito desde arriba (pasos 14 y 15).",
        "Empujar la banana, no tirar; ella empuja el tubito hacia fuera por abajo. Retirar el tubito, enroscar la bola de abajo con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19). En un cliente, al rociar el Kodan cubres el ojo con una gasa.",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "Los dos puntos están uno encima del otro, a unos 8 mm.",
        "He perforado de abajo arriba; la punta ha salido justo sobre la marca de arriba.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza.",
        "Lo sé: en un cliente solo se perfora en el tercio externo, los pelos de la ceja no se afeitan y al aplicar el Kodan se cubre el ojo."
      ]
    },
    {
      id: "stich-brustwarze",
      titel: "Pezón en la almohadilla de práctica de silicona (recomendado)",
      modul: 8,
      clip: "labor-brustwarze",
      clipText: "Pezón: marcar dos puntos a la misma altura, pinza de gasa, perforar en horizontal con 16G por los dos puntos, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, empujar el barbell desde el lado de salida, enroscar la segunda bola, cubrir con un apósito.",
      material: ["Almohadilla de práctica de silicona (piel de práctica)", "Guantes", "Toallitas con alcohol", "Cánula 16G", "Contenedor para objetos punzantes", "Pinza de gasa", "Marcador cutáneo", "Regla (solo en el modelo; en el cliente, el calibre desinfectado)", "Tijeras", "Barbell 1,6 × 16 mm", "Pinza para bolas", "Apósito estéril"],
      schritte: [
        "En un cliente, este se descubre el torso y tú marcas en la base del pezón, donde se une a la areola. Hay pezones invertidos, que están retraídos hacia dentro. Se puede intentar sacarlos con cuidado presionando. Pero como principiante, los pezones invertidos pertenecen al grupo B. Los pezones normales los perforas como se describe. En la almohadilla: limpiar los puntos de entrada y de salida con una toallita con alcohol, marcar un punto a la izquierda y otro a la derecha a la misma altura (ficha técnica Pezón, módulo 8), no volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar la pinza de gasa sobre los dos puntos; en la almohadilla, levantar con ella un pliegue, como luego el pezón (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 16G en horizontal por los dos puntos (paso 12). La dirección de la perforación (desde fuera o desde dentro) no es lo decisivo. Lo importante es que la aguja pase en horizontal exactamente por los dos puntos. Perfora desde el lado que veas mejor.",
        "Retirar la aguja de acero hacia el lado de entrada y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "En el lado de entrada, cortar el cono gris con las tijeras. Introducir el barbell (en este extremo la bola ya está puesta) solo 2–3 mm en el tubito desde el lado de salida (pasos 14 y 15).",
        "Empujar el barbell detrás, no tirar; él empuja el tubito hacia fuera por el lado de entrada. Retirar el tubito, enroscar la segunda bola con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19). Por último, cubrir con un apósito estéril (paso 22).",
        "Repetir hasta que te sientas seguro. Si puedes, perfora tu primer pezón en el día de práctica bajo supervisión. Sin día de práctica te recomendamos practicar especialmente a fondo en la almohadilla. Puedes añadir un día de práctica después del curso: en la página final lo recibes a un precio exclusivo para graduados."
      ],
      kontrolle: [
        "Los dos puntos están a la misma altura y el canal va en horizontal.",
        "La entrada y la salida quedan como máximo a 1 mm de mis marcas.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza.",
        "El barbell tiene longitud extra para la hinchazón."
      ]
    },
    {
      id: "stich-schmuck",
      titel: "Asegurar y cambiar joyas",
      modul: 7,
      clip: "labor-schmuck",
      clipText: "Enroscar una bola con la pinza para bolas sujetando con un dedo al otro lado, abrir un aro de bola cautiva y colocar la bola con pinzas, cambiar joyas en la oreja de silicona.",
      material: ["Oreja de silicona con canales perforados", "Pinza para bolas", "Pinza para abrir aros", "Pinzas de precisión", "Joyas de práctica"],
      schritte: [
        "Tomar una bola con la pinza para bolas y enroscarla en la barra; al otro lado, sujetar con un dedo para que la barra no gire.",
        "Abrir un poco un aro de bola cautiva con los alicates de apertura, sacar la bola y volver a colocarla con pinzas. El aro la sujeta con su tensión.",
        "En un canal de perforación ya hecho, cambiar el labret por un BCR y viceversa.",
        "Recuerda: con un cliente real, la joya inicial solo se cambia tras la cicatrización completa (módulo 10)."
      ],
      kontrolle: [
        "No se me ha caído ni ha salido disparada ninguna bola.",
        "El aro está redondo y la bola queda firme en el hueco.",
        "Puedo explicar por qué con un cliente la joya inicial no se cambia pronto."
      ]
    },
    {
      id: "stich-ablauf",
      titel: "Todo el procedimiento en tiempo real",
      modul: 9,
      clip: "labor-ablauf",
      clipText: "El procedimiento completo en la oreja de silicona, desde el puesto de trabajo hasta las instrucciones de cuidado, a velocidad normal.",
      material: ["Kit de práctica completo", "Una segunda persona como «cliente»", "Formulario de consentimiento e instrucciones de cuidado (plantillas)"],
      schritte: [
        "Recorre el procedimiento del módulo 9 del paso 4 al 26, con los añadidos 4a, 8a, 9a, 13a: la segunda persona rellena el formulario de consentimiento y tú preparas el puesto de trabajo.",
        "Se perfora en la oreja de silicona colocada junto a la persona; todo lo demás (conversación, mostrar la marca, instrucciones de cuidado) lo haces con ella.",
        "Pide a la persona que controle el reloj y que al final diga qué le ha llamado la atención."
      ],
      kontrolle: [
        "No me he saltado ningún paso y he respetado el orden.",
        "Entre medias he preguntado cómo se encontraba (circulación).",
        "He explicado las instrucciones de cuidado de palabra y las he entregado por escrito."
      ]
    },
    {
      id: "stich-nostril",
      titel: "Nostril en la nariz de silicona (obligatorio antes de hacer este piercing en personas)",
      modul: 8,
      clip: "labor-nostril",
      clipText: "Nostril en la nariz de silicona: marcar, Snaptile, perforar con 18G desde fuera, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, empujar el labret desde dentro, enroscar la bola por fuera.",
      material: ["Con el paquete Completo, en el kit de práctica; con los paquetes Básico y Práctica te consigues el modelo tú mismo si quieres hacer este piercing. La animación te muestra el procedimiento. Pero en personas solo haces este piercing cuando lo hayas practicado en el modelo adecuado (excepción: el día de práctica bajo la supervisión del instructor).", "Nariz de silicona", "Guantes", "Toallitas con alcohol", "Cánula 18G", "Contenedor para objetos punzantes", "Snaptile", "Marcador cutáneo", "Tijeras", "Labret 1,2 × 7 mm", "Pinza para bolas"],
      schritte: [
        "Limpiar los puntos de entrada y de salida con una toallita con alcohol, marcar después el punto en el ala de la nariz (ficha técnica Nostril, módulo 8), no volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar el Snaptile con la ventana sobre la marca; con él, doblar el ala un poco hacia arriba (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 18G desde fuera a través de la ventana; la punta sale dentro del orificio nasal (paso 12).",
        "Retirar la aguja de acero hacia fuera y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Por fuera, cortar el cono verde con las tijeras. Introducir el labret solo 2–3 mm en el tubito desde dentro, desde el orificio nasal; el disco se queda dentro (pasos 14 y 15).",
        "Empujar el labret, no tirar. Retirar el tubito, enroscar la bola por fuera con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19).",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "La bola queda fuera y el disco dentro del orificio nasal.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza.",
        "He empujado el labret, no he tirado de él.",
        "La barra tiene longitud extra para la hinchazón."
      ]
    },
    {
      id: "stich-septum",
      titel: "Septum en la nariz de silicona (obligatorio antes de hacer este piercing en personas)",
      modul: 8,
      clip: "labor-septum",
      clipText: "Septum en la nariz de silicona: buscar el sweet spot al tacto y marcarlo, pinza de septum, perforar con 18G de derecha a izquierda, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, empujar la herradura desde el lado de salida, enroscar la segunda bola.",
      material: ["Con el paquete Completo, en el kit de práctica; con los paquetes Básico y Práctica te consigues el modelo tú mismo si quieres hacer este piercing. La animación te muestra el procedimiento. Pero en personas solo haces este piercing cuando lo hayas practicado en el modelo adecuado (excepción: el día de práctica bajo la supervisión del instructor).", "Nariz de silicona", "Guantes", "Toallitas con alcohol", "Cánula 18G", "Contenedor para objetos punzantes", "Pinza de septum", "Marcador cutáneo", "Tijeras", "Herradura 1,2 mm, diámetro interior 8 mm", "Pinza para bolas"],
      schritte: [
        "Limpiar los puntos de entrada y de salida con una toallita con alcohol. Buscar al tacto el sweet spot, la zona fina entre el cartílago del tabique nasal y la punta de la nariz, y marcarlo (ficha técnica Septum, módulo 8). No volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar la pinza de septum recta en el sweet spot, con la ventana justo sobre la zona fina (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 18G de derecha a izquierda a través de la ventana (paso 12).",
        "Retirar la aguja de acero hacia el lado de entrada y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza de septum. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "En el lado de entrada, cortar el cono verde con las tijeras. La herradura ya tiene una bola en un extremo: introducir el extremo libre solo 2–3 mm en el tubito desde el lado de salida (pasos 14 y 15).",
        "Empujar la herradura por el canal, no tirar; el tubito sale por el lado de entrada. Retirar el tubito y enroscar la segunda bola con la pinza para bolas (pasos 16 a 19). Las bolas miran hacia abajo.",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "El canal está en el sweet spot, no en el cartílago.",
        "He perforado recto de derecha a izquierda.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza de septum.",
        "La herradura está colocada y las bolas miran hacia abajo."
      ]
    },
    {
      id: "stich-labret",
      titel: "Labret en la boca de silicona (recomendado)",
      modul: 8,
      clip: "labor-labret",
      clipText: "Labret en la boca de silicona: marcar centrado bajo el labio inferior, Snaptile, perforar con 18G desde fuera hacia la boca, retirar la aguja y tirarla al contenedor, quitar la pinza, empujar desde dentro el labret con unos 4 mm de longitud extra, enroscar la bola por fuera.",
      material: ["Con el paquete Completo, en el kit de práctica; con los paquetes Básico y Práctica te consigues el modelo tú mismo si quieres practicar este piercing. La animación te muestra el procedimiento. Aquí se recomienda practicar en el modelo, pero no es obligatorio: si quieres más práctica para ello, consigue el modelo correspondiente.", "Boca de silicona", "Guantes", "Toallitas con alcohol", "Cánula 18G", "Contenedor para objetos punzantes", "Snaptile", "Marcador cutáneo", "Tijeras", "Labret 1,2 × 10 mm (unos 4 mm de longitud extra)", "Pinza para bolas"],
      schritte: [
        "Con un cliente, antes se enjuaga 1 minuto con Chlorhexamed y secas el interior con una gasa estéril. Limpiar la piel de fuera con una toallita con alcohol, dentro de la boca no. Marcar después el punto centrado bajo el labio inferior, a más de 3 mm del rojo del labio (ficha técnica Labret, módulo 8), no volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar el Snaptile con la ventana sobre la marca (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 18G desde fuera a través de la ventana hacia la boca. Detrás está la encía (paso 12).",
        "Retirar la aguja de acero hacia fuera y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Por fuera, cortar el cono verde con las tijeras. Introducir el labret con unos 4 mm de longitud extra solo 2–3 mm en el tubito desde dentro de la boca; el disco se queda dentro (pasos 14 y 15).",
        "Empujar el labret, no tirar. Retirar el tubito, enroscar la bola por fuera con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19).",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "La marca está centrada y a más de 3 mm del rojo del labio.",
        "La bola queda fuera y el disco dentro de la boca.",
        "He elegido un labret con unos 4 mm de longitud extra porque el labio puede hincharse mucho.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza."
      ]
    },
    {
      id: "stich-medusa",
      titel: "Medusa, Monroe y Madonna en la boca de silicona (recomendado)",
      modul: 8,
      clip: "labor-medusa",
      clipText: "Medusa en la boca de silicona: marcar en el centro del filtrum, Snaptile, perforar con 18G desde fuera hacia la boca, retirar la aguja y tirarla al contenedor, quitar la pinza, cortar el cono de la cánula, empujar el labret con unos 4 mm de longitud extra desde dentro, enroscar la bola por fuera. Monroe y Madonna igual, solo desplazados hacia un lado.",
      material: ["Con el paquete Completo, en el kit de práctica; con los paquetes Básico y Práctica te consigues el modelo tú mismo si quieres practicar estos piercings. La animación te muestra el procedimiento. Aquí se recomienda practicar en el modelo, pero no es obligatorio: si quieres más práctica para ellos, consigue el modelo correspondiente.", "Boca de silicona", "Guantes", "Toallitas con alcohol", "Gasa estéril", "Cánulas 18G (una por piercing)", "Contenedor para objetos punzantes", "Snaptile", "Marcador cutáneo", "Tijeras", "Labrets 1,2 × 10 mm (uno por piercing)", "Pinza para bolas"],
      schritte: [
        "En un cliente, este se enjuaga antes 1 minuto con Chlorhexamed y tú secas con toques el interior del labio con una gasa estéril; por dentro nada de toallita con alcohol. Comprueba por dentro el frenillo labial: si está en medio, lo rechazas. Limpiar la piel por fuera con una toallita con alcohol. Después marcar el punto en el centro del filtrum, el surco entre la nariz y el labio superior, a más de 3 mm del borde bermellón (ficha técnica Labret, módulo 8). No volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10).",
        "Colocar el Snaptile con la ventana sobre la marca; con él, tirar un poco del labio superior hacia delante, lejos de los dientes (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 18G desde fuera a través de la ventana hacia la boca. Detrás están los dientes y la encía (paso 12).",
        "Retirar la aguja de acero hacia fuera y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Por fuera, cortar el cono verde con las tijeras. Introducir el labret con unos 4 mm de longitud extra solo 2–3 mm en el tubito desde dentro de la boca; el disco se queda dentro (pasos 14 y 15).",
        "Empujar el labret, no tirar. Retirar el tubito, enroscar la bola por fuera con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19).",
        "Después practicar la Monroe y la Madonna, cada una con una cánula nueva y un labret nuevo: las perforas igual, solo desplazadas hacia un lado, más o menos encima del colmillo, entre el filtrum y la comisura de la boca, con la misma distancia al borde bermellón. La Monroe va en el lado izquierdo de la cara y la Madonna en el derecho.",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "La Medusa está en el centro del filtrum, a más de 3 mm del borde bermellón.",
        "La Monroe y la Madonna están más o menos encima del colmillo, con la misma distancia al borde bermellón.",
        "La bola queda fuera y el disco dentro; he elegido unos 4 mm de longitud extra.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza."
      ]
    },
    {
      id: "stich-zunge",
      titel: "Lengua en la lengua de silicona (recomendado)",
      modul: 8,
      clip: "labor-zunge",
      clipText: "Lengua en el modelo de silicona: marcar un punto en el centro, pinza de gasa, perforar con 16G desde abajo delante del frenillo, retirar la aguja y tirarla al contenedor, quitar la pinza, empujar desde abajo el barbell (al menos 19 mm, nosotros usamos 20 mm), enroscar la bola de arriba.",
      material: ["Con el paquete Completo, en el kit de práctica; con los paquetes Básico y Práctica te consigues el modelo tú mismo si quieres practicar este piercing. La animación te muestra el procedimiento. Aquí se recomienda practicar en el modelo, pero no es obligatorio: si quieres más práctica para ello, consigue el modelo correspondiente.", "Lengua de silicona", "Guantes", "Gasa estéril", "Cánula 16G", "Contenedor para objetos punzantes", "Pinza de gasa", "Marcador cutáneo", "Tijeras", "Barbell de titanio 1,6 × 20 mm (al menos 19 mm)", "Pinza para bolas"],
      schritte: [
        "Con un cliente, primero se enjuaga 1 minuto con Chlorhexamed y después secas la lengua con una gasa estéril; en la lengua, ni toallita con alcohol ni Kodan. En el modelo solo la secas. Después dibujar un punto en el centro de la lengua, a unos 1,5–2 cm de la punta (ficha técnica Lengua, módulo 8). Solo se marca este punto de arriba; la entrada de abajo no se marca. Comprobar la marca (pasos 9 y 10).",
        "Colocar la pinza de gasa sobre el punto, centrada arriba y abajo (paso 11).",
        "Perforar con la cánula 16G desde abajo, de forma limpia y controlada, un poco inclinado hacia arriba: la entrada está abajo en el centro, delante del frenillo, entre las dos venas y la punta sale arriba justo en el punto (paso 12).",
        "Retirar la aguja de acero hacia abajo y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Por debajo, cortar el cono gris con las tijeras. Introducir el barbell (al menos 19 mm, nosotros usamos 20 mm; la bola de abajo ya está puesta) solo 2–3 mm en el tubito desde abajo (pasos 14 y 15).",
        "Empujar el barbell desde abajo, no tirar; saca el tubito por arriba. Retirar el tubito, enroscar la bola de arriba sujetando con un dedo por abajo (pasos 16 a 19).",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "He perforado de abajo arriba y el frenillo no está lesionado.",
        "La punta ha salido arriba justo en el punto.",
        "El barbell mide al menos 19 mm.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza."
      ]
    },
    {
      id: "stich-bauchnabel",
      titel: "Ombligo en el ombligo de silicona (recomendado)",
      modul: 8,
      clip: "labor-bauchnabel",
      clipText: "Ombligo en el modelo de silicona: marcar dos puntos, pinza de gasa, perforar con 16G de arriba abajo, retirar la aguja y tirarla al contenedor, quitar la pinza, empujar la banana desde abajo, enroscar la bola de arriba, cubrir con un apósito.",
      material: ["Con el paquete Completo, en el kit de práctica; con los paquetes Básico y Práctica te consigues el modelo tú mismo si quieres practicar este piercing. La animación te muestra el procedimiento. Aquí se recomienda practicar en el modelo, pero no es obligatorio: si quieres más práctica para ello, consigue el modelo correspondiente.", "Ombligo de silicona", "Guantes", "Toallitas con alcohol", "Cánula 16G", "Contenedor para objetos punzantes", "Pinza de gasa", "Marcador cutáneo", "Regla (solo en el modelo; en el cliente, el calibre desinfectado)", "Tijeras", "Banana 1,6 × 14 mm", "Pinza para bolas", "Apósito estéril"],
      schritte: [
        "Limpiar los puntos de entrada y de salida con una toallita con alcohol. Marcar un punto arriba dentro del ombligo y otro 1 cm por encima, recto sobre la línea media del cuerpo (ficha técnica Ombligo, módulo 8), no volver a pasar nada por encima, tampoco alcohol y comprobar la marca (pasos 8, 9, 9a y 10). Con un cliente, marcas con él de pie y perforas con él tumbado.",
        "Colocar la pinza de gasa sobre los dos puntos (paso 11).",
        "Perforar de forma limpia y controlada con la cánula 16G de arriba abajo por ambos puntos hasta que la punta salga dentro del ombligo (paso 12).",
        "Retirar la aguja de acero por arriba y, en el mismo movimiento, tirarla de inmediato al contenedor; solo entonces quitar la pinza. El tubito se queda en el canal de la perforación (pasos 13 y 13a).",
        "Arriba, cortar el cono gris con las tijeras. Introducir la banana solo 2–3 mm en el tubito desde abajo, desde el ombligo; la bola de abajo ya está puesta (pasos 14 y 15).",
        "Empujar la banana, no tirar. Retirar el tubito, enroscar la bola de arriba con la pinza para bolas sujetando con un dedo al otro lado (pasos 16 a 19). Por último, cubrir con un apósito estéril (paso 22).",
        "Repetir hasta que te sientas seguro."
      ],
      kontrolle: [
        "Los dos puntos están rectos sobre la línea media, a 1 cm de distancia.",
        "He perforado de arriba abajo; la punta ha salido dentro del ombligo.",
        "He retirado la aguja de acero, la he tirado de inmediato al contenedor y solo después he quitado la pinza.",
        "La banana tiene longitud extra para la hinchazón."
      ]
    },
    {
      id: "stich-industrial",
      titel: "Industrial (grupo B – solo con experiencia en personas): dos canales de perforación en una línea",
      modul: 8,
      clip: "labor-industrial",
      clipText: "Industrial en la oreja de silicona: marcar los dos puntos de modo que un barbell de 38 mm pase en línea recta y después perforar con 16G.",
      material: ["Oreja de silicona", "Toallitas con alcohol", "Dos cánulas 16G", "Contenedor para objetos punzantes", "Marcador cutáneo", "Tijeras", "Barbell 1,6 × 38 mm", "Pinza para bolas"],
      schritte: [
        "Limpiar las dos zonas con la toallita con alcohol (paso 8). Después, marcar los dos puntos en el borde superior de la oreja (ficha técnica Industrial): cerca de la cabeza y enfrente, en el borde exterior. No volver a pasar nada por encima, tampoco alcohol (paso 9a).",
        "Sostener el barbell de prueba sobre las marcas: debe unir ambos puntos en línea recta sin doblar la oreja.",
        "Perforar ambos puntos con la cánula 16G (a mano alzada, como en la ficha técnica). Desechar cada aguja de inmediato.",
        "Después de cada perforación, cortar con las tijeras el cono gris de la cánula, de modo que en el canal solo quede el tubito transparente.",
        "Empujar el barbell a través de los dos tubitos; los va empujando por delante. Retirar cada tubito en cuanto salga. Después, tomar las bolas con la pinza para bolas y enroscarlas, sujetando con un dedo al otro lado."
      ],
      kontrolle: [
        "El barbell queda recto y no comprime el pabellón auricular.",
        "Los dos canales de perforación apuntan en la misma dirección; la barra se desliza sin forzar.",
        "He comprobado antes si las marcas encajan con la longitud de la joya."
      ]
    }
  ]
};
