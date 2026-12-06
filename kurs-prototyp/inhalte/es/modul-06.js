/* Módulo 06 – Materiales y joyería. Fuente: libro del curso cap. 7 (págs. 52–60) y cap. 8 (págs. 61–63), longitud extra pág. 74.
   Correcciones respecto al libro: «Chirurgenstahl» en lugar de «Chirurgiestahl», «Niob» en lugar de «Nionium» (ver KURS-RECHERCHE.md). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 6,
  titel: "Materiales y joyería",
  quelle: "Libro del curso cap. 7 y 8, págs. 52–63",
  ziel: "Sabes qué materiales sirven como joya inicial, reconoces los tipos de joyas más comunes y conoces la regla básica de la longitud extra.",
  lektionen: [
    {
      titel: "Titanio G23",
      seite: "S. 52–53",
      inhalt: [
        { typ: "text", text: "No todas las aleaciones de titanio sirven para el body piercing. Para la joyería de piercing de alta calidad se utiliza sobre todo el titanio G23 (titanio de grado 23, en el comercio también «Ti6Al4V ELI»). También existe titanio puro apto para implantes. El titanio G23 está normalizado como material para implantes, se usa por ejemplo en articulaciones artificiales y el cuerpo lo tolera bien." },
        { typ: "foto", id: "titan-schmuck", text: "Ejemplos de joyas (aros de bolitas y un nose screw curvado), no son joyas iniciales típicas." },
        { typ: "tabelle", kopf: ["Propiedad", "Qué significa"], zeilen: [
          ["Pesa solo la mitad que el acero", "Cómodo de llevar, incluso con barras largas"],
          ["Se puede colorear por anodizado", "Joyas de color sin recubrimiento, gracias a capas de óxido estables"],
          ["Libre de níquel", "Hipoalergénico, ideal como joya inicial"],
          ["Apenas conduce el calor o el frío", "Agradable sobre la piel"],
          ["Capa de óxido resistente", "Resistente a la corrosión y de color duradero"]
        ] },
        { typ: "grafik", id: "anodisieren" },
        { typ: "foto", id: "frei-anodisiert", text: "Láminas de titanio anodizado y un colgante: los colores se deben únicamente a la capa de óxido." }
      ],
      fragen: [
        ["¿Cuánto pesa el titanio G23 en comparación con el acero?", ["Aproximadamente la mitad", "Aproximadamente una cuarta parte", "Aproximadamente lo mismo", "Aproximadamente el doble"], "Una de sus propiedades.", "S. 52"],
        ["¿Cómo se puede colorear el titanio G23?", ["Mediante anodizado", "Mediante galvanizado con pigmentos", "Mediante pintura en polvo", "Mediante esmalte al horno"], "Un proceso electroquímico.", "S. 52"],
        ["¿Por qué el titanio G23 es hipoalergénico?", ["Es libre de níquel", "Está recubierto de PTFE", "Contiene vanadio, que inhibe las alergias", "Está bañado en oro"], "Por eso es ideal como joya inicial.", "S. 52"],
        ["¿Por qué el titanio G23 mantiene su color de forma duradera?", ["Por su resistente capa de óxido", "Porque el color está horneado", "Porque tiene recubrimiento PVD", "Porque apenas conduce el calor"], "Resistente a la corrosión.", "S. 53"],
        ["¿Para qué más está autorizado el titanio G23?", ["Para implantes como articulaciones artificiales", "Solo para joyas y relojes", "Solo para instrumental quirúrgico", "Solo para monturas de gafas"], "Normalizado como material para implantes.", "S. 53"]
      ]
    },
    {
      titel: "Blackline y oro circonio",
      seite: "S. 54",
      inhalt: [
        { typ: "text", text: "El titanio Blackline (negro) y el titanio oro circonio (dorado) son titanio G23 con un recubrimiento fino. Los recubrimientos pueden desgastarse; por eso ninguno de los dos se usa como joya inicial." }
      ],
      fragen: [
        ["¿Son aptos el titanio Blackline o el titanio oro circonio como joya inicial?", ["No, están recubiertos y los recubrimientos pueden desgastarse", "Sí, porque son de titanio G23", "Sí, pero solo en el lobe", "Solo el oro circonio, porque no contiene níquel"], "Como joya inicial usas titanio G23 sin recubrimiento o PTFE.", "S. 54"]
      ]
    },
    {
      titel: "Acero quirúrgico",
      seite: "S. 55",
      inhalt: [
        { typ: "text", text: "Para joyería, los piercers usan sobre todo acero quirúrgico 316L y, con menos frecuencia, acero para implantes 316 LVM. Estos aceros pueden cumplir los límites de níquel de la UE y entonces son aptos como segunda joya (tras la cicatrización completa)." },
        { typ: "achtung", text: "El acero quirúrgico 316L contiene entre un 10 y un 14 por ciento de níquel y no es apto como joya inicial. Como segunda joya, por lo general no presenta problemas." }
      ],
      fragen: [
        ["¿Cuánto níquel contiene el acero quirúrgico 316L?", ["Entre un 10 y un 14 por ciento", "0 por ciento", "Entre un 2 y un 4 por ciento", "Entre un 18 y un 20 por ciento"], "Por eso no se usa como joya inicial.", "S. 55"],
        ["¿Para qué es apto el acero quirúrgico 316L?", ["Como segunda joya tras la cicatrización completa", "Como joya inicial para personas alérgicas al níquel", "Como joya inicial en piercings de cartílago", "Solo para herramientas, no para joyas"], "Como segunda joya, por lo general sin problemas.", "S. 55"]
      ]
    },
    {
      titel: "La regla para la joya inicial",
      seite: "S. 56",
      inhalt: [
        { typ: "merke", text: "Como piercer, nunca pones en juego la salud de tu cliente." },
        { typ: "text", text: "Algunos proveedores venden joyería corporal de acero inoxidable 303, un acero fácil de mecanizar. El acero 303 provoca reacciones considerables en personas sensibles al níquel y debe evitarse en cualquier circunstancia." },
        { typ: "achtung", text: "Como muchas personas tienen alergia al níquel, a menudo sin saberlo, como joya inicial usamos siempre titanio G23 o PTFE." },
        { typ: "text", text: "El niobio o el oro de alta pureza también serían posibles, pero no resultan rentables." },
        { typ: "ergaenzung", text: "Según la legislación de la UE, las piezas metálicas que se insertan en partes perforadas del cuerpo pueden liberar como máximo 0,2 µg de níquel por cm² y semana. La regla de la Academia va más allá." }
      ],
      fragen: [
        ["¿Qué materiales usas como joya inicial?", ["Titanio G23 o PTFE", "Titanio G23 o 316L", "PTFE u oro circonio", "316 LVM o titanio Blackline"], "Muchas personas tienen alergia al níquel sin saberlo.", "S. 56"],
        ["¿Qué ocurre con el acero 303?", ["Provoca reacciones considerables en personas sensibles al níquel y debe evitarse", "Es seguro como segunda joya", "Es libre de níquel pero difícil de mecanizar", "Es idéntico al 316L"], "No apto para joyería de piercing.", "S. 56"],
        ["¿Qué materiales serían posibles, pero no tienen sentido económico?", ["Niobio u oro de alta pureza", "PTFE y titanio G23", "316L y acero 303", "Titanio Blackline y oro circonio"], "Posibles, pero caros: niobio y oro de alta pureza. En la práctica se usan titanio G23 y PTFE.", "S. 56"],
        ["Caso: un cliente trae su propia joya de acero quirúrgico para su piercing nuevo. ¿Qué haces?", ["Coloco titanio G23 o PTFE como joya inicial", "Coloco su joya después de esterilizarla en autoclave", "La coloco si tiene 4 mm de longitud extra", "La coloco si el cliente firma"], "El 316L no es apto como joya inicial.", "S. 55–56"]
      ]
    },
    {
      titel: "Reconocer una alergia al níquel",
      seite: "S. 57",
      inhalt: [
        { typ: "text", text: "Cuando la piel de una persona alérgica entra en contacto con níquel, se enrojece, se hincha, se vuelve áspera y seca y pica. A veces estos llamados eccemas de contacto descaman o supuran, o se hinchan de forma dolorosa. La erupción puede limitarse a zonas pequeñas o extenderse por amplias áreas de piel, incluso por todo el cuerpo." },
        { typ: "text", text: "Los eccemas pueden aparecer en cualquier parte del cuerpo que haya estado en contacto con níquel, por ejemplo en manos, cara, brazos, piernas, en la mucosa bucal o en los genitales." },
        { typ: "merke", text: "Los síntomas no aparecen hasta unas 48 a 72 horas después del contacto. Los médicos hablan de una alergia de tipo retardado. Por eso es difícil de reconocer." }
      ],
      fragen: [
        ["¿Cómo se reconoce una alergia al níquel en la piel?", ["Enrojecimiento, hinchazón, piel áspera, seca y con picor", "Coloración azulada alrededor del canal", "Hipergranulación en el canal de la perforación", "Hinchazón inmediata en pocos minutos"], "A veces eccemas de contacto que supuran.", "S. 57"],
        ["¿Cuándo aparecen los síntomas de una alergia al níquel?", ["Entre 48 y 72 horas después del contacto", "En pocos minutos", "Entre 2 y 6 horas después", "No antes de 2 o 3 semanas"], "Alergia de tipo retardado.", "S. 57"],
        ["¿Cómo se llama una alergia que aparece días después del contacto?", ["Alergia de tipo retardado", "Alergia de tipo inmediato", "Alergia cruzada", "Pseudoalergia"], "Típica del níquel.", "S. 57"],
        ["¿Puede la erupción extenderse por todo el cuerpo?", ["Sí, en algunas personas afectadas", "No, siempre se limita a la zona de la joya", "Solo en piercings de cartílago", "Solo en niños"], "Con una sensibilización fuerte, la alergia también puede brotar en otras partes del cuerpo.", "S. 57"],
        ["Caso: tres días después de cambiar a una joya de acero, la zona pica y supura. ¿Qué sospechas?", ["Una alergia al níquel (tipo retardado)", "Hipergranulación", "Una fase inflamatoria normal", "Una pericondritis"], "Síntomas entre 48 y 72 horas después.", "S. 57"]
      ]
    },
    {
      titel: "PTFE",
      seite: "S. 58–60",
      inhalt: [
        { typ: "text", text: "El PTFE es un plástico que muchos conocen por su nombre comercial Teflon." },
        { typ: "liste", titel: "Características especiales", punkte: ["químicamente muy resistente", "muy liso, con muy poca fricción", "prácticamente nada se adhiere al PTFE, lo que lo convierte en la joya inicial ideal", "según la experiencia, los piercings con PTFE como joya inicial suelen cicatrizar más rápido que con titanio; no está demostrado por estudios", "gracias a su alta resistencia térmica, se puede esterilizar en autoclave sin problemas"] },
        { typ: "merke", text: "Para las joyas iniciales, la Academia usa siempre titanio o PTFE. Ambos están permitidos; si la ficha técnica no dice otra cosa, puedes elegir." },
        { typ: "achtung", text: "Excepción: en la lengua usas siempre titanio, nunca PTFE. El PTFE es demasiado blando y se puede morder hasta romperlo (pág. 90)." }
      ],
      fragen: [
        ["¿Por qué el PTFE es una joya inicial ideal?", ["Prácticamente nada se adhiere al PTFE", "Es especialmente rígido y estable", "Libera iones de plata que matan gérmenes", "Pesa más que el titanio y queda más firme"], "Según la experiencia, el canal suele cicatrizar más rápido.", "S. 60"],
        ["¿Se puede esterilizar el PTFE en autoclave?", ["Sí, sin problemas", "No, se funde a 134 °C", "Solo a 121 °C", "Solo en esterilizador de aire caliente"], "Alta resistencia térmica.", "S. 60"],
        ["¿En qué piercing no usas PTFE?", ["En el piercing de lengua", "En el Lobe", "En el Helix", "En el ombligo"], "En la lengua siempre titanio: el PTFE es demasiado blando y se puede morder hasta romperlo (ficha técnica de la lengua).", "S. 90"]
      ]
    },
    {
      titel: "Cómo reconocer una buena joya inicial",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "«Titanio» o «acero quirúrgico» en la etiqueta dice poco. Lo decisivo es si el material cumple una norma para implantes y si el fabricante lo acredita con un certificado." },
        { typ: "tabelle", kopf: ["Material", "Clasificación en este curso"], zeilen: [
          ["Titanio G23 de calidad para implantes", "Estándar para la joya inicial"],
          ["Titanio puro (sin alear) de calidad para implantes", "apto para implantes y libre de níquel; en la Academia no se usa como joya inicial"],
          ["Acero para implantes 316 LVM", "contiene níquel; en la Academia no se usa como joya inicial"],
          ["Oro: macizo, mínimo 14 quilates, sin níquel ni cadmio", "admitido por asociaciones profesionales; en la Academia no se usa como joya inicial"],
          ["PTFE de calidad médica", "joya inicial, no en la lengua"]
        ] },
        { typ: "grafik", id: "gewinde" },
        { typ: "liste", titel: "Comprueba al comprar", punkte: [
          "Certificado de material (acreditación del material) del fabricante para el lote correspondiente.",
          "Rosca interna o sin rosca (push-pin): la barra es lisa y no raspa el canal de la perforación recién hecho.",
          "Superficie pulida a espejo, sin arañazos, rebabas ni costuras de fundición; bordes redondeados.",
          "Apta para autoclave; envasada estéril o esterilizada antes de colocarla.",
          "Liberación de níquel según la legislación de la UE: como máximo 0,2 µg por cm² y semana para joyas en piercings recientes (módulo 11).",
          "Piedra brillante en la joya inicial solo si está bien engastada (con garras o en un bisel, es decir, una montura alrededor), toda la pieza es estéril, de titanio para implantes o PTFE, y la piedra queda por fuera, no en el canal. Las bolas brillantes con resina y las piedras pegadas no se permiten como joya inicial; si se cae una piedra, sustituyes toda la joya."
        ] },
        { typ: "ergaenzung", text: "Las asociaciones profesionales de piercers también admiten acero para implantes y oro como joya inicial. La Academia se mantiene en su regla más estricta: titanio G23 o PTFE." }
      ],
      fragen: [
        ["¿Por qué es mejor una rosca interna en la joya inicial?", ["La barra es lisa y no raspa el canal", "La bola se pierde con más facilidad", "Es más barata de fabricar", "Permite bolas más gruesas"], "Una rosca externa raspa al colocarla.", "Ergänzung"],
        ["¿Qué le pides al fabricante al comprar?", ["Un certificado de material", "Un marcado CE para bisutería", "Una foto de la joya en un modelo", "Una garantía de devolución"], "Solo así está acreditado el material.", "Ergänzung"],
        ["¿Cómo debe ser la superficie de una joya inicial?", ["Pulida a espejo, sin arañazos ni rebabas", "Cepillada mate, para que no resbale", "Ligeramente rugosa para que agarre en el tejido", "Con costura de fundición, normal en titanio"], "Las zonas rugosas irritan el canal de la perforación.", "Ergänzung"]
      ]
    },
    {
      titel: "Tipos de joyas: barras y labrets",
      seite: "S. 61–62",
      inhalt: [
        { typ: "text", text: "Para las distintas zonas del cuerpo se usan distintos tipos de joyas, tanto como joya inicial como segunda joya." },
        { typ: "tabelle", kopf: ["Joya", "Descripción", "Uso típico"], zeilen: [
          ["Barbell curvo (banana)", "Barra ligeramente curvada con bolas", "Ombligo, ceja, Rook"],
          ["Barbell", "Barra metálica con rosca y bolas enroscables (del inglés «barbell», barra de pesas)", "Lengua, Industrial, pezón"],
          ["Labret stud", "Barra con un disco en un lado y rosca para una bola o un adorno", "Labret, Tragus, Conch, Lobe, Nostril"]
        ] },
        { typ: "grafik", id: "staebe" }
      ],
      fragen: [
        ["¿Cómo se llama la barra ligeramente curvada con bolas?", ["Barbell curvo (banana)", "Circular barbell", "Labret stud", "Threaded ring"], "Sobre todo para ombligo, ceja, Rook.", "S. 61"],
        ["¿Qué es un barbell?", ["Una barra recta con rosca y bolas enroscables", "Una barra curvada con dos bolas", "Un pendiente con disco plano en un extremo", "Un aro abierto con rosca en ambos extremos"], "Del inglés «barbell», barra de pesas.", "S. 61"],
        ["¿Qué tiene un labret stud en un extremo?", ["Un disco", "Una bola con hendiduras", "Una bisagra", "Un segmento"], "En el otro extremo, una rosca.", "S. 62"],
        ["¿En qué piercings se lleva también un labret?", ["Por ejemplo, Tragus y Conch", "Sobre todo en el Industrial", "Sobre todo en el ombligo", "Sobre todo en el Septum"], "No solo en el Labret.", "S. 62"]
      ]
    },
    {
      titel: "Tipos de joyas: aros",
      seite: "S. 62–63",
      inhalt: [
        { typ: "tabelle", kopf: ["Joya", "Cómo se cierra"], zeilen: [
          ["Aro segmento", "Dos piezas: un segmento con pernos se inserta con una pinza en los huecos del aro; así se forma un aro continuo."],
          ["Aro clicker", "Dos piezas unidas de forma fija con una bisagra; se abre y se cierra sin herramientas con un «clic»."],
          ["BCR (aro de bola cautiva)", "También llamado ball closure ring o captive ring. La bola tiene dos pequeñas hendiduras y encaja en la abertura del aro. Para colocarlo, el aro se abre con cuidado y solo un poco con una pinza para abrir aros. Después la bola queda sujeta por la tensión del aro; para esto no necesitas la pinza para cerrar aros. Solo la necesitas para enderezar un aro que se abrió demasiado y se deformó."],
          ["Herradura (circular barbell)", "Aro abierto con rosca en ambos extremos para bolas, puntas y otros cierres."]
        ] },
        { typ: "grafik", id: "ringe" },
        { typ: "text", text: "Otros tipos son, por ejemplo, las barras de superficie, los dermal anchors y los nose studs." }
      ],
      fragen: [
        ["¿Cómo se cierra un aro segmento?", ["El segmento se inserta con una pinza en los huecos", "Con una bisagra y un clic", "Una bola encaja en la abertura", "Con bolas roscadas en ambos extremos"], "Consta de dos piezas.", "S. 62"],
        ["¿Cómo se abre y se cierra un aro clicker?", ["Con bisagra y «clic», sin herramientas", "Con la pinza para abrir aros", "Desenroscando una bola", "Insertando un segmento"], "Dos piezas unidas de forma fija.", "S. 62"],
        ["¿Cómo se llama el aro cuya bola encaja en la abertura?", ["BCR (aro de bola cautiva)", "Clicker", "Aro segmento", "Threaded ring"], "También ball closure ring.", "S. 63"],
        ["¿Con qué se abre un BCR para colocar la bola?", ["Con una pinza para abrir aros", "Con la pinza para bolas", "Con la pinza de sujeción", "Con el alicate de corte"], "Abrirlo con cuidado y solo un poco.", "S. 63"],
        ["¿Cómo se llama también el threaded ring?", ["Herradura", "Banana", "Clicker", "Captive ring"], "Aro abierto con rosca en ambos extremos.", "S. 63"]
      ]
    },
    {
      titel: "Longitud extra de la joya inicial",
      seite: "S. 74",
      inhalt: [
        { typ: "achtung", text: "La joya inicial debe tener siempre una longitud extra de unos 4 mm. El canal de la perforación recién hecho puede hincharse y nunca debe quedar cerrado ni oprimido por bolas o discos durante la fase de cicatrización. Esto vale para las barras; en los aros (por ejemplo helix, septum, Príncipe Alberto) lo que importa es un diámetro interior suficientemente grande." },
        { typ: "grafik", id: "ueberlaenge" },
        { typ: "grafik", id: "lobe3d" },
        { typ: "praxis", text: "Mide la zona con el calibre (una herramienta que mide joyas y distancias al milímetro; más en el módulo 7) y planifica la longitud extra antes de sacar la joya inicial de su envase estéril. En el procedimiento (módulo 9) acuerdas el tipo de joya con el cliente ya en la conversación inicial; en el paso 7 compruebas si encaja con la zona; la longitud exacta la fijas después de medir (entre el 9 y el 9a), y solo entonces abres el envase. En el cliente el calibre es siempre estéril: desechable de plástico, en envase estéril, o de acero inoxidable, autoclavado (módulo 9). Tras la cicatrización puede colocarse una segunda joya más corta." },
        { typ: "merke", text: "Regla práctica para aros: diámetro interior = el doble de la distancia del canal al borde + unos 2 mm, redondeado hacia arriba a la siguiente medida disponible. Valores iniciales de la Academia: septum herradura 1,2 mm de 8 mm (nariz grande: 9 mm), Smiley herradura 1,2 mm de 6 mm (frenillo alto: 8 mm), helix aro de bola cautiva 1,2 mm de 10 mm. Rook y daith llevan primero un barbell curvo; un aro (unos 8–10 mm), solo tras la cicatrización. La regla queda a propósito por encima de los valores de los piercings ya cicatrizados." }
      ],
      fragen: [
        ["¿Cuánta longitud extra necesita una joya inicial?", ["Unos 4 mm", "Aproximadamente 1 mm", "Unos 8 mm", "Aproximadamente 1 cm"], "El canal recién hecho puede hincharse.", "S. 74"],
        ["¿Por qué la joya inicial no debe ser demasiado corta?", ["Porque las bolas o discos oprimirían el canal hinchado", "Porque se caería con más facilidad", "Porque las barras cortas liberan más níquel", "Porque sería más difícil de limpiar"], "Si el canal se hincha, nada debe oprimirlo.", "S. 74"],
        ["¿Con qué mides la zona para la joya?", ["Con el calibre", "Con una cinta métrica no estéril sobre la piel", "Con el tubo receptor", "Con la punta de la cánula"], "Ver herramientas en el módulo 7. En el cliente el calibre es siempre estéril; sin calibre estéril mides a ojo (módulo 9).", "S. 68"]
      ]
    }
  ],
  uebung: [
    "Clasifica tus joyas de práctica en barbell, barbell curvo (banana), labret, BCR y herradura.",
    "Explícale a un cliente en dos frases por qué no usas 316L como joya inicial.",
    "Mide con el calibre la longitud de una joya inicial y planifica la longitud extra."
  ]
});
