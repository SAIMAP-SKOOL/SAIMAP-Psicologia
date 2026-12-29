(function(window){
// SAIMAP Psicología · Neuropsicología Clínica Infantil
// Contenido alineado con el temario SAIMAP «Neuropsicología Clínica Infantil» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "neuropsicologia-infantil",
  title: "Neuropsicología Clínica Infantil",
  short: "Neuropsicología Infantil",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Neuropsicologia-Clinica-Infantil_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Un cerebro en construcción", from: 1, to: 4 },
    { n: 2, t: "Conocer a un niño", from: 5, to: 7 },
    { n: 3, t: "Lo que ocurre al principio", from: 8, to: 10 },
    { n: 4, t: "Desarrollos que siguen otro camino", from: 11, to: 14 },
    { n: 5, t: "Cuando algo daña un cerebro que crece", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Neuropsicología Clínica Infantil · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Un niño no es un adulto pequeño", cap: 1, pir: "media", mods: [
  { t: "Qué estudia",
    tip: "La neuropsicología infantil estudia cerebro, cognición, emoción y conducta mientras el cerebro se desarrolla. Una función puede no haber aparecido todavía, y una lesión temprana puede notarse años después. Perder habilidades ya adquiridas, la regresión, siempre se consulta sin esperar.",
    v: [
      "Neuropsicología infantil clínica=Evalúa e interviene cuando el desarrollo sigue otro camino o se interrumpe",
      "Neuropsicología del desarrollo=Investiga cómo y cuándo aparece cada función",
      "Retraso=Sigue el orden habitual, pero más despacio",
      "Desviación=Sigue un patrón distinto del habitual",
      "Regresión=Pierde algo que ya sabía hacer",
      "Trastorno=Dificultad persistente con repercusión en la vida",
      "Déficit tardío=Efecto de una lesión temprana que se nota cuando la vida exige esa función",
      "Pregunta habitual con adultos=¿Qué ha perdido esta persona?"
    ],
    g: [
      "Un niño junta palabras a los 3 años siguiendo el orden habitual, pero tarde: es un ___.|retraso|trastorno|déficit tardío",
      "El déficit tardío se llama también efecto ___.|durmiente|residual|expectante",
      "Lo que un niño llega a hacer depende también de su familia, su escuela y sus ___.|oportunidades|reflejos|lesiones",
      "Repetir frases enteras sin pedir nada ilustra una ___.|desviación|regresión|plasticidad",
      "A los 4 años, no planificar un trabajo escolar es ___.|esperable|una regresión|un déficit tardío"
    ],
    tf: [
      "Una lesión en zonas que maduran tarde puede no notarse hasta años después.|V",
      "Un retraso y una regresión significan lo mismo en un niño pequeño.|F|En el retraso se avanza más despacio. En la regresión se pierde algo que ya se hacía.",
      "Con un niño basta con averiguar qué función ha perdido.|F|Puede que la función no haya aparecido todavía, y hay que saber cuándo debería estar.",
      "La neuropsicología clínica infantil necesita conocer el desarrollo típico de cada función.|V"
    ],
    q: [
      "Un niño de 2 años decía veinte palabras y en un mes ha dejado de hablar. ¿Qué procede?|Consultar sin esperar|Revisar en seis meses|Tratarlo como un retraso|Perder una habilidad adquirida es una regresión y pide valoración médica pronta.",
      "Una niña tuvo una lesión frontal a los 2 años y las dificultades de organización aparecen en secundaria. Es un ejemplo de…|Déficit tardío|Regresión del desarrollo|Lesión nueva|La función no se echa en falta hasta que el entorno la exige.",
      "¿Qué distingue al trastorno de una simple dificultad?|La persistencia y la repercusión|La presencia de una lesión visible|La aparición antes del primer año|No hace falta que haya una lesión: importa que dure y que afecte a la vida.",
      "Leo nació con 27 semanas y a los 4 años no copia un círculo. La primera pregunta es…|Si a su edad ya se espera|Qué área cerebral tiene dañada|Cuándo perdió esa capacidad|Antes de decir que algo falla hay que saber cuándo debería estar."
    ],
    inc: [
      "Sobre estudiar un cerebro infantil|Se analiza igual que un cerebro adulto más pequeño|La función puede no haber aparecido aún|El entorno participa en lo que se construye|Los modelos de pérdida del adulto no bastan cuando la función se está construyendo."
    ],
    seq: [],
    cls: [
      "Retraso o regresión|Retraso: anda más tarde, pero en el mismo orden; junta palabras a los 3 años|Regresión: hablaba y deja de hablar; pierde el uso de las manos"
    ] },
  { t: "De dónde viene",
    tip: "La historia de la disciplina enseña un error: deducir una lesión a partir de la conducta. De la «lesión cerebral mínima» se pasó a la «disfunción cerebral mínima», antecedente del TDAH y de los trastornos del aprendizaje. Kennard y Hebb abrieron un debate sobre la lesión temprana que sigue vivo.",
    v: [
      "Jean Itard=Intentó enseñar a hablar y a convivir a Víctor de Aveyron",
      "William John Little=Relacionó en 1862 la rigidez de algunos niños con partos difíciles",
      "Pringle Morgan=Describió en 1896 una «ceguera congénita para las palabras»",
      "Strauss y Lehtinen=Supusieron una lesión mínima en niños inquietos y distraídos",
      "Margaret Kennard=Observó mejor recuperación motora en monos lesionados pronto",
      "Donald Hebb=Señaló que una lesión frontal temprana podía ser peor para la inteligencia",
      "Lev Vygotski=Defendió que las funciones superiores nacen entre personas",
      "Marit Korkman=Autora de la NEPSY, una batería pensada para niños"
    ],
    g: [
      "El trabajo de Little está en el origen del estudio de la ___.|parálisis cerebral|dislexia|epilepsia",
      "La descripción de Pringle Morgan es un antecedente de la ___.|dislexia|discalculia|afasia",
      "Strauss y Lehtinen hablaron de «___ cerebral mínima».|lesión|disfunción|actividad",
      "José Antonio Portellano y su equipo desarrollaron el ___.|CUMANIN|NEPSY|BRIEF",
      "Las ideas de Kennard se apoyaban en lesiones ___ tempranas en monos.|motoras|visuales|auditivas"
    ],
    tf: [
      "El caso de Víctor demuestra que existe un período crítico para el lenguaje.|F|No resuelve nada: no se sabe cómo era Víctor antes de quedarse solo.",
      "La «disfunción cerebral mínima» es un antecedente del TDAH.|V",
      "Hebb sostuvo que las lesiones frontales tempranas apenas afectan a la inteligencia.|F|Señaló lo contrario: una lesión frontal temprana podía ser peor.",
      "Samuel Orton estudió las dificultades de lectura entre 1920 y 1940.|V"
    ],
    q: [
      "¿Qué lección deja la historia de la «lesión cerebral mínima»?|La conducta no permite deducir una lesión|Toda inquietud indica un daño oculto|Las lesiones pequeñas nunca influyen|Se supuso un daño que nadie había visto a partir de la forma de comportarse.",
      "¿Quién describió cómo se organizan a lo largo del desarrollo las unidades funcionales del cerebro?|Luria|Orton|Itard|Aleksandr Luria, colaborador de Vygotski.",
      "Un informe actual dice: «Es inquieto, luego tiene una lesión pequeña». ¿Qué idea antigua repite?|La lesión cerebral mínima|El principio de Kennard|El origen social del pensamiento|Es el razonamiento de Strauss y Lehtinen.",
      "Kennard y Hebb discrepaban sobre…|El efecto de una lesión temprana|El origen social del pensamiento|La causa de la dislexia|Ella vio mejor recuperación motora y él, peor desarrollo intelectual."
    ],
    inc: [
      "Sobre los orígenes de la disciplina|Hebb propuso que la lesión temprana siempre se compensa|Artigas-Pallarés y Narbona impulsaron la neuropediatría en España|Las baterías de Reitan y Luria se adaptaron a niños|La idea de mejor recuperación temprana se asocia a Kennard, no a Hebb."
    ],
    seq: [
      "De más antiguo a más reciente|Itard y Víctor de Aveyron>Little y la rigidez infantil>Pringle Morgan y la lectura>Hebb y la lesión frontal temprana"
    ],
    cls: [
      "¿Quién lo dijo?|Kennard: mejor recuperación tras lesión temprana; estudios motores con monos|Hebb: la lesión frontal temprana puede ser peor; efecto sobre la inteligencia"
    ] },
  { t: "No nacer con módulos: pensar en desarrollo",
    tip: "En un cerebro que se forma, las demás piezas crecen alrededor de la que va mal. Por eso falla el supuesto de normalidad residual. El neuroconstructivismo ve los módulos como resultado del desarrollo, y propone mirar trayectorias en lugar de una sola foto.",
    v: [
      "Normalidad residual=Suponer que todo lo no afectado funciona como en cualquiera",
      "Neuroconstructivismo=El propio desarrollo es la clave de los trastornos del desarrollo",
      "Perspectiva de maduración=La región madura y entonces aparece la función",
      "Especialización interactiva=Las regiones se afinan compitiendo y cooperando",
      "Aprendizaje de habilidades=El cambio se parece al de un adulto que se vuelve experto",
      "Multifinalidad=Una misma causa lleva a resultados distintos",
      "Equifinalidad=Causas distintas llegan al mismo resultado",
      "Trayectoria=Qué hacía antes, qué hace ahora y a qué ritmo cambia"
    ],
    g: [
      "El supuesto de normalidad residual fue criticado por Thomas y ___.|Karmiloff-Smith|Johnson|Cornish",
      "Para el neuroconstructivismo, los módulos son en buena parte un ___ del desarrollo.|resultado|requisito|obstáculo",
      "Las tres perspectivas sobre la maduración las ordenó Mark ___.|Johnson|Thomas|Korkman",
      "Dos prematuros de 27 semanas con vidas escolares muy distintas ilustran la ___.|multifinalidad|equifinalidad|normalidad residual",
      "En el síndrome X frágil, los problemas tempranos de ___ cambian lo que el niño llega a aprender.|atención|audición|equilibrio"
    ],
    tf: [
      "Las redes de un niño suelen ser más extensas y se van concentrando.|V",
      "Las tres perspectivas de Johnson se excluyen entre sí.|F|No se excluyen, aunque la especialización interactiva ha ganado peso.",
      "La lógica de las lesiones adultas se puede aplicar sin cambios a un trastorno del desarrollo.|F|En un cerebro en formación, el resto de funciones crece alrededor de la que va mal.",
      "Una diferencia pequeña y general al inicio puede acabar en una dificultad grande y concreta.|V"
    ],
    q: [
      "Tres niños «no atienden»: uno duerme poco, otro oye mal y otro tiene ausencias. Es un ejemplo de…|Equifinalidad|Multifinalidad|Especialización interactiva|Causas distintas llegan al mismo resultado visible.",
      "Un investigador mide solo el cálculo de niños de 10 años con X frágil. ¿Qué se pierde?|Cómo empezó la dificultad|El resultado final del proceso|La puntuación en cálculo|A los 10 años ve el final de la historia, no el recorrido.",
      "«¿Cómo cambia el reparto del trabajo entre regiones?» es la pregunta de…|La especialización interactiva|La perspectiva de maduración|El aprendizaje de habilidades|La maduración pregunta qué región ha madurado ya.",
      "Suponer que, si falla el lenguaje, todo lo demás es como en cualquier niño es asumir…|Normalidad residual|Neuroconstructivismo|Equifinalidad|Thomas y Karmiloff-Smith (2002) criticaron ese supuesto en el desarrollo."
    ],
    inc: [
      "Sobre el neuroconstructivismo|Parte de módulos innatos ya especializados|Da valor a las trayectorias|Se asocia a Karmiloff-Smith|Considera que la especialización es en buena parte resultado de crecer y aprender."
    ],
    seq: [],
    cls: [
      "Una causa o un resultado|Multifinalidad: misma prematuridad y vidas distintas; una causa con varios resultados|Equifinalidad: sueño, sordera o TDAH detrás de no atender; varias causas con un resultado"
    ] },
  { t: "Dónde trabaja y con qué límites",
    tip: "Se trabaja en equipo y con la familia. En España la neuropsicología clínica no es una especialidad sanitaria propia. La Ley Orgánica 8/2021 obliga a comunicar los indicios de violencia sobre un menor, con especial exigencia a sanitarios y docentes, sin esperar a tener pruebas.",
    v: [
      "Interés superior del menor=Va por delante de la comodidad de adultos e instituciones",
      "Asentimiento=Explicarle al niño lo que se hará y preguntarle",
      "Consentimiento por representación=Lo firma quien representa legalmente al niño",
      "Ley 41/2002=Regula la autonomía del paciente y el consentimiento sanitario",
      "Ley Orgánica 8/2021=Protege a la infancia frente a la violencia",
      "PIR=Vía de acceso a la psicología clínica",
      "Acreditación en neuropsicología=Del Consejo General de la Psicología, no habilita por sí sola",
      "Las cinco preguntas=Recorrido que se repite cada vez que el niño cambia de etapa"
    ],
    g: [
      "En lo sanitario, como regla general, nadie consiente en nombre de una persona de más de ___ años.|16|12|14",
      "Comunicar indicios de violencia es un deber de ___.|toda persona|los jueces|los psiquiatras",
      "La primera de las cinco preguntas es: ¿qué se ___ a su edad?|espera|pierde|trata",
      "Quien representa al menor firma, pero al niño se le pide su ___.|asentimiento|informe|custodia",
      "Un informe infantil se escribe pensando que un día lo leerá ___.|el propio niño|otro perito|el juez"
    ],
    tf: [
      "En España, la neuropsicología clínica es una especialidad sanitaria con título propio.|F|Se ejerce sobre todo desde la psicología clínica y la general sanitaria.",
      "El deber de comunicar la violencia es especialmente exigible a sanitarios y docentes.|V",
      "Antes de comunicar un posible maltrato hay que reunir pruebas concluyentes.|F|Bastan los indicios: no hace falta estar seguro ni investigar por cuenta propia.",
      "La regla de los 16 años de la Ley 41/2002 tiene excepciones, como las actuaciones de grave riesgo.|V"
    ],
    q: [
      "Una psicóloga observa en un niño marcas y un relato que no encajan. ¿Qué hace?|Lo comunica de inmediato|Espera a la próxima cita|Investiga por su cuenta|La Ley Orgánica 8/2021 obliga a comunicar los indicios sin demora.",
      "¿Qué error reduce el alcance de la disciplina?|Limitarla a pasar un WISC|Contar con la familia como parte del equipo|Trabajar con la escuela|Un test de inteligencia responde a algunas preguntas, no a todas.",
      "Un profesional busca «el área dañada» en un niño con dislexia. ¿Qué confunde?|Desarrollo distinto y lesión|Retraso lector y regresión|Un síntoma con una infección|La mayoría de los trastornos del neurodesarrollo no se explica por una lesión localizada.",
      "La última de las cinco preguntas del libro se refiere a…|Lo que necesita en casa y en la escuela|El momento en que ocurrió|La causa que lo explica|Con esa pregunta se sabe si la evaluación ha servido."
    ],
    inc: [
      "Sobre el trabajo con menores|La acreditación en neuropsicología habilita por sí sola para ejercer|La familia forma parte del equipo|El informe acompaña al niño durante años|La acreditación no habilita por sí sola: hace falta la titulación sanitaria."
    ],
    seq: [
      "Las cinco preguntas ante un caso|¿Qué se espera a su edad?>¿Qué no llega, qué se perdió y qué está bien?>¿Cuándo ocurrió?>¿Qué lo explica?>¿Qué necesita en casa y en la escuela?"
    ],
    cls: [] }
] },
{ n: 2, t: "Cómo se construye un cerebro", cap: 1, pir: "alta", mods: [
  { t: "Antes de nacer",
    tip: "El desarrollo prenatal sigue una secuencia de procesos que se solapan: neurulación, prosencefalización, proliferación, migración, organización y mielinización. El momento manda: un mismo agente deja huellas distintas según la semana. La corteza se construye de dentro afuera.",
    v: [
      "Neurulación=La lámina de células se pliega y forma el tubo neural",
      "Prosencefalización=El extremo delantero se divide en dos hemisferios",
      "Proliferación=Fase en la que se multiplican las células",
      "Migración=Las neuronas viajan hasta su sitio",
      "Glía radial=Sus fibras guían a las neuronas que viajan hacia la corteza",
      "Lisencefalia=Cerebro con pocos pliegues porque las neuronas no llegaron bien",
      "Holoprosencefalia=Fallo en la división del cerebro en dos hemisferios",
      "Leucodistrofia=Alteración de la mielina de los axones"
    ],
    g: [
      "La espina bífida se debe a un fallo de la ___.|neurulación|migración|mielinización",
      "El tubo neural se cierra hacia la ___ semana.|cuarta|duodécima|vigésima",
      "La microcefalia se relaciona con un fallo de la ___.|proliferación|neurulación|mielinización",
      "Tomar ácido ___ antes del embarazo reduce los defectos del tubo neural.|fólico|ascórbico|láctico",
      "Las neuronas que llegan más tarde a la corteza se colocan más ___.|arriba|abajo|atrás"
    ],
    tf: [
      "La corteza se forma de fuera adentro.|F|Se forma de dentro afuera: las neuronas tardías atraviesan las capas ya ocupadas.",
      "Las fases del desarrollo cerebral se solapan.|V",
      "La anencefalia se relaciona con un fallo de la migración.|F|Es un defecto del tubo neural, es decir, de la neurulación.",
      "Un mismo virus puede dejar huellas distintas según la semana en que actúe.|V"
    ],
    q: [
      "Una resonancia muestra corteza gruesa, pocos pliegues y ventrículos grandes. ¿Qué proceso falló?|La migración|La neurulación|La mielinización|Es la imagen típica de una lisencefalia.",
      "¿Por qué conviene tomar ácido fólico antes de quedarse embarazada?|El tubo neural se cierra pronto|La mielina se forma antes que nada|La poda empieza en el parto|Se cierra hacia la cuarta semana, cuando muchas aún no saben que están embarazadas.",
      "Las heterotopias, neuronas fuera de su sitio, corresponden a un fallo de…|La migración|La proliferación|La organización|Las neuronas no llegaron al lugar previsto.",
      "En la fase de organización…|Crecen dendritas y se forman sinapsis|Se cierra el tubo neural|Se separan los hemisferios|Si se altera, aumenta el riesgo de discapacidad intelectual o epilepsia."
    ],
    inc: [
      "Sobre la prevención con ácido fólico|Es igual de útil si se empieza en el tercer trimestre|Reduce los defectos del tubo neural|Se toma antes del embarazo y al principio|El tubo se cierra hacia la cuarta semana: después ya no puede evitar ese defecto."
    ],
    seq: [
      "Procesos del desarrollo cerebral|Neurulación>Prosencefalización>Proliferación>Migración>Organización>Mielinización"
    ],
    cls: [
      "Proceso alterado|Neurulación: espina bífida; anencefalia|Migración: lisencefalia; heterotopias|Proliferación: microcefalia; megalencefalia"
    ] },
  { t: "Sinapsis: crecer y podar",
    tip: "En los primeros años se forman más sinapsis de las que quedarán. Después se podan con calendarios distintos: la corteza auditiva termina hacia los 12 años y la prefrontal, mucho más tarde. Podar no es empeorar, y no es lo mismo que la apoptosis, en la que muere la célula.",
    v: [
      "Poda sináptica=Eliminación de conexiones mientras la neurona permanece",
      "Apoptosis=Muerte celular programada",
      "Heterocronía=Cada región madura con su propio calendario",
      "Espina dendrítica=Pequeño saliente donde se asientan muchas sinapsis",
      "Huttenlocher y Dabholkar=Contaron sinapsis en tejido humano de distintas edades",
      "Petanjek=Halló eliminación de espinas prefrontales en la tercera década",
      "Método de Golgi=Tinción que marca solo algunas células y las muestra enteras",
      "Papel de la experiencia=Decide en parte qué circuitos se estabilizan"
    ],
    g: [
      "La corteza ___ termina su poda hacia los 12 años.|auditiva|prefrontal|parietal",
      "En la circunvolución frontal media, el máximo de sinapsis llega después de los ___ meses.|15|3|60",
      "La apoptosis ocurre sobre todo ___ de nacer.|antes|años después|una década después",
      "Petanjek y su equipo alargaron la eliminación de espinas prefrontales hasta la ___ década.|tercera|quinta|primera",
      "En la poda desaparecen ___, no neuronas.|conexiones|hemisferios|axones enteros"
    ],
    tf: [
      "Un cerebro con más sinapsis es más inteligente.|F|Es más joven. Podar no es empeorar: se conservan las conexiones que se usan.",
      "La corteza auditiva alcanza el máximo de sinapsis antes que la prefrontal.|V",
      "En la poda sináptica muere la neurona completa.|F|Eso ocurre en la apoptosis. En la poda la neurona sigue y pierde conexiones.",
      "Oír una lengua ayuda a estabilizar unos circuitos y no otros.|V"
    ],
    q: [
      "¿Qué encontraron Huttenlocher y Dabholkar (1997)?|Un calendario para cada región|Un único calendario para la corteza|Ninguna poda después de nacer|La auditiva alcanza el máximo y termina la poda antes que la prefrontal.",
      "Un anuncio promete «más sinapsis, más inteligencia». ¿Qué objeción es correcta?|Podar forma parte de madurar|Las sinapsis dejan de formarse al nacer|La inteligencia depende de la apoptosis|El desarrollo incluye retirar conexiones que no se usan.",
      "¿Qué distingue a la poda de la apoptosis?|Lo que se elimina|El hemisferio en que ocurre|Que una es una enfermedad|La poda elimina conexiones y la apoptosis, células.",
      "La eliminación de sinapsis prefrontales, según el trabajo de 1997, termina hacia…|La adolescencia media|El tercer año de vida|El final del embarazo|Petanjek et al. (2011) la alargaron después hasta la tercera década."
    ],
    inc: [
      "Sobre la poda sináptica|Es un signo de deterioro precoz|Depende en parte de la experiencia|Sigue ritmos distintos por región|Es un proceso normal de maduración."
    ],
    seq: [],
    cls: [
      "Poda o apoptosis|Poda: elimina conexiones; la neurona sigue|Apoptosis: muere la célula; ocurre sobre todo antes de nacer"
    ] },
  { t: "Mielina y conexiones",
    tip: "La mielina acelera la transmisión y avanza, en general, de lo sensorial y motor a lo asociativo. La sustancia blanca cambia muy deprisa en los tres primeros años. Las curvas cerebrales de 2022 son una herramienta de investigación: un percentil bajo no es un diagnóstico.",
    v: [
      "Mielina=Envoltura de los axones que acelera la transmisión",
      "Orden de la mielinización=De lo sensorial y motor a lo asociativo",
      "Lebel y Deoni=Revisaron los cambios de la sustancia blanca en la infancia",
      "Nitin Gogtay=Siguió con resonancia a 13 niños durante ocho a diez años",
      "Bethlehem=Curvas cerebrales con más de cien mil personas",
      "Zonas de asociación superiores=Maduran después de las regiones cuyas funciones integran",
      "Percentil cerebral bajo=Dato de comparación que no equivale a un diagnóstico",
      "Sustancia blanca=Tejido formado sobre todo por axones recubiertos"
    ],
    g: [
      "La sustancia blanca cambia más deprisa en los ___ primeros años.|tres|diez|quince",
      "Las curvas de Bethlehem se publicaron en ___.|2022|2004|1997",
      "La mielinización avanza, en general, de atrás ___.|adelante|arriba|afuera",
      "El estudio de Gogtay siguió a ___ niños.|13|1.300|130",
      "La mayoría de los datos de las curvas cerebrales procede de países ___.|ricos|pobres|nórdicos"
    ],
    tf: [
      "Las curvas cerebrales sirven hoy para diagnosticar retrasos en consulta.|F|Son una herramienta de investigación, no una prueba clínica.",
      "Las regiones sensoriales y motoras maduran antes que las de asociación.|V",
      "Está bien establecida la relación entre cada cambio de la sustancia blanca y la conducta.|F|Lebel y Deoni (2018) advierten que esa relación aún no está clara.",
      "El estudio de Gogtay tenía pocos niños, pero los siguió durante años.|V"
    ],
    q: [
      "Unos padres preguntan si a su hijo «le falta mielina». ¿Qué respuesta es más útil?|Hablar de qué hace y qué le ayuda|Pedir una resonancia de control cada año|Calcular su percentil cerebral en consulta|Casi nunca hay una respuesta útil sobre la mielina de un niño concreto.",
      "Las curvas de Bethlehem et al. (2022) permiten…|Comparar un cerebro con otros|Predecir las notas de un alumno|Confirmar un trastorno del neurodesarrollo|Son una referencia de investigación por edades.",
      "¿Qué patrón mostró Gogtay et al. (2004)?|La asociación madura más tarde|Toda la corteza madura a la vez|La corteza visual madura la última|Las regiones básicas van antes que las que integran sus funciones.",
      "Además de acelerar la señal, la mielina permite…|Que señales lejanas lleguen a tiempo|Que las neuronas migren a la corteza|Que se cierre el tubo neural|La sincronía entre regiones distantes depende en parte de ella."
    ],
    inc: [
      "Sobre las curvas de crecimiento cerebral|Un percentil bajo indica un trastorno|Van desde antes de nacer hasta los 100 años|Tienen poca representación de países pobres|Igual que ser bajito, un percentil bajo no es un diagnóstico."
    ],
    seq: [],
    cls: [] },
  { t: "El cerebro adolescente",
    tip: "La conducta ejecutiva cambia deprisa entre los 10 y los 15 años y alcanza el nivel adulto hacia los 18–20. La eliminación de espinas prefrontales sigue en la tercera década. «El cerebro termina a los 25» es un número redondo, no un interruptor.",
    v: [
      "Modelo del desajuste=La recompensa maduraría antes que el control prefrontal",
      "Tervo-Clemmens=Analizó 23 medidas ejecutivas en más de 10.000 personas",
      "Período de cambio rápido=Entre los 10 y los 15 años en funciones ejecutivas",
      "Nivel ejecutivo adulto=Se alcanza hacia los 18–20 años",
      "Los famosos 25 años=Cifra redonda que no corresponde a ningún interruptor",
      "Casey=Propuso una explicación influyente del riesgo adolescente",
      "Dato de grupo=No dice qué puede decidir una persona concreta",
      "Adolescencia=Etapa de aprendizaje rápido y de construcción de la identidad"
    ],
    g: [
      "El avance ejecutivo más rápido ocurre entre los 10 y los ___ años.|15|12|25",
      "Según el modelo del desajuste, los sistemas de ___ maduran antes que el control prefrontal.|recompensa|lenguaje|equilibrio",
      "Tervo-Clemmens y su equipo estudiaron a personas de 8 a ___ años.|35|18|80",
      "El debate sobre cuándo termina de madurar el cerebro depende de qué se ___.|mida|cure|pode",
      "Presentar la adolescencia como una avería es ___.|poco útil|un consenso|una ley"
    ],
    tf: [
      "Todo adolescente busca riesgos porque su corteza prefrontal no ha madurado.|F|Es una tendencia de grupo. Pesan también amigos, normas y oportunidades.",
      "La conducta ejecutiva alcanza el nivel adulto hacia los 18–20 años.|V",
      "A los 25 años el cerebro deja de cambiar.|F|No hay un cumpleaños en el que termine: depende de qué se mida.",
      "Las trayectorias ejecutivas se parecían en las cuatro muestras de Tervo-Clemmens.|V"
    ],
    q: [
      "Un juez pregunta si una chica de 16 años puede decidir, «porque su cerebro no está maduro». ¿Qué es correcto?|Los datos de grupo no resuelven un caso|La neurociencia prueba que no puede|A los 16 el cerebro ya es adulto|Usar la maduración para negarle toda voz va más allá de la ciencia.",
      "¿Qué estudio apoya que hay cambios prefrontales en la tercera década?|Petanjek et al. (2011)|Tervo-Clemmens et al. (2023)|Casey et al. (2008)|Encontró que la eliminación de espinas dendríticas continúa.",
      "«Todo se decide antes de los 3 años» es una frase…|Falsa para el cerebro en general|Cierta para las funciones ejecutivas|Cierta para la corteza prefrontal|Los primeros años importan mucho, pero no cierran el desarrollo.",
      "¿Para qué es útil el modelo del desajuste?|Para pensar en tendencias de grupo|Para predecir la conducta de un joven|Para fijar la mayoría de edad|No todos los adolescentes se arriesgan."
    ],
    inc: [
      "Sobre la maduración adolescente|Existe un acuerdo en fijarla a los 25 años|La medida elegida cambia la respuesta|Es una etapa de aprendizaje rápido|Los 25 son una cifra repetida, no un hallazgo."
    ],
    seq: [],
    cls: [] }
] },
{ n: 3, t: "Plasticidad y períodos sensibles", cap: 1, pir: "alta", mods: [
  { t: "Un cerebro que cambia con lo que vive",
    tip: "La plasticidad es la capacidad de cambiar con la experiencia, el aprendizaje o una lesión, y dura toda la vida. Greenough distinguió la expectante y la dependiente de experiencia. Tiene costes: epilepsia, dolor persistente y amontonamiento. Decir «es muy plástico» no es un pronóstico.",
    v: [
      "Plasticidad=Capacidad del cerebro para cambiar con experiencia o lesión",
      "Expectante de experiencia=Aguarda estímulos que casi todo bebé recibe",
      "Dependiente de experiencia=Cambia con lo que vive cada persona",
      "William Greenough=Distinguió dos tipos de plasticidad",
      "Amontonamiento=Una función ocupa el espacio de otra al reorganizarse",
      "Potenciación a largo plazo=Refuerzo duradero de una sinapsis",
      "Dolor persistente=Coste de la plasticidad: el sistema aprende a doler",
      "Actividad que aprovecha la plasticidad=Con sentido, repetida y un poco por encima de lo dominado"
    ],
    g: [
      "Aprender a tocar el piano es un ejemplo de plasticidad ___ de experiencia.|dependiente|expectante|independiente",
      "La luz y las voces son estímulos propios de la plasticidad ___ de experiencia.|expectante|dependiente|carente",
      "En el amontonamiento, el lenguaje puede quitar espacio a funciones ___.|visoespaciales|auditivas|olfativas",
      "La plasticidad cerebral dura ___.|toda la vida|hasta los 3 años|hasta la pubertad",
      "Las redes que se reorganizan mal pueden volverse demasiado ___.|excitables|lentas|pequeñas"
    ],
    tf: [
      "La plasticidad es exclusiva de la infancia.|F|Existe toda la vida, aunque en la infancia es mayor y está más ligada al calendario.",
      "La plasticidad puede tener consecuencias negativas.|V",
      "Leer es un ejemplo de plasticidad expectante de experiencia.|F|Es dependiente: requiere una experiencia particular, no un estímulo que todo bebé recibe.",
      "Tras una lesión, zonas del otro hemisferio pueden asumir parte del trabajo.|V"
    ],
    q: [
      "Tras una lesión izquierda muy temprana, una niña habla bien, pero le cuesta copiar dibujos. Es compatible con…|Amontonamiento|Poda sináptica|Apoptosis tardía|El lenguaje pasó a la derecha y ocupa espacio de lo visoespacial.",
      "Un médico dice: «Es pequeño, su cerebro es muy plástico, irá bien». ¿Qué falla?|La plasticidad no es un pronóstico|La plasticidad no existe tras una lesión|La plasticidad solo aparece en adultos|Anuncia cambio, no que el cambio vaya a ser bueno.",
      "¿Por qué una catarata sin tratar deja huella en la visión?|Faltó un estímulo esperado|Se destruyen las neuronas de la retina|La lengua ocupa la corteza visual|Es el ejemplo de la plasticidad expectante de experiencia.",
      "Una empresa vende un aparato que «activa la plasticidad». Lo más correcto es que…|Se aprovecha con práctica y experiencia|Funciona solo antes de los 3 años|Sirve si se usa mientras duerme|No hay pastilla ni aparato que haga que lo demás venga solo."
    ],
    inc: [
      "Sobre los costes de la plasticidad|El amontonamiento mejora todas las funciones|La epilepsia puede ser uno de ellos|El dolor persistente puede ser uno de ellos|En el amontonamiento una función se salva y otra lo paga."
    ],
    seq: [],
    cls: [
      "Tipo de plasticidad|Expectante: luz; voces; contacto|Dependiente: leer; tocar el piano; hablar euskera"
    ] },
  { t: "Ventanas que se abren y se cierran",
    tip: "En un período crítico la ventana se cierra casi por completo; en uno sensible, poco a poco. En humanos y para casi todo conviene decir «sensible». Hubel y Wiesel mostraron en gatitos que unos días sin visión de un ojo bastan. De ahí que la catarata congénita y la ambliopía se traten pronto.",
    v: [
      "Período crítico=Ventana que se cierra casi por completo",
      "Período sensible=Etapa favorable que se cierra poco a poco",
      "Hubel y Wiesel=Cerraron un ojo a gatitos de distintas edades",
      "Takao Hensch=Describió qué abre y cierra las ventanas del desarrollo",
      "Circuitos inhibidores=Ponen en marcha el período crítico",
      "Patricia Kuhl=Comparó cómo distinguen /r/ y /l/ bebés de dos países",
      "Ambliopía=El «ojo vago», que se trata pronto",
      "Hartshorne=Situó hacia los 17,4 años el descenso en gramática"
    ],
    g: [
      "En los gatitos, bastaban tres o cuatro ___ de cierre para cambiar la corteza visual.|días|meses|años",
      "La sensibilidad máxima en los gatitos se daba entre la cuarta y la quinta ___.|semana|hora|década",
      "Entre los 6 y los 12 meses, los bebés ___ empeoraron en distinguir /r/ y /l/.|japoneses|estadounidenses|bilingües",
      "Cambios en la ___ que rodea a las neuronas ayudan a cerrar la ventana.|matriz|retina|médula",
      "Una catarata congénita se debe tratar ___.|pronto|a los 7 años|en la adolescencia"
    ],
    tf: [
      "En un gato adulto, un año de cierre de un ojo producía el mismo efecto que en un gatito.|F|En el adulto no se detectó un efecto, ni con más de un año.",
      "Para casi todas las funciones humanas es más correcto hablar de período sensible.|V",
      "Reabrir un período crítico es ya un tratamiento habitual.|F|Es objeto de investigación, no un tratamiento disponible.",
      "Que un bebé deje de distinguir sonidos de otra lengua refleja que se especializa en la suya.|V"
    ],
    q: [
      "A un bebé de dos meses le detectan una catarata congénita. ¿Qué es lo adecuado?|Tratarla pronto|Esperar a que hable|Esperar a la escuela|La falta de visión temprana puede dejar una huella duradera.",
      "«Aproveche la ventana antes de que se cierre», dice un curso para bebés. ¿Qué responder?|Bastan experiencias corrientes|Hay que empezar antes del año|Solo funciona con dos lenguas|Que le hablen, le respondan, le dejen moverse y dormir.",
      "El estudio de Hartshorne et al. (2018) sobre otra lengua…|Situó el descenso hacia los 17 años|Fijó el límite en los 3 años de edad|Demostró que un adulto no puede aprenderla|El cálculo se ha discutido, pero nadie llega demasiado tarde.",
      "Kuhl et al. (2006) hallaron que, entre los 6 y los 12 meses, los bebés estadounidenses…|Mejoraron con el contraste inglés|Empeoraron con el contraste inglés|No cambiaron con el contraste|Los japoneses, en cambio, empeoraron."
    ],
    inc: [
      "Sobre los períodos sensibles|Después de ellos ya no se puede aprender|Su cierre es gradual|Dependen de algo más que la edad|Después cuesta más, pero se puede: eso los distingue de los críticos."
    ],
    seq: [],
    cls: [
      "¿Crítico o sensible?|Crítico: se cierra casi del todo; ojo tapado en los gatitos|Sensible: se cierra poco a poco; aprender otra lengua"
    ] },
  { t: "Privación y recuperación",
    tip: "Los estudios con niños criados en instituciones rumanas muestran que salir pronto importa. Con menos de 6 meses se parecían a los controles. Con más, lo cognitivo remitió en la juventud, pero persistieron rasgos de autismo, desinhibición e inatención, y aumentaron los problemas emocionales.",
    v: [
      "Proyecto de Bucarest=Comparó acogida familiar e institución con asignación al azar",
      "Charles Nelson=Dirigió el ensayo sobre acogida en Rumanía",
      "Edmund Sonuga-Barke=Siguió hasta la juventud a adoptados en el Reino Unido",
      "Seis meses=Umbral de institución a partir del cual había más dificultades",
      "Dificultad cognitiva=Remitió al llegar a la vida adulta",
      "Desinhibición social=Persistió en el grupo con más privación",
      "Problemas emocionales=Aumentaron al hacerse adultos",
      "Volumen cerebral total=Menor en parte del grupo con más privación"
    ],
    g: [
      "En el proyecto de Bucarest rindieron mejor quienes salieron de la institución más ___.|pequeños|mayores|tarde",
      "Con menos de ___ meses de institución, los adoptados se parecían a los controles.|6|24|36",
      "Wade et al. (2019) siguieron viendo diferencias en memoria y funciones ___.|ejecutivas|visuales|motoras",
      "En los adoptados rumanos, los rasgos de autismo ___.|persistieron|desaparecieron|remitieron pronto",
      "Estos estudios describen una privación ___.|extrema|leve|escolar"
    ],
    tf: [
      "Todas las dificultades de los adoptados con más privación remitieron en la juventud.|F|Remitió lo cognitivo. Persistieron autismo, desinhibición e inatención.",
      "La asignación al azar permite hablar de causa en el proyecto de Bucarest.|V",
      "Estos resultados demuestran que la guardería perjudica al cerebro.|F|Hablan de una privación extrema y no sirven para juzgar una guardería.",
      "Una parte de los niños con mucha privación salió adelante sin dificultades destacables.|V"
    ],
    q: [
      "Una niña adoptada pasó 4 meses en una institución. Según Sonuga-Barke et al. (2017), su grupo…|Se parecía a los controles|Tenía más rasgos de autismo|Tenía un volumen cerebral menor|El umbral de riesgo estaba en más de 6 meses.",
      "¿Qué trayectoria siguieron los problemas emocionales en el grupo de más de 6 meses?|Aumentaron en la vida adulta|Remitieron en la adolescencia|Fueron estables y mínimos|Una foto a los 6 años no lo habría mostrado.",
      "¿Cómo se justificó éticamente el ensayo de Bucarest?|Ningún niño quedaba peor que sin él|Los niños firmaron el consentimiento|La acogida ya era habitual allí|Apenas existía acogida familiar pública y el equipo la creó.",
      "¿Qué dificultad remitió en la juventud en el grupo con más privación?|La cognitiva|La inatención|La desinhibición social|Las otras dos persistieron."
    ],
    inc: [
      "Sobre los adoptados rumanos|El umbral de riesgo fue de dos años de institución|Las trayectorias fueron distintas según el área|El seguimiento llegó hasta la juventud|El umbral fue de 6 meses."
    ],
    seq: [],
    cls: [
      "Más de 6 meses de institución|Persistió: rasgos de autismo; inatención; desinhibición social|Remitió: dificultad cognitiva|Aumentó: problemas emocionales"
    ] },
  { t: "Lesión temprana: ¿ventaja o desventaja?",
    tip: "Ni Kennard ni Hebb valen como ley. En Anderson et al. (2009), las lesiones antes de los 2 años dejaron los déficits cognitivos más globales. El resultado depende de gravedad, tipo de lesión, edad, epilepsia, familia e intervención. En el ictus infantil, los estudios discrepan.",
    v: [
      "Principio de Kennard=Idea de que la lesión temprana se recupera mejor",
      "Vulnerabilidad temprana=La lesión precoz afecta más porque falta la base",
      "Vicki Anderson=Comparó seis grupos según la edad de la lesión",
      "Continuo de Anderson=Plasticidad y vulnerabilidad como extremos de una misma línea",
      "Newport=Halló comprensión normal tras ictus perinatal izquierdo",
      "Sombra débil=Resto de la participación temprana del hemisferio derecho en el lenguaje",
      "Hemisferectomía=Desconectar o extirpar un hemisferio en epilepsias muy graves",
      "Factores de peor pronóstico=Lesión grande con epilepsia activa"
    ],
    g: [
      "En Anderson et al. (2009), los déficits más globales aparecieron con lesiones antes de los ___ años.|2|7|10",
      "En conducta, los lesionados entre los 7 y los 9 años iban ___ que los de 3 a 6.|peor|mejor|igual",
      "Tras un ictus perinatal izquierdo, la comprensión se apoyaba en la zona equivalente del hemisferio ___.|derecho|izquierdo|cerebeloso",
      "Los dos estudios de ictus infantil discrepan sobre la franja de 1 a ___ años.|6|12|18",
      "En Puka et al. (2021), el ___ de los niños operados hablaba como correspondía a su edad.|26 %|80 %|5 %"
    ],
    tf: [
      "El principio de Kennard es hoy una ley general de la recuperación.|F|Depende de gravedad, edad, tipo de lesión, familia e intervención.",
      "Cada función puede tener su propio momento vulnerable.|V",
      "Tras un ictus perinatal izquierdo, los jóvenes estudiados no tenían ninguna dificultad.|F|Comprendían bien las frases, pero otras capacidades no lingüísticas estaban afectadas.",
      "Los dos estudios sobre ictus coinciden en que edad y resultado no forman una línea recta.|V"
    ],
    q: [
      "Una familia pregunta si su hijo de 3 años se recuperará mejor de un ictus por ser pequeño. ¿Qué es honesto decir?|Que los estudios no coinciden|Que se recuperará del todo|Que irá peor que un adulto|Dos trabajos pequeños llegan a conclusiones opuestas en esa franja.",
      "¿Qué proponen Anderson et al. (2011) sobre plasticidad y vulnerabilidad?|Verlas como un continuo|Abandonar la idea de plasticidad|Volver al principio de Kennard|El resultado depende de varios factores a la vez.",
      "¿Cuál de estos factores inclina hacia un mejor pronóstico?|Lesión pequeña|Epilepsia activa|Intervención tardía|Los otros dos empujan hacia la vulnerabilidad.",
      "Los resultados de Puka et al. (2021) tras cirugía de un hemisferio se resumen como…|Ni milagro ni condena|Recuperación completa|Pérdida total del lenguaje|El 43 % tenía una cognición media o levemente afectada."
    ],
    inc: [
      "Sobre la lesión temprana|Hebb defendió que siempre se recupera mejor|La epilepsia activa empeora el pronóstico|La familia influye en el resultado|Hebb señaló la vulnerabilidad: una lesión frontal precoz podía ser peor."
    ],
    seq: [],
    cls: [
      "¿Hacia dónde inclina la balanza?|Vulnerabilidad: lesión difusa; crisis activas; pocos apoyos|Plasticidad: lesión localizada; sin crisis; intervención precoz"
    ] }
] },
{ n: 4, t: "Cómo crecen las funciones", cap: 1, pir: "alta", mods: [
  { t: "Movimiento y percepción",
    tip: "Los hitos son rangos, no fechas. Andar a los 9 meses o a los 17 cabe en lo esperable, pero no andar a los 18 pide valoración. También se consulta si no une dos palabras a los 24 meses, si prefiere claramente una mano antes del año o si pierde algo que hacía.",
    v: [
      "Hito=Logro del desarrollo que aparece dentro de un rango de edad",
      "Reflejo primitivo=Respuesta automática del recién nacido que luego desaparece",
      "Reflejo de Moro=Una de las respuestas automáticas del recién nacido",
      "Sonrisa social=Aparece hacia los 2–3 meses",
      "Unir dos palabras=Se espera hacia los 24 meses",
      "Alarma a los 18 meses=No andar todavía: hay que pedir una valoración",
      "Preferencia manual temprana=Antes del año puede indicar debilidad del otro lado",
      "Estudio motor de la OMS=Observó a 816 niños sanos de cinco países"
    ],
    g: [
      "Alrededor del ___ de los niños del estudio de la OMS nunca gateó a cuatro patas.|4 %|25 %|50 %",
      "No sonreír a los demás a los ___ meses es motivo de consulta.|3|1|12",
      "No balbucear a los ___ meses es una señal para consultar.|12|4|6",
      "Los reflejos primitivos desaparecen cuando la ___ toma el control.|corteza|médula|retina",
      "Hacia los ___ años se le entiende fuera de casa.|3|6|8"
    ],
    tf: [
      "No gatear nunca indica un problema neurológico.|F|Algunos niños sanos no gatean: ocurrió en torno al 4 % en el estudio de la OMS.",
      "Que un reflejo primitivo dure demasiado es un dato para el neuropediatra.|V",
      "Una preferencia clara por la mano derecha a los 7 meses es signo de precocidad.|F|Tan pronto puede indicar debilidad del otro lado.",
      "Perder una habilidad adquirida es motivo de consulta a cualquier edad.|V"
    ],
    q: [
      "Un bebé de 8 meses coge todo con la derecha y mantiene cerrada la izquierda. Lo adecuado es…|Pedir una valoración neurológica|Anotar que será diestro|Revisarlo al empezar la escuela|Puede ser la primera señal de una hemiparesia.",
      "Una niña de 16 meses aún no anda, pero se pone de pie y se desplaza agarrada. Lo más razonable es…|Vigilar sin alarmar|Diagnosticar un retraso motor|Pedir una resonancia urgente|El rango llega a unos 17–18 meses, y a los 18 sin andar se valora.",
      "¿Qué hito social corresponde a los 9–12 meses?|Señalar para compartir|Entender una falsa creencia|Contar lo que ha pasado|Los otros dos se esperan hacia los 4–5 años.",
      "¿Para qué sirven los hitos?|Para saber cuándo mirar más|Para poner nota al desarrollo|Para predecir la inteligencia|No se aprueban ni se suspenden."
    ],
    inc: [
      "Sobre las señales de alarma|No andar a los 12 meses exige una valoración urgente|No andar a los 18 meses pide valoración|No unir dos palabras a los 24 meses se consulta|A los 12 meses muchos niños sanos todavía no andan."
    ],
    seq: [
      "Hitos del lenguaje|Gorjeos>Balbuceo>Primeras palabras>Une dos palabras>Cuenta lo que ha pasado"
    ],
    cls: [] },
  { t: "Atención y funciones ejecutivas",
    tip: "La atención reúne tres redes: alerta, orientación y control ejecutivo. Miyake encontró inhibición, actualización y cambio en universitarios. En los niños pequeños aparecen mezcladas. Entrenar la memoria de trabajo mejora tareas parecidas, pero no la inteligencia ni las notas.",
    v: [
      "Red de alerta=Activa desde los primeros meses",
      "Red de orientación=Mejora mucho durante el primer año",
      "Control ejecutivo=Despega en la etapa preescolar y crece durante años",
      "Inhibición=Frenar una respuesta o una distracción",
      "Actualización=Renovar lo que se mantiene en la memoria de trabajo",
      "Funciones calientes=Actúan cuando hay emoción o recompensa",
      "Transferencia lejana=Mejora en capacidades distintas de la entrenada",
      "Moffitt=Relacionó el autocontrol infantil con la vida a los 32 años"
    ],
    g: [
      "El modelo de Miyake se obtuvo con ___.|estudiantes universitarios|niños preescolares|personas mayores",
      "Diamond propone un núcleo de inhibición, memoria de trabajo y ___.|flexibilidad|lenguaje|velocidad",
      "Las redes de alerta, orientación y control son de Posner y ___.|Rothbart|Miyake|Diamond",
      "El efecto lejano de entrenar la memoria de trabajo, con buenos controles, es ___.|casi nulo|mediano|grande",
      "Esperar el turno cuando hay un premio exige funciones ejecutivas ___.|calientes|frías|implícitas"
    ],
    tf: [
      "Aguantar sin comerse el caramelo a los 4 años predice con fuerza el éxito posterior.|F|La relación se reduce mucho al tener en cuenta la familia y la capacidad temprana.",
      "Casi ninguna prueba mide una sola función ejecutiva.|V",
      "Las clases de música suben la inteligencia, según los estudios más rigurosos.|F|Con buen diseño el efecto global es nulo. Merecen la pena por sí mismas.",
      "Las funciones ejecutivas se van diferenciando con la edad.|V"
    ],
    q: [
      "Un colegio quiere comprar un programa de memoria de trabajo para mejorar las notas. ¿Qué se sabe?|Mejora tareas parecidas|Mejora sobre todo la inteligencia|Mejora la conducta durante años|El efecto lejano fue de 0,001 en 41 estudios (Sala y Gobet, 2020).",
      "Alba resuelve puzles difíciles, pero no puede esperar su turno en un juego. Falla sobre todo…|La función ejecutiva caliente|La función ejecutiva fría|La red de alerta|Interviene la emoción y la recompensa inmediata.",
      "¿Qué opción es la más prometedora para mejorar la autorregulación en niños con dificultades?|Enseñar estrategias|Repetir secuencias|Tocar un instrumento|Takacs y Kassai (2019) apoyan las estrategias de autorregulación.",
      "En la cohorte de Moffitt et al. (2011), el autocontrol se asoció al futuro…|De forma gradual|Solo en los extremos|Solo en las niñas|También se veía al comparar hermanos. Es una tendencia, no un destino."
    ],
    inc: [
      "Sobre las funciones ejecutivas|El modelo de Miyake se construyó con niños de 4 años|Mejoran mucho entre los 3 y los 5 años|No crecen todas a la vez|Su muestra era de estudiantes universitarios."
    ],
    seq: [],
    cls: [
      "Redes o componentes|Redes de atención: alerta; orientación; control ejecutivo|Componentes de Miyake: inhibición; actualización; cambio"
    ] },
  { t: "Memoria y lenguaje",
    tip: "La memoria implícita funciona desde el nacimiento y la explícita mejora mucho en la etapa preescolar. En la amnesia del desarrollo falla lo episódico y se conserva bastante lo semántico. Ante un hablante tardío se comprueba la audición, se observa y se revisa en pocos meses.",
    v: [
      "Memoria implícita=Hábitos y habituación, presente desde el nacimiento",
      "Memoria explícita=Permite recordar algo a propósito",
      "Amnesia infantil=Escasez de recuerdos de los primeros 3–4 años",
      "Amnesia del desarrollo=Fallo de memoria episódica por daño hipocampal temprano",
      "Vargha-Khadem=Describió a tres jóvenes con daño hipocampal temprano",
      "Hablante tardío=Niño de unos 2 años con muy pocas palabras y sin otra causa",
      "Repetir en voz baja=Estrategia de memoria habitual hacia los 7 años",
      "Rescorla=Mostró que es difícil predecir quién se pondrá al día"
    ],
    g: [
      "En la amnesia del desarrollo se conserva bastante la memoria ___.|semántica|episódica|autobiográfica",
      "Ante un niño de 2 años que casi no habla, lo primero es comprobar la ___.|audición|visión|lateralidad",
      "En el desarrollo del lenguaje, la ___ va por delante de la producción.|comprensión|escritura|articulación",
      "El efecto ejecutivo del bilingüismo en el metaanálisis de Gunnerud fue ___.|marginal|grande|negativo",
      "La estrategia de organizar por categorías llega ___ que la repetición.|más tarde|antes|a la vez"
    ],
    tf: [
      "Crecer con dos lenguas causa trastornos del lenguaje.|F|No los causa. Tampoco da una gran ventaja ejecutiva.",
      "La amnesia del desarrollo puede pasar por despiste porque el CI no la revela.|V",
      "Todos los hablantes tardíos acaban con un trastorno del lenguaje.|F|Muchos se ponen al día, aunque es difícil predecir quiénes.",
      "En la amnesia infantil influyen un hipocampo inmaduro y el escaso lenguaje.|V"
    ],
    q: [
      "Un chico lee y sabe muchos hechos, pero no recuerda qué hizo esa mañana ni se orienta en el tiempo. Hace pensar en…|Amnesia del desarrollo|Amnesia infantil|Trastorno del lenguaje|Lo episódico falla y lo semántico se conserva bastante.",
      "Un niño de 24 meses dice cinco palabras. ¿Qué plan es mejor?|Comprobar audición y revisar pronto|Esperar a que cumpla 4 años|Diagnosticar un trastorno del lenguaje|También se observa si entiende, señala y juega, y se orienta a la familia.",
      "Muchos niños que «no tienen memoria» en realidad…|No usan estrategias|Tienen el hipocampo dañado|Olvidan los hábitos|Repetir u organizar son estrategias que se pueden enseñar.",
      "Una familia bilingüe pregunta si debe dejar una de sus lenguas. Lo correcto es que…|Puede mantener las dos|Deje la que no se usa en la escuela|Espere a los 6 años|El bilingüismo no causa trastornos del lenguaje."
    ],
    inc: [
      "Sobre la memoria en la infancia|La implícita aparece hacia los 7 años|La explícita mejora en la etapa preescolar|Las estrategias llegan con la escuela|La implícita funciona desde el nacimiento."
    ],
    seq: [],
    cls: [
      "Amnesia del desarrollo|Falla: recordar lo que hizo ese día; orientarse en el tiempo|Se conserva: aprender a leer; vocabulario; conocer hechos"
    ] },
  { t: "Pensar con otros",
    tip: "La cognición social avanza de la atención conjunta a la falsa creencia, hacia los 4 años, y a la ironía, hacia los 9–11. El entorno influye, pero muchas cifras son correlaciones: ingresos y corteza, lactancia y CI, pantallas y lenguaje. Conviene explicarlas sin culpar.",
    v: [
      "Atención conjunta=Mirar juntos algo y saber que se comparte",
      "Juego simbólico=Un plátano hace de teléfono",
      "Falsa creencia=Entender que alguien puede actuar según una idea equivocada",
      "Creencia de segundo orden=«Él cree que ella cree»",
      "Comprender la ironía=Se logra hacia los 9–11 años",
      "Noble=Relacionó ingresos familiares y superficie de la corteza",
      "Horta=Asoció la lactancia a 2,62 puntos más de CI",
      "Al-Jbouri=Revisó 23 metaanálisis sobre pantallas"
    ],
    g: [
      "La falsa creencia se comprende hacia los ___ años.|4|2|9",
      "La atención conjunta aparece entre los 9 y los ___ meses.|14|24|36",
      "En Noble et al. (2015), la relación entre ingresos y corteza era más fuerte entre las familias más ___.|pobres|ricas|numerosas",
      "La relación entre pantallas y funciones ejecutivas fue ___.|casi nula|muy alta|moderada",
      "Las creencias de segundo orden aparecen hacia los ___ años.|6–7|3–4|11–12"
    ],
    tf: [
      "La revisión de 2026 halló que las pantallas destruyen las funciones ejecutivas.|F|La relación fue prácticamente nula, y pequeña con el lenguaje y el rendimiento.",
      "La ausencia de atención conjunta en el segundo año puede llevar a valorar un autismo.|V",
      "La diferencia de CI asociada a la lactancia es muy grande.|F|Son 2,62 puntos: pequeña, y no justifica culpar a nadie.",
      "La relación entre ingresos y corteza cerebral es una correlación.|V"
    ],
    q: [
      "Una madre se siente culpable por dar biberón tras leer un titular. ¿Qué es correcto decirle?|La diferencia media de CI es pequeña|La lactancia no se ha estudiado|El biberón reduce mucho el CI|Horta et al. (2015) hallaron 2,62 puntos de diferencia.",
      "Un niño de 5 años dice que Marta buscará el juguete donde ella lo dejó, aunque se lo han cambiado. Muestra…|La falsa creencia|Creencia de segundo orden|Comprensión de la ironía|Sabe que Marta actuará según una idea equivocada.",
      "Ante las pantallas, la pregunta más útil es…|A qué sustituyen|Qué área cerebral dañan|Cuánto bajan el CI|Sueño, juego y conversación son lo que puede perderse.",
      "¿Qué logro aparece antes?|La atención conjunta|El juego simbólico|La falsa creencia|Aparece entre los 9 y los 14 meses."
    ],
    inc: [
      "Sobre el entorno y el desarrollo|La pobreza se reduce a la falta de dinero|Los estudios de ingresos son correlacionales|El juego y el sueño importan|Significa también vivienda, ruido, estrés, comida y tiempo."
    ],
    seq: [
      "Pasos de la cognición social|Atención conjunta>Juego simbólico>Falsa creencia>Creencias de segundo orden>Ironía y meteduras de pata"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Neuropsicología Clínica Infantil · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Evaluar a un niño", cap: 2, pir: "alta", mods: [
  { t: "La pregunta y la historia",
    tip: "Evaluar empieza por convertir una queja en una pregunta que se pueda contestar. La historia recoge embarazo, primeros años, salud, vida diaria, escuela, familia y lo que va bien. Antes de buscar lejos se descarta lo cercano: oído, vista, sueño, ánimo, medicación o cambios de colegio.",
    v: [
      "Línea base=Evaluación previa que permite medir cambios después",
      "Batería fija=Las mismas pruebas para todos los niños",
      "Batería flexible=Conjunto de pruebas elegido según el caso",
      "Prueba de hipótesis=Cada resultado decide el siguiente paso",
      "Lo que va bien=Apartado de la historia del que salen ideas para intervenir",
      "Pruebas de papel=Cuadernos de otros cursos, dibujos antiguos o vídeos caseros",
      "Causas cercanas=Oído, vista, sueño, ánimo o medicación que pueden explicar la queja",
      "Primeros años en la historia=Cuándo se sentó, anduvo y habló, y si perdió algo"
    ],
    g: [
      "Evaluar antes de una radioterapia proporciona una ___.|línea base|batería fija|puntuación directa",
      "El primer trabajo de la evaluación es afinar la ___.|pregunta|puntuación|etiqueta",
      "La batería ___ permite comparar, pero puede resultar larga.|fija|flexible|breve",
      "El apartado de la historia que más se olvida es lo que va ___.|bien|mal|lento",
      "Ante un niño que no atiende, se descarta primero que no ___ bien.|oiga|dibuje|calcule"
    ],
    tf: [
      "La finalidad de la evaluación cambia las pruebas, el tiempo y el informe.|V",
      "«Leo, 4 años. Valorar» es ya una pregunta que se puede contestar.|F|Hay que afinarla. Por ejemplo: ¿necesita apoyos antes de primaria y cuáles?",
      "En la práctica hay que elegir una sola forma de organizar la evaluación.|F|Batería fija, flexible y prueba de hipótesis se combinan.",
      "Los cuadernos de distintos cursos aportan información a la historia.|V"
    ],
    q: [
      "Un niño de 7 años ha dejado de atender desde que toma un medicamento nuevo. ¿Qué se hace primero?|Valorar el efecto del fármaco|Pasar una batería completa|Solicitar una resonancia cerebral|Antes de buscar lejos se descartan las causas cercanas.",
      "Una niña empieza quimioterapia en dos semanas. ¿Para qué sirve evaluarla ahora?|Para poder medir cambios|Para confirmar el diagnóstico médico|Para decidir la dosis del fármaco|Es la línea base con la que se comparará después.",
      "Un evaluador decide cada prueba según lo que halló en la anterior. Trabaja con…|Prueba de hipótesis|Batería fija clásica|Cribado universal|Cada resultado orienta el paso siguiente.",
      "¿Qué dato pertenece al capítulo de embarazo y parto?|Prueba del talón|Cambios de colegio|Juego y autonomía|También las semanas, el peso, la reanimación y la audición."
    ],
    inc: [
      "Sobre la historia clínica infantil|Basta con recoger lo que falla|Conviene preguntar por las lenguas de casa|Debe incluir si perdió alguna habilidad|Lo que va bien es la base de casi todas las ideas para intervenir."
    ],
    seq: [],
    cls: [
      "Tipos de batería|Fija: iguales para todos; permite comparar|Flexible: elegida según el caso; se adapta a la pregunta"
    ] },
  { t: "Jugar, observar, escuchar",
    tip: "La relación con el niño forma parte de la evaluación. Se empieza por algo fácil, se hacen pausas y se elogia el esfuerzo. El error cuenta más que el acierto: tres niños con la misma puntuación pueden fallar por organización, motricidad o percepción. Una desconexión breve puede ser una ausencia.",
    v: [
      "Enfoque de procesos=Analizar cómo se llega al resultado, no solo la nota",
      "Escuela de Boston=Tradición ligada al estudio de los procesos, junto a Luria",
      "Crisis de ausencia=Desconexión de segundos, con mirada fija, que no se recuerda",
      "Fallo de organización=Ve las partes, pero no sabe por dónde empezar",
      "Fallo motor=Describe bien el dibujo, pero la mano no le obedece",
      "Fallo visoespacial=No se da cuenta de que las líneas están torcidas",
      "Elogio adecuado=Se dirige al esfuerzo, sin decir si ha acertado",
      "Niño agotado=Situación que da datos falsos en una evaluación"
    ],
    g: [
      "Conviene empezar la sesión por algo ___.|fácil|difícil|cronometrado",
      "Si el niño se cansa, la evaluación se puede partir en ___.|dos días|dos salas|dos informes",
      "Ante una pausa con la mirada perdida, se anota la ___ y se comunica.|hora|nota|edad",
      "Un niño copia mejor con un plan paso a paso: falla la ___.|organización|motricidad|visión",
      "Se elogia el ___, sin decir si ha acertado.|esfuerzo|resultado|tiempo"
    ],
    tf: [
      "Dos niños con la misma puntuación pueden necesitar ayudas distintas.|V",
      "Decirle si cada respuesta es correcta ayuda a que la prueba sea válida.|F|Se elogia el esfuerzo sin informar del acierto.",
      "Hablar con el niño sobre lo que le cuesta queda fuera de la evaluación.|F|Preguntar qué es lo más difícil del cole es una pregunta clínica.",
      "Observar cómo se separa de su familia al llegar aporta información.|V"
    ],
    q: [
      "Durante una tarea, un niño se queda quieto ocho segundos, parpadea y luego no lo recuerda. ¿Qué hay que sospechar?|Una crisis de ausencia|Falta de motivación por la tarea|Un truco para descansar|Se anota la hora y se comunica para que se valore.",
      "Mateo describe perfectamente un dibujo complejo, pero al copiarlo la mano no le obedece. Se piensa en…|Motricidad|Percepción visoespacial|Organización y planificación|Ve bien el modelo: el problema está en la ejecución.",
      "¿Cómo se explica la evaluación a un niño antes de venir?|Como juegos para saber cómo aprende|Como un examen que hay que aprobar sin fallos|Como una consulta con pinchazos|Sin mentir: no hay nota ni pinchazos.",
      "Noa dice: «Todo va muy rápido». Esa frase…|Orienta la hipótesis principal|Es un dato sin valor clínico|Demuestra una falta de esfuerzo|Señala la velocidad de procesamiento."
    ],
    inc: [
      "Sobre la sesión de evaluación|Se hace de un tirón aunque el niño esté agotado|Conviene acabar con algo que salga bien|Las pausas se ofrecen antes de que las pida|Un niño agotado da datos falsos."
    ],
    seq: [],
    cls: [
      "¿Por qué copia mal?|Organización: no sabe por dónde empezar; mejora con un plan|Motricidad: describe bien el modelo; la mano no obedece|Percepción: no nota las líneas torcidas"
    ] },
  { t: "Pruebas por edad",
    tip: "Una prueba solo vale para las edades en que se ha tipificado. Bayley, para la primera infancia; WPPSI-IV, de 2 años y medio a 7 años y 7 meses; WISC-V, de 6 a 16 años y 11 meses. CUMANIN-2, CUMANES y NEPSY-II son baterías neuropsicológicas.",
    v: [
      "Escalas Bayley=Valoran cognición, lenguaje y motricidad en la primera infancia",
      "WPPSI-IV=Inteligencia de los 2 años y medio a los 7 años y 7 meses",
      "WISC-V=Inteligencia de los 6 a los 16 años y 11 meses",
      "CUMANIN-2=Batería neuropsicológica para preescolares de 3 a 6 años",
      "CUMANES=Batería neuropsicológica para escolares de 7 a 11 años",
      "NEPSY-II=Batería de los 3 a los 16 años con varios dominios",
      "ENFEN=Evalúa la función ejecutiva mediante tareas",
      "Índice de desarrollo=Medida de primera infancia que no equivale a un CI"
    ],
    g: [
      "La WISC-V ofrece ___ índices primarios.|cinco|tres|nueve",
      "El PROLEC-R evalúa la ___.|lectura|motricidad|audición",
      "La MABC-2 evalúa la ___.|motricidad|inteligencia|conducta",
      "Para el número y el cálculo se puede usar ___.|TEDI-MATH|CELF-5|ENFEN",
      "A los 18 meses, para valorar el desarrollo se usa la ___.|Bayley|WISC-V|CUMANES"
    ],
    tf: [
      "El resultado de la Bayley es un cociente de inteligencia.|F|Es un índice de desarrollo, y en niños sin afectación predice poco la etapa escolar.",
      "Entre los 6 y los 7 años y medio se solapan la WPPSI-IV y la WISC-V.|V",
      "Si no hay otra prueba, se puede usar un test fuera de su edad.|F|Una prueba solo vale para las edades en que se ha tipificado.",
      "El BRIEF-2 es un cuestionario para la familia y la escuela.|V"
    ],
    q: [
      "Llega una niña de 20 meses por un posible retraso global. ¿Qué prueba corresponde?|Bayley-III|WPPSI-IV|NEPSY-II|Es la escala para la primera infancia. Las otras empiezan más tarde.",
      "Leo tiene 4 años y 3 meses. ¿Qué escala de inteligencia le corresponde?|WPPSI-IV|WISC-V|Bayley-III|La WISC-V empieza a los 6 años.",
      "Quieres valorar atención, memoria, lenguaje y percepción social en un chico de 13 años con una sola batería. Eliges…|NEPSY-II|CUMANIN-2|CUMANES|Cubre de los 3 a los 16 años. CUMANES llega hasta los 11.",
      "¿Cómo se elige entre WPPSI-IV y WISC-V a los 6 años y medio?|Según el nivel esperado|Según el orden alfabético de la batería|Siempre la más larga|Las dos se solapan en esa edad."
    ],
    inc: [
      "Sobre el uso de pruebas|Es aconsejable difundir las láminas para que se practiquen|Hay que consultar edades y baremos en el manual|No conviene pasar todo lo que hay en el armario|Los ítems y láminas están protegidos y difundirlos los inutiliza."
    ],
    seq: [
      "De la prueba que empieza antes a la que empieza después|Bayley-III>WPPSI-IV>CUMANIN-2>WISC-V>CUMANES"
    ],
    cls: [] },
  { t: "Vida diaria y varios informantes",
    tip: "Los tests ejecutivos recogen la capacidad en condiciones óptimas; los cuestionarios, el logro de metas en la vida real. Toplak (2013) halló una correlación mediana de solo 0,19. Descartar un problema porque el test salió bien es un error grave. Los desacuerdos entre informantes se exploran.",
    v: [
      "Maggie Toplak=Comparó tests y cuestionarios de función ejecutiva",
      "Correlación de 0,19=Relación mediana entre tests y cuestionarios ejecutivos",
      "BRIEF-2=Cuestionario de función ejecutiva en casa y en la escuela",
      "Conducta adaptativa=Habilidades conceptuales, sociales y prácticas del día a día",
      "Vineland-3=Escala de conducta adaptativa",
      "Informante=Persona que aporta datos: familia, escuela o el propio niño",
      "Participación=Si juega, si le invitan y si hace algo que le gusta",
      "SENA y CBCL=Cuestionarios de emoción y conducta"
    ],
    g: [
      "El test ejecutivo recoge la capacidad en condiciones ___.|óptimas|reales|extremas",
      "Test bien y casa mal sugiere que falla la puesta en ___.|práctica|memoria|voz",
      "Test mal y casa bien sugiere que el entorno ya da los ___ necesarios.|apoyos|tests|castigos",
      "Para hablar de discapacidad intelectual es imprescindible valorar la conducta ___.|adaptativa|motora|alimentaria",
      "El ABAS-II evalúa conducta ___.|adaptativa|lectora|epiléptica"
    ],
    tf: [
      "Si el test ejecutivo sale bien, la familia exagera.|F|Un niño puede rendir en una sala tranquila y fallar en clase o en casa.",
      "Tests y cuestionarios ejecutivos miden aspectos distintos.|V",
      "Si familia y escuela discrepan, hay que decidir quién tiene razón.|F|Se pregunta qué cambia entre un sitio y otro.",
      "La evaluación también recoge si el niño juega y si le invitan.|V"
    ],
    q: [
      "Noa razona bien en consulta, pero en casa olvida la mochila y llora con los deberes. ¿Qué se concluye?|Que hay dificultades reales|Que en casa la consienten demasiado|Que está recuperada por completo|Puede en condiciones ideales, pero falla la puesta en práctica.",
      "¿Qué significa una correlación mediana de 0,19 entre tests y cuestionarios?|Que hacen falta los dos|Que los tests carecen de utilidad|Que las familias responden al azar|Miden cosas distintas y se complementan.",
      "La maestra no ve problemas y la familia sí. Lo primero es…|Preguntar qué cambia|Dar la razón a la maestra|Repetir los tests cada mes|Cada entorno tiene exigencias distintas.",
      "¿Qué instrumento valora si un niño se viste solo, maneja dinero o se mueve por su barrio?|Vineland-3|ENFEN|WISC-V|Es una escala de conducta adaptativa."
    ],
    inc: [
      "Sobre el estudio de Toplak et al. (2013)|Mostró que ambas medidas son intercambiables|Revisó 20 estudios|Solo una parte de las correlaciones fue significativa|La correlación mediana fue baja: no se pueden sustituir entre sí."
    ],
    seq: [],
    cls: [
      "¿Qué recoge cada medida?|Test: capacidad óptima; sala tranquila; uno a uno|Cuestionario: metas en la vida real; opinión de familia o escuela"
    ] }
] },
{ n: 6, t: "Interpretar y contar", cap: 2, pir: "alta", mods: [
  { t: "Normas, edad corregida y dispersión",
    tip: "La edad corregida descuenta las semanas que faltaron hasta la 40 y suele usarse hasta los 2 años. Las normas envejecen: por el efecto Flynn, con baremos antiguos el CI sale inflado. Si la puntuación directa sube y la típica baja, el niño aprende más despacio, pero no pierde.",
    v: [
      "Edad corregida=Edad cronológica menos las semanas que faltaron hasta la 40",
      "Efecto Flynn=Subida del rendimiento medio en los tests con las décadas",
      "Puntuación directa=Lo que el niño hace, sin comparar con nadie",
      "Puntuación típica=Posición del niño respecto a los de su edad",
      "Intervalo de confianza=Margen en el que probablemente está la puntuación real",
      "Efecto de práctica=Mejora por repetir pronto un mismo test",
      "Índice de cambio fiable=Ayuda a saber si una diferencia entre dos pases es real",
      "Normas=Datos del grupo con el que se compara una puntuación"
    ],
    g: [
      "La edad corregida suele usarse hasta los ___ años.|2|6|10",
      "Trahan et al. (2014) estimaron una subida de ___ puntos de CI por década.|2,31|10,5|0,19",
      "Para saber si un niño ha perdido, se mira la puntuación ___.|directa|típica|media",
      "La referencia para corregir la edad son ___ semanas de gestación.|40|37|32",
      "Con baremos antiguos, el CI sale ___.|inflado|rebajado|exacto"
    ],
    tf: [
      "Una puntuación típica que baja demuestra que el niño pierde capacidades.|F|Puede aprender más despacio que los demás. Solo hay pérdida si baja la directa.",
      "Todo test tiene error de medida.|V",
      "Con normas antiguas, el CI sale más bajo de lo que corresponde.|F|Sale inflado, porque el rendimiento medio ha subido con el tiempo.",
      "Las formas paralelas ayudan a controlar el efecto de práctica.|V"
    ],
    q: [
      "Un bebé nació con 28 semanas y hoy cumple 9 meses. Su edad corregida es de unos…|6 meses|9 meses|12 meses|Faltaron 12 semanas, unos tres meses.",
      "En dos años, la puntuación directa de Iker sube de 20 a 26 y la típica baja de 95 a 84. ¿Qué ocurre?|Avanza más despacio|Pierde habilidades que tenía|Ha mejorado respecto a su grupo|La directa sube: aprende, pero menos deprisa que los demás.",
      "La puntuación directa de una niña cae claramente en un año. ¿Qué se hace?|Pedir estudio médico|Esperar dos años para confirmar|Atribuirlo al efecto Flynn|Hace peor lo que antes hacía mejor: hay pérdida.",
      "Un niño repite el mismo test a las tres semanas y mejora. La explicación más simple es…|El efecto de práctica|La maduración cerebral|El efecto Flynn|Por eso se usan índices de cambio fiable y formas paralelas."
    ],
    inc: [
      "Sobre la interpretación de un CI de 84|Es un valor exacto y fijo|Se acompaña de un intervalo|Depende de las normas usadas|Todo test tiene error de medida."
    ],
    seq: [],
    cls: [
      "¿Directa o típica?|Directa: lo que hace; si baja hay pérdida|Típica: posición en su grupo; puede bajar aunque aprenda"
    ] },
  { t: "Una puntuación baja no es un diagnóstico",
    tip: "Con muchas medidas, alguna saldrá baja también en niños sanos. Para afirmar una dificultad se busca convergencia: dos pruebas, la historia y la vida diaria. El CI total pierde sentido con índices muy dispares o con limitaciones motoras, sensoriales o de lenguaje. Los índices orientan, no son piezas independientes.",
    v: [
      "Regla de convergencia=Dos pruebas, historia y vida diaria en la misma dirección",
      "Brooks=Estudió las puntuaciones bajas en niños sanos",
      "Watkins=Halló cuatro dimensiones en la WISC-V en una muestra clínica",
      "CI total=Suele ser la medida más estable de un test de inteligencia",
      "«Por debajo de lo esperado»=Expresión que describe sin juzgar",
      "«Deficiente»=Etiqueta que juzga y no añade información",
      "Percentil 16=Punto de corte usado al contar resultados bajos en niños sanos",
      "Canivez=Halló un gran peso del factor general en la edición anterior del WISC"
    ],
    g: [
      "Más de un ___ de los niños sanos tuvo alguna puntuación por debajo del percentil 16.|tercio|décimo|vigésimo",
      "En la muestra clínica de Watkins, visoespacial y razonamiento ___ aparecían juntos.|fluido|verbal|moral",
      "La regla de convergencia pide al menos ___ pruebas en la misma dirección.|dos|cinco|ocho",
      "Cuantas más puntuaciones tiene una batería, ___ probable es que alguna salga baja.|más|menos|igual de",
      "El CI total pierde sentido cuando los ___ son muy dispares.|índices|baremos|informantes"
    ],
    tf: [
      "Una sola puntuación baja basta para diagnosticar un déficit.|F|Es habitual en niños sanos. Hacen falta pruebas que converjan, historia y vida diaria.",
      "Antes de escribir «déficit de memoria» hay que comprobar que el niño oyó la lista.|V",
      "Cada índice de la WISC-V mide una capacidad del todo independiente.|F|El factor general pesa mucho, y en una muestra clínica salieron cuatro dimensiones.",
      "A una niña con parálisis cerebral no se le mide la inteligencia con cubos cronometrados.|V"
    ],
    q: [
      "Un informe señala en rojo una puntuación baja entre veinte normales y concluye «déficit». ¿Qué falla?|Falta convergencia|La batería era demasiado corta|El niño tenía que repetir curso|Con muchas medidas, alguna baja es esperable.",
      "¿Cuándo conviene no interpretar el CI total?|Si hay una limitación motora grave|Si el niño tiene más de 6 años cumplidos|Si los índices son muy parecidos|Las respuestas quedan limitadas y el número no refleja la inteligencia.",
      "¿Qué expresión es más adecuada en un informe?|Por debajo de lo esperado|Claramente deficiente para su curso|Muy inferior a los niños normales|Describe sin juzgar, y la familia la recordará.",
      "Dos pruebas de memoria bajas, una historia compatible y olvidos diarios permiten…|Afirmar una dificultad|Diagnosticar una lesión concreta|Descartar un problema de memoria|Se cumple la regla de convergencia."
    ],
    inc: [
      "Sobre los perfiles de índices|Cada subida o bajada merece una teoría|El factor general tiene mucho peso|Orientan, pero con cautela|Conviene frenar: los índices no son piezas independientes."
    ],
    seq: [],
    cls: [] },
  { t: "Esfuerzo, lengua y cultura",
    tip: "Fallar una prueba de validez no significa mentir: obliga a preguntar por qué. A un niño bilingüe se le valora en sus dos lenguas; un trastorno del lenguaje aparece en ambas. Con familias que no hablan castellano se usa intérprete, nunca un hermano. Toda adaptación se anota.",
    v: [
      "Validez del rendimiento=Grado en que el resultado refleja la capacidad",
      "Kirkwood=Apoyó el uso de pruebas de validez en población infantil",
      "Trastorno en ambas lenguas=Señal de una dificultad real del lenguaje",
      "Dificultad en una sola lengua=Suele reflejar que se ha oído poco",
      "Intérprete=Persona que debe mediar con la familia, en lugar de un hermano",
      "Evaluar el aprendizaje=Observar cuánto aprende cuando se le enseña algo nuevo",
      "Adaptación anotada=Cambio de aplicación que se escribe en el informe",
      "Costumbre de examen=Trabajar deprisa o contestar a un desconocido"
    ],
    g: [
      "Un fallo en una prueba de validez es una ___ nueva.|pregunta|mentira|lesión",
      "Un trastorno del lenguaje aparece en ___ lenguas.|las dos|una de las|ninguna de las",
      "Con una familia que no habla castellano se trabaja con ___.|intérprete|un hermano|gestos",
      "Las tareas con poca carga verbal no están libres de ___.|cultura|instrucciones|puntuación",
      "Muchas veces interesan los dos datos: sin ayuda y ___ ayuda.|con|tras pedir|contra la"
    ],
    tf: [
      "Un niño que falla una prueba de validez está mintiendo.|F|Puede estar cansado, asustado o enfadado. Hay que averiguar por qué.",
      "Las pruebas de validez son tareas que casi cualquiera supera, incluso con dificultades.|V",
      "Para valorar a una niña bilingüe basta con la lengua de la escuela.|F|Mirar solo una hace que parezca que sabe la mitad.",
      "Dar más tiempo a un niño con dificultad motora es válido si se anota.|V"
    ],
    q: [
      "Yusuf, de 8 años, llegó hace cinco meses y sale muy bajo en un test verbal en castellano. ¿Qué es correcto?|No concluir un CI bajo|Escolarizarlo dos cursos por debajo|Diagnosticar un trastorno del lenguaje|El resultado refleja la lengua poco oída, no su capacidad.",
      "Un chico de 12 años falla una prueba de validez. Más tarde cuenta que en clase se ríen de él. ¿Qué aporta el fallo?|Una pista sobre lo que vive|La prueba de que simula|Un diagnóstico de discapacidad intelectual|Un fallo es una pregunta nueva y puede ser la más importante.",
      "¿Quién traduce en la entrevista con una familia recién llegada?|Un intérprete|El hermano mayor del niño|Un compañero de clase|Nunca un hermano: compromete la información y al propio menor.",
      "Una niña bilingüe comete errores graves de gramática en sus dos lenguas. Esto sugiere…|Un trastorno del lenguaje|Una interferencia pasajera entre lenguas|Una falta de esfuerzo|Una lengua poco oída fallaría solo en esa."
    ],
    inc: [
      "Sobre evaluar en otra cultura|Las tareas no verbales están libres de cultura|Conviene preguntar cómo aprendía en su escuela|Las limitaciones de los baremos se escriben|Tienen menos carga verbal, pero también dependen de la cultura."
    ],
    seq: [],
    cls: [
      "¿Trastorno o poca exposición?|Trastorno del lenguaje: afecta a las dos lenguas|Poca exposición: afecta solo a la lengua menos oída"
    ] },
  { t: "Informe y devolución",
    tip: "El informe tiene tres lectores: familia, escuela y profesionales sanitarios. Empieza con una página en lenguaje claro y termina con pocas recomendaciones, concretas, con responsable y plazo. La devolución se hace también al niño, que a menudo ya se ha explicado a sí mismo que es tonto.",
    v: [
      "Primera página=Resumen en lenguaje claro: qué se preguntaba, qué se vio y qué se propone",
      "Devolución=Explicar los resultados a la familia y al niño",
      "Recomendación útil=Concreta, con responsable y plazo",
      "«Estimular la atención»=Ejemplo de recomendación que no se puede aplicar",
      "Resultados por funciones=Forma de ordenar los datos, con puntos fuertes",
      "Segunda cita=Se ofrece porque en la primera casi nadie retiene todo",
      "Datos necesarios=Únicos que deben aparecer para proteger la privacidad",
      "Grado de seguridad=Acompaña a la conclusión del informe"
    ],
    g: [
      "Un informe tiene tres lectores: familia, ___ y profesionales sanitarios.|escuela|policía|prensa",
      "En la devolución se empieza por lo que va ___.|bien|peor|lento",
      "Las recomendaciones se dan para casa, escuela y ___.|consulta|prensa|recreo",
      "Las recomendaciones que funcionan son ___ y concretas.|pocas|muchas|generales",
      "Qué versión del informe lee la escuela se decide con la ___.|familia|dirección|inspección"
    ],
    tf: [
      "Un problema de pareja que no responde a la pregunta debe llegar a la escuela.|F|Solo se incluyen los datos necesarios.",
      "El niño también merece una explicación de sus resultados.|V",
      "Una buena devolución da toda la información en una sola cita larga.|F|Lo importante en dos frases, algo por escrito y una segunda cita.",
      "Copiar recomendaciones de otro informe es un error frecuente.|V"
    ],
    q: [
      "¿Cuál de estas recomendaciones es útil?|Darle las instrucciones de una en una|Estimular la atención en todos los contextos|Potenciar sus funciones ejecutivas|Es concreta y se puede poner en práctica el lunes.",
      "¿Cómo se explica un índice de velocidad de 78 a la familia de Noa?|Piensa bien, pero necesita más tiempo|Tiene una puntuación típica de 78 en ese índice|Su cerebro trabaja de forma deficiente|La frase útil traduce el número a la vida diaria.",
      "Un niño dice que va mal porque «es tonto». En la devolución conviene…|Darle otra explicación|Evitar el tema para no herirle|Pedirle que se esfuerce más en clase|Muchos niños han llegado solos a esa conclusión y hay que corregirla.",
      "¿Qué se pregunta a la familia al empezar la devolución?|Qué esperan y qué temen|Cuánto ha costado cada prueba aplicada|Qué nota creen que merece|Después se empieza por lo que va bien."
    ],
    inc: [
      "Sobre un buen informe|Basta con que lo entiendan los especialistas|Incluye cuándo revisar|Señala puntos fuertes|Si solo lo entiende uno de sus lectores, está a medio hacer."
    ],
    seq: [
      "Partes del informe|Primera página en lenguaje claro>Motivo e historia>Conducta durante la evaluación>Pruebas y validez>Resultados por funciones>Integración y conclusión>Recomendaciones>Cuándo revisar"
    ],
    cls: [] }
] },
{ n: 7, t: "Mirar el cerebro infantil", cap: 2, pir: "media", mods: [
  { t: "Qué técnica para qué",
    tip: "Cada técnica contesta a una pregunta. La ecografía aprovecha la fontanela del recién nacido; la TC es rápida, pero usa radiación; la resonancia da detalle y exige quietud. Un EEG normal no descarta una epilepsia. La fNIRS permite estudiar a bebés despiertos.",
    v: [
      "Ecografía cerebral=Se hace junto a la incubadora, sin radiación ni sedación",
      "Fontanela=Espacio blando del cráneo que deja pasar el ultrasonido",
      "TC=Técnica rápida que detecta fracturas y sangrados y usa radiación",
      "Resonancia magnética=Da más detalle, pero exige quietud durante bastantes minutos",
      "EEG=Registra la actividad eléctrica y es básico en epilepsia y sueño",
      "Potenciales evocados=Respuesta eléctrica a un estímulo que valora oído o vista",
      "fMRI=Ayuda a localizar funciones antes de una cirugía",
      "fNIRS=Registro con luz casi infrarroja, útil en bebés despiertos"
    ],
    g: [
      "Para vigilar una hemorragia en un prematuro se usa la ___.|ecografía|fMRI|TC a diario",
      "La fNIRS solo alcanza la corteza ___.|superficial|profunda|cerebelosa",
      "Un EEG normal no ___ una epilepsia.|descarta|confirma|provoca",
      "La TC se reserva para cuando está indicada porque usa ___.|radiación|ultrasonido|luz infrarroja",
      "Woodward et al. (2006) hallaron una alteración moderada o grave de la sustancia ___ en el 21 %.|blanca|gris|negra"
    ],
    tf: [
      "Un EEG normal demuestra que un niño no tiene epilepsia.|F|La descarga puede no aparecer durante ese rato.",
      "La ecografía cerebral es posible porque la fontanela deja pasar el ultrasonido.|V",
      "Una resonancia alterada en un muy prematuro anuncia con certeza su futuro.|F|Señala mayor riesgo y a quién vigilar más de cerca.",
      "Los potenciales evocados informan sobre la audición de un bebé.|V"
    ],
    q: [
      "Un bebé de 28 semanas ingresado puede tener una hemorragia. ¿Qué técnica se usa junto a la incubadora?|Ecografía|Resonancia funcional|Tomografía computarizada|Aprovecha la fontanela, sin radiación ni traslados.",
      "Un niño llega a urgencias con sospecha de fractura craneal y sangrado. La técnica rápida es…|La TC|La resonancia|El EEG de sueño|Detecta bien fracturas y sangrados y se usa cuando está indicada.",
      "Se quiere estudiar la respuesta al lenguaje de un bebé despierto en brazos. Encaja mejor…|fNIRS|Resonancia magnética|Tomografía|Se usa sobre todo en investigación.",
      "¿Qué utilidad clínica tiene la fMRI en la infancia?|Localizar antes de operar|Diagnosticar el TDAH en consulta|Medir la inteligencia general|Ayuda a localizar funciones antes de una cirugía."
    ],
    inc: [
      "Sobre la resonancia en la infancia|Utiliza radiación ionizante|Exige quietud|Muestra malformaciones y tumores|La que usa radiación es la TC."
    ],
    seq: [],
    cls: [
      "Técnica y uso|Ecografía: prematuro ingresado; ultrasonido|TC: urgencia; fracturas|EEG: epilepsia; sueño"
    ] },
  { t: "Escanear a un niño",
    tip: "Preparar a un niño para la resonancia casi duplica las posibilidades de terminarla y puede evitar una sedación. El movimiento crea diferencias falsas de conectividad y los niños con TDAH se mueven más. Además, quien no aguanta la prueba queda fuera de los estudios.",
    v: [
      "Artefacto de movimiento=Falsa diferencia causada por moverse en el escáner",
      "Sesgo de selección=Quien no aguanta la prueba queda fuera del estudio",
      "Simulador=Aparato para ensayar la resonancia antes del día real",
      "Sueño natural=Se aprovecha tras una toma para hacer la prueba a un bebé",
      "Suzuki=Halló que preparar casi duplica las opciones de terminar la prueba",
      "Power=Mostró que moverse altera las medidas de conectividad",
      "Señal para parar=Acuerdo previo que da control al niño",
      "Sedación=Lo que una buena preparación puede evitar"
    ],
    g: [
      "Prepararse para la resonancia se asoció a una OR de ___.|1,98|0,75|10,3",
      "A un niño se le dice que la máquina hace ___ y no duele.|ruido|calor|cosquillas",
      "Moverse unos ___ ya altera las medidas de conectividad.|milímetros|metros|centímetros",
      "Los niños con TDAH se mueven ___ que sus compañeros en el escáner.|más|menos|igual",
      "Con los bebés se aprovecha a menudo el sueño tras una ___.|toma|crisis|sedación"
    ],
    tf: [
      "Parte de lo que parecía «conexiones inmaduras» era movimiento.|V",
      "Conviene decirle al niño que la resonancia no hace nada de ruido.|F|Se le cuenta unos días antes sin mentir: hace ruido y no duele.",
      "Los estudios de resonancia incluyen por igual a todos los niños autistas.|F|Proceden sobre todo de quienes pudieron quedarse quietos y seguir instrucciones.",
      "Los estudios sobre preparación para la resonancia son pequeños.|V"
    ],
    q: [
      "Un artículo dice que los niños con TDAH tienen conexiones más débiles, pero no menciona el movimiento. ¿Qué actitud tomas?|Desconfiar|Aplicarlo en consulta|Pedir una resonancia a cada niño|Moverse altera la conectividad y ellos se mueven más.",
      "Una niña de 6 años tiene cita para resonancia y mucho miedo. ¿Qué se propone primero?|Ensayar como si fuera una estatua|Sedarla sin intentar otra cosa antes|Llevarla sin avisarla de la prueba|La preparación casi duplica las opciones de completarla.",
      "¿Quién suele faltar en los estudios de neuroimagen infantil?|Los que tienen más dificultades|Los que ya conocen la prueba de antemano|Los adolescentes sanos|Es un sesgo de selección: no aguantan la prueba.",
      "Practicar con sonidos grabados y tumbado sirve para…|Reducir el miedo|Mejorar el contraste de la imagen|Aumentar la conectividad|Con miedo no hay quien se quede quieto."
    ],
    inc: [
      "Sobre preparar a un niño|Es mejor no contarle nada hasta llegar|Se puede acordar una señal para parar|Ver un vídeo puede ayudar|Se le cuenta unos días antes y sin mentir."
    ],
    seq: [
      "Guion para preparar la resonancia|Contarlo unos días antes>Practicar tumbado y quieto>Llevar un muñeco sin metal>Acordar una señal para parar"
    ],
    cls: [] },
  { t: "Lo que ha enseñado la imagen",
    tip: "Shaw (2007) halló un máximo de grosor cortical a los 10,5 años en TDAH y a los 7,5 en los demás: un retraso de maduración, no una lesión. Hazlett (2017) vio cambios tempranos en bebés que luego recibirían un diagnóstico de autismo, pero con pocos casos y alto riesgo familiar.",
    v: [
      "Philip Shaw=Describió un retraso de la maduración cortical en el TDAH",
      "Hazlett=Siguió a 106 bebés con un hermano mayor autista",
      "Dehaene=Mostró que leer reorganiza la corteza visual y del lenguaje",
      "Estudio ABCD=Sigue a miles de adolescentes en 21 centros",
      "Valor predictivo positivo=Proporción de positivos que realmente tienen el problema",
      "10,5 años=Edad media del máximo de grosor cortical en niños con TDAH",
      "7,5 años=Edad media del máximo de grosor cortical sin TDAH",
      "Alto riesgo familiar=Condición de los bebés estudiados por Hazlett"
    ],
    g: [
      "Shaw interpretó sus datos como un ___ de maduración.|retraso|adelanto|bloqueo",
      "En el TDAH, la diferencia era mayor en zonas ___.|prefrontales|occipitales|cerebelosas",
      "En Hazlett et al., la superficie cortical crecía más deprisa entre los 6 y los ___ meses.|12|36|60",
      "Aprender a leer reorganiza la corteza incluso en ___.|adultos|recién nacidos|fetos",
      "El estudio ABCD se hace en ___.|Estados Unidos|Rumanía|Japón"
    ],
    tf: [
      "El trabajo de Shaw demostró que el TDAH se debe a una lesión prefrontal.|F|Sugiere un retraso de maduración, y muchos niños con TDAH no lo muestran.",
      "Un algoritmo que funciona en alto riesgo dará más falsos positivos en la población general.|V",
      "El estudio de Hazlett ofrece ya una prueba diagnóstica del autismo.|F|Eran 15 casos, todos con riesgo familiar, y falta confirmarlo en otras muestras.",
      "Aprender a leer de adulto también cambia el cerebro.|V"
    ],
    q: [
      "Una familia sin antecedentes pide una resonancia a su bebé para saber si será autista. ¿Qué respondes?|Que no es una prueba diagnóstica|Que acierta en el 81 % de los bebés sanos|Que hay que repetirla cada mes|El valor del 81 % procede de bebés con alto riesgo familiar.",
      "¿Qué halló Shaw et al. (2007)?|Un máximo de grosor más tardío|Una corteza dañada desde el nacimiento|Un cerebro sin diferencias medias|A los 10,5 años de media frente a los 7,5.",
      "¿Por qué se crean estudios como el ABCD?|Por el tamaño de muestra necesario|Porque cada centro diagnostica de forma distinta|Porque la resonancia ya no hace ruido|Relacionar cerebro y conducta exige miles de participantes.",
      "El hallazgo de Dehaene et al. (2010) apoya que…|Aprender cambia el cerebro|La lectura es una función innata|La dislexia se ve en una imagen|Leer reorganiza la corteza visual y la del lenguaje."
    ],
    inc: [
      "Sobre el estudio de Hazlett et al. (2017)|Se hizo con bebés de la población general|Los casos con diagnóstico posterior fueron 15|Necesita confirmarse en otras muestras|Todos tenían un hermano mayor autista."
    ],
    seq: [],
    cls: [] },
  { t: "Lo que una imagen no puede decir",
    tip: "Una diferencia de grupo no permite diagnosticar a una persona: en TDAH la mayor diferencia cortical en niños fue de d = −0,21. Ninguna imagen diagnostica TDAH, autismo o dislexia. Tampoco una resonancia normal descarta un trastorno, ni un hallazgo casual explica la dificultad.",
    v: [
      "Solapamiento=Parte común de dos grupos que impide clasificar a individuos",
      "Hallazgo casual=Algo que aparece sin buscarlo y puede no explicar nada",
      "Hoogman=Dirigió la mayor comparación de corteza cerebral en TDAH",
      "Scott Marek=Calculó que hacen falta miles de participantes",
      "Diagnóstico clínico=Se hace con historia, observación y repercusión en la vida",
      "Motivo para pedir imagen=Pérdida de habilidades, crisis o signos neurológicos",
      "Muestra típica=Unos 25 participantes en los estudios de cerebro y conducta",
      "Mapas cerebrales privados=Producto que se vende sin utilidad para diagnosticar"
    ],
    g: [
      "La mayor diferencia cortical en niños con TDAH fue de d = ___.|−0,21|−2,10|−0,80",
      "Según Marek et al. (2022), relacionar cerebro y conducta exige ___ de participantes.|miles|decenas|una docena",
      "El TDAH, el autismo y la dislexia son diagnósticos ___.|clínicos|radiológicos|genéticos",
      "Se pide una resonancia cuando el resultado puede ___ lo que se hace.|cambiar|retrasar|decorar",
      "En adolescentes y adultos con TDAH, Hoogman halló ___ diferencia cortical.|ninguna|una gran|la misma"
    ],
    tf: [
      "El TDAH se puede ver en una resonancia.|F|Las diferencias son de grupo y pequeñas: los cerebros se solapan casi del todo.",
      "Una resonancia normal es compatible con un trastorno del neurodesarrollo.|V",
      "Si aparece un quiste en la imagen, ya se conoce la causa del problema.|F|Los hallazgos casuales son frecuentes y pueden no explicar la dificultad.",
      "Una cabeza demasiado grande o pequeña puede justificar una prueba de imagen.|V"
    ],
    q: [
      "Una madre pide una resonancia para saber si su hijo tiene TDAH. ¿Qué es correcto?|No sirve para eso|Sirve si se hace con contraste|Sirve solo antes de los 6 años|El diagnóstico se hace con la historia, la observación y la vida diaria.",
      "¿En qué caso está más indicada la imagen?|Pérdida de habilidades|Dificultad con la lectura|Inquietud en clase desde infantil|La regresión puede cambiar lo que se hace.",
      "Un titular habla del «cerebro de los niños tímidos» a partir de 24 participantes. El problema principal es…|El tamaño de la muestra|La edad de los niños|La marca del aparato de resonancia|Los estudios pequeños dan resultados frágiles.",
      "Un centro ofrece un «mapa cerebral» para elegir tratamiento. Lo adecuado es…|Explicar por qué no hace falta|Recomendarlo si la familia puede pagarlo|Usarlo para confirmar la dislexia|Explicarlo con calma también es intervenir."
    ],
    inc: [
      "Sobre imagen y trastornos del neurodesarrollo|La imagen confirma la dislexia|La mayoría cursa con resonancia normal|Las diferencias halladas son de grupo|Ninguna imagen diagnostica hoy la dislexia."
    ],
    seq: [],
    cls: [
      "¿Pedir una resonancia?|Sí, si lo ve el equipo médico: regresión; crisis epilépticas; signos neurológicos|No por sí solo: TDAH; dislexia; curiosidad de la familia"
    ] }
] },
{ n: 8, t: "Nacer antes o nacer difícil", cap: 3, pir: "alta", mods: [
  { t: "Nacer antes de tiempo",
    tip: "Se es prematuro antes de las 37 semanas, muy prematuro antes de las 32 y extremo antes de las 28. De media, el CI es 0,86 desviaciones menor en los más prematuros. El perfil habitual es lento, con dificultades visomotoras y de matemáticas, y pasa inadvertido porque no molesta.",
    v: [
      "Prematuro=Nacido antes de la semana 37",
      "Muy prematuro=Nacido antes de la semana 32",
      "Prematuro extremo=Nacido antes de la semana 28",
      "Extremadamente bajo peso=Menos de 1.000 gramos al nacer",
      "Matriz germinal=Zona frágil donde suelen empezar las hemorragias del prematuro",
      "Displasia broncopulmonar=Enfermedad pulmonar crónica del bebé nacido antes de tiempo",
      "Perfil escolar del prematuro=Lento, callado, inatento y con problemas en matemáticas",
      "Twilhaar=Halló un CI medio 0,86 desviaciones menor"
    ],
    g: [
      "Muy bajo peso al nacer es menos de ___ gramos.|1.500|2.500|3.000",
      "La hemorragia del prematuro se gradúa de I a ___.|IV|X|II",
      "En los prematuros suele costar más ___ que lectura.|matemáticas|música|lengua",
      "Con pruebas diagnósticas, el autismo ronda el ___ en los prematuros estudiados.|7 %|1 %|40 %",
      "En 2020 nació antes de tiempo cerca del ___ de los bebés.|10 %|30 %|1 %"
    ],
    tf: [
      "Los nacidos con 32–34 semanas ya no tienen más riesgo y no necesitan seguimiento.|F|A los 5 años, el 12 % tenía una discapacidad moderada o grave.",
      "La displasia broncopulmonar es una enfermedad del pulmón inmaduro.|V",
      "La diferencia media de CI se redujo mucho entre 1990 y 2008.|F|No se redujo en los estudios revisados por Twilhaar et al. (2018).",
      "El riesgo de dificultades baja con cada semana ganada.|V"
    ],
    q: [
      "Una niña nacida con 29 semanas se clasifica como…|Muy prematura|Prematura extrema|Nacida a término|Está entre las 28 y las 31 semanas.",
      "Un niño de 7 años nacido con 28 semanas es callado, lento y no molesta. Le cuestan las sumas. ¿Qué conviene?|Valorarlo|Esperar a que madure solo|Atribuirlo a falta de interés|Es el perfil habitual del prematuro y suele pasar inadvertido.",
      "¿Qué factor explicaba más las diferencias entre estudios de CI en prematuros?|La displasia broncopulmonar|El año de publicación del estudio|El número de hermanos en la familia|Lo hallaron Twilhaar et al. (2018).",
      "El CI medio de los más prematuros es unos 13 puntos menor. Eso significa que…|Es un dato de grupo|Todos tendrán discapacidad intelectual|Ninguno llega a la franja habitual|Muchos de esos niños están en la franja habitual."
    ],
    inc: [
      "Sobre el perfil del prematuro|Lo típico es una conducta muy disruptiva|La velocidad se resiente|Hay riesgo de ansiedad|Es más frecuente la inatención sin mucha conducta disruptiva."
    ],
    seq: [],
    cls: [
      "Clasificar por semanas|Prematuro extremo: 25 semanas; 27 semanas|Muy prematuro: 29 semanas; 31 semanas|Resto de prematuros: 33 semanas; 35 semanas"
    ] },
  { t: "Cuando falta oxígeno: asfixia e hipotermia",
    tip: "La encefalopatía hipóxico-isquémica aparece cuando faltan oxígeno y riego al nacer. La hipotermia, a unos 33–34 °C durante 72 horas y empezada antes de las 6 horas de vida, reduce la muerte o la discapacidad en países de renta alta. En el ensayo HELIX no hubo beneficio.",
    v: [
      "Encefalopatía hipóxico-isquémica=Alteración cerebral por falta de oxígeno y riego al nacer",
      "Hipotermia terapéutica=Enfriar al recién nacido para proteger el cerebro",
      "Escala de Sarnat=Clasifica la afectación en leve, moderada o grave",
      "Test de Apgar=Valora al bebé en los primeros minutos y guía la atención",
      "Daño por falta brusca=Afecta sobre todo a ganglios basales y tálamo",
      "Daño por falta prolongada=Afecta a las zonas frontera entre arterias",
      "Ensayo TOBY=Comprobó el efecto del enfriamiento a los 6–7 años",
      "Ensayo HELIX=No halló beneficio en India, Sri Lanka y Bangladés"
    ],
    g: [
      "La hipotermia terapéutica dura ___ horas.|72|6|24",
      "Hay que empezar a enfriar antes de las ___ horas de vida.|6|48|72",
      "La falta brusca de oxígeno da más riesgo de alteraciones del ___.|movimiento|olfato|sueño",
      "La falta parcial y prolongada da más riesgo ___.|cognitivo|cardíaco|visual",
      "Según la revisión Cochrane, hay que tratar a ___ bebés para evitar un caso.|siete|setenta|dos"
    ],
    tf: [
      "Un Apgar bajo permite anunciar el CI futuro.|F|Valora los primeros minutos. No diagnostica asfixia ni pronostica inteligencia.",
      "En el ensayo HELIX murieron más bebés en el grupo enfriado.|V",
      "Si no hay parálisis cerebral, el niño no necesita seguimiento.|F|En la escuela pueden aparecer dificultades de memoria, atención o lenguaje.",
      "La eficacia de un tratamiento depende también de dónde y a quién se aplica.|V"
    ],
    q: [
      "Un recién nacido tiene una encefalopatía moderada y 3 horas de vida, en un hospital de renta alta. Se propone…|Hipotermia|Observarlo durante 24 horas|Calor intenso para reanimarlo|Está dentro de las 6 primeras horas y tiene indicación.",
      "Unos padres leen «Apgar 4» y temen una discapacidad. ¿Qué se les explica?|Que no es un pronóstico|Que confirma una asfixia grave|Que habrá parálisis cerebral|El Apgar guía la atención de los primeros minutos.",
      "¿Qué enseña comparar la revisión Cochrane con HELIX?|El contexto importa|La hipotermia nunca funciona|Los ensayos con bebés no sirven|El mismo tratamiento dio resultados distintos.",
      "¿Por qué protege la hipotermia?|Frena un daño que sigue avanzando|Aumenta el riego de la corteza prefrontal|Acelera la formación de mielina|Tras la falta de oxígeno hay unas horas en las que el daño progresa."
    ],
    inc: [
      "Sobre la hipotermia terapéutica|Se puede iniciar con el mismo efecto a los tres días|Baja la temperatura a unos 33–34 °C|Está indicada en casos moderados y graves|Hay que empezar antes de las 6 horas de vida."
    ],
    seq: [],
    cls: [
      "¿Dónde se daña?|Falta brusca y total: ganglios basales; tálamo|Falta parcial y prolongada: zonas frontera entre arterias"
    ] },
  { t: "Parálisis cerebral",
    tip: "La parálisis cerebral es un trastorno del movimiento y la postura por una lesión no progresiva en un cerebro en desarrollo. No equivale a discapacidad intelectual. Puede detectarse antes de los 5–6 meses corregidos. Lo que ayuda es practicar mucho tareas reales con metas propias.",
    v: [
      "Parálisis cerebral=Trastorno del movimiento y la postura por lesión no progresiva",
      "Espástica unilateral=Rigidez de un lado del cuerpo",
      "Espástica bilateral=Rigidez de los dos lados, a menudo más en piernas",
      "Discinética=Movimientos o posturas involuntarios",
      "Atáxica=Falta de coordinación y equilibrio",
      "GMFCS=Describe la movilidad en cinco niveles",
      "MACS=Describe el uso de las manos",
      "Sulfato de magnesio=Se da a la madre antes de un parto muy prematuro"
    ],
    g: [
      "La lesión de la parálisis cerebral no ___.|progresa|existe|duele",
      "Los movimientos generales de ___ ayudan a detectarla pronto.|Prechtl|Sarnat|Apgar",
      "La exploración neurológica precoz se hace con la escala de ___.|Hammersmith|Bayley|Vineland",
      "En países de renta alta la prevalencia es de ___ por 1.000 nacidos vivos.|1,6|16|34",
      "La terapia de restricción limita la mano que ___ usa.|más|menos|nunca"
    ],
    tf: [
      "La parálisis cerebral implica siempre discapacidad intelectual.|F|Pueden coincidir o no. Lo que la define es el movimiento y la postura.",
      "Aunque la lesión no avance, sus efectos sí pueden cambiar al crecer.|V",
      "Hay que esperar a los 2 años para sospechar una parálisis cerebral.|F|Se puede sospechar antes de los 5–6 meses corregidos.",
      "A igual número de horas, la terapia de restricción no supera a otras.|V"
    ],
    q: [
      "Carla, de 7 años, no habla ni puede señalar. Ante un test que no puede responder, se concluye que…|No sabemos cuánto entiende|Tiene una discapacidad intelectual grave|No merece la pena evaluarla|Hay que buscar comunicación aumentativa cuanto antes.",
      "¿Qué tres fuentes permiten la detección precoz?|Resonancia, Prechtl y Hammersmith|Apgar, prueba del talón y audiometría neonatal|EEG, WPPSI-IV y dibujo libre|Lo recogen Novak et al. (2017).",
      "Un niño con parálisis cerebral quiere abrir solo su mochila. La mejor intervención es…|Practicar esa tarea|Masajes pasivos cada tarde|Esperar a que mejore el tono|Tareas reales, con metas propias y mucha práctica.",
      "Una niña tiene rigidez solo en el brazo y la pierna derechos. El tipo es…|Espástica unilateral|Espástica bilateral|Discinética|La bilateral afecta a los dos lados."
    ],
    inc: [
      "Sobre la parálisis cerebral|La lesión cerebral avanza con los años|El GMFCS tiene cinco niveles|Puede acompañarse de epilepsia|La lesión no es progresiva, aunque sus efectos cambien."
    ],
    seq: [],
    cls: [
      "Tipos por su rasgo principal|Espástica: rigidez; puede afectar a un lado o a dos|Discinética: movimientos involuntarios|Atáxica: mal equilibrio; falta de coordinación"
    ] },
  { t: "Seguir y acompañar",
    tip: "La atención temprana acompaña a niños de 0 a 6 años, a su familia y a su entorno. Los programas tras el alta mejoran algo la cognición temprana. Muchas dificultades del prematuro se ven a los 4–5 años o en la escuela, así que el alta a los 2 años es prematura.",
    v: [
      "Atención temprana=Apoyo a niños de 0 a 6 años, familia y entorno",
      "Primer nivel de prevención=Evitar que aparezca el problema",
      "Segundo nivel de prevención=Detectar el problema pronto",
      "Tercer nivel de prevención=Reducir los efectos del problema",
      "Método canguro=Contacto piel con piel estudiado en Colombia durante 20 años",
      "Revisión a los 4–5 años=Mira motricidad fina, atención y lenguaje antes de primaria",
      "Rutinas de casa=Lugar central de la intervención actual con la familia",
      "Orton=Halló mejoras cognitivas tempranas y poco efecto motor"
    ],
    g: [
      "La atención temprana abarca de los 0 a los ___ años.|6|3|12",
      "El acuerdo estatal de 2025 fija un máximo de ___ días hasta el inicio.|45|10|365",
      "A los 24 meses corregidos se vigilan lenguaje, juego y atención ___.|conjunta|dividida|sostenida",
      "Los programas tras el alta tienen un efecto motor ___.|mínimo|muy alto|duradero",
      "En el paso a secundaria se vigilan organización, ánimo y ___.|autonomía|dentición|marcha"
    ],
    tf: [
      "Si a los 2 años el niño prematuro corre y habla, ya no hace falta seguirlo.|F|Varias dificultades aparecen con la exigencia escolar.",
      "Preguntar a los padres cómo están es una intervención breve con sentido.|V",
      "El plazo de 45 días se cumple en todas las comunidades.|F|Es un objetivo acordado. El cumplimiento depende de cada comunidad.",
      "En los bebés más frágiles, el método canguro mostró efectos favorables a los 20 años.|V"
    ],
    q: [
      "A Leo, nacido con 27 semanas, le dan el alta a los 2 años porque va bien. ¿Qué revisión se pierde?|La de los 4–5 años|La del oído al nacer|La de los 3 meses corregidos|En ella se mira lo que va a pedir primaria.",
      "¿Cómo informar a unos padres de un bebé prematuro?|Aumenta el riesgo, no lo decide|Tendrá dificultades en la escuela con seguridad|Ya está fuera de todo peligro|Se propone verle en momentos concretos para ayudar pronto.",
      "Los resultados de Orton et al. (2024) invitan a…|Ajustar expectativas|Cerrar los programas tras el alta|Ofrecer solo ejercicio motor intenso|Mejora la cognición temprana, pero no se ha visto que lo motor dure.",
      "El centro de la atención temprana actual es…|La familia en su casa|La camilla de la consulta del centro|El aparato de estimulación|Se trabaja con las rutinas de cada día."
    ],
    inc: [
      "Sobre la atención temprana|Se dirige solo al niño|Tiene tres niveles de prevención|Incluye a la familia|También se dirige a su familia y a su entorno."
    ],
    seq: [
      "Calendario de seguimiento de Leo|Alta: audición y visión>3, 6 y 12 meses corregidos>24 meses corregidos>4–5 años>7–8 años>Paso a secundaria"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Neuropsicología Clínica Infantil · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Lo que llega al cerebro", cap: 3, pir: "alta", mods: [
  { t: "Alcohol",
    tip: "No se conoce una cantidad segura de alcohol en el embarazo. El trastorno del espectro alcohólico fetal afecta sobre todo a planificación, fluidez y flexibilidad, y la mayoría no tiene la cara típica. El niño entiende la norma y no la aplica: no es desafío. Se pregunta a la madre sin juzgar.",
    v: [
      "TEAF=Conjunto de efectos de la exposición prenatal al alcohol",
      "Síndrome alcohólico fetal=Forma con rasgos faciales y crecimiento reducido",
      "Teratógeno=Agente capaz de alterar el desarrollo del embrión o el feto",
      "Rasgo de los ojos=Aberturas cortas, propias del síndrome alcohólico fetal",
      "Rasgo del labio=Superior fino, con el surco hasta la nariz liso",
      "Kingdon=Halló más dificultad ejecutiva que en el TDAH",
      "Colom=Evaluó a menores y jóvenes adoptados de Rusia y Ucrania",
      "Apoyo útil en TEAF=Rutinas estables, instrucciones cortas y supervisión gradual"
    ],
    g: [
      "La mayoría de las personas con TEAF no tiene la ___ típica.|cara|memoria|edad",
      "El TEAF se confunde a menudo con el ___.|TDAH|mutismo|asma",
      "La cifra más alta de TEAF se da en la región ___ de la OMS.|europea|africana|americana",
      "La recomendación en el embarazo es ___ alcohol.|no beber|beber poco|beber solo vino como",
      "En el TEAF destacan las dificultades de planificación, fluidez y ___.|flexibilidad|audición|olfato"
    ],
    tf: [
      "Una copa de vino al día es segura a partir del tercer mes de embarazo.|F|No se conoce una cantidad segura en ningún momento.",
      "El alcohol atraviesa la placenta.|V",
      "Si un niño no tiene los rasgos faciales, se descarta un TEAF.|F|La mayoría no los tiene. Buscar solo la cara deja fuera a casi todos.",
      "Un diagnóstico puede cambiar la mirada de «no quiere» a «no puede aún».|V"
    ],
    q: [
      "Un niño adoptado entiende la norma, la repite y diez minutos después no la aplica. En un posible TEAF, esto se interpreta como…|Un fallo ejecutivo|Un desafío a los adultos|Una falta de cariño|Le cuesta llevar lo que sabe a lo que hace.",
      "En el estudio de Colom et al. (2021), el 50 % cumplía criterios de TEAF. ¿Se puede aplicar a todos los adoptados?|No, no era una muestra al azar|Sí, porque el porcentaje es muy alto|Sí, si vienen de Europa del Este|Eran personas que participaron en una evaluación.",
      "¿Cómo se pregunta por el alcohol en el embarazo?|A todas y sin juzgar|Solo si hay rasgos faciales claros|Solo a las madres jóvenes|La culpa aleja de la consulta.",
      "¿Qué combina el síndrome alcohólico fetal?|Cara, crecimiento y sistema nervioso|Sordera, cardiopatía y calcio bajo en sangre|Rigidez, temblor y ceguera|Es la forma más reconocible del TEAF."
    ],
    inc: [
      "Sobre el TEAF|Es más raro que la fenilcetonuria|Su perfil afecta a lo ejecutivo|Necesita rutinas estables|En la región europea se calculan unos 20 casos por cada 1.000 personas."
    ],
    seq: [],
    cls: [
      "¿Qué es más propio de…?|Rasgos faciales: ojos de abertura corta; surco liso; labio fino|Perfil cognitivo: mala planificación; poca flexibilidad; poca fluidez"
    ] },
  { t: "Fármacos y tóxicos",
    tip: "El valproato es el antiepiléptico con más riesgo para el feto y su efecto depende de la dosis. Aun así, nadie debe suspenderlo por su cuenta. La asociación del paracetamol con el autismo desapareció al comparar hermanos. Con el plomo no se conoce un umbral seguro.",
    v: [
      "Valproato=Antiepiléptico con mayor riesgo para el feto",
      "Estudio NEAD=Comparó el CI a los 6 años según el antiepiléptico materno",
      "Estudio MONEAD=Halló una función adaptativa similar con fármacos actuales",
      "Comparación entre hermanos=Diseño que controla lo que comparten las familias",
      "Ahlqvist=Analizó en Suecia el paracetamol en casi 2,5 millones de niños",
      "Plomo=Tóxico sin umbral seguro que se retiró de la gasolina",
      "Lanphear=Halló más pérdida de CI por unidad en niveles bajos de plomo",
      "Suspender por cuenta propia=Lo que nunca debe hacerse con un antiepiléptico"
    ],
    g: [
      "El efecto del valproato en el CI depende de la ___.|dosis|marca|hora",
      "La asociación del paracetamol con el autismo desaparecía al comparar ___.|hermanos|países|hospitales",
      "En el estudio NEAD, el CI medio con valproato era de ___.|97|60|120",
      "Con el plomo, la mayor pérdida de CI por unidad se da en los niveles ___.|bajos|altos|extremos",
      "Los cambios de medicación se planifican con neurología, mejor ___ del embarazo.|antes|al final|después"
    ],
    tf: [
      "El paracetamol en el embarazo causa autismo.|F|La pequeña asociación desaparece al comparar hermanos (Ahlqvist et al., 2024).",
      "Una crisis epiléptica también pone en peligro a la madre y al feto.|V",
      "Hay un nivel de plomo en sangre demostrado como seguro.|F|No se conoce un umbral seguro.",
      "Los efectos de cannabis o tabaco son difíciles de separar de la pobreza y otros consumos.|V"
    ],
    q: [
      "Una mujer que toma valproato quiere quedarse embarazada. ¿Qué se le aconseja?|Consultar antes con neurología|Dejarlo hoy mismo sin consultar|Mantenerlo sin comentarlo|El cambio se planifica: las crisis también suponen un riesgo.",
      "Un titular dice: «Un fármaco duplica el riesgo de TDAH». ¿Qué conviene mirar?|El riesgo absoluto|El prestigio del periódico|El número de lectores|También si comparan hermanos y qué riesgo tiene no tratar.",
      "¿Por qué comparar hermanos es tan útil?|Comparten familia y genes|Tienen siempre la misma edad y salud|Nacen en el mismo parto|Se controla lo que las familias tienen en común.",
      "Una embarazada tiene fiebre alta y teme tomar paracetamol. Lo sensato es…|Consultar y tomar la dosis mínima|Aguantar la fiebre hasta que baje sola|Tomarlo a diario por prevención|La fiebre alta sin tratar también tiene riesgos."
    ],
    inc: [
      "Sobre los antiepilépticos en el embarazo|Todos tienen el mismo riesgo que el valproato|El valproato aumenta las malformaciones|Lo importante es ajustar bien la dosis|En el NEAD, los demás fármacos dieron CI medios más altos."
    ],
    seq: [],
    cls: [
      "¿Qué dicen los datos?|Riesgo bien establecido: valproato; plomo; alcohol|Asociación que no se sostuvo entre hermanos: paracetamol"
    ] },
  { t: "Infecciones, hierro y yodo",
    tip: "El citomegalovirus es la infección congénita más frecuente y puede causar sordera meses después, aunque el bebé nazca sin síntomas. El hierro y el yodo son necesarios para el cerebro. El déficit grave de yodo es una causa evitable de discapacidad intelectual; el leve está en debate.",
    v: [
      "CMV congénito=Infección prenatal que puede causar sordera tardía",
      "Zika=Infección ligada a la microcefalia",
      "Rubéola congénita=Casi ha desaparecido gracias a la vacunación",
      "Hierro=Interviene en la mielina y en los neurotransmisores",
      "Yodo=Necesario para fabricar la hormona tiroidea",
      "Déficit grave de yodo=Causa clásica y evitable de discapacidad intelectual",
      "Sal yodada=Modo sencillo de cubrir una necesidad del cerebro",
      "Troller-Renfree=Estudió el efecto de dar dinero a familias con pocos ingresos"
    ],
    g: [
      "El CMV congénito afecta a cerca del ___ de los recién nacidos.|0,7 %|7 %|25 %",
      "La secuela más típica del CMV es la ___.|sordera|ceguera|epilepsia",
      "Solo el ___ de los infectados por CMV tiene síntomas al nacer.|12,7 %|60 %|95 %",
      "La anemia del lactante por falta de ___ se asocia a diferencias cognitivas duraderas.|hierro|calcio|sodio",
      "En el ensayo de ayudas económicas, a los 4 años ___ diferencias en las medidas principales.|no había|había grandes|se duplicaron las"
    ],
    tf: [
      "Si un bebé con CMV pasa el cribado auditivo al nacer, no hace falta repetirlo.|F|La sordera puede aparecer meses o años después.",
      "El déficit grave de yodo daña el desarrollo del cerebro.|V",
      "La actividad cerebral vista al año con las ayudas económicas se confirmó a los 4 años.|F|A los 4 años no había diferencias en las medidas principales.",
      "Prevenir la anemia del lactante es más eficaz que corregirla tarde.|V"
    ],
    q: [
      "Un bebé con CMV congénito nace sin síntomas. ¿Qué seguimiento necesita?|Repetir la audiometría|Ninguno, porque está sano|Dieta sin fenilalanina de por vida|El 13,5 % de los que nacen sin síntomas tiene secuelas permanentes.",
      "¿Qué está en debate sobre el yodo?|El efecto del déficit leve|El efecto del déficit grave|Su papel en la hormona tiroidea|Varias cohortes dan resultados distintos y faltan ensayos.",
      "Una noticia de 2022 decía que dar dinero cambia el cerebro del bebé. ¿Qué falta contar?|El resultado a los 4 años|El sexo de los bebés|El precio del aparato de EEG utilizado|En 2026 se publicó que no había diferencias en las medidas principales.",
      "¿Qué infección se asocia a microcefalia?|Zika|Gripe estacional|Varicela del adulto|El virus del zika puede dañar al feto."
    ],
    inc: [
      "Sobre las infecciones congénitas|Todas dan síntomas al nacer|La toxoplasmosis puede dañar al feto|La vacuna protege de la rubéola|La mayoría de los bebés con CMV nace sin síntomas."
    ],
    seq: [],
    cls: [
      "Infección o carencia|Infección: CMV; zika; toxoplasmosis|Carencia: hierro; yodo"
    ] },
  { t: "Metabolismo y prueba del talón",
    tip: "La prueba del talón busca enfermedades en las que actuar pronto cambia algo. En la fenilcetonuria falta la enzima que transforma la fenilalanina: la dieta controla, no cura, y es de por vida. Aun tratada, puede quedar debilidad ejecutiva. Un cribado positivo hay que confirmarlo.",
    v: [
      "Fenilcetonuria=Falta de la enzima que procesa la fenilalanina",
      "Cribado neonatal=Búsqueda de enfermedades tratables en recién nacidos",
      "Falso positivo=Prueba alterada en alguien que no tiene la enfermedad",
      "Hipotiroidismo congénito=Causa tratable de discapacidad intelectual",
      "Levotiroxina=Tratamiento del hipotiroidismo congénito",
      "DeRoche y Welsh=Hallaron más diferencias ejecutivas que de inteligencia",
      "Dieta de por vida=Tratamiento que controla la fenilcetonuria",
      "Buen cribado=Prueba fiable para una enfermedad en la que actuar pronto cambia algo"
    ],
    g: [
      "En la fenilcetonuria se acumula la ___.|fenilalanina|glucosa|tiroxina",
      "En la fenilcetonuria tratada, la mayor diferencia se halló en ___.|flexibilidad|audición|visión",
      "En 2026, la cartera común española amplió el cribado a ___ enfermedades.|21|7|60",
      "El hipotiroidismo congénito se trata con ___.|levotiroxina|dieta|valproato",
      "Un cribado positivo obliga a ___.|confirmar|operar|repetir el parto"
    ],
    tf: [
      "La fenilcetonuria se cura con la dieta.|F|Se controla. La dieta se mantiene de por vida.",
      "El número de enfermedades cribadas puede variar entre comunidades.|V",
      "Un cribado positivo equivale a un diagnóstico.|F|Hay que confirmarlo. Muchas veces la segunda prueba sale normal.",
      "En el embarazo, una mujer con fenilcetonuria necesita un cuidado especial de la dieta.|V"
    ],
    q: [
      "Llaman a unos padres por un resultado alterado en la prueba del talón. ¿Qué se les dice?|Qué falta por confirmar|Que su hijo tiene ya la enfermedad|Que es un error sin importancia|Qué se ha visto, qué falta por saber y cuándo se sabrá.",
      "Un adolescente con fenilcetonuria bien tratada tiene CI medio, pero le cuesta cambiar de estrategia. Esto…|Es compatible con su perfil|Descarta la fenilcetonuria por completo|Indica una lesión cerebral nueva|La función ejecutiva puede afectarse aun con tratamiento.",
      "¿Por qué no se criban todas las enfermedades?|Actuar pronto debe servir|El papel absorbente solo admite una muestra|La ley lo prohíbe|También hace falta que la prueba sea fiable y la enfermedad, importante.",
      "Un joven con fenilcetonuria quiere dejar la dieta a los 16 años. ¿Qué se le explica?|Que es de por vida|Que ya no la necesita|Que basta con seguirla en invierno|También en la adolescencia, cuando más cuesta."
    ],
    inc: [
      "Sobre el cribado neonatal|Sustituye a la confirmación diagnóstica|Se hace en los primeros días de vida|Usa gotas de sangre en papel|Un positivo siempre debe confirmarse."
    ],
    seq: [],
    cls: [
      "Dos causas tratables|Fenilcetonuria: dieta de por vida; se acumula fenilalanina|Hipotiroidismo congénito: levotiroxina; falta hormona tiroidea"
    ] }
] },
{ n: 10, t: "Síndromes con nombre", cap: 3, pir: "alta", mods: [
  { t: "Del gen a la conducta",
    tip: "Un fenotipo conductual describe lo más probable en un síndrome, no a una persona. Un punto fuerte es relativo: mejor que sus otras capacidades, no por encima de su edad. Conviene seguir trayectorias. Conocer el síndrome sirve para vigilar la salud y apoyar, no para fijar límites.",
    v: [
      "Fenotipo conductual=Conductas y capacidades más probables en un síndrome",
      "Punto fuerte relativo=Mejor que sus otras capacidades, no que los de su edad",
      "Comparación por edad mental=Alternativa a comparar solo por años cumplidos",
      "Seguir la trayectoria=Ver qué crece deprisa, qué despacio y qué se frena",
      "Consejo genético=Información para planificar futuros embarazos",
      "Vigilancia médica=Revisar corazón, tiroides, audición o epilepsia",
      "Del gen a la conducta=Camino con proteínas, células, redes y experiencias",
      "Uso erróneo del síndrome=Decidir de antemano lo que alguien no podrá hacer"
    ],
    g: [
      "La palabra clave de un fenotipo conductual es «___».|probable|seguro|exclusivo",
      "El punto fuerte de un perfil se compara con sus ___ capacidades.|otras|futuras|perdidas",
      "Se empieza a enseñar por el canal que ___ funciona.|mejor|peor|menos",
      "Karmiloff-Smith propone mirar la ___.|trayectoria|etiqueta|apariencia",
      "Entre el gen y la conducta hay ___ pasos.|muchos|dos|cero"
    ],
    tf: [
      "Todas las personas con un mismo síndrome tienen el mismo perfil.|F|El fenotipo conductual describe probabilidades.",
      "Conocer el síndrome ayuda a anticipar problemas médicos.|V",
      "Un punto fuerte en un perfil significa que supera a los niños de su edad.|F|Es relativo: casi siempre sigue por debajo de lo esperado para la edad.",
      "Conocer el diagnóstico permite el contacto con otras familias.|V"
    ],
    q: [
      "Un orientador dice: «Tiene síndrome de Down, así que no aprenderá a leer». ¿Qué error comete?|Usa el síndrome como límite|Confunde retraso con regresión|Olvida la edad corregida|El perfil sirve para apoyar, no para decidir lo que no podrá hacer.",
      "Comparar a una niña de 10 años con síndrome de Down solo con las de su edad…|Aporta poca información|Es la única comparación válida|Muestra bien sus puntos fuertes|Saldrá baja en todo. Mejor su edad mental y su trayectoria.",
      "¿Para qué sirve saber que un niño tiene un síndrome concreto?|Vigilar su salud|Fijar su nota máxima|Evitar evaluarle más adelante|También para elegir apoyos y ofrecer consejo genético.",
      "Dos hermanas con el mismo síndrome tienen perfiles distintos. Esto…|Es esperable|Indica un error del laboratorio|Descarta la causa genética|Experiencias, familia y otros genes cambian el resultado."
    ],
    inc: [
      "Sobre los perfiles de los síndromes|Predicen con exactitud a cada persona|Orientan los apoyos|Se interpretan de forma relativa|Describen probabilidades, no destinos."
    ],
    seq: [],
    cls: [] },
  { t: "Down y X frágil",
    tip: "El síndrome de Down es la causa genética más frecuente de discapacidad intelectual; el X frágil, la hereditaria más frecuente. En Down cuesta el lenguaje expresivo y la memoria verbal a corto plazo. En X frágil, la atención, la inhibición y el cálculo, con ansiedad social.",
    v: [
      "Trisomía 21=Tres copias de un cromosoma, propias del síndrome de Down",
      "FMR1=Gen que se silencia en el síndrome X frágil",
      "Mutación completa=Más de 200 repeticiones del triplete CGG",
      "Premutación=Entre 55 y 200 repeticiones, con riesgos en la edad adulta",
      "FXTAS=Cuadro de temblor y ataxia en edades avanzadas",
      "Dificultad típica en Down=Lenguaje expresivo y memoria verbal a corto plazo",
      "Punto relativo en Down=Memoria visoespacial e interacción social",
      "Dificultad típica en X frágil=Inhibición, cálculo, atención y ansiedad social"
    ],
    g: [
      "El síndrome de Down es la causa ___ más frecuente de discapacidad intelectual.|genética|hereditaria|infecciosa",
      "El X frágil es la causa ___ más frecuente de discapacidad intelectual.|hereditaria|tóxica|perinatal",
      "En el X frágil se repite en exceso el triplete ___.|CGG|ATG|TTA",
      "En el síndrome de Down conviene apoyar la palabra con ___.|signos|gritos|silencio",
      "En la vida adulta, el síndrome de Down tiene un riesgo muy alto de ___.|Alzheimer|sordera súbita|FXTAS"
    ],
    tf: [
      "La mayoría de las trisomías 21 se heredan de los padres.|F|La mayoría no se heredan. La causa heredada más frecuente es el X frágil.",
      "En las mujeres, el X frágil suele ser más leve.|V",
      "A un niño con X frágil hay que obligarle a mirar a los ojos.|F|Aumenta su ansiedad. Se enseña de reojo, sin presión directa.",
      "Un empeoramiento de la atención en el síndrome de Down puede deberse a apnea del sueño.|V"
    ],
    q: [
      "Un niño evita la mirada, es muy inquieto, tiene ansiedad social y su madre tuvo una insuficiencia ovárica temprana. Se piensa en…|X frágil|Síndrome de Down|Síndrome de Williams|La premutación en la madre puede explicar su insuficiencia ovárica.",
      "¿Qué apoyo encaja mejor con el perfil del síndrome de Down?|Apoyo visual|Explicaciones orales largas|Dictados de números cada vez más largos|La memoria verbal a corto plazo es un punto débil.",
      "¿Por qué el diagnóstico de X frágil informa a toda la familia?|Se hereda|Se contagia entre hermanos|Aparece solo en la edad adulta|La premutación tiene riesgos propios para otros familiares.",
      "¿Cuántas repeticiones definen la mutación completa del X frágil?|Más de 200|Entre 55 y 200|Menos de 55|Por encima de 200, el gen FMR1 se silencia."
    ],
    inc: [
      "Sobre el síndrome de Down|Su memoria verbal a corto plazo es un punto fuerte|Hay que vigilar tiroides y audición|La lectura temprana puede ayudar|Es un punto débil. Lo visoespacial es relativamente mejor."
    ],
    seq: [],
    cls: [
      "Down o X frágil|Down: tres copias del 21; apoyo visual y signos; vigilar apnea|X frágil: gen FMR1; evitación de la mirada; ansiedad social"
    ] },
  { t: "Williams y 22q11",
    tip: "Williams y 22q11 comparten la debilidad visoespacial. Los separa lo social: expansivo en Williams, a menudo retraído en 22q11. En Williams, sociable no quiere decir con amigos, y el lenguaje es un punto fuerte relativo. En 22q11 se vigila la salud mental sin asustar.",
    v: [
      "7q11.23=Región perdida en el síndrome de Williams",
      "22q11.2=Región perdida en el síndrome de DiGeorge o velocardiofacial",
      "Elastina=Proteína cuyo gen falta en el síndrome de Williams",
      "Estenosis aórtica supravalvular=Problema vascular típico del síndrome de Williams",
      "Dificultad típica en Williams=Construcción visoespacial, cálculo y miedos concretos",
      "Punto relativo en 22q11=Lectura mecánica y memoria verbal repetitiva",
      "Señales médicas de 22q11=Cardiopatía, voz nasal, calcio bajo e infecciones",
      "Meta clínica en Williams=Aprender a distinguir conocidos de desconocidos"
    ],
    g: [
      "En el síndrome de Williams se pierde un fragmento del cromosoma ___.|7|22|15",
      "En 22q11, el trato social suele ser más ___.|retraído|expansivo|teatral",
      "Schneider et al. (2014) hallaron un trastorno psicótico en el ___ de los mayores de 25 años con 22q11.|41 %|4 %|90 %",
      "Con 22q11 conviene evitar el consumo de ___.|cannabis|gluten|leche",
      "Williams y 22q11 comparten la debilidad ___.|visoespacial|auditiva|motora gruesa"
    ],
    tf: [
      "En el síndrome de Williams el lenguaje está intacto.|F|Es un punto fuerte relativo: hay inicio tardío y fallos en gramática y uso social.",
      "A muchas personas con Williams les cuesta mantener amistades.|V",
      "La cifra de psicosis en 22q11 es la probabilidad exacta de cada paciente.|F|Procede de centros especializados y puede ser más alta que la real.",
      "El síndrome 22q11.2 es muy variable de una persona a otra.|V"
    ],
    q: [
      "Una niña saluda a todos, cuenta historias con mucha entonación y dibuja una casa con las piezas sueltas. Es compatible con…|Williams|Turner|22q11.2|Fuerte en lo verbal y social, débil en la construcción visoespacial.",
      "Un chico con cardiopatía operada, voz nasal y dificultades en matemáticas está cada vez más aislado. ¿Qué se estudia?|22q11.2|Angelman|Síndrome de Down|Es la asociación clásica. También se vigila su salud mental.",
      "¿Cómo se habla del riesgo de psicosis en 22q11 con la familia?|Vigilar sin asustar|Anunciar que ocurrirá en la edad adulta|Callarlo para no preocupar|Se pregunta por ánimo, aislamiento o experiencias raras y se consulta pronto.",
      "¿Por qué la sociabilidad en Williams puede ser un riesgo?|Confían en desconocidos|Imitan los tics de otros|Rechazan cualquier contacto|Hay más riesgo de abuso y también de soledad."
    ],
    inc: [
      "Sobre Williams y 22q11|En ambos el dibujo y la copia son puntos fuertes|Williams implica al gen de la elastina|En 22q11 el TDAH es frecuente|Los dos tienen debilidad visoespacial."
    ],
    seq: [],
    cls: [
      "Williams o 22q11|Williams: cromosoma 7; muy sociable; elastina|22q11: voz nasal; calcio bajo; más retraído"
    ] },
  { t: "Otros perfiles que conviene reconocer",
    tip: "Turner se asocia a dificultad visoespacial y de cálculo; Klinefelter, a lenguaje y lectura. En Rett hay regresión con pérdida del uso de las manos. En Angelman falta la función de la copia materna y en Prader-Willi, la paterna: es la impronta genómica.",
    v: [
      "Síndrome de Turner=Cariotipo 45,X con dificultad visoespacial y de cálculo",
      "Síndrome de Klinefelter=Cariotipo 47,XXY con dificultad de lenguaje y lectura",
      "Síndrome de Rett=Regresión con pérdida del uso de las manos",
      "MECP2=Gen implicado en la mayoría de los casos de Rett",
      "Impronta genómica=El gen funciona según de qué progenitor venga",
      "Síndrome de Angelman=Habla muy escasa, marcha inestable y risa frecuente",
      "Síndrome de Prader-Willi=Poco tono al nacer y, después, hambre que no se sacia",
      "Neurofibromatosis tipo 1=Manchas café con leche y riesgo de glioma óptico"
    ],
    g: [
      "En el síndrome de Angelman falta la función de la copia ___.|materna|paterna|sexual",
      "En el síndrome de Prader-Willi falta la función de la copia ___.|paterna|materna|mitocondrial",
      "Angelman y Prader-Willi implican la misma región del cromosoma ___.|15|7|21",
      "En la neurofibromatosis tipo 1 hay que revisar la ___.|vista|voz|piel del pie",
      "El diagnóstico del síndrome de Rett es ___.|clínico|radiológico|escolar"
    ],
    tf: [
      "El cariotipo XYY predispone al crimen.|F|Es una leyenda falsa. La variabilidad es enorme.",
      "Controlar el acceso a la comida en Prader-Willi es una medida de protección.|V",
      "La trofinetida cura el síndrome de Rett.|F|Mejora los síntomas de forma modesta. No es una cura.",
      "Las personas con Angelman entienden mucho más de lo que dicen.|V"
    ],
    q: [
      "Una niña de 18 meses deja de usar las manos y de decir palabras, y se las frota sin parar. Hace pensar en…|Rett|Turner|Prader-Willi|Es una regresión con movimientos repetitivos de manos.",
      "Un niño que de bebé mamaba mal busca ahora comida sin parar y tiene rabietas. ¿Qué síndrome encaja?|Prader-Willi|Angelman|Klinefelter|El bajo tono inicial y el hambre que no se sacia son típicos.",
      "Una niña con CI verbal habitual falla en tareas visoespaciales, cálculo y función ejecutiva. Se piensa en…|Turner|Klinefelter|Rett|El cariotipo es 45,X.",
      "¿Qué ilustran Angelman y Prader-Willi?|La impronta genómica|El efecto de un tóxico en el embarazo|La plasticidad del cerebro infantil|La misma región con efectos distintos según el progenitor."
    ],
    inc: [
      "Sobre los cromosomas sexuales|Los estrógenos normalizan el perfil cognitivo en Turner|Muchos casos de Klinefelter no se diagnostican|La trisomía X es muy variable|En Turner, el tratamiento no modificó mucho el perfil cognitivo adulto."
    ],
    seq: [],
    cls: [
      "¿Angelman o Prader-Willi?|Angelman: falta la copia materna; risa frecuente; habla muy escasa|Prader-Willi: falta la copia paterna; hambre que no se sacia; bajo tono al nacer"
    ] }
] },
{ n: 11, t: "Discapacidad intelectual y lenguaje", cap: 4, pir: "alta", mods: [
  { t: "Qué es la discapacidad intelectual",
    tip: "La discapacidad intelectual exige tres condiciones: limitación intelectual, limitación adaptativa e inicio en el desarrollo. La gravedad se decide por lo adaptativo, no por el CI. Ante un cambio de conducta se busca primero dolor, enfermedad o miedo: lo contrario es ensombrecimiento diagnóstico.",
    v: [
      "Conducta adaptativa=Habilidades conceptuales, sociales y prácticas de cada día",
      "Retraso global del desarrollo=Etiqueta provisional antes de los 5 años",
      "Ensombrecimiento diagnóstico=Atribuir todo síntoma a la discapacidad ya conocida",
      "AAIDD=Asociación que describe la intensidad de los apoyos necesarios",
      "Gravedad según el DSM-5-TR=Se fija por el funcionamiento adaptativo",
      "CI en torno a 70=Orienta el criterio intelectual, con su margen de error",
      "Prevalencia=Alrededor de 1 de cada 100 personas",
      "Inicio en el desarrollo=Tercera condición del diagnóstico"
    ],
    g: [
      "La gravedad de la discapacidad intelectual depende del funcionamiento ___.|adaptativo|motor|sensorial",
      "El retraso global del desarrollo se usa antes de los ___ años.|5|12|18",
      "La conducta adaptativa tiene tres ámbitos: conceptual, social y ___.|práctico|musical|genético",
      "La AAIDD clasifica la intensidad de los ___.|apoyos|síntomas|fármacos",
      "El término «___ mental» ha quedado fuera de las clasificaciones.|retraso|salud|cálculo"
    ],
    tf: [
      "Un CI de 68 basta para diagnosticar una discapacidad intelectual.|F|También hacen falta limitaciones adaptativas e inicio en el desarrollo.",
      "El retraso global del desarrollo es una etiqueta que hay que revisar.|V",
      "Los niveles leve y moderado se fijan por franjas de CI en el DSM-5-TR.|F|Se fijan por el funcionamiento adaptativo.",
      "Un cambio de conducta puede ser la señal de un dolor.|V"
    ],
    q: [
      "Un hombre con CI de 68 trabaja, viaja solo y lleva su casa. ¿Tiene discapacidad intelectual?|No, falta el criterio adaptativo|Sí, porque su CI está por debajo de 70|Sí, pero de grado leve|Las tres condiciones deben darse a la vez.",
      "Omar, con discapacidad moderada, empieza a golpearse la mejilla. ¿Qué se hace primero?|Buscar dolor|Subir la medicación|Atribuirlo a su discapacidad|Tenía una muela infectada.",
      "Una niña de 3 años tiene retraso en varias áreas y no se la puede evaluar de forma fiable. Se habla de…|Retraso global del desarrollo|Discapacidad intelectual moderada|Trastorno del desarrollo del lenguaje|Es provisional y hay que revisarla.",
      "«Es por su discapacidad» ante cualquier síntoma nuevo es un ejemplo de…|Ensombrecimiento diagnóstico|Regla de convergencia|Conducta adaptativa|Puede dejar sin tratar una enfermedad."
    ],
    inc: [
      "Sobre la discapacidad intelectual|Se define solo con un test de inteligencia|Afecta a cerca de 1 de cada 100 personas|Empieza durante el desarrollo|También exige limitaciones en la conducta adaptativa."
    ],
    seq: [],
    cls: [
      "Los tres ámbitos adaptativos|Conceptual: leer; usar números|Social: hacer amigos; comprender normas|Práctico: vestirse; preparar la comida"
    ] },
  { t: "Buscar la causa",
    tip: "Buscar la causa sirve para vigilar la salud, tratar en unas pocas causas, dar consejo genético y dejar de culparse. El exoma encuentra una causa en el 36 % de los trastornos del neurodesarrollo. Puede no hallar nada o dar una variante de significado incierto.",
    v: [
      "Exoma=Parte del genoma con instrucciones para fabricar proteínas",
      "Variante de significado incierto=Hallazgo genético del que hoy no se sabe si importa",
      "Causa prenatal=Alteraciones genéticas, alcohol, infecciones o malformaciones",
      "Causa perinatal=Asfixia, gran prematuridad o infección grave",
      "Causa posnatal=Meningitis, traumatismo, plomo o privación extrema",
      "Array=Prueba genética que se pedía primero y encuentra menos causas",
      "Srivastava=Comparó el rendimiento del exoma y del array",
      "Candidato a estudio genético=Retraso en varias áreas, rasgos físicos, regresión o epilepsia"
    ],
    g: [
      "El exoma encuentra una causa en el ___ de los trastornos del neurodesarrollo.|36 %|5 %|95 %",
      "Si hay otros signos asociados, el rendimiento del exoma ___.|sube|baja|se anula",
      "Una meningitis en la infancia es una causa ___.|posnatal|prenatal|perinatal",
      "Un resultado genético puede informar sobre otros ___.|familiares|vecinos|profesores",
      "El array hallaba una causa en el ___ de los casos.|15–20 %|50–60 %|1–2 %"
    ],
    tf: [
      "Si el exoma no encuentra nada, se descarta una causa genética.|F|Puede haberla sin que hoy se detecte.",
      "Conocer la causa puede ayudar a la familia a dejar de culparse.|V",
      "Saber qué gen está alterado suele cambiar lo que el niño necesita en clase.|F|Rara vez lo cambia. Sirve para salud, consejo genético e información.",
      "Algunos síndromes exigen vigilar el corazón, el riñón o la audición.|V"
    ],
    q: [
      "El informe genético dice «variante de significado incierto». ¿Cómo se explica?|Hoy no se sabe si importa|Se ha confirmado la causa del trastorno|La prueba se hizo mal|Puede aclararse con el tiempo.",
      "¿A quién conviene proponer antes un estudio genético?|Retraso en varias áreas y epilepsia|Dificultad con la ortografía en primaria|Nerviosismo en los exámenes|También si hay rasgos físicos particulares, regresión o varios casos.",
      "Una asfixia en el parto que deja una discapacidad es una causa…|Perinatal|Prenatal|Posnatal|Ocurre alrededor del nacimiento.",
      "¿Qué debe saber la familia antes de la prueba?|Que puede no aclarar nada|Que dará siempre una respuesta|Que cambiará el apoyo en clase|También que puede dar información sobre otros familiares."
    ],
    inc: [
      "Sobre buscar la causa|Es inútil si no existe curación|Permite el consejo genético|Facilita encontrar a otras familias|También orienta la vigilancia médica y termina la búsqueda."
    ],
    seq: [],
    cls: [
      "¿Cuándo actuó la causa?|Prenatal: alcohol; alteración genética|Perinatal: asfixia; gran prematuridad|Posnatal: meningitis; plomo; traumatismo"
    ] },
  { t: "El trastorno del desarrollo del lenguaje",
    tip: "El trastorno del desarrollo del lenguaje es persistente, afecta a la vida diaria y no se explica por otra condición. No exige un CI no verbal alto. Afecta al 7,58 % de los niños de 4–5 años y pasa inadvertido. Antes que nada, audiometría.",
    v: [
      "TDL=Trastorno del lenguaje persistente sin causa conocida que lo explique",
      "TEL=Nombre anterior del trastorno del desarrollo del lenguaje",
      "Pseudopalabra=Palabra inventada cuya repetición exige memoria fonológica",
      "Mutismo selectivo=Habla con normalidad en casa, pero no en otros lugares",
      "Landau-Kleffner=Pérdida de la comprensión con actividad epiléptica al dormir",
      "Trastorno de los sonidos=Pronuncia mal, pero entiende y construye bien",
      "Trastorno del lenguaje asociado=Se usa si hay autismo, discapacidad intelectual o lesión",
      "Bishop=Coordinó el consenso de 57 expertos de 2017"
    ],
    g: [
      "El TDL afecta al ___ de los niños de 4–5 años.|7,58 %|0,75 %|25 %",
      "En castellano, una pista de TDL es omitir ___.|artículos|sustantivos comunes|nombres propios",
      "Ante cualquier retraso del lenguaje, la primera prueba es la ___.|audiometría|resonancia|WISC-V",
      "En el estudio de Norbury, el ___ de los afectados no alcanzó el progreso escolar esperado.|88 %|10 %|35 %",
      "En Landau-Kleffner, el niño hablaba y ___ la comprensión.|pierde|mejora|finge"
    ],
    tf: [
      "Para diagnosticar un TDL se exige un CI no verbal de 85 o más.|F|El consenso de 2017 no exige un CI alto ni una discrepancia.",
      "Un niño puede tener a la vez TDL y TDAH.|V",
      "El mutismo selectivo es una falta de conocimiento del lenguaje.|F|El lenguaje está conservado: habla con normalidad en casa.",
      "Repetir frases y pseudopalabras ayuda a detectar un TDL.|V"
    ],
    q: [
      "Irene, de 7 años, dice «niño da caramelo» e imita a sus compañeras cuando la maestra explica. Oye bien. Se sospecha…|TDL|Mutismo selectivo|Trastorno de los sonidos del habla|Fallan la expresión y la comprensión, con repercusión en clase.",
      "Un niño de 5 años que hablaba bien deja de entender lo que se le dice. ¿Qué hay que descartar?|Landau-Kleffner|Un hablante tardío|Un TDL de inicio en la escuela|Es una pérdida del lenguaje: se estudia la actividad epiléptica al dormir.",
      "Una niña no habla nunca en el colegio y en casa no para. Encaja con…|Mutismo selectivo|TDL|Autismo|Depende del lugar y el lenguaje está conservado.",
      "Un niño autista tiene además dificultades de gramática. Se dice…|Trastorno del lenguaje asociado a autismo|Trastorno del desarrollo del lenguaje sin causa|Mutismo selectivo con rasgos autistas|Hay una condición conocida que lo acompaña."
    ],
    inc: [
      "Sobre el TDL|Es un trastorno muy raro|Puede confundirse con despiste|Sustituye al término TEL|Es más frecuente de lo que se cree: unos dos niños por clase con un trastorno del lenguaje."
    ],
    seq: [],
    cls: [
      "¿Cuál es la pista?|Pérdida auditiva: audiometría alterada|Bilingüismo: errores en una sola lengua|Landau-Kleffner: pierde lo que sabía; epilepsia al dormir"
    ] },
  { t: "Qué ayuda",
    tip: "Las intervenciones en el lenguaje tienen un efecto real y modesto. Funcionan mejor las metas útiles, las muchas repeticiones en situaciones reales y la reformulación. La comunicación aumentativa no frena el habla. En la discapacidad intelectual: materiales acordes a la edad y autodeterminación.",
    v: [
      "Reformulación=Devolver la frase del niño ya completa, sin corregirle",
      "Comunicación aumentativa=Signos, pictogramas, tableros o dispositivos con voz",
      "Autodeterminación=Capacidad y oportunidad de decidir sobre la propia vida",
      "Lectura fácil=Textos adaptados para que se comprendan mejor",
      "Apoyo conductual positivo=Pregunta qué comunica una conducta y enseña otra vía",
      "Donolato=Halló un efecto pequeño de las intervenciones orales",
      "Educación afectivo-sexual=Protege frente al abuso",
      "Participar=Objetivo que ordena los demás apoyos"
    ],
    g: [
      "Las intervenciones orales en el lenguaje tienen un efecto ___.|pequeño|nulo|enorme",
      "Tras una pregunta, conviene esperar ___ segundos antes de repetir.|diez|sesenta|cero",
      "Los materiales se adaptan a la ___ de la persona, no a su nivel.|edad|letra|talla",
      "Los apoyos se retiran ___.|poco a poco|de golpe|nunca",
      "La comunicación aumentativa no ___ el habla.|frena|acompaña|facilita"
    ],
    tf: [
      "La comunicación aumentativa solo se ofrece si el niño demuestra capacidades previas.|F|No hay que ganársela: se ofrece cuanto antes.",
      "Se aprende a decidir decidiendo.|V",
      "A un chico de 15 años con discapacidad le convienen materiales de infantil.|F|Se adapta la dificultad, pero respetando su edad.",
      "Una conducta difícil puede ser una forma de comunicar algo.|V"
    ],
    q: [
      "Un niño dice: «Yo comido pan». ¿Qué respuesta le ayuda más?|«Sí, tú has comido pan»|«Así no se dice, repítelo bien»|«Hasta que no lo digas bien, no»|Es una reformulación: devuelve la frase completa sin corregir.",
      "Unos padres temen que un tablero con imágenes frene el habla de su hija. ¿Qué se les dice?|Que no la frena|Que esperen hasta los 6 años para usarlo|Que lo usen solo en consulta|Reduce la frustración y permite participar.",
      "Un joven con discapacidad intelectual va a aprender a coger el autobús. ¿Dónde se practica?|En el autobús|En un simulador de ordenador|En una ficha de papel en clase|Se practica en el lugar donde se va a usar.",
      "¿Cómo se comunica a la familia el efecto de la logopedia en el TDL?|Ayuda, sin borrar la dificultad|Corrige el trastorno por completo en meses|No merece la pena intentarlo|El efecto medio es de 0,27: real y modesto."
    ],
    inc: [
      "Sobre los apoyos en discapacidad intelectual|La educación afectivo-sexual aumenta el abuso|Se enseña por pasos|Conviene ofrecer elecciones reales|Al contrario, protege frente al abuso."
    ],
    seq: [],
    cls: [
      "¿Ayuda o no ayuda?|Ayuda: reformular; esperar diez segundos; apoyo visual|No ayuda: corregir cada error; repetir deprisa; trabajar solo en el despacho"
    ] }
] },
{ n: 12, t: "TDAH, movimiento y tics", cap: 4, pir: "alta", mods: [
  { t: "El perfil del TDAH: ni uno ni igual",
    tip: "No hay un perfil único del TDAH. Los déficits ejecutivos son de tamaño medio, ni necesarios ni suficientes. Hay varios caminos: ejecutivo, aversión a la demora, variabilidad y activación. La desconexión cognitiva es un concepto de investigación, no un diagnóstico.",
    v: [
      "Heterogeneidad=Variedad de perfiles dentro del mismo diagnóstico",
      "Aversión a la demora=Preferencia fuerte por lo inmediato para evitar la espera",
      "Variabilidad=Un minuto lo hace perfecto y al siguiente falla",
      "Vía de la activación=Se apaga con lo monótono y rinde con lo nuevo",
      "Erik Willcutt=Concluyó que lo ejecutivo no es necesario ni suficiente",
      "Kofler=Con tareas exigentes halló alguna función afectada en el 89 %",
      "Desconexión cognitiva=Lentitud y ensoñación, concepto aún en investigación",
      "Demontis=Identificó 27 regiones del genoma asociadas al TDAH"
    ],
    g: [
      "Las diferencias ejecutivas en el TDAH son de tamaño ___.|medio|enorme|nulo",
      "En Kofler et al. (2019), la función más afectada fue la memoria de ___.|trabajo|los hechos|largo plazo",
      "El síndrome de desconexión cognitiva se llamaba antes ___ cognitivo lento.|tempo|perfil|umbral",
      "Cada región genética asociada al TDAH tiene un efecto ___.|diminuto|decisivo|protector",
      "Willcutt reunió ___ estudios.|83|8|830"
    ],
    tf: [
      "Todos los niños con TDAH tienen un déficit ejecutivo en los tests.|F|Muchos rinden dentro de lo esperado: no es necesario ni suficiente.",
      "Dos niños con TDAH pueden tener perfiles cognitivos muy distintos.|V",
      "Se ha encontrado el gen del TDAH.|F|Hay 27 regiones asociadas, cada una con un efecto diminuto.",
      "Antes de hablar de desconexión cognitiva hay que descartar falta de sueño y ausencias.|V"
    ],
    q: [
      "Un niño con TDAH hace perfecta una ficha el lunes y falla todo el martes. ¿Qué vía lo describe?|Variabilidad|Aversión a la demora|Falta de voluntad|No usar el buen día como prueba de que «cuando quiere, puede».",
      "Marcos prefiere un cromo ahora a cinco mañana y no soporta las colas. Se piensa en…|Aversión a la demora|Vía de la activación|Desconexión cognitiva|Elige lo inmediato porque esperar le resulta insoportable.",
      "Un niño con TDAH rinde bien en todos los tests ejecutivos. Esto…|Es compatible con el TDAH|Descarta el TDAH por completo|Confirma que finge en clase|Los dos grupos se solapan mucho.",
      "¿Por qué Willcutt y Kofler dan cifras tan distintas?|Cambian las tareas y los cortes|Uno estudió a adultos y el otro a bebés|Uno de los dos inventó los datos|Los dos coinciden en que no hay un perfil único."
    ],
    inc: [
      "Sobre la desconexión cognitiva|Es un diagnóstico oficial|Se describe como lentitud y ensoñación|Obliga a descartar tristeza|Es un concepto de investigación."
    ],
    seq: [],
    cls: [
      "¿Qué vía es?|Ejecutiva: pierde el hilo; olvida los pasos|Demora: elige lo inmediato; no soporta esperar|Activación: se apaga con lo monótono; rinde con lo nuevo"
    ] },
  { t: "Tests: qué aportan y qué no",
    tip: "El diagnóstico del TDAH es clínico: ningún test lo confirma. El QbTest tiene una sensibilidad de 0,78 y una especificidad de 0,70. Rendir bien uno a uno en un despacho no lo descarta. Entrenamiento por ordenador y neurofeedback no mejoran los síntomas con evaluadores ciegos.",
    v: [
      "Sensibilidad=Proporción de casos que la prueba detecta",
      "Especificidad=Proporción de personas sin el problema bien clasificadas",
      "QbTest=Tarea de atención con registro del movimiento",
      "Neurofeedback=Sin efecto significativo cuando el evaluador no sabe qué recibió el niño",
      "Evaluador ciego=Valora los síntomas sin saber qué tratamiento se dio",
      "Trampa del despacho=Rendir bien uno a uno en un lugar tranquilo",
      "Para qué evaluar=Detectar otras dificultades y saber qué función necesita apoyo",
      "Apoyo en clase=Instrucciones una a una y por escrito"
    ],
    g: [
      "El diagnóstico del TDAH es ___.|clínico|genético|informático",
      "La sensibilidad del QbTest es de ___.|0,78|0,99|0,12",
      "Con aversión a la demora, convienen metas ___.|cortas|lejanas|secretas",
      "El efecto del neurofeedback en los síntomas fue de ___.|0,04|0,80|1,50",
      "El entrenamiento por ordenador mejora la memoria de trabajo ___.|entrenada|general|autobiográfica"
    ],
    tf: [
      "Si un niño está atento dos horas en consulta, no tiene TDAH.|F|Es el contexto donde menos se nota: uno a uno, sin ruido y con novedades.",
      "Los autores que revisaron el QbTest concluyen que no debe usarse solo.|V",
      "El neurofeedback está demostrado como tratamiento del TDAH.|F|Con evaluadores ciegos, el efecto no es significativo.",
      "Evaluar en el TDAH sirve también para detectar una dislexia o un TDL.|V"
    ],
    q: [
      "De 50 niños con TDAH, el QbTest detecta a 39. ¿Qué expresa ese dato?|La sensibilidad|La especificidad|La prevalencia|39 de 50 es 0,78. Se escapan 11.",
      "Hugo se comporta de forma impecable en consulta, pero en clase y en casa hay problemas desde hace años. ¿Qué pesa más?|La historia y la vida diaria|La conducta observada en el despacho|El resultado del ordenador|El diagnóstico es clínico y la consulta es el lugar perfecto para no verlo.",
      "Una familia piensa gastar sus ahorros en neurofeedback. ¿Qué información es correcta?|No mejora los síntomas|Funciona mejor que los fármacos|Funciona si se hacen muchas sesiones|El efecto con evaluadores ciegos fue de 0,04 (Westwood et al., 2025).",
      "Si falla sobre todo la memoria de trabajo, en clase ayuda…|Dar las instrucciones por escrito|Poner más tareas para casa cada día|Dar cinco órdenes seguidas|Una a una y por escrito, para no sobrecargarla."
    ],
    inc: [
      "Sobre los tests en el TDAH|Un resultado alterado confirma el diagnóstico|Aportan un punto de comparación|Ayudan a elegir apoyos|Ninguna prueba lo confirma."
    ],
    seq: [],
    cls: [
      "Con el QbTest en 100 niños, 50 con TDAH|Aciertos: 39 con TDAH detectados; 35 sin TDAH bien clasificados|Errores: 11 con TDAH no detectados; 15 señalados por error"
    ] },
  { t: "Coordinación",
    tip: "El trastorno del desarrollo de la coordinación afecta a un 5–6 % de los escolares y repercute en la vida diaria y la autoestima. Se trabaja con tareas reales, aunque la certeza es limitada. Una torpeza nueva, que empeora o de un solo lado no es un TDC: va al neuropediatra.",
    v: [
      "TDC o dispraxia=Dificultad de coordinación desde la infancia con repercusión",
      "Intervención orientada a la tarea=Practicar lo que se quiere conseguir, dividido en pasos",
      "Prevalencia del TDC=Un 5–6 % de los escolares, según el corte",
      "Torpeza de un solo lado=Señal de alarma que pide ver al neuropediatra",
      "Miyahara=Revisión Cochrane con beneficios de calidad muy baja",
      "Adaptación en clase=Teclado, menos copia y más tiempo",
      "Coste de escribir=La mano se lleva toda la atención y no queda para pensar",
      "Compañía frecuente del TDC=TDAH, dislexia, TDL y autismo"
    ],
    g: [
      "El TDC se llama también ___.|dispraxia|disartria|discalculia",
      "En autismo, la mayoría de los estudios halla dificultades motoras en el ___.|50–88 %|1–5 %|100 %",
      "Las guías recomiendan intervenciones orientadas a la ___.|tarea|fuerza|relajación",
      "Una torpeza que empeora obliga a consultar al ___.|neuropediatra|entrenador|tutor",
      "En la nota conviene separar lo que sabe de cómo lo ___.|escribe|piensa|estudia"
    ],
    tf: [
      "Un niño con torpeza de aparición reciente tiene probablemente un TDC.|F|Si es nueva, empeora o es de un lado, hay que consultar.",
      "El TDC puede dañar la autoestima y reducir la actividad física.|V",
      "La eficacia de las terapias motoras en el TDC está demostrada con mucha certeza.|F|La revisión Cochrane encontró estudios de calidad muy baja.",
      "Muchos niños «vagos para escribir» tienen un TDC.|V"
    ],
    q: [
      "Lola, de 8 años, siempre ha sido torpe: se le caen los vasos y su letra es ilegible. La exploración neurológica es normal. Se sospecha…|TDC|Parálisis cerebral|Un tumor cerebral|Hay inicio temprano y repercusión, sin otra causa.",
      "Un niño de 9 años empieza a tropezar y a usar menos la mano izquierda. ¿Qué procede?|Consulta médica pronta|Practicar más deporte|Terapia de escritura en el colegio|Es nueva y de un solo lado: no es un TDC.",
      "Un niño con TDC quiere montar en bici. ¿Cómo se trabaja?|Practicando la bici por pasos|Con ejercicios generales de equilibrio en sala|Esperando a que madure|Las guías recomiendan la intervención orientada a la tarea.",
      "En educación física, a un niño con TDC le ayuda…|Tener retos propios|Que los capitanes elijan los equipos|Competir contra los más rápidos|Fracasar delante de todos daña la autoestima."
    ],
    inc: [
      "Sobre el diagnóstico de TDC|Se hace aunque lo explique una parálisis cerebral|Exige repercusión en la vida diaria|Empieza en los primeros años|Debe descartarse que otra condición lo explique mejor."
    ],
    seq: [],
    cls: [
      "¿TDC o señal de alarma?|TDC: torpe desde pequeño; estable; repercute en clase|Alarma: torpeza nueva; empeora; afecta a un solo lado"
    ] },
  { t: "Tics y Tourette",
    tip: "Tourette exige varios tics motores y al menos uno vocal, durante más de un año y con inicio antes de los 18. Los tics suelen ser más intensos a los 10–12 años y mejorar después. Acompañan TDAH y TOC. Primero informar; si molestan, terapia conductual; fármacos si hacen falta.",
    v: [
      "Tic=Movimiento o sonido brusco, repetido y sin ritmo",
      "Trastorno de Tourette=Varios tics motores y al menos uno vocal durante más de un año",
      "Impulso premonitorio=Sensación previa que se alivia al hacer el tic",
      "CBIT=Terapia conductual para tics basada en la inversión de hábito",
      "Coprolalia=Decir palabrotas sin querer, síntoma minoritario",
      "Compañía frecuente de los tics=TDAH y TOC",
      "Edad de mayor intensidad=Entre los 10 y los 12 años en el curso habitual",
      "Respuesta incompatible=Gesto que se practica para sustituir el tic"
    ],
    g: [
      "Los tics suelen empezar entre los 4 y los ___ años.|6|12|18",
      "La prevalencia de Tourette ronda el ___.|0,5 %|5 %|15 %",
      "En una crisis de ausencia la conciencia está ___.|interrumpida|conservada|aumentada",
      "En Piacentini et al., mejoró mucho el ___ con terapia conductual.|52,5 %|5,2 %|98 %",
      "Pedirle a un niño que pare un tic suele ___.|aumentarlo|curarlo|aliviarlo"
    ],
    tf: [
      "El síndrome de Tourette consiste en decir palabrotas.|F|La coprolalia es minoritaria y no hace falta para el diagnóstico.",
      "En la mayoría, los tics mejoran durante la adolescencia.|V",
      "Si un niño aguanta los tics en clase, los hace adrede en casa.|F|Se pueden contener un rato con esfuerzo. Eso no los hace voluntarios.",
      "Siempre hay que preguntar por TDAH y TOC en un niño con tics.|V"
    ],
    q: [
      "Un niño de 7 años parpadea mucho desde hace dos meses y no le molesta. ¿Qué se hace?|Informar y observar|Empezar un fármaco cuanto antes|Pedirle que lo controle en clase|Los tics transitorios son frecuentes y, si no molestan, no se tratan.",
      "Un niño se queda parado unos segundos, sin aviso, y no contesta si le llaman. Es más propio de…|Crisis de ausencia|Tic motor complejo|Inatención|En el tic y en la inatención la conciencia se conserva.",
      "Una chica de 13 años tiene desde hace dos años tics motores variados y carraspeo. Se diagnostica…|Tourette|Tic transitorio|TOC|Hay varios tics motores y uno vocal durante más de un año.",
      "¿Qué se practica en la CBIT?|Un gesto incompatible con el tic|Repetir el tic hasta cansarse de hacerlo|Contener la respiración|Se aprende a reconocer el impulso y a responder de otra forma."
    ],
    inc: [
      "Sobre los tics en clase|Conviene castigar los tics vocales|Se puede permitir salir un momento|Es mejor no comentarlos|Son involuntarios: castigar no ayuda y puede empeorarlos."
    ],
    seq: [
      "Pasos del tratamiento de los tics|Informar a la familia y a la clase>Terapia conductual>Fármacos si hacen falta"
    ],
    cls: [
      "Tic, ausencia o inatención|Tic: impulso previo; contesta si le llaman|Ausencia: sin aviso; no contesta|Inatención: conciencia conservada; vuelve si le llaman"
    ] }
] }
);

// SAIMAP Psicología · Neuropsicología Clínica Infantil · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Autismo: la mirada neuropsicológica", cap: 4, pir: "alta", mods: [
  { t: "Teorías a examen",
    tip: "Ninguna teoría cognitiva explica por sí sola el autismo. La teoría de la mente se exploró con Sally y Ana, pero sus dificultades no son universales ni exclusivas. La doble empatía pone el foco en los dos interlocutores. Las diferencias ejecutivas son medias. Úsalas como lentes.",
    v: [
      "Teoría de la mente=Atribuir a otros ideas, deseos y creencias",
      "Doble empatía=El malentendido se produce en los dos sentidos",
      "Coherencia central=Tendencia a integrar los detalles en un conjunto",
      "Sally y Ana=Historia de una canica que cambia de sitio",
      "Gernsbacher y Yergeau=Revisaron con dureza la idea de un déficit universal",
      "Crompton=Estudió cadenas de adultos que se transmitían una historia",
      "Van der Hallen=Halló que el conjunto se procesa, pero más despacio",
      "Demetriou=Halló una diferencia ejecutiva media de 0,48"
    ],
    g: [
      "La tarea de Sally y Ana explora la falsa ___.|creencia|memoria|empatía",
      "En Crompton et al., la mayor pérdida de información se dio en los grupos ___.|mixtos|autistas|no autistas",
      "Las personas autistas procesan el conjunto, pero tardan ___.|más|menos|lo mismo",
      "Baron-Cohen, Leslie y ___ usaron la tarea en 1985.|Frith|Piaget|Dehaene",
      "Las teorías cognitivas del autismo se usan como ___.|lentes|diagnósticos|tratamientos"
    ],
    tf: [
      "Las personas autistas no tienen teoría de la mente.|F|Muchas superan esas tareas. La dificultad no es universal ni exclusiva.",
      "Cuatro de los veinte niños autistas del estudio de 1985 acertaron.|V",
      "Una diferencia ejecutiva de 0,48 permite diagnosticar el autismo.|F|Es una media de grupo, sin valor diagnóstico.",
      "La teoría de la mente depende mucho del lenguaje en estas tareas.|V"
    ],
    q: [
      "En la historia de Sally y Ana, el niño acierta si dice que Sally buscará la canica…|En su propia cesta|Donde está ahora|En el bolsillo de Ana|Debe pensar en lo que cree Sally, no en dónde está la canica.",
      "En los grupos solo de autistas de Crompton et al. (2020), la información…|Se conservaba bien|Se perdía casi por completo|Se transmitía peor que en los mixtos|La comunicación falla en las dos direcciones cuando el grupo es mixto.",
      "¿Qué deja fuera la teoría de la mente al explicar el autismo?|Los intereses y lo sensorial|Los malentendidos en las relaciones sociales|La falsa creencia|Ilumina lo social, pero no todo lo demás.",
      "Un informe dice: «Es autista, no puede entender que otros piensen distinto». Lo correcto es…|Quitar la frase|Mantenerla en todos los informes|Añadir que tampoco siente empatía|Es falsa y ofensiva como afirmación general."
    ],
    inc: [
      "Sobre las teorías cognitivas del autismo|La coherencia central prueba que no ven el conjunto|La doble empatía mira a los dos interlocutores|Lo ejecutivo no es específico|Ven el conjunto, aunque tardan más en procesarlo."
    ],
    seq: [],
    cls: [
      "¿Qué ilumina cada lente?|Teoría de la mente: malentendidos sociales|Coherencia central: atención al detalle|Función ejecutiva: rigidez; organización"
    ] },
  { t: "Un perfil irregular",
    tip: "Los perfiles autistas suelen tener picos y valles, y el CI total informa poco. La mayoría no tiene discapacidad intelectual. Conviene evaluar también motricidad, velocidad, sensorialidad, sueño y ansiedad. Muchas niñas camuflan sus rasgos y llegan tarde al diagnóstico.",
    v: [
      "Perfil irregular=Grandes diferencias entre capacidades de una misma persona",
      "Camuflaje=Esfuerzo por ocultar rasgos autistas",
      "Hiperlexia=Lectura muy precoz con comprensión menor",
      "Prueba de matrices=Puede mostrar capacidades en quien tiene poco lenguaje",
      "39,6 %=Niños autistas de 8 años con discapacidad intelectual en un estudio",
      "Loomes=Estimó unos tres niños autistas por cada niña",
      "Sensorialidad=Reacción a ruidos, etiquetas, olores o luz",
      "Islotes de talento=Existen, pero no son la norma"
    ],
    g: [
      "La proporción real de autismo es de unos ___ niños por cada niña.|3|10|1",
      "El CI total informa poco cuando el perfil es ___.|irregular|plano|estable",
      "El trastorno que coexiste a menudo con el autismo es el ___.|TDAH|Landau-Kleffner|mutismo",
      "El camuflaje suele producir ___.|agotamiento|sordera|hiperlexia",
      "La rutina puede tapar la ___.|ansiedad|lectura|estatura"
    ],
    tf: [
      "La mayoría de los niños autistas tiene discapacidad intelectual.|F|En Estados Unidos la tenía el 39,6 % de los niños de 8 años con datos.",
      "Una niña puede cumplir en clase y derrumbarse al llegar a casa.|V",
      "Los talentos extraordinarios son lo habitual en el autismo.|F|Existen, pero no son la norma, y esperarlos es un estereotipo.",
      "La motricidad y la velocidad se olvidan a menudo en la evaluación del autismo.|V"
    ],
    q: [
      "Bruno lee como un chico de 13 años, no sabe abrocharse y su CI total es 98. ¿Qué dice ese 98?|Muy poco|Que no necesita ningún apoyo|Que sus capacidades son homogéneas|Con picos y valles, el promedio no describe el perfil.",
      "Clara, de 13 años, imita a sus amigas, ensaya conversaciones y llega a casa agotada. El tutor la ve perfecta. ¿Qué procede?|Valorarla|Descartar el autismo|Pedirle que sea más natural|El camuflaje puede ocultar las dificultades.",
      "Un niño autista casi no habla y falla en una escala verbal. ¿Qué se añade?|Una prueba de matrices|Otra escala verbal más larga y difícil|Una resonancia funcional|Puede mostrar capacidades que la carga verbal esconde.",
      "Leer muy pronto sin entender todo se llama…|Hiperlexia|Dislexia|Camuflaje|Es una habilidad llamativa que aparece en algunos casos."
    ],
    inc: [
      "Sobre el perfil en el autismo|Si hay discapacidad intelectual, se deja de anotar el autismo|El sueño y la alimentación se exploran|Puede haber torpeza motora|Se reconocen las dos cosas."
    ],
    seq: [],
    cls: [
      "¿Se suele evaluar o se olvida?|Se suele mirar: conducta social; lenguaje|Se olvida a menudo: motricidad; velocidad; sensorialidad; sueño"
    ] },
  { t: "Cerebro y genes",
    tip: "La genética del autismo pesa mucho y se reparte entre cientos de variantes. Hay pistas de subtipos, pero aún no cambian la consulta. El ácido folínico enseña prudencia: el ensayo mayor fue retractado en enero de 2026. Las vacunas no causan autismo.",
    v: [
      "Retractación=Retirada formal de un artículo, que deja de valer como prueba",
      "Litman=Describió clases de autismo con programas genéticos distintos",
      "Heredabilidad alta=Gran peso genético repartido entre cientos de variantes",
      "Ácido folínico=Fármaco no aprobado para el autismo",
      "Ensayo pequeño=Es un comienzo, no una recomendación",
      "Vacunas=No causan autismo, según una evidencia muy amplia",
      "Causa identificable=X frágil o una microdeleción, en una parte de los casos",
      "Estudio genético=Lo decide el equipo médico según cada caso"
    ],
    g: [
      "El segundo ensayo sobre ácido folínico fue ___ en 2026.|retractado|premiado|replicado",
      "Litman et al. (2025) hallaron clases que actúan en distintos ___ del desarrollo.|momentos|países|idiomas",
      "La genética del autismo se reparte entre ___ de variantes.|cientos|un par|una docena",
      "Antes de citar un artículo se comprueba que no se ha ___.|retractado|traducido|vendido",
      "En bebés con alto riesgo, la superficie cortical crecía más deprisa entre los ___ y los 12 meses.|6|1|10"
    ],
    tf: [
      "Las vacunas causan una parte de los casos de autismo.|F|No causan autismo. Es una de las cuestiones más estudiadas.",
      "Las clases halladas por Litman todavía no cambian lo que se hace en consulta.|V",
      "El ácido folínico está aprobado en Estados Unidos para tratar el autismo.|F|Se aprobó para un déficit genético muy raro de folato cerebral.",
      "Una parte de los casos de autismo tiene una causa genética identificable.|V"
    ],
    q: [
      "Una familia ha comprado ácido folínico por internet para su hijo autista. ¿Cómo se actúa?|Explicar los datos sin burla|Animarles a subir la dosis cada mes|Decirles que han sido unos ingenuos|Se hace junto con el pediatra: no hay prueba suficiente.",
      "Encuentras un ensayo de 2024 muy citado. ¿Qué compruebas antes de usarlo?|Que siga vigente|Que tenga muchas figuras|Que lo haya difundido la prensa|Un artículo retractado ya no cuenta como prueba.",
      "¿En qué casos se piensa sobre todo en un estudio genético?|Autismo con epilepsia|Autismo con hiperlexia|Autismo con buen lenguaje y sin antecedentes|También con discapacidad intelectual, rasgos físicos o antecedentes.",
      "¿Qué aporta el trabajo de Litman et al. (2025)?|Una pista sobre los subtipos|Un análisis de sangre para diagnosticar|Un tratamiento según el gen|Es prometedor para entender la variedad."
    ],
    inc: [
      "Sobre la genética del autismo|Existe un único gen responsable|Pesa mucho|Puede informar a la familia|Se reparte entre cientos de variantes."
    ],
    seq: [
      "La historia del ácido folínico|Ensayo pequeño con mejoras en 2018>Ensayo mayor en 2024>Familias que compran el producto>Retractación del ensayo mayor en 2026"
    ],
    cls: [] },
  { t: "Evaluar para apoyar",
    tip: "Se evalúa para apoyar: comunicación, cognición, vida diaria, sensorialidad, emoción y contextos. ADOS-2 es observación y ADI-R, entrevista; no diagnostican solos. La sesión se adapta y se anota cada cambio. El objetivo no es que parezca no autista, sino que esté bien y aprenda.",
    v: [
      "ADOS-2=Observación estructurada que aporta datos, pero no diagnostica sola",
      "ADI-R=Entrevista a la familia",
      "Guion visible=Lista de tareas que el niño puede ir tachando",
      "Agenda visual=Apoyo para quien se altera con los cambios",
      "Fotos previas=Muestran el lugar y a quien evalúa antes de la cita",
      "Intereses propios=Se usan como puente durante la evaluación",
      "Objetivo del apoyo=Que esté bien, aprenda y pueda ser él mismo",
      "Instrucción literal=Decir exactamente lo que se quiere"
    ],
    g: [
      "El ADOS-2 es un instrumento de ___.|observación|entrevista|laboratorio",
      "La ADI-R es una ___.|entrevista|resonancia|prueba motora",
      "Si un niño tarda en responder, no se repite la pregunta antes de ___ segundos.|diez|dos|cien",
      "Durante la sesión no se exige contacto ___.|ocular|telefónico|escolar",
      "Cada adaptación de la sesión se ___ en el informe.|anota|oculta|penaliza"
    ],
    tf: [
      "El ADOS-2 basta por sí solo para diagnosticar autismo.|F|Aporta información valiosa, pero la decisión integra todo lo demás.",
      "Avisar de los cambios con antelación facilita la evaluación.|V",
      "La meta de la intervención es que el niño deje de parecer autista.|F|La meta es que esté bien, aprenda y pueda ser él.",
      "Una pérdida de lenguaje en un niño autista exige valoración neuropediátrica.|V"
    ],
    q: [
      "Preguntas: «¿Puedes decirme qué hay aquí?» y el niño responde «sí». ¿Qué cambias?|La instrucción|El diagnóstico|La puntuación mínima exigida|Se pide exactamente lo que se quiere: «Dime qué hay aquí».",
      "El patio le supera y se queda junto a la valla. ¿Qué apoyo encaja, si él quiere?|Un club de lectura|Obligarle a jugar al fútbol|Retirarle el recreo como castigo|Es una alternativa elegida, no una imposición.",
      "Un niño autista tiene crisis epilépticas y ha cambiado bruscamente de conducta. Se debe…|Consultar en neuropediatría|Anotarlo como un rasgo del autismo|Revisarlo el curso que viene|No se añade a la lista de «cosas del autismo».",
      "Escribir a mano le agota y se le entiende poco. ¿Qué apoyo propones?|Teclado|Más caligrafía|Copiar el doble en casa|Permite mostrar lo que sabe sin pagar el coste motor."
    ],
    inc: [
      "Sobre adaptar la sesión|Permitir que se levante invalida siempre la prueba|Conviene una luz suave|Ayuda enviar fotos antes|Se permite y se anota el cambio en el informe."
    ],
    seq: [
      "Un orden razonable de evaluación|Comunicación>Cognición>Vida diaria>Sensorial y motor>Emoción y sueño>Contextos"
    ],
    cls: [] }
] },
{ n: 14, t: "Leer, escribir y calcular", cap: 4, pir: "alta", mods: [
  { t: "El cerebro aprende a leer",
    tip: "No hay un área cerebral innata para leer: cada niño la construye. Aprender a leer crea una zona especializada en la región occipitotemporal izquierda. La conciencia fonémica es la capacidad más ligada a la lectura de palabras. En español se descifra pronto; la velocidad tarda más.",
    v: [
      "Conciencia fonémica=Capacidad de identificar y manejar los sonidos de las palabras",
      "Forma visual de las palabras=Zona occipitotemporal izquierda especializada en lo escrito",
      "Transparencia ortográfica=Grado en que cada letra se corresponde con un sonido",
      "Fase logográfica=Reconoce «Coca-Cola» como si fuera un dibujo",
      "Fase alfabética=Junta letra con sonido, despacio",
      "Fase ortográfica=Reconoce la palabra de un golpe",
      "Melby-Lervåg=Halló qué habilidad se relaciona más con leer palabras",
      "Uta Frith=Autora del modelo clásico de fases de la lectura"
    ],
    g: [
      "La región especializada en palabras escritas está en el hemisferio ___.|izquierdo|derecho|cerebeloso",
      "El español tiene una ortografía ___.|transparente|opaca|logográfica",
      "La comprensión lectora depende también del ___ y los conocimientos.|vocabulario|equilibrio|oído musical",
      "Dehaene comparó a personas alfabetizadas de niñas, de ___ y nunca.|adultas|bebés|gemelas",
      "La escritura tiene unos ___ mil años.|cinco|cincuenta|quinientos"
    ],
    tf: [
      "La evolución ha creado un área cerebral para leer.|F|La escritura es demasiado reciente. Cada niño construye esa red con lo que ya hay.",
      "Un niño puede leer en voz alta con soltura y no entender el texto.|V",
      "Detectar rimas predice la lectura mejor que la conciencia fonémica.|F|La conciencia fonémica es la que más se relaciona con leer palabras.",
      "La conciencia fonémica consiste en manejar los sonidos de las palabras.|V"
    ],
    q: [
      "Pablo lee en voz alta sin errores, pero no puede contar lo que ha leído. ¿Qué conviene explorar?|El lenguaje oral|La agudeza visual|La lateralidad y el gateo|Su problema suele ser de lenguaje, no de letras.",
      "Una niña reconoce el logotipo de su cereal, pero no lee la palabra escrita de otra forma. Está en la fase…|Logográfica|Alfabética|Ortográfica|La trata como un dibujo.",
      "¿Por qué se descifra antes en español que en inglés?|Letra y sonido casi coinciden|El español tiene muchas menos palabras|Los niños empiezan antes la escuela|Es una ortografía transparente.",
      "¿Qué región se especializa al aprender a leer?|Occipitotemporal izquierda|Surco intraparietal de ambos hemisferios|Corteza prefrontal derecha|El surco intraparietal se relaciona con los números."
    ],
    inc: [
      "Sobre la lectura|En español la velocidad se adquiere antes que el descifrado|Pide descubrir que las palabras tienen sonidos|Reorganiza la corteza visual|Se descifra pronto, pero leer deprisa tarda más."
    ],
    seq: [
      "Fases de la lectura según Frith|Logográfica>Alfabética>Ortográfica"
    ],
    cls: [] },
  { t: "Dislexia",
    tip: "La dislexia es una dificultad persistente para leer palabras con exactitud o fluidez y escribirlas bien. En español la pista principal es la lentitud, junto con la ortografía. No exige un CI alto ni consiste en ver letras al revés. Afecta a cerca del 7 % en primaria.",
    v: [
      "Dislexia=Dificultad persistente en lectura de palabras y ortografía",
      "Discrepancia CI-lectura=Criterio antiguo, hoy sin apoyo",
      "Paulesu=Comparó a lectores con dislexia de tres países",
      "Tanaka=Halló el mismo patrón cerebral con CI alto o bajo",
      "Riesgo familiar continuo=También los hermanos que leen bien muestran algo de debilidad",
      "Definición de 2025=Abandona la idea de una dificultad «inesperada»",
      "Pista en español=Lectura muy lenta, con pocos errores",
      "Señal en infantil=Cuestan las rimas y los nombres de las letras"
    ],
    g: [
      "La dislexia afecta a cerca del ___ de los niños de primaria.|7 %|1 %|30 %",
      "En español, la dislexia se nota sobre todo en la ___.|velocidad|postura|visión",
      "Los lectores con dislexia mostraban menor activación en el lóbulo ___ izquierdo.|temporal|frontal|occipital",
      "En Doust et al. (2022) se hallaron ___ regiones del genoma asociadas a la dislexia.|42|2|4.000",
      "Un consenso británico propone como marcadores la fluidez y la ___.|ortografía|visión|lateralidad"
    ],
    tf: [
      "La dislexia consiste en ver las letras al revés.|F|Muchos niños invierten letras al empezar. El problema es la fluidez y la ortografía.",
      "A muchas niñas con dislexia no se las detecta porque molestan menos.|V",
      "Para diagnosticar una dislexia hace falta un CI por encima de la media.|F|La discrepancia entre CI y lectura no tiene base.",
      "La lengua cambia cómo se nota la dislexia, pero no crea el problema.|V"
    ],
    q: [
      "Lucas, de 10 años, lee casi sin errores, pero muy despacio, y escribe «hiba». Esto…|Es compatible con dislexia|Descarta la dislexia por leer sin errores|Indica un problema de la vista|En español la pista principal es la velocidad, junto con la ortografía.",
      "Un centro niega el apoyo a una niña porque su CI es de 85 y «no hay discrepancia». ¿Qué falla?|El criterio está superado|El CI se mide solo en adultos|La dislexia requiere un CI menor|Con CI alto o bajo, los malos lectores necesitan lo mismo.",
      "¿Qué puede verse en secundaria en alguien con dislexia?|No acaba los exámenes|Deja de reconocer las letras|Pierde el lenguaje oral|Lee lento y sufre con el inglés.",
      "¿Qué mostró Paulesu et al. (2001)?|Una base cerebral común|Que en italiano no existe la dislexia|Que la causa es la ortografía inglesa|Lectores de tres países mostraban la misma menor activación."
    ],
    inc: [
      "Sobre la dislexia|Se debe a falta de esfuerzo|Tiene un componente familiar|Es persistente|No se debe a la enseñanza, a la vista ni al esfuerzo."
    ],
    seq: [
      "Señales según la etapa|Infantil: le cuestan las rimas>Primaria: silabea y evita leer>Secundaria: no acaba los exámenes"
    ],
    cls: [] },
  { t: "Discalculia y perfil visoespacial",
    tip: "La discalculia afecta a un 5–6 % de los escolares y se relaciona con el surco intraparietal. Comparar cifras se asocia más con las matemáticas que comparar nubes de puntos. Dislexia y discalculia coinciden a menudo. El trastorno de aprendizaje no verbal describe un perfil, no es un diagnóstico oficial.",
    v: [
      "Discalculia=Dificultad persistente con números y cálculo",
      "Sentido numérico=Intuición de cantidades y de su comparación",
      "Surco intraparietal=Región ligada al procesamiento numérico",
      "Disgrafía motora=Trazo ilegible y lento",
      "Dificultad ortográfica=Escribir con faltas, un problema de lenguaje",
      "Aprendizaje no verbal=Buen vocabulario con dificultades visoespaciales y de cálculo",
      "Joyner y Wagner=Hallaron el doble de riesgo de problemas de lectura",
      "Ansiedad matemática=Se explora junto a la dificultad con los números"
    ],
    g: [
      "La discalculia afecta a un ___ de los escolares.|5–6 %|0,5 %|25–30 %",
      "Comparar ___ se asocia más con las matemáticas que comparar puntos.|cifras|colores|rimas",
      "Tener una dificultad en matemáticas ___ la probabilidad de tenerla en lectura.|duplica|anula|reduce",
      "El trastorno de aprendizaje no verbal ___ en el DSM-5-TR.|no figura|figura|es central",
      "Antes de hablar de un perfil no verbal se descarta un síndrome como ___.|Turner|Angelman|Rett"
    ],
    tf: [
      "La discalculia es mucho más rara que la dislexia.|F|Su frecuencia es cercana, pero se habla mucho menos de ella.",
      "Escribir con faltas y escribir con trazo ilegible piden apoyos distintos.|V",
      "El trastorno de aprendizaje no verbal es un diagnóstico del DSM-5-TR.|F|No figura. Es útil como descripción de un perfil.",
      "Si se detecta una dificultad de cálculo, conviene explorar la lectura.|V"
    ],
    q: [
      "Ana, de 9 años, cuenta con los dedos para saber si 7 es mayor que 5 y no entiende las decenas. Se piensa en…|Discalculia|Dislexia|Mutismo selectivo|Falla el sentido numérico y el valor de las posiciones.",
      "Una niña con buen vocabulario se pierde en mapas mudos y tablas. ¿Qué le ayuda?|Que se lo expliquen con palabras|Más mapas sin rotular cada semana|Copiar la tabla varias veces|Se apoya en lo verbal, su punto fuerte.",
      "Un chico tiene letra ilegible y lenta, pero escribe sin faltas. Su dificultad es sobre todo…|Motora|Ortográfica|Fonológica|La disgrafía mezcla dos problemas y aquí falla el trazo.",
      "¿Qué región se asocia al procesamiento de los números?|El surco intraparietal|La región occipitotemporal izquierda|El hipocampo de ambos lados|La occipitotemporal se relaciona con las palabras escritas."
    ],
    inc: [
      "Sobre trabajar el número|Basta con practicar comparando nubes de puntos|Interesa trabajar con los símbolos|El valor de las posiciones puede costar|Las cifras se asocian más con el rendimiento en matemáticas."
    ],
    seq: [],
    cls: [
      "¿Palabras o números?|Lectura: región occipitotemporal; conciencia fonémica|Cálculo: surco intraparietal; sentido numérico"
    ] },
  { t: "Qué funciona y qué se vende",
    tip: "El enfoque con eficacia confirmada es enseñar de forma explícita y sistemática la relación entre letras y sonidos, pronto y midiendo el progreso. En cálculo se trabaja el contenido que falla. Lentes de colores, ejercicios oculares, gateo y dietas no han demostrado eficacia.",
    v: [
      "Galuschka=Halló eficacia confirmada en un solo enfoque de lectura",
      "Enseñanza explícita y sistemática=Trabaja paso a paso la relación entre letras y sonidos",
      "Lentes de colores=Producto que los estudios fiables no permiten recomendar",
      "Ejercicios oculares=Se venden, aunque la dislexia no está en los músculos del ojo",
      "Ajuste en el aula=Permite demostrar lo que se sabe, como unas gafas",
      "Intervención en cálculo=Trabaja el contenido matemático que falla",
      "Lectura por sorpresa=Leer en voz alta sin aviso, algo que conviene evitar",
      "Quién gana dinero=Pregunta útil antes de pagar un tratamiento"
    ],
    g: [
      "Con dificultades claras en 1.º, la intervención empieza ___.|ya|en 3.º|en secundaria",
      "Conviene trabajar en grupos ___ varias veces por semana.|pequeños|grandes|mixtos de edad",
      "En un examen de historia, el contenido y la ___ se valoran aparte.|ortografía|fecha|letra del nombre",
      "Una lista de productos sin apoyo incluye lentes de ___.|colores|lectura|contacto",
      "La intervención en lectura se completa con fluidez, vocabulario y ___.|comprensión|equilibrio|gateo"
    ],
    tf: [
      "Es mejor esperar a 3.º por si el niño madura.|F|Cuanto antes, con seguimiento del progreso.",
      "El corrector y la calculadora son ajustes, no ventajas.|V",
      "El gateo y los ejercicios de lateralidad mejoran la lectura.|F|No han demostrado que la mejoren.",
      "Explicar al niño qué le pasa forma parte del tratamiento.|V"
    ],
    q: [
      "Una óptica ofrece lentes de colores a un niño con dislexia. ¿Qué se responde a la familia?|No hay apoyo para recomendarlas|Funcionan si se llevan todo el curso|Sirven solo en secundaria|Los estudios fiables no permiten recomendarlas (Griffiths et al., 2016).",
      "Un alumno de 1.º no logra unir letras y sonidos en marzo. ¿Qué se hace?|Empezar ya la enseñanza explícita|Esperar dos cursos por si madura solo|Recomendar ejercicios de equilibrio|Se trabaja en grupo pequeño y se mide el progreso.",
      "Un niño con discalculia hace un programa general de memoria. ¿Qué objeción es correcta?|Falta trabajar el cálculo|Falta entrenar la visión|La memoria no se puede ejercitar|Hay que intervenir en el contenido matemático que falla.",
      "¿Qué ajuste respeta mejor a una alumna con dislexia?|Textos en audio|Leer en público cada mañana|Copiar cada falta cien veces|Le permite acceder al contenido y mostrar lo que sabe."
    ],
    inc: [
      "Antes de pagar un tratamiento|Basta con que prometa curarlo todo|Conviene saber si hubo grupo de comparación|Conviene saber quién hizo los estudios|Prometer que lo cura todo es una señal de alarma."
    ],
    seq: [],
    cls: [
      "¿Con apoyo o sin él?|Con apoyo: enseñar letra y sonido; trabajar el cálculo que falla|Sin apoyo: lentes de colores; ejercicios oculares; gateo"
    ] }
] },
{ n: 15, t: "Daño cerebral adquirido", cap: 5, pir: "alta", mods: [
  { t: "Traumatismo",
    tip: "El daño cerebral adquirido aparece tras un desarrollo previo. La causa del traumatismo cambia con la edad; en lactantes hay que pensar en caídas y maltrato. Glasgow: leve 13–15, moderado 9–12, grave 8 o menos. La familia y el estado previo pesan mucho en la evolución.",
    v: [
      "DCA=Lesión cerebral que aparece tras un desarrollo previo",
      "Glasgow pediátrica=Escala de 3 a 15 con respuesta verbal adaptada",
      "PECARN=Regla que ayuda a decidir si un niño necesita una TC",
      "Traumatismo leve=Glasgow de 13 a 15",
      "Traumatismo moderado=Glasgow de 9 a 12",
      "Traumatismo grave=Glasgow de 8 o menos",
      "Sospecha de maltrato=Relato que no encaja, retraso en pedir ayuda o lesiones de varias fechas",
      "TDAH nuevo tras traumatismo=Su riesgo aumenta con claridad en los casos graves"
    ],
    g: [
      "Un Glasgow de 10 indica un traumatismo ___.|moderado|leve|grave",
      "En el estudio de Kuppermann, el ___ de los niños tenía una lesión clínicamente importante.|0,9 %|19 %|50 %",
      "Ante un posible maltrato, la prioridad es proteger y ___.|comunicar|investigar|esperar",
      "En lactantes, las causas principales son caídas y ___.|maltrato|deporte|tráfico en bicicleta",
      "En Anderson et al., la recuperación siguió hasta el ___ año.|tercer|décimo|primer"
    ],
    tf: [
      "Todo niño con un golpe en la cabeza necesita una TC.|F|Muy pocos tienen una lesión importante. La regla PECARN ayuda a evitar radiación.",
      "Ya había más TDAH en los niños antes de sufrir el traumatismo.|V",
      "El riesgo de TDAH nuevo aumenta igual en los traumatismos leves y en los graves.|F|Aumenta en los graves. No se vio en los leves ni en los moderados.",
      "Un bebé puntúa en la escala de Glasgow por su llanto y sus sonidos.|V"
    ],
    q: [
      "Un lactante llega con una fractura y la familia dice que «rodó en la alfombra». Han tardado dos días en venir. ¿Qué se hace?|Proteger y comunicar|Confirmar antes quién fue|Darle el alta con cita|El relato no encaja y hubo retraso: obliga a sospechar maltrato.",
      "Un niño abre los ojos y habla, con un Glasgow de 14. Su traumatismo es…|Leve|Grave|Moderado|El intervalo leve va de 13 a 15.",
      "Diez años después de un traumatismo, ¿qué pesa mucho en la evolución, además de la gravedad?|La familia y el estado previo|La mano que usa para escribir|El mes en que ocurrió el accidente|Lo muestran los seguimientos de Anderson y su equipo.",
      "¿Para qué sirve la regla PECARN?|Para evitar TC innecesarias|Para calcular el CI tras un golpe|Para decidir la vuelta al deporte|Ayuda a saber a quién se le puede ahorrar la radiación."
    ],
    inc: [
      "Sobre el daño cerebral adquirido infantil|La causa es la misma a cualquier edad|El 11 % de los traumatismos son graves|Deja secuelas en velocidad y conducta|Cambia: caídas, maltrato, tráfico o deporte según la edad."
    ],
    seq: [],
    cls: [
      "Clasificar por Glasgow|Leve: 13; 15|Moderado: 9; 12|Grave: 3; 8"
    ] },
  { t: "Conmoción y vuelta a clase",
    tip: "Tras una conmoción bastan 24–48 horas de reposo relativo. Después, actividad ligera y vuelta gradual: primero la clase y al final el deporte, con permiso médico. Vómitos repetidos, somnolencia creciente, convulsión o confusión obligan a volver a urgencias. No baja el CI.",
    v: [
      "Conmoción=Traumatismo leve que altera por un tiempo el cerebro",
      "Reposo relativo=Dura 24–48 horas y da paso a la actividad ligera",
      "Reposo absoluto=Consejo antiguo que ya no se recomienda",
      "Señales de urgencia=Vómitos repetidos, somnolencia creciente o convulsión",
      "Ejercicio aeróbico pautado=Acortó la recuperación en 4,64 días",
      "Zemek=Halló síntomas a los 28 días en el 31 % de los niños",
      "Ware=Comprobó que la diferencia de CI carece de importancia práctica",
      "Fuera del juego=Norma ante la sospecha de conmoción en el deporte"
    ],
    g: [
      "Tras una conmoción, primero se vuelve a ___.|clase|la competición|los partidos",
      "A los 28 días, el ___ de los niños atendidos en urgencias seguía con síntomas.|31 %|3 %|90 %",
      "El reposo relativo dura ___ horas.|24–48|2–4|300–400",
      "El deporte de competición se retoma al final y con permiso ___.|médico|escolar|del equipo",
      "La diferencia de CI tras una conmoción fue de d = ___.|0,13|1,30|0,90"
    ],
    tf: [
      "Tras una conmoción hay que estar a oscuras hasta que no quede ningún síntoma.|F|Bastan 24–48 horas de reposo relativo y después actividad ligera.",
      "Los síntomas de una conmoción pueden aparecer horas después.|V",
      "Sin pérdida de conocimiento no hay conmoción.|F|Noa no lo perdió y tuvo una conmoción.",
      "Las chicas y quienes tienen migraña presentan más riesgo de síntomas prolongados.|V"
    ],
    q: [
      "En un partido, una jugadora recibe un golpe en la cabeza y está mareada. Se encuentra mejor a los diez minutos. ¿Qué se hace?|No vuelve a jugar ese día|Vuelve si dice que está bien|Vuelve en la segunda parte|Ante la sospecha, fuera del juego ese mismo día.",
      "Un niño con una conmoción por la mañana vomita varias veces y cada vez está más dormido. ¿Qué se hace?|Volver a urgencias|Dejarle dormir hasta el día siguiente|Darle ejercicio suave|Son señales de alarma.",
      "Noa sigue cansada y lenta a los dos meses. ¿Qué plan encaja?|Clase con pausas y ejercicio suave|Otro mes en casa y sin pantallas|Exigirle como antes del golpe|También se pregunta por el sueño, el dolor y el ánimo.",
      "Una madre teme que la conmoción haya bajado el CI de su hijo. Los datos indican que…|La diferencia no importa en la práctica|Se pierden de media más de diez puntos de CI|El CI solo baja en las chicas|Lo mostró el estudio de Ware et al. (2023)."
    ],
    inc: [
      "Sobre la recuperación de una conmoción|Hay que evitar todo ejercicio durante un mes|La actividad ligera ayuda|La predicción de síntomas es modesta|El ejercicio aeróbico pautado acorta la recuperación."
    ],
    seq: [
      "Volver paso a paso|Reposo relativo de 24–48 horas>Actividad ligera>Clase con pausas>Deporte con permiso médico"
    ],
    cls: [] },
  { t: "Ictus, tumores y leucemia",
    tip: "El ictus infantil existe: cara torcida, brazo sin fuerza o habla alterada, 112. Muchos tumores crecen en la fosa posterior y, tras operar, puede aparecer un mutismo cerebeloso. La radioterapia hace que se aprenda más despacio. «Dentro de lo normal» puede ocultar una pérdida.",
    v: [
      "Mutismo cerebeloso=Pérdida del habla tras operar la fosa posterior",
      "Ictus del recién nacido=Suele mostrarse con crisis",
      "Ictus del niño mayor=Cara torcida, brazo sin fuerza o habla alterada",
      "Fosa posterior=Lugar frecuente de los tumores infantiles, junto al cerebelo",
      "Protones=Radioterapia que irradia menos tejido sano",
      "Efecto de la radioterapia=No borra lo sabido: hace aprender más despacio",
      "Quimioterapia en leucemia=Se asocia a un CI medio 0,52 desviaciones menor",
      "Afasia infantil adquirida=Suele empezar con poca habla y mejorar bastante"
    ],
    g: [
      "El ictus afecta a uno de cada ___ recién nacidos.|4.000|40|4.000.000",
      "Ante signos de ictus en un niño se llama al ___.|112|colegio|pediatra al día siguiente",
      "Con protones el CI se mantuvo estable, pero bajó la ___.|velocidad|estatura|audición",
      "El coste cognitivo de la radioterapia es mayor cuanto ___ es el niño.|más pequeño|más mayor|más alto",
      "Un dolor de cabeza al despertar con ___ pide valoración pronta.|vómitos|hambre|bostezos"
    ],
    tf: [
      "Los niños no tienen ictus.|F|Los tienen, y se pierde tiempo porque nadie piensa en ello.",
      "El cerebelo participa en el lenguaje, la planificación y la emoción.|V",
      "Si el CI medio está dentro de la norma, no ha habido pérdida.|F|Puede estar por debajo del de niños sanos comparables. Por eso importa la línea base.",
      "El estudio de protones y fotones no repartió a los pacientes al azar.|V"
    ],
    q: [
      "Un niño operado de un tumor de fosa posterior deja de hablar a los dos días y está irritable. Se piensa en…|Mutismo cerebeloso|Mutismo selectivo|Landau-Kleffner|Conviene avisar antes a la familia de que puede ocurrir.",
      "Una niña de 8 años tiene la boca torcida y no levanta un brazo. ¿Qué se hace?|Llamar al 112|Pedir cita con su pediatra esta semana|Dejarla dormir un rato|Son los mismos signos de ictus que en un adulto.",
      "Tras una radioterapia, un niño conserva lo aprendido, pero saca peores notas cada curso. ¿Por qué?|Aprende más despacio|Ha olvidado lo que sabía antes|Se ha vuelto perezoso|El efecto se nota en los aprendizajes nuevos.",
      "Un bebé que tuvo un ictus neonatal usa siempre la misma mano a los 6 meses. Esto indica…|Debilidad del otro lado|Una lateralidad precoz normal|Una recuperación completa|La debilidad se ve meses después del ictus."
    ],
    inc: [
      "Sobre la leucemia linfoblástica|Exige siempre radiar la cabeza|Se cura en su gran mayoría|Conviene revisar la cognición años después|En la mayoría de los casos hoy se trata sin radiar la cabeza."
    ],
    seq: [],
    cls: [
      "¿Ictus o tumor?|Ictus: cara torcida de golpe; brazo sin fuerza|Tumor: vómitos al despertar; torpeza nueva; visión doble"
    ] },
  { t: "Epilepsia e infecciones",
    tip: "La epilepsia infantil exige valorar cognición y conducta, no solo contar crisis. En la ausencia el niño no responde aunque le toquen. Landau-Kleffner es una pérdida del lenguaje con actividad epiléptica al dormir. Una conducta extraña que surge en días, con crisis, puede ser una encefalitis.",
    v: [
      "Ausencia frente a despiste=Empieza de golpe y el niño no responde aunque le toquen",
      "Epilepsia=Tendencia duradera a tener crisis",
      "Encefalopatía epiléptica=La propia actividad eléctrica frena el desarrollo",
      "Epilepsia rolandica=Suele remitir en la adolescencia, pero no siempre es inocua",
      "Afasia adquirida con epilepsia=Otra forma de describir el síndrome de Landau-Kleffner",
      "Encefalitis anti-NMDA=Inflamación autoinmune que puede imitar una psicosis",
      "Meningitis bacteriana=Infección tras la que se comprueba siempre la audición",
      "Reilly=Halló dificultades cognitivas o de conducta en el 80 %"
    ],
    g: [
      "En una ausencia, si le llamas, el niño ___.|no responde|contesta|sonríe",
      "El 80 % de los niños con encefalitis anti-NMDA mejora con ___.|inmunoterapia|reposo|logopedia",
      "Tras una meningitis bacteriana se comprueba siempre la ___.|audición|lectura|lateralidad",
      "En la epilepsia activa, el ___ tenía TDAH en la muestra de Reilly.|33 %|3 %|93 %",
      "La medicación antiepiléptica no se retira sin consultar con ___.|neurología|la escuela|logopedia"
    ],
    tf: [
      "Tener una crisis significa tener epilepsia.|F|La epilepsia es la tendencia duradera a tener crisis.",
      "La evaluación neuropsicológica se recomienda de forma rutinaria en la epilepsia.|V",
      "La epilepsia rolandica no tiene ninguna repercusión cognitiva.|F|Se asocia a diferencias en todas las áreas cognitivas.",
      "Un niño puede tener ausencias también mientras juega o come.|V"
    ],
    q: [
      "Una maestra cuenta que una niña se queda parada a media frase, no responde si la tocan y sigue como si nada. ¿Qué se hace?|Consultar por ausencias|Pedirle que preste más atención en clase|Cambiarla de sitio|El comienzo brusco y la falta de respuesta distinguen la ausencia del despiste.",
      "Una niña sana empieza en cuatro días con insomnio, conducta extraña, crisis y movimientos raros. Hay que pensar en…|Encefalitis anti-NMDA|Un brote psicótico|Un trastorno de Tourette|Parece un brote psicótico, pero es autoinmune y tratable.",
      "Un niño que hablaba parece sordo, pero oye bien. Durante el sueño tiene actividad epiléptica. Es compatible con…|Landau-Kleffner|TDL|Mutismo selectivo|Es una afasia adquirida con epilepsia.",
      "¿Qué aporta la neuropsicología antes de una cirugía de la epilepsia?|La línea base|La dosis del fármaco|El permiso legal para operar|También ayuda a estimar qué se arriesga."
    ],
    inc: [
      "Sobre la medicación antiepiléptica|Se puede retirar de golpe si el niño va lento|Puede dar sueño|No toda dificultad se debe a ella|Retirarla de golpe es peligroso: se decide con neurología."
    ],
    seq: [],
    cls: [
      "Ausencia o despiste|Ausencia: comienzo brusco; no responde; no lo recuerda|Despiste: comienzo gradual; responde; aparece si se aburre"
    ] }
] },
{ n: 16, t: "Rehabilitar creciendo", cap: 5, pir: "media", mods: [
  { t: "Principios",
    tip: "Rehabilitar es recuperar lo que se tenía; habilitar, construir lo que nunca llegó. Se restaura, se compensa y se adapta el entorno, casi siempre a la vez. Las metas son del niño: concretas, medibles y con fecha. La generalización hay que programarla.",
    v: [
      "Habilitar=Ayudar a construir una función que no llegó a desarrollarse",
      "Rehabilitar=Ayudar a recuperar una función perdida",
      "Restaurar=Practicar la función para mejorarla",
      "Compensar=Llegar por otra vía, como una agenda o un teclado",
      "Adaptar el entorno=Menos ruido, otra ubicación o instrucciones de una en una",
      "GAS=Escala que mide el grado en que se alcanza una meta",
      "CIF=Clasificación que distingue función, actividad y participación",
      "Generalización=Usar lo aprendido en otros lugares y con otras personas"
    ],
    g: [
      "Con Leo, nacido muy prematuro, se trata sobre todo de ___.|habilitar|rehabilitar|restaurar",
      "El aprendizaje sin errores se reserva para problemas graves de ___.|memoria|conducta|visión",
      "Quedarse fuera de un juego afecta al plano de la ___.|participación|función|estructura",
      "Con niños pequeños, lo que antes da frutos suele ser adaptar el ___.|entorno|test|horario de sueño",
      "La clasificación CIF es de la ___.|OMS|AAIDD|OCDE"
    ],
    tf: [
      "«Mejorar la memoria de trabajo» es una buena meta para una niña de 9 años.|F|Una meta sale de lo que ella quiere y es concreta, medible y con fecha.",
      "Se puede mejorar la participación aunque la función apenas cambie.|V",
      "Lo aprendido en el despacho pasa solo a la vida diaria.|F|La generalización hay que programarla: casa, clase y otras personas.",
      "Restaurar, compensar y adaptar suelen combinarse.|V"
    ],
    q: [
      "¿Cuál es una buena meta para Noa?|Acabar los deberes en 45 minutos|Mejorar sus funciones ejecutivas en general|Estimular su cerebro cada tarde|Es concreta y medible. Se le añaden plazo y frecuencia.",
      "Un niño con daño cerebral usa alarmas y una agenda para no olvidar tareas. Es un ejemplo de…|Compensar|Restaurar|Habilitar|Llega al mismo sitio por otra vía.",
      "Un niño no consigue abrocharse. En la CIF, eso describe…|La actividad|La función|La participación|La función sería coordinar mano y vista.",
      "Una niña con amnesia grave aprende un recorrido. ¿Qué técnica está más indicada?|Aprendizaje sin errores|Ensayo y error sin ayudas|Repetir el recorrido una sola vez|Evita que practique el fallo cuando la memoria es muy mala."
    ],
    inc: [
      "Sobre lo que hace que un aprendizaje se quede|Las ayudas se retiran de golpe|La práctica se reparte|Se trabajan tareas reales|Las ayudas se retiran despacio."
    ],
    seq: [],
    cls: [
      "Tres caminos|Restaurar: practicar la función|Compensar: agenda; teclado|Adaptar el entorno: menos ruido; otra ubicación"
    ] },
  { t: "Qué funciona",
    tip: "En el daño cerebral infantil, lo mejor apoyado es intervenir con la familia y trabajar directamente atención, memoria y función ejecutiva. Hay que medir antes, durante y después. Gimnasia cerebral, cámara hiperbárica, células madre comerciales y Doman-Delacato no han demostrado beneficio.",
    v: [
      "Laatsch=Revisó la rehabilitación del daño cerebral infantil en 2007 y 2020",
      "Resolver problemas en familia=Programa que enseña a nombrar, elegir y revisar",
      "Shari Wade=Estudió la resolución de problemas en familia en línea",
      "Metilfenidato tras traumatismo=Puede mejorar la atención sostenida, según un ensayo pequeño",
      "Doman-Delacato=Método que no ha demostrado beneficio",
      "Gimnasia cerebral=Hace mejorar en el propio juego",
      "Plan sin cambios=Se revisa si en seis u ocho semanas nada se mueve",
      "Recuperar a intervalos crecientes=Técnica de consulta para la memoria"
    ],
    g: [
      "En 2020, ___ de los 56 estudios revisados eran de la máxima calidad.|27|1|56",
      "El programa de resolución de problemas ayuda sobre todo a los ___.|mayores|bebés|recién lesionados",
      "Si nada mejora, se cambia el plan y no se ___ al niño.|culpa|mide|escucha",
      "Ante la dificultad ejecutiva, en clase ayudan los trabajos por ___.|fases|sorpresa|parejas fijas",
      "La terapia ocupacional funciona mejor si trabaja ___.|actividades|músculos sueltos|teoría"
    ],
    tf: [
      "Los juegos de gimnasia cerebral mejoran la vida diaria.|F|Hacen mejorar en el juego.",
      "La misma ayuda puede llegar demasiado pronto.|V",
      "La cámara hiperbárica ha demostrado beneficio en el daño cerebral infantil.|F|No lo ha demostrado, cuesta dinero y puede tener riesgos.",
      "La familia es parte de la intervención con más apoyo.|V"
    ],
    q: [
      "Unos padres piden opinión sobre células madre en una clínica privada. ¿Qué respuesta es mejor?|Clara y respetuosa|Evitar el tema para no discutir|Reprocharles que lo hayan pensado|No han demostrado beneficio y la familia está desesperada.",
      "Un niño tiene muy mala memoria tras un accidente. En clase le ayuda…|Tener los apuntes dados|Exámenes de recordar sin pistas|Copiar toda la pizarra a mano|También las preguntas de reconocer.",
      "¿Cómo se sabe si el plan funciona?|Midiendo una conducta|Preguntando si está contento con la terapia|Repitiendo el WISC cada semana|Se elige una conducta y se cuenta antes, durante y después.",
      "En Wade et al. (2018), los niños pequeños recién lesionados…|No se beneficiaron en conducta|Fueron los que más mejoraron en conducta|No pudieron participar en ningún grupo|Los del grupo de comparación iban mejor."
    ],
    inc: [
      "Sobre la rehabilitación del daño cerebral infantil|En 2007 abundaban los estudios de máxima calidad|Hoy hay más estudios de calidad|Se recomienda trabajar con la familia|En 2007 se encontró un solo estudio de máxima calidad."
    ],
    seq: [],
    cls: [
      "¿Con apoyo o sin él?|Con apoyo: intervenir con la familia; trabajar atención y memoria|Sin apoyo: cámara hiperbárica; Doman-Delacato; células madre comerciales"
    ] },
  { t: "La escuela",
    tip: "Volver al colegio es una meta de salud. Se prepara con una reunión antes del alta, una persona de referencia y un horario gradual. El niño «que parece el de antes» conserva lo sabido y falla en lo nuevo. Conviene revisar antes de cada cambio de etapa.",
    v: [
      "Persona de referencia=Adulto del centro a quien acudir durante la vuelta",
      "Horario gradual=Vuelta a clase poco a poco y con pausas previstas",
      "«Parece el de antes»=Conserva lo que sabía y tropieza con lo nuevo",
      "Revisión antes del cambio=Se adelanta a las exigencias de la nueva etapa",
      "Aula hospitalaria=Atención educativa durante un ingreso",
      "Apoyo educativo específico=Grupo amplio de necesidades que incluye las especiales",
      "Página con lo esencial=Qué le cuesta, qué ayuda y cuándo avisar",
      "Escalón escolar=Aumento de exigencia que hace visible una dificultad"
    ],
    g: [
      "La reunión entre familia, hospital y escuela se hace antes del ___.|alta|verano|ingreso",
      "Tras un daño adquirido, las dificultades aparecen con lo ___.|nuevo|aprendido|repetido",
      "Qué se cuenta a los compañeros se decide con el ___.|niño|inspector|delegado",
      "Las necesidades educativas especiales están ligadas a discapacidad o trastornos ___.|graves|leves|pasajeros",
      "Al equipo docente se le pregunta primero qué hace ___ el alumno.|bien|mal|tarde"
    ],
    tf: [
      "Si saca buena nota en el primer control, el niño ya está recuperado.|F|Puede conservar lo que sabía y tropezar con los aprendizajes nuevos.",
      "La información del profesorado vale tanto como un test.|V",
      "Conviene esperar al primer suspenso para revisar los apoyos.|F|Se revisa antes de cada cambio de etapa.",
      "Volver al colegio es una meta de salud.|V"
    ],
    q: [
      "Dos trimestres después de un traumatismo dicen de un niño que «se ha vuelto vago». ¿Qué explicación hay que valorar?|Le cuesta lo nuevo|Ha perdido el interés sin motivo|Está imitando a otros compañeros|El daño adquirido se nota más en los aprendizajes nuevos.",
      "¿Cuándo conviene revisar a un niño con una lesión temprana?|Antes de cada etapa|Cuando repita curso|Al cumplir la mayoría de edad|Al subir la exigencia pueden aparecer dificultades ocultas.",
      "Una niña vuelve a clase tras un ictus. ¿Qué se prepara primero?|Una reunión con la escuela|Un examen de todo lo que ha perdido|Un cambio de colegio|Se hace antes del alta o cuanto antes.",
      "¿Qué pregunta ayuda más en la cita con el equipo docente?|¿Qué habéis probado ya?|¿Por qué no estudia más en casa?|¿Quién tiene la culpa?|También qué hace bien y en qué momento del día se rompe."
    ],
    inc: [
      "Sobre la vuelta al colegio|El niño debe volver a jornada completa el primer día|Hace falta una persona de referencia|Se prevén pausas|El horario es gradual."
    ],
    seq: [
      "Preparar la vuelta al colegio|Reunión entre familia, hospital y escuela>Persona de referencia>Horario gradual con pausas>Decidir con el niño qué se cuenta>Página con lo esencial"
    ],
    cls: [] },
  { t: "Familia y paso a la vida adulta",
    tip: "La pérdida ambigua es el duelo por alguien que está, pero ha cambiado. Ante los enfados se busca qué pasa antes y se enseña una salida. El paso a los servicios de adultos se prepara desde los 13–14 años, con medidas de apoyo si hacen falta, no con la sustitución de su voluntad.",
    v: [
      "Pérdida ambigua=Duelo por alguien que está, pero ha cambiado",
      "Transición=Paso preparado de los servicios infantiles a los de adultos",
      "Ley 8/2021=Medidas de apoyo para tomar decisiones, sin sustituir la voluntad",
      "Tarjeta de pausa=Salida que se enseña para pedir un descanso",
      "Hermanos=Callan para no molestar y conviene preguntar por ellos",
      "Contar su historia=Que el joven sepa explicarla en dos minutos",
      "Informe actualizado=Se prepara antes de salir de pediatría",
      "Origen de los enfados=Fatiga, frustración o dificultad para frenar"
    ],
    g: [
      "La transición se prepara desde los ___ años.|13–14|17–18|6–7",
      "Ante una conducta difícil se busca qué pasa ___.|antes|en la tele|de noche",
      "La Ley 8/2021 habla de medidas de ___.|apoyo|castigo|aislamiento",
      "A la familia le ayuda tener un teléfono y un ___.|nombre|expediente|abogado",
      "Hay más malestar en los padres si coinciden traumatismo y ___.|TDAH|miopía|bilingüismo"
    ],
    tf: [
      "Sentir una pérdida ambigua es una forma de ingratitud.|F|Es un duelo comprensible. Ponerle palabras alivia.",
      "En la transición se habla también de sexualidad, alcohol y conducir.|V",
      "Pasado el primer año de la lesión ya no hay nada que hacer.|F|En un estudio, la recuperación siguió hasta el tercer año, y siempre se puede adaptar.",
      "Atender a los padres mejora el entorno del niño.|V"
    ],
    q: [
      "«Mi hijo está vivo y lo celebro, pero echo de menos al de antes». ¿Qué es?|Pérdida ambigua|Rechazo del hijo|Depresión grave de inicio brusco|Es un duelo por alguien que está, pero ha cambiado.",
      "Un niño con daño cerebral estalla cada tarde a la hora de los deberes. ¿Qué se prueba primero?|Bajar la exigencia ahí|Castigarle sin recreo al día siguiente|Ignorar cada enfado|Se busca qué lo dispara y se enseña a pedir una pausa.",
      "Una chica de 14 años con epilepsia siempre entra a consulta con su madre, que habla por ella. ¿Qué conviene?|Dejarle un rato a solas|Esperar a que cumpla los 18 años|Hablar solo con la madre|Practica la autonomía que necesitará en los servicios de adultos.",
      "Un joven con lesión cerebral necesita ayuda para decidir sobre su dinero. La Ley 8/2021 plantea…|Medidas de apoyo|Que decida siempre otra persona por él|Retirarle todos los derechos|No se sustituye su voluntad."
    ],
    inc: [
      "Sobre el paso a la vida adulta|Empieza a prepararse el día que cumple 18 años|Incluye estudios y empleo con apoyos|Muchos dejan de acudir a consulta|Se prepara desde los 13–14 años."
    ],
    seq: [],
    cls: [
      "¿Ayuda a la familia?|Ayuda: información breve por escrito; descanso; otras familias|No ayuda: una centralita sin nombres; olvidar a los hermanos"
    ] }
] }
);

SP.register(window.COURSE);
})({});
