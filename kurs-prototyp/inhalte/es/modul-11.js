/* Módulo 11 – Abrir un estudio (nuevo, sin capítulo en el libro del curso). Borrador; fuentes y puntos abiertos, ver KURS-RECHERCHE.md, secciones 3, 4 y 6. */
window.KURS = window.KURS || { module: [] };
KURS.module.push({
  nr: 11,
  titel: "Abrir un estudio",
  quelle: "Nota de la Academia basada en el libro del curso (págs. 36–39) y en las hojas informativas de las oficinas locales de salud pública (Gesundheitsämter)",
  entwurf: true,
  ziel: "Sabes qué pasos hay que dar antes de empezar con tu propia oferta de piercing: registro de la actividad comercial, oficina local de salud pública (Gesundheitsamt), plan de higiene, documentación, seguro, precios y compras.",
  lektionen: [
    {
      titel: "Actividad comercial y autoridades",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "En Alemania no existe una formación regulada para piercers ni un sello de calidad reconocido oficialmente. Si puedes ofrecer piercings, y con qué requisitos, lo deciden las autoridades locales. Este curso te muestra lo que importa; no sustituye la consulta con las autoridades de tu localidad." },
        { typ: "schritte", punkte: [
          "Registrar la actividad comercial en la oficina de comercio (Gewerbeamt) competente.",
          "Contactar con la oficina local de salud pública (Gesundheitsamt): preguntar por los requisitos de los locales y de higiene, y pedir el plan marco de higiene para estudios de piercing.",
          "En Niedersachsen (Baja Sajonia) rige un reglamento de higiene propio para el piercing (Hygieneverordnung); la oficina local de salud pública supervisa los estudios sobre esta base. Lee la versión vigente y pide que te confirmen los requisitos."
        ] }
      ],
      fragen: [
        ["¿Dónde registras tu actividad comercial?", ["En la oficina de comercio (Gewerbeamt) competente", "En la oficina local de salud pública (Gesundheitsamt)", "En la cámara de artesanía (Handwerkskammer)", "En la oficina de Hacienda (Finanzamt)"], "Primer paso antes de empezar.", "Entwurf"],
        ["¿A quién le pides el plan marco de higiene para tu estudio?", ["A la oficina local de salud pública", "A la oficina de comercio", "A la mutua de accidentes laborales (Berufsgenossenschaft)", "A la cámara de comercio e industria (IHK)"], "La oficina local de salud pública conoce los requisitos de la zona.", "S. 36"],
        ["¿Existe en Alemania una formación de piercer regulada por el Estado?", ["No", "Sí, como formación profesional de tres años", "Sí, a través de la cámara de artesanía", "Solo en Niedersachsen"], "El certificado de la Academia es un justificante de participación y formación práctica.", "Entwurf"],
        ["¿Quién supervisa los estudios de piercing en Niedersachsen según el reglamento de higiene?", ["La oficina local de salud pública", "La oficina de comercio", "La mutua de accidentes laborales", "La cámara de artesanía"], "El cumplimiento del reglamento de higiene lo supervisa la oficina local de salud pública. La oficina de comercio solo es competente para el registro.", "Entwurf"]
      ]
    },
    {
      titel: "Planificar los locales",
      seite: "S. 25–26, 38",
      inhalt: [
        { typ: "liste", punkte: [
          "Puesto de trabajo separado de la sala de espera mediante obra o, como mínimo, con un tabique; lo ideal es una sala propia.",
          "Lavamanos con agua corriente y dispensadores de desinfectante, jabón líquido y toallas desechables, que se pueda usar sin contacto de las manos y sin salpicar el puesto de trabajo.",
          "Camilla y muebles con superficie lisa y lavable.",
          "Aseo independiente con lavamanos, dispensadores, papelera con tapa y contenedor higiénico.",
          "Botiquín de primeros auxilios y números de emergencia bien visibles."
        ] },
        { typ: "grafik", id: "studio3d" },
        { typ: "praxis", text: "Planifica los recorridos (solo con instrumentos reutilizables): desde la zona de reprocesamiento (sucia) hasta el almacén de material estéril (limpio), los instrumentos limpios y los usados no deben cruzarse." }
      ],
      fragen: [
        ["¿Cómo se separa el puesto de trabajo de la sala de espera?", ["Mediante obra o, como mínimo, con un tabique", "Con una cortina", "Con una marca en el suelo", "Con un biombo forrado de tela"], "Según las hojas informativas de las oficinas locales de salud pública.", "S. 26"],
        ["¿Qué debe haber en el lavamanos?", ["Dispensadores de desinfectante, jabón líquido y toallas desechables", "Una pastilla de jabón y una toalla de tela", "Solo un dispensador de desinfectante", "Un cepillo de uñas y una toalla"], "Que se pueda usar sin contacto de las manos.", "S. 25"],
        ["¿Qué superficie necesitan la camilla y los muebles?", ["Lisa y lavable", "Acolchada con funda de tela", "Madera sin tratar", "Da igual, mientras parezcan limpios"], "Solo así se pueden limpiar a fondo.", "S. 25–26, 38"],
        ["¿Por qué planificas los recorridos entre la zona de reprocesamiento y el almacén de material estéril?", ["Para que los instrumentos limpios y los usados no se crucen", "Para que el cliente pueda ver el reprocesamiento", "Para que el autoclave esté cerca de la sala de espera", "Para llegar antes a la recepción"], "Lo sucio y lo limpio se mantienen separados.", "S. 25–26, 38"]
      ]
    },
    {
      titel: "Plan de higiene y documentación",
      seite: "S. 36–39, 46–47",
      entwurf: true,
      inhalt: [
        { typ: "liste", titel: "Lo que llevas por escrito", punkte: [
          "Plan marco de higiene con plan de limpieza y desinfección (acordarlo con la oficina local de salud pública)",
          "Material estéril: cada lote con fecha de esterilización y número de lote",
          "Registros de control del autoclave (solo si esterilizas tú mismo en autoclave; pruebas y revisiones según el manual del equipo y las indicaciones de la autoridad sanitaria)",
          "Formularios de consentimiento de cada cliente, guardados de forma segura (en el caso de menores, al menos 10 años)",
          "Consentimientos para fotos, antes de publicar imágenes de clientes"
        ] }
      ],
      fragen: [
        ["¿Qué documentas en cada lote de material estéril?", ["Fecha de esterilización y número de lote", "Solo la fecha de esterilización", "El nombre del cliente", "La temperatura del baño de ultrasonidos"], "Así se puede rastrear cada lote.", "S. 46"],
        ["¿Qué forma parte de la documentación de tu estudio?", ["Plan de higiene, lotes de material estéril, controles del autoclave (solo si esterilizas tú mismo en autoclave), consentimientos", "Solo los formularios de consentimiento de los clientes", "Solo facturas, libro de caja y documentos fiscales", "Solo los informes de control del autoclave"], "En caso de duda, la oficina local de salud pública y la aseguradora querrán verlo todo sin lagunas.", "Entwurf"],
        ["¿A quién presentas los controles del autoclave si te lo piden?", ["A las autoridades locales", "A los clientes", "Al fabricante", "Al seguro médico"], "Ver módulo 5.", "S. 47"]
      ]
    },
    {
      titel: "Seguro y precios",
      seite: "Entwurf",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Infórmate sobre un seguro de responsabilidad civil empresarial o profesional para piercing antes de perforar a tu primer cliente." },
        { typ: "liste", titel: "Qué incluir en el cálculo del precio", punkte: [
          "Material: joya, cánula, material desechable, productos de cuidado",
          "Tu tiempo de trabajo, incluidos asesoramiento, formulario de consentimiento y reprocesamiento (solo con instrumentos reutilizables)",
          "Costes fijos: local, equipos, controles, seguro"
        ] }
      ],
      fragen: [
        ["¿Qué deberías resolver antes del primer cliente?", ["Un seguro de responsabilidad civil empresarial o profesional", "Basta con un seguro de defensa jurídica", "Un seguro de hogar", "Nada, basta con el formulario de consentimiento"], "Pide asesoramiento.", "Entwurf"],
        ["¿Qué se incluye en el cálculo del precio?", ["Material, tiempo de trabajo con asesoramiento y reprocesamiento, costes fijos", "Solo la joya y la cánula; el resto es beneficio", "Solo el tiempo de trabajo con el cliente", "Solo el alquiler y el seguro del estudio"], "Solo así tu precio cubre también el asesoramiento, el reprocesamiento y los costes fijos.", "Entwurf"],
        ["Caso: calculas el precio de un piercing helix y solo cuentas la joya y la cánula. ¿Qué falta?", ["Material desechable, producto de cuidado, tu tiempo de trabajo y los costes fijos", "Nada, la joya y la cánula cubren el precio", "Solo el alquiler", "Solo el tiempo de la perforación en sí"], "El local, los aparatos, las revisiones y el seguro también entran en el precio.", "Entwurf"]
      ]
    },
    {
      titel: "Compras",
      seite: "S. 34, 56",
      inhalt: [
        { typ: "liste", punkte: [
          "Joyas iniciales solo de titanio G23 o PTFE, con certificado de material del fabricante. La joya debe cumplir los límites de la UE para el níquel.",
          "Desinfectantes de la lista VAH (Asociación alemana de Higiene Aplicada) con eficacia demostrada.",
          "Cánulas, pinzas y material fungible de proveedores especializados en material médico o para estudios."
        ] },
        { typ: "merke", text: "Compra solo a proveedores que te aporten los justificantes indicados arriba: certificado de material para las joyas iniciales, inclusión en la lista VAH para los desinfectantes y envase estéril individual para las cánulas." },
        { typ: "liste", titel: "Vista previa: paquete inicial de la Academia", punkte: [
          "Cánulas: 50 × 18G y 50 × 16G, además de 50 Snaptiles y 1 tubo receptor. El 14G no lo necesitas al principio.",
          "Herramientas: 5 pinzas de gasa estériles de un solo uso (lengua, ombligo, pezón, Christina), 2 pinzas de septum estériles de un solo uso, 2 pinzas de sujeción (opcionales), tijeras, pinzas para bolas (2, 3, 4 y 5 mm), calibre de acero inoxidable, alicates para abrir y para cerrar aros, cónicos de inserción de 1,2 y 1,6 mm. Las pinzas para bolas, el calibre, las pinzas de sujeción y los alicates para aros no tienen contacto con sangre: reutilizables, limpiar y desinfectar después de cada cliente. Lo mismo vale para las pinzas para aros de bola cautiva, que compras aparte. Las tijeras, el tubo receptor y los cónicos de inserción tienen contacto con sangre: en el cliente los usas estériles (de un solo uso). Compra más pinzas de gasa y de septum cuando las necesites.",
          "Material desechable: 100 pares de guantes desechables estériles, 50 marcadores cutáneos desechables estériles (uno por cliente), 50 bandejas de instrumental desechables, toallitas con alcohol, empapadores desechables, fundas para la camilla, apósitos estériles.",
          "Desinfección y cuidado: Kodan, desinfectante de superficies y de instrumental, 20 × solución salina estéril, contenedor para objetos punzantes.",
          "Joyas iniciales, estériles, de titanio o PTFE: labrets de 1,2 mm (7 a 12 mm), barbells de 1,2 y 1,6 mm (lengua: titanio 1,6 × 20 mm), barbells curvos de 1,2 y 1,6 mm (los de 1,6 mm en 14 y 18 mm), herraduras de 1,2 mm (6, 8 y 9 mm), 4 aros de bola cautiva de 1,2 mm con 10 mm de diámetro interior (hélix), además de bolas de titanio.",
          "Modelos de práctica de silicona: oreja y nariz (obligatorios para practicar); boca, lengua, ombligo y una almohadilla de práctica de silicona (piel de práctica) para ceja y pezón son opcionales.",
          "Además: espejo de mano, gomas y pinzas para el pelo, linterna (idealmente de luz verde)."
        ] },
        { typ: "praxis", text: "Arriba ya ves una vista previa del paquete inicial. La lista completa de materiales con cantidades y la oferta para cambiar de paquete están en la página final «Cierre: lista de materiales y oferta»; se abre en cuanto apruebes el simulacro de examen. Allí aparecen también las tiendas donde compramos: Youlindo (tienda asociada de la Academia, www.youlindo.de) para casi todo y Murostar (www.murostar.com) para agujas o cánulas, joyas y expositores de joyas. Las bandejas de instrumental y la solución salina se encuentran a buen precio en distintos proveedores; compara tú mismo los precios. En la oreja y la nariz de silicona practicas hasta que te sientas seguro; los demás modelos y la almohadilla de práctica son opcionales. Los modelos de silicona vienen en el paquete inicial y en el kit de práctica (Paquete Completo). Sin ninguno de los dos, te los consigues tú mismo." }
      ],
      fragen: [
        ["¿Qué joyas iniciales compras?", ["Titanio G23 o PTFE con certificado de material", "316L, porque es más barato", "Titanio oro circonio", "Acero 303"], "Ver módulo 6.", "S. 56"],
        ["¿Qué desinfectantes compras?", ["Productos de la lista VAH con eficacia demostrada", "Productos con el mayor contenido de alcohol posible", "Limpiadores domésticos con cloro", "Cualquier producto de droguería"], "Ver módulo 5.", "S. 34"],
        ["¿Dónde compras cánulas, pinzas y material fungible?", ["En proveedores especializados en material médico o para estudios", "En una tienda de bricolaje", "En cualquier plataforma online sin certificados", "En una droguería"], "Allí obtienes los justificantes necesarios, por ejemplo el envase estéril individual de las cánulas.", "S. 34, 56"]
      ]
    },
    {
      titel: "Normas para tu estudio",
      seite: "Modul 2 und 8",
      inhalt: [
        { typ: "liste", punkte: [
          "Antes de cada piercing, un formulario de consentimiento por escrito (módulo 2).",
          "Comprobar la edad (módulo 2): la Academia recomienda los agujeros en el lóbulo (lobe) a partir de los 10 años, los demás piercings a partir de los 14 y los de cartílago, pezón e íntimos a partir de los 18; a los menores de 18, solo con el consentimiento por escrito de los padres o tutores legales, y uno de ellos está presente en persona y firma en el estudio. A partir de qué edad perforas lo decides tú para tu estudio.",
          "Ninguna promesa de curación, tampoco en la publicidad.",
          "Rechazas los piercings que no dominas con seguridad: como principiante solo perforas el grupo A y rechazas el grupo C; los piercings marcados con «No realizar» (grupo D) no los realizas nunca (módulo 8).",
          "Si hay complicaciones, remites al cliente a un médico."
        ] }
      ],
      fragen: [
        ["¿Qué haces con un piercing que no dominas con seguridad?", ["Lo rechazo", "Lo perforo con tubo receptor", "Lo perforo siguiendo un vídeo", "Lo perforo a mano alzada"], "La seguridad del cliente es lo primero.", "S. 91–93"],
        ["¿Qué haces con los piercings marcados con «No realizar»?", ["No los realizo nunca", "Solo los realizo a clientes habituales", "Los realizo con anestesia", "Los realizo tras un consentimiento por escrito"], "Riesgo de daño grave.", "S. 103–110"],
        ["¿El certificado de la Academia sustituye a una autorización oficial?", ["No, es un justificante de participación y formación práctica", "Sí, en Niedersachsen", "Sí, junto con el registro comercial", "Sí, está reconocido por el Estado"], "Deciden la oficina de comercio y la oficina local de salud pública.", "Akademie"],
        ["¿Cuándo publicas fotos de piercings de clientes?", ["Solo tras un consentimiento por escrito", "Enseguida, si no se ve la cara", "Tras un consentimiento verbal", "Al terminar el plazo de desistimiento"], "Ver módulo 2.", "S. 1"],
        ["Caso: un chico de 16 años viene solo y quiere un piercing. ¿Qué haces?", ["No perforas; vuelve con uno de sus padres o tutores legales, que firma en el estudio", "Perforas si te enseña su documento de identidad", "Perforas un lobe, eso siempre está permitido", "Perforas si él mismo firma el formulario de consentimiento"], "Menores de 18 solo con el consentimiento por escrito de los padres o tutores legales, y uno de ellos está presente en persona; no basta con una nota traída de casa. La Academia recomienda los piercings de cartílago, pezón e íntimos solo a partir de los 18 (módulo 2).", "Modul 2 und 8"]
      ]
    },
    {
      titel: "¿Cómo sigues después del curso?",
      seite: "Ergänzung",
      entwurf: true,
      inhalt: [
        { typ: "text", text: "Aquí ves los siguientes pasos después del curso. Los costes son valores orientativos aproximados; lo que rige en tu estado federado lo aclaras con las autoridades locales." },
        { typ: "liste", titel: "Por dónde empezar", punkte: [
          "Solo el grupo A del módulo 8: primero lobe y upper lobe, después helix, tragus y nostril (el nostril, cuando lo hayas practicado en la nariz de silicona). Después te recomendamos este orden: conch, labret, Medusa/Monroe/Madonna, septum, ceja, ombligo, lengua y, por último, pezón.",
          "Con el Paquete Básico solo perforas a personas cuando hayas terminado el curso y practicado en los modelos de silicona hasta sentirte seguro. Para tu primer pezón te recomendamos practicar antes en la almohadilla de práctica. Puedes añadir un día de práctica después del curso: en la página final lo recibes a un precio exclusivo para graduados.",
          "Los piercings de oreja y nariz (lobe, upper lobe, helix, tragus, conch, nostril, septum) solo los perforas en personas cuando los hayas practicado en el modelo correspondiente: en la oreja o en la nariz de silicona (excepción: el día de práctica bajo la supervisión del instructor). Para boca (labret, Medusa, Monroe, Madonna), lengua, ombligo, ceja y pezón te recomendamos practicar en el modelo o en la almohadilla de práctica; no es obligatorio. Si quieres más práctica para ellos, consigue el modelo correspondiente.",
          "Con el Paquete Práctica o Completo perforas primero bajo supervisión en el día de práctica; allí no se aplica la regla de práctica, porque el instructor está a tu lado. Después del día de práctica vuelve a valer solo la regla de práctica: los piercings de oreja y nariz que perforas tú solo, antes tienes que haberlos practicado en el modelo correspondiente, aunque ya los hayas perforado el día de práctica.",
          "Documenta cada piercing: foto, fecha, cicatrización."
        ] },
        { typ: "liste", titel: "Dar de alta la actividad", punkte: [
          "Por regla general no se necesita un permiso especial: basta con dar de alta la actividad en la oficina de comercio. Según la ciudad cuesta unos 20–60 €."
        ] },
        { typ: "liste", titel: "Oficina de salud pública", punkte: [
          "Contacta antes de abrir: plan de higiene, formación en higiene, inspección de los locales.",
          "El estudio está sometido a vigilancia según el § 36 de la Ley alemana de Protección contra Infecciones, también sin previo aviso.",
          "Las normas son derecho del estado federado: lee el reglamento de higiene de tu estado.",
          "Pregunta a la oficina de salud pública: ¿Qué formación en higiene o certificado de competencia se reconoce? ¿Bastan el material estéril de un solo uso y los instrumentos reutilizables desinfectados sin contacto con sangre, o rigen requisitos más estrictos (por ejemplo, un autoclave)? ¿Qué requisitos rigen para el local y el lavamanos? ¿Cómo debe ser el plan de higiene?"
        ] },
        { typ: "liste", titel: "Certificado de competencia y formación en higiene", punkte: [
          "Según el estado o la oficina de salud pública, la formación en higiene es obligatoria o muy recomendable.",
          "Solo si reprocesas tú mismo instrumentos reutilizables con contacto con sangre (autoclave) sueles necesitar un certificado de competencia para el reprocesamiento; los cursos duran unas 30–40 horas.",
          "Si para todo lo que tiene contacto con sangre usas material estéril de un solo uso, no hace falta esterilizar; los instrumentos sin contacto con sangre solo los limpias y desinfectas.",
          "Pregunta los costes al proveedor."
        ] },
        { typ: "liste", titel: "Primeros auxilios", punkte: [
          "Un curso de primeros auxilios de 9 unidades lectivas (1 día), renovado cada 2 años; cuesta unos 45–70 €."
        ] },
        { typ: "liste", titel: "Seguro de responsabilidad civil", punkte: [
          "Un seguro de responsabilidad civil profesional que incluya expresamente el piercing no es obligatorio por ley, pero sí muy necesario.",
          "No todas las aseguradoras cubren el piercing.",
          "Costes: unos pocos cientos de euros al año; todos los seguros de un estudio juntos, unos 1.000–2.000 € al año. Las primas dependen mucho de cada caso."
        ] },
        { typ: "liste", titel: "Costes aproximados", punkte: [
          "El paquete inicial (vista previa en la lección «Compras»).",
          "Material por piercing: cánula, pinza según la ficha técnica (Snaptile, pinza de gasa o pinza de septum), bandeja, guantes, marcador cutáneo desechable estéril, gasas, joya inicial estéril, producto de cuidado y los demás instrumentos estériles de un solo uso (lista más abajo). Usa para ello tus propios precios de compra.",
          "La base es la lista de control de piercing del departamento de salud de Múnich: los instrumentos con contacto con sangre deben ser estériles; los instrumentos sin contacto con sangre, que solo tocan piel intacta, se limpian y desinfectan. Como material estéril de un solo uso (por ejemplo, disponible en Youlindo) usas cánulas, joyas iniciales, pinzas (Snaptile, pinza de gasa, pinza de septum) y todo lo que toca sangre o entra en el canal (tubo receptor, cónico de inserción, tijeras de un solo uso). Los instrumentos reutilizables sin contacto con sangre (pinza para bolas, calibre, pinza de sujeción (opcional), alicates para abrir y cerrar aros, pinzas de precisión) los limpias y desinfectas después de cada cliente. Así, para empezar no necesitas autoclave. Tu oficina de salud pública puede exigir más; pregunta allí antes de abrir."
        ] },
        { typ: "liste", titel: "Material estéril de un solo uso por cliente", punkte: [
          "Pinza de piercing estéril de un solo uso: Snaptile o pinza de gasa",
          "Tijeras de un solo uso",
          "Tubo receptor, estéril (de un solo uso), si lo indica la ficha técnica (por ejemplo rook y daith)",
          "La pinza para bolas, la pinza de sujeción (opcional), las pinzas de precisión y los alicates para abrir aros no los necesitas de un solo uso: no tienen contacto con sangre (reutilizables, limpiar y desinfectar después de cada cliente)",
          "El calibre, igual: reutilizable de acero inoxidable, limpiar y desinfectar después de cada cliente",
          "Para el septum: pinza de septum estéril de un solo uso (una pinza de plástico como el Snaptile, solo que triangular)",
          "Cónico de inserción, estéril y envasado individualmente (solo si lo necesitas, por ejemplo al cambiar la joya)"
        ] },
        { typ: "liste", titel: "Aspectos legales", punkte: [
          "Información y consentimiento por escrito; sin información, la intervención es una lesión corporal (módulo 2).",
          "Con menores: consentimiento de los padres o tutores legales.",
          "Ni anestesia ni espray de frío (módulo 4).",
          "Ninguna promesa de curación, por ejemplo con el daith o el piercing antialergia."
        ] }
      ],
      fragen: [
        ["¿Con qué piercings empiezas después del curso?", ["Solo con el grupo A, primero lobe y upper lobe", "Con todos los piercings del módulo 8", "Primero con el grupo B, porque es con el que más se aprende", "Con surface y dermal anchor"], "Después helix, tragus y nostril. El grupo B, solo cuando perfores los piercings del grupo A con seguridad y sin complicaciones.", "Akademie"],
        ["¿Qué aclaras con la oficina de salud pública antes de abrir?", ["Plan de higiene, formación en higiene y la inspección de los locales", "Solo los precios de tus piercings", "El alta de la actividad", "Nada, la oficina se pondrá en contacto sola"], "Las normas son derecho del estado federado. El estudio está sometido a vigilancia según la Ley de Protección contra Infecciones, también sin previo aviso.", "Ergänzung"],
        ["¿Es obligatorio por ley un seguro de responsabilidad civil para piercing?", ["No, pero es muy necesario; no todas las aseguradoras cubren el piercing", "Sí, sin él no puedes dar de alta la actividad", "No, y tampoco hace falta", "Solo en Niedersachsen"], "Pide asesoramiento antes del primer cliente (lección «Seguro y precios»).", "Ergänzung"],
        ["No tienes nariz de silicona. ¿Puedes hacer un nostril después del curso?", ["No, solo cuando lo hayas practicado en una nariz de silicona", "Sí, la animación te muestra el procedimiento", "Sí, si ya haces lobe y helix con seguridad", "Sí, si el cliente da su consentimiento por escrito"], "Los piercings de oreja y nariz solo los perforas en personas cuando los hayas practicado en el modelo correspondiente (excepción: día de práctica bajo supervisión). Para boca, lengua, ombligo, ceja y pezón se recomienda practicar en el modelo, pero no es obligatorio.", "Akademie"]
      ]
    }
  ],
  uebung: [
    "Anota los datos de contacto de tu oficina de comercio (Gewerbeamt) y de tu oficina local de salud pública (Gesundheitsamt).",
    "Elabora una lista de los documentos que presentarías a la oficina local de salud pública.",
    "Calcula el precio de un piercing helix con todos los costes."
  ]
});
