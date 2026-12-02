(function(window){
// SAIMAP Psicología · Intervención y Tratamientos Psicológicos
// Contenido alineado con el temario SAIMAP «Intervención y Tratamientos Psicológicos» (v1.0, noviembre de 2026).
window.COURSE = {
  id: "intervencion",
  title: "Intervención y Tratamientos Psicológicos",
  short: "Intervención",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Intervencion-y-Tratamientos-Psicologicos_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Qué es una psicoterapia y cómo ha llegado hasta hoy", from: 1, to: 2 },
    { n: 2, t: "La relación que ayuda: alianza, habilidades y motivación", from: 3, to: 6 },
    { n: 3, t: "Las grandes tradiciones de la psicoterapia", from: 7, to: 11 },
    { n: 4, t: "La psicoterapia contemporánea: aceptación, tecnología e integración", from: 12, to: 14 },
    { n: 5, t: "¿Qué funciona y cómo lo sabemos? La psicoterapia a examen", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Intervención · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Qué es la psicoterapia y de dónde viene", cap: 1, pir: "baja", mods: [
  { t: "Psicoterapia, intervención y tratamiento: definiciones",
    tip: "En un texto técnico se separan tres términos. La intervención psicológica es el más amplio e incluye prevención, promoción de la salud y tratamiento. El tratamiento psicológico se dirige a un problema definido, y la psicoterapia es el tratamiento que se apoya en la relación y la comunicación con un profesional. La práctica basada en la evidencia (APA, 2006) integra investigación, pericia clínica y características del paciente.",
    v: [
      "Psicoterapia=Etimológicamente, «tratamiento de la psique»",
      "Intervención psicológica=Término más amplio, que incluye prevención, promoción de la salud y tratamiento",
      "Tratamiento psicológico=Actuación dirigida a un problema o trastorno definido",
      "Relación de influencia curativa=Definición de psicoterapia de Frank y Frank (1991/1993)",
      "Práctica basada en la evidencia=Integración de investigación, pericia clínica y características del paciente",
      "Pericia clínica=Capacidad de evaluar, formular el caso, crear la relación y ajustar el tratamiento",
      "APA (2006)=Definió la práctica clínica guiada por la evidencia como integración de tres fuentes",
      "Marco profesional=Encuadre, normas éticas, acuerdo sobre metas y duración aproximada"
    ],
    g: [
      "Un programa en institutos para reducir el consumo de alcohol se considera ___.|intervención psicológica|tratamiento psicológico|psicoterapia breve",
      "Lo que distingue a la psicóloga de la amiga de Marta es la formación, el método y la ___ profesional.|responsabilidad|reputación|experiencia",
      "La exposición gradual para una fobia a conducir por autopista ilustra el término ___.|tratamiento psicológico|intervención comunitaria|promoción de la salud",
      "La práctica basada en la evidencia no equivale a aplicar un ___ de forma mecánica.|manual|diagnóstico|cuestionario",
      "Los criterios diagnósticos no se estudian en esta asignatura, sino en ___.|Psicopatología|Personalidad|Aprendizaje"
    ],
    tf: [
      "La intervención psicológica es un término más restringido que el de tratamiento psicológico.|F|Es al revés: la intervención es el término más amplio e incluye la prevención y la promoción de la salud.",
      "La definición de Frank y Frank describe la estructura de la situación terapéutica, no la técnica empleada.|V",
      "Según la APA (2006), la práctica basada en la evidencia autoriza a cada terapeuta a seguir solo su criterio clínico.|F|Integra la pericia clínica con la mejor investigación y con las características del paciente.",
      "La cultura y las preferencias del paciente forman parte de la práctica basada en la evidencia.|V"
    ],
    q: [
      "Marta consulta por insomnio. A diferencia de su amiga, la psicóloga evalúa el problema y comparte una explicación basada en un modelo. ¿Qué la distingue sobre todo?|El método y la responsabilidad profesional|La calidez y el apoyo emocional ofrecidos|La disposición a escuchar sin interrumpir|La amiga puede ser incluso más cálida. La diferencia está en la formación, el método y la responsabilidad profesional.",
      "¿Qué tres fuentes integra la práctica basada en la evidencia según la APA (2006)?|Investigación, pericia y paciente|Ensayos, guías y manuales|Técnica, alianza y expectativas|La mejor investigación disponible, la pericia clínica y las características, cultura y preferencias del paciente.",
      "Unas sesiones semanales con una persona que no sale de un duelo, apoyadas en la relación con la profesional, son…|psicoterapia|prevención|promoción|La psicoterapia es el tratamiento que se apoya en la relación y la comunicación con un profesional.",
      "¿En qué asignatura se estudian la formulación clínica y los tratamientos detallados de cada trastorno?|Psicología Clínica|Psicopatología|Personalidad|Esta asignatura mira la psicoterapia por modelos y evidencia general. Psicopatología se ocupa de los criterios diagnósticos."
    ],
    inc: [
      "Sobre la práctica basada en la evidencia|Consiste en aplicar un manual de forma mecánica|Incluye la pericia clínica del profesional|Tiene en cuenta las preferencias del paciente|Evita dos extremos: ni aplicar un manual de forma mecánica ni que cada terapeuta haga lo que le parezca."
    ],
    seq: [],
    cls: [
      "Término|Intervención psicológica: prevención; promoción de la salud; programa en institutos|Tratamiento psicológico: problema definido; exposición para una fobia|Psicoterapia: relación con un profesional; sesiones por un duelo"
    ] },
  { t: "Los ingredientes de toda curación: el modelo de Frank",
    tip: "Frank y Frank (1991/1993) proponen que toda forma de curación comparte cuatro elementos: una relación de confianza con carga emocional, un entorno de curación, un esquema explicativo o «mito» y un ritual. Su núcleo es la remoralización frente a la desmoralización. El modelo explica los factores comunes, pero no implica que todas las técnicas sean intercambiables. El 40/30/15/15 de Lambert es solo una estimación.",
    v: [
      "Persuasion and Healing=Obra de Frank y Frank sobre lo común a toda forma de curación",
      "Entorno de curación=Lugar reconocido socialmente como destinado a ayudar",
      "Esquema racional=Relato compartido que da sentido al malestar y a cómo aliviarlo",
      "Ritual=Procedimiento derivado del esquema que exige la participación de ambas partes",
      "Desmoralización=Sentirse incapaz de afrontar los síntomas y sin esperanza de mejorar",
      "Remoralización=Recuperar la expectativa de mejoría y la sensación de poder hacer algo",
      "Modelo contextual=Propuesta de Wampold e Imel (2015) que da mucho peso a relación y expectativas",
      "Factores comunes=Elementos como la relación, la explicación compartida y las expectativas"
    ],
    g: [
      "En el modelo de Frank, la palabra «mito» no es ___.|peyorativa|necesaria|compartida",
      "Según Frank, el primer efecto de cualquier ayuda eficaz sería la ___.|remoralización|remediación|rehabilitación",
      "Para resultar útil, el esquema explicativo no tiene por qué ser ___.|verdadero|compartido|aceptado",
      "El modelo ___ de Wampold e Imel da mucho peso a la relación y a las expectativas.|contextual|específico|integrador",
      "Para la postura integradora, factores comunes e ingredientes específicos se ___.|complementan|excluyen|anulan"
    ],
    tf: [
      "Según Frank, la mayoría de las personas consulta solo por la intensidad de sus síntomas.|F|Consulta sobre todo porque se siente incapaz de afrontarlos y ha perdido la esperanza: la desmoralización.",
      "El modelo de Frank implica que todas las técnicas psicoterapéuticas son intercambiables.|F|Explica los factores comunes, pero no implica que las técnicas sean intercambiables ni que el esquema dé igual.",
      "El reparto 40/30/15/15 de Lambert (1992) es una estimación razonada, no el resultado de un análisis estadístico.|V",
      "En el modelo de Frank, el ritual exige la participación activa de ambas partes.|V"
    ],
    q: [
      "Un joven con pánico aprende con su psicóloga que interpreta de forma catastrófica sus sensaciones y que evitarlas mantiene el miedo. ¿Qué elemento de Frank es esta explicación?|El esquema explicativo|El ritual compartido|El entorno de curación|La explicación del malestar es el esquema o «mito». El ritual sería la exposición y el registro de pensamientos.",
      "¿Qué ocupa el centro del modelo de Frank y Frank?|La expectativa de mejoría|La técnica específica|El diagnóstico preciso|En el núcleo están la expectativa de mejoría y la remoralización de quien consulta.",
      "Un texto afirma que solo el 15 % de la mejoría se debe a las técnicas. ¿Qué conviene responder?|Que es una estimación de Lambert|Que es un dato metaanalítico firme|Que lo demostró Wampold en 2015|El 40/30/15/15 procede de Lambert (1992) y es una estimación razonada, no un análisis estadístico.",
      "¿Qué exige la psicoterapia científica además de los factores comunes?|Esquemas coherentes con la investigación|Un entorno reconocido como de curación|Una relación con carga emocional intensa|Se exige que el esquema sea coherente con la investigación y que el procedimiento haya demostrado eficacia."
    ],
    inc: [
      "Sobre los cuatro elementos de Frank|Una técnica específica por trastorno|Un entorno reconocido como lugar de curación|Un ritual o procedimiento compartido|Frank describe elementos comunes a toda curación, no ingredientes específicos de cada técnica."
    ],
    seq: [],
    cls: [] },
  { t: "De los chamanes a los primeros hospitales",
    tip: "Todas las culturas desarrollaron formas de aliviar el sufrimiento psicológico, y la curación chamánica es un prototipo de los factores comunes. Grecia aportó explicaciones naturales (Hipócrates), el poder de la palabra (Platón) y la catarsis (Aristóteles). En 1409 se fundó en Valencia, por iniciativa del padre Jofré, uno de los primeros hospitales de Europa dedicados a enfermos mentales.",
    v: [
      "Curación chamánica=Prototipo de factores comunes con sanador legitimado y ritual compartido",
      "Teoría humoral=Salud como equilibrio entre sangre, flema, bilis amarilla y bilis negra",
      "Bilis negra=Humor cuyo exceso se asociaba a la melancolía",
      "Epodé=Encantamiento con el que Platón comparó el poder de la palabra",
      "Catarsis=Descarga emocional que produce la tragedia en el espectador",
      "Modelo demonológico=Locura ligada al pecado o la posesión, tratada con exorcismo o penitencia",
      "Joan Gilabert Jofré=Fraile que impulsó en 1409 el hospital de Valencia",
      "Sorolla (1887)=Pintó al padre Jofré protegiendo a un loco"
    ],
    g: [
      "Hipócrates sostuvo que la locura obedecía a causas ___.|naturales|divinas|morales",
      "Aristóteles estudió la ___ como forma de influir en las personas mediante el discurso.|persuasión|catarsis|sugestión",
      "El hospital de Valencia impulsado por el padre Jofré se fundó en ___.|1409|1490|1609",
      "En la Edad Media se crearon hospitales que atendían también a enfermos mentales en el mundo ___.|islámico|griego|romano",
      "La función principal de los primeros hospitales era acoger y ___.|custodiar|curar|investigar"
    ],
    tf: [
      "La curación chamánica reúne los cuatro elementos comunes descritos por Frank.|V",
      "Platón describió la catarsis como la descarga emocional que produce la tragedia.|F|La catarsis la describió Aristóteles. Platón comparó la palabra con un encantamiento (epodé).",
      "Los primeros hospitales para enfermos mentales ya ofrecían tratamientos eficaces y variados.|F|Su función principal era acoger y custodiar, con escasos tratamientos. Su valor fue el cambio de mirada hacia el cuidado.",
      "La psicoterapia moderna se distingue por someter sus explicaciones a prueba empírica.|V"
    ],
    q: [
      "Según la tradición, ¿qué llevó al padre Jofré a promover el hospital de Valencia?|Ver maltratar a un enfermo en la calle|Conocer los hospitales islámicos|Leer los escritos de Hipócrates|Vio cómo un grupo maltrataba en la calle a un hombre con un trastorno mental, escena que pintó Sorolla en 1887.",
      "Un médico griego atribuye la tristeza profunda de un paciente a un exceso de bilis negra. ¿Qué marco aplica?|La teoría humoral|El modelo demonológico|La curación chamánica|Hipócrates asoció el exceso de bilis negra a la melancolía, dentro de una explicación natural.",
      "¿Qué cambia sobre todo de una época a otra en las formas de curación?|El esquema explicativo|La necesidad de relación|La presencia de un sanador|Cambian el esquema (espíritus, humores, pecado, enfermedad) y con él el ritual. La estructura común se mantiene.",
      "¿Qué idea griega llega hasta hoy?|Que expresar las emociones alivia|Que la locura es un castigo divino|Que el pecado causa los trastornos|Llegan tres ideas: el malestar tiene causas comprensibles, la palabra puede curar y expresar las emociones alivia."
    ],
    inc: [
      "Sobre el hospital de Valencia de 1409|Introdujo la hipnosis con los internos|Se considera de los primeros de Europa de su tipo|Se fundó por iniciativa del padre Jofré|No usó hipnosis: es varios siglos anterior a ella y al tratamiento moral."
    ],
    seq: [],
    cls: [
      "Autor griego|Hipócrates: causas naturales; teoría humoral; bilis negra y melancolía|Platón: la palabra como encantamiento; epodé|Aristóteles: catarsis; persuasión"
    ] },
  { t: "Tratamiento moral, hipnosis y nacimiento del psicoanálisis",
    tip: "El tratamiento moral (Pinel, Tuke, Chiarugi) reformó los asilos con trato humanitario, trabajo y orden, precedente de la terapia ambiental. Una comisión atribuyó a la imaginación las curaciones del magnetismo animal de Mesmer. Charcot ligó la hipnosis a la histeria, y Bernheim, a la sugestión. Breuer y Freud (1895) describieron la «cura por la palabra», y Jung y Adler fundaron escuelas propias.",
    v: [
      "Tratamiento moral=Reforma de los asilos basada en trato humanitario, trabajo y orden",
      "Philippe Pinel=Defendió suprimir las cadenas y observar sistemáticamente a los pacientes",
      "William Tuke=Fundador del York Retreat, inspirado en el trato familiar",
      "Vincenzo Chiarugi=Impulsó en Italia normas de trato humanitario en los hospitales",
      "Magnetismo animal=Supuesto fluido curativo de Mesmer, cuyos efectos se atribuyeron a la imaginación",
      "Hippolyte Bernheim=En Nancy, explicó la hipnosis como efecto de la sugestión",
      "Pierre Janet=Estudió la disociación y los procesos subconscientes",
      "Psicología individual=Escuela de Adler centrada en la inferioridad y el interés social"
    ],
    g: [
      "En el tratamiento moral, el adjetivo «moral» tenía un sentido cercano a ___.|psicológico|ético|religioso",
      "Anna O. llamó al procedimiento de Breuer la «cura por la ___».|palabra|hipnosis|sugestión",
      "Breuer y Freud publicaron «Estudios sobre la histeria» en ___.|1895|1885|1905",
      "El inconsciente colectivo y los arquetipos son conceptos de ___.|Jung|Adler|Janet",
      "El tratamiento moral es un precedente de la terapia ___.|ambiental|sistémica|narrativa"
    ],
    tf: [
      "Charcot entendía la hipnosis como un efecto de la sugestión presente también en personas sanas.|F|Esa es la postura de Bernheim (Nancy). Charcot la consideraba un fenómeno propio de la histeria.",
      "Freud abandonó pronto la hipnosis y desarrolló un método propio.|V",
      "El sentimiento de inferioridad y el afán de superioridad son conceptos centrales de Jung.|F|Son de Adler y su psicología individual. Jung propuso el inconsciente colectivo y los arquetipos.",
      "La comisión que estudió el magnetismo animal supuso un reconocimiento temprano del poder de las expectativas.|V"
    ],
    q: [
      "Un médico de finales del siglo XIX sostiene que la hipnosis funciona en cualquier persona por sugestión, no solo en pacientes histéricos. ¿A quién sigue?|A Bernheim|A Charcot|A Mesmer|Bernheim (Nancy) vio la hipnosis como sugestión presente en personas sanas. Charcot (Salpêtrière) la ligaba a la histeria.",
      "¿Qué fundó William Tuke en Inglaterra?|El York Retreat|La Salpêtrière|La escuela de Nancy|El York Retreat se inspiraba en el trato familiar y la vida comunitaria.",
      "¿Por qué se considera el psicoanálisis un punto de inflexión?|Unió teoría y método articulados|Fue el primer uso de la hipnosis|Demostró su eficacia con datos|Por primera vez un tratamiento por la palabra contó con una teoría y un método propios y articulados.",
      "¿Qué preparó el terreno para la terapia de conducta?|La difícil comprobación del psicoanálisis|El éxito clínico del magnetismo animal|La reforma de los asilos de Pinel|La dificultad para someter a prueba las hipótesis psicoanalíticas preparó el terreno para la terapia de conducta."
    ],
    inc: [
      "Sobre las aportaciones de Freud|La inhibición recíproca como base|La asociación libre como método|La transferencia en la relación|La inhibición recíproca es de Wolpe (1958). Freud aportó el inconsciente, la asociación libre, los sueños y la transferencia."
    ],
    seq: [
      "Del magnetismo al psicoanálisis|Magnetismo animal de Mesmer>Lecciones de Charcot en la Salpêtrière>Estudios sobre la histeria (1895)>Escuelas propias de Jung y Adler"
    ],
    cls: [
      "Figura de la hipnosis|Charcot: Salpêtrière; histeria|Bernheim: Nancy; sugestión; personas sanas|Janet: disociación; procesos subconscientes"
    ] }
] },
{ n: 2, t: "Escuelas, olas y corrientes de la psicoterapia", cap: 1, pir: "media", mods: [
  { t: "Del reflejo a la terapia de conducta",
    tip: "La terapia de conducta nació en el laboratorio: la conducta problemática se aprende y puede desaprenderse. Séchenov y Pávlov aportaron el reflejo y el condicionamiento clásico, Watson y Rayner (1920) mostraron la adquisición del miedo y Jones (1924), su eliminación. Skinner añadió el condicionamiento operante, y Wolpe (1958) creó la desensibilización sistemática, basada en la inhibición recíproca.",
    v: [
      "Reflejos del cerebro=Obra de Séchenov (1863) que explicaba la actividad psíquica por reflejos",
      "Condicionamiento clásico=Un estímulo neutro acaba provocando la respuesta de otro al asociarse",
      "Pequeño Albert=Caso de Watson y Rayner (1920) sobre la adquisición del miedo",
      "Caso de Peter=Estudio de Mary Cover Jones (1924) sobre la eliminación del miedo",
      "Descondicionamiento=Eliminar un miedo asociando el estímulo a una experiencia agradable",
      "Condicionamiento operante=La conducta depende de sus consecuencias (Skinner, 1938)",
      "Inhibición recíproca=Una respuesta incompatible con la ansiedad la debilita",
      "Joseph Wolpe=Autor de «Psychotherapy by Reciprocal Inhibition» (1958)"
    ],
    g: [
      "John B. Watson propuso en ___ estudiar solo la conducta observable.|1913|1920|1938",
      "En el caso de Peter, el conejo se acercaba poco a poco al niño mientras ___.|comía|dormía|jugaba",
      "En la desensibilización, Wolpe presentaba la jerarquía de situaciones temidas al paciente ___.|relajado|activado|distraído",
      "La crítica de ___ (1952) a la eficacia de la psicoterapia reforzó la exigencia de comprobación.|Eysenck|Skinner|Wolpe",
      "En el condicionamiento operante, el ___ aumenta la probabilidad de la conducta.|reforzamiento|castigo|reflejo"
    ],
    tf: [
      "Watson y Rayner (1920) mostraron que un miedo puede eliminarse por descondicionamiento.|F|Mostraron su adquisición. La eliminación del miedo es el caso de Peter, de Mary Cover Jones (1924).",
      "El caso de Peter anticipa la lógica de la desensibilización sistemática.|V",
      "Para la terapia de conducta, el problema es el síntoma de un conflicto oculto.|F|El problema es la conducta misma. El foco está en el presente y en las variables que la mantienen.",
      "En «Science and Human Behavior» (1953), Skinner extendió los principios operantes a la conducta humana en general.|V"
    ],
    q: [
      "Una niña se niega a ir al colegio. Desde la terapia de conducta, ¿qué se busca primero?|Qué estímulos y consecuencias la mantienen|Qué conflicto oculto expresa su negativa|Qué recuerdo infantil originó el miedo|Se analizan los estímulos que provocan el miedo y las consecuencias que mantienen la evitación, como quedarse en casa con la tele.",
      "¿En qué se basa la desensibilización sistemática de Wolpe?|En la inhibición recíproca|En el refuerzo negativo|En la extinción operante|Si la relajación, incompatible con la ansiedad, se produce ante el estímulo temido, la ansiedad se debilita.",
      "¿Qué rasgo distinguía a la terapia de conducta del psicoanálisis en los años cincuenta y sesenta?|Técnicas derivadas del laboratorio|Interés por la historia infantil|Uso de la relación como herramienta|Sus procedimientos se derivaban de principios de laboratorio y se ponían a prueba con datos.",
      "¿Qué estudio sobre el miedo sería hoy éticamente inaceptable?|El del pequeño Albert|El del caso de Peter|El de la jerarquía de Wolpe|Asociar una rata blanca con un ruido fuerte para crear un miedo en un niño sería hoy inaceptable."
    ],
    inc: [
      "Sobre las señas de la terapia de conducta|Busca el conflicto inconsciente del síntoma|Se centra en el presente y en lo que mantiene el problema|Plantea objetivos concretos y medibles|El problema es la conducta misma, no el síntoma de un conflicto oculto."
    ],
    seq: [
      "Hitos de la terapia de conducta|Séchenov (1863)>Watson (1913)>Watson y Rayner (1920)>Mary Cover Jones (1924)>Skinner (1938)>Wolpe (1958)"
    ],
    cls: [
      "Estudio del miedo|Adquisición: Watson y Rayner; pequeño Albert; rata blanca y ruido fuerte|Eliminación: Mary Cover Jones; caso de Peter; conejo y comida agradable"
    ] },
  { t: "La revolución cognitiva y la síntesis cognitivo-conductual",
    tip: "Ellis (TREC, desde 1955) y Beck (terapia cognitiva, 1963–1979) pusieron el foco en la cognición y comparten la mediación cognitiva: entre lo que ocurre y lo que se siente está la interpretación. Desde los setenta se combinaron en la TCC, la familia más investigada. Más estudios no equivale a superioridad: en depresión la TCC no es claramente superior a otras psicoterapias (Cuijpers et al., 2023).",
    v: [
      "TREC=Terapia racional emotiva conductual, desarrollada por Ellis desde 1955",
      "Modelo ABC=Las creencias sobre un acontecimiento generan la consecuencia emocional",
      "Creencias irracionales=Ideas rígidas y absolutistas como «debo aprobar siempre»",
      "Triada cognitiva=Visión negativa de uno mismo, del mundo y del futuro",
      "Empirismo colaborativo=Tratar los pensamientos como hipótesis que se ponen a prueba juntos",
      "Mediación cognitiva=La interpretación se sitúa entre lo que ocurre y lo que se siente",
      "Hofmann et al. (2012)=Revisión de metaanálisis con apoyo sólido a la TCC, sobre todo en ansiedad",
      "Cuijpers et al. (2023)=TCC eficaz en depresión, pero no claramente superior a otras terapias"
    ],
    g: [
      "En el modelo ABC, la letra B corresponde a las ___.|creencias|conductas|consecuencias",
      "Beck, Rush, Shaw y Emery publicaron «Cognitive Therapy of Depression» en ___.|1979|1962|1955",
      "Frente al debate directo de Ellis, Beck usaba el descubrimiento ___ y los experimentos conductuales.|guiado|racional|libre",
      "En depresión, la TCC frente a lista de espera o atención habitual obtuvo un g de ___.|0,79|0,28|0,68",
      "La síntesis cognitivo-conductual fue ___ antes que teórica.|práctica|filosófica|conceptual"
    ],
    tf: [
      "Ellis y Beck se formaron inicialmente en el psicoanálisis.|V",
      "Beck tendía a discutir de forma directa y persuasiva las creencias del paciente.|F|Ese estilo es de Ellis. Beck propuso el empirismo colaborativo y el descubrimiento guiado.",
      "Que la TCC sea la familia más investigada demuestra que es superior a las demás psicoterapias.|F|Tener más estudios no equivale a ser mejor: en depresión no es claramente superior a otras psicoterapias.",
      "Los reanálisis cuestionan que el efecto de la TCC haya disminuido con los años.|V"
    ],
    q: [
      "Dos personas suspenden el mismo examen. Una piensa «es un tropiezo» y la otra «no valgo para esto», y reaccionan de forma muy distinta. ¿Qué principio ilustra?|La mediación cognitiva|La inhibición recíproca|El condicionamiento operante|La situación es idéntica. Lo que cambia la emoción y la conducta es la interpretación.",
      "¿A qué problema aplicó Beck inicialmente su terapia cognitiva?|A la depresión|A la ansiedad|Al malestar general|Ellis la dirigía al malestar emocional en general, y Beck, a la depresión.",
      "Un terapeuta propone a su paciente comprobar con un experimento conductual si es cierto que «nadie me habla en las reuniones». ¿Qué estilo sigue?|El de Beck|El de Ellis|El de Wolpe|Tratar el pensamiento como una hipótesis y ponerlo a prueba es el empirismo colaborativo de Beck.",
      "¿Qué ocurre con el efecto de la TCC en depresión en los ensayos con bajo riesgo de sesgo?|Es menor|Es mayor|Desaparece|Cuijpers et al. (2023) hallaron un efecto claro frente a lista de espera, menor en los ensayos con bajo riesgo de sesgo."
    ],
    inc: [
      "Sobre Ellis y Beck|Ellis describió la triada cognitiva|Ellis desarrolló la TREC desde 1955|Beck trabajó con pensamientos automáticos|La triada cognitiva (uno mismo, mundo y futuro) es de Beck. Ellis se centró en las creencias irracionales."
    ],
    seq: [
      "Modelo ABC de Ellis|Acontecimiento (A)>Creencias sobre él (B)>Consecuencia emocional y conductual (C)"
    ],
    cls: [
      "Autor|Ellis: TREC; creencias irracionales; debate directo|Beck: triada cognitiva; distorsiones cognitivas; empirismo colaborativo"
    ] },
  { t: "Las tres olas: una heurística útil y discutida",
    tip: "La terapia conductual y cognitiva suele ordenarse en tres olas: conductual, cognitiva (cambiar el contenido del pensamiento) y contextual (cambiar la relación con él y su función). El término «tercera ola» lo popularizó Hayes (2004). Es una heurística histórica, no una categoría empírica: las olas no se sustituyen, sus fronteras son borrosas y la tercera no supera a la TCC.",
    v: [
      "Tercera ola=Terapias contextuales centradas en la aceptación y la función del pensamiento",
      "Steven Hayes (2004)=Popularizó el término que agrupa las terapias contextuales",
      "Primera ola=Modificar la conducta mediante principios de aprendizaje",
      "Segunda ola=Modificar el contenido de los pensamientos",
      "Heurística histórica=Clasificación útil para ordenar autores y fechas, no categoría empírica",
      "Enfoque transdiagnóstico=Tratamiento de procesos comunes a varios trastornos",
      "Protocolo Unificado=Tratamiento de Barlow equivalente a protocolos específicos, con menos abandonos",
      "Hofmann y Asmundson (2008)=Debatieron si la tercera ola es paradigma nuevo o extensión de la TCC"
    ],
    g: [
      "En la cronología de la tercera ola, la MBCT data de ___.|2002|1993|1999",
      "La terapia cognitiva examina si «soy un fracaso» es cierto, y la ACT ayuda a verlo como un ___ más.|pensamiento|síntoma|recuerdo",
      "La ___, técnica de la primera ola, sigue siendo el componente activo central en fobias, TOC y TEPT.|exposición|relajación|reestructuración",
      "Según Gloster et al. (2020), la ACT es eficaz en muchos problemas, pero en general no ___ a la TCC.|supera|iguala|acompaña",
      "Las intervenciones con mindfulness son ___ a los tratamientos basados en la evidencia (Goldberg et al., 2018).|equivalentes|superiores|inferiores"
    ],
    tf: [
      "Las olas se sustituyen unas a otras, de modo que las técnicas de la primera han quedado superadas.|F|No se sustituyen: la exposición sigue siendo el componente activo central en fobias, TOC y TEPT.",
      "Hay textos que incluyen la terapia de esquemas en la tercera ola y otros que no.|V",
      "La evidencia muestra que la tercera ola es más eficaz que la TCC clásica por ser más moderna.|F|La evidencia indica equivalencia: el mindfulness no difiere de los tratamientos eficaces, y la ACT no supera a la TCC.",
      "La activación conductual figura entre los ejemplos de terapias de la tercera ola.|V"
    ],
    q: [
      "Un paciente piensa «soy un fracaso». Su terapeuta no discute el contenido, sino que le ayuda a notarlo como un pensamiento y a actuar según sus valores. ¿Qué ola representa?|La tercera|La segunda|La primera|Cambiar la relación con el pensamiento y su función es propio de la tercera ola. La segunda examinaría si es cierto.",
      "¿Quién popularizó el término «tercera ola»?|Steven Hayes|Marsha Linehan|Aaron T. Beck|Hayes (2004) lo popularizó para agrupar terapias como ACT, DBT, MBCT y FAP.",
      "¿Qué diferencia halló Goldberg et al. (2018) entre mindfulness y tratamientos basados en la evidencia?|d de −0,004|d de 0,79|d de 0,68|Una diferencia prácticamente nula: las intervenciones con mindfulness son equivalentes.",
      "¿Qué mostró el Protocolo Unificado de Barlow para varios trastornos de ansiedad?|Resultados equivalentes y menos abandonos|Resultados superiores y más abandonos|Resultados inferiores y menos abandonos|Barlow et al. (2017) hallaron resultados equivalentes a los protocolos específicos, con menos abandonos."
    ],
    inc: [
      "Sobre la clasificación en olas|Es una categoría empírica delimitada|Es útil para ordenar autores y fechas|Sus fronteras entre olas son borrosas|Hay consenso en que las olas son una heurística histórica, no categorías empíricas."
    ],
    seq: [
      "De la FAP al Protocolo Unificado|FAP (1991)>DBT (1993)>ACT (1999)>MBCT (2002)>Término de Hayes (2004)>Protocolo Unificado (2017)"
    ],
    cls: [
      "Ola|Primera, conductual: desensibilización sistemática; técnicas operantes|Segunda, cognitiva: TREC; terapia cognitiva de Beck|Tercera, contextual: ACT; DBT; MBCT; FAP"
    ] },
  { t: "Humanismo, sistemas, constructivismo y otras corrientes",
    tip: "Varias corrientes surgieron en paralelo al eje conductual-cognitivo. El humanismo (Rogers, Maslow, Perls, Frankl) dejó como legado la importancia de la relación terapéutica. La sistémica traslada el foco a la familia, y el constructivismo entiende que la realidad se construye, con la externalización de la terapia narrativa. Una corriente teórica no es por sí misma un tratamiento con eficacia demostrada.",
    v: [
      "Tercera fuerza=Nombre del humanismo, que reivindicó la capacidad de crecer y elegir",
      "Logoterapia=Terapia de Frankl centrada en la búsqueda de sentido",
      "Doble vínculo=Hipótesis de Bateson, Jackson, Haley y Weakland (1956)",
      "Von Bertalanffy=Autor de la teoría general de sistemas",
      "Constructos personales=Psicología propuesta por George Kelly en 1955",
      "Construccionismo social=Enfoque desarrollado por Kenneth Gergen",
      "Externalización=Tratar el problema como algo separado de la persona",
      "Psicología positiva=Fortalezas, bienestar y calidad de vida (Seligman y Csikszentmihalyi, 2000)"
    ],
    g: [
      "Carl Rogers creó la terapia centrada en el cliente en ___.|1951|1957|1943",
      "La terapia estructural de Minuchin data de ___.|1974|1956|1990",
      "White y Epston crearon en 1990 la terapia ___.|narrativa|estructural|Gestalt",
      "El apoyo empírico de la corriente transpersonal se considera ___.|mínimo|variable|sólido",
      "La DBT es un ejemplo de práctica ___, que une técnicas conductuales, mindfulness y validación.|integradora|humanista|sistémica"
    ],
    tf: [
      "Ante un adolescente que deja de comer, la pregunta sistémica incluye qué función cumple el síntoma en la familia.|V",
      "Fritz Perls desarrolló la logoterapia, centrada en la búsqueda de sentido.|F|La logoterapia es de Viktor Frankl. Perls desarrolló la terapia Gestalt.",
      "El mayor legado del humanismo es la importancia de la relación terapéutica, hoy aceptada por casi todas las orientaciones.|V",
      "Que una corriente tenga una teoría elaborada basta para considerarla un tratamiento eficaz.|F|Una corriente teórica no es un tratamiento con eficacia demostrada: para saberlo hay que mirar los ensayos."
    ],
    q: [
      "Una terapeuta pregunta a un paciente: «¿Cuándo empezó la Ansiedad a visitarte?». ¿Qué recurso usa?|La externalización|La logoterapia|El doble vínculo|Hablar de «la Ansiedad» como algo que visita a la persona es la externalización de White y Epston.",
      "¿En qué se apoya el enfoque sistémico, junto con la cibernética?|En la teoría general de sistemas|En la teoría de los constructos|En la jerarquía de necesidades|Se apoya en la teoría general de sistemas de von Bertalanffy y en la cibernética.",
      "¿Qué corriente tiene un apoyo empírico limitado y heterogéneo, con el neurofeedback como ejemplo?|Las neurociencias|La transpersonal|La psicología positiva|El de la transpersonal es mínimo, y el de la psicología positiva, en desarrollo.",
      "¿Qué autores se asocian a la corriente cultural o crítica?|Vygotsky y Geertz|Wilber y Grof|Kelly y Gergen|Vygotsky y Geertz se asocian a la corriente cultural. Wilber y Grof, a la transpersonal."
    ],
    inc: [
      "Sobre las corrientes|Maslow creó la psicología de los constructos personales|Rogers formuló en 1957 las condiciones del terapeuta|Satir y la escuela de Milán forman parte de la sistémica|La psicología de los constructos personales es de George Kelly (1955). Maslow aportó la jerarquía de necesidades."
    ],
    seq: [],
    cls: [
      "Corriente|Humanismo: Rogers; Maslow; Perls; Frankl|Sistémica: Bateson; Palo Alto; Minuchin; Satir|Constructivismo: Kelly; Gergen; White y Epston"
    ] }
] },
{ n: 3, t: "Cómo avanza una terapia: fases y alianza", cap: 2, pir: "alta", mods: [
  { t: "Del primer contacto al seguimiento",
    tip: "Casi todas las terapias recorren cinco fases: evaluación y formulación, devolución y contrato, intervención, prevención de recaídas y seguimiento. La formulación es una hipótesis sobre por qué aparece y se mantiene el problema. En la devolución se negocian metas y tareas, dos componentes de la alianza. La monitorización del progreso es una tarea transversal, y la secuencia es una guía, no un recorrido rígido.",
    v: [
      "Formulación=Hipótesis sobre por qué aparece y se mantiene el problema",
      "Devolución=Compartir con el paciente en lenguaje claro la comprensión del problema",
      "Contrato=Acuerdo de objetivos, tipo de trabajo, frecuencia y normas del encuadre",
      "Encuadre=Normas como la confidencialidad y sus límites, cancelaciones y honorarios",
      "Fase de intervención=La más larga, en la que se aplican los procedimientos del modelo",
      "Prevención de recaídas=Identificar situaciones de riesgo y preparar respuestas antes de terminar",
      "Seguimiento=Contactos tras el alta para comprobar que los cambios se mantienen",
      "Monitorización del progreso=Medir síntomas y alianza sesión a sesión durante todo el proceso"
    ],
    g: [
      "Una recaída parcial se presenta como algo ___ que se puede manejar.|esperable|excepcional|definitivo",
      "La pregunta «¿Cómo se mantiene lo logrado?» corresponde a la fase de ___.|prevención de recaídas|evaluación y formulación|devolución y contrato",
      "En las terapias psicodinámicas, la intervención actúa sobre todo mediante la comprensión o ___.|insight|exposición|validación",
      "La fase de devolución y contrato suele ___, aunque en ella se negocian metas y tareas.|pasarse por alto|alargarse en exceso|omitirse por norma",
      "El producto de la fase de evaluación y formulación es una ___ explicativa del problema.|hipótesis|norma|tarea"
    ],
    tf: [
      "La monitorización del progreso es la quinta fase del proceso, posterior al seguimiento.|F|No es una fase más, sino una tarea transversal que acompaña todo el proceso.",
      "La formulación inicial se corrige si los datos no encajan.|V",
      "La confidencialidad y sus límites forman parte del encuadre que se acuerda en el contrato.|V",
      "La prevención de recaídas comienza una vez dado el alta.|F|Se hace antes de terminar: se revisa qué ha cambiado y se preparan respuestas para las situaciones de riesgo."
    ],
    q: [
      "Marcos acuerda con su psicóloga intervenir al menos una vez en cada reunión semanal. ¿En qué fase están?|Devolución y contrato|Evaluación y formulación|Prevención de recaídas|Tras explicarle cómo la evitación mantiene su miedo, acuerdan una meta concreta: es la devolución y el contrato.",
      "¿Qué pregunta responde la fase de seguimiento?|¿Se sostiene el cambio sin terapia?|¿Cómo producimos el cambio deseado?|¿Qué vamos a hacer y para qué?|El seguimiento comprueba tras el alta que los cambios se mantienen.",
      "Tras tres sesiones de evaluación ya se conocen la historia del problema, su impacto y los recursos de la paciente. ¿Qué debe elaborar el terapeuta a continuación?|Una formulación del caso|Un plan ante recaídas|Un calendario de seguimiento|Con esa información se elabora la formulación, la hipótesis que guiará la intervención.",
      "¿Por qué conviene medir síntomas y alianza en cada sesión?|Para detectar a tiempo el estancamiento|Para sustituir la formulación inicial|Para acortar la fase de intervención|La monitorización permite detectar a tiempo los casos que se estancan o empeoran."
    ],
    inc: [
      "Sobre las fases del proceso|La secuencia es un recorrido rígido|La intervención es la fase más larga|En el seguimiento las sesiones se espacian|La secuencia es una guía: la formulación se corrige si los datos no encajan."
    ],
    seq: [
      "Fases del proceso terapéutico|Evaluación y formulación>Devolución y contrato>Intervención>Prevención de recaídas>Seguimiento"
    ],
    cls: [] },
  { t: "Cuánta terapia hace falta: dosis y fases de mejoría",
    tip: "Howard, Kopta, Krause y Orlinsky (1986) reunieron 15 muestras con 2.431 pacientes ambulatorios: hacia la sesión 8 había mejorado aproximadamente el 50 %, y hacia la 26, aproximadamente el 75 %. La curva dosis-efecto es negativamente acelerada, y las cifras son aproximadas. El modelo de fases ordena la mejoría en remoralización, remediación y rehabilitación.",
    v: [
      "Relación dosis-efecto=Vínculo entre número de sesiones y probabilidad de mejorar",
      "Howard et al. (1986)=15 muestras y 2.431 pacientes ambulatorios analizados con probit",
      "Análisis probit=Método usado para estimar el porcentaje de mejorados según las sesiones",
      "Curva negativamente acelerada=Sube deprisa al principio y se aplana después",
      "Remoralización=Recuperar la esperanza y sentir que el problema tiene salida",
      "Remediación=Fase de mejoría de los síntomas",
      "Rehabilitación=Fase de mejoría del funcionamiento y los hábitos de vida",
      "Mejoría medible=Criterio de Howard que no equivale a estar recuperado"
    ],
    g: [
      "Según Howard et al. (1986), hacia la sesión 26 había mejorado aproximadamente el ___ de los pacientes.|75 %|50 %|90 %",
      "Aproximadamente la mitad de los pacientes había mejorado hacia la sesión ___.|8|4|26",
      "Howard et al. reunieron 15 muestras con ___ pacientes ambulatorios.|2.431|1.243|30.000",
      "Si tras varias sesiones no hay ningún indicio de mejoría, conviene ___ el caso.|revisar|prolongar|cerrar",
      "Fijar el mismo número de sesiones para todos los pacientes ignora la ___ en la respuesta.|variabilidad|alianza|motivación"
    ],
    tf: [
      "La parte plana de la curva dosis-efecto indica que las sesiones tardías son inútiles para todos los pacientes.|F|Un grupo necesita tratamientos más largos. La parte plana no significa que las sesiones tardías no les sirvan.",
      "«Mejorar de forma medible» en el estudio de Howard no equivale a estar recuperado.|V",
      "El modelo de fases predice que la mejoría de los síntomas precede a la recuperación de la esperanza.|F|Es al revés: primero la remoralización, después la remediación de síntomas y luego la rehabilitación.",
      "Se debate cuánto de la relación dosis-efecto se mantiene con criterios de recuperación más exigentes.|V"
    ],
    q: [
      "Tras la devolución, Marcos dice sentirse «más tranquilo, porque ahora entiendo lo que me pasa», aunque sus síntomas no han cambiado. ¿Qué fase de Howard ilustra?|Remoralización|Remediación|Rehabilitación|Lo primero que mejora es la expectativa, en línea con la desmoralización descrita por Frank y Frank.",
      "Un paciente ya duerme bien y ahora ha recuperado su trabajo, sus relaciones y su ocio. ¿A qué fase corresponde este último cambio?|Rehabilitación|Remediación|Remoralización|La rehabilitación afecta al funcionamiento y los hábitos de vida. La remediación, a los síntomas.",
      "¿Qué cautela exige la cifra del 50 % a la sesión 8?|Es aproximada y de muestras antiguas|Se obtuvo solo con pacientes graves|Procede de un único ensayo clínico|Los autores la dieron como aproximada, procede de muestras ambulatorias de hace décadas y cambia según el problema y el criterio.",
      "¿Qué forma tiene la relación entre número de sesiones y mejoría?|Negativamente acelerada|Lineal y constante|Positivamente acelerada|Las primeras sesiones aportan mucha mejoría y cada sesión adicional aporta menos."
    ],
    inc: [
      "Sobre la relación dosis-efecto|Cada sesión adicional aporta la misma mejoría|Una parte importante del cambio ocurre pronto|Algunos pacientes necesitan tratamientos largos|La curva es negativamente acelerada: las primeras sesiones aportan mucho y cada sesión adicional, menos."
    ],
    seq: [
      "Modelo de fases de Howard|Remoralización>Remediación>Rehabilitación"
    ],
    cls: [] },
  { t: "La alianza de trabajo según Bordin",
    tip: "Bordin (1979) definió la alianza de trabajo con tres componentes: acuerdo en las metas, acuerdo en las tareas y vínculo. Es transteórica y se mide, por ejemplo, con el WAI. Flückiger et al. (2018) hallaron una correlación con el resultado de r ≈ 0,28, alrededor del 8 % de la varianza. Es un predictor sólido, no la mayor parte del resultado, y el dato es correlacional, no prueba de causa.",
    v: [
      "Alianza de trabajo=Acuerdo en metas, acuerdo en tareas y vínculo (Bordin, 1979)",
      "Acuerdo en las metas=Terapeuta y paciente comparten qué quieren conseguir",
      "Acuerdo en las tareas=Ambos aceptan lo que se hará para lograr lo propuesto",
      "Vínculo=Confianza, respeto y aprecio mutuos para trabajar juntos",
      "Transteórica=Aplicable y medible en cualquier orientación",
      "WAI=Inventario de Horvath y Greenberg (1989) con escalas de metas, tareas y vínculo",
      "Flückiger et al. (2018)=295 estudios y más de 30.000 pacientes sobre alianza y resultado",
      "Varianza compartida=Cuadrado de la correlación, en torno al 8 % en el caso de la alianza"
    ],
    g: [
      "La correlación entre alianza y resultado hallada por Flückiger et al. (2018) fue de ___.|0,278|0,578|0,078",
      "En intervenciones por internet, la correlación entre alianza y resultado fue ___ a la global.|similar|inferior|superior",
      "Una r de 0,28 equivale a compartir en torno al ___ de la varianza del resultado.|8 %|28 %|50 %",
      "Los mejores estudios miden la alianza al principio y controlan el cambio ___.|previo|posterior|final",
      "La alianza no es algo que el terapeuta da, sino una construcción ___.|conjunta|individual|técnica"
    ],
    tf: [
      "Un paciente puede apreciar a su terapeuta y, aun así, tener una alianza frágil por no ver sentido a las tareas.|V",
      "La alianza explica la mayor parte del éxito de una terapia.|F|Con r ≈ 0,28 comparte en torno al 8 % de la varianza: un predictor sólido, no la explicación de casi todo.",
      "Los datos de Flückiger et al. (2018) demuestran que la alianza causa la mejoría.|F|Son correlacionales: la mejoría temprana también puede producir una buena alianza.",
      "El efecto de la alianza se mantuvo con distintos evaluadores, medidas y diagnósticos.|V"
    ],
    q: [
      "Una paciente aprecia mucho a su terapeuta, pero no entiende para qué sirven los registros que le pide. ¿Qué componente de Bordin falla?|El acuerdo en las tareas|El acuerdo en las metas|El vínculo|El vínculo es bueno, pero falta acuerdo sobre lo que se hace para lograr las metas.",
      "¿Qué elemento NO forma parte de la alianza de Bordin?|La congruencia|El vínculo mutuo|Las tareas|La congruencia es una condición de Rogers, una actitud del terapeuta, no un componente de la colaboración.",
      "Un estudio halla que los pacientes que mejoran en las primeras semanas valoran mejor la relación. ¿Qué problema de interpretación ilustra?|Que la mejoría cause la alianza|Que el WAI sea poco fiable|Que el observador esté sesgado|Correlación no es causalidad: la mejoría temprana puede mejorar la alianza, y no solo al revés.",
      "¿Qué ventaja principal tiene el concepto de alianza de Bordin?|Es transteórico|Es exclusivo de la TCC|Lo mide solo el terapeuta|Un terapeuta cognitivo-conductual y uno psicodinámico pueden evaluarla con el mismo instrumento."
    ],
    inc: [
      "Sobre la alianza de trabajo|Explica alrededor del 28 % del resultado|Su correlación con el resultado ronda 0,28|Se debate el peso del paciente y del terapeuta|Hay que elevar al cuadrado: 0,278² ≈ 0,077, en torno al 8 % de la varianza."
    ],
    seq: [],
    cls: [
      "Concepto|Componentes de Bordin: acuerdo en las metas; acuerdo en las tareas; vínculo|Condiciones de Rogers: congruencia; aceptación positiva incondicional; comprensión empática"
    ] },
  { t: "Rupturas, reparación y pacientes que no avanzan",
    tip: "La alianza sube y baja, y sus caídas, las rupturas, son frecuentes incluso en terapias que terminan bien. Safran y Muran distinguen rupturas de retirada y de confrontación, y repararlas se asocia a mejores resultados. Entre el 5 % y el 10 % de los pacientes empeora (Hannan et al., 2005), y la monitorización con retroalimentación redujo ese porcentaje en unos 4 a 8 puntos (Lambert et al., 2003).",
    v: [
      "Ruptura=Caída de la alianza a lo largo del tratamiento",
      "Ruptura de retirada=El paciente se aleja o colabora solo en apariencia",
      "Ruptura de confrontación=El paciente expresa enfado o queja hacia el terapeuta o la terapia",
      "Safran y Muran=Grupo que describió los dos tipos de caída de la alianza",
      "Reparación=Nombrar la ruptura sin culpar, explorarla y renegociar metas o tareas",
      "Hannan et al. (2005)=Estimaron que entre el 5 % y el 10 % de los pacientes empeora",
      "OQ-45=Cuestionario breve que el paciente completa en cada sesión",
      "Retroalimentación=Aviso cuando la evolución del paciente se aparta de la esperada"
    ],
    g: [
      "Las rupturas de ___ pasan inadvertidas con facilidad porque el paciente parece colaborar.|retirada|confrontación|reparación",
      "Las rupturas de confrontación invitan al terapeuta a ___.|defenderse|retirarse|callarse",
      "Con la retroalimentación, el porcentaje de pacientes que empeoraban se redujo en unos 4 a ___ puntos.|8|2|15",
      "La retroalimentación no dice qué hacer, pero obliga a parar y ___.|revisar|derivar|terminar",
      "Ante un caso estancado, preguntarse en qué estadio de cambio está el paciente es revisar la ___.|motivación|formulación|alianza"
    ],
    tf: [
      "Las rupturas de la alianza solo aparecen en terapias que acaban fracasando.|F|Son frecuentes incluso en terapias que terminan bien, y repararlas se asocia a mejores resultados.",
      "Ante una ruptura, reconocer la propia parte si la hay forma parte de la reparación.|V",
      "La psicoterapia, como cualquier tratamiento eficaz, puede producir efectos adversos.|V",
      "Derivar a otro profesional un caso estancado es un fracaso del terapeuta que debe evitarse.|F|Si nada mejora la situación, derivar a otro profesional o formato es una decisión clínica legítima."
    ],
    q: [
      "Un paciente dice «Sí, sí, está bien», pero lleva semanas sin hacer los registros y cambia de tema a menudo. ¿Qué ocurre?|Una ruptura de retirada|Una ruptura de confrontación|Una fase de remoralización|El paciente se aleja mientras aparenta colaborar. Este tipo de ruptura pasa inadvertido con facilidad.",
      "Un paciente deja de hacer los registros mientras dice que todo va bien. ¿Qué respuesta favorece la reparación?|Explorar si los registros se han vuelto una carga|Insistir en la importancia de hacer los registros|Recordarle que el tratamiento exige constancia|Nombrar la ruptura sin culpar y explorar qué ocurre permite renegociar las tareas. Insistir es poco útil.",
      "Una paciente protesta: «Llevamos un mes y sigo igual». ¿Qué tipo de ruptura muestra?|De confrontación|De retirada|De reparación|Expresa enfado o insatisfacción con la terapia, lo que invita al terapeuta a defenderse.",
      "¿Qué herramienta ha funcionado mejor con los pacientes que no avanzan?|La monitorización con retroalimentación|La ampliación del número de sesiones|El cambio inmediato de terapeuta|El paciente completa un cuestionario breve en cada sesión y el sistema avisa si su evolución se aparta de la esperada."
    ],
    inc: [
      "Ante un caso estancado conviene revisar|La duración fija pactada al inicio|La alianza y posibles rupturas no detectadas|La formulación y los factores de mantenimiento|Se revisan alianza, motivación, formulación, tratamiento y factores externos, no una duración pactada."
    ],
    seq: [],
    cls: [
      "Tipo de ruptura|Retirada: respuestas breves; acuerdo superficial; olvido de tareas|Confrontación: enfado con el terapeuta; quejas sobre la terapia"
    ] }
] },
{ n: 4, t: "Lo que hace el buen terapeuta", cap: 2, pir: "alta", mods: [
  { t: "Las condiciones de Rogers: congruencia, aceptación y empatía",
    tip: "Rogers (1957) propuso seis condiciones necesarias y suficientes para el cambio. Las tres que dependen del terapeuta son congruencia, aceptación positiva incondicional y comprensión empática. Lo más discutido es la palabra «suficientes»: otras tradiciones las ven como facilitadoras, porque problemas como una fobia requieren además procedimientos específicos. Son actitudes del terapeuta, no componentes de la alianza de Bordin.",
    v: [
      "Congruencia=Coherencia entre lo que el terapeuta siente y lo que expresa",
      "Aceptación positiva incondicional=Valorar a la persona sin condiciones, sin aprobar todas sus conductas",
      "Comprensión empática=Captar el mundo del cliente «como si» fuera propio y devolverlo",
      "Contacto psicológico=Primera condición, que haya relación entre dos personas",
      "Incongruencia del cliente=Estado vulnerable o ansioso de quien consulta",
      "Necesarias y suficientes=Carácter que Rogers atribuyó a sus seis condiciones",
      "Condiciones facilitadoras=Lectura de otras tradiciones, que las ven útiles pero no suficientes por sí solas",
      "Autenticidad=No interpretar un papel ni fingir ante el paciente"
    ],
    g: [
      "Rogers formuló sus condiciones del cambio terapéutico en ___.|1957|1951|1979",
      "De las seis condiciones de Rogers, las que dependen del terapeuta son ___.|tres|dos|cuatro",
      "La parte más discutida de la tesis de Rogers es la palabra «___».|suficientes|necesarias|condiciones",
      "Decir «me estoy perdiendo» en lugar de asentir como si se entendiera es un ejemplo de ___.|congruencia|aceptación|confrontación",
      "La sexta condición exige que el cliente ___ la aceptación y la comprensión del terapeuta.|perciba|devuelva|comparta"
    ],
    tf: [
      "Aceptar incondicionalmente a un paciente que ha agredido a su pareja implica aprobar su conducta.|F|Se respeta a la persona y, a la vez, se considera inaceptable la agresión y se trabaja para que no se repita.",
      "Ser congruente no significa decir al paciente todo lo que se piensa.|V",
      "Que algunas personas mejoren con programas autoaplicados cuestiona que las condiciones sean estrictamente necesarias.|V",
      "Las condiciones de Rogers y los componentes de Bordin son dos formas de nombrar lo mismo.|F|Las condiciones describen actitudes del terapeuta. La alianza describe la colaboración entre ambos."
    ],
    q: [
      "Un terapeuta no entiende bien el relato de su paciente y, en lugar de asentir, le pide que se lo cuente de otra manera. ¿Qué condición muestra?|Congruencia|Aceptación incondicional|Comprensión empática|No finge entender: lo que expresa concuerda con lo que le pasa. Es congruencia o autenticidad.",
      "¿Por qué otras tradiciones consideran facilitadoras, no suficientes, las condiciones de Rogers?|Ciertos problemas exigen otras técnicas|Las condiciones no predicen el resultado|Solo son útiles en terapias humanistas|Problemas como una fobia o un trastorno obsesivo requieren además procedimientos específicos, como la exposición.",
      "¿Cuál de estas condiciones de Rogers NO depende del terapeuta?|La incongruencia del cliente|La congruencia en la relación|La aceptación incondicional|El estado de incongruencia, vulnerable o ansioso, es del cliente. Las del terapeuta son la tercera, la cuarta y la quinta.",
      "¿Por qué fue tan influyente la formulación de Rogers?|Convirtió la relación en hipótesis|Sustituyó las técnicas por la relación|Demostró la eficacia de la terapia breve|Al enunciar condiciones concretas, convirtió la relación en una hipótesis comprobable."
    ],
    inc: [
      "Sobre las condiciones de Rogers|Incluyen el acuerdo en las metas|Incluyen la congruencia del terapeuta|Incluyen la comprensión empática|El acuerdo en las metas es un componente de la alianza de Bordin, no una condición de Rogers."
    ],
    seq: [],
    cls: [
      "Condición de Rogers|Del terapeuta: congruencia; aceptación positiva incondicional; comprensión empática|Otras condiciones: contacto psicológico; incongruencia del cliente; percepción del cliente"
    ] },
  { t: "Empatía: qué es, qué no es y cuánto predice",
    tip: "La empatía terapéutica tiene dos partes: comprender al otro desde su punto de vista y comunicarle esa comprensión. No es estar de acuerdo, ni simpatía, ni contagio emocional. Elliott et al. (2018) hallaron r ≈ 0,28 con el resultado. Predice mejor la empatía percibida por el cliente, la orientación teórica no modera la relación y la precisión empática apenas se relaciona con el resultado.",
    v: [
      "Empatía terapéutica=Comprender al otro desde su punto de vista y comunicárselo",
      "Simpatía=Sentir pena por el otro",
      "Contagio emocional=Sentir lo mismo que siente el paciente",
      "Validación=Comunicar que una emoción tiene sentido en el contexto de la persona",
      "Precisión empática=Acertar exactamente qué siente el paciente",
      "Empatía percibida=Valoración del cliente, la que mejor predice el resultado",
      "Elliott et al. (2018)=Metaanálisis de 82 muestras sobre empatía y resultado",
      "Lambert (1992)=Origen del reparto estimado 40/30/15/15 de la mejoría"
    ],
    g: [
      "El metaanálisis de Elliott et al. (2018) reunió ___ muestras.|82|295|409",
      "La ___ teórica no modera la relación entre empatía y resultado.|orientación|formación|precisión",
      "Se valida lo comprensible, no necesariamente lo ___.|eficaz|sincero|habitual",
      "El terapeuta que se angustia con su paciente pierde la ___ necesaria para ayudarle.|distancia|empatía|autoridad",
      "En el reparto estimado de Lambert, a la relación se atribuiría el ___.|30 %|40 %|15 %"
    ],
    tf: [
      "Un terapeuta que comprende muy bien a su paciente pero no se lo muestra no está siendo empático en sentido clínico.|V",
      "La precisión empática es el aspecto de la empatía que más predice el resultado.|F|Apenas se relaciona con él. Importa más que el paciente se sienta comprendido.",
      "La empatía importa más en las terapias humanistas que en las cognitivo-conductuales.|F|La orientación teórica no modera la relación: importa igual en distintas orientaciones.",
      "Un paciente que mejora puede percibir a su terapeuta como más empático.|V"
    ],
    q: [
      "Una paciente dice: «Mi jefa me tiene manía, por eso no he entregado el informe». ¿Qué respuesta es empática?|«Te sientes tratada injustamente y te desanima»|«Tienes razón, tu jefa no se porta bien contigo»|«No debiste dejar el informe sin entregar»|Recoge su experiencia sin afirmar que la jefa le tenga manía ni que no entregar el informe sea buena solución.",
      "¿Qué medida de la empatía predice mejor el resultado según Elliott et al. (2018)?|La percibida por el cliente|La valorada por el terapeuta|La de observadores externos|La empatía percibida por el cliente predice mejor que la valorada por el terapeuta o por observadores.",
      "¿Qué magnitud tiene la relación entre empatía y resultado?|Parecida a la de la alianza|Muy superior a la de la alianza|Casi nula, sin interés clínico|Ambas rondan r ≈ 0,28, en torno a un 8 % de la varianza del resultado.",
      "¿Cómo comprueba un terapeuta, en la práctica, si su empatía llega al paciente?|Preguntándole si lo ha entendido bien|Midiendo su propia precisión empática|Sintiendo lo mismo que el paciente|La empatía se comunica con reflejos, paráfrasis y resúmenes, y se comprueba preguntando «¿Lo he entendido bien?»."
    ],
    inc: [
      "Sobre la empatía terapéutica|Supone validar las conductas del paciente|Es compatible con cuestionar sus creencias|Incluye comunicar lo que se ha comprendido|Comprender no obliga a validar conductas desadaptativas ni a compartir la interpretación del paciente."
    ],
    seq: [],
    cls: [
      "Concepto|Empatía: comprender desde el marco del otro; comunicar esa comprensión|Simpatía: sentir pena por el otro|Contagio emocional: sentir lo mismo que el paciente; perder la distancia"
    ] },
  { t: "Escucha activa y microhabilidades de la entrevista",
    tip: "La escucha activa consiste en atender a lo que el paciente dice y a cómo lo dice, y en demostrar que se le sigue, con una parte no verbal. Sobre ella se construyen microhabilidades entrenables: preguntas abiertas y cerradas, paráfrasis (contenido), reflejo (emoción), resumen, confrontación, autorrevelación e inmediatez. Son el vehículo concreto de la empatía.",
    v: [
      "Pregunta abierta=Invita a explicar y explorar",
      "Pregunta cerrada=Obtiene un dato concreto",
      "Paráfrasis=Devuelve el contenido con otras palabras",
      "Reflejo de sentimientos=Devuelve la emoción implícita en lo dicho",
      "Resumen=Une varios elementos y ordena lo hablado",
      "Confrontación=Señala con respeto una discrepancia",
      "Inmediatez=Habla de lo que ocurre ahora en la relación",
      "Escucha activa=Atender a qué dice el paciente y cómo, y mostrar que se le sigue"
    ],
    g: [
      "Encadenar preguntas ___ convierte la sesión en un interrogatorio.|cerradas|abiertas|reflexivas",
      "Un buen reflejo va un poco más allá de lo dicho, pero no tanto como para ___.|interpretar|resumir|preguntar",
      "La ___ es especialmente útil para detectar y reparar rupturas de la alianza.|inmediatez|paráfrasis|pregunta cerrada",
      "La confrontación se hace con tacto, una vez que la relación es suficientemente ___.|sólida|breve|reciente",
      "Las habilidades OARS de la entrevista motivacional agrupan preguntas abiertas, afirmaciones, reflejos y ___.|resúmenes|paráfrasis|confrontaciones"
    ],
    tf: [
      "La paráfrasis recoge la emoción, y el reflejo, el contenido.|F|Es al revés: la paráfrasis devuelve el contenido, y el reflejo, la emoción implícita.",
      "Las preguntas abiertas predominan al principio de la entrevista y al explorar.|V",
      "La confrontación consiste en señalar al paciente sus errores para que los corrija.|F|No es una acusación: señala una discrepancia sin calificarla («dices… y a la vez…»).",
      "Saber qué es un reflejo no garantiza hacerlo bien en sesión: se aprende con práctica y retroalimentación.|V"
    ],
    q: [
      "Un paciente dice: «Este mes he trabajado todos los fines de semana». La terapeuta responde: «Parece que estás agotado y algo resentido». ¿Qué microhabilidad usa?|Reflejo de sentimientos|Paráfrasis del contenido|Resumen de lo hablado|Devuelve la emoción implícita, no solo el contenido de lo que ha dicho.",
      "«Dices que te da igual, pero se te quiebra la voz al hablar de ello.» ¿Qué microhabilidad es?|Confrontación|Inmediatez|Paráfrasis|Señala con respeto una discrepancia entre lo que dice y cómo lo dice, sin calificarla.",
      "«Noto que hoy te cuesta mirarme. ¿Ha pasado algo entre nosotros?» es un ejemplo de…|inmediatez|confrontación|pregunta abierta|Habla de lo que ocurre en ese momento en la relación terapéutica, algo útil para detectar rupturas.",
      "¿Cuándo es especialmente útil el resumen?|Al cambiar de tema o al cerrar la sesión|Al inicio, antes de que el paciente hable|Cuando la relación aún es poco sólida|Se usa al final, al cambiar de tema o si el paciente se dispersa, y permite comprobar lo entendido."
    ],
    inc: [
      "Sobre la escucha activa|Se limita al contenido verbal del paciente|Incluye la postura y el tono de voz|Atiende a señales como una mirada que se desvía|Incluye una parte no verbal y la atención a señales como cambios de tono o sonrisas que no encajan."
    ],
    seq: [],
    cls: [
      "Microhabilidad|Paráfrasis: «o sea, que apenas ves a tus hijos»; devuelve el contenido|Reflejo: «parece que te sientes culpable»; devuelve la emoción|Resumen: une varios elementos; ordena lo hablado"
    ] },
  { t: "Errores frecuentes, autorrevelación y competencia cultural",
    tip: "Muchos errores nacen de las ganas de ayudar deprisa: interpretación prematura, consejo no solicitado, juicio y tranquilizar demasiado pronto, además de la rigidez. La autorrevelación debe estar al servicio del paciente, ser breve y poco frecuente y evitar temas no resueltos. La competencia cultural supone conocer los propios sesgos e interesarse por cómo entiende el paciente su problema, sin estereotipos.",
    v: [
      "Interpretación prematura=Explicación que el paciente aún no puede reconocer y vive como imposición",
      "Consejo no solicitado=Sitúa al terapeuta como experto en la vida del otro y genera resistencia",
      "Tranquilizar pronto=Decir «no te preocupes», lo que invalida la emoción",
      "Rigidez=Mantener el orden de la sesión aunque el caso pida cambiarlo",
      "Autorrevelación=Compartir información o reacciones propias con fin terapéutico",
      "Competencia cultural=Conocer los propios sesgos y adaptar el trabajo sin estereotipos",
      "Diferencias entre terapeutas=Explican aproximadamente un 5 % de la varianza del resultado",
      "Psychotherapy relationships that work=Obra con evidencia sobre adaptar la relación al paciente"
    ],
    g: [
      "Ante la tentación de decir «no te preocupes», la alternativa es ___ primero la preocupación.|reflejar|resolver|ignorar",
      "Las terapias humanistas aceptan la autorrevelación con más facilidad que las ___ clásicas.|psicodinámicas|cognitivas|conductuales",
      "En el psicoanálisis, la actitud de no juicio toma la forma de ___.|neutralidad|transferencia|interpretación",
      "Wampold e Imel (2015) estiman que las diferencias entre terapeutas explican un ___ de la varianza del resultado.|5 %|30 %|15 %",
      "El consejo no solicitado genera ___, con respuestas del tipo «sí, pero…».|resistencia|confianza|dependencia"
    ],
    tf: [
      "La autorrevelación debe ser frecuente para igualar la relación entre terapeuta y paciente.|F|Debe ser breve, poco frecuente y al servicio del paciente, con el foco devuelto enseguida a él.",
      "Ofrecer un orden en la sesión da seguridad, pero debe poder modificarse cuando el caso lo pide.|V",
      "Todos los terapeutas obtienen los mismos resultados si aplican el mismo tratamiento.|F|Las diferencias entre terapeutas explican en torno al 5 % de la varianza del resultado (Wampold e Imel, 2015).",
      "Adaptar la relación a la cultura y las preferencias del paciente forma parte de la práctica basada en la evidencia.|V"
    ],
    q: [
      "Un paciente se avergüenza de haber suspendido una oposición. ¿Qué autorrevelación es más adecuada?|Una breve que devuelva el foco al paciente|Un relato detallado de los propios suspensos|Ninguna, porque está siempre prohibida|Una frase breve puede normalizar la experiencia y devolver el foco. Contar con detalle la propia historia lo desplaza.",
      "Una paciente de origen marroquí habla de la implicación de su familia en sus decisiones. ¿Qué actitud refleja competencia cultural?|Preguntarle cómo lo vive ella|Suponer lo habitual en su cultura|Evitar hablar del tema familiar|Interesarse por cómo lo entiende ella es más útil que suponerlo, y evita caer en estereotipos.",
      "Una terapeuta en formación explica a su paciente, en la segunda sesión, el origen infantil de sus problemas. ¿Qué error comete?|Interpretación prematura|Consejo no solicitado|Tranquilizar demasiado pronto|El paciente aún no tiene elementos para reconocerla y la vive como una imposición. Conviene explorar más.",
      "¿Qué alternativa al juicio se propone?|Describir conductas y consecuencias|Aconsejar sobre cómo debería actuar|Tranquilizarle sobre su conducta|Describir conductas y consecuencias sin calificar a la persona evita que oculte lo que más necesita contar."
    ],
    inc: [
      "Criterios para la autorrevelación|Puede tratar temas no resueltos|Debe estar al servicio del paciente|Debe ser breve y poco frecuente|Conviene evitar temas íntimos o aún no resueltos para el propio terapeuta."
    ],
    seq: [],
    cls: [
      "Error o alternativa|Error: interpretación prematura; consejo no solicitado; juicio; tranquilizar demasiado pronto|Alternativa: explorar más; preguntar qué ha probado; describir conductas; reflejar la preocupación"
    ] }
] }
);

// SAIMAP Psicología · Intervención · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "El modelo transteórico del cambio", cap: 2, pir: "alta", mods: [
  { t: "Cinco estadios y una espiral",
    tip: "El modelo transteórico de Prochaska y DiClemente (1982, 1983) describe cómo cambian las personas, con terapia o sin ella, y no pertenece a ninguna escuela. Sus cinco estadios indican cuándo se cambia: precontemplación, contemplación, preparación, acción y mantenimiento. El cambio no es lineal: se representa como una espiral en la que recaer devuelve a un estadio anterior, no a la casilla de salida.",
    v: [
      "Modelo transteórico=Modelo de Prochaska y DiClemente que describe el cambio en estadios, procesos y niveles",
      "Precontemplación=Sin intención de cambiar en un plazo próximo, a menudo sin percibir el problema",
      "Contemplación=Reconoce el problema y piensa cambiar, pero no se compromete",
      "Preparación=Intención de actuar en el próximo mes y algún paso ya dado",
      "Acción=Conducta modificada hace poco, la fase más visible y exigente",
      "Mantenimiento=Consolidar el cambio y prevenir recaídas tras unos seis meses de cambio sostenido",
      "Terminación=Sexto estadio posterior, sin tentación y con plena confianza en no recaer",
      "Modelo en espiral=La recaída devuelve a un estadio anterior, desde el que se puede volver a avanzar"
    ],
    g: [
      "El MTT se llama ___ porque toma procesos de cambio de tradiciones distintas sin pertenecer a ninguna escuela.|transteórico|integrador|ecléctico",
      "En la formulación habitual, la precontemplación supone no tener intención de cambiar en los próximos ___.|seis meses|treinta días|doce meses",
      "Quien piensa actuar en el próximo mes y ya ha pedido cita con su médica está en ___.|preparación|contemplación|acción",
      "Tras una recaída, la persona suele volver a la contemplación o a la ___.|preparación|precontemplación|terminación",
      "Los estadios del MTT responden a la pregunta de ___ cambia una persona.|cuándo|cómo|qué"
    ],
    tf: [
      "En el MTT, la recaída se entiende como una parte esperable del proceso y no como un fracaso total.|V",
      "La preparación es el estadio que precede a la contemplación.|F|El orden es precontemplación, contemplación, preparación, acción y mantenimiento.",
      "Una persona puede estar en acción con el tabaco y en precontemplación con el sedentarismo.|V",
      "La precontemplación equivale a una negación patológica del problema.|F|Puede deberse a falta de información o a intentos fallidos previos que han desmoralizado a la persona."
    ],
    q: [
      "Rosa dice: «Debería beber menos, pero ahora no es buen momento». Según el MTT, ¿en qué estadio está?|Contemplación|Precontemplación|Preparación|Reconoce el problema y piensa cambiar, pero no se compromete: es la ambivalencia típica de la contemplación.",
      "¿Cuándo empieza el mantenimiento en la formulación habitual del MTT?|Tras unos seis meses de cambio|Desde el primer día de cambio|Tras un año entero de cambio|El mantenimiento empieza cuando el cambio se ha sostenido unos seis meses. Estos cortes temporales son prácticos, pero muy criticados.",
      "¿Qué idea expresa la representación del MTT como una espiral?|Que recaer no devuelve al punto de partida|Que los estadios se recorren una sola vez|Que el avance es lineal y sin retrocesos|Quien recae vuelve a un estadio anterior, pero con lo aprendido en el intento previo, y puede volver a subir.",
      "Paco lleva dos meses sin beber entre semana. ¿En qué estadio está?|Acción|Mantenimiento|Preparación|Ha modificado la conducta hace poco, sin llegar a los seis meses de cambio sostenido que marcan el mantenimiento."
    ],
    inc: [
      "Sobre los estadios del MTT|La terminación es el más usado en la clínica|Lo formularon Prochaska y DiClemente|Se definen con ventanas temporales|La terminación se añadió en versiones posteriores del modelo y se usa poco en la práctica clínica."
    ],
    seq: [
      "Estadios del modelo transteórico|Precontemplación>Contemplación>Preparación>Acción>Mantenimiento"
    ],
    cls: [] },
  { t: "Los diez procesos de cambio",
    tip: "Los procesos de cambio indican cómo cambia la persona. Son diez: cinco experienciales o cognitivo-afectivos, que predominan en precontemplación y contemplación, y cinco conductuales, que predominan en acción y mantenimiento. La autorreevaluación suele situarse entre contemplación y preparación, y la autoliberación, entre preparación y acción. Ajustar la intervención al estadio es una tendencia general, no una regla fija.",
    v: [
      "Aumento de la concienciación=Obtener información sobre el problema, sus causas y consecuencias",
      "Alivio dramático=Experimentar y expresar emociones ligadas al problema",
      "Autorreevaluación=Valorar cómo se ve uno mismo con y sin el problema",
      "Reevaluación ambiental=Valorar cómo afecta el problema a los demás y al entorno",
      "Liberación social=Percibir que el entorno ofrece más alternativas sanas",
      "Autoliberación=Creer que se puede cambiar y comprometerse a hacerlo",
      "Contracondicionamiento=Sustituir la conducta problema por alternativas",
      "Control de estímulos=Modificar las señales que disparan la conducta problema"
    ],
    g: [
      "Darse un premio tras un mes de salidas regulares es un ejemplo de manejo de ___.|contingencias|estímulos|recompensas",
      "Quedar con una amiga para caminar dos tardes por semana ilustra el proceso de ___.|relaciones de ayuda|liberación social|reevaluación ambiental",
      "La autoliberación suele situarse en el tránsito entre la preparación y la ___.|acción|contemplación|terminación",
      "Conmoverse con el infarto de un compañero de trabajo es un ejemplo de ___.|alivio dramático|reevaluación ambiental|autoliberación",
      "En la precontemplación y la contemplación predominan los procesos ___.|experienciales|conductuales|operantes"
    ],
    tf: [
      "Dejar las zapatillas junto a la puerta para salir a caminar es un ejemplo de control de estímulos.|V",
      "El manejo de contingencias es un proceso experiencial típico de la precontemplación.|F|Es conductual y predomina en acción y mantenimiento. Situarlo en los estadios tempranos es una trampa típica.",
      "La asignación de procesos a estadios tiene un apoyo empírico más débil que la propia idea de estadio.|V",
      "La liberación social es un proceso conductual que consiste en buscar el apoyo de otras personas.|F|Es experiencial: percibir que el entorno ofrece alternativas sanas. Buscar apoyo corresponde a las relaciones de ayuda."
    ],
    q: [
      "Un terapeuta propone un programa de control de estímulos a un paciente en precontemplación, que no lo cumple. ¿Cuál es la lectura más adecuada según el MTT?|La intervención no se ajustaba al estadio|El paciente carece de fuerza de voluntad|El control de estímulos es poco eficaz|Aplicar procesos de acción a quien aún no ve el problema es un error frecuente. Atribuir el incumplimiento a «falta de voluntad» es la trampa.",
      "¿Qué proceso suele situarse en el tránsito entre la contemplación y la preparación?|Autorreevaluación|Autoliberación|Control de estímulos|La autorreevaluación aparece entre contemplación y preparación. La autoliberación, el compromiso, entre preparación y acción.",
      "«No quiero ser el padre que no puede correr detrás de su hija». ¿Qué proceso refleja esta frase?|Autorreevaluación|Reevaluación ambiental|Alivio dramático|Valora cómo se ve a sí mismo con y sin el problema. La reevaluación ambiental se centra en cómo afecta el problema a los demás.",
      "¿Cuál es el error contrario a aplicar procesos de acción en la precontemplación?|Explorar la ambivalencia de quien ya decidió|Dar información a quien no ve el problema|Reforzar los logros de quien ya actúa|Seguir explorando la ambivalencia con quien ya ha decidido cambiar también desajusta la intervención al estadio."
    ],
    inc: [
      "Sobre los procesos de cambio|El contracondicionamiento es experiencial|Las relaciones de ayuda evocan factores comunes|Son actividades abiertas o encubiertas|El contracondicionamiento, sustituir la conducta problema por alternativas, es un proceso conductual."
    ],
    seq: [],
    cls: [
      "Procesos de cambio del MTT|Experienciales: aumento de la concienciación; alivio dramático; autorreevaluación; reevaluación ambiental; liberación social|Conductuales: autoliberación; contracondicionamiento; control de estímulos; manejo de contingencias; relaciones de ayuda"
    ] },
  { t: "Niveles de cambio, balance decisional y autoeficacia",
    tip: "Los niveles responden a qué hay que cambiar: síntoma, cogniciones, conflictos interpersonales, sistema familiar y conflictos intrapersonales. Se recomienda empezar por el síntoma. En el balance decisional los pros suben y los contras bajan, y se cruzan entre contemplación y preparación. Al avanzar hacia el mantenimiento, la autoeficacia aumenta y la tentación disminuye.",
    v: [
      "Niveles de cambio=Cinco planos que indican qué cambiar, del síntoma a lo intrapersonal",
      "Síntoma o situación=Primer nivel: el problema tal como se presenta, como fumar o no dormir",
      "Cogniciones desadaptativas=Creencias y expectativas que mantienen el problema",
      "Sistema familiar=Cuarto nivel: patrones de la familia de origen o de la actual",
      "Conflictos intrapersonales=Quinto nivel: aspectos de la personalidad y de la autoestima",
      "Balance decisional=Ponderación de los pros y los contras de cambiar",
      "Autoeficacia=Confianza en poder mantener el cambio en situaciones difíciles",
      "Tentación=Intensidad del deseo de volver a la conducta problema en situaciones de riesgo"
    ],
    g: [
      "Los pros y los contras del cambio se cruzan entre la contemplación y la ___.|preparación|acción|precontemplación",
      "El concepto de autoeficacia que incorpora el MTT procede de ___.|Bandura|Rogers|Skinner",
      "A grandes rasgos, la terapia cognitiva trabaja sobre todo en el ___ nivel de cambio.|segundo|primer|cuarto",
      "Las terapias psicodinámicas se sitúan sobre todo en el nivel de los conflictos ___.|intrapersonales|interpersonales|familiares",
      "En la precontemplación, los contras del cambio pesan ___ que los pros.|más|menos|igual"
    ],
    tf: [
      "La recomendación general es empezar por el nivel del síntoma y bajar a niveles más profundos solo si hace falta.|V",
      "A medida que se avanza hacia el mantenimiento, la autoeficacia disminuye y la tentación aumenta.|F|Es al revés: la autoeficacia tiende a aumentar y la tentación a disminuir.",
      "Los niveles de cambio responden a la pregunta de cómo cambia la persona.|F|Los niveles indican qué cambiar. El cómo corresponde a los procesos y el cuándo, a los estadios.",
      "La matriz de cuatro casillas recoge ventajas e inconvenientes de cambiar y de seguir igual.|V"
    ],
    q: [
      "Una estudiante que repasa de madrugada anota que seguir igual le da silencio en casa y que cambiar le promete dormir más. ¿Qué herramienta usa?|La matriz del balance decisional|La jerarquía de niveles de cambio|El registro de autoeficacia|La matriz de cuatro casillas recoge ventajas e inconvenientes de cambiar y de seguir igual para trabajar el balance decisional.",
      "¿Qué nivel de cambio corresponde a las relaciones actuales con la pareja o los compañeros?|Conflictos interpersonales|Sistema familiar|Conflictos intrapersonales|Es el tercer nivel. El sistema familiar alude a la familia de origen o actual, y lo intrapersonal, a la personalidad.",
      "En los estadios tempranos, ¿qué implica el balance decisional para el terapeuta?|Ayudar a ver beneficios y tomar en serio los costes|Ignorar los costes percibidos para no reforzarlos|Proponer un plan de acción cuanto antes|En los estadios tempranos se ayuda a ver los beneficios de cambiar y se toman en serio los costes que la persona percibe.",
      "¿Qué tradición trabaja sobre todo en el primer nivel, el del síntoma?|La terapia de conducta|La terapia cognitiva|La psicodinámica|La conducta trabaja en el síntoma, la cognitiva en las cogniciones, la sistémica en la familia y la psicodinámica en lo intrapersonal."
    ],
    inc: [
      "Sobre la autoeficacia y la tentación en el MTT|Se evalúan en general, sin aludir a situaciones|La autoeficacia procede de Bandura|La tentación es el deseo de volver a la conducta|Ambas se evalúan en situaciones concretas, como estar triste o salir con amigos, para detectar los contextos de mayor riesgo de recaída."
    ],
    seq: [
      "Niveles de cambio, de lo superficial a lo profundo|Síntoma o situación>Cogniciones desadaptativas>Conflictos interpersonales>Sistema familiar>Conflictos intrapersonales"
    ],
    cls: [
      "Dimensiones del MTT|Estadios (cuándo): precontemplación; acción; mantenimiento|Procesos (cómo): autoliberación; control de estímulos; alivio dramático|Niveles (qué): síntoma; sistema familiar; cogniciones desadaptativas"
    ] },
  { t: "Qué dice la evidencia sobre los estadios",
    tip: "El estadio previo al tratamiento predice el resultado de la psicoterapia con un efecto moderado: d de 0,46 (Norcross, Krebs y Prochaska, 2011) y d de 0,41 (Krebs et al., 2018). Eso no demuestra que los estadios sean categorías discretas, que sus cortes temporales sean válidos ni que ajustar la intervención al estadio sea superior. Conviene usar el modelo como mapa orientativo, no como diagnóstico.",
    v: [
      "Norcross, Krebs y Prochaska=Metaanálisis de 2011 con 39 estudios y 8.238 pacientes, d de 0,46",
      "Krebs et al. (2018)=Actualización con 76 estudios y 25.917 pacientes, d de 0,41",
      "West (2005)=Crítico del MTT en Addiction que calificó de arbitrarios sus cortes temporales",
      "Ventanas temporales=Cortes como «en los próximos seis meses» que definen cada estadio",
      "Ajuste por estadio=Adaptar la intervención al estadio, la afirmación práctica menos demostrada",
      "Salud conductual=Tabaco, alcohol y ejercicio, de donde procede sobre todo la evidencia sobre el ajuste",
      "Mapa orientativo=Uso prudente del MTT para estimar la disposición al cambio",
      "Relaciones que funcionan=Revisión de Norcross y Wampold (2019) que incluye adaptar la terapia al estadio"
    ],
    g: [
      "La actualización de Krebs et al. (2018) reunió ___ estudios.|76|39|119",
      "West publicó su crítica al MTT en la revista Addiction en ___.|2005|2011|1997",
      "Los pacientes que empiezan en estadios más ___ tienden a beneficiarse más de la terapia.|avanzados|tempranos|ambivalentes",
      "Una lectura prudente usa el MTT como mapa ___ de la disposición al cambio.|orientativo|diagnóstico|definitivo",
      "Que alguien tenga rasgos de contemplación y de preparación a la vez sugiere que la motivación es un ___.|continuo|estadio|rasgo"
    ],
    tf: [
      "Que el estadio previo prediga el resultado demuestra que los estadios son categorías discretas.|F|Predecir el resultado no los valida como categorías: la motivación podría ser un continuo que el modelo corta en trozos.",
      "No se ha probado de forma consistente que una intervención ajustada al estadio funcione mejor que una no ajustada.|V",
      "La entrevista motivacional necesita los estadios del MTT para funcionar.|F|Suelen presentarse juntos, pero son independientes: la entrevista motivacional no necesita los estadios.",
      "La evidencia sobre el ajuste por estadio procede sobre todo de la salud conductual.|V"
    ],
    q: [
      "¿Qué tamaño del efecto obtuvieron Norcross, Krebs y Prochaska (2011)?|d de 0,46|d de 0,41|d de 0,28|Con 39 estudios y 8.238 pacientes. La actualización de Krebs et al. (2018) obtuvo d de 0,41.",
      "Un servicio decide asignar técnicas solo según la etiqueta del estadio de cada paciente. ¿Qué objeción es la más fundada?|El ajuste por estadio no ha probado ser mejor|El estadio previo no predice el resultado final|Los estadios solo se han estudiado con alcohol|No se ha probado que ajustar la intervención al estadio sea superior, y los estadios no deben tratarse como diagnósticos nítidos.",
      "¿Qué afirmó West (2005) en su crítica al modelo?|Que las ventanas temporales son arbitrarias|Que el estadio previo no predice el resultado|Que la recaída obliga a empezar desde cero|West señaló que cortes como «en los próximos seis meses» son arbitrarios y que la motivación puede cambiar de un día para otro.",
      "¿Cuál es la afirmación sobre el MTT más importante para la práctica y la menos demostrada?|Que ajustar la técnica al estadio es mejor|Que el estadio previo predice el resultado|Que el cambio no es lineal y hay recaídas|Las otras dos están bien apoyadas. La superioridad del ajuste por estadio no se ha probado de forma consistente."
    ],
    inc: [
      "Sobre la evidencia del MTT|Sus críticas invalidan su valor práctico|Normaliza la recaída y ofrece un lenguaje común|El estadio previo predice el resultado|Ninguna crítica invalida su valor práctico: recuerda que no todos llegan igual de dispuestos y desaconseja empujar a quien no ha decidido."
    ],
    seq: [],
    cls: [
      "Evidencia sobre el MTT|Apoyado: el estadio previo predice el resultado; el cambio no es lineal; las recaídas son frecuentes|No demostrado: estadios como categorías discretas; validez de los cortes temporales; superioridad del ajuste por estadio"
    ] }
] },
{ n: 6, t: "La entrevista motivacional", cap: 2, pir: "alta", mods: [
  { t: "Origen, definición y espíritu",
    tip: "La entrevista motivacional (EM) nace con Miller (1983) frente al tratamiento confrontativo del alcoholismo: la falta de motivación es en buena parte un producto de la interacción. Miller y Rollnick la definen (2013) como un estilo de conversación colaborativo y centrado en la persona cuyo objetivo es resolver la ambivalencia. Su espíritu tiene cuatro componentes y, a diferencia de la terapia de Rogers, es directiva.",
    v: [
      "Entrevista motivacional=Estilo colaborativo y centrado en la persona que refuerza su motivación propia",
      "Ambivalencia=Querer y no querer cambiar a la vez, foco central de la EM",
      "Reflejo de corrección=Tendencia del profesional a señalar el problema y dar la solución",
      "Colaboración=Trabajar con la persona como experta en su propia vida",
      "Aceptación=Respetar su valor y autonomía con empatía, sin aprobar todo lo que hace",
      "Compasión=Buscar activamente el bienestar del otro, no el propio interés",
      "Evocación=Sacar las razones y recursos que la persona ya tiene",
      "Empoderamiento=Término que sustituye a la evocación en la 4.ª edición (2023)"
    ],
    g: [
      "Miller propuso en ___ que la falta de motivación es en buena parte un producto de la interacción.|1983|1991|2002",
      "Ante la ambivalencia, el reflejo de ___ suele ser contraproducente.|corrección|doble cara|resumen",
      "A diferencia de la terapia centrada en la persona de Rogers, la EM es ___.|directiva|empática|colaborativa",
      "Reconocer de forma explícita la autonomía del paciente reduce la ___.|reactancia|ambivalencia|discrepancia",
      "En la 4.ª edición (2023), la evocación se sustituye por el ___.|empoderamiento|compromiso|enfoque"
    ],
    tf: [
      "La aceptación en la EM implica estar de acuerdo con la conducta del paciente.|F|Se puede respetar plenamente la autonomía de quien fuma sin considerar que fumar sea una buena idea.",
      "Según la EM, las razones para cambiar deben salir del paciente, no del terapeuta.|V",
      "Miller y Rollnick sostienen que, sin el espíritu adecuado, las técnicas de la EM se vuelven manipulación.|V",
      "La EM es un conjunto de técnicas que solo puede aplicarse como tratamiento independiente.|F|Es un estilo, no un conjunto de trucos, y puede usarse sola o dentro de otro tratamiento."
    ],
    q: [
      "Ante un paciente ambivalente, el terapeuta dice: «Tiene que dejar de beber ya». El paciente responde: «Tampoco bebo tanto». ¿Qué ha ocurrido?|El reflejo de corrección provocó defensa|El terapeuta desarrolló la discrepancia|El paciente expresó discurso movilizador|Señalar el problema y dar la solución lleva al paciente a defender la otra mitad de su ambivalencia.",
      "¿Qué componente del espíritu de la EM no debe confundirse con la lástima o la condescendencia?|Compasión|Aceptación|Colaboración|La compasión es buscar activamente el bienestar del otro. La aceptación, por su parte, no equivale a aprobar todo.",
      "Según Miller, ¿de dónde procede en buena parte la falta de motivación?|De la interacción con el profesional|De un rasgo fijo del paciente|De la negación patológica del problema|Si el terapeuta empuja, el paciente se defiende, y si discute, el paciente argumenta a favor de seguir igual.",
      "¿Qué rasgo diferencia la EM de la terapia centrada en la persona de Rogers?|Su carácter directivo|Su uso de la empatía|Su énfasis en la aceptación|Comparte empatía y aceptación con Rogers, pero orienta la conversación de forma deliberada hacia el cambio de una conducta concreta."
    ],
    inc: [
      "Sobre la definición de la EM (2013)|El terapeuta aporta las razones del cambio|Es un estilo, no un conjunto de trucos|Busca la motivación propia del paciente|Las razones para cambiar deben salir del paciente. El objetivo central es resolver su ambivalencia."
    ],
    seq: [],
    cls: [] },
  { t: "Principios clásicos y habilidades OARS",
    tip: "Las ediciones de 1991 y 2002 resumían la EM en cuatro principios: expresar empatía, desarrollar la discrepancia, rodar con la resistencia y apoyar la autoeficacia. Rodar con la resistencia es lo contrario de confrontarla. La EM se apoya en las habilidades OARS (preguntas abiertas, afirmaciones, reflejos y resúmenes), usadas de forma estratégica a favor del cambio. Los reflejos son la herramienta más importante.",
    v: [
      "Expresar empatía=Comprender sin juzgar y comunicarlo, tratando la ambivalencia como normal",
      "Desarrollar la discrepancia=Ayudar a percibir la distancia entre la conducta actual y las metas o valores",
      "Rodar con la resistencia=No discutir la oposición y tomarla como señal para cambiar de estrategia",
      "Apoyar la autoeficacia=Reforzar la confianza en poder cambiar, porque sin esperanza no hay cambio",
      "Reflejo complejo=Devuelve lo dicho añadiendo un significado o sentimiento implícito",
      "Reflejo de doble cara=Recoge los dos lados de la ambivalencia en una misma frase",
      "Afirmaciones=Reconocimiento sincero y concreto de esfuerzos, valores y fortalezas",
      "Preguntar, informar, preguntar=Fórmula para dar información o consejo con permiso"
    ],
    g: [
      "En la EM se recomienda hacer más ___ que preguntas.|reflejos|resúmenes|afirmaciones",
      "Los ___ devuelven al paciente sus propios argumentos a favor del cambio, agrupados para que pesen más.|resúmenes|reflejos simples|afirmaciones",
      "Al desarrollar la discrepancia, quien la descubre es ___.|el paciente|el terapeuta|la familia",
      "Un reflejo ___ repite o parafrasea lo que ha dicho el paciente.|simple|complejo|de doble cara",
      "Las afirmaciones deben ser sinceras y concretas, no ___ genéricos.|halagos|resúmenes|consejos"
    ],
    tf: [
      "Rodar con la resistencia consiste en confrontar con firmeza la negación del problema.|F|Es lo contrario: no discutir ni confrontar y tomar la oposición como señal para cambiar de estrategia.",
      "Usar las habilidades OARS equivale a hacer entrevista motivacional.|F|Se usan en cualquier entrevista clínica. Lo propio de la EM es usarlas de forma estratégica a favor del cambio.",
      "Una cadena de preguntas, aunque sean abiertas, deja al paciente en una posición pasiva.|V",
      "Los cuatro principios clásicos de la EM proceden de las ediciones de 1991 y 2002.|V"
    ],
    q: [
      "Un paciente comenta que salir con sus amigos le encanta, pero que odia cómo se siente al día siguiente. ¿Qué respuesta es un reflejo de doble cara?|«Le gusta salir y le pesa el día después»|«¿Cuántas noches sale usted a la semana?»|«Debería salir menos con esos amigos»|El reflejo de doble cara recoge los dos lados de la ambivalencia. Las otras opciones son una pregunta cerrada y un reflejo de corrección.",
      "Un padre que valora estar con sus hijos nota que las tardes de apuestas en el bar le alejan de ellos. ¿Qué principio se trabaja?|Desarrollar la discrepancia|Rodar con la resistencia|Apoyar la autoeficacia|El paciente percibe la distancia entre su conducta actual y sus valores. La discrepancia la descubre él, no la impone el terapeuta.",
      "¿Qué hace que el uso de OARS sea propio de la EM?|Reflejar más el discurso a favor del cambio|Emplearlas solo durante la primera sesión|Combinarlas con una confrontación directa|Lo propio de la EM es usarlas de forma estratégica: reflejar y resumir más lo que el paciente dice a favor del cambio.",
      "¿Qué microhabilidad considera la EM su herramienta más importante?|Los reflejos|Las preguntas abiertas|Los resúmenes|Los reflejos son la herramienta central, y se recomienda hacer más reflejos que preguntas."
    ],
    inc: [
      "Sobre los principios clásicos de la EM|Apoyar la autoeficacia es imponer metas|Expresar empatía trata la ambivalencia como normal|Rodar con la resistencia evita discutir|Apoyar la autoeficacia es reforzar la confianza del paciente en que puede cambiar, porque la motivación sin esperanza no produce cambio."
    ],
    seq: [],
    cls: [] },
  { t: "Cuatro procesos y discurso de cambio",
    tip: "En la 3.ª edición (Miller y Rollnick, 2013), la EM se organiza en cuatro procesos que se apoyan unos en otros: vincular, enfocar, evocar y planificar. El discurso de cambio puede ser preparatorio (DARN: deseo, capacidad, razones, necesidad) o movilizador (CAT: compromiso, activación, dar pasos). La antigua resistencia se divide en discurso de mantenimiento, sobre la conducta, y discordia, sobre la relación.",
    v: [
      "Vincular=Establecer una relación de trabajo de confianza, base de todo lo demás",
      "Enfocar=Acordar una dirección con una o varias metas de cambio concretas",
      "Evocar=Lograr que la persona exprese sus propias motivaciones, núcleo de la EM",
      "Planificar=Ayudar a comprometerse con un plan concreto y a formularlo",
      "Discurso de cambio=Cualquier expresión del paciente que favorece el cambio",
      "Discurso de mantenimiento=Expresiones a favor de no cambiar, parte normal de la ambivalencia",
      "Discordia=Tensión en la relación entre paciente y terapeuta",
      "Hipótesis técnica=Las habilidades aumentan el discurso de cambio y este media en el resultado"
    ],
    g: [
      "«Me gustaría tener la cabeza más despejada» es discurso preparatorio de ___.|deseo|necesidad|razones",
      "«Esta semana no he comprado» es discurso movilizador de ___.|dar pasos|activación|compromiso",
      "«Tengo que hacer algo, me están echando de clase» es discurso preparatorio de ___.|necesidad|capacidad|deseo",
      "El núcleo específico de la EM es el proceso de ___.|evocar|enfocar|planificar",
      "La discordia suele indicar que el terapeuta está ___ demasiado.|empujando|reflejando|resumiendo"
    ],
    tf: [
      "Los cuatro procesos de la EM se introdujeron en la primera edición del manual, de 1991.|F|Llegan con la 3.ª edición (2013). En 1991 y 2002 la EM se organizaba en principios.",
      "«Creo que podría dejarlo si me lo propongo» es discurso preparatorio de capacidad.|V",
      "El discurso de mantenimiento se refiere a la relación terapéutica y exige repararla.|F|Se refiere a la conducta. Lo que afecta a la relación y exige reparación es la discordia.",
      "Los procesos no son una secuencia rígida: si el vínculo se resiente durante la planificación, hay que volver a él.|V"
    ],
    q: [
      "En la tercera sesión, una paciente dice: «No sé para qué vengo, usted no me entiende». ¿Qué conviene hacer?|Reparar la relación y reconocer su autonomía|Reflejar sin amplificar su discurso en contra|Pasar a planificar con discurso movilizador|Es discordia, tensión en la relación: se repara disculpándose, reconociendo la autonomía o cambiando de tema.",
      "«Voy a dejarlo a partir del lunes» es un ejemplo de discurso…|movilizador de compromiso|preparatorio de deseo|movilizador de activación|Anuncia una decisión concreta: es compromiso, dentro del discurso movilizador (CAT).",
      "¿En qué edición se dividió la resistencia en discurso de mantenimiento y discordia?|La de 2013|La de 1991|La de 2002|Fue en la 3.ª edición (2013), la misma que introdujo los cuatro procesos.",
      "¿Qué apoyo empírico tiene la hipótesis técnica de la EM?|Parcial|Completo|Nulo|El discurso de cambio se relaciona con el resultado, pero la cadena causal completa no se ha demostrado de forma consistente."
    ],
    inc: [
      "Sobre el discurso de cambio|«Estoy dispuesto a intentarlo» es preparatorio|El movilizador indica que la persona se pone en marcha|Al planificar se atiende sobre todo al movilizador|«Estoy dispuesto a intentarlo» es activación, un componente del discurso movilizador (CAT)."
    ],
    seq: [
      "Cuatro procesos de la entrevista motivacional|Vincular>Enfocar>Evocar>Planificar"
    ],
    cls: [
      "Discurso de cambio|Preparatorio (DARN): deseo; capacidad; razones; necesidad|Movilizador (CAT): compromiso; activación; dar pasos"
    ] },
  { t: "Eficacia, Proyecto MATCH y usos fuera de las adicciones",
    tip: "Lundahl et al. (2010), con 119 estudios, hallaron un efecto de g de 0,28 frente a controles débiles, modesto pero duradero, y de g de 0,09, no significativo, frente a tratamientos activos. En el Proyecto MATCH (1997) tres tratamientos muy distintos dieron resultados similares y el único emparejamiento robusto fue la gravedad psiquiátrica en la rama ambulatoria. La EM no es solo para adicciones.",
    v: [
      "Lundahl et al. (2010)=Metaanálisis de referencia sobre la EM, con 119 estudios",
      "Controles débiles=Lista de espera, no tratamiento o materiales escritos",
      "Proyecto MATCH=Ensayo de 1997 sobre emparejar paciente y tratamiento en el alcoholismo",
      "MET=Adaptación breve de la EM con retroalimentación personalizada de la evaluación",
      "Facilitación de los doce pasos=Doce sesiones para favorecer la implicación en Alcohólicos Anónimos",
      "Gravedad psiquiátrica=Único emparejamiento robusto del MATCH, en la rama ambulatoria",
      "EM como prólogo=Pocas sesiones previas a una TCC para aumentar la implicación",
      "Retroalimentación personalizada=Devolución de la evaluación, como cuánto bebe alguien frente a la población"
    ],
    g: [
      "Frente a controles débiles, Lundahl et al. hallaron un efecto de g de ___.|0,28|0,09|0,46",
      "El Proyecto MATCH incluyó ___ pacientes repartidos en dos ramas.|1.726|8.238|1.053",
      "En el Proyecto MATCH, la MET constaba de ___ sesiones.|cuatro|doce|ocho",
      "El único emparejamiento robusto del MATCH apareció en la rama ___.|ambulatoria|hospitalaria|de continuación",
      "Frente a tratamientos activos, la EM resulta comparable, habitualmente con ___ sesiones.|menos|más|las mismas"
    ],
    tf: [
      "Según Lundahl et al. (2010), la EM fue claramente superior a los tratamientos activos, con g de 0,28.|F|El 0,28 es frente a controles débiles. Frente a tratamientos activos fue de 0,09, no significativo.",
      "En el Proyecto MATCH se confirmaron casi todas las hipótesis de emparejamiento.|F|Casi ninguna se confirmó. El único emparejamiento robusto fue la gravedad psiquiátrica en la rama ambulatoria.",
      "El metaanálisis de Lundahl et al. incluyó estudios sobre dieta, ejercicio, adherencia a tratamientos y juego.|V",
      "El efecto de la EM frente a controles débiles se mantuvo en el seguimiento.|V"
    ],
    q: [
      "Un centro ofrece a un bebedor cuatro sesiones en las que, con estilo de EM, se le devuelve cuánto bebe comparado con la población. ¿Qué aplica?|Terapia de incremento motivacional|Entrevista motivacional clásica|Facilitación de los doce pasos|La MET añade a la EM una retroalimentación personalizada de la evaluación inicial. Confundirla con la EM clásica es una trampa típica.",
      "¿Qué resultado global obtuvo el Proyecto MATCH?|Mejoras importantes y diferencias mínimas|Superioridad clara de la TCC de habilidades|Superioridad de la MET pese a sus pocas sesiones|Los tres tratamientos mejoraron mucho y apenas se diferenciaron, aunque la MET tenía solo cuatro sesiones.",
      "¿Qué parte del funcionamiento de la EM sigue en debate?|Si el discurso de cambio media el resultado|Si la EM supera a los controles débiles|Si la EM tiene utilidad fuera del alcohol|La hipótesis técnica tiene apoyo parcial. Las otras dos cuestiones están respaldadas por Lundahl et al. (2010).",
      "¿Para qué se usa la EM como prólogo de otros tratamientos?|Para aumentar la implicación del paciente|Para sustituir la evaluación diagnóstica|Para acortar la duración total de la TCC|Unas pocas sesiones de EM antes de una TCC buscan aumentar la implicación del paciente en el tratamiento."
    ],
    inc: [
      "Sobre el Proyecto MATCH|Comparó tres tratamientos de 24 semanas|Incluyó una rama de pacientes ambulatorios|Suele citarse en el debate de factores comunes|Los tres tratamientos duraban 12 semanas. El estudio es un argumento frecuente en el debate entre factores comunes y específicos."
    ],
    seq: [],
    cls: [
      "Resultados de Lundahl et al. (2010)|Frente a controles débiles: g de 0,28; efecto duradero; lista de espera|Frente a tratamientos activos: g de 0,09; diferencia no significativa; menos sesiones"
    ] }
] },
{ n: 7, t: "Psicoanálisis y psicoterapias psicodinámicas", cap: 3, pir: "media", mods: [
  { t: "El encuadre psicoanalítico: asociación libre, transferencia e interpretación",
    tip: "Para el psicoanálisis, muchos síntomas son formaciones de compromiso ante un conflicto poco consciente, y curar es hacer consciente lo inconsciente. El encuadre clásico incluye varias sesiones semanales y diván. El paciente asocia libremente y el analista escucha con atención flotante. La interpretación, preparada por la clarificación y la confrontación, busca un insight emocional que exige elaboración.",
    v: [
      "Formación de compromiso=Síntoma como solución parcial a un conflicto entre deseos, prohibiciones y realidad",
      "Encuadre=Condiciones estables del tratamiento, como horario, frecuencia, honorarios y reglas",
      "Asociación libre=Regla fundamental: decir todo lo que se ocurra, aunque parezca absurdo",
      "Atención flotante=Escucha del analista sin privilegiar de antemano ningún contenido",
      "Contratransferencia=Reacciones emocionales del terapeuta ante el paciente",
      "Neutralidad=No tomar partido por ninguna fuerza en conflicto ni imponer valores",
      "Insight=Comprensión emocional, y no solo intelectual, del conflicto",
      "Elaboración=Volver sobre el patrón en situaciones distintas tras comprenderlo"
    ],
    g: [
      "Freud vio la transferencia primero como obstáculo y después como ___ del tratamiento.|motor|objetivo|encuadre",
      "Señalar al paciente una contradicción, sin tono hostil, se denomina ___.|confrontación|clarificación|interpretación",
      "En el psicoanálisis, la resistencia no se combate: se ___ como información sobre el conflicto.|analiza|elimina|refuerza",
      "El diván, con el analista fuera de la vista, busca reducir los estímulos ___.|externos|internos|transferenciales",
      "Freud desarrolló el método a partir del trabajo con pacientes histéricas que compartió con ___.|Breuer|Jung|Adler"
    ],
    tf: [
      "La tradición posterior a Freud usa la contratransferencia como fuente de información sobre el paciente.|V",
      "La interpretación se impone al paciente como una verdad sobre su conflicto.|F|Se ofrece como hipótesis, no se impone, y suele ir precedida de clarificación y confrontación.",
      "La atención flotante es la regla fundamental que debe seguir el paciente.|F|La regla fundamental del paciente es la asociación libre. La atención flotante es su contrapartida en el analista.",
      "Un insight aislado rara vez basta, por lo que se requiere elaboración.|V"
    ],
    q: [
      "Lucía llega tarde tras saber que su terapeuta se va de vacaciones. La terapeuta le dice: «Hablas de que te da igual, pero llevas tres semanas llegando tarde». ¿Qué intervención es?|Confrontación|Interpretación|Clarificación|Señala una contradicción sin hostilidad. La interpretación uniría la conducta con su historia, y la clarificación pide precisar lo dicho.",
      "Una terapeuta nota irritación ante un paciente y la usa para entender qué provoca él en los demás. ¿Qué está usando?|La contratransferencia|La transferencia|La atención flotante|Son reacciones del terapeuta, usadas como información. La transferencia es lo que el paciente revive con el terapeuta.",
      "¿Qué intervención comunica un significado no reconocido uniendo relato, conducta en sesión e historia?|Interpretación|Clarificación|Neutralidad|Es la intervención por excelencia del psicoanálisis y busca el insight.",
      "Según la premisa clínica del psicoanálisis, curar consiste en…|hacer consciente lo inconsciente|eliminar el síntoma por condicionamiento|reforzar la defensa más adaptativa|Curar es hacer consciente el conflicto y ampliar el margen de elección del paciente."
    ],
    inc: [
      "Sobre el encuadre psicoanalítico clásico|Incluye una sesión semanal cara a cara|Incluye el uso del diván|Fija horario, frecuencia y honorarios|El psicoanálisis clásico incluye varias sesiones por semana y diván. La sesión semanal cara a cara es propia de las terapias breves."
    ],
    seq: [
      "De la clarificación al cambio|Clarificación>Confrontación>Interpretación>Elaboración"
    ],
    cls: [
      "Conceptos del método psicoanalítico|Del paciente: asociación libre; transferencia; resistencia|Del analista: atención flotante; contratransferencia; neutralidad"
    ] },
  { t: "Terapias breves y el continuo expresivo-de apoyo",
    tip: "Malan, Sifneos, Mann y Davanloo diseñaron psicoterapias psicodinámicas breves que comparten foco, tiempo limitado y mayor actividad del terapeuta, y seleccionaban pacientes motivados. Gabbard describió un continuo expresivo-de apoyo cuya elección depende de los recursos del paciente en cada momento. En el Proyecto Menninger, Wallerstein (1986) observó que el apoyo producía más cambio estructural del esperado.",
    v: [
      "Foco=Conflicto central acordado al inicio sobre el que se trabaja en exclusiva",
      "Tiempo limitado=Final fijado de antemano, usado como parte del tratamiento",
      "Polo expresivo=Interpretación, análisis de la transferencia y búsqueda de insight",
      "Polo de apoyo=Validación, consejo, prueba de realidad y refuerzo de defensas adaptativas",
      "Continuo expresivo-de apoyo=Gradiente de intervenciones descrito por Gabbard",
      "Proyecto Menninger=Seguimiento de pacientes tratados con psicoanálisis y psicoterapias dinámicas",
      "Cambio estructural=Modificación duradera de la personalidad, más allá del síntoma",
      "Mann=Autor que estructuró su terapia breve en un número fijo de sesiones"
    ],
    g: [
      "Entre los polos del continuo se sitúan la clarificación, la ___ y el estímulo a seguir hablando.|confrontación|interpretación|validación",
      "Una persona en plena crisis, con poca capacidad para regular sus emociones, necesita primero ___.|apoyo|interpretación|insight",
      "Frente al analista clásico, el terapeuta de la terapia breve es más ___.|activo|neutral|silencioso",
      "Las terapias breves exigían ___ pacientes motivados y con un problema delimitable.|seleccionar|derivar|excluir",
      "Los resultados del Proyecto Menninger los publicó ___ en 1986.|Wallerstein|Gabbard|Luborsky"
    ],
    tf: [
      "La psicoterapia psicodinámica breve suele trabajar cara a cara y con una sesión semanal.|V",
      "Según Wallerstein (1986), solo la interpretación produjo cambios estructurales duraderos.|F|Los elementos de apoyo produjeron más cambio estructural del esperado, lo que cuestiona la jerarquía clásica.",
      "En el continuo de Gabbard, la validación y el consejo pertenecen al polo expresivo.|F|Pertenecen al polo de apoyo. El expresivo incluye la interpretación, el análisis de la transferencia y el insight.",
      "La mayoría de las terapias reales se mueven a lo largo del continuo según la fase del tratamiento.|V"
    ],
    q: [
      "Javier acude tras una ruptura, duerme mal y bebe más. Primero se ordena su rutina y luego se explora por qué sus relaciones terminan igual. ¿Cómo se describe este recorrido?|Del polo de apoyo al expresivo|Del polo expresivo al de apoyo|Siempre dentro del polo expresivo|Estabilizar y reforzar lo que ya hace bien es apoyo. Explorar su papel en la repetición es trabajo expresivo.",
      "¿Qué rasgo NO comparten las psicoterapias psicodinámicas breves?|Duración abierta|Foco acordado|Terapeuta activo|Las terapias breves fijan de antemano el final y usan la conciencia del límite como parte del tratamiento.",
      "¿De qué depende sobre todo la elección entre intervenciones expresivas y de apoyo?|De los recursos del paciente|De la orientación del terapeuta|Del número de sesiones pactado|Depende de los recursos del paciente en ese momento. El trabajo expresivo exige tolerar la ansiedad de explorar.",
      "¿Qué objetivo es propio del psicoanálisis clásico frente a la terapia breve?|Reorganizar la personalidad|Cambiar el patrón conflictivo|Reducir los síntomas del foco|El clásico aspira a una reorganización profunda. La breve busca cambios en el patrón conflictivo y en los síntomas."
    ],
    inc: [
      "Sobre el Proyecto Menninger|Mostró que el apoyo es una técnica de segunda|Siguió a pacientes en tratamientos psicodinámicos|Lo publicó Wallerstein en 1986|Cuestiona justo esa jerarquía: el apoyo produjo más cambio estructural del esperado, sin invalidar la interpretación."
    ],
    seq: [],
    cls: [
      "Continuo de Gabbard|Polo expresivo: interpretación; análisis de la transferencia; búsqueda de insight|Zona intermedia: clarificación; confrontación; estímulo a seguir hablando|Polo de apoyo: validación; consejo; prueba de realidad"
    ] },
  { t: "Modelos manualizados: TRCC, mentalización y transferencia",
    tip: "Los modelos manualizados permitieron enseñar, medir y someter a ensayo la terapia psicodinámica. Luborsky (1984) creó la terapia expresivo-de apoyo y el TRCC: deseo, respuesta del otro y respuesta del self. Bateman y Fonagy desarrollaron la MBT y Kernberg la TFP, ambas para el TLP. La MBT ha reducido autolesiones y suicidabilidad frente a la atención habitual, con evidencia de baja calidad.",
    v: [
      "TRCC=Patrón relacional de deseo, respuesta del otro y respuesta del self (Luborsky)",
      "Narraciones relacionales=Episodios con otras personas que el paciente cuenta en sesión",
      "Deseo (D)=Lo que el paciente quiere de los demás o para sí mismo",
      "Respuesta del otro (RO)=Cómo reaccionan los demás o cómo espera que reaccionen",
      "Respuesta del self (RS)=Cómo responde el paciente en emociones, pensamientos, conductas y síntomas",
      "Mentalización=Entender la conducta propia y ajena en términos de estados mentales",
      "Postura de no saber=Actitud del terapeuta de la MBT que fomenta la curiosidad por la mente",
      "Contrato de la TFP=Acuerdo inicial sobre las condiciones del trabajo y las conductas de riesgo"
    ],
    g: [
      "La terapia focalizada en la transferencia fue desarrollada por ___.|Kernberg|Fonagy|Luborsky",
      "Según la MBT, la mentalización se derrumba con activación emocional intensa, sobre todo en contextos de ___.|apego|trabajo|ocio",
      "La TFP parte de que, en el TLP, las representaciones de sí y de los demás están muy ___.|escindidas|integradas|estables",
      "Luborsky publicó su manual de terapia expresivo-de apoyo en ___.|1984|1986|1999",
      "Cuando la activación es alta, la MBT evita las interpretaciones ___.|complejas|breves|empáticas"
    ],
    tf: [
      "La MBT fue desarrollada por Kernberg para el trastorno límite de la personalidad.|F|La MBT es de Bateman y Fonagy. Kernberg desarrolló la terapia focalizada en la transferencia (TFP).",
      "El TRCC es circular: la respuesta del self suele confirmar la respuesta del otro que se temía.|V",
      "La TFP es más expresiva que la MBT y trabaja la transferencia aquí y ahora.|V",
      "En la MBT, el terapeuta interpreta conflictos profundos para reducir la impulsividad.|F|No interpreta conflictos profundos: ayuda a recuperar la curiosidad por lo que pasa en la mente propia y ajena."
    ],
    q: [
      "Marta quiere que su opinión cuente, espera que la ignoren y se calla sintiéndose invisible. En el TRCC, callarse y sentirse invisible es…|la respuesta del self|la respuesta del otro|el deseo|Es cómo responde la propia paciente. Al callarse, nadie la tiene en cuenta y el patrón se refuerza.",
      "Un terapeuta pregunta: «¿Qué crees que pensaba él cuando no contestó al mensaje?». ¿Con qué modelo encaja mejor?|Con la MBT|Con la TFP|Con el TRCC|La MBT busca recuperar la curiosidad por los estados mentales propios y ajenos desde una postura de no saber.",
      "¿Qué respuesta dieron los modelos manualizados a la crítica clásica a la tradición psicodinámica?|Hacerla enseñable, medible y comprobable|Abandonar el concepto de transferencia|Sustituir la interpretación por técnicas conductuales|Ante la crítica de que no podía investigarse, se describieron tratamientos con precisión suficiente para enseñarse y ponerse a prueba.",
      "¿Con qué calidad de evidencia redujo la MBT autolesiones y suicidabilidad en el TLP según Storebø et al. (2020)?|Calidad baja|Calidad alta|Calidad moderada|Frente a la atención habitual, la MBT redujo autolesiones y suicidabilidad, con evidencia de baja calidad."
    ],
    inc: [
      "Sobre la TFP de Kernberg|Evita trabajar la transferencia|Empieza con un contrato de trabajo|Está pensada para pacientes con TLP|La TFP se centra en clarificar, confrontar e interpretar lo que ocurre en la transferencia aquí y ahora."
    ],
    seq: [
      "Componentes del TRCC en su orden|Deseo>Respuesta del otro>Respuesta del self"
    ],
    cls: [
      "Modelos manualizados psicodinámicos|Luborsky: TRCC; terapia expresivo-de apoyo; narraciones relacionales|Bateman y Fonagy: MBT; mentalización; postura de no saber|Kernberg: TFP; representaciones escindidas; contrato inicial"
    ] },
  { t: "Evidencia y controversias de la tradición psicodinámica",
    tip: "La terapia psicodinámica sí tiene evidencia: ECA y metaanálisis favorables, sobre todo para formas breves en depresión y modelos manualizados en el TLP. La TCC tiene más volumen de evidencia, pero no es claramente superior (Cuijpers et al., 2023). El efecto de 1,8 de Leichsenring y Rabung (2008) se calculó con solo 7 ensayos y se considera inverosímil. Siguen en debate los ensayos largos, el efecto lealtad y la medición del cambio estructural.",
    v: [
      "Shedler (2010)=Revisión narrativa favorable publicada en American Psychologist",
      "Leichsenring y Rabung=Metaanálisis en JAMA (2008) sobre terapia psicodinámica de larga duración",
      "Storebø et al. (2020)=Revisión Cochrane sobre el TLP con resultados favorables a la MBT",
      "Formas breves en depresión=Ámbito en que la terapia psicodinámica cuenta con ECA favorables",
      "Efecto lealtad=Tendencia de los resultados a favorecer la terapia preferida por los investigadores",
      "Dosis frente a tipo=Duda sobre si el beneficio de una terapia larga viene de más horas",
      "Siete ensayos comparativos=Base del efecto de 1,8 frente a tratamientos más breves",
      "Luborsky et al. (1999)=Estudio de referencia sobre el sesgo hacia la terapia preferida"
    ],
    g: [
      "El metaanálisis de Leichsenring y Rabung incluyó 23 estudios con ___ pacientes.|1.053|1.726|8.238",
      "El efecto entre grupos de Leichsenring y Rabung frente a tratamientos más breves fue de ___.|1,8|0,68|0,46",
      "Entre tratamientos activos bien controlados, la regla general es la ___.|equivalencia|superioridad|inferioridad",
      "La revisión de Shedler (2010) se publicó en la revista ___.|American Psychologist|JAMA|Addiction",
      "La atención a los patrones relacionales que se repiten se integró después en la terapia de ___.|esquemas|conducta|aceptación"
    ],
    tf: [
      "La TCC ha demostrado ser claramente superior a la terapia psicodinámica.|F|Tiene más volumen de evidencia, pero no es claramente superior (Cuijpers et al., 2023). La regla es la equivalencia.",
      "El intervalo de confianza del efecto de Leichsenring y Rabung (2008) es muy amplio.|V",
      "Está demostrado que la terapia psicodinámica larga supera a la breve.|F|No está claro, y cuando la larga supera a la breve el beneficio podría deberse a más horas de tratamiento.",
      "Es difícil aleatorizar a pacientes a años de tratamiento, y por eso los ensayos de larga duración son escasos.|V"
    ],
    q: [
      "Un compañero afirma: «La psicodinámica no tiene ningún ensayo controlado». ¿Qué respuesta es la más ajustada?|Tiene ECA favorables, sobre todo en depresión y TLP|Tiene ensayos y además supera con claridad a la TCC|Es cierto: solo dispone de estudios de caso único|Hay ECA y metaanálisis favorables, sobre todo de formas breves en depresión y de modelos manualizados en el TLP.",
      "¿Por qué se critica el efecto de 1,8 de Leichsenring y Rabung (2008)?|Se basa en 7 ensayos y resulta inverosímil|Se obtuvo comparando con un fármaco placebo|Procede de pacientes sin ningún trastorno|Un efecto tan grande entre dos tratamientos activos, con tan pocos ensayos y un intervalo enorme, es poco creíble.",
      "¿Qué controversia se refiere a la meta propia de la tradición psicodinámica?|Medir el cambio estructural|Controlar el efecto lealtad|Aleatorizar tratamientos largos|La tradición aspira a cambios en la personalidad, más difíciles de definir y medir de forma fiable que los síntomas.",
      "Una terapia psicodinámica de dos años supera a una de veinte sesiones. ¿Qué duda metodológica surge?|Dosis frente a tipo de terapia|Efecto lealtad frente a alianza|Eficacia frente a efectividad|No está claro si el beneficio procede del modelo o simplemente de más horas de tratamiento."
    ],
    inc: [
      "Sobre la evidencia de la terapia psicodinámica|Carece de metaanálisis favorables|Tiene ECA de formas breves en depresión|La MBT tiene apoyo en el TLP|Existen ECA y metaanálisis favorables. Lo que se discute es la calidad de los ensayos de larga duración."
    ],
    seq: [],
    cls: [] }
] },
{ n: 8, t: "Terapia y modificación de conducta", cap: 3, pir: "alta", mods: [
  { t: "Wolpe y la desensibilización sistemática",
    tip: "Wolpe (1958) formuló la inhibición recíproca: una respuesta incompatible con la ansiedad, la relajación muscular basada en Jacobson, la inhibe ante el estímulo temido. La desensibilización sistemática tiene tres pasos: relajación, jerarquía puntuada en USA y presentación graduada en imaginación, sin subir hasta que la ansiedad del ítem baje. Es contracondicionamiento, a diferencia de la inundación.",
    v: [
      "Entrenamiento en relajación=Primer paso de la DS: aprender a relajarse con rapidez y fiabilidad",
      "USA=Unidades subjetivas de ansiedad, de 0 a 100",
      "Jerarquía de ansiedad=Situaciones temidas ordenadas de menor a mayor malestar",
      "Contracondicionamiento=Sustitución de la respuesta de ansiedad por otra incompatible",
      "Inundación=Exposición intensa desde el principio, sin respuesta incompatible",
      "Presentación graduada=Imaginar los ítems relajado y subir solo cuando el actual ya no angustia",
      "Mary Cover Jones=Autora que eliminó en 1924 el miedo de Peter a los conejos",
      "Relajación progresiva=Técnica de Jacobson (1938) que Wolpe usó como respuesta incompatible"
    ],
    g: [
      "Wolpe publicó Psychotherapy by Reciprocal Inhibition en ___.|1958|1938|1953",
      "En la DS solo se sube al siguiente ítem cuando el actual ya no produce ansiedad ___.|apreciable|máxima|imaginada",
      "El formato original de la desensibilización sistemática es en ___.|imaginación|vivo|grupo",
      "En la inundación se permite que la ansiedad ___ y se espera a que baje.|suba|desaparezca|se inhiba",
      "Como respuesta incompatible con la ansiedad, Wolpe eligió la relajación ___.|muscular|hipnótica|imaginada"
    ],
    tf: [
      "La inundación es una técnica de contracondicionamiento, igual que la desensibilización sistemática.|F|La inundación no añade ninguna respuesta incompatible con la ansiedad, así que no es contracondicionamiento.",
      "La jerarquía de la DS es personal: dos personas con el mismo miedo pueden ordenarla de forma distinta.|V",
      "Si aparece ansiedad durante la DS, el paciente debe seguir imaginando la escena hasta que se agote.|F|Lo indica, deja de imaginarla y vuelve a relajarse. Esperar a que la ansiedad baje es propio de la inundación.",
      "La DS fue uno de los primeros tratamientos psicológicos sometidos a estudios controlados.|V"
    ],
    q: [
      "Una paciente con miedo a volar, ya relajada, imagina el primer ítem de su jerarquía y nota ansiedad. ¿Qué indica la DS?|Parar, relajarse y repetir el ítem|Seguir imaginando hasta que baje|Saltar a un ítem de mayor USA|Lo indica, deja de imaginar y vuelve a relajarse. Solo se sube cuando el ítem actual ya no produce ansiedad apreciable.",
      "Según la investigación posterior, ¿qué ingrediente de la DS resultó decisivo?|El contacto repetido con lo temido|La relajación muscular profunda|La imaginación de las escenas|El ingrediente decisivo parecía ser la exposición. La DS pasó a verse como una forma gradual y en imaginación de ella.",
      "¿Cuándo se usa hoy sobre todo la DS?|Si la exposición en vivo es difícil|Si el miedo es intenso desde el inicio|Si el paciente no sabe relajarse bien|Se reserva para cuando la exposición en vivo es difícil de organizar o el paciente no acepta empezar por ella.",
      "En la DS, ¿qué función cumple la relajación?|Respuesta incompatible con la ansiedad|Refuerzo positivo de la evitación|Estímulo discriminativo de la exposición|Es el núcleo de la inhibición recíproca de Wolpe: una respuesta incompatible que inhibe la ansiedad."
    ],
    inc: [
      "Sobre la desensibilización sistemática|Su intensidad es alta desde el principio|Ordena los ítems de menor a mayor ansiedad|Busca mantener baja la ansiedad durante la técnica|La DS es gradual, de abajo arriba. La intensidad alta desde el principio es propia de la inundación."
    ],
    seq: [
      "Pasos de la desensibilización sistemática|Entrenamiento en relajación>Construcción de la jerarquía>Presentación graduada"
    ],
    cls: [
      "Desensibilización o inundación|Desensibilización sistemática: inhibición recíproca; gradual de abajo arriba; ansiedad baja durante la técnica|Inundación: sin respuesta incompatible; intensa desde el principio; se espera a que la ansiedad baje"
    ] },
  { t: "La exposición y el aprendizaje inhibitorio",
    tip: "La exposición es el componente activo central del tratamiento de las fobias, el TOC y el TEPT. Puede ser en vivo, en imaginación, interoceptiva, con prevención de respuesta o con realidad virtual. El modelo de aprendizaje inhibitorio (Craske et al., 2014) desplaza al de habituación: la exposición no borra la asociación original, sino que crea otra que compite con ella. Importa violar expectativas, variar, retirar conductas de seguridad y practicar en varios contextos.",
    v: [
      "Exposición=Contacto deliberado y repetido con lo temido o evitado, sin escapar",
      "Exposición interoceptiva=Provocar las sensaciones corporales temidas, típica en el pánico",
      "Exposición con prevención de respuesta=Contacto con el disparador de la obsesión sin realizar el ritual",
      "Habituación=La ansiedad sube, alcanza un máximo y baja sola si se permanece",
      "Aprendizaje inhibitorio=Asociación nueva de seguridad que compite con la original (Craske et al., 2014)",
      "Violar expectativas=Diseñar ejercicios que contradigan lo que la persona predice",
      "Conductas de seguridad=Gestos de protección, como llevar agua, que impiden comprobar que sobran",
      "Variabilidad=Cambiar estímulos, intensidad y orden en lugar de repetir el mismo ejercicio"
    ],
    g: [
      "La exposición con prevención de respuesta es la técnica de referencia en el ___.|TOC|TEPT|pánico",
      "La exposición en imaginación es la vía habitual con los recuerdos ___.|traumáticos|obsesivos|fóbicos",
      "Según el aprendizaje inhibitorio, la asociación original entre estímulo y peligro ___.|se mantiene|se borra|se extingue",
      "Practicar en lugares, momentos y compañías distintos busca que lo aprendido se ___.|generalice|extinga|habitúe",
      "El miedo puede volver al cambiar el contexto porque la asociación ___ puede imponerse de nuevo.|original|inhibitoria|operante"
    ],
    tf: [
      "Según el aprendizaje inhibitorio, si la ansiedad no baja durante la sesión, el ejercicio ha fracasado.|F|El objetivo no es que la ansiedad baje en cada sesión, sino que el nuevo aprendizaje sea fuerte y accesible.",
      "La exposición interoceptiva es típica del tratamiento del trastorno de pánico.|V",
      "La indicación tradicional de no salir de la situación hasta que la ansiedad bajara procede del modelo de habituación.|V",
      "La exposición borra la asociación original entre el estímulo y el peligro.|F|Crea una asociación nueva, inhibitoria, que compite con la original. Por eso el miedo puede volver."
    ],
    q: [
      "Andrés teme desmayarse en el metro. Antes de cada viaje estima la probabilidad de desmayarse y después la compara con lo ocurrido. ¿Qué estrategia aplica?|Violar expectativas|Retirar conductas de seguridad|Variabilidad|Cada ejercicio se diseña para contradecir lo que la persona predice. Por eso se le pregunta antes qué teme y con qué probabilidad.",
      "¿En qué trastornos es la exposición el componente activo central?|Fobias, TOC y TEPT|Depresión, TOC y TLP|Depresión, TLP y TEPT|Es uno de los puntos de mayor consenso de toda la psicoterapia.",
      "Según el aprendizaje inhibitorio, ¿cuál es el objetivo clínico de la exposición?|Que lo nuevo sea fuerte y accesible|Que la ansiedad baje en cada sesión|Borrar la asociación con el peligro|Se busca que el aprendizaje de seguridad sea fuerte y accesible en muchas situaciones, no solo que la ansiedad baje.",
      "¿Quiénes formularon en 2014 el modelo de aprendizaje inhibitorio aplicado a la exposición?|Craske et al.|Wolpe et al.|Jacobson et al.|Craske et al. (2014) propusieron que la exposición crea una asociación inhibitoria nueva que compite con la original."
    ],
    inc: [
      "Sobre las modalidades de exposición|La interoceptiva es la habitual en el trauma|Puede ser gradual o intensa, según el caso|Puede ser guiada o bien autoaplicada|Con recuerdos traumáticos se usa la exposición en imaginación. La interoceptiva provoca sensaciones corporales temidas."
    ],
    seq: [],
    cls: [
      "Habituación o aprendizaje inhibitorio|Habituación: la ansiedad baja sola; no salir hasta que baje; el miedo se debilita|Aprendizaje inhibitorio: asociación nueva que compite; violar expectativas; retirar conductas de seguridad"
    ] },
  { t: "Técnicas operantes y análisis funcional",
    tip: "Las técnicas operantes derivan de Skinner: la conducta se mantiene o se debilita según sus consecuencias. Antes de intervenir se hace un análisis funcional A-B-C de antecedentes, conducta y consecuencias. El reforzamiento negativo aumenta la conducta retirando algo aversivo y no es un castigo. La extinción suele producir al principio un aumento pasajero de la conducta.",
    v: [
      "Análisis funcional A-B-C=Identificar antecedentes, conducta y consecuencias que mantienen un problema",
      "Reforzamiento negativo=Retirar un estímulo aversivo tras la conducta, lo que la aumenta",
      "Castigo negativo=Retirar algo agradable tras la conducta para reducirla",
      "Extinción=Dejar de reforzar una conducta que antes se reforzaba",
      "Moldeamiento=Reforzar aproximaciones sucesivas a la conducta final",
      "Encadenamiento=Enseñar una secuencia compleja paso a paso, enlazando cada eslabón",
      "Economía de fichas=Puntos por conductas concretas, canjeables por reforzadores pactados",
      "Contrato de contingencias=Acuerdo escrito de conductas esperadas y sus consecuencias"
    ],
    g: [
      "El tiempo fuera y el coste de respuesta son formas de castigo ___.|negativo|positivo|diferencial",
      "Reforzar una conducta alternativa o incompatible con la problemática se llama reforzamiento ___.|diferencial|negativo|intermitente",
      "El modelado y el ensayo de conducta se basan en el aprendizaje observacional de ___.|Bandura|Skinner|Wolpe",
      "En el esquema A-B-C, la B procede del término inglés ___.|behavior|baseline|belief",
      "Skinner publicó Science and Human Behavior en ___.|1953|1938|1958"
    ],
    tf: [
      "El reforzamiento negativo es una forma suave de castigo.|F|Todo reforzamiento aumenta la conducta. El negativo lo hace retirando un estímulo desagradable.",
      "Al empezar una extinción, la conducta suele aumentar de forma pasajera.|V",
      "El castigo se usa con cautela y siempre junto con el refuerzo de conductas alternativas.|V",
      "Cuando un padre cede ante la rabieta de su hijo, ceder queda reforzado positivamente para el padre.|F|Para el padre es reforzamiento negativo, porque desaparecen los gritos. Para el niño, en cambio, es positivo."
    ],
    q: [
      "Un niño grita en la caja del supermercado y su padre, avergonzado, le compra la chuchería. ¿Qué contingencia mantiene la conducta del niño?|Reforzamiento positivo|Reforzamiento negativo|Castigo negativo|El niño obtiene algo deseado tras la rabieta. Al padre, ceder le refuerza negativamente porque cesan los gritos.",
      "Unos padres retiran la tableta a su hija cada vez que pega a su hermano. ¿Qué procedimiento aplican?|Castigo negativo|Reforzamiento negativo|Extinción|Se retira algo agradable para reducir la conducta. La extinción retiraría el refuerzo que mantenía esa conducta.",
      "Para enseñar a un niño a vestirse, se refuerzan primero intentos aproximados y luego solo los más parecidos a la conducta final. ¿Qué técnica es?|Moldeamiento|Encadenamiento|Modelado|El moldeamiento refuerza aproximaciones sucesivas. El modelado se basa en la observación de un modelo.",
      "¿Por qué conviene advertir a la familia antes de aplicar extinción a las rabietas?|Pueden empeorar al principio|Pueden reaparecer años después|Pueden convertirse en fobias|La extinción suele producir un aumento pasajero de la conducta, por lo que exige constancia."
    ],
    inc: [
      "Sobre las técnicas operantes|La economía de fichas entrega castigos canjeables|El contrato de contingencias es un acuerdo escrito|El moldeamiento refuerza aproximaciones sucesivas|La economía de fichas entrega puntos por conductas concretas, canjeables por reforzadores pactados."
    ],
    seq: [
      "Análisis funcional A-B-C|Antecedentes>Conducta>Consecuencias"
    ],
    cls: [
      "Contingencias operantes|Aumentan la conducta: reforzamiento positivo; reforzamiento negativo|Reducen la conducta: castigo positivo; castigo negativo; extinción"
    ] },
  { t: "La modificación de conducta en España y su evidencia",
    tip: "Terapia de conducta y modificación de conducta designan en la práctica la misma tradición. En España, los manuales de Caballo (1991) y de Labrador, Cruzado y Muñoz (1993) formaron a varias generaciones. La exposición es uno de los resultados más firmes, la activación conductual sola igualó a la terapia cognitiva (Jacobson et al., 1996) y Hofmann et al. (2012) hallaron un apoyo fuerte a la TCC. Pero eficacia no es efectividad.",
    v: [
      "Terapia de conducta=Etiqueta asociada a menudo a técnicas de raíz clásica como la DS",
      "Modificación de conducta=Etiqueta asociada a menudo a las aplicaciones operantes",
      "Caballo (1991)=Coordinador de un manual de técnicas de referencia en España",
      "Labrador, Cruzado y Muñoz=Autores de un manual de técnicas de referencia publicado en 1993",
      "Pérez Álvarez et al. (2003)=Autores de la Guía de tratamientos psicológicos eficaces",
      "Jacobson et al. (1996)=Estudio con 150 deprimidos en el que la activación conductual igualó a la TC",
      "Objetivos observables=Metas definidas de modo que permiten saber si la terapia avanza",
      "Diseños de caso único=ABAB o línea base múltiple para evaluar el efecto en un solo paciente"
    ],
    g: [
      "Becoña et al. (2004) publicaron su revisión en la revista ___.|Papeles del Psicólogo|American Psychologist|Addiction",
      "En Dimidjian et al. (2006), en los pacientes más graves, la activación conductual fue comparable al ___.|antidepresivo|placebo|psicoanálisis",
      "Hofmann et al. (2012) hallaron un apoyo fuerte a la TCC, sobre todo en los trastornos de ___.|ansiedad|personalidad|alimentación",
      "La medición continua del cambio es precursora de la ___ actual del progreso.|monitorización|planificación|interpretación",
      "El manual coordinado por ___ (2021) resumió qué tratamientos tienen apoyo empírico.|Fonseca-Pedrero|Labrador|Caballo"
    ],
    tf: [
      "La Guía de tratamientos psicológicos eficaces (2003) es obra de Labrador, Cruzado y Muñoz.|F|La Guía es de Pérez Álvarez et al. (2003). Labrador, Cruzado y Muñoz firmaron en 1993 un manual de técnicas.",
      "En Jacobson et al. (1996), la activación conductual sola fue equiparable a la terapia cognitiva completa también a los 6 meses.|V",
      "La eficacia en ensayos controlados garantiza la misma efectividad en la consulta.|F|Los ensayos seleccionan pacientes, supervisan a los terapeutas y logran una adherencia alta, algo que la consulta no garantiza.",
      "Las terapias contextuales recuperaron el análisis funcional de la tradición conductual.|V"
    ],
    q: [
      "Un psicólogo quiere comprobar si su intervención funciona en un único paciente retirándola y reintroduciéndola. ¿Qué diseño usa?|ABAB|Ensayo aleatorizado|Metaanálisis|Los diseños de caso único, como el ABAB o la línea base múltiple, permiten evaluar el efecto en un solo paciente.",
      "¿Qué estudio de desmantelamiento comparó la activación conductual con la terapia cognitiva completa en 150 pacientes deprimidos?|Jacobson et al. (1996)|Dimidjian et al. (2006)|Hofmann et al. (2012)|La activación conductual sola obtuvo resultados equiparables a la terapia cognitiva completa al final y a los 6 meses.",
      "¿Por qué la exposición también depende de una buena relación terapéutica?|Exige aceptar enfrentarse a lo temido|Su mecanismo es la alianza de trabajo|Solo funciona con terapeutas expertos|Para que el paciente acepte hacer lo difícil, enfrentarse a lo que teme, hace falta una buena relación terapéutica.",
      "¿Qué distinción suele hacerse entre terapia de conducta y modificación de conducta?|Raíz clásica frente a operante, pero sinónimas|Ámbito clínico frente a educativo, con métodos distintos|Origen europeo frente a americano, con técnicas distintas|Una se asoció a técnicas clásicas y otra a operantes, pero en la práctica designan la misma tradición."
    ],
    inc: [
      "Sobre la evidencia de la tradición conductual|Lo conductual nunca basta por sí solo|La exposición es uno de sus resultados más firmes|La TCC en su conjunto tiene un apoyo amplio|En algunos casos basta: en Jacobson et al. (1996) la activación conductual sola igualó a la terapia cognitiva completa."
    ],
    seq: [
      "Cronología de manuales y guías en España|Caballo (1991)>Labrador, Cruzado y Muñoz (1993)>Pérez Álvarez et al. (2003)>Becoña et al. (2004)>Fonseca-Pedrero (2021)"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Intervención · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Terapias humanistas y existenciales", cap: 3, pir: "media", mods: [
  { t: "La terapia centrada en la persona",
    tip: "Rogers desarrolló la terapia centrada en el cliente (1951), luego llamada centrada en la persona, sobre el supuesto de la tendencia actualizante. El malestar nace de la incongruencia entre la experiencia real y la imagen de sí mismo. Rogers (1957) formuló seis condiciones «necesarias y suficientes», tres del terapeuta: congruencia, aceptación positiva incondicional y comprensión empática. Su técnica típica es el reflejo, y empatía no es estar de acuerdo.",
    v: [
      "Tercera fuerza=Humanismo frente al psicoanálisis y el conductismo, a mediados del siglo XX",
      "Tendencia actualizante=Impulso de todo organismo a desarrollar sus capacidades si las condiciones lo permiten",
      "Incongruencia=Discrepancia entre la experiencia real y la imagen que la persona tiene de sí misma",
      "Congruencia=Ser en la relación lo que realmente se es, sin fachada profesional",
      "Aceptación positiva incondicional=Respeto a la persona con independencia de lo que haga",
      "Facilitador no directivo=Papel del terapeuta en la TCP, que no interpreta, no diagnostica ni dirige",
      "Reflejo=Devolver con otras palabras lo que el cliente dice y, sobre todo, lo que siente",
      "Rogers (1957)=Formuló las condiciones «necesarias y suficientes» para el cambio terapéutico"
    ],
    g: [
      "Rogers presentó en 1951 la terapia centrada en el ___, que luego pasó a llamarse centrada en la persona.|cliente|paciente|sujeto",
      "En la TCP, el terapeuta actúa como un facilitador ___.|no directivo|interpretativo|neutral",
      "Para Rogers, la fuente del cambio es la experiencia de ser aceptado y ___.|comprendido|interpretado|reforzado",
      "Rogers formuló ___ condiciones necesarias y suficientes para el cambio terapéutico.|seis|tres|cuatro",
      "Comprender por qué alguien grita a su pareja no equivale a ___ que lo haga.|validar|analizar|reflejar"
    ],
    tf: [
      "Tres de las seis condiciones de Rogers se refieren al terapeuta, y otra exige que el cliente esté en incongruencia.|V",
      "Los componentes de la alianza de Bordin forman parte de las condiciones necesarias y suficientes de Rogers.|F|Es una confusión típica: las condiciones son de Rogers (1957), y los componentes de la alianza, de Bordin.",
      "En la TCP, el terapeuta no aconseja ni tranquiliza: acompaña.|V",
      "Según Rogers, el malestar surge del conflicto entre fuerzas inconscientes, que el terapeuta interpreta.|F|Esa es la visión del psicoanálisis clásico. Para Rogers surge de la incongruencia entre experiencia e imagen de sí."
    ],
    q: [
      "Una clienta dice: «Todos dicen que tengo suerte con mi trabajo y no sé por qué me cuesta tanto levantarme». El terapeuta responde: «Parece que hay una distancia entre lo que ven los demás y lo que tú notas cada mañana». ¿Qué técnica usa?|El reflejo|La interpretación|El reencuadre|Devuelve con otras palabras lo dicho y sobre todo lo sentido, para que la clienta pueda escucharse y seguir explorando.",
      "Un estudiante que aprendió que solo valía si sacaba buenas notas no reconoce como propia la tristeza que le produce su carrera. Según Rogers, ¿qué presenta?|Incongruencia|Resistencia|Transferencia|Hay una discrepancia entre su experiencia real y una imagen de sí construida para conservar el aprecio de los demás.",
      "¿Cuál de estas es una condición de Rogers referida al terapeuta?|La congruencia|El acuerdo en las tareas|La neutralidad|Son congruencia, aceptación positiva incondicional y comprensión empática. El acuerdo en las tareas es un componente de la alianza de Bordin.",
      "¿Qué visión del ser humano sostiene la TCP?|Una tendencia al crecimiento|Un conflicto entre pulsiones|Un repertorio aprendido|Rogers parte de la tendencia actualizante. El conflicto entre fuerzas inconscientes es la visión del psicoanálisis clásico."
    ],
    inc: [
      "Sobre la terapia centrada en la persona|La empatía implica dar la razón al cliente en lo que hace|El cliente debe percibir en parte la aceptación del terapeuta|El terapeuta no interpreta ni dirige el proceso|Empatía no es estar de acuerdo: comprender por qué alguien actúa así no equivale a validar su conducta."
    ],
    seq: [],
    cls: [
      "Rasgo de la terapia|TCP: tendencia al crecimiento; facilitador no directivo; experiencia de ser aceptado y comprendido|Psicoanálisis clásico: conflicto inconsciente; intérprete neutral; insight sobre el conflicto"
    ] },
  { t: "Gestalt y terapia focalizada en la emoción",
    tip: "La terapia Gestalt (Perls, Hefferline y Goodman, 1951) atribuye el malestar a experiencias inconclusas y se basa en el aquí y ahora, el darse cuenta y la responsabilidad. Sus técnicas son experienciales, como la silla vacía para los asuntos inconclusos. La TFE de Greenberg, su heredera con más investigación, liga las técnicas a marcadores y distingue emociones primarias adaptativas, primarias desadaptativas y secundarias.",
    v: [
      "Asunto inconcluso=Experiencia emocional no cerrada que sigue influyendo en el presente",
      "Darse cuenta=Tomar conciencia plena de lo que se siente, se piensa y se hace, sin evitarlo",
      "Aquí y ahora=Atender a cómo se vive el presente, incluida la sesión, más que explicar el pasado",
      "Silla vacía=Diálogo con una persona significativa imaginada para decir lo que quedó sin decir",
      "Trabajo con dos sillas=Dar voz, cambiando de asiento, a dos partes en conflicto de uno mismo",
      "Exageración=Amplificar un gesto o una frase para descubrir la emoción que contiene",
      "Marcador=Señal en sesión que indica qué tarea proponer en la TFE",
      "Emoción secundaria=Reacción que tapa otra, como el enfado que oculta el miedo"
    ],
    g: [
      "La terapia Gestalt se formuló en el libro de Perls, Hefferline y Goodman de ___.|1951|1957|1962",
      "Para fomentar la responsabilidad, la Gestalt pide hablar en ___ persona.|primera|segunda|tercera",
      "El terapeuta gestáltico pregunta más «qué» y «cómo» que «___».|por qué|cuándo|para qué",
      "En la TFE, la tristeza ante una pérdida es una emoción primaria ___ que hay que contactar.|adaptativa|desadaptativa|secundaria",
      "La TFE propone el trabajo con dos sillas cuando detecta una ___ dura.|autocrítica|pérdida|discusión"
    ],
    tf: [
      "La TFE de Greenberg integra técnicas gestálticas en un marco centrado en la persona.|V",
      "Las emociones primarias desadaptativas, como una vergüenza antigua, deben contactarse tal cual.|F|Las que hay que contactar son las primarias adaptativas. Las desadaptativas hay que transformarlas.",
      "La Gestalt clásica acumula más ensayos controlados que la TFE.|F|Es al revés: la Gestalt clásica apenas se sometió a ensayos controlados, y la TFE es su heredera con más investigación.",
      "En la Gestalt, la terapia busca el punto en que se interrumpe el ciclo de la experiencia.|V"
    ],
    q: [
      "Rosa no pudo despedirse de su abuela. El terapeuta le propone imaginarla sentada enfrente y decirle lo que no le dijo. ¿Qué técnica usa?|La silla vacía|Las dos sillas|La exageración|Es la técnica gestáltica clásica para los asuntos inconclusos. Las dos sillas dan voz a partes en conflicto de uno mismo.",
      "Un paciente reacciona con enfado cada vez que habla de su despido, y al explorarlo aparece miedo. En la TFE, ese enfado es una emoción…|secundaria|primaria adaptativa|primaria desadaptativa|El enfado que tapa el miedo es secundario: hay que explorarlo para llegar a lo que oculta.",
      "¿Qué distingue el estilo del terapeuta de la TFE del de la Gestalt clásica?|Empático y directivo en el proceso|Confrontador y provocador en sesión|Neutral e intérprete de la transferencia|La Gestalt clásica es más confrontadora. La TFE es empática y directiva en el proceso, con técnicas ligadas a marcadores.",
      "¿Qué principio gestáltico se aplica al pedir «me enfado» en lugar de «uno se enfada»?|La responsabilidad|El darse cuenta|El aquí y ahora|La persona se hace cargo de sus emociones y elecciones, por eso se le pide hablar en primera persona."
    ],
    inc: [
      "Sobre la terapia Gestalt|Lo central es explicar el origen pasado del malestar|Las técnicas buscan que se viva algo en sesión|El malestar procede de experiencias inconclusas|Lo importante no es explicar el pasado, sino cómo se vive en el presente, incluida la sesión."
    ],
    seq: [
      "Ciclo de la experiencia en la Gestalt|Percibir una necesidad>Tomar conciencia de ella>Movilizar energía>Actuar>Contactar>Cerrar"
    ],
    cls: [
      "Tipo de emoción en la TFE|Primaria adaptativa: tristeza ante una pérdida; hay que contactarla|Primaria desadaptativa: vergüenza antigua sin motivo actual; hay que transformarla|Secundaria: enfado que tapa el miedo; hay que explorarla"
    ] },
  { t: "Frankl, Maslow y la tradición existencial",
    tip: "La psicoterapia existencial ve el sufrimiento como una reacción comprensible ante las condiciones básicas de la existencia: finitud, libertad, aislamiento y necesidad de sentido. Frankl situó la voluntad de sentido en el centro de la motivación y aportó la intención paradójica y la derreflexión. Maslow propuso una jerarquía de necesidades con la autorrealización en la cima, y Van Deurzen, cuatro dimensiones de la existencia.",
    v: [
      "Voluntad de sentido=Motivación humana fundamental según Frankl: encontrar un propósito a la vida",
      "Vacío existencial=Aburrimiento y falta de propósito cuando se frustra la búsqueda de sentido",
      "Logoterapia=Terapia de Frankl que ayuda a descubrir sentido incluso ante el sufrimiento inevitable",
      "Intención paradójica=Intentar provocar a propósito aquello que se teme",
      "Derreflexión=Desviar la atención del síntoma hacia tareas, personas o metas externas",
      "Hiperreflexión=Atención excesiva a uno mismo y al síntoma, que mantiene el problema",
      "Autorrealización=Necesidad situada en la cima de la jerarquía de Maslow",
      "Van Deurzen=Describió cuatro dimensiones de la existencia: física, social, personal y espiritual"
    ],
    g: [
      "Para Frankl, la motivación fundamental es la voluntad de ___, no la de placer ni la de poder.|sentido|crecimiento|pertenencia",
      "Maslow propuso su jerarquía de necesidades en ___ y 1954.|1943|1951|1962",
      "En la jerarquía de Maslow, las necesidades de pertenencia están justo por debajo de las de ___.|estima|seguridad|autorrealización",
      "En el modelo de Van Deurzen, la identidad y la intimidad con uno mismo forman la dimensión ___.|personal|social|espiritual",
      "El valor de la jerarquía de Maslow es sobre todo ___: es un marco motivacional, no una técnica.|heurístico|terapéutico|empírico"
    ],
    tf: [
      "La intención paradójica de Frankl y la prescripción del síntoma sistémica parten del mismo marco teórico.|F|Se parecen en la forma, pero la primera es existencial e individual, y la segunda busca alterar una pauta de interacción.",
      "Para la terapia existencial, el sufrimiento no siempre es un síntoma que haya que suprimir.|V",
      "Según la jerarquía de Maslow, nadie busca reconocimiento hasta tener cubiertas sus necesidades básicas.|F|Es una tendencia, no una regla: muchas personas buscan sentido o reconocimiento sin tener cubierto lo básico.",
      "Según Van Deurzen, una crisis puede empezar en una dimensión y extenderse a las demás.|V"
    ],
    q: [
      "Un paciente no puede dormir por miedo al insomnio. Su terapeuta, logoterapeuta, le pide que intente permanecer despierto toda la noche. ¿Qué técnica aplica?|Intención paradójica|Derreflexión|Prescripción del síntoma|Es la técnica de Frankl: al desaparecer la lucha, el sueño llega con más facilidad. La prescripción del síntoma es sistémica.",
      "Una mujer pendiente a todas horas de sus palpitaciones empieza a centrar la atención en una asociación y en sus nietos. ¿Qué técnica de Frankl se ilustra?|Derreflexión|Intención paradójica|Exageración|Desviar la atención del síntoma hacia tareas, personas o metas externas rompe la hiperreflexión que mantiene el problema.",
      "Tomás se jubila tras cuarenta años en un taller y empieza a dormir mal y a sentirse inútil. ¿Qué haría un terapeuta existencial?|Explorar qué daba sentido a su trabajo|Centrarse solo en eliminar su insomnio|Interpretar su conflicto con la autoridad|No se limita al síntoma: explora qué daba sentido a su trabajo, como enseñar el oficio, y qué formas nuevas podría tomar.",
      "¿Qué aparece, según Frankl, cuando se frustra la búsqueda de sentido?|El vacío existencial|La incongruencia|El asunto inconcluso|Una sensación de aburrimiento y falta de propósito que, según Frankl, está detrás de muchos malestares."
    ],
    inc: [
      "Sobre Frankl y la tradición existencial|La intención paradójica es una técnica de Palo Alto|Frankl propuso la derreflexión contra la hiperreflexión|La finitud y la libertad son condiciones de la existencia|La intención paradójica es de Frankl. La de Palo Alto es la prescripción del síntoma, parecida solo en la forma."
    ],
    seq: [
      "Jerarquía de necesidades de Maslow, de la base a la cima|Fisiológicas>Seguridad>Pertenencia>Estima>Autorrealización"
    ],
    cls: [
      "Autor|Frankl: voluntad de sentido; intención paradójica; derreflexión|Maslow: jerarquía de necesidades; autorrealización|Van Deurzen: cuatro dimensiones de la existencia"
    ] },
  { t: "Qué apoyo empírico tienen",
    tip: "Elliott et al. (2021) hallaron en las terapias centradas en la persona y experienciales efectos pre-post amplios y una equivalencia general con la TCC, con matices según el trastorno. La TFE es la más investigada del grupo, y la Gestalt clásica y la logoterapia tienen poca investigación controlada. La empatía predice el resultado (r ≈ 0,28, ≈ 8 % de varianza), pero no hay pruebas de que las condiciones de Rogers sean suficientes.",
    v: [
      "Elliott et al. (2021)=Revisión que halló equivalencia general con la TCC, con matices según el trastorno",
      "Bergin and Garfield's Handbook=Obra cuya 7.ª edición (2021) recoge la revisión de Elliott et al.",
      "Condiciones suficientes=Carácter de las condiciones de Rogers que la evidencia no respalda",
      "Varianza explicada=Con r ≈ 0,28, alrededor del 8 % del resultado",
      "Causalidad inversa=Un cliente que mejora puede percibir más empatía en su terapeuta",
      "Desconfianza humanista=Recelo a medir la experiencia con cuestionarios y a protocolizar la relación",
      "Gestalt clásica=Rama humanista con escasa investigación controlada",
      "Terapia existencial=Rama poco investigada, con influencia en el duelo y el final de la vida"
    ],
    g: [
      "La empatía del terapeuta predice el resultado con una correlación de alrededor de ___.|0,28|0,50|0,08",
      "Elliott et al. (2021) hallaron en las terapias experienciales efectos pre-post ___.|amplios|nulos|pequeños",
      "La empatía predice el resultado con independencia de la ___ teórica.|orientación|formación|tradición",
      "Dentro de las terapias experienciales, la ___ es la que acumula más investigación controlada.|TFE|Gestalt|logoterapia",
      "La terapia existencial influyó en el duelo, el final de la vida y la reflexión sobre los ___, que luego recogió la ACT.|valores|síntomas|esquemas"
    ],
    tf: [
      "Las condiciones de Rogers son un ingrediente común de casi todas las terapias, pero la evidencia no respalda que sean suficientes.|V",
      "La empatía valorada por observadores predice el resultado mejor que la percibida por el cliente.|F|Es al revés: la empatía percibida por el cliente predice mejor que la valorada por observadores.",
      "Según Elliott et al. (2021), las terapias centradas en la persona y experienciales superan claramente a la TCC.|F|Hallaron una equivalencia general con la TCC, con matices según el trastorno, no una superioridad.",
      "La equivalencia con la TCC no es uniforme: el apoyo es mayor en unos problemas que en otros.|V"
    ],
    q: [
      "Un compañero afirma que la Gestalt clásica y la logoterapia son tan eficaces como la TCC porque así lo mostró Elliott et al. (2021). ¿Qué objeción es correcta?|Tienen poca investigación controlada|La revisión halló que eran inferiores|La revisión solo incluyó la logoterapia|Esas dos ramas necesitan más investigación antes de afirmar nada firme sobre su eficacia.",
      "Un estudio halla una correlación de 0,28 entre la empatía del terapeuta y el resultado. ¿Qué conclusión es correcta?|Explica alrededor del 8 % del resultado|Demuestra que la empatía causa la mejoría|Explica la mayor parte del resultado|Equivale a un ≈ 8 % de varianza: es relevante, pero deja mucho sin explicar y no prueba causalidad.",
      "¿Por qué hay menos ensayos sobre terapias humanistas?|Desconfianza hacia medir y protocolizar|Sus efectos pre-post son muy pequeños|Se desarrollaron después que la TCC|Muchos terapeutas humanistas desconfiaban de los cuestionarios y de protocolizar la relación, y los ensayos exigen manuales y medidas.",
      "¿Qué terapia del grupo humanista y experiencial tiene más investigación controlada?|La TFE de Greenberg|La Gestalt de Perls|La logoterapia de Frankl|La TFE es la heredera de la Gestalt con más investigación, con ensayos controlados."
    ],
    inc: [
      "Sobre el apoyo empírico de las terapias humanistas|Carecen de cualquier apoyo empírico|La TFE cuenta con ensayos controlados|La empatía predice el resultado en todas las orientaciones|Es un mito: Elliott et al. (2021) hallaron efectos pre-post amplios y equivalencia general con la TCC, con matices."
    ],
    seq: [],
    cls: [
      "Estado de la evidencia|Más investigada: terapia centrada en la persona; TFE|Escasa o limitada: Gestalt clásica; logoterapia; terapia existencial"
    ] }
] },
{ n: 10, t: "De Ellis y Beck a la terapia de esquemas", cap: 3, pir: "alta", mods: [
  { t: "Ellis y la terapia racional emotiva conductual",
    tip: "Ellis practicó desde 1955 una terapia activa y directiva, la TREC, expuesta en su libro de 1962. En el modelo ABC, las consecuencias (C) dependen sobre todo de las creencias (B), no del acontecimiento (A), así que el cambio se centra en B. Las creencias irracionales son exigencia, catastrofismo, baja tolerancia a la frustración y condena global. D es el debate, empírico, lógico y pragmático, y E, la nueva filosofía eficaz.",
    v: [
      "Acontecimiento activador=Suceso externo o interno, como un suspenso o una sensación corporal",
      "Consecuencias (C)=Reacciones emocionales y conductuales que dependen sobre todo de las creencias",
      "Creencia racional=Preferencia flexible, como «me gustaría aprobar»",
      "Exigencia absolutista=Creencia irracional central, con formas como «debo» o «tiene que»",
      "Catastrofismo=Valorar algo como horrible o como lo peor que puede pasar",
      "Baja tolerancia a la frustración=Creencia irracional que se expresa como «no lo soporto»",
      "Condena global=Calificarse entero por un acto, como «si suspendo, soy un inútil»",
      "Nueva filosofía eficaz=Forma de pensar más flexible que sustituye a la anterior (E)"
    ],
    g: [
      "Ellis practicó una terapia activa y directiva desde ___.|1955|1962|1951",
      "En la TREC, las demás creencias irracionales suelen derivarse de la ___.|exigencia|condena global|frustración",
      "«¿Pensar así te ayuda a estudiar?» es una pregunta de debate ___.|pragmática|lógica|empírica",
      "«¿De que lo desees se sigue que deba ocurrir?» es una pregunta de debate ___.|lógica|empírica|pragmática",
      "Los ejercicios de ataque a la ___ muestran el carácter conductual de la TREC.|vergüenza|ansiedad|exigencia"
    ],
    tf: [
      "En el modelo ABC, el acontecimiento activador causa directamente la consecuencia emocional.|F|Es la trampa típica: A no causa C de forma directa, porque C depende sobre todo de las creencias (B).",
      "La TREC busca que la persona pase de una emoción perturbadora a otra negativa pero sana.|V",
      "La TREC espera a que el cliente descubra solo sus creencias, sin discutirlas.|F|Es directiva y persuasiva: el terapeuta enseña el modelo y discute. El descubrimiento guiado es propio de Beck.",
      "Las exigencias de la TREC pueden dirigirse a uno mismo, a los demás o al mundo.|V"
    ],
    q: [
      "Lucía suspende Estadística y piensa «debo aprobarlo todo, y si no, soy un fracaso». Según la TREC, ¿qué objetivo es el adecuado?|Pasar del hundimiento a la decepción|Que el suspenso le resulte indiferente|Pensar que el examen salió bien|No se trata de negar el hecho ni de que dé igual, sino de pasar de una emoción perturbadora a otra negativa pero sana.",
      "«No aguanto estudiar otra vez lo mismo». ¿Qué creencia irracional expresa?|Baja tolerancia a la frustración|Exigencia absolutista hacia uno mismo|Catastrofismo ante el fracaso|Su forma verbal típica es «no lo soporto» o «no lo aguanto».",
      "En el modelo ABCDE, ¿qué representa la D?|El debate de las creencias|La descripción del suceso activador|La disposición a actuar de otro modo|D es el debate o disputa de las creencias irracionales con preguntas empíricas, lógicas y pragmáticas.",
      "¿Qué rasgo diferencia la TREC de otras terapias cognitivas?|Busca un cambio filosófico general|Trata los pensamientos como hipótesis|Evita las tareas para casa|Busca un cambio de actitud, como la aceptación incondicional. Tratar los pensamientos como hipótesis es propio de Beck."
    ],
    inc: [
      "Sobre la TREC de Ellis|El foco del cambio está en la consecuencia emocional|La exigencia ocupa el centro de las creencias irracionales|El debate cuestiona las creencias de forma activa|El foco del cambio está en las creencias (B), porque median entre el acontecimiento y la emoción."
    ],
    seq: [
      "Modelo ABCDE de Ellis|Acontecimiento activador>Creencias>Consecuencias>Debate>Nueva filosofía eficaz"
    ],
    cls: [
      "Tipo de pregunta en el debate|Empírica: ¿dónde está escrito que tengas que aprobar?|Lógica: ¿de que lo desees se sigue que deba ocurrir?|Pragmática: ¿pensar así te ayuda a estudiar?"
    ] },
  { t: "La terapia cognitiva de Beck",
    tip: "Beck convirtió su trabajo con pacientes deprimidos en una terapia, recogida en el manual de Beck, Rush, Shaw y Emery (1979). Su núcleo es la triada cognitiva (yo, mundo y futuro), mantenida por distorsiones cognitivas. La cognición se organiza en pensamientos automáticos, creencias intermedias y creencias nucleares. Se trabaja con empirismo colaborativo y descubrimiento guiado: los pensamientos son hipótesis que se comprueban.",
    v: [
      "Maximización y minimización=Exagerar lo negativo y quitar valor a lo positivo",
      "Inferencia arbitraria=Concluir sin pruebas o en contra de ellas",
      "Abstracción selectiva=Fijarse en un detalle e ignorar el resto",
      "Sobregeneralización=Sacar una regla general de un hecho aislado",
      "Personalización=Atribuirse sin base la causa de sucesos externos",
      "Pensamiento dicotómico=Ver las cosas en categorías de todo o nada",
      "Creencias intermedias=Reglas y supuestos condicionales, como «si pido ayuda, pensarán que soy débil»",
      "Creencias nucleares=Convicciones globales y rígidas, el nivel más profundo de la cognición"
    ],
    g: [
      "«Si no saco un diez, he fracasado» es un ejemplo de pensamiento ___.|dicotómico|arbitrario|selectivo",
      "La lectura del pensamiento es una forma de ___ arbitraria.|inferencia|abstracción|personalización",
      "Judith Beck sistematizó los niveles de la cognición en ___.|1995|1979|1963",
      "«Soy incompetente» es un ejemplo de creencia ___.|nuclear|intermedia|automática",
      "En el diálogo ___, el paciente examina las pruebas y llega a sus propias conclusiones.|socrático|racional|filosófico"
    ],
    tf: [
      "La terapia de Beck suele empezar por las creencias nucleares y subir después hacia los pensamientos automáticos.|F|Suele empezar por arriba, por los pensamientos automáticos, que son lo más accesible, y bajar hacia lo profundo.",
      "Las sesiones de la terapia cognitiva son estructuradas, con agenda y tareas, y su duración es limitada.|V",
      "El descubrimiento guiado de Beck equivale al debate directivo y persuasivo de Ellis.|F|Beck usa un estilo colaborativo y socrático. El debate directivo y persuasivo es propio de la TREC.",
      "En el registro de pensamientos se anotan la situación, el pensamiento automático, la emoción con su intensidad y una respuesta alternativa.|V"
    ],
    q: [
      "«Mi compañera no me ha saludado, seguro que he hecho algo que le ha molestado». ¿Qué distorsión ilustra?|Inferencia arbitraria|Sobregeneralización|Abstracción selectiva|Se concluye sin pruebas. La lectura del pensamiento es una forma de inferencia arbitraria.",
      "Un paciente deprimido repite que «nada va a cambiar». ¿A qué componente de la triada cognitiva corresponde?|Al futuro|Al mundo|Al yo|La triada incluye la visión negativa del yo («no valgo»), del mundo («todo es un obstáculo») y del futuro.",
      "Un paciente cree que «si hablo en clase, todos se reirán». El terapeuta le propone intervenir una vez y observar qué ocurre. ¿Qué técnica usa?|Un experimento conductual|Un debate pragmático|Una prescripción paradójica|El pensamiento se trata como una hipótesis que se pone a prueba en la realidad, en línea con el empirismo colaborativo.",
      "«Han suspendido la cena por mi culpa», piensa alguien sin ninguna base. ¿Qué distorsión es?|Personalización|Maximización y minimización|Sobregeneralización|Se atribuye sin base la causa de un suceso externo."
    ],
    inc: [
      "Sobre la terapia cognitiva de Beck|Las creencias nucleares son lo más accesible de la cognición|La terapia surgió de la investigación sobre la depresión|Los pensamientos se tratan como hipótesis que se comprueban|Lo más accesible son los pensamientos automáticos. Las creencias nucleares son convicciones globales y rígidas, más profundas."
    ],
    seq: [
      "Niveles de la cognición según Beck, de la superficie al fondo|Pensamientos automáticos>Creencias intermedias>Creencias nucleares"
    ],
    cls: [
      "Rasgo de la terapia|TREC de Ellis: creencias irracionales; directiva y persuasiva; debate filosófico; clínica general|Terapia cognitiva de Beck: pensamientos automáticos; colaborativa y socrática; comprobación de hipótesis; investigación sobre la depresión"
    ] },
  { t: "La terapia de esquemas de Young",
    tip: "Young creó la terapia de esquemas para patrones crónicos y rígidos, como los problemas de personalidad. Su concepto central es el esquema desadaptativo temprano, formado en la infancia o la adolescencia por necesidades emocionales no cubiertas. Young, Klosko y Weishaar (2003) describen 18 esquemas en 5 dominios. Los estilos de afrontamiento (rendición, evitación y sobrecompensación) mantienen el esquema, y la terapia fortalece el modo adulto sano.",
    v: [
      "Esquema desadaptativo temprano=Patrón amplio de recuerdos, emociones y cogniciones formado por necesidades no cubiertas",
      "Rendición=Actuar como si el esquema fuera cierto",
      "Evitación=Organizar la vida para que el esquema no se active",
      "Sobrecompensación=Comportarse como si lo contrario del esquema fuera cierto",
      "Modos de esquema=Estados emocionales y conductuales activos en un momento dado",
      "Adulto sano=Modo que la terapia trata de fortalecer",
      "Reparentalización limitada=Cubrir en la relación, dentro de límites profesionales, necesidades no atendidas",
      "Confrontación empática=Señalar el patrón sin dejar de validar su origen"
    ],
    g: [
      "Young, Klosko y Weishaar describen ___ esquemas agrupados en 5 dominios.|18|16|12",
      "El esquema de subyugación pertenece al dominio de ___.|tendencia hacia el otro|desconexión y rechazo|límites deficitarios",
      "La grandiosidad y el autocontrol insuficiente forman el dominio de ___.|límites deficitarios|autonomía deteriorada|sobrevigilancia e inhibición",
      "El esquema de fracaso pertenece al dominio de ___.|autonomía deteriorada|sobrevigilancia e inhibición|desconexión y rechazo",
      "El niño vulnerable y el niño enfadado son modos ___.|infantiles|disfuncionales|de afrontamiento"
    ],
    tf: [
      "El esquema desadaptativo temprano de Young es idéntico a la creencia nuclear de Beck.|F|Se parece, pero es más amplio e incluye recuerdos, emociones y sensaciones, con un fuerte componente emocional.",
      "Los tres estilos de afrontamiento mantienen el esquema porque impiden comprobar que la experiencia actual puede ser distinta.|V",
      "La base empírica de la terapia de esquemas es más amplia que la de la terapia cognitiva clásica.|F|Es más reducida que la de la terapia cognitiva clásica.",
      "Unos autores ven la terapia de esquemas como una extensión de la TCC y otros la agrupan con la tercera generación.|V"
    ],
    q: [
      "Una persona con un esquema de defectuosidad se muestra arrogante y perfeccionista para que nadie vea su defecto. ¿Qué estilo de afrontamiento usa?|Sobrecompensación|Evitación del vínculo|Rendición al esquema|Se comporta como si lo contrario del esquema fuera cierto.",
      "Otra persona con el mismo esquema de defectuosidad elige una y otra vez parejas que la critican. ¿Qué estilo de afrontamiento usa?|Rendición|Evitación|Sobrecompensación|Actúa como si el esquema fuera cierto. Evitar intimar con nadie sería evitación.",
      "Un paciente con trastorno límite pasa en minutos de suplicar ayuda a atacar con rabia al terapeuta. ¿Qué concepto de Young ayuda a entenderlo?|Los modos de esquema|Los dominios de esquema|Los estilos de afrontamiento|Los modos son los estados activos en cada momento y explican los cambios bruscos de estado en los trastornos graves.",
      "¿Qué esquema pertenece al dominio de desconexión y rechazo?|Abandono|Subyugación|Fracaso|La subyugación es de tendencia hacia el otro, y el fracaso, de autonomía deteriorada."
    ],
    inc: [
      "Sobre los dominios de Young|La subyugación pertenece a desconexión y rechazo|La privación emocional pertenece a desconexión y rechazo|El autosacrificio pertenece a tendencia hacia el otro|Trampa típica: la subyugación pertenece a tendencia hacia el otro, con el autosacrificio y la búsqueda de aprobación."
    ],
    seq: [],
    cls: [
      "Dominio de Young|Desconexión y rechazo: abandono; desconfianza/abuso; privación emocional; defectuosidad/vergüenza; aislamiento social|Tendencia hacia el otro: subyugación; autosacrificio; búsqueda de aprobación|Sobrevigilancia e inhibición: negatividad/pesimismo; inhibición emocional; metas inalcanzables; castigo"
    ] },
  { t: "La TCC a examen: componentes, ensayos y supuesto declive",
    tip: "La TCC es la familia con más investigación acumulada. Cuijpers et al. (2023), con 409 ensayos, hallaron en depresión un efecto g de 0,79 frente a lista de espera o atención habitual, menor con bajo riesgo de sesgo y sin superioridad clara sobre otras psicoterapias. En Jacobson et al. (1996), la terapia completa no superó a sus componentes, y el NIMH (Elkin et al., 1989) no halló eficacia de la TCC frente al placebo con manejo clínico. El supuesto declive se discute.",
    v: [
      "Diseño de desmantelamiento=Estudio que compara un tratamiento completo con sus componentes por separado",
      "Jacobson et al. (1996)=150 pacientes con depresión: la terapia completa no superó a sus componentes",
      "Hofmann et al. (2012)=Revisaron 106 de 269 metaanálisis y hallaron apoyo fuerte, sobre todo en ansiedad",
      "Cuijpers et al. (2023)=409 ensayos: TCC eficaz en depresión, pero no claramente superior",
      "Programa del NIMH=Elkin et al. (1989): sin eficacia específica de la TCC frente al placebo con manejo",
      "Johnsen y Friborg (2015)=Describieron una caída lineal del efecto de la TCC según el año",
      "Ljótsson et al. (2017)=Atribuyeron la caída a 22 estudios anteriores a 1995",
      "Cristea et al. (2017)=Consideraron espuria la tendencia descendente del efecto"
    ],
    g: [
      "En Cuijpers et al. (2023), el efecto de la TCC para la depresión fue un g de ___.|0,79|0,68|0,28",
      "El metaanálisis de Cuijpers et al. (2023) incluyó ___ ensayos.|409|269|106",
      "El programa del NIMH asignó a 250 pacientes durante ___ semanas.|16|12|20",
      "El metaanálisis de Cuijpers et al. (2023) reunió ___ pacientes.|52.702|25.917|30.000",
      "Johnsen y Friborg (2015) analizaron ___ estudios sobre la TCC para la depresión.|70|150|22"
    ],
    tf: [
      "En el programa del NIMH, la TCC superó claramente al placebo con manejo clínico.|F|No halló ninguna evidencia de eficacia específica de la TCC frente al placebo con manejo clínico.",
      "El efecto de la TCC para la depresión es menor en los ensayos con bajo riesgo de sesgo.|V",
      "Cuijpers et al. (2023), con una base mucho mayor, confirmaron el declive lineal de la TCC.|F|No lo confirman. Ljótsson et al. lo atribuyeron a estudios anteriores a 1995, y Cristea et al. lo vieron espurio.",
      "El resultado de Jacobson et al. (1996) impulsó la activación conductual como tratamiento independiente.|V"
    ],
    q: [
      "Un equipo compara activación conductual sola, activación más modificación de pensamientos automáticos y terapia cognitiva completa. ¿Qué diseño usa?|De desmantelamiento|De comparación con placebo|De lista de espera|Compara el tratamiento completo con sus partes, como hicieron Jacobson et al. (1996).",
      "¿Qué resultado obtuvieron Jacobson et al. (1996)?|La terapia completa no superó a sus componentes|La terapia completa solo fue superior a 6 meses|La activación sola fue inferior al final|No la superó ni al final ni a los 6 meses, lo que cuestiona que el cambio de creencias sea el mecanismo principal.",
      "Un estudiante afirma que la TCC es superior a todas las demás psicoterapias. Según Cuijpers et al. (2023), ¿qué es más exacto?|Es eficaz pero no claramente superior|Es superior en todos los trastornos|Ha perdido casi todo su efecto|Tiene más estudios, no una superioridad demostrada. Más volumen de evidencia no equivale a más eficacia.",
      "¿Cómo explicaron Ljótsson et al. (2017) la caída del efecto de la TCC?|La concentraron en estudios previos a 1995|La atribuyeron a terapeutas peor formados|La consideraron una caída lineal real|Sin 22 estudios anteriores a 1995, el efecto se mantiene estable. Los primeros estudios eran pequeños y con más riesgo de sesgo."
    ],
    inc: [
      "Sobre la evidencia de la TCC|Su mayor volumen de evidencia demuestra que es superior|Es la familia con más investigación acumulada|Un control con buen contacto clínico reduce las diferencias|Más volumen de evidencia no equivale a mayor eficacia: no es claramente superior a otras psicoterapias."
    ],
    seq: [
      "Cronología de la investigación sobre la TCC|Elkin et al. (1989)>Jacobson et al. (1996)>Hofmann et al. (2012)>Johnsen y Friborg (2015)>Cuijpers et al. (2023)"
    ],
    cls: [
      "Postura sobre el declive de la TCC|Declive real: Johnsen y Friborg (2015); caída lineal según el año|Artefacto o no confirmado: Ljótsson et al. (2017); Cristea et al. (2017); Cuijpers et al. (2023)"
    ] }
] },
{ n: 11, t: "La familia como sistema: terapias sistémicas", cap: 3, pir: "media", mods: [
  { t: "Sistemas, cibernética y comunicación",
    tip: "La terapia sistémica entiende el problema dentro del sistema de relaciones, y quien acude con el síntoma es el paciente identificado. Se apoya en la teoría general de sistemas de Von Bertalanffy (totalidad, causalidad circular, homeostasis y equifinalidad), en la cibernética (retroalimentación) y en la teoría de la comunicación de Palo Alto: el doble vínculo (Bateson et al., 1956) y los axiomas de Watzlawick, Beavin y Jackson (1967).",
    v: [
      "Paciente identificado=Miembro en el que se expresa una dificultad que pertenece al conjunto",
      "Totalidad=El sistema es más que la suma de sus partes",
      "Causalidad circular=Cada conducta es a la vez causa y efecto de las demás",
      "Homeostasis=Tendencia del sistema a mantener su equilibrio, aunque incluya un síntoma",
      "Equifinalidad=Puntos de partida distintos pueden llevar a un mismo resultado",
      "Retroalimentación negativa=Corrige las desviaciones y mantiene la estabilidad",
      "Doble vínculo=Mensajes contradictorios en distintos niveles sin poder comentarlos ni salir",
      "Puntuación=Forma en que cada parte ordena la secuencia de una interacción"
    ],
    g: [
      "La teoría general de sistemas se debe a ___.|Von Bertalanffy|Watzlawick|Bateson",
      "La retroalimentación ___ amplifica las desviaciones y empuja hacia el cambio.|positiva|negativa|circular",
      "Decir «estoy bien» con los ojos llorosos ilustra la comunicación digital y ___.|analógica|simétrica|complementaria",
      "Dos hermanos que compiten entre sí mantienen una interacción ___.|simétrica|complementaria|analógica",
      "Watzlawick, Beavin y Jackson sistematizaron los axiomas de la comunicación en ___.|1967|1956|1974"
    ],
    tf: [
      "El doble vínculo se confirmó como causa de la esquizofrenia.|F|Se propuso como hipótesis sobre la esquizofrenia, pero no se sostuvo. Se mantuvo como descripción de una pauta comunicativa.",
      "Callarse durante la cena también es un mensaje, porque es imposible no comunicar.|V",
      "Según la equifinalidad, buscar la causa en el pasado es la clave de la terapia sistémica.|F|Al contrario: si puntos de partida distintos llevan al mismo resultado, buscar «la causa» en el pasado sirve de poco.",
      "Una familia necesita retroalimentación negativa para funcionar y positiva para adaptarse.|V"
    ],
    q: [
      "En terapia de pareja, ella dice «me encierro porque gritas» y él responde «grito porque te encierras». ¿Qué axioma ilustra?|La puntuación de la secuencia|La comunicación analógica|La interacción complementaria|Cada parte ordena la secuencia a su manera, aunque es circular y no tiene principio.",
      "Una madre dice a su hijo «ven a darme un abrazo» y se tensa cuando se acerca. ¿Qué concepto describe la situación?|Doble vínculo|Coalición|Triangulación|Son mensajes contradictorios en distintos niveles, dentro de una relación importante, que no se pueden comentar ni eludir.",
      "«Ya lo hago yo» puede implicar «tú no sabes». ¿Qué axioma ilustra?|Contenido y relación|Digital y analógica|Simétrica y complementaria|Cada mensaje transmite información y, a la vez, define la relación entre quienes se comunican.",
      "¿Quiénes propusieron el doble vínculo en 1956?|Bateson, Jackson, Haley y Weakland|Watzlawick, Weakland, Fisch y Haley|Minuchin, Haley, Madanes y Satir|Lo propuso el grupo de Bateson en Palo Alto. Atribuirlo a Minuchin o a Milán es una trampa típica."
    ],
    inc: [
      "Sobre los fundamentos de la terapia sistémica|La causalidad lineal permite hallar quién empezó la secuencia|La homeostasis puede mantener un equilibrio que incluye el síntoma|El paciente identificado expresa una dificultad del conjunto|La causalidad es circular: cada conducta es a la vez causa y efecto, y la secuencia no tiene principio."
    ],
    seq: [],
    cls: [
      "Fuente teórica|Teoría general de sistemas: totalidad; causalidad circular; homeostasis; equifinalidad|Cibernética: retroalimentación negativa; retroalimentación positiva|Teoría de la comunicación: doble vínculo; axiomas de la comunicación; puntuación"
    ] },
  { t: "La terapia estructural de Minuchin",
    tip: "Para Minuchin (1974), los síntomas se mantienen por una estructura familiar disfuncional, descrita con subsistemas, jerarquía y límites. Los límites difusos producen aglutinamiento, y los rígidos, desligamiento. La coalición es problemática si cruza generaciones, y en la triangulación un hijo queda atrapado entre dos miembros en conflicto. Las técnicas se agrupan en unión o acomodación y reestructuración.",
    v: [
      "Subsistemas=Grupos dentro de la familia, como el conyugal, el parental y el fraterno",
      "Jerarquía=Distribución del poder, con la autoridad de los padres sobre los hijos",
      "Límites claros=Fronteras definidas y permeables, con autonomía y apoyo",
      "Aglutinamiento=Mucha cercanía y poca autonomía, por límites difusos",
      "Desligamiento=Mucha autonomía y poco apoyo, por límites rígidos",
      "Coalición=Unión de dos miembros contra un tercero",
      "Triangulación=Dos miembros en conflicto implican a un tercero, que queda atrapado",
      "Escenificación=Pedir a la familia que represente en sesión la interacción problemática"
    ],
    g: [
      "Los límites ___ producen aglutinamiento.|difusos|rígidos|claros",
      "Una madre y un hijo unidos frente al padre forman una ___ que cruza generaciones.|coalición|alianza|jerarquía",
      "Adoptar el ritmo y la forma de hablar de la familia se llama ___.|mímesis|rastreo|mantenimiento",
      "Aliarse temporalmente con un miembro para alterar la jerarquía es el ___.|desequilibrio|reencuadre|rastreo",
      "Seguir el contenido de lo que dice la familia, durante la unión, se llama ___.|rastreo|mímesis|escenificación"
    ],
    tf: [
      "Los límites rígidos producen aglutinamiento, con mucha cercanía y poca autonomía.|F|Trampa típica: los límites difusos producen aglutinamiento, y los rígidos, desligamiento.",
      "Una alianza es la unión de dos miembros en torno a un interés común.|V",
      "En la fase de unión, el terapeuta modifica cuanto antes la estructura familiar.|F|Al principio respeta la estructura (mantenimiento) y se adapta a la familia. La modificación llega con la reestructuración.",
      "El objetivo de la terapia estructural no es culpar a nadie, sino devolver a la familia una estructura que le permita resolver el problema.|V"
    ],
    q: [
      "Andrés, de 15 años, ha dejado de ir a clase. En sesión, la madre responde por él y le defiende cada vez que habla el padre, que acaba callándose. ¿Qué sugiere el mapa estructural?|Coalición de madre e hijo contra el padre|Límites rígidos entre la madre y el hijo|Un subsistema parental muy reforzado|Sugiere un límite difuso entre madre e hijo, una coalición contra el padre y un subsistema parental debilitado.",
      "El terapeuta pide a los padres de Andrés que acuerden juntos una norma sobre las clases, sin que intervenga el hijo. ¿Qué técnica usa?|Marcación de límites|Escenificación|Connotación positiva|Refuerza la frontera del subsistema parental. La connotación positiva es una técnica de Milán.",
      "Una familia en la que todos opinan de todo y nadie tiene espacio propio presenta…|límites difusos|límites rígidos|límites claros|Los límites difusos, poco definidos, producen aglutinamiento: mucha cercanía y poca autonomía.",
      "¿Qué técnica de reestructuración aumenta la fuerza de un mensaje para que la familia no lo ignore?|La intensificación|La escenificación|El rastreo|El rastreo es una técnica de unión: seguir el contenido de lo que dice la familia."
    ],
    inc: [
      "Sobre la terapia estructural|Los límites rígidos producen aglutinamiento|La coalición es problemática si cruza generaciones|El terapeuta traza un mapa para formular hipótesis|Los límites rígidos producen desligamiento. El aglutinamiento corresponde a los límites difusos."
    ],
    seq: [],
    cls: [
      "Técnica de Minuchin|Unión o acomodación: mantenimiento; rastreo; mímesis|Reestructuración: escenificación; marcación de límites; desequilibrio; intensificación"
    ] },
  { t: "Palo Alto y la terapia estratégica",
    tip: "En el MRI, Watzlawick, Weakland y Fisch (1974) se centraron en cómo se mantienen los problemas. El cambio 1 ocurre dentro del sistema sin modificar sus reglas, y el cambio 2 modifica las reglas. Las soluciones intentadas que fallan y se aplican con más intensidad («más de lo mismo») mantienen el problema, y la prescripción paradójica las interrumpe. Haley y Madanes, en la terapia estratégica, dan directivas y atienden a la jerarquía y la función del síntoma.",
    v: [
      "Cambio 1=Variación dentro del sistema que no modifica sus reglas",
      "Cambio 2=Variación que modifica las reglas del propio sistema",
      "Solución intentada=Respuesta a una dificultad que, al fallar y repetirse, mantiene el problema",
      "Más de lo mismo=Aplicar con más intensidad una solución que ya ha fallado",
      "Prescripción paradójica=Indicar que se haga de forma deliberada lo que se intenta evitar",
      "Reencuadre=Cambiar el marco con que se interpreta un hecho para que cambie la reacción",
      "Directivas=Indicaciones concretas para hacer algo dentro o fuera de la sesión",
      "Terapia centrada en soluciones=Busca las excepciones en las que el problema no ocurre"
    ],
    g: [
      "En la metáfora de la pesadilla, solo ___ produce un cambio 2.|despertarse|esconderse|gritar",
      "El modelo del MRI se centra en cómo se ___ los problemas, no en por qué empezaron.|mantienen|originan|expresan",
      "Ante un hijo que come poco, insistir y suplicar en cada comida es una solución ___.|intentada|paradójica|circular",
      "La terapia estratégica de Haley y ___ presta atención a la jerarquía y a la función del síntoma.|Madanes|Minuchin|Satir",
      "Watzlawick, Weakland y Fisch expusieron el modelo breve del MRI en ___.|1974|1967|1956"
    ],
    tf: [
      "Para el MRI, las dificultades de la vida son normales y se convierten en problemas cuando la solución intentada es inadecuada.|V",
      "La prescripción del síntoma del MRI y la intención paradójica de Frankl se basan en la misma teoría existencial.|F|Se parecen en la técnica, pero la de Frankl es existencial e individual, y la sistémica busca alterar una pauta de interacción.",
      "La terapia estratégica presta menos atención que el MRI a la jerarquía familiar.|F|Presta más atención que el MRI a la jerarquía y a la función que el síntoma cumple en la familia.",
      "Los modelos de Palo Alto se interesan más por la conducta observable que por la comprensión.|V"
    ],
    q: [
      "Unos padres cuyo hijo come poco insisten y suplican cada vez más, y la comida se ha convertido en una batalla. Según el MRI, ¿qué mantiene el problema?|La solución intentada|Un conflicto inconsciente|Unos límites rígidos|La solución que falla se aplica con más intensidad: es el patrón de «más de lo mismo».",
      "Un terapeuta sistémico pide a un paciente con insomnio que intente permanecer despierto. Si obedece, deja de esforzarse por dormir, y si se resiste, se duerme. ¿Qué técnica usa?|Prescripción paradójica|Intención paradójica|Connotación positiva|En un marco sistémico es la prescripción del síntoma. La intención paradójica es de Frankl, con base existencial.",
      "Dos padres solo se ponen de acuerdo cuando tienen que ocuparse del síntoma de su hija. ¿Qué enfoque subrayaría la función de ese síntoma?|La terapia estratégica|La logoterapia|La terapia centrada en la persona|Haley y Madanes atienden más que el MRI a la función del síntoma, como mantener unidos a dos padres.",
      "¿Qué diferencia el cambio 2 del cambio 1?|Modifica las reglas del sistema|Hace más de lo mismo con intensidad|Reduce el síntoma de forma inmediata|El cambio 1 se produce dentro del sistema sin tocar sus reglas, y el cambio 2 modifica esas reglas."
    ],
    inc: [
      "Sobre Palo Alto y la terapia estratégica|El terapeuta adopta una postura neutral y poco activa|El foco está en el presente y en la brevedad|De esta tradición procede la terapia centrada en soluciones|El terapeuta es activo, da directivas y asume la responsabilidad de provocar el cambio."
    ],
    seq: [
      "Cómo se mantiene un problema según el MRI|Dificultad normal de la vida>Solución intentada inadecuada>Fracaso de la solución>Más de lo mismo con más intensidad>Problema mantenido"
    ],
    cls: [
      "Tipo de cambio|Cambio 1: hacer más o menos de lo mismo; correr dentro de la pesadilla; esforzarse más por dormir|Cambio 2: modificar las reglas del sistema; despertarse de la pesadilla"
    ] },
  { t: "La escuela de Milán y el enfoque de Satir",
    tip: "Selvini Palazzoli, Boscolo, Cecchin y Prata (1980) formularon tres principios: hipotetización, circularidad y neutralidad. Su técnica típica son las preguntas circulares, junto con la connotación positiva, los rituales y la prescripción invariable. La connotación positiva valida la pauta de todo el sistema, a diferencia del reencuadre. Satir, más humanista, describió cinco posturas comunicativas y buscaba una comunicación congruente.",
    v: [
      "Hipotetización=Formular hipótesis sobre la función del problema para orientar la exploración",
      "Neutralidad=No tomar partido por ningún miembro ni por ninguna explicación",
      "Preguntas circulares=Preguntar a un miembro por la relación entre otros dos",
      "Connotación positiva=Atribuir intención positiva a la conducta de todos, síntoma incluido",
      "Rituales=Acciones prescritas que la familia realiza en un orden y momento determinados",
      "Prescripción invariable=Indicación idéntica para distintas familias, de la etapa posterior de Selvini",
      "Aplacador=Postura de Satir que se somete y busca agradar a costa de sus necesidades",
      "Superrazonable=Postura de Satir que responde con frialdad y lógica, sin emociones"
    ],
    g: [
      "La escuela de Milán formuló sus tres principios en un artículo de ___.|1980|1974|1967",
      "En la escuela de Milán, la ___ guía al terapeuta por la información que la familia devuelve sobre relaciones y diferencias.|circularidad|neutralidad|hipotetización",
      "Quien cambia de tema y distrae adopta, según Satir, la postura ___.|irrelevante|aplacadora|acusadora",
      "La terapia narrativa de White y Epston propone la ___ del problema.|externalización|connotación|prescripción",
      "Según Satir, el objetivo de la terapia es que la familia se comunique de forma ___.|congruente|neutral|circular"
    ],
    tf: [
      "La connotación positiva y el reencuadre son la misma técnica con distinto nombre.|F|El reencuadre cambia el significado de un hecho concreto. La connotación positiva valida la pauta del sistema entero.",
      "Para la escuela de Milán, las hipótesis no buscan la verdad, sino orientar la exploración.|V",
      "La prescripción invariable formaba parte de los tres principios del artículo de 1980.|F|Se desarrolló en la etapa posterior de Selvini Palazzoli. Los principios son hipotetización, circularidad y neutralidad.",
      "Se discute si la neutralidad de Milán es adecuada cuando hay violencia o desigualdad de poder en la familia.|V"
    ],
    q: [
      "«Cuando tu hermana deja de comer, ¿quién se preocupa más, tu padre o tu madre?». ¿A qué escuela pertenece esta técnica?|La escuela de Milán|La terapia estructural|El MRI de Palo Alto|Es una pregunta circular: se pregunta a un miembro por la relación entre otros dos.",
      "Un terapeuta dice a una familia que la conducta de cada uno, incluido el síntoma de la hija, es un esfuerzo por mantener unida a la familia. ¿Qué técnica usa?|Connotación positiva|Reencuadre|Marcación de límites|Atribuye intención positiva a la conducta de todos, síntoma incluido. El reencuadre cambia el significado de un hecho concreto.",
      "En una discusión familiar, el padre responde con datos y frialdad, sin mostrar ninguna emoción. ¿Qué postura de Satir adopta?|Superrazonable|Acusador|Irrelevante|Responde con frialdad y lógica, sin emociones. Es una postura que protege la autoestima ante el estrés.",
      "¿Cuál es el foco característico de la escuela de Milán?|El sistema de significados|La estructura familiar|La secuencia de soluciones|Milán se centra en los significados y en hipótesis sobre su función. Minuchin, en la estructura, y el MRI, en las soluciones intentadas."
    ],
    inc: [
      "Sobre la escuela de Milán y Satir|La neutralidad consiste en aliarse con el miembro más débil|Las posturas de Satir protegen la autoestima ante el estrés|Milán trabajó con familias con hijos con trastornos graves|La neutralidad es no tomar partido. Aliarse temporalmente con un miembro es el desequilibrio de Minuchin."
    ],
    seq: [],
    cls: [
      "Escuela sistémica|Estructural de Minuchin: límites; escenificación; desequilibrio|Palo Alto y estratégica: soluciones intentadas; prescripción paradójica; directivas|Milán: preguntas circulares; connotación positiva; neutralidad"
    ] }
] },
{ n: 12, t: "Terapias contextuales I: ACT, DBT, FAP y activación conductual", cap: 4, pir: "alta", mods: [
  { t: "ACT y la flexibilidad psicológica",
    tip: "La ACT (Hayes, Strosahl y Wilson, 1999) se basa en el contextualismo funcional y en la teoría de los marcos relacionales. La fusión cognitiva y la evitación experiencial agravan el sufrimiento. Su objetivo es la flexibilidad psicológica, articulada en los seis procesos del hexaflex. La defusión no es distracción ni reestructuración, y según Gloster et al. (2020) la ACT es eficaz pero, en general, no superior a la TCC.",
    v: [
      "Contextualismo funcional=Base filosófica que analiza la función de la conducta en su contexto",
      "Marcos relacionales=Teoría conductual del lenguaje y la cognición en que se basa la ACT",
      "Fusión cognitiva=Tomar los pensamientos como hechos literales que dirigen la conducta",
      "Evitación experiencial=Esfuerzo por no sentir o no pensar algo desagradable aunque tenga costes",
      "Flexibilidad psicológica=Contacto con el presente y conducta guiada por valores pese al malestar",
      "Defusión=Ver los pensamientos como palabras e imágenes, cambiando su función",
      "Yo como contexto=Perspectiva del observador, distinta de lo observado",
      "Acción comprometida=Patrones de conducta guiados por valores aunque haya malestar"
    ],
    g: [
      "Hayes (___) popularizó la expresión tercera ola de la terapia de conducta.|2004|1999|2012",
      "Decir «estoy teniendo el pensamiento de que…» es una técnica de ___.|defusión|distracción|reestructuración",
      "Los cuatro primeros procesos del hexaflex son de aceptación y ___.|atención plena|compromiso|cambio de conducta",
      "Notar que «yo» no es igual a «mi tristeza» trabaja el yo como ___.|contexto|contenido|proceso",
      "La revisión paraguas de Gloster et al. (2020) reunió ___ metaanálisis.|20|100|106"
    ],
    tf: [
      "La defusión busca sustituir el pensamiento por otro más racional, como en la terapia de Beck.|F|Trampa típica: no sustituye el contenido, sino que cambia la función del pensamiento. Tampoco es distracción.",
      "El yo como contenido son las descripciones que uno tiene de sí mismo.|V",
      "El objetivo directo de la ACT es reducir los síntomas.|F|No busca reducir síntomas de forma directa, sino aumentar la flexibilidad psicológica.",
      "Según Gloster et al. (2020), la ACT fue eficaz en dolor crónico y en agrupaciones transdiagnósticas.|V"
    ],
    q: [
      "Lucía evita exponer en clase porque piensa «voy a quedarme en blanco». ¿Qué haría un terapeuta de ACT?|Pedirle que observe el pensamiento y actúe|Examinar con ella la evidencia de la predicción|Enseñarle a distraerse antes de exponer|Lo observaría como un producto de su mente, conectaría con por qué le importa exponer y daría un paso concreto.",
      "¿A qué polo del hexaflex pertenecen los valores?|Al de compromiso y cambio|Al de aceptación y atención plena|Al de la inflexibilidad|Valores y acción comprometida son procesos de compromiso y cambio de conducta. Los otros cuatro, de aceptación y atención plena.",
      "Según Gloster et al. (2020), ¿cómo se compara la ACT con la TCC?|En general, equivalente|Claramente superior|Claramente inferior|La ACT resultó eficaz y, en general, no superior a la TCC: el patrón es de equivalencia.",
      "Un paciente dedica horas a intentar no recordar una ruptura y deja de ver a sus amigos para no pensar en ella. ¿Qué proceso describe la ACT?|Evitación experiencial|Acción comprometida|Contacto con el presente|Esforzarse por no sentir ni recordar algo desagradable, aunque cueste caro, es evitación experiencial."
    ],
    inc: [
      "Sobre la ACT|La defusión es una forma de distracción|Se basa en la teoría de los marcos relacionales|Su base filosófica es el contextualismo funcional|La defusión no es distracción ni reestructuración: cambia la función del pensamiento."
    ],
    seq: [],
    cls: [
      "Proceso del hexaflex|Aceptación y atención plena: aceptación; defusión; momento presente; yo como contexto|Compromiso y cambio de conducta: valores; acción comprometida"
    ] },
  { t: "DBT: modelo biosocial, modos y módulos",
    tip: "Linehan desarrolló la DBT (1993) para la conducta suicida crónica y el TLP. Según el modelo biosocial, la vulnerabilidad emocional y un ambiente invalidante producen desregulación emocional. La dialéctica une aceptación (validación) y cambio. Combina cuatro modos y cuatro módulos, y en la etapa 1 sigue una jerarquía estricta de objetivos. Storebø et al. (2020) hallaron efectos favorables frente a atención habitual, con evidencia de baja calidad.",
    v: [
      "Modelo biosocial=Vulnerabilidad emocional más ambiente invalidante como origen de la desregulación",
      "Vulnerabilidad emocional=Sensibilidad alta, reacciones intensas y vuelta lenta a la calma",
      "Ambiente invalidante=Trata las emociones de la persona como exageradas o inaceptables",
      "Validación=Comunicar que la respuesta tiene sentido en su contexto, sin aprobar la conducta",
      "Dialéctica=Tensión entre aceptar a la persona y empujar hacia el cambio",
      "Equipo de consulta=Modo que apoya a los terapeutas que tratan a pacientes de alto riesgo",
      "Coaching telefónico=Modo de tratamiento que ofrece apoyo entre sesiones",
      "Storebø et al. (2020)=Revisión Cochrane con efectos favorables de la DBT y evidencia de baja calidad"
    ],
    g: [
      "Linehan publicó el manual de la DBT en ___.|1993|1991|2006",
      "En Linehan et al. (2006), las hospitalizaciones por ideación suicida fueron del 9,8 % con DBT frente al ___ con tratamiento por expertos.|35,6 %|19,8 %|50 %",
      "El primer ECA de la DBT (1991) incluyó a ___ mujeres con TLP y conducta parasuicida.|44|101|149",
      "La tolerancia al malestar es uno de los cuatro ___ de habilidades.|módulos|modos|objetivos",
      "En la jerarquía de la etapa 1, faltar a las sesiones es una conducta que interfiere con la ___.|terapia|calidad de vida|regulación emocional"
    ],
    tf: [
      "En la jerarquía de la DBT, las conductas que interfieren con la calidad de vida van antes que las que interfieren con la terapia.|F|Trampa típica: el orden es amenaza para la vida, interferencia con la terapia, calidad de vida y aumento de habilidades.",
      "Validar el dolor que lleva a autolesionarse no implica validar la autolesión.|V",
      "La DBT solo se aplica al trastorno límite de la personalidad.|F|Nació para el TLP, pero hay adaptaciones para adolescentes con conducta suicida, trastornos alimentarios y consumo de sustancias.",
      "Las conductas que interfieren con la terapia incluyen también las del terapeuta.|V"
    ],
    q: [
      "Una paciente en DBT llega queriendo hablar de una discusión con su pareja, pero se ha autolesionado esa semana. ¿Qué se aborda primero?|La autolesión|La discusión de pareja|Las habilidades|Las conductas que amenazan la vida encabezan la jerarquía de la etapa 1, antes que cualquier otro objetivo.",
      "En la etapa 1 de la DBT, ¿qué se aborda justo después de las conductas que amenazan la vida?|Las que interfieren con la terapia|Las que afectan a la calidad de vida|El aumento de habilidades|El orden es vida, terapia, calidad de vida y habilidades. Invertir terapia y calidad de vida es una trampa típica.",
      "¿Cuál de estos es un modo de tratamiento de la DBT, y no un módulo?|El equipo de consulta|La regulación emocional|La tolerancia al malestar|Los modos son terapia individual, grupo de habilidades, coaching telefónico y equipo de consulta. Los otros dos son módulos.",
      "¿Cómo calificaron Storebø et al. (2020) la evidencia de la DBT frente a atención habitual en el TLP?|Favorable, pero de baja calidad|De alta calidad y concluyente|Nula en las autolesiones|Redujo gravedad y autolesiones y mejoró el funcionamiento, pero los ensayos son pocos y pequeños."
    ],
    inc: [
      "Sobre la DBT|Validar equivale a aprobar la conducta del paciente|Nació para pacientes con conducta suicida crónica|Combina terapia individual y grupo de habilidades|Validar es comunicar que la respuesta tiene sentido en su contexto. Se valida el dolor, no la autolesión."
    ],
    seq: [
      "Jerarquía de objetivos de la etapa 1 de la DBT|Conductas que amenazan la vida>Conductas que interfieren con la terapia>Conductas que interfieren con la calidad de vida>Aumento de habilidades"
    ],
    cls: [
      "Componente de la DBT|Modos de tratamiento: terapia individual; grupo de habilidades; coaching telefónico; equipo de consulta|Módulos de habilidades: mindfulness; tolerancia al malestar; regulación emocional; efectividad interpersonal"
    ] },
  { t: "FAP: la relación como escenario del cambio",
    tip: "La FAP de Kohlenberg y Tsai (1991) parte de que los problemas interpersonales aparecen en la propia relación con el terapeuta. Se basa en el condicionamiento operante: el refuerzo más eficaz es inmediato y natural. Distingue CCR1 (problema en sesión), CCR2 (mejora en sesión) y CCR3 (interpretación del cliente), y se guía por cinco reglas. Se suele combinar con otras terapias, y su apoyo como tratamiento independiente es limitado.",
    v: [
      "CCR1=Conducta problemática que aparece en la sesión",
      "CCR2=Mejora de la conducta problemática dentro de la sesión",
      "CCR3=Interpretación que el cliente hace de su propia conducta",
      "Refuerzo natural=Consecuencia genuina que el paciente encontrará también fuera de sesión",
      "Evocar=Crear en sesión las condiciones en que pueden aparecer las conductas relevantes",
      "Interpretación funcional=Relacionar conducta, antecedentes y consecuencias dentro y fuera de sesión",
      "Kohlenberg y Tsai=Autores que desarrollaron la FAP en 1991",
      "Condicionamiento operante=Base de la FAP: el refuerzo más eficaz es inmediato y natural"
    ],
    g: [
      "La FAP fue desarrollada por Kohlenberg y Tsai en ___.|1991|1993|1999",
      "Para la FAP, la sesión no es solo un lugar donde se habla de la vida del paciente: es un ___ de esa vida.|trozo|reflejo|modelo",
      "Un «muy bien» mecánico refuerza ___ que mostrarse más cercano cuando el paciente se abre.|menos|más|igual",
      "La tercera regla de la FAP consiste en reforzar de forma natural las ___.|CCR2|CCR1|CCR3",
      "La FAP muestra que la relación terapéutica puede analizarse en términos ___.|conductuales|psicodinámicos|existenciales"
    ],
    tf: [
      "El apoyo empírico de la FAP como tratamiento independiente supera al de la DBT y la activación conductual.|F|Es más limitado que el de la ACT, la DBT o la AC, y descansa en buena parte en estudios de caso.",
      "La FAP comparte con la tradición psicodinámica el interés por lo que se repite en la relación.|V",
      "La CCR3 es la mejora de la conducta problemática que aparece dentro de la sesión.|F|Esa es la CCR2. La CCR3 es la interpretación que el cliente hace de su propia conducta.",
      "La FAP se usa a menudo como marco que se combina con la terapia cognitiva o con la ACT.|V"
    ],
    q: [
      "Andrés, cuyas relaciones terminan cuando se vuelven serias, propone con frialdad espaciar las citas al saber que el terapeuta se va de vacaciones. ¿Qué es?|Una CCR1|Una CCR2|Una CCR3|Es su conducta problemática, alejarse cuando el vínculo importa, que aparece en la propia relación terapéutica.",
      "Un paciente que suele callarse lo que le molesta dice al terapeuta que un comentario suyo le sentó mal. ¿Qué debe hacer el terapeuta según la FAP?|Reforzarlo de forma natural|Darle un elogio inmediato y explícito|Señalarlo como resistencia|Es una CCR2. Se refuerza con una respuesta natural y cercana, no con un «muy bien» mecánico.",
      "«Me doy cuenta de que con mis amigos también cambio de tema», dice un paciente en FAP. ¿Qué tipo de conducta es?|CCR3|CCR2|CCR1|Es una interpretación que el cliente hace de su propia conducta. Confundirla con una CCR2 es una trampa típica.",
      "Preguntar al paciente qué siente ante el terapeuta corresponde a la regla de…|evocar las CCR|observar las CCR|reforzar las CCR2|Crear en sesión las condiciones en que pueden aparecer las CCR es evocarlas, la segunda regla."
    ],
    inc: [
      "Sobre la FAP|Necesita una teoría psicodinámica de la relación|Se apoya en el condicionamiento operante|Exige que el terapeuta se implique de forma auténtica|La FAP analiza la relación en términos conductuales, sin necesidad de una teoría psicodinámica."
    ],
    seq: [
      "Reglas de la FAP|Observar las CCR>Evocarlas>Reforzar de forma natural las CCR2>Observar los efectos de la propia conducta>Dar interpretaciones funcionales"
    ],
    cls: [
      "Conducta clínicamente relevante|CCR1: cambiar de tema al hablar de lo que siente ante el terapeuta; proponer con frialdad espaciar las citas|CCR2: decir por primera vez que le molestó un comentario; admitir que le ha fastidiado la ausencia|CCR3: darse cuenta de que con los amigos también cambia de tema"
    ] },
  { t: "Activación conductual",
    tip: "La activación conductual parte de Lewinsohn, que asociaba la depresión a una baja tasa de refuerzo positivo contingente a la conducta. Tras Jacobson et al. (1996), Martell, Addis y Jacobson (2001) la desarrollaron como tratamiento independiente. Entiende muchos síntomas como conductas de evitación y propone actuar según un plan, sin esperar a tener ganas. En Dimidjian et al. (2006), en los pacientes más graves, fue comparable a la paroxetina.",
    v: [
      "Lewinsohn=Entendía la depresión como baja tasa de refuerzo positivo contingente a la conducta",
      "Martell, Addis y Jacobson=Desarrollaron en 2001 la AC como tratamiento independiente",
      "Conducta de evitación=Alivia a corto plazo, pero mantiene la depresión a largo plazo",
      "Registro de actividades=Anotar qué se hace y el estado de ánimo para ver su relación",
      "Programación de actividades=Planificar tareas graduadas por su valor o por el refuerzo que aportan",
      "Análisis funcional=Examinar qué precede a una conducta, qué consigue y qué cuesta",
      "Rumiación=En la AC, conducta cuyas consecuencias se analizan para buscar alternativas",
      "Dimidjian et al. (2006)=Ensayo con 241 pacientes: AC, terapia cognitiva, paroxetina o placebo"
    ],
    g: [
      "El ensayo de Dimidjian et al. (2006) incluyó a ___ pacientes con depresión mayor.|241|150|250",
      "En la AC, la persona actúa según un ___, sin esperar a tener ganas.|plan|impulso|deseo",
      "Durante décadas, la activación fue un ___ más de la terapia cognitiva de Beck.|componente|modelo|resultado",
      "Quedarse en la cama alivia el cansancio a corto plazo, pero ___ la depresión a largo plazo.|mantiene|reduce|previene",
      "Una ventaja práctica de la AC es que es relativamente ___ de aprender y de aplicar.|sencilla|costosa|lenta"
    ],
    tf: [
      "En Dimidjian et al. (2006), en los pacientes más graves, la AC y el antidepresivo superaron a la terapia cognitiva.|V",
      "El resultado de Dimidjian et al. (2006) demuestra que la terapia cognitiva es ineficaz en la depresión.|F|No debe leerse así: en conjunto, las psicoterapias de buena fe para la depresión tienen efectos parecidos.",
      "En la AC se espera a que mejore el ánimo para empezar a programar actividades.|F|Es al revés: se actúa según un plan sin esperar a tener ganas, y el estado de ánimo suele mejorar después.",
      "La AC trabaja la rumiación como una conducta, analizando sus consecuencias.|V"
    ],
    q: [
      "Marta lleva semanas sin salir los fines de semana. El registro muestra que los sábados en el sofá acaba peor y que su único buen rato fue un paseo con su hermana. ¿Qué propondría la AC?|Programar un paseo el sábado|Esperar a que tenga más ganas|Debatir sus creencias irracionales|Se programa la actividad sin esperar a tener ganas y se registra cómo se siente después.",
      "¿Qué estudio impulsó el desarrollo de la AC como tratamiento independiente?|Jacobson et al. (1996)|Dimidjian et al. (2006)|Elkin et al. (1989)|La AC sola funcionó igual que la terapia cognitiva completa, al final del tratamiento y a los seis meses.",
      "Según Lewinsohn, ¿qué mantiene la depresión?|Hacer menos reduce aún más el refuerzo|Las creencias nucleares la perpetúan|La rumiación es su causa primaria|Con pocas consecuencias agradables la persona hace menos, y al hacer menos encuentra aún menos refuerzo.",
      "En el ensayo de Dimidjian et al. (2006), ¿cómo rindió la AC en los pacientes más graves?|Comparable a la paroxetina|Inferior a la terapia cognitiva|Equivalente al placebo|Fue comparable al antidepresivo, y ambos superaron a la terapia cognitiva en ese subgrupo."
    ],
    inc: [
      "Sobre la activación conductual|Su fundamento principal es el debate de creencias|Martell, Addis y Jacobson le dieron un fundamento contextual|Usa el análisis funcional de las conductas de evitación|La AC cambia lo que la persona hace para que el entorno vuelva a ofrecer refuerzo. No debate creencias."
    ],
    seq: [
      "Origen y evidencia de la AC|Jacobson et al. (1996)>Martell, Addis y Jacobson (2001)>Dimidjian et al. (2006)"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Intervención · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Terapias contextuales II: mindfulness, compasión y otras propuestas", cap: 4, pir: "media", mods: [
  { t: "MBCT y prevención de recaídas",
    tip: "La MBCT (Segal, Williams y Teasdale, 2002) une el MBSR de Kabat-Zinn con elementos de terapia cognitiva para prevenir recaídas en personas ya recuperadas de una depresión, no para tratar el episodio agudo. Enseña a reconocer pronto la rumiación y a pasar del modo «hacer» al modo «ser». Su beneficio se concentra en quienes tienen tres o más episodios previos: con solo dos no lo hubo.",
    v: [
      "MBCT=Programa grupal de ocho semanas que une mindfulness y terapia cognitiva contra las recaídas",
      "MBSR=Programa de reducción del estrés de Kabat-Zinn, nacido en un contexto médico",
      "Rumiación=Darle vueltas de forma repetida a las causas y consecuencias del propio malestar",
      "Modo «hacer»=Estado centrado en resolver la distancia entre cómo se está y cómo se querría estar",
      "Modo «ser»=Estado de observación de la experiencia sin juzgarla",
      "Segal, Williams y Teasdale=Autores que crearon en 2002 el programa para la depresión recurrente",
      "Ensayo PREVENT=Kuyken et al. (2015): MBCT con retirada del fármaco frente a antidepresivo de mantenimiento",
      "Kuyken et al. (2016)=Metaanálisis de datos individuales de 9 ensayos y 1.258 pacientes"
    ],
    g: [
      "En Teasdale et al. (2000), con tres o más episodios, recayó el ___ con MBCT frente al 66 % con atención habitual.|37 %|44 %|52 %",
      "La MBCT no cambia el contenido de los pensamientos, sino que enseña a verlos como ___ mentales que pasan.|eventos|esquemas|errores",
      "Ma y Teasdale (2004) replicaron el patrón de los tres episodios con ___ pacientes.|75|145|424",
      "En el ensayo PREVENT, la MBCT ___ al antidepresivo de mantenimiento.|no superó|superó con claridad|fue inferior",
      "El componente cognitivo propio de la MBCT es la psicoeducación sobre la depresión y las señales de ___.|recaída|estrés|dolor"
    ],
    tf: [
      "La MBCT se diseñó para tratar el episodio depresivo agudo en formato grupal.|F|Se diseñó para prevenir recaídas en personas ya recuperadas, no para tratar el episodio agudo.",
      "En Teasdale et al. (2000), los pacientes con solo dos episodios previos no obtuvieron beneficio de la MBCT.|V",
      "En el metaanálisis de Kuyken et al. (2016), la MBCT redujo el riesgo de recaída también frente a tratamientos activos.|V",
      "La MBCT es la versión del programa de Kabat-Zinn para personas con estrés, dolor o enfermedad.|F|Eso es el MBSR. La MBCT, de Segal, Williams y Teasdale, se dirige a personas recuperadas de depresión recurrente."
    ],
    q: [
      "Elena tuvo tres episodios depresivos y lleva meses recuperada. Teme recaer y prefiere no tomar medicación indefinidamente. ¿Qué opción se apoya mejor en la evidencia?|La MBCT con retirada gradual|El MBSR como programa general|Mindfulness con una app sin apoyo|Con tres o más episodios la MBCT reduce recaídas, y en PREVENT, con retirada gradual, rindió parecido al antidepresivo de mantenimiento.",
      "¿Qué resultado obtuvo el ensayo PREVENT (Kuyken et al., 2015)?|Sin diferencias con la medicación|Superioridad clara de la MBCT|Superioridad clara del fármaco|HR de 0,89 con un intervalo que incluye el uno: no fue mejor que mantener la medicación, pero sí una alternativa parecida.",
      "Según la hipótesis de la MBCT, ¿qué desencadena la espiral hacia una nueva recaída?|La rumiación ante un ánimo bajo|La falta de activación conductual|Las creencias metacognitivas positivas|Un ánimo bajo pasajero reactiva patrones de pensamiento depresivo, sobre todo la rumiación, que pueden llevar a recaer.",
      "¿En qué se diferencia la MBCT de la terapia cognitiva clásica?|Cambia la relación con los pensamientos|Discute la validez de los pensamientos|Sustituye los pensamientos por otros|La MBCT no intenta cambiar el contenido, sino reconocer pronto los pensamientos y verlos como eventos mentales."
    ],
    inc: [
      "Sobre la MBCT|Está indicada para cualquier depresión|Es un programa grupal con práctica diaria en casa|Busca pasar del modo «hacer» al modo «ser»|Su indicación mejor establecida es prevenir recaídas en depresión recurrente con tres o más episodios."
    ],
    seq: [],
    cls: [
      "Programa|MBSR: Kabat-Zinn; estrés, dolor o enfermedad; reducir el estrés|MBCT: Segal, Williams y Teasdale; depresión recurrente; prevenir recaídas"
    ] },
  { t: "Intervenciones con mindfulness: alcance y límites",
    tip: "El mindfulness consiste en prestar atención deliberada a la experiencia presente, con apertura y sin juzgar, en un formato secular. Es el núcleo de la MBCT y del MBSR, un módulo de la DBT y un proceso del hexaflex. Su efecto depende del comparador (Goldberg et al., 2018): moderado frente a no tratamiento, pequeño frente a controles activos específicos y nulo frente a tratamientos basados en la evidencia.",
    v: [
      "Mindfulness=Atención deliberada a la experiencia presente, con apertura y sin juzgar",
      "Comparador=Grupo de control de un ensayo, del que depende mucho el efecto observado",
      "Goldberg et al. (2018)=Metaanálisis que separó el efecto de la atención plena según el grupo de control",
      "Frente a no tratamiento=Comparación en la que la atención plena logra un efecto moderado, d de 0,55",
      "Controles activos específicos=Comparador frente al que el efecto es pequeño, d de 0,23",
      "Tratamientos basados en evidencia=Comparador frente al que no hay diferencias, d de −0,004",
      "Formato secular=Uso psicológico de la atención plena, separado de su origen budista",
      "Elementos comunes=Grupo, estructura o expectativas, que podrían explicar parte del efecto"
    ],
    g: [
      "Frente a no tratamiento, las intervenciones con mindfulness obtienen un efecto ___.|moderado|pequeño|nulo",
      "Frente a controles activos específicos, el tamaño del efecto fue d de ___.|0,23|0,55|0,68",
      "La práctica en ___ es difícil de controlar en los ensayos con mindfulness.|casa|grupo|consulta",
      "Frente a la TCC, la evidencia sobre el mindfulness indica ___, no superioridad.|equivalencia|inferioridad|un efecto pequeño",
      "En la DBT, el mindfulness es un ___ de habilidades.|módulo|modo|núcleo"
    ],
    tf: [
      "Frente a tratamientos basados en la evidencia, el mindfulness obtuvo un efecto pequeño a su favor.|F|No hubo diferencias (d de −0,004). El efecto pequeño (d de 0,23) fue frente a controles activos específicos.",
      "Una misma intervención puede parecer muy eficaz frente a lista de espera y solo equivalente frente a un tratamiento de referencia.|V",
      "Las intervenciones llamadas «basadas en mindfulness» son muy homogéneas en duración, formato y contenido.|F|Varían mucho en duración, formato y contenido, una de las limitaciones de esta investigación.",
      "Se discute si el mindfulness actúa por mecanismos propios o por factores comunes como la estructura y las expectativas.|V"
    ],
    q: [
      "Un estudiante con ansiedad pregunta si una app de meditación puede sustituir su terapia. ¿Qué respuesta se ajusta a la evidencia?|Puede ayudar, pero no supera a la TCC|Es más eficaz que la terapia clásica|Carece de cualquier efecto demostrado|Las apps autoaplicadas tienen efectos pequeños, y el mindfulness no supera a los tratamientos con apoyo empírico.",
      "Un ensayo compara un programa de mindfulness con lista de espera y halla un efecto moderado. ¿Qué conclusión es la más prudente?|Es mejor que no hacer nada|Es superior a la TCC|Equivale a cualquier terapia|Frente a no tratamiento el efecto es moderado, pero se reduce ante comparadores más exigentes.",
      "¿En qué programas es el mindfulness el núcleo de la intervención?|En la MBCT y el MBSR|En los módulos de la DBT|En el hexaflex de la ACT|Es el núcleo de la MBCT y del MBSR. En la DBT es un módulo, y en la ACT, uno de los procesos del hexaflex.",
      "¿Qué limitación dificulta saber si el efecto se debe al propio mindfulness?|La influencia de elementos comunes|El exceso de estudios con placebo|La ausencia de grupos de control|No siempre está claro si el efecto se debe al mindfulness o al grupo, la estructura o las expectativas."
    ],
    inc: [
      "Sobre las intervenciones con mindfulness|Superan a los tratamientos de referencia|Son claramente mejores que no hacer nada|Su efecto depende del grupo de comparación|Frente a tratamientos basados en la evidencia no hay diferencias (d de −0,004): equivalencia, no superioridad."
    ],
    seq: [
      "Efecto del mindfulness de mayor a menor según el comparador|No tratamiento>Controles activos específicos>Tratamientos basados en la evidencia"
    ],
    cls: [] },
  { t: "Terapia centrada en la compasión y autocompasión",
    tip: "Gilbert (2009) creó la terapia centrada en la compasión (CFT) para personas con autocrítica intensa y vergüenza. Desde una visión evolucionista, propone tres sistemas de regulación emocional: amenaza, impulso y calma. La autocrítica activa la amenaza, y lo que falta es la capacidad de calmarse. Neff define la autocompasión por amabilidad, humanidad compartida y mindfulness. Su base empírica es todavía limitada.",
    v: [
      "CFT=Terapia de Gilbert (2009) para la autocrítica intensa y la vergüenza",
      "Sistema de amenaza=Detecta peligros y protege, con ansiedad, ira o asco",
      "Sistema de impulso=Motiva hacia metas y recompensas, con entusiasmo o deseo",
      "Sistema de calma=Permite sentirse a salvo y conectado con los demás",
      "Mente compasiva=Entrenamiento con respiración, imaginación y cambio del tono interno",
      "Humanidad compartida=Reconocer que fallar y sufrir forma parte de la experiencia humana",
      "Kristin Neff=Desarrolló en psicología el concepto de autocompasión",
      "Mindful Self-Compassion=Programa de Neff y Germer probado en un ECA piloto en 2013"
    ],
    g: [
      "La CFT se apoya en una visión ___ de las emociones.|evolucionista|conductista|psicodinámica",
      "Según Gilbert, en muchas personas el sistema de amenaza está hiperactivado y el de ___ poco desarrollado.|calma|impulso|alerta",
      "En la autocompasión de Neff, la humanidad compartida se opone al ___.|aislamiento|juicio severo|autoengaño",
      "La autocompasión no es autoestima, que suele depender de evaluarse bien y ___ con los demás.|compararse|conectarse|reconciliarse",
      "Imaginar una figura compasiva ideal es un ejercicio de ___ en la CFT.|imaginación|exposición|defusión"
    ],
    tf: [
      "Según Gilbert, razonar contra los pensamientos autocríticos suele bastar para reducir la vergüenza.|F|No basta: lo que falta es la capacidad de calmarse y de responder al propio sufrimiento con cuidado.",
      "La autocompasión implica tratarse con cuidado cuando las cosas van mal, sin renunciar a mejorar.|V",
      "La CFT y el MSC tienen una base empírica más amplia que la ACT y la DBT.|F|Son propuestas más recientes y con menos ensayos. Su base empírica es todavía más limitada.",
      "Para Gilbert, la autocrítica funciona como un ataque contra uno mismo que activa el sistema de amenaza.|V"
    ],
    q: [
      "Pablo suspende un examen y se dice «eres un inútil». Su terapeuta le pide que piense cómo hablaría a un amigo en esa situación y que practique ese tono consigo mismo. ¿Qué enfoque aplica?|Terapia centrada en la compasión|Terapia metacognitiva de Wells|Reestructuración cognitiva clásica|Cambiar el tono interno con que uno se habla es parte del entrenamiento de la mente compasiva de la CFT.",
      "¿Qué emociones son típicas del sistema de impulso y búsqueda de recursos?|Entusiasmo y deseo|Tranquilidad y afecto|Ansiedad e ira|El impulso motiva hacia metas y recompensas. Tranquilidad y afecto son de calma, y ansiedad e ira, de amenaza.",
      "¿Qué tres componentes atribuye Neff a la autocompasión?|Amabilidad, humanidad compartida y mindfulness|Autoestima, aceptación y humanidad compartida|Amabilidad, autoestima y conciencia plena|La autoestima no forma parte: suele depender de evaluarse bien y de compararse con los demás.",
      "¿Qué origen atribuye Gilbert al desequilibrio entre amenaza y calma?|Experiencias tempranas sin cuidado|Un exceso de búsqueda de logro|Creencias sobre la preocupación|A menudo surge de experiencias tempranas en las que faltó el cuidado o hubo crítica y rechazo."
    ],
    inc: [
      "Sobre la autocompasión y la CFT|La autocompasión equivale a una autoestima alta|La CFT trabaja la autocrítica como proceso transdiagnóstico|El MSC cuenta con un ECA piloto de sus autores|La autoestima depende de evaluarse bien y compararse. La autocompasión es tratarse con cuidado cuando las cosas van mal."
    ],
    seq: [],
    cls: [
      "Sistema de Gilbert|Amenaza y protección: ansiedad; ira; asco|Impulso y búsqueda de recursos: entusiasmo; deseo; satisfacción por el logro|Calma y afiliación: tranquilidad; seguridad; afecto"
    ] },
  { t: "Terapia metacognitiva y EMDR",
    tip: "La terapia metacognitiva de Wells (2009) trabaja cómo piensa la persona sobre su pensamiento. El síndrome cognitivo-atencional (preocupación y rumiación, atención a la amenaza y afrontamiento contraproducente) se mantiene por creencias metacognitivas positivas y negativas. La EMDR de Shapiro (1989) es eficaz en el TEPT frente a controles, pero con pocos estudios de bajo riesgo de sesgo, y probablemente actúa por exposición, no por los movimientos oculares.",
    v: [
      "Terapia metacognitiva=Enfoque de Wells que trabaja las creencias sobre el propio pensamiento",
      "Síndrome cognitivo-atencional=Preocupación, atención a la amenaza y afrontamiento contraproducente",
      "Creencia metacognitiva positiva=Atribuye utilidad a preocuparse y mantiene la preocupación como estrategia",
      "Creencia metacognitiva negativa=Ve la preocupación como incontrolable o peligrosa y aumenta la ansiedad",
      "Aplazamiento de la preocupación=Dejar las preocupaciones para un momento fijado del día",
      "Conciencia plena desapegada=Observar un pensamiento sin intentar controlarlo ni darle respuesta",
      "EMDR=Terapia del trauma con evocación del recuerdo y estimulación bilateral (Shapiro, 1989)",
      "Cuijpers et al. (2020)=Metaanálisis de 76 ensayos que revisó críticamente la evidencia de la EMDR"
    ],
    g: [
      "«No puedo controlar mis preocupaciones» es una creencia metacognitiva ___.|negativa|positiva|nuclear",
      "La terapia metacognitiva tiene una base teórica ___, aunque comparte interés con las terapias contextuales.|cognitiva|contextual|conductual",
      "En el TEPT, la EMDR superó a los grupos de control con un efecto ___.|grande|pequeño|nulo",
      "Solo ___ de 27 estudios sobre la EMDR tenían bajo riesgo de sesgo.|4|9|12",
      "La interpretación más probable es que el ingrediente principal de la EMDR es la ___.|exposición|estimulación bilateral|reestructuración"
    ],
    tf: [
      "«Preocuparme me ayuda a estar preparado» es una creencia metacognitiva negativa.|F|Es positiva: atribuye utilidad a la preocupación y la mantiene como estrategia.",
      "Ante una preocupación por la salud, el terapeuta metacognitivo discute sobre todo si es realista.|F|Eso haría la terapia cognitiva clásica. Wells trabaja las creencias sobre la preocupación: si ayuda y si es incontrolable.",
      "La aparente superioridad de la EMDR frente a otras terapias desaparecía en los estudios con bajo riesgo de sesgo.|V",
      "Fuera del TEPT, la evidencia sobre la EMDR era insuficiente según Cuijpers et al. (2020).|V"
    ],
    q: [
      "A Carmen le preocupa a diario la salud de su madre y cree que no puede parar. Su terapeuta le propone dejar la preocupación para un momento fijo del día. ¿Qué técnica usa?|Aplazamiento de la preocupación|Conciencia plena desapegada|Prescripción paradójica del síntoma|Es una técnica de la terapia metacognitiva de Wells. La prescripción del síntoma pertenece a la escuela de Palo Alto.",
      "¿Cuál de estos elementos es un componente del síndrome cognitivo-atencional?|Atención centrada en la amenaza|Creencia metacognitiva positiva|Conciencia plena desapegada|Sus componentes son preocupación y rumiación, atención a la amenaza y afrontamiento contraproducente. Las creencias lo mantienen.",
      "¿Qué afirmación sobre los movimientos oculares de la EMDR es la más ajustada?|Probablemente añaden poco o nada|Son el ingrediente activo demostrado|Explican su superioridad sobre la TCC|Es un debate abierto, pero lo más probable es que la EMDR funcione por exposición y elementos comunes.",
      "Según Cuijpers et al. (2020), ¿qué ocurría con la ventaja de la EMDR frente a otras terapias (g de 0,36)?|Desaparecía con bajo riesgo de sesgo|Aumentaba con bajo riesgo de sesgo|Se mantenía en todos los estudios|Al considerar solo los estudios de bajo riesgo de sesgo, la ventaja frente a otras terapias desaparecía."
    ],
    inc: [
      "Sobre la terapia metacognitiva y la EMDR|Los movimientos oculares son el ingrediente activo|Wells se fija en cómo se piensa sobre el pensamiento|Shapiro propuso la EMDR para recuerdos traumáticos|Presentar los movimientos oculares como ingrediente activo demostrado es una trampa típica: probablemente añaden poco o nada."
    ],
    seq: [],
    cls: [
      "Terapia metacognitiva|Síndrome cognitivo-atencional: preocupación y rumiación; atención a la amenaza; afrontamiento contraproducente|Técnicas: aplazamiento de la preocupación; entrenamiento atencional; conciencia plena desapegada"
    ] }
] },
{ n: 14, t: "Tecnología, integración y tratamientos a medida", cap: 4, pir: "media", mods: [
  { t: "Exposición con realidad virtual",
    tip: "La realidad virtual (RV) es una forma de aplicar la exposición, no un tratamiento distinto: su mecanismo es el mismo aprendizaje inhibitorio. Aporta control, graduación, repetición, confidencialidad y aceptabilidad, y exige suficiente sensación de presencia. Rothbaum et al. (1995) la probaron en la acrofobia, y en las fobias es comparable a la exposición en vivo. Suele combinarse con tareas en vivo.",
    v: [
      "Realidad virtual=Entornos generados por ordenador en los que la persona se siente presente e interactúa",
      "Sensación de presencia=Sentirse dentro del entorno simulado, requisito para que active el miedo",
      "Acrofobia=Miedo a las alturas",
      "Rothbaum et al. (1995)=Ensayo con 20 estudiantes: 12 con exposición virtual y 8 en lista de espera",
      "Aprendizaje inhibitorio=Mecanismo de la exposición, sea en vivo o virtual",
      "Graduación=Ajuste fino de la intensidad para construir y recorrer una jerarquía",
      "Aceptabilidad=Quien rechaza la exposición en vivo puede aceptar empezar con la virtual",
      "Generalización=Comprobar que lo aprendido en el entorno simulado se traslada a la vida real"
    ],
    g: [
      "Si la persona no siente nada en el entorno virtual, no hay nada que ___.|aprender|exponer|evitar",
      "La indicación mejor establecida de la RV siguen siendo las fobias ___.|específicas|sociales|generalizadas",
      "Los metaanálisis sitúan la exposición con RV en las fobias en un nivel ___ al de la exposición en vivo.|comparable|superior|inferior",
      "Poder repetir la misma escena de despegue tantas veces como haga falta es la ventaja de la ___.|repetición|graduación|presencia",
      "Entre los límites de la RV están los costes de equipo y formación y el posible ___ en algunas personas.|mareo|rechazo|aburrimiento"
    ],
    tf: [
      "La exposición con RV actúa por un mecanismo terapéutico distinto del de la exposición en vivo.|F|Es una forma de aplicar la exposición: su mecanismo es el mismo, el aprendizaje inhibitorio.",
      "En el ensayo de Rothbaum et al. (1995), el grupo de RV mejoró en ansiedad, evitación y actitudes hacia las alturas.|V",
      "En la práctica, la RV suele combinarse con tareas de exposición en vivo.|V",
      "Rothbaum et al. (1995) compararon la RV con la exposición en vivo en personas con miedo a volar.|F|Fue con 20 estudiantes con acrofobia, y el grupo de comparación era una lista de espera."
    ],
    q: [
      "Sergio tiene miedo a volar y un viaje de trabajo en dos meses. Su terapeuta usa RV para simular el embarque, el despegue y las turbulencias. ¿Qué conviene añadir antes del viaje?|Un vuelo real corto|Más sesiones de relajación|Una app de meditación|Hay que comprobar que lo aprendido en el entorno virtual se generaliza a la vida real mediante exposición en vivo.",
      "¿Qué ventaja de la RV permite decidir cuántas personas hay en una sala o si hay turbulencias en el vuelo?|El control|La aceptabilidad|La confidencialidad|El terapeuta decide qué ocurre, cuándo y con qué intensidad.",
      "¿Con qué vara conviene medir una aplicación tecnológica en psicoterapia?|Si vuelve más viable lo eficaz|Si es más eficaz que lo anterior|Si incorpora un mecanismo nuevo|Lo nuevo no siempre es más eficaz, pero puede hacer más viable o más aceptable lo que ya funciona.",
      "¿Para qué problemas está mejor establecida la exposición con RV?|Fobias específicas|Estrés postraumático|Miedo a hablar en público|Se ha aplicado también al TEPT y al miedo a hablar en público, pero su mejor indicación siguen siendo las fobias específicas."
    ],
    inc: [
      "Sobre la exposición con realidad virtual|Es un tratamiento con un mecanismo propio|Permite graduar la exposición con precisión|Puede producir mareo en algunas personas|Pensar que la RV es un mecanismo terapéutico distinto es una trampa típica: es una forma de aplicar la exposición."
    ],
    seq: [
      "Jerarquía virtual de Sergio para el miedo a volar|Aeropuerto>Embarque>Despegue>Turbulencias"
    ],
    cls: [] },
  { t: "TCC por internet, apps y telepsicología",
    tip: "Conviene distinguir telepsicología, TCC por internet guiada y TCC no guiada o apps. La TCC guiada por internet y la presencial producen efectos equivalentes, y la guiada supera a la no guiada. Las apps tienen efectos pequeños (Linardon et al., 2024). El gran problema de lo digital es la adherencia, que mejora con apoyo humano según el modelo de responsabilidad de apoyo de Mohr.",
    v: [
      "Telepsicología=Terapia completa a distancia por videoconferencia o teléfono",
      "TCC guiada por internet=Programa estructurado en línea con apoyo breve de un profesional",
      "TCC no guiada=Programa de autoayuda en línea sin apoyo profesional o con uno mínimo",
      "Responsabilidad de apoyo=Modelo de Mohr: el acompañamiento humano mejora la adherencia",
      "Adherencia=Mantener el uso del programa durante semanas, gran reto de lo digital",
      "Carlbring et al. (2018)=Metaanálisis con g de 0,05 entre la versión en línea guiada y la presencial",
      "Hedman-Lagerlöf et al. (2023)=31 ECA con g de 0,02 entre TCC guiada en línea y presencial",
      "Linardon et al. (2024)=176 ECA sobre apps: g de 0,28 en depresión y de 0,20 en ansiedad"
    ],
    g: [
      "En Linardon et al. (2019), las apps no mostraron beneficio en pánico ni en ___.|TEPT|depresión|ansiedad generalizada",
      "En intervenciones por internet, la alianza se correlaciona con el resultado con r de ___.|0,275|0,55|0,79",
      "La telepsicología no es una terapia distinta, sino el mismo tratamiento en otro ___.|canal|marco teórico|protocolo",
      "Las apps diseñadas específicamente para la depresión obtuvieron g de ___.|0,38|0,28|0,20",
      "En ambos metaanálisis, el intervalo de confianza de la diferencia entre TCC guiada por internet y presencial incluye el ___.|cero|uno|0,20"
    ],
    tf: [
      "La TCC por internet no guiada produce resultados equivalentes a la guiada.|F|La guiada supera a la no guiada, según los trabajos de Andersson y Cuijpers.",
      "Las apps de autoayuda no mostraron diferencias frente a intervenciones activas en Linardon et al. (2019).|V",
      "La alianza terapéutica no llega a construirse en las intervenciones a distancia.|F|Su correlación con el resultado por internet (r de 0,275) es prácticamente igual a la de la terapia presencial.",
      "La terapia por videoconferencia se generalizó en muchos lugares durante la pandemia de COVID-19.|V"
    ],
    q: [
      "Una estudiante con ansiedad vive en un pueblo sin psicólogos cercanos y sigue un programa de TCC por internet con un mensaje semanal de su terapeuta. ¿Qué cabe esperar?|Resultados comparables si mantiene la adherencia|Resultados claramente inferiores a los presenciales|Resultados pequeños, como los de una app|Es TCC guiada por internet, equivalente a la presencial. Las apps sin apoyo son las que tienen efectos pequeños.",
      "Según el modelo de Mohr, ¿por qué la TCC guiada funciona mejor que la no guiada?|La persona se siente acompañada|El programa tiene más contenido|El terapeuta aplica más técnicas|El apoyo humano mejora la adherencia: la persona sabe que alguien de confianza espera que avance.",
      "¿Cuál es el mayor problema de las intervenciones digitales?|El abandono|La falta de eficacia|La baja alianza|Descargar una app es fácil, pero usarla durante semanas no tanto: la adherencia es su talón de Aquiles.",
      "¿Qué cuestión práctica es propia de la telepsicología?|Qué hacer ante una crisis a distancia|Cómo aplicar un protocolo distinto|Cómo prescindir del profesional|Plantea la privacidad, la seguridad de la plataforma, el manejo de crisis a distancia y los requisitos legales de cada país."
    ],
    inc: [
      "Sobre la terapia por internet|La TCC online es menos eficaz que la presencial|Las apps tienen efectos pequeños en depresión|La TCC guiada supera a la no guiada|Afirmar que la terapia online es menos eficaz es una trampa típica: las diferencias fueron de g de 0,05 y de 0,02."
    ],
    seq: [],
    cls: [
      "Modalidad|Telepsicología: videoconferencia; teléfono; terapia completa a distancia|TCC guiada por internet: programa en línea; apoyo breve por mensajes o llamadas|No guiada y apps: autoayuda; apoyo nulo o mínimo"
    ] },
  { t: "Integración en psicoterapia y relaciones que funcionan",
    tip: "La integración combina aportaciones de varios modelos por cuatro vías: eclecticismo técnico, integración teórica, factores comunes e integración asimilativa. Además, el tratamiento se ajusta a la persona: Psychotherapy Relationships That Work (2019) reúne qué elementos de la relación funcionan y cómo adaptarse a preferencias, cultura, reactancia y estadio de cambio. Relación y técnicas no compiten, y la mayoría de los datos son correlacionales.",
    v: [
      "Eclecticismo técnico=Técnicas de varias escuelas elegidas por su eficacia, sin unificar teorías",
      "Integración teórica=Teorías de distintos modelos unidas en un marco nuevo",
      "Integración asimilativa=Técnicas de otras escuelas incorporadas a un modelo base",
      "Factores comunes=Vía que basa la intervención en elementos compartidos por todas las terapias",
      "Reactancia=Tendencia a resistirse a la influencia o a las indicaciones directas",
      "Psychotherapy Relationships That Work=Obra de referencia sobre relación y adaptación, en su tercera edición (2019)",
      "Personalización=Ajustar el tratamiento a la persona, y no solo al trastorno",
      "Fonseca-Pedrero et al. (2021)=Defienden que factores comunes y específicos se complementan"
    ],
    g: [
      "El modelo transteórico es un ejemplo de integración ___.|teórica|asimilativa|técnica",
      "La ___ se cita como ejemplo de integración bien hecha.|DBT|EMDR|CFT",
      "Con un paciente con alta reactancia suele funcionar mejor un estilo ___ directivo.|menos|más|igual de",
      "Entre los elementos de la relación asociados al resultado figura la recogida de ___ del paciente.|retroalimentación|quejas|antecedentes",
      "Combinar dos técnicas con apoyo empírico no ___ que la combinación funcione.|garantiza|impide|sugiere"
    ],
    tf: [
      "El eclecticismo técnico unifica las teorías de las escuelas de las que toma las técnicas.|F|Usa técnicas de varias escuelas por su eficacia sin unificar las teorías. Unificarlas es integración teórica.",
      "Que la alianza se asocie con el resultado prueba que la alianza causa la mejoría.|F|La mayoría de estos datos son correlacionales: la asociación no prueba causalidad.",
      "Entre las características del paciente a las que se adapta el tratamiento están sus preferencias, su cultura y su estadio de cambio.|V",
      "Según la investigación, los factores comunes y las técnicas específicas importan y se complementan.|V"
    ],
    q: [
      "Rosa, de 55 años, desconfía de la psicología. Su terapeuta aplica un protocolo cognitivo-conductual, pero lo explica en un lenguaje cercano, incorpora sus valores familiares y le pregunta a menudo cómo ve el progreso. ¿Qué ilustra?|Adaptar el tratamiento a la persona|Cambiar de técnicas según la sesión|Un eclecticismo técnico sin modelo|Las técnicas no cambian. Cambia la manera de aplicarlas a Rosa, como propone la personalización del tratamiento.",
      "Un terapeuta cognitivo-conductual incorpora a su trabajo técnicas de compasión. ¿Qué vía de integración sigue?|Integración asimilativa|Integración teórica|Eclecticismo técnico|Mantiene su modelo base y añade técnicas de otra escuela. El eclecticismo técnico no parte de un modelo base.",
      "Un paciente se resiste a las indicaciones directas. ¿Qué estilo suele funcionar mejor?|Uno que le deje elegir entre opciones|Instrucciones precisas y estructuradas|Una confrontación de su resistencia|Ante una reactancia alta funciona mejor un estilo menos directivo. Con quien prefiere estructura ocurre lo contrario.",
      "¿Qué riesgo principal tiene la integración en psicoterapia?|Producir un tratamiento incoherente|Perder flexibilidad con cada paciente|Reducir el ajuste a cada persona|Mezclar sin criterio puede dar un tratamiento incoherente. La flexibilidad y el ajuste son sus ventajas."
    ],
    inc: [
      "Sobre la integración y la personalización|La relación y las técnicas compiten entre sí|La integración teórica une teorías en un marco nuevo|La reactancia orienta el grado de directividad|Relación y técnicas no compiten: un buen tratamiento combina procedimientos con apoyo, buena relación y monitorización."
    ],
    seq: [],
    cls: [
      "Vía de integración|Eclecticismo técnico: técnicas por su eficacia; sin unificar teorías; exposición y silla vacía según el caso|Integración teórica: marco nuevo que une teorías; modelo transteórico|Integración asimilativa: modelo base; terapeuta cognitivo que añade técnicas de compasión"
    ] },
  { t: "Enfoques transdiagnósticos: el Protocolo Unificado",
    tip: "El enfoque transdiagnóstico trata procesos comunes a varios trastornos, como vivir las emociones negativas como intolerables y responder a ellas con evitación. El Protocolo Unificado (PU) de Barlow reorganiza técnicas cognitivo-conductuales conocidas en ocho módulos e incorpora aceptación y atención al presente. En Barlow et al. (2017) fue equivalente a los protocolos específicos y tuvo menos abandonos.",
    v: [
      "Proceso común=Rasgo compartido por varios trastornos, como responder con evitación a las emociones",
      "Protocolo Unificado=Tratamiento de Barlow para los trastornos emocionales en su conjunto",
      "Comorbilidad=Cumplir criterios de varios trastornos a la vez, algo que es la norma",
      "Trastornos emocionales=Ansiedad y depresión, destinatarios del protocolo de Barlow",
      "Exposición interoceptiva=Módulo de tolerancia a las sensaciones físicas",
      "Flexibilidad cognitiva=Módulo que revisa las interpretaciones automáticas",
      "Conductas emocionales=Respuestas de evitación ante la emoción, que se sustituyen por alternativas",
      "Barlow et al. (2017)=Ensayo con 223 pacientes asignados a PU, protocolos específicos o lista de espera"
    ],
    g: [
      "En el ensayo de Barlow et al. (2017), el PU tuvo ___ abandonos que los protocolos específicos.|menos|más|los mismos",
      "El PU no inventa técnicas, sino que las ___ en torno a un proceso común.|reorganiza|sustituye|simplifica",
      "En los trastornos emocionales, responder a las emociones con ___ las mantiene.|evitación|aceptación|exposición",
      "El ensayo de Barlow incluyó pánico, ansiedad generalizada, TOC y ansiedad ___.|social|por separación|a la salud",
      "En la historia de las olas, el enfoque transdiagnóstico aparece como una tendencia ___.|reciente|fundacional|superada"
    ],
    tf: [
      "El enfoque transdiagnóstico propone sustituir los diagnósticos por procesos comunes.|F|No sustituye los diagnósticos, útiles para comunicar e investigar. Cambia la manera de organizar el tratamiento.",
      "En Barlow et al. (2017), el PU superó a los protocolos específicos en la reducción de síntomas.|F|Los dos tratamientos activos fueron equivalentes. La ventaja del PU fue tener menos abandonos.",
      "Formarse en decenas de protocolos distintos es costoso para los profesionales y los servicios.|V",
      "El PU incorpora elementos de aceptación y atención al presente propios de las terapias contextuales.|V"
    ],
    q: [
      "Javier, de 30 años, tiene ataques de pánico, se preocupa por todo y evita reuniones sociales. ¿Qué ventaja ofrece el PU frente a los protocolos específicos?|Trata los tres desde un proceso común|Es claramente más eficaz en el pánico|Evita tener que hacer exposición|Con protocolos específicos habría que elegir uno o encadenarlos. El PU trabaja su forma común de responder a las emociones.",
      "¿Cuántos pacientes asignó a lista de espera el ensayo de Barlow et al. (2017)?|44|88|91|De 223 pacientes, 88 recibieron el PU, 91 protocolos específicos y 44 quedaron en lista de espera.",
      "¿Qué módulo del PU corresponde a la exposición interoceptiva?|Tolerancia a sensaciones físicas|Exposición a emociones intensas|Conciencia emocional sin juzgar|La exposición interoceptiva trabaja la tolerancia a las sensaciones físicas. La exposición a emociones es otro módulo.",
      "¿Qué proceso común identifica el enfoque transdiagnóstico en la ansiedad y la depresión?|Vivir las emociones como intolerables|Un déficit en habilidades sociales|Un exceso de atención a la recompensa|Es la tendencia a vivir las emociones negativas con intensidad, considerarlas intolerables y responder con evitación."
    ],
    inc: [
      "Sobre el Protocolo Unificado|Crea técnicas nuevas para cada trastorno|Aborda la comorbilidad con un solo protocolo|Termina con la prevención de recaídas|No inventa técnicas nuevas: reorganiza técnicas cognitivo-conductuales conocidas en torno a un proceso común."
    ],
    seq: [
      "Módulos del Protocolo Unificado|Motivación>Comprensión de las emociones>Conciencia emocional>Flexibilidad cognitiva>Conductas emocionales>Tolerancia a las sensaciones físicas>Exposición a emociones>Prevención de recaídas"
    ],
    cls: [] }
] },
{ n: 15, t: "Cómo se decide que un tratamiento funciona", cap: 5, pir: "alta", mods: [
  { t: "Eficacia, efectividad y eficiencia",
    tip: "Eficacia, efectividad y eficiencia son tres preguntas distintas: si el tratamiento funciona en condiciones controladas (validez interna), si funciona en la consulta real (validez externa) y si compensa lo que cuesta. Un buen resultado de eficacia no garantiza la efectividad. La práctica basada en la evidencia (APA, 2006) integra la mejor investigación, la pericia clínica y las características del paciente.",
    v: [
      "Eficacia=Resultado superior a un comparador en condiciones controladas",
      "Efectividad=Mantenimiento de los resultados en la práctica clínica habitual",
      "Eficiencia=Resultados de un tratamiento en relación con sus costes",
      "Validez interna=Poder atribuir el cambio al tratamiento y no a otra cosa",
      "Validez externa=Grado en que los resultados se mantienen con pacientes y centros reales",
      "Ensayo pragmático=Diseño típico para estudiar si el tratamiento funciona en contextos asistenciales",
      "Guías de tratamiento=Indican qué intervenciones convienen más para un problema determinado",
      "Guías prácticas=Orientan la actuación del profesional en un ámbito de trabajo"
    ],
    g: [
      "La eficiencia se estudia típicamente con análisis de ___.|coste-efectividad|potencia estadística|proceso-resultado",
      "La medicina basada en la evidencia surgió en ___.|1992|1995|2006",
      "La Task Force de la División ___ de la APA inició en 1995 las listas de tratamientos con apoyo empírico.|12|29|17",
      "Como reacción a las listas centradas en técnicas, la División 29 reunió evidencia sobre las ___ terapéuticas.|relaciones|técnicas|guías",
      "Un tratamiento basado en la evidencia es una propiedad de una ___ para un problema concreto.|intervención|decisión clínica|consulta"
    ],
    tf: [
      "Que los ECA seleccionen participantes y supervisen a los terapeutas no es un defecto: permite aislar el efecto del tratamiento.|V",
      "La efectividad prima la validez interna, y la eficacia, la externa.|F|Es al revés: la eficacia prima la validez interna, y la efectividad, la externa.",
      "La práctica basada en la evidencia aplica de forma mecánica los tratamientos de las listas.|F|Es una forma de decidir con un paciente concreto que usa la evidencia sin aplicarla de forma mecánica.",
      "Un tratamiento eficaz y efectivo puede ser menos eficiente que otro igual de útil y más barato.|V"
    ],
    q: [
      "Un programa para la ansiedad social funciona en un ECA con universitarios y terapeutas supervisados, pero mejora menos en un centro de salud mental con pacientes comórbidos y muchos abandonos. ¿Qué se pone en duda?|Su efectividad|Su eficacia|Su eficiencia|El programa sigue siendo eficaz. Lo que está en duda es si mantiene sus resultados en la práctica habitual.",
      "¿Qué indican las guías de tratamiento, a diferencia de las guías prácticas?|Qué intervenciones convienen a un problema|Cómo actuar en un ámbito de trabajo concreto|Qué costes supone cada intervención posible|Las guías prácticas orientan la actuación en un ámbito de trabajo, y las de tratamiento, qué conviene para un problema.",
      "¿Quién cuestionó en 1952 que la psicoterapia superara a la mejoría espontánea?|Eysenck|Chambless|Rosenzweig|Fue Eysenck. Chambless propuso los criterios de apoyo empírico, y Rosenzweig, la idea del veredicto del Dodo (1936).",
      "Dos tratamientos igual de eficaces y efectivos difieren mucho en coste. ¿Qué concepto orienta la elección?|Eficiencia|Validez externa|Potencia estadística|La eficiencia relaciona los resultados con el coste: con igual utilidad, es preferible el más barato."
    ],
    inc: [
      "Sobre eficacia y efectividad|Un ECA eficaz garantiza la efectividad en consulta|Los ECA siguen un manual y forman a los terapeutas|La efectividad se estudia en contextos asistenciales|Un buen resultado de eficacia no garantiza el mismo resultado fuera del ensayo."
    ],
    seq: [
      "Hacia la práctica basada en la evidencia|Eysenck (1952)>Medicina basada en la evidencia (1992)>Task Force de la División 12 (1995)>Práctica basada en la evidencia de la APA (2006)"
    ],
    cls: [
      "Pregunta|Eficacia: condiciones controladas; validez interna; ECA con muestra seleccionada|Efectividad: consulta real; validez externa; ensayos pragmáticos|Eficiencia: costes; análisis de coste-efectividad"
    ] },
  { t: "Criterios de Chambless, guías y clasificaciones",
    tip: "Los criterios de Chambless exigen manual y muestra especificada, y se aplican a un problema concreto. «Bien establecido» requiere al menos dos ECA de dos equipos independientes superiores a placebo u otro tratamiento, o equivalentes a uno establecido con muestra suficiente. Superar a lista de espera en dos ECA, o no tener replicación independiente, da «probablemente eficaz». Lo demás es experimental.",
    v: [
      "Bien establecido=Dos ECA de equipos independientes superiores a placebo u otro tratamiento",
      "Probablemente eficaz=Dos ECA superiores a lista de espera, o sin replicación independiente",
      "Experimental=Categoría de lo que no cumple los criterios superiores",
      "Eficaz y específico=Término de Chambless y Hollon para lo que supera a placebo o a una alternativa",
      "Replicación independiente=Protección frente al entusiasmo de los creadores de una terapia",
      "Kazdin y Bass (1989)=Mostraron que muchos estudios comparativos tenían poca potencia estadística",
      "Utilidad clínica=Eje de la APA (2002) sobre viabilidad, generalización y costes",
      "NICE=Guías británicas, referencia frecuente para los tratamientos psicológicos"
    ],
    g: [
      "Los criterios de Chambless exigen siempre un ___ y una muestra bien especificada.|manual|placebo|seguimiento",
      "La replicación por equipos independientes solo se exige para la categoría ___.|bien establecido|probablemente eficaz|experimental",
      "La cifra orientativa de unos ___ participantes que a veces se cita debe tomarse con cautela.|30|20|100",
      "La guía de tratamientos psicológicos eficaces de Pérez Álvarez et al. (2003) consta de tres ___.|volúmenes|niveles|ejes",
      "«No encontrar diferencias» no demuestra que no las haya si falta ___ estadística.|potencia|significación|validez"
    ],
    tf: [
      "Para considerar un tratamiento probablemente eficaz se exige replicación por equipos independientes.|F|Esa exigencia solo se aplica a «bien establecido». Dos ECA del mismo equipo frente a lista de espera bastan.",
      "Superar a una lista de espera en dos ECA bien diseñados basta para la categoría de bien establecido.|F|Es un listón bajo que da «probablemente eficaz». «Bien establecido» exige superar a placebo u otro tratamiento.",
      "Un tratamiento puede ser bien establecido si es equivalente a otro ya establecido con muestra suficiente.|V",
      "Que un tratamiento sea experimental puede significar que nadie lo ha estudiado bien todavía.|V"
    ],
    q: [
      "Un equipo crea una «terapia de reconexión» para el duelo complicado, escribe un manual y publica dos ECA en los que supera a lista de espera. ¿Cómo se clasifica?|Probablemente eficaz|Bien establecida|Experimental|Dos ECA superiores a lista de espera dan «probablemente eficaz». «Bien establecida» exige otro equipo y placebo o tratamiento activo.",
      "¿Qué dos ejes propuso la APA (2002) para evaluar las guías de tratamiento?|Eficacia y utilidad clínica|Eficacia y eficiencia|Validez interna y externa|La utilidad clínica incluye si el tratamiento es viable, si es generalizable y qué costes supone.",
      "¿Por qué no tiene sentido decir que la TCC está «bien establecida» en abstracto?|Se clasifica por problema concreto|Depende del equipo que la aplica|Las listas solo valoran técnicas|Una terapia se clasifica para un problema concreto, no en general.",
      "¿Qué término usaron Chambless y Hollon (1998) para el tratamiento que supera a un placebo o a una alternativa?|Eficaz y específico|Posiblemente eficaz|Eficaz y generalizable|Solo entonces aporta algo más que los elementos comunes a toda terapia."
    ],
    inc: [
      "Sobre los criterios de Chambless|La replicación independiente se exige en toda categoría|Todo tratamiento necesita un manual y una muestra especificada|La clasificación es un punto de partida, no un veredicto|La replicación por equipos independientes solo se exige para «bien establecido»."
    ],
    seq: [],
    cls: [
      "Categoría de Chambless|Bien establecido: dos equipos independientes; superior a placebo u otro tratamiento; equivalente a uno ya establecido|Probablemente eficaz: superior a lista de espera; sin replicación independiente"
    ] },
  { t: "Calidad de la evidencia: jerarquía, GRADE y niveles SIGN",
    tip: "La jerarquía ordena los diseños desde la opinión de expertos hasta las revisiones sistemáticas y metaanálisis de ECA, según cuánto controlan las explicaciones alternativas. GRADE califica la certeza de un cuerpo de evidencia por desenlace en cuatro niveles: los ECA empiezan en alta y bajan por cinco motivos, y los observacionales pueden subir por tres. SIGN combina diseño y riesgo de sesgo, del 1++ al 4.",
    v: [
      "GRADE=Sistema que califica la certeza de la evidencia por desenlace en cuatro niveles",
      "Asignación aleatoria=Reparte entre los grupos las variables conocidas y desconocidas",
      "Imprecisión=Pocos pacientes o intervalos de confianza amplios",
      "Evidencia indirecta=Población, comparador o desenlace distintos del que interesa",
      "Gradiente dosis-respuesta=Factor que puede subir la calidad de estudios observacionales",
      "SIGN=Sistema de niveles que combina el diseño con el riesgo de sesgo",
      "Nivel SIGN 4=Opinión de expertos",
      "Grados de recomendación=Fuerza con que se aconseja una intervención, de A a D"
    ],
    g: [
      "GRADE califica la calidad de la evidencia en ___ niveles.|cuatro|tres|ocho",
      "En GRADE, los ECA parten de una calidad ___.|alta|moderada|baja",
      "En SIGN, los estudios no analíticos, como las series de casos, corresponden al nivel ___.|3|4|2−",
      "Los efectos de la DBT frente a la atención habitual en el TLP se apoyan en evidencia de ___ calidad (Storebø et al., 2020).|baja|alta|moderada",
      "Fonseca-Pedrero et al. (2021) ordenaron los trastornos según la ___.|CIE-11|DSM-5|CIE-10"
    ],
    tf: [
      "GRADE califica estudios aislados según su diseño.|F|Califica cuerpos de evidencia para cada desenlace y tiene en cuenta el riesgo de sesgo, no solo el diseño.",
      "Un efecto muy grande puede subir la calidad de la evidencia observacional en GRADE.|V",
      "El sesgo de publicación es uno de los factores que pueden subir la calidad en GRADE.|F|Es uno de los cinco que la bajan. Pueden subirla el efecto muy grande, el gradiente dosis-respuesta y la confusión en contra.",
      "Según Fonseca-Pedrero et al. (2021), el apoyo empírico varía de bajo a alto según el trastorno.|V"
    ],
    q: [
      "Un metaanálisis de ECA incluye estudios con evaluadores que conocen el grupo de cada paciente. ¿Qué factor de GRADE reduce la calidad?|Riesgo de sesgo|Inconsistencia|Evidencia indirecta|Que los evaluadores conozcan el grupo es un ejemplo de riesgo de sesgo, uno de los cinco factores que bajan la calidad.",
      "Para un mismo tratamiento, ¿puede la evidencia sobre síntomas ser moderada y la de recaídas al año, baja?|Sí, se califica por desenlace|No, se califica por tratamiento|No, depende solo del diseño|GRADE califica cuerpos de evidencia para cada desenlace, no tratamientos en bloque.",
      "¿Qué corresponde al nivel 1− del sistema SIGN?|ECA con alto riesgo de sesgo|Cohortes con alto riesgo de confusión|ECA con poco riesgo de sesgo|El 1− son metaanálisis, revisiones o ECA con alto riesgo de sesgo. Las cohortes con alto riesgo de confusión son el 2−.",
      "¿Qué diseño ocupa la cima de la jerarquía de la evidencia?|Revisiones y metaanálisis de ECA|Ensayos controlados aleatorizados|Estudios de cohortes amplios|El metaanálisis gana precisión, aunque solo es tan bueno como los estudios que incluye."
    ],
    inc: [
      "Sobre GRADE y SIGN|La imprecisión puede subir la calidad de la evidencia|Un ECA mal hecho no merece más confianza que una buena cohorte|Los grados de recomendación van de A a D|La imprecisión la baja. Pueden subirla el efecto grande, el gradiente dosis-respuesta y la confusión en contra del efecto."
    ],
    seq: [
      "Jerarquía de la evidencia de menor a mayor solidez|Opinión de expertos>Series de casos>Casos y controles>Estudios de cohortes>ECA>Revisiones sistemáticas y metaanálisis de ECA"
    ],
    cls: [
      "Factor GRADE|Bajan la calidad: riesgo de sesgo; inconsistencia; evidencia indirecta; imprecisión; sesgo de publicación|Pueden subirla: efecto muy grande; gradiente dosis-respuesta; confusión en contra del efecto"
    ] },
  { t: "Diseños de investigación y cambio clínicamente significativo",
    tip: "Lo que demuestra un ECA depende del comparador: lista de espera, atención habitual, placebo psicológico o tratamiento activo. Los mediadores explican cómo funciona un tratamiento, y los moderadores, para quién. Jacobson y Truax (1991) evalúan a cada paciente con dos criterios: el índice de cambio fiable (RCI), que indica si el cambio supera el error de medida, y el punto de corte, que indica su significación clínica.",
    v: [
      "Lista de espera=Comparador que responde si es mejor tratar que esperar",
      "Placebo psicológico=Comparador que pregunta si funciona por algo más que relación y expectativas",
      "Mediador=Variable que explica cómo funciona un tratamiento",
      "Moderador=Variable que indica para quién funciona mejor un tratamiento",
      "Diseño ABAB=Caso único con retirada y reintroducción del tratamiento",
      "Índice de cambio fiable=Cambio dividido entre el error típico de la diferencia",
      "Punto de corte c=Punto ponderado entre las distribuciones funcional y disfuncional",
      "No inferioridad=Diseño que muestra que un tratamiento más barato no es peor que el de referencia"
    ],
    g: [
      "El cambio es fiable si el valor absoluto del RCI supera ___.|1,96|1,64|2,58",
      "Un paciente con cambio fiable que no cruza el punto de corte se clasifica como ___.|mejorado|recuperado|sin cambio",
      "Frente a un placebo farmacológico, la psicoterapia para la depresión mayor obtiene un g aproximado de ___.|0,25|0,55|0,79",
      "Los estudios ___ relacionan lo que ocurre en las sesiones con el resultado.|proceso-resultado|de línea base|de no inferioridad",
      "El error típico de la diferencia es la raíz de dos veces el ___ al cuadrado.|error típico|tamaño del efecto|punto de corte"
    ],
    tf: [
      "El RCI indica si el paciente ha pasado de la población disfuncional a la funcional.|F|Eso lo indica el punto de corte. El RCI indica si el cambio supera el error de medida, es decir, su fiabilidad.",
      "Un buen estudio de resultados mide también el funcionamiento social y laboral y el bienestar.|V",
      "Los diseños de caso único pueden demostrar control experimental con pocos casos.|V",
      "Comparar con atención habitual indica si el tratamiento funciona por algo más que las expectativas.|F|Esa es la pregunta del placebo psicológico. La atención habitual indica si añade algo a lo que se recibiría igualmente."
    ],
    q: [
      "En una escala con error típico de 3, una paciente pasa de 30 a 20 puntos (RCI aproximado de −2,36). Si el punto de corte c es 18, ¿cómo se clasifica?|Mejorada|Recuperada|Sin cambio|El cambio es fiable, pero sigue por encima del punto de corte: está mejorada, no recuperada.",
      "¿Qué comparador permite saber si un tratamiento funciona por algo más que la relación, la atención y las expectativas?|Placebo psicológico|Lista de espera|Atención habitual|El placebo psicológico controla esos elementos. La lista de espera solo responde si tratar es mejor que esperar.",
      "Un investigador quiere saber para qué pacientes funciona mejor una terapia. ¿Qué analiza?|Moderadores|Mediadores|Comparadores|Los moderadores indican para quién funciona mejor, y los mediadores, cómo funciona.",
      "Un paciente obtiene un RCI de 2,1 en la dirección del empeoramiento. ¿Cómo se clasifica?|Deteriorado|Sin cambio|Mejorado|Hay un cambio fiable, pero hacia el empeoramiento: el paciente está deteriorado."
    ],
    inc: [
      "Sobre el cambio clínicamente significativo|El RCI informa de la significación clínica del cambio|La opción c es la más usada si se conocen ambas distribuciones|Recuperado exige cambio fiable y cruzar el punto de corte|El RCI indica la fiabilidad del cambio. La significación clínica la indica el paso del punto de corte."
    ],
    seq: [],
    cls: [
      "Criterio de Jacobson y Truax|RCI: fiabilidad del cambio; error de medida; umbral de 1,96|Punto de corte: significación clínica; paso a la población funcional; opción c ponderada"
    ] }
] },
{ n: 16, t: "Sesgos, límites y daños en la investigación", cap: 5, pir: "alta", mods: [
  { t: "De Eysenck a Smith y Glass",
    tip: "Eysenck (1952) sostuvo que unos dos tercios de los pacientes neuróticos mejoraban en unos dos años con o sin terapia, una cifra discutida. Smith y Glass (1977) respondieron con un metaanálisis: efecto medio de 0,68, y el paciente tratado medio está mejor que el 75 % de los no tratados. Smith, Glass y Miller (1980) obtuvieron 0,85. Tras ajustar por sesgos, Eysenck probablemente se equivocaba (Cuijpers et al., 2019).",
    v: [
      "Remisión espontánea=Mejoría sin tratamiento, base del desafío de 1952",
      "Metaanálisis=Síntesis cuantitativa que combina los tamaños del efecto de varios estudios",
      "Tamaño del efecto=Métrica común a la que se convierten los resultados para combinarlos",
      "Smith y Glass (1977)=375 estudios y 833 tamaños del efecto, con una media de 0,68",
      "Smith, Glass y Miller (1980)=Trabajo ampliado con 475 estudios y un efecto medio de 0,85",
      "Revisión narrativa=Síntesis que permitía a cada autor quedarse con los estudios afines a su postura",
      "Cuijpers et al. (2023)=409 ensayos de TCC en depresión: g de 0,79 frente a espera o atención habitual",
      "Was Eysenck right after all?=Artículo de 2019 que retomó la pregunta tras ajustar por sesgos"
    ],
    g: [
      "Eysenck concluyó que aproximadamente ___ de los neuróticos mejoraban en unos dos años con o sin terapia.|dos tercios|la mitad|tres cuartos",
      "Según Smith y Glass, el paciente tratado medio está mejor que el ___ de los no tratados.|75 %|68 %|85 %",
      "En la depresión, el efecto de las psicoterapias baja a una DME de ___ hacia el año.|0,39|0,55|0,31",
      "Smith y Glass (1977) combinaron ___ tamaños del efecto.|833|375|475",
      "Smith y Glass sustituyeron el recuento de estudios favorables por la combinación de ___.|tamaños del efecto|revisiones narrativas|tasas de remisión"
    ],
    tf: [
      "El tamaño del efecto medio de 0,85 corresponde a Smith y Glass (1977).|F|El 0,85 es de Smith, Glass y Miller (1980). Smith y Glass (1977) obtuvieron 0,68.",
      "La cifra de Eysenck se discutió porque los grupos comparados no eran equivalentes y los criterios de mejoría variaban.|V",
      "Según Cuijpers et al. (2023), la TCC para la depresión fue claramente superior a otras psicoterapias.|F|Obtuvo g de 0,79 frente a lista de espera o atención habitual, pero no fue claramente superior a otras psicoterapias.",
      "Cuijpers et al. (2019) concluyeron que la psicoterapia funciona, aunque menos de lo que sugieren los datos sin corregir.|V"
    ],
    q: [
      "Varias de cada diez personas con un episodio depresivo leve mejoran solas en unos meses. Un terapeuta ve que su paciente mejora tras la terapia. ¿Qué hace falta para atribuir la mejoría a la terapia?|Compararlo con un grupo sin tratar|Medir la alianza en cada sesión|Prolongar el seguimiento dos años|Solo la comparación con un grupo equivalente sin tratamiento permite estimar cuánto de la mejoría se debe a la terapia.",
      "¿Qué aportaron Smith y Glass (1977) frente a las revisiones narrativas?|Combinar tamaños del efecto|Contar los estudios favorables|Comparar con remisión espontánea|Convirtieron los resultados a una métrica común y los combinaron, en lugar de contar los estudios favorables.",
      "¿Cuántos estudios incluyó el metaanálisis de Smith y Glass (1977)?|375|475|409|Incluyó 375 estudios. Los 475 son de Smith, Glass y Miller (1980), y los 409 ensayos, de Cuijpers et al. (2023).",
      "¿Qué ocurre con el efecto de la psicoterapia en la depresión a largo plazo (Cuijpers et al., 2026)?|Se reduce sin desaparecer|Desaparece hacia el año|Aumenta de forma continua|Sube hasta una DME de 0,55 hacia las 12 semanas, baja a 0,39 hacia el año y luego se mantiene relativamente estable."
    ],
    inc: [
      "Sobre el desafío de Eysenck|Eysenck demostró que la terapia no añade nada|La cifra de dos tercios fue discutida desde el principio|Su desafío era legítimo en su momento|No lo demostró: su cifra era discutible y, tras ajustar por sesgos, probablemente se equivocaba (Cuijpers et al., 2019)."
    ],
    seq: [
      "Cronología del debate sobre la eficacia|Eysenck (1952)>Smith y Glass (1977)>Smith, Glass y Miller (1980)>Cuijpers et al. (2019)>Cuijpers et al. (2023)"
    ],
    cls: [] },
  { t: "El veredicto del pájaro Dodo y los factores comunes",
    tip: "Rosenzweig (1936) sugirió que todas las psicoterapias funcionan parecido, y Luborsky, Singer y Luborsky (1975) popularizaron el veredicto del pájaro Dodo. Wampold e Imel (2015) lo explican con el modelo contextual: efectos absolutos grandes y diferencias relativas pequeñas. El 40/30/15/15 de Lambert es una estimación, y la alianza explica en torno al 8 % de la varianza. El Dodo no vale para la exposición ni para terapias dañinas.",
    v: [
      "Veredicto del pájaro Dodo=Las terapias de buena fe obtienen resultados parecidos",
      "Rosenzweig (1936)=Formuló por primera vez la idea de la equivalencia entre terapias",
      "Luborsky, Singer y Luborsky=Popularizaron en 1975 la expresión del veredicto",
      "Modelo contextual=Resultado por la relación real, las expectativas y los ingredientes específicos",
      "Modelo médico=Un ingrediente específico actúa por un mecanismo concreto y produce el resultado",
      "Efectos del terapeuta=Explican aproximadamente el 5 % de la varianza del resultado",
      "Lambert (1992)=Estimó el reparto 40/30/15/15, que no procede de un análisis estadístico",
      "Efectos absolutos=Grandes en la psicoterapia, frente a diferencias relativas pequeñas"
    ],
    g: [
      "En el cuento que inspiró a Rosenzweig, tras una carrera sin reglas claras, el Dodo declara que todos han ___.|ganado|perdido|empatado",
      "Luborsky, Singer y Luborsky popularizaron la expresión del veredicto del Dodo en ___.|1975|1936|1999",
      "Wampold e Imel (2015) sostienen que las diferencias ___ entre tratamientos activos son pequeñas.|relativas|absolutas|clínicas",
      "Hay consenso en que la ___ es un componente activo central en las fobias, el TOC y el TEPT.|exposición|alianza|relajación",
      "En el ensayo del NIMH (Elkin et al., 1989), la TCC no mostró eficacia específica frente a placebo con ___ clínico.|manejo|seguimiento|registro"
    ],
    tf: [
      "La idea del veredicto del pájaro Dodo la formuló por primera vez Luborsky en 1975.|F|La idea es de Rosenzweig (1936). Luborsky, Singer y Luborsky (1975) popularizaron la expresión.",
      "Según Wampold e Imel (2015), los efectos absolutos de la psicoterapia son pequeños y las diferencias relativas, grandes.|F|Es al revés: los efectos absolutos son grandes, y las diferencias relativas entre tratamientos activos, pequeñas.",
      "En el modelo contextual, los ingredientes específicos no desaparecen, sino que actúan sobre todo a través de las expectativas y las tareas.|V",
      "La correlación entre alianza y resultado no prueba que la alianza cause la mejoría.|V"
    ],
    q: [
      "Un compañero afirma que «la alianza explica la mayor parte del resultado de la terapia». ¿Qué responde la evidencia?|Explica en torno al 8 % de la varianza|Explica en torno al 28 % de la varianza|Explica en torno al 30 % del cambio|Con r de 0,278 (Flückiger et al., 2018), la varianza explicada es 0,28 al cuadrado, en torno al 8 %.",
      "Según el modelo contextual, ¿por qué funcionan sobre todo los ingredientes específicos?|Dan una explicación y tareas que generan expectativas|Actúan por un mecanismo concreto sobre el trastorno|Sustituyen a la relación cuando la alianza es débil|No desaparecen: aportan una explicación convincente y tareas que generan expectativas y llevan a actuar de forma más saludable.",
      "¿A qué terapias no se aplica el veredicto del Dodo?|A las que pueden hacer daño|A las de buena fe en depresión|A las comparadas con otra activa|El veredicto se refiere a terapias de buena fe comparadas en problemas como la depresión, no a terapias dañinas.",
      "¿Qué tres vías al resultado distingue el modelo contextual?|Relación real, expectativas e ingredientes específicos|Ingrediente específico, mecanismo concreto y síntoma|Alianza, empatía, consenso en metas y colaboración|El modelo médico, en cambio, propone un ingrediente específico que actúa por un mecanismo concreto."
    ],
    inc: [
      "Sobre los factores comunes|Cualquier procedimiento vale para cualquier problema|Los efectos del terapeuta explican en torno al 5 % de la varianza|La empatía predice el resultado con r de 0,28|El Dodo no significa eso: la exposición es un componente activo central en fobias, TOC y TEPT."
    ],
    seq: [
      "Historia del veredicto del Dodo|Rosenzweig (1936)>Luborsky, Singer y Luborsky (1975)>Wampold e Imel (2015)"
    ],
    cls: [] },
  { t: "Sesgos que inflan los efectos",
    tip: "Varios sesgos inflan los efectos publicados: la lealtad del investigador, el sesgo de publicación, la lista de espera como comparador, los ensayos pequeños y el riesgo de sesgo metodológico. La asimetría del gráfico de embudo sugiere que faltan estudios pequeños con resultados nulos o negativos. En la depresión, solo el 23 % de los estudios tenía bajo riesgo de sesgo, y el efecto bajaba de g 0,70 a g 0,31 al ajustar.",
    v: [
      "Lealtad del investigador=Tendencia a que los resultados favorezcan la terapia preferida por los autores",
      "Sesgo de publicación=Los estudios positivos se publican más que los nulos o negativos",
      "Gráfico de embudo=Efecto de cada estudio representado frente a su precisión",
      "Registro previo=Inscribir un ensayo antes de realizarlo para limitar los sesgos",
      "METAPSY=Base de datos abierta de metaanálisis de psicoterapia",
      "Ensayos pequeños=Dan estimaciones imprecisas y, con el sesgo de publicación, efectos mayores",
      "Leichsenring y Rabung (2008)=Efecto de 1,8 con siete ensayos, criticado por inverosímil",
      "Comparadores activos=Controles más exigentes que la lista de espera, que evitan inflar el efecto"
    ],
    g: [
      "En la psicoterapia de la depresión, solo el ___ de los estudios tenía bajo riesgo de sesgo.|23 %|40 %|60 %",
      "Sin sesgo, los estudios pequeños deberían dispersarse de forma ___ a ambos lados del efecto medio.|simétrica|asimétrica|aleatoria",
      "El efecto sin ajustar de la psicoterapia en la depresión fue g de 0,70, con un NNT de ___.|4,18|1,96|0,31",
      "Comparar con lista de espera ___ el efecto respecto a un control activo.|infla|reduce|anula",
      "A los sesgos se suman límites de ___, como muestras homogéneas y seguimientos cortos.|generalización|precisión|publicación"
    ],
    tf: [
      "La lealtad del investigador requiere mala fe por parte del equipo que hace el estudio.|F|No hace falta mala fe: puede bastar con aplicar el tratamiento favorito con más formación o entusiasmo.",
      "Un metaanálisis basado solo en estudios publicados tiende a sobrestimar el efecto.|V",
      "La asimetría del gráfico de embudo indica que los estudios grandes sobrestiman el efecto.|F|Sugiere que faltan estudios pequeños con efectos nulos o negativos: un posible sesgo de publicación.",
      "Tras ajustar por sesgos, el efecto de la psicoterapia en la depresión se redujo aproximadamente a la mitad.|V"
    ],
    q: [
      "Un metaanálisis muestra muchos estudios pequeños con efectos grandes y casi ninguno pequeño con efectos nulos. ¿Qué sugiere?|Un posible sesgo de publicación|Una alta lealtad del investigador|Una gran eficacia del tratamiento|Si faltan estudios pequeños de un lado del embudo, lo más probable es que existan pero no se hayan publicado.",
      "Un equipo que creó una terapia la compara con otra y aplica la suya con más formación y entusiasmo. ¿Qué sesgo aparece?|Lealtad del investigador|Sesgo de publicación|Riesgo de imprecisión|Los resultados tienden a favorecer la terapia preferida por el equipo, sin necesidad de mala fe.",
      "¿Qué estrategia ayuda a corregir los sesgos que inflan los efectos?|El registro previo de los ensayos|Comparar siempre con listas de espera|Usar ensayos más pequeños|Se corrigen con registro previo, estudios no publicados, comparadores activos y análisis de los de bajo riesgo de sesgo.",
      "¿Por qué los ensayos pequeños tienden a mostrar efectos mayores?|Imprecisión y sesgo de publicación|Pacientes más graves y motivados|Tratamientos más largos e intensos|Dan estimaciones imprecisas y, combinados con el sesgo de publicación, tienden a mostrar efectos mayores."
    ],
    inc: [
      "Sobre los sesgos en la investigación|Los sesgos tienden a reducir los efectos publicados|Ocultar mal la asignación es un riesgo de sesgo|Excluir a quienes abandonan es un riesgo de sesgo|Varios sesgos empujan en la misma dirección: hacen que el efecto publicado sea mayor que el real."
    ],
    seq: [],
    cls: [
      "Elemento|Sesgos que inflan el efecto: lealtad del investigador; sesgo de publicación; ensayos pequeños|Formas de corregirlos: registro previo; comparadores activos; incluir estudios no publicados"
    ] },
  { t: "Deterioro, terapias dañinas y monitorización",
    tip: "Entre el 5 y el 10 % de los pacientes empeora durante el tratamiento, y Lilienfeld (2007) identificó intervenciones con indicios de causar daño, como el debriefing de estrés por incidente crítico o Scared Straight. El juicio clínico no basta para detectar el deterioro. La monitorización rutinaria con cuestionarios como el OQ-45 y la retroalimentación al terapeuta reducen el deterioro (Lambert et al., 2003).",
    v: [
      "Deterioro=Empeoramiento durante la terapia, en torno al 5–10 % de los pacientes",
      "Lilienfeld (2007)=Revisó intervenciones con indicios de causar daño",
      "Scared Straight=Programa de prevención de la delincuencia juvenil potencialmente dañino",
      "Debriefing=Intervención inmediata tras un suceso traumático con indicios de daño",
      "Comunicación facilitada=Intervención potencialmente dañina en autismo y discapacidad intelectual",
      "Terapias de apego coercitivas=Intervenciones potencialmente dañinas en problemas de apego infantil",
      "Monitorización de resultados=Medida sesión a sesión con aviso al terapeuta ante desviaciones",
      "Boot camps=Campamentos de tipo militar para la conducta antisocial juvenil"
    ],
    g: [
      "La monitorización rutinaria compara la evolución del paciente con la trayectoria ___.|esperada|anterior|máxima",
      "El counselling de duelo normal figura en la lista de Lilienfeld como intervención ___.|discutida|demostrada|segura",
      "Las técnicas de recuperación de recuerdos se aplicaban a supuestos recuerdos de ___.|abuso|fobia|duelo",
      "Un empeoramiento gradual es fácil de interpretar como una ___ normal del proceso.|fase|crisis|recaída",
      "El ___ permite decidir si un empeoramiento supera el error de medida.|RCI|OQ-45|NNT"
    ],
    tf: [
      "Todo empeoramiento durante la terapia se debe a la propia terapia.|F|Algunos pacientes habrían empeorado igual, pero la cifra del 5 al 10 % obliga a vigilar.",
      "Contar lo ocurrido justo después de un suceso traumático puede ser contraproducente para algunas personas.|V",
      "El juicio clínico semanal basta para detectar a tiempo a los pacientes que empeoran.|F|Una sesión semanal da una visión parcial, y un empeoramiento gradual se confunde con una fase normal. Hace falta medir.",
      "Cuando el paciente se desvía de la trayectoria esperada, el sistema de monitorización avisa al terapeuta.|V"
    ],
    q: [
      "Un paciente con ansiedad generalizada empeora tres sesiones seguidas en el cuestionario semanal. El terapeuta lo atribuía a una «fase difícil». ¿Qué conviene hacer?|Preguntarle directamente qué ocurre|Esperar a que la fase pase sola|Intensificar las tareas de exposición|El aviso debe llevar a revisar alianza, motivación o plan. En el ejemplo, el paciente pensaba abandonar y se ajustó el ritmo.",
      "¿Cuál de estas intervenciones identificó Lilienfeld (2007) como potencialmente dañina?|Las terapias de apego coercitivas|La exposición con prevención de respuesta|La activación conductual en depresión|Las otras dos son intervenciones con buen apoyo empírico.",
      "¿En qué ámbito se aplicaba Scared Straight?|Delincuencia juvenil|Sucesos traumáticos|Apego en la infancia|Buscaba prevenir la delincuencia juvenil. El debriefing se aplica tras traumas, y las terapias coercitivas, al apego.",
      "¿Qué mostraron Lambert et al. (2003) sobre la retroalimentación al terapeuta?|Que reduce el deterioro|Que elimina el deterioro|Que mejora siempre la alianza|La retroalimentación redujo el deterioro aproximadamente entre 4 y 8 puntos porcentuales, sin eliminarlo."
    ],
    inc: [
      "Sobre los daños de la psicoterapia|La buena intención garantiza que no haya daño|Algunas intervenciones razonables pueden dañar|Los posibles daños deben estudiarse con datos|La buena intención no garantiza la inocuidad: el debriefing parece razonable y puede ser contraproducente."
    ],
    seq: [
      "Monitorización rutinaria de resultados|Cuestionario breve en cada sesión>Comparación con la trayectoria esperada>Aviso al terapeuta ante una desviación>Revisión de la alianza, la motivación o el plan"
    ],
    cls: [] }
] }
);

SP.register(window.COURSE);
})({});
