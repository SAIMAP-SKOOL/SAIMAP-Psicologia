(function(window){
// SAIMAP Psicología · EMDR en casos complejos
// Contenido alineado con el temario SAIMAP «EMDR en casos complejos» (v1.0, diciembre de 2026).
// Curso de la ruta de especialización en trauma (no es una asignatura del grado). No capacita para aplicar EMDR.
window.COURSE = {
  id: "emdr-avanzado",
  title: "EMDR en casos complejos",
  short: "EMDR complejo",
  area: "Trauma e intervención especializada",
  rutas: { grado: null, pir: null },
  temario: "EMDR-en-Casos-Complejos_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Pensar el caso antes de tocarlo", from: 1, to: 2 },
    { n: 2, t: "Trauma repetido: TEPT complejo, disociación y creencias", from: 3, to: 6 },
    { n: 3, t: "Intervenir pronto y en grupo", from: 7, to: 9 },
    { n: 4, t: "Pérdida, herencia y cambio", from: 10, to: 12 },
    { n: 5, t: "Infancia y adolescencia", from: 13, to: 15 },
    { n: 6, t: "Innovar sin perder el rumbo", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · EMDR complejo · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué cambia cuando el caso es complejo", cap: 1, pir: "baja", mods: [
  { t: "Del protocolo estándar al caso difícil",
    tip: "La complejidad puede venir de tres lugares: la historia, la presentación y el contexto. Cada uno plantea un problema práctico distinto: elegir recuerdos, ajustar la dosis o decidir si se interviene, cuándo y con qué formato. Basta uno de los tres para que el protocolo exija decisiones añadidas. Complejo no significa grave ni intratable, y el mapa es un esquema docente, no una clasificación validada.",
    v: [
      "Caso complejo=El que exige decisiones que el protocolo no resuelve por sí solo",
      "Complejidad por la historia=Trauma repetido, temprano o causado por otra persona, a menudo cercana",
      "Complejidad por la presentación=Disociación, mala regulación emocional u otros trastornos añadidos",
      "Complejidad por el contexto=Suceso reciente, hospital, grupo, infancia o amenaza que continúa",
      "Problema de elección=Hay demasiados recuerdos y ninguna línea temporal nítida",
      "Problema de dosis=Cuánto recuerdo se puede activar sin que la persona deje de estar presente",
      "Caso sencillo de formular=Recuerdo claro, con un antes y un después, en una vida estable",
      "Esquema docente=Mapa que ayuda a hacerse mejores preguntas, pero que no se ha validado"
    ],
    g: [
      "Cuando la complejidad viene de la historia, el problema práctico principal es ___.|elegir el recuerdo|ajustar la dosis|decidir el formato",
      "Que la amenaza continúe es una fuente de complejidad ligada ___.|al contexto|a la historia|a la presentación",
      "El mapa de las tres fuentes de complejidad es un esquema ___.|docente|validado|diagnóstico",
      "Un inicio del trauma en la infancia se asocia a resultados ___ en las terapias centradas en el trauma.|peores|nulos|iguales",
      "Una persona con un único suceso puede estar muy grave y tener un caso ___ de formular.|sencillo|imposible|complejo"
    ],
    tf: [
      "Para que un caso exija decisiones añadidas basta con que esté presente una de las tres fuentes de complejidad.|V",
      "Un caso es complejo cuando los síntomas son muy graves.|F|Son planos distintos: un único suceso puede causar un cuadro gravísimo y ser sencillo de formular.",
      "Una historia larga de trauma infantil hace ineficaces las terapias centradas en el trauma.|F|También funcionan en adultos con trauma infantil, aunque el inicio en la infancia se asocia a peores resultados.",
      "La comorbilidad con otros trastornos forma parte de la complejidad de la presentación.|V"
    ],
    q: [
      "Iván tiene un TEPT por un suceso único. Al hablar de él se queda ausente y después no recuerda parte de la conversación. ¿Qué decisión añade su caso?|Qué dosis de recuerdo puede tolerar|Qué recuerdo elegir entre muchos posibles|Si ha pasado tiempo suficiente para tratar|La dificultad está en la presentación: hay que ajustar cuánto recuerdo se activa sin que pierda el presente.",
      "Marta creció con un padre violento y no recuerda un suceso concreto, sino años de miedo. ¿De dónde procede sobre todo la complejidad?|De la historia|Del contexto|De la presentación|El trauma fue repetido, temprano e interpersonal. El problema es elegir entre muchos recuerdos sin una línea temporal clara.",
      "¿Qué descripción orienta mejor las decisiones clínicas?|Se desconecta al recordar y hoy está segura|Es un caso complejo que necesita mucho tiempo|Tiene un trauma grave de difícil tratamiento|La etiqueta «caso complejo» no orienta. Describir recuerdos, desconexión y seguridad actual sí permite decidir.",
      "¿Por qué una adolescente maltratada, que se disocia y vive en un entorno inseguro, ilustra bien el mapa?|Porque reúne las tres fuentes a la vez|Porque prueba que las tres son necesarias|Porque su caso es grave y no complejo|Coinciden historia, presentación y contexto. Pero no hace falta que se junten: basta con una."
    ],
    inc: [
      "Sobre los casos complejos|El término equivale a caso de mal pronóstico|El término por sí solo no orienta decisiones|El contexto puede ser la única dificultad|Complejo no es sinónimo de grave ni de intratable. Lo útil es precisar de dónde viene la dificultad."
    ],
    seq: [],
    cls: [
      "Fuente de complejidad|Historia: trauma repetido; inicio temprano; agresor cercano|Presentación: disociación; mala regulación emocional; otros trastornos|Contexto: suceso de hace días; ingreso hospitalario; amenaza actual"
    ] },
  { t: "Fidelidad con criterio",
    tip: "La fidelidad es el grado en que un tratamiento se aplica como fue diseñado. Los cambios pueden ser de forma, de dosis, de estructura o de núcleo, y cuanto más profundos son, menos sirven los datos del protocolo estándar. Hase (2021) propone unos elementos centrales con margen alrededor. Rosen (1999) avisó de que la falta de fidelidad puede usarse para descartar resultados desfavorables, así que se mide antes de conocer el resultado.",
    v: [
      "Fidelidad=Grado en que un tratamiento se aplica tal como fue diseñado y estudiado",
      "Elementos centrales=Componentes que definen una terapia y fuera de los cuales cabe adaptar",
      "Cambio de forma=Usar toques en las manos si seguir los dedos molesta",
      "Cambio de dosis=Tandas más cortas o trabajo con un solo fragmento del recuerdo",
      "Cambio de estructura=Trabajar en grupo o a los pocos días del suceso",
      "Cambio de núcleo=Prescindir del recuerdo o de la evaluación",
      "Hase (2021)=Propuso un núcleo definido del EMDR que incluye la relación terapéutica",
      "Rosen (1999)=Criticó que se culpara a la mala aplicación de los resultados desfavorables"
    ],
    g: [
      "Pasar de un formato individual a uno grupal es un cambio de ___.|estructura|forma|dosis",
      "Si se prescinde del recuerdo, el cambio afecta ___.|al núcleo|a la forma|a la dosis",
      "La propuesta de Hase sobre los elementos centrales del EMDR es de carácter ___.|teórico|experimental|metaanalítico",
      "Un cambio de dosis exige un motivo clínico y una revisión ___.|frecuente|final|externa",
      "La fidelidad debe medirse ___ conocer el resultado del tratamiento.|antes de|después de|al"
    ],
    tf: [
      "Una intervención grupal con dibujos necesita evidencia propia, porque no basta la del protocolo estándar.|V",
      "Hase (2021) demostró con ensayos qué componentes del EMDR son imprescindibles.|F|Es una propuesta teórica: ordena la discusión, pero no demuestra qué piezas son imprescindibles.",
      "Cambiar los movimientos oculares por toques en las manos deja sin valor los datos del protocolo estándar.|F|Es un cambio de forma y se parece mucho a lo investigado. Basta con explicarlo y anotarlo.",
      "Si el fallo de un ensayo se atribuye siempre a una mala aplicación, ningún dato puede contradecir la terapia.|V"
    ],
    q: [
      "Una terapeuta acorta las tandas de un paciente que se queda ausente. Anota el motivo, el cambio y cuándo lo revisará. ¿Cómo se valora?|Como una adaptación con criterio|Como un abandono del protocolo|Como un cambio del núcleo del EMDR|Es un cambio de dosis justificado, descrito y con revisión prevista. Por eso se puede evaluar.",
      "Tras un ensayo desfavorable, un equipo revisa las grabaciones por primera vez y concluye que el EMDR se aplicó mal. ¿Qué problema tiene?|Valora la fidelidad con el resultado ya conocido|Valora la fidelidad con grabaciones de sesiones|Valora la fidelidad con criterios muy estrictos|Las grabaciones son un buen medio. El fallo es de orden: la fidelidad se fija y se mide antes de conocer el resultado.",
      "¿Por qué importa la fidelidad al aplicar un tratamiento estudiado?|Los ensayos probaron un procedimiento concreto|Las guías prohíben cualquier cambio de formato|Los pacientes prefieren protocolos sin cambios|Si se elimina una parte importante, los resultados de los ensayos dejan de respaldar lo que se hace.",
      "¿Qué cambio se aleja más de lo que respaldan los ensayos del protocolo estándar?|Suprimir la fase de evaluación|Acortar bastante cada tanda|Usar toques en lugar de dedos|Es un cambio de núcleo: hay que reconocer que ya no se aplica el tratamiento estudiado."
    ],
    inc: [
      "Sobre fidelidad y flexibilidad|Son enemigas: adaptar es siempre perder fidelidad|Se adapta mejor cuando se sabe de qué se parte|Solo se puede evaluar una adaptación descrita|No son enemigas. El problema es cambiar sin motivo ni registro, porque entonces no se sabe qué ayudó."
    ],
    seq: [
      "Tipos de cambio, del más cercano al más alejado del protocolo estudiado|Cambio de forma>Cambio de dosis>Cambio de estructura>Cambio de núcleo"
    ],
    cls: [
      "Tipo de cambio|Dosis: tandas más cortas; un solo fragmento del recuerdo|Estructura: formato grupal; intervenir a los pocos días|Núcleo: prescindir del recuerdo; prescindir de la evaluación"
    ] },
  { t: "La escalera de la evidencia",
    tip: "El EMDR tiene un apoyo sólido en el TEPT, que se debilita al cambiar la población, el momento o el formato. El peldaño informa de la confianza que merece el dato, no del tamaño del efecto: en GRADE, una certeza baja significa que la estimación puede cambiar con estudios nuevos. La ISTSS lo recomienda con fuerza en el TEPT, pero no tiene una recomendación específica para el TEPT complejo. Un protocolo publicado no es un protocolo validado.",
    v: [
      "Escalera de la evidencia=Orden de las aplicaciones del EMDR según la solidez de sus estudios",
      "Ensayo controlado aleatorizado=Reparte al azar a los participantes entre dos o más condiciones",
      "Metaanálisis=Combina varios ensayos y vale lo que valgan los que reúne",
      "Estudio sin control=Mide antes y después en un solo grupo, sin aclarar por qué hubo mejoría",
      "Descripción clínica=Cuenta cómo se trabaja y qué se observa, y genera hipótesis sin probarlas",
      "GRADE=Sistema que califica la certeza de la evidencia",
      "Protocolo validado=Procedimiento comparado con controles, en pacientes y con réplicas",
      "Documento de posición=Texto razonado de expertos que no equivale a una recomendación"
    ],
    g: [
      "La recomendación de la ISTSS sobre el EMDR para el TEPT en adultos y niños es ___.|fuerte|condicional|negativa",
      "El diseño que mejor separa el efecto del tratamiento de la mejoría espontánea es el ___.|ensayo aleatorizado|estudio antes-después|informe de expertos",
      "El uso del EMDR en grupos se apoya sobre todo en ___.|estudios sin control|varios metaanálisis|descripciones clínicas",
      "En la escalera, el trabajo transgeneracional está en el peldaño de ___.|la descripción clínica|los estudios sin control|los ensayos pequeños",
      "El peldaño de la escalera informa de la ___ que merece un dato.|confianza|difusión|magnitud"
    ],
    tf: [
      "Una certeza baja según GRADE significa que el tratamiento tiene un efecto pequeño.|F|GRADE valora la confianza en la estimación, no su tamaño. Con certeza baja, el dato puede cambiar.",
      "En un estudio sin control se puede comprobar que la gente mejoró, pero no por qué.|V",
      "La ISTSS recomienda el EMDR en el TEPT complejo con la misma fuerza que en el TEPT.|F|No hay una recomendación específica para el TEPT complejo, solo documentos de posición.",
      "Un manual detallado y muchos cursos no hacen que un protocolo suba de peldaño.|V"
    ],
    q: [
      "Un centro quiere adoptar un protocolo con manual, nombre registrado y un piloto favorable de sus propios autores. ¿Cómo está ese protocolo?|Publicado, pero sin validar|Validado, pero sin difundir|Validado, a falta de una guía|Validar exige compararlo, con pacientes, y que otros equipos obtengan resultados parecidos.",
      "¿Qué enseña la intervención en urgencias de Gil-Jardiné?|Que un piloto prometedor puede no confirmarse|Que un ensayo mayor confirma siempre al piloto|Que en urgencias el EMDR empeora los síntomas|El piloto de 2018 tuvo buenos resultados, y el ensayo posterior, más grande, no confirmó el beneficio.",
      "¿Qué recoge un documento de posición como los de la ISTSS sobre el TEPT complejo?|El parecer razonado de un grupo de expertos|El resultado combinado de varios ensayos|La recomendación fuerte de una guía clínica|Orienta, pero no equivale a una recomendación basada en ensayos.",
      "Las personas de un grupo mejoran tras un taller de EMDR y no hubo grupo de comparación. ¿Qué se puede concluir?|Que mejoraron, sin saber la causa|Que el EMDR causó esa mejoría|Que el taller no tuvo efecto|Sin control no se separa el efecto del tratamiento de la mejoría espontánea ni de otros factores."
    ],
    inc: [
      "Sobre los peldaños de la evidencia del EMDR|El duelo está en el peldaño de los metaanálisis|El TEPT en adultos está en el peldaño más sólido|El trauma infantil en adultos tiene varios ensayos|El duelo está en el tercer peldaño: un ensayo o ensayos pequeños."
    ],
    seq: [
      "Escalera de la evidencia, de mayor a menor apoyo|Metaanálisis de ensayos aleatorizados>Varios ensayos>Un ensayo o ensayos pequeños>Sobre todo estudios sin control>Descripción clínica"
    ],
    cls: [
      "Peldaño de cada aplicación|Metaanálisis: TEPT en adultos; TEPT en menores|Estudios sin control: grupos; trastornos disociativos|Descripción clínica: transgeneracional; crecimiento; niños preverbales"
    ] },
  { t: "Alcance, formación y ética",
    tip: "Aplicar EMDR exige habilitación sanitaria, formación estándar acreditada y supervisión clínica, y los casos complejos añaden requisitos. La competencia se pregunta con cada persona, y derivar es una decisión profesional correcta. Si la intervención tiene poco apoyo, el consentimiento debe decirlo y mencionar las alternativas con más respaldo. Medir y registrar, también los empeoramientos, forma parte de la ética.",
    v: [
      "Competencia profesional=Pregunta que se repite con cada persona, no un título que se obtiene una vez",
      "Consentimiento informado=Decisión con información clara sobre apoyo, alternativas y riesgos",
      "Derivación=Decisión correcta cuando falta preparación, explicada pronto y con claridad",
      "Formación infantil específica=Requisito de EMDR Europe para tratar a niños y adolescentes",
      "Habilitación sanitaria=Condición para aplicar EMDR, junto a la formación acreditada y la supervisión",
      "Guía mhGAP=Texto de la OMS que incluye el EMDR y avisa de su carácter técnico",
      "Registro de empeoramientos=Dato que corrige la impresión optimista del terapeuta",
      "Trabajo en circuito=Integrarse en un equipo en hospitales, emergencias o grupos"
    ],
    g: [
      "Tratar trastornos disociativos graves exige formación clínica propia y ___ especializada.|supervisión|acreditación|medicación",
      "La guía mhGAP de la OMS advierte de que el EMDR es delicado en manos ___.|no especializadas|no universitarias|no supervisadas",
      "Informar de que una propuesta está menos estudiada permite ___ con la información completa.|decidir|tratar|evaluar",
      "En un hospital, el terapeuta debe trabajar ___.|dentro de un equipo|por su cuenta|solo en grupo",
      "Los instrumentos con los que se seguirán los síntomas se deciden ___ el tratamiento.|antes de empezar|al finalizar|tras iniciar"
    ],
    tf: [
      "Un curso avanzado de EMDR basta para tratar trastornos disociativos graves.|F|Requieren formación clínica propia y supervisión especializada, además de lo exigido para aplicar EMDR.",
      "Si no se sabe qué hacer cuando el caso se complica, derivar es una decisión profesional correcta.|V",
      "Reconocer que una propuesta está poco estudiada es motivo suficiente para no ofrecerla.|F|Decirlo no le quita valor: permite decidir. Lo inaceptable es prometer o presentar hipótesis como hechos.",
      "El seguimiento debe preguntar también por los empeoramientos, no solo por las mejoras.|V"
    ],
    q: [
      "Julián pide «EMDR para el duelo» cuatro meses después de morir su hermano. Está triste, trabaja, ve a sus amigos y no tiene imágenes traumáticas. ¿Qué procede?|Explicar que la mayoría de duelos no necesita terapia|Ofrecerle el EMDR, ya que es el tratamiento que pide|Comenzar una fase larga de estabilización emocional|Ofrecer EMDR solo porque lo pide atendería la demanda sin atender a la persona.",
      "Una psicóloga con formación básica en EMDR recibe a una niña de ocho años con TEPT. ¿Qué le falta para tratarla con EMDR?|Formación específica infantil|Un curso de emergencias|Un informe del colegio|EMDR Europe exige una formación infantil específica, además de la básica.",
      "¿Qué debe añadir el consentimiento si la intervención está en un peldaño bajo?|Que tiene poco apoyo y qué alternativas hay|Que está probada aunque falten ensayos|Que no podrá interrumpirse una vez iniciada|La persona debe conocer el apoyo real, las alternativas con más respaldo y que puede parar.",
      "¿Cómo conviene hacer una derivación?|Pronto, con motivos y plan intermedio|Tarde, una vez agotadas las técnicas|Pronto y sin comentar los motivos|Se explica a quién se deriva, por qué y qué pasará mientras tanto, para que no se viva como un rechazo."
    ],
    inc: [
      "Sobre la ética en los casos complejos|Es lícito prometer resultados si el caso es sencillo|La persona puede parar o cambiar de opinión|La impresión del terapeuta suele ser optimista|Prometer resultados no es aceptable. Tampoco presentar una hipótesis como un hecho."
    ],
    seq: [],
    cls: [
      "Requisito para el trabajo con EMDR|Para aplicarlo en cualquier caso: habilitación sanitaria; formación estándar acreditada; supervisión clínica|Añadido según el caso: formación infantil; formación en disociación grave; integración en un equipo hospitalario"
    ] }
] },
{ n: 2, t: "El mapa del caso: qué recuerdo y en qué orden", cap: 1, pir: "baja", mods: [
  { t: "De los síntomas a los recuerdos",
    tip: "Conceptualizar es proponer qué experiencias mantienen hoy el problema y en qué orden trabajarlas. El primer método (de Jongh et al., 2010) va de los síntomas a los sucesos que los originaron o agravaron, y el segundo parte de una creencia negativa. El primero encaja si el inicio fue adulto, hay pocos recuerdos y los síntomas están delimitados. Es una propuesta de expertos: no se ha demostrado que elegir así dé mejores resultados.",
    v: [
      "Conceptualización=Hipótesis sobre qué experiencias y situaciones mantienen el problema actual",
      "Primer método=Va de los síntomas a los sucesos que los originaron o agravaron",
      "Segundo método=Parte de una creencia negativa y busca las experiencias que la sostienen",
      "Suceso de origen=Experiencia con la que empezó el problema actual",
      "Agravante=Suceso posterior al inicio que intensifica o amplía el problema",
      "Floatback=Retroceder desde una sensación actual hasta una experiencia anterior",
      "Hipótesis comprobable=Si el recuerdo mantiene el problema, al procesarlo bajarán los síntomas",
      "De Jongh et al. (2010)=Autores del modelo de los dos métodos"
    ],
    g: [
      "El primer método parte de ___ y busca los sucesos relacionados.|los síntomas|una creencia|una emoción",
      "Cuando el trauma fue temprano y múltiple, suele ser más útil el ___.|segundo método|primer método|rastreo del afecto",
      "Los autores del modelo consideran el floatback poco ___ si se usa solo.|específico|tolerable|sensible",
      "En el primer método se trabaja antes el suceso ___.|de origen|más doloroso|más antiguo",
      "El modelo de los dos métodos es una propuesta ___.|de expertos|de una guía|de un metaanálisis"
    ],
    tf: [
      "En EMDR hay que empezar por el recuerdo más antiguo de la vida de la persona.|F|Se empieza por el que originó o mantiene el problema actual, que no tiene por qué ser el más antiguo.",
      "Elegir un recuerdo como diana es formular una hipótesis que puede resultar equivocada.|V",
      "Que dos momentos compartan una emoción demuestra que el primero causó el segundo.|F|Compartir una emoción no prueba causalidad. Por eso el floatback es poco específico si se usa solo.",
      "Que el EMDR sea eficaz en el TEPT no demuestra que elegir los recuerdos con el primer método mejore los resultados.|V"
    ],
    q: [
      "Un hombre atribuye su ansiedad a un despido reciente, pero ya evitaba las reuniones diez años antes. ¿Qué papel tiene el despido?|Es un agravante, no el origen|Es el origen y va primero|Es un codo sin relación alguna|Si el problema existía antes, el despido lo empeoró, pero no lo inició. Buscar el origen es el paso que más se descuida.",
      "¿En cuál de estos casos encaja mejor el primer método?|Miedo a los perros tras una mordedura a los treinta|Vergüenza constante tras una infancia con maltrato|Malestar difuso desde siempre, sin inicio claro|Hay inicio adulto, un suceso claro y un síntoma delimitado. Los otros dos carecen de línea temporal nítida.",
      "Si se procesa el recuerdo elegido y los síntomas no bajan, ¿qué indica?|Que la hipótesis era incompleta o errónea|Que hay un recuerdo reprimido por descubrir|Que se debe repetir la misma diana sin fin|Elegir un recuerdo es una hipótesis. Si no se cumple lo previsto, se revisa.",
      "¿Qué sostienen los autores del modelo sobre el primer método?|Que es el que mejor encaja con los ensayos|Que ha superado al segundo en ensayos|Que sirve para cualquier tipo de historia|Encajar con los ensayos publicados no equivale a haber demostrado que esa forma de elegir sea mejor."
    ],
    inc: [
      "Sobre las vías para llegar al recuerdo|El floatback saca a la luz recuerdos ocultos|El rastreo del afecto parte de una sensación actual|El segundo método parte de una creencia negativa|Ninguna vía sirve para «sacar» recuerdos ocultos. Se trabaja con lo que la persona ya recuerda."
    ],
    seq: [
      "Primer método|Listar los síntomas actuales>Agruparlos y elegir el grupo prioritario>Buscar el origen y los agravantes>Ordenar los sucesos>Elegir la diana y aplicar el protocolo>Reevaluar los síntomas"
    ],
    cls: [
      "Método que suele encajar mejor|Primer método: inicio en la vida adulta; pocos recuerdos relevantes; síntomas bien delimitados|Segundo método: trauma temprano y múltiple; sin línea temporal clara; creencia negativa como punto de partida"
    ] },
  { t: "La línea del tiempo y sus codos",
    tip: "La curva de gravedad dibuja el problema a lo largo de los años, de 0 a 10. Los codos son subidas bruscas que invitan a preguntar qué ocurrió, aunque no todos contienen un recuerdo que procesar. La curva es un recuerdo de la gravedad, y una coincidencia temporal sugiere una relación sin demostrarla. Si la línea sale alta y plana desde la infancia, el primer método probablemente no sea el adecuado.",
    v: [
      "Curva de gravedad=Dibujo de la intensidad del problema a lo largo del tiempo",
      "Codo=Punto en que la línea sube de golpe e invita a preguntar qué ocurrió",
      "Eje horizontal=En la línea del tiempo, los años",
      "Eje vertical=En la línea del tiempo, la gravedad de 0 a 10",
      "Línea plana y alta=Dibujo que sugiere que el primer método no es el adecuado",
      "Pregunta abierta=«¿Qué ocurría en tu vida por entonces?»",
      "Pregunta dirigida=«¿Fue por el accidente?», que puede producir falsos codos",
      "Codo sin recuerdo traumático=Un ascenso que obliga a viajar y encarece la evitación"
    ],
    g: [
      "Un codo es un punto en el que la gravedad ___ de golpe.|sube|baja|se estabiliza",
      "La coincidencia temporal entre un suceso y un codo ___ una relación.|sugiere|demuestra|descarta",
      "Preguntar de forma dirigida puede producir codos ___.|falsos|planos|tardíos",
      "La curva de gravedad recoge ___ de la intensidad del problema.|un recuerdo|una medida objetiva|un diagnóstico",
      "Una línea casi plana y alta desde la infancia orienta hacia el ___ método.|segundo|primer|tercer"
    ],
    tf: [
      "Todo codo de la curva señala un recuerdo traumático que debe procesarse.|F|Algunos, como un ascenso laboral, explican por qué empeora el problema sin contener una imagen perturbadora.",
      "Un suceso objetivamente menor que el de origen puede ampliar el problema.|V",
      "El estado actual de la persona puede influir en cómo dibuja la curva.|V",
      "Una curva alta y sin codos no aporta información al plan.|F|Sí informa: indica que el primer método probablemente no sea el adecuado."
    ],
    q: [
      "Elena teme conducir desde un accidente en 2019. También recuerda un susto en bicicleta a los siete años, sin relación con ese miedo. ¿Por dónde empezar?|Por el accidente, que inició el problema|Por el susto infantil, que es más antiguo|Por el susto infantil, que es más fácil|Origen del problema no equivale a recuerdo más antiguo. El susto no tiene relación con el miedo actual.",
      "En 2024 ascienden a Elena a un puesto con viajes y su miedo a conducir se agrava. El ascenso no le trae imágenes perturbadoras. ¿Qué lugar tiene en el plan?|Explica la consulta y guía la práctica|Es la primera diana que hay que procesar|Se descarta por no ser un trauma|Aumenta las ocasiones de afrontar el miedo. Quizá haga falta preparar viajes o hablar con la empresa.",
      "Al trazar la curva, Elena dice que «siempre» fue nerviosa al volante. ¿Para qué sirve comprobar cómo conducía antes de 2019?|Para situar el inicio real del problema|Para demostrar que exagera los síntomas|Para hallar un trauma infantil oculto|La curva mostró que antes apenas había problema, lo que desmiente el «siempre».",
      "¿Qué formulación es preferible al explorar un codo?|¿Qué ocurría en tu vida por entonces?|¿Fue a causa del accidente que tuviste?|¿Verdad que ahí empezó tu trauma?|La pregunta abierta informa. Las dirigidas sugieren una respuesta y pueden crear codos falsos."
    ],
    inc: [
      "Sobre la curva de gravedad|Demuestra qué suceso causó el problema|Puede desmentir que el problema existiera siempre|Se traza a partir de lo que la persona recuerda|La coincidencia temporal sugiere una relación, pero no la demuestra."
    ],
    seq: [],
    cls: [
      "Papel en el caso de Elena|Origen: accidente de 2019|Agravante: frenazo en el túnel de 2022; ascenso con viajes de 2024|Sin prioridad: susto infantil en bicicleta"
    ] },
  { t: "Disparadores, miedos y futuro",
    tip: "El plan sigue un orden habitual: origen, agravantes, disparadores, anticipación y plantilla de futuro. La relación «si… entonces…» concreta la situación, revela la consecuencia temida y apunta al recuerdo que la hace creíble. Imaginar no es hacer: el cambio se comprueba en la vida real. Las reglas para ordenar muchos recuerdos son clínicas, y la generalización se comprueba, no se supone.",
    v: [
      "Disparador=Estímulo actual que activa el recuerdo, como un olor o un tono de voz",
      "Relación si-entonces=Frase que une una situación con la consecuencia temida",
      "Flashforward=Imagen de una catástrofe futura que perturba aunque no haya sucedido",
      "Plantilla de futuro=Imaginar que se afronta la situación de una forma posible",
      "Repaso mental=Recorrer de principio a fin la situación temida para detectar malestar",
      "Generalización=Mejoría de recuerdos parecidos al procesar uno representativo",
      "Recuperar actividades=Volver de forma gradual y segura a lo que se evitaba",
      "Criterios de orden=Relación con el síntoma, perturbación, tolerancia y preferencia"
    ],
    g: [
      "«Si entro en un túnel, entonces me bloquearé» expresa la ___ temida.|consecuencia|emoción|creencia",
      "El flashforward se trabaja si la imagen sigue activa ___ los recuerdos del pasado.|después de atender|antes de explorar|en lugar de tratar",
      "Los criterios para ordenar muchos recuerdos son reglas ___.|clínicas|probadas|diagnósticas",
      "El repaso mental de la situación temida se añade en el ___.|primer método|segundo método|cribado inicial",
      "Procesado el origen, algunos disparadores pierden fuerza y otros exigen ___.|atención aparte|alta inmediata|otro diagnóstico"
    ],
    tf: [
      "Dos personas con el mismo miedo a los túneles pueden necesitar trabajar recuerdos distintos.|V",
      "El flashforward es un recuerdo traumático que se había olvidado.|F|Es una imagen del futuro temido. No es un recuerdo, porque no ha sucedido.",
      "Si se procesa el recuerdo más representativo, se puede dar por hecho que los parecidos han mejorado.|F|La generalización es una esperanza clínica y se comprueba recuerdo a recuerdo.",
      "La plantilla de futuro no sustituye a la práctica real de lo que se evitaba.|V"
    ],
    q: [
      "Tras procesar el accidente y el frenazo, Elena imagina el viaje y se tensa al ver el cartel del túnel. ¿Qué indica?|Que en ese punto queda trabajo|Que el accidente no era el origen|Que ya se puede dar el alta|El repaso mental sirve para eso: detectar momentos que aún generan malestar.",
      "Una paciente teme los túneles: «Si entro, entonces me faltará el aire y me moriré». ¿Qué aporta esta frase al plan?|Orienta hacia el recuerdo que la hace creíble|Demuestra que hubo un accidente en un túnel|Sustituye a la búsqueda del suceso de origen|Concreta la situación, revela lo que se teme y apunta al recuerdo relevante.",
      "Elena imagina sin malestar que conduce por un túnel. ¿Cómo se comprueba que ha alcanzado su objetivo?|Viendo si vuelve a conducir|Repitiendo la imagen en consulta|Midiendo otra vez el SUD|Imaginar no es hacer. La recuperación de lo evitado se planifica y forma parte del tratamiento.",
      "¿Cuál es uno de los criterios para ordenar recuerdos cuando hay muchos?|La capacidad de la persona para tolerarlos|La antigüedad del recuerdo en la biografía|La gravedad que les atribuya un observador|Los cuatro son la relación con el síntoma, la perturbación actual, la tolerancia y la preferencia."
    ],
    inc: [
      "Sobre los disparadores y el futuro|Un flashforward perturba menos por no haber ocurrido|Un tono de voz puede actuar como disparador|La evitación se reduce de forma gradual y segura|La imagen del futuro temido puede perturbar tanto como si fuera un recuerdo."
    ],
    seq: [
      "Orden habitual del plan|Origen>Agravantes>Disparadores>Anticipación>Plantilla de futuro"
    ],
    cls: [
      "Vertiente del plan de Elena|Pasado: accidente de 2019; frenazo en el túnel|Presente: un claxon; lluvia en la autopista|Futuro: imagen de quedar atrapada; conducir hasta otra ciudad"
    ] },
  { t: "Una hipótesis que se revisa",
    tip: "Una buena conceptualización hace una predicción que puede fallar. Para comprobarla se miden dos cosas: el SUD, que indica cuánto perturba el recuerdo, y los síntomas, que indican cómo está la vida. Si el recuerdo ya no perturba y los síntomas siguen, el caso no está cerrado. Individualizar parece razonable, pero no siempre gana: asignar el tratamiento «óptimo» no dio una ventaja significativa (Bremer et al., 2023).",
    v: [
      "SUD=Indica cuánto perturba el recuerdo en este momento",
      "Medida de síntomas=Indica cómo está la vida: trayectos evitados, noches malas, cuestionarios",
      "Recuerdo resuelto, síntoma igual=Situación que obliga a revisar, porque falta algo o no era la clave",
      "Síntoma mejor, recuerdo igual=Quizá actúan otros factores y no conviene insistir por inercia",
      "Alting van Geusau et al.=Asociaron menor intensidad del recuerdo con menos síntomas de TEPT",
      "Bremer et al. (2023)=Probaron si el tratamiento predicho como óptimo daba más mejoría",
      "De Jongh et al. (2024)=Llevan el modelo a experiencias adversas sin criterio A",
      "Fecha de revisión=Momento acordado para comprobar si se cumplió lo previsto"
    ],
    g: [
      "El SUD mide la perturbación del ___.|recuerdo|síntoma|trastorno",
      "En el estudio de Alting van Geusau et al., la relación entre recuerdo y síntomas es una ___.|asociación|causa probada|coincidencia",
      "En Bremer et al., recibir el tratamiento «óptimo» ___ una ventaja significativa.|no tuvo|sí tuvo|mantuvo",
      "Si ni el recuerdo ni los síntomas mejoran, hay que revisar la diana, los bloqueos, la dosis y la ___.|indicación|biografía|acreditación",
      "La aplicación del modelo a experiencias sin criterio A en trastornos de la personalidad es un marco ___.|teórico|validado|normativo"
    ],
    tf: [
      "Un SUD de cero permite dar el caso por resuelto.|F|El SUD solo mide el recuerdo. Hay que comprobar aparte si han cambiado los síntomas.",
      "Una hipótesis de caso es útil porque hace una predicción que puede no cumplirse.|V",
      "El estudio de Alting van Geusau et al. (2025) aisló el efecto del EMDR de otros tratamientos.|F|Procede de un programa intensivo que combinaba tratamientos, y lo hallado es una asociación.",
      "La formulación del caso se comparte con la persona, que puede corregirla.|V"
    ],
    q: [
      "El accidente ya no perturba a una paciente, pero sigue evitando conducir. ¿Qué procede?|Revisar la hipótesis y buscar qué falta|Repetir el accidente hasta que conduzca|Dar el alta porque el recuerdo se procesó|Puede haber otro recuerdo, un miedo distinto o una evitación mantenida por costumbre.",
      "Un paciente duerme y trabaja mejor, aunque el recuerdo tratado le sigue perturbando igual. ¿Qué lectura es prudente?|Quizá actúan otros factores|La hipótesis queda confirmada|El recuerdo es la causa de la mejora|Si los síntomas bajan sin que cambie el recuerdo, no conviene insistir en él por inercia.",
      "¿Qué conclusión permite el análisis de Bremer et al. (2023)?|Personalizar no siempre da una ventaja|Personalizar empeora los resultados|Personalizar duplica la mejoría|La mejoría con el tratamiento señalado como óptimo no fue significativamente mayor.",
      "Un caso lleva semanas atascado. ¿Qué recomienda el temario antes que añadir técnicas?|Volver al mapa del caso|Aumentar las sesiones|Buscar recuerdos ocultos|Se revisa qué se esperaba, qué cambió, qué no encaja, qué hay de nuevo y si se sigue o se ajusta."
    ],
    inc: [
      "Sobre la revisión de la hipótesis|El SUD y los síntomas miden lo mismo|Conviene fijar de antemano una fecha de revisión|Puede llevar a probar un tratamiento distinto|El SUD mide la perturbación del recuerdo, y los síntomas, el estado de la vida diaria."
    ],
    seq: [],
    cls: [
      "Qué mide cada dato|Perturbación del recuerdo: SUD; intensidad emocional al evocar|Síntomas: trayectos evitados; noches malas; puntuación en un cuestionario"
    ] }
] },
{ n: 3, t: "TEPT complejo: qué es y qué funciona", cap: 2, pir: "media", mods: [
  { t: "El diagnóstico de la CIE-11",
    tip: "El TEPT complejo de la CIE-11 suma a los tres grupos de síntomas del TEPT tres alteraciones de la autoorganización: regulación del afecto, autoconcepto negativo y relaciones. El DSM-5-TR no lo incluye como diagnóstico aparte. Se define por los síntomas actuales, no por el tipo de suceso: el trauma repetido, temprano e interpersonal es un factor de riesgo, no un criterio.",
    v: [
      "TEPT complejo=Diagnóstico de la CIE-11 con síntomas de TEPT y de autoorganización alterada",
      "Alteraciones de la autoorganización=Problemas con el afecto, el autoconcepto y las relaciones",
      "Reexperimentación=Síntoma del TEPT que consiste en volver a vivir el suceso en el presente",
      "Autoconcepto negativo=Convicción persistente de no valer nada",
      "ITQ=Autoinforme de Cloitre et al. (2018) que valora ambos bloques y el deterioro",
      "DSM-5-TR=Clasificación que no recoge el TEPT complejo como diagnóstico aparte",
      "Trauma infantil=Historia de adversidad temprana, que es factor de riesgo y no criterio",
      "Diagnósticos excluyentes=Quien cumple el complejo no recibe además el de TEPT"
    ],
    g: [
      "El diagnóstico de TEPT complejo se define por ___.|los síntomas actuales|el tipo de suceso|la edad del trauma",
      "El trauma repetido, temprano e interpersonal es un ___ del TEPT complejo.|factor de riesgo|criterio necesario|síntoma nuclear",
      "La sensación persistente de amenaza actual pertenece al bloque ___.|del TEPT|del autoconcepto|de las relaciones",
      "El ITQ es ___ y no sustituye a la entrevista.|un autoinforme|una observación|una prueba proyectiva",
      "En la CIE-11, los diagnósticos de TEPT y de TEPT complejo son ___.|excluyentes|acumulables|equivalentes"
    ],
    tf: [
      "Una persona con trauma solo en la edad adulta puede recibir el diagnóstico de TEPT complejo.|V",
      "Quien sufrió maltrato repetido en la infancia y tiene TEPT cumple por definición un TEPT complejo.|F|Si no hay alteraciones de la autoorganización, el diagnóstico es TEPT, aunque el trauma fuera repetido.",
      "El DSM-5-TR recoge el TEPT complejo como un subtipo del TEPT.|F|No lo incluye como diagnóstico aparte. Está en la CIE-11, con el código 6B41.",
      "Muchos ensayos sobre trauma infantil no seleccionaron a personas con TEPT complejo de la CIE-11.|V"
    ],
    q: [
      "Un hombre maltratado de niño tiene pesadillas, evitación y alerta constante. Regula bien sus emociones, se valora y mantiene relaciones estables. ¿Qué diagnóstico encaja?|TEPT|TEPT complejo|Los dos a la vez|Faltan las alteraciones de la autoorganización. El trauma infantil por sí solo no convierte el TEPT en complejo.",
      "Una mujer secuestrada a los 35 años tiene TEPT con deterioro, estallidos de ira, sensación de no valer nada y relaciones rotas. ¿Qué encaja mejor?|TEPT complejo, pese al inicio adulto|TEPT, porque el trauma no fue infantil|Historia de adversidad, sin trastorno|El diagnóstico depende de los síntomas actuales. El trauma en la edad adulta no lo excluye.",
      "Un artículo afirma que una terapia «funciona en el TEPT complejo». ¿Qué conviene preguntar primero?|A quién se trató y qué se midió|En qué país se publicó el trabajo|Cuántos años duró el trauma tratado|Muchos ensayos incluyeron TEPT por abusos en la infancia, no el diagnóstico de la CIE-11, que es más reciente.",
      "¿Qué consecuencia práctica tiene el diagnóstico de TEPT complejo?|Conviene medir más áreas que las pesadillas|Obliga a un tratamiento distinto del habitual|Exige retrasar el trabajo con los recuerdos|No dicta por sí solo un tratamiento distinto, pero avisa de que hay más áreas afectadas que seguir."
    ],
    inc: [
      "Sobre el TEPT complejo|Es sinónimo de trauma infantil repetido|Incluye los tres grupos de síntomas del TEPT|Añade dificultades para mantener las relaciones|Son planos distintos: el trauma describe la historia, y el diagnóstico, los síntomas actuales."
    ],
    seq: [],
    cls: [
      "Bloque de síntomas en la CIE-11|TEPT: reexperimentación; evitación; amenaza actual|Autoorganización: regulación del afecto; autoconcepto negativo; relaciones"
    ] },
  { t: "La eficacia tras el trauma infantil",
    tip: "En Karatzias et al. (2019), la TCC y el EMDR superan a la atención habitual en síntomas de TEPT, con certeza moderada para la TCC y baja para el EMDR. No se puede concluir que el EMDR gane: se apoya en muy pocos ensayos y su intervalo es muy ancho. El inicio infantil se asoció a peores resultados y apenas hay datos de EMDR sobre el autoconcepto. Los estudios sin control, como el de Voorendonk et al. (2020), no permiten atribuir la mejoría al EMDR.",
    v: [
      "Karatzias et al. (2019)=Revisión de referencia que separó TEPT y autoorganización",
      "Coventry et al. (2020)=Revisión de trauma complejo que incluyó veteranos y afectados por la guerra",
      "Voorendonk et al. (2020)=Programa intensivo de ocho días sin fase previa ni grupo de control",
      "Hoppen et al. (2023)=Comparó la TCC centrada en el trauma con terapias no centradas en él",
      "Intervalo ancho=Señal de que la estimación del efecto es poco precisa",
      "Certeza moderada=Calificación de la TCC frente a la atención habitual en Karatzias et al. (2019)",
      "Certeza baja=Calificación del EMDR en Karatzias et al. (2019), que no equivale a efecto pequeño",
      "Segundo peldaño=Lugar del EMDR tras el trauma infantil: varios ensayos aleatorizados"
    ],
    g: [
      "En Karatzias et al., el intervalo del EMDR era ___ que el de la TCC.|más ancho|más estrecho|más positivo",
      "En Karatzias et al. (2019), la certeza de la evidencia del EMDR se calificó como ___.|baja|moderada|alta",
      "Solo un ensayo de EMDR aportaba datos sobre ___.|el autoconcepto|la evitación|las pesadillas",
      "En Coventry et al., los efectos fueron ___ en veteranos.|menores|mayores|nulos",
      "Frente a las terapias no centradas en el trauma, la TCC-T mostró una ventaja ___.|modesta|enorme|nula"
    ],
    tf: [
      "En Karatzias et al. (2019), el mayor efecto medio del EMDR demuestra que supera a la TCC.|F|Se apoya en 4 ensayos frente a 27, y su intervalo contiene entero el de la TCC.",
      "El inicio del trauma en la infancia se asoció a un resultado peor.|V",
      "El resultado de Hoppen et al. (2023) sobre la TCC-T se puede aplicar sin más al EMDR.|F|El dato es de la TCC centrada en el trauma y no se extiende sin más al EMDR.",
      "En Hoppen et al. (2023), la TCC centrada en el trauma tuvo también algo más de abandono.|V"
    ],
    q: [
      "Un folleto afirma: «El EMDR cura el 87,7 % de los TEPT complejos», y cita a Voorendonk et al. (2020). ¿Cuál es la objeción principal?|Sin control y con varios componentes a la vez|Sin personas con TEPT complejo en la muestra|Sin ninguna mejoría al final del programa|El programa sumaba exposición, EMDR, ejercicio y psicoeducación, sin grupo de comparación.",
      "¿Qué conclusión sobre los síntomas de TEPT permite Karatzias et al. (2019)?|TCC y EMDR superan a la atención habitual|El EMDR gana a la TCC en trauma infantil|TCC y EMDR son equivalentes entre sí|Ningún intervalo incluye el cero. Pero no se demuestra ni superioridad ni equivalencia entre ambas.",
      "¿Dónde está el principal hueco de datos del EMDR en el TEPT complejo?|En el autoconcepto negativo|En la reexperimentación|En la atención habitual|Solo un ensayo de EMDR aportaba datos sobre él, y es parte de lo que define al TEPT complejo.",
      "¿Qué hallaron Coventry et al. (2020) en personas con trauma complejo?|Mejor resultado al centrarse en el trauma|Mejor resultado al evitar hablar del trauma|Mayores efectos en población de guerra|Las terapias centradas en el trauma superaron a las no centradas. Los efectos fueron menores tras la guerra."
    ],
    inc: [
      "Sobre la eficacia tras el trauma infantil|Una certeza baja prueba que el EMDR no funciona|La TCC se apoya en más ensayos que el EMDR|La preferencia informada pesa en la decisión|Certeza baja significa que nuevos estudios podrían cambiar la estimación, no que haya ineficacia."
    ],
    seq: [],
    cls: [
      "Terapia en Karatzias et al. (2019)|TCC: certeza moderada; 27 comparaciones; intervalo más estrecho|EMDR: certeza baja; 4 comparaciones; intervalo más ancho"
    ] },
  { t: "¿Por fases o directo?",
    tip: "Van Vliet et al. (2021) compararon STAIR seguido de EMDR con EMDR directo en TEPT por abusos en la infancia y no hallaron diferencias significativas. Oprel et al. (2021) vieron algo parecido con exposición prolongada. La fase previa no añadió un beneficio medible en esas muestras, pero eso no prueba que perjudique ni que las dos vías sean equivalentes. Tampoco se extiende sin más a los trastornos disociativos graves.",
    v: [
      "STAIR=Entrenamiento en regulación emocional y habilidades interpersonales",
      "Tratamiento por fases=Modelo que estabiliza primero, procesa después e integra al final",
      "Tratamiento directo=Procesamiento tras una preparación breve, sin fase previa de habilidades",
      "Van Vliet et al. (2021)=Ensayo que comparó EMDR con y sin entrenamiento previo en habilidades",
      "Oprel et al. (2021)=Ensayo con tres variantes basadas en la exposición prolongada",
      "Atención modular=Elegir y ordenar componentes según el problema dominante y la preferencia",
      "ISSTD (2011)=Consenso de expertos favorable a las fases en la disociación grave",
      "Paquete multicomponente=Combina elementos e incluye procesamiento, no lo retrasa"
    ],
    g: [
      "En van Vliet et al., la diferencia de abandono entre los dos grupos fue ___.|no significativa|significativa|muy amplia",
      "En Oprel et al., la versión intensificada actuó ___.|antes, pero no más|antes y con más efecto|después, pero más",
      "En el ensayo de van Vliet et al., añadir la fase previa al EMDR resultó más ___.|caro|eficaz|dañino",
      "La atención modular es una propuesta razonable y ___.|poco probada|ya validada|descartada",
      "El ensayo de van Vliet et al. reclutó a personas con TEPT por abusos en la ___.|infancia|guerra|pareja"
    ],
    tf: [
      "Los ensayos demuestran que la fase previa de habilidades perjudica a los pacientes.|F|Muestran que no añade un beneficio medible en esas muestras, no que perjudique.",
      "Presentar síntomas de TEPT complejo no indicó quién se beneficiaba más de la vía por fases.|V",
      "Los ensayos sobre las fases incluyeron el trastorno de identidad disociativo.|F|Reclutaron TEPT por abusos en la infancia, no TID, y excluyeron, por ejemplo, el riesgo suicida agudo.",
      "Los paquetes multicomponente de Coventry et al. apoyan combinar componentes, no retrasar el procesamiento.|V"
    ],
    q: [
      "Un equipo impone seis meses de estabilización a todo paciente con TEPT por abusos infantiles antes de usar EMDR. ¿Qué dato lo cuestiona?|Añadir STAIR no mejoró el resultado|Añadir STAIR empeoró los síntomas|Añadir STAIR provocó daños graves|Van Vliet et al. (2021) no hallaron diferencias significativas. Preparar, sí. Aplazar por sistema, no.",
      "En van Vliet et al., la mejoría antes-después fue de 0,93 por fases y de 1,54 en directo. ¿Qué error se comete al concluir que el directo gana?|Tomar cambios internos como efecto entre grupos|Tomar una muestra clínica por una de voluntarios|Tomar el abandono como medida de los síntomas|Son mejorías dentro de cada grupo. La diferencia entre grupos no fue significativa.",
      "¿Qué comparación permite saber si la fase previa mejora el resultado?|El mismo tratamiento con y sin ella|Dos terapias distintas, ambas con ella|Un solo grupo, medido antes y después|Solo así se aísla lo que añade la fase. Es lo que hicieron van Vliet et al. con STAIR y EMDR.",
      "¿Qué lectura de «sin diferencias significativas» es correcta en estos ensayos?|No se detectó ventaja de la fase previa|Se probó que ambas vías son equivalentes|Se probó que la fase previa es dañina|No detectar una diferencia no es demostrar equivalencia, y menos aún un perjuicio."
    ],
    inc: [
      "Sobre el debate de las fases|Los ensayos lo resuelven también para el TID|La ISSTD respalda las fases en la disociación grave|El resultado con exposición fue en la misma línea|Las muestras no incluían TID. En la disociación grave faltan ensayos que comparen las dos vías."
    ],
    seq: [
      "Tratamiento por fases|Estabilizar>Procesar>Integrar"
    ],
    cls: [
      "Ensayo|Van Vliet et al. (2021): EMDR; dos grupos; 121 participantes|Oprel et al. (2021): exposición prolongada; versión intensificada; tres grupos"
    ] },
  { t: "Decidir con cada persona",
    tip: "La pregunta útil es si hay algo concreto que impida procesar ahora: amenaza actual, riesgo suicida agudo o una desconexión que impide estar presente. Lo que se atienda antes necesita un objetivo acotado y una fecha de revisión. La desregulación emocional y los rasgos límite no son un freno por sí mismos. Son reglas clínicas sensatas, no un algoritmo validado.",
    v: [
      "Amenaza actual=La persona sigue expuesta a quien la agrede, y lo primero es protegerla",
      "Riesgo suicida agudo=Pide evaluación y plan propios antes de seguir",
      "Objetivo acotado=Meta concreta que evita una preparación sin final",
      "Preferencia informada=Elegir conociendo ambas vías, sus datos y las alternativas",
      "Snoek et al. (2025)=Compararon EMDR solo o con terapia dialéctica conductual",
      "Van Toorenburg et al. (2020)=Estudiaron si la desregulación emocional predecía peor respuesta",
      "Preparación breve=Lo que basta si nada concreto impide procesar",
      "Árbol de decisión=Guía de reglas clínicas sensatas, sin validación como algoritmo"
    ],
    g: [
      "Lo que se atiende antes de procesar debe tener un objetivo acotado y una fecha de ___.|revisión|alta|ingreso",
      "En el estudio de van Toorenburg et al., la desregulación emocional ___ con el tratamiento.|mejoró|empeoró|persistió",
      "En Snoek et al., el abandono del EMDR fue ___ en el grupo combinado.|mayor|menor|idéntico",
      "Si la persona se desconecta al mínimo contacto con el recuerdo, hace falta evaluar y ___.|dosificar|acelerar|medicar",
      "Las cuatro preguntas para decidir son reglas ___.|clínicas|validadas|diagnósticas"
    ],
    tf: [
      "La desregulación emocional es por sí misma un motivo para aplazar el procesamiento.|F|En un estudio con 62 personas no predijo una respuesta peor y además mejoró con el tratamiento.",
      "Todas las personas del ensayo de Snoek et al. (2025) tenían un diagnóstico completo de trastorno límite.|F|Tenían TEPT y al menos cuatro síntomas de trastorno límite, pero no siempre el diagnóstico completo.",
      "Cuando hay una amenaza real, la alerta no debe leerse solo como un síntoma del pasado.|V",
      "Llorar y mantener la conversación al hablar del trauma no impide por sí solo procesar.|V"
    ],
    q: [
      "Ramón ha recibido amenazas de su expareja y duerme cada noche en un sitio distinto. ¿Qué va primero?|Un lugar seguro y apoyo legal y social|El recuerdo más perturbador de la infancia|Una preparación larga sin plazo definido|Hay una amenaza actual. Cuando se encauce, el plan se retoma, sin esperar a una vida perfecta.",
      "Adela vive sola, no tiene ideas de suicidio y, al hablar de su padre, llora y sigue la conversación. Quiere empezar ya. ¿Qué plan encaja?|Preparación breve, procesar y medir la vergüenza|Varios meses de habilidades antes de procesar|Derivarla, porque llorar indica una disociación|No hay nada concreto que impida procesar. También conviene medir la vergüenza y las relaciones.",
      "¿Qué concluyó el ensayo de Snoek et al. (2025) al año?|Añadir terapia dialéctica no dio ventaja|Añadir terapia dialéctica redujo abandonos|El EMDR empeoró los síntomas límite|No hubo diferencia entre grupos al año, y en el combinado abandonó el EMDR el doble de gente.",
      "Ramón ya está a salvo, pero su terapeuta sigue aplazando el procesamiento sin fecha. ¿Qué falla?|Una espera sin objetivo ni revisión|Una dosis de recuerdo demasiado alta|Una vuelta al tratamiento prematura|La preparación necesita un objetivo acotado y una fecha. Hay que preguntarse a quién protege la espera."
    ],
    inc: [
      "Sobre decidir cuándo procesar|Los rasgos límite obligan a excluir el EMDR|La persona debe conocer las dos vías disponibles|La decisión se revisa con medidas fijadas antes|Los rasgos límite suelen tomarse como freno, pero no lo son por sí mismos."
    ],
    seq: [],
    cls: [
      "Situación antes de procesar|Se atiende primero: amenaza actual; riesgo suicida agudo; desconexión al mínimo contacto|No frena por sí sola: desregulación emocional; rasgos límite; llanto con contacto"
    ] }
] },
{ n: 4, t: "Cuando la persona se desconecta: disociación y partes", cap: 2, pir: "baja", mods: [
  { t: "Cribar no es diagnosticar",
    tip: "La DES es un autoinforme de cribado: señala a quién conviene explorar mejor. Después vienen la entrevista clínica y, si procede, la SCID-D, que es la vía para el diagnóstico. Como el TID es poco frecuente, la mayoría de las puntuaciones altas corresponden a personas sin ese trastorno, y algunas personas que lo tienen puntúan bajo. Las preguntas abiertas informan y las dirigidas sugieren.",
    v: [
      "DES=Autoinforme breve de cribado de experiencias disociativas",
      "A-DES=Versión para adolescentes de la escala de cribado de la disociación",
      "SCID-D=Entrevista estructurada para diagnosticar los trastornos disociativos",
      "TID=Trastorno con alteración de la identidad y lagunas de memoria",
      "Despersonalización=Sentirse fuera de uno mismo",
      "Desrealización=Percibir el entorno como irreal",
      "Falsa alarma=Puntuación alta en una persona que no tiene el trastorno",
      "Continuo disociativo=Ordenación útil pero discutida, de los síntomas del TEPT al TID"
    ],
    g: [
      "El diagnóstico de un trastorno disociativo se establece con la ___.|SCID-D|A-DES|DES",
      "La DES produce muchas falsas alarmas del TID, entre otras razones, porque el trastorno es ___.|poco frecuente|muy grave|muy variable",
      "Ver una sala «como a través de un cristal» sugiere ___.|desrealización|amnesia|flashback",
      "Que la disociación sea un continuo de grados de lo mismo es una idea ___.|discutida|demostrada|abandonada",
      "«¿Hay alguien más dentro de usted?» es una pregunta ___.|dirigida|abierta|neutra"
    ],
    tf: [
      "Una puntuación alta en la DES significa que la persona tiene un trastorno de identidad disociativo.|F|La DES es un cribado: la mayoría de las puntuaciones altas corresponden a personas sin TID.",
      "Una puntuación baja en la DES descarta con seguridad el TID.|F|La DES no detecta todos los casos: algunas personas con TID puntúan por debajo del corte.",
      "En la entrevista clínica hay que descartar causas como el consumo de sustancias o la falta de sueño.|V",
      "Sentirse irreal durante un momento de pánico no es una versión leve del TID.|V"
    ],
    q: [
      "Bruno encuentra en su móvil mensajes que no recuerda haber escrito y le faltan tardes enteras. ¿Qué procede?|Evaluarlo con urgencia y con alguien experto|Diagnosticar un TID a partir de su relato|Anotarlo y seguir con el plan previsto|Las lagunas en la vida diaria piden una evaluación experta. El relato solo no basta para diagnosticar.",
      "Una paciente puntúa muy alto en la DES. ¿Cuál es el siguiente paso?|Explorar con una entrevista clínica|Repetir la DES hasta confirmar el TID|Descartar de forma definitiva el EMDR|La DES abre una conversación. Después se valora la SCID-D si procede.",
      "¿Por qué la mayoría de las puntuaciones altas en la DES no corresponden a un TID?|Hay muchas más personas sin el trastorno|La escala no detecta a nadie que lo tenga|La escala está pensada para adolescentes|Con un trastorno poco frecuente, aunque la prueba sea aceptable, las falsas alarmas superan a los aciertos.",
      "¿Qué pregunta conviene más para explorar lagunas de memoria?|¿Le ha pasado que no recuerde algo que hizo?|¿Qué parte de usted escribió esos mensajes?|¿Verdad que otra persona vive en su interior?|Es abierta e informa. Las otras sugieren partes y pueden cambiar lo que la persona relata después."
    ],
    inc: [
      "Sobre la evaluación de la disociación|La DES basta para establecer el diagnóstico|En adolescentes se dispone de la A-DES|La entrevista clínica pide ejemplos concretos|La DES criba. El diagnóstico pide una entrevista estructurada, como la SCID-D."
    ],
    seq: [
      "Del cribado al diagnóstico|Cribado con la DES>Entrevista clínica>Entrevista estructurada SCID-D"
    ],
    cls: [
      "Tipo de instrumento|Cribado: DES; A-DES; autoinforme breve|Diagnóstico: SCID-D; entrevista estructurada"
    ] },
  { t: "La disociación estructural, a examen",
    tip: "La teoría de la disociación estructural (van der Hart, Nijenhuis y Steele, 2006) distingue la parte aparentemente normal, que lleva la vida diaria y evita el trauma, de las partes emocionales, fijadas en él. Aporta un lenguaje útil y reduce la vergüenza, pero tiene poca comprobación directa y puede explicarlo todo. Se usa como modelo clínico, no como hecho, sin sugerir partes que la persona no ha mencionado.",
    v: [
      "Disociación estructural=Teoría que ve la personalidad dividida en sistemas tras el trauma",
      "Parte aparentemente normal=La que atiende la vida diaria y evita los recuerdos",
      "Parte emocional=La que queda fijada en el trauma y en las respuestas de defensa",
      "Pierre Janet=Describió la disociación como un fallo de la integración",
      "Van der Hart (2014)=Aplicó con otros autores el esquema de las partes a las fases del EMDR",
      "Difícil de refutar=Crítica a un esquema que puede explicar cualquier reacción",
      "Modelo clínico=Lenguaje útil para entenderse que no se presenta como un hecho",
      "Sugerir partes=Uso que puede moldear lo que la persona cree sobre su identidad"
    ],
    g: [
      "La idea de Janet que recoge la teoría es que falla la ___.|integración|percepción|motivación",
      "En la teoría, las respuestas de huir, luchar o someterse se asocian a la parte ___.|emocional|normal|racional",
      "La comprobación empírica directa de la disociación estructural es ___.|escasa|abundante|concluyente",
      "Hablar de una «parte» es usar una ___ para un modo de sentir y reaccionar.|metáfora|medida|prueba",
      "En la escalera de la evidencia, la teoría queda en el terreno de ___.|la descripción clínica|los ensayos pequeños|los metaanálisis"
    ],
    tf: [
      "Que un paciente se reconozca en la descripción de las partes prueba que su personalidad está dividida.|F|Reconocerse en ella no prueba la teoría, que tiene poca comprobación empírica directa.",
      "El modelo ayuda a entender la evitación como algo que tuvo una función.|V",
      "Cambiar de registro según la situación indica un trastorno disociativo.|F|Todos cambiamos de registro según la situación, y eso no indica un trastorno.",
      "Situar la teoría en el terreno de la descripción clínica no la invalida, pero obliga a presentarla con ese rango.|V"
    ],
    q: [
      "Irene trabaja con eficacia y llama «normal» a su infancia. Si su jefe grita, se queda muda y se siente pequeña. Según el modelo, ¿qué se activa ante el grito?|Una parte emocional|La parte aparentemente normal|Un recuerdo antes reprimido|La parte aparentemente normal lleva el trabajo y evita mirar. La reacción se atribuye a una parte emocional.",
      "Un terapeuta pone nombre y edad a una «niña interior» que su paciente nunca había mencionado. ¿Qué riesgo corre?|Moldear lo que ella cree de su identidad|Reducir la vergüenza que siente al hablar|Retrasar la aplicación de la DES a la paciente|Introducir partes por iniciativa propia sugiere. Lo prudente es recoger las palabras que ya usa la persona.",
      "¿Qué crítica principal recibe la teoría de la disociación estructural?|Tiene poca comprobación directa|Ha sido refutada en ensayos|Ignora el papel de la evitación|Además, usada sin medida puede explicar cualquier reacción, lo que la hace difícil de refutar.",
      "¿Cómo conviene presentar las «partes» a un paciente?|Como una forma de entenderse|Como un hallazgo sobre su cerebro|Como personas dentro de él|Es un modelo clínico. Siempre se vuelve a la persona completa y responsable."
    ],
    inc: [
      "Sobre el uso prudente del lenguaje de partes|Una parte puede ser responsable de los actos|Conviene usar las palabras de la propia persona|Puede dar sentido a experiencias contradictorias|No se atribuyen a una parte los actos de la persona. Se vuelve siempre a la persona responsable."
    ],
    seq: [],
    cls: [
      "Según la teoría estructural|Parte aparentemente normal: vida diaria; evita los recuerdos; trabaja con eficacia|Parte emocional: fijada en el trauma; huir o luchar; quedarse muda ante un grito"
    ] },
  { t: "EMDR en los trastornos disociativos",
    tip: "Hay que separar dos situaciones. En el TEPT con síntomas disociativos, la disociación previa no modera de forma clara el resultado y no justifica negar el tratamiento. En los trastornos disociativos, incluido el TID, faltan ensayos controlados. El enfoque progresivo y la guía de la ISSTD (2011) son propuestas de expertos: la prudencia se apoya en la experiencia, y así debe decirse en el consentimiento.",
    v: [
      "Hoeboer et al. (2020)=La disociación previa no modera con claridad el resultado en el TEPT",
      "Gonzalez-Vazquez et al. (2018)=Añadió EMDR a una psicoeducación grupal, sin asignar al azar",
      "Brand et al. (2019)=Programa web de apoyo para pacientes y terapeutas, sin control",
      "Huntjens et al. (2026)=Terapia de esquemas en diez personas con TID",
      "Griffiths et al. (2025)=Revisión que halla mejorías, pero señala la falta de ensayos controlados",
      "Ganslev et al. (2020)=Revisión Cochrane sin base suficiente para concluir",
      "Enfoque progresivo=Acercamiento gradual al recuerdo (Gonzalez y Mosquera, 2012)",
      "Guía de la ISSTD=Consenso de 2011 que pide fases y prudencia con el EMDR estándar"
    ],
    g: [
      "En los trastornos disociativos, el EMDR se apoya sobre todo en estudios sin ___ adecuado.|un control|un seguimiento|un cribado",
      "El enfoque progresivo es una propuesta de ___.|expertos|metaanálisis|guías de la OMS",
      "Aplicar al TID los resultados de los ensayos en TEPT por abusos infantiles sería ___.|extrapolar|replicar|validar",
      "Huntjens et al. trataron a personas con TID mediante ___.|terapia de esquemas|EMDR estándar|exposición prolongada",
      "En el enfoque progresivo, antes del recuerdo se trabajan ___, los bloqueos y los miedos.|el autocuidado|la exposición|la plantilla de futuro"
    ],
    tf: [
      "La disociación previa en el TEPT es motivo para negar las terapias centradas en el trauma.|F|No modera de forma clara el resultado (Hoeboer et al., 2020), aunque había pocos casos graves.",
      "Gonzalez-Vazquez et al. (2018) hallaron una reducción significativa de la DES con EMDR.|F|Hubo más bienestar, pero la DES no cambió de forma significativa, y el estudio no era aleatorizado.",
      "La falta de ensayos en el TID no demuestra que las fases sean imprescindibles.|V",
      "La guía de la ISSTD recoge experiencia clínica, pero es un consenso de expertos.|V"
    ],
    q: [
      "Una persona con TID bien diagnosticado pregunta si el EMDR «está probado» en su caso. ¿Qué respuesta es honesta?|Que faltan ensayos y hay otras opciones|Que funciona igual que en el TEPT simple|Que está probado que le perjudicaría|En el consentimiento se explica qué se sabe, qué no y qué alternativas hay.",
      "¿Por qué el estudio de Gonzalez-Vazquez et al. (2018) no permite afirmar eficacia?|Los grupos no se formaron al azar|Los participantes no mejoraron en nada|Los grupos recibieron el mismo programa|Sin aleatorizar, los grupos podían ser distintos desde el principio. Además, la muestra era pequeña.",
      "¿Contradice la prudencia con el TID lo hallado por van Vliet et al. (2021)?|No, porque estudiaron una población distinta|Sí, porque demostraron que sobran las fases|No, porque hallaron ventaja en las fases|Su muestra tenía TEPT por abusos en la infancia. En el TID no hay ensayos que comparen las dos vías.",
      "¿Qué sugiere, con cautela, el estudio de Huntjens et al. (2026)?|Que puede haber alternativas a las fases|Que el EMDR es el tratamiento del TID|Que el modelo de tres fases es dañino|Con solo diez personas es un primer aviso, no una demostración."
    ],
    inc: [
      "Sobre el EMDR en los trastornos disociativos|El enfoque progresivo está validado en ensayos|La revisión Cochrane no halló base suficiente|La mayoría de los estudios carece de buen control|El enfoque progresivo es una propuesta clínica de expertos, no un protocolo validado en ensayos."
    ],
    seq: [],
    cls: [
      "Tipo de apoyo|Propuesta o consenso de expertos: enfoque progresivo; guía de la ISSTD|Estudio de tratamiento: Gonzalez-Vazquez et al.; Brand et al.; Huntjens et al.|Revisión: Griffiths et al.; Ganslev et al."
    ] },
  { t: "Señales de alarma y derivación",
    tip: "Procesar exige atención dual: un pie en el recuerdo y otro en el presente. Si la persona se desconecta, se para, se orienta, se resume y se anota, y se reduce la dosis. Una calma aparente con voz plana puede ser desconexión, mientras que quien llora y contesta está presente. La disociación no es una contraindicación absoluta, pero algunas situaciones piden supervisión especializada o derivación.",
    v: [
      "Atención dual=Contacto simultáneo con el recuerdo y con el presente",
      "Orientar=Situar a la persona en el lugar, la fecha y los sentidos",
      "Resumir lo ocurrido=Paso que evita que quede una laguna tras el episodio",
      "Señal de desconexión=Mirada fija, voz que cambia o no sentir el cuerpo",
      "Emoción intensa=Llorar, temblar y contestar sin perder el contacto",
      "SUD que cae de golpe=Dato sospechoso si hay desconexión: puede medir distancia",
      "Motivo de derivación=Sospecha de TID sin formación específica para tratarlo",
      "Contraindicación absoluta=Lo que la disociación no es, aunque obligue a evaluar y adaptar"
    ],
    g: [
      "Ante una desconexión en plena tanda, lo primero es ___.|parar|orientar|resumir",
      "Un SUD que baja de golpe en una persona desconectada puede medir ___.|distancia|mejoría|confianza",
      "Tras un episodio de desconexión, la dosis de recuerdo se ___.|reduce|mantiene|aumenta",
      "Quien llora, tiembla y contesta a las preguntas está ___.|presente|ausente|disociado",
      "Las desconexiones que se repiten pese a reducir la dosis piden ___.|supervisión especializada|tandas más largas|una pausa sin plazo"
    ],
    tf: [
      "Continuar con las tandas ayuda a que una persona desconectada recupere el contacto con el presente.|F|Más estimulación no devuelve la presencia. Hay que parar y orientar.",
      "Una persona que habla con voz plana de algo terrible puede estar desconectada aunque parezca tranquila.|V",
      "La disociación es una contraindicación absoluta del EMDR.|F|Obliga a evaluar y adaptar, no a excluir. Decide si puede mantenerse presente y qué riesgos hay.",
      "Tras una buena evaluación, algunas personas derivadas retoman el EMDR con otro plan.|V"
    ],
    q: [
      "A mitad de una tanda, una paciente deja de parpadear y no responde. ¿Qué conviene hacer primero?|Parar y orientarla en el presente|Alargar la tanda para que se resuelva|Preguntar qué parte tiene el control|Sin presencia no hay atención dual. Preguntar por partes en ese momento, además, sugiere.",
      "Tras desconectarse, Irene ya se ha situado, pero no recuerda la última pregunta. ¿Cómo debe seguir la sesión?|Resumir y comprobar que puede volver a casa|Retomar la tanda en el punto donde quedó|Terminar cuanto antes sin mencionar el episodio|Después se acuerda explorar mejor esos episodios antes de seguir con el plan.",
      "¿Qué situación pide supervisión especializada o derivación?|Lagunas de memoria en la vida diaria|Llanto intenso que permite conversar|Nervios antes de la primera sesión|Las lagunas cotidianas pueden indicar un trastorno disociativo. Lo demás es esperable.",
      "Un paciente relata una agresión con voz plana, dice que no nota las manos y da un SUD que ha caído de golpe. ¿Qué lectura es prudente?|Puede estar desconectado, no mejor|Ha completado con éxito la diana|Muestra una emoción intensa normal|En ese estado, la bajada del SUD merece desconfianza: tal vez mida la distancia y no la mejoría."
    ],
    inc: [
      "Sobre la derivación por disociación|Supone el final definitivo del EMDR para esa persona|Se explica el motivo y se acompaña el traspaso|El riesgo suicida es una de las razones para hacerla|No es una sentencia: tras evaluarse, algunas personas retoman el EMDR con otro plan."
    ],
    seq: [
      "Respuesta ante una desconexión|Parar la tanda>Orientar en el presente>Resumir y anotar>Reducir la dosis y revisar el plan"
    ],
    cls: [
      "Lectura de la señal|Posible desconexión: mirada fija y silencio; no sentir el cuerpo; no recordar lo hablado|Emoción con contacto: llorar y contestar; temblar y seguir la conversación"
    ] }
] }
);

// SAIMAP Psicología · EMDR complejo · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Procesar sin desbordar", cap: 2, pir: "baja", mods: [
  { t: "Preparación proporcionada",
    tip: "Que añadir por sistema una fase previa de habilidades no mejore los resultados no significa que la preparación sobre: hay que decidir cuánta y para qué. El criterio es funcional: recordar sin ausentarse y volver después a la calma. Quedarse corto puede llevar a una sesión caótica, y pasarse retrasa un tratamiento eficaz y puede reforzar la evitación.",
    v: [
      "Preparación proporcionada=La necesaria para recordar sin ausentarse y recuperar después la calma",
      "Criterio funcional=Decidir por lo que la persona puede hacer, no por su diagnóstico o su historia",
      "Recordar y seguir presente=Evocar la escena sin perder el contacto con la sala, el terapeuta y la fecha",
      "Volver a la calma=Recuperar una activación manejable al dejar de atender al recuerdo",
      "Sobreprotección=Alargar la estabilización sin necesidad y transmitir «no puedes con esto»",
      "Evitación=Parte del problema que una estabilización interminable puede reforzar",
      "Van Vliet et al. (2021)=Ensayo en el que una fase previa de habilidades no mejoró el EMDR",
      "Oprel et al. (2021)=Ensayo en el que una fase previa no mejoró la exposición prolongada"
    ],
    g: [
      "El criterio que mejor indica si una persona está preparada para procesar es ___.|funcional|diagnóstico|temporal",
      "Una estabilización interminable puede reforzar la ___, que forma parte del problema.|evitación|intrusión|asociación",
      "Si alguien no puede hablar unos instantes del recuerdo sin ausentarse, conviene practicar la ___.|orientación al presente|asociación libre|exposición prolongada",
      "Si la persona no está a salvo hoy, lo primero es atender la ___.|amenaza|creencia|memoria",
      "El modo concreto de valorar la preparación de cada persona se apoya en ___.|criterio clínico|ensayos aleatorizados|escalas validadas"
    ],
    tf: [
      "Una persona con insomnio, pesadillas y mucho miedo puede estar preparada para procesar.|V",
      "Como la fase previa sistemática no mejoró los resultados, puede prescindirse de preparar a la persona.|F|Los ensayos cuestionan la fase añadida por sistema. Hay que decidir cuánta preparación hace falta y para qué.",
      "Alargar la estabilización por prudencia no tiene ningún coste para la persona.|F|Retrasa un tratamiento eficaz, transmite «no puedes con esto» y puede reforzar la evitación.",
      "Añadir un recurso cada vez que el terapeuta se angustia puede ser una forma de evitación del propio terapeuta.|V"
    ],
    q: [
      "Marta llora al hablar de su infancia, pero responde y se calma en minutos. Iván cuenta la suya sin emoción, pierde el hilo y olvida lo que acaba de decir. ¿Quién necesita más trabajo previo?|Iván, porque se desconecta al relatar|Marta, porque se emociona al relatar|Los dos, porque sufrieron de niños|Con el criterio funcional preocupa más la desconexión que la angustia de quien sigue presente y recupera la calma.",
      "Un equipo lleva meses añadiendo ejercicios de estabilización. ¿Qué pregunta de supervisión revela si el plan tiene criterio?|Qué debe ocurrir para empezar a procesar|Cuántas sesiones de recursos se han hecho|Qué síntomas del TEPT quedan por eliminar|Si nadie sabe qué tendría que ocurrir para empezar, la preparación ya no responde a las necesidades de la persona.",
      "¿Qué comparten los ensayos de van Vliet et al. (2021) y Oprel et al. (2021)?|Adultos con abuso infantil|Pacientes con psicosis y TEPT|El EMDR como tratamiento|Los dos incluyeron adultos con abuso infantil. El primero estudió el EMDR y el segundo, la exposición prolongada.",
      "Una persona recuerda sin ausentarse, recupera pronto la calma, está a salvo y acepta el tratamiento, aunque duerme mal. ¿Qué orienta el criterio funcional?|Empezar a procesar|Tratar antes el insomnio|Completar una fase de recursos|Cumple las condiciones funcionales. No hace falta estar bien ni completar un número fijo de sesiones."
    ],
    inc: [
      "Sobre la preparación para procesar|Es suficiente al completar ocho sesiones|Exige poder volver a la calma tras el recuerdo|Puede ser breve en personas con mucha angustia|No se mide en número de sesiones: hay quien cumple las condiciones el primer día y quien necesita entrenarlas."
    ],
    seq: [],
    cls: [
      "Qué sugiere cada señal|Puede bastar una preparación breve: se angustia, pero responde; mira al terapeuta; se calma en unos minutos|Hace falta más evaluación previa: relata sin ninguna emoción; pierde el hilo; olvida lo que acaba de decir"
    ] },
  { t: "Instalar recursos",
    tip: "Un recurso es una experiencia, imagen, relación o cualidad que ayuda a sentirse capaz, acompañado o tranquilo. El desarrollo e instalación de recursos (RDI) es un complemento: no trata el recuerdo traumático ni sustituye al procesamiento, y su apoyo inicial procede de dos casos únicos. El lugar seguro es habitual, pero no obligatorio.",
    v: [
      "Recurso=Experiencia, imagen, relación o cualidad que ayuda a sentirse capaz o tranquilo",
      "RDI=Siglas inglesas del desarrollo e instalación de recursos en EMDR",
      "Korn y Leeds (2002)=Presentaron dos casos únicos, el apoyo inicial del RDI",
      "Lugar seguro=Ejercicio habitual que puede resultar amenazante si se creció con miedo en casa",
      "Anclaje sensorial=Estímulo del presente, como el tacto de un objeto, que ayuda a orientarse",
      "Lugar neutro=Alternativa para quien solo encuentra peligro al buscar seguridad",
      "Recurso contaminado=Imagen agradable que se mezcla con un recuerdo doloroso",
      "Caso único=Diseño que permite explorar una idea, no demostrar que la técnica añade algo"
    ],
    g: [
      "El RDI es un ___ del tratamiento y no sustituye al procesamiento.|complemento|requisito|equivalente",
      "Al reforzar un recurso, las tandas de estimulación bilateral son ___.|cortas|largas|continuas",
      "El apoyo empírico inicial del RDI procede de dos ___.|casos únicos|metaanálisis|ensayos abiertos",
      "Sentir el peso de los pies en el suelo es un ejemplo de ___.|anclaje sensorial|recuerdo diana|entretejido cognitivo",
      "Conviene elegir el recurso según la ___ de la persona ante ese recuerdo concreto.|necesidad|edad|ocupación"
    ],
    tf: [
      "Con tandas largas, la persona puede asociar libremente y llegar a material doloroso mientras refuerza un recurso.|V",
      "Si alguien no consigue imaginar un lugar seguro, conviene repetir el ejercicio hasta que lo logre.|F|Insistir añade un fracaso. Se puede usar un lugar neutro, un anclaje sensorial o una actividad conocida.",
      "Que un recurso se mezcle con un recuerdo doloroso informa de cómo están conectados esos recuerdos.|V",
      "El RDI cuenta con ensayos que demuestran que mejora los resultados del EMDR habitual.|F|Su apoyo inicial son dos casos únicos, que no permiten demostrar que añada algo al EMDR habitual."
    ],
    q: [
      "Leo no teme emocionarse al recordar, sino quedarse solo con lo que sienta. ¿Qué recurso responde mejor a su necesidad?|Evocar a una persona que lo cuidó|Imaginar una playa vacía y tranquila|Recordar un examen que aprobó|El recurso se elige según lo que falta para acercarse al recuerdo. A Leo le falta compañía, no calma ni logros.",
      "Una persona ya se regula bien y su terapeuta sigue dedicando sesiones a «reforzar» recursos por si acaso. ¿Qué indica?|Que los recursos son ya un rodeo|Que el RDI está tratando el trauma|Que falta probar el lugar seguro|Seguir reforzando sin necesidad, sin fecha ni condición para procesar, convierte el recurso en un rodeo.",
      "Mientras refuerza una imagen agradable, a una paciente le aparece una escena dolorosa. ¿Qué es lo prudente?|Parar, orientar y elegir otro recurso|Alargar la tanda hasta que ceda|Procesar en ese momento la escena|Se detiene la estimulación, se vuelve al presente y se busca otro recurso. No es un fracaso.",
      "¿Por qué el RDI ocupa un peldaño bajo en la escalera de la evidencia?|Porque se apoya en casos únicos|Porque los ensayos lo desaconsejan|Porque solo se probó en voluntarios sanos|Los casos únicos sirven para explorar una idea. No hay aquí ensayos en contra, sino pruebas muy modestas."
    ],
    inc: [
      "Sobre los recursos en EMDR|El lugar seguro es un requisito previo al procesamiento|Una actividad conocida puede servir como alternativa|Usarlos para tapar toda emoción es una señal de alerta|El lugar seguro es un medio habitual, no una condición. Hay quien va mejor con calma, neutralidad o anclajes."
    ],
    seq: [
      "Lógica general del RDI|Evocar una experiencia de fuerza, cuidado o calma>Intensificarla con detalles sensoriales>Asociarla a tandas cortas de estimulación bilateral"
    ],
    cls: [] },
  { t: "Dosificar el recuerdo",
    tip: "Dosificar es ajustar la carga durante el procesamiento con cuatro mandos: tamaño del fragmento, duración de la tanda, amplitud de la asociación y distancia con la imagen. Se mueve uno cada vez y se devuelve poco a poco a su sitio, porque la meta es procesar el recuerdo entero. Llorar no es descompensarse. Ausentarse sí pide un ajuste, aunque la persona parezca tranquila.",
    v: [
      "Dosificar=Ajustar la carga durante el procesamiento para que resulte tolerable",
      "Tamaño del fragmento=Mando que limita el trabajo a una parte de la escena o a un solo sentido",
      "Duración de la tanda=Mando que, al acortarse, permite comprobar antes cómo está la persona",
      "Amplitud de la asociación=Mando que define el paso del EMD al EMDr y al EMDR completo",
      "Distancia con la imagen=Mando que coloca la escena lejos, pequeña o en una pantalla",
      "CIPOS=Alternancia breve de recuerdo y presente, asociada al trabajo de Knipe",
      "Desbordamiento=Activación o desconexión que impide seguir presente",
      "Wreathing protocol=Combinación histórica de hipnosis y EMDR de Fine y Berkowitz (2001)"
    ],
    g: [
      "Preparar es lo que se hace antes de procesar, y ___ es lo que se hace durante el procesamiento.|dosificar|estabilizar|cribar",
      "Para saber qué ha ayudado, conviene mover ___.|un mando cada vez|todos los mandos a la vez|dos mandos opuestos",
      "En CIPOS, la parte central es la ___.|orientación al presente|asociación libre|cognición positiva",
      "Imaginar la escena más grande y más cerca ___ la carga del recuerdo.|aumenta|reduce|estabiliza",
      "El apoyo de CIPOS procede de ___.|la experiencia clínica|un ensayo aleatorizado|un metaanálisis reciente"
    ],
    tf: [
      "Una persona que parece tranquila puede necesitar un ajuste de la carga porque se ha ausentado.|V",
      "Si el paciente llora con intensidad durante una tanda, hay que parar y reducir la carga.|F|Si responde y sabe dónde está, se acompaña y se continúa. Llorar no es descompensarse.",
      "El objetivo de dosificar es llegar a procesar el recuerdo entero.|V",
      "El protocolo de Fine y Berkowitz (2001) es la forma recomendada hoy de dosificar en trastornos disociativos.|F|Es un antecedente histórico que combinó hipnosis y EMDR, no una recomendación actual."
    ],
    q: [
      "Durante una tanda, Rosa tiembla y se enfada, contesta a la terapeuta y el contenido cambia de una tanda a otra. ¿Qué procede?|Acompañarla y continuar|Parar y orientarla|Añadir sesiones de recursos|Son señales de emoción intensa útil: sigue presente, responde y el material avanza.",
      "Durante una tanda, Hugo habla como si el asalto estuviera ocurriendo y tarda mucho en contestar. ¿Qué procede?|Parar, orientarlo y bajar la carga|Alargar la tanda para que avance|Continuar, porque es emoción útil|Hablar en presente del suceso y tardar en responder indica desbordamiento o desconexión.",
      "Un terapeuta trabaja solo con el sonido de una puerta, sin la imagen de la escena. ¿Qué mando está ajustando?|El tamaño del fragmento|La distancia con la imagen|La duración de la tanda|Quedarse con un solo sentido es trabajar con una parte del recuerdo. La distancia cambia cómo se ve la escena.",
      "¿Qué riesgo tiene bajar la dosis cada vez que la persona llora?|Enseñarle que la emoción es peligrosa|Acelerar demasiado el procesamiento|Provocar que asocie con más libertad|Si cada lágrima lleva a parar, la persona aprende que sentir es peligroso. Lo que pide ajuste es la desconexión."
    ],
    inc: [
      "Sobre CIPOS|Varios ensayos aleatorizados avalan su eficacia|Alterna intervalos breves de recuerdo y presente|Comprueba la orientación antes de repetir|No se han localizado ensayos aleatorizados de CIPOS. Su apoyo es la experiencia clínica, el escalón más bajo."
    ],
    seq: [],
    cls: [
      "¿Emoción útil o desbordamiento?|Emoción intensa útil: llora, pero responde; sabe con quién está; el contenido cambia entre tandas|Desbordamiento o desconexión: tarda mucho en responder; habla como si ocurriera ahora; se queda en blanco"
    ] },
  { t: "Cerrar bien y seguir entre sesiones",
    tip: "En casos complejos, muchas sesiones terminan con el recuerdo a medio procesar, y eso obliga a cuidar el cierre: contener, orientar, planificar las 48 horas siguientes y concretar a quién llamar. Al empezar cada sesión se revisan sueño, autolesión y riesgo suicida, consumo y disociación. Los ensayos son tranquilizadores, pero «seguro» no significa «sin riesgo».",
    v: [
      "Contener=Dejar lo pendiente en un lugar simbólico hasta la próxima cita, sin negar que existe",
      "Orientar=Comprobar que la persona sabe dónde está, qué hora es y qué hará al salir",
      "Plan de 48 horas=Acuerdo sobre descanso, compañía y tareas aplazables tras la sesión",
      "A quién llamar=Teléfono, horario y recurso de urgencias que se entregan por escrito",
      "Señales de llamada=Ideas de suicidio, impulso de dañarse, consumo para aguantar o lagunas",
      "Malestar pasajero=Sueños, recuerdos o irritabilidad esperables tras procesar",
      "Registro entre sesiones=Revisión de sueño, riesgo suicida, consumo y disociación",
      "Van den Berg (2016)=En psicosis y TEPT, menos exacerbaciones que en lista de espera"
    ],
    g: [
      "Una regla de sentido común es no abrir material ___ cuando queda poco tiempo de sesión.|nuevo|neutro|positivo",
      "Si durante la sesión ha habido ___, al cerrar se resume lo trabajado.|desconexión|cansancio|llanto",
      "La autolesión y el riesgo suicida se exploran siempre con una pregunta ___.|directa|indirecta|opcional",
      "Pocos estudios de EMDR miden los ___ de forma sistemática.|daños|síntomas|diagnósticos",
      "Avisar de que pueden aparecer sueños o irritabilidad evita que se interpreten como una ___.|recaída|mejoría|simulación"
    ],
    tf: [
      "En los casos complejos, acabar una sesión con el recuerdo a medio procesar no es un error.|V",
      "Una mala semana aislada obliga a cambiar el plan de tratamiento.|F|Lo que obliga a preguntarse por qué es un empeoramiento que se mantiene, no una mala semana aislada.",
      "Procesar un trauma en alguien frágil lo empeora.|F|Los ensayos no lo confirman. Aun así, hay que evaluar, informar y hacer seguimiento.",
      "Las pautas concretas de cierre son práctica clínica extendida, sin ensayos que las hayan comparado con otras.|V"
    ],
    q: [
      "Tras una sesión, Carla duerme peor dos noches y luego vuelve a su nivel habitual. ¿Qué se decide?|Continuar con el plan previsto|Volver a una fase de recursos|Suspender el procesamiento|Es un malestar pasajero que se resolvió solo. Preocuparía un empeoramiento que se mantuviera.",
      "Tras varias sesiones, un paciente lleva tres semanas bebiendo para poder dormir. ¿Qué conjunto de medidas procede?|Valorar el riesgo y revisar la hipótesis|Mantener el plan y no darle importancia|Acelerar el procesamiento pendiente|Un empeoramiento sostenido obliga a valorar el riesgo, reducir la dosis y revisar la hipótesis del caso.",
      "¿Cuál es la lectura correcta de los datos de seguridad de los ensayos citados?|El riesgo fue manejable en esas condiciones|El tratamiento carece de cualquier riesgo|El seguimiento se vuelve innecesario|Hubo selección, evaluación y seguimiento. «Seguro» significa que en esas condiciones el riesgo fue manejable.",
      "¿Con qué grupo se comparó el tratamiento del trauma en personas con psicosis (van den Berg et al., 2016)?|Con una lista de espera|Con una fase de recursos|Con una terapia de apoyo|Hubo menos exacerbaciones que en la lista de espera, no que en otro tratamiento activo."
    ],
    inc: [
      "Sobre el cierre de la sesión|Contener es negar que quede algo pendiente|El contacto de urgencias se da por escrito|Reservarle tiempo es parte del tratamiento|Contener es dejar lo pendiente en un lugar simbólico hasta la próxima sesión, sin negar que existe."
    ],
    seq: [],
    cls: [
      "Tras procesar un recuerdo|Malestar pasajero: sueños; recuerdos que aparecen; irritabilidad|Señal para llamar: ideas de suicidio; impulso de hacerse daño; consumo para aguantar; lagunas de tiempo"
    ] }
] },
{ n: 6, t: "Creencias que pesan: del «yo soy» a los recuerdos", cap: 2, pir: "media", mods: [
  { t: "Los recuerdos como pruebas",
    tip: "Cuando alguien responde «desde siempre», el primer método no encuentra un antes y un después. El segundo método (de Jongh et al., 2010) parte de una creencia y busca los recuerdos que todavía hoy la demuestran, empezando por la prueba más fuerte, no por la más antigua. Es una propuesta de expertos sin apoyo empírico específico, como reconocen sus autores.",
    v: [
      "Segundo método=Elegir recuerdos a partir de una creencia sobre uno mismo",
      "Prueba=Recuerdo que todavía hoy hace que la creencia parezca verdadera",
      "Prueba más fuerte=La que más convence hoy, por la que se empieza aunque no sea la más antigua",
      "Primer método=Llegar a los recuerdos desde los síntomas, su inicio y lo que los agravó",
      "Generalización=Debilitamiento de otras pruebas al procesar una, que se verifica una a una",
      "Credibilidad de la creencia=Lo que debe ir bajando a medida que se procesan las pruebas",
      "De Jongh et al. (2010)=Autores que propusieron buscar las «pruebas» de una creencia",
      "Propuesta de expertos=Nivel de apoyo del segundo método según sus propios autores"
    ],
    g: [
      "El segundo método parte de una ___ sobre uno mismo.|creencia|emoción|sensación",
      "Se empieza por la prueba más ___.|convincente|antigua|reciente",
      "En la pregunta por las experiencias que «todavía» demuestran la creencia, lo decisivo es su peso ___.|actual|original|biográfico",
      "Tras procesar la primera prueba, la generalización a las demás se ___.|comprueba|presupone|descarta",
      "La respuesta «desde siempre» suele orientar hacia el ___ método.|segundo|primer|tercer"
    ],
    tf: [
      "En el segundo método se reúne un número manejable de recuerdos y se procura incluir alguno temprano.|V",
      "Si la lista de pruebas queda corta, conviene buscar recuerdos ocultos que la completen.|F|No se sugieren escenas ni se buscan recuerdos ocultos. Una prueba es lo que la persona recuerda.",
      "Los ensayos han demostrado que el segundo método elige mejor los recuerdos que el primero.|F|Es una propuesta de expertos. Los ensayos evalúan el EMDR en estos problemas, no esta forma de elegir recuerdos.",
      "Una prueba es lo que la persona recuerda, no un hecho verificado.|V"
    ],
    q: [
      "Elena cree «soy un estorbo». Hoy la convence más un comentario de su jefe a los 33 años que una escena de los 8. ¿Por cuál se empieza?|Por el comentario del jefe|Por la escena de los 8 años|Por la que ella menos tema|Se empieza por la prueba más fuerte hoy. La antigüedad no decide el orden.",
      "Un hombre cree que no vale nada y vive con una pareja que se lo repite a diario. ¿Qué va primero?|La protección en el presente|La prueba más antigua de todas|La búsqueda de otra creencia|Si la creencia también se sostiene en el presente, no basta con el pasado. La protección va primero.",
      "¿Qué pregunta resume mejor el segundo método?|Qué te demuestra hoy que es verdad|Cuándo empezó y qué lo empeoró|Qué temes que ocurra en el futuro|La búsqueda del inicio y los agravantes corresponde al primer método, que parte de los síntomas.",
      "Tras procesar la primera prueba de una creencia, ¿qué más interesa además de la credibilidad de la creencia?|Si ha cambiado algo en su vida|Si el recuerdo ocurrió como dice|Si aparecen recuerdos olvidados|Interesa la vida: si ha pedido un favor o aceptado una invitación. No se verifica ni se busca material oculto."
    ],
    inc: [
      "Sobre el segundo método|Reúne todos los malos momentos vividos|Trata los recuerdos como pruebas de un juicio|Puede requerir otras intervenciones añadidas|Solo interesan los recuerdos que siguen convenciendo a la persona, en un número manejable."
    ],
    seq: [
      "Lógica del segundo método|Elegir la creencia que explica el problema>Preguntar qué experiencias la demuestran hoy>Reunir de tres a cinco recuerdos>Escoger la prueba más fuerte>Localizar la imagen que más la demuestra>Aplicar el protocolo básico a esa imagen>Seguir con las demás pruebas"
    ],
    cls: [] },
  { t: "Creencia nuclear y cognición negativa",
    tip: "La creencia nuclear es general y estable, y sirve para encontrar los recuerdos. La cognición negativa expresa lo que la persona piensa hoy de sí misma ante una imagen concreta, y sirve para procesarla. Pueden coincidir o no, por eso se pregunta en cada recuerdo. La cognición positiva ha de ser posible, propia y elegida. Si hay un inicio claro, conviene empezar por el primer método.",
    v: [
      "Creencia nuclear=Idea general y estable sobre uno mismo que atraviesa muchas situaciones",
      "Cognición negativa=Frase sobre uno mismo ligada a la imagen concreta que se va a procesar",
      "Cognición positiva=Frase posible, propia y elegida por la persona, no una alabanza increíble",
      "Encontrar recuerdos=Función de la idea general sobre uno mismo en el segundo método",
      "Procesar el recuerdo=Función de la frase ligada a una imagen concreta",
      "Pista de primer método=«Desde el accidente ya no conduzco»",
      "Pista de segundo método=«Siempre me he sentido menos que los demás»",
      "Indicador del plan=Medida propia de cada método, como la frecuencia de las pesadillas"
    ],
    g: [
      "La creencia nuclear sirve para ___ los recuerdos.|encontrar|procesar|verificar",
      "La cognición negativa se vincula a una ___ concreta.|imagen|época|persona",
      "Una cognición positiva como «soy perfecta» falla porque no resulta ___.|creíble|positiva|general",
      "El método que mejor encaja con los ensayos de EMDR es el que parte de los ___.|síntomas|vínculos|valores",
      "Los recuerdos ligados al control o al peligro, pocos y de inicio adulto, orientan hacia el ___ método.|primer|segundo|tercer"
    ],
    tf: [
      "La cognición negativa puede no coincidir con la creencia nuclear.|V",
      "Una vez hallada la creencia nuclear, se usa como cognición negativa en todos los recuerdos.|F|La cognición negativa se pregunta de nuevo en cada recuerdo, porque se liga a cada imagen.",
      "Si el problema tiene un inicio claro, conviene empezar por el segundo método cuando también hay baja autoestima.|F|Con un inicio claro conviene empezar por el primero. A veces la autoestima mejora al tratar el TEPT.",
      "Los dos métodos pueden combinarse si cada plan tiene su propio indicador.|V"
    ],
    q: [
      "Sara cree «soy un fracaso». Al mirar la imagen de un accidente dice que lo que siente es «estoy indefensa». ¿Cuál es la cognición negativa de ese recuerdo?|«Estoy indefensa»|«Soy un fracaso»|«Tuve un accidente»|La cognición negativa se liga a la imagen concreta. La otra frase es la creencia nuclear, y un hecho no es una cognición.",
      "Una mujer tiene pesadillas desde una agresión reciente y una vieja idea de «no valgo». ¿Qué plan encaja mejor?|Primer método y, si persiste la idea, segundo|Segundo método y, si persisten, pesadillas después|Los dos métodos a la vez desde la primera sesión|Las pesadillas tienen un inicio claro. Usar los dos a la vez impide saber qué se está midiendo.",
      "¿Qué coste tiene repetir la creencia nuclear como cognición negativa si no encaja con la imagen?|El recuerdo se activa peor|El recuerdo se vuelve falso|La persona recuerda de más|Se trabaja con una frase que no corresponde a esa imagen, y el recuerdo se activa peor.",
      "Para una mujer que se siente «un estorbo», ¿qué cognición positiva es más adecuada?|«Tengo derecho a estar aquí»|«Todo el mundo me quiere»|«Nunca molesto a nadie»|Debe ser posible, propia y elegida. Las frases absolutas o muy halagadoras no resultan creíbles."
    ],
    inc: [
      "Sobre los dos métodos|El segundo es el que mejor encaja con los ensayos|El primero suele servir con inicio adulto y claro|El segundo suele implicar recuerdos más tempranos|Según sus propios autores, es el primer método el que mejor encaja con los ensayos de EMDR."
    ],
    seq: [],
    cls: [
      "¿Creencia nuclear o cognición negativa?|Creencia nuclear: idea general y estable; atraviesa muchas situaciones; sirve para encontrar recuerdos|Cognición negativa: ligada a una imagen concreta; se pregunta en cada recuerdo; sirve para procesar"
    ] },
  { t: "Bloqueos y entretejidos",
    tip: "Ante un bloqueo que no cede con los primeros ajustes hay que preguntarse qué función cumple: lealtad, vergüenza, miedo a cambiar, creencia bloqueante o beneficio de la vigilancia. El entretejido cognitivo es una intervención breve que aporta lo que falta y devuelve a las tandas. No es un debate. Si la persona se ausenta, no hace falta un entretejido, sino parar y orientar.",
    v: [
      "Entretejido cognitivo=Intervención breve que aporta una pieza que falta y vuelve a las tandas",
      "Bloqueo por lealtad=«Si me enfado con mi madre, la traiciono»",
      "Bloqueo por vergüenza=«Hay algo que no te he contado»",
      "Miedo a cambiar=«¿Y quién soy yo sin esto?»",
      "Creencia bloqueante=«Si lo supero, es como si no importara»",
      "Beneficio de la vigilancia=«Si me relajo, volverá a pasar»",
      "Entretejido de responsabilidad=Aclara a quién le correspondía cuidar, decidir o parar",
      "Reestructuración cognitiva=Examina las pruebas a favor y en contra de una idea"
    ],
    g: [
      "El entretejido solo pretende que el procesamiento se ___.|reanude|complete|sustituya",
      "Preguntar qué opciones existen ahora que entonces no existían es un entretejido de ___.|elección|información|responsabilidad",
      "El bloqueo por lealtad suele proteger ___.|un vínculo importante|la sensación de control|la imagen ante los demás",
      "Explicar lo que puede entender una niña de esa edad es un entretejido de ___.|información|seguridad|elección",
      "Si los bloqueos se repiten en todos los recuerdos, conviene revisar la ___ del caso.|hipótesis|duración|autoría"
    ],
    tf: [
      "Los bloqueos tuvieron sentido en algún momento y no expresan mala voluntad.|V",
      "El entretejido cognitivo es un debate socrático aplicado durante las tandas.|F|Es una intervención breve que busca reanudar el procesamiento. El debate detallado es propio de la reestructuración.",
      "Está demostrado que el entretejido es un ingrediente eficaz del EMDR.|F|No se dispone aquí de ensayos que aíslen su aportación. Es una herramienta razonable, basada en la clínica.",
      "Una creencia bloqueante puede tener su propio recuerdo, que pasa a ser un nuevo objetivo.|V"
    ],
    q: [
      "Una paciente repite tanda tras tanda «fue culpa mía que mi padre bebiera». ¿Qué respuesta del terapeuta es un entretejido?|«¿A quién le tocaba decidir si bebía?»|«Tú no tuviste la culpa, créeme»|«Veamos las pruebas a favor y en contra»|Una pregunta breve sobre la responsabilidad aporta la pieza que falta. Dar la respuesta o debatir no es entretejer.",
      "En mitad del procesamiento, un hombre deja de responder y se queda con la mirada fija. ¿Qué procede?|Parar y orientarlo en el presente|Hacer un entretejido de elección|Seguir con una tanda más larga|No está atascado, sino ausente. Un entretejido no resuelve la desconexión.",
      "El terapeuta interviene cada vez que hay unos segundos de silencio. ¿Qué error comete?|Interrumpir un proceso que avanzaba|Restringir demasiado la asociación|Confundir creencia y cognición|Intervenir demasiado pronto porque el silencio incomoda interrumpe el proceso.",
      "Un paciente teme «relajarse, porque volverá a pasar». ¿Qué suele proteger ese bloqueo?|La sensación de control|Una identidad conocida|El sentido de lo ocurrido|El beneficio de la vigilancia protege la sensación de control. La identidad está en el miedo a cambiar."
    ],
    inc: [
      "Sobre el entretejido cognitivo|Se cierra felicitando a la persona|Puede referirse a la responsabilidad o la seguridad|Se usa cuando el procesamiento se ha detenido|Tras la respuesta se vuelve a las tandas, sin añadir explicaciones, convencer ni celebrar."
    ],
    seq: [],
    cls: [
      "¿Entretejer o debatir?|Entretejido cognitivo: aporta una pieza que falta; vuelve enseguida a las tandas; busca reanudar el proceso|Reestructuración cognitiva: examina pruebas a favor y en contra; analiza la idea con detalle"
    ] },
  { t: "Autoestima y personalidad: qué dicen los ensayos",
    tip: "En autoestima hay dos ensayos pequeños: en uno el EMDR y la TCC no se diferenciaron, y en el otro ganó COMET. En trastornos de la personalidad hay resultados prometedores frente a lista de espera, pero faltan la comparación con terapias consolidadas y la réplica independiente. No encontrar diferencias en una muestra pequeña no es demostrar equivalencia.",
    v: [
      "COMET=Entrenamiento que refuerza recuerdos e imágenes positivas de uno mismo",
      "Griffioen et al. (2017)=Comparó EMDR y TCC en autoestima, sin diferencias claras",
      "Staring et al. (2016)=Comparó EMDR y COMET en ansiedad con baja autoestima",
      "Hafkemeijer et al. (2020)=Cinco sesiones de EMDR en trastornos de la personalidad sin TEPT",
      "Hofman et al. (2025)=Diez sesiones frente a lista de espera, en personas con y sin TEPT",
      "Snoek et al. (2025)=Estudió si añadir TDC al EMDR ayuda con rasgos límite y TEPT",
      "Equivalencia=Igualdad que exige un diseño y una muestra adecuados para afirmarse",
      "SCID-5-PD=Entrevista con la que Hofman et al. midieron la remisión del diagnóstico"
    ],
    g: [
      "En personas con ansiedad y baja autoestima, Staring et al. (2016) hallaron ventaja para ___.|COMET|EMDR|TCC",
      "Los ensayos de Hafkemeijer (2020) y Hofman (2025) compararon el EMDR con ___.|lista de espera|terapia dialéctica|terapia consolidada",
      "No encontrar diferencias no es demostrar ___.|igualdad|causalidad|remisión",
      "Hacer antes el EMDR ___ el efecto posterior de COMET.|redujo|aumentó|igualó",
      "En trastornos de la personalidad, el EMDR se sitúa en el ___ peldaño de la evidencia.|tercer|primer|último"
    ],
    tf: [
      "En el estudio de Hafkemeijer et al. (2021), la mayoría de los recuerdos predominantes no cumplía el criterio A.|V",
      "Como Griffioen et al. (2017) no hallaron diferencias, EMDR y TCC son equivalentes para la autoestima.|F|Con 30 personas, una diferencia real puede pasar inadvertida. La muestra no permite afirmar equivalencia.",
      "En Hofman et al. (2025), la mayoría de las personas tratadas dejó de cumplir el diagnóstico en el seguimiento.|F|Más de la mitad seguía cumpliéndolo, aunque la remisión fue mayor que en lista de espera.",
      "En Hafkemeijer et al. (2020), cinco sesiones de EMDR mejoraron los síntomas frente a la espera en personas sin TEPT.|V"
    ],
    q: [
      "Una mujer sin trauma previo consulta por baja autoestima y pide EMDR «porque es lo mejor». ¿Qué respuesta respeta los datos?|No hay base para darlo como primera opción|Es el tratamiento con más apoyo en autoestima|Está contraindicado si no existe un trauma|En un ensayo ganó COMET y en otro no hubo diferencias claras. Eso no lo convierte en primera opción ni en algo contraindicado.",
      "¿Qué comparación falta para situar el EMDR en los trastornos de la personalidad?|Con las terapias consolidadas|Con una lista de espera amplia|Con personas que no tienen TEPT|Se ha probado frente a lista de espera y también sin TEPT. No se ha comparado con las terapias consolidadas.",
      "En Griffioen et al. (2017) la autoestima subió en ambos grupos. ¿Qué no permite saber ese cambio?|Cuánto se debe al tratamiento|Si se mantuvo a los tres meses|Si hubo cambio en los dos grupos|El cambio entre el antes y el después no indica cuánto se debe a la terapia.",
      "¿Qué cuestionan los datos de Hofman et al. (2025)?|Que el trastorno de personalidad sea inmutable|Que la lista de espera produzca alguna remisión|Que las terapias consolidadas sean eficaces|Una parte de los tratados dejó de cumplir el diagnóstico. No se comparó con otras terapias."
    ],
    inc: [
      "Sobre el EMDR en trastornos de la personalidad|Ha superado a las terapias consolidadas en ensayos|Le falta réplica por equipos independientes|Se ha estudiado en personas con y sin TEPT|Los ensayos citados lo comparan con lista de espera, no con las terapias consolidadas."
    ],
    seq: [],
    cls: [
      "¿Qué estudió cada ensayo?|Autoestima: Griffioen et al. (2017); Staring et al. (2016)|Trastornos de la personalidad: Hafkemeijer et al. (2020); Hofman et al. (2025)|Rasgos límite y TEPT: Snoek et al. (2025)"
    ] }
] },
{ n: 7, t: "Las primeras semanas", cap: 3, pir: "media", mods: [
  { t: "Tres meses decisivos",
    tip: "Se llama reciente al suceso de los últimos tres meses, una convención útil y no una frontera biológica. Al principio casi todo el mundo tiene síntomas y la mayoría se recupera sin terapia. Por eso la respuesta cambia con el tiempo: seguridad e información, espera vigilante, tratamiento para quien tiene síntomas importantes y, si hay TEPT, el tratamiento habitual.",
    v: [
      "Suceso reciente=El ocurrido en los últimos tres meses, según la mayoría de las guías",
      "Espera vigilante=Seguimiento acordado, con información y apoyo, sin tratar por sistema",
      "Principios de Hobfoll=Seguridad, calma, eficacia, conexión y esperanza tras una catástrofe",
      "Eficacia colectiva=Capacidad del grupo para afrontar, que conviene promover tras una catástrofe",
      "Primeros días=Momento de atender la seguridad, las heridas, el alojamiento y la información",
      "Del primer al tercer mes=Periodo en que se trata a quien tiene síntomas importantes",
      "Primer mes cumplido=Momento desde el que ya puede diagnosticarse el TEPT",
      "Amenaza que continúa=Situación en la que la protección va antes que el recuerdo"
    ],
    g: [
      "El plazo de tres meses para hablar de suceso reciente es una ___.|convención útil|frontera biológica|regla diagnóstica",
      "Del primer al tercer mes se ofrece tratamiento a las personas con ___.|síntomas importantes|exposición directa|antecedentes familiares",
      "Durante el primer mes, si hay un trastorno por estrés agudo, puede ofrecerse ya ___.|TCC-T|RDI|COMET",
      "Los cinco principios de Hobfoll son seguridad, calma, eficacia, conexión y ___.|esperanza|exposición|aceptación",
      "En los primeros días, sobresaltarse o dormir mal son reacciones ___.|esperables|patológicas|infrecuentes"
    ],
    tf: [
      "El TEPT puede diagnosticarse desde el primer mes, sin esperar a que pasen tres.|V",
      "La espera vigilante consiste en no hacer nada hasta que se cumplan tres meses.|F|Incluye apoyo, información, una revisión acordada y señales que aconsejan adelantarla.",
      "Los cinco principios de Hobfoll et al. (2007) exigen que la persona relate lo ocurrido.|F|Ninguno de los cinco exige relatar el suceso ni procesar un recuerdo.",
      "El riesgo suicida, el deterioro grave o el consumo en aumento acortan la espera.|V"
    ],
    q: [
      "Hace cinco días que Raúl sufrió un robo. Duerme poco y se sobresalta, pero trabaja, come bien y tiene apoyo. ¿Qué es lo adecuado?|Informar y citarlo en unas semanas|Iniciar ya el procesamiento del robo|Darle el alta porque reacciona bien|Son reacciones frecuentes en los primeros días. Se mantiene el apoyo y se acuerda una revisión, sin tratar por sistema.",
      "Siete semanas después de un robo, Raúl ha dejado de trabajar, sueña a diario con el robo y no mejora. ¿Qué procede?|Ofrecerle un tratamiento|Prolongar la espera vigilante|Repetir la información inicial|Está entre el primer y el tercer mes y tiene síntomas importantes: es el grupo al que se ofrece tratamiento.",
      "Una mujer agredida por su expareja teme que vuelva a ocurrir. ¿Cuál es la prioridad?|Garantizar su protección|Procesar cuanto antes el recuerdo|Esperar a que se cumpla un mes|Si la amenaza continúa, la prioridad es la protección, no el recuerdo ni el calendario.",
      "¿Qué dos hechos justifican tratar de otra manera los tres primeros meses?|Síntomas casi generales y recuperación frecuente|Recuerdos ya asentados y mejoría poco frecuente|Síntomas poco frecuentes y evolución crónica|Al principio casi todos tienen síntomas y la mayoría se recupera sin terapia."
    ],
    inc: [
      "Sobre las primeras semanas|Tras el tercer mes ya no procede el protocolo estándar|La mayoría de las personas se recupera sin terapia|Dar por hecho que «ya se pasará» también es un error|Pasados tres meses, si hay TEPT, se aplica el tratamiento habitual, con el protocolo estándar."
    ],
    seq: [
      "La atención según el tiempo desde el suceso|Seguridad, necesidades e información>Espera vigilante y apoyo>Tratamiento si hay síntomas importantes>Tratamiento habitual del TEPT"
    ],
    cls: [] },
  { t: "Del EMD al R-TEP",
    tip: "El R-TEP de Elan Shapiro y Brurit Laub (2008) amplía lo que se entiende por suceso: el episodio va desde lo ocurrido hasta hoy. EMD, EMDr y EMDR difieren en la amplitud de la asociación. En lo reciente se prefiere empezar con un foco estrecho, una decisión razonable cuya superioridad no se ha comprobado. El recuerdo «fragmentado» es una hipótesis clínica.",
    v: [
      "R-TEP=Protocolo que trabaja el episodio reciente completo, del suceso a hoy",
      "Episodio traumático=El suceso y todo lo perturbador que ha venido después, hasta el presente",
      "EMD=Estrategia de foco estrecho, limitada a un fragmento del recuerdo",
      "EMDr=Estrategia de foco intermedio, en la que se asocia dentro de lo reciente",
      "EMDR completo=Estrategia de foco amplio, que admite asociar con toda la historia de la persona",
      "Recuerdo fragmentado=Hipótesis clínica sobre la falta de consolidación de lo muy reciente",
      "Shapiro y Laub (2008)=Elan y Brurit, autores del protocolo para el episodio reciente",
      "URG-EMDR=Protocolo del grupo de Tarquinio para las primeras horas o días"
    ],
    g: [
      "El foco habitual en el trabajo temprano es el del ___.|EMDr|EMD|protocolo estándar",
      "En el R-TEP, la hospitalización y la denuncia posteriores forman parte del ___.|episodio traumático|recuerdo nuclear|suceso original",
      "La búsqueda de fragmentos no sigue necesariamente un orden ___.|cronológico|emocional|jerárquico",
      "Ante una imagen intrusiva muy concreta o la necesidad de contener se plantea el ___.|EMD|EMDr|protocolo estándar",
      "Que el recuerdo reciente esté sin consolidar como un episodio único es ___.|una hipótesis clínica|un hallazgo demostrado|un criterio diagnóstico"
    ],
    tf: [
      "En el R-TEP, el episodio termina cuando acaba el peligro.|F|Llega hasta hoy e incluye lo perturbador que vino después, como el hospital o una mala noticia.",
      "Restringir el foco tiene una razón práctica: a menudo hay pocas sesiones y no conviene dejar abierto un material amplio.|V",
      "Está comprobado que el foco estrecho es superior al amplio en los sucesos recientes.|F|Es una decisión clínica razonable, pero no se ha comprobado de forma directa.",
      "En el protocolo estándar se permite que la asociación llegue a recuerdos de la infancia.|V"
    ],
    q: [
      "Un mes después de un accidente, a Alba le perturba sobre todo el pitido del monitor de la ambulancia. Se trabaja solo ese fragmento y se vuelve a él con frecuencia. ¿Qué estrategia es?|EMD|EMDr|Protocolo estándar|Limitarse a un fragmento y volver a él a menudo define el foco más estrecho.",
      "Trabajando un atraco reciente con foco EMDr, surge una discusión con la aseguradora por la indemnización. ¿Cómo se considera?|Parte del episodio|Un recuerdo anterior|Un bloqueo por vergüenza|Lo ocurrido después del suceso y hasta hoy pertenece al episodio traumático.",
      "Mientras Joaquín trabaja un atraco reciente, le viene una agresión sufrida en la adolescencia. ¿Qué hace el terapeuta?|Decide con él si abrirla o anotarla|La incluye siempre en el episodio|La descarta por no ser reciente|Es material anterior al episodio. Se valora de forma conjunta si es el momento o se deja para más adelante.",
      "¿Cuál es la principal aportación del R-TEP?|Ampliar lo que se considera el suceso|Suprimir la estimulación bilateral|Abrir la asociación desde el inicio|Su unidad de trabajo es el episodio, del suceso original al momento actual."
    ],
    inc: [
      "Sobre los protocolos para sucesos recientes|El EMDr abarca toda la historia de la persona|El R-TEP parte de una narración del episodio|El URG-EMDR se pensó para las primeras horas o días|El EMDr se mantiene en el episodio reciente. La historia completa corresponde al EMDR."
    ],
    seq: [],
    cls: [
      "¿Qué amplitud de foco?|EMD: un solo fragmento; imagen intrusiva muy concreta|EMDr: del suceso a hoy; foco habitual en lo temprano|EMDR: toda la historia; enlaza con recuerdos anteriores"
    ] },
  { t: "¿Sirve intervenir pronto?",
    tip: "Depende de a quién se ofrezca. Con todos los expuestos no hay beneficio apreciable. Con quienes tienen síntomas sí, con un respaldo más sólido para la TCC-T que para el EMDR. El beneficio del EMDR temprano se ve al terminar y a los tres meses, no después, y con estudios de calidad baja. Sin grupo de control, la mejoría puede ser recuperación natural.",
    v: [
      "Roberts et al. (2019)=Revisión de la intervención temprana, útil en quienes tienen síntomas",
      "Torres-Giménez et al. (2024)=Análisis de ensayos de EMDR temprano, con beneficio hasta los tres meses",
      "Covers et al. (2021)=Ensayo tras una violación reciente, sin ventaja sobre la espera vigilante",
      "Morris et al. (2023)=Estudio sin grupo de control en el que los participantes mejoran",
      "Tarquinio et al. (2016)=Ensayo que comparó EMDR temprano, EMDR diferido y debriefing",
      "Recuperación natural=Descenso espontáneo de los síntomas tras un suceso",
      "ISTSS (2018)=Guía que distingue EMDR en varias sesiones, en sesión única y preventivo",
      "Evidencia emergente=Lo que la ISTSS otorga al EMDR de sesión única en adultos"
    ],
    g: [
      "La intervención temprana dirigida a todos los expuestos, sin cribar, ___ beneficio apreciable.|no muestra|muestra algún|muestra un gran",
      "En la intervención temprana con personas con síntomas, el respaldo más sólido es para ___.|la TCC-T|el EMDR|el debriefing",
      "Según la ISTSS (2018), el EMDR temprano en varias sesiones para adultos con síntomas recibe una recomendación ___.|estándar|emergente|fuerte",
      "En niños, la ISTSS solo da en esta etapa una recomendación estándar a ___.|la TCC-T|el EMDR|el R-TEP",
      "Un estudio sin grupo de control no separa el tratamiento de la ___.|recuperación natural|alianza terapéutica|gravedad inicial"
    ],
    tf: [
      "El beneficio del EMDR temprano se ha observado hasta los tres meses, con estudios de calidad baja.|V",
      "La ISTSS (2018) incluye el EMDR entre las opciones preventivas para todos los expuestos.|F|Como prevención dirigida a todos los expuestos, el EMDR no figura entre las opciones.",
      "La OMS (2013) recomendó el EMDR para el estrés agudo del primer mes.|F|No formuló una recomendación a favor, por falta de pruebas suficientes.",
      "El EMDR para sucesos recientes tiene menos respaldo que el EMDR para el TEPT establecido.|V"
    ],
    q: [
      "Un centro atiende a 90 accidentados con EMDR en la primera semana y, sin grupo de control, informa de una gran mejoría a los tres meses. ¿Qué conclusión es prudente?|Puede deberse a la recuperación natural|El EMDR previene el TEPT en accidentados|El EMDR no sirve en las primeras semanas|Los síntomas tienden a bajar solos. Sin control no se sabe cuánto se debe a la terapia.",
      "¿Por qué el ensayo de Tarquinio et al. (2016) no resuelve la cuestión, aunque salga favorable al EMDR?|Grupos pequeños y un comparador desaconsejado|Falta de comparador y pacientes sin síntomas|Muestra amplia pero evaluada solo al terminar|Tenía unas 20 personas por grupo y se comparó con el debriefing, desaconsejado como prevención.",
      "¿Qué resultado obtuvo el EMDR en el ensayo con víctimas de violación reciente (Covers et al., 2021)?|No superó a la espera vigilante|Superó a la terapia ecléctica|Fue peor que la TCC-T|Con un control adecuado, la ventaja puede desaparecer. Era una muestra pequeña.",
      "Un folleto afirma que «el EMDR está recomendado para el trauma» y ofrece sesiones a los dos días del suceso. ¿Qué omite?|Que el respaldo depende del momento|Que solo se recomienda en la infancia|Que las guías lo prohíben en adultos|Es una verdad a medias: el EMDR para lo reciente no hereda el respaldo del EMDR para el TEPT establecido."
    ],
    inc: [
      "Sobre el EMDR temprano|Se ha demostrado que cambia el resultado a largo plazo|Puede acelerar la mejoría de algunas personas|Ocupa el tercer peldaño en personas con síntomas|El beneficio no se observa más allá de los tres meses, así que no se ha demostrado un efecto a largo plazo."
    ],
    seq: [],
    cls: [
      "¿Con grupo de comparación?|Con grupo de comparación: Brennstuhl et al. (2013); Tarquinio et al. (2016); Covers et al. (2021)|Sin grupo de control: Morris et al. (2023)"
    ] },
  { t: "Lo que conviene evitar",
    tip: "El debriefing psicológico individual de sesión única no previene el TEPT y no debe usarse de rutina ni ser obligatorio. En un ensayo con seguimiento de un año, el riesgo fue mayor. No hay que confundirlo con los primeros auxilios psicológicos, que no piden el relato. También conviene evitar tratar a todos «por si acaso» o procesar con la amenaza presente.",
    v: [
      "Debriefing=Sesión única de relato y emociones tras el suceso, que no previene el TEPT",
      "Rose et al. (2002)=Revisión Cochrane de ensayos aleatorizados sin efecto preventivo",
      "Everly y Boyle (1999)=Metaanálisis con un efecto favorable y grande, basado en pocos estudios",
      "CISD=Modalidad grupal de debriefing que revisaron Everly y Boyle",
      "Primeros auxilios psicológicos=Apoyo práctico, seguridad y calma, sin pedir el relato",
      "Patologizar=Convertir en trastorno una reacción normal de los primeros días",
      "Cribado=Detección, a las pocas semanas, de quién necesita ayuda",
      "Calidad de los estudios=Lo que limita el valor de cualquier metaanálisis"
    ],
    g: [
      "El debriefing psicológico no debe ser ___.|obligatorio|voluntario|confidencial",
      "En el EMDR temprano se pide un relato ___.|limitado a lo necesario|con todo detalle|por escrito",
      "La revisión de Rose et al. (2002) estudió sesiones de debriefing ___.|individuales|grupales|familiares",
      "Un metaanálisis no es mejor que los ___ de los que parte.|estudios|autores|revisores",
      "Los primeros auxilios psicológicos se dirigen a personas afectadas que ___.|quieren ayuda|tienen un TEPT|relatan el suceso"
    ],
    tf: [
      "En la revisión de Rose et al. (2002), el resultado a los pocos meses fue compatible con la ausencia de efecto.|V",
      "Los primeros auxilios psicológicos son una forma breve de debriefing.|F|No piden el relato. Ofrecen seguridad, calma y apoyo práctico a quien quiere ayuda.",
      "En niños, la ISTSS (2018) considera que la evidencia sobre el debriefing individual es emergente a favor.|F|Es al revés: la clasifica como evidencia emergente en contra.",
      "Una intervención temprana sin seguimiento impide saber quién ha empeorado.|V"
    ],
    q: [
      "Tras un incendio, una empresa pide «una sesión para toda la plantilla, obligatoria, para evitar el TEPT». ¿Qué respuesta es la mejor fundada?|Apoyo voluntario y cribado posterior|Una sesión obligatoria de debriefing|Una sesión de EMDR para todos|Se ofrece información, apoyo voluntario, contacto y cribado a las pocas semanas, con un circuito para quien lo necesite.",
      "¿Por qué pesó más la revisión de 2002 que el metaanálisis favorable de 1999?|Porque exigió ensayos aleatorizados|Porque obtuvo un efecto más grande|Porque evaluó justo la misma modalidad|Al exigir ensayos aleatorizados no apareció beneficio. Tampoco son del todo comparables, porque estudiaron modalidades distintas.",
      "Una voluntaria pide a cada persona evacuada que cuente todo lo que vio y sintió. ¿Qué error comete?|Obligar a relatar lo ocurrido|Dar demasiada información práctica|Seguir los principios de Hobfoll|Se ofrece escucha, no se exige un relato: hay quien necesita hablar y quien necesita silencio.",
      "¿Qué hallazgo de Rose et al. (2002) advierte de un posible perjuicio del debriefing?|Mayor riesgo de TEPT al año|Más abandonos tras la sesión|Peor sueño en los niños tratados|En un ensayo con seguimiento de un año, el riesgo fue mayor en quienes lo habían recibido."
    ],
    inc: [
      "Sobre lo que conviene evitar|Tratar a todos «por si acaso» ha mostrado beneficio|Procesar con la amenaza presente es un error|Prometer que una sesión evita el TEPT no tiene base|Gasta recursos escasos y, según los datos disponibles, no ayuda."
    ],
    seq: [],
    cls: [
      "Tres intervenciones que se confunden|Primeros auxilios psicológicos: seguridad y apoyo práctico; no piden el relato|Debriefing: se dirige a todos los expuestos; desaconsejado como prevención|EMDR temprano: para personas con síntomas; opción en casos seleccionados"
    ] }
] },
{ n: 8, t: "El hospital como lugar de trauma", cap: 3, pir: "baja", mods: [
  { t: "Enfermar, ingresar, sobrevivir",
    tip: "En el hospital coinciden el peligro, el dolor, la falta de control y la dependencia, y afectan a pacientes, familias y profesionales. La mayoría de las personas ingresadas no desarrolla un TEPT, y varios síntomas se confunden con los de la enfermedad. Los síntomas tipo posconmocional aparecen también sin golpe en la cabeza y no demuestran una conmoción.",
    v: [
      "Síntomas tipo posconmocional=Cefalea, mareo o cansancio persistentes, con o sin golpe en la cabeza",
      "Delirium=Estado que puede mezclar en el recuerdo lo ocurrido con lo vivido en la UCI",
      "Cuidados intensivos=Entorno de sedación, inmovilidad y dificultad para comunicarse",
      "Parto traumático=El vivido con miedo a morir, a perder al bebé o sin ser tenida en cuenta",
      "Personal sanitario=Población expuesta de forma repetida a muertes, errores y agresiones",
      "Familias=Población que recibe noticias decisivas en salas de espera y pasillos",
      "Hatami et al. (2026)=Estudio cuasiexperimental con profesionales de cuidados intensivos",
      "Diseño cuasiexperimental=El que compara grupos sin una asignación aleatoria"
    ],
    g: [
      "Tras un traumatismo en la cabeza, va siempre por delante la valoración ___.|médica|psicológica|social",
      "Los recuerdos de la UCI pueden mezclar lo ocurrido con lo vivido durante el ___.|delirium|debriefing|parto",
      "La mayoría de las personas ingresadas ___ un TEPT.|no desarrolla|acaba desarrollando|suele ocultar",
      "En un accidente, el suceso y la atención médica pueden formar un solo ___.|episodio|síntoma|diagnóstico",
      "El estudio de Hatami et al. (2026) es un indicio y no una prueba firme porque la asignación no fue ___.|aleatoria|voluntaria|confidencial"
    ],
    tf: [
      "Los síntomas tipo posconmocional pueden aparecer en personas que no han sufrido un golpe en la cabeza.|V",
      "Un dolor de cabeza que persiste semanas después de pasar por urgencias demuestra una conmoción cerebral.|F|Son síntomas inespecíficos. Aparecen también en quienes no han sufrido un golpe en la cabeza.",
      "La mayoría de los estudios con sanitarios publicados en la pandemia tenía grupo de control.|F|La mayoría carecía de grupo de control, lo que limita sus conclusiones.",
      "El insomnio o la irritabilidad tras un ingreso pueden deberse a la medicación, al dolor o a una lesión.|V"
    ],
    q: [
      "Tras salir de la UCI, un hombre asegura que una enfermera quiso ahogarlo mientras le cambiaban una vía. ¿Qué actitud es más prudente?|Trabajar el malestar sin confirmar el hecho|Confirmar el hecho para validar el miedo|Discutirle el recuerdo hasta que lo corrija|El miedo fue real aunque la interpretación pueda no serlo. No se confirma como hecho ni se discute con dureza.",
      "Dos meses después de una caída sin lesión craneal, una mujer tiene cefalea, cansancio y sobresaltos con las sirenas. ¿Qué necesita?|Una valoración médica y psicológica|Un diagnóstico de conmoción cerebral|Un diagnóstico inmediato de TEPT|Mezcla malestar físico y posible reacción postraumática. No procede una etiqueta rápida en ningún sentido.",
      "¿Por qué el término «síntomas tipo posconmocional» induce a error?|Porque aparecen también sin golpe previo|Porque solo aparecen en personas con TEPT|Porque desaparecen siempre en unos días|Se describieron en personas con un golpe en la cabeza, pero se dan también en quienes no lo han sufrido.",
      "¿Cómo se interpreta que el grupo con EMDR de Hatami et al. (2026) tuviera menos ansiedad?|Como un indicio que hay que confirmar|Como una prueba de eficacia en sanitarios|Como un resultado sin interés alguno|El diseño cuasiexperimental no permite atribuir con firmeza la diferencia al tratamiento."
    ],
    inc: [
      "Sobre el trauma en el hospital|Una experiencia hospitalaria dura suele causar un trastorno|Un diagnóstico grave mal comunicado puede ser traumático|El personal sanitario también puede verse afectado|Que una experiencia sea dura no significa que cause un trastorno. La mayoría no desarrolla un TEPT."
    ],
    seq: [],
    cls: [] },
  { t: "SOFTER: la promesa y el desmentido",
    tip: "SOFTER 2, un piloto abierto en un solo centro, dio un resultado muy favorable al EMDR en urgencias. SOFTER 3, del mismo equipo y con más pacientes, no replicó el beneficio y registró más TEPT con EMDR. Es un preprint abierto, con pérdidas y menos potencia de la prevista, y el TEPT era un resultado secundario. La señal no prueba un daño, pero no puede ignorarse.",
    v: [
      "SOFTER 2=Piloto en Burdeos con resultado muy favorable a una sesión de EMDR",
      "SOFTER 3=Ensayo en Burdeos y Lyon que no replicó el beneficio del piloto",
      "Réplica=Repetición de un estudio para comprobar si el resultado se mantiene",
      "Preprint=Manuscrito difundido antes de la revisión por pares",
      "Resultado secundario=Medida distinta de la principal, que se interpreta con cautela",
      "Estudio abierto=Pacientes y profesionales saben qué intervención se aplica",
      "Menor potencia=Consecuencia de aleatorizar a menos pacientes de los calculados",
      "Señal de posible daño=Más TEPT con EMDR, sin que quede demostrada la causa"
    ],
    g: [
      "SOFTER 2 comparó el EMDR con una conversación de apoyo y con ___.|la atención habitual|el debriefing|la lista de espera",
      "En SOFTER 3, el TEPT era un resultado ___.|secundario|principal|compuesto",
      "En SOFTER 3, los síntomas tipo posconmocional a los tres meses fueron ___ en los dos grupos.|similares|opuestos|inexistentes",
      "Al repetir un estudio pequeño muy favorable con más personas, el efecto suele ___.|encogerse|ampliarse|invertirse",
      "El peldaño de la evidencia indica qué tipo de prueba existe, no hacia dónde ___.|apunta|avanza|generaliza"
    ],
    tf: [
      "En SOFTER 2, las sesiones no duraban lo mismo, así que parte de la diferencia podía deberse al tiempo de atención.|V",
      "SOFTER 3 demuestra que el EMDR en urgencias provoca TEPT.|F|Era un resultado secundario con pocos casos, en un estudio abierto y con pérdidas. Es una señal, no una prueba.",
      "SOFTER 3 lo hizo un equipo rival para desacreditar el piloto.|F|Fue el mismo equipo, que puso a prueba su propia idea y difundió un resultado contrario.",
      "SOFTER 3 incluyó a menos pacientes de los que se había calculado que hacían falta.|V"
    ],
    q: [
      "Una clínica anuncia EMDR en urgencias porque «un ensayo redujo mucho las secuelas». ¿Qué información falta?|Que un ensayo mayor no lo replicó|Que el piloto no tuvo comparación|Que el piloto fue un fraude|Quien cita solo SOFTER 2 cuenta media historia. El piloto sí comparó tres opciones y no hay que suponer mala fe.",
      "¿Cuál es la lectura equilibrada de SOFTER 3?|Sin beneficio y con una señal de alerta|Sin beneficio y con daño demostrado|Con beneficio menor que en el piloto|El beneficio no se replicó y hay una señal de posible daño que no puede ignorarse ni darse por demostrada.",
      "En SOFTER 3, ¿qué se asoció a más síntomas persistentes dentro del grupo de EMDR?|Llegar con un estrés alto|Haber recibido dos sesiones|Llevar horas sin dormir|Quienes llegaron con más estrés tuvieron más síntomas persistentes a los tres meses.",
      "¿Qué límite comparten SOFTER 2 y SOFTER 3?|Ser estudios abiertos|Tener un solo centro|Carecer de comparación|En los dos se sabía qué intervención se aplicaba. SOFTER 3 fue en dos ciudades, y ambos tuvieron grupo de comparación."
    ],
    inc: [
      "Sobre los estudios SOFTER|Justifican ofrecer EMDR de rutina en urgencias|SOFTER 2 fue un estudio piloto de un solo centro|SOFTER 3 aplicó el R-TEP en urgencias|Con estos datos no hay base para ofrecer EMDR de forma rutinaria en urgencias."
    ],
    seq: [],
    cls: [
      "¿SOFTER 2 o SOFTER 3?|SOFTER 2: piloto; un solo centro; tres opciones comparadas; muy favorable al EMDR|SOFTER 3: dos ciudades; R-TEP frente a atención habitual; no replicó el beneficio; preprint"
    ] },
  { t: "Parto, cuidados intensivos e infancia",
    tip: "Fuera de urgencias, los ensayos hospitalarios son pocos y mixtos. En el parto, la ventaja apareció con cuestionario y no con entrevista. En el miedo al parto y en la infancia con síntomas subumbrales, el EMDR no superó a la atención habitual. En cuidados intensivos se probó la factibilidad, no la eficacia. Nada de esto justifica negar tratamiento a quien tiene un TEPT establecido.",
    v: [
      "PERCEIVE=Ensayo de dos sesiones tempranas de EMDR tras un parto traumático",
      "CAPS-5=Entrevista clínica que permite establecer el diagnóstico de TEPT",
      "TEPT probable=Caso detectado con un cuestionario, sin confirmar con entrevista",
      "Baas et al. (2021)=Ensayo sobre el miedo al parto, sin ventaja en la medida principal",
      "Estudio de factibilidad=Comprueba si una intervención puede organizarse y aceptarse",
      "EMERALD=Segundo ensayo de factibilidad del equipo de Bates, con dato exploratorio",
      "Síntomas subumbrales=Los que están presentes sin alcanzar los criterios de un diagnóstico",
      "Meentken et al. (2020)=Ensayo con menores tras una experiencia médica, sin ventaja principal"
    ],
    g: [
      "En PERCEIVE, la ventaja del EMDR apareció al medir con ___.|un cuestionario|la entrevista clínica|registros médicos",
      "Bates et al. (2023) ofrecieron R-TEP a supervivientes de COVID-19 grave en formato ___.|en línea|de grupo|domiciliario",
      "En el ensayo de Meentken, los menores tenían síntomas postraumáticos ___.|subumbrales|crónicos|diferidos",
      "En el miedo al parto, el EMDR no superó a la ___.|atención habitual|lista de espera|terapia cognitiva",
      "En el embarazo, la decisión se toma caso por caso y en coordinación con el equipo de ___.|obstetricia|pediatría|urgencias"
    ],
    tf: [
      "Los ensayos de Bates no pueden leerse como prueba de eficacia ni de ineficacia del EMDR.|V",
      "En el ensayo PERCEIVE, la entrevista clínica confirmó la ventaja que mostraba el cuestionario.|F|Con la CAPS-5, la diferencia dejó de ser significativa. Depende de con qué se mida.",
      "En el ensayo del EMDR para el miedo al parto no se observaron efectos adversos obstétricos.|V",
      "En Meentken et al., las mejoras en depresión y sueño se mantenían a los ocho meses.|F|A los ocho meses solo se mantenía el menor miedo a la sangre y las agujas, según los padres."
    ],
    q: [
      "Una mujer cumple criterios de TEPT un año después de un parto. Su médico rechaza el EMDR «porque los ensayos en el parto fueron flojos». ¿Qué falla?|Esos ensayos no eran sobre TEPT establecido|Esos ensayos sí demostraron su eficacia|Esos ensayos eran sobre todo de factibilidad|Se referían a intervenciones tempranas o preventivas. Ante un TEPT establecido rigen las recomendaciones generales.",
      "Un titular dice: «El EMDR en línea no sirve para los supervivientes de la UCI», y cita a Bates et al. (2023). ¿Qué objeción es la correcta?|El estudio medía si era factible|El estudio no tenía grupo de control|El estudio solo incluía a menores|Su objetivo era saber si podía organizarse y aceptarse. No prueba ni eficacia ni ineficacia.",
      "¿Qué enseña el ensayo PERCEIVE?|A preguntar con qué se ha medido|A preferir muestras de un solo centro|A evitar la entrevista en estudios pequeños|El cuestionario detecta casos probables y la entrevista establece el diagnóstico.",
      "¿Qué explicación plausible comparten varios de estos resultados sin ventaja?|Muchos mejoran sin tratamiento|Los protocolos se aplicaron mal|Las familias abandonaron pronto|Con síntomas leves o recientes queda poco margen para demostrar un beneficio."
    ],
    inc: [
      "Sobre los ensayos hospitalarios|Muestran una ventaja clara del EMDR|Se sitúan en conjunto en el tercer peldaño|En general tienen muestras pequeñas|Son pocos, pequeños y mixtos, sin una ventaja clara sobre el control."
    ],
    seq: [],
    cls: [
      "¿Qué ámbito estudió cada trabajo?|Embarazo y parto: PERCEIVE; Baas et al. (2021)|Cuidados intensivos: Bates et al. (2023); EMERALD|Infancia hospitalizada: Meentken et al. (2020)"
    ] },
  { t: "Actuar con seguridad en urgencias",
    tip: "Sin base para el EMDR rutinario, en urgencias hay mucho que hacer: apoyo, información, control del dolor, pautas al alta y cribado a las cuatro semanas, que es el punto débil de muchos hospitales. Antes de cualquier intervención psicológica se comprueban las condiciones médicas y la intimidad. El consentimiento exige comprender, poder negarse y conocer el apoyo de lo ofrecido.",
    v: [
      "Durante el ingreso=Explicar qué va a ocurrir, facilitar compañía y avisar si hay dolor",
      "Al alta=Información breve y por escrito sobre reacciones frecuentes y a quién llamar",
      "Cuatro semanas=Momento de contactar y cribar con un cuestionario y unas preguntas",
      "Punto débil del circuito=El cribado, que no se hace si nadie es responsable de llamar",
      "Consentimiento real=Comprender lo propuesto, poder negarse y conocer su grado de apoyo",
      "Comité de ética=Órgano que aprueba el proyecto si la intervención está en estudio",
      "Indicios de violencia=Obligan a preguntar por el origen de las lesiones a solas y sin presionar",
      "Conducta suicida=Motivo de ingreso en el que prima evaluar el riesgo y dar continuidad"
    ],
    g: [
      "En el circuito tras un ingreso, a las cuatro semanas se hace un ___.|cribado|procesamiento|debriefing",
      "Preguntar si la persona está orientada en lugar y tiempo sirve para valorar el ___.|delirium|dolor|consentimiento",
      "Ante indicios de violencia, se pregunta por el origen de las lesiones ___.|a solas|ante la familia|por escrito",
      "El consentimiento de una persona asustada, dolorida y sedada es dudoso porque puede ___.|aceptar cualquier cosa|rechazar cualquier cosa|aplazar cualquier cosa",
      "Durante el ingreso ayuda que la persona pueda tomar pequeñas ___.|decisiones|dosis|notas"
    ],
    tf: [
      "Un consentimiento válido exige que la persona sepa que puede negarse sin perder atención.|V",
      "Si el protocolo se aplica bien, el dolor y la sedación no impiden procesar en urgencias.|F|Impiden atender, comprender y consentir. Sería inoportuno aunque el protocolo fuera impecable.",
      "El seguimiento puede omitirse, porque quien está mal suele volver por su cuenta.|F|Quien peor está puede ser precisamente quien no vuelve. Hace falta alguien responsable de llamar.",
      "Tras un ingreso por conducta suicida, la evaluación del riesgo va antes que el trabajo con el recuerdo.|V"
    ],
    q: [
      "Tras un accidente, Pablo espera una prueba en una camilla del pasillo, dolorido y adormilado por un analgésico. ¿Qué es lo más útil?|Informarle y prever una llamada|Pedirle que evoque la peor imagen|Hacerle relatar todo el accidente|El dolor, la sedación y la falta de intimidad lo desaconsejan. Ayudan la información, la compañía y el seguimiento.",
      "En el cribado de las cuatro semanas, una paciente duerme bien, trabaja y no tiene síntomas relevantes. ¿Qué se hace?|Cerrar el seguimiento|Ofrecer EMDR preventivo|Derivarla a tratamiento|Se deriva a quien tiene síntomas importantes y se cierra el seguimiento de quien está bien.",
      "Un hospital quiere probar una sesión temprana de EMDR en investigación. ¿Qué exige hacerlo bien?|Decir que está en estudio y tener comité de ética|Explicar que evita secuelas y pedir una firma|Aplicarla primero y pedir permiso al alta|Una intervención en estudio se presenta con esas palabras y dentro de un proyecto aprobado por un comité de ética.",
      "Una mujer ingresa con lesiones que no encajan con la caída que cuenta su pareja, presente en la sala. ¿Qué procede?|Preguntarle a solas y sin presionar|Preguntarle delante de su pareja|Procesar primero el recuerdo de la caída|Ante indicios de violencia, la protección y los protocolos del centro pasan por delante del recuerdo."
    ],
    inc: [
      "Sobre la actuación en urgencias|El consentimiento vale aunque haya sedación|La información al alta debe ser breve y por escrito|El dolor no controlado debe comunicarse al equipo|Un consentimiento real exige comprender lo que se propone y saber que se puede rechazar."
    ],
    seq: [
      "Circuito de atención tras un ingreso|Apoyo e información durante el ingreso>Pautas por escrito al alta>Cribado a las cuatro semanas>Derivación o cierre del seguimiento"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · EMDR complejo · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "EMDR en grupo", cap: 3, pir: "baja", mods: [
  { t: "Por qué trabajar en grupo",
    tip: "El formato grupal nació de una necesidad práctica, muchos afectados y pocos terapeutas, más que de una teoría. Tiene sentido como peldaño de una atención escalonada, y su ventaja más importante es detectar a quien necesita algo más intenso. No es una terapia de grupo clásica: cada persona trabaja en silencio con su propio recuerdo, a la vez que las demás y en la misma sala.",
    v: [
      "Atención escalonada=Apoyo general, grupo, cribado y terapia individual según la necesidad de cada persona",
      "Detección=Ventaja más importante del grupo: identificar a quien necesita una atención más intensa",
      "Reducción del estigma=Se participa como vecino o compañero, no como «paciente»",
      "Terapia de grupo clásica=Busca el cambio a través de la relación entre los miembros",
      "Trabajo simultáneo=Cada persona se ocupa en silencio de su recuerdo, a la vez que las demás",
      "Huracán Paulina=Catástrofe de 1997 en Acapulco que dio lugar al trabajo grupal con dibujos",
      "Cuarto peldaño=Nivel de los estudios sin control, donde se sitúa la mayor parte del respaldo grupal",
      "Contraindicación del grupo=Riesgo suicida, disociación importante o crisis psicótica sin atender"
    ],
    g: [
      "El EMDR en grupo nació sobre todo de una necesidad ___.|práctica|teórica|diagnóstica",
      "Dentro de la atención escalonada, el grupo funciona como un ___.|peldaño|sustituto|diagnóstico",
      "En el EMDR en grupo, cada participante trabaja con su propio recuerdo en ___.|silencio|parejas|público",
      "Ofrecido como única respuesta, el grupo puede dejar sin tratar a las personas más ___.|graves|jóvenes|resilientes",
      "El grupo no es adecuado cuando la asistencia es ___.|obligatoria|voluntaria|gratuita"
    ],
    tf: [
      "El EMDR en grupo se parece más a un trabajo individual simultáneo que a una terapia de grupo clásica.|V",
      "En el EMDR en grupo, el motor del cambio es la relación que se crea entre los miembros.|F|Eso define a la terapia de grupo clásica. Aquí cada persona trabaja con su propio recuerdo, a la vez que las demás.",
      "Tras una riada, conviene convocar a todo el pueblo a una intervención grupal cuanto antes.|F|La mayoría se recuperará sin intervención. El grupo se reserva para quienes tienen malestar.",
      "Que víctima y agresor puedan coincidir en la sala desaconseja el formato grupal.|V"
    ],
    q: [
      "Un mes después de una riada, un centro con dos psicólogas identifica a 25 vecinos con sueño alterado y sobresaltos. ¿Qué plan encaja mejor con la atención escalonada?|Grupos pequeños, nueva medida y citas para quien siga mal|Una sesión para todos los habitantes en el polideportivo|Un único grupo para los 25 y cierre de la intervención|El grupo es un peldaño: se vuelve a medir y las citas individuales se reservan para quienes no mejoren.",
      "En un centro de acogida se propone un grupo de EMDR y se sabe que una mujer convive allí con quien la agredió. ¿Qué procede?|Buscar otra opción fuera del grupo|Incluir a los dos si no hay relatos|Incluir a los dos con más terapeutas|Si víctima y agresor pueden coincidir, la rapidez que ofrece el grupo no compensa el riesgo.",
      "¿Qué ventaja del formato grupal considera el temario más importante?|Detectar a quien necesita más atención|Reducir el estigma de recibir ayuda|Atender a más gente con el mismo equipo|Las tres son ventajas, pero la detección es la principal, porque conecta el grupo con los demás escalones.",
      "¿Qué distingue al EMDR en grupo de una terapia de grupo clásica?|Que nadie tiene que contar lo ocurrido|Que el cambio depende de la cohesión del grupo|Que los miembros procesan un recuerdo común|Es un trabajo individual realizado a la vez y en la misma sala, sin relatos públicos."
    ],
    inc: [
      "Sobre el sentido del formato grupal|Es la opción indicada ante un riesgo suicida|Facilita la sensación de no ser el único|Se ha adaptado a personas refugiadas y sanitarios|Con riesgo suicida, disociación importante o crisis psicótica sin atender, el grupo no es la opción adecuada."
    ],
    seq: [
      "Atención escalonada tras una catástrofe|Apoyo y medidas básicas para toda la comunidad>Intervención grupal para quienes tienen malestar>Cribado>Tratamiento individual para quien sigue mal"
    ],
    cls: [] },
  { t: "El IGTP y sus versiones",
    tip: "El EMDR-IGTP combina las fases del EMDR con el trabajo en grupo, el dibujo y el abrazo de la mariposa, y no usa cogniciones formales. Las 150 personas que se citan son el máximo descrito, no una recomendación. El IGTP-OTS se diseñó para el estrés que no ha terminado: trabaja con la «película mental» de todo el periodo en sesiones breves y repetidas.",
    v: [
      "EMDR-IGTP=Protocolo grupal integrativo con dibujos, planteado al principio para niños",
      "Jarero, Artigas y Hartung=Autores que describieron en 2006 el protocolo grupal integrativo",
      "Abrazo de la mariposa=Autoestimulación bilateral con los brazos cruzados y ritmo elegido por la persona",
      "IGTP-OTS=Versión para el estrés traumático que continúa o encadena consecuencias",
      "Película mental=Repaso del periodo completo de estrés para localizar lo que más perturba",
      "150 personas=Tamaño máximo descrito para un grupo de IGTP, no una recomendación",
      "Visión de futuro=Cierre del IGTP: cómo se quiere estar más adelante",
      "Korkmazlar et al. (2020)=Protocolo infantil distinto del IGTP, en una sesión de unas tres horas"
    ],
    g: [
      "En el IGTP, cada participante ___ lo que le perturba y valora su malestar.|dibuja|narra|dramatiza",
      "A diferencia del protocolo estándar, el IGTP no trabaja con ___ formales.|cogniciones|valoraciones|estimulaciones",
      "La principal ventaja del abrazo de la mariposa en un grupo es que el control queda en manos del ___.|participante|terapeuta|observador",
      "El IGTP-OTS se dirige a situaciones en las que el suceso ___.|no ha terminado|no se recuerda|no fue grave",
      "Ampliar la unidad de trabajo del suceso al episodio acerca el IGTP-OTS a la lógica del ___.|R-TEP|EMD|protocolo estándar"
    ],
    tf: [
      "El IGTP se planteó al principio para niños y después se extendió a adultos.|V",
      "Los 150 participantes citados para el IGTP son el tamaño aconsejado en catástrofes.|F|Es el máximo descrito. Cuanto mayor es el grupo, más cuesta ver quién se está desbordando.",
      "El abrazo de la mariposa es, por sí mismo, un tratamiento del trauma que puede hacerse a solas.|F|Es una estimulación bilateral autoaplicada dentro de un protocolo, no un tratamiento por sí mismo.",
      "Trabajar con el estrés que continúa no sustituye a cambiar las condiciones que lo causan.|V"
    ],
    q: [
      "El personal de una planta lleva meses atendiendo una epidemia que aún no ha acabado y sigue en activo. ¿Qué versión se diseñó para una situación así?|El IGTP-OTS|El IGTP original|El protocolo estándar|El IGTP-OTS se dirige al estrés que continúa, con sesiones breves y repetidas para personas que siguen en activo.",
      "Tras un grupo de IGTP-OTS, unas enfermeras se sienten algo mejor, pero siguen encadenando turnos sin descanso. ¿Qué lectura es la correcta?|El grupo alivia, pero no arregla la organización|El grupo ha fallado, porque la causa persiste|El grupo basta si se repite con frecuencia|Trabajar con el estrés que continúa no sustituye a cambiar las condiciones que lo causan.",
      "¿Con qué material trabaja el IGTP?|Papel y lápices de colores|Una hoja con cuatro zonas|Un cuestionario de creencias|El material del IGTP es sencillo y se basa en el dibujo. La hoja estructurada es propia del G-TEP.",
      "¿Cuál es la unidad de trabajo del IGTP-OTS?|El periodo completo, hasta hoy|El peor momento del suceso|El primer recuerdo relacionado|En lugar de un recuerdo concreto, se repasa la «película mental» desde el comienzo hasta el momento actual."
    ],
    inc: [
      "Sobre el IGTP|Exige formular una cognición negativa y otra positiva|Alterna dibujo, estimulación y nueva valoración|Se aplica en una o dos sesiones de 90 a 120 minutos|El IGTP prescinde de las cogniciones formales del protocolo estándar."
    ],
    seq: [],
    cls: [] },
  { t: "El G-TEP paso a paso",
    tip: "El G-TEP, de Elan Shapiro, es la versión grupal del R-TEP y se dirige sobre todo a adultos. Usa una hoja estructurada con zonas para pasado, presente, recursos y futuro, que marca el ritmo y mantiene el recuerdo a cierta distancia. Se diferencia del protocolo estándar en dos puntos: omite el examen corporal y sustituye la cognición positiva formal por una frase positiva sencilla.",
    v: [
      "G-TEP=Versión grupal del R-TEP, para grupos de hasta unas 16 personas",
      "Elan Shapiro=Autor del protocolo grupal de episodio traumático",
      "Hoja de trabajo=Papel con zonas para pasado, presente, recursos y futuro que guía la sesión",
      "Frase positiva=Sustituye en el G-TEP a la cognición positiva formal",
      "Examen corporal=Fase del protocolo estándar que el G-TEP no incluye",
      "Episodio=Unidad de trabajo del G-TEP: del suceso reciente hasta hoy",
      "Puntos perturbadores=Se localizan uno a uno dentro del episodio, con tandas autoaplicadas",
      "Dibujo como alternativa=Recurso para participantes que no sabían leer en Yurtsever et al. (2018)"
    ],
    g: [
      "El G-TEP es la versión grupal del ___.|R-TEP|IGTP|EMD",
      "El elemento más reconocible del G-TEP es una ___ estructurada.|hoja|entrevista|narración",
      "El G-TEP se dirige sobre todo a ___.|adultos|bebés|escolares",
      "En el G-TEP, el suceso se señala de forma muy breve, sin ___ al grupo.|narrarlo|dibujarlo|valorarlo",
      "El G-TEP prescinde del examen ___.|corporal|final|verbal"
    ],
    tf: [
      "En el G-TEP, los recursos quedan visibles en la hoja mientras se trabaja lo difícil.|V",
      "El G-TEP conserva el examen corporal y elimina los recursos para ahorrar tiempo.|F|Es al revés: omite el examen corporal, y los recursos ocupan un lugar visible en la hoja.",
      "El G-TEP utiliza una cognición positiva formal, igual que el protocolo estándar.|F|La sustituye por una frase positiva sencilla.",
      "Una hoja pensada para adultos con estudios debe adaptarse a la lengua y la alfabetización de quien la usa.|V"
    ],
    q: [
      "En un G-TEP tras una riada, Aurora señala tres puntos y el que más le perturba es la visita del perito. ¿Qué rasgo del protocolo permite que aparezca?|El trabajo con el episodio completo|El examen corporal del cierre|La narración ante el grupo|El episodio abarca desde el suceso hasta hoy. Un trabajo centrado solo en la riada habría pasado por alto la visita.",
      "Al terminar el G-TEP, el malestar de una participante ha bajado algo, pero sigue alto. ¿Qué es lo más adecuado?|Ofrecerle pronto una cita individual|Pedirle que lo comparta con el grupo|Darle el alta porque ha mejorado|El grupo sirve también para detectar. A quien sigue mal se le ofrece una vía individual.",
      "¿Por qué resulta coherente que el G-TEP omita el examen corporal?|Sería difícil atender a cada uno si surge material|El cuerpo no interviene en los sucesos recientes|Los recursos de la hoja cumplen la misma función|En grupo sería difícil atender a cada persona si apareciera material nuevo.",
      "¿Qué función cumple la hoja de trabajo del G-TEP?|Mantener el recuerdo a cierta distancia|Dejar constancia del relato para el equipo|Medir la gravedad del TEPT al terminar|También guía a todos al mismo ritmo y deja visibles los recursos."
    ],
    inc: [
      "Sobre el G-TEP|Se diseñó sin relación con el R-TEP|Incluye zonas para los recursos y el futuro|Su aplicación requiere formación específica|Es la versión grupal del R-TEP y comparte con él la idea de episodio y el foco en lo reciente."
    ],
    seq: [
      "Recorrido general del G-TEP|Preparación y normas de confidencialidad>Recursos>Futuro deseado>Señalar el episodio>Búsqueda y procesamiento>Cierre con una frase positiva"
    ],
    cls: [
      "Protocolo grupal|IGTP: dibujos; catástrofe o suceso compartido|IGTP-OTS: película mental; estrés que continúa|G-TEP: hoja estructurada; episodio reciente; frase positiva"
    ] },
  { t: "Pruebas, cribado y límites",
    tip: "Los resultados del EMDR grupal son alentadores y sus diseños, débiles: muchos estudios solo miden antes y después, y en varios participan los autores del protocolo. Sin grupo de control no se puede separar el efecto del grupo del descenso natural de los síntomas. Es una opción prometedora y razonable cuando no se puede llegar de otro modo, con cribado, varios profesionales y una vía individual.",
    v: [
      "Estudio pre-post=Mide antes y después sin grupo de control y no permite atribuir la causa",
      "Sanz, Valiente y Espinosa=Revisión narrativa de 15 estudios grupales, sin valorar el sesgo de forma sistemática",
      "Yurtsever et al. (2018)=Ensayo con refugiados sirios: más pérdida del diagnóstico de TEPT con G-TEP",
      "Passoni et al. (2018)=Ensayo del IGTP con cuidadores de personas con demencia y lista de espera",
      "Dozio et al. (2024)=Resultados parecidos entre G-TEP e intervención narrativa, sin aleatorizar",
      "Chauliac et al. (2025)=Gran descenso del TEPT complejo en migrantes forzados, sin grupo de control",
      "Trentini et al. (2018)=Tras un terremoto, mejoría en niños mayores y más ira en los pequeños",
      "Cribado previo=Explora síntomas, riesgo suicida, disociación, consumo y protección"
    ],
    g: [
      "La revisión de Sanz, Valiente y Espinosa (2025) es de tipo ___.|narrativo|metaanalítico|experimental",
      "Tras una catástrofe, el error más común es atribuir al grupo el descenso ___ de los síntomas.|natural|provocado|tardío",
      "En un grupo, la confidencialidad ___ garantizarse del todo.|no puede|suele|debe",
      "En el estudio de Trentini et al. con niños tras un terremoto, el malestar y la ira aumentaron en los más ___.|pequeños|mayores|graves",
      "El EMDR grupal debe presentarse como una opción ___.|prometedora|demostrada|descartada"
    ],
    tf: [
      "En el ensayo de Yurtsever et al., la diferencia a favor del G-TEP fue grande, pero la muestra es muy pequeña.|V",
      "Que G-TEP e intervención narrativa dieran resultados parecidos demuestra que son equivalentes.|F|Un resultado parecido no demuestra equivalencia, y menos con datos retrospectivos y sin aleatorizar.",
      "Los 332 niños del estudio de Trentini et al. compensan la falta de un grupo de control.|F|Una muestra grande no compensa un diseño débil: sin control no se puede atribuir el cambio.",
      "Los dibujos de los menores son material de trabajo, no una prueba de lo ocurrido.|V"
    ],
    q: [
      "Unos migrantes forzados reciben EMDR grupal y el TEPT complejo baja mucho. No había grupo de control. ¿Qué se puede concluir?|No se sabe qué parte se debe al grupo|El grupo ha causado casi toda la mejoría|El grupo no ha tenido ningún efecto real|El tiempo, la acogida o una situación más estable son explicaciones alternativas. Tampoco se puede afirmar que no funcione.",
      "Durante una sesión grupal, un participante se desconecta. ¿Qué condición de seguridad debería estar prevista?|Un espacio aparte y un plan de atención|Una pausa para que lo cuente al grupo|Un cuestionario que rellene al terminar|Se aconseja contar con varios profesionales, un espacio aparte y un plan para quien se desborde o se desconecte.",
      "En el ensayo de Passoni et al. con cuidadores, ¿qué mejora se mantenía a los dos meses de terminar?|La del estrés postraumático|La de todas las medidas|La de la depresión|A los dos meses solo se mantenía la mejora del estrés postraumático.",
      "¿Qué límite señala el temario en la revisión de Sanz et al. (2025)?|No valoró de forma sistemática el sesgo|Solo incluyó ensayos con refugiados|Excluyó los estudios de los autores|Es una revisión narrativa. Además, en varios de los estudios que reúne participan los autores del protocolo."
    ],
    inc: [
      "Sobre las condiciones de seguridad del grupo|Con un solo profesional por grupo es suficiente|Hay que preguntar también por los empeoramientos|Se puede abandonar la sesión en cualquier momento|Se aconsejan varios profesionales: uno conduce y otros observan y atienden."
    ],
    seq: [],
    cls: [
      "Diseño del estudio|Con grupo de control: Yurtsever et al. (2018); Passoni et al. (2018)|Sin grupo de control: Chauliac et al. (2025); Trentini et al. (2018)"
    ] }
] },
{ n: 10, t: "Cuando la pérdida se atasca", cap: 4, pir: "media", mods: [
  { t: "Duelo normal, prolongado y traumático",
    tip: "El duelo no es un trastorno y la mayoría se adapta sin terapia. El duelo prolongado tiene como núcleo la añoranza o la preocupación persistentes, con deterioro y más allá de lo esperable en la cultura. La CIE-11 pide al menos 6 meses, y el DSM-5-TR, 12 en adultos y 6 en menores. «Duelo traumático» no es un diagnóstico oficial, sino una pérdida acompañada de síntomas postraumáticos.",
    v: [
      "Duelo=Reacción a la muerte de alguien importante, que no constituye un trastorno",
      "Duelo prolongado=Añoranza o preocupación persistentes, con deterioro y más allá de lo esperable",
      "Duelo traumático=Término clínico no oficial: pérdida acompañada de síntomas postraumáticos",
      "Modelo de proceso dual=Oscilación sana entre atender a la pérdida y atender a la restauración",
      "Stroebe y Schut (1999)=Autores del modelo que describe la oscilación entre dos tareas del duelo",
      "Restauración=Resolver papeles, asumir funciones nuevas o distraerse tras una muerte",
      "Criterio temporal CIE-11=Al menos 6 meses desde la muerte",
      "Criterio temporal DSM-5-TR=Al menos 12 meses en adultos y 6 en menores"
    ],
    g: [
      "El núcleo del duelo prolongado es la ___ intensa o la preocupación persistente por el fallecido.|añoranza|alarma|irritabilidad",
      "En el proceso dual, la oscilación entre pérdida y restauración se considera ___.|sana|patológica|excepcional",
      "Según el DSM-5-TR, el plazo mínimo del duelo prolongado es ___ en menores que en adultos.|más corto|más largo|más estricto",
      "Tras pérdidas violentas, la frecuencia del duelo prolongado es ___.|mayor|menor|idéntica",
      "En el duelo con síntomas traumáticos, lo que se evita sobre todo es lo que recuerda ___ la persona.|cómo murió|cómo vivía|cómo hablaba"
    ],
    tf: [
      "Un adulto con ocho meses de síntomas intensos puede cumplir el plazo de la CIE-11 y no el del DSM-5-TR.|V",
      "Cumplido el plazo mínimo, seguir llorando la pérdida basta para diagnosticar un duelo prolongado.|F|El tiempo es una condición necesaria, no suficiente: hacen falta añoranza o preocupación persistentes y deterioro.",
      "El duelo sano recorre cinco etapas en un orden fijo.|F|Las cinco etapas no describen un recorrido obligatorio. Los modelos actuales dibujan un proceso más irregular.",
      "El duelo prolongado y los síntomas traumáticos pueden coincidir en una misma persona.|V"
    ],
    q: [
      "Rosa, de 50 años, perdió a su marido hace ocho meses. La añoranza es intensa, la incapacita y supera lo esperable en su cultura. ¿Qué plazo cumple?|El de la CIE-11, pero no el del DSM-5-TR|El del DSM-5-TR, pero no el de la CIE-11|El de los dos manuales diagnósticos|La CIE-11 pide al menos 6 meses. El DSM-5-TR exige al menos 12 en adultos.",
      "Tras la muerte de su hijo en un accidente, un padre revive con horror la escena y evita la carretera. ¿Qué habría que valorar además del duelo?|Un posible TEPT|Un duelo normal|Un trastorno de la personalidad|Miedo, imágenes intrusivas y evitación de lo que recuerda cómo murió orientan a síntomas traumáticos.",
      "Una paciente dice que quiere «reunirse» con su madre fallecida. ¿Qué debe hacerse?|Preguntar de forma directa por el riesgo suicida|Entenderlo como añoranza y no indagar más|Esperar a otra sesión para no incomodarla|Puede ser añoranza o una señal de peligro, y hay que preguntarlo de forma directa.",
      "¿Qué resulta preocupante según el modelo de proceso dual?|Quedarse atrapado en uno de los lados|Alternar el llanto con los asuntos prácticos|Distraerse a ratos durante el duelo|La oscilación entre pérdida y restauración es sana. Lo preocupante es quedarse en un solo lado."
    ],
    inc: [
      "Sobre el duelo|La mayoría necesita terapia para adaptarse a la pérdida|El duelo traumático no figura como diagnóstico oficial|El duelo prolongado está recogido en la CIE-11 y el DSM-5-TR|La mayoría se adapta con el tiempo y el apoyo de los suyos, sin terapia."
    ],
    seq: [],
    cls: [
      "Cuadro que domina|Duelo normal: tristeza que va y viene; apoyo e información|Duelo prolongado: añoranza persistente; evitar aceptar que la pérdida es definitiva|Duelo con síntomas traumáticos: miedo u horror; imágenes intrusivas de la muerte"
    ] },
  { t: "Qué se procesa en un duelo",
    tip: "El EMDR no procesa el amor ni la tristeza, sino los recuerdos bloqueados que hacen que, al pensar en el fallecido, solo aparezca su muerte. La propuesta más conocida es la de Solomon y Rando, que ordena el trabajo pero no demuestra eficacia. El resultado esperable es volver a recordar a la persona viva, no solo que baje el SUD. Acelerar un duelo normal es un error.",
    v: [
      "Recuerdo bloqueado=Escena tan perturbadora que tapa los demás recuerdos del fallecido",
      "Solomon y Rando=Unieron el protocolo estándar con las tareas del duelo",
      "Procesos «R»=Tareas descritas por Rando, desde reconocer la pérdida hasta reinvertir en la vida",
      "Imagen imaginada=Escena no presenciada que perturba y puede ser diana aunque no sea exacta",
      "Culpa=Tema transversal en el que se escucha si hay algo real que reconocer",
      "Pérdidas previas=Tema transversal que la muerte actual puede reactivar",
      "Spicer (2024)=Revisión del uso del EMDR basado en los procesos «R»",
      "Resultado esperable=Poder recordar a la persona viva y llorar sin que su muerte lo ocupe todo"
    ],
    g: [
      "La propuesta de Solomon y Rando es una propuesta de ___.|expertos|consenso oficial|ensayo clínico",
      "Una imagen de la muerte que solo se ha imaginado ___ ser diana del EMDR.|puede|no debe|no suele",
      "La lista de momentos que pueden dejar un recuerdo perturbador sirve para ___.|explorar|diagnosticar|puntuar",
      "Usar el EMDR para ___ un duelo normal es un error.|acelerar|evaluar|describir",
      "En las primeras semanas tras la muerte, la prioridad es el ___.|apoyo|procesamiento|diagnóstico"
    ],
    tf: [
      "La pena de no tener al hermano en los cumpleaños es duelo: se acompaña, pero no es una diana.|V",
      "Una escena de la muerte solo puede ser diana si la persona la presenció.|F|Las imágenes imaginadas también perturban y pueden ser diana aunque no reproduzcan lo que pasó.",
      "Si el SUD de la imagen baja, el tratamiento del duelo ha funcionado.|F|No basta: el resultado esperable es poder recordar a la persona viva. Si la añoranza incapacita, se revisa la hipótesis.",
      "Una discusión sin resolver antes de la muerte puede ser un recuerdo candidato a diana.|V"
    ],
    q: [
      "Amalia no vio el accidente de su hermano, pero cada noche imagina la caída y no puede mirar fotos de él. ¿Qué es candidato a diana?|La imagen imaginada de la caída|La tristeza por su ausencia|El cariño que siente por él|La imagen bloquea el acceso a los demás recuerdos. El amor y la tristeza no se procesan.",
      "Tras el EMDR, el SUD de la imagen de la muerte es bajo, pero la añoranza sigue siendo intensa e incapacitante. ¿Qué hipótesis cobra fuerza?|Un duelo prolongado que pide otro tratamiento|Un duelo normal que se resolverá sin ayuda|Un TEPT que exige más sesiones sobre la imagen|Quizá el problema principal no era el recuerdo traumático. La hipótesis se revisa.",
      "Un paciente se repite «tenía que haber llamado». ¿Qué pide la culpa antes de procesarla?|Escuchar si contiene algo real|Sustituirla por una frase positiva|Explicarle que no tiene sentido|Puede haber algo real que la persona necesite reconocer.",
      "¿Qué estatus tiene la integración del EMDR con los procesos «R»?|Ordena el trabajo, sin demostrar eficacia|Está validada en varios ensayos clínicos|Es el tratamiento de elección del duelo|Las propuestas de expertos ordenan el trabajo, pero no demuestran por sí mismas su eficacia."
    ],
    inc: [
      "Sobre el EMDR en el duelo|Busca que la persona deje de echar de menos|Puede trabajar el recuerdo de cómo se recibió la noticia|Puede trabajar una despedida que no se pudo hacer|El EMDR no procesa el amor ni la tristeza ni pretende que se deje de echar de menos."
    ],
    seq: [],
    cls: [
      "En el duelo|Candidato a diana: imagen intrusiva de la muerte; discusión sin resolver; la llamada con la noticia|Duelo que se acompaña: tristeza por la ausencia; cariño por el fallecido; pena en los cumpleaños"
    ] },
  { t: "El EMDR frente a otras terapias",
    tip: "El EMDR para el duelo está en el tercer peldaño de la evidencia: ensayos pequeños o que lo combinan con otra terapia. El tratamiento con más respaldo del duelo prolongado es la TCC centrada en el duelo con exposición. Una regla razonable es empezar por ella y considerar el EMDR si predominan las imágenes traumáticas o hay un TEPT.",
    v: [
      "TCC centrada en el duelo=Tratamiento con mejor base para el duelo prolongado, sobre todo con exposición",
      "Bryant et al. (2014)=Compararon la TCC del duelo con y sin exposición al recuerdo de la muerte",
      "Meysner et al. (2016)=Ensayo muy pequeño con resultados similares de EMDR y TCC",
      "van Denderen et al. (2018)=TCC más EMDR frente a la espera en familiares de víctimas de homicidio",
      "Lenferink et al. (2020)=Terapia cognitiva más EMDR en familiares de víctimas del vuelo MH17",
      "Sprang (2001)=Menos sesiones con EMDR que con duelo guiado, en grupos sin aleatorizar",
      "Cotter et al. (2017)=Entrevistas del ensayo de Meysner: recuerdos lejanos o herramientas",
      "Terapia de Shear=Referencia del duelo prolongado que no se ha comparado con el EMDR en ensayos"
    ],
    g: [
      "En el ensayo de Bryant et al. (2014), añadir ___ a la TCC redujo los casos de duelo prolongado.|exposición|relajación|medicación",
      "La OMS (2013) ___ el EMDR para el duelo.|no recomienda|recomienda|exige",
      "Comparar con una lista de espera indica que tratar es mejor que ___.|esperar|otra terapia|un placebo",
      "En el ensayo de Lenferink et al. con familiares del vuelo MH17 mejoró la ___.|depresión|añoranza|evitación",
      "Si hay un TEPT tras la pérdida, el EMDR se apoya en su eficacia para el ___.|TEPT|duelo|insomnio"
    ],
    tf: [
      "Cuando un ensayo combina TCC y EMDR, no se puede saber qué aporta cada uno.|V",
      "El ensayo de Meysner et al. demostró que EMDR y TCC son equivalentes en el duelo.|F|No hallar diferencias con una muestra tan pequeña no demuestra equivalencia.",
      "En el estudio de Sprang, los participantes se asignaron al azar a EMDR o a duelo guiado.|F|Los grupos se formaron por elección, sin aleatorizar, lo que limita la comparación.",
      "La ventaja de la exposición en Bryant et al. (2014) se refiere a quienes completaron el tratamiento.|V"
    ],
    q: [
      "Un viudo presenta un duelo prolongado dominado por la añoranza, sin imágenes intrusivas ni TEPT. ¿Por dónde es razonable empezar?|Por la TCC centrada en el duelo|Por el EMDR sobre la muerte|Por una terapia de mindfulness|Es el tratamiento con más respaldo. El EMDR se considera si predominan las imágenes traumáticas o hay un TEPT.",
      "Una mujer halló muerto a su padre y cumple criterios de TEPT. ¿Qué justifica considerar el EMDR?|Su eficacia para el TEPT|Su eficacia para el duelo|Su aval de la OMS en el duelo|En ese caso el EMDR se apoya en su respaldo para el TEPT, no en su eficacia para el duelo.",
      "En las entrevistas de Cotter et al. (2017), ¿qué contaban quienes recibieron EMDR?|Que los recuerdos quedaban más lejanos|Que habían aprendido herramientas|Que habían olvidado la muerte|Quienes recibieron TCC hablaban de herramientas. Es un dato cualitativo: genera hipótesis, no decide cuál es mejor.",
      "¿Qué mostró el ensayo de van Denderen et al. (2018)?|TCC más EMDR supera a la espera|TCC más EMDR supera a la TCC sola|EMDR solo supera a la espera|Se combinaron dos terapias y se compararon con esperar, así que no se sabe qué aporta el EMDR."
    ],
    inc: [
      "Sobre las pruebas en el duelo|Un metaanálisis en red sitúa el EMDR en cabeza|La TCC del duelo superó al mindfulness a los 6 meses|Los ensayos de EMDR son pequeños o lo combinan|En el metaanálisis en red de Hao et al. (2024), el EMDR no destaca."
    ],
    seq: [],
    cls: [
      "Tratamiento estudiado en el duelo|EMDR como terapia separada: Sprang (2001); Meysner et al. (2016)|EMDR combinado con otra terapia: van Denderen et al. (2018); Lenferink et al. (2020)|TCC centrada en el duelo sin EMDR: Bryant et al. (2014); Bryant et al. (2024)"
    ] },
  { t: "Vínculo, ritos y cultura",
    tip: "La meta del duelo es integrar la pérdida, no borrar el vínculo: los vínculos continuados pueden formar parte de una buena adaptación. El miedo a olvidar merece explorarse antes de procesar, porque puede actuar como freno. Los criterios diagnósticos exigen tener en cuenta la cultura y la religión, y notar la presencia del fallecido no se patologiza por sistema.",
    v: [
      "Vínculos continuados=Relación interna con el fallecido compatible con una buena adaptación",
      "Klass, Silverman y Nickman=Autores que en 1996 cambiaron la idea de desprenderse del fallecido",
      "Integrar la pérdida=Meta del duelo, frente a la idea de borrar la relación con quien murió",
      "Miedo a olvidar=Creer que dejar de sufrir es perder al fallecido, un posible freno al procesar",
      "Notar la presencia=Sentir cerca al fallecido o creer oír su voz, algo que no se patologiza por sistema",
      "Rito que faltó=Despedida no celebrada que puede formar parte del atasco",
      "Induced After-Death Communication=Técnica derivada del EMDR que busca provocar vivencias de contacto",
      "Nehmy et al. (2026)=Estudio de un solo grupo, débil para atribuir el cambio a la técnica"
    ],
    g: [
      "Cocinar la receta de la madre fallecida ___ un síntoma.|no es|suele ser|siempre es",
      "El miedo a olvidar al fallecido conviene explorarlo ___ de procesar.|antes|después|en lugar",
      "Para diagnosticar un duelo prolongado, la reacción debe superar lo esperable en la ___ de la persona.|cultura|edad|profesión",
      "Lo que se vive en la Induced After-Death Communication es una experiencia ___.|subjetiva|verificada|alucinatoria",
      "Ante quien nota la presencia del fallecido, el terapeuta no tiene que confirmar ni ___ su origen.|desmentir|preguntar|escuchar"
    ],
    tf: [
      "Mantener una relación interna con quien murió puede formar parte de una buena adaptación.|V",
      "Superar un duelo consiste en cortar el vínculo con la persona fallecida.|F|La meta es integrar la pérdida. El vínculo puede continuar de otra forma.",
      "Creer oír la voz del fallecido indica por sí solo un trastorno.|F|No conviene patologizarlo por sistema: se explora si consuela, si encaja en sus creencias y si hay otros signos.",
      "Quien no pudo asistir al entierro quizá necesite una ceremonia aplazada tanto como una terapia.|V"
    ],
    q: [
      "Una viuda teme que, si deja de sufrir, olvidará a su marido. ¿Qué cognición positiva encaja mejor?|«Puedo llevarlo conmigo sin que duela así»|«Ya he superado su muerte del todo»|«Tengo que despedirme de él para siempre»|No debería sonar a despedida impuesta, y tiene que nacer de la propia persona.",
      "Un hombre nota a veces a su madre fallecida cerca y eso lo consuela. No hay otros signos de trastorno. ¿Qué conviene?|Explorar qué significa para él|Procesarlo con EMDR cuanto antes|Confirmarle que es un contacto real|No se patologiza por sistema, y el terapeuta no tiene que confirmar ni desmentir su origen.",
      "¿Por qué no se recomienda la Induced After-Death Communication?|Porque su apoyo es débil y puede engañar|Porque rompe el vínculo con el fallecido|Porque agrava el TEPT en los ensayos|El estudio disponible tiene un solo grupo, y presentar la vivencia como contacto real sería engañoso.",
      "Tras un homicidio, la hermana de la víctima va a declarar en el juicio. ¿Qué se añade al trabajo con imágenes?|Coordinarse antes con el ámbito judicial|Aplazar toda ayuda hasta la sentencia|Evitar el contacto con otros familiares|En duelos con más carga social importan también la información clara, el apoyo de iguales y esa coordinación previa."
    ],
    inc: [
      "Sobre el vínculo y la cultura|Dejar de sufrir implica olvidar a quien murió|Cada comunidad regula cómo se llora y con quién|Hablar con una foto del fallecido puede consolar|Es un miedo frecuente que conviene explorar. El dolor puede ceder y el vínculo continuar."
    ],
    seq: [],
    cls: [] }
] },
{ n: 11, t: "Trauma entre generaciones", cap: 4, pir: "baja", mods: [
  { t: "Qué se transmite y cuánto",
    tip: "Intergeneracional es el paso de padres a hijos, que han podido estar expuestos. Transgeneracional, en sentido estricto, se reserva para generaciones no expuestas. Los estudios muestran asociaciones de grupo, que no permiten adivinar la historia de una familia. Haber sufrido maltrato es un factor de riesgo, no un destino: romper el ciclo es más frecuente que mantenerlo.",
    v: [
      "Transmisión intergeneracional=Paso de efectos de padres a hijos, con posible exposición directa de estos",
      "Transmisión transgeneracional=En sentido estricto, efectos en generaciones que no estuvieron expuestas",
      "Ciclo del maltrato=Repetición en la generación siguiente, que es un riesgo y no un destino",
      "Asociación de grupo=Relación estadística que no permite adivinar la historia de una familia",
      "Lambert et al. (2014)=Metaanálisis sobre el TEPT de los padres y el malestar de los hijos",
      "Fridman et al. (2011)=Supervivientes con síntomas décadas después, sin transmisión a sus hijos",
      "Sagi-Schwartz et al. (2008)=Sin evidencia de traumatización en nietos no clínicos de supervivientes",
      "Contexto compartido=Pobreza, discriminación o violencia que afectan a las dos generaciones"
    ],
    g: [
      "La relación entre el TEPT de los padres y el malestar de los hijos es mayor en el trauma ___.|interpersonal|militar|accidental",
      "En hijos de supervivientes del Holocausto, la traumatización secundaria aparece en muestras ___.|clínicas|comunitarias|aleatorias",
      "En el maltrato físico, el efecto entre generaciones ___ cuando sube la calidad del estudio.|baja|sube|se mantiene",
      "Haber sufrido maltrato en la infancia es un factor de ___ para maltratar.|riesgo|protección|certeza",
      "El silencio familiar que todos notan ilustra la vía de la ___.|comunicación|genética|epigenética"
    ],
    tf: [
      "Hay padres que maltratan sin haber sufrido maltrato en su infancia.|V",
      "La mayoría de quienes sufrieron maltrato de niños maltratan después a sus hijos.|F|Romper el ciclo (23,6 %) es más frecuente que mantenerlo (17,1 %), según Madigan et al. (2025).",
      "La mayoría de los estudios no puede separar las distintas vías de transmisión.|V",
      "La asociación entre generaciones y el EMDR «transgeneracional» tienen un respaldo parecido.|F|La asociación se apoya en metaanálisis. El tratamiento se queda en el quinto peldaño, la descripción clínica."
    ],
    q: [
      "Un padre que sufrió malos tratos de niño teme que acabará pegando a su hija. ¿Qué respuesta se ajusta a los datos?|Tiene más riesgo, pero lo frecuente es romper el ciclo|Es probable que lo repita si no recibe tratamiento|No tiene más riesgo que quien nunca fue maltratado|Haber sido víctima es un factor de riesgo, no un destino.",
      "Una niña vive con el estallido de ira y el embotamiento de su padre, que tiene TEPT, y desarrolla ansiedad. ¿Cómo se nombra este paso?|Intergeneracional|Transgeneracional|Transcultural|La hija ha estado expuesta de forma directa a los síntomas del padre. Lo transgeneracional exige que no haya exposición.",
      "Una correlación de 0,35 entre el TEPT parental y el malestar de los hijos significa que…|la mayor parte de las diferencias queda sin explicar|el 35 % de los hijos desarrollará también un TEPT|el TEPT de los padres causa el malestar de los hijos|Es una asociación relevante, pero de grupo. No equivale a un porcentaje de afectados ni prueba causalidad.",
      "¿Por qué resulta instructivo el caso del Holocausto?|Un trauma extremo no se transmitió sin remedio|Los supervivientes no conservaban síntomas|Los nietos mostraron más síntomas que los hijos|El efecto aparece en muestras clínicas, no en la población general, aunque los supervivientes sí conservaban síntomas."
    ],
    inc: [
      "Sobre la transmisión del trauma|Un metaanálisis permite predecir el caso de cada familia|El embarazo es una de las posibles vías de transmisión|Los hijos pueden no enfermar aunque los padres sufran mucho|Los metaanálisis encuentran asociaciones de grupo, que no permiten adivinar la historia de una familia concreta."
    ],
    seq: [],
    cls: [
      "Vía de transmisión|Crianza: irritabilidad del cuidador; sobreprotección; embotamiento|Comunicación: silencio que todos notan; relato que desborda al niño|Contexto compartido: pobreza; discriminación"
    ] },
  { t: "Epigenética sin exageraciones",
    tip: "La epigenética regula la actividad de los genes sin modificar la secuencia del ADN. El estudio de Yehuda et al. (2016) sobre FKBP5 halló una asociación, medida en sangre y en una muestra mínima, que no prueba transmisión ni causalidad. Si una embarazada sufre una hambruna, quedan expuestas tres generaciones a la vez, y la primera no expuesta es la bisnieta.",
    v: [
      "Epigenética=Regulación de la actividad de los genes sin cambios en la secuencia del ADN",
      "Metilación=Unión de marcas químicas que facilita o dificulta que un gen se exprese",
      "FKBP5=Gen ligado a la respuesta de estrés, estudiado en supervivientes y sus hijos",
      "Yehuda et al. (2016)=Muestra mínima con diferencias de metilación medidas en sangre",
      "Bierer et al. (2020)=Réplica parcial con una muestra mayor de hijos de supervivientes",
      "Yehuda y Lehrner (2018)=Advierten de que la transmisión no se debe atribuir a un único mecanismo",
      "Células germinales del feto=Generación F2, expuesta también durante el embarazo de la abuela",
      "Bisnieta=Primera generación no expuesta cuando el suceso ocurre en un embarazo (F3)"
    ],
    g: [
      "La epigenética estudia cambios que regulan los genes sin modificar la ___ del ADN.|secuencia|actividad|expresión",
      "En el estudio de Yehuda et al. (2016), la metilación se midió en ___.|sangre|cerebro|saliva",
      "Cuando una embarazada sufre una guerra, el feto es la generación ___.|F1|F0|F2",
      "Las marcas epigenéticas son en parte ___, lo contrario de un destino.|modificables|permanentes|hereditarias",
      "El estudio de Bierer et al. (2020) supuso una réplica ___ de los hallazgos sobre FKBP5.|parcial|completa|fallida"
    ],
    tf: [
      "Un efecto observado en la nieta de una mujer expuesta durante el embarazo puede deberse a exposición directa.|V",
      "Está demostrado en humanos que el trauma se hereda a través del ADN.|F|La epigenética no cambia la secuencia, y en humanos solo hay asociaciones pequeñas con explicaciones alternativas.",
      "Hay base para afirmar que una terapia «limpia» la epigenética familiar.|F|Las marcas son en parte modificables, pero ese mensaje no tiene base.",
      "En los hijos de supervivientes estudiados, la crianza y el contexto son explicaciones alternativas.|V"
    ],
    q: [
      "Un paciente afirma que lleva «el trauma de la abuela en el ADN». ¿Qué respuesta es más honesta?|Se investiga, pero todavía no se sabe|Está probado y explica sus síntomas|Es falso que el estrés deje marcas|Hay indicios de marcas biológicas por estrés y se investiga si llegan a los hijos. Sí se sabe que influyen crianza y contexto.",
      "Una mujer pasó una hambruna embarazada. Un equipo halla un efecto en su nieto y habla de herencia transgeneracional. ¿Qué objeción es la principal?|El nieto pudo estar expuesto como célula germinal|El nieto no comparte genes con su abuela|El efecto debería haberse buscado en la abuela|Las células germinales del feto ya estaban expuestas. En sentido estricto habría que llegar a la bisnieta.",
      "¿Qué permite afirmar el estudio de Yehuda et al. (2016)?|Que existe una asociación|Que hay una herencia probada|Que la marca causa síntomas|Es una asociación en una muestra mínima. No prueba que la marca pasara de padres a hijos ni que cause síntomas.",
      "¿Qué riesgo tiene la versión popular de la epigenética?|Que se vuelva determinista|Que aumente la culpa del paciente|Que reste valor a la genética|Puede convertir «estoy roto por lo que viví» en «estoy roto desde antes de nacer»."
    ],
    inc: [
      "Sobre los estudios de epigenética en humanos|Lo hallado en sangre equivale a lo que ocurre en el cerebro|Se discute todavía si la epigenética interviene en la transmisión|Es muy difícil descartar la crianza, la cultura y la genética|No se puede suponer que en el cerebro ocurra lo mismo que en la sangre."
    ],
    seq: [
      "Generaciones desde un embarazo expuesto (F0 a F3)|Madre embarazada>Feto>Nieta, nacida de las células germinales del feto>Bisnieta, primera no expuesta"
    ],
    cls: [] },
  { t: "Apego adulto y crianza",
    tip: "En el adulto no se evalúa cómo fue su infancia, sino cómo habla de ella. La transmisión del apego es real, pero menor que en los estudios antiguos, y queda una brecha que la sensibilidad del cuidador no explica del todo. Tratar al adulto puede ayudar al hijo, aunque los datos son preliminares. Conviene hablar de cuidadores y de contexto, sin culpar a la madre.",
    v: [
      "Estado mental no resuelto=Discurso adulto que se desorganiza al hablar de una pérdida o de un trauma",
      "Brecha de transmisión=Parte de la relación entre el apego de padres e hijos aún sin explicar",
      "Verhage et al. (2016)=Síntesis con efectos de transmisión del apego menores que los antiguos",
      "Stekkinger-de Vries et al. (2025)=Siete padres tratados de TEPT, con mejoría preliminar en sus hijos",
      "Línea base múltiple=Diseño de caso único en que cada persona se compara consigo misma",
      "NIKA=Intervención breve sobre la relación entre el cuidador y su hijo",
      "Van der Asdonk (2022)=Protocolo publicado de un ensayo con EMDR del cuidador, sin resultados",
      "Sensibilidad del cuidador=Explica solo una parte de la transmisión del apego"
    ],
    g: [
      "Al evaluar el apego adulto interesa sobre todo ___ habla la persona de su infancia.|cómo|cuánto|cuándo",
      "La sensibilidad del cuidador explica ___ la transmisión del apego.|en parte|por completo|por azar",
      "Un apego no resuelto en la madre no permite ___ el apego de su bebé.|predecir|explorar|favorecer",
      "En Stekkinger-de Vries et al., el cambio en los hijos lo valoraron los propios ___.|padres|hijos|profesores",
      "El tratamiento del adulto debe presentarse como un ___ para él.|cuidado|castigo|requisito"
    ],
    tf: [
      "El apego no resuelto se aprecia cuando el discurso se desorganiza al hablar de una pérdida o un trauma.|V",
      "Verhage et al. (2016) hallaron efectos de transmisión mayores que los de los estudios antiguos.|F|Los efectos son reales, pero menores que los de los estudios antiguos.",
      "Que un cuidador con TEPT se quede ausente ante su hijo indica falta de cariño.|F|Es un síntoma que se cruza en la relación, no una falta de cariño.",
      "El EMDR del cuidador puede acompañar a las intervenciones sobre la sensibilidad, pero no las sustituye.|V"
    ],
    q: [
      "Un padre agredido a los nueve años empieza a tener pesadillas cuando su hijo cumple esa edad. ¿Qué papel tiene el niño?|El de disparador|El de causa del trauma|El de víctima secundaria|A veces el propio niño dispara los síntomas, por ejemplo al cumplir la edad que tenía el padre cuando fue agredido.",
      "Tras tratar el TEPT de siete padres, cinco describieron menos desregulación en sus hijos. ¿Qué cautela es la más pertinente?|Los padres, al mejorar, pueden ver mejor a sus hijos|Los padres seguían cumpliendo criterios de TEPT|Los hijos recibieron el mismo tratamiento que ellos|El cambio lo contaron los propios padres, eran solo siete y en el seguimiento la mejoría se mantenía en tres casos.",
      "¿Qué se ha publicado del ensayo de van der Asdonk et al. (2022)?|El protocolo del estudio|Los resultados a corto plazo|Un metaanálisis de parejas|Está diseñado para 150 parejas de cuidador e hijo tras violencia de pareja, pero no hay resultados publicados.",
      "¿Qué hábito ayuda a no culpar a la madre?|Preguntar por todos los cuidadores|Evitar hablar de la relación con el hijo|Centrar la entrevista en su infancia|También conviene preguntar por el contexto: apoyos, dinero, vivienda o violencia de pareja."
    ],
    inc: [
      "Sobre el apego adulto y la crianza|La evaluación comprueba si la infancia fue feliz|La historia del cuidador influye en el vínculo con su hijo|La investigación se ha centrado más en las madres|Se evalúa cómo habla el adulto de su infancia: si el relato es coherente, minimiza o se enreda."
    ],
    seq: [],
    cls: [
      "Estudio sobre el tratamiento del cuidador|Stekkinger-de Vries et al. (2025): línea base múltiple; siete padres; señal preliminar|van der Asdonk et al. (2022): EMDR y NIKA; violencia de pareja; solo protocolo publicado"
    ] },
  { t: "La historia familiar en la sesión",
    tip: "La regla central es que el recuerdo diana es siempre una experiencia propia: escenas oídas, imágenes imaginadas, momentos con los padres o mensajes recibidos. Lo que vivieron los antepasados es contexto. El genograma ayuda a conceptualizar, pero no prueba causas. No se han localizado ensayos controlados del EMDR «transgeneracional», y hay que vigilar la sugestión.",
    v: [
      "Recuerdo diana=Siempre una experiencia propia, nunca lo que vivió un antepasado",
      "Escena oída=Vivencia propia de escuchar el relato familiar, por ejemplo detrás de una puerta",
      "Mensaje recibido=Frase familiar interiorizada, como «aquí no se confía en nadie»",
      "Genograma=Esquema de la familia en varias generaciones que ayuda a conceptualizar",
      "Línea del tiempo familiar=Sitúa en orden pérdidas, migraciones, secretos y apoyos",
      "Sugestión=Riesgo de preguntar dando por supuesto que hay un trauma familiar",
      "Desplazar el foco=Explorar generaciones pasadas y no hablar de la violencia actual",
      "Quinto peldaño=Nivel de la descripción clínica, donde está el EMDR «transgeneracional»"
    ],
    g: [
      "Lo que vivió el abuelo de un paciente es ___, no recuerdo diana.|contexto|recurso|síntoma",
      "El genograma es una ayuda para ___.|conceptualizar|diagnosticar|procesar",
      "Si durante una tanda aparece la imagen de un antepasado, se trata como una imagen ___.|mental|histórica|heredada",
      "El EMDR no sirve para ___ recuerdos, y mucho menos ajenos.|recuperar|procesar|desensibilizar",
      "Si se procesa la escena y el miedo sigue igual, hay que revisar la ___.|hipótesis|técnica|alianza"
    ],
    tf: [
      "La forma en que un niño se imaginó lo que le contaban a medias puede ser diana.|V",
      "Una paciente puede procesar el bombardeo que vivió su abuela si lo imagina con detalle.|F|No tiene ese recuerdo. Sí puede trabajarse una vivencia propia, como oír el relato.",
      "Que dos fechas coincidan en el genograma demuestra que un hecho explica el otro.|F|El genograma ayuda a conceptualizar, pero no prueba causalidad.",
      "Al ordenar la historia familiar conviene anotar también los recursos y lo bueno que se transmitió.|V"
    ],
    q: [
      "Andrés se angustia cuando llaman al timbre. Su abuelo estuvo preso y, a los siete años, su padre, pálido, le ordenó esconderse al oír la puerta. ¿Qué puede ser diana?|La noche en que su padre lo mandó esconderse|El encarcelamiento que sufrió su abuelo|El miedo que sintió su padre al abrir|La diana es su propia experiencia. El encarcelamiento del abuelo es contexto que da sentido a la reacción del padre.",
      "Una paciente quiere explorar tres generaciones, pero evita hablar de la violencia que sufre hoy. ¿Qué riesgo aparece?|Desplazar el foco|Cerrar la explicación|Crear un falso recuerdo|Explorar la historia familiar puede resultar más cómodo que hablar de lo que ocurre ahora.",
      "¿Por qué es problemática la pregunta «¿qué trauma familiar crees que explica esto?»?|Porque da por supuesto que lo hay|Porque culpa a la madre del paciente|Porque obliga a hacer un genograma|Es una pregunta sugestiva: presupone la existencia de un trauma familiar.",
      "Si se usan propuestas clínicas de EMDR intergeneracional, ¿qué debe quedar claro en el consentimiento?|Que faltan ensayos controlados|Que superan al protocolo habitual|Que sirven para recuperar recuerdos|El apoyo empírico corresponde al EMDR para los síntomas de TEPT de la propia persona."
    ],
    inc: [
      "Sobre la historia familiar en EMDR|La imagen de un antepasado informa sobre el pasado|La cara de la madre al sonar una sirena puede ser diana|La línea del tiempo ayuda a situar migraciones y apoyos|Es una imagen mental con significado para la persona, no información sobre lo que ocurrió."
    ],
    seq: [],
    cls: [
      "En la historia familiar|Posible diana: oír el relato tras una puerta; imagen que se formó de niño; la cara de la madre al sonar la sirena|Contexto: bombardeo que vivió la abuela; prisión del abuelo"
    ] }
] },
{ n: 12, t: "¿Se crece después del trauma?", cap: 4, pir: "baja", mods: [
  { t: "Qué se llama crecimiento",
    tip: "El crecimiento postraumático (Tedeschi y Calhoun, 1996) es un cambio positivo que la persona percibe tras luchar con la adversidad: no viene del trauma, sino del esfuerzo por afrontarlo. El PTGI lo mide en cinco dominios. No es lo mismo que resiliencia, mantenerse relativamente bien, ni que recuperación, volver al funcionamiento anterior. Ningún desenlace es superior a otro.",
    v: [
      "Crecimiento postraumático=Cambio positivo percibido tras luchar con una adversidad",
      "Tedeschi y Calhoun (1996)=Dieron nombre al cambio positivo percibido tras la adversidad",
      "PTGI=Inventario que mide el crecimiento percibido en cinco dominios",
      "Resiliencia=Mantenerse relativamente bien pese a la adversidad",
      "Recuperación=Volver al funcionamiento anterior después de haber estado mal",
      "Aprecio por la vida=Dominio del PTGI que ilustra «disfruto de un café al sol»",
      "Nuevas posibilidades=Dominio del PTGI que ilustra «me he atrevido a cambiar de trabajo»",
      "Wu et al. (2019)=Mostraron que la proporción con crecimiento varía mucho entre estudios"
    ],
    g: [
      "El crecimiento postraumático surge del esfuerzo por ___ la adversidad.|afrontar|olvidar|evitar",
      "El PTGI recoge ___ dominios de cambio.|cinco|tres|ocho",
      "«Sé que puedo con más de lo que creía» corresponde al dominio de ___.|fortaleza personal|aprecio por la vida|nuevas posibilidades",
      "En los datos de Wu et al. (2019), lo más informativo es ___ de las proporciones.|el rango|la media|la suma",
      "Como objetivo del EMDR, el crecimiento se sitúa en el ___ peldaño de la evidencia.|quinto|primer|tercer"
    ],
    tf: [
      "Una persona resiliente puede no describir crecimiento, y eso no es un fracaso.|V",
      "Del trauma siempre se sale más fuerte.|F|La proporción que describe crecimiento varía mucho según el estudio, y percibirlo no garantiza menos malestar.",
      "Existe un protocolo de EMDR para el crecimiento validado con ensayos.|F|Hay estudios que miden el crecimiento tras una terapia, pero no un protocolo específico contrastado.",
      "Alguien puede describir crecimiento en una parte de su vida y seguir con pesadillas.|V"
    ],
    q: [
      "Tras un atraco, Omar durmió mal unos días y siguió con su vida como antes. ¿Qué describe mejor su evolución?|Resiliencia|Recuperación|Crecimiento|Se mantuvo relativamente bien pese al suceso. La recuperación supone haber estado mal y volver al nivel anterior.",
      "Pilar tuvo síntomas durante meses, hizo terapia y volvió a trabajar como antes, sin notar otros cambios. ¿Qué valoración es correcta?|Se ha recuperado, y es un buen desenlace|Ha sido resiliente, el desenlace más deseable|Le falta crecer para completar la terapia|Volver al funcionamiento previo es recuperación. Ninguno de los tres desenlaces es superior a otro.",
      "«Ahora llamo a mi hermana todas las semanas». ¿A qué dominio del PTGI corresponde?|Relaciones con los demás|Cambio espiritual o existencial|Fortaleza personal|El ejemplo habla de sentirse más cerca de los suyos.",
      "¿Qué indica una horquilla tan amplia como la de Wu et al. (2019)?|Que la cifra depende mucho del estudio|Que la mayoría de las personas crece|Que casi nadie crece tras un trauma|Influyen la población, el suceso, el momento y la forma de medir. Afirmar lo demás va más allá de los datos."
    ],
    inc: [
      "Sobre el crecimiento postraumático|Lo produce el trauma por sí mismo|Es un cambio que la persona percibe|Supone cambiar respecto a como se era|Procede del esfuerzo por afrontar la adversidad, no del trauma."
    ],
    seq: [],
    cls: [
      "Desenlace tras un atraco|Resiliencia: dormir mal unos días y seguir igual; mantenerse relativamente bien|Recuperación: volver a trabajar como antes tras meses de síntomas; regresar al funcionamiento previo|Crecimiento percibido: retomar el coro; distinguir mejor lo que importa"
    ] },
  { t: "Crecer o creer que se ha crecido",
    tip: "El PTGI es una medida retrospectiva: la persona estima cuánto ha cambiado. Frazier et al. (2009), que evaluaron antes y después del suceso, vieron que no reflejaba el cambio medido y que lo percibido se asociaba a más malestar. En Nijdam et al. (2018) el crecimiento aumentó al bajar los síntomas, pero sin grupo no tratado. Una puntuación alta no equivale a buen ajuste ni sirve como criterio de alta.",
    v: [
      "Medida retrospectiva=La persona estima hoy cuánto ha cambiado respecto al pasado",
      "Medida prospectiva=Comparación de lo evaluado antes y después del suceso",
      "Frazier et al. (2009)=El PTGI no reflejó el cambio medido antes y después del suceso",
      "Reynolds et al. (2022)=Los conocidos confirmaron el crecimiento solo ligeramente",
      "Jayawickreme et al. (2021)=Proponen estudiar el crecimiento como cambio de personalidad",
      "Nijdam et al. (2018)=El crecimiento aumentó al bajar los síntomas de TEPT durante la terapia",
      "Ilusión=Lectura según la cual la comparación con el pasado protege la autoestima",
      "Guion cultural=Aprender a contar la historia como superación porque la sociedad la admira"
    ],
    g: [
      "En el estudio de Frazier et al., el crecimiento percibido se asoció a ___ malestar.|más|menos|ningún",
      "El PTGI es una medida ___ del cambio.|retrospectiva|prospectiva|fisiológica",
      "Reynolds et al. (2022) compararon lo que decían los supervivientes con lo que decían sus ___.|conocidos|terapeutas|hijos",
      "Una puntuación alta en el PTGI no equivale a un buen ___.|ajuste|recuerdo|diagnóstico",
      "Jayawickreme et al. piden estudiar el crecimiento con diseños ___.|prospectivos|retrospectivos|transversales"
    ],
    tf: [
      "Decirse que se ha crecido puede servir para mantener la esperanza mientras se sufre.|V",
      "El estudio de Frazier et al. demostró que el crecimiento postraumático es mentira.|F|Mostró que lo percibido no reflejaba el cambio medido. Parte de las personas puede cambiar de verdad.",
      "Nijdam et al. (2018) probaron que la terapia produce crecimiento.|F|No había un grupo sin tratamiento, así que no se puede atribuir el cambio a la terapia.",
      "El alta se decide por la mejoría de los síntomas, la vida recuperada y los objetivos acordados.|V"
    ],
    q: [
      "Un paciente puntúa muy alto en el PTGI. ¿Qué debe hacer el terapeuta antes de hablar de alta?|Medir aparte síntomas y funcionamiento|Confirmar la puntuación con un familiar|Repetir el PTGI pasadas unas semanas|Una puntuación alta puede convivir con malestar, y el crecimiento no sirve como criterio de alta.",
      "¿Por qué no se contradicen Frazier et al. y Nijdam et al.?|Responden a preguntas distintas|Usan muestras del mismo tamaño|Miden solo a personas tratadas|El primero compara lo percibido con lo medido antes y después de un suceso. El segundo sigue a pacientes en terapia.",
      "Un equipo evalúa cada curso a cientos de estudiantes y compara a quienes después sufren un trauma con sus propios datos previos. ¿Qué medida obtiene?|Prospectiva|Retrospectiva|De terceros|Compara lo evaluado antes y después del suceso, sin depender de lo que la persona recuerda de sí misma.",
      "¿Qué dificulta responder bien al PTGI?|Hay que estimar cómo se era antes|Hay que recordar los detalles del suceso|Hay que preguntar a personas cercanas|La persona debe recordar cómo era, valorar cómo es, restar y atribuir el cambio al suceso."
    ],
    inc: [
      "Sobre el crecimiento percibido|Un crecimiento percibido alto indica pocos síntomas|El entorno puede empujar a contar una historia de superación|Las distintas explicaciones del crecimiento no se excluyen|Puede convivir con el malestar. Los síntomas y el funcionamiento se miden aparte."
    ],
    seq: [],
    cls: [
      "Forma de medir el cambio|Retrospectiva: PTGI; lo que la persona dice al mirar atrás|Prospectiva: evaluación previa y posterior al suceso; medida que usó Frazier para contrastar el PTGI"
    ] },
  { t: "Del recuerdo al futuro",
    tip: "El EMDR ya mira hacia delante con la instalación y la plantilla de futuro, sin protocolos añadidos. La secuencia razonable es aliviar primero los síntomas y hablar después de cambios, a iniciativa de la persona. Si al imaginar el futuro reaparece una perturbación intensa, suele quedar algo por procesar y no se tapa con pensamiento positivo. Que estas piezas produzcan crecimiento es una hipótesis.",
    v: [
      "Instalación=Fase en que se refuerza la cognición positiva elegida por la persona",
      "Plantilla de futuro=Ensayo imaginado de una situación que antes se evitaba",
      "Creencia verosímil=Requisito de la cognición positiva: que la persona pueda sentirla como suya",
      "Orientación «afrontar»=Plantilla que pregunta qué situación sigue costando",
      "Orientación «relacionarse»=Plantilla que pregunta cómo se quiere estar con los demás",
      "Orientación «construir»=Plantilla que pregunta qué se quiere hacer ahora",
      "Anticipación temida=Posible origen de la perturbación que reaparece al imaginar el futuro",
      "Recursos al final=Recuerdos reales de capacidad o apoyo que sostienen un paso nuevo"
    ],
    g: [
      "En los casos complejos, la cognición positiva a menudo ___ durante el procesamiento.|cambia|desaparece|empeora",
      "Hablar de cambios debería partir de la iniciativa de ___.|la persona|el terapeuta|la familia",
      "Presentarse a la prueba del coro es un ejemplo de la orientación ___.|construir|afrontar|relacionarse",
      "Los recursos deben ser experiencias ___ de la persona, no virtudes atribuidas por el terapeuta.|reales|ideales|futuras",
      "Que la instalación y la plantilla de futuro produzcan crecimiento es una ___.|hipótesis|certeza|contraindicación"
    ],
    tf: [
      "Hablar demasiado pronto de lo aprendido puede servir para evitar el recuerdo.|V",
      "Trabajar el futuro en EMDR exige añadir un protocolo específico de crecimiento.|F|La instalación y la plantilla de futuro ya forman parte del protocolo estándar.",
      "No saber qué le gusta a uno tras años pendiente del peligro es señal de recaída.|F|Mejorar deja a veces un hueco. Se explora con conversación, pruebas pequeñas y tiempo.",
      "Conviene comprobar si la cognición positiva inicial sigue siendo válida y dejar que se ajuste.|V"
    ],
    q: [
      "Al ensayar su vuelta al turno de tarde, una dependienta atracada vuelve a sentir una angustia intensa. ¿Qué se piensa primero?|Que queda algo por procesar|Que necesita pensar en positivo|Que no está motivada para volver|Puede ser un recuerdo, un disparador o una anticipación temida. No se tapa con pensamiento positivo.",
      "Un paciente empezó con «ahora estoy a salvo» y, al avanzar, le encaja más «puedo elegir». ¿Qué conviene hacer?|Dejar que la frase se ajuste|Mantener la frase del inicio|Proponer «gracias a esto soy mejor»|En los casos complejos la cognición positiva suele cambiar. Debe resultar verosímil y ser de la persona.",
      "«Pedir ayuda a mi pareja sin disculparme» es una plantilla de futuro orientada a…|relacionarse|afrontar|construir|Responde a la pregunta de cómo quiere estar la persona con los demás.",
      "¿Qué relación guardan los datos de Nijdam et al. (2018) con la secuencia «primero síntomas, después cambios»?|Son coherentes con ella|La demuestran|La contradicen|El crecimiento aumentó al bajar los síntomas, lo que encaja con ese orden, aunque no lo prueba."
    ],
    inc: [
      "Sobre el trabajo con el futuro|El terapeuta debe proponer la meta de salir mejor|La instalación tiene apoyo dentro del protocolo estándar|La plantilla puede ir más allá de afrontar un miedo|Los cambios se abordan a iniciativa de la persona, y la creencia ha de ser suya y verosímil."
    ],
    seq: [
      "El caso de Carmen|Procesar la escena del atraco>Dejar de sobresaltarse con la puerta>Tener energía para acordarse de que cantaba>Decidir qué hacer con las tardes recuperadas"
    ],
    cls: [
      "Orientación de la plantilla de futuro|Afrontar: volver al turno de tarde; situación que sigue costando|Relacionarse: pedir ayuda a la pareja sin disculparse; cómo estar con los demás|Construir: presentarse a la prueba del coro; qué hacer ahora"
    ] },
  { t: "Acompañar sin exigir",
    tip: "Cuando el entorno espera que la víctima salga «más fuerte», aparece una segunda carga, la positividad tóxica. Si la persona menciona un cambio positivo, se recoge sin inflarlo, y si no lo menciona, no hace falta buscarlo. La pregunta abierta «¿ha cambiado algo?» admite cualquier respuesta. El duelo, la violencia y la injusticia que continúa piden un cuidado especial.",
    v: [
      "Positividad tóxica=Presión para mostrarse optimista que niega o silencia el malestar",
      "Segunda carga=Además de sufrir, tener que hacerlo bien a ojos del entorno",
      "«¿Ha cambiado algo?»=Pregunta abierta que admite mejoras, empeoramientos, ambas cosas o nada",
      "«Todo pasa por algo»=Frase que conviene evitar porque impone un sentido ajeno",
      "«Mira el lado bueno»=Frase que conviene evitar porque cierra la conversación",
      "Crecimiento en el duelo=Puede vivirse como una traición y nunca compensa la ausencia",
      "Relato de superación sospechoso=Aparece muy pronto, impide hablar del suceso o busca tranquilizar a otros",
      "Vida corriente=Resultado excelente del tratamiento, aunque no haya una historia hermosa"
    ],
    g: [
      "«¿Qué has aprendido de esto?» da por supuesto que el trauma ___.|enseña|termina|se olvida",
      "«Lo que no te mata te hace más fuerte» es una frase que ___ el daño.|niega|repara|explora",
      "Subrayar lo que ha ganado la víctima de una agresión puede sonar a ___ del agresor.|disculpa|condena|denuncia",
      "Si la injusticia continúa, lo que hace falta es ___ y cambios reales.|protección|crecimiento|optimismo",
      "Si se sospecha que el relato de superación tapa algo, no se ___.|confronta|escucha|acepta"
    ],
    tf: [
      "Un relato muy luminoso no prueba que todo esté bien.|V",
      "Si el paciente no menciona cambios positivos, el terapeuta debe ayudarle a encontrarlos.|F|Si no los menciona, no hace falta buscarlos. El crecimiento no debe exigirse.",
      "Sentirse más fuerte y echar de menos a quien se era son experiencias incompatibles.|F|Crecimiento y dolor conviven, y no hay que resolver esa contradicción.",
      "Que la persona diga que habría preferido no pasar por ello es compatible con un buen tratamiento.|V"
    ],
    q: [
      "Dos semanas después de una agresión, un paciente dice que ya es «mejor persona», cambia de tema y quita importancia a su insomnio. ¿Qué conviene?|Dejar claro que cabe también lo que no ha mejorado|Señalarle que su relato es una defensa|Felicitarle y espaciar las sesiones|El relato aparece muy pronto y minimiza síntomas. No se confronta, pero se abre espacio a lo que sigue mal.",
      "Una madre en duelo dice que no ha aprendido nada de la muerte de su hijo. ¿Qué respuesta es más adecuada?|«¿Qué es lo que más pesa hoy?»|«Con el tiempo verás el lado bueno»|«Todo pasa por algo, aunque cueste»|Lo aprendido no compensa la ausencia, y nadie debería sugerirlo. La pregunta abierta mantiene la conversación.",
      "¿Qué alternativa propone el temario a «todo pasa por algo»?|Preguntar si le ha encontrado algún sentido o ninguno|Explicar qué sentido encuentran otras personas|Pedir una lista de lo que ha ganado|La frase impone un sentido ajeno. La alternativa deja abierta también la respuesta «ninguno».",
      "¿Qué pregunta orienta mejor sobre si el tratamiento ha cumplido?|¿Ha recuperado lo que evitaba?|¿Ha encontrado un sentido al trauma?|¿Se siente más fuerte que antes?|Importan el sueño, lo recuperado y la libertad para decidir, no que haya una historia hermosa."
    ],
    inc: [
      "Sobre acompañar los cambios|Un relato luminoso debe desenmascararse como defensa|Un cambio positivo se recoge con interés y sin inflarlo|En paralelo al relato se pregunta por el sueño y el ánimo|Se acepta el relato y, a la vez, se pregunta por sueño, evitación, ánimo y consumo."
    ],
    seq: [],
    cls: [
      "Forma de hablar del cambio|Conviene evitar: «Mira el lado bueno»; «¿Qué has aprendido de esto?»; «Todo pasa por algo»|Alternativa: «¿Ha cambiado algo?»; «Ha sido muy duro, y sigues aquí»; «¿Qué es lo que más pesa hoy?»"
    ] }
] }
);

// SAIMAP Psicología · EMDR complejo · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "El vínculo primero", cap: 5, pir: "media", mods: [
  { t: "El apego, sin tópicos",
    tip: "El apego lleva al niño a buscar a una figura concreta cuando siente miedo o malestar. La situación extraña lo observa, sobre todo, en el reencuentro. Un patrón describe una relación concreta y no es un diagnóstico. La desorganización es un factor de riesgo que informa de grupos y no prueba maltrato en un caso.",
    v: [
      "Apego=Vínculo que lleva al niño a buscar a una figura concreta cuando siente miedo o malestar",
      "Base segura=Función de la figura que permite al niño explorar cuando no hay peligro",
      "Situación extraña=Secuencia breve de separaciones y reencuentros en el laboratorio",
      "Patrón seguro=El niño busca consuelo en el reencuentro, se calma y vuelve a jugar",
      "Patrón evitativo=Apenas muestra malestar en el reencuentro y se centra en los juguetes",
      "Patrón ambivalente=Busca contacto y a la vez lo rechaza, y tarda en calmarse",
      "Patrón desorganizado=Conductas contradictorias, de miedo o de confusión ante la figura",
      "Mary Main=Autora que añadió un cuarto patrón a los tres iniciales"
    ],
    g: [
      "En la situación extraña, lo que más informa es la conducta del niño en ___.|el reencuentro|la separación|la exploración",
      "Los patrones evitativo y ambivalente se entienden como estrategias ___.|organizadas|patológicas|desorganizadas",
      "Un patrón de apego describe una ___ concreta.|relación|enfermedad|personalidad",
      "El patrón más frecuente en población general es el ___.|seguro|evitativo|ambivalente",
      "La desorganización se considera un factor de ___, no una prueba de maltrato.|riesgo|protección|mantenimiento"
    ],
    tf: [
      "Un mismo niño puede mostrar un patrón de apego con su madre y otro distinto con su abuelo.|V",
      "El apego desorganizado aparece solo en niños que han sufrido maltrato.|F|Es más frecuente cuando ha habido maltrato, pero también aparece en niños que no lo han sufrido.",
      "El patrón evitativo refleja que al niño le resulta indiferente su figura de apego.|F|Es una estrategia organizada, no indiferencia, aunque el niño apenas muestre malestar.",
      "Los patrones evitativo y ambivalente son variantes frecuentes en niños sanos.|V"
    ],
    q: [
      "Leo, de 4 años, no saluda a su padre a la salida del colegio y sigue jugando. Su maestra anota «apego evitativo». ¿Qué falla?|Que clasifica a partir de una conducta aislada|Que ese patrón solo se da con la figura materna|Que lo descrito corresponde al patrón ambivalente|Leo puede estar cansado, absorto o enfadado. Sin una evaluación estandarizada no se puede clasificar el apego.",
      "Un perito quiere usar el apego desorganizado de una niña como prueba de maltrato. ¿Qué objeción es la correcta?|El dato informa de grupos, no de casos|El patrón descarta que haya habido maltrato|El patrón solo se puede medir en adolescentes|Es más frecuente tras el maltrato, pero también aparece sin él. No permite deducir qué ha pasado en una casa.",
      "¿Qué distingue el apego ansioso de un trastorno de ansiedad?|Uno habla de una relación y otro, de un cuadro clínico|Uno aparece en la infancia y otro, solo en la edad adulta|Uno exige maltrato previo y otro, un factor hereditario|El trastorno de ansiedad tiene sus propios criterios. El apego describe cómo se organiza una relación.",
      "¿Cómo entendió Bowlby el apego?|Como un sistema con función protectora|Como un rasgo fijo de personalidad|Como un aprendizaje ligado al alimento|La figura es refugio cuando hay peligro y base segura para explorar cuando no lo hay."
    ],
    inc: [
      "Sobre los patrones de apego|El evitativo es un trastorno leve del vínculo|El desorganizado no sirve como prueba pericial|El ambivalente busca contacto y a la vez lo rechaza|Un patrón no es un diagnóstico. El evitativo es una variante frecuente en niños sanos."
    ],
    seq: [],
    cls: [
      "Patrón según la conducta en el reencuentro|Seguro: busca consuelo y se calma; vuelve a jugar|Evitativo: apenas muestra malestar; se centra en los juguetes|Ambivalente: pide contacto y lo rechaza; tarda en calmarse"
    ] },
  { t: "Trastornos del apego y falsas terapias",
    tip: "El trastorno de apego reactivo y el de relación social desinhibida exigen un antecedente de cuidado gravemente insuficiente. Ni la adopción ni la mala conducta bastan para diagnosticarlos. La etiqueta errónea oculta problemas tratables y abre la puerta a terapias coercitivas peligrosas. Tampoco hay ensayos que demuestren que el EMDR repare el apego.",
    v: [
      "Trastorno de apego reactivo=El niño apenas busca ni acepta consuelo, y se muestra retraído",
      "Relación social desinhibida=Trato sin reserva con adultos desconocidos, con los que puede irse",
      "Cuidado gravemente insuficiente=Negligencia grave o cambios de cuidador que impiden formar vínculos",
      "Terapia de apego coercitiva=Práctica con sujeción forzada o «renacimiento», peligrosa y desaconsejada",
      "Rabia guardada=Idea sin fundamento en la que se apoyan las terapias de sujeción",
      "Contención como técnica=Señal de propuesta dudosa: sujetar sin que sea el último recurso ante un peligro",
      "Promesa de reparación=Señal de alarma: ofrecer «curar» el apego en un plazo cerrado",
      "Mejorar la relación=Expresión más honesta que «curar el apego» al hablar del EMDR"
    ],
    g: [
      "Sin un antecedente de ___ no se puede diagnosticar un trastorno del apego.|cuidado gravemente insuficiente|adopción después de los dos años|maltrato físico comprobado por un juez",
      "En el trastorno de apego ___, el niño casi nunca busca consuelo cuando está mal.|reactivo|desinhibido|ambivalente",
      "La falta de reserva ante desconocidos es propia del trastorno de relación social ___.|desinhibida|reactiva|evitativa",
      "Las terapias coercitivas contradicen la teoría del apego, que sitúa el origen de la seguridad en un cuidado ___.|sensible y previsible|firme y autoritario|intenso y catártico",
      "En los menores de grupos de riesgo, los trastornos del apego ___.|afectan a una minoría|son casi inexistentes|afectan a la mayoría"
    ],
    tf: [
      "Los problemas de conducta en un niño adoptado indican un trastorno del apego.|F|Tienen muchas causas. El diagnóstico exige un cuidado gravemente insuficiente y un patrón propio de síntomas.",
      "Los dos trastornos del apego comparten el requisito de un cuidado gravemente insuficiente.|V",
      "Que el niño proteste durante una sujeción demuestra que la terapia de apego empieza a hacer efecto.|F|Interpretar la protesta como prueba de eficacia es una señal de propuesta dudosa. Estas prácticas son peligrosas.",
      "No hay ensayos que demuestren que el EMDR repare el apego.|V"
    ],
    q: [
      "Aitana, de 9 años y adoptada a los 3, miente y rompe cosas desde que sufrió acoso escolar. Busca a su madre si se hace daño y se calma con ella. ¿Qué procede?|Valorar otras causas, como síntomas postraumáticos|Diagnosticar un trastorno de apego reactivo leve|Diagnosticar una relación social desinhibida|Busca y acepta consuelo, así que no encaja en un trastorno del apego. Hay que explorar el acoso, un TDAH o un duelo.",
      "Un niño criado en varias instituciones se marcha con cualquier adulto que le habla, sin mirar atrás. ¿Qué cuadro sugiere?|Relación social desinhibida|Trastorno de apego reactivo|Patrón de apego evitativo|La falta de reserva con desconocidos, tras un cuidado gravemente insuficiente, orienta a ese trastorno.",
      "¿Cuál de estas señales debe alertar a una familia ante una «terapia de apego»?|Pide que no se cuente a otros profesionales|Explora con detalle la historia de cuidado|Reserva la contención para un peligro real|Pedir secreto es una de las señales de una propuesta dudosa, junto a la promesa de «curar» en un plazo cerrado.",
      "Una familia pregunta si el EMDR «reparará el apego» de su hijo. ¿Qué respuesta es más honesta?|Puede procesar experiencias que asustan y facilitar la relación|Puede reparar el vínculo si participan los dos cuidadores a la vez|Puede reparar el vínculo si se aplica antes de los seis años de edad|No hay ensayos que demuestren esa reparación. Conviene hablar de mejorar la relación y procesar experiencias."
    ],
    inc: [
      "Sobre los trastornos del apego|La adopción es uno de sus criterios diagnósticos|El reactivo cursa con retraimiento y poco afecto positivo|Son infrecuentes en la población general|La adopción no es un criterio. Lo que se exige es un antecedente de cuidado gravemente insuficiente."
    ],
    seq: [],
    cls: [
      "¿Qué trastorno describe cada rasgo?|Apego reactivo: no busca consuelo; no responde al consuelo; poco afecto positivo|Relación social desinhibida: se acerca a desconocidos; falta de reserva; se va sin mirar atrás"
    ] },
  { t: "Seguridad y cuidador antes que técnica",
    tip: "En la infancia, el orden de trabajo va de la protección al cuidado estable, al bienestar del cuidador y, por último, al trauma del niño. Es una regla clínica, no el resultado de ensayos que comparen secuencias. «Razonablemente atendido» no significa «perfecto»: los niveles se trabajan en paralelo cuando se puede, y solo la protección no admite espera.",
    v: [
      "Protección=Base del orden de trabajo: comprobar si el niño está a salvo hoy",
      "Cuidado estable=Nivel que pregunta quién se ocupará del niño dentro de un mes",
      "Bienestar del cuidador=Nivel que pregunta si el adulto puede acompañar al niño",
      "Trauma del niño=Cima del orden de trabajo: se aborda con lo anterior razonablemente atendido",
      "Regla clínica=Estatuto del orden de trabajo, que no procede de ensayos comparativos",
      "Trabajo en paralelo=Atender varios niveles a la vez, sin esperar a que todo esté resuelto",
      "Stekkinger-de Vries (2025)=Estudio con 7 padres con TEPT e hijos con autismo y desregulación grave",
      "Marco de EMDR Europe=Pide cribar apego y disociación y construir la historia con la familia"
    ],
    g: [
      "En la base del orden de trabajo en la infancia está ___.|la protección|la técnica|el recuerdo",
      "El único nivel que no admite espera es ___.|la protección|el cuidado estable|el bienestar del cuidador",
      "Un niño pendiente de un cambio de acogida necesita, sobre todo, ___.|previsibilidad|exposición|autonomía",
      "El orden de trabajo de cuatro niveles es una regla ___.|clínica|legal|experimental",
      "Atender al cuidador supone averiguar qué ___ para poder ayudar.|necesita|ha hecho mal|recuerda"
    ],
    tf: [
      "El orden de trabajo en la infancia procede de ensayos que compararon distintas secuencias.|F|Es una regla clínica. No hay ensayos que hayan comparado secuencias distintas.",
      "Esperar a que toda la familia esté bien puede dejar a un niño con TEPT meses sin un tratamiento eficaz.|V",
      "El estudio de Stekkinger-de Vries et al. (2025) prueba que tratar a los padres mejora a los hijos.|F|Solo participaron 7 padres, y ellos mismos informaron del cambio de sus hijos. El dato orienta, pero no prueba.",
      "EMDR Europe pide atender antes el trauma del cuidador si interfiere en el tratamiento del niño.|V"
    ],
    q: [
      "Hugo, de 6 años, tiene pesadillas tras un robo. Su padre, que estaba con él, no duerme y le pide que «no piense en eso». ¿Qué plan encaja mejor?|Tratar también al padre y coordinar ambos procesos|Aplazar a Hugo hasta la recuperación total del padre|Tratar a Hugo y dejar al padre fuera del plan|Se atiende al cuidador que no puede acompañar, y el trabajo del niño empieza cuando el adulto ya puede escucharlo.",
      "Una niña con TEPT convive con quien la maltrata. ¿Qué es lo primero?|Actuar sobre esa convivencia|Reforzar sus recursos de calma|Procesar el peor recuerdo|Ninguna técnica compensa un peligro presente. La protección es la base sobre la que se apoya lo demás.",
      "¿Qué límite importante tiene la regla de los cuatro niveles?|No exige que lo anterior esté perfecto|No se aplica a los niños en acogida|No incluye el bienestar del adulto|«Razonablemente atendido» no es «perfecto». Exigir lo segundo retrasa un tratamiento eficaz.",
      "¿Qué pide cribar el marco de EMDR Europe para infancia y adolescencia?|El apego y la disociación|La memoria y la inteligencia|El lenguaje y la motricidad|También pide atender antes el trauma del cuidador que interfiera y construir la historia con la familia."
    ],
    inc: [
      "Sobre el orden de trabajo en la infancia|El trauma del niño es la base que sostiene lo demás|Los niveles se revisan a la vez y se solapan|El cuidado estable va después de la protección|El trauma del niño está en la cima. La base es la protección."
    ],
    seq: [
      "Orden de trabajo en la infancia, de la base a la cima|Protección>Cuidado estable>Bienestar del cuidador>Trauma del niño"
    ],
    cls: [] },
  { t: "Lo que mejora la relación",
    tip: "Las intervenciones breves y centradas en la conducta sensible mejoran la sensibilidad del cuidador y, en menor medida, la seguridad del apego. VIPP y la psicoterapia padres-hijo no son EMDR. El EMDR tiene pruebas sólidas para el TEPT, no para el vínculo. El plan sensato separa objetivos y pone una medida para cada uno.",
    v: [
      "Sensibilidad=Percibir las señales del niño, interpretarlas bien y responder pronto y de forma adecuada",
      "VIPP=Intervención con grabaciones que refuerza las respuestas acertadas del cuidador",
      "Psicoterapia padres-hijo=Trabaja con ambos a la vez, sobre todo en la primera infancia",
      "Bakermans-Kranenburg (2003)=Metaanálisis de 70 estudios sobre sensibilidad del cuidador y apego",
      "Van der Hoeven (2024)=Caso único con 12 niños maltratados: terapia familiar combinada con EMDR",
      "NIKA con EMDR=Combinación en ensayo con familias tras violencia de pareja",
      "Intervención breve y focalizada=Formato que funcionó mejor que los largos y de objetivos amplios",
      "Objetivos separados=Plan con una intervención para la relación, otra para el trauma y medidas propias"
    ],
    g: [
      "Las intervenciones más eficaces sobre la sensibilidad fueron las ___ y centradas en la conducta.|breves|largas|intensivas",
      "En el VIPP, el profesional señala sobre todo los momentos en que el cuidador ha respondido ___.|bien|tarde|mal",
      "La mejora de la seguridad del apego fue ___ que la de la sensibilidad del cuidador.|menor|mayor|más duradera",
      "El uso del EMDR para «reparar el apego» se apoya en casos y en ___.|opinión clínica|metaanálisis|ensayos aleatorizados",
      "Si el problema principal es la relación, la primera opción es una intervención sobre ___.|la relación|el recuerdo|la conducta del niño"
    ],
    tf: [
      "Los programas largos y de objetivos amplios mejoraron más la sensibilidad que los breves.|F|Fue al revés: los breves y centrados en la conducta sensible funcionaron mejor.",
      "El VIPP es una variante del EMDR adaptada a la primera infancia.|F|El VIPP usa grabaciones para reforzar la respuesta sensible del cuidador. No es EMDR.",
      "En van der Hoeven et al. (2024), los resultados fueron mejores en los niños sin apego desorganizado.|V",
      "Los efectos de las intervenciones sobre la sensibilidad son pequeños, pero reales.|V"
    ],
    q: [
      "Tras el tratamiento, las pesadillas de un niño desaparecen, pero la relación con su madre sigue igual. ¿Qué lectura es la adecuada?|El tratamiento funcionó y queda otra tarea|El tratamiento falló y hay que repetirlo|El niño tiene un trastorno del apego|Son objetivos distintos con medidas propias. La relación pide su propia intervención.",
      "Una madre sin TEPT responde tarde y mal a las señales de su bebé, que no ha vivido traumas. ¿Qué opción tiene más apoyo?|Una intervención breve sobre la sensibilidad|Un tratamiento de EMDR para reparar el vínculo|Un programa largo de objetivos familiares amplios|El metaanálisis de 2003 respalda las intervenciones breves y centradas en la conducta sensible.",
      "¿Por qué el estudio de van der Hoeven et al. (2024) no permite saber qué aportó el EMDR?|Porque se combinó con terapia familiar|Porque se aplicó solo a los cuidadores|Porque se comparó con otra técnica|La combinación impide separar componentes. Además, eran 12 niños y no hubo grupo aleatorizado de comparación.",
      "¿Qué cambia cuando el EMDR pasa del TEPT al apego, según el temario?|El escalón de la evidencia|El número de fases aplicadas|La duración de cada sesión|La técnica es la misma. Cambia la pregunta, y con ella el apoyo que tiene la respuesta."
    ],
    inc: [
      "Sobre las intervenciones en la relación|El EMDR ha demostrado reparar el apego desorganizado|La psicoterapia padres-hijo atiende a los dos a la vez|Más sesiones no supuso un resultado mejor|Los datos sugieren que la desorganización puede complicar el tratamiento, no que el EMDR la resuelva."
    ],
    seq: [],
    cls: [
      "¿Qué tiene pruebas de metaanálisis para cada objetivo?|Mejorar la sensibilidad: intervenciones breves; foco en la conducta del cuidador|Reducir el TEPT del niño: TCC-T; EMDR"
    ] }
] },
{ n: 14, t: "Adaptar las ocho fases a cada edad", cap: 5, pir: "baja", mods: [
  { t: "Qué cambia y qué se mantiene",
    tip: "Se mantienen las ocho fases y cambian el lenguaje, la duración y la participación del cuidador. Los tramos de edad orientan, pero manda el nivel de desarrollo. Los ensayos evalúan el paquete completo, así que muchas adaptaciones concretas proceden de la experiencia clínica. Trabajar con menores exige una formación específica.",
    v: [
      "Adaptación evolutiva=Ajuste del lenguaje, la duración y los medios al desarrollo, sin quitar fases",
      "Nivel de desarrollo=Criterio que manda sobre la fecha de nacimiento al elegir el tramo",
      "Estimulación táctil=Golpecitos alternos suaves, útiles si cuesta seguir con la mirada",
      "Cruzar la línea media=Requisito que a veces se atribuye al movimiento bilateral, sin demostrar",
      "Papeles del cuidador=Informar, regular y aportar la historia",
      "Examen corporal adaptado=Señalar en un muñeco o en el propio cuerpo dónde se nota algo",
      "Reevaluación infantil=Suma lo que dice el niño a lo que se ve en casa y en clase",
      "Formación específica=Preparación con práctica supervisada que se añade a la estándar"
    ],
    g: [
      "Al adaptar el protocolo a la infancia se mantienen las ___ fases.|ocho|cinco|tres",
      "A medida que el niño crece, la voz del cuidador ___ peso.|pierde|gana|conserva",
      "Los niños pequeños suelen tener dificultad para seguir un objeto con ___.|la mirada|la mano|el oído",
      "La historia de la fase 1 se construye con ___ y, si hace falta, con la escuela.|la familia|el juzgado|el pediatra",
      "Los ensayos evalúan ___, no cada ajuste por separado.|el paquete completo|la mejor escala|el dibujo previo"
    ],
    tf: [
      "Con niños pequeños se suprimen las fases de evaluación y de instalación.|F|Se conservan las ocho fases. Cambian el lenguaje, la duración, los medios y el papel del cuidador.",
      "La cognición de un niño puede reducirse a una frase o incluso faltar.|V",
      "Está demostrado que la estimulación debe cruzar la línea media del cuerpo para funcionar.|F|Es una idea que circula en la práctica, pero no está demostrada.",
      "Que el cuidador esté o no dentro de la sesión se decide en cada caso.|V"
    ],
    q: [
      "Un niño de 7 años calla cuando su madre está en la sesión, porque no quiere preocuparla. ¿Qué decisión es coherente con el temario?|Probar con la madre fuera y revisarlo|Mantener a la madre dentro por norma|Excluir a la madre de todo el tratamiento|El cuidador informa, regula y aporta la historia, pero eso no exige que esté siempre dentro de la sesión.",
      "¿De dónde procede buena parte de los ajustes concretos, como qué dibujo o qué escala usar?|De la experiencia clínica|De los ensayos comparativos|De los criterios del DSM-5|Los ensayos evalúan el paquete completo, no cada ajuste.",
      "Un niño de 9 años tiene el nivel de desarrollo de uno de 5. ¿Qué guía la adaptación?|Su nivel de desarrollo|Su edad cronológica|Su curso escolar|Los tramos de edad son orientativos. Manda el desarrollo, no la fecha de nacimiento.",
      "¿Qué tramo cuenta con ensayos y metaanálisis?|De los 7 u 8 años a la adolescencia|De los 4 a los 5 años, con dibujos|De los 0 a los 3 años, con narrativa|Por debajo de los 6 años hay muy poco, y no conviene dar por igual de probado el trabajo en todas las edades."
    ],
    inc: [
      "Sobre las adaptaciones por fases|En el cierre se evita dar indicaciones al cuidador|En la preparación se usan dibujos o cuentos|En la desensibilización se acortan las tandas|El cierre incluye una actividad tranquila y conocida e indicaciones claras para el cuidador."
    ],
    seq: [],
    cls: [
      "¿Qué cambia y qué se mantiene?|Cambia: el lenguaje; la duración; el papel del cuidador|Se mantiene: las ocho fases; el recuerdo diana; el cierre"
    ] },
  { t: "De 0 a 5 años",
    tip: "Hasta los 4 años, aproximadamente, el recurso más descrito es la narrativa preparada con los padres, con inicio seguro, suceso y final seguro. Su base es clínica y de casos publicados. Entre los 4 y los 5 años se usan dibujos, muñecos y escalas visuales. Ningún tratamiento está «bien establecido» entre los 0 y los 6 años.",
    v: [
      "Narrativa con los padres=Historia breve con inicio seguro, suceso y final seguro que cuenta el cuidador",
      "Final seguro=Parte del relato que sitúa al niño en el presente",
      "Escala visual=Caras o distancia entre las manos en lugar del SUD numérico",
      "Criterios de TEPT infantiles=Versión del DSM-5 para 6 años o menos, más atenta al juego que al relato",
      "Moner et al. (2024)=Revisión de 17 artículos sobre tratamientos entre los 0 y los 6 años",
      "Bien establecido=Categoría de eficacia que ningún tratamiento alcanza entre los 0 y los 6 años",
      "Riesgo entre 0 y 3=Atribuir al niño recuerdos que quizá no tiene",
      "Riesgo entre 4 y 5=Exigir al niño escalas y frases propias de un adulto"
    ],
    g: [
      "La narrativa preparada con los padres empieza con un momento ___.|seguro|temido|reciente",
      "Quien cuenta la historia al niño pequeño es ___.|el cuidador|el terapeuta|el propio niño",
      "La base de la narrativa con estimulación táctil es ___.|clínica y de casos|experimental|metaanalítica",
      "El DSM-5 tiene criterios propios de TEPT para niños de ___ años o menos.|6|3|10",
      "Con niños muy pequeños, el eje del plan suele ser la intervención con ___.|el cuidador|el recuerdo|la escuela"
    ],
    tf: [
      "Un niño que muestra en el sueño los efectos de un suceso guarda de él una escena que podrá contar.|F|Mostrar efectos en el sueño, el juego o el miedo no equivale a tener una escena que se pueda contar.",
      "Pedir un SUD y una VOC numéricos a un niño de 4 años no es fidelidad al protocolo.|V",
      "Se ha demostrado que la estimulación táctil mejora el efecto de la historia contada por los padres.|F|No hay ensayos que muestren que la estimulación añada algo a la historia contada en calma por un cuidador.",
      "En los más pequeños, parte de la mejoría podría llegar sin tratamiento, porque el desarrollo avanza deprisa.|V"
    ],
    q: [
      "Vera, de 2 años y medio, rechaza el baño desde una quemadura. ¿Cómo debería terminar la historia que preparan sus padres?|En casa, con la piel curada y el baño tibio|En el hospital, con las curas de la quemadura|En el accidente, contado con todo detalle|El final seguro sitúa a la niña en el presente. El suceso se cuenta con palabras sencillas y sin detalles innecesarios.",
      "Un niño de 4 años no sabe puntuar su malestar de 0 a 10. ¿Qué es lo adecuado?|Que lo muestre con caras o con las manos|Que sus padres estimen el número por él|Que espere al tratamiento hasta los 7 años|La escala se adapta al niño. Ni se aplaza por sistema ni se sustituye su vivencia por un número ajeno.",
      "¿Qué concluyó la revisión de Moner et al. (2024)?|Que ningún tratamiento está bien establecido|Que solo el EMDR carece de pruebas suficientes|Que la TCC-T está bien establecida desde el nacimiento|El vacío entre los 0 y los 6 años no es exclusivo del EMDR.",
      "¿Qué medida de cambio encaja mejor con un niño de 3 años?|Noches sin despertar por semana|Puntuación numérica en la VOC|Relato detallado del suceso|Se prefieren medidas sencillas y repetidas, como las noches sin despertar o las rabietas."
    ],
    inc: [
      "Sobre el trabajo entre los 0 y los 5 años|La narrativa con los padres está avalada por ensayos|El suceso se cuenta sin detalles innecesarios|Los dibujos y muñecos ayudan entre los 4 y los 5 años|La narrativa se apoya en la experiencia clínica y en casos, y así debe explicarse a la familia."
    ],
    seq: [
      "Estructura de la narrativa preparada con los padres|Comienzo seguro, antes del suceso>Suceso con palabras sencillas>Final seguro, en el presente"
    ],
    cls: [] },
  { t: "De 6 a 12 años",
    tip: "En la edad escolar el protocolo empieza a parecerse al del adulto, con adaptaciones de forma. En el ensayo de de Roos et al. (2017), con menores de 8 a 18 años y trauma único, el EMDR y la escritura cognitivo-conductual superaron a la espera, sin diferencias claras entre sí. El recuerdo debe estar activo, pero no hace falta un relato minucioso.",
    v: [
      "Asentimiento=Acuerdo del menor con el tratamiento, además del permiso de sus tutores",
      "Consentimiento de los tutores=Autorización de los adultos responsables del niño",
      "Trauma único=Suceso aislado, como un accidente o una mordedura",
      "De Roos et al. (2017)=Ensayo con 103 menores que comparó EMDR, escritura y lista de espera",
      "Terapia de escritura cognitivo-conductual=Tratamiento centrado en el trauma que se comparó con el EMDR",
      "TEPT subumbral=Cuadro que no llega a cumplir todos los criterios del trastorno",
      "Termómetro o escalera=Formas de medir el malestar en la edad escolar",
      "Relato minucioso=Exigencia errónea: el recuerdo puede activarse con un dibujo"
    ],
    g: [
      "El ensayo de de Roos et al. (2017) incluyó a menores con un trauma ___.|único|repetido|complejo",
      "Los tratamientos de de Roos et al. (2017) tenían un máximo de seis sesiones de ___ minutos.|45|90|20",
      "Si el niño está bien en consulta y mal en casa, manda lo que ocurre en ___.|casa|consulta|clase",
      "Que el niño pueda decir «hoy no» forma parte de respetar su ___.|asentimiento|consentimiento|confidencialidad",
      "Si al niño no le sale una cognición, lo adecuado es ___.|no forzarla|dictársela|aplazar la sesión"
    ],
    tf: [
      "Para que el EMDR funcione, el niño tiene que contar con detalle lo que le pasó.|F|El recuerdo debe estar activo, pero puede traerse con un dibujo, unos muñecos o una frase.",
      "Forzar el relato puede contaminar un testimonio si hay un proceso judicial.|V",
      "En de Roos et al. (2017), el EMDR superó con claridad a la terapia de escritura.|F|Las dos superaron a la espera, sin diferencias claras entre ellas.",
      "El ensayo de de Roos et al. (2017) no incluyó a menores de 8 años.|V"
    ],
    q: [
      "Izan, de 9 años, dibuja al perro que le mordió y apenas habla del ataque. Su malestar baja durante el procesamiento. ¿Qué indica esto?|Que el recuerdo puede activarse sin narrarlo entero|Que falta un relato detallado para dar por válida la sesión|Que el dibujo acredita cómo ocurrió el ataque del perro|Un dibujo y pocas palabras pueden bastar para que el recuerdo esté activo.",
      "Izan señala el escalón más bajo de su escalera de malestar. ¿Qué conviene comprobar además en la reevaluación?|Si ha vuelto a casa de su primo|Si puede narrar el ataque completo|Si recuerda la raza del perro|La mejoría se comprueba también en la vida diaria: evitaba ir a casa de su primo.",
      "¿A quién NO puede extenderse sin más el resultado de de Roos et al. (2017)?|A los menores con trauma repetido|A los adolescentes con trauma único|A los escolares de 10 años con trauma único|Solo participaron menores de 8 a 18 años con un trauma único.",
      "Tras una sesión, ¿qué indicación al cuidador es adecuada?|No interrogar al niño sobre la sesión|Pedirle cada noche que repase el recuerdo|Interpretar cualquier sueño como recaída|Se avisa de que puede estar más cansado o soñar más, y se explica a quién llamar si algo preocupa."
    ],
    inc: [
      "Sobre el EMDR en la edad escolar|Las sesiones deben ser más largas que las del adulto|La imagen puede dibujarse o representarse con figuras|El asentimiento se suma al permiso de los tutores|Las sesiones son más breves que las del adulto, de unos 45 minutos."
    ],
    seq: [],
    cls: [
      "Permisos en el tratamiento de un menor de 12 años|Consentimiento: lo dan los tutores; autorización legal|Asentimiento: lo da el niño; admite que diga «hoy no»"
    ] },
  { t: "Adolescentes",
    tip: "En la adolescencia el protocolo es casi estándar. La dificultad está en la relación, la autonomía y el riesgo. Hace falta un objetivo propio del joven, un pacto de confidencialidad con límites claros y preguntar siempre por el riesgo. Un suceso puede seguir ocurriendo en el móvil, y entonces hay una amenaza actual que atender.",
    v: [
      "Confidencialidad pactada=Acuerdo inicial con el joven y su familia sobre qué se comparte y qué no",
      "Peligro grave=Límite de la reserva: riesgo serio para el adolescente o para otros",
      "Objetivo propio=Meta del adolescente, aunque sea modesta, distinta de la de sus padres",
      "Consentimiento desde los 16=En España, por regla general, lo da el propio adolescente",
      "Evaluación del riesgo=Pregunta directa por suicidio, autolesiones, consumo y violencia",
      "Amenaza digital=Acoso o mensajes que siguen llegando al móvil tras el suceso",
      "Beer et al. (2026)=Serie de 151 menores tratados en Ucrania, sin grupo de control",
      "Protocolo casi estándar=Forma del EMDR a partir de los 12 o 13 años"
    ],
    g: [
      "En España, por regla general, el adolescente consiente por sí mismo a partir de los ___ años.|16|14|18",
      "La confidencialidad se pacta ___.|al principio|al terminar|si surge un riesgo",
      "Un riesgo suicida agudo ___ las prioridades del tratamiento.|cambia|mantiene|confirma",
      "En Beer et al. (2026), la falta de ___ impide saber cuánto se debe al tratamiento.|grupo de control|seguimiento telefónico|muestra suficiente",
      "La dificultad principal con adolescentes está en ___.|la relación y el riesgo|las escalas numéricas|los movimientos oculares"
    ],
    tf: [
      "Preguntar a un adolescente por ideas de suicidio puede inducirlas.|F|Preguntar no induce la idea. Se pregunta siempre, de forma directa y tranquila.",
      "Los mensajes actuales de un agresor se tratan solo como un recuerdo perturbador.|F|Son una amenaza actual que hay que atender antes o a la vez que el recuerdo.",
      "Una respuesta afirmativa sobre autolesiones no excluye por sí sola el tratamiento del trauma.|V",
      "Pactar la reserva desde el inicio evita que comunicar un riesgo se viva como una traición.|V"
    ],
    q: [
      "Carla, de 15 años, cuenta a solas que sus agresoras siguen escribiéndole. Su madre pide EMDR cuanto antes. ¿Qué procede?|Atender la amenaza actual antes de procesar la agresión|Procesar la agresión para que los mensajes no la afecten|Guardar el dato en reserva por ser contenido de sesión|El peligro no es solo un recuerdo. Se comunica y se contiene la situación, y después se procesa.",
      "Un chico de 14 años acude porque sus padres quieren «que deje de contestar». ¿Qué necesita el tratamiento para empezar bien?|Un objetivo suyo, aunque sea modesto|Una lista de normas firmada por los padres|Un compromiso de acudir sin preguntar|Si el objetivo es solo de los padres, el tratamiento empieza mal. Puede bastar con dormir o volver a entrenar.",
      "¿Qué permite afirmar el estudio de Beer et al. (2026) en Ucrania?|Que el tratamiento parece viable en guerra|Que el EMDR causó toda la mejoría observada|Que el EMDR supera allí a otras terapias|Hubo grandes cambios entre antes y después, pero sin grupo de control no se pueden atribuir al tratamiento.",
      "¿Cuándo deja de estar reservado el contenido de las sesiones con un adolescente?|Ante un peligro grave para él o para otros|Ante cualquier pregunta de sus padres|Ante una petición de su tutor escolar|Es el límite pactado de la confidencialidad y se explica al principio, con la familia en la misma sala."
    ],
    inc: [
      "Sobre el trabajo con adolescentes|Exige sustituir las escalas numéricas por dibujos|Requiere comprobar quién autoriza si los padres están separados|Incluye preguntar por consumo y por violencia en la pareja|El adolescente suele manejar bien las escalas numéricas, las cogniciones y los movimientos oculares."
    ],
    seq: [],
    cls: [
      "Riesgo principal al adaptar en cada tramo|De 0 a 5 años: atribuir recuerdos que no tiene; exigir escalas de adulto|De 6 a 12 años: forzar un relato detallado|Adolescencia: descuidar la alianza; olvidar pactar la reserva"
    ] }
] },
{ n: 15, t: "Trauma complejo en la infancia", cap: 5, pir: "media", mods: [
  { t: "Qué dicen los ensayos",
    tip: "En menores con TEPT, el EMDR es eficaz y la TCC-T es la opción con más respaldo: reúne más ensayos y una estimación más precisa, no necesariamente un efecto mayor. Los intervalos se solapan. La NICE reserva el EMDR para quien no responde a la TCC-T, y la ISTSS lo sitúa en primera línea. Los daños se informan poco.",
    v: [
      "Control pasivo=Grupo sin tratamiento activo, como la lista de espera, que tiende a inflar los efectos",
      "Tasa de respuesta=Proporción de pacientes que alcanza una mejoría fijada, por ejemplo del 50 %",
      "Más respaldo=Más estudios y estimación más precisa, no necesariamente un efecto mayor",
      "Hoppen et al. (2025)=Metaanálisis de 70 ensayos sobre terapias para el TEPT en menores",
      "NICE (2018)=Guía que reserva el EMDR a menores que no responden a la TCC-T o no se implican",
      "ISTSS (2018)=Guía que da al EMDR en menores una recomendación fuerte, de primera línea",
      "Comparación indirecta=Contraste entre terapias que no se enfrentaron en el mismo ensayo",
      "Gillies et al. (2016)=Revisión Cochrane con una certeza muy baja al comparar TCC y EMDR"
    ],
    g: [
      "La terapia con más ensayos para el TEPT en menores es ___.|la TCC-T|el EMDR|KIDNET",
      "En Hoppen et al. (2025), los intervalos del EMDR y de la TCC-T ___.|se solapan|se excluyen|incluyen el cero",
      "Los efectos de Hoppen et al. (2025) se calcularon frente a controles ___.|pasivos|activos|históricos",
      "La recomendación de primera línea para el EMDR en menores procede de la ___.|ISTSS|NICE|Cochrane",
      "El abandono en los ensayos con menores fue ___ que en los controles.|igual|mucho mayor|mucho menor"
    ],
    tf: [
      "En menores, el EMDR tiene más respaldo que la TCC centrada en el trauma.|F|Es la TCC-T la que tiene más respaldo: 52 de los 70 ensayos de Hoppen et al. (2025) eran de esa terapia.",
      "Que un ensayo no comunique daños no equivale a que no los hubiera.|V",
      "La NICE y la ISTSS coinciden en situar el EMDR como primera línea en menores.|F|Discrepan: la NICE lo reserva a quienes no responden a la TCC-T, y la ISTSS lo recomienda como primera línea.",
      "Los ensayos que enfrentan EMDR y TCC-T en menores no muestran diferencias claras, pero sus muestras son pequeñas.|V"
    ],
    q: [
      "Los padres de una niña de 10 años con TEPT preguntan qué opción tiene más estudios. ¿Qué respuesta es fiel a los datos?|La TCC-T, con el EMDR como alternativa válida|El EMDR, con la TCC-T como segunda opción|Cualquiera, porque está probado que son equivalentes|La TCC-T reúne más ensayos. Elegir EMDR puede depender de disponibilidad, preferencia y respuesta previa.",
      "¿Por qué Hoppen et al. (2025) no permite afirmar que la TCC-T sea superior al EMDR?|Se comparan con controles pasivos y no entre sí|Se incluyeron solo ensayos con adolescentes|Se midieron solo los abandonos del tratamiento|Además, los intervalos se solapan. Son estimaciones frente a un control, no un enfrentamiento directo.",
      "Lofthouse et al. (2026) apuntan a favor de la TCC-T. ¿Qué cautela señala el temario?|La comparación es indirecta y hay pocos ensayos de EMDR|La muestra era de adultos y había pocos ensayos de TCC-T|El resultado se midió solo con cuestionarios de los padres|Solo 8 de los 60 ensayos eran de EMDR, y se midió la proporción que mejora al menos a la mitad.",
      "¿Por qué difieren la NICE y la ISTSS sobre el EMDR en menores?|Ponderan de otro modo cantidad y calidad de ensayos|Una valora el EMDR en adultos y la otra, en menores|Una de las dos cometió un error al contar ensayos|No es que una se equivoque: cada una pondera a su manera los ensayos disponibles."
    ],
    inc: [
      "Sobre los daños en las terapias para menores|La mayoría de los ensayos informó del empeoramiento|Los empeoramientos comunicados fueron raros|Conviene preguntar por los daños y anotarlos|Solo 6 de los 72 ensayos informaron del empeoramiento. Es una cautela seria."
    ],
    seq: [],
    cls: [
      "Lugar del EMDR en menores según cada guía|NICE (2018): tras no responder a la TCC-T; entre 7 y 17 años|ISTSS (2018): primera línea; recomendación fuerte"
    ] },
  { t: "Cuando el trauma se repite",
    tip: "El trauma repetido no excluye el tratamiento centrado en el trauma en menores, pero la precisión sobre cuánto ayuda el EMDR es baja. La exposición al recuerdo fue el componente con efecto propio. En refugiados, EMDR y KIDNET superaron a la espera. No se sabe todavía si los adolescentes necesitan una fase previa de habilidades.",
    v: [
      "KIDNET=Terapia de exposición narrativa adaptada a niños y adolescentes",
      "Li et al. (2026)=Trabajo con 48 estudios sobre menores con trauma repetido",
      "Exposición al recuerdo=Componente con efecto propio en el análisis de Li et al. (2026)",
      "Velu et al. (2026)=Ensayo con menores refugiados que comparó EMDR, KIDNET y espera",
      "MARS=Ensayo sobre añadir o no una fase de habilidades antes del EMDR en adolescentes",
      "STAIR-A=Módulo de habilidades para adolescentes que precede al EMDR en el ensayo MARS",
      "Rentinck et al. (2025)=Programa de seis días con exposición, EMDR y actividad física, sin control",
      "Grupales multimodales=Intervenciones con la estimación mayor, y muy imprecisa, en Li et al. (2026)"
    ],
    g: [
      "En Velu et al. (2026), el EMDR necesitó ___ sesiones que KIDNET.|menos|más|las mismas",
      "En Velu et al. (2026), el abandono con EMDR fue ___ que con KIDNET.|mayor|menor|más tardío",
      "En Li et al. (2026), el intervalo de confianza del EMDR fue ___.|muy ancho|muy estrecho|igual al de la TCC-T",
      "A finales de 2026, del ensayo MARS se conocía ___.|el protocolo|el resultado|el seguimiento",
      "Un dibujo infantil expresa una experiencia, pero no ___ hechos.|acredita|sugiere|representa"
    ],
    tf: [
      "El trauma repetido excluye el tratamiento centrado en el trauma en menores.|F|No lo excluye. Lo que falta es precisión sobre cuánto ayuda el EMDR en ellos.",
      "En Li et al. (2026), trabajar con el recuerdo fue lo que mostró efecto propio.|V",
      "El ensayo MARS demostró que los adolescentes no necesitan una fase previa de habilidades.|F|Sus resultados no se habían localizado a finales de 2026. En adolescentes todavía no se sabe.",
      "En la comparación directa de Velu et al. (2026), solo los síntomas valorados por el clínico favorecieron algo al EMDR.|V"
    ],
    q: [
      "Un programa intensivo informa de un cambio de 1,66 entre antes y después en jóvenes, sin grupo de control. ¿Qué lectura es correcta?|Es una señal de viabilidad, no de eficacia probada|Es un efecto mayor que el de los ensayos con control|Es una prueba de que el EMDR supera a la exposición|Sin control no se separa el tratamiento del paso del tiempo, y esa cifra no se compara con la de un ensayo controlado.",
      "¿Qué balance resume mejor la comparación de Velu et al. (2026)?|El EMDR usó menos sesiones, pero hubo más abandonos|KIDNET usó menos sesiones, pero hubo más abandonos|El EMDR usó menos sesiones y hubo menos abandonos|Las dos terapias superaron a la espera. El abandono con EMDR fue casi el doble que con KIDNET.",
      "Un menor refugiado dibuja soldados y una casa ardiendo. ¿Qué uso del dibujo es correcto?|Como vía de trabajo, sin tomarlo como prueba|Como test que confirma un TEPT por la guerra|Como documento que acredita lo que vivió|El dibujo ayuda a trabajar sin exigir un relato, pero no es prueba de los hechos ni un test diagnóstico.",
      "¿Qué se deduce de un intervalo que va de casi nulo a muy grande, como el del EMDR en Li et al. (2026)?|Que el efecto real se conoce con poca precisión|Que el EMDR carece de efecto en trauma repetido|Que el EMDR es la opción de mayor efecto|El intervalo no incluye el cero, pero es tan ancho que no permite saber cuánto ayuda."
    ],
    inc: [
      "Sobre el trauma repetido en menores|Rolling et al. (2024) compararon EMDR y espera al azar|EMDR y KIDNET superaron a la espera en refugiados|La TCC-T con padres también redujo los síntomas|Rolling et al. (2024) publicaron una serie de casos sin control de adolescentes con TEPT complejo."
    ],
    seq: [],
    cls: [
      "¿Qué diseño tiene cada estudio?|Ensayo aleatorizado: Velu et al. (2026); de Roos et al. (2017)|Sin grupo de control: Rolling et al. (2024); Rentinck et al. (2025); Beer et al. (2026)"
    ] },
  { t: "Disociación en la infancia",
    tip: "La disociación infantil se confunde con la absorción y la fantasía normales. Merecen atención los trances, las amnesias y los cambios bruscos, sobre todo si son frecuentes, interfieren y surgen ante recordatorios. La CDC criba, pero no diagnostica. El primer objetivo es un entorno seguro, y hay que evitar sugerir contenidos.",
    v: [
      "CDC=Cuestionario para cuidadores que criba la disociación infantil",
      "A-DES=Cuestionario de disociación que contesta el propio adolescente",
      "Trance disociativo=Ausencia con falta de respuesta y sin recuerdo posterior",
      "Amnesia que alerta=Olvido de hechos recientes e importantes que otros han presenciado",
      "Juego imaginativo=Conducta normal que eleva la puntuación en la CDC",
      "Crisis de ausencia=Causa médica que hay que descartar ante desconexiones repetidas",
      "Sugestión=Riesgo de crear lo que se busca al insistir en «otras partes»",
      "Manual de Gómez (2012)=Referencia de práctica clínica, que no equivale a pruebas de eficacia"
    ],
    g: [
      "La CDC sirve para ___ la disociación infantil.|cribar|diagnosticar|tratar",
      "La CDC la rellena ___.|un adulto que conoce al niño|el propio niño a solas|un médico tras explorar al niño",
      "Según Diseth y Christie (2005), el primer objetivo es ___.|la seguridad del entorno|la integración del recuerdo|la reducción del juego",
      "Las ausencias repetidas requieren una valoración ___.|médica|judicial|escolar",
      "Al explorar la disociación infantil se pregunta de forma ___.|abierta|insistente|dirigida"
    ],
    tf: [
      "Tener un amigo imaginario es, por sí mismo, un síntoma disociativo.|F|Es normal si el niño lo maneja como un juego. Obliga a explorar más si le da miedo o le «obliga» a hacer cosas.",
      "Una puntuación alta en la CDC de un niño muy fantasioso puede no significar nada clínico.|V",
      "Conviene poner nombre a las posibles partes internas del niño para que se sienta comprendido.|F|Nombrar supuestos personajes internos puede crear lo que se busca. Se anota lo que el niño dice con sus palabras.",
      "Con el entorno protegido, el procesamiento se adapta con tandas cortas y vuelta frecuente al presente.|V"
    ],
    q: [
      "Nora, de 7 años, «se apaga» en clase cuando un adulto levanta la voz. Se han descartado crisis epilépticas. ¿Por dónde empieza el plan?|Por acordar con el aula una señal y no gritar|Por procesar el recuerdo que causa los episodios|Por confirmar el diagnóstico con la CDC|Primero se reducen los disparadores del entorno. El procesamiento se plantea después, con supervisión especializada.",
      "¿Qué observación obliga a explorar más una posible disociación?|No responde y no recuerda ese rato|Vuelve al llamarlo y sabe dónde estaba|Olvida solo lo que le traería un castigo|Volver al llamarlo sugiere distracción, y olvidar solo lo que trae un castigo, evitación o vergüenza.",
      "Una niña de 5 años muy imaginativa puntúa alto en la CDC. ¿Qué procede?|Explorar más antes de concluir|Diagnosticar un trastorno disociativo|Descartar la disociación por su edad|La fantasía normal eleva la puntuación. El cuestionario criba y no permite diagnosticar.",
      "¿Por qué no conviene quitar a un niño su defensa disociativa si el peligro continúa?|Porque le sirve para soportar lo que sigue ocurriendo|Porque se perdería la información útil para el juicio|Porque dejaría de puntuar en los cuestionarios|Eliminar la defensa sin cambiar la situación no lo ayuda. La seguridad del entorno es el primer objetivo."
    ],
    inc: [
      "Sobre la evaluación de la disociación infantil|La CDC la contesta el propio adolescente|La falta de sueño puede explicar algunas ausencias|Las señales pesan más si aparecen en varios contextos|La CDC la rellena un adulto que conoce bien al niño. En adolescentes se usa la A-DES."
    ],
    seq: [],
    cls: [
      "¿Imaginación o motivo para explorar más?|Más probable imaginación o distracción: vuelve al llamarlo; disfruta con su amigo imaginario|Obliga a explorar más: no recuerda el rato; olvida hechos agradables; su amigo imaginario le da miedo"
    ] },
  { t: "Familia, escuela y protección",
    tip: "La protección es la condición de todo lo demás. En España, la LOPIVI obliga a comunicar los indicios de violencia, y en ciertos profesionales ese deber es cualificado. Se comunica la sospecha fundada, no la certeza. Un juicio pendiente no obliga a aplazar la ayuda, pero sí a documentar y a no dirigir el relato.",
    v: [
      "LOPIVI=Ley Orgánica 8/2021 de protección integral a la infancia frente a la violencia",
      "Deber cualificado=Mayor obligación de comunicar la violencia para ciertos profesionales",
      "Sospecha fundada=Lo que basta para comunicar, sin necesidad de certeza",
      "TCC-T con padres=Tratamiento del trauma que incluye a los cuidadores no agresores",
      "Mínimo necesario=Límite de la información que se comparte con la escuela",
      "Persona de referencia=Adulto de la escuela al que el niño puede acudir si se desborda",
      "Relato dirigido=Preguntas cerradas o repetidas que pueden contaminar un testimonio",
      "Lobregt-van Buuren (2019)=Estudio de EMDR en autismo con adultos, sin asignación aleatoria"
    ],
    g: [
      "La LOPIVI obliga ___ a comunicar los indicios de violencia contra un menor.|a cualquier persona|solo a los sanitarios|solo a los docentes",
      "Investigar los indicios de violencia corresponde a ___.|las autoridades competentes|el terapeuta del niño|el tutor del colegio",
      "Ante un peligro inmediato para el menor se llama ___.|al 112|al colegio|al abogado",
      "Con discapacidad intelectual, el tratamiento se ___.|adapta|descarta|abrevia",
      "Ante un juicio pendiente, lo que dice el niño de forma espontánea se documenta de forma ___.|literal|resumida|interpretada"
    ],
    tf: [
      "Hace falta tener certeza del maltrato antes de comunicarlo.|F|Se comunica la sospecha fundada. Investigar corresponde a los servicios sociales, la fiscalía o el juzgado.",
      "Si hay un juicio pendiente, hay que aplazar el tratamiento del niño hasta la sentencia.|F|No se niega la ayuda por sistema. Se consulta con los responsables jurídicos, se documenta y no se dirige el relato.",
      "El secreto profesional no impide comunicar un riesgo para el menor.|V",
      "Informar a un superior no agota el deber propio de comunicar.|V"
    ],
    q: [
      "Mateo, de 10 años, dice de pasada que «el novio de mamá» le pega. ¿Qué debe hacer ese día el psicólogo?|Anotar sus palabras y comunicar los indicios|Interrogarlo a fondo hasta aclarar los hechos|Avisar al presunto agresor para contrastarlo|No se interroga ni se empieza a procesar, y no se avisa al presunto agresor. Ese día la intervención es protegerlo.",
      "La tutora pregunta qué le pasó a un alumno que se asusta con los gritos. ¿Qué se le cuenta?|Que los gritos lo asustan y qué pautas ayudan|La historia completa, para que comprenda su conducta|Nada, porque la escuela queda fuera del plan|Se comparte lo mínimo necesario: pautas, no el relato.",
      "Un joven con discapacidad intelectual tiene TEPT. ¿Qué recomienda la revisión de Schipper-Eindhoven et al. (2023)?|Simplificar los pasos e incluir apoyos|Descartar el trabajo con el recuerdo|Tratar solo a las personas de apoyo|También recomienda ajustar el lenguaje e ir más despacio. La discapacidad no es motivo para descartar el tratamiento.",
      "En un caso con declaración judicial pendiente, ¿qué uso del EMDR es siempre inadecuado?|Emplearlo para averiguar los hechos|Emplearlo tras consultar con el juzgado|Emplearlo registrando cada sesión|El EMDR no es una técnica para recuperar recuerdos ni para investigar lo ocurrido."
    ],
    inc: [
      "Sobre la comunicación de indicios de violencia|Se espera a que la confirme otro profesional|Se deja constancia escrita de lo comunicado|Se dirige a la autoridad competente|Se comunica de forma inmediata a la autoridad competente. Esperar confirmación deja al menor en riesgo."
    ],
    seq: [
      "Actuación cuando un niño revela en consulta que le pegan en casa|Anotar sus palabras exactas>Explicarle que hay que pedir ayuda a otros adultos>Comunicarlo ese mismo día>Valorar con los servicios competentes si puede volver a casa>Tratar el recuerdo más adelante"
    ],
    cls: [
      "¿Error frecuente o respuesta adecuada?|Error frecuente: esperar a tener pruebas; aplazar toda ayuda por un juicio; contar la historia a la escuela|Respuesta adecuada: comunicar y proteger; documentar sin dirigir; compartir solo pautas"
    ] }
] },
{ n: 16, t: "Variantes, otros usos y seguridad", cap: 6, pir: "baja", mods: [
  { t: "EMDR 2.0, Flash y formatos intensivos",
    tip: "El EMDR 2.0 busca activar más el recuerdo y cargar más la memoria de trabajo. Flash reduce al mínimo el contacto con él. Sus comparaciones con el EMDR usaron muestras no clínicas. Los formatos intensivos cambian el calendario, no la técnica. Las tres novedades están por debajo del protocolo estándar en la escalera de la evidencia.",
    v: [
      "EMDR 2.0=Variante que activa más el recuerdo y carga más la memoria de trabajo",
      "Técnica Flash=Atender a una imagen agradable con un contacto mínimo con el recuerdo",
      "Formato intensivo=Tratamiento concentrado en pocos días o semanas, con sesiones muy frecuentes",
      "Muestra no clínica=Participantes sin diagnóstico, cuyos datos no se trasladan sin más a pacientes",
      "Matthijssen y de Jongh=Autores que desarrollaron el EMDR 2.0",
      "Manfield=Autor al que se asocia la técnica Flash",
      "ENHANCE=Ensayo con pacientes que compara EMDR, EMDR 2.0 y Flash",
      "Oprel et al. (2021)=Ensayo en el que la exposición intensificada mejoró antes, pero no más"
    ],
    g: [
      "El EMDR 2.0 parte de la hipótesis de ___.|la memoria de trabajo|la sincronía hemisférica|la respuesta de orientación",
      "En Matthijssen et al. (2021), la diferencia a favor del EMDR 2.0 estuvo en el número de ___.|tandas|sesiones|abandonos",
      "Los formatos intensivos cambian ___ del tratamiento.|el calendario|el mecanismo|el recuerdo diana",
      "En la técnica Flash, la persona atiende sobre todo a una imagen ___.|agradable|temida|neutra",
      "El estudio de Manfield et al. (2023) con Flash no tenía ___.|grupo de control|muestra amplia|medida inmediata"
    ],
    tf: [
      "En su ensayo de 2021, el EMDR 2.0 redujo el tiempo total de tratamiento frente al EMDR.|F|No hubo diferencias ni en el resultado ni en el tiempo total. Solo hicieron falta menos tandas.",
      "La técnica Flash resultó más agradable que un EMDR abreviado en una muestra no clínica.|V",
      "Está probado que el formato intensivo reduce el abandono frente al semanal.|F|Los datos no proceden de comparaciones aleatorizadas entre formatos. Quizá acudan personas más motivadas.",
      "Añadir una clave visual para activar más el recuerdo no mejoró el efecto en un estudio de laboratorio.|V"
    ],
    q: [
      "Una paciente con TEPT mejora y tolera bien el EMDR estándar, pero ha leído que el EMDR 2.0 es más moderno. ¿Qué es lo razonable?|Seguir con el protocolo que funciona|Cambiar para ahorrar sesiones|Alternar las dos versiones cada semana|La pregunta útil es qué problema resuelve la variante. Si el estándar va bien, no hay motivo para cambiarlo.",
      "¿En qué se oponen la técnica Flash y el EMDR 2.0?|En el grado de contacto con el recuerdo|En la duración prevista para cada sesión|En el tipo de paciente al que excluyen|El EMDR 2.0 busca activar más el recuerdo. En Flash, la persona apenas entra en contacto con él.",
      "Sciarrino et al. (2020) hallaron una mejoría grande con tratamientos intensivos. ¿Qué cautela procede?|Se refiere a terapias del trauma en general|Se refiere solo a personas sin diagnóstico|Se refiere solo a la técnica Flash|No es un dato exclusivo del EMDR, ni procede de comparaciones aleatorizadas entre formato intensivo y semanal.",
      "¿Qué falta para poder proponer Flash como sustituto del EMDR en el TEPT?|Ensayos amplios con pacientes y seguimiento|Estudios que muestren alivio inmediato|Muestras no clínicas de mayor tamaño|El alivio inmediato ya se ha descrito, pero sin control. Faltan ensayos amplios con pacientes."
    ],
    inc: [
      "Sobre las variantes del EMDR|Flash ha demostrado sustituir al EMDR en el TEPT|El EMDR 2.0 se comparó en personas sin diagnóstico|Los resultados de ENHANCE no se habían localizado|Flash no sustituye al EMDR en el TEPT: faltan ensayos amplios con pacientes y seguimiento."
    ],
    seq: [],
    cls: [
      "¿Qué propone cada novedad?|EMDR 2.0: activar más el recuerdo; cargar la memoria de trabajo|Flash: imagen agradable; contacto mínimo con el recuerdo|Intensivo: varias sesiones por semana; cambia el calendario"
    ] },
  { t: "EMDR en línea",
    tip: "El EMDR en línea es viable y sus resultados parecen comparables a los presenciales, pero la equivalencia no está demostrada, porque los estudios que comparan ambas modalidades no fueron aleatorizados. Lo que depende del terapeuta es preparar bien la sesión: ubicación, contacto de emergencia, intimidad, cortes de conexión y cierre.",
    v: [
      "EMDR en línea=Aplicación por videollamada, viable y de resultados en apariencia comparables",
      "Strelchuk et al. (2023)=Comparación no aleatorizada de atención en persona y por videollamada",
      "Fairbanks et al. (2026)=Revisión retrospectiva con veteranos atendidos en las dos modalidades",
      "Lenferink, Meyerbröker y Boelen (2020)=Revisión del EMDR en línea que halló un solo ensayo, sin control",
      "Contacto de emergencia=Persona a la que llamar y que sabe que cumple esa función",
      "Plan ante un corte=Acuerdo sobre quién llama, a qué número y en cuánto tiempo",
      "Intimidad en la sesión=Habitación cerrada, auriculares y nadie escuchando",
      "Autoestimulación pactada=Toques que la propia persona se da, probados antes de usarlos"
    ],
    g: [
      "La equivalencia entre el EMDR en línea y el presencial está ___.|sin demostrar|demostrada|descartada",
      "En cada sesión en línea se confirma ___ de la persona.|la dirección exacta|el diagnóstico|la medicación",
      "En Fairbanks et al. (2026), la mejoría fue mayor ___.|en persona|en línea|en grupo",
      "La disociación intensa inclina la balanza hacia la atención ___.|presencial|en línea|telefónica",
      "Las recomendaciones sobre a quién atender en línea son ___.|criterio clínico|resultado de ensayos|norma legal"
    ],
    tf: [
      "Los estudios que comparan EMDR en línea y presencial repartieron a los pacientes al azar.|F|Ni Strelchuk et al. (2023) ni Fairbanks et al. (2026) asignaron al azar, así que los grupos podían diferir desde el inicio.",
      "La videollamada puede poner en peligro a quien convive con la persona que la maltrata.|V",
      "En Fairbanks et al. (2026), el formato en línea tuvo peor finalización que el presencial.|F|La mejoría fue algo mayor en persona, pero no hubo diferencias en la finalización.",
      "En línea se pregunta más, porque un fallo de imagen puede confundirse con un congelamiento de la persona.|V"
    ],
    q: [
      "Lucía se conecta desde el coche porque en casa no tiene intimidad. Tras una tanda se queda callada y mira a un lado. ¿Qué hace el terapeuta?|Para, la orienta y cierra con calma|Sigue la tanda para no cortar el proceso|Cuelga y le propone otra fecha|Se comprueba la orientación y se cierra con calma. Después se revisa el encuadre, porque el lugar no era adecuado.",
      "Strelchuk et al. (2023) hallaron resultados similares en persona y en línea. ¿Por qué no prueba equivalencia?|Los grupos podían diferir desde el principio|Los pacientes en línea abandonaron en masa|Las medidas se tomaron solo en persona|Sin aleatorización, quizá se ofreció la opción en línea a quienes estaban mejor o tenían más apoyo.",
      "Una persona con riesgo suicida agudo pide EMDR por videollamada. ¿Qué orientación es la adecuada?|Valorar atención presencial u otra ayuda|Aceptar, si dispone de auriculares y cámara|Aceptar, si firma antes un consentimiento|El riesgo agudo inclina la balanza hacia la atención presencial o hacia otro tipo de ayuda.",
      "¿Qué conviene prever para después de una sesión en línea?|Un rato sin obligaciones|Una reunión de trabajo|Un relato escrito del trauma|Se evita saltar a otra tarea exigente nada más terminar."
    ],
    inc: [
      "Sobre la preparación de una sesión en línea|Basta con conocer la dirección habitual de la persona|El contacto de emergencia debe saber que lo es|La estimulación se prueba antes de usarla|La dirección exacta se confirma en cada sesión, porque la persona puede conectarse desde otro lugar."
    ],
    seq: [],
    cls: [
      "¿Qué se sabe y qué falta en el EMDR en línea?|Apoyado por los datos: es viable; resultados en apariencia comparables|Sin demostrar: equivalencia con el presencial; igual seguridad en cualquier paciente"
    ] },
  { t: "Más allá del TEPT",
    tip: "El apoyo sólido del EMDR se limita al TEPT. Es prometedor en el TEPT con psicosis, los trastornos de la personalidad y la depresión, y preliminar o sin ventaja demostrada en el resto. Se trata el TEPT de una persona con psicosis, no la psicosis. No hallar diferencias no prueba equivalencia, y una variable secundaria no salva una principal negativa.",
    v: [
      "Variable principal=Resultado elegido de antemano para juzgar si el tratamiento funciona",
      "Equivalencia=Conclusión que exige muestras suficientes, más allá de no hallar diferencias",
      "RE.PROCESS=Ensayo sobre TEPT con psicosis que comparó tres terapias con la lista de espera",
      "Hogg et al. (2024)=Ensayo en trastorno bipolar en el que el EMDR no redujo las recaídas",
      "Seok et al. (2025)=Revisión en adicciones con efecto en el ansia y no en la gravedad",
      "Ostacoli et al. (2018)=Ensayo en depresión recurrente que comparó EMDR y TCC",
      "Marsden et al. (2018)=Ensayo en TOC con 55 personas, sin diferencias con la TCC",
      "Resultado secundario=Medida distinta de la principal, cuya mejoría no compensa un fracaso en esta"
    ],
    g: [
      "En el TEPT con psicosis, el EMDR mejoró ___, sin efecto en la psicosis.|el TEPT|los delirios|las alucinaciones",
      "El tratamiento de elección del TOC sigue siendo ___.|la exposición con prevención de respuesta|el EMDR con estimulación visual|la reestructuración de recuerdos",
      "En las adicciones, el EMDR mostró efecto en ___.|el ansia de consumo|la gravedad de la adicción|el diagnóstico",
      "En Hogg et al. (2024), la mejoría de la depresión era un resultado ___.|secundario|principal|adverso",
      "En dolor crónico, el EMDR se consideró prometedor e ___.|insuficiente|ineficaz|indicado"
    ],
    tf: [
      "El ensayo de Marsden et al. (2018) demuestra que el EMDR equivale a la TCC en el TOC.|F|No hallar diferencias en 55 personas no demuestra equivalencia. Hace falta una muestra suficiente.",
      "En van den Berg et al. (2015), exposición prolongada y EMDR superaron a la espera en personas con psicosis.|V",
      "Detrás de cualquier problema psicológico hay un trauma, y por eso el EMDR es la mejor opción.|F|No todo problema tiene un trauma en su origen, y el apoyo sólido del EMDR se limita al TEPT.",
      "En el trastorno bipolar, el EMDR no aumentó las recaídas ni los abandonos.|V"
    ],
    q: [
      "Un folleto dice que el EMDR «cura la depresión mejor que la TCC» citando un 71 % de remisión frente a un 48,7 %. ¿Qué falla?|La diferencia no fue estadísticamente significativa|La muestra era de personas sin diagnóstico clínico|El 71 % correspondía al grupo tratado con TCC|Con 66 personas analizadas, Ostacoli et al. (2018) no prueban superioridad, y tampoco equivalencia.",
      "Un paciente con psicosis y TEPT pregunta si puede tratarse el trauma. ¿Qué dicen los ensayos?|Que la psicosis no impide tratar el TEPT|Que antes debe remitir del todo la psicosis|Que el EMDR trata también los síntomas psicóticos|La psicosis no excluye el tratamiento del TEPT. En RE.PROCESS no hubo efecto en la propia psicosis.",
      "Un paciente con TOC sin TEPT pide EMDR. ¿Qué información se le debe dar?|Que hay un tratamiento con más apoyo para su problema|Que ambos tratamientos han resultado equivalentes en el TOC|Que el EMDR elimina el trauma que origina sus obsesiones|Se le habla de la exposición con prevención de respuesta, que sigue siendo el tratamiento de elección.",
      "¿Por qué el hallazgo de Seok et al. (2025) sobre el ansia no basta para recomendar EMDR en adicciones?|Desear menos no es consumir menos|El ansia empeoró al terminar|Solo se estudió a menores de edad|No hubo efecto significativo en la gravedad de la adicción, y los estudios eran de calidad generalmente baja."
    ],
    inc: [
      "Sobre los usos del EMDR fuera del TEPT|En el trastorno bipolar redujo las recaídas|En los trastornos de la personalidad superó a la espera|En la depresión el efecto baja frente a controles activos|En Hogg et al. (2024) no redujo las recaídas, que eran la variable principal, aunque tampoco las aumentó."
    ],
    seq: [],
    cls: [
      "¿Cuánto apoyo tiene cada uso del EMDR?|Bien apoyado: TEPT en adultos; TEPT en menores|Prometedor, con ensayos: TEPT con psicosis; trastornos de la personalidad; depresión|Preliminar o sin ventaja demostrada: adicciones; dolor crónico; recaídas en el trastorno bipolar"
    ] },
  { t: "Seguridad y práctica honesta",
    tip: "«Seguro» no significa «sin riesgo», y lo que no se pregunta no se ve. Conviene preguntar en cada sesión por empeoramiento, autolesión, sueño y disociación. El EMDR no sirve para recuperar recuerdos. Cuando un tratamiento se atasca, lo primero es revisar la hipótesis del caso, no sumar la técnica de moda.",
    v: [
      "Acontecimiento adverso=Suceso perjudicial durante un tratamiento, lo cause este o no",
      "Recuperación de recuerdos=Búsqueda de contenidos supuestamente ocultos, ajena a la función del EMDR",
      "Indicación=Qué problema se trata y en qué peldaño de la evidencia está",
      "Alternativa=Tratamiento con más apoyo que la persona debe conocer",
      "Consentimiento informado=La persona entiende qué es adaptación y qué es protocolo estudiado",
      "Plan B=Qué se hará si no hay mejoría y cuándo se decidirá",
      "Radcliffe y Patihis (2025)=Encuesta británica sobre ideas controvertidas acerca de la memoria",
      "Competencia=Tener la formación y la supervisión necesarias para el caso"
    ],
    g: [
      "Si la persona tiene epilepsia, la precaución indicada es ___.|coordinarse con su médico|suspender su medicación|descartar todo tratamiento",
      "Con problemas oculares se recurre a otra ___.|modalidad de estimulación|hipótesis del caso|variable principal",
      "Sobre el EMDR en el embarazo, los datos son ___.|limitados|concluyentes|desfavorables",
      "Las preguntas sobre empeoramiento y autolesión se hacen ___.|en cada sesión|al dar el alta|si la persona lo pide",
      "Ante una amenaza actual, primero se actúa sobre ___.|la protección|el recuerdo|la creencia negativa"
    ],
    tf: [
      "El EMDR sirve para recuperar recuerdos reprimidos cuando el tratamiento se bloquea.|F|No es una técnica para recuperar recuerdos. No se sugiere que «debe de haber algo» oculto.",
      "En la psicosis hubo menos exacerbaciones con las terapias centradas en el trauma que en la lista de espera.|V",
      "Un acontecimiento adverso es, por definición, un daño causado por el tratamiento.|F|Es un suceso perjudicial ocurrido durante el tratamiento, lo haya causado este o no.",
      "Son pocos los estudios de EMDR que miden los daños de forma sistemática.|V"
    ],
    q: [
      "Ramiro tiene un problema con el alcohol y pide Flash porque ha visto un vídeo. ¿Qué respuesta es la más honesta?|Proponerle un tratamiento específico y evaluar si hay TEPT|Aplicarle Flash, porque resulta más agradable que el EMDR|Negarle cualquier ayuda mientras siga consumiendo alcohol|Flash no está probada para la adicción. Hace falta un tratamiento específico y valorar el riesgo de abstinencia.",
      "Un terapeuta acuerda al empezar qué hará si no hay mejoría y en qué fecha lo decidirá. ¿Qué punto de la lista de comprobación cumple?|El plan B|La indicación|La competencia|La indicación pregunta qué se trata y con qué apoyo, y la competencia, si hay formación y supervisión.",
      "Durante una tanda surge una imagen de abuso que la persona no recordaba. ¿Qué actitud es la correcta?|No tomarla como un hecho probado|Confirmarla con preguntas dirigidas|Darla por falsa ante la persona|Las imágenes que surgen no se interpretan como hechos probados ni se exploran con preguntas dirigidas.",
      "Una mujer embarazada con TEPT pregunta por el EMDR. ¿Qué precaución general recoge el temario?|Informar de que hay pocos datos y decidir juntos|Aplazar siempre el tratamiento hasta después del parto|Asegurarle que está probado que no hay ningún riesgo|No se conocen daños, pero los datos son limitados. Se informa y se decide de forma compartida."
    ],
    inc: [
      "Sobre la seguridad del EMDR|«Seguro» equivale a «sin riesgo» si hay ensayos|El riesgo suicida agudo exige atender antes la seguridad|Con consumo activo se valora qué función cumple|«Seguro» no significa «sin riesgo», y muchos ensayos no informan de los daños."
    ],
    seq: [],
    cls: [
      "¿Práctica honesta o error?|Práctica honesta: informar de alternativas; registrar los daños; fijar un plan B|Error: sumar la técnica de moda; preguntar de forma dirigida; dar por probadas las imágenes"
    ] }
] }
);

SP.register(window.COURSE);
})({});
