(function(window){
// SAIMAP Psicología · Afrontamiento de la Enfermedad Crónica, Severa y Mortal
// Contenido alineado con el temario SAIMAP «Afrontamiento de la Enfermedad Crónica, Severa y Mortal» (v1.0, diciembre de 2026).
// Solo educativo: no es consejo médico, no sirve para diagnosticar ni capacita para hacer terapia.
window.COURSE = {
  id: "afrontamiento",
  title: "Afrontamiento de la Enfermedad Crónica, Severa y Mortal",
  short: "Afrontamiento",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Afrontamiento-de-la-Enfermedad_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Cuando la salud se tambalea", from: 1, to: 4 },
    { n: 2, t: "Convivir con un diagnóstico", from: 5, to: 7 },
    { n: 3, t: "Del primer síntoma a la pérdida", from: 8, to: 10 },
    { n: 4, t: "Vivir y cuidar cuando hay enfermedad", from: 11, to: 13 },
    { n: 5, t: "Aliviar y acompañar", from: 14, to: 15 },
    { n: 6, t: "Quien acompaña también cuenta", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Afrontamiento · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "El cuerpo bajo presión", cap: 1, pir: "alta", mods: [
  { t: "Enfermar como fuente de estrés",
    tip: "El estrés puede entenderse como estímulo, como respuesta o como transacción. Según Lazarus y Folkman (1984), aparece cuando la persona valora que lo que se le exige pone a prueba o supera sus recursos. Una enfermedad seria amenaza mucho a la vez, es incierta, dura y se controla solo en parte. Que dependa de la valoración no significa que esté «en la cabeza»: las demandas son reales.",
    v: [
      "Estrés como estímulo=Lo que ocurre fuera de la persona, como un despido o una operación",
      "Estrés como respuesta=Lo que pasa en el cuerpo, como la aceleración del corazón",
      "Estrés como transacción=Relación en la que se valora que las demandas ponen a prueba o superan los recursos",
      "Tareas ligadas a la enfermedad=Manejar síntomas, seguir el tratamiento y tratar con los profesionales sanitarios",
      "Tareas generales=Cuidar el equilibrio emocional, la imagen propia, las relaciones y el futuro",
      "Moos y Schaefer (1984)=Autores que ordenaron en dos grupos las tareas adaptativas",
      "Incertidumbre ante la enfermedad=Dificultad para dar significado a lo que ocurre al enfermar",
      "Mishel (1988)=Autora que describió la incertidumbre propia de quien está enfermo"
    ],
    g: [
      "A diferencia de un examen difícil, una enfermedad seria suele carecer de ___.|un final claro|exigencias reales|consecuencias",
      "Según Mishel, la falta de certezas puede valorarse como peligro o como ___.|oportunidad|pérdida|castigo",
      "Aprender a moverse por el entorno sanitario es una tarea ___.|ligada a la enfermedad|de carácter general|de tipo existencial",
      "El enfoque de Lazarus y Folkman entiende el estrés como una ___.|transacción|respuesta|estimulación",
      "La valoración explica por qué dos personas ___ ante el mismo diagnóstico.|reaccionan distinto|enferman a la vez|exageran el dolor"
    ],
    tf: [
      "Enfermar encaja a la vez en los tres sentidos en que se ha usado la palabra estrés.|V",
      "Si el estrés depende de la valoración, el problema de fondo es imaginario.|F|El dolor o una baja sin ingresos son demandas reales. La valoración explica las diferencias entre personas.",
      "Un familiar puede llegar a estar más angustiado que la persona que ha recibido el diagnóstico.|V",
      "Conservar una imagen aceptable de uno mismo es una tarea ligada a la enfermedad.|F|Es una tarea general. Las ligadas a la enfermedad son el dolor, el tratamiento y el entorno sanitario."
    ],
    q: [
      "Lourdes toma su medicación y no falta a ninguna consulta, pero no sabe quién es si ya no puede cuidar de los demás. ¿Dónde está su dificultad?|En las tareas generales|En las tareas de la enfermedad|En la relación con el equipo|El tratamiento y las consultas van bien. Lo que falla es la imagen de sí misma, que es una tarea general.",
      "Un hombre pendiente de una biopsia piensa: «Mientras no haya resultado, cabe que no sea grave». ¿Cómo valora la incertidumbre?|Como una oportunidad|Como un peligro probable|Como una pérdida ya ocurrida|Mishel señaló que la incertidumbre no siempre se vive como peligro. Aquí la falta de certeza deja abierta la esperanza.",
      "¿Qué define el estrés en el enfoque transaccional?|La relación entre demandas y recursos valorados|La intensidad objetiva del suceso que se ha vivido|El grado de activación corporal que se registra|Los otros dos enfoques miran solo el estímulo o solo la respuesta. El transaccional une ambos mediante la valoración.",
      "¿Por qué se dice que en la enfermedad el estresor «no se queda fuera»?|La persona lo lleva siempre consigo|El entorno suele evitar el tema|El origen está en su manera de pensar|De un conflicto laboral cabe alejarse unas horas. Quien tiene una enfermedad se la lleva a casa."
    ],
    inc: [
      "Sobre los rasgos de una enfermedad seria como estresor|Suele quedar fuera del control de la persona por completo|Puede amenazar a la vez la identidad, los papeles y el futuro|Con frecuencia se controla sin llegar a curarse|Se controla en parte: hay decisiones que dependen de la persona y otras muchas que no."
    ],
    seq: [],
    cls: [
      "Tareas adaptativas de Moos y Schaefer|Ligadas a la enfermedad: manejar el dolor; tolerar los efectos del tratamiento; tratar con los profesionales|Generales: mantener el equilibrio emocional; cuidar las relaciones; prepararse para un futuro incierto"
    ] },
  { t: "De Selye a la carga alostática",
    tip: "Selye (1936) describió el síndrome general de adaptación, con fases de alarma, resistencia y agotamiento. Hoy se distinguen un eje rápido, el SAM (médula suprarrenal, adrenalina y noradrenalina), y otro lento, el HHA (CRH, ACTH y cortisol de la corteza suprarrenal). La alostasis logra la estabilidad a través del cambio, y la carga alostática es el desgaste acumulado por adaptarse una y otra vez.",
    v: [
      "Homeostasis=Mantenimiento estable del medio interno, descrito por Cannon",
      "Alostasis=Lograr la estabilidad del organismo a través del cambio",
      "Carga alostática=Desgaste acumulado por adaptarse de forma repetida o mal regulada",
      "Eustrés=El que acompaña a un reto que se asume bien",
      "Distrés=El que desborda a la persona",
      "Eje SAM=Vía rápida que libera adrenalina y noradrenalina en segundos",
      "Eje HHA=Vía lenta que libera cortisol en minutos y se frena a sí misma",
      "Falta de habituación=Reaccionar a la décima analítica con la misma inquietud que a la primera"
    ],
    g: [
      "La adrenalina y la noradrenalina proceden de la ___ suprarrenal.|médula|corteza|cápsula",
      "La hormona que libera la hipófisis en el eje HHA es la ___.|ACTH|CRH|noradrenalina",
      "Que el propio cortisol frene el eje es un ejemplo de ___.|retroalimentación negativa|respuesta insuficiente|falta de habituación",
      "La curva de Yerkes y Dodson (1908) procede de estudios sobre el ___.|aprendizaje en ratones|rendimiento laboral|estrés en pacientes",
      "El término «carga alostática» fue propuesto por ___.|McEwen y Stellar|Sterling y Eyer|Yerkes y Dodson"
    ],
    tf: [
      "Si un sistema del cuerpo responde poco al estrés, otros pueden tener que compensarlo.|V",
      "La alostasis es el desgaste que deja un estrés prolongado.|F|Ese desgaste es la carga alostática. La alostasis es lograr la estabilidad a través del cambio.",
      "Hoy se considera que la respuesta de estrés es menos uniforme de lo que pensó Selye.|V",
      "Selye inventó la palabra estrés para describir lo que veía en sus ratas.|F|Ya se usaba en física, y Cannon la había empleado antes. Selye la popularizó en biología."
    ],
    q: [
      "La consulta de Andrés fue por la mañana, y a medianoche su cuerpo sigue en tensión. ¿Qué patrón de McEwen ilustra?|Recuperación lenta|Falta de habituación|Respuesta insuficiente|La activación tarda en apagarse tras el estresor. La falta de habituación sería reaccionar igual en cada repetición.",
      "¿Por qué la carga alostática describe mejor una enfermedad larga que el agotamiento de Selye?|Recoge un desgaste gradual en varios sistemas|Explica por qué las hormonas llegan a agotarse|Ordena la evolución en tres fases sucesivas|Una persona enferma rara vez se queda sin hormonas ni pasa por tres fases ordenadas: hay épocas mejores y peores.",
      "La tensión arterial sube al correr y baja al dormir. ¿Qué concepto lo describe con más precisión?|Alostasis|Distrés|Resistencia|El cuerpo se ajusta a cada demanda para mantenerse estable. Es estabilidad a través del cambio.",
      "¿Qué hallazgo llevó a Selye a proponer su síndrome?|Una respuesta parecida ante daños distintos|Una respuesta distinta según la valoración|Una respuesta ausente ante daños leves|Sus ratas respondían de modo semejante a agentes muy diversos. El papel de la valoración se destacó después."
    ],
    inc: [
      "Sobre los dos ejes de la respuesta de estrés|La médula suprarrenal libera el cortisol|El eje simpático-adrenomedular es el más rápido|El hipotálamo libera la hormona CRH|El cortisol procede de la corteza. La médula libera adrenalina y noradrenalina: es la trampa típica."
    ],
    seq: [
      "Recorrido del eje hipotálamo-hipófiso-suprarrenal|El hipotálamo libera CRH>La hipófisis libera ACTH>La corteza suprarrenal produce cortisol>El cortisol frena el propio eje"
    ],
    cls: [
      "Eje de la respuesta de estrés|SAM: sistema nervioso simpático; médula suprarrenal; noradrenalina; actúa en segundos|HHA: hipófisis; corteza suprarrenal; cortisol; actúa en minutos"
    ] },
  { t: "Defenderse: lucha, huida y bloqueo",
    tip: "Ante un peligro, el organismo puede luchar, huir, quedarse en inmovilidad atenta (congelación) o sufrir una parálisis involuntaria (inmovilidad tónica). El síncope vasovagal es otra cosa: caen la tensión y el pulso, y por eso se usa la tensión aplicada y no la relajación. La teoría polivagal es popular, pero sus bases están muy discutidas y no debe presentarse como un hecho anatómico.",
    v: [
      "Congelación=Inmovilidad atenta, con el cuerpo en tensión y el corazón más lento",
      "Inmovilidad tónica=Parálisis involuntaria ante una amenaza extrema sin escapatoria",
      "Síncope vasovagal=Desmayo frecuente ante sangre, heridas o agujas",
      "Tensión aplicada=Contraer los grandes músculos para evitar que baje la tensión arterial",
      "Estado ventral=En la propuesta de Porges, el ligado a la seguridad y la conexión social",
      "Estado dorsal=En la propuesta de Porges, el de inmovilización o colapso",
      "Stephen Porges=Autor de la teoría polivagal",
      "Grossman (2023)=Crítico que vio insostenibles o muy improbables las cinco premisas polivagales"
    ],
    g: [
      "La irritación con el personal de un hospital puede ser una forma de ___.|lucha|huida|congelación",
      "En el síncope vasovagal, la tensión arterial y el pulso ___.|caen|suben|se mantienen",
      "La técnica de contraer los grandes músculos ante la sangre se debe a ___.|Öst|Porges|Selye",
      "El miedo a las agujas, como otros miedos, se trata con ___.|exposición gradual|distracción continua|relato detallado",
      "En la teoría polivagal, la lucha o la huida corresponden al estado ___.|simpático|ventral|dorsal"
    ],
    tf: [
      "Durante la congelación, la persona está inmóvil pero vigilante.|V",
      "La relajación muscular es la técnica de elección para quien se desmaya en los análisis.|F|Relajarse sin más podría facilitar el mareo. Se añade la tensión aplicada para que la tensión arterial no baje.",
      "Una voz tranquila y un entorno previsible pueden ofrecerse sin recurrir a la teoría polivagal.|V",
      "Porges ha retirado su teoría tras las críticas de los especialistas.|F|La defiende: en 2026 respondió que las críticas no abordan la teoría tal como él la formula."
    ],
    q: [
      "Gonzalo evita los análisis porque se ha desmayado en tres. ¿Qué conviene enseñarle, con supervisión profesional?|A tensar piernas y brazos con los primeros avisos|A relajar todo el cuerpo desde que entra en la sala|A respirar muy deprisa mientras dura la extracción|La tensión aplicada evita que caiga la tensión arterial. La relajación podría favorecer el desmayo.",
      "Una paciente se quedó inmóvil en una prueba dolorosa y le reprochan que no dijera nada. ¿Qué lectura es correcta?|Fue una respuesta que no se elige con calma|Fue una forma tácita de dar su consentimiento|Fue una prueba de que el dolor era tolerable|Las respuestas de defensa no se deciden. Quedarse quieta no significa consentir ni exagerar.",
      "Un terapeuta le dice a su paciente: «Estás en dorsal». ¿Cuál es el problema principal?|Suena a diagnóstico y no lo es|Confunde lo dorsal con lo ventral|Requiere medir antes el cortisol|Presenta como hecho anatómico un modelo muy discutido. Es mejor preguntar qué notó, qué lo desencadenó y qué ayudó.",
      "¿A qué conclusión llegó el grupo de 39 especialistas de Grossman et al. (2026)?|La teoría no se sostiene en su neurofisiología|La teoría es válida salvo en su parte evolutiva|La teoría necesita más estudios para juzgarla|Tampoco se sostiene, a su juicio, el relato de la evolución. Porges rechaza la crítica, y la controversia sigue abierta."
    ],
    inc: [
      "Sobre las respuestas de defensa|La inmovilidad tónica es una estrategia deliberada|La congelación cursa con el corazón más lento|Se comparten en buena parte con otros animales|Es una parálisis involuntaria ante una amenaza extrema de la que no se puede escapar."
    ],
    seq: [],
    cls: [
      "Respuesta de defensa|Lucha: enfrentarse; irritarse con el personal|Huida: escapar; marcharse de la sala de espera|Congelación: inmovilidad atenta; vigilar en tensión"
    ] },
  { t: "¿Puede el estrés hacernos enfermar?",
    tip: "El estrés puede influir en la salud, pero rara vez es la causa única. Actúa por una vía directa (cambios hormonales, cardiovasculares e inflamatorios) y otra indirecta (los hábitos), que suele ser la más modificable. Los estresores breves aumentan algunas defensas naturales, y los crónicos se asocian a una supresión más general. Los estudios de incidencia no apoyan que el estrés cause cáncer, y afirmarlo añade culpa.",
    v: [
      "Vía directa=Cambios hormonales, cardiovasculares e inflamatorios de la activación mantenida",
      "Vía indirecta=Cambios en hábitos como dormir, fumar, moverse o tomar la medicación",
      "Helicobacter pylori=Bacteria que figura entre las causas principales de la úlcera péptica",
      "Segerstrom y Miller (2004)=Revisión que comparó los estresores breves y los crónicos en la inmunidad",
      "Cohen et al. (1991)=Expusieron a voluntarios con distinto estrés previo a virus respiratorios",
      "Kiecolt-Glaser et al. (1995)=Midieron la cicatrización en cuidadoras de familiares con demencia",
      "Jokela et al. (2014)=No hallaron relación entre los Cinco Grandes y la aparición de cáncer",
      "Chida et al. (2008)=Metaanálisis sobre experiencias vitales estresantes e incidencia de cáncer"
    ],
    g: [
      "Los estresores agudos y breves ___ algunas defensas naturales.|aumentan|suprimen|agotan",
      "Los estresores crónicos se asocian a una ___ más general de la inmunidad.|supresión|activación|recuperación",
      "De las dos vías por las que influye el estrés, en la práctica la más modificable es la ___.|indirecta|directa|hormonal",
      "En las cuidadoras de Kiecolt-Glaser, una pequeña herida tardó más en ___.|cicatrizar|infectarse|doler",
      "Las causas principales de la úlcera péptica son Helicobacter pylori y los ___.|antiinflamatorios|nervios|antibióticos"
    ],
    tf: [
      "El estrés puede modular una úlcera péptica, pero no basta para causarla.|V",
      "En el estudio de Cohen et al. (1991), el estrés bastó para provocar los resfriados.|F|Hacía falta un virus. El estrés cambió la probabilidad de infectarse, no creó la infección.",
      "La relación entre el estado de ánimo y el corazón está mejor documentada que la del cáncer.|V",
      "En 18 cohortes, la depresión y la ansiedad se asociaron con el cáncer en conjunto.|F|Van Tuijl et al. (2023) no hallaron esa asociación con el cáncer en conjunto."
    ],
    q: [
      "A Mireia, con un cáncer de mama reciente, le dicen que «se lo ha guardado todo dentro». ¿Qué respuesta es más rigurosa?|No hay pruebas de que el estrés lo provocara|Estar tranquila mejorará su pronóstico|El estrés fue una causa más entre otras|Los datos de incidencia no apoyan ese vínculo. Atribuirle el cáncer añade culpa a la enfermedad.",
      "Pilar tiene diabetes, cuida de su padre y se salta sus propias revisiones. ¿Por qué vía le afecta el estrés en este ejemplo?|Por la indirecta|Por la hormonal|Por la inflamatoria|Descuidar las revisiones es un cambio de conducta. Las vías hormonal e inflamatoria son directas.",
      "¿Qué limitación principal tiene el estudio de las heridas de Kiecolt-Glaser et al. (1995)?|Una muestra muy pequeña|La falta de grupo comparado|El uso de datos retrospectivos|Comparó a 13 cuidadoras con 13 mujeres que no cuidaban. Es un hallazgo valioso, pero con poca muestra.",
      "¿Por qué es incompleta la frase «el estrés baja las defensas»?|El efecto depende de la duración|El efecto solo aparece en animales|El efecto se limita a la piel|Segerstrom y Miller (2004) hallaron efectos distintos en los estresores breves y en los crónicos."
    ],
    inc: [
      "Sobre reducir el malestar en una persona con cáncer|Se justifica porque así se frena el tumor|Puede ayudarle a dormir y a seguir el tratamiento|Tiene sentido aunque no cambie el curso médico|Vivir mejor ya es un motivo suficiente. No hacen falta promesas de curación."
    ],
    seq: [],
    cls: [
      "Vía por la que el estrés influye en la salud|Directa: cambios hormonales; cambios cardiovasculares; cambios inflamatorios|Indirecta: dormir peor; fumar más; olvidar la medicación"
    ] }
] },
{ n: 2, t: "Hacer frente", cap: 1, pir: "alta", mods: [
  { t: "Valorar lo que ocurre y lo que se puede hacer",
    tip: "La evaluación primaria pregunta qué está en juego, y la secundaria, qué se puede hacer y con qué recursos. Los nombres no indican orden ni importancia, porque ambas se influyen. El afrontamiento son los esfuerzos cognitivos y conductuales, en cambio constante, para manejar demandas valoradas como excesivas. Se define por el esfuerzo y no por el resultado.",
    v: [
      "Evaluación primaria=Valorar qué está en juego para uno mismo",
      "Evaluación secundaria=Valorar qué se puede hacer y con qué recursos se cuenta",
      "Reevaluación=Cambio de la valoración cuando llega información nueva",
      "Daño o pérdida=Valoración estresante de algo que ya ha ocurrido",
      "Amenaza=Valoración estresante de algo que puede ocurrir",
      "Desafío=Valoración estresante en la que cabe ganar algo",
      "Estrategia de afrontamiento=Lo que alguien hace ante una situación concreta",
      "Estilo de afrontamiento=Tendencia habitual y relativamente estable de una persona"
    ],
    g: [
      "Lazarus y Folkman definen el afrontamiento por el ___, no por el resultado.|esfuerzo|alivio|acierto",
      "Los esfuerzos del afrontamiento son cognitivos y ___.|conductuales|inconscientes|hormonales",
      "La pregunta «¿con qué cuento para manejarlo?» corresponde a la evaluación ___.|secundaria|primaria|emocional",
      "Una situación puede valorarse como irrelevante, favorable o ___.|estresante|secundaria|adaptativa",
      "En Hagger et al. (2017), el control percibido se ___ al funcionamiento de la persona.|asocia|opone|equipara"
    ],
    tf: [
      "Saber que existe un tratamiento eficaz puede hacer que el diagnóstico parezca menos amenazante.|V",
      "La evaluación secundaria se llama así porque pesa menos que la primaria.|F|El nombre no indica orden ni importancia: las dos evaluaciones se influyen mutuamente.",
      "Una misma persona puede ser activa con su tratamiento y evitar hablar de él con sus hijos.|V",
      "Conocer el estilo de una persona basta para predecir qué hará ante un ingreso.|F|El estilo orienta, pero el afrontamiento depende del contexto y cambia con el tiempo."
    ],
    q: [
      "Tras el diagnóstico, Kamal repasa que tiene ahorros, una hermana cerca y experiencia con dietas. ¿Qué proceso realiza?|Evaluación secundaria|Evaluación primaria|Reevaluación positiva|Revisa sus recursos. La evaluación primaria se ocuparía de qué está en juego para él.",
      "Un hombre cancela una cita médica para no pensar en su enfermedad. Según Lazarus y Folkman, ¿qué es esa conducta?|Afrontamiento, aunque pueda perjudicarle|Un fallo previo a todo afrontamiento|Una evaluación primaria de desafío|Se define por el intento de manejar la demanda. Llamarlo afrontamiento no equivale a recomendarlo.",
      "Nuria piensa en su madre, que enfermó del riñón, y teme perder su trabajo más adelante. ¿Qué valoración primaria predomina?|Amenaza|Desafío|Pérdida|Teme algo que puede ocurrir. Sería daño o pérdida si ya hubiera ocurrido.",
      "Un paciente que siempre se informa a fondo de lo que le preocupa lee ahora sobre su dieta. ¿Qué describe la palabra «siempre»?|Un estilo|Una estrategia|Una función|La tendencia habitual es el estilo. Leer sobre la dieta en este momento es una estrategia."
    ],
    inc: [
      "Sobre la definición de afrontamiento de Lazarus y Folkman|Exige que la conducta resuelva la demanda|Lo concibe como un proceso que cambia|Se refiere a demandas valoradas como excesivas|Un intento que sale mal sigue siendo afrontamiento. Reservar el término para lo que funciona es la trampa típica."
    ],
    seq: [],
    cls: [
      "Tipo de evaluación según Lazarus y Folkman|Primaria: esto amenaza mi trabajo; ya he perdido mi salud; quizá gane algo con el cambio|Secundaria: tengo quien me ayude; conozco el hospital; puedo pedir la baja"
    ] },
  { t: "Cambiar, calmar y dar significado",
    tip: "El afrontamiento puede centrarse en el problema (cambiar la situación), en la emoción (regular el malestar) o en el significado (sostener lo que importa cuando no se puede cambiar), función que Folkman añadió en 1997. Para clasificar una estrategia hay que preguntar para qué se usa. El espíritu de lucha no predice de forma consistente la supervivencia en cáncer, y nadie debería sentirse presionado a adoptarlo.",
    v: [
      "Centrado en el problema=Afrontamiento que intenta cambiar la situación",
      "Centrado en la emoción=Afrontamiento que intenta regular el malestar",
      "Centrado en el significado=Sostener valores y propósito cuando la situación no se puede cambiar",
      "Apoyo instrumental=Ayuda práctica, como que alguien lleve al paciente al hospital",
      "Apoyo emocional=Consuelo y compañía, como llamar a una hermana para llorar un rato",
      "Ways of Coping (WCQ)=Cuestionario del grupo de Folkman y Lazarus que distingue ocho formas",
      "Mini-MAC=Instrumento diseñado para personas con cáncer",
      "Petticrew et al. (2002)=Revisión sobre estilo de afrontamiento, supervivencia y recurrencia en cáncer"
    ],
    g: [
      "La tercera función del afrontamiento surgió de un trabajo con cuidadores de personas con ___.|sida|demencia|cáncer",
      "Organizar las pastillas en un pastillero es afrontamiento centrado en ___.|el problema|la emoción|el significado",
      "Guardarse el miedo para no asustar a los hijos corresponde en el WCQ al ___.|autocontrol|distanciamiento|escape",
      "«Ahora sé con quién puedo contar» es un ejemplo de ___.|reevaluación positiva|confrontación|planificación",
      "El COPE y el Brief COPE evalúan estrategias de afrontamiento en ___.|general|oncología|cuidadores"
    ],
    tf: [
      "Una misma acción puede cumplir a la vez varias funciones de afrontamiento.|V",
      "Una puntuación alta en espíritu de lucha en el Mini-MAC anticipa quién se curará.|F|Estos instrumentos describen cómo afronta alguien en un momento dado. No predicen la curación.",
      "A veces hay que calmarse antes para poder decidir entre dos tratamientos.|V",
      "Las emociones agradables que observó Folkman en los cuidadores eran una forma de negación.|F|Aparecían en medio del sufrimiento y ayudaban a seguir, sin negar lo que ocurría."
    ],
    q: [
      "Beatriz llama a su hermana para que la acompañe en coche a la sesión de quimioterapia. ¿Qué tipo de apoyo busca?|Instrumental, centrado en el problema|Emocional, centrado en la emoción|Espiritual, centrado en el significado|Pide ayuda práctica. Si la llamara para llorar, el apoyo sería emocional y se centraría en la emoción.",
      "Una familia insiste a un paciente con cáncer: «Si luchas, te curas». ¿Qué respuesta se ajusta a Petticrew et al. (2002)?|Nadie debe sentirse presionado a luchar|Conviene luchar, pero sin decirlo tanto|Luchar perjudica la evolución del tumor|Hallaron poca evidencia consistente de que el estilo influya en la supervivencia o la recurrencia.",
      "¿Qué criterio permite clasificar una estrategia de afrontamiento?|La finalidad con que se usa|La conducta que se observa|El alivio que se consigue|La misma llamada a una amiga puede buscar ayuda práctica o consuelo. Importa para qué se hace.",
      "Ante una enfermedad que no tiene cura, Elena revisa sus prioridades y se apoya en sus valores. ¿Qué función predomina?|La centrada en el significado|La centrada en el problema|La de escape y evitación|Sostiene lo que importa cuando la situación no puede cambiarse. No intenta modificarla ni alejarse."
    ],
    inc: [
      "Sobre los instrumentos que evalúan el afrontamiento|El COPE se diseñó para personas con cáncer|El WCQ incluye la planificación entre sus formas|El Mini-MAC recoge fatalismo y desesperanza|El diseñado para personas con cáncer es el Mini-MAC. El COPE evalúa estrategias en general."
    ],
    seq: [],
    cls: [
      "Función del afrontamiento|Problema: pedir una segunda opinión; solicitar una adaptación del puesto|Emoción: pasear para calmarse; distraerse|Significado: revisar prioridades; dar valor a momentos corrientes"
    ] },
  { t: "Acercarse, evitar y negar",
    tip: "La aproximación se dirige al problema o a lo que se siente, y la evitación se aleja. Evitar suele aliviar al principio y costar después, pero es una tendencia, no una ley. Ante la evitación o la negación conviene preguntar para qué sirve y si impide algo importante. Las personas difieren también en cuánta información desean: vigilancia y atenuación, sin que un estilo sea mejor.",
    v: [
      "Aproximación=Dirigirse hacia el problema o hacia lo que se siente",
      "Evitación=Alejarse del problema, por ejemplo al aplazar o cambiar de tema",
      "Negación=Haber entendido la noticia y no poder con ella en ese momento",
      "Vigilancia (monitoring)=Tendencia a buscar datos y calmarse al tenerlos",
      "Atenuación (blunting)=Tendencia a distraerse y saturarse con los detalles",
      "Miller (1987)=Distinguió dos estilos según la información que se desea",
      "Evitación protectora=Pausa breve que permite dormir, comer y asimilar la noticia por partes",
      "Evitación perjudicial=La que retrasa una consulta o deja sin apoyo ni tratamiento"
    ],
    g: [
      "La aproximación suele costar al principio y ___ después.|aliviar|agravar|cansar",
      "Solo cabe hablar de negación cuando la persona ha ___ la noticia.|entendido|olvidado|malinterpretado",
      "La persona con tendencia a la atenuación se ___ con los detalles.|satura|tranquiliza|entretiene",
      "La negación no suele ser fija: a menudo ___.|va y viene|crece sin parar|dura meses",
      "Descansar del tema unas horas, a propósito, no equivale a ___.|evitarlo|asumirlo|entenderlo"
    ],
    tf: [
      "En los primeros días tras un diagnóstico, no pensar en todo a la vez puede proteger.|V",
      "Ante la negación, el primer objetivo es romperla cuanto antes.|F|Primero se pregunta para qué sirve y si impide algo importante. Si no lo impide, no hay que forzarla.",
      "Consultar síntomas en internet cada noche puede parecer aproximación sin aliviar nunca.|V",
      "El estilo de vigilancia es más sano que el de atenuación.|F|Ninguno es mejor. Lo útil es preguntar cuánta información desea cada persona y volver a preguntarlo."
    ],
    q: [
      "Fermín nota sangre en la orina desde hace dos meses y no lo cuenta porque «seguro que no es nada». ¿Qué hace problemática su evitación?|Retrasa una consulta necesaria|Demuestra que no está informado|Revela un estilo de atenuación|El criterio es qué impide la evitación. En este caso retrasa una atención que necesita.",
      "Olga pide a sus amigas no hablar del tema el fin de semana y el lunes acude a su primera radioterapia. ¿Cómo se valora?|Ha evitado sin perder nada importante|Ha negado su enfermedad ante las amigas|Ha retrasado el inicio de su afrontamiento|La evitación fue breve y no impidió el tratamiento. No siempre es perjudicial.",
      "Un paciente habla de su pronóstico por la mañana y por la tarde planea un viaje imposible. ¿Qué ilustra?|Una negación que fluctúa|Una falta de información|Un estilo de vigilancia|Ha sido informado y lo ha entendido, pero a ratos no puede con ello. La negación a menudo va y viene.",
      "¿Qué conviene hacer antes de entregar un folleto muy detallado sobre la enfermedad?|Preguntar cuánta información desea|Esperar a que supere la negación|Comprobar que evita el problema|Unas personas se calman con los datos y otras se saturan. La respuesta puede cambiar con el tiempo."
    ],
    inc: [
      "Sobre la evitación en la enfermedad|Deja de proteger al cumplirse un plazo conocido|Reduce el malestar al principio y suele costar después|Se vuelve un problema cuando es la única respuesta|No hay un plazo válido para todos. Es uno de los puntos en debate."
    ],
    seq: [],
    cls: [
      "Dirección de la estrategia|Aproximación: preguntar al médico; hablar de lo que se siente; acudir a la cita|Evitación: no abrir una carta; cambiar de tema; aplazar la consulta"
    ] },
  { t: "La estrategia que encaja en cada momento",
    tip: "Ninguna estrategia es la mejor siempre. La bondad de ajuste es el encaje entre lo que se hace y lo que la situación permite controlar: actuar sobre lo modificable y, en lo que no lo es, regular la emoción y dar significado. Dividir el problema ayuda a separar ambas partes. La meta es tener varias estrategias y poder cambiar, porque el indicio de que algo va mal es la rigidez.",
    v: [
      "Bondad de ajuste=Encaje entre la estrategia y lo que la situación permite controlar",
      "Afrontamiento diádico=La pareja maneja el estrés como un problema compartido",
      "Bodenmann=Autor del concepto de afrontamiento diádico",
      "Penley et al. (2002)=Reunieron estudios de afrontamiento y salud en muestras no clínicas",
      "Dividir el problema=Separar las partes modificables de las que no lo son",
      "Rigidez=Repetir siempre la misma respuesta aunque el resultado empeore",
      "Ştefănuţ et al. (2020)=Reunieron diez estudios sobre parejas que afrontan un cáncer",
      "Mal ajuste=Resignarse a un dolor tratable o agotarse buscando una cura que hoy no existe"
    ],
    g: [
      "En Penley et al. (2002), la estrategia asociada a mejor salud fue la centrada en ___.|el problema|la emoción|el apoyo social",
      "En ese mismo trabajo, la reevaluación positiva mostró una asociación ___ con la salud.|poco clara|favorable|desfavorable",
      "Cuando algo no se puede cambiar, pesa más regular la emoción y dar ___.|significado|explicaciones|consejos",
      "Las primeras semanas tras el diagnóstico piden información ___ y apoyo práctico.|básica|exhaustiva|estadística",
      "En el afrontamiento diádico, la pareja se comunica el estrés y se organiza ___.|en equipo|por separado|sin hablarlo"
    ],
    tf: [
      "Aceptar que una enfermedad es crónica y tratar el dolor que causa pueden hacerse a la vez.|V",
      "Penley et al. (2002) probaron que buscar apoyo social perjudica la salud.|F|Es una asociación: quien está peor suele pedir más ayuda. Además, eran muestras no clínicas.",
      "Agotarse buscando una cura que hoy no existe también es un mal ajuste.|V",
      "Las personas sin pareja afrontan peor, porque carecen de afrontamiento diádico.|F|Hay personas sin pareja que afrontan bien con amigos, familia o vecinos."
    ],
    q: [
      "Martina tiene esclerosis múltiple y dolor nocturno en las piernas. ¿Qué respuesta ajusta mejor con esa parte del problema?|Contárselo a su neuróloga y anotarlo|Aceptarlo como parte de la enfermedad|Distraerse para no darle importancia|El dolor es una parte bastante modificable. Resignarse o callarlo sería un mal ajuste.",
      "A Martina le inquieta no saber cuándo vendrá otro brote. ¿Qué encaja mejor con una parte tan poco controlable?|Limitar las búsquedas y apoyarse en su grupo|Consultar a diario las señales de un nuevo brote|Pedir a su neuróloga una fecha aproximada|Con poco control pesa más regular la emoción y buscar compañía que intentar obtener una certeza.",
      "¿Por qué no sirve la tabla de Penley et al. (2002) como receta para un hospital?|Las muestras no eran de personas enfermas|Los estudios no medían la salud|Los resultados no variaban con el control|Eran muestras no clínicas y asociaciones medias, que además variaban según el control y la duración.",
      "Una persona usa siempre la misma estrategia, aunque cada mes le va peor. ¿Qué indicio de problema muestra?|Rigidez|Fatalismo|Atenuación|La meta es disponer de varias estrategias y poder cambiar cuando una deja de servir."
    ],
    inc: [
      "Sobre el afrontamiento diádico en parejas con cáncer|Es un deber para que el tratamiento funcione|Se asocia a una mejor relación de pareja|Supone comunicar el estrés y organizarse en equipo|No debe entenderse como un deber. Sus beneficios son asociaciones basadas en pocos estudios."
    ],
    seq: [],
    cls: [
      "Partes del problema de Martina según el control|Bastante o en parte modificables: el dolor nocturno; el cansancio en el trabajo|Poco o nada modificables: la fecha del próximo brote; la cronicidad de la enfermedad"
    ] }
] },
{ n: 3, t: "Lo que se siente al enfermar", cap: 1, pir: "media", mods: [
  { t: "Miedo, tristeza e ira",
    tip: "Cada emoción informa de cómo valora la persona lo que le ocurre. El miedo responde a una amenaza concreta y presente, la ansiedad a una anticipada, la tristeza a una pérdida y la ira a un obstáculo o una injusticia. La tristeza no es depresión: en esta persisten el ánimo bajo o la pérdida de interés, con otros síntomas y deterioro. Las emociones desagradables no son patógenas por sí mismas.",
    v: [
      "Miedo=Respuesta ante una amenaza concreta y presente",
      "Ansiedad=Respuesta ante una amenaza anticipada",
      "Tristeza=Emoción que señala una pérdida y pide tiempo y compañía",
      "Ira=Emoción que aparece ante un obstáculo o una injusticia",
      "Envidia=Desear lo que otro tiene, en una relación de dos personas",
      "Celos=Temor a que alguien quite lo que se tiene, en una relación de tres",
      "Depresión=Ánimo bajo o desinterés persistentes, con otros síntomas y deterioro diario",
      "024=Teléfono de atención a la conducta suicida en España"
    ],
    g: [
      "El miedo a una prueba médica suele bajar con información clara y ___.|control del dolor|optimismo|más pruebas",
      "La ansiedad por un futuro incierto no se resuelve con un dato, porque a menudo ese dato ___.|no existe|asusta más|llega tarde",
      "Si aparecen ideas de suicidio, se pregunta por ellas de forma ___.|directa|indirecta|escrita",
      "La ira y la hostilidad tienen una asociación ___ con la cardiopatía.|pequeña|muy intensa|inversa",
      "Ante un peligro inmediato por conducta suicida, en España se llama al ___.|112|010|016"
    ],
    tf: [
      "La ira de un paciente la recibe a menudo quien está más cerca, aunque no sea la causa.|V",
      "Está demostrado que sentir rabia daña el cuerpo de quien está enfermo.|F|La asociación con la cardiopatía es pequeña, y de ella no se deduce que sentir rabia dañe el cuerpo.",
      "Una persona enferma puede sentir miedo, rabia y ternura en una misma tarde.|V",
      "Un ánimo bajo persistente es normal en una enfermedad grave y no precisa evaluación.|F|Darlo por normal puede dejar sin ayuda a quien tiene una depresión. Hay que evaluarlo."
    ],
    q: [
      "Joaquín, con insuficiencia cardiaca, lleva dos meses sin interés por nada, se siente una carga y no contesta al teléfono. ¿Qué procede?|Evaluar una posible depresión|Respetar una tristeza esperable|Explicarle que es una reacción normal|La persistencia, el desinterés y el aislamiento van más allá de la tristeza. Sentirse una carga obliga a preguntar por ideas de suicidio.",
      "Amparo llora al regalar su máquina de coser y esa noche cena con su hermana y se ríe. ¿Qué describe mejor su estado?|Tristeza por una pérdida|Depresión de inicio reciente|Ansiedad ante el futuro|El malestar se liga a una pérdida y se alivia en compañía. No hay persistencia ni deterioro.",
      "Un paciente grita en admisión tras tres citas anuladas. ¿Qué respuesta aborda mejor su ira?|Resolver el problema de las citas|Interpretarla como miedo encubierto|Esperar a que se le pase sola|A veces la ira esconde miedo, pero aquí hay un motivo real, y lo que ayuda es resolverlo.",
      "Una mujer con dolor crónico desearía tener la salud de su mejor amiga. ¿Qué emoción describe?|Envidia|Celos|Culpa|Quiere algo que tiene la otra persona. En los celos intervienen tres y se teme perder lo propio."
    ],
    inc: [
      "Sobre las emociones ante la enfermedad|El miedo indica que se está afrontando mal|Cada una informa de cómo se valora lo que ocurre|La ira puede dirigirse también hacia uno mismo|Ninguna emoción indica por sí sola un mal afrontamiento. Conviene preguntar qué significa para la persona."
    ],
    seq: [],
    cls: [
      "Miedo o ansiedad|Miedo: la aguja que se acerca; la operación de mañana|Ansiedad: que el tratamiento no funcione; el futuro incierto"
    ] },
  { t: "Culpa, vergüenza y estigma",
    tip: "La culpa juzga una acción («he hecho algo malo») y empuja a reparar. La vergüenza juzga a toda la persona («soy defectuoso») y empuja a ocultarse. El estigma desacredita a la persona y la reduce a un solo rasgo: puede ser público o interiorizado. Un factor de riesgo eleva la probabilidad de enfermar, pero no es una sentencia moral.",
    v: [
      "Culpa=Juicio negativo sobre una acción propia",
      "Vergüenza=Juicio negativo sobre toda la persona",
      "Estigma=Marca social que desacredita a alguien y lo reduce a un solo rasgo",
      "Estigma público=Prejuicios y discriminación por parte de los demás",
      "Estigma interiorizado=Aplicarse a uno mismo los prejuicios sociales sobre su enfermedad",
      "Culpa del superviviente=Sentir la propia suerte como una deuda con quien ha muerto",
      "Erving Goffman (1963)=Sociólogo que hizo del estigma un objeto clásico de estudio",
      "Batchelder et al. (2026)=Estudio sobre la vergüenza tras un diagnóstico reciente de VIH"
    ],
    g: [
      "La culpa empuja a reparar, y la vergüenza, a ___.|ocultarse|compensar|protestar",
      "Culparse de la enfermedad puede dar cierta sensación de ___.|control|alivio físico|justicia",
      "Conviene decir a los niños de forma expresa que no han ___ la enfermedad de su padre.|causado|entendido|heredado",
      "Para la vergüenza suele ayudar un grupo de ___.|iguales|expertos|familiares",
      "Un factor de riesgo eleva la ___ de enfermar, pero no es una sentencia moral.|probabilidad|obligación|responsabilidad"
    ],
    tf: [
      "El estigma interiorizado puede actuar aunque nadie haga ningún comentario.|V",
      "«Debí ir antes al médico» es una frase típica de la vergüenza.|F|Juzga una acción concreta, así que expresa culpa. La vergüenza juzga a toda la persona.",
      "La culpa del enfermo aparece también cuando la enfermedad no tiene causa conocida.|V",
      "Decir «el obeso de la 12» o «una persona con obesidad» es lo mismo si hay buena intención.|F|La primera fórmula reduce a la persona a un solo rasgo. Cuidar el lenguaje ayuda frente a la vergüenza."
    ],
    q: [
      "Un hombre con una bolsa de ostomía piensa «doy asco» y deja de salir. ¿Qué emoción predomina?|Vergüenza|Culpa|Envidia|Se juzga a sí mismo por entero y se oculta. La culpa se centraría en algo que hizo.",
      "Un compañero deja de compartir la cafetera con Raúl al saber que tiene VIH. ¿Qué ilustra?|Estigma público|Estigma interiorizado|Culpa del superviviente|El rechazo viene de otra persona. Sería interiorizado si Raúl se aplicara ese prejuicio.",
      "Marcelo acabó el tratamiento el mes en que murió su compañero de habitación y le cuesta celebrar las buenas noticias. ¿Qué siente?|Culpa por haber sobrevivido|Vergüenza por su aspecto físico|Estigma por su diagnóstico|No ha hecho nada malo, pero vive su suerte como una deuda con quien murió.",
      "A una trabajadora la despiden por su diagnóstico. ¿Qué es lo prioritario?|Que se respeten sus derechos|Que refuerce su autoestima|Que revise su responsabilidad|El estigma no es solo un problema de autoestima. Ante una discriminación hay derechos que proteger."
    ],
    inc: [
      "Sobre los hallazgos de Batchelder et al. (2026)|La vergüenza causó un afrontamiento más evitativo|La vergüenza se asoció a un mayor nivel de estrés|Los participantes tenían un diagnóstico reciente|Es una asociación y no prueba causa, aunque señala un riesgo práctico: esconderse cuando hace falta consultar."
    ],
    seq: [],
    cls: [
      "Culpa o vergüenza|Culpa: he hecho algo malo; reparar; juzgar una acción|Vergüenza: soy defectuoso; ocultarse; juzgar a toda la persona"
    ] },
  { t: "Placer y sentido en tiempos difíciles",
    tip: "Las emociones agradables y las desagradables pueden convivir: reírse no es negar lo que ocurre. El bienestar hedónico es placer y satisfacción, y el eudaimónico, sentido, crecimiento y realización de lo que se valora. Ryff (1989) propuso seis dimensiones del bienestar psicológico. El bienestar en la enfermedad se favorece, pero no se exige.",
    v: [
      "Bienestar hedónico=Placer, emociones agradables y satisfacción con la vida",
      "Bienestar eudaimónico=Sentido, crecimiento y realización de lo que se valora",
      "Carol Ryff (1989)=Autora del modelo de bienestar psicológico de seis dimensiones",
      "Dominio del entorno=Dimensión ligada a adaptar la casa o la vida diaria para manejarse mejor",
      "Autoaceptación=Dimensión ligada a tratarse bien con un cuerpo que ha cambiado",
      "Orgullo=Emoción agradable por un logro propio",
      "Gratitud=Emoción agradable por algo valioso que se ha recibido",
      "Compasión=Sensibilidad ante el sufrimiento ajeno o propio, con deseo de aliviarlo"
    ],
    g: [
      "«¿Qué decisiones sigo tomando yo?» explora la dimensión de ___.|autonomía|autoaceptación|propósito",
      "«¿Qué me importa hacer este mes?» explora el ___.|propósito en la vida|dominio del entorno|crecimiento personal",
      "Los bienestares hedónico y eudaimónico se ___ entre sí.|alimentan|excluyen|sustituyen",
      "Cuando el problema no se puede resolver, dar importancia a sucesos corrientes es afrontamiento centrado en el ___.|significado|problema|escape",
      "Sentir gratitud no obliga a dar las gracias por la ___.|enfermedad|ayuda|compañía"
    ],
    tf: [
      "Bromear en una planta de hospital es compatible con sufrir mucho.|V",
      "El bienestar eudaimónico es una versión superior del hedónico.|F|No hay uno superior y otro inferior. Una vida buena suele tener de ambos.",
      "El crecimiento personal es una de las seis dimensiones de Ryff.|V",
      "El placer inmediato es una de las dimensiones del modelo de Ryff.|F|El placer es propio del bienestar hedónico. Ryff incluye autonomía, propósito o relaciones positivas, entre otras."
    ],
    q: [
      "Un abuelo enfermo dedica las tardes a enseñar a cocinar a su nieto porque es lo que más valora. ¿Qué bienestar ilustra sobre todo?|El eudaimónico|El hedónico|El instrumental|Predominan el sentido y la realización de lo que valora. El hedónico se refiere al placer y la satisfacción.",
      "Nuria recibe diálisis y echa de menos cantar. ¿Qué propuesta le ayuda sin exigirle optimismo?|Volver al coro el día menos cansado|Buscar el lado bueno de la diálisis|Disfrutar de cada momento del día|Se parte de lo que ella valora y se adapta a su cansancio, sin exigirle positividad.",
      "«¿Con quién puedo ser yo, sin hacer de paciente?» ¿Qué dimensión de Ryff explora?|Relaciones positivas|Autoaceptación|Dominio del entorno|Pregunta por los vínculos. La autoaceptación mira el trato con uno mismo, y el dominio, el manejo de la vida diaria.",
      "¿Qué riesgo tiene decir «tienes que disfrutar de cada momento»?|Que un mal día parezca un fracaso|Que la persona niegue su diagnóstico|Que desaparezca el bienestar hedónico|Convierte una posibilidad en obligación. Al bienestar se le hace sitio, y hay días en que no llega."
    ],
    inc: [
      "Sobre las emociones agradables en la enfermedad|Indican que se sufre menos de lo que se dice|Pueden aparecer junto a las desagradables|Pueden favorecerse con medidas sencillas|Reírse no significa negar lo que ocurre ni sufrir menos de lo que se dice."
    ],
    seq: [],
    cls: [
      "Tipo de bienestar|Hedónico: un baño caliente; un partido con los amigos; un día sin dolor|Eudaimónico: terminar un proyecto valioso; ser útil a alguien; transmitir lo que se sabe"
    ] },
  { t: "Expresar sin forzar",
    tip: "Expresar una emoción es una forma de regularla, no la única ni siempre la mejor. Gross (1998) ordenó las estrategias según el momento en que actúan: la reevaluación interviene pronto, y la supresión expresiva, cuando la emoción ya está en marcha. La regla más útil para quien acompaña es validar antes de reestructurar. Validar es reconocer que la emoción se entiende en su contexto, sin dar la razón en todo.",
    v: [
      "Selección de la situación=Elegir a qué exponerse, como pedir la primera cita de la mañana",
      "Modificación de la situación=Introducir cambios en ella, como pedir música en una resonancia",
      "Cambio cognitivo=Interpretar de otro modo lo que ocurre, como hace la reevaluación",
      "Modulación de la respuesta=Actuar cuando la emoción ya está en marcha, por ejemplo con relajación",
      "Supresión expresiva=Ocultar los signos externos de una emoción",
      "Escritura expresiva=Redactar una experiencia difícil y lo que se siente al respecto",
      "Pennebaker y Beall (1986)=Iniciaron el estudio de escribir sobre experiencias difíciles",
      "Validar=Reconocer que una emoción se entiende en su contexto, sin dar la razón en todo"
    ],
    g: [
      "El modelo de regulación emocional que ordena las estrategias por su momento es de ___.|Gross|Folkman|Goffman",
      "Contar respiraciones durante una prueba regula la emoción mediante la ___.|atención|supresión|selección",
      "La supresión expresiva exige esfuerzo y no elimina lo que se siente ___.|por dentro|en público|al principio",
      "Los efectos conocidos de la escritura expresiva son ___ y variables.|pequeños|grandes|nulos",
      "Conviene validar antes de ___.|reestructurar|escuchar|acompañar"
    ],
    tf: [
      "Contener el llanto un rato puede ser útil en algunas situaciones.|V",
      "La supresión expresiva actúa al principio del proceso emocional.|F|Actúa tarde, cuando la respuesta ya está en marcha. La que interviene pronto es la reevaluación.",
      "Que en una familia no se nombre una emoción no quiere decir que falte.|V",
      "Validar una emoción supone dar la razón a la persona en todo lo que piensa.|F|Es reconocer que lo que siente se entiende en su situación, sin compartir necesariamente sus ideas."
    ],
    q: [
      "Julián, durante una resonancia, se dice: «El ruido es de la máquina, no una señal de peligro». ¿Qué estrategia del modelo de Gross usa?|Cambio cognitivo|Modificación de la situación|Modulación de la respuesta|Interpreta el ruido de otro modo: es una reevaluación. Pedir música sería modificar la situación.",
      "Irene dice: «No quiero llorar otra vez». ¿Qué respuesta respeta mejor su ritmo?|«¿Empezamos por lo práctico?»|«Llora, que te vendrá bien»|«Tienes que ser fuerte»|Ofrece una alternativa sin forzar la expresión. Las otras dos imponen cómo debe sentirse o actuar.",
      "Un paciente evita hablar de su enfermedad y además falta a las revisiones. ¿Qué conviene hacer?|Preguntar por ello con tacto|Respetar su silencio sin más|Exigirle que se desahogue|El criterio es qué impide el silencio. Aquí estorba al cuidado, así que se aborda, pero sin forzar.",
      "¿Cómo conviene presentar la escritura expresiva a una persona enferma?|Como una opción si le atrae|Como un paso necesario|Como un método desaconsejado|Es barata, pero sus efectos son pequeños y variables. Puede ofrecerse, no recetarse a todo el mundo."
    ],
    inc: [
      "Sobre expresar lo que se siente|Es la mejor forma de regulación en todos los casos|Hay personas a las que hablar les ordena las ideas|Hay quien se siente expuesto al hablar de sí mismo|Expresar es una forma de regular, no la única. Cuánto ayuda, a quién y cuándo sigue en debate."
    ],
    seq: [
      "Estrategias de regulación según el momento en que actúan (Gross)|Selección de la situación>Modificación de la situación>Atención>Cambio cognitivo>Modulación de la respuesta"
    ],
    cls: [
      "Efecto de la frase sobre la conversación|Cierra: tienes que ser fuerte; piensa en positivo; hay gente peor|Abre: tiene sentido que estés asustado; ¿qué te preocupa hoy?; ¿prefieres hacer otra cosa?"
    ] }
] },
{ n: 4, t: "Cuando la medicina deja huella", cap: 1, pir: "alta", mods: [
  { t: "Qué convierte una enfermedad en trauma",
    tip: "El TEPT exige un suceso traumático, el criterio A, además de síntomas que duren más de un mes. Desde el DSM-5, el diagnóstico de una enfermedad grave no basta: hace falta un hecho médico súbito y catastrófico. Si no lo hay, pero existe malestar clínico, se valora un trastorno de adaptación u otro. No cumplir el criterio A no hace menor el sufrimiento.",
    v: [
      "Criterio A=Exigencia del DSM de un suceso traumático previo a los síntomas",
      "Suceso médico traumático=Hecho súbito y catastrófico, como un choque anafiláctico",
      "Trastorno de adaptación=Malestar clínico ante un estresor identificable, sin criterios de otro trastorno",
      "Intrusión=Recuerdos o pesadillas que irrumpen sin querer",
      "Evitación=Esfuerzos por no pensar en lo ocurrido o no acercarse a lo que lo recuerda",
      "Alteraciones de la activación=Sobresaltos, insomnio e hipervigilancia",
      "Alteraciones cognitivas y del ánimo=Culpa, desapego y visión negativa de uno mismo o del mundo",
      "TEPT complejo=Cuadro que la CIE-11 reconoce aparte"
    ],
    g: [
      "El TEPT entró por primera vez en el DSM en su edición ___.|DSM-III|DSM-IV|DSM-5",
      "Para diagnosticar un TEPT, los síntomas deben durar más de ___.|un mes|tres meses|seis meses",
      "La CIE-11 resume el TEPT en reexperimentación, evitación y sensación de ___.|amenaza actual|culpa intensa|vacío crónico",
      "En el trauma médico, la amenaza es ___ y puede continuar.|interna|externa|imaginaria",
      "El DSM-5 situó el TEPT entre los trastornos relacionados con traumas y factores de ___.|estrés|ansiedad|personalidad"
    ],
    tf: [
      "Despertarse en plena cirugía puede cumplir el criterio A del DSM-5.|V",
      "El DSM-5 exige haber reaccionado al suceso con miedo, desesperanza u horror.|F|El DSM-5 eliminó ese requisito. Exigirlo es una de las trampas típicas.",
      "En el trauma médico, las intrusiones pueden ser imágenes de una recaída futura.|V",
      "Quien vive un suceso que cumple el criterio A desarrolla un TEPT.|F|El criterio es necesario, pero no basta: muchas personas viven un suceso así y no desarrollan el trastorno."
    ],
    q: [
      "A Ernesto le comunicaron hace dos meses que tiene párkinson. Está angustiado, duerme mal y ha dejado de ver a sus amigos. ¿Qué se valora primero?|Un trastorno de adaptación|Un estrés postraumático|Un estrés agudo prolongado|No hubo un suceso súbito y catastrófico, así que no se cumple el criterio A, pero hay malestar clínico.",
      "Begoña sufrió un choque anafiláctico hace siete semanas. Tiene pesadillas, evita los centros sanitarios, se culpa, se sobresalta y no rinde en el trabajo. ¿Qué procede?|Explorar un TEPT|Esperar a los seis meses|Descartar un trauma|Hay un hecho médico súbito y catastrófico, síntomas de los cuatro grupos, más de un mes de duración y deterioro.",
      "¿Qué cambió del DSM-IV al DSM-5 respecto a las enfermedades?|El diagnóstico grave ya no basta como suceso|Los hechos médicos quedaron todos excluidos|La duración mínima pasó a ser de seis meses|El DSM-IV aceptaba el diagnóstico de una enfermedad potencialmente mortal. El DSM-5 lo limita a hechos súbitos y catastróficos.",
      "Una paciente piensa cada noche: «¿Y si vuelve el tumor?». ¿Por qué conviene preguntar por el contenido de esa idea?|Se parece más a la preocupación|Confirma una reviviscencia|Prueba que se cumple el criterio A|Se trata de algo que teme, no de algo que pasó. Distinguirlo evita confundir preocupación y recuerdo intrusivo."
    ],
    inc: [
      "Sobre el lugar del TEPT en las clasificaciones|El DSM-5 lo mantiene entre los trastornos de ansiedad|El DSM-5 agrupa sus síntomas en cuatro conjuntos|La CIE-11 lo resume en tres núcleos de síntomas|El DSM-5 lo sacó de los trastornos de ansiedad y lo llevó a los relacionados con traumas y factores de estrés."
    ],
    seq: [],
    cls: [
      "Grupo de síntomas del TEPT en el DSM-5|Intrusión: pesadillas con lo ocurrido; recuerdos que irrumpen|Evitación: no acercarse al hospital; esforzarse por no pensar en ello|Activación: sobresaltos; insomnio; hipervigilancia"
    ] },
  { t: "Infarto, cáncer y cuidados intensivos",
    tip: "Las cifras de síntomas postraumáticos dependen de la enfermedad y, sobre todo, de cómo se midan. El cuestionario detecta síntomas y la entrevista permite el diagnóstico: tras un síndrome coronario agudo, 16 % frente a 4 % (Edmondson et al., 2012). En la UCI los estudios varían enormemente, y en el cáncer se usaron criterios del DSM-IV, más amplios. Una minoría que importa queda con síntomas, y la mayoría no desarrolla un TEPT.",
    v: [
      "Edmondson et al. (2012)=Metaanálisis de síntomas postraumáticos tras un síndrome coronario agudo",
      "Righy et al. (2019)=Revisión de síntomas postraumáticos tras una estancia en la UCI",
      "Swartzman et al. (2017)=Hallaron más TEPT tras un cáncer que en los grupos de control",
      "Kazak et al. (2006)=Modelo integrador del estrés traumático médico pediátrico",
      "Price et al. (2016)=Actualizaron el modelo pediátrico de Kazak",
      "Estrés traumático médico pediátrico=Reacciones del niño y sus padres ante hechos médicos muy amenazantes",
      "Cuestionario=Instrumento que detecta síntomas sin aclarar su origen",
      "Entrevista diagnóstica=Instrumento que permite establecer el diagnóstico"
    ],
    g: [
      "En la UCI puede aparecer además un ___, con vivencias aterradoras que parecen reales.|delirium|infarto|duelo",
      "En los estudios sobre la UCI, la prevalencia media dice poco de una unidad concreta por la gran ___.|variación|gravedad|duración",
      "El estudio de Swartzman et al. puede estar afectado por un sesgo de ___.|publicación|memoria|deseabilidad",
      "Tras un infarto, los síntomas postraumáticos se ___ a un mayor riesgo de nuevos eventos cardiacos.|asocian|deben|oponen",
      "El modelo pediátrico parte de las ___ de la familia, no de suponer un trastorno.|competencias|carencias|creencias"
    ],
    tf: [
      "Algunas personas recuerdan de la UCI escenas aterradoras que no ocurrieron, pero que vivieron como reales.|V",
      "Tras un síndrome coronario agudo, un 16 % de las personas recibe un diagnóstico de TEPT.|F|El 16 % es la cifra con cuestionario, que detecta síntomas. Con entrevista diagnóstica fue del 4 %.",
      "Un padre que presenció la reanimación de su hija puede quedar más afectado que ella.|V",
      "Con los criterios actuales, ninguna situación ligada al cáncer cumple el criterio de suceso.|F|El diagnóstico no basta, pero una complicación súbita y catastrófica del tratamiento sí podría cumplirlo."
    ],
    q: [
      "Un hospital anuncia: «El 16 % de nuestros pacientes con infarto tiene TEPT», tras pasar un cuestionario. ¿Qué error comete?|Confunde síntomas con diagnóstico|Confunde prevalencia con riesgo relativo|Confunde infarto con cuidados intensivos|El cuestionario puntúa insomnio o sobresaltos sin aclarar su origen. El diagnóstico requiere una entrevista.",
      "¿Qué cautela exige el mayor riesgo cardiaco que halló Edmondson et al. (2012) en quienes tenían síntomas?|Podría deberse en parte a la gravedad inicial|Procede solo de pacientes con otros diagnósticos|Se obtuvo con criterios de una edición antigua|Es una asociación basada en tres estudios. También podría influir que quien evita recordar tome peor la medicación.",
      "¿Por qué las cifras de TEPT tras un cáncer de Swartzman et al. (2017) pueden ser altas para los criterios actuales?|Usan el DSM-IV, con criterios más amplios|Usan la CIE-11, con menos síntomas|Usan entrevistas, que dan cifras mayores|El DSM-IV aceptaba como suceso el propio diagnóstico de una enfermedad potencialmente mortal.",
      "¿A quién se dirige la atención en el modelo de estrés traumático médico pediátrico?|Al niño y a sus padres|Al niño que recuerda el hecho|A los padres con un trastorno previo|Se atiende a ambos, según las fases ligadas a los hechos médicos y partiendo de las competencias familiares."
    ],
    inc: [
      "Sobre los síntomas postraumáticos tras una enfermedad grave|La mayoría de las personas desarrolla un TEPT|Una parte de las personas queda con síntomas|El instrumento empleado modifica la cifra|Una minoría que importa queda con síntomas y necesita que alguien pregunte. La mayoría no desarrolla un TEPT."
    ],
    seq: [],
    cls: [] },
  { t: "Evaluar y tratar el trauma médico",
    tip: "La evaluación empieza por el suceso y no por el cuestionario, que sirve de cribado y se confirma con una entrevista. Durante el primer mes puede haber una reacción que remite o un trastorno de estrés agudo, pero todavía no un TEPT. Este se trata con terapias centradas en el trauma, adaptadas al estado físico. El debriefing obligatorio en sesión única no debe hacerse.",
    v: [
      "Trastorno de estrés agudo=Diagnóstico posible durante el primer mes tras el suceso",
      "Expresión demorada=TEPT que no cumple todos los criterios hasta pasados al menos seis meses",
      "Debriefing=Sesión única para relatar con detalle lo vivido justo después del suceso",
      "Terapias centradas en el trauma=Exposición prolongada, procesamiento cognitivo y EMDR",
      "Cribado=Uso adecuado del cuestionario, que se confirma después con entrevista",
      "Señal para parar=Acuerdo previo que reduce la impotencia durante un procedimiento",
      "Acercamiento gradual=Pasar ante el centro de salud, entrar, sentarse y acudir a consulta",
      "Objetivo en enfermedad activa=Distinguir el recuerdo del peligro actual y recuperar conductas que cuidan"
    ],
    g: [
      "La evaluación del trauma médico empieza por ___.|el suceso|el cuestionario|el tratamiento",
      "Si el cuestionario sale bajo, pero la persona evita el hospital, se ___.|sigue preguntando|descarta el trauma|inicia la exposición",
      "Dos semanas después de un suceso grave, todavía no puede diagnosticarse un ___.|TEPT|insomnio|estrés agudo",
      "En la enfermedad activa sería ___ decir a la persona que el peligro ya terminó.|falso|prudente|terapéutico",
      "En los primeros días tras el suceso, hablar de lo ocurrido se ___.|ofrece|exige|desaconseja"
    ],
    tf: [
      "Explicar qué se va a hacer y qué se va a notar puede reducir la vivencia de impotencia.|V",
      "El TEPT aparece por norma con meses de retraso respecto al suceso.|F|La expresión demorada es una variante, no la norma. Se aplica si los criterios se completan a partir de los seis meses.",
      "En una persona enferma, la fatiga o las palpitaciones pueden no ser síntomas del trauma.|V",
      "Un relato detallado y obligatorio tras la urgencia es la mejor prevención del TEPT.|F|El debriefing obligatorio en sesión única no debe hacerse. Se informa, se apoya y se explica cuándo pedir ayuda."
    ],
    q: [
      "Begoña evita los hospitales tras una reacción alérgica grave al contraste. ¿En qué consistiría su exposición?|En acercarse poco a poco a la atención sanitaria|En recibir otra vez una dosis menor de contraste|En convencerse de que ya no corre ningún riesgo|Se recupera el cuidado que necesita. El equipo de alergología le explica qué debe evitar de verdad y qué no.",
      "Tras un infarto, un hombre con TEPT se fatiga mucho en las sesiones. ¿Qué adaptación procede?|Acortarlas y prever pausas|Aplazarlas hasta su curación|Cambiarlas por un debriefing|Las terapias centradas en el trauma se adaptan al estado físico, en coordinación con el equipo médico.",
      "Un paciente presenta el cuadro completo de TEPT a los ocho meses del suceso, con algunos síntomas previos. ¿Qué especificación encaja?|Expresión demorada|Estrés agudo|Trastorno de adaptación|Los criterios completos no se cumplieron hasta pasados al menos seis meses, aunque algunos síntomas empezaron antes.",
      "Una enfermera quiere prevenir el trauma durante una cura dolorosa. ¿Qué medida es más adecuada?|Pactar una señal para parar|Pedirle que relate su miedo|Evitar avisarle del dolor|Junto con tratar bien el dolor, informar y dar opciones reales, reduce la vivencia de impotencia."
    ],
    inc: [
      "Sobre la evaluación del trauma médico|Se piden todos los detalles del suceso desde el inicio|Se explora si la persona falta a revisiones|Se pregunta también por ideas de suicidio y apoyo|Se pregunta lo necesario, sin exigir detalles, para saber qué ocurrió, qué temió y qué recuerda."
    ],
    seq: [
      "Pasos de la evaluación del trauma médico|Explorar el suceso>Revisar los síntomas y el tiempo>Aclarar el origen de cada síntoma>Valorar el efecto en el cuidado>Explorar lo que acompaña"
    ],
    cls: [
      "Cuándo encaja cada medida|Primeros días tras el suceso: cubrir necesidades básicas; informar; facilitar la compañía de los suyos|Cuando ya existe un TEPT: exposición prolongada; terapia de procesamiento cognitivo; EMDR"
    ] },
  { t: "Crecer tras la adversidad: promesa y límites",
    tip: "El crecimiento postraumático (Tedeschi y Calhoun, 1996) es el cambio positivo que surge de la lucha con una crisis importante, en cinco áreas. La resiliencia es mantener o recuperar un buen funcionamiento y no requiere transformarse. El crecimiento puede convivir con el malestar, y el que se percibe apenas coincide con el cambio medido. Se respeta si aparece y no se exige nunca.",
    v: [
      "Crecimiento postraumático=Cambio positivo percibido tras la lucha con una crisis importante",
      "Resiliencia=Mantener o recuperar un buen funcionamiento tras la adversidad",
      "Rumiación deliberada=Pensar a propósito en lo vivido para comprenderlo",
      "Rumiación intrusiva=Vueltas a lo ocurrido que asaltan sin querer",
      "Tedeschi y Calhoun (1996)=Autores que describieron cinco áreas de cambio positivo",
      "Galatzer-Levy et al. (2018)=Revisión de las trayectorias tras sucesos potencialmente traumáticos",
      "Frazier et al. (2009)=Compararon el crecimiento percibido con el cambio medido en estudiantes",
      "Helgeson, Reynolds y Tomich (2006)=Metaanálisis con efectos mixtos de encontrar beneficios"
    ],
    g: [
      "La trayectoria más frecuente tras la adversidad es la ___.|resiliencia|recuperación|demorada",
      "Según Frazier et al., el crecimiento percibido se asoció a ___ malestar.|más|menos|igual",
      "En personas con cáncer, el crecimiento se asocia de forma modesta a la rumiación ___.|deliberada|intrusiva|nocturna",
      "«Puedo con más de lo que creía» corresponde al área de ___.|fortaleza personal|aprecio por la vida|cambio espiritual",
      "El crecimiento supone una ___, algo que la resiliencia no requiere.|transformación|recuperación|enfermedad"
    ],
    tf: [
      "Una persona puede ser resiliente sin que nada importante haya cambiado en ella.|V",
      "El crecimiento postraumático indica que el sufrimiento ya se ha superado.|F|Crecimiento y malestar pueden convivir en la misma persona.",
      "El relato de haber crecido puede sostener a alguien aunque no coincida con una escala.|V",
      "Encontrar beneficios se relacionó con menos pensamientos intrusivos en Helgeson et al. (2006).|F|Se relacionó con más pensamientos intrusivos y evitativos, y también con menos depresión y más bienestar."
    ],
    q: [
      "Al mes de una amputación, una conocida le dice a Consuelo: «Esto te hará mejor persona». ¿Qué problema tiene el mensaje?|Convierte el crecimiento en exigencia|Confunde la recuperación con el duelo|Niega que exista el crecimiento|El crecimiento se respeta si aparece, pero no se exige. Consuelo no tiene que sacar provecho de su pérdida.",
      "Iván cuenta que desde el trasplante ha retomado la relación con su hermano. ¿Qué respuesta es más adecuada?|«¿Qué ha significado para ti?»|«¿Has comprobado que sea real?»|«¿Qué más piensas mejorar ahora?»|Respeta y explora su experiencia. Las otras la ponen en duda o la convierten en una meta.",
      "Tras un cáncer, Laura mantiene su trabajo, sus amistades y su ánimo, sin sentirse una persona distinta. ¿Qué ilustra?|Resiliencia|Crecimiento|Expresión demorada|Mantiene un buen funcionamiento sin transformarse. El crecimiento supondría un cambio positivo percibido.",
      "¿Qué límite del crecimiento percibido mostró el estudio de Frazier et al. (2009)?|Casi no se corresponde con el cambio medido|Solo aparece en quienes no sufren malestar|Depende de haber recibido una terapia previa|Evaluaron a estudiantes antes y después del suceso. Percibir un cambio no es lo mismo que medirlo."
    ],
    inc: [
      "Sobre la falta de crecimiento tras una enfermedad|Indica una actitud poco adecuada|Puede reflejar falta de apoyos|Es compatible con una buena adaptación|Ingresos, vivienda, familia y atención sanitaria facilitan rehacer la vida. Quizá no falte actitud, sino apoyo."
    ],
    seq: [],
    cls: [
      "Áreas del crecimiento postraumático|Nuevas posibilidades: descubrir otro oficio; empezar un proyecto distinto|Relaciones con los demás: sentir más cercanía; hablar con más sinceridad|Aprecio por la vida: ordenar de otro modo las prioridades; valorar más lo cotidiano"
    ] }
] }
);

// SAIMAP Psicología · Afrontamiento · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Cronicidad y corazón", cap: 2, pir: "alta", mods: [
  { t: "Una enfermedad que no se va",
    tip: "Crónico describe la duración, no la gravedad: una rinitis alérgica dura años sin poner en peligro la vida y una meningitis puede matar en días. Una enfermedad larga cambia a la vez el tiempo, la identidad y las relaciones. La persona pasa de dejarse hacer a participar en su cuidado diario, lo que se llama autogestión. Adaptarse no es resignarse.",
    v: [
      "Enfermedad crónica=Larga duración, progresión por lo general lenta y sin curación definitiva habitual",
      "Enfermedad aguda=Empieza y se resuelve en poco tiempo, para bien o para mal",
      "Autogestión=Participación activa de la persona en las decisiones diarias sobre su cuidado",
      "Rinitis alérgica=Ejemplo de proceso que dura años sin poner en peligro la vida",
      "Meningitis=Ejemplo de proceso breve que puede ser mortal en días",
      "Tumores=Primera causa de muerte en el conjunto de España en 2025, con poca ventaja",
      "Enfermedades circulatorias=Primera causa de muerte entre las mujeres en España en 2025",
      "Adaptarse=Dejar de medir cada día con la vara de una salud que no volverá igual"
    ],
    g: [
      "El término «crónico» informa sobre la ___ de una enfermedad.|duración|gravedad|causa",
      "En la Encuesta de Salud de España de 2023, el problema crónico más citado fue ___.|la hipertensión|la diabetes|la depresión",
      "Pasar de ser «el que nunca falta al trabajo» a pedir permisos es un cambio de ___.|identidad|pronóstico|adherencia",
      "En 2025, los tumores y las enfermedades circulatorias sumaron en España algo más de ___ de las muertes.|la mitad|un tercio|tres cuartos",
      "En 2025, las muertes por enfermedad isquémica del corazón superaron en España a las ___.|cerebrovasculares|causadas por tumores|circulatorias en conjunto"
    ],
    tf: [
      "Una enfermedad puede ser grave sin ser crónica.|V",
      "En España, las enfermedades del corazón son la primera causa de muerte en el conjunto de la población.|F|En 2025 los tumores iban algo por delante. Las circulatorias eran la primera causa en las mujeres.",
      "Más de la mitad de la población de 15 años o más declaró algún problema crónico en 2023.|V",
      "Autogestionar una enfermedad crónica equivale a manejarla sin ayuda profesional.|F|Es participar de forma activa con apoyo profesional, no apañarse sin ayuda ni cargar con cada mal resultado."
    ],
    q: [
      "Amparo tiene artritis reumatoide. Ha dejado de aplazar sus planes hasta «volver a ser la de antes», reparte las tareas pesadas y ha vuelto al coro. ¿Qué muestra?|Adaptación a la enfermedad|Resignación ante el síntoma|Negación del diagnóstico|La enfermedad sigue ahí, pero su vida ya no está en espera. Adaptarse no es resignarse.",
      "La madre de un niño de siete años ha enfermado de gravedad. ¿Qué conviene decirle al niño de forma expresa?|Que no es culpa suya|Que debe portarse mejor|Que no haga preguntas|Algunos niños creen haber causado la enfermedad. Conviene aclararlo más de una vez.",
      "¿Qué cambio de papel distingue la enfermedad crónica de una apendicitis?|La persona decide a diario lejos de la consulta|La persona delega todas las decisiones en el equipo|La persona deja de necesitar revisiones médicas|Ante lo agudo, la persona se deja hacer. En lo crónico toma sola decenas de decisiones pequeñas.",
      "Según los datos de 2025 del INE, ¿cómo se reparten las primeras causas de muerte por sexos?|Tumores en hombres, circulatorias en mujeres|Circulatorias en hombres, tumores en mujeres|Tumores en ambos sexos, con ventaja similar|En el conjunto los tumores van ligeramente por delante, pero en las mujeres el orden se invierte."
    ],
    inc: [
      "Sobre la enfermedad crónica|Supone por definición un peligro para la vida|Alterna días buenos y malos sin aviso|Puede cambiar el reparto de tareas en casa|Crónico no significa grave. Hay enfermedades de años que no ponen en peligro la vida."
    ],
    seq: [],
    cls: [
      "¿Qué cambia con una enfermedad larga?|El tiempo: no hay fecha de vuelta a lo de antes; los días buenos y malos se alternan|La identidad: pedir permisos quien nunca faltaba; tener que dar explicaciones|Las relaciones: repartir las tareas de otro modo; alguien empieza a cuidar"
    ] },
  { t: "Ánimo y corazón, un camino de ida y vuelta",
    tip: "La relación entre salud mental y corazón es bidireccional. La depresión tras un infarto se asocia a más mortalidad, aunque parte de esa asociación puede explicarse por la gravedad de la cardiopatía. El patrón tipo A completo no ha mantenido apoyo: de él sobreviven la hostilidad y la ira, con una asociación pequeña. Ante un dolor torácico, primero se descarta lo médico y después se trabaja el miedo.",
    v: [
      "Cardiopatía isquémica=Falta de riego por las arterias coronarias, que puede causar angina o infarto",
      "Insuficiencia cardiaca=El corazón no bombea como el cuerpo necesita",
      "Arritmias=Alteraciones del ritmo del latido",
      "Clases de la NYHA=Cuatro grados de limitación, de actividad sin problemas a síntomas en reposo",
      "Patrón tipo A=Prisa, competitividad y hostilidad, sin apoyo global como factor coronario",
      "Tipo D=Combinación de afecto negativo e inhibición social, todavía discutida",
      "Hostilidad e ira=Componentes que conservan una asociación pequeña con el riesgo coronario",
      "Relación bidireccional=Enfermar favorece el malestar, y el malestar se asocia a peor evolución"
    ],
    g: [
      "Al tener en cuenta la gravedad de la cardiopatía, la asociación entre depresión y mortalidad ___.|disminuye|desaparece|aumenta",
      "En la insuficiencia cardiaca, la depresión resulta más frecuente si se mide con ___.|cuestionarios|entrevistas|analíticas",
      "La clase IV de la NYHA se caracteriza por síntomas incluso en ___.|reposo|ejercicio intenso|esfuerzo moderado",
      "El tipo D combina afecto negativo e ___.|inhibición social|impulsividad|intolerancia a la espera",
      "La inflamación y la actividad de las plaquetas son mecanismos ___ del vínculo entre ánimo y corazón.|propuestos|demostrados|descartados"
    ],
    tf: [
      "Entre las personas con insuficiencia cardiaca, la depresión es más frecuente en la clase IV que en la clase I.|V",
      "El patrón tipo A completo se mantiene como factor de riesgo coronario bien establecido.|F|En conjunto no ha mantenido apoyo. Sobreviven la hostilidad y la ira, con una asociación pequeña.",
      "La menor variabilidad de la frecuencia cardiaca es un mecanismo candidato, no una causa demostrada.|V",
      "Los datos de Rutledge et al. (2006) demuestran que la insuficiencia cardiaca causa depresión.|F|Muestran que van juntas y que en los casos más limitados hay que buscarla con más empeño."
    ],
    q: [
      "Teo, que tuvo un infarto hace cuatro meses, lleva cinco semanas triste, no disfruta con nada y se siente una carga. Su hijo lo ve lógico. ¿Qué procede?|Evaluarlo y preguntar por ideas de suicidio|Esperar a que se cumpla el primer año|Tranquilizar al hijo y revisar en unos meses|Que sea comprensible no lo hace inevitable. Sentirse una carga obliga a preguntar de forma directa.",
      "Una mujer consulta por primera vez por palpitaciones y opresión en el pecho. Tiene antecedentes de ansiedad. ¿Qué va primero?|La valoración médica|La exposición interoceptiva|El registro de pensamientos|Atribuir un dolor torácico a los nervios sin valoración es un error peligroso.",
      "¿Qué componente del patrón tipo A conserva cierto apoyo como factor coronario?|La hostilidad|La competitividad|La prisa|Es la trampa clásica: el patrón completo no se sostiene, y lo que queda es una asociación pequeña con hostilidad e ira.",
      "¿Qué aporta el metaanálisis de Meijer et al. (2013) sobre el infarto?|Más depresión se asocia a más mortalidad|Tratar la depresión reduce la mortalidad|La gravedad cardiaca explica toda la asociación|La asociación baja al ajustar por la gravedad, pero no desaparece. No evalúa el efecto del tratamiento."
    ],
    inc: [
      "Sobre ansiedad y síntomas cardiacos|Un dolor torácico nuevo e intenso puede esperar si hay ansiedad|Las palpitaciones pueden venir del corazón o de una crisis|Repetir pruebas sin fin en alguien ya estudiado puede mantener el temor|Un dolor torácico nuevo, intenso o con ahogo, sudor frío o mareo exige llamar al 112."
    ],
    seq: [],
    cls: [
      "Patrones de personalidad y corazón|Patrón tipo A: prisa; competitividad; hostilidad|Tipo D: afecto negativo; inhibición social"
    ] },
  { t: "Hábitos, tratamiento y autogestión",
    tip: "La adherencia es el grado en que la conducta coincide con lo acordado con los profesionales: no es obediencia. Conviene separar la falta no intencional, por olvido o por no entender la pauta, de la intencional, que nace de una decisión. La autogestión es más amplia y reúne habilidades que se aprenden. El miedo y la sobreprotección pueden limitar más que el propio corazón.",
    v: [
      "Adherencia=Grado en que la conducta coincide con lo acordado con los profesionales",
      "No adherencia intencional=Decidir no tomar el fármaco o cambiar la dosis",
      "No adherencia no intencional=Olvidar la toma o no entender la pauta",
      "Cardiaco inválido=Persona más limitada por el temor y la sobreprotección que por su dolencia",
      "Plan de acción=Meta pequeña, concreta y propia, que se comprueba con un sí o un no",
      "Kate Lorig=Autora que describió la autogestión como habilidades que se aprenden",
      "Sobreprotección=La familia, asustada, impide cargar una bolsa o subir un piso",
      "Personas legas=Quienes dirigen programas de autogestión sin titulación sanitaria"
    ],
    g: [
      "En los países desarrollados sigue bien el tratamiento crónico alrededor de ___ de los pacientes.|la mitad|un tercio|tres cuartos",
      "En DiMatteo et al. (2000), la ___ no mostró una relación consistente con seguir o no el tratamiento.|ansiedad|depresión|desesperanza",
      "Asociar la toma a una rutina ayuda sobre todo ante una falta de adherencia ___.|no intencional|intencional|por creencias",
      "Distinguir lo que puede esperar a la cita de lo que urge consultar es una habilidad de ___.|autogestión|adherencia|cribado",
      "Los programas dirigidos por personas legas son un ___ de la atención sanitaria.|complemento|sustituto|requisito"
    ],
    tf: [
      "Con una mala adherencia, conviene preguntar por el ánimo antes de repetir la información.|V",
      "Adherencia significa obedecer las indicaciones del médico.|F|La palabra clave es «acordado»: es la coincidencia con lo pactado con los profesionales.",
      "Una odds ratio de 3,03 entre depresión y no seguir el tratamiento prueba que la depresión lo causa.|F|Es una asociación. También es posible que quien va peor se deprima más.",
      "Tras un infarto, el miedo a las relaciones sexuales es un obstáculo que a menudo nadie menciona.|V"
    ],
    q: [
      "Un hombre deja el antihipertensivo porque se encuentra bien y la pastilla le marea. ¿Qué intervención encaja mejor?|Hablar de su creencia y del mareo|Programarle una alarma diaria|Escribirle la pauta con letra grande|Es una falta intencional. Las alarmas y las notas sirven para olvidos o dudas sobre la pauta.",
      "¿Cuál de estas metas es un buen plan de acción?|Caminar veinte minutos el lunes tras comer|Cuidarse más a partir de la próxima semana|Procurar llevar una vida bastante más activa|Un buen plan es concreto y se puede contestar con un sí o un no.",
      "Desde el infarto de Andrés, su familia no le deja cargar la compra ni subir un piso, aunque el equipo lo considera seguro. ¿Qué riesgo hay?|Que se convierta en un «cardiaco inválido»|Que desarrolle un patrón de conducta tipo A|Que presente no adherencia no intencional|El temor y la sobreprotección pueden limitarle más que su corazón. Ayuda aclararlo con la familia delante.",
      "¿Qué hallaron Foster et al. (2007) en los programas de autogestión dirigidos por personas legas?|Mejoras pequeñas en autoeficacia|Mejoras claras en calidad de vida|Mejoras amplias en depresión y dolor|Hubo mejoras pequeñas y a corto plazo en autoeficacia, salud percibida y ejercicio. La calidad de vida no cambió."
    ],
    inc: [
      "Sobre los hábitos tras un infarto|Todo estilo de vida es una elección personal|Los turnos de noche condicionan lo que se come|Un barrio sin aceras influye en cuánto se anda|El trabajo, el barrio o el sueldo limitan lo que se puede hacer. Ignorarlo lleva a culpar."
    ],
    seq: [],
    cls: [
      "Tipo de falta de adherencia|No intencional: se me pasa con el cambio de turno; no entendí cuántas eran|Intencional: estoy bien y no la necesito; la dejé porque me marea; tomo menos por miedo"
    ] },
  { t: "Lo que logra la psicología cardiaca",
    tip: "La rehabilitación cardiaca es atención estándar e incluye apoyo psicológico. El tratamiento psicológico mejora la depresión, la ansiedad, el estrés y la calidad de vida mental, pero no se ha demostrado que reduzca la mortalidad total ni los nuevos infartos, y la mortalidad cardiovascular queda en duda. Que la depresión se asocie a mortalidad no garantiza que tratarla la reduzca. Se trata porque hace sufrir y porque mejora.",
    v: [
      "Rehabilitación cardiaca=Ejercicio supervisado, control de riesgos, educación y apoyo psicológico",
      "Psicología cardiaca=Trata ánimo y miedo en cardiopatía y acompaña la vuelta al trabajo",
      "Desfibrilador automático implantable=Dispositivo que detecta arritmias peligrosas y las corrige, a veces con descarga",
      "Atención colaborativa=Enfermera que coordina el seguimiento del ánimo y de la enfermedad, con especialistas",
      "ENRICHD=Ensayo que mejoró algo la depresión sin aumentar la supervivencia libre de eventos",
      "Richards et al. (2017)=Revisión Cochrane con menos depresión y sin cambio en mortalidad total",
      "Ski et al. (2025)=Revisión de 21 ensayos que incluyó insuficiencia cardiaca y fibrilación auricular",
      "Katon et al. (2010)=Mejoraron a la vez depresión, glucosa, colesterol LDL y presión sistólica"
    ],
    g: [
      "En Richards et al. (2017) fue algo menor la mortalidad ___.|cardiovascular|total|por cáncer",
      "El efecto del tratamiento psicológico sobre los síntomas depresivos en cardiopatía coronaria fue ___.|pequeño|grande|nulo",
      "La rehabilitación cardiaca se considera atención ___.|estándar|excepcional|experimental",
      "Con un desfibrilador implantado, ayuda tener preparado un plan de qué hacer ante una ___.|descarga|revisión|cirugía",
      "Preguntar por la salud mental de forma sistemática solo tiene sentido si después hay a quién ___.|derivar|medicar|informar"
    ],
    tf: [
      "La atención colaborativa de Katon et al. (2010) mejoró tanto la depresión como el control de la enfermedad física.|V",
      "Como la depresión se asocia a más mortalidad, los ensayos confirman que tratarla la reduce.|F|ENRICHD mejoró algo la depresión sin aumentar la supervivencia libre de eventos. La asociación no lo garantiza.",
      "La rehabilitación cardiaca se reserva para quien lo pasa mal emocionalmente tras el infarto.|F|Es atención estándar, no un extra. La psicología cardiaca atiende además a quien necesita más.",
      "El consenso de la ESC (2025) recomienda el cribado sistemático de la salud mental en la enfermedad cardiovascular.|V"
    ],
    q: [
      "Una paciente con cardiopatía y depresión pregunta si la terapia evitará otro infarto. ¿Qué respuesta es más fiel a los datos?|Puede mejorar cómo vive estos meses|Reducirá su riesgo de un nuevo infarto|Le servirá solo si baja su colesterol|La depresión tiene tratamiento y merece tratarse, pero no se ha demostrado que evite nuevos infartos.",
      "¿Qué motivo justifica tratar la depresión en la cardiopatía?|Hace sufrir y mejora con tratamiento|Tratarla alarga la vida del paciente|Tratarla evita la revascularización|No es un seguro de vida. Medirla solo por la supervivencia es usar la vara equivocada.",
      "¿Qué distingue la atención colaborativa de otras ayudas psicológicas?|Integra el ánimo y la enfermedad física|Sustituye a los especialistas por enfermería|Se dirige solo a personas sin depresión|Una enfermera coordina ambos seguimientos con apoyo de especialistas.",
      "Un médico dice: «Si sigue triste, le dará otro infarto». ¿Qué problema tiene la frase?|Asusta y afirma más de lo que se sabe|Minimiza el malestar que siente la persona|Niega que ánimo y corazón se relacionen|Hay que evitar tanto asustar como minimizar. Una asociación no permite ese pronóstico individual."
    ],
    inc: [
      "Sobre el tratamiento psicológico en cardiopatía|Ha demostrado reducir la mortalidad total|Mejora la ansiedad y los síntomas depresivos|Su efecto en la mortalidad cardiovascular es dudoso|Ni Richards et al. (2017) ni Ski et al. (2025) hallaron una reducción de la mortalidad total."
    ],
    seq: [],
    cls: [
      "Tratamiento psicológico en cardiopatía|Mejora: síntomas depresivos; ansiedad; estrés; calidad de vida mental|No demostrado: reducir la mortalidad total; evitar nuevos infartos; evitar la revascularización"
    ] }
] },
{ n: 6, t: "Vivir con cáncer", cap: 2, pir: "alta", mods: [
  { t: "Cifras, causas y falsas culpas",
    tip: "El cáncer es el nombre común de muchas enfermedades muy distintas. Un factor de riesgo aumenta la probabilidad en un grupo, pero no explica por qué ha enfermado una persona ni la hace culpable. La personalidad tipo C no tiene apoyo como causa: los Cinco Grandes no se asociaron a la incidencia en grandes muestras. Hay algunos resultados discordantes, con un sesgo de publicación reconocido por sus autores.",
    v: [
      "Cáncer=Nombre común de muchas enfermedades con células que crecen sin control",
      "Metástasis=Extensión a distancia de las células tumorales",
      "Factor de riesgo=Aumenta una probabilidad en un grupo, sin explicar un caso concreto",
      "Personalidad tipo C=Supuesto patrón complaciente y poco expresivo, sin apoyo como causa",
      "Virus del papiloma humano=Su infección persistente causa el cáncer de cuello uterino",
      "Jokela et al. (2014)=No hallaron asociación de los Cinco Grandes con la incidencia de cáncer",
      "Van Tuijl et al. (2023)=No relacionaron depresión o ansiedad con el cáncer en conjunto",
      "Chida et al. (2008)=Hallaron algunas asociaciones psicosociales y avisaron de sesgo de publicación"
    ],
    g: [
      "La personalidad tipo C se describía como complaciente y poco dada a expresar emociones ___.|negativas|positivas|ajenas",
      "En Van Tuijl et al. (2023), la asociación con el cáncer de pulmón se redujo mucho al considerar ___.|el tabaco|la edad|el sexo",
      "Según la OMS Europa (2023), ningún nivel de consumo de ___ está libre de riesgo.|alcohol|azúcar|café",
      "En Chida et al. (2008), las experiencias vitales estresantes ___ a mayor incidencia de cáncer.|no se asociaron|se asociaron|condujeron",
      "Para 2026, el cáncer con más casos nuevos estimados en España es el de ___.|colon y recto|pulmón|próstata"
    ],
    tf: [
      "El cáncer de cuello uterino se puede prevenir con vacuna y vigilar con cribado.|V",
      "El número de parejas sexuales causa el cáncer de cuello uterino.|F|Lo causa la infección persistente por VPH. Decirlo así informa sin juzgar.",
      "Que el estrés crónico modifique medidas inmunitarias demuestra que puede causar tumores.|F|De un cambio inmunitario a causar un tumor hay un salto que los datos no apoyan.",
      "Hay quien fuma y no enferma de cáncer, y quien enferma sin haber fumado.|V"
    ],
    q: [
      "Marisa, con cáncer de mama, dice: «Me lo tragué todo durante el divorcio y mira». ¿Qué respuesta es más adecuada?|Reconocer su dolor y retirar la culpa|Animarla a expresar más sus emociones|Explorar cómo su carácter influyó en ello|No se discute su dolor, pero los estudios no muestran que guardarse las cosas provoque un cáncer.",
      "¿Qué hallaron Jokela et al. (2014) al seguir a más de 42.000 personas?|Ningún rasgo asociado a la incidencia|El neuroticismo asociado a la incidencia|La extraversión asociada a menos muertes|Ninguno de los Cinco Grandes se asoció a enfermar ni a morir por cáncer en las cohortes con ese dato.",
      "¿Qué efecto tiene preguntar «¿fumabas?» nada más conocer un diagnóstico de pulmón?|Añade vergüenza sin aportar ayuda|Facilita que la persona se desahogue|Aclara la causa de su enfermedad|Un factor de riesgo no explica por qué ha enfermado una persona concreta y no significa culpa.",
      "¿Cómo encajan los resultados de Chida et al. (2008) en el debate?|Discrepan en parte y piden cautela|Confirman la personalidad tipo C|Prueban que el estrés causa tumores|Asociaron algunos factores a más incidencia y peor supervivencia, pero no las experiencias estresantes a la incidencia. Vieron sesgo."
    ],
    inc: [
      "Sobre los factores de riesgo del cáncer|Solo el abuso de alcohol aumenta el riesgo|La radiación ultravioleta cuenta con buen respaldo|Las hepatitis B y C figuran entre los factores|Ningún nivel de consumo de alcohol está libre de riesgo, según la OMS Europa (2023)."
    ],
    seq: [],
    cls: [
      "¿Tiene buen respaldo como factor de riesgo de cáncer?|Con buen respaldo: tabaco; obesidad; sedentarismo; Helicobacter pylori|Sin apoyo como causa: personalidad tipo C; guardarse las emociones"
    ] },
  { t: "Del diagnóstico al final del tratamiento",
    tip: "Cada momento del proceso trae preguntas propias, y el final del tratamiento sorprende a muchos porque la persona puede sentirse peor. El distrés es un continuo, de la preocupación comprensible a la depresión o el pánico. La mayoría de las personas con cáncer no tiene depresión, pero una minoría importante sí. Cribar no es diagnosticar: un resultado positivo abre una entrevista. También hay que preguntar por el suicidio.",
    v: [
      "Distrés=Malestar emocional, social o espiritual que interfiere en el afrontamiento",
      "Termómetro de distrés=Escala de 0 a 10 para detectar malestar",
      "Sexto signo vital=Nombre dado al malestar para que se pregunte por él de forma rutinaria",
      "NCCN=Red estadounidense cuya guía emplea la palabra «distrés»",
      "Falsa alarma=Resultado positivo en alguien que no tiene el trastorno",
      "Cribado de dos preguntas=Explora ánimo bajo y pérdida de interés",
      "024=Línea española de atención a la conducta suicida",
      "Fin del tratamiento=Momento de vacío y miedo en el que los demás esperan una fiesta"
    ],
    g: [
      "En población española se ha propuesto para el termómetro de distrés un punto de corte de ___.|5|3|8",
      "En Mitchell et al. (2011), el diagnóstico más frecuente de los tres estudiados fue ___.|el trastorno de adaptación|el trastorno depresivo|el trastorno de ansiedad",
      "Las dos preguntas del cribado exploran el ánimo bajo y la pérdida de ___.|interés|apetito|memoria",
      "La conmoción del diagnóstico dificulta ___ los datos que da el equipo médico.|retener|olvidar|evitar",
      "El riesgo de suicidio en personas con cáncer es ___ que en la población general.|mayor|menor|igual"
    ],
    tf: [
      "El distrés abarca desde una preocupación comprensible hasta la depresión o el pánico.|V",
      "La mayoría de las personas con cáncer cumple criterios de depresión.|F|En Mitchell et al. (2011) fue el 16,3 %. La mayoría no la tiene, y una minoría importante sí.",
      "Preguntar con calma por el suicidio puede meter la idea en la cabeza.|F|Preguntar con calma no la introduce y permite actuar.",
      "Avisar de que el final del tratamiento puede ser difícil evita que se interprete como una rareza.|V"
    ],
    q: [
      "Una persona con cáncer avanzado responde que sí a las dos preguntas de cribado. ¿Cuál es el siguiente paso?|Hacer una entrevista clínica|Iniciar un tratamiento antidepresivo|Repetir las preguntas en un mes|Cribar no es diagnosticar. Parte de los positivos son falsas alarmas.",
      "Raquel ha terminado la quimioterapia. Su familia organiza una celebración y ella se siente peor que hace meses. ¿Cómo se entiende?|Es una reacción frecuente y con sentido|Es un indicio claro de recaída oncológica|Es la prueba de una depresión mayor|Desaparecen las citas frecuentes, el cuerpo sigue cansado y por fin hay tiempo para pensar.",
      "¿Qué circunstancia se asocia a un mayor riesgo de suicidio en personas con cáncer?|La cercanía del diagnóstico|El paso de varios años|El estadio inicial del tumor|Sube también con el mal pronóstico y el estadio avanzado. En términos absolutos es poco frecuente.",
      "¿Qué ayuda encaja mejor en el momento del diagnóstico?|Dar la información por partes|Dar toda la información el primer día|Retrasar la información si hay llanto|Tras la conmoción cuesta retener datos. Ayudan también un acompañante y las notas."
    ],
    inc: [
      "Sobre la sexualidad y otros temas durante el cáncer|Conviene esperar siempre a que los saque el paciente|Los cambios de imagen corporal rara vez salen solos|Una frase que normaliza permite abrir la conversación|Estos temas rara vez salen solos. Una pregunta que normaliza los abre sin forzar."
    ],
    seq: [],
    cls: [
      "Momento del proceso y lo que suele pesar|Sospecha y pruebas: incertidumbre; espera|Tratamiento: fatiga; náuseas; cambios corporales|Fin del tratamiento: vacío; expectativas ajenas"
    ] },
  { t: "El miedo a que vuelva",
    tip: "El miedo a la recurrencia no es irracional y, en su forma leve, es esperable e incluso útil. Necesita ayuda cuando hay preocupación persistente, hipervigilancia corporal y deterioro. La frecuencia depende del punto de corte: sentir miedo es lo habitual, y necesitar ayuda específica, menos común. La terapia no busca una certeza, sino aprender a vivir con una incertidumbre que no se puede eliminar.",
    v: [
      "Miedo a la recurrencia=Temor a que el cáncer reaparezca o avance",
      "Hipervigilancia corporal=Palparse a diario e interpretar cada molestia como un aviso",
      "FCRI-SF=Escala breve en la que puntuar más significa más temor a la recaída",
      "ConquerFear=Terapia que combina metacognición, entrenamiento de la atención y valores",
      "Terapias cognitivo-conductuales contemporáneas=Trabajan la relación con los pensamientos más que su contenido",
      "Deterioro=Dejar planes, dormir mal o evitar las revisiones",
      "Petticrew et al. (2002)=Hallaron poca evidencia de que el estilo de afrontamiento influya en la recaída",
      "Tauber et al. (2019)=Metaanálisis con mejora pequeña que se mantenía en gran parte"
    ],
    g: [
      "Las terapias contemporáneas lograron mejores resultados que las ___ en el miedo a la recurrencia.|tradicionales|farmacológicas|grupales",
      "En Luigjes-Huizer et al. (2022), el miedo fue mayor en mujeres y en personas ___.|jóvenes|mayores|solteras",
      "Tranquilizar una y otra vez calma unas horas y después aumenta la necesidad de otra ___.|confirmación|distracción|medicación",
      "En su forma leve, el miedo a la recurrencia puede ser útil porque anima a acudir a ___.|los controles|las urgencias|la terapia",
      "Al subir el punto de corte del FCRI-SF, el porcentaje de personas que lo alcanza ___.|baja|sube|se mantiene"
    ],
    tf: [
      "El miedo a la recurrencia suele crecer antes de las revisiones.|V",
      "El miedo a la recurrencia es irracional por definición.|F|La posibilidad de recaer existe. Lo que orienta es su persistencia, la hipervigilancia y el deterioro.",
      "Evitar las revisiones puede ser una señal de que el miedo ocupa demasiado.|V",
      "Tener un mal día o ser poco positivo aumenta el riesgo de recaer.|F|Petticrew et al. (2002) hallaron poca evidencia consistente de que influya el estilo de afrontamiento."
    ],
    q: [
      "Nadia, un año después de un linfoma, se explora el cuello varias veces al día y no compra billetes «por si acaso». ¿Qué plan encaja mejor?|Seguir la pauta médica y reservar el viaje|Prohibirse pensar en ello y evitar el viaje|Explorarse más a menudo para tranquilizarse|Se ajusta la vigilancia a lo indicado y se recupera lo evitado sin esperar a que desaparezca el miedo.",
      "¿Qué situación apunta a un miedo que necesita ayuda específica?|Cancelar planes durante meses|Inquietarse antes de una revisión|Recordarlo en el aniversario|El deterioro mantenido marca la diferencia. Las otras dos reacciones son esperables.",
      "Un estudio cifra el miedo en el 59 % y otro dato de las mismas personas lo deja en el 19 %. ¿Qué lo explica?|El punto de corte utilizado|El tipo de cáncer estudiado|El tiempo tras el diagnóstico|Con un corte bajo, más de la mitad tiene miedo. Con el alto, una de cada cinco. Ambas cosas son ciertas.",
      "¿Qué objetivo persigue el trabajo psicológico con este miedo?|Tolerar una incertidumbre inevitable|Lograr la certeza de estar curado|Sustituir el miedo por optimismo|Nadie puede dar esa certeza, así que se aprende a vivir sin ella."
    ],
    inc: [
      "Sobre el manejo del miedo a la recurrencia|Decir «está todo bien» suele resolverlo|Prohibirse pensar en ello no funciona|ConquerFear trabaja la atención y los valores|La tranquilización repetida calma unas horas, y después vuelve la duda."
    ],
    seq: [],
    cls: [
      "Miedo a la recurrencia|Esperable: inquietud antes de una revisión; recordar el diagnóstico en su aniversario; notar temor si recae un conocido|Necesita ayuda: palparse a diario; pedir pruebas una y otra vez; evitar las revisiones"
    ] },
  { t: "Ayuda psicológica que funciona",
    tip: "La psicooncología no es obligatoria para todos: sus efectos son entre pequeños y medios, y mayores cuando se selecciona a quien ya lo pasa mal. En la náusea anticipatoria, la quimioterapia es el estímulo incondicionado y el hospital, el condicionado. No hay base para prometer que la psicoterapia alarga la vida. Prometerlo puede culpar a quien empeora.",
    v: [
      "Psicooncología=Atención psicológica a la persona con cáncer y a su entorno en todo el proceso",
      "Náusea anticipatoria=Malestar condicionado a estímulos asociados a la quimioterapia",
      "Quimioterapia=Estímulo incondicionado en la náusea que aparece antes del tratamiento",
      "Hospital=Estímulo neutro que pasa a ser condicionado tras asociarse al fármaco",
      "CALM=Terapia breve, de 3 a 6 sesiones, para personas con enfermedad avanzada",
      "Psicoterapia centrada en el sentido=Grupo de ocho sesiones que mejoró la desesperanza en enfermedad avanzada",
      "Sharpe et al. (2014)=Programa integrado en oncología para depresión mayor, con respuesta del 62 %",
      "Desensibilización sistemática=Técnica útil cuando la náusea aprendida ya ha aparecido"
    ],
    g: [
      "La náusea que provoca la propia quimioterapia es la respuesta ___.|incondicionada|condicionada|anticipatoria",
      "En Faller et al. (2013), los efectos fueron mayores al seleccionar a quienes ya tenían ___.|malestar|apoyo familiar|buen pronóstico",
      "En la fatiga por cáncer, el ejercicio y las intervenciones psicológicas ___ a los fármacos disponibles.|superan|igualan|preceden",
      "Para prevenir la náusea anticipatoria hay que controlar bien la náusea desde el ___ ciclo.|primer|segundo|último",
      "El grupo aporta algo que la terapia individual no da: encontrarse con otros en una situación ___.|parecida|distinta|más grave"
    ],
    tf: [
      "En la náusea anticipatoria, el hospital es el estímulo incondicionado.|F|Es el estímulo condicionado. El incondicionado es la quimioterapia.",
      "La relajación y la hipnosis se emplean cuando la náusea anticipatoria ya ha aparecido.|V",
      "«Descansa todo lo que puedas» es, por regla general, un buen consejo ante la fatiga por cáncer.|F|Suele ser un mal consejo: el ejercicio ayuda, y la actividad se adapta con el equipo.",
      "Muchas personas con cáncer se adaptan con el apoyo de los suyos y de un buen equipo sanitario.|V"
    ],
    q: [
      "Tras tres ciclos, Julia siente náuseas al oler el pasillo del hospital, antes de recibir la medicación. ¿Qué es esa náusea?|La respuesta condicionada|La respuesta incondicionada|El estímulo condicionado|El olor es el estímulo condicionado, y la náusea que provoca por sí solo, la respuesta condicionada.",
      "¿Qué regla práctica se extrae de Faller et al. (2013)?|Cribar a todos y ofrecer más a quien lo necesita|Ofrecer la misma terapia intensiva a todos|Reservar la ayuda para la fase avanzada|Los efectos fueron grandes al seleccionar a quien ya tenía malestar.",
      "¿Qué riesgo tiene prometer que la psicoterapia alarga la vida?|Que quien empeore se sienta culpable|Que se abandone el ejercicio pautado|Que aparezcan náuseas anticipatorias|Es una hipótesis abierta. Si la terapia cura, quien empeora parecerá haber hecho algo mal.",
      "Un paciente nunca habla de «lucha», pero su entorno le pide que sea un guerrero. ¿Qué hace el profesional?|No imponer esa metáfora|Reforzar la metáfora bélica|Corregir a quien la usa|Si la persona la usa, se respeta. Si no, no se le impone una batalla que se pueda «perder»."
    ],
    inc: [
      "Sobre las intervenciones en enfermedad avanzada|Han demostrado que prolongan la supervivencia|CALM redujo algo los síntomas depresivos|Las centradas en el sentido tienen efectos pequeños|No hay base para prometer que la psicoterapia alargue la vida. Lo que mejora es el malestar."
    ],
    seq: [
      "Cómo se aprende la náusea anticipatoria|La quimioterapia provoca náusea y el hospital es neutro>El hospital y la quimioterapia se presentan juntos>El hospital pasa a ser un estímulo condicionado>La náusea aparece ya antes de la siguiente sesión"
    ],
    cls: [
      "Ayuda según el problema|Náusea anticipatoria ya instaurada: desensibilización sistemática; relajación; hipnosis|Enfermedad avanzada: CALM; psicoterapia centrada en el sentido|Miedo a la recurrencia: ConquerFear; terapias cognitivo-conductuales contemporáneas"
    ] }
] },
{ n: 7, t: "Otras enfermedades largas", cap: 2, pir: "media", mods: [
  { t: "Diabetes: una tarea de todos los días",
    tip: "El distrés por diabetes es el malestar que nace de la carga de la enfermedad y de su tratamiento. No es lo mismo que una depresión, en la que el ánimo bajo o la pérdida de interés se extienden a casi toda la vida, aunque pueden coincidir. Mantener la glucosa alta por miedo a la hipoglucemia es evitación, no dejadez. Omitir insulina para adelgazar es una señal de alarma.",
    v: [
      "Diabetes tipo 1=Las defensas destruyen las células que producen insulina",
      "Diabetes tipo 2=Resistencia a la insulina con déficit progresivo",
      "Distrés por diabetes=Malestar que nace de la carga de la enfermedad y su tratamiento",
      "Miedo a la hipoglucemia=Temor a las bajadas de glucosa que puede llevar a mantenerla alta",
      "PAID y DDS=Cuestionarios específicos para medir el distrés",
      "Omitir insulina para adelgazar=Señal de alarma con riesgo médico grave en personas con diabetes tipo 1",
      "Perrin et al. (2017)=Hallaron distrés en el 36 % de las personas con diabetes tipo 2",
      "Valor alto=Expresión preferible a «mal control», que se vive como un suspenso"
    ],
    g: [
      "Requiere insulina siempre la diabetes ___.|tipo 1|tipo 2|de ambos tipos",
      "En la depresión, el malestar se extiende a ___.|casi toda la vida|la enfermedad|las mediciones",
      "Los síntomas de la hipoglucemia se parecen mucho a los de la ___.|ansiedad|depresión|apatía",
      "En vez de «¿qué ha hecho?», ante un valor alto conviene preguntar «¿qué ___ esos días?».|pasó|comió|olvidó",
      "Omitir insulina para adelgazar requiere una atención coordinada y ___.|urgente|diferida|voluntaria"
    ],
    tf: [
      "La diabetes tipo 1 puede empezar en la edad adulta.|V",
      "La diabetes tipo 2 se debe a comer demasiado azúcar.|F|Influyen la genética, la edad, el peso y las condiciones de vida.",
      "El distrés por diabetes y la depresión pueden coincidir, así que conviene evaluar los dos.|V",
      "El control de la diabetes depende sobre todo del tipo de personalidad.|F|Esa idea ayuda poco y señala mucho. Cuentan también el horario, el dinero y el apoyo en casa."
    ],
    q: [
      "Lucía, con diabetes tipo 1, disfruta con sus amigas, rinde en el trabajo y duerme bien, pero lleva dos meses sin mirar el sensor: «Estoy harta de que me ponga nota». ¿Qué describe mejor su malestar?|Distrés por diabetes|Episodio depresivo mayor|Trastorno alimentario|El hartazgo gira alrededor de la enfermedad y no se extiende al resto de su vida.",
      "En el caso de una persona con diabetes tipo 1 que ha dejado de vigilar la glucosa, ¿qué es prioritario?|Avisar a su equipo, con su acuerdo|Repetirle los riesgos con más detalle|Esperar a que recupere la motivación|Es peligroso. Se avisa pronto, se comprueba que sigue con la insulina y se pacta una vigilancia mínima.",
      "Tomás sufrió una hipoglucemia grave y ahora mantiene la glucosa alta a propósito. ¿Cómo se interpreta?|Evitación por miedo|Dejadez con el tratamiento|Falta de información|Se aborda con educación, ajuste del tratamiento y trabajo sobre el miedo.",
      "¿Qué rasgo orienta más a depresión que a distrés por diabetes?|Perder el interés por casi todo|Temer las complicaciones futuras|Sentir que nadie lo entiende|El miedo a las complicaciones y la sensación de incomprensión giran en torno a la enfermedad."
    ],
    inc: [
      "Sobre la diabetes y su carga psicológica|El distrés es una forma leve de depresión|Un número alto se vive a menudo como un suspenso|La atención colaborativa puede mejorar ánimo y glucosa|Distrés y depresión no son lo mismo. Pueden coincidir, pero se evalúan por separado."
    ],
    seq: [],
    cls: [
      "Tipos de diabetes|Tipo 1: las defensas destruyen células; insulina siempre; se cree por error que es de niños|Tipo 2: resistencia a la insulina; hábitos y fármacos; se atribuye por error a comer azúcar"
    ] },
  { t: "Ictus, demencias y párkinson",
    tip: "Cuando la enfermedad afecta al cerebro, la reacción emocional y el daño neurológico se mezclan. Tras un ictus hay que separar la depresión de la apatía, la afasia y la labilidad emocional. En la demencia, ante la agitación, primero se busca el desencadenante. En el párkinson, la depresión, la ansiedad y la apatía pueden preceder a los síntomas motores.",
    v: [
      "Apatía=Falta de iniciativa sin tristeza clara",
      "Afasia=Alteración del lenguaje: se puede sentir mucho y no poder contarlo",
      "Labilidad emocional=Llanto o risa bruscos y breves que no reflejan lo que se siente",
      "Depresión posictus=Afecta a cerca de un tercio tras el daño de una arteria cerebral",
      "Enfermedad de Alzheimer=Causa más frecuente de demencia, que suele empezar por la memoria reciente",
      "Pérdida ambigua=Duelo por alguien que está y, a la vez, ya no está como era",
      "Agonistas dopaminérgicos=Fármacos que pueden provocar juego o compras excesivas",
      "Esclerosis múltiple=Suele diagnosticarse en adultos jóvenes, con brotes y fatiga que no se ve"
    ],
    g: [
      "El concepto de pérdida ambigua es de ___.|Pauline Boss|Kathy Charmaz|Kate Lorig",
      "En el alzhéimer, la reducción del ___ encaja con la dificultad para fijar recuerdos nuevos.|hipocampo|cerebelo|tálamo",
      "En el párkinson, la cara menos expresiva puede tomarse por ___.|desinterés|cansancio|confusión",
      "Ante la agitación de una persona con demencia, antes de medicar hay que buscar el ___.|desencadenante|diagnóstico|cuidador",
      "En la revisión de Hackett y Pickles (2014), la depresión tras un ictus rondaba el ___.|31 %|11 %|60 %"
    ],
    tf: [
      "En el párkinson, la depresión puede aparecer antes que los síntomas motores.|V",
      "La depresión en el párkinson es siempre una reacción psicológica al diagnóstico.|F|Puede formar parte de la propia enfermedad e incluso preceder a los síntomas motores.",
      "Una persona con afasia puede sentir mucho y no poder contarlo.|V",
      "Si aparecen compras excesivas con agonistas dopaminérgicos, el paciente debe suspenderlos por su cuenta.|F|Hay que preguntar y avisar al neurólogo. Nadie debe suspender la medicación por su cuenta."
    ],
    q: [
      "Tras un ictus, Pilar rompe a llorar unos segundos y dice que no está triste. ¿Qué es lo más probable?|Labilidad emocional|Depresión posictus|Apatía posictus|Es un llanto brusco, breve y sin tristeza. En la depresión habría ánimo bajo o pérdida de interés mantenidos.",
      "Anselmo, con demencia, se agita cada tarde a las siete, con la televisión alta y varias personas hablando. ¿Cuál es el primer paso?|Reducir el ruido y la gente a esa hora|Pedir un fármaco que lo mantenga tranquilo|Explicarle que no hay motivo de alarma|El registro señala el desencadenante. Dolor, ruido, prisas o un baño frío explican muchas escenas.",
      "Una hija cuida a su padre con alzhéimer y se siente culpable por estar de duelo por él. ¿Qué concepto le ayuda?|Pérdida ambigua|Duelo inhibido|Labilidad emocional|La persona está y ya no está como era. No hay entierro ni pésames, y ponerle nombre alivia.",
      "¿Qué distingue la apatía de la depresión tras un ictus?|Falta la iniciativa sin tristeza clara|Hay un llanto brusco y breve|Falla la expresión del lenguaje|El llanto brusco es labilidad, y el fallo del lenguaje, afasia."
    ],
    inc: [
      "Sobre la enfermedad de Parkinson|La apatía descarta el diagnóstico|La ansiedad puede formar parte de la enfermedad|Algunos fármacos pueden alterar el control de impulsos|La apatía, la depresión y la ansiedad pueden formar parte de ella e incluso anticiparse a lo motor."
    ],
    seq: [],
    cls: [
      "Cuadros que se confunden tras un ictus|Apatía: falta de iniciativa; no hay tristeza clara|Afasia: no encuentra las palabras; siente y no puede contarlo|Labilidad emocional: llanto brusco y breve; risa que no refleja lo que siente"
    ] },
  { t: "ELA y necesidades complejas",
    tip: "La ELA destruye progresivamente las neuronas motoras. La conciencia suele conservarse, pero una parte importante de las personas presenta cambios cognitivos o de conducta. La ayuda psicológica se concentra en la comunicación, las decisiones y la familia, siempre con anticipación. La valoración de los demás sobre cuánto vale esa vida no puede sustituir a la del paciente.",
    v: [
      "ELA=Pérdida progresiva de las neuronas motoras",
      "Sistemas aumentativos y alternativos=Apoyos a la comunicación, del panel de letras al control con la mirada",
      "Gastrostomía=Sonda para alimentarse directamente en el estómago",
      "Ley 3/2024=Agiliza ayudas en procesos irreversibles de alta complejidad",
      "Grado I de dependencia=Mínimo reconocido desde el diagnóstico de ELA",
      "Grado III+=Dependencia extrema, que no se obtiene solo con el diagnóstico",
      "Tres meses=Plazo máximo para resolver el grado de dependencia",
      "Relevos=Lo que necesita quien cuida, además de elogios"
    ],
    g: [
      "Los sistemas alternativos de comunicación funcionan mejor si se aprenden ___ de necesitarlos.|antes|después|en el momento",
      "Hablar pronto de la ventilación mecánica evita decidir en una ___.|urgencia|consulta|asamblea",
      "Derivar a ___ para tramitar ayudas también es una intervención útil del psicólogo.|trabajo social|neurología|logopedia",
      "En la ELA, la conciencia ___ conservarse.|suele|no suele|no puede",
      "Para el Grado III+ hay que tener reconocido ya el Grado ___.|III|II|I"
    ],
    tf: [
      "En la ELA, «la cabeza queda intacta» en todos los casos.|F|Una parte importante presenta cambios cognitivos o de conducta, que conviene explorar.",
      "Lo que la persona decide sobre la ventilación mecánica puede cambiarse más adelante.|V",
      "El Grado III+ de dependencia extrema se reconoce con el diagnóstico de ELA.|F|Con el diagnóstico se reconoce al menos el Grado I. El III+ exige una fase avanzada y otros requisitos.",
      "Algunas personas con ELA graban su voz para poder usarla más adelante.|V"
    ],
    q: [
      "Durante la consulta, un médico pregunta a la esposa de Eloy, con ELA, porque a él cuesta entenderle. ¿Qué sería mejor?|Preguntar a Eloy y esperar su respuesta|Pedir a la esposa que traduzca todo|Dejar las preguntas para la próxima cita|Dirigirse a la persona, esperar y confirmar lo entendido protege su dignidad.",
      "Un familiar dice: «Yo no podría vivir así». ¿Qué valor tiene esa frase al decidir sobre un paciente con ELA?|No puede sustituir su valoración|Orienta la decisión del equipo|Vale si el paciente está triste|Desde fuera se tiende a suponer cuánto vale esa vida. Decide el paciente, sea cual sea su valoración.",
      "Eloy, con ELA, escribe con la mirada: «No me preguntéis si estoy animado. Preguntadme qué quiero hacer hoy». ¿Qué pide?|Recuperar capacidad de decisión|Que se vigile más su ánimo|Que se evite hablar de su enfermedad|Menos vigilancia del ánimo y más decisiones propias.",
      "¿Por qué conviene explorar los cambios cognitivos en la ELA?|Afectan a las decisiones y a la convivencia|Anuncian que la conciencia se perderá|Impiden usar sistemas de comunicación|Una parte importante los presenta, y condicionan cómo se decide y cómo se convive."
    ],
    inc: [
      "Sobre las ayudas públicas en la ELA|Las cuantías legales son estables y no hace falta revisarlas|Con el diagnóstico se reconoce al menos el Grado I|No saber quién vendrá a ayudar también causa angustia|Las normas y las cuantías cambian. Hay que comprobar siempre la versión vigente."
    ],
    seq: [],
    cls: [
      "Terrenos de la ayuda psicológica en la ELA|Comunicación: panel de letras; ordenador manejado con la mirada; grabar la voz|Decisiones: ventilación mecánica; gastrostomía|Familia: relevos para quien cuida; cuidados continuos y técnicos"
    ] },
  { t: "Respirar mal, vivir con VIH y otras invisibles",
    tip: "En la EPOC y el asma, la falta de aire da miedo, el miedo lleva a evitar el esfuerzo y la forma física perdida aumenta la disnea. En el VIH, el mayor peso psicológico suele ser el estigma, y quien mantiene una carga viral indetectable no transmite el virus por vía sexual. En las enfermedades invisibles se valida el síntoma sin exigir una lesión. No hay un consejo de ejercicio válido para todas.",
    v: [
      "Disnea=Sensación de falta de aire, agravada por el miedo y la evitación",
      "Rehabilitación respiratoria=Devuelve la actividad de forma gradual y supervisada en la EPOC",
      "Sida=Fase avanzada que aparece cuando la infección por VIH no se trata",
      "Indetectable es intransmisible=Con carga viral suprimida no se contagia el VIH por vía sexual",
      "Estigma=Rechazo ajeno, temor a sufrirlo y vergüenza interiorizada",
      "Enfermedades invisibles=Pruebas a menudo normales y sufrimiento que puede ser grande",
      "Odisea diagnóstica=Años de consultas y pruebas hasta poner nombre a una enfermedad rara",
      "Guía NICE (2021)=Desaconseja el ejercicio progresivo rígido en la encefalomielitis miálgica"
    ],
    g: [
      "Con tratamiento, el VIH es hoy una enfermedad ___.|crónica|aguda|terminal",
      "En lugar de «grupos de riesgo», es más exacto hablar de ___.|prácticas|colectivos|perfiles",
      "En la EPOC, el ___ alivia hoy, pero puede empeorar la disnea mañana.|reposo|ejercicio|tratamiento",
      "En las enfermedades invisibles, la psicología se ofrece para ayudar a ___ con los síntomas.|convivir|acabar|disimular",
      "En las enfermedades raras, recibir el diagnóstico puede dar pena y ___ a la vez.|alivio|culpa|vergüenza"
    ],
    tf: [
      "Tener VIH y tener sida es lo mismo.|F|El sida es la fase avanzada que aparece cuando la infección no se trata.",
      "En la disnea, el miedo acelera la respiración y tensa los músculos, lo que aumenta el ahogo.|V",
      "Una prueba normal demuestra que el síntoma no es real.|F|Descarta lo que esa prueba busca, no el síntoma. Creer a la persona permite seguir investigando.",
      "La recomendación de NICE (2021) sobre el ejercicio en la encefalomielitis miálgica no la comparten todos los especialistas.|V"
    ],
    q: [
      "Ramón, con EPOC, deja de subir escaleras porque el ahogo le asusta, y cada mes se fatiga antes. ¿Qué mantiene el círculo?|Evitar el esfuerzo y perder forma física|Reinterpretar las sensaciones corporales|Realizar una rehabilitación supervisada|La evitación alivia al momento, pero reduce la forma física y aumenta la disnea. Lo demás son salidas.",
      "Una mujer con encefalomielitis miálgica empeora tras cada esfuerzo. ¿Qué pauta conviene evitar?|Un ejercicio progresivo rígido|Un ritmo ajustado a su respuesta|Una validación de sus síntomas|La guía NICE (2021) lo desaconseja. Lo que ayuda en la EPOC puede perjudicar aquí.",
      "Un paciente con VIH duda si contárselo a su hermano. ¿Qué hace el profesional?|Pensar con él a quién, para qué y cuándo|Animarle a contarlo para reducir el estigma|Aconsejarle que lo mantenga en secreto|Contarlo o no es una decisión delicada. Se acompaña sin empujar en ninguna dirección.",
      "¿Con qué argumento conviene ofrecer psicología a alguien con fibromialgia?|Convivir con síntomas persistentes es difícil|Las pruebas normales apuntan a un origen mental|El dolor sin lesión se explica por la ansiedad|No se ofrece como prueba de que «es mental». Se valida el síntoma sin exigir lesión."
    ],
    inc: [
      "Sobre las enfermedades invisibles|Su origen está ya bien establecido|El sufrimiento puede ser grande con pruebas normales|La covid persistente es una de ellas|El origen de varias sigue en debate, lo que no resta realidad a los síntomas."
    ],
    seq: [
      "El círculo de la disnea|Falta de aire>Miedo>Evitación del esfuerzo>Pérdida de forma física>Más disnea"
    ],
    cls: [] }
] },
{ n: 8, t: "El recorrido de quien enferma", cap: 3, pir: "media", mods: [
  { t: "Un mapa de cinco momentos",
    tip: "Doka ordenó el recorrido en cinco momentos: prediagnóstico, agudo, crónico, recuperación o remisión y terminal. Son un mapa de tareas, no una secuencia obligatoria ni una lista de emociones. Safer et al. (1979) distinguieron tres partes en la demora: de valoración, de decisión y de utilización. Cada una se corrige de una manera distinta.",
    v: [
      "Kenneth Doka=Ordenó el recorrido del enfermo en cinco momentos con tareas propias",
      "Prediagnóstico=Reconocer un síntoma, soportar la incertidumbre y decidir si se consulta",
      "Momento agudo=Crisis por el diagnóstico, con decisiones y búsqueda de apoyos",
      "Momento crónico=Manejar síntomas y sostener vínculos, trabajo o economía",
      "Recuperación o remisión=La enfermedad cede, con secuelas y miedo a que vuelva",
      "Demora de valoración=Tiempo que se tarda en interpretar el síntoma como señal de enfermedad",
      "Demora de decisión=Tiempo entre creerse enfermo y resolver pedir ayuda",
      "Demora de utilización=Tiempo entre resolver pedir ayuda y recibir la atención"
    ],
    g: [
      "La idea central de Doka es que cada momento plantea unas ___.|tareas|emociones|decisiones",
      "Las tareas se reparten en los ámbitos físico, psicológico, social y ___.|espiritual|laboral|económico",
      "Las tres partes de la demora las distinguieron ___.|Safer et al.|Doka et al.|Hagger et al.",
      "Un síntoma indoloro retrasa la consulta, porque mucha gente asocia lo grave con ___.|el dolor|la fiebre|la edad",
      "El miedo o la vergüenza explican sobre todo la demora de ___.|decisión|utilización|valoración"
    ],
    tf: [
      "Hay personas que pasan de la remisión a otra crisis y personas que nunca llegan a la remisión.|V",
      "Los momentos de Doka describen emociones que deben sentirse por orden.|F|Son un mapa de tareas, ni lineal ni obligatorio, y no prescriben emociones.",
      "Un infarto puede saltarse casi por completo el momento prediagnóstico.|V",
      "Quien ya ha decidido ir al médico y no consigue cita sufre una demora de decisión.|F|Es demora de utilización: la decisión está tomada y falla el acceso."
    ],
    q: [
      "Teo terminó el tratamiento hace cuatro meses, no tiene signos de enfermedad y teme cada revisión. ¿En qué momento de Doka encaja?|Recuperación o remisión|Momento prediagnóstico|Momento terminal|La enfermedad ha cedido, y el miedo a que vuelva es propio de este momento.",
      "Lola notó un bulto en enero y pensó durante meses que era un golpe. ¿Qué demora predomina?|De valoración|De decisión|De utilización|No interpretó el síntoma como señal de enfermedad. Lo que más ayuda aquí es la información.",
      "¿Qué pregunta aclara mejor por qué alguien consultó tarde?|«¿Qué pensó cuando lo notó?»|«¿Cómo no ha venido antes?»|«¿No le pareció importante?»|Las otras presuponen descuido, añaden culpa y no aclaran cuál fue el obstáculo.",
      "¿Para qué sirve el mapa de Doka en la consulta?|Para ver qué tiene que resolver la persona|Para saber si la persona va atrasada|Para predecir qué emoción vendrá después|No sirve para decidir si alguien «va bien». Orienta sobre las tareas del momento."
    ],
    inc: [
      "Sobre los cinco momentos de Doka|Toda persona enferma los atraviesa en orden|Una semana puede reunir tareas de varios ámbitos|En el agudo toca comprender lo que ocurre|El mapa no es lineal ni obligatorio."
    ],
    seq: [
      "Demora hasta recibir atención (Safer et al., 1979)|Se nota un síntoma>Se interpreta como señal de enfermedad>Se decide pedir ayuda>Se recibe atención"
    ],
    cls: [
      "Tarea y momento de Doka|Prediagnóstico: decidir si se consulta; soportar la incertidumbre de un síntoma|Agudo: comprender el diagnóstico; tomar las primeras decisiones|Recuperación o remisión: afrontar el miedo a que vuelva; reajustarse con quienes han cuidado"
    ] },
  { t: "Lo que cada persona cree que tiene",
    tip: "Según el modelo de sentido común de Leventhal, cada persona construye una teoría sobre su enfermedad y actúa según ella. Esa representación tiene cinco dimensiones: identidad, causa, duración, consecuencias y control. La identidad es la etiqueta y los síntomas, no la causa. En el locus de control de la salud, «depende de mi médico» corresponde a otros poderosos. Conviene preguntar antes de explicar.",
    v: [
      "Modelo de sentido común=Propuesta de Leventhal: cada cual actúa según su teoría de lo que le pasa",
      "Identidad=Dimensión que recoge la etiqueta de la enfermedad y sus síntomas",
      "Causa=Dimensión que responde a «¿por qué me ha pasado?»",
      "Consecuencias=Dimensión que responde a «¿en qué me afecta?»",
      "Coherencia=Grado en que la persona siente que entiende su enfermedad",
      "Representación emocional=Cuánto preocupa, entristece o enfada la enfermedad",
      "Otros poderosos=Expectativa de que la salud depende de los médicos",
      "Control realista=Saber sobre qué se puede influir y sobre qué no"
    ],
    g: [
      "La coherencia y la representación emocional se añadieron en el cuestionario ___.|IPQ-R|FCRI-SF|PAID",
      "«Solo lo tengo en primavera» expresa la dimensión de ___.|duración|identidad|consecuencias",
      "El locus de control de la salud se asocia al nombre de ___.|Wallston|Leventhal|Weinstein",
      "La creencia de que la tensión alta se nota persiste porque la hipertensión suele cursar sin ___.|síntomas|tratamiento|complicaciones",
      "Hagger et al. (2017) relacionaron las creencias con el funcionamiento, en parte a través del ___.|afrontamiento|diagnóstico|tratamiento"
    ],
    tf: [
      "«Se nota por el pitido» corresponde a la dimensión de identidad.|V",
      "«Mi mejoría depende de lo que decidan los médicos» expresa un locus de azar.|F|Corresponde a otros poderosos. El azar sería «será lo que tenga que ser».",
      "Cuanto más interno es el locus de control, mejor para la persona enferma.|F|Creer que todo depende de uno puede convertir una recaída en un fracaso. Interesa un control realista.",
      "Dos personas con el mismo diagnóstico pueden actuar de modo distinto por lo que creen sobre él.|V"
    ],
    q: [
      "«Lo mío viene de los disgustos que me he llevado», dice Carmen. ¿A qué dimensión corresponde?|A la causa|A la identidad|Al control|Explica por qué cree que ha enfermado. La identidad sería la etiqueta y los síntomas.",
      "Un hombre toma el antihipertensivo solo cuando le duele la cabeza. ¿Qué intervención toca mejor su creencia?|Medir la tensión en días sin dolor|Repetirle que lo tome a diario|Ponerle un aviso en el móvil|Ver juntos el resultado contradice la creencia. Repetir la pauta no la toca, y no se trata de un olvido.",
      "Eusebio cree que la insulina «es para los que ya están muy mal». ¿Por dónde conviene empezar?|Por explorar lo que piensa de ella|Por enseñar la técnica del pinchazo|Por corregir su error con firmeza|Preguntar antes de explicar. Quien se siente ridiculizado deja de contar sus creencias.",
      "¿Qué permite concluir la revisión de Hagger et al. (2017)?|Las creencias se asocian al funcionamiento|Cambiar las creencias mejora la salud|Las creencias determinan el pronóstico|Son asociaciones: no prueban que modificar una creencia mejore por sí solo la salud."
    ],
    inc: [
      "Sobre la representación de la enfermedad|Suele reproducir la explicación del médico|Puede llevar a dejar un tratamiento de mantenimiento|Incluye una idea de cuánto durará el problema|Es una teoría personal, que puede diferir mucho de la médica y orienta lo que se hace."
    ],
    seq: [
      "Una creencia que se confirma sola|Se cree que la tensión solo sube con dolor de cabeza>Se toma el fármaco solo esos días>La tensión sigue alta sin dar síntomas>La creencia se mantiene"
    ],
    cls: [
      "Locus de control de la salud|Interno: depende de lo que yo haga; si me cuido, irá mejor|Otros poderosos: depende de mi médico; mejoraré si acierta el equipo|Azar: será lo que tenga que ser; es cuestión de suerte"
    ] },
  { t: "Una biografía interrumpida",
    tip: "Bury (1982) llamó disrupción biográfica a la ruptura del guion y de los supuestos con que se vivía. Charmaz (1983) describió la pérdida del yo, cuando se desmoronan imágenes valiosas de uno mismo. Las reacciones físicas, cognitivas, emocionales, conductuales y espirituales son posibles, no obligatorias. Rehacer el relato no borra la pérdida ni exige un final feliz.",
    v: [
      "Disrupción biográfica=Ruptura del relato y los supuestos de la propia vida al enfermar",
      "Michael Bury=Sociólogo que en 1982 describió cómo la enfermedad rompe el guion vital",
      "Pérdida del yo=Desmoronamiento de imágenes de uno mismo que tenían valor",
      "Kathy Charmaz=Autora que en 1983 describió cómo se derrumba la imagen propia",
      "Reacciones cognitivas=Rumiación, dificultad para concentrarse o búsqueda de una causa",
      "Reacciones conductuales=Necesidad de controlarlo todo, dependencia o retirada social",
      "Reacciones espirituales=Preguntas sobre el sentido o deseo de dejar un legado",
      "Raymond Moody=Popularizó en 1975 las experiencias cercanas a la muerte"
    ],
    g: [
      "Las experiencias cercanas a la muerte no constituyen una ___ de que haya vida después.|prueba|creencia|negación",
      "La vida restringida, el aislamiento y verse como una carga contribuyen a la ___.|pérdida del yo|pérdida ambigua|demora de decisión",
      "La envidia de la salud ajena es una reacción ___.|emocional|cognitiva|conductual",
      "Enfadarse con el equipo puede ser una forma de defender el margen de ___ que queda.|decisión|error|beneficio",
      "Una reacción pide evaluación si causa malestar intenso, impide cuidarse o ___.|se prolonga|sorprende|se comparte"
    ],
    tf: [
      "El alivio y la gratitud figuran entre las reacciones emocionales posibles al enfermar.|V",
      "Una persona que no llora tras el diagnóstico está negando su enfermedad.|F|Las reacciones son posibles, no obligatorias. Quien no llora no está necesariamente negando.",
      "La disrupción biográfica se refiere a la pérdida de recuerdos que causan algunas enfermedades.|F|Es la ruptura del relato de la propia vida y de los supuestos que se daban por hechos.",
      "Forzar un final feliz al hablar de la enfermedad suele cerrar la conversación.|V"
    ],
    q: [
      "Isidro, ebanista con artritis, dice que el dolor lo lleva, pero no que su hijo le abra los botes: «Yo era el que arreglaba las cosas». ¿Qué concepto lo describe mejor?|Pérdida del yo|Demora de valoración|Locus de control interno|Se desmorona una imagen valiosa de sí mismo. Una lista de síntomas no lo recogería.",
      "¿Cómo se ayuda a Isidro a rehacer su relato?|Explorar qué sigue siendo suyo|Animarle a olvidar el taller|Asegurarle que volverá a ser el de antes|Enseñar el oficio, si lo valora, devuelve continuidad entre el que era y el que es, sin borrar la pérdida.",
      "Un paciente cuenta que durante una parada cardiaca sintió paz y avanzó hacia una luz. ¿Qué respuesta es más adecuada?|Escuchar qué significó para él|Confirmarle que hay otra vida|Explicarle que fue una alucinación|No hace falta zanjar el debate: se escucha sin burlarse y sin confirmar interpretaciones.",
      "¿Qué aporta el concepto de Bury que no recoge bien el modelo de estrés y afrontamiento?|El cambio sobre quién es uno ahora|La valoración de cada demanda|Los recursos para hacer frente|El modelo de estrés explica cómo se valora cada demanda, pero se queda corto ante el cambio de identidad."
    ],
    inc: [
      "Sobre las reacciones al enfermar|Forman una lista de síntomas que deben aparecer|Pueden incluir cambios en la fe|La rumiación pertenece al ámbito cognitivo|Es un catálogo de respuestas posibles. Lo que orienta es el malestar, la duración y el impedimento."
    ],
    seq: [],
    cls: [
      "Ámbito de la reacción|Cognitivo: rumiación; búsqueda de una causa; dificultad para concentrarse|Conductual: retirada social; dependencia; necesidad de controlarlo todo|Espiritual: preguntas sobre el sentido; deseo de dejar un legado"
    ] },
  { t: "Cambiar hábitos sin culpar",
    tip: "Informar ayuda, pero no basta: suelen funcionar mejor una meta concreta, un plan «si… entonces…», el autorregistro, el entorno y la entrevista motivacional. El estudio de Alameda es un clásico que hay que leer con datos actuales, porque el alcohol «moderado» ya no se recomienda. La adherencia depende de cinco dimensiones según la OMS, no solo de la voluntad. No todo estilo de vida es una elección.",
    v: [
      "Estudio de Alameda=Belloc y Breslow relacionaron siete hábitos con una mejor salud",
      "Optimismo no realista=Creer que a uno le pasará menos que a los demás",
      "Creencias compensatorias=Pensar que un buen hábito borra uno malo",
      "Plan «si… entonces…»=Decidir de antemano qué hacer cuando surja un obstáculo concreto",
      "Autorregistro=Anotar lo que se hace, sin convertirlo en un examen",
      "Entrevista motivacional=Crear compromiso, acordar el foco, evocar razones propias y planificar",
      "Weinstein (1980)=Autor ligado al sesgo de sentirse menos vulnerable que el resto",
      "Dimensiones de la adherencia=Persona, enfermedad, tratamiento, sistema sanitario y situación socioeconómica"
    ],
    g: [
      "La OMS (2020) aconseja a los adultos fuerza ___ por semana, además de actividad aeróbica.|dos días|un día|cinco días",
      "La actividad moderada aconsejada por la OMS (2020) es de 150 a ___ minutos semanales.|300|200|450",
      "«Como hoy he cenado ensalada, me tomo dos copas» es una creencia ___.|compensatoria|optimista|motivacional",
      "Dejar las zapatillas a la vista es un cambio en el ___.|entorno|registro|compromiso",
      "Según la OMS, la adherencia depende de ___ dimensiones.|cinco|tres|siete"
    ],
    tf: [
      "Desayunar y no picar entre horas, hábitos del estudio de Alameda, no han mantenido un apoyo sólido.|V",
      "El consumo moderado de alcohol sigue recomendándose como hábito saludable.|F|Figuraba entre los siete hábitos de Alameda, pero ya no se recomienda.",
      "Quien no llega a los minutos de ejercicio recomendados puede empezar por menos.|V",
      "Quien no sigue el tratamiento es porque no quiere curarse.|F|Hay olvidos, miedo a efectos adversos y dificultades de organización. Es más útil preguntar por el obstáculo."
    ],
    q: [
      "Amparo quiere seguir su tratamiento, pero olvida a menudo la dosis de la noche. ¿Qué encaja mejor?|Un pastillero o una alarma|Una charla sobre sus creencias|Un aviso sobre los riesgos|Su falta de adherencia no es intencional. Hablar de creencias y temores ayuda a quien ha decidido no tomarlo.",
      "Un fumador dice: «A mí eso no me va a pasar, a otros sí». ¿Qué sesgo expresa?|Optimismo no realista|Creencia compensatoria|Locus de control interno|Weinstein (1980) lo describió: creer que a uno le pasará menos que a los demás.",
      "¿Cuál es un plan «si… entonces…» bien formulado?|«Si llueve, caminaré por el centro comercial»|«Caminaré tres veces por semana si puedo»|«Intentaré moverme más cuando haga buen tiempo»|Anticipa un obstáculo concreto y fija la respuesta.",
      "Una cuidadora con turnos de noche no cumple el plan de ejercicio. ¿Qué error hay que evitar?|Ignorar sus condiciones de vida|Preguntar por sus horarios|Reducir la meta inicial|Un plan que ignora los límites reales acaba culpando a quien menos margen tiene."
    ],
    inc: [
      "Sobre el cambio de hábitos tras un diagnóstico|Con buena información suele bastar|Una meta concreta ayuda más que una vaga|La depresión se asocia a peor adherencia|La información ayuda, pero no basta. Funcionan mejor las metas, los planes y los cambios del entorno."
    ],
    seq: [
      "Procesos de la entrevista motivacional|Crear compromiso>Acordar el foco>Evocar las razones propias>Planificar"
    ],
    cls: [] }
] }
);

// SAIMAP Psicología · Afrontamiento · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Entender y aliviar el dolor", cap: 3, pir: "alta", mods: [
  { t: "Qué es y cómo se clasifica",
    tip: "La IASP define el dolor como una experiencia sensorial y emocional desagradable, asociada a un daño real o potencial o parecida a la que se asocia a ese daño. No equivale a nocicepción y puede existir sin una lesión que lo explique. Por duración es agudo o crónico (más de tres meses), y por mecanismo, nociceptivo, neuropático o nociplástico. El término «dolor psicógeno» está en desuso.",
    v: [
      "Nocicepción=Actividad del sistema nervioso ante un estímulo dañino",
      "Dolor crónico=El que persiste o reaparece durante más de tres meses",
      "Dolor neuropático=El debido a lesión o enfermedad del sistema nervioso que procesa las sensaciones",
      "Dolor nociplástico=El debido a un procesamiento alterado, sin lesión clara que lo explique",
      "Umbral de dolor=Estímulo mínimo que ya se percibe como doloroso",
      "Tolerancia al dolor=Máximo que una persona está dispuesta a soportar",
      "Hiperalgesia=Sentir más dolor del esperable con algo que sí duele, como un pinchazo",
      "Dolor irruptivo=Exacerbación que aparece sobre un dolor de base controlado"
    ],
    g: [
      "El dolor nociceptivo ___ es más difuso y puede sentirse en otra zona del cuerpo.|visceral|somático|articular",
      "La fibromialgia es el ejemplo de dolor ___.|nociplástico|neuropático|nociceptivo",
      "Que duela el roce de la sábana es un ejemplo de ___.|alodinia|hiperalgesia|nocicepción",
      "La CIE-11 reconoce como problema de salud en sí mismo el dolor crónico ___.|primario|psicógeno|irruptivo",
      "El dolor agudo suele cumplir una función de ___ que el crónico ha perdido a menudo.|alarma|descarga|refuerzo"
    ],
    tf: [
      "Puede haber nocicepción sin dolor y dolor sin que se demuestre nocicepción.|V",
      "Una resonancia normal en alguien con dolor persistente indica que el origen es psicológico.|F|Indica que esa prueba no ve la causa, no que la persona exagere ni que el dolor nazca «de la mente».",
      "La tolerancia es el estímulo mínimo que se percibe como doloroso.|F|Ese es el umbral. La tolerancia es el máximo dolor que se está dispuesto a soportar.",
      "Una misma persona con cáncer puede tener a la vez dolor nociceptivo y neuropático.|V"
    ],
    q: [
      "Tomás tuvo un herpes zóster hace diez meses. La piel curó, pero no soporta el contacto de la camisa. ¿Cómo se describe su dolor?|Crónico, neuropático y con alodinia|Crónico, nociplástico y con hiperalgesia|Agudo, neuropático y con alodinia|Supera los tres meses, el virus afectó al nervio y duele un roce, que no debería doler.",
      "¿Qué parte de la definición de la IASP permite hablar de dolor sin lesión demostrada?|Que sea parecido al asociado a un daño|Que sea sensorial y también emocional|Que resulte siempre desagradable|La definición incluye experiencias parecidas a las del daño en los tejidos, sin exigir que ese daño se demuestre.",
      "Un pinchazo leve en la mano provoca a Inés un dolor muy superior al esperable. ¿Qué término corresponde?|Hiperalgesia|Alodinia|Nocicepción|El pinchazo ya es doloroso y duele más de lo esperable. En la alodinia, el estímulo no debería doler.",
      "Un paciente intubado no puede decir si le duele. ¿Qué se deduce de las notas de la IASP?|No poder hablar no excluye el dolor|Sin relato no puede hablarse de dolor|Solo cabe hablar de nocicepción|La falta de lenguaje no excluye el dolor. Importa también en bebés y en la demencia avanzada."
    ],
    inc: [
      "Sobre la clasificación del dolor|El nociceptivo somático se localiza peor que el visceral|El cólico es un ejemplo de dolor nociceptivo visceral|La neuropatía diabética causa un dolor neuropático|Es al revés: el somático suele localizarse bien y el visceral es más difuso."
    ],
    seq: [],
    cls: [
      "Mecanismo del dolor|Nociceptivo: esguince; cólico; daño en tejidos no nerviosos|Neuropático: neuropatía diabética; dolor tras un herpes zóster que afectó al nervio|Nociplástico: fibromialgia; procesamiento alterado sin lesión clara"
    ] },
  { t: "El dolor es más que daño",
    tip: "Daño y dolor se relacionan, pero no de forma proporcional. La teoría de la puerta (Melzack y Wall, 1965) mostró que la médula modula las señales, y Melzack y Casey (1968) distinguieron los componentes sensorial-discriminativo, motivacional-afectivo y cognitivo-evaluativo. Saunders añadió la idea de dolor total: física, psicológica, social y espiritual. Que influyan los factores psicológicos no hace imaginario el dolor.",
    v: [
      "Teoría de la puerta=Propuesta de 1965 según la cual la médula modula las señales dolorosas",
      "Neuromatriz=Red cerebral que genera la experiencia del dolor, incluso en un miembro amputado",
      "Componente sensorial-discriminativo=Dónde duele, cuánto y cómo",
      "Componente motivacional-afectivo=Lo desagradable que resulta y el impulso de escapar",
      "Componente cognitivo-evaluativo=Lo que el dolor significa para la persona",
      "Dolor total=Concepto de Saunders con dimensión física, psicológica, social y espiritual",
      "BPI=Inventario breve que recoge la interferencia en la vida",
      "PAINAD=Escala observacional para la demencia avanzada"
    ],
    g: [
      "En la teoría de la puerta, la modulación de las señales se sitúa en la ___.|médula|corteza|piel",
      "«Quema, oprime o pincha» describe el componente ___.|sensorial-discriminativo|motivacional-afectivo|cognitivo-evaluativo",
      "Para valorar la cualidad del dolor se emplea el cuestionario de ___.|McGill|Fordyce|Endicott",
      "La sensación de haber vivido solo para trabajar pertenece a la dimensión ___ del dolor total.|espiritual|social|física",
      "La escala TSK evalúa el ___.|miedo al movimiento|catastrofismo|grado de aceptación"
    ],
    tf: [
      "Los detalles anatómicos de la teoría de la puerta se han corregido, pero la idea de modulación sigue siendo válida.|V",
      "Temer que un dolor sea una metástasis corresponde al componente motivacional-afectivo.|F|El significado es el componente cognitivo-evaluativo. El motivacional-afectivo es lo desagradable y el impulso de escapar.",
      "En el dolor total, conviene resolver primero la dimensión física y dejar las otras para después.|F|Las cuatro dimensiones se atienden a la vez: ni subir la dosis ni hablar bastan por separado.",
      "Dos personas que puntúan un 6 en intensidad pueden tener grados de interferencia muy distintos.|V"
    ],
    q: [
      "Aurelio tiene metástasis óseas. La analgesia le alivia, pero le angustia la deuda que deja a su mujer. ¿Qué dimensión del dolor total queda por atender?|La social|La física|La espiritual|La preocupación por la situación en que queda la familia es social. La espiritual atañe al sentido de la vida.",
      "¿Qué aportó la neuromatriz (Melzack, 1999) frente a la teoría de la puerta?|Explicar el dolor de un miembro amputado|Describir el papel de las fibras nerviosas|Situar en la médula el control del dolor|Una red cerebral que genera la experiencia permite entender que duela una parte del cuerpo que ya no está.",
      "¿Qué mensaje explica mejor el papel de lo psicológico a una persona con dolor?|El miedo puede subir el volumen de un dolor real|El dolor se irá cuando desaparezca el miedo|Son los nervios los que producen ese dolor|Los factores psicológicos modulan el dolor, pero eso no lo hace imaginario ni lo reduce a «nervios».",
      "¿Qué instrumento evalúa el catastrofismo ante el dolor?|La PCS|La CPAQ|La TSK|La CPAQ mide la aceptación, y la TSK, el miedo al movimiento."
    ],
    inc: [
      "Sobre la evaluación del dolor|La escala numérica recoge la cualidad del dolor|Las escalas de caras se usan con niños|Un diario de actividad ayuda a valorar la conducta|La escala numérica mide la intensidad. La cualidad se explora con el cuestionario de McGill."
    ],
    seq: [],
    cls: [
      "Componentes del dolor de Melzack y Casey|Sensorial-discriminativo: localización; intensidad; cualidad de la sensación|Motivacional-afectivo: desagrado; impulso de escapar|Cognitivo-evaluativo: pensar «es la cicatriz»; pensar «ha vuelto el tumor»"
    ] },
  { t: "La trampa de evitar",
    tip: "Según el modelo de miedo-evitación (Vlaeyen y Linton, 2000), interpretar el dolor como señal de un daño grave lleva a temer, vigilarse y evitar, lo que favorece la discapacidad, el ánimo bajo y más dolor. El motor es el catastrofismo: rumiación, magnificación e indefensión. Las conductas de dolor son sensibles al refuerzo sin que eso signifique fingir. El modelo solo se aplica cuando la valoración sanitaria indica que moverse es seguro.",
    v: [
      "Modelo de miedo-evitación=Círculo de Vlaeyen y Linton que lleva del temor a la discapacidad",
      "Rumiación=«No puedo dejar de pensar en cuánto me duele»",
      "Magnificación=«Seguro que me quedo en una silla de ruedas»",
      "Indefensión=«No hay nada que pueda hacer»",
      "Conductas de dolor=Quejarse, cojear o tumbarse, sensibles a sus consecuencias",
      "Wilbert Fordyce=Autor que aplicó las ideas de refuerzo a quejas, cojera y reposo",
      "Crombez et al. (2012)=Añadieron el papel de las metas al círculo del temor",
      "Refuerzo negativo=Librarse de una tarea temida después de quejarse"
    ],
    g: [
      "El motor del círculo de miedo-evitación es el ___.|catastrofismo|sedentarismo|neuroticismo",
      "Si la atención de la familia aparece tras la queja y la aumenta, actúa como refuerzo ___.|positivo|negativo|vicario",
      "La actividad de quien tiene dolor crónico puede oscilar entre evitar y ___.|pasarse|fingir|descansar",
      "La salida del círculo pasa por las metas valiosas y la ___ gradual.|exposición|resignación|distracción",
      "Evitar el movimiento es sensato cuando hay una lesión ___.|reciente|antigua|curada"
    ],
    tf: [
      "Una conducta de dolor puede estar reforzada aunque el dolor sea completamente real.|V",
      "Como la atención refuerza las quejas, se recomienda a la familia que ignore a quien sufre.|F|Se trata de repartir la atención: interesarse también cuando pasea o cocina, y ayudar sin quitarle todo.",
      "El catastrofismo consiste en exagerar a propósito para lograr ayuda.|F|Es una respuesta comprensible y modificable a un dolor sin aclarar, no una exageración voluntaria.",
      "Buscar sin descanso una solución completa puede dejar en suspenso lo que la persona valora.|V"
    ],
    q: [
      "Rosa, con lumbalgia de un año y sin lesión que contraindique moverse, limpia toda la casa un día y pasa dos en la cama. ¿Qué mantiene el problema?|La oscilación entre evitar y pasarse|La falta de un reposo más prolongado|La simulación para obtener descanso|Tanto evitar como excederse mantienen el problema. El plan ayudaría a repartir el esfuerzo.",
      "Cada vez que Julián se queja, le dispensan de una tarea que teme, y las quejas aumentan. ¿Qué proceso actúa?|Refuerzo negativo|Refuerzo positivo|Aprendizaje vicario|La queja aumenta porque evita o retira algo aversivo. No implica que finja.",
      "¿En qué caso NO procede explicar el dolor con el modelo de miedo-evitación?|En un dolor nuevo con otros síntomas|En una lumbalgia estable ya estudiada|En un dolor crónico con miedo a moverse|Un dolor nuevo, que cambia o que trae otros síntomas necesita una consulta, no una explicación psicológica.",
      "«Cuando no me duela, volveré a ver a mis amigas». ¿Qué aportación ayuda a entender esta frase?|El papel de las metas, de Crombez|La teoría de la puerta, de Melzack|El dolor total, de Saunders|La persona intenta resolver el dolor y aplaza lo que valora, a veces durante años."
    ],
    inc: [
      "Sobre el modelo de miedo-evitación|Se aplica igual al dolor por cáncer|El ánimo bajo puede aumentar el dolor|Parte de cómo se interpreta el dolor|En el dolor por cáncer, reducir la actividad puede responder a un riesgo real, como el de fractura."
    ],
    seq: [
      "Círculo de miedo-evitación|Dolor>Catastrofismo>Miedo a moverse>Evitación>Discapacidad y ánimo bajo>Más dolor"
    ],
    cls: [
      "Componentes del catastrofismo|Rumiación: no poder dejar de pensar en el dolor; darle vueltas a cuánto duele|Magnificación: dar por hecho que se acabará en silla de ruedas; esperar lo peor de cada molestia|Indefensión: creer que nada puede hacerse; sentirse sin recursos ante el dolor"
    ] },
  { t: "Qué ofrece la psicología",
    tip: "El objetivo no es el «dolor cero», sino vivir mejor y con menos interferencia. La TCC es la terapia más estudiada, con beneficios medios pequeños o muy pequeños (Williams et al., 2020). La evidencia sobre ACT y atención plena es menos segura, y en la lumbalgia MBSR y TCC superan a la atención habitual sin superarse entre sí. Ningún tratamiento psicológico justifica dejar un dolor sin la analgesia necesaria.",
    v: [
      "Ritmo de actividad=Repartir esfuerzo y descanso según un plan, no según el dolor",
      "ACT=Terapia que hace sitio al dolor que no se puede quitar y actúa según lo que se valora",
      "MBSR=Programa de ocho semanas con exploración corporal, meditación y yoga suave",
      "Jon Kabat-Zinn=Creador del programa de reducción del estrés basado en la atención plena",
      "Terapia de reprocesamiento del dolor=Propone reinterpretarlo como señal cerebral que no indica daño",
      "Cherkin et al. (2016)=Ensayo que comparó MBSR, TCC y atención habitual en lumbalgia",
      "Williams et al. (2020)=Revisión Cochrane que halló beneficios pequeños de la TCC",
      "Opioides=Imprescindibles en paliativos y con balance cuidadoso en el dolor no oncológico"
    ],
    g: [
      "La meta razonable del tratamiento psicológico del dolor crónico es reducir la ___.|interferencia|sensibilidad|nocicepción",
      "La ACT busca aumentar la ___ psicológica.|flexibilidad|autosuficiencia|activación",
      "Al terminar el ensayo de Ashar et al. (2022), el dolor medio fue ___ con reprocesamiento que con placebo.|menor|igual|mayor",
      "El ritmo de actividad propone descansar según ___.|un plan|el dolor|el ánimo",
      "En la lumbalgia, si MBSR y TCC dan resultados parecidos, un buen criterio para elegir es la ___.|preferencia|edad|intensidad"
    ],
    tf: [
      "En Cherkin et al. (2016), más de la mitad de quienes recibieron MBSR o TCC no alcanzó la mejora relevante.|V",
      "La revisión de Williams et al. (2020) demostró que la ACT es ineficaz en el dolor crónico.|F|Con solo cinco estudios y evidencia de muy baja calidad, no se puede saber cuánto ayuda.",
      "Los beneficios medios de la TCC en el dolor crónico son pequeños, aunque algunas personas mejoran mucho.|V",
      "Los resultados del reprocesamiento del dolor pueden aplicarse ya al dolor oncológico.|F|Es el primer ensayo grande, en lumbalgia leve o moderada y con muestra seleccionada. No debe extrapolarse."
    ],
    q: [
      "Marina, con dolor crónico y autorización médica para moverse, teme conducir. ¿Qué plan se ajusta mejor a la TCC?|Conducir cinco minutos en días fijados|Conducir solo los días sin dolor|Conducir una hora desde el primer día|La exposición es gradual y sigue un plan, tanto en los días buenos como en los malos.",
      "¿Qué mostró el ensayo de Cherkin et al. (2016) en lumbalgia?|MBSR y TCC superaron a lo habitual|MBSR superó con claridad a la TCC|TCC superó con claridad al MBSR|Ambas terapias mejoraron a más personas que la atención habitual, sin diferencias entre ellas.",
      "¿Qué halló la revisión de Hilton et al. (2017) sobre atención plena y dolor crónico?|Una reducción pequeña, de baja calidad|Una reducción grande, de alta calidad|Una ausencia total de cambios en dolor|El efecto fue pequeño y la evidencia, de baja calidad, por lo que su lugar sigue en debate.",
      "Un paciente entiende que «aceptar» en ACT es resignarse. ¿Qué aclaración es correcta?|Es actuar según lo que valora, aun con dolor|Es dejar los tratamientos que no le curan|Es convencerse de que el dolor es mental|Aceptar es hacer sitio al dolor que no se puede quitar y seguir lo que importa, sin abandonar tratamientos."
    ],
    inc: [
      "Sobre el tratamiento psicológico del dolor crónico|Su objetivo principal es el dolor cero|Suele empezar con educación sobre el dolor|Puede incluir trabajo con el sueño|La meta es vivir mejor, con menos interferencia. Aclararlo al principio evita una decepción."
    ],
    seq: [],
    cls: [
      "Tratamientos psicológicos del dolor|TCC: ritmo de actividad; exposición gradual a movimientos temidos; trabajo con pensamientos catastrofistas|MBSR: exploración corporal; meditación sentada; yoga suave"
    ] }
] },
{ n: 10, t: "Perder a alguien", cap: 3, pir: "alta", mods: [
  { t: "El duelo que no es enfermedad",
    tip: "El duelo es la reacción a una pérdida significativa, la aflicción es el dolor que se siente y el luto es su expresión social. No es un trastorno: la mayoría de las personas se adapta con tiempo y apoyo, en oleadas y sin calendario fijo. Pueden darse alivio, ausencia de lágrimas o sensación de presencia. Muchas personas mantienen vínculos continuados sin negar la muerte.",
    v: [
      "Duelo=Reacción a una pérdida significativa",
      "Aflicción=Dolor que se siente tras una pérdida",
      "Luto=Expresión social de la pérdida, con ceremonias, ropa y costumbres",
      "Vínculos continuados=Relación interna con el fallecido que se transforma y puede mantenerse",
      "Duelo no autorizado=Pérdida que el entorno no reconoce ni permite expresar",
      "Kenneth Doka=Autor que en 1989 nombró las pérdidas sin permiso social",
      "Erich Lindemann=Pionero que en 1944 incluía desligarse del fallecido entre las tareas",
      "Duelo previo a la pérdida=Reacción que empieza antes de la muerte y no garantiza alivio posterior"
    ],
    g: [
      "La expresión social de la pérdida, con su ropa y sus ceremonias, se llama ___.|luto|duelo|apego",
      "El duelo habitual avanza en ___, sin un calendario fijo.|oleadas|etapas|línea recta",
      "Tras una enfermedad larga es frecuente sentir ___, que suele callarse por vergüenza.|alivio|euforia|envidia",
      "Klass, Silverman y Nickman (1996) describieron los vínculos ___.|continuados|interrumpidos|sustitutivos",
      "La incredulidad y la falta de concentración son manifestaciones ___ del duelo.|cognitivas|conductuales|afectivas"
    ],
    tf: [
      "Una persona puede estar en duelo sin mostrar un luto visible.|V",
      "No llorar tras la muerte de un familiar indica que el duelo va mal.|F|La falta de lágrimas no es una prueba de que algo vaya mal. Las formas de vivir el duelo varían mucho.",
      "Conservar un reloj del fallecido o hablarle ante una decisión no indica negación de la muerte.|V",
      "Empezar el duelo antes de la muerte adelanta trabajo y mejora la adaptación posterior.|F|En cuidadores, un duelo previo alto y poca preparación se asocian a peor adaptación (Treml et al., 2021)."
    ],
    q: [
      "Un mes después de enviudar, Matías oye un instante la voz de su marido. Sabe que ha muerto y teme estar perdiendo la cabeza. ¿Qué conviene decirle?|Que puede formar parte del duelo normal|Que apunta al inicio de una psicosis|Que indica que está negando la muerte|Sentir la presencia, oír o ver un instante al fallecido puede darse en un duelo normal, y saberlo tranquiliza.",
      "Nadie da el pésame a Irene por la muerte de su expareja. ¿Qué concepto describe su situación?|Duelo no autorizado|Duelo enmascarado|Duelo previo a la pérdida|Doka llamó así al duelo que no recibe permiso social. Nombrar la pérdida puede ser la primera ayuda.",
      "Tras semanas tranquilas, una canción devuelve a Pablo un dolor intenso. ¿Cómo se interpreta?|Como una oleada propia del duelo|Como una recaída en la depresión|Como un retroceso de fase|El duelo viene en oleadas que suelen ir espaciándose. No es una recaída ni un fracaso.",
      "¿Qué idea de Lindemann se ha revisado con los vínculos continuados?|La necesidad de desligarse del fallecido|La existencia de síntomas físicos en el duelo|La utilidad de las ceremonias de despedida|Hoy se admite que la relación puede transformarse y mantenerse, sin que eso suponga negar la muerte."
    ],
    inc: [
      "Sobre el duelo como respuesta esperable|El alivio revela que se quería menos al fallecido|La culpa y la rabia pueden formar parte de él|El luto cambia mucho entre culturas y familias|El alivio es frecuente tras una enfermedad larga y no mide el cariño."
    ],
    seq: [],
    cls: [
      "Manifestaciones del duelo por ámbito|Afectivo: añoranza; rabia; culpa|Cognitivo: incredulidad; pensamientos repetidos sobre la persona|Físico: opresión en el pecho; cansancio; apetito alterado"
    ] },
  { t: "De las fases a la oscilación",
    tip: "Las cinco fases de Kübler-Ross (1969) proceden de entrevistas con personas que iban a morir, no con dolientes. Stroebe, Schut y Boerner (2017) piden abandonar las fases como guía, porque carecen de base empírica sólida y pueden dañar. Worden propuso cuatro tareas activas y sin orden rígido, y el proceso dual (Stroebe y Schut, 1999) describe la oscilación entre pérdida y restauración.",
    v: [
      "Elisabeth Kübler-Ross=Psiquiatra que describió cinco fases a partir de personas que iban a morir",
      "Bowlby y Parkes=Secuencia de embotamiento, anhelo, desorganización y reorganización",
      "Tareas de Worden=Aceptar la realidad, elaborar el dolor, adaptarse y hallar una conexión duradera",
      "Proceso dual=Modelo de Stroebe y Schut que alterna entre dos focos",
      "Foco de pérdida=Llorar, recordar o mirar fotos",
      "Foco de restauración=Organizar la casa, aprender gestiones o conocer gente",
      "Oscilación=Acercarse al dolor y descansar de él",
      "Reconstrucción del significado=Rehacer el relato de la propia vida tras la pérdida, según Neimeyer"
    ],
    g: [
      "En los datos de Maciejewski et al. (2007), el afecto negativo dominante era ___.|el anhelo|la depresión|la ira",
      "La cuarta tarea de Worden es hallar una ___ duradera con el fallecido.|conexión|explicación|distancia",
      "Lo que distingue las tareas de las fases es que la persona participa de forma ___.|activa|pasiva|ordenada",
      "En la secuencia de Bowlby y Parkes, tras el embotamiento aparece el ___.|anhelo y búsqueda|desorden y desesperanza|enfado y negociación",
      "En el proceso dual, la clave es la ___ entre los dos focos.|oscilación|elección|sucesión"
    ],
    tf: [
      "Maciejewski et al. (2007) hallaron que la aceptación era alta desde el principio.|V",
      "Las tareas de Worden deben completarse en orden, y no se puede volver a una anterior.|F|No tienen un orden rígido y se pueden retomar. Tampoco son deberes con nota.",
      "Kübler-Ross formuló sus fases a partir de entrevistas con familiares en duelo.|F|Entrevistó a personas que iban a morir, no a quienes habían perdido a alguien.",
      "Buscar un sentido a la pérdida ayuda a algunas personas, pero no todas lo necesitan.|V"
    ],
    q: [
      "Tras la muerte de su hija, Clara necesita hablar de ella cada noche y Andrés se vuelca en reformar la casa. ¿Qué lectura ofrece el proceso dual?|Están en focos distintos del proceso|Él niega la pérdida y ella la acepta|Ella está una fase por detrás de él|Clara está en el foco de la pérdida y Andrés en el de la restauración. No implica que a él le duela menos.",
      "Un doliente se inquieta porque no ha sentido ira y cree que lo hace mal. ¿Qué respuesta se ajusta a la evidencia?|No hay un orden correcto de emociones|La ira aparecerá en los próximos meses|La ira está ahí, aunque no la reconozca|Las fases no son un recorrido obligatorio y pueden dañar a quien cree que debe cumplirlas.",
      "¿Qué objetan Stroebe, Schut y Boerner (2017) a las fases?|Que no sirven para decidir tratamientos|Que omiten la fase de reorganización|Que solo valen para muertes súbitas|Piden abandonarlas: carecen de base empírica sólida, no orientan el tratamiento y pueden dañar.",
      "Una viuda aprende a llevar las cuentas que siempre llevó su mujer. ¿Dónde lo sitúa el proceso dual?|En la restauración|En la pérdida|En la reorganización|La restauración recoge los cambios prácticos y los papeles nuevos. La reorganización es de Bowlby y Parkes."
    ],
    inc: [
      "Sobre los modelos del duelo|Las tareas de Worden exigen romper el vínculo|El proceso dual incluye descansar del dolor|Kübler-Ross animó a hablar con quien iba a morir|La cuarta tarea es, precisamente, hallar una conexión duradera mientras se sigue viviendo."
    ],
    seq: [
      "Secuencia histórica de Bowlby y Parkes, que no debe usarse como guía|Embotamiento>Anhelo y búsqueda>Desorganización y desesperanza>Reorganización"
    ],
    cls: [
      "Focos del proceso dual|Orientación a la pérdida: llorar; mirar fotos; visitar el cementerio|Orientación a la restauración: aprender a hacer la declaración de la renta; organizar la casa; conocer gente"
    ] },
  { t: "Cuando el duelo se atasca",
    tip: "En una minoría, el anhelo sigue muy intenso y bloquea la vida. El trastorno de duelo prolongado exige al menos 12 meses en adultos (6 en menores) en el DSM-5-TR y 6 meses en la CIE-11, siempre con deterioro y por encima de lo esperable en la cultura. El anhelo apunta a duelo prolongado, la anhedonia general a depresión y el miedo a TEPT. La ideación suicida se pregunta de forma directa y no espera plazos.",
    v: [
      "Anhelo=Deseo intenso de estar con el fallecido",
      "Plazo del DSM-5-TR en adultos=Doce meses desde la pérdida",
      "Plazo de la CIE-11=Seis meses desde la pérdida",
      "Núcleo de la depresión=Ánimo bajo y pérdida de interés generales, no centrados en la persona",
      "Núcleo del TEPT=Miedo ligado a la escena de la muerte",
      "Duelo retrasado o enmascarado=Etiquetas antiguas con poco apoyo empírico",
      "Muerte súbita o violenta=Circunstancia que aumenta el riesgo de que el duelo se atasque",
      "024=Línea española de atención a la conducta suicida"
    ],
    g: [
      "En menores, el DSM-5-TR exige al menos ___ meses para el duelo prolongado.|6|3|12",
      "El DSM-5-TR pide al menos ___ de los ocho síntomas añadidos.|tres|dos|cinco",
      "En el duelo prolongado, muchos recuerdos se ___, a diferencia de lo típico en el TEPT.|buscan|evitan|olvidan",
      "Las muestras ___ dan cifras más altas de duelo prolongado (Comtesse et al., 2024).|no probabilísticas|probabilísticas|de varios países",
      "Para el diagnóstico, la reacción debe superar lo esperable en la ___ de la persona.|cultura|familia|profesión"
    ],
    tf: [
      "La CIE-11 no fija un número mínimo de síntomas añadidos para el duelo prolongado.|V",
      "Estar triste a los catorce meses de una pérdida basta para diagnosticar duelo prolongado.|F|El plazo por sí solo no diagnostica: hacen falta el núcleo, los síntomas y un deterioro importante.",
      "Quien muestra poco malestar al principio suele estar guardando un duelo que aparecerá después.|F|Muchas personas simplemente se están adaptando. El duelo retrasado tiene poco apoyo empírico.",
      "Un duelo prolongado, una depresión y un TEPT pueden aparecer juntos.|V"
    ],
    q: [
      "Berta, de 45 años, lleva ocho meses con anhelo diario de su pareja, dolor intenso, gran deterioro y una reacción que excede lo esperable en su cultura. ¿Qué plazo cumple?|El de la CIE-11, no el del DSM-5-TR|El del DSM-5-TR, no el de la CIE-11|El de ambas clasificaciones|Supera los 6 meses de la CIE-11, pero no los 12 que el DSM-5-TR pide en adultos.",
      "Un año y medio después de un accidente mortal, a Óscar le domina el miedo ligado a la escena y evita los coches. ¿Hacia qué cuadro orienta esa pista?|Hacia un TEPT|Hacia un duelo prolongado|Hacia una depresión mayor|El miedo ligado a la escena apunta a TEPT. En el duelo prolongado predomina el anhelo.",
      "Tras perder a su mujer, Santiago dice que quiere «irse con ella». ¿Qué debe hacerse?|Preguntar directamente por el suicidio|Esperar a que cumpla el plazo clínico|Evitar el tema para no darle la idea|Puede ser añoranza o ideación suicida. Se pregunta con calma, y preguntar no induce la idea.",
      "¿Cómo se explica que las muestras no probabilísticas den más duelo prolongado?|Participa más quien está peor|Incluyen solo muertes violentas|Usan el plazo del DSM-5-TR|Es la explicación probable: quien se ofrece a un estudio sobre duelo puede estar peor, lo que infla la cifra."
    ],
    inc: [
      "Sobre los factores de riesgo del duelo prolongado|Permiten predecir qué persona lo tendrá|Incluyen la pérdida de un hijo o de la pareja|Incluyen el poco apoyo y los problemas económicos|Son factores de grupo: sirven para estar atentos, no para predecir un caso."
    ],
    seq: [],
    cls: [
      "Pista principal en el diagnóstico diferencial|Duelo prolongado: anhelo por la persona; nostalgia; recuerdos que se buscan|Depresión: ánimo bajo general; pérdida de interés por todo|TEPT: miedo ligado a la escena; recuerdos de la muerte vividos con temor"
    ] },
  { t: "Ayudar sin medicalizar",
    tip: "Ofrecer terapia a todas las personas en duelo aporta poco (Currier et al., 2008), así que se trabaja en tres niveles: apoyo para todos, acompañamiento para algunos y terapia específica para una minoría. El duelo prolongado mejora con esa terapia. En Shear et al. (2016), el citalopram no mejoró el duelo, pero añadido a la terapia sí alivió los síntomas depresivos. A los niños se les dice «ha muerto», sin eufemismos.",
    v: [
      "Primer nivel de ayuda=Información, compañía y apoyo práctico para todos",
      "Segundo nivel de ayuda=Grupos o voluntariado si hay más riesgo o poco apoyo",
      "Tercer nivel de ayuda=Terapia específica para la minoría con duelo prolongado",
      "Conversación imaginaria=Recurso de la terapia específica en el que se habla con el fallecido",
      "Irreversibilidad=Comprender que de la muerte no se vuelve",
      "Universalidad=Comprender que todos los seres vivos mueren",
      "Shear et al. (2016)=Ensayo que combinó terapia del duelo, citalopram y placebo",
      "Currier et al. (2008)=Revisión que halló poco efecto al intervenir sin seleccionar"
    ],
    g: [
      "En Shear et al. (2016), la diferencia en la respuesta del duelo la marcó la ___.|terapia|medicación|edad",
      "En Johannsen et al. (2019), el efecto fue mayor en formato ___.|individual|grupal|digital",
      "A un niño pequeño se le dice que el abuelo «___».|ha muerto|se ha dormido|se ha ido",
      "La terapia del duelo prolongado incluye un acercamiento ___ a lo que se evita.|gradual|inmediato|opcional",
      "El antidepresivo puede tener su lugar en el doliente si hay ___.|una depresión|mucho anhelo|una pérdida súbita"
    ],
    tf: [
      "Las intervenciones dirigidas a dolientes con dificultades marcadas se acercan a la eficacia de otras psicoterapias.|V",
      "En Shear et al. (2016), el citalopram solo superó de forma significativa al placebo.|F|Su porcentaje de respuesta era más alto, pero la diferencia con el placebo no fue significativa.",
      "Que una niña de cinco años pregunte si el abuelo muerto vendrá a su cumpleaños indica negación.|F|El concepto de muerte se construye poco a poco. Quizá aún no comprende que es irreversible.",
      "A los niños conviene ofrecerles la despedida, explicarles qué verán y dejar que decidan.|V"
    ],
    q: [
      "Dos meses después de perder a su padre, Carla está triste, trabaja y tiene amigos que la acompañan. ¿Qué ayuda corresponde según los tres niveles?|Información, compañía y apoyo práctico|Terapia específica para el duelo prolongado|Citalopram combinado con terapia|Es un duelo esperable y con apoyo: basta el primer nivel, sin convertir la tristeza en enfermedad.",
      "¿Qué efecto tuvo añadir citalopram a la terapia del duelo en Shear et al. (2016)?|Alivió la depresión, no el duelo|Alivió el duelo, no la depresión|Alivió el duelo y la depresión|La respuesta del duelo fue parecida con y sin fármaco, pero mejoraron los síntomas depresivos.",
      "¿Qué frase acompaña mejor a alguien que acaba de perder a su hermana?|«No sé qué decirte, pero estoy aquí»|«Al menos no sufrió, piensa en eso»|«Ahora tienes que ser fuerte»|Es honesta y ofrece presencia. Las otras restan valor al dolor o imponen una forma de llevarlo.",
      "¿Qué patrón se repite en los estudios de terapia del duelo con niños y con adultos?|Ayuda más si se selecciona a quien lo necesita|Ayuda más si se ofrece a todos por igual|Ayuda más si se retrasa hasta pasado un año|En ambos casos los efectos generales son escasos y mejoran al elegir a quien lo necesita."
    ],
    inc: [
      "Sobre la ayuda en el duelo|No medicalizar consiste en no intervenir nunca|Llamar también al tercer mes suele ayudar|El duelo prolongado mejora con terapia específica|Significa no tratar como enfermedad la tristeza esperable, sin dejar sola a la persona cuyo duelo se atasca."
    ],
    seq: [],
    cls: [
      "Hablar de la muerte con un niño|Conviene: decir «ha muerto»; mantener rutinas; aclarar que no fue culpa suya|No conviene: decir «se ha dormido»; decir «se ha ido de viaje»; decidir por él si se despide"
    ] }
] },
{ n: 11, t: "Estar ingresado", cap: 4, pir: "media", mods: [
  { t: "Convertirse en paciente",
    tip: "El ingreso añade estresores propios: pérdida de control, de intimidad y de rol, entorno extraño y separación. Taylor (1979) describió al «buen paciente», cuya pasividad puede ocultar miedo o indefensión, y al «mal paciente», cuya queja puede ser un intento de recuperar control. Las etiquetas reflejan la comodidad del personal. Ayuda ofrecer elecciones reales y explorar qué significa ese ingreso para esa persona.",
    v: [
      "«Buen paciente»=Etiqueta para quien obedece, no pregunta y no molesta",
      "«Mal paciente»=Etiqueta para quien protesta, exige y discute las normas",
      "Pérdida de control=Otros deciden cuándo se come, se duerme o se hace una prueba",
      "Pérdida de rol=Quien cuidaba, trabajaba o decidía pasa a ser atendido",
      "Pérdida de intimidad=Se comparte habitación y el cuerpo se expone ante desconocidos",
      "Entorno extraño=Ruido, luces, sueño interrumpido y palabras que no se entienden",
      "Elección real=Opción pequeña pero posible, como en qué brazo poner la vía",
      "Elección falsa=Preguntar «¿le parece que le pinchemos?» cuando no hay alternativa"
    ],
    g: [
      "La pasividad del «buen paciente» puede esconder miedo o ___.|indefensión|satisfacción|autosuficiencia",
      "Las etiquetas de buen y mal paciente reflejan la comodidad del ___.|personal|enfermo|familiar",
      "De quien nunca pide nada suele pensarse, deprisa, que lo lleva muy ___.|bien|mal|solo",
      "Ofrecer una elección sin alternativa real produce el efecto ___.|contrario|deseado|placebo",
      "Que la familia, la casa y las rutinas queden fuera es el estresor de ___.|separación|rol|intimidad"
    ],
    tf: [
      "Un paciente pasivo puede llegar a no avisar de un dolor nuevo.|V",
      "Según Taylor, el «mal paciente» es quien tiene peor ajuste a la enfermedad.|F|La etiqueta refleja la incomodidad del personal. Su queja puede ser un intento de recuperar control.",
      "Entender qué hay detrás de una protesta implica aceptar también los insultos al personal.|F|Un insulto necesita un límite. Averiguar qué hay detrás no es dar la razón a todo el mundo.",
      "Para algunas personas, el ingreso puede suponer un alivio o un lugar seguro.|V"
    ],
    q: [
      "Ramiro discute cada norma de la planta y el equipo lo llama «conflictivo». Siguiendo a Taylor (1979), ¿qué hipótesis conviene explorar?|Que intenta recuperar control|Que rechaza cualquier tratamiento|Que tiene un rasgo hostil estable|La protesta puede responder a la pérdida de control que impone el hospital.",
      "Una paciente se niega a una resonancia. ¿Qué pregunta resulta más útil?|¿Qué teme que ocurra?|¿Por qué no colabora?|¿Quién la ha convencido?|Explorar el temor evita la lectura rápida de «no colabora» y permite responder a lo que le preocupa.",
      "¿Cuál es una elección real para una persona ingresada?|Ducharse antes o después de la visita|Decir si le parece bien una prueba ya fijada|Votar qué normas de planta se cumplen|Es pequeña, pero depende de verdad de ella. Preguntar lo que ya está decidido es una elección falsa.",
      "Antes de suponer que un paciente está angustiado por el ingreso, ¿qué propone el temario?|Explorar qué significa para él|Aplicar una sesión de relajación|Informar primero a su familia|El mismo ingreso puede ser alivio, lugar seguro o amenaza según la persona."
    ],
    inc: [
      "Sobre la experiencia de ingresar|La ausencia de quejas prueba un buen ajuste|Quien acompaña también necesita atención|La enfermedad y el ingreso suman estresores|El silencio puede reflejar miedo, indefensión, depresión o un delirium hipoactivo."
    ],
    seq: [],
    cls: [
      "Estresores del ingreso|Pérdida de control: otros fijan la hora de comer; otros deciden cuándo se duerme|Pérdida de intimidad: compartir habitación; exponer el cuerpo ante desconocidos|Pérdida de rol: dejar de cuidar a los hijos; dejar de dirigir el negocio"
    ] },
  { t: "Cirugía y cuidados intensivos",
    tip: "La ansiedad alta antes de operarse se asocia a más dolor y peor recuperación, sin que la cadena causal esté cerrada. La preparación combina información de procedimiento (qué pasará), sensorial (qué se notará), instrucciones de conducta y estrategias cognitivas. El delirium es brusco, fluctuante y con inatención, y obliga a buscar una causa médica. Su forma hipoactiva se confunde con tristeza.",
    v: [
      "Información de procedimiento=Qué va a pasar, en qué orden y quién estará",
      "Información sensorial=Lo que la persona va a notar, como frío o sequedad de boca",
      "Instrucciones de conducta=Cómo toser, girarse o levantarse después de operarse",
      "Delirium=Alteración brusca y fluctuante de la atención y la conciencia, de causa orgánica",
      "Delirium hipoactivo=Forma con quietud y somnolencia que se confunde con tristeza",
      "Síndrome poscuidados intensivos=Secuelas físicas, cognitivas y emocionales tras la UCI",
      "Powell et al. (2016)=Revisión de la preparación quirúrgica, con evidencia de baja calidad",
      "Reme et al. (2026)=Ensayo de hipnosis breve antes de operar un cáncer de mama"
    ],
    g: [
      "«Primero irá al quirófano y allí estará la anestesista» es información de ___.|procedimiento|conducta|tipo sensorial",
      "En el ensayo de Reme et al. (2026), la hipnosis se comparó con una sesión de ___.|mindfulness|relajación|información",
      "Tener demencia ___ el riesgo de delirium.|aumenta|reduce|no altera",
      "La ansiedad alta antes de operarse se ___ peor recuperación.|asocia a|confunde con|explica por",
      "Para prevenir el delirium se procura la ___ sedación posible.|menor|mayor|más larga"
    ],
    tf: [
      "Está demostrado que la ansiedad empeora la recuperación quirúrgica porque «bajan las defensas».|F|Hay asociación, pero esa cadena causal no está cerrada. También cuentan la gravedad y el estado previo.",
      "Delirium, demencia y depresión pueden coexistir en una misma persona.|V",
      "La hipnosis breve de Reme et al. (2026) redujo el dolor y las náuseas tras la cirugía.|F|Mejoró la fatiga y el malestar emocional, pero no hubo diferencias en dolor, náuseas ni molestias.",
      "Tener a la vista un reloj y llevar puestas las gafas ayuda a prevenir el delirium.|V"
    ],
    q: [
      "Celso, de 82 años, conversaba con normalidad ayer. Hoy no sigue una frase, mejora y empeora por horas y ve insectos. ¿Qué es lo primero?|Avisar al equipo para buscar la causa|Pedir una valoración de la memoria|Iniciar apoyo por una posible depresión|El inicio brusco, la fluctuación y la inatención orientan a delirium, que exige buscar la causa con rapidez.",
      "«Sentirá tirantez en la herida y la boca seca». ¿Qué componente de la preparación es?|Información sensorial|Información de procedimiento|Instrucción de conducta|Describe lo que se notará. La de procedimiento diría qué va a pasar y en qué orden.",
      "Tras una operación, una paciente está quieta y somnolienta desde anoche, y pierde el hilo al hablar. ¿Qué cuadro no debe pasarse por alto?|Un delirium hipoactivo|Una depresión mayor|Un trastorno de adaptación|El cambio brusco con inatención orienta a delirium, aunque la quietud parezca tristeza.",
      "¿Cómo se resume la evidencia sobre preparación psicológica a la cirugía (Powell et al., 2016)?|Hay mejoras, con baja calidad|Hay mejoras, con alta calidad|No hay mejoras tras operarse|Se encontraron mejoras tras la operación, pero la calidad de la evidencia es baja."
    ],
    inc: [
      "Sobre el delirium|Es una forma de psicosis propia de la edad|Puede deberse a un fármaco o a una abstinencia|Se caracteriza por fluctuar a lo largo del día|No es una psicosis ni «cosas de la edad», sino la señal de una causa orgánica que hay que buscar."
    ],
    seq: [],
    cls: [
      "Ingredientes de la preparación a la cirugía|Información de procedimiento: orden de los pasos; quién estará presente|Información sensorial: frío en el quirófano; tirantez en la herida|Instrucciones de conducta: cómo toser; cómo levantarse"
    ] },
  { t: "Niños en el hospital",
    tip: "El significado del ingreso cambia con la edad: a los dos años pesa la separación, a los cinco puede vivirse como castigo y a los doce importan el cuerpo y los amigos. Robertson y Bowlby describieron protesta, desesperanza y desapego en separaciones prolongadas, sin que eso prediga daño tras un ingreso corto y acompañado. Ante las agujas ayudan la distracción y la hipnosis, y la información sola no basta (Birnie et al., 2018).",
    v: [
      "Protesta=El niño separado llora y busca a su figura de cuidado",
      "Desesperanza=El niño separado se apaga",
      "Desapego=El niño parece adaptado, pero se muestra distante en el reencuentro",
      "Carta Europea de 1986=Recoge el derecho del niño ingresado a estar con sus padres",
      "Modelado=Aprender a afrontar un procedimiento viendo cómo lo hace otra persona",
      "Melamed y Siegel (1975)=Usaron una película de un niño que manejaba su miedo a operarse",
      "Juego médico=Poner una venda a un muñeco para entender y ensayar",
      "Birnie et al. (2018)=Revisión sobre dolor y malestar infantil ante las agujas"
    ],
    g: [
      "A los dos años, lo más amenazante del ingreso suele ser la ___.|separación|información|culpa",
      "Creer que le pinchan por haberse portado mal es típico de un niño de unos ___ años.|cinco|dos|doce",
      "En Chen et al. (2025) destacó la presencia de los padres combinada con ___.|videojuegos|música|payasos",
      "Decir «notarás un pellizco y contaremos hasta cinco» es información breve y ___.|verdadera|abstracta|engañosa",
      "En la revisión de Lopes-Júnior et al. (2020), los payasos se asociaron a menos ___.|ansiedad|dolor crónico|fiebre"
    ],
    tf: [
      "Lo que se tomaba por calma en los niños separados podía ser desapego.|V",
      "Un ingreso corto y acompañado deja en el niño el daño que describieron Robertson y Bowlby.|F|Sus observaciones se refieren a separaciones prolongadas y sin un sustituto afectivo.",
      "Explicar bien el pinchazo basta para reducir el dolor del niño, según Birnie et al. (2018).|F|La información sola no lo redujo. Sí ayudaron la distracción, la hipnosis, la TCC combinada y la respiración.",
      "Preparar a los padres forma parte de la preparación del niño.|V"
    ],
    q: [
      "Van a poner una vía a Vega, de seis años. ¿Qué plan se apoya mejor en Birnie et al. (2018)?|Distraerla mientras se la ponen|Darle solo un folleto con los pasos|Decirle que no va a doler nada|La distracción reduce el dolor o el malestar. La información sola no basta, y además debe ser verdadera.",
      "Un niño operado ve antes una película en la que otro pasa por lo mismo y controla su miedo. ¿Qué técnica es?|Modelado|Autoinstrucciones|Juego médico|Aprende observando a otro, como en el trabajo de Melamed y Siegel (1975).",
      "Unos payasos llegan a la habitación y Unai dice que no quiere verlos. ¿Qué procede?|Respetar su negativa|Entrar solo un momento|Pedir permiso a sus padres|A algunos niños les asustan, y puede ser una de las pocas decisiones que ese día dependen de él.",
      "Nadie ha explicado a Lía, de siete años, por qué está ingresado su hermano. ¿Qué riesgo señala el temario?|Que imagine algo peor o se culpe|Que desarrolle un desapego duradero|Que olvide el vínculo con su hermano|Una explicación ajustada a su edad y una videollamada alivian más que un «no te preocupes»."
    ],
    inc: [
      "Sobre la hospitalización infantil|El familiar es una visita que ha de limitarse|El aula hospitalaria mantiene la vida normal|A los doce años preocupa más la intimidad|El familiar forma parte del cuidado, y su compañía es un derecho recogido en la Carta Europea."
    ],
    seq: [
      "Reacciones del niño pequeño a una separación prolongada|Protesta>Desesperanza>Desapego"
    ],
    cls: [
      "Medidas ante las agujas según Birnie et al. (2018)|Reducen el dolor o el malestar: distracción; hipnosis; TCC combinada; respiración|No basta por sí sola: información sobre el pinchazo; explicación de los pasos"
    ] },
  { t: "Un hospital más humano",
    tip: "Humanizar es organizar la atención para que la persona conserve su dignidad, entienda lo que pasa y no esté sola si no quiere. La visita flexible en la UCI no redujo el delirium (Rosa et al., 2019), pero se asoció a menos síntomas postraumáticos en familiares. Los diarios de UCI muestran menos depresión y estrés postraumático en pacientes, con sesgos y sin beneficio claro para la familia. El alta también debe prepararse.",
    v: [
      "Humanizar=Organizar la atención para conservar dignidad, comprensión y compañía",
      "Visita flexible=Medida que amplía el acompañamiento en la UCI",
      "Diario de UCI=Relato de lo ocurrido durante la sedación, para leerlo después",
      "Rosa et al. (2019)=Ensayo que comparó dos regímenes de acompañamiento en la UCI",
      "De Souza et al. (2024)=Estudiaron a los familiares un año después de la UCI",
      "Huang et al. (2024)=Revisión de once estudios sobre relatos escritos para el paciente sedado",
      "Panel de dibujos=Sistema para comunicarse sin voz",
      "Agrupar tareas nocturnas=Medida para no despertar a la persona cada hora"
    ],
    g: [
      "La visita flexible se asoció a menos síntomas ___ en los familiares al cabo de un año.|postraumáticos|depresivos|de ansiedad alta",
      "Los diarios de UCI no han mostrado beneficios en ___.|los familiares|los pacientes|la depresión",
      "Para acordar qué familiar recibirá las noticias hace falta el permiso del ___.|paciente|médico|juez",
      "Tras el alta, una ___ a los pocos días permite detectar dudas.|llamada|analítica|radiografía",
      "Los estudios sobre diarios de UCI piden cautela porque tienen ___.|sesgos|pocos autores|resultados nulos"
    ],
    tf: [
      "Permitir más horas de visita en la UCI redujo el delirium en el ensayo de Rosa et al. (2019).|F|Cabía esperarlo, pero no ocurrió. El beneficio se vio en los síntomas postraumáticos de los familiares.",
      "El acompañamiento de los suyos tiene valor para muchas personas aunque no mejore un resultado clínico.|V",
      "Todo paciente que ha pasado por la UCI debería leer su diario.|F|Nadie está obligado a leer el suyo. Puede ayudar a llenar huecos, pero es una elección.",
      "El alta puede asustar porque en casa no hay timbre ni monitor.|V"
    ],
    q: [
      "Un equipo quiere implantar la visita flexible y pregunta qué puede prometer. ¿Qué respuesta es más ajustada?|Que puede aliviar a los familiares|Que evitará el delirium de los pacientes|Que reducirá la ansiedad de todos|Los familiares tuvieron menos síntomas postraumáticos. No cambió el delirium ni hubo diferencias en ansiedad.",
      "Según Huang et al. (2024), ¿qué resultado se asoció a los diarios de UCI en pacientes?|Menos depresión y estrés postraumático|Menos ansiedad y menos delirium|Menos dolor y menos insomnio|No se halló menos ansiedad en los pacientes ni beneficios en los familiares.",
      "¿Qué tenían en común los ensayos de diarios con buen resultado en Brandao Barreto et al. (2022)?|Se leían con un profesional|Los escribía solo la familia|Se entregaban antes del alta|Los escribía el personal, se entregaban tras el alta y se leían con un profesional. Es una pista, no una prueba.",
      "Don Ernesto se va mañana a casa tras un ingreso largo. ¿Qué debe saber antes de salir?|Qué señales vigilar y a quién llamar|Qué porcentaje de pacientes reingresa|Qué opinó cada especialista del caso|También qué tratamiento sigue y qué actividad puede retomar. El alta forma parte de la humanización."
    ],
    inc: [
      "Sobre la humanización del hospital|Una buena intención garantiza un buen resultado|Disponer de intérprete forma parte de ella|Cuidar al personal también contribuye|Conviene medir si los cambios sirven, como mostró la visita flexible con el delirium."
    ],
    seq: [],
    cls: [
      "Qué se sabe de las medidas|Hallazgo favorable: menos estrés postraumático en familiares con visita flexible; menos depresión en pacientes con diario de UCI; menos ansiedad infantil con payasos|No conviene prometerlo: que la visita flexible evite el delirium; que el diario alivie a la familia; que los payasos gusten a todos los niños"
    ] }
] },
{ n: 12, t: "Vivir bien con limitaciones", cap: 4, pir: "alta", mods: [
  { t: "Medir cómo se vive",
    tip: "La calidad de vida relacionada con la salud es la valoración subjetiva y multidimensional que hace la propia persona, distinta del estado funcional y de la gravedad médica. La paradoja de la discapacidad y el cambio de respuesta explican que alguien valore bien su vida pese a sus limitaciones. Los instrumentos genéricos (SF-36, EQ-5D, WHOQOL-BREF) comparan enfermedades, y los específicos (EORTC QLQ-C30, MLHFQ, SGRQ) detectan mejor cambios concretos.",
    v: [
      "CVRS=Valoración que hace la propia persona de cómo influye su salud en su vida",
      "Estado funcional=Lo que alguien puede hacer",
      "Paradoja de la discapacidad=Valorar bien la propia vida pese a limitaciones graves",
      "Cambio de respuesta=Variación de los estándares, los valores o el significado con que uno se evalúa",
      "SF-36=Cuestionario genérico de ocho dimensiones",
      "EQ-5D=Cuestionario genérico que resume cinco dimensiones",
      "EORTC QLQ-C30=Cuestionario específico de cáncer",
      "SGRQ=Cuestionario específico de enfermedad respiratoria"
    ],
    g: [
      "Para comparar el impacto de la artritis y el de la diabetes hace falta un instrumento ___.|genérico|específico|diagnóstico",
      "Los estándares internos indican qué cuenta para alguien como ___.|«un buen día»|«un buen médico»|«una buena prueba»",
      "El MLHFQ valora el impacto de la insuficiencia ___.|cardiaca|renal|respiratoria",
      "Ante una discapacidad grave, la mirada de fuera imagina la ___ y no ve lo que queda.|pérdida|mejoría|simulación",
      "Para saber si un tratamiento alivia la disnea, un cuestionario específico suele ser más ___.|sensible|general|breve"
    ],
    tf: [
      "La familia y los profesionales pueden equivocarse al estimar la calidad de vida del paciente.|V",
      "A mayor gravedad médica, peor calidad de vida: basta la primera para conocer la segunda.|F|Se relacionan, pero no se sustituyen. La calidad de vida la informa la propia persona.",
      "Con el cambio de respuesta, la misma puntuación puede no significar lo mismo en dos momentos.|V",
      "La paradoja de la discapacidad demuestra que los apoyos son innecesarios.|F|Valorar bien la propia vida no significa que todo esté resuelto ni que sobren los apoyos."
    ],
    q: [
      "Lourdes camina menos que hace un año, pero ahora puntúa su energía más alto. ¿Qué explicación propone el temario?|Han cambiado sus estándares internos|Está ocultando su empeoramiento|El cuestionario carece de validez|Es el cambio de respuesta: varía la regla con la que se mide. No miente.",
      "Un equipo quiere comparar la calidad de vida en asma, psoriasis y diabetes. ¿Qué instrumento elige?|El SF-36|El SGRQ|El MLHFQ|El SF-36 es genérico. El SGRQ es respiratorio y el MLHFQ, cardiaco.",
      "¿Cuál de estas dimensiones recoge el EQ-5D?|El autocuidado|La vitalidad|El rol emocional|Incluye movilidad, autocuidado, actividades cotidianas, dolor o malestar y ansiedad o depresión. Las otras son del SF-36.",
      "¿Qué tiene en cuenta la OMS al entender la calidad de vida, como refleja el WHOQOL-BREF?|La cultura, los valores y las metas|La esperanza de vida y la gravedad|El coste y la duración del tratamiento|La OMS la entiende en relación con la cultura, los valores y las metas de cada persona."
    ],
    inc: [
      "Sobre la calidad de vida relacionada con la salud|La informa mejor el profesional que la persona|Abarca lo físico, lo psicológico y lo social|Un cuestionario abre la conversación, no la cierra|Es subjetiva: la informa quien la vive."
    ],
    seq: [],
    cls: [
      "Tipo de instrumento|Genérico: SF-36; EQ-5D; WHOQOL-BREF|Específico: EORTC QLQ-C30; FACT; MLHFQ; SGRQ"
    ] },
  { t: "Reconocer la depresión en la enfermedad física",
    tip: "Los síntomas somáticos confunden en los dos sentidos, así que pesan más los cognitivos y afectivos: pérdida de interés, desesperanza, inutilidad, culpa o ideas de muerte. La HADS se diseñó sin ítems somáticos y es un cribado, no un diagnóstico. La mayoría de las personas con una enfermedad grave no tiene depresión, pero sí una minoría importante. Preguntar por el suicidio no lo provoca.",
    v: [
      "HADS=Cribado de 14 ítems, 7 de ansiedad y 7 de depresión, sin síntomas somáticos",
      "PHQ-9=Cuestionario que sí incluye sueño, energía y apetito",
      "Enfoque inclusivo=Cuenta todos los síntomas, sea cual sea su origen",
      "Enfoque etiológico=Cuenta solo los síntomas que no se deben a la enfermedad",
      "Enfoque sustitutivo=Cambia los síntomas somáticos por otros psicológicos, según Endicott",
      "Enfoque excluyente=Elimina los síntomas que más confunden",
      "Desmoralización=Pérdida de sentido y desesperanza con disfrute conservado, según Kissane",
      "Atención colaborativa=Modelo integrado que mejoró a la vez ánimo y diabetes o cardiopatía"
    ],
    g: [
      "El enfoque ___ detecta más casos, pero produce más falsas alarmas.|inclusivo|excluyente|sustitutivo",
      "En la desmoralización se conserva la capacidad de ___.|disfrute|concentración|esperanza",
      "El trastorno de adaptación aparece en los ___ meses siguientes al estresor, según el DSM-5-TR.|tres|seis|doce",
      "Entre los fármacos que pueden causar síntomas depresivos están los ___.|corticoides|laxantes|antiácidos",
      "La depresión mayor exige síntomas durante al menos ___.|dos semanas|un mes|tres meses"
    ],
    tf: [
      "La mayoría de las personas con una enfermedad grave no tiene una depresión.|V",
      "Una puntuación alta en la HADS permite diagnosticar una depresión sin entrevista.|F|Es un cribado: señala a quién hay que entrevistar, pero no diagnostica.",
      "Preguntar de forma directa por el suicidio puede provocar la idea.|F|Preguntar no lo provoca. Se hace con claridad, por ejemplo, «¿Ha pensado en quitarse la vida?».",
      "Aceptar la muerte no es lo mismo que desearla o planearla.|V"
    ],
    q: [
      "Tres pacientes reciben quimioterapia. ¿Qué relato orienta más hacia una depresión?|«Nada me interesa y me siento inútil»|«Tras cada ciclo apenas tengo hambre»|«Subo la escalera y me canso mucho»|El desinterés y la inutilidad pesan más que la fatiga o el apetito, que pueden deberse al tratamiento.",
      "Desde que recibió un diagnóstico hace un mes, Hugo está triste y preocupado, sin cumplir criterios de otro trastorno. ¿Qué cuadro encaja mejor?|Un trastorno de adaptación|Una depresión mayor|Un delirium hipoactivo|Aparece en los 3 meses siguientes al estresor y no cumple criterios de otro trastorno.",
      "Elvira ha perdido el sentido de su vida y no tiene esperanza, pero disfruta de la visita de sus nietos. ¿Qué concepto lo describe mejor?|Desmoralización|Depresión mayor|Trastorno de adaptación|La capacidad de disfrute conservada distingue la desmoralización. Se debate si es un cuadro aparte.",
      "¿Por qué la HADS resulta útil en pacientes con enfermedad física?|Porque prescinde de los ítems somáticos|Porque da más peso al sueño y al apetito|Porque sustituye a la entrevista clínica|Evita los síntomas que pueden deberse a la enfermedad. Sueño, energía y apetito están en el PHQ-9."
    ],
    inc: [
      "Sobre la depresión en la enfermedad física|Es una consecuencia normal de enfermar|Se trata mejor integrada en la atención médica|Puede pasar inadvertida por el cansancio|La tristeza es esperable, pero la depresión afecta a una minoría y se puede tratar."
    ],
    seq: [
      "Tratamiento por escalones, de menor a mayor intensidad|Información y apoyo para todos>Intervención breve si hay malestar>Psicoterapia o fármacos si hay un trastorno>Atención especializada en los casos graves"
    ],
    cls: [
      "Síntomas al valorar una depresión en un enfermo físico|Orientan más: pérdida de interés; culpa excesiva; desesperanza; ideas de suicidio|Confunden más: cansancio; insomnio; falta de apetito"
    ] },
  { t: "Cuando la ansiedad se suma",
    tip: "La ansiedad ante la enfermedad tiene una función, y se vuelve clínica por su intensidad, duración, proporción e interferencia. Lang distinguió tres sistemas de respuesta, cognitivo, fisiológico y motor, que no siempre van a la par. Antes de atribuir los síntomas a la ansiedad hay que descartar causas físicas. En la enfermedad, el riesgo puede ser real, así que no se promete que nada pasará.",
    v: [
      "Respuesta cognitiva=«Seguro que ha vuelto» o no poder pensar en otra cosa",
      "Respuesta fisiológica=Palpitaciones, sudor, tensión muscular o respiración rápida",
      "Respuesta motora=Evitar, escapar, comprobar o pedir confirmación",
      "Lang=Autor de la propuesta de los tres sistemas de respuesta",
      "Proporción=Criterio que compara la alarma con el riesgo real",
      "Interferencia=Criterio que mira si impide dormir, trabajar o tratarse",
      "Embolia pulmonar=Urgencia médica cuyo ahogo puede parecer ansiedad",
      "Ansiedad adaptativa=Molesta, pero manejable, y cede al pasar el momento"
    ],
    g: [
      "Decir que se está tranquilo y anular revisiones muestra que los tres sistemas de Lang pueden ___.|no coincidir|no cambiar|no existir",
      "Que la ansiedad persista entre un momento y otro atañe al criterio de ___.|duración|proporción|intensidad",
      "Un problema de ___ puede producir síntomas parecidos a los de la ansiedad.|tiroides|visión|piel",
      "En la exposición, qué actividad es segura se acuerda antes con el ___.|equipo médico|propio paciente|cuidador principal",
      "Con comprobaciones repetidas, el miedo suele volver cada vez ___.|antes|más tarde|más leve"
    ],
    tf: [
      "Una persona puede decir que está tranquila y mostrar su ansiedad anulando revisiones.|V",
      "Quien teme otro infarto tras haber sufrido uno tiene, por definición, una ansiedad desproporcionada.|F|El riesgo es real. Se puede reconocer y revisar, a la vez, qué hace con ese miedo.",
      "Un ahogo repentino en un recién operado con fama de nervioso se atribuye primero a la ansiedad.|F|Es una urgencia médica hasta que se demuestre lo contrario. La etiqueta puede retrasar un diagnóstico.",
      "Repetir pruebas sin fin para calmar el miedo también es un error.|V"
    ],
    q: [
      "Amalia dice estar tranquila, pero ha cancelado tres controles «por falta de tiempo». ¿En qué sistema se ve su ansiedad?|En el motor|En el cognitivo|En el fisiológico|Evitar es una respuesta motora. Los tres sistemas de Lang pueden no coincidir.",
      "¿Qué respuesta es más adecuada para quien teme que el cáncer vuelva?|«El riesgo existe, veamos qué hace con ese miedo»|«Con los tratamientos de hoy, no le va a pasar nada»|«Si piensa menos en ello, dejará de tener ese riesgo»|Reconoce el riesgo sin prometer lo que no se sabe y permite trabajar la respuesta al miedo.",
      "Fidel duerme bien, trabaja y está inquieto solo la víspera de cada revisión. ¿Cómo se valora?|Como una ansiedad más adaptativa|Como una ansiedad más clínica|Como un trastorno de adaptación|Cede al pasar el momento y no interfiere en su vida, dos rasgos de la ansiedad adaptativa.",
      "¿Qué dato apunta más a una causa física que a la ansiedad?|El ahogo empezó de golpe tras operarse|El temor crece al acercarse la consulta|El paciente busca que le tranquilicen|Un ahogo repentino tras una operación puede ser una embolia pulmonar y exige atención urgente."
    ],
    inc: [
      "Sobre la ansiedad en la enfermedad|Lo ideal es esperar cada resultado con total calma|Suele aparecer junto a la depresión|Los corticoides pueden producir síntomas parecidos|Tiene una función: hace que se pida cita, se pregunte y se preste atención."
    ],
    seq: [],
    cls: [
      "Sistemas de respuesta de la ansiedad según Lang|Cognitivo: pensar que la enfermedad ha vuelto; no poder pensar en otra cosa|Fisiológico: palpitaciones; sudor; tensión muscular|Motor: evitar una revisión; comprobar una y otra vez; pedir confirmación"
    ] },
  { t: "La discapacidad según la CIF",
    tip: "La CIDDM (1980) proponía una cadena lineal: enfermedad, deficiencia, discapacidad y minusvalía. La CIF la sustituyó en 2001 y entiende la discapacidad como interacción entre la condición de salud, las funciones y estructuras, la actividad, la participación y los factores ambientales y personales. El entorno puede ser barrera o facilitador. No hay fases obligatorias para aceptar una discapacidad, y no estar deprimido no es estar negando.",
    v: [
      "CIDDM=Clasificación de 1980 con una secuencia lineal, hoy sustituida",
      "CIF=Clasificación de la OMS de 2001 basada en la interacción",
      "Deficiencia=Problema en las funciones o estructuras corporales",
      "Limitación en la actividad=Problema para desplazarse o vestirse",
      "Restricción en la participación=Problema para implicarse en trabajar o salir con amigos",
      "Factores ambientales=Rampas, productos de apoyo, actitudes y leyes",
      "Factores personales=Edad, historia, hábitos y forma de afrontar",
      "Funcionamiento=Cara positiva de la discapacidad en la clasificación vigente"
    ],
    g: [
      "La CIF adopta un modelo ___ de la discapacidad.|biopsicosocial|rehabilitador|moral",
      "El modelo ___ sostiene que es la barrera la que discapacita.|social|médico|moral",
      "En la CIF, los factores ambientales pueden ser barreras o ___.|facilitadores|deficiencias|restricciones",
      "La pérdida de fuerza en las piernas es, en la CIF, una ___.|deficiencia|limitación|restricción",
      "La expresión recomendada es «personas con ___».|discapacidad|minusvalía|incapacidades"
    ],
    tf: [
      "En la CIF, «discapacidad» es el término general para deficiencias, limitaciones y restricciones.|V",
      "La cadena que va de la enfermedad a la minusvalía es el modelo vigente de la OMS.|F|Es la propuesta de la CIDDM (1980), sustituida por la CIF en 2001.",
      "Las actitudes de los demás son, en la CIF, un factor personal.|F|Son un factor ambiental, como las rampas o las leyes. Los personales son la edad, la historia o los hábitos.",
      "Una pasarela en la playa puede reducir la discapacidad sin curar ninguna lesión.|V"
    ],
    q: [
      "Noa usa silla de ruedas y no puede ir al cine con sus amigos porque hay escalones. ¿Cómo lo describe la CIF?|Una barrera que restringe su participación|Una deficiencia que limita sus funciones|Una minusvalía causada por su lesión|El entorno actúa de barrera y afecta a la participación. La minusvalía y la causalidad lineal son de la CIDDM.",
      "Cuatro meses después de una amputación, Gael está sereno, sale con amigos y sigue la rehabilitación. ¿Qué se interpreta?|Que puede ser un buen ajuste|Que está negando la pérdida|Que la depresión llegará después|No hay fases obligatorias, y no estar deprimido no equivale a negar.",
      "Un paciente tiene dificultad para vestirse solo tras un ictus. ¿Qué componente de la CIF está afectado?|La actividad|La participación|Los factores personales|Vestirse es una actividad. Trabajar o salir con amigos corresponde a la participación.",
      "¿Qué se criticó de la CIDDM?|Dejaba en segundo plano el entorno|Se limitaba al diagnóstico médico|Negaba el valor de rehabilitar|Miró más allá del diagnóstico, pero sugería un camino lineal de la persona al problema social."
    ],
    inc: [
      "Sobre los modelos de la discapacidad|El social la explica como un déficit individual|El moral la veía como un castigo o un destino|El biopsicosocial integra cuerpo, persona y entorno|El déficit individual que hay que corregir es la visión del modelo médico-rehabilitador."
    ],
    seq: [
      "Cadena de la CIDDM (1980), hoy sustituida por la CIF|Enfermedad>Deficiencia>Discapacidad>Minusvalía"
    ],
    cls: [
      "Factores contextuales de la CIF|Ambientales: rampas; actitudes; leyes; productos de apoyo|Personales: edad; hábitos; historia; forma de afrontar"
    ] }
] }
);

// SAIMAP Psicología · Afrontamiento · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Vínculos y cuidados", cap: 4, pir: "alta", mods: [
  { t: "Estar solo y sentirse solo",
    tip: "La soledad es subjetiva: las relaciones que se tienen no llegan a las que se desean. El aislamiento social es objetivo: pocos contactos. Weiss separó la soledad emocional, por falta de un vínculo íntimo, de la social, por falta de una red. Los dos fenómenos se asocian a mayor mortalidad, sin que eso pruebe la causa, y juntar gente no basta para aliviar la soledad.",
    v: [
      "Soledad=Malestar porque las relaciones que se tienen no llegan a las deseadas",
      "Aislamiento social=Escasez objetiva de contactos, compatible con estar a gusto",
      "Soledad emocional=Falta de un vínculo íntimo, alguien con quien contar de verdad",
      "Soledad social=Falta de una red o de un grupo del que formar parte",
      "Soledad elegida=La de quien busca un rato para sí",
      "Apoyo percibido=Convicción de que se podrá contar con otros si hace falta",
      "Apoyo instrumental=Ayuda práctica, como llevar a alguien en coche",
      "Apoyo de valoración=Ayudar a apreciar lo que uno hace bien"
    ],
    g: [
      "Perlman y Peplau definieron la soledad como una experiencia ___.|subjetiva|objetiva|transitoria",
      "Orientar a alguien sobre los pasos de un trámite es un apoyo de tipo ___.|informativo|instrumental|emocional",
      "Para la persona suele importar más el apoyo ___ que el recibido.|percibido|instrumental|informativo",
      "Un taller de pintura puede aliviar la soledad ___ y apenas tocar la otra forma.|social|emocional|elegida",
      "Quien lleva tiempo sintiéndose solo puede leer un gesto neutro como ___.|desprecio|curiosidad|confianza"
    ],
    tf: [
      "Una persona que recibe visitas a diario puede sentirse sola.|V",
      "Una razón de mortalidad de 1,32 indica que muere el 32 % de las personas aisladas.|F|Indica un riesgo relativo un 32 % mayor que el del grupo de comparación, no el porcentaje de muertes.",
      "El apoyo que nadie ha pedido puede hacer que la persona se sienta incapaz.|V",
      "En el metaanálisis de Wang et al. (2023), la soledad se asoció a más mortalidad que el aislamiento.|F|Ambos se asociaron a mayor mortalidad, pero la asociación fue más fuerte para el aislamiento."
    ],
    q: [
      "Basilio vive solo, ve a poca gente y dice que está a gusto así. ¿Cómo se describe su situación?|Aislamiento sin soledad|Soledad sin aislamiento|Soledad de tipo social|Tiene pocos contactos, que es lo objetivo, pero no siente que le falten relaciones, que es lo subjetivo.",
      "Tras enviudar, Elvira conserva amigas y actividades, pero echa de menos a alguien con quien compartir su intimidad. Según Weiss, ¿qué predomina?|La soledad emocional|La soledad social|El aislamiento social|Conserva la red y el grupo. Lo que le falta es un vínculo íntimo.",
      "¿Qué intervenciones destacaron en los ensayos aleatorizados revisados por Masi et al. (2011)?|Las centradas en las interpretaciones|Las que aumentan las actividades en grupo|Las que ofrecen visitas de acompañamiento|Trabajaban las interpretaciones sociales negativas, como esperar rechazo. Reunir a gente no basta.",
      "La soledad no deseada es más frecuente en personas con problemas de salud mental. ¿Qué se puede concluir de ese dato?|Que ambas cosas aparecen asociadas|Que la soledad provoca el malestar psíquico|Que el malestar psíquico provoca soledad|Es un dato de un momento: no indica qué va primero ni si una cosa y otra se alimentan entre sí."
    ],
    inc: [
      "Sobre el aislamiento y la salud|La asociación con la mortalidad prueba la causa|Una mala salud previa puede llevar a aislarse|Puede dificultar que alguien note un síntoma|La asociación no prueba por sí sola la causa: aislarse puede empeorar la salud, y la mala salud también aísla."
    ],
    seq: [],
    cls: [
      "Tipo de apoyo social|Emocional: escuchar un miedo; acompañar en el llanto|Instrumental: llevar en coche al hospital; hacer la compra|Informativo: orientar sobre un trámite; explicar dónde pedir cita"
    ] },
  { t: "Una familia que se reorganiza",
    tip: "La familia funciona como un sistema: cuando una persona enferma, las demás se recolocan. El modelo de Rolland relaciona el inicio, el curso, el desenlace y la incapacitación con lo que se exige a la familia, y añade las fases de crisis, crónica y, a veces, terminal. Ayudan la comunicación abierta y la flexibilidad. Dos riesgos frecuentes son la sobreprotección y el silencio.",
    v: [
      "Sistema familiar=Conjunto en el que, si una pieza se mueve, las demás se recolocan",
      "Modelo de Rolland=Relaciona los rasgos de la enfermedad con las exigencias a la familia",
      "Curso episódico=Obliga a vivir pendiente de la próxima crisis",
      "Curso progresivo=Obliga a reajustar sin parar",
      "Inicio agudo=Obliga a la familia a movilizarse en días",
      "Sobreprotección=Decidir por la persona enferma y vigilarla, con pérdida de su autonomía",
      "Silencio familiar=Cada uno calla para no preocupar y todos se quedan solos con lo mismo",
      "Flexibilidad familiar=Capacidad de cambiar los papeles y volver a cambiarlos"
    ],
    g: [
      "En el modelo de Rolland, el curso puede ser progresivo, constante o ___.|episódico|gradual|terminal",
      "Una enfermedad de inicio ___ permite adaptarse poco a poco.|gradual|agudo|brusco",
      "Al quitar a la persona tareas que aún puede hacer, la sobreprotección reduce su ___.|autonomía|comunicación|esperanza",
      "Rolland añade el tiempo, con una fase de crisis, otra ___ y, a veces, otra terminal.|crónica|aguda|prodrómica",
      "Ante una enfermedad de curso ___, la familia ha de sostener el esfuerzo.|constante|episódico|progresivo"
    ],
    tf: [
      "Lo que ayuda a la familia en la fase de crisis puede estorbar en la fase crónica.|V",
      "Conviene ocultar la enfermedad a los niños de la casa hasta que pregunten por ella.|F|Notan que ocurre algo. Conviene explicarlo según su edad y aclarar que no es culpa de nadie.",
      "En este contexto, la familia incluye a quien la persona considere cercano, aunque no sea pariente.|V",
      "Los factores que dificultan la adaptación permiten puntuar si una familia es adecuada.|F|Son factores que orientan la ayuda, no una nota que se pone a la familia."
    ],
    q: [
      "Tras el ictus de su madre, el hijo de nueve años deja de contar que le va mal en clase «para no molestar». ¿Qué riesgo ilustra?|El silencio en la familia|La sobreprotección familiar|La claudicación de la familia|Calla para no preocupar a los demás. Es un cambio que pasa inadvertido y que tiene un coste.",
      "Desde el infarto, la esposa de Julián decide por él y no le deja hacer tareas que aún puede hacer. ¿Qué consecuencia es más probable?|Que pierda autonomía|Que acepte mejor la enfermedad|Que mejore la comunicación|La sobreprotección parte del afecto, pero la persona deja de hacer lo que todavía podía.",
      "¿Qué rasgo del modelo de Rolland se refiere a la amenaza de pérdida con la que convive la familia?|El desenlace|El curso|El inicio|El desenlace va desde lo no mortal hasta lo mortal. El curso describe cómo evoluciona la enfermedad.",
      "Un adolescente ayuda en casa desde que su padre enfermó. ¿Qué tarea debería preocupar más?|Consolar cada noche a su padre|Poner la mesa a la hora de cenar|Encargarse de recoger su cuarto|Colaborar en casa es normal. Ser el sostén emocional de un progenitor cada noche no lo es."
    ],
    inc: [
      "Sobre la reunión con una familia que convive con la enfermedad|Conviene que todo gire en torno a la enfermedad|Es útil preguntar de qué temas no se habla|Es útil preguntar qué se quiere mantener igual|La enfermedad necesita un lugar en la familia, no todo el espacio. Mantener rutinas valiosas también importa."
    ],
    seq: [],
    cls: [
      "Rasgo del modelo de Rolland|Inicio: agudo; gradual|Curso: progresivo; constante; episódico|Desenlace: no mortal; mortal"
    ] },
  { t: "Lo que pesa y lo que aporta cuidar",
    tip: "La sobrecarga objetiva son horas, tareas, dinero y sueño perdido, y la subjetiva es cómo se vive. La escala de Zarit tiene 22 ítems y su adaptación española puntúa de 1 a 5, con cortes en 46/47 y 55/56. Cuidar no acorta la vida por sí mismo: los estudios no coinciden y puede influir el sesgo del cuidador sano. El desgaste convive a menudo con el sentido y la cercanía.",
    v: [
      "Sobrecarga objetiva=Horas, tareas, dinero y sueño perdido al cuidar",
      "Sobrecarga subjetiva=Manera en que quien cuida vive sus tareas y horas",
      "Escala de Zarit=Cuestionario de 22 ítems que mide la sobrecarga de quien cuida",
      "Cuidador principal=Quien asume la mayor parte de la atención a la persona enferma",
      "Sesgo del cuidador sano=Quizá quien tiene mejor salud tiene más posibilidades de cuidar",
      "Síndrome del cuidador=Etiqueta divulgativa que no figura como diagnóstico en el DSM ni en la CIE",
      "Schulz y Beach (1999)=Hallaron más mortalidad solo en quienes cuidaban con sobrecarga",
      "Roth et al. (2013)=Hallaron menos mortalidad en cuidadores que en personas similares"
    ],
    g: [
      "En la adaptación española de la escala de Zarit, cada ítem se puntúa de ___.|1 a 5|0 a 4|1 a 7",
      "En la adaptación española de Zarit, la sobrecarga intensa empieza en ___ puntos.|56|47|46",
      "Dos hermanas con la misma dedicación pueden diferir en la sobrecarga ___.|subjetiva|objetiva|económica",
      "La versión de 7 ítems de la escala de Zarit resulta útil para el ___.|cribado|tratamiento|pronóstico",
      "El sentido, la cercanía y la sensación de competencia ___ con el desgaste de cuidar.|conviven|acaban|se confunden"
    ],
    tf: [
      "En la versión original de la escala de Zarit, los ítems se puntúan de 0 a 4.|V",
      "Está demostrado que cuidar a un familiar acorta la vida de quien cuida.|F|El exceso de Schulz y Beach apareció solo con sobrecarga, y estudios posteriores hallaron menos mortalidad.",
      "Los datos sobre mortalidad en quienes cuidan con sobrecarga no coinciden entre estudios.|V",
      "El proceso de quien cuida sigue cuatro pasos validados, de la negación a la resolución.|F|Puede servir para conversar, pero no está validado como secuencia ni cabe esperar que todos la recorran."
    ],
    q: [
      "Un cuidador obtiene 50 puntos en la adaptación española de la escala de Zarit. ¿Qué indica?|Sobrecarga leve|Sobrecarga intensa|Ausencia de sobrecarga|En esa versión, de 47 a 55 puntos corresponde a sobrecarga leve. Desde 56 es intensa.",
      "Una alumna corrige un Zarit puntuado de 0 a 4 con los cortes de la adaptación española. ¿Qué error comete?|Mezcla dos sistemas de corrección|Usa una escala que evalúa la demencia|Aplica una versión de siete ítems|Los cortes 46/47 y 55/56 corresponden a la puntuación de 1 a 5, no a la original de 0 a 4.",
      "Mateo cuida a su marido con párkinson y dice: «No lo cambiaría» y «No puedo más». ¿Qué respuesta es más adecuada?|Dar valor a las dos frases|Felicitarle por su gran entrega|Centrarse solo en la sobrecarga|Las ganancias conviven con el desgaste. Atender a una sola parte deja fuera la otra o cierra la puerta a pedir ayuda.",
      "¿Por qué el 18 % menos de mortalidad de Roth et al. (2013) no permite recetar el cuidado como protección?|Pueden cuidar más los que están sanos|La muestra solo incluía a personas con demencia|Los cuidadores tenían una gran sobrecarga|Es el sesgo del cuidador sano: la buena salud puede facilitar que alguien cuide, y no al revés."
    ],
    inc: [
      "Sobre la sobrecarga de quien cuida|La subjetiva coincide siempre con la objetiva|Influyen la relación previa y el apoyo|Merece ayuda aunque no acorte la vida|No siempre coinciden: con la misma dedicación, la vivencia depende de la relación, el apoyo y si se pudo elegir."
    ],
    seq: [],
    cls: [
      "Cara de la sobrecarga|Objetiva: horas de cuidado; dinero gastado; sueño perdido|Subjetiva: sentirse desbordado; vivir la tarea como un agobio; sentir que no se pudo elegir"
    ] },
  { t: "Apoyar a quien cuida",
    tip: "El apoyo eficaz combina recursos y psicología, y empieza por preguntar qué falta. Los programas para cuidadores ayudan con efectos modestos, y en demencia los de varios componentes y la psicoeducación fueron los de efectos más amplios. Informar de los derechos y derivar a trabajo social forma parte de la intervención. La claudicación familiar es una señal de falta de apoyo, no un fracaso moral.",
    v: [
      "Claudicación familiar=Incapacidad de seguir atendiendo las demandas de la persona enferma",
      "Respiro=Centro de día, ayuda a domicilio o estancias temporales",
      "Reparto concreto=Asignar a cada uno días y tareas, en vez de pedir más ayuda en general",
      "Entrenamiento práctico=Aprender a movilizar sin lesionarse o a dar la medicación",
      "Ley 39/2006=Norma que reconoce los grados de dependencia en España",
      "Grado III=Gran dependencia",
      "Grado II=Dependencia severa",
      "Ley 4/2026=Norma que menciona el entorno relacional en los cuidados"
    ],
    g: [
      "Según la Ley 39/2006, el grado I corresponde a la dependencia ___.|moderada|severa|extrema",
      "En demencia, los programas para cuidadores lograron mejoras entre pequeñas y ___.|moderadas|grandes|nulas",
      "En 29 ensayos con cuidadores, la terapia de aceptación y compromiso mejoró la ___.|salud psicológica|supervivencia|situación económica",
      "La claudicación familiar puede ser precoz o ___.|tardía|crónica|parcial",
      "Si en una familia que claudica hay indicios de maltrato, la prioridad es la ___.|seguridad|convivencia|confidencialidad"
    ],
    tf: [
      "Sentir alivio tras la muerte de la persona cuidada no significa haberla querido menos.|V",
      "Según Walter y Pinquart (2020), los programas para cuidadores redujeron los ingresos en residencias.|F|Mejoraron la sobrecarga, la depresión y el bienestar, pero no redujeron los ingresos en residencias.",
      "En cáncer, los estudios no coinciden sobre cuánto ayudan los programas para cuidadores.|V",
      "La claudicación familiar es siempre brusca y de origen emocional.|F|Puede ser brusca o progresiva, y de origen emocional, físico o social."
    ],
    q: [
      "Yolanda cuida sola a su madre y no tiene quien la releve ni dos horas. ¿Qué intervención responde mejor a su necesidad?|Buscar un recurso de respiro|Enseñarle técnicas de yoga|Aconsejarle que se cuide más|El consejo de cuidarse es inútil si nadie la sustituye. El apoyo empieza por preguntar qué falta.",
      "Una familia agotada dice que no puede volver a atender en casa al abuelo. ¿Qué conviene hacer?|Revisar los apoyos y el lugar de cuidado|Recordarle su deber y fijar pronto el alta|Diagnosticar un síndrome del cuidador|La claudicación indica falta de apoyo. Se refuerzan los cuidados o se cambia el lugar donde se prestan.",
      "¿Qué petición se ajusta mejor a la idea de reparto concreto?|«Los martes se queda Íñigo»|«Tenemos que ayudar todos más»|«Avisad cuando podáis echar una mano»|El reparto eficaz nombra a la persona, el día y la tarea, en lugar de apelar a la buena voluntad.",
      "Una cuidadora se siente culpable cada vez que descansa. ¿Qué propone el temario?|Explorar qué exige esa culpa|Evitar el tema para no aumentarla|Aplazar el descanso hasta que ceda|Se puede explorar qué exige y preguntar si le pediría lo mismo a una amiga."
    ],
    inc: [
      "Sobre las ayudas a la dependencia y a quien cuida|Una buena terapia compensa la falta de recursos|Los cuidadores no profesionales tienen derecho a formación|La tramitación real supera el plazo que fija la ley|La espera y la falta de ayudas son un límite que ninguna terapia sustituye. Por eso se deriva a trabajo social."
    ],
    seq: [
      "Grados de dependencia, de menor a mayor|Dependencia moderada>Dependencia severa>Gran dependencia>Dependencia extrema"
    ],
    cls: [
      "Parte del plan de apoyo|Respiro: centro de día; estancia temporal; ayuda a domicilio|Entrenamiento práctico: movilizar sin lesionarse; dar la medicación; responder a una conducta difícil|Espacio emocional: decir que se está enfadado; reconocer que se desea que termine"
    ] }
] },
{ n: 14, t: "Herramientas para vivir mejor", cap: 5, pir: "media", mods: [
  { t: "Resiliencia sin heroísmo",
    tip: "La resiliencia es mantener o recuperar un buen funcionamiento ante la adversidad, sin necesidad de salir fortalecido. Puede entenderse como rasgo, proceso o resultado, y depende de muchos factores que pesan poco por separado. No equivale a la personalidad resistente de Kobasa, al sentido de coherencia de Antonovsky ni al crecimiento postraumático. Exigirla puede convertir un problema de recursos en un defecto personal.",
    v: [
      "Resiliencia=Mantener o recuperar un buen funcionamiento ante la adversidad",
      "Personalidad resistente=Compromiso, control y reto como recursos ante el estrés",
      "Sentido de coherencia=Ver la vida como comprensible, manejable y con significado",
      "Crecimiento postraumático=Cambios positivos percibidos tras la adversidad",
      "Magia ordinaria=Expresión de Masten: protegen recursos corrientes, no dones raros",
      "Estudio de Kauai=Seguimiento durante décadas de niños que crecían entre dificultades",
      "Kobasa=Autora de la personalidad resistente",
      "Antonovsky=Autor del sentido de coherencia"
    ],
    g: [
      "Los tres componentes de la personalidad resistente son compromiso, control y ___.|reto|sentido|apoyo",
      "El sentido de coherencia reúne comprensibilidad, manejabilidad y ___.|significatividad|responsabilidad|compromiso",
      "Entender la resiliencia como interacción entre persona, recursos y sucesos es verla como ___.|proceso|rasgo|resultado",
      "Según Bonanno et al. (2023), cada factor que predice la resiliencia pesa ___ por separado.|poco|bastante|mucho",
      "El estudio de la isla de Kauai lo dirigieron Werner y ___.|Smith|Masten|Calhoun"
    ],
    tf: [
      "Como resultado, la resiliencia es la respuesta más frecuente ante sucesos potencialmente traumáticos.|V",
      "Ser resiliente exige salir fortalecido de la adversidad.|F|Basta con mantener o recuperar un buen funcionamiento. Salir fortalecido describe, si acaso, el crecimiento postraumático.",
      "La misma persona puede desenvolverse bien ante una operación y mal ante un despido.|V",
      "Está probado que la resiliencia causa un mejor autocuidado en la enfermedad crónica.|F|Se asocian, pero la dirección no está clara: cuidarse y encontrarse mejor también puede favorecer la resiliencia."
    ],
    q: [
      "Leonor tiene brotes y noches malas, trabaja con horario adaptado y mantiene a sus amigas. No cree que la enfermedad la haya mejorado. ¿Qué muestra?|Resiliencia|Crecimiento postraumático|Sentido de coherencia|Mantiene un buen funcionamiento sin cambios positivos percibidos, que serían lo propio del crecimiento.",
      "Una paciente no puede pagar el taxi a diálisis y le dicen que sea «más resiliente». ¿Qué problema tiene el consejo?|Trata como defecto una falta de recursos|Confunde la resiliencia con el optimismo|Exige un entrenamiento demasiado largo|La pregunta útil es qué le falta a su alrededor. A veces la mejor intervención es llamar a trabajo social.",
      "¿Quiénes propusieron el concepto de crecimiento postraumático?|Tedeschi y Calhoun|Werner y Smith|Masten y Bonanno|Tedeschi y Calhoun (1996). Los demás autores se vinculan al estudio de la resiliencia.",
      "¿Qué efecto logran en adultos los programas para entrenar la resiliencia, según Linz et al. (2020)?|Entre pequeño y moderado|Entre moderado y grande|Prácticamente nulo|Tienen efectos entre pequeños y moderados, lo que invita a no presentarlos como solución general."
    ],
    inc: [
      "Sobre quién mostrará resiliencia|Se puede anticipar bien con un solo factor|Influyen el apoyo y la flexibilidad|Cuentan también los recursos materiales|Es difícil de anticipar, porque intervienen muchos factores pequeños que cambian con el momento y el entorno."
    ],
    seq: [],
    cls: [
      "Concepto al que pertenece el componente|Personalidad resistente: compromiso; control; reto|Sentido de coherencia: comprensibilidad; manejabilidad; significatividad"
    ] },
  { t: "Atención plena y aceptación",
    tip: "La atención plena es atender al presente con apertura y sin juzgarlo: no consiste en relajarse ni en vaciar la mente. La MBSR se orienta al estrés y al dolor, y la MBCT, a prevenir recaídas en la depresión. La ACT busca la flexibilidad psicológica mediante seis procesos, no eliminar síntomas. Aceptar no es resignarse. Son opciones útiles, con efectos en general modestos y con precauciones.",
    v: [
      "Atención plena=Atender al momento presente con apertura y sin juzgarlo",
      "MBSR=Programa de ocho semanas de Kabat-Zinn para el estrés y el dolor",
      "MBCT=Programa dirigido a prevenir recaídas en la depresión",
      "Flexibilidad psicológica=Poder actuar según lo que importa aunque haya malestar",
      "Defusión=Ver un pensamiento como tal, sin tomarlo por una orden o un hecho",
      "Yo como contexto=Reconocerse como algo más que la enfermedad",
      "Acción comprometida=Dar pasos concretos guiados por los valores",
      "Aceptación=Hacer sitio a la inquietud sin pelear con ella"
    ],
    g: [
      "El objetivo de la terapia de aceptación y compromiso es la ___ psicológica.|flexibilidad|resistencia|estabilidad",
      "Bishop et al. distinguieron la autorregulación de la atención y una ___ de apertura.|orientación|técnica|creencia",
      "En personas con cáncer, la atención plena reduce el malestar con un efecto ___.|pequeño|grande|nulo",
      "La ACT comparte la apertura con la atención plena y añade una dirección, que son los ___.|valores|síntomas|esquemas",
      "La atención plena no conviene en una psicosis ___.|aguda|remitida|tratada"
    ],
    tf: [
      "A quien ha pasado por una UCI, fijarse en la respiración puede devolverle el recuerdo del tubo.|V",
      "La atención plena consiste en vaciar la mente hasta lograr la relajación.|F|Consiste en atender al presente sin juzgarlo. A veces relaja, pero no es una técnica de relajación.",
      "En cáncer de mama, los beneficios de la atención plena se reducen a largo plazo.|V",
      "La ACT ha mostrado un gran efecto sobre la fatiga en la enfermedad crónica.|F|Sobre la fatiga el efecto es muy pequeño. La mejora se vio en el funcionamiento, con apoyo tecnológico."
    ],
    q: [
      "Ramiro, con EPOC, observa la frase «si salgo, me ahogo» como una idea que le pasa por la cabeza. ¿Qué proceso de ACT practica?|Defusión|Aceptación|Yo como contexto|Ve el pensamiento como un pensamiento. Aceptar sería hacer sitio a la inquietud sin pelear con ella.",
      "Una paciente con varias depresiones previas quiere evitar otra recaída. ¿Qué programa se diseñó para ese fin?|MBCT|MBSR|ACT|La MBCT previene recaídas en la depresión. La MBSR se orienta al estrés y al dolor.",
      "En la terapia de aceptación y compromiso, ¿qué significa aceptar?|Dejar de luchar contra lo inevitable|Dar la situación por perdida|Ver el lado bueno de la enfermedad|Aceptar no es resignarse: se sigue cambiando lo que sí se puede y se mantiene el tratamiento.",
      "Un participante revive su ingreso en UCI al atender a la respiración. ¿Qué ajuste es adecuado?|Atender a un sonido|Prolongar la práctica|Cerrar los ojos|Hay alternativas: prácticas breves, ojos abiertos o atención a un sonido en lugar de al cuerpo."
    ],
    inc: [
      "Sobre la evidencia de la atención plena|En dolor crónico, la mejora es grande y sólida|Puede tener efectos adversos en algunas personas|No es un remedio general para cualquier paciente|En dolor crónico la disminución es pequeña y la evidencia, de baja calidad (Hilton et al., 2017)."
    ],
    seq: [],
    cls: [
      "Proceso de ACT en el caso de Ramiro|Valores: querer enseñar a su nieta a plantar; sentir que el huerto con ella merece la pena|Acción comprometida: ir al huerto veinte minutos; salir el sábado al ritmo pautado|Defusión: observar «me ahogo» como una idea; tomar distancia de un pensamiento"
    ] },
  { t: "Pensar y actuar de otro modo",
    tip: "La TCC parte de que pensamiento, conducta y emoción se influyen. Ellis aportó el esquema A-B-C, Beck la tríada cognitiva y Meichenbaum la inoculación de estrés. En una enfermedad grave muchos pensamientos negativos son ciertos: entonces no se discuten, sino que se busca el siguiente paso posible o lo que importa hacer. La activación conductual se ajusta a la energía disponible.",
    v: [
      "Esquema A-B-C=Entre el acontecimiento y la emoción están las creencias",
      "Tríada cognitiva=Visión negativa de uno mismo, del mundo y del futuro",
      "Inoculación de estrés=Ensayar habilidades ante dosis manejables de dificultad",
      "Activación conductual=Recuperar actividades valiosas ajustadas a la energía disponible",
      "Moorey y Greer=Adaptaron la TCC al cáncer con la terapia psicológica adyuvante",
      "D'Zurilla y Nezu=Autores de la solución de problemas",
      "Exposición gradual=Acercarse poco a poco a lo que se evita por miedo",
      "TCC del insomnio=Regula horarios y la asociación entre cama y vigilia"
    ],
    g: [
      "En el esquema de Ellis, la emoción corresponde a la letra ___.|C|A|B",
      "«Me ha subido el azúcar, no sirvo para nada» es un ejemplo de ___.|sobregeneralización|lectura del pensamiento|visión del futuro",
      "Las autoinstrucciones fueron desarrolladas por ___.|Meichenbaum|Beck|Ellis",
      "Ante un pensamiento cierto y con solución, se pregunta por el siguiente ___ posible.|paso|riesgo|error",
      "Con fatiga, conviene reservar la mejor hora del día para lo más ___.|importante|sencillo|rutinario"
    ],
    tf: [
      "En una enfermedad grave, muchos pensamientos negativos son ciertos.|V",
      "Según Ellis, el acontecimiento produce por sí solo la emoción.|F|En medio están las creencias (B), que pueden ser irracionales.",
      "La TCC del insomnio no se limita a dar consejos de higiene del sueño.|V",
      "Si muere alguien del grupo terapéutico, conviene no mencionarlo para proteger al resto.|F|Se nombra y se le dedica un tiempo. Callar enseña que de eso no se habla."
    ],
    q: [
      "Una persona con una enfermedad incurable dice: «No voy a curarme». ¿Qué respuesta encaja con la TCC adaptada?|Explorar qué le importa hacer|Buscar pruebas en contra de la idea|Sustituir la idea por otra optimista|El pensamiento es cierto y sin solución, así que se trabaja con lo que le importa y no se discute.",
      "«La doctora estaba seria, seguro que hay algo malo». ¿Qué distorsión se aprecia?|Lectura del pensamiento|Sobregeneralización|Razonamiento emocional|Atribuye una intención sin comprobarla. Ayuda preguntar qué datos lo apoyan y qué otra explicación cabe.",
      "Tras la cirugía, Olga piensa «nadie querrá verme así». ¿Qué pregunta resulta más útil?|¿Qué pruebas hay de ello?|¿Cuál es el siguiente paso posible?|¿Qué me importa hacer con mi tiempo?|Es un pensamiento dudoso o exagerado: se examinan las pruebas y las explicaciones alternativas.",
      "¿Por qué se valora a cada persona antes de incluirla en un grupo?|Oír otras historias puede asustarla más|El grupo sustituye al tratamiento médico|El grupo exige un mismo diagnóstico|El grupo aporta apoyo mutuo y aprendizaje, pero a algunas personas escuchar otras historias les aumenta el miedo."
    ],
    inc: [
      "Sobre las técnicas conductuales en la enfermedad|La activación exige recuperar el ritmo de antes|Se alternan los ratos de actividad y de descanso|La exposición sirve ante una prueba evitada|La activación conductual se ajusta a la energía disponible: con fatiga se planifica y se reparte el esfuerzo."
    ],
    seq: [
      "Pasos de la solución de problemas|Definir el problema>Generar opciones>Decidir>Probar>Revisar"
    ],
    cls: [
      "Autor y aportación|Ellis: esquema A-B-C; creencias irracionales|Beck: tríada cognitiva; distorsiones; esquemas|Meichenbaum: autoinstrucciones; inoculación de estrés"
    ] },
  { t: "Psicología positiva sin obligación",
    tip: "La psicología positiva estudia el bienestar, las fortalezas y el sentido, y recuerda que malestar y bienestar pueden convivir. Sus ejercicios logran efectos pequeños: justifican ofrecerlos, no prescribirlos a todos. Convertir lo positivo en deber silencia, culpa y aísla. La esperanza puede reorientarse hacia metas posibles, y nadie tiene que encontrar un beneficio en su enfermedad.",
    v: [
      "Psicología positiva=Estudio del bienestar, las fortalezas y el sentido, y no solo de los síntomas",
      "Esperanza reorientada=Pasar de esperar la curación a esperar metas posibles y valiosas",
      "Saborear=Ejercicio de detenerse en un rato agradable",
      "Coste de silenciar=Quien está triste aprende a disimular para no decepcionar",
      "Coste de culpar=Si la enfermedad avanza, parece que faltó optimismo",
      "Coste de aislar=Nadie pregunta por el miedo porque se da por hecho que está bien",
      "Petticrew et al. (2002)=Hallaron poca evidencia de que el afrontamiento influya en la supervivencia",
      "Validar primero=Escuchar lo que va mal antes de preguntar por lo que va bien"
    ],
    g: [
      "Chakhssi et al. (2018) hallaron que las intervenciones positivas tienen efectos ___.|pequeños|grandes|nulos",
      "Los ejercicios de psicología positiva se proponen, pero no se ___.|exigen|explican|adaptan",
      "El malestar y el bienestar pueden ___ en la misma persona.|convivir|anularse|confundirse",
      "El crecimiento, si aparece, es un ___ de la persona y no una meta del terapeuta.|hallazgo|deber|síntoma",
      "Los estudios que reunieron Chakhssi et al. eran de calidad baja o ___.|moderada|alta|excelente"
    ],
    tf: [
      "La presión para estar animado puede nacer de la incomodidad de quien da el mensaje.|V",
      "Está demostrado que una actitud positiva alarga la supervivencia en el cáncer.|F|La revisión de Petticrew et al. (2002) halló poca evidencia consistente de que el afrontamiento influya en ella.",
      "Una persona puede llorar por la mañana y disfrutar de una partida por la tarde sin contradecirse.|V",
      "Cuando se sabe que no habrá curación, se pierde la esperanza.|F|Puede cambiar de objeto y dirigirse a metas posibles, como controlar el dolor o ver a alguien."
    ],
    q: [
      "Lucio, con cáncer avanzado, esperaba curarse y ahora espera llegar a la boda de su hija. ¿Cómo se interpreta el cambio?|Ha reorientado su esperanza|Ha abandonado la esperanza|Está negando su pronóstico|La esperanza cambia de objeto. Puede acompañarse preguntando qué es lo que más le importa ahora.",
      "A Pilar le repiten que debe estar animada y deja de contar que está triste. ¿Qué coste ilustra?|El de silenciar|El de culpar|El de confundir|Aprende a disimular para no decepcionar. Culpar sería atribuir el avance de la enfermedad a su falta de optimismo.",
      "¿Qué debe hacer el profesional antes de proponer un ejercicio de gratitud?|Escuchar lo que va mal|Medir el grado de optimismo|Explicar que mejora el pronóstico|El primer criterio es validar. Después se propone sin exigir y se deja una salida.",
      "Un paciente dice que el ejercicio de anotar buenos momentos le suena falso. ¿Qué conviene?|Dejarlo sin verlo como fracaso|Insistir hasta que se acostumbre|Interpretarlo como resistencia|El tercer criterio es dejar una salida: si suena falso o cansa, se abandona sin más."
    ],
    inc: [
      "Sobre buscar un beneficio en la enfermedad|El terapeuta debe marcarlo como objetivo|Hay quien lo encuentra y eso se respeta|Hay quien no lo encuentra y puede decirlo|El crecimiento no es obligatorio ni un objetivo del terapeuta. Quien solo ve una faena tiene derecho a decirlo."
    ],
    seq: [],
    cls: [
      "Mensaje ante una persona enferma|Convierte lo positivo en deber: tienes que estar animada; la actitud es la mitad de la curación; busca lo bueno|Ofrece sin exigir: ¿le apetece probar o ahora no encaja?; ¿qué es lo que más le importa ahora?"
    ] }
] },
{ n: 15, t: "El final de la vida", cap: 5, pir: "media", mods: [
  { t: "Decir la verdad al ritmo de cada uno",
    tip: "SPIKES ordena la comunicación de malas noticias en seis pasos, y el que más se olvida es la invitación: preguntar cuánto quiere saber la persona. Según la Ley 41/2002, el titular de la información es el paciente, que también tiene derecho a no saber. Hablar del final de la vida no se asoció a más depresión, pero saber tampoco es inocuo: informar obliga a acompañar.",
    v: [
      "SPIKES=Guía de seis pasos para comunicar malas noticias",
      "Invitación=Paso en que se pregunta cuánto quiere saber la persona",
      "Percepción=Paso en que se explora qué sabe ya la persona",
      "Derecho a no saber=Facultad de no ser informado, de la que se deja constancia",
      "Necesidad terapéutica=Excepción para no informar si saberlo puede dañar gravemente la salud",
      "Titular de la información=El paciente, según la Ley 41/2002",
      "Wright et al. (2008)=No hallaron más depresión al hablar del final de la vida",
      "Weeks et al. (2012)=Muchos pacientes no habían entendido que la quimioterapia no los curaría"
    ],
    g: [
      "En SPIKES, preparar un lugar tranquilo y sin prisa corresponde al paso de ___.|entorno|invitación|percepción",
      "A la familia se la informa en la medida en que lo permita el ___.|paciente|médico|juez",
      "La necesidad terapéutica es una ___ y debe razonarse en la historia clínica.|excepción|norma|costumbre",
      "El pronóstico se explica mejor con ___ que con fechas.|márgenes|promesas|metáforas",
      "El derecho a no saber tiene ___, como la salud de terceros.|límites|plazos|garantías"
    ],
    tf: [
      "Lo que una persona quiere saber de su enfermedad puede cambiar en una semana.|V",
      "Hablar del final de la vida hunde al paciente y se asocia a más depresión.|F|Wright et al. (2008) no hallaron más depresión ni preocupación, y sí menos tratamientos agresivos al final.",
      "Reconocerse como enfermo terminal se ha asociado a peor ánimo y peor calidad de vida.|V",
      "La necesidad terapéutica autoriza a ocultar el diagnóstico siempre que lo pida la familia.|F|Exige razones objetivas de perjuicio grave, constancia en la historia y comunicarlo a los allegados."
    ],
    q: [
      "«¿Prefiere conocer todos los detalles o ir poco a poco?» ¿A qué paso de SPIKES corresponde la pregunta?|Invitación|Percepción|Conocimiento|Averigua cuánto quiere saber antes de informar. La percepción explora lo que ya sabe.",
      "Un paciente capaz pide que no le cuenten el resultado y que hablen con su hija. ¿Qué corresponde hacer?|Respetarlo y dejar constancia|Informarle, porque es el titular|Informarle con ayuda del psicólogo|Ejerce su derecho a no ser informado, que se respeta y se anota. Tiene límites, como la salud de terceros.",
      "¿Qué se puede concluir del estudio de Wright et al. (2008)?|La conversación no se asoció a daño|La conversación reduce la depresión|La conversación alarga la supervivencia|Es observacional: no prueba causas, pero desmiente que hablar sea dañino en sí mismo.",
      "Tras recibir un mal pronóstico, Amparo se queda callada. ¿Qué debe hacer el profesional?|Esperar a que ella vuelva a hablar|Completar la información pendiente|Cambiar a un tema más llevadero|El silencio no es un hueco que rellenar. La primera pregunta de la persona indicará por dónde seguir."
    ],
    inc: [
      "Sobre el papel del psicólogo ante una mala noticia|Es quien debe comunicar el diagnóstico médico|Ayuda a preparar la conversación y a digerirla|Ayuda a que todos hablen de lo mismo|La información médica la da el equipo que lleva el caso. El psicólogo prepara y acompaña."
    ],
    seq: [
      "Pasos del protocolo SPIKES|Entorno>Percepción>Invitación>Conocimiento>Emociones>Estrategia y resumen"
    ],
    cls: [] },
  { t: "Romper el silencio",
    tip: "La conspiración de silencio es el acuerdo, explícito o no, para ocultar a la persona enferma su diagnóstico, su pronóstico o su gravedad. Lo que la hace adaptativa o desadaptativa es la voluntad de esa persona, no la de su familia. Enfrentarse a la familia suele cerrar puertas: funciona mejor explorar el miedo, reconocer la intención, explicar el coste y fijar un límite, que es no mentir.",
    v: [
      "Conspiración de silencio=Acuerdo, explícito o no, para ocultar a la persona su gravedad",
      "Silencio adaptativo=La persona no quiere saber, o todavía no, y se respeta",
      "Silencio desadaptativo=La persona pregunta y se le oculta o se le miente",
      "Explorar el miedo=Preguntar a la familia qué teme que pase si la persona lo sabe",
      "Reconocer la intención=Decir a la familia que se ve su deseo de proteger",
      "Fijar un límite=Avisar de que no se mentirá ante una pregunta directa",
      "Pacto mutuo=Paciente y familia callan a la vez para protegerse",
      "Reunión familiar=Encuentro para repartir tareas y detectar a quien está sobrecargado"
    ],
    g: [
      "Lo que distingue el silencio adaptativo es la voluntad de ___.|la persona enferma|la familia|el equipo médico",
      "Quien oculta la verdad a un familiar enfermo suele hacerlo por amor y por ___.|miedo|interés|costumbre",
      "Con la familia que pide callar, el primer paso es explorar qué ___.|teme|sabe|decide",
      "Si la persona no quiere saber, no se la fuerza y se deja la puerta ___.|abierta|cerrada|vigilada",
      "Si nadie les explica lo que pasa, los niños pueden creer que es ___.|culpa suya|mérito suyo|un juego"
    ],
    tf: [
      "El pacto de silencio puede ser mutuo, con paciente y familia callando a la vez.|V",
      "Que una persona no quiera conocer su pronóstico es una conspiración de silencio desadaptativa.|F|Ejerce un derecho. Es desadaptativa cuando quiere saber y se le oculta o se le miente.",
      "La persona enferma suele notar las contradicciones y puede acabar desconfiando.|V",
      "En España, dos tercios de los pacientes sufren una conspiración de silencio.|F|Ese dato es de 59 pacientes de una unidad de Madrid. No hay cifra nacional y los estudios varían mucho."
    ],
    q: [
      "Inés pide que no se informe a su padre, que pregunta por su tratamiento. ¿Qué conviene hacer primero?|Preguntar a Inés qué teme|Informar al padre de inmediato|Cumplir lo que pide Inés|El titular es el padre, pero el enfrentamiento cierra puertas. Se explora el miedo y se propone ir al paso de él.",
      "Honorio pregunta por qué le han quitado un tratamiento y su familia cambia de tema. ¿Qué tipo de silencio es?|Desadaptativo|Adaptativo|Terapéutico|Él pregunta, es decir, quiere saber, y se le oculta. Cuenta su voluntad, no la de la familia.",
      "¿Qué frase fija el límite adecuado ante la familia?|«Si me pregunta, no le mentiré»|«Tiene derecho y se lo voy a contar»|«Haré lo que ustedes me digan»|Combina respeto y honestidad. La segunda opción enfrenta y la tercera ignora al paciente.",
      "Los nietos preguntan qué le pasa a su abuela, que está muriendo. ¿Qué es lo más adecuado?|Decir la verdad según su edad|Esperar a que ocurra la muerte|Contarles que está de viaje|Si no se les explica, pueden imaginar algo peor. Se les permite participar si quieren."
    ],
    inc: [
      "Sobre los costes del pacto de silencio|La persona enferma no suele percibir nada|Puede impedir una despedida o una decisión|Puede dejar en la familia pena por lo no dicho|La persona suele notar las contradicciones, desconfía y se queda sola con lo que intuye."
    ],
    seq: [
      "Cómo abordar a la familia que pide callar|Explorar el miedo>Reconocer la intención>Preguntar por lo observado>Explicar el coste>Proponer una salida>Fijar un límite"
    ],
    cls: [
      "Tipo de silencio|Adaptativo: la persona no quiere saber; evita el tema y se respeta; no quiere saber todavía|Desadaptativo: pregunta y se le miente; quiere saber y se le oculta"
    ] },
  { t: "Paliativos y sedación",
    tip: "Los cuidados paliativos atienden el sufrimiento grave de la persona y de su familia según sus necesidades, y pueden convivir con el tratamiento activo. Los precoces mejoran algo la calidad de vida, mientras que su efecto en la supervivencia es incierto. La sedación paliativa solo se justifica ante un síntoma refractario, no ante uno difícil, con dosis proporcionadas y consentimiento.",
    v: [
      "Cuidados paliativos=Atención activa y holística del sufrimiento grave relacionado con la salud",
      "Síntoma refractario=El que no puede aliviarse a tiempo sin comprometer la conciencia",
      "Síntoma difícil=El que cuesta controlar, aunque aún puede lograrse",
      "Sedación paliativa=Disminución deliberada y proporcionada de la conciencia",
      "Cicely Saunders=Fundó el St Christopher's Hospice y formuló la idea de dolor total",
      "Sufrimiento según Cassell=Vivencia de una amenaza a la integridad de la persona",
      "Agonía=Los últimos días u horas de vida",
      "Situación terminal=Enfermedad avanzada, progresiva e incurable con pronóstico corto"
    ],
    g: [
      "La causa más frecuente de sedación paliativa es el ___.|delirium|dolor|insomnio",
      "Los paliativos se ofrecen según las ___ de la persona, no solo según el tiempo que queda.|necesidades|creencias|analíticas",
      "Para Bayés, hay sufrimiento cuando la amenaza supera los ___ que uno cree tener.|recursos|síntomas|derechos",
      "La revisión Cochrane considera ___ el efecto de los paliativos precoces en la supervivencia.|incierto|demostrado|perjudicial",
      "El modelo actual de paliativos se solapa con el tratamiento e incluye la atención al ___.|duelo|trabajo|envejecimiento"
    ],
    tf: [
      "Una persona puede tener dolor y sufrir poco si lo entiende y está controlado.|V",
      "Recibir cuidados paliativos obliga a dejar el tratamiento contra la enfermedad.|F|Pueden solaparse desde el diagnóstico de una enfermedad grave. Recibirlos no es rendirse.",
      "En la revisión de Maltoni et al. (2012), la sedación no se asoció a peor supervivencia.|V",
      "La sedación paliativa está indicada en cuanto un síntoma resulta difícil de controlar.|F|Solo la justifica el síntoma refractario, el que no cede a tiempo sin comprometer la conciencia."
    ],
    q: [
      "La hija de un hombre en agonía teme que «se muera de hambre» porque ya no come. ¿Qué se le explica?|Que es parte del proceso de morir|Que conviene insistir con suavidad|Que ha perdido las ganas de vivir|Deja de comer porque se está muriendo, no al revés, y forzarlo puede causarle molestias. Se le pueden humedecer los labios.",
      "Un paciente tiene un delirium que no cede con los tratamientos disponibles en un plazo razonable. ¿Qué falta para indicar la sedación?|El consentimiento|El permiso de un juez|Un pronóstico de meses|El síntoma es refractario. Se precisa el consentimiento de la persona o de quien la represente si no puede darlo.",
      "¿Qué halló el ensayo de Temel et al. (2010) sobre paliativos precoces en cáncer de pulmón metastásico?|Menos síntomas depresivos|Más tratamientos agresivos|Más sedaciones al final|Mejoraron la calidad de vida y los síntomas depresivos. La revisión posterior ve incierta la supervivencia.",
      "¿Por qué no hay ensayos aleatorizados sobre la sedación paliativa?|Porque no serían éticos|Porque se aplica a pocos pacientes|Porque la ley española los prohíbe|No sería ético asignar al azar quién recibe alivio ante un síntoma refractario. La evidencia citada es una revisión con 1.807 pacientes."
    ],
    inc: [
      "Sobre la sedación paliativa|Es una eutanasia encubierta|Usa dosis proporcionadas|Requiere un consentimiento|Difieren en intención, procedimiento y resultado: la sedación baja la conciencia lo necesario para aliviar un síntoma."
    ],
    seq: [],
    cls: [
      "Modelo de cuidados paliativos|Antiguo: empiezan al terminar el tratamiento; paliativos y tratamiento van uno tras otro|Actual: conviven con el tratamiento; se guían por las necesidades; incluyen la atención al duelo"
    ] },
  { t: "Dignidad, sentido y decisiones",
    tip: "Una buena muerte la define la persona, no el equipo. Conviene separar cuatro decisiones: adecuar el esfuerzo terapéutico, rechazar un tratamiento, sedar por un síntoma refractario y la eutanasia, que en España regula la Ley Orgánica 3/2021. El debate ético sigue abierto, y el profesional informa sin imponer su postura. Un «quiero que esto acabe» no siempre es una petición de morir, y si hay ideas de suicidio se valora el riesgo sin demora.",
    v: [
      "Instrucciones previas=Documento con los cuidados deseados por si un día no se puede decidir",
      "Adecuación del esfuerzo=No iniciar o retirar lo que ya no beneficia a la persona",
      "Rechazo de tratamiento=Derecho del paciente informado a no recibir una intervención",
      "Eutanasia=Causar la muerte a petición de la persona, según un procedimiento legal",
      "Terapia de la dignidad=Propuesta breve de Chochinov que termina en un documento de legado",
      "Frankl=Señaló tres fuentes de sentido, entre ellas la actitud ante lo inevitable",
      "Breitbart=Llevó las fuentes de sentido a la psicoterapia en cáncer avanzado",
      "Ley Orgánica 3/2021=Regula en España la prestación de ayuda para morir"
    ],
    g: [
      "La adecuación del esfuerzo terapéutico es una valoración del ___, hablada con la persona.|equipo|juez|psicólogo",
      "Los profesionales pueden ejercer la objeción de ___ ante la eutanasia.|conciencia|procedimiento|competencia",
      "Las fuentes de sentido de Frankl son lo que se crea, lo que se ___ y la actitud.|experimenta|hereda|posee",
      "La ley de eutanasia exige que la persona sea mayor de edad, consciente y ___ al pedirla.|capaz|terminal|creyente",
      "La espiritualidad en el final de la vida se ___, no se predica.|pregunta|supone|corrige"
    ],
    tf: [
      "Breitbart et al. (2000) vieron que la depresión y la desesperanza predecían el deseo de adelantar la muerte.|V",
      "Morir en casa es lo que define una buena muerte.|F|La define la persona. Muchas prefieren su casa, pero no todas, y no lograrlo no es un fracaso.",
      "Menos de la mitad de los procedimientos de eutanasia finalizados en 2025 terminó en la prestación.|V",
      "El ensayo de Chochinov et al. (2011) mostró que la terapia de la dignidad reduce más el malestar.|F|No lo redujo más que otros cuidados, aunque los pacientes la valoraron como más útil."
    ],
    q: [
      "Una mujer informada y capaz decide no recibir más quimioterapia. ¿De qué se trata?|Rechazo de tratamiento|Solicitud de eutanasia|Sedación paliativa|Es un derecho del paciente informado. No causa la muerte de forma directa ni busca reducir la conciencia.",
      "El equipo retira, tras hablarlo con el paciente, un tratamiento que ya no le beneficia. ¿Cómo se llama?|Adecuación del esfuerzo|Rechazo de tratamiento|Prestación de ayuda para morir|Es una valoración del equipo sobre lo que ya no beneficia. El rechazo parte de la persona.",
      "Un paciente con cáncer dice: «Quiero que esto acabe». ¿Qué conviene hacer primero?|Explorar con calma qué hay detrás|Tramitar una solicitud de eutanasia|Tranquilizarle y cambiar de tema|No siempre es una petición de morir. Se explora el dolor, el miedo o la soledad y se valora el riesgo de suicidio.",
      "¿Qué mostró el ensayo ACTION sobre planificar los cuidados?|No mejoró la calidad de vida|Redujo el deseo de morir|Aumentó la supervivencia|Planificar ayuda a respetar valores, pero no es un tratamiento, y a algunas personas les resultó angustioso."
    ],
    inc: [
      "Sobre la Ley Orgánica 3/2021|Basta con una única petición del paciente|Interviene también un médico consultor|Se informa por escrito de las alternativas|Pide dos solicitudes por escrito, o por otro medio que deje constancia, separadas al menos quince días naturales."
    ],
    seq: [],
    cls: [
      "Decisión al final de la vida|Sedación paliativa: alivia un síntoma refractario; disminuye la conciencia de forma proporcionada|Eutanasia: causa la muerte a petición de la persona; sigue el procedimiento de la LO 3/2021|Adecuación del esfuerzo: retira lo que ya no beneficia; la valora el equipo"
    ] }
] },
{ n: 16, t: "El terapeuta ante la enfermedad", cap: 6, pir: "media", mods: [
  { t: "Una alianza que da seguridad",
    tip: "Bordin dividió la alianza terapéutica en vínculo, metas y tareas, así que el afecto por sí solo no basta. Se asocia de forma moderada al resultado de la psicoterapia, sin que eso pruebe que lo cause. La enfermedad activa el sistema de apego, y el profesional puede funcionar un tiempo como base segura. El apego orienta el trato, pero no permite etiquetar ni predecir.",
    v: [
      "Alianza terapéutica=Colaboración entre quien ayuda y quien recibe la ayuda",
      "Vínculo=Confianza y aprecio mutuos",
      "Metas=Acuerdo sobre qué se quiere conseguir",
      "Tareas=Acuerdo sobre cómo se va a trabajar",
      "Base segura=Figura disponible y previsible desde la que mirar lo que asusta",
      "Reparar=Nombrar un fallo de la relación sin justificarse",
      "Necesidades relacionales=Descritas por Erskine, como sentirse validado o poder influir en el otro",
      "Main y Solomon=Añadieron el patrón desorganizado a los de Ainsworth"
    ],
    g: [
      "Los tres componentes de la alianza, según Bordin, son vínculo, metas y ___.|tareas|empatía|congruencia",
      "La relación entre alianza y resultado en psicoterapia es ___.|moderada|nula|muy alta",
      "Ainsworth distinguió los patrones seguro, evitativo y ___.|ambivalente|desorganizado|temeroso",
      "Con dolor o miedo, la enfermedad activa el sistema de ___.|apego|recompensa|exploración",
      "Llamar tras una prueba difícil responde a la necesidad de que el otro tome la ___.|iniciativa|distancia|palabra"
    ],
    tf: [
      "Dos personas que se aprecian mucho pueden tener una alianza débil.|V",
      "Los datos de Flückiger et al. (2018) prueban que la alianza causa la mejoría en enfermos graves.|F|Es una correlación, y los datos son de psicoterapia en general, no de personas enfermas en particular.",
      "Decir «no lo sé» cuando no se sabe contribuye a construir seguridad.|V",
      "El terapeuta sensible equivale a una madre y el paciente a su bebé.|F|Es una analogía útil, no una equivalencia: el paciente es un adulto con criterio y derecho a discrepar."
    ],
    q: [
      "Teo aprecia a su psicóloga, pero ella quiere trabajar el miedo a la recaída y él, dormir. ¿Qué componente falla?|Las metas|El vínculo|La congruencia|El vínculo es bueno, pero no comparten qué quieren conseguir. La congruencia es una actitud de Rogers.",
      "Una paciente ingresada llama mucho y teme que la dejen. ¿Qué ajuste es más útil?|Acordar citas previsibles y límites claros|Estar siempre disponible cuando ella llame|Espaciar las visitas para que se acostumbre|Ayudan la previsibilidad y avisar de las ausencias. Los riesgos son distanciarse o estar siempre disponible.",
      "Un paciente resta importancia a todo, no pide nada y evita hablar de lo que siente. ¿Qué conviene?|Respetar la distancia y dar control|Presionar para que exprese su emoción|Dar por hecho que se encuentra bien|Se respeta su distancia y se le ofrece información y margen de control. Las otras dos son riesgos del profesional.",
      "¿Qué se deduce de la relación entre seguridad del apego y alianza de Diener y Monroe (2011)?|Es pequeña y no permite etiquetar|Es alta y permite predecir el resultado|Es nula y carece de interés clínico|La seguridad se asocia a una mejor alianza, pero la relación es pequeña: orienta el trato y nada más."
    ],
    inc: [
      "Sobre el apego en la consulta con personas enfermas|La infancia decide la relación terapéutica|Las conductas pueden cambiar durante un ingreso|Un adulto independiente puede buscar compañía|La infancia no decide cómo será la relación. Lo que se observa son conductas, no tipos de persona."
    ],
    seq: [],
    cls: [
      "Componente de la alianza de Bordin|Vínculo: confianza mutua; aprecio mutuo|Metas: acordar qué se quiere lograr; decidir empezar por el sueño|Tareas: acordar cómo trabajar; pactar los ejercicios"
    ] },
  { t: "Presencia y empatía",
    tip: "Estar presente incluye tolerar el silencio y la propia impotencia. Rogers señaló la empatía, la aceptación incondicional y la congruencia. Conviene separar empatía cognitiva, empatía afectiva, preocupación compasiva, teoría de la mente y mentalización. Batson distinguió la preocupación empática, centrada en el otro, del malestar personal, centrado en uno mismo. Las neuronas espejo no explican la empatía.",
    v: [
      "Empatía cognitiva=Comprender lo que siente el otro",
      "Empatía afectiva=Resonar con la emoción del otro",
      "Preocupación compasiva=Querer que el otro esté mejor y moverse para ayudar",
      "Teoría de la mente=Atribuir a otros creencias, intenciones y deseos",
      "Mentalización=Comprender la conducta propia y ajena a partir de estados mentales",
      "Malestar personal=Reacción ante el dolor ajeno centrada en aliviar el propio",
      "Congruencia=Autenticidad del terapeuta, según Rogers",
      "Autorrevelación=Contar algo propio, útil solo si tiene un propósito para el paciente"
    ],
    g: [
      "Las tres actitudes de Rogers son empatía, aceptación incondicional y ___.|congruencia|neutralidad|persuasión",
      "El concepto de mentalización se debe a ___.|Fonagy|Batson|Rizzolatti",
      "La mentalización se debilita cuando hay mucha ___.|activación|confianza|calma",
      "Las neuronas espejo se descubrieron en ___.|macacos|humanos|delfines",
      "El contacto físico con el paciente se ofrece con prudencia y con ___.|consentimiento|insistencia|frecuencia"
    ],
    tf: [
      "Se puede entender muy bien a alguien y no sentir nada por él.|V",
      "Las neuronas espejo son la base demostrada de la empatía del terapeuta.|F|Contribuyen al procesamiento básico de las acciones, pero no se ha demostrado que permitan inferir intenciones.",
      "La relación entre empatía y resultado en psicoterapia es una correlación.|V",
      "Hace falta aceptar la teoría polivagal para explicar que alguien sereno nos calme.|F|Es una teoría muy discutida y no se necesita para afirmar que a muchas personas les calma quien transmite seguridad."
    ],
    q: [
      "Marcos, en prácticas, dice a una paciente que llora: «Ya verá como todo sale bien». Según Batson, ¿qué refleja?|Malestar personal|Preocupación empática|Empatía cognitiva|La frase calma sobre todo a Marcos. La preocupación empática se centra en ayudar al otro.",
      "Un terapeuta deduce con acierto lo que piensa un paciente, pero no siente resonancia ni preocupación. ¿Qué muestra?|Teoría de la mente|Empatía afectiva|Preocupación compasiva|Atribuye bien los estados mentales sin compartir la emoción. Equiparar ambas cosas es la trampa clásica.",
      "¿Qué aporta el experimento de Fogarty et al. (1999)?|Unos segundos de compasión redujeron la ansiedad|Las consultas largas mejoraron más el ánimo|Los mensajes de compasión mejoraron la supervivencia|Bastaron unos 40 segundos de mensajes. Era un vídeo, no una consulta real, pero rebate la excusa de la falta de tiempo.",
      "Una paciente dice: «Me voy a morir, ¿verdad?». ¿Qué respuesta evita los errores del principiante?|Quedarse y hablar de lo que ella nombra|Asegurarle enseguida que irá mejorando|Contarle cómo lo vivió un familiar propio|Tranquilizar pronto, evitar la palabra «muerte» o contar la propia historia son errores comunes."
    ],
    inc: [
      "Sobre la autorrevelación del terapeuta|Cuanto más extensa, más ayuda al paciente|Puede ayudar si es breve y con propósito|Debe servir al paciente, no al terapeuta|Contar la propia historia es un error frecuente. Una autorrevelación breve puede ayudar si sirve al paciente."
    ],
    seq: [],
    cls: [
      "Reacción según Batson|Preocupación empática: quedarse a escuchar a quien llora; decir «esto es muy duro, y estoy aquí»|Malestar personal: tranquilizar para calmarse uno mismo; cambiar de tema para no pasarlo mal"
    ] },
  { t: "Explicar para que se entienda",
    tip: "Informar es conseguir que la persona pueda usar lo que se le dice. La regla es preguntar, decir, preguntar: partir de lo que sabe, dar una sola idea sin tecnicismos, comprobar lo entendido y atender la emoción. A diferencia de SPIKES, vale para cualquier explicación. La formación mejora las habilidades del profesional, sin que se haya demostrado que mejore el ánimo de los pacientes.",
    v: [
      "Preguntar, decir, preguntar=Informar por bloques, desde lo que la persona sabe y comprobando lo entendido",
      "Comprobar la comprensión=Pedir a la persona que lo cuente con sus palabras",
      "Atender la emoción=Parar la información si la persona llora o se queda en blanco",
      "Autonomía=Principio de respetar las decisiones de la persona",
      "No maleficencia=Principio de no causar daño",
      "Beneficencia=Principio de procurar el bien de la persona",
      "Confidencialidad=Reserva de lo hablado en sesión, también ante la familia",
      "Moore et al. (2018)=Revisión Cochrane sobre formar a profesionales en comunicación"
    ],
    g: [
      "Cada vuelta de la regla de informar por bloques contiene ___.|una sola idea|un plan completo|varias opciones",
      "Los cuatro principios de la bioética son autonomía, beneficencia, no maleficencia y ___.|justicia|veracidad|confidencialidad",
      "Si la persona no habla bien el idioma, se recurre a un ___.|intérprete profesional|hijo adulto|vecino de confianza",
      "La formación en comunicación mejoró las habilidades de ___ de los profesionales.|apoyo|diagnóstico|gestión",
      "La confidencialidad tiene límites, como un riesgo grave para la ___.|vida|reputación|convivencia"
    ],
    tf: [
      "Repetir la información es parte de una buena explicación, no un defecto.|V",
      "La mejor manera de comprobar si alguien ha entendido es preguntarle si lo ha entendido.|F|Casi siempre se responde que sí. Es mejor pedirle que lo cuente con sus palabras.",
      "Cuidar a la madre no da a la hija acceso a lo que esta cuenta en sesión.|V",
      "Moore et al. (2018) hallaron que la formación en comunicación reduce el desgaste profesional.|F|Mejoró las habilidades de apoyo, pero no demostró beneficios en el desgaste ni en el ánimo de los pacientes."
    ],
    q: [
      "Farida cree que su corazón «se gasta» al fatigarse. ¿Qué permitió descubrir esa creencia?|Preguntar qué pensaba ella|Repetir el plan de actividad|Entregarle un folleto escrito|Preguntar antes de decir detecta errores. Sin esa pregunta, el plan de actividad habría chocado con su creencia.",
      "Un paciente pregunta al psicólogo por un diagnóstico que el equipo médico aún no le ha comunicado. ¿Qué debe hacer?|Avisar a su médica y acompañarle|Adelantarle con tacto el diagnóstico|Responder que no hay nada nuevo|No da por su cuenta un diagnóstico médico ni miente. Pide que venga la médica y se ofrece a quedarse.",
      "¿Qué diferencia la regla preguntar, decir, preguntar de SPIKES?|Sirve para cualquier explicación|Se reserva para las malas noticias|Prescinde de atender la emoción|SPIKES guía una mala noticia. El círculo vale desde un ejercicio de respiración hasta el plan de tratamiento.",
      "A mitad de la explicación, un paciente se queda en blanco. ¿Qué conviene hacer?|Parar y atender la emoción|Terminar la idea y resumir|Dejarle el resto por escrito|La información puede esperar. Después se pregunta si se sigue o se deja para otro día."
    ],
    inc: [
      "Sobre las ayudas para que la persona entienda|El hijo es el mejor intérprete del paciente|Conviene dejar algo escrito y breve|Ayuda traer las preguntas apuntadas|Pedírselo a un hijo lo coloca en un lugar que no le corresponde y puede alterar el mensaje."
    ],
    seq: [
      "Círculo de informar por bloques|Preguntar qué sabe y qué quiere saber>Decir una idea sin tecnicismos>Comprobar qué ha entendido>Atender la emoción>Volver a preguntar"
    ],
    cls: [
      "Forma de explicar|Facilita la comprensión: decir «se ha extendido al hígado»; preguntar cómo se lo contaría a su familia; dejar tres líneas escritas|Dificulta la comprensión: decir «hay progresión con afectación hepática»; dar muchas ideas seguidas; preguntar solo si lo ha entendido"
    ] },
  { t: "Cuidarse para poder cuidar",
    tip: "Conviene separar el síndrome de desgaste, la fatiga por compasión, el estrés traumático secundario y el daño moral, porque piden soluciones distintas. El autocuidado está bien, pero no arregla una carga imposible: la prevención tiene un nivel de la organización y otro de la persona. Pedir ayuda es una competencia profesional. El arte de la terapia une evidencia, experiencia y preferencias de la persona.",
    v: [
      "Síndrome de desgaste=Agotamiento emocional, despersonalización y baja realización en el trabajo",
      "Fatiga por compasión=Desgaste por la exposición continuada al sufrimiento de los atendidos",
      "Estrés traumático secundario=Síntomas parecidos a los del trauma por conocer de cerca el de otros",
      "Daño moral=Malestar por actuar, o ver actuar, en contra de los propios valores",
      "Prevención de la organización=Carga razonable, equipo estable, supervisión y rituales tras las muertes",
      "Prevención de la persona=Límites claros, formación, apoyo de colegas y terapia propia",
      "Rituales breves=Gestos del equipo para no acumular pérdidas sin nombrarlas",
      "Arte de la terapia=Unir evidencia, experiencia clínica y preferencias de la persona"
    ],
    g: [
      "Las dimensiones del desgaste son agotamiento emocional, baja realización y ___.|despersonalización|desrealización|desesperanza",
      "Hablar de los pacientes con ___ es una señal que invita a parar y hablarlo.|cinismo|respeto|prudencia",
      "Repartir mejor la carga de trabajo es prevención a nivel de la ___.|organización|persona|familia",
      "Pedir ayuda es una ___ profesional, no una señal de debilidad.|competencia|concesión|excepción",
      "En los estudios sobre paliativos, la mayoría de los profesionales ___ agotamiento alto.|no presentaba|sí presentaba|ocultaba"
    ],
    tf: [
      "Una misma situación laboral puede provocar desgaste y daño moral a la vez.|V",
      "El autocuidado individual resuelve el desgaste causado por una carga de trabajo imposible.|F|No la arregla y añade el mensaje de que el problema es uno mismo. Hacen falta medidas de la organización.",
      "Haber perdido hace poco a un padre no descalifica al profesional, pero conviene llevarlo a supervisión.|V",
      "El arte de la terapia consiste en fiarse de la intuición clínica.|F|Une evidencia, experiencia y preferencias de la persona, y comprueba si lo que se hace funciona."
    ],
    q: [
      "Una enfermera no duerme porque participó en un tratamiento que consideraba inútil. ¿Qué término lo describe mejor?|Daño moral|Despersonalización|Fatiga por compasión|El malestar nace de actuar contra los propios valores, no del número de turnos ni de la exposición al sufrimiento.",
      "Un psicólogo tiene síntomas parecidos a los del trauma tras escuchar de cerca relatos traumáticos. ¿De qué se trata?|Estrés traumático secundario|Síndrome de desgaste profesional|Baja realización personal|Surge por conocer de cerca el trauma de otros. El desgaste se define por tres dimensiones ligadas al trabajo.",
      "En una unidad desbordada, la dirección ofrece solo un taller de relajación. ¿Qué falla?|Ignora la causa organizativa|Llega antes de que haya síntomas|Sustituye a la terapia individual|Si la causa es la carga, la relajación no la arregla y sugiere que el problema es de cada trabajador.",
      "¿Qué práctica protege al paciente de la buena voluntad del terapeuta?|Medir los cambios y preguntar si le sirve|Confiar en la experiencia de otros casos|Mantener el mismo plan hasta el final|Comprobar si funciona protege al paciente, y al terapeuta le evita creer que todo depende de él."
    ],
    inc: [
      "Sobre las cifras de desgaste en enfermería de paliativos|Son concluyentes por el tamaño de la muestra|Indican que el problema es frecuente|Proceden de un número reducido de estudios|Son orientativas, porque proceden de solo seis estudios. El problema es frecuente, pero no mayoritario en cada dimensión."
    ],
    seq: [],
    cls: [
      "Nivel de prevención del desgaste|De la organización: equipo estable; tiempo para comentar casos; carga razonable|De la persona: límites claros; terapia propia; espacios fuera del trabajo"
    ] }
] }
);

SP.register(window.COURSE);
})({});
