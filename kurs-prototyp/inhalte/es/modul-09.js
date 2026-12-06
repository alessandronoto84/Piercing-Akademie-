/* Módulo 09 – Procedimiento, conversación con el cliente, emergencias. Fuente: libro del curso cap. 11 (págs. 111–113), primeros auxilios pág. 26, sangrado posterior pág. 50.
   Las preguntas sobre el orden de los pasos las genera además werkzeuge/fragen-erzeugen.js (fragen-generiert.js). */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 9,
  titel: "Procedimiento, conversación con el cliente, emergencias",
  quelle: "Libro del curso cap. 11, págs. 111–113",
  ziel: "Conoces el procedimiento paso a paso, desde que el cliente entra al estudio hasta los cuidados posteriores, y sabes qué hacer si tiene problemas circulatorios.",
  lektionen: [
    {
      titel: "Recepción y conversación con el cliente",
      seite: "S. 111",
      inhalt: [
        { typ: "schritte", start: 1, punkte: [
          "El cliente entra al estudio de piercing.",
          "Saludo, conversación informal.",
          "Preguntar qué piercings desea y acordar con él el tipo de joya; si hace falta, quitarle el miedo.",
          "Pedirle que rellene el formulario de consentimiento."
        ] },
        { typ: "praxis", text: "La conversación es más que cortesía. Aquí descubres lo que el cliente realmente quiere y detectas inseguridad, miedo o riesgos como medicamentos antes de que alguien esté tumbado en la camilla." }
      ],
      fragen: [
        ["¿Cómo empieza la conversación cuando el cliente entra al estudio?", ["Saludo y conversación informal", "Rellenar el formulario de consentimiento", "Preparar el puesto de trabajo", "Aclarar el piercing deseado"], "Paso 2.", "S. 111"],
        ["¿Qué aclaras en el paso 3?", ["Qué piercings y qué tipo de joya desea y, si hace falta, quitarle el miedo", "Qué cánula vas a usar", "Cuánto tiempo tiene disponible", "Qué producto de cuidado tiene"], "Paso 3.", "S. 111"],
        ["¿Cuándo pides que rellene el formulario de consentimiento?", ["Antes de perforar, en el paso 4", "Después de marcar, justo antes de perforar", "Después de perforar, junto con las instrucciones de cuidado", "Al reservar la cita por teléfono"], "Al mismo tiempo preparas el puesto de trabajo.", "S. 111"]
      ]
    },
    {
      titel: "Preparación y marcado",
      seite: "S. 111",
      inhalt: [
        { typ: "schritte", start: 5, punkte: [
          { nr: "4a", text: "Antes de preparar el puesto de trabajo: desinfección higiénica de manos (un producto de base alcohólica de la lista VAH, unos 3 ml, es decir, el hueco de la mano lleno, frotando 30 segundos según el método EN 1500 hasta que las manos estén secas) y ponerse guantes estériles nuevos. Los guantes se quedan puestos durante todo el procedimiento." },
          "Mientras el cliente rellena la declaración de consentimiento, prepara el puesto de trabajo: desinfecta la superficie, pon un empapador desechable y encima la bandeja de instrumentos desechable. La bandeja está vacía; tú colocas dentro los instrumentos, de izquierda a derecha: pinza de bolas, rotulador (marcador cutáneo desechable estéril), aguja y tijeras y, si hace falta, el calibre. Según el piercing, la ficha técnica añade más instrumentos, por ejemplo para el helix las pinzas de precisión y los alicates para abrir aros (además de la pinza para bolas). La pinza de bolas y el calibre no tocan sangre; están limpios y desinfectados. Los instrumentos estériles los colocas en la bandeja dentro de su envase estéril; cada envase lo abres justo antes de usarlo. Las toallitas con alcohol van en el compartimento grande. Las bolas adecuadas se ponen ya desenvasadas en los compartimentos pequeños durante el montaje y allí se desinfectan con Kodan. El Snaptile (o la pinza que indica la ficha técnica, por ejemplo la pinza de gasa) va encima de la bandeja, y la joya inicial del tipo acordado con el cliente, aún envasada, a su izquierda. Kodan, toallitas y un cubo de pedal quedan a mano, y el contenedor de agujas al alcance de la mano de trabajo. La cánula, el Snaptile y la barra de la joya inicial siguen envasados hasta justo antes de usarlos. El capuchón protector de la cánula se quita justo antes de perforar.",
          "El cliente entra a la sala de piercing: crear un ambiente agradable y quitarle el miedo.",
          "Examinar la zona y comprobar la joya inicial preparada (¡longitud extra!): ¿encaja el tipo de joya acordado con la zona? Si no encaja, las bolas ya desinfectadas se desechan y se preparan otras nuevas. La longitud exacta la fijas después de medir (después de marcar, paso 9); si está preparada otra longitud, la cambias por la adecuada. Solo entonces abres el envase. En el cartílago de la oreja, el ala de la nariz y el labio, transiluminar con la linterna (luz verde); en la lengua, iluminar la parte inferior, para ver los vasos sanguíneos y no perforarlos. La linterna solo se coge con una funda protectora desechable; si no, después te cambias los guantes. Lo mejor es dejarla preparada ya antes del 4a.",
          "Desinfectar la zona (toallita con alcohol) y dejar secar un momento. Excepción en la boca: en la lengua y la mucosa bucal, sin toallita con alcohol. Antes de lengua, Smiley y piercings de labio (labret, Medusa, Monroe, Madonna), el cliente se enjuaga 1 minuto con Chlorhexamed; después secas la zona con una gasa estéril. En los piercings de labio, la piel de fuera se desinfecta como siempre con toallitas con alcohol.",
          { nr: "8a", text: "Rasurar si hace falta (cuchilla desechable), después volver a desinfectar y dejar secar un momento." },
          "Marcar los puntos de entrada y de salida de la cánula con el marcador desechable.",
          { nr: "9a", text: "Después de marcar, no volver a pasar nada por la zona, tampoco alcohol: si no, borras la marca. Ya has desinfectado antes (paso 8). Antes de perforar, la piel se desinfecta siempre con toallitas con alcohol, no con Kodan. En la lengua y la mucosa bucal no se usa toallita con alcohol (ver paso 8)." },
          "Dejar que el cliente compruebe si le parece bien. El espejo lo sujeta el propio cliente."
        ] },
        { typ: "achtung", text: "Los guantes estériles del 4a se quedan puestos durante todo el procedimiento. Lo que forma parte del procedimiento lo haces con ellos: desinfectar la superficie y la camilla, desinfectar la piel del cliente, rasurar. Solo tienes que cambiarlos si tocan algo que no forma parte del procedimiento (por ejemplo el cubo de basura, el móvil, el pomo de la puerta, tu propia cara o tu pelo) o si un guante se daña: quitarse los guantes, desinfectarse las manos de forma higiénica y ponerse guantes estériles nuevos. Las manos con guantes no se desinfectan. Si un guante así ha tocado una pieza estéril (cánula, joya, Snaptile), sustitúyela también. El espejo lo sujeta el propio cliente." },
        { typ: "merke", text: "El calibre solo toca piel intacta, no sangre: lo limpias y desinfectas después de cada cliente. Si quieres medir en el cliente, lo coges de la bandeja. Se mide después de marcar (9), antes de perforar. Apóyalo con cuidado y no pases por encima de la marca." },
        { typ: "merke", text: "El paso 10 es tu red de seguridad: el cliente ve la marca antes de que se perfore. Lo que ahora no encaje todavía se puede cambiar." },
        { typ: "achtung", text: "La desinfección de manos y los guantes estériles nuevos (4a), el rasurado si hace falta (8a), no volver a pasar nada por la zona después de marcar (9a) y la eliminación inmediata de la aguja (13a) son obligatorios. No te saltes ninguno de estos pasos." }
      ],
      fragen: [
        ["¿Cuándo preparas el puesto de trabajo y los instrumentos?", ["Mientras el cliente rellena el formulario de consentimiento", "Antes de que el cliente entre al estudio, para todo el día", "Después de marcar", "Cuando el cliente ya está tumbado en la camilla"], "Paso 5.", "S. 111"],
        ["¿En qué te fijas al comprobar la joya inicial?", ["En la longitud extra", "En una bola lo más grande posible", "En un modelo lo más corto posible", "En una rosca externa"], "Paso 7. La longitud exacta la fijas solo después de medir (después de marcar, paso 9).", "S. 111"],
        ["¿Con qué desinfectas la zona en el paso 8?", ["Con una toallita con alcohol", "Con solución salina", "Con Kodan", "Con Octenisept"], "Procedimiento, paso 8. Excepción en la boca: en la lengua y la mucosa bucal, sin toallita con alcohol; ahí el cliente se enjuaga antes con Chlorhexamed.", "S. 111"],
        ["¿Con qué marcas los puntos de entrada y de salida?", ["Con el marcador desechable estéril", "Con un bolígrafo desinfectado", "Con la punta de la cánula", "Con un lápiz kohl"], "Paso 9.", "S. 111"],
        ["¿Por qué dejas que el cliente mire después de marcar?", ["Para que compruebe si le parece bien", "Para que se acostumbre a la aguja", "Para que el desinfectante haga efecto", "Para que vea las instrucciones de cuidado"], "Paso 10.", "S. 111"],
        ["¿Qué haces antes de preparar el puesto de trabajo?", ["Desinfectarme las manos y ponerme guantes estériles nuevos", "Hacer que el cliente firme las instrucciones de cuidado", "Sacar ya la cánula de su envase", "Lavar la zona con solución salina"], "Paso 4a.", "Ergänzung"],
        ["¿Qué haces después de marcar y antes de perforar?", ["No volver a pasar nada por la zona, tampoco alcohol", "Volver a pasar una toallita con alcohol por encima", "Repasar la marca con alcohol para que dure", "Tapar la zona con una tirita"], "Paso 9a: el alcohol borraría la marca. Se desinfecta antes de marcar (paso 8).", "Ergänzung"]
      ]
    },
    {
      titel: "La perforación",
      seite: "S. 112",
      inhalt: [
        { typ: "foto", id: "stechen", text: "Trabajo en la oreja con guantes y pinza." },
        { typ: "schritte", start: 11, punkte: [
          "Colocar la pinza o el tubo receptor.",
          "Perforar, idealmente siempre hacia el lado visible; en el labret, por ejemplo, donde va la bola. Excepciones: la lengua desde abajo, el septum de lado (ver ficha técnica y animación en el módulo 8). Perforar de forma limpia y controlada.",
          "Retirar la aguja de acero por el mango; la vaina de plástico se queda en el canal de la perforación. La pinza o el tubo receptor siguen puestos de momento.",
          { nr: "13a", text: "En el mismo movimiento, tirar la aguja de acero de inmediato al contenedor para objetos punzantes. Solo entonces quitar la pinza (Snaptile, pinza de gasa, pinza para septum) o el tubo receptor." },
          "Cortar con tijeras el cono de la cánula (verde en 18G, gris en 16G), porque pesa; en el canal solo queda el tubito transparente (la vaina de plástico). Si la joya entra con dificultad, acorta un poco el tubito con las tijeras si hace falta.",
          "Introducir la joya inicial solo 2–3 mm en la vaina de plástico. Después la joya empuja el tubo por delante a través del canal. Por qué lado se introduce la joya depende del piercing (ver las animaciones del módulo 8 y del laboratorio de práctica).",
          "Empujarla a través del canal de la perforación, no tirar de ella; si no, la joya puede salirse. Es doloroso: pide al cliente que exhale mientras tanto."
        ] },
        { typ: "merke", text: "La pinza (Snaptile, pinza de gasa, pinza para septum) o el tubo receptor se queda puesto durante la perforación. Solo lo quitas cuando ya has retirado la aguja de acero y está en el contenedor para objetos punzantes (pasos 13 y 13a). Así nunca tienes una aguja abierta en la mano mientras sueltas la pinza." },
        { typ: "merke", text: "Bueno saber: donde detrás del punto de perforación no hay nada que puedas perforar sin querer (por ejemplo, lobe o helix), los piercers con experiencia perforan con rapidez. Cuanto más rápido, menos lo nota el cliente. Pero como principiante, perforas siempre de forma limpia y controlada." },
        { typ: "grafik", id: "stich" }
      ],
      fragen: [
        ["¿Hacia dónde perforas idealmente?", ["Hacia el lado visible; en el labret, donde va la bola", "Siempre de dentro hacia fuera", "Siempre de atrás hacia delante", "Hacia donde va la placa"], "Paso 12. Excepciones: la lengua desde abajo, el septum de lado.", "S. 112"],
        ["¿Qué es cierto sobre la velocidad de la perforación?", ["Perforar de forma limpia y controlada", "Lo más rápido posible, así duele menos", "Perforar despacio para que el tejido ceda", "Rápido solo en cartílago, si no, despacio"], "Paso 12: Como principiante, perforas siempre de forma limpia y controlada.", "S. 112"],
        ["¿Qué cortas con las tijeras en el paso 14?", ["El cono de la cánula, de modo que solo el tubito transparente quede en el canal", "El tubito transparente justo a ras de la piel", "La punta de la aguja de acero", "Un trozo de la joya inicial"], "Paso 14: Después se introduce la joya en el tubito.", "S. 112"],
        ["¿Qué le pides al cliente mientras empujas la joya?", ["Que exhale", "Que inhale y aguante la respiración", "Que cuente en voz alta", "Que cierre los ojos y trague"], "Paso 16.", "S. 112"],
        ["¿Cuándo quitas la pinza o el tubo receptor?", ["Después de haber retirado la aguja de acero y haberla tirado al contenedor", "Justo después de perforar, mientras la aguja sigue dentro", "Solo cuando la joya ya está colocada", "Antes de perforar, en cuanto la marca queda en la ventana"], "Pasos 13 y 13a: primero retirar la aguja de acero y tirarla de inmediato al contenedor, después quitar la pinza. La vaina de plástico se queda en el canal de la perforación.", "Akademie"]
      ]
    },
    {
      titel: "Asegurar la joya",
      seite: "S. 112",
      inhalt: [
        { typ: "schritte", start: 17, punkte: [
          "Retirar con cuidado el tubito de la joya.",
          "Tomar la bola.",
          "Enroscar la bola firmemente con la pinza para bolas o con los dedos enguantados; al otro lado, sujetar con un dedo para que la barra no gire con ella. En el aro de bola cautiva, colocar la bola con las pinzas de precisión (antes abrir un poco el aro con los alicates para abrir aros).",
          "Rociar con Kodan. Excepción en la boca: nada de Kodan en la lengua ni en el frenillo labial; en los piercings de labio solo se rocía la piel de fuera, con una gasa delante de la boca, y el cliente mantiene la boca cerrada.",
          "Mostrar al cliente el piercing en el espejo."
        ] }
      ],
      fragen: [
        ["¿Cómo evitas que la barra gire mientras enroscas la bola?", ["Sujetando con un dedo al otro lado", "Sujetando la barra con el calibre", "Enroscando la bola muy floja", "Rociando la barra con Kodan"], "Paso 19: La bola la enroscas con la pinza para bolas o con los dedos enguantados.", "S. 112"],
        ["¿Con qué se rocía después de colocar la joya?", ["Con Kodan", "Con Octenisept", "Con espray de frío", "Con solución salina"], "Paso 20.", "S. 112"],
        ["¿Qué haces cuando la bola ya está bien enroscada y has rociado con Kodan?", ["Mostrar al cliente el piercing en el espejo", "Rociar con Kodan", "Enroscar la bola firmemente", "Cubrir con un apósito"], "Paso 21.", "S. 112"]
      ]
    },
    {
      titel: "Cuidados posteriores y cierre",
      seite: "S. 113",
      inhalt: [
        { typ: "schritte", start: 22, punkte: [
          "En pezón y ombligo, cubrir siempre con un apósito estéril.",
          "En los piercings bucales, es decir, lengua y labio (labret, Medusa, Monroe, Madonna, Smiley), dar un cubito de hielo.",
          "Entregar el producto de cuidado y explicar las instrucciones de cuidado de palabra.",
          "Lo ideal es entregar las instrucciones de cuidado también por escrito.",
          "Si hay trastornos de la cicatrización, el cliente debe volver para recibir asesoramiento (ver módulo 10)."
        ] }
      ],
      fragen: [
        ["¿En qué piercings cubres la zona con un apósito estéril?", ["En pezón y ombligo", "En lobe y helix", "En lengua y labio", "En todos los piercings de cartílago"], "Paso 22.", "S. 113"],
        ["¿Qué recibe el cliente después de un piercing de lengua?", ["Un cubito de hielo", "Un apósito estéril", "Una pastilla de lidocaína para chupar", "Un vaso de té caliente"], "Paso 23: el cubito de hielo se da después de todos los piercings bucales, es decir, lengua y labio.", "S. 113"],
        ["¿Cómo transmites las instrucciones de cuidado?", ["De palabra y, idealmente, también por escrito", "Solo de palabra", "Solo con un enlace a la web", "Solo si el cliente lo pide"], "Pasos 24 y 25.", "S. 113"],
        ["¿Qué debe hacer el cliente si hay trastornos de la cicatrización?", ["Volver para recibir asesoramiento", "Quitarse la joya él mismo", "Tratarlo con aceite de árbol de té puro", "Cambiar la joya por una de acero"], "Paso 26.", "S. 113"]
      ]
    },
    {
      titel: "Problemas circulatorios y emergencias",
      seite: "S. 26, 50, 113",
      inhalt: [
        { typ: "achtung", text: "Si al cliente le baja la tensión durante el procedimiento (¡pregunta siempre!): interrumpe de inmediato, túmbalo en horizontal y elévale las piernas. Solo cuando vuelva a estar despejado y pueda tragar con seguridad, dale glucosa (por ejemplo, Dextro Energy) y algo de beber. Si pierde el conocimiento, llama de inmediato al 112. Por qué tumbarlo primero: quien está a punto de desmayarse puede caerse o atragantarse. Tumbado en horizontal con las piernas elevadas, la sangre vuelve a la cabeza." },
        { typ: "liste", titel: "Estar preparado", punkte: [
          "En el estudio hay un botiquín de primeros auxilios actualizado, bien visible y de acceso rápido.",
          "Los números de emergencia (médico de urgencias, médico de cabecera, bomberos) están expuestos.",
          "Los piercings de ombligo se realizan con el cliente tumbado, también para prevenir problemas circulatorios.",
          "Si el sangrado no para, el cliente debe acudir a un médico. Las posibles causas son diabetes, debilidad del tejido conjuntivo, un trastorno de la coagulación (hemofilia) o, con frecuencia, medicamentos anticoagulantes (ver módulo 3)."
        ] },
        { typ: "ergaenzung", text: "En caso de pérdida de conciencia, dificultad para respirar o una reacción alérgica grave, llama de inmediato al número de emergencias 112. Un curso de primeros auxilios, renovado con regularidad, forma parte del equipo básico de todo piercer." }
      ],
      fragen: [
        ["¿Qué ayuda cuando baja la tensión?", ["Tumbarse, piernas en alto, descansar; luego glucosa y algo de beber", "Sentarlo erguido y darle café", "Seguir perforando para que acabe rápido", "Agua fría en la cara y hacer que se levante"], "Ver pág. 113.", "S. 113"],
        ["¿Cómo detectas a tiempo una bajada de tensión?", ["Pregunto siempre durante el procedimiento", "Mido la tensión antes", "Solo me fijo en el sudor", "No lo hago, el cliente ya avisará"], "«¡Pregunta siempre!»", "S. 113"],
        ["¿Qué números de emergencia deben estar expuestos?", ["Médico de urgencias, médico de cabecera, bomberos", "Policía y oficina local de salud pública", "Solo la policía (110)", "Oficina local de salud pública y oficina de comercio"], "Ver la lista «Estar preparado».", "S. 26"],
        ["¿Qué número marcas en caso de pérdida de conciencia?", ["112", "110", "116 117", "El número del médico de cabecera"], "El 112 comunica en toda Europa con los servicios de emergencias y los bomberos. El 110 es la policía y el 116 117 el servicio médico de guardia (en Alemania).", "Ergänzung"],
        ["Caso: mientras perforas, la clienta se pone pálida y se marea. ¿Qué haces?", ["Interrumpir, tumbarla, piernas en alto, glucosa después", "Terminar rápido de perforar y dejar que descanse", "Hacer que se levante y dé unos pasos", "Darle enseguida glucosa y un vaso de agua"], "Bajada de tensión, ver pág. 113.", "S. 113"]
      ]
    }
  ],
  uebung: [
    "Repasa el procedimiento con una persona de práctica hasta el paso 10, sin perforar.",
    "Formula cómo le quitarías el miedo a un cliente nervioso en el paso 3.",
    "Ten glucosa, bebida y un botiquín de primeros auxilios preparados en tu puesto de trabajo."
  ]
});
