/* Módulo 08 – Tipos de piercing. Fuente: libro del curso cap. 10 (págs. 74–110). Fichas técnicas según el libro; zona íntima sin imágenes.
   Para cada ficha técnica, werkzeuge/fragen-erzeugen.js genera además preguntas sobre joya inicial, cánula y pinza (fragen-generiert.js). */
window.KURS = window.KURS || { module: [] };
(function () {
  function db(name, beschreibung, ersteinsatz, kanuele, klemme, hinweis, seite) {
    return { typ: "datenblatt", name: name, beschreibung: beschreibung, ersteinsatz: ersteinsatz, kanuele: kanuele, klemme: klemme, hinweis: hinweis || "", seite: seite };
  }
  var NICHT = "NO REALIZAR. Riesgo de daños graves.";
  KURS.module.push({
    nr: 8,
    titel: "Tipos de piercing",
    quelle: "Libro del curso cap. 10, págs. 74–110",
    ziel: "Conoces para cada piercing su ubicación, joya inicial, cánula y pinza, y sabes qué piercings rechazas como principiante o no realizas nunca.",
    lektionen: [
      {
        titel: "Cómo leer una ficha técnica",
        seite: "S. 74",
        inhalt: [
          { typ: "text", text: "Cada piercing tiene una ficha técnica con cuatro datos: dónde se ubica, qué joya inicial corresponde, qué calibre de cánula usas y con qué sujetas la zona (pinza, tubo receptor o a mano alzada). En la nota figuran el grupo (A a D, ver la lista de abajo) y un único estándar de la Academia: una cánula, una pinza (o a mano alzada) y una joya inicial con grosor y longitud o diámetro interior. Otras opciones aparecen como mucho como «Alternativa»." },
          { typ: "achtung", text: "La joya inicial necesita siempre una longitud extra de unos 4 mm, porque el canal de la perforación recién hecho puede hincharse. Durante la cicatrización nunca debe quedar oprimido por bolas o discos. Esto vale para las barras; en los aros (por ejemplo helix, septum, Príncipe Alberto) lo que importa es un diámetro interior suficientemente grande." },
          { typ: "text", text: "Edad mínima (recomendación de la Academia, módulo 2): agujeros en el lóbulo (lobe) a partir de los 10 años, otros piercings a partir de los 14, piercings de cartílago, de pezón e íntimos a partir de los 18. Menores de 18 solo con el consentimiento por escrito de los padres o tutores legales; uno de ellos está presente en persona. Upper lobe y septum a partir de los 14, nostril (cartílago) a partir de los 18. A partir de qué edad perforas lo decides tú para tu estudio." },
          { typ: "liste", titel: "Qué piercings haces como principiante", punkte: ["Grupo A – como principiante: sí. Lobe, Upper Lobe, Helix, Tragus, Conch (solo con cánula), Nostril, Septum, ceja (vertical), Labret (labio inferior), Medusa, Monroe, Madonna, lengua, ombligo, pezón (horizontal).", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Rook, Daith, Anti-Tragus, Snug, Industrial, piercing antialergia, frenillo labial (Smiley), Christina, capuchón del clítoris (vertical), labios vulvares, Frenulum, Hafada, Guiche, ombligo por debajo (inverso), pezón en caso de pezones invertidos. El grupo B lo practicas además en el modelo de silicona, idealmente con un día de práctica o una mentoría.", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Bridge, Cheek, labret vertical, Surface, dermal anchor, cualquier técnica con punch (también conch y tragus con punch), Príncipe Alberto, Dydoe, Pubic.", "Grupo D – nunca. Ampallang, Apadravya, clítoris directo, Princesa Albertina, Fourchette."] },
          { typ: "merke", text: "Cómo leer el estándar: en las barras, longitud = canal medido + unos 4 mm; la ficha indica la medida inicial que suele encajar. Cánula y grosor de la joya van juntos: 18G → 1,2 mm, 16G → 1,6 mm. Snaptile significa siempre: de un solo uso, estéril. Pinza de septum significa: de un solo uso, estéril (una pinza de plástico como el Snaptile, solo que triangular). Pinza de gasa significa: estéril, lo más sencillo de un solo uso (una reutilizable solo si la esterilizas después de cada cliente: autoclave o empresa de servicios de esterilización); solo se usa donde el Snaptile es demasiado pequeño. Las joyas iniciales son siempre de titanio o PTFE. El 14G (Príncipe Alberto, túnel) no lo necesitas al principio." },
          { typ: "merke", text: "En las siguientes lecciones aprendes cada piercing por separado. Después de cada lección, el curso te pregunta por el estándar de las fichas técnicas: joya inicial, cánula y pinza." }
        ],
        fragen: [
          ["¿Qué información contiene cada ficha técnica?", ["Ubicación, joya inicial, cánula y pinza", "Ubicación, precio y tiempo de cicatrización", "Joya inicial, producto de cuidado y precio", "Solo cánula y pinza"], "Así están estructuradas todas las fichas técnicas.", "S. 74"],
          ["Caso: el canal mide 8 mm. ¿Qué longitud eliges para la barra de la joya inicial?", ["Unos 12 mm", "Exactamente 8 mm", "Unos 9 mm", "Unos 20 mm"], "Longitud del canal más unos 4 mm de longitud extra, porque el canal recién hecho puede hincharse.", "S. 74"],
          ["¿Qué significa «a mano alzada» en la ficha técnica?", ["Se perfora sin pinza ni tubo receptor", "El cliente sujeta la zona él mismo", "Se perfora sin guantes", "Se perfora sin marcar"], "En lugar de pinza o tubo receptor.", "S. 74–110"]
        ]
      },
      {
        titel: "Lobe y Upper Lobe",
        seite: "S. 74–75",
        inhalt: [
          { typ: "grafik", id: "ohr" },
          db("Lobe", "Lóbulo de la oreja. Puede convertirse en túnel con punch o dilatarse: con gel lubricante y un dilatador recto o en espiral, dilatar el canal ya cicatrizado de 1 a 2 mm al mes.", "labret 1,2 × 8 mm", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, labret 1,2 × 8 mm. Un túnel (14G o punch de biopsia) pertenece al grupo C y no es tema para principiantes.", "S. 74"),
          db("Upper Lobe", "En la parte superior del lóbulo. Además del agujero tradicional, a menudo se llevan varios Upper Lobes en fila.", "labret 1,2 × 8 mm", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, labret 1,2 × 8 mm. Edad mínima: a partir de los 14 (tejido blando, pero no un agujero normal del lóbulo; módulo 2).", "S. 75")
        ],
        fragen: [
          ["¿Cómo dilatas un Lobe ya cicatrizado?", ["Con gel lubricante y dilatador, de 1 a 2 mm al mes", "Con dilatador, de 1 a 2 mm a la semana", "Justo después de perforar, con 14G", "5 mm al mes"], "O convertirlo en túnel con punch.", "S. 74"],
          ["¿Dónde se ubica el Upper Lobe?", ["En la parte superior del lóbulo", "En la transición al Helix", "En el Anti-Tragus", "En el cartílago sobre el lóbulo"], "A menudo varios en fila.", "S. 75"]
        ]
      },
      {
        titel: "Tragus y Anti-Tragus",
        seite: "S. 76–77",
        inhalt: [
          db("Tragus", "Saliente de cartílago a la entrada del conducto auditivo.", "labret 1,2 × 8 mm", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, labret 1,2 × 8 mm. Se perfora como en la animación. Alternativa: pinza para tragus. Para sacar el tubito puedes usar la pinza de sujeción (opcional; solo toca el tubito, limpiarla y desinfectarla después de cada cliente). Sin punch (grupo C).", "S. 76"),
          { typ: "animation", id: "labor-tragus" },
          db("Anti-Tragus", "El saliente de cartílago opuesto al Tragus.", "barbell curvo (banana) 1,2 × 10 mm", "18G", "tubo receptor", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 18G, tubo receptor, barbell curvo (banana) 1,2 × 10 mm.", "S. 77")
        ],
        fragen: [
          ["¿Qué es el Tragus?", ["El saliente de cartílago a la entrada del oído", "El saliente de cartílago frente a la entrada del oído", "La concha interna", "La raíz del hélix"], "Ficha técnica del Tragus.", "S. 76"],
          ["¿Dónde está el Anti-Tragus?", ["Frente al Tragus, por encima del lóbulo", "En el borde superior de la oreja", "Delante de la entrada del oído", "En la concha interna"], "También es un saliente de cartílago.", "S. 77"]
        ]
      },
      {
        titel: "Helix, Industrial y piercing antialergia",
        seite: "S. 78, 83–84",
        inhalt: [
          db("Helix", "Posible en cualquier punto del borde de la oreja, desde justo encima del lóbulo hasta rodear la curva superior del pabellón.", "aro de bola cautiva (BCR) 1,2 mm, diámetro interior 10 mm", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, aro de bola cautiva (BCR) 1,2 mm, diámetro interior 10 mm. Abre el aro solo un poco con los alicates para abrir aros y coloca la bola con las pinzas de precisión, como en la animación; para ello ambos instrumentos van limpios y desinfectados en la bandeja (no tienen contacto con sangre). Alternativa: labret 1,2 × 8 mm.", "S. 78"),
          db("Industrial", "También llamado Scaffold. Se perfora el borde superior del pabellón cerca de la cabeza y, enfrente, en el borde exterior, de modo que un barbell largo atraviesa ambos canales. Anatómicamente son dos piercings Helix.", "barbell 1,6 × 38 mm", "16G", "a mano alzada", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 16G, a mano alzada, barbell 1,6 × 38 mm. Se perfora como en la animación.", "S. 84"),
          db("Piercing antialergia", "Arriba, en el centro de la curva del Helix, en el punto de acupuntura «antihistamínico». La estimulación permanente supuestamente alivia las alergias.", "barbell curvo (banana) 1,2 × 8 mm", "18G", "tubo receptor", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 18G, tubo receptor, barbell curvo (banana) 1,2 × 8 mm. No hagas promesas de curación ni las uses como publicidad.", "S. 83")
        ],
        fragen: [
          ["¿Dónde se puede perforar un Helix?", ["En cualquier punto del borde de la oreja", "Solo en el borde superior de la oreja", "Solo en el antihélix", "Solo en la raíz del hélix"], "Desde encima del lóbulo hasta rodear la curva.", "S. 78"],
          ["Anatómicamente, ¿cuántos piercings Helix es un Industrial?", ["Dos", "Uno", "Tres", "Un Helix y un Rook"], "Un barbell largo atraviesa ambos.", "S. 84"],
        ]
      },
      {
        titel: "Conch y Snug",
        seite: "S. 79, 82",
        inhalt: [
          db("Conch", "A través de la concha interna o externa. El estándar es la concha interna, como en la animación; la concha externa la perforas igual, también solo con la cánula.", "labret 1,2 × 9 mm", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, labret 1,2 × 9 mm. Por regla general se perfora de delante, el lado visible, hacia atrás. Solo con la cánula: un conch con punch pertenece al grupo C.", "S. 79"),
          { typ: "animation", id: "labor-conch" },
          db("Snug", "A través del cartílago en el pliegue interno, paralelo al borde de la oreja. Solo es posible si esa zona del pabellón está suficientemente pronunciada.", "barbell curvo (banana) 1,2 × 10 mm", "18G", "tubo receptor", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 18G, tubo receptor, barbell curvo (banana) 1,2 × 10 mm.", "S. 82")
        ],
        fragen: [
          ["¿Dónde se ubica el Conch?", ["En la concha interna o externa", "En la raíz del hélix", "En el pliegue de cartílago del antihélix", "En la entrada del oído"], "Ficha técnica del Conch.", "S. 79"],
          ["¿Cuándo es posible un Snug?", ["Solo si esa zona del pabellón está suficientemente pronunciada", "En cualquier oreja; la forma no importa", "Solo en clientes sin piercing Helix", "Solo con punch de biopsia en lugar de cánula"], "Ficha técnica del Snug.", "S. 82"]
        ]
      },
      {
        titel: "Rook y Daith",
        seite: "S. 80–81",
        inhalt: [
          db("Rook", "En vertical en el antihélix, el pliegue de cartílago que bordea por detrás la cavidad de la concha.", "barbell curvo (banana) 1,2 × 10 mm", "18G", "tubo receptor", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 18G, tubo receptor, barbell curvo (banana) 1,2 × 10 mm. Se perfora como en la animación. Un aro (diámetro interior 8–10 mm) solo después de la cicatrización.", "S. 80"),
          { typ: "animation", id: "labor-rook" },
          db("Daith", "A través de la raíz del hélix, el pliegue de cartílago justo encima del conducto auditivo. Su efecto contra la migraña no está demostrado científicamente.", "barbell curvo (banana) 1,2 × 8 mm", "18G, recta", "tubo receptor", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 18G, tubo receptor, barbell curvo (banana) 1,2 × 8 mm. Se perfora en recto: nunca dobles a mano la cánula estéril, porque la vaina de plástico puede doblarse y se pone en riesgo la esterilidad. Un aro (diámetro interior 8–10 mm) solo después de la cicatrización. No hagas promesas de curación ni las uses como publicidad.", "S. 81")
        ],
        fragen: [
          ["¿Dónde se ubica el Rook?", ["En vertical en el antihélix", "En horizontal en la raíz del hélix", "En el Tragus", "En la concha interna"], "El pliegue de cartílago alrededor de la cavidad de la concha.", "S. 80"],
          ["¿Por qué Rook y Daith se perforan con tubo receptor?", ["En el interior de la oreja no cabe una pinza", "Porque sangran especialmente mucho", "Porque se perforan con punch", "Porque necesitan cánulas muy gruesas"], "El tubo protege el tejido circundante.", "S. 68"],
          ["¿Puedes anunciar el Daith como remedio contra la migraña?", ["No", "Sí, con «puede ayudar»", "Sí, si se citan estudios", "Solo de palabra, no por escrito"], "Sin promesas de curación.", "S. 81"]
        ]
      },
      {
        titel: "Nariz: Nostril y Septum",
        seite: "S. 85, 88",
        inhalt: [
          db("Nariz (Nostril)", "A través del ala de la nariz.", "labret 1,2 × 7 mm, disco por dentro", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, labret 1,2 × 7 mm, disco por dentro. Cartílago: a partir de los 18 (módulo 2).", "S. 85"),
          { typ: "animation", id: "labor-nostril" },
          db("Septum", "A través del tejido conjuntivo situado bajo el cartílago del tabique nasal, el «punto dulce» (sweet spot) que buscas al tacto antes de perforar. Se puede dilatar para joyas más grandes.", "herradura (circular barbell) 1,2 mm, diámetro interior 8 mm (nariz grande: 9 mm)", "18G", "pinza para septum", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, pinza para septum, herradura (circular barbell) 1,2 mm, diámetro interior 8 mm (nariz grande: 9 mm). La pinza para septum es estéril y de un solo uso: una pinza de plástico como el Snaptile, solo que de forma triangular. Se perfora como en la animación.", "S. 88"),
          { typ: "animation", id: "labor-septum" }
        ],
        fragen: [
          ["¿Por dónde se perfora el Nostril?", ["Por el ala de la nariz", "Por el tabique nasal", "Por el dorso de la nariz", "Por la punta de la nariz"], "Ficha técnica del Nostril.", "S. 85"],
          ["¿Por qué tejido se perfora el Septum?", ["Por el tejido conjuntivo bajo el cartílago del tabique", "Por el centro del cartílago del tabique", "Por el hueso nasal, por encima del cartílago", "Por el ala de la nariz, de fuera hacia dentro"], "Se puede dilatar para joyas más grandes.", "S. 88"]
        ]
      },
      {
        titel: "Ceja y Bridge",
        seite: "S. 89, 91",
        inhalt: [
          { typ: "grafik", id: "augenbraue" },
          db("Ceja", "Solo en vertical, es decir, recto o ligeramente inclinado siguiendo la dirección del vello. Los dos puntos están a unos 8 mm de distancia (canal de unos 8 mm).", "barbell curvo (banana) 1,2 × 12 mm", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, barbell curvo (banana) 1,2 × 12 mm. Se perfora en vertical, por regla general de abajo arriba. No afeites los pelos de la ceja, solo alísalos. Perfora solo en el tercio externo de la ceja: en la parte interna emergen nervios y vasos (ver módulo 3). En horizontal es un piercing de superficie (grupo C).", "S. 89"),
          { typ: "animation", id: "labor-augenbraue" },
          db("Bridge", "También llamado Erl. En la parte alta del dorso de la nariz, en horizontal sobre el hueso nasal entre los ojos. Si es demasiado profundo puede presionar vías nerviosas; si es demasiado superficial, se sale.", "barbell 1,2 × 12 mm", "18G", "Snaptile", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Estándar de la Academia (solo para piercers con experiencia): cánula 18G, Snaptile, barbell 1,2 × 12 mm (no incluido en el paquete inicial).", "S. 91")
        ],
        fragen: [
          ["¿Cuánto mide aproximadamente el canal en el piercing de ceja?", ["8 mm", "4 mm", "12 mm", "2 cm"], "Ficha técnica de la ceja.", "S. 89"],
          ["Caso: una clienta quiere el piercing de ceja en la parte más interna, cerca de la raíz de la nariz. ¿Qué haces?", ["Lo rechazo y le ofrezco el tercio externo", "Perforo ahí, pero de forma muy superficial", "Perforo ahí con una cánula más fina", "Perforo ahí si firma por ello"], "En la parte interna emergen nervios y vasos; lesionarlos puede causar insensibilidad en la frente y el párpado superior.", "S. 89"],
          ["Como principiante, ¿qué haces si te piden un Bridge?", ["Lo rechazo", "Lo perforo de forma muy superficial", "Lo perforo a mucha profundidad", "Lo perforo con 14G"], "Rechazarlo como principiante.", "S. 91"]
        ]
      },
      {
        titel: "Labio: Labret, labret vertical y Medusa",
        seite: "S. 86, 93",
        inhalt: [
          db("Labret", "En sentido estricto, un piercing del labio inferior; en el labio superior se llama Medusa (en el centro del filtrum, el surco bajo la nariz) o Madonna o Monroe (desplazado hacia un lado). A más de 3 mm del borde bermellón.", "labret 1,2 × 10 mm", "18G", "Snaptile", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 18G, Snaptile, labret 1,2 × 10 mm. Medusa, Monroe y Madonna se perforan como el labret: 18G, Snaptile, labret 1,2 × 10 mm, perforación desde fuera, disco por dentro, bola por fuera. La Medusa va en el centro del filtrum, la Monroe sobre el labio superior en el lado izquierdo de la cara del cliente, la Madonna en el derecho. La Monroe y la Madonna van más o menos encima del colmillo, entre el filtrum y la comisura de la boca, con la misma distancia al borde bermellón. En el labio superior, antes compruebas por dentro el frenillo labial: si está en medio, lo rechazas. A más de 3 mm del borde bermellón; el disco no debe presionar la encía. Boca: antes, el cliente se enjuaga 1 minuto con Chlorhexamed y secas el interior con toques. Por fuera desinfectas la piel con toallitas con alcohol antes de marcar, por dentro no; después de marcar ya no pasas nada por encima (9a). El Kodan lo pulverizas solo por fuera sobre la piel, con una gasa delante de la boca; el cliente mantiene la boca cerrada.", "S. 86"),
          { typ: "animation", id: "labor-labret" },
          { typ: "animation", id: "labor-medusa" },
          db("Labret vertical", "En vertical por el centro del labio inferior: un extremo queda sobre el labio y el otro por debajo del labio. Si se perfora mal, el labio puede desgarrarse o hundirse de forma permanente.", "barbell curvo (banana) 1,2 × 10 mm", "18G", "a mano alzada", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Estándar de la Academia (solo para piercers con experiencia): cánula 18G, a mano alzada, barbell curvo (banana) 1,2 × 10 mm. Como aprendiz no perforas el bermellón.", "S. 93")
        ],
        fragen: [
          ["¿A qué distancia del borde bermellón se coloca un Labret?", ["A más de 3 mm", "Exactamente a 1 mm", "Sin distancia, en el mismo bermellón", "A más de 1 cm"], "Ficha técnica del Labret.", "S. 86"],
          ["¿Cómo se llama un piercing en el centro del labio superior, en el filtrum?", ["Medusa", "Monroe", "Smiley", "Labret vertical"], "En sentido estricto, el Labret se hace en el labio inferior.", "S. 86"],
          ["¿Qué puede causar un labret vertical mal perforado?", ["Desgarro o hundimiento permanente del labio", "Presión sobre vías nerviosas de la frente", "Daños en el frenillo lingual", "Una pericondritis"], "Rechazarlo como principiante.", "S. 93"]
        ]
      },
      {
        titel: "Frenillo labial y lengua",
        seite: "S. 87, 90",
        inhalt: [
          db("Frenillo labial (Smiley)", "A través del frenillo que une el centro del labio superior con la encía; solo se ve al sonreír.", "herradura (circular barbell) 1,2 mm, diámetro interior 6 mm (frenillo alto: 8 mm)", "18G", "pinza para septum", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 18G, pinza para septum, herradura (circular barbell) 1,2 mm, diámetro interior 6 mm (frenillo alto: 8 mm). En la boca, ni toallita con alcohol ni Kodan: antes, el cliente se enjuaga 1 minuto con Chlorhexamed y después secas la zona con una gasa estéril.", "S. 87"),
          db("Lengua", "En vertical por el centro de la lengua, perforando de abajo hacia arriba. La entrada está abajo, en el centro, delante del frenillo lingual, entre las dos venas visibles; no se deben lesionar ni el frenillo ni las venas. La salida está arriba, en el centro, a unos 1,5–2 cm de la punta de la lengua. Mira antes las venas con la linterna. Ni toallita con alcohol ni Kodan en la lengua: antes, el cliente se enjuaga 1 minuto con Chlorhexamed y después secas la lengua con una gasa estéril. Enfriar de inmediato con cubitos de hielo (recomendar cubitos de manzanilla), advertir de posibles daños dentales.", "barbell de titanio 1,6 × 20 mm, nunca PTFE (al menos 19 mm; más corto tras 10 a 14 días si hace falta)", "16G", "pinza de gasa", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 16G, pinza de gasa, barbell de titanio 1,6 × 20 mm, nunca PTFE (al menos 19 mm; más corto tras 10 a 14 días si hace falta). Solo el piercer lo acorta, en condiciones estériles y con material de joya inicial (ver abajo y módulo 10).", "S. 90"),
          { typ: "animation", id: "labor-zunge" },
          { typ: "schritte", titel: "Acortar la barra de la lengua tras 10 a 14 días", punkte: [
            "El cliente vuelve tras 10 a 14 días. Solo se acorta si la hinchazón ha bajado y las bolas ya no se hunden.",
            "Desinfecta tus manos y ponte guantes estériles. El cliente se enjuaga con Chlorhexamed.",
            "Prepara un barbell nuevo de titanio estéril de 1,6 × 16 mm. La longitud es el grosor de la lengua + unos 2–3 mm.",
            "Sujeta la lengua con una gasa estéril y desenrosca la bola de arriba.",
            "Enrosca o encaja el cónico de inserción de 1,6 mm por abajo en la barra vieja. Empuja la barra vieja hacia arriba para sacarla, de modo que el cónico quede en el canal.",
            "Coloca el barbell nuevo sobre el cónico, empújalo hacia abajo a través del canal y enrosca firmemente la bola de arriba.",
            "No tratar con Kodan; pide al cliente que se enjuague con Chlorhexamed."
          ] }
        ],
        fragen: [
          ["¿Por qué el piercing del frenillo labial se llama también Smiley?", ["Porque solo se ve al sonreír", "Porque forma una sonrisa", "Porque pasa por las comisuras", "Porque es un labret con bola sonriente"], "A través del frenillo.", "S. 87"],
          ["¿En qué dirección se perfora la lengua?", ["De abajo hacia arriba", "De arriba hacia abajo", "De lado, desde la izquierda", "En diagonal desde delante"], "Ficha técnica de la lengua.", "S. 90"],
          ["¿Con qué se enfría el cliente tras el piercing de lengua?", ["Con cubitos de hielo, mejor de manzanilla", "Con espray de frío directamente en la lengua", "Con leche fría o yogur", "Con espray de lidocaína de la farmacia"], "Justo después de perforar.", "S. 90"],
          ["¿Cuándo se puede acortar el barbell del piercing de lengua?", ["Tras unos 10 a 14 días, cuando la hinchazón ha bajado", "Tras 2 días", "Tras 3 meses", "Nunca, la longitud se mantiene"], "Joya inicial: barbell de titanio 1,6 × 20 mm. Solo el piercer lo acorta, en condiciones estériles, con un barbell nuevo de titanio, por ejemplo de 1,6 × 16 mm.", "S. 90"],
          ["¿Qué longitud tiene el barbell en un piercing de lengua?", ["Al menos 19 mm; la Academia usa 20 mm", "Al menos 12 mm; la Academia usa 14 mm", "Exactamente 16 mm", "Al menos 38 mm"], "Ficha técnica Lengua: la lengua se hincha, por eso el barbell necesita longitud extra.", "S. 90"]
        ]
      },
      {
        titel: "Cheek",
        seite: "S. 92",
        inhalt: [
          { typ: "grafik", id: "wange" },
          db("Cheek", "Piercing de mejilla, a menudo en el lugar de un hoyuelo. Por aquí pasan arterias y nervios importantes; existe riesgo de desfiguración, y los hoyuelos causados por la perforación pueden quedar para siempre.", "labret 1,2 × 12 mm", "18G", "Snaptile", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Estándar de la Academia (solo para piercers con experiencia): cánula 18G, Snaptile, labret 1,2 × 12 mm. Solo para piercers profesionales.", "S. 92")
        ],
        fragen: [
          ["Según la ficha técnica, ¿qué riesgo tiene un piercing Cheek?", ["Una desfiguración de la cara", "La pérdida del sentido del gusto", "Una parálisis de la lengua", "Un desgarro del bermellón del labio"], "Por ahí pasan arterias y nervios importantes; los principiantes rechazan el Cheek.", "S. 92"],
          ["Caso: un cliente quiere piercings Cheek y tú todavía eres principiante. ¿Qué haces?", ["Lo rechazo y lo remito a un piercer con experiencia", "Los perforo con la cánula de 18G", "Los perforo a mano alzada, sin pinza", "Perforo primero solo un lado"], "Ficha técnica del Cheek: solo para piercers profesionales.", "S. 92"]
        ]
      },
      {
        titel: "Ombligo",
        seite: "S. 94",
        inhalt: [
          db("Ombligo", "En vertical, canal de aproximadamente 1 cm de longitud. Lo estándar es por encima del ombligo. Por debajo (inverso) es menos frecuente, cicatriza peor y pertenece al grupo B: solo cuando ya perfores el grupo A con seguridad. Perforar con el cliente tumbado: facilita el trabajo y previene problemas circulatorios. Comprobar antes la marca con el cliente de pie, porque el ombligo se desplaza al tumbarse. Después cubrir siempre con un apósito estéril. El cliente protege la zona con un apósito nuevo durante los 3 días siguientes, sobre todo del roce de la ropa; durante la cicatrización, en lo posible no bañarse ni nadar, y si no se puede evitar nadar, un apósito impermeable.", "barbell curvo (banana) de PTFE 1,6 × 14 mm", "16G", "pinza de gasa", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 16G, pinza de gasa, barbell curvo (banana) de PTFE 1,6 × 14 mm. Se perfora como en la animación. Una piedra brillante en la joya inicial solo si está bien engastada (no pegada) y queda por fuera (módulo 6).", "S. 94"),
          { typ: "animation", id: "labor-bauchnabel" }
        ],
        fragen: [
          ["¿Cómo se perfora un piercing de ombligo?", ["Tumbado, para prevenir problemas circulatorios", "De pie, para que el ombligo quede bien", "Sentado", "De pie y luego se revisa tumbado"], "También facilita el trabajo.", "S. 94"],
          ["¿Cuánto mide aproximadamente el canal en el ombligo?", ["1 cm", "5 mm", "2 cm", "3 cm"], "Ficha técnica del ombligo.", "S. 94"],
          ["¿Cuánto tiempo debe llevar el cliente un apósito?", ["Los 3 días siguientes", "Solo el primer día", "2 semanas", "Hasta la cicatrización completa"], "Apósito estéril.", "S. 94"]
        ]
      },
      {
        titel: "Pezón",
        seite: "S. 95",
        inhalt: [
          db("Pezón", "Tiempo de cicatrización de 3 a 12 meses. Como principiante solo perforas en horizontal, por la base del pezón, donde se une a la areola. Los dos puntos están a la misma altura; su distancia es la anchura del pezón en la base. La dirección de la perforación (desde fuera o desde dentro) no es lo decisivo. Lo importante es que la aguja pase en horizontal exactamente por los dos puntos. Perfora desde el lado que veas mejor. Posible en mujeres y hombres. Hay pezones invertidos, que están retraídos hacia dentro. Se puede intentar sacarlos con cuidado presionando. Pero como principiante, los pezones invertidos pertenecen al grupo B. Los pezones normales los perforas como se describe. Para marcar, el torso debe estar completamente descubierto. Después cubrir siempre con un apósito estéril y recomendar apósitos durante 3 días.", "barbell 1,6 × 16 mm (pezón pequeño: 14 mm)", "16G", "pinza de gasa", "Grupo A – como principiante: sí. Estándar de la Academia: cánula 16G, pinza de gasa, barbell 1,6 × 16 mm (pezón pequeño: 14 mm). Se perfora en horizontal por la base del pezón, como en la animación. En vertical solo con experiencia y solo si el pezón es lo bastante alto. Si puedes, perfora tu primer pezón en el día de práctica bajo supervisión. Si quieres más práctica para ello, consigue la almohadilla de práctica y practica antes en ella (recomendado). Puedes añadir un día de práctica después del curso: en la página final lo recibes a un precio exclusivo para graduados.", "S. 95"),
          { typ: "animation", id: "labor-brustwarze" }
        ],
        fragen: [
          ["¿Qué hay que hacer para marcar un piercing de pezón?", ["Descubrir el torso por completo", "Descubrir solo un lado", "Tumbar al cliente", "Enfriar antes el pezón"], "Ficha técnica del pezón.", "S. 95"],
          ["¿Cuánto tarda en cicatrizar un piercing de pezón?", ["De 3 a 12 meses", "De 1 a 2 meses", "Unas 2 semanas", "Más o menos 1 mes"], "Ficha técnica del pezón; todos los tiempos de cicatrización están en el módulo 10.", "S. 49"]
        ]
      },
      {
        titel: "Surface",
        seite: "S. 96",
        inhalt: [
          db("Surface", "Piercing de superficie en zonas que no son ni convexas ni cóncavas; los puntos de entrada y salida están en un mismo plano. Se rechaza con más frecuencia y se sale; la cicatrización tarda bastante más. Una joya adecuada y una colocación precisa reducen el riesgo.", "barra de superficie 1,6 mm, longitud según la medición", "16G", "a mano alzada", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Estándar de la Academia (solo para piercers con experiencia): cánula 16G, a mano alzada, barra de superficie 1,6 mm, longitud según la medición (no incluido en el paquete inicial). Dermal anchor: no es para principiantes (grupo C), como cualquier técnica con punch.", "S. 96")
        ],
        fragen: [
          ["¿Qué es típico de los piercings Surface?", ["Se rechazan más a menudo y tardan bastante más en cicatrizar", "Cicatrizan más rápido que un Lobe", "Siempre están en zonas curvas", "Solo se perforan con tubo receptor"], "Entrada y salida en un mismo plano.", "S. 96"],
          ["¿Qué reduce el riesgo de que un Surface se salga?", ["Una joya adecuada y una colocación precisa", "Un aro especialmente fino", "Un cambio de joya temprano", "Una barra especialmente corta"], "Ficha técnica del Surface.", "S. 96"]
        ]
      },
      {
        titel: "Zona íntima masculina (solo para mayores de edad)",
        seite: "S. 97–102",
        inhalt: [
          { typ: "text", text: "Esta lección trata los piercings íntimos masculinos, sin imágenes." },
          db("Frenulum", "Un poco por debajo del frenillo del prepucio, para que el frenillo no se desgarre. Suele cicatrizar en un plazo de cuatro a ocho semanas; en hombres circuncidados solo es posible si queda suficiente frenillo.", "barbell 1,6 × 14 mm", "16G", "a mano alzada", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 16G, a mano alzada, barbell 1,6 × 14 mm.", "S. 97"),
          db("Príncipe Alberto", "Desde la uretra hasta la parte inferior del pene. Con la aguja retirada, la cánula de plástico se introduce con cuidado en el orificio uretral hasta que su punta queda bajo la piel, en la parte inferior del pene, justo detrás del glande. Después se empuja la aguja hacia delante y sale ahí, en el punto marcado; a continuación se empuja el aro a través del tubo. La vaina de plástico no debe doblarse.", "aro de bola cautiva (BCR) 2,0 mm, diámetro interior de unos 12–14 mm", "14G", "a mano alzada", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Estándar de la Academia (solo para piercers con experiencia): cánula 14G, a mano alzada, aro de bola cautiva (BCR) 2,0 mm, diámetro interior de unos 12–14 mm (no incluido en el paquete inicial). Lo habitual, si no, es un tubo receptor en la uretra.", "S. 98"),
          db("Dydoe", "A través del borde del glande, principalmente en hombres circuncidados.", "barbell curvo (banana) 1,6 × 12 mm", "16G", "a mano alzada", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Estándar de la Academia (solo para piercers con experiencia): cánula 16G, a mano alzada, barbell curvo (banana) 1,6 × 12 mm (no incluido en el paquete inicial).", "S. 99"),
          db("Pubic", "En la base del pene, normalmente en horizontal, justo en la zona de transición. Piercing de superficie, tiende a salirse; eliminar antes el vello púbico.", "barra de superficie 1,6 × 16 mm", "16G", "a mano alzada", "Grupo C – recházalo como principiante y deriva al cliente a un piercer con experiencia. Estándar de la Academia (solo para piercers con experiencia): cánula 16G, a mano alzada, barra de superficie 1,6 × 16 mm (no incluido en el paquete inicial). Alternativa: barbell curvo (banana) 1,6 × 16 mm.", "S. 100"),
          db("Hafada", "También llamado escrotal. En la piel del escroto, no muy profundo; bajo riesgo de que se salga.", "barbell curvo (banana) de PTFE 1,6 × 14 mm", "16G", "Snaptile", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 16G, Snaptile, barbell curvo (banana) de PTFE 1,6 × 14 mm.", "S. 101"),
          db("Guiche", "A través del rafe (perineo), transversal a la línea; también es posible en mujeres.", "barbell 1,6 × 16 mm", "16G", "a mano alzada", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 16G, a mano alzada, barbell 1,6 × 16 mm.", "S. 102")
        ],
        fragen: [
          ["¿A qué hay que prestar especial atención en el Príncipe Alberto?", ["La cánula de plástico no debe doblarse al empujar", "Se perfora con 18G y pinza", "Se perfora con barbell", "Se perfora a través de los cuerpos cavernosos"], "Si no, la aguja puede atravesar la cánula.", "S. 98"],
          ["¿Qué hay que hacer antes de un piercing Pubic?", ["Eliminar el vello púbico de la zona", "Enfriar la zona con espray de frío", "Aplicar lidocaína", "Preparar un punch de biopsia"], "Piercing de superficie en la base del pene.", "S. 100"],
          ["¿En cuánto tiempo suele cicatrizar un piercing Frenulum?", ["Entre cuatro y ocho semanas", "Entre 3 y 6 meses", "En una semana", "Entre 6 y 12 meses"], "Ficha técnica del Frenulum.", "S. 97"]
        ]
      },
      {
        titel: "Zona íntima femenina (solo para mayores de edad)",
        seite: "S. 105–107",
        inhalt: [
          { typ: "text", text: "Esta lección trata los piercings íntimos femeninos, sin imágenes." },
          db("Christina", "En vertical de arriba abajo, como en la animación: entrada arriba en el monte de Venus, salida abajo en el pliegue donde se unen por arriba los labios mayores. No es anatómicamente posible en todas las mujeres. Cómo comprobarlo: donde se unen por arriba los labios mayores debe poder pellizcarse con dos dedos un pliegue claro y blando (prueba de pellizco), tan profundo que entre los dos puntos queden unos 14 mm de canal. Sobre el capuchón del clítoris debe haber una hendidura clara. Si la zona es plana, apenas se puede pellizcar tejido o hay venas visibles en el camino, lo rechazas.", "barbell curvo (banana) 1,6 mm del largo adecuado (canal medido + unos 4 mm)", "16G", "pinza de gasa", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 16G, pinza de gasa, barbell curvo (banana) 1,6 mm del largo adecuado (canal medido + unos 4 mm). El canal lo mides. Con un canal de unos 14 mm, usas la banana de 18 mm del paquete inicial. Nada de banana de ombligo: su bola inferior grande o su piedra grande está hecha para el ombligo.", "S. 105"),
          { typ: "animation", id: "labor-christina" },
          db("Capuchón del clítoris", "A través del capuchón del clítoris, en vertical u horizontal; el clítoris en sí no se perfora.", "barbell curvo (banana) 1,6 × 10 mm", "16G", "a mano alzada", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 16G, a mano alzada, barbell curvo (banana) 1,6 × 10 mm (no incluido en el paquete inicial). Se perfora en vertical. Evalúa antes la anatomía con seguridad.", "S. 106"),
          db("Labios vulvares", "En los labios menores o mayores.", "aro de bola cautiva (BCR) 1,6 mm, diámetro interior 10 mm", "16G", "Snaptile", "Grupo B – solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones. Estándar de la Academia: cánula 16G, Snaptile, aro de bola cautiva (BCR) 1,6 mm, diámetro interior 10 mm (no incluido en el paquete inicial).", "S. 107")
        ],
        fragen: [
          ["¿Qué ocurre con el piercing Christina?", ["No es anatómicamente posible en todas las mujeres", "Se perfora a través del capuchón del clítoris", "Está marcado con «No realizar»", "Cicatriza en 2 semanas"], "Ficha técnica del Christina.", "S. 105"],
          ["¿Se perfora el clítoris en el piercing del capuchón del clítoris?", ["No, solo el capuchón", "Sí, en vertical", "Sí, en horizontal", "Sí, si se desea"], "Solo el capuchón.", "S. 106"]
        ]
      },
      {
        titel: "Piercings que no realizas",
        seite: "S. 103–110",
        inhalt: [
          { typ: "text", text: "Algunos piercings íntimos están marcados expresamente con «No realizar». Forman el grupo D: no los perforas nunca, ni siquiera si el cliente lo pide expresamente." },
          db("Ampallang", "En horizontal a través del glande.", "–", "–", "–", NICHT, "S. 103"),
          db("Apadravya", "En vertical a través del glande.", "–", "–", "–", NICHT + " Nunca perfores a través de los cuerpos cavernosos: hay riesgo de daños graves, incluso de morir desangrado.", "S. 104"),
          db("Clítoris directo", "A través del propio clítoris.", "–", "–", "–", "NO REALIZAR. Riesgo de dañar la libido.", "S. 108"),
          db("Princesa Albertina", "En vertical desde el orificio uretral hasta el orificio vaginal.", "–", "–", "–", "NO REALIZAR. Riesgo de daños.", "S. 109"),
          db("Fourchette", "En vertical en el punto inferior donde se unen los labios menores; depende mucho de la anatomía.", "–", "–", "–", "NO REALIZAR. Riesgo de daños.", "S. 110")
        ],
        fragen: [
          ["¿Qué piercing no realizas nunca?", ["Ampallang", "Christina", "Frenulum", "Hafada"], "Riesgo de daños graves.", "S. 103"],
          ["¿Por qué nunca perforas a través de los cuerpos cavernosos del pene?", ["Hay riesgo de daños graves, incluso de morir desangrado", "Solo cicatriza más despacio", "Provoca una alergia al níquel", "Se sale de inmediato"], "Indicación en el Apadravya.", "S. 104"],
          ["¿Qué riesgo tiene perforar directamente el clítoris?", ["Dañar la libido", "Que se salga", "Una pericondritis", "Solo una cicatrización más larga"], "No realizar.", "S. 108"],
          ["Caso: un cliente te ofrece mucho dinero por un Ampallang. ¿Qué haces?", ["Lo rechazo", "Lo perforo con anestesia", "Lo perforo si firma una exención de responsabilidad", "Lo perforo con una cánula más fina"], "No realizar, ni siquiera a petición.", "S. 103"]
        ]
      }
    ],
    uebung: [
      "Escribe de memoria las fichas técnicas de Lobe, Helix, Tragus y Nostril.",
      "Practica con la oreja de silicona: marcar la zona, colocar la pinza, apoyar la cánula (sin perforar).",
      "Haz una lista de todos los piercings que rechazas como principiante y de todos los que no realizas nunca."
    ]
  });
})();
