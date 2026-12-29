(function(window){
// SAIMAP Psicología · Neuropsicología Clínica en Adultos
// Contenido alineado con el temario SAIMAP «Neuropsicología Clínica en Adultos» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "neuropsicologia-adultos",
  title: "Neuropsicología Clínica en Adultos",
  short: "Neuropsicología Adultos",
  area: "Psicopatología, clínica y salud",
  rutas: { grado: { curso: 4 }, pir: { bloque: "Clínica, salud e intervención" } },
  temario: "Neuropsicologia-Clinica-en-Adultos_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Cómo se estudia un cerebro que ha cambiado", from: 1, to: 2 },
    { n: 2, t: "Qué puede dañar el cerebro adulto", from: 3, to: 5 },
    { n: 3, t: "De la pregunta al informe", from: 6, to: 6 },
    { n: 4, t: "Los hemisferios y las palabras", from: 7, to: 9 },
    { n: 5, t: "Recordar, reconocer, actuar y decidir", from: 10, to: 13 },
    { n: 6, t: "Las demencias", from: 14, to: 15 },
    { n: 7, t: "Volver a la vida", from: 16, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Neuropsicología Adultos · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "De dónde viene la neuropsicología", cap: 1, pir: "media", mods: [
  { t: "Del corazón al cerebro",
    tip: "La neuropsicología estudia la relación entre el cerebro y la cognición, la emoción y la conducta, y la clínica aplica ese saber a personas con lesión o disfunción cerebral. Ante cualquier caso conviene preguntar, en este orden, qué función falla y cuál se conserva, qué red lo explica, qué enfermedad lo causa y qué cambia en la vida de la persona. El síndrome no es la causa, y la causa no dice por sí sola cómo vive nadie.",
    v: [
      "Neuropsicología=Estudia la relación entre el cerebro y la cognición, la emoción y la conducta",
      "Neuropsicología clínica=Evalúa y trata a personas con lesión o disfunción cerebral",
      "Papiro Edwin Smith=Texto egipcio copiado hacia 1600 a. C. que describe heridas en la cabeza y sus efectos",
      "Aristóteles=Situó en el corazón, y no en el cerebro, la sede del pensamiento",
      "Galeno=Médico de gladiadores que defendió el papel del cerebro",
      "Teoría ventricular=Idea medieval que colocaba las facultades mentales en las cavidades del cerebro",
      "Descartes=Separó mente y cuerpo y propuso la glándula pineal como punto de encuentro",
      "Síndrome=Conjunto de síntomas, como la afasia, que no equivale a la enfermedad que lo produce"
    ],
    g: [
      "Alcmeón e Hipócrates situaron en el ___ la sede de las sensaciones y del pensamiento.|cerebro|corazón|hígado",
      "En 1543, ___ renovó la anatomía.|Vesalio|Descartes|Galeno",
      "La teoría ventricular situaba las facultades mentales en las ___ del cerebro.|cavidades|circunvoluciones|membranas",
      "En un caso de afasia tras un ictus, la afasia es ___ y el ictus, la enfermedad.|el síndrome|la etiología|el pronóstico",
      "En España, a la psicología clínica se accede por ___.|el PIR|el máster|la acreditación"
    ],
    tf: [
      "La acreditación de experto en neuropsicología clínica del Consejo General de la Psicología no es un título de especialista.|V",
      "La neuropsicología clínica es en España una especialidad sanitaria propia, distinta de la psicología clínica.|F|No es una especialidad propia. Se ejerce sobre todo desde la psicología clínica y la general sanitaria.",
      "La teoría ventricular medieval atribuía las facultades mentales al tejido que rodea las cavidades cerebrales.|F|Las colocaba en las propias cavidades, no en el tejido del cerebro.",
      "Una misma afasia puede deberse a un ictus, a un tumor o a una demencia.|V"
    ],
    q: [
      "En un informe se lee: «Diagnóstico: afasia. No se precisa más estudio». ¿Qué error de razonamiento contiene?|Confunde el síndrome con su causa|Confunde la causa con la red cerebral|Confunde la función con su consecuencia|La afasia describe síntomas. Queda por saber qué enfermedad los produce: ictus, tumor, demencia…",
      "Marta ha sufrido un ictus. Entiende lo que le dicen y recuerda su día, pero no encuentra las palabras. Según las cuatro preguntas, ¿qué se acaba de responder?|Qué función falla y cuál se conserva|Qué red cerebral explica el problema|Qué cambia en su vida y qué se puede hacer|Describir lo que falla y lo que se conserva es la primera pregunta. La red, la causa y la vida diaria vienen después.",
      "¿Qué autor clásico se apartó de Hipócrates al señalar la sede del pensamiento?|Aristóteles|Alcmeón|Galeno|Aristóteles prefirió el corazón. Alcmeón y Galeno, como Hipócrates, defendieron el cerebro.",
      "¿Cuál es la idea moderna sobre la mente y el cerebro que recoge el temario?|La mente depende de la actividad cerebral|La mente y el cerebro se unen en la glándula pineal|La mente reside en los ventrículos del cerebro|Es una idea más modesta y más útil: la mente depende del cerebro y las lesiones permiten investigar cómo."
    ],
    inc: [
      "Sobre las cuatro preguntas ante un caso|Saber la enfermedad basta para conocer cómo vive la persona|Lo que se conserva importa tanto como lo que falla|La red cerebral se plantea antes que la enfermedad|La causa no dice por sí sola cómo vive la persona. Por eso la cuarta pregunta trata de su vida y de qué se puede hacer."
    ],
    seq: [
      "Las cuatro preguntas ante un caso|¿Qué función falla y cuál se conserva?>¿Qué red cerebral lo explica?>¿Qué enfermedad lo causa?>¿Qué cambia en su vida y qué se puede hacer?"
    ],
    cls: [
      "¿Síndrome o causa?|Síndrome: afasia; amnesia; heminegligencia|Causa: ictus; tumor cerebral; traumatismo"
    ] },
  { t: "Localizar o repartir",
    tip: "La discusión entre localizar funciones y repartirlas por todo el cerebro dura más de dos siglos. Gall, Broca y Wernicke buscaron partes o centros, mientras que Flourens, Lashley y Goldstein defendieron una visión global. Wernicke y, casi un siglo después, Geschwind pusieron el acento en las conexiones. Hoy se habla de redes con nodos especializados: ninguno hace lo mismo que su vecino, pero ninguno trabaja solo.",
    v: [
      "Localizacionismo=Postura que asigna cada función a una zona concreta",
      "Frenología=Pretendía leer el carácter en los bultos del cráneo",
      "Louis Victor Leborgne=Paciente de Broca que apenas podía decir «tan»",
      "Marc Dax=Apuntó en 1836 algo parecido al predominio izquierdo para hablar",
      "Acción de masa=El rendimiento depende de cuánto tejido se pierde",
      "Equipotencialidad=Dentro de un área, unas partes pueden asumir el trabajo de otras",
      "Síndrome de desconexión=Déficit por rotura del cable entre zonas que están sanas",
      "Hughlings Jackson=Avisó de que localizar la lesión de un síntoma no es localizar la función"
    ],
    g: [
      "En 1865, Broca defendió el predominio del ___ para hablar.|hemisferio izquierdo|hemisferio derecho|lóbulo occipital",
      "Lashley formuló sus principios a partir de experimentos con ___ y laberintos.|ratas|perros|palomas",
      "Geschwind recuperó en ___ las ideas de Wernicke sobre las conexiones.|1965|1929|1885",
      "La afasia que describió Wernicke cursa con habla ___ y mala comprensión.|fluida|telegráfica|escasa",
      "Si se rompe la conexión entre los centros del lenguaje, el modelo clásico predice que fallará la ___.|repetición|comprensión|articulación"
    ],
    tf: [
      "Gall acertó al defender que el cerebro es el órgano de la mente, aunque su método era falso.|V",
      "La resonancia del cerebro de Leborgne confirmó una lesión limitada a la superficie que Broca había descrito.|F|Dronkers et al. (2007) hallaron una lesión mucho más profunda de lo que Broca describió.",
      "Flourens defendió que la corteza actúa de forma global porque vio pérdidas generales más que selectivas.|V",
      "La equipotencialidad afirma que el déficit depende de la cantidad de tejido perdido.|F|Eso es la acción de masa. La equipotencialidad dice que unas partes de un área pueden suplir a otras."
    ],
    q: [
      "Un paciente entiende lo que oye y habla con soltura, pero no puede repetir frases. Los centros del lenguaje parecen sanos. ¿Qué idea lo explica mejor?|La desconexión de Geschwind|La acción de masa de Lashley|La equipotencialidad de Lashley|Las zonas están sanas y lo roto es el cable que las une. Ya el modelo de Wernicke y Lichtheim predecía el fallo de repetición.",
      "¿Qué añadió Wernicke en 1874 a la idea de los centros?|Que el lenguaje depende de centros conectados|Que el lenguaje ocupa por igual toda la corteza|Que el lenguaje depende del hemisferio derecho|Wernicke describió otra afasia y propuso un lenguaje basado en centros conectados. Lichtheim amplió el modelo en 1885.",
      "Un titular dice: «Hallan la zona de la música: al lesionarse, se pierde el ritmo». ¿Qué objetaría Hughlings Jackson?|Que localizar el síntoma no localiza la función|Que el déficit depende solo del tejido perdido|Que hacen falta dos lesiones en la misma zona|Localizar la lesión que causa un síntoma no equivale a localizar la función.",
      "¿Por qué pudo estudiarse con resonancia el cerebro de Leborgne siglo y medio después?|Porque se conservó entero, sin cortar|Porque Broca dejó láminas muy detalladas|Porque se conservaron cortes muy finos|Se guardó entero, y eso permitió a Dronkers et al. (2007) examinarlo con resonancia de alta resolución."
    ],
    inc: [
      "Sobre la polémica entre localizar y repartir|Broca halló el centro exacto del lenguaje|Goldstein defendió una visión global de la persona|Hoy se habla de redes con nodos especializados|Las lesiones de sus pacientes eran más profundas, y el área que señaló no coincide del todo con la que hoy lleva su nombre."
    ],
    seq: [
      "De los centros a las redes|Broca presenta el caso Leborgne (1861)>Wernicke describe otra afasia (1874)>Lichtheim amplía el modelo (1885)>Lashley publica sus experimentos (1929)>Geschwind recupera la desconexión (1965)>Boes et al. mapean redes de lesión (2015)"
    ],
    cls: [
      "Autor y postura|Visión global: Flourens; Lashley; Goldstein|Centros y conexiones: Wernicke; Lichtheim; Geschwind"
    ] },
  { t: "Luria y los sistemas funcionales",
    tip: "Para Luria, una función compleja como escribir no vive en un punto ni en todas partes: es un sistema funcional en el que cada zona aporta algo distinto. Distinguió tres unidades: tono y vigilia, recepción y almacenamiento de la información, y programación, regulación y verificación. La forma de fallar indica qué pieza se ha perdido, y por eso defendía una evaluación cualitativa. Hoy se mezcla con la tradición psicométrica.",
    v: [
      "Sistema funcional=Conjunto de zonas que cooperan en una función, cada una con su aportación",
      "Primera unidad funcional=Mantiene el tono y la vigilia",
      "Segunda unidad funcional=Recibe, analiza y guarda la información",
      "Tercera unidad funcional=Programa, regula y verifica la actividad",
      "Zonas terciarias=Combinan la información de varias modalidades",
      "Evaluación cualitativa=Se fija en cómo se llega al error, no solo en cuántos hay",
      "Edith Kaplan=Figura del enfoque de proceso de Boston",
      "NEURONORMA=Proyecto que aportó normas españolas propias"
    ],
    g: [
      "La primera unidad funcional depende del tronco, el sistema ___ y estructuras límbicas.|reticular|piramidal|vestibular",
      "La tercera unidad funcional corresponde al lóbulo ___.|frontal|parietal|temporal",
      "Las zonas ___ organizan la información de una sola modalidad.|secundarias|terciarias|límbicas",
      "Halstead y Reitan representan la tradición ___.|psicométrica|cualitativa|frenológica",
      "El Test Barcelona es obra de Jordi ___.|Peña-Casanova|Kaplan|Geschwind"
    ],
    tf: [
      "Para Luria, lesiones en lugares diferentes pueden alterar la misma función compleja.|V",
      "Luria fue un localizacionista estricto que asignó la escritura a un único centro.|F|Propuso sistemas funcionales: equipos de zonas en los que cada una aporta algo distinto.",
      "La segunda unidad funcional programa la conducta, y la tercera recibe y guarda la información.|F|Es al revés: la segunda recibe, analiza y guarda, y la tercera programa, regula y verifica.",
      "El enfoque de proceso de Boston usa tests con normas y observa además la estrategia de la persona.|V"
    ],
    q: [
      "Al copiar una figura, una persona repite el mismo trazo una y otra vez sin detenerse. ¿Qué unidad de Luria parece fallar?|La tercera|La segunda|La primera|No regula ni verifica lo que hace, algo propio de la tercera unidad, que corresponde al lóbulo frontal.",
      "Dos personas obtienen la misma nota en una prueba de copia: una coloca mal las partes y otra se duerme a mitad. ¿Qué diría Luria?|Que el significado de cada fallo es distinto|Que la misma nota indica una lesión similar|Que habría que sumar más pruebas con normas|La puntuación coincide, pero en un caso falla el análisis del espacio y en el otro, la activación.",
      "Un paciente explica bien cómo se hace una tarea, no la hace y no advierte sus errores. ¿En qué zona se piensa primero?|El lóbulo frontal|El lóbulo occipital|El tronco del encéfalo|Saber hacer algo y no hacerlo, o no darse cuenta del error, apunta a la tercera unidad funcional.",
      "¿Qué diferencia a la tradición de Luria de la de Halstead y Reitan?|Elige las pruebas según el caso|Aplica la misma batería a todos|Compara a cada persona con normas|La tradición psicométrica usa baterías iguales para todos y con normas. La cualitativa elige las pruebas según el caso."
    ],
    inc: [
      "Sobre las unidades funcionales de Luria|La primera unidad ocupa las zonas posteriores|Toda actividad mental necesita a las tres unidades|Las zonas primarias están cerca del sentido o del movimiento|Las zonas parietal, temporal y occipital son la segunda unidad. La primera depende del tronco y el sistema reticular."
    ],
    seq: [],
    cls: [
      "Unidad funcional de Luria|Primera: tronco; tono y vigilia; todo va lento si falla|Segunda: parietal, temporal y occipital; análisis de la información|Tercera: lóbulo frontal; verificación de la actividad"
    ] },
  { t: "Disociaciones: cómo razona un neuropsicólogo",
    tip: "Las lesiones ayudan a averiguar si dos funciones son independientes. La asociación es una prueba débil, porque pueden dañarse a la vez zonas vecinas. La disociación simple deja la duda de si una tarea es solo más fácil. La doble disociación, con dos patrones opuestos en pacientes o grupos distintos, evita esa explicación. Todo ello supone modularidad, sustractividad y universalidad, que son aproximaciones.",
    v: [
      "Asociación=El paciente falla a la vez en A y en B",
      "Disociación simple=El paciente falla en A y conserva B",
      "Doble disociación=Dos pacientes con patrones opuestos de fallo y conservación",
      "Modularidad=Supuesto de que la mente tiene componentes relativamente separables",
      "Sustractividad=Supuesto de que la lesión quita piezas y no añade otras nuevas",
      "Universalidad=Supuesto de que las personas sanas se parecen en su organización básica",
      "VLSM=Mapeo estadístico entre lesión y síntoma, punto por punto del cerebro",
      "Mapeo de redes de lesión=Busca la red común a lesiones en sitios diferentes con el mismo síntoma"
    ],
    g: [
      "La doble disociación se atribuye a Hans-Lukas ___ (1955).|Teuber|Goldstein|Lichtheim",
      "K. F. tenía muy pobre la memoria ___ y, en cambio, aprendía a largo plazo.|verbal inmediata|visual remota|autobiográfica",
      "El artículo de 1970 sobre K. F. lo firmaron Shallice y ___.|Warrington|Milner|Kaplan",
      "La limitación de la disociación simple es que la tarea conservada quizá sea más ___.|fácil|larga|antigua",
      "El método VLSM compara a los pacientes ___ del cerebro.|punto por punto|lóbulo por lóbulo|red por red"
    ],
    tf: [
      "Lesiones en sitios distintos pueden causar el mismo síntoma si pertenecen a una misma red.|V",
      "Una disociación simple demuestra que hay dos sistemas separados.|F|Queda la duda de que la tarea conservada sea más fácil. La doble disociación evita esa explicación.",
      "La doble disociación exige que un mismo paciente falle primero en A y más tarde en B.|F|Exige dos pacientes, o dos grupos, con patrones opuestos.",
      "La reorganización del cerebro tras la lesión limita el supuesto de sustractividad.|V"
    ],
    q: [
      "Tras una lesión, Rosa no reconoce caras pero sí objetos. Un colega concluye que son dos sistemas independientes. ¿Qué falta para sostenerlo?|Otro paciente con el patrón inverso|Otro paciente con el mismo patrón|Otra prueba de caras a la misma paciente|Con una disociación simple cabe que los objetos sean más fáciles. Hace falta alguien que falle en objetos y conserve las caras.",
      "Un paciente falla al calcular y al distinguir derecha e izquierda. ¿Por qué no prueba que compartan mecanismo?|Porque pueden dañarse juntas zonas vecinas|Porque una de las tareas puede ser más sencilla|Porque harían falta patrones opuestos en él mismo|Es una asociación, la prueba más débil: el daño simultáneo puede deberse solo a la cercanía.",
      "¿Qué hacía K. F. mejor que H. M.?|Aprender a largo plazo|Repetir series de números|Retener lo verbal inmediato|H. M. repetía series con normalidad, pero no retenía lo vivido minutos antes. K. F. mostraba el patrón contrario.",
      "¿Qué uso del estudio de Darby et al. (2018) sobre delitos tras una lesión sería abusivo?|Decidir si un acusado es culpable|Describir lesiones conectadas con una red|Mostrar que los lugares lesionados variaban|Las 17 lesiones conectaban con la misma red, pero el estudio no sirve para predecir delitos ni para decidir la culpabilidad."
    ],
    inc: [
      "Sobre los supuestos al razonar con casos únicos|Se han demostrado de forma definitiva|La sustractividad niega que la lesión añada piezas|La modularidad habla de componentes separables|Los tres son aproximaciones: el cerebro se reorganiza y las personas ya eran distintas antes de la lesión."
    ],
    seq: [
      "De la prueba más débil a la más fuerte|Asociación>Disociación simple>Doble disociación"
    ],
    cls: [
      "¿H. M. o K. F.?|H. M.: repetía bien series de números; casi no formaba recuerdos nuevos|K. F.: memoria verbal inmediata muy pobre; aprendía a largo plazo; Shallice y Warrington (1970)"
    ] }
] },
{ n: 2, t: "Ver el cerebro por dentro", cap: 1, pir: "media", mods: [
  { t: "Imagen estructural: la forma",
    tip: "La imagen estructural enseña cómo es el cerebro, no cómo funciona. La TC es rápida, usa rayos X y detecta bien la sangre reciente, así que suele ser la primera prueba en urgencias. La RM no usa radiación ionizante y da más detalle, con secuencias que resaltan cosas distintas. La tractografía no fotografía axones: reconstruye trayectorias a partir del movimiento del agua.",
    v: [
      "TC=Imagen rápida con rayos X que detecta bien la sangre reciente",
      "RM=Imagen con campo magnético y ondas de radio, sin radiación ionizante",
      "Secuencia T1=Resalta la anatomía y ayuda a ver atrofia y a medir volúmenes",
      "T2 y FLAIR=Resaltan el exceso de agua y ayudan a ver lesiones de la sustancia blanca",
      "Secuencia de susceptibilidad=Resalta el hierro de la sangre y ayuda a ver microhemorragias",
      "Tractografía=Reconstrucción calculada de los grandes haces de sustancia blanca",
      "Escala de Scheltens=Puntúa de 0 a 4 la atrofia temporal medial",
      "Escala de Fazekas=Puntúa de 0 a 3 las lesiones de la sustancia blanca"
    ],
    g: [
      "Para ver una isquemia muy reciente ayuda la secuencia de ___.|difusión|susceptibilidad|tractografía",
      "La secuencia de susceptibilidad resalta el ___ de la sangre.|hierro|oxígeno|azúcar",
      "La tractografía parte de imágenes de ___.|difusión|perfusión|contraste",
      "La escala de Scheltens valora la atrofia temporal ___.|medial|lateral|anterior",
      "Para medir volúmenes cerebrales se usa sobre todo la secuencia ___.|T1|T2|FLAIR"
    ],
    tf: [
      "Los hilos de una tractografía son trayectorias calculadas a partir de cómo se mueve el agua.|V",
      "La RM usa rayos X, y por eso ofrece más detalle del tejido que la TC.|F|La RM usa un campo magnético y ondas de radio. La que combina radiografías es la TC.",
      "Algunos implantes o la dificultad para estar quieto pueden impedir una RM.|V",
      "La escala de Fazekas puntúa la atrofia temporal medial.|F|Fazekas puntúa las lesiones de la sustancia blanca. La atrofia temporal medial se valora con Scheltens."
    ],
    q: [
      "Llega a urgencias una mujer con debilidad brusca de un brazo y hay que saber cuanto antes si ha sangrado. ¿Qué imagen suele pedirse primero?|Una TC|Un PET de tau|Una tractografía|La TC es rápida, está disponible en casi cualquier hospital y detecta bien la sangre reciente.",
      "Un paciente ve su tractografía y dice: «Qué nítidos se ven mis axones». ¿Qué se le debería aclarar?|Que son trayectorias calculadas|Que son axones muy ampliados|Que son vasos teñidos por contraste|El programa reconstruye haces a partir del movimiento del agua. No son axones fotografiados uno a uno.",
      "En la resonancia de un hombre de 74 años se lee «atrofia temporal medial leve para la edad». ¿Cómo se interpreta?|Como un dato que hay que cruzar con otros|Como una confirmación de alzhéimer inicial|Como una prueba de que su memoria es normal|Hay que cruzarlo con la historia, las pruebas cognitivas y la vida diaria. Por sí solo no diagnostica alzhéimer.",
      "Se sospechan microhemorragias. ¿Qué secuencia de RM las muestra mejor?|Susceptibilidad|Difusión|FLAIR|La susceptibilidad resalta el hierro de la sangre. La difusión sirve para la isquemia muy reciente, y FLAIR, para la sustancia blanca."
    ],
    inc: [
      "Sobre la imagen estructural|Muestra qué zonas trabajan durante una tarea|Enseña la forma, las cavidades y las lesiones|La TC da menos detalle del tejido que la RM|La imagen estructural enseña cómo es el cerebro, no cómo funciona. La actividad se estudia con técnicas funcionales."
    ],
    seq: [],
    cls: [
      "¿TC o RM?|TC: rayos X; primera prueba habitual en urgencias; menos detalle del tejido|RM: campo magnético; sin radiación ionizante; secuencias T1 y FLAIR"
    ] },
  { t: "Imagen funcional y eléctrica: la actividad",
    tip: "El EEG y la MEG captan señales directas de las neuronas y son muy precisos en el tiempo. La fMRI mide la señal BOLD, ligada al oxígeno de la sangre, no la actividad neuronal directa. El PET muestra metabolismo o depósitos de amiloide y tau. La TMS y la tDCS no miden: modifican por un momento la actividad de una zona y permiten estudiar si es necesaria.",
    v: [
      "EEG=Registra la actividad eléctrica desde el cuero cabelludo, con precisión de milisegundos",
      "MEG=Mide los campos magnéticos asociados a la actividad neuronal",
      "Potenciales evocados=Respuesta promedio del registro eléctrico a un estímulo",
      "Señal BOLD=Cambio ligado al oxígeno en sangre que mide la fMRI",
      "FDG-PET=Imagen del consumo de glucosa del cerebro",
      "DaTSCAN=Variante de SPECT que examina el transportador de dopamina",
      "Test de Wada=Anestesia breve de un hemisferio para lateralizar funciones",
      "TMS=Estimulación magnética que cambia por un momento la actividad de una zona"
    ],
    g: [
      "La señal BOLD depende del ___ de la sangre.|oxígeno|azúcar|potasio",
      "Para saber cuándo ocurre algo en el cerebro, conviene el ___.|EEG|PET|SPECT",
      "En la enfermedad de Alzheimer, la FDG-PET suele mostrar menos metabolismo ___.|temporoparietal|occipital y cerebeloso|frontal y temporal anterior",
      "El Wada y la fMRI discreparon en el ___ de 229 personas con epilepsia.|14 %|41 %|4 %",
      "La fNIRS usa ___ para estimar cambios de oxígeno en la corteza superficial.|luz|radio|calor"
    ],
    tf: [
      "La fMRI mide de forma directa la actividad eléctrica de las neuronas.|F|Mide la señal BOLD, un cambio en la sangre oxigenada que llega unos segundos después.",
      "El PET puede mostrar depósitos de amiloide o de tau según el marcador utilizado.|V",
      "El PET es la técnica con mejor resolución temporal.|F|Es una trampa típica. La mejor resolución temporal es la del EEG y la MEG, en milisegundos.",
      "La fMRI y el test de Wada discrepan sobre todo cuando el lenguaje es bilateral.|V"
    ],
    q: [
      "Un equipo quiere saber en qué milisegundo distingue el cerebro una palabra real de una inventada. ¿Qué técnica le conviene?|Los potenciales evocados|La resonancia funcional|El PET con glucosa marcada|Derivan del EEG, que trabaja en milisegundos. La fMRI depende de la sangre, que llega segundos después.",
      "Un hombre presenta alucinaciones visuales y parkinsonismo, y su FDG-PET muestra hipometabolismo occipital. ¿Hacia dónde orienta la imagen?|Cuerpos de Lewy|Enfermedad de Alzheimer|Demencia frontotemporal|El patrón occipital orienta a cuerpos de Lewy. El alzhéimer es temporoparietal y la frontotemporal, frontal y temporal anterior.",
      "¿Qué diferencia a la TMS del EEG?|La TMS modifica la actividad de una zona|La TMS registra campos magnéticos débiles|La TMS mide el metabolismo de la glucosa|La TMS y la tDCS no miden, sino que cambian por un momento la actividad. Los campos magnéticos los registra la MEG.",
      "Antes de una cirugía de epilepsia se quiere lateralizar el lenguaje sin una técnica invasiva. ¿Cuál se elige?|La fMRI|El test de Wada|El PET de tau|La fMRI no es invasiva. El test de Wada adormece un hemisferio durante unos minutos."
    ],
    inc: [
      "Sobre las técnicas funcionales|La MEG es más barata y común que el EEG|El EEG es clave en epilepsia y en el sueño|El SPECT muestra la perfusión cerebral|La MEG localiza algo mejor que el EEG, pero es cara y escasa."
    ],
    seq: [],
    cls: [
      "Qué hace cada técnica|Señal directa: EEG; MEG; potenciales evocados|Señal indirecta: fMRI; PET; SPECT|Modifica la actividad: TMS; tDCS"
    ] },
  { t: "De la lesión a la red",
    tip: "Hoy interesa tanto con quién habla una zona como lo que hace. Yeo et al. (2011) describieron grandes redes corticales a partir de la actividad coordinada en reposo. La diasquisis explica que una lesión apague en parte zonas alejadas pero conectadas. La fMRI y el PET muestran correlación, mientras que las lesiones y la estimulación permiten hablar de causa con más fuerza.",
    v: [
      "Red por defecto=Recuerdos propios, imaginar y dejar vagar la mente",
      "Red frontoparietal=Control y resolución de problemas",
      "Red de saliencia=Detectar lo importante",
      "Red dorsal de atención=Dirigir el foco a voluntad",
      "Red ventral de atención=Reorientarse ante lo inesperado",
      "Diasquisis=Baja la función de zonas alejadas pero conectadas con la lesión",
      "Constantin von Monakow=Autor de la idea de que una lesión apaga zonas conectadas a distancia",
      "Yeo et al. (2011)=Describieron grandes redes corticales a partir de la actividad en reposo"
    ],
    g: [
      "Reorientarse ante un ruido inesperado es propio de la red ___ de atención.|ventral|dorsal|frontal",
      "Dejar vagar la mente se relaciona con la red ___.|por defecto|de saliencia|dorsal de atención",
      "La activación en fMRI durante una tarea aporta una prueba de ___.|correlación|necesidad|causalidad",
      "La ___ ayuda a explicar que el déficit inicial parezca mayor que la lesión.|diasquisis|tractografía|equipotencialidad",
      "Las redes en reposo se detectan porque algunas regiones suben y bajan su actividad ___.|a la vez|por turnos|al azar"
    ],
    tf: [
      "Parte de la mejoría temprana puede llegar cuando se recuperan zonas alejadas que la lesión había apagado.|V",
      "Si una zona se activa durante una tarea, queda probado que es necesaria para hacerla.|F|La activación es correlacional. La necesidad se estudia con lesiones y con estimulación.",
      "Según Siddiqi et al. (2022), manipular el cerebro permite hablar de causa con más fuerza que observar su actividad.|V",
      "La diasquisis es la extensión de la lesión al tejido vecino durante los primeros días.|F|Afecta a la función de zonas alejadas pero conectadas, no al tejido contiguo."
    ],
    q: [
      "Al leer, un voluntario activa los dos hemisferios. Un paciente con lesión izquierda no logra seguir frases. ¿Qué se deduce sobre el lado derecho?|Que activarse no significa que baste por sí solo|Que solo se activa cuando el izquierdo está lesionado|Que es el responsable principal de leer las frases|La activación es correlacional. La lesión muestra que el hemisferio derecho no bastaba por sí solo.",
      "Tres días después de un ictus pequeño, una paciente tiene un déficit mucho mayor de lo esperable, que mejora en semanas. ¿Qué concepto ayuda a entenderlo?|La diasquisis|La inferencia inversa|La acción de masa|Zonas alejadas pero conectadas bajan su función y luego se recuperan en parte.",
      "¿Qué diseño informa mejor sobre si una zona es imprescindible para nombrar objetos?|Estimularla y ver si se altera la tarea|Registrar su señal BOLD durante la tarea|Medir su conexión con otras zonas en reposo|La estimulación manipula el cerebro y aporta una prueba causal. Las otras dos opciones son correlacionales.",
      "Un conductor mantiene por decisión propia la vista en el semáforo. ¿Qué red describe mejor esa función?|La dorsal de atención|La ventral de atención|La red por defecto|La red dorsal dirige la atención a voluntad. La ventral la reorienta ante lo inesperado."
    ],
    inc: [
      "Sobre la correlación y la causa|El PET demuestra qué zonas son necesarias|Las lesiones informan sobre lo imprescindible|La fMRI muestra qué zonas se activan|El PET, como la fMRI, muestra qué zonas se activan: es correlación. Lo necesario se estudia con lesiones y estimulación."
    ],
    seq: [],
    cls: [
      "Tipo de prueba|Correlación: fMRI durante una tarea; PET durante una tarea|Causa: efecto de una lesión; efecto de la estimulación"
    ] },
  { t: "Lo que una imagen no puede decir",
    tip: "Una imagen convence mucho, y por eso hay que conocer sus límites: la inferencia inversa, los falsos positivos, las decisiones del analista y las muestras pequeñas. Una resonancia normal no descarta una conmoción ni una demencia inicial, y una con lesiones no explica por sí sola la conducta. La imagen ayuda a responder dónde y qué enfermedad. La evaluación neuropsicológica, qué función y qué consecuencias.",
    v: [
      "Inferencia inversa=Deducir un estado mental a partir de una zona activa",
      "Eklund et al. (2016)=Hallaron demasiados falsos positivos en algunos análisis habituales de fMRI",
      "Botvinik-Nezer et al. (2020)=Dieron los mismos datos a setenta equipos y las conclusiones variaron",
      "Marek et al. (2022)=Relacionar cerebro y conducta entre personas exige miles de participantes",
      "Falso positivo=Efecto que el análisis da por real cuando no debería aparecer ninguno",
      "Plan de análisis previo=Decisiones publicadas de antemano, antes de examinar los datos",
      "PET de amiloide positivo=Indica depósitos en el cerebro, pero no equivale a tener demencia",
      "Evaluación neuropsicológica=Aclara qué función falla y qué consecuencias tiene"
    ],
    g: [
      "«Se activa la amígdala, luego siente miedo» es un ejemplo de inferencia ___.|inversa|causal|directa",
      "Eklund et al. (2016) analizaron registros reales de personas en ___, repartidas en grupos al azar.|reposo|coma|tratamiento",
      "Ninguno de los ___ equipos siguió el mismo procedimiento que otro.|setenta|treinta|nueve",
      "Según Marek et al. (2022), relacionar cerebro y conducta entre personas exige ___ de participantes.|miles|cientos|decenas",
      "Muchas personas mayores tienen lesiones de sustancia ___ y hacen vida normal.|blanca|gris|negra"
    ],
    tf: [
      "Eklund et al. (2016) demostraron que toda la investigación con fMRI es falsa.|F|Mostraron que algunos métodos daban demasiados falsos positivos, y eso obligó a mejorar los análisis.",
      "Una resonancia normal no descarta una conmoción ni una demencia en fase inicial.|V",
      "Si la resonancia sale normal, cabe concluir que los síntomas son psicológicos.|F|Es un mito. Hay alteraciones que la imagen habitual no muestra, y eso no vuelve imaginarios los síntomas.",
      "La amígdala también responde a la novedad o a lo relevante, no solo al miedo.|V"
    ],
    q: [
      "Una mujer de 68 años tiene un PET de amiloide positivo, pruebas de memoria normales y una vida autónoma. ¿Qué es correcto decirle?|Que el resultado no equivale a demencia|Que tiene una demencia en fase inicial|Que el PET se ha equivocado con seguridad|Un PET de amiloide positivo no equivale a tener demencia. Hay que integrarlo con las pruebas y la vida diaria.",
      "Un titular afirma, con 30 escáneres, que el grosor de una zona predice la inteligencia de cada persona. ¿Qué límite pesa más?|El tamaño de la muestra|La inferencia inversa|El uso de radiación|Relacionar diferencias entre cerebros con diferencias de conducta exige miles de participantes (Marek et al., 2022).",
      "La resonancia de un paciente es casi normal, pero falla en memoria y ha dejado de llevar sus cuentas. ¿Qué se hace con la contradicción?|Se busca por qué no coinciden las fuentes|Se da prioridad a la imagen por ser objetiva|Se descartan las pruebas por ser menos fiables|Las tres fuentes valen más juntas. Si una contradice a las otras, no se elige la más vistosa: se busca la razón.",
      "¿Qué lección práctica se extrae del estudio de los setenta equipos?|Pedir planes previos, datos abiertos y réplicas|Desconfiar de cualquier estudio hecho con fMRI|Usar siempre el mismo procedimiento de análisis|La lección no es desconfiar de todo, sino pedir planes de análisis publicados de antemano, datos abiertos y réplicas."
    ],
    inc: [
      "Sobre los límites de la imagen|La imagen mide cómo recuerda una persona|Una misma zona participa en muchas funciones|Una resonancia con lesiones no explica sola la conducta|La imagen no mide el rendimiento. Para saber cómo recuerda, habla o planifica una persona hay que evaluarla."
    ],
    seq: [],
    cls: [
      "¿Quién responde mejor?|La imagen: dónde está el daño; qué enfermedad puede haber|La evaluación neuropsicológica: qué función falla; qué consecuencias tiene"
    ] }
] },
{ n: 3, t: "El ictus y sus huellas", cap: 2, pir: "alta", mods: [
  { t: "Tipos de ictus y territorios",
    tip: "Un ictus es la pérdida brusca de función cerebral por un problema en el riego. La mayoría son isquémicos, por una arteria taponada, y el resto, hemorrágicos. El AIT no deja infarto, pero es un aviso urgente. Cada arteria anuncia un déficit: pierna y apatía, cerebral anterior. Afasia, media izquierda. Negligencia, media derecha. Alexia sin agrafia, posterior. Amnesia con confabulación, comunicante anterior.",
    v: [
      "Ictus isquémico=Falta de riego por obstrucción de una arteria",
      "Ictus hemorrágico=Sangrado dentro del cerebro o alrededor de él",
      "AIT=Síntomas transitorios por isquemia, sin infarto",
      "Infarto lacunar=Isquemia pequeña y profunda",
      "Hemorragia subaracnoidea=Sangrado alrededor del cerebro, a menudo por un aneurisma",
      "Émbolo=Material que llega de lejos y tapona la arteria",
      "Daño cerebral adquirido=Lesión aparecida tras un desarrollo previo normal",
      "IBERICTUS=Estudio español que calculó la incidencia de primeros ictus y AIT"
    ],
    g: [
      "La debilidad de la pierna con apatía orienta a la arteria cerebral ___.|anterior|posterior|media",
      "La alexia sin agrafia orienta a la arteria cerebral ___.|posterior|anterior|media izquierda",
      "La amnesia con confabulación orienta a un aneurisma de la comunicante ___.|anterior|posterior|media",
      "En IBERICTUS, el ___ de los primeros ictus fueron infartos.|81 %|61 %|16 %",
      "Ante cara torcida o habla alterada de repente hay que llamar al ___.|112|024|016"
    ],
    tf: [
      "En una TC, la derecha de la persona aparece a la izquierda de la imagen.|V",
      "El AIT es un episodio leve que puede esperar a la siguiente cita médica.|F|Es un aviso que se atiende con urgencia, aunque los síntomas desaparezcan sin dejar infarto.",
      "Los 187 episodios anuales por cada 100.000 habitantes de IBERICTUS incluyen los ictus recurrentes.|F|La cifra se refiere solo a primeros episodios, sumando ictus y AIT.",
      "En España viven más personas con daño cerebral adquirido por ictus que por traumatismo.|V"
    ],
    q: [
      "De repente, Julia pierde fuerza en la cara y el brazo derechos y no encuentra las palabras. ¿Qué arteria orienta el cuadro?|Cerebral media izquierda|Cerebral media derecha|Cerebral anterior izquierda|Debilidad de cara y brazo derechos con afasia es el patrón típico de la cerebral media izquierda.",
      "Tras romperse un aneurisma, un hombre cuenta como ciertos viajes que nunca hizo y se muestra desinhibido. ¿Qué arteria orienta?|Comunicante anterior|Cerebral media derecha|Cerebral posterior|La amnesia con confabulación y la desinhibición orientan a la comunicante anterior, no a la cerebral media.",
      "Una paciente deja de reconocer caras y pierde medio campo visual tras un infarto. ¿Qué territorio es el más probable?|El de la cerebral posterior|El de la cerebral anterior|El de la cerebral media izquierda|Hemianopsia, prosopagnosia, amnesia y alexia sin agrafia son propias del territorio posterior.",
      "¿Por qué el infarto de la cerebral media afecta a tantas funciones?|Porque riega casi toda la cara lateral|Porque riega la cara medial de los lóbulos|Porque riega el tronco y el cerebelo|La cerebral media ocupa casi toda la cara lateral del cerebro."
    ],
    inc: [
      "Sobre los territorios arteriales|La anosognosia es típica de la media izquierda|El mutismo es posible en la cerebral anterior|La aprosodia es típica de la media derecha|La anosognosia acompaña a la heminegligencia en el territorio de la cerebral media derecha."
    ],
    seq: [],
    cls: [
      "Territorio arterial|Cerebral anterior: debilidad de la pierna; apatía; mutismo|Cerebral media derecha: heminegligencia; anosognosia; aprosodia|Cerebral posterior: alexia sin agrafia; prosopagnosia; pérdida de medio campo visual"
    ] },
  { t: "Qué deja en la cognición",
    tip: "En el primer año tras un ictus, el 38 % de las personas tiene deterioro cognitivo sin demencia. Lo más frecuente es la lentitud, la falta de atención y los fallos ejecutivos, y la memoria suele afectarse menos. Un cribado pensado para la demencia, como el MoCA, puede engañar si hay afasia o negligencia. Por eso se diseñó el Oxford Cognitive Screen, y conviene evaluar varias veces y preguntar por la vida real.",
    v: [
      "Velocidad de procesamiento=Si falla, todo cuesta más tiempo, como contestar o cruzar una calle",
      "Funciones ejecutivas=Permiten planificar, cambiar de tarea y corregirse",
      "MoCA=Cribado breve que exige hablar, entender y mirar a los dos lados de la hoja",
      "Oxford Cognitive Screen=Cribado para ictus, adaptado a afasia y negligencia",
      "Perfil por funciones=Resultado desglosado que sustituye a una sola nota global",
      "Sexton et al. (2019)=Revisión que halló un 38 % de deterioro sin demencia en el primer año",
      "Hoja a la derecha=Adaptación de la prueba útil para quien tiene negligencia izquierda",
      "Responder señalando=Adaptación de la prueba útil para quien tiene afasia"
    ],
    g: [
      "En el primer año tras un ictus, el ___ de las personas presenta deterioro cognitivo sin demencia.|38 %|31 %|53 %",
      "El Oxford Cognitive Screen dura entre 15 y ___ minutos.|20|40|60",
      "Tras un ictus, la memoria a menudo falla por un problema en la ___ de la información.|entrada|evocación|consolidación",
      "En general, tras un ictus la función menos afectada de estas es ___.|la memoria|la atención|la velocidad",
      "Con una lesión derecha, el déficit añadido más típico es la ___.|heminegligencia|afasia|alexia"
    ],
    tf: [
      "El Oxford Cognitive Screen da un perfil por funciones en lugar de una sola nota.|V",
      "Una puntuación baja en el MoCA tras un ictus prueba una mala cognición general.|F|La afasia o la negligencia pueden bajar la nota por razones que no son una mala cognición general.",
      "La memoria es la función más afectada tras un ictus, por delante de la velocidad y la atención.|F|En general se afecta menos que la velocidad, la atención y las funciones ejecutivas.",
      "Conviene evaluar en más de un momento, porque en los primeros días hay confusión, fatiga y mejoría rápida.|V"
    ],
    q: [
      "Tras un ictus derecho, Ramiro obtiene una nota baja en una prueba breve. Se observa que no lee la parte izquierda de cada línea. ¿Qué se concluye?|La negligencia puede explicar la nota|Hay una demencia que ya venía de antes|Falla sobre todo la memoria verbal|La prueba exige mirar a los dos lados de la hoja. La negligencia baja la nota sin que haya una mala cognición general.",
      "Hay que cribar la cognición de una persona con afasia tras un ictus. ¿Qué opción es más adecuada?|El Oxford Cognitive Screen|El MoCA en su versión habitual|La batería completa el primer día|Se diseñó para el ictus y permite responder señalando. El MoCA penaliza la afasia.",
      "Nuria camina y habla bien tras un ictus, pero a media mañana está agotada y no puede volver al trabajo. ¿Qué debe saber su familia?|Que es una secuela que no se ve|Que es falta de ganas y se le pasará|Que está exagerando sus síntomas|Lo invisible también incapacita. Si nadie lo explica, la familia puede pensar que es falta de ganas.",
      "¿Cómo se adapta una prueba en papel a quien tiene negligencia izquierda?|Colocándola centrada o a la derecha|Colocándola lo más a la izquierda posible|Pidiendo que responda siempre de palabra|Así la hoja queda en la parte del espacio que atiende, y el resultado depende menos de la negligencia."
    ],
    inc: [
      "Sobre evaluar la cognición tras un ictus|Con una sola evaluación en el hospital basta|Se pregunta si la persona cocina o lleva las facturas|La prueba se adapta al déficit de cada persona|Conviene evaluar en más de un momento: en los primeros días hay confusión, fatiga y mejoría rápida."
    ],
    seq: [],
    cls: [
      "Cribado tras un ictus|MoCA: exige hablar y entender; puede penalizar la afasia|Oxford Cognitive Screen: permite responder señalando; perfil por funciones; diseñado para el ictus"
    ] },
  { t: "Ánimo, fatiga y apatía",
    tip: "La depresión aparece en el 31 % de las personas tras un ictus y se puede tratar. No debe confundirse con la apatía, que es falta de iniciativa sin gran malestar, ni con la labilidad emocional, un llanto o una risa que no corresponden a lo que se siente. La fatiga es muy frecuente y no se arregla solo con dormir. Todas pueden coincidir, y en la afasia se exploran con escalas visuales, informantes y observación.",
    v: [
      "Depresión tras un ictus=Ánimo triste o vacío, con frecuentes ideas de culpa y baja iniciativa",
      "Apatía=Falta de iniciativa, no necesariamente con tristeza",
      "Labilidad emocional=Llanto o risa que no corresponden a lo que se siente",
      "Fatiga tras un ictus=Agotamiento que puede surgir con poco esfuerzo mental y no cede solo con dormir",
      "Hackett y Pickles (2014)=Metaanálisis de 61 estudios que halló un 31 % de depresión",
      "Descansos programados=Se colocan antes del agotamiento para repartir el esfuerzo",
      "Escala visual de ánimo=Recurso para valorar la tristeza de quien tiene afasia",
      "024=Línea gratuita de atención ante ideas de suicidio, disponible siempre"
    ],
    g: [
      "Entre uno y cinco años después del ictus, la frecuencia de depresión es del ___.|25 %|31 %|10 %",
      "En la apatía, el ánimo suele ser ___.|neutro|triste|cambiante",
      "En la labilidad emocional, la iniciativa está ___.|conservada|perdida|reducida",
      "Los pensamientos de culpa son frecuentes en la ___.|depresión|apatía|labilidad",
      "Los descansos se programan ___ del agotamiento.|antes|después|a pesar"
    ],
    tf: [
      "La depresión, la apatía, la labilidad y la fatiga pueden darse juntas en una misma persona.|V",
      "Quien tiene apatía muestra casi siempre un ánimo triste y pensamientos de culpa.|F|Ese perfil es el de la depresión. En la apatía el ánimo es neutro y la culpa, rara.",
      "En la labilidad emocional, el ánimo suele ser normal entre los episodios.|V",
      "Preguntar por ideas de muerte a quien ha tenido un ictus es arriesgado y conviene evitarlo.|F|Se pregunta con naturalidad. Si aparecen ideas de muerte, hace falta atención profesional."
    ],
    q: [
      "Desde el ictus, Pablo no propone planes ni empieza nada. Dice que no está triste y que no le preocupa. ¿Qué es lo más probable?|Apatía|Depresión|Labilidad|Hay baja iniciativa con ánimo neutro y sin gran malestar. En la depresión habría tristeza o vacío y malestar.",
      "Una mujer se echa a reír en un funeral y no puede parar, aunque está apenada. ¿Cómo conviene reaccionar?|Esperar o cambiar de tema con calma|Preguntarle qué le ha hecho gracia|Tratarla como si estuviera deprimida|Es labilidad emocional: la risa no corresponde a lo que siente. Basta con esperar o cambiar de tema o de postura.",
      "Un paciente con afasia no contesta al cuestionario de ánimo y se anota «sin depresión». ¿Qué habría sido correcto?|Usar una escala visual y preguntar a su familia|Repetir el mismo cuestionario en voz más alta|Aplazar la valoración hasta que recupere el habla|No contestar no significa estar bien. Se recurre a escalas visuales, a quien le conoce y a la observación.",
      "¿Qué pregunta ayuda más a detectar la apatía?|«¿Te preocupa no hacerlo?»|«¿Sientes lo que parece?»|«¿Disfrutas de algo?»|«¿Sientes lo que parece?» explora la labilidad, y «¿Disfrutas de algo?», la depresión."
    ],
    inc: [
      "Sobre el ánimo tras un ictus|La fatiga desaparece si se duerme más|La apatía puede ser parte de la lesión|La depresión tiene causas mezcladas|La fatiga no se arregla solo con dormir y puede aparecer tras un esfuerzo mental pequeño."
    ],
    seq: [],
    cls: [
      "Depresión, apatía o labilidad|Depresión: ánimo triste o vacío; culpa frecuente; baja iniciativa con malestar|Apatía: ánimo neutro; baja iniciativa sin gran malestar|Labilidad: iniciativa conservada; ánimo normal entre episodios"
    ] },
  { t: "Demencia después de un ictus",
    tip: "Una regla sencilla: alrededor del 10 % ya tenía demencia antes del primer ictus, otro 10 % la desarrolla poco después y más de un tercio la presenta tras un ictus recurrente. En el estudio de Oxford, la demencia nueva al año iba del 5 % tras un AIT al 34 % tras un ictus grave. Por eso hay que preguntar cómo estaba la persona antes, prevenir otro ictus y dar las dos mitades de la cifra.",
    v: [
      "NIHSS=Escala que mide la gravedad de un ictus",
      "Infarto estratégico=Lesión pequeña en un lugar clave, como el tálamo, con gran efecto",
      "Reserva=Educación, actividad y salud general que modulan el riesgo",
      "Lesiones de pequeño vaso=Daño vascular previo que se suma al del ictus",
      "Ictus recurrente=Nuevo episodio, tras el cual más de un tercio presenta demencia",
      "Demencia previa al ictus=La tenía ya alrededor del 10 % antes del primer episodio",
      "Pendlebury y Rothwell (2009)=Revisión con 7.511 pacientes sobre demencia tras el ictus",
      "Estudio de Oxford=Siguió a 2.305 pacientes y midió la demencia nueva al año"
    ],
    g: [
      "Tras un ictus grave, la demencia nueva al año fue del ___.|34 %|10 %|53 %",
      "Tras un AIT, la demencia nueva al año fue del ___.|5 %|15 %|25 %",
      "La demencia afecta a más de ___ de las personas tras un ictus recurrente.|un tercio|la mitad|dos tercios",
      "Un infarto pequeño en el ___, por su lugar estratégico, puede afectar mucho a la cognición.|tálamo|cerebelo|bulbo",
      "Si la persona empeora poco a poco sin nuevos ictus, hay que pensar en ___.|otra enfermedad|una simulación|la edad"
    ],
    tf: [
      "Prevenir un segundo ictus es también una forma de proteger la cognición.|V",
      "Alrededor del 10 % de las personas ya tenía demencia antes del primer ictus.|V",
      "El riesgo de demencia al año es parecido tras un AIT que tras un ictus grave.|F|En el estudio de Oxford pasaba del 5 % tras un AIT al 34 % tras un ictus grave.",
      "A los seis meses del ictus ya no se puede mejorar más.|F|La mejoría se frena, pero no se cierra. Un programa intensivo ayudó a personas con afasia crónica."
    ],
    q: [
      "Antes de su ictus, a Carmen ya le hacían las cuentas y se repetía a menudo. ¿Qué hay que considerar?|Que hubiera un deterioro previo|Que el ictus causara todo el deterioro|Que exista una depresión sin tratar|Las dificultades previas apuntan a un deterioro anterior. Una de cada diez personas ya tenía demencia antes del ictus.",
      "Un familiar oye que «un tercio tiene demencia al año de un ictus grave». ¿Cómo se completa la información?|Diciendo que muchas personas no la tienen|Diciendo que el dato es falso para mayores|Diciendo que la cifra incluye a quienes la tenían|Conviene dar las dos mitades de la frase. Además, el 34 % es demencia nueva, sin contar a quienes ya la tenían.",
      "Seis meses después de un ictus, Luis sigue empeorando poco a poco sin nuevos episodios. ¿Qué conviene hacer?|Estudiar si hay otra enfermedad|Atribuirlo al ictus y esperar|Repetir solo la imagen inicial|Un empeoramiento gradual sin nuevos ictus obliga a pensar en algo más que el ictus.",
      "¿Qué debate sigue abierto sobre la demencia posterior al ictus?|Cuánto se debe al propio ictus|Si la gravedad inicial importa|Si se puede prevenir otro ictus|No está claro cuánto se debe al ictus y cuánto a enfermedades que ya estaban presentes. En cada persona suele ser difícil separarlo."
    ],
    inc: [
      "Sobre el riesgo de demencia tras un ictus|Un tercio la desarrolla tras el primer ictus|Influyen las lesiones previas de pequeño vaso|La reserva educativa y la actividad cuentan|Poco después del primer ictus la desarrolla alrededor del 10 %. La cifra de más de un tercio corresponde al ictus recurrente."
    ],
    seq: [
      "De menor a mayor frecuencia de demencia nueva al año (estudio de Oxford)|AIT>Ictus menor>Ictus grave"
    ],
    cls: [] }
] },
{ n: 4, t: "Traumatismo craneoencefálico", cap: 2, pir: "alta", mods: [
  { t: "Mecanismos y gravedad",
    tip: "Un TCE se describe con tres preguntas: si es abierto o cerrado, focal o difuso, primario o secundario. El daño secundario se puede prevenir en parte. La escala de Glasgow va de 3 a 15: grave 3–8, moderado 9–12 y leve 13–15. La duración de la amnesia postraumática informa del pronóstico, aunque sus cortes varían según los autores. El marco CBI-M propone describir cada caso con cuatro pilares.",
    v: [
      "TCE=Alteración de la función cerebral causada por una fuerza externa",
      "Lesión axonal difusa=Daño de fibras por aceleración y giro del cerebro",
      "Daño primario=El que ocurre en el momento del impacto",
      "Daño secundario=El que llega tras el impacto: edema, hipoxia, presión",
      "Contragolpe=Lesión en el lado opuesto al impacto",
      "Escala de Glasgow=Suma de respuesta ocular, verbal y motora, de 3 a 15",
      "Amnesia postraumática=Periodo de confusión sin guardar recuerdos tras el golpe",
      "CBI-M=Marco con clínica, biomarcadores, imagen y modificadores"
    ],
    g: [
      "Un Glasgow de 13 a 15 corresponde a un traumatismo ___.|leve|moderado|grave",
      "En la clasificación más extendida, una APT de más de una semana indica un TCE ___.|grave|leve|moderado",
      "La mínima puntuación posible en la escala de Glasgow es ___.|3|0|1",
      "Las contusiones son frecuentes en los polos frontales y ___.|temporales|parietales|occipitales",
      "En el traumatismo ___, algo atraviesa el cráneo y las meninges.|abierto|difuso|cerrado"
    ],
    tf: [
      "Puede haber un TCE sin que la cabeza golpee nada, por una sacudida brusca.|V",
      "El daño secundario ocurre en el instante del impacto y no se puede prevenir.|F|Llega después (hinchazón, falta de oxígeno, presión) y se puede prevenir en parte.",
      "En una serie de un hospital español, el perfil del TCE grave se había desplazado hacia personas mayores que se caen.|V",
      "Un paciente con un Glasgow de 8 tiene un traumatismo moderado.|F|El 8 pertenece al intervalo grave, de 3 a 8. El moderado va de 9 a 12."
    ],
    q: [
      "Un motorista llega con un Glasgow de 7 y su amnesia postraumática dura diez días. ¿Cómo se clasifica su TCE?|Grave|Moderado|Leve|El Glasgow de 7 está entre 3 y 8, y la APT supera la semana. Ambos datos indican un traumatismo grave.",
      "Tras un golpe en la frente, el escáner muestra una contusión en la región occipital. ¿Qué mecanismo lo explica?|El contragolpe|La lesión axonal difusa|El daño secundario|A veces la lesión aparece en el lado opuesto al impacto. Es una contusión focal, no un daño difuso de fibras.",
      "En la UCI se vigila la presión dentro del cráneo de una persona con un TCE. ¿Qué daño se intenta evitar?|El secundario|El primario|El focal|El primario ya ha ocurrido en el impacto. La presión, el edema y la hipoxia forman parte del daño secundario, prevenible en parte.",
      "¿Qué encontraron Nakase-Richardson et al. (2011) sobre la APT?|Más semanas, menos vuelta al trabajo|Más semanas, mejor memoria posterior|Su duración no informa del pronóstico|Cada semana más de APT reducía un 14 % las odds de haber vuelto al trabajo o a los estudios al cabo de un año."
    ],
    inc: [
      "Sobre la escala de Glasgow|Quien no responde en absoluto puntúa 0|Suma respuestas ocular, verbal y motora|El intervalo moderado va de 9 a 12|Cada respuesta vale al menos 1, así que el mínimo es 3, no 0."
    ],
    seq: [],
    cls: [
      "Gravedad del TCE|Leve: Glasgow 13–15; APT de menos de un día|Moderado: Glasgow 9–12; APT de uno a siete días|Grave: Glasgow 3–8; APT de más de una semana"
    ] },
  { t: "El traumatismo leve y la conmoción",
    tip: "Tras un TCE leve hay dos verdades. En grupo, los tests se recuperan pronto y el efecto deja de ser significativo hacia los tres meses. Aun así, al año el 53 % de quienes pasaron por centros de trauma decía tener limitaciones, frente al 38 % con lesiones ortopédicas. No miden lo mismo ni estudian a las mismas personas. Ayuda explicar pronto, descansar poco y volver de forma gradual.",
    v: [
      "Conmoción=Equivale a TCE leve con imagen normal o no indicada",
      "Rohling et al. (2011)=El efecto en los tests deja de ser significativo hacia los tres meses",
      "Nelson et al. (2019)=Halló limitaciones al año en el 53 % tras un TCE leve",
      "Grupo de lesión ortopédica=Comparación que mostró un 38 % de limitaciones al año",
      "Muestra de centros de trauma=Suele estar peor que la media de quienes se golpean",
      "Vuelta gradual=Retomar la actividad poco a poco tras un descanso breve",
      "Factores que alargan síntomas=Ansiedad, dolor, mal sueño, antecedentes y expectativas",
      "Señales de alarma=Vómitos repetidos, somnolencia creciente o convulsiones tras un golpe"
    ],
    g: [
      "En los tests, el efecto del TCE leve deja de ser significativo hacia los ___.|tres meses|tres días|dos años",
      "Al año, el ___ de quienes pasaron por centros de trauma con un TCE leve tenía limitaciones.|53 %|38 %|24 %",
      "También el ___ de quienes tuvieron una lesión ortopédica decía tener limitaciones al año.|38 %|53 %|14 %",
      "Tras un TCE leve se aconseja un descanso ___ y una vuelta gradual.|breve|prolongado|absoluto",
      "En el daño leve, la mayoría se recupera bien con ___ adecuada.|información|medicación|cirugía"
    ],
    tf: [
      "Que influyan factores psicológicos en los síntomas no significa que sean inventados.|V",
      "Tras una conmoción conviene pasar un mes a oscuras para que el cerebro se recupere.|F|Se recomienda un descanso breve y una vuelta gradual, ni forzar ni encerrarse a oscuras.",
      "Los síntomas típicos incluyen dolor de cabeza, mareo, lentitud e irritabilidad.|V",
      "Unos tests normales a los tres meses prueban que las quejas de la persona son fingidas.|F|Un test dura minutos en una sala tranquila, y la vida exige mucho más. No miden lo mismo."
    ],
    q: [
      "Tres meses después de una conmoción, Sara rinde bien en los tests, pero no aguanta una jornada con ruido. ¿Cómo se interpreta?|Los tests y la vida miden cosas distintas|Los tests eran inadecuados para su edad|Las quejas son exageradas o interesadas|Un test dura minutos en una sala tranquila. La vida exige ocho horas con ruido.",
      "¿Qué enseña el grupo con lesiones ortopédicas del estudio de Nelson et al. (2019)?|Que parte del problema es haber tenido un accidente|Que el TCE leve no deja ninguna limitación al año|Que las fracturas causan más limitaciones que un TCE|También el 38 % de quienes se rompieron un hueso tenía limitaciones, frente al 53 % con un TCE leve.",
      "Un hombre que toma anticoagulantes se golpea la cabeza y, horas después, está cada vez más somnoliento. ¿Qué se hace?|Volver a urgencias cuanto antes|Dejarle dormir y revisarlo mañana|Pedir cita para una evaluación cognitiva|La somnolencia creciente es una señal de alarma, sobre todo si se toman anticoagulantes.",
      "Un paciente sigue con síntomas semanas después de una conmoción. ¿Qué actitud es la adecuada?|Revisar y tratar el dolor o el sueño|Repetirle que no tiene nada|Indicarle reposo hasta que desaparezcan|Se trata lo tratable (dolor, sueño, ansiedad, mareo) y se revisa si no mejora, en vez de repetir «no tienes nada»."
    ],
    inc: [
      "Sobre las dos verdades del TCE leve|Ambas proceden de medir lo mismo en las mismas personas|En grupo, el efecto en los tests es pequeño al principio|Los centros de trauma suelen ver casos peores que la media|No miden lo mismo ni estudian a las mismas personas. Por eso los tests y las quejas pueden diferir."
    ],
    seq: [],
    cls: [
      "Dos verdades del TCE leve|En los tests, en grupo: efecto pequeño al principio; no significativo hacia los tres meses|En la vida diaria: 53 % con limitaciones al año; exige horas con ruido"
    ] },
  { t: "Moderado y grave: las secuelas",
    tip: "En el daño moderado y grave el efecto sobre la cognición es más del triple que en el leve, mejora durante unos dos años y deja una secuela apreciable. Durante la amnesia postraumática no se pasa una batería completa, sino que se vigila la orientación con escalas breves como el GOAT. En casa suele pesar más el perfil conductual, y por eso la información de la familia es parte de la evaluación.",
    v: [
      "Coma=Ojos cerrados, sin respuesta",
      "Vigilia sin respuesta=Abre los ojos y tiene ciclos de sueño, sin signos de conciencia",
      "Mínima conciencia=Signos de conciencia claros pero inconstantes",
      "GOAT=Escala breve que vigila la orientación durante la amnesia postraumática",
      "Cognición social=Incluye reconocer emociones en las caras",
      "Conciencia del déficit=A menudo reducida: la persona no ve ningún problema en su conducta",
      "Desinhibición=Secuela conductual con comentarios fuera de lugar",
      "Rehabilitación formal=Aporta beneficio en el daño moderado o grave, mejor si es coordinada e intensa"
    ],
    g: [
      "En el TCE moderado y grave, la cognición mejora durante unos ___.|dos años|tres meses|dos meses",
      "Reconocer emociones en las caras queda, de media, ___ desviaciones estándar por debajo.|1,1|0,2|3,5",
      "Durante la APT se vigila la ___ con escalas breves y repetidas.|orientación|inteligencia|lectura",
      "Quien sigue con la mirada, pero solo a veces, está en estado de ___.|mínima conciencia|vigilia sin respuesta|coma profundo",
      "El efecto cognitivo del daño moderado o grave es de d −0,74, frente a ___ en el leve.|−0,24|−0,53|−1,10"
    ],
    tf: [
      "Durante la amnesia postraumática, los resultados de una batería completa no serían válidos.|V",
      "Todas las personas pasan por los mismos estados de recuperación y en el mismo orden.|F|Se describen estados que no todas las personas atraviesan ni en el mismo orden.",
      "La información de la pareja sobre los cambios de conducta es parte de la evaluación.|V",
      "En el síndrome de vigilia sin respuesta hay signos de conciencia claros, aunque inconstantes.|F|Eso es la mínima conciencia. En la vigilia sin respuesta no hay signos de conciencia."
    ],
    q: [
      "Tras un TCE grave, una mujer abre los ojos y duerme y despierta, pero no muestra ningún signo de conciencia. ¿Cómo se denomina?|Síndrome de vigilia sin respuesta|Estado de mínima conciencia|Confusión con amnesia postraumática|Hay ciclos de sueño sin signos de conciencia. En la mínima conciencia habría signos claros pero inconstantes.",
      "Dos años después de un TCE grave, un hombre pasa bien los tests básicos, pero su pareja describe gritos y despidos repetidos. ¿Qué se hace?|Incluir la información de la pareja en la evaluación|Tomar los tests como la conclusión definitiva|Considerar la versión de la pareja un complemento menor|La conducta suele pesar más en casa, y la conciencia del déficit puede estar reducida. La pareja aporta datos esenciales.",
      "Un residente quiere pasar una batería completa a un paciente que sigue desorientado y no retiene lo que ocurre. ¿Qué se le aconseja?|Vigilar la orientación con pruebas breves|Pasar la batería en varias sesiones cortas|Aplicar solo las pruebas de memoria|Está en amnesia postraumática. Una batería, aunque se fraccione, no daría resultados válidos.",
      "¿Qué explica mejor que alguien con un TCE grave no note que su pareja está dolida?|Un fallo al reconocer emociones|Un rasgo de egoísmo previo|Una pérdida de memoria retrógrada|La cognición social se afecta con frecuencia, y desde fuera puede parecer egoísmo."
    ],
    inc: [
      "Sobre las secuelas del TCE moderado y grave|La velocidad y la atención rara vez se afectan|Aprender información nueva suele costar más|La rehabilitación formal aporta beneficio|La velocidad y la atención se afectan casi siempre."
    ],
    seq: [],
    cls: [
      "Secuelas del TCE moderado y grave|Perfil cognitivo: velocidad; aprendizaje de información nueva; planificación|Perfil conductual: irritabilidad; desinhibición; comentarios fuera de lugar"
    ] },
  { t: "Golpes repetidos y riesgo a largo plazo",
    tip: "Tras un TCE, el riesgo de demencia fue un 24 % mayor en términos relativos en un gran estudio danés, pero la mayoría no la tendrá y es un estudio observacional. La ETC, ligada a golpes repetidos y a depósitos de tau, solo se confirma tras la muerte. El dato de 110 de 111 cerebros procede de donaciones, un sesgo de selección que impide calcular su frecuencia. En personas mayores hay que evitar el nihilismo.",
    v: [
      "ETC=Enfermedad por depósito de tau ligada a golpes repetidos en la cabeza",
      "Sesgo de selección=La muestra no representa a la población que se quiere conocer",
      "Fann et al. (2018)=Estudio danés con 2,79 millones de personas sobre TCE y demencia",
      "Riesgo relativo mayor=Hay algunos casos más en grandes grupos, sin predecir a una persona",
      "Mez et al. (2017)=Halló ETC en 110 de 111 cerebros donados de exjugadores",
      "Nihilismo=Dar por hecho que no vale la pena tratar a una persona mayor",
      "Amnesia retrógrada=Afecta a los recuerdos de antes del golpe",
      "Estudio observacional=No descarta otras diferencias entre los grupos comparados"
    ],
    g: [
      "La amnesia postraumática es sobre todo ___.|anterógrada|retrógrada|semántica",
      "Tras cualquier TCE, el riesgo de demencia fue un ___ mayor en términos relativos.|24 %|16 %|34 %",
      "El riesgo de alzhéimer tras un TCE fue un ___ mayor.|16 %|24 %|4 %",
      "Hoy la ETC solo se confirma ___.|tras la muerte|con un PET|por la historia clínica",
      "En la ETC se deposita ___ en el cerebro.|tau|hierro|dopamina"
    ],
    tf: [
      "La mayoría de las personas que sufren un TCE no tendrá una demencia.|V",
      "El 99 % de los exjugadores de fútbol americano profesional padece ETC.|F|Eran cerebros donados, no una muestra representativa. La frecuencia real se desconoce.",
      "Tras un golpe, un hematoma puede crecer despacio en personas mayores.|V",
      "Un análisis de sangre permite hoy diagnosticar la ETC con certeza en vida.|F|No hay una prueba en vida que la diagnostique con certeza. Se confirma tras la muerte."
    ],
    q: [
      "Tras un accidente, un hombre recuerda el viaje anterior, pero no las primeras horas en el hospital. ¿Qué amnesia presenta?|Postraumática|Retrógrada|Disociativa|No guardó lo que ocurrió después del golpe. La retrógrada habría borrado recuerdos anteriores.",
      "A un futbolista retirado le dicen que «casi seguro tendrá ETC» por el estudio de los 111 cerebros. ¿Qué error comete quien se lo dice?|Generaliza desde una muestra donada|Confunde la ETC con la enfermedad de Alzheimer|Usa un estudio hecho con escáneres en vida|Se donan más los cerebros de quienes tuvieron síntomas. El estudio describe la enfermedad, no su frecuencia.",
      "Una mujer de 82 años está confusa días después de una caída y la familia lo atribuye a la edad. ¿Qué es lo más prudente?|Valorar un hematoma que crece despacio|Esperar, porque a esa edad es normal|Descartar tratamientos por su edad|Los síntomas pueden tardar en aparecer y la confusión se atribuye a la edad. Ser mayor no es razón para no tratar.",
      "¿Cómo se explica bien un aumento relativo del riesgo de demencia tras un TCE?|En grandes grupos hay algunos casos más|Una de cada cuatro personas la tendrá|La causa del riesgo queda demostrada|Un 24 % relativo no significa que el 24 % la tenga. Además, es un estudio observacional y no prueba la causa."
    ],
    inc: [
      "Sobre los golpes repetidos|Se sabe con precisión cuántos expuestos desarrollan ETC|Prevenir los golpes repetidos tiene sentido|El estudio de Mez et al. sirve para describir la enfermedad|No sabemos con precisión cuántas personas expuestas desarrollan ETC, porque los datos proceden de cerebros donados."
    ],
    seq: [],
    cls: [
      "Tipo de amnesia tras un golpe|Postraumática: no se guarda lo de después del golpe; sobre todo anterógrada|Retrógrada: se pierde lo de antes del golpe"
    ] }
] }
);

// SAIMAP Psicología · Neuropsicología Adultos · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Otras causas de daño cerebral", cap: 2, pir: "media", mods: [
  { t: "Tumores y epilepsia",
    tip: "Un tumor altera la cognición por varias vías: la presión, los tratamientos, las crisis y el ánimo. Si crece despacio, el cerebro puede reorganizarse y dar menos síntomas que un ictus del mismo tamaño. En la epilepsia temporal medial falla sobre todo la memoria, y la cirugía izquierda conlleva más riesgo para la memoria verbal (44 %) que la derecha (20 %). Quien tiene buena memoria antes de operarse tiene más que perder.",
    v: [
      "Glioma=Tumor cerebral primario que nace de células de la glía",
      "Metástasis cerebral=Tumor que procede de un cáncer situado en otro órgano",
      "Epilepsia temporal medial=Forma focal de la enfermedad que suele afectar a la memoria",
      "Reorganización cerebral=Reclutamiento de otras zonas, más eficaz si la lesión crece despacio",
      "Cirugía con paciente despierto=Se estimula la corteza mientras la persona nombra dibujos",
      "Memoria verbal=Función más afectada cuando el foco temporal está a la izquierda",
      "Desmurget et al. (2007)=Compararon la recuperación en lesiones lentas y bruscas",
      "Sherman et al. (2011)=Cifraron las pérdidas y ganancias cognitivas tras la cirugía temporal"
    ],
    g: [
      "Tras la cirugía temporal izquierda, empeora en memoria verbal el ___ de las personas.|44 %|20 %|34 %",
      "Tras la cirugía temporal izquierda, la ___ mejora en el 27 % de las personas.|fluidez verbal|memoria verbal|memoria visual",
      "Los gliomas y los ___ son ejemplos de tumores cerebrales primarios.|meningiomas|hematomas|aneurismas",
      "El déficit de memoria ___ con foco temporal derecho es menos constante de lo que se esperaría.|visual|verbal|semántica",
      "Si al estimular un punto de la corteza la persona deja de hablar, ese punto se ___.|respeta|extirpa|anestesia"
    ],
    tf: [
      "Un tumor de crecimiento lento puede dar menos síntomas que un ictus del mismo tamaño.|V",
      "Quien tiene mala memoria antes de la cirugía temporal es quien más memoria puede perder.|F|Es al revés: quien tiene buena memoria antes de operarse tiene más que perder.",
      "En la epilepsia temporal medial puede haber fallos de memoria también entre las crisis.|V",
      "La cirugía del lóbulo temporal izquierdo solo produce pérdidas cognitivas, nunca mejoras.|F|También hay ganancias: la fluidez verbal mejora en el 27 % tras la cirugía izquierda."
    ],
    q: [
      "Un locutor con epilepsia temporal izquierda y excelente memoria verbal se plantea operarse. ¿Qué debe saber?|Que su buena memoria implica más riesgo|Que su buena memoria lo protege de la pérdida|Que el riesgo sería mayor en el lado derecho|Quien parte de una buena memoria tiene más que perder, y la cirugía izquierda es la de mayor riesgo para la memoria verbal.",
      "¿Por qué un tumor lento puede pasar más desapercibido que un ictus de igual tamaño?|Porque da tiempo a reclutar otras zonas|Porque desplaza el tejido sin llegar a dañarlo|Porque crece en zonas que carecen de función|Las lesiones lentas permiten reclutar zonas alejadas con más eficacia que las bruscas (Desmurget et al., 2007).",
      "¿Qué función empeora en el 34 % de las personas tras la cirugía temporal izquierda?|Encontrar las palabras|Recordar material verbal|Orientarse en el espacio|El 34 % corresponde a la capacidad de encontrar palabras. En memoria verbal empeora el 44 %.",
      "¿Para qué se pide nombrar dibujos durante una cirugía con la persona despierta?|Para localizar puntos que no deben tocarse|Para comprobar que la anestesia es suficiente|Para medir la memoria verbal antes de operar|Si al estimular un punto deja de hablar, ese punto se respeta."
    ],
    inc: [
      "Sobre la evaluación previa a la cirugía de la epilepsia|Pretende que todos decidan lo mismo|Estima qué funciones puede perder cada persona|Da un punto de partida para comparar después|Ayuda a una decisión compartida: el mismo riesgo no pesa igual para un actor que para quien tiene crisis diarias."
    ],
    seq: [],
    cls: [
      "Cirugía del lóbulo temporal izquierdo|Puede empeorar: memoria verbal (44 %); encontrar palabras (34 %)|Puede mejorar: fluidez verbal (27 %); control de las crisis"
    ] },
  { t: "Infecciones: herpes, VIH y covid-19",
    tip: "La encefalitis herpética afecta a los lóbulos temporales mediales y a la corteza orbitofrontal, y puede dejar amnesia, cambios de conducta y déficits semánticos de categoría específica. En el VIH, la demencia es hoy rara y los criterios de Frascati pueden sobrediagnosticar. Tras la covid-19 se hallaron diferencias pequeñas entre grupos, que no sirven para diagnosticar a una persona concreta.",
    v: [
      "Encefalitis herpética=Infección con predilección temporal medial y orbitofrontal",
      "Categoría específica=Fallo semántico mayor en unas clases de cosas que en otras",
      "Warrington y Shallice (1984)=Cuatro pacientes con peor identificación de seres vivos que de objetos",
      "Capitani et al. (2003)=Revisión crítica que rechaza explicar el patrón por un único conocimiento",
      "Criterios de Frascati=Clasificación usada en el VIH que puede etiquetar mal a personas sanas",
      "Heaton et al. (2010)=Muestra de Estados Unidos con un 2 % de demencia asociada al VIH",
      "Nightingale et al. (2023)=Consenso que pide no equiparar puntuación baja y enfermedad cerebral",
      "Hampshire et al. (2024)=Batería por internet a casi 113.000 personas sobre la covid-19"
    ],
    g: [
      "Los cambios de conducta tras una encefalitis herpética se explican por la afectación ___.|orbitofrontal|occipital medial|parietal superior",
      "En la muestra de Heaton et al. (2010), la demencia asociada al VIH afectaba al ___.|2 %|20 %|52 %",
      "Los pacientes de Warrington y Shallice identificaban peor los ___.|seres vivos|utensilios|instrumentos",
      "Los criterios de Frascati pueden clasificar mal a más del ___ de personas sanas.|20 %|2 %|52 %",
      "Tras una covid-19 ya resuelta, el rendimiento medio era ___ desviaciones estándar más bajo.|0,23|0,80|1,50"
    ],
    tf: [
      "Fiebre, confusión y conducta extraña que aparecen en horas o pocos días son una urgencia.|V",
      "Según el consenso de 2023, la mitad de las personas con VIH tiene una enfermedad cerebral.|F|El 52 % puntuaba por debajo de lo esperado, pero una puntuación baja no equivale a una enfermedad cerebral.",
      "El déficit de categoría específica demuestra que hay un almacén cerebral propio de los animales.|F|El patrón existe, pero no se explica por la pérdida de un único tipo de conocimiento (Capitani et al., 2003).",
      "En el estudio de Hampshire et al. (2024), la diferencia era mayor si los síntomas persistían.|V"
    ],
    q: [
      "Tras una encefalitis, Julia explica para qué sirve un destornillador, pero no sabe decir qué es una cebra. ¿Qué presenta?|Un déficit semántico de categoría específica|Una amnesia anterógrada de tipo hipocampal|Una anomia propia de una afasia de conducción|Falla el conocimiento de los seres vivos y se conserva el de los objetos, como en Warrington y Shallice (1984).",
      "Una persona que pasó la covid-19 pregunta si el estudio de Hampshire prueba que ha perdido memoria. ¿Qué se le responde?|Que una media de grupo no la describe a ella|Que ha perdido 0,23 desviaciones estándar seguro|Que su queja no merece evaluarse por ser pequeña|Es una diferencia pequeña entre grupos en un estudio observacional. Si hay queja, se evalúa como cualquier otra.",
      "¿Qué explica la amnesia tras una encefalitis herpética?|El daño temporal medial|El daño del giro angular|El daño de la corteza occipital|El virus tiene predilección por los lóbulos temporales mediales, incluido el hipocampo.",
      "¿Qué objeción plantea el consenso de 2023 a los criterios clásicos en el VIH?|Que sobrediagnostican el deterioro|Que solo detectan los casos de demencia|Que pasan por alto a la mitad de los casos|Pueden clasificar mal a más del 20 % de personas sanas (Nightingale et al., 2023)."
    ],
    inc: [
      "Sobre las infecciones y la cognición|La demencia asociada al VIH es hoy más común que antes|La encefalitis herpética puede dejar cambios de conducta|Tras una encefalitis son frecuentes los fallos de atención|La demencia asociada era común antes de los tratamientos eficaces. Hoy es rara."
    ],
    seq: [],
    cls: [
      "Infección y dato asociado|Encefalitis herpética: temporal medial y orbitofrontal; amnesia; fallo con los seres vivos|VIH: criterios de Frascati; consenso de 2023|Covid-19: batería por internet; diferencia de 0,23 desviaciones estándar"
    ] },
  { t: "Esclerosis múltiple",
    tip: "La esclerosis múltiple es una enfermedad autoinmune que daña la mielina y los axones. Lo más afectado es la velocidad de procesamiento y la memoria episódica, mientras que el lenguaje básico suele conservarse. El cribado de elección es el SDMT. La discapacidad física no predice la cognitiva, y la comparación más útil es la de la persona consigo misma.",
    v: [
      "Esclerosis múltiple=Enfermedad autoinmune que daña la mielina y los axones",
      "Velocidad de procesamiento=Función cuya alteración es el sello de la esclerosis múltiple",
      "SDMT=Emparejar símbolos y números durante 90 segundos",
      "Respuesta oral=Modalidad que evita penalizar los problemas de la mano",
      "Memoria episódica=Falla sobre todo al aprender información nueva",
      "Fatiga=Factor de confusión que aconseja anotar la hora y hacer pausas",
      "Lenguaje básico=Suele conservarse, y por eso el déficit no se nota al conversar",
      "Comparación intraindividual=Contrastar el resultado con el de la propia persona en otro momento"
    ],
    g: [
      "La esclerosis múltiple suele diagnosticarse entre los ___ años.|20 y los 40|40 y los 60|10 y los 20",
      "El SDMT consiste en emparejar símbolos y números durante ___ segundos.|90|30|180",
      "La esclerosis múltiple daña la mielina y los ___ del sistema nervioso central.|axones|ventrículos|músculos",
      "En la esclerosis múltiple, la discapacidad física y la cognitiva ___ avanzan juntas.|no siempre|casi siempre|en todo caso",
      "Antes de interpretar el SDMT hay que comprobar la ___ y la motricidad.|visión|deglución|prosodia"
    ],
    tf: [
      "Una persona con esclerosis múltiple puede conversar con normalidad y tener un déficit cognitivo.|V",
      "Cuanto mayor es la limitación motora en la esclerosis múltiple, peor es la memoria.|F|No avanzan necesariamente juntas: hay mucha limitación motora con una cognición excelente, y al revés.",
      "El SDMT no puede usarse si hay problemas en la mano, porque exige escribir.|F|Admite respuesta oral, lo que evita penalizar a quien tiene problemas en la mano.",
      "La depresión es habitual en la esclerosis múltiple y puede confundir los resultados.|V"
    ],
    q: [
      "Un arquitecto con esclerosis múltiple rendía muy por encima de la media. Ahora puntúa en el promedio y se nota lento. ¿Qué cabe pensar?|Que puede haber perdido bastante|Que su rendimiento es normal y no hay cambio|Que su queja se debe solo a la discapacidad física|Quien rendía muy por encima puede haber perdido bastante y seguir en la normalidad. Conviene compararlo consigo mismo.",
      "¿Cuál es el cribado cognitivo de elección en la esclerosis múltiple?|El SDMT|El MMSE|El Token Test|El Symbol Digit Modalities Test mide velocidad, la función más característica (Benedict et al., 2020).",
      "¿Qué par de funciones se afecta más en la esclerosis múltiple?|Velocidad y memoria episódica|Lenguaje básico y memoria semántica|Reconocimiento de caras y praxias|Son las dos más afectadas según Benedict et al. (2020). El lenguaje básico suele conservarse.",
      "Baja el SDMT de una paciente respecto al año anterior. ¿Qué se hace antes de atribuirlo a deterioro?|Descartar brote, depresión y mal sueño|Sustituir la prueba por otra diferente|Compararlo solo con la media de su edad|Primero se descartan un brote, la depresión, el mal sueño y los fármacos. Después se repite la medida con la misma prueba."
    ],
    inc: [
      "Sobre la cognición en la esclerosis múltiple|El lenguaje básico es lo primero que se altera|La lentitud se considera el sello de la enfermedad|La fatiga es muy frecuente y puede bajar el rendimiento|El lenguaje básico suele conservarse. Lo más característico es la lentitud de procesamiento."
    ],
    seq: [
      "Qué hacer si baja el SDMT|Descartar brote, depresión, mal sueño y fármacos>Explicar que la lentitud no es torpeza ni desinterés>Ajustar el trabajo>Repetir la medida con la misma prueba"
    ],
    cls: [] },
  { t: "Tóxicos, anoxia, carencias y trastorno funcional",
    tip: "La encefalopatía de Wernicke se debe a la falta de tiamina y es una urgencia. La tríada de ojos, marcha y confusión falta a menudo: bastan dos de los cuatro criterios de Caine para sospecharla y tratar. Sin tratamiento a tiempo puede quedar un síndrome de Korsakoff. La anoxia daña con facilidad el hipocampo, y en el trastorno cognitivo funcional los fallos son reales, con incoherencia interna y sin simulación.",
    v: [
      "Encefalopatía de Wernicke=Urgencia por falta de tiamina",
      "Tiamina=Vitamina B1, tratamiento que se da ante la mera sospecha",
      "Criterios de Caine=Regla que pide dos signos cualesquiera de cuatro para sospechar la encefalopatía",
      "Síndrome de Korsakoff=Secuela posible si la falta de vitamina B1 no se trata a tiempo",
      "Anoxia=Falta de oxígeno que daña con facilidad el hipocampo",
      "Monóxido de carbono=Intoxicación con posible mejoría inicial y empeoramiento posterior",
      "Delírium=Confusión de horas o días que fluctúa y altera la atención",
      "Trastorno cognitivo funcional=Fallos reales con incoherencia interna, sin degeneración"
    ],
    g: [
      "La encefalopatía de Wernicke se debe a la falta de vitamina ___.|B1|B12|D",
      "Los criterios de Caine et al. (1997) exigen ___ de cuatro signos.|dos|tres|cuatro",
      "Tras una parada cardiaca, la secuela más conocida es la ___.|amnesia|afasia|alexia",
      "En la intoxicación por ___ puede haber mejoría inicial y empeoramiento semanas después.|monóxido de carbono|alcohol etílico|benzodiacepinas",
      "El delírium altera de forma característica la ___.|atención|escritura|denominación"
    ],
    tf: [
      "La encefalopatía de Wernicke puede aparecer tras vómitos prolongados, sin consumo de alcohol.|V",
      "Para sospechar una encefalopatía de Wernicke hacen falta los tres signos clásicos.|F|La tríada completa falta a menudo. Bastan dos de los cuatro signos de Caine et al. (1997).",
      "En el trastorno cognitivo funcional, la persona finge los fallos para obtener un beneficio.|F|No es simulación: los fallos se viven como reales y no hay intención de engañar.",
      "Los ensayos disponibles no bastan para fijar la mejor dosis de tiamina en Wernicke.|V"
    ],
    q: [
      "Semanas después de una cirugía digestiva con vómitos, una mujer ve doble y ha perdido mucho peso. Está orientada y camina bien. ¿Qué procede?|Dar tiamina ante la sospecha|Esperar a que aparezca la confusión|Descartar Wernicke, porque no bebe|Cumple dos criterios de Caine, déficit nutricional y signos oculares. El alcohol no es la única causa.",
      "Un hombre acude solo y relata con fechas y detalles veinte olvidos de la última semana. ¿Qué sugiere?|Un trastorno cognitivo funcional|Una amnesia grave de origen hipocampal|Una simulación con incentivo económico|Hay incoherencia entre la queja y el relato. Quien tiene una amnesia grave no suele poder hacerlo.",
      "¿Qué relación hay entre la encefalopatía de Wernicke y el síndrome de Korsakoff?|El segundo puede ser secuela de la primera|La primera es una afasia y el segundo, una amnesia|Son dos nombres del mismo cuadro agudo reversible|Si la falta de tiamina no se trata a tiempo, puede quedar un síndrome de Korsakoff.",
      "¿Qué distingue la encefalopatía de la afasia de Wernicke?|La causa: solo la primera es carencial|El lado: solo la primera es izquierda|La edad: solo la primera es juvenil|Comparten nombre y autor, no causa. La encefalopatía se debe a la falta de tiamina."
    ],
    inc: [
      "Sobre los criterios de Caine para la encefalopatía de Wernicke|Exigen consumo de alcohol|Incluyen los signos cerebelosos|Incluyen el déficit nutricional|Son déficit nutricional, signos oculares, signos cerebelosos y alteración mental o fallo leve de memoria."
    ],
    seq: [],
    cls: [
      "Causa y pistas|Wernicke: falta de tiamina; ojos, marcha y confusión|Anoxia: parada cardiaca; hipocampo y ganglios basales|Trastorno funcional: atención volcada en el error; incoherencia entre queja y relato"
    ] }
] },
{ n: 6, t: "Evaluar a una persona, no a un cerebro", cap: 3, pir: "alta", mods: [
  { t: "La entrevista y las preguntas",
    tip: "Una buena evaluación convierte una derivación vaga en preguntas que se puedan responder. La historia se recoge de la persona y, con su permiso, de alguien que la conozca, porque puede fallar la conciencia del déficit. El inicio y el curso orientan hacia la causa. Los tests se eligen para distinguir entre hipótesis, y no al revés.",
    v: [
      "Inicio brusco=Orienta a ictus o traumatismo, sobre todo si luego mejora o se estabiliza",
      "Curso insidioso y progresivo=Hace pensar en una enfermedad neurodegenerativa",
      "Curso fluctuante en horas=Hace pensar en un delírium",
      "Años sin cambios=Sugiere un rasgo previo o un trastorno del desarrollo",
      "Signo del giro de cabeza=Mirar al acompañante antes de contestar",
      "Informante=Persona cercana que completa la historia, con permiso del paciente",
      "Hipótesis clínicas=Explicaciones posibles, cada una con un patrón distinto de resultados",
      "Punto de partida=Estudios, oficio, idioma materno y mano dominante"
    ],
    g: [
      "Un deterioro que aparece en semanas y avanza muy rápido requiere un estudio ___.|urgente|anual|escolar",
      "El signo del giro de cabeza es más frecuente en la enfermedad de ___ que en otras demencias.|Alzheimer|Parkinson|Pick",
      "Se consulta a un familiar porque puede fallar la conciencia del ___.|déficit|tiempo|cuerpo",
      "Los tests se eligen para distinguir entre las ___ planteadas.|hipótesis|puntuaciones|respuestas",
      "La observación de la persona empieza en la ___.|sala de espera|primera prueba|devolución final"
    ],
    tf: [
      "Una incapacidad laboral y un plan de rehabilitación exigen evaluaciones diferentes.|V",
      "El signo del giro de cabeza permite diagnosticar una enfermedad de Alzheimer.|F|Es una pista, no un diagnóstico, aunque sea más frecuente en esa enfermedad (Ghadiri-Sani y Larner, 2019).",
      "Si la persona colabora y se expresa bien, su propia versión de los fallos es suficiente.|F|En muchas enfermedades cerebrales falla la conciencia del déficit. Conviene preguntar a alguien que la conozca.",
      "Sentir vergüenza durante la evaluación puede empeorar el rendimiento.|V"
    ],
    q: [
      "Una mujer de 80 años está confusa desde ayer, con ratos lúcidos y ratos en que no sigue la conversación. ¿En qué se piensa primero?|En un delírium|En una demencia degenerativa|En un trastorno del desarrollo|El inicio en horas o días y el curso fluctuante orientan a un delírium, con una causa médica que hay que buscar.",
      "La derivación solo dice «Despistes. Valorar». ¿Cuál es el primer paso?|Concretar qué se quiere saber|Aplicar una batería completa|Pedir una prueba de imagen|Se empieza por la pregunta: diagnóstico, trabajo, conducción o rehabilitación exigen evaluaciones diferentes.",
      "¿Qué orientación da un curso insidioso y progresivo?|Enfermedad neurodegenerativa|Traumatismo craneoencefálico|Rasgo previo de la persona|El traumatismo tiene un inicio brusco, y un rasgo previo se mantiene años sin cambios.",
      "¿Qué pregunta de la entrevista aporta un ejemplo más útil?|«Cuénteme la última vez que ocurrió»|«¿Diría usted que su memoria es mala?»|«¿Está de acuerdo con lo que dice su hija?»|Los ejemplos concretos informan más que una valoración general de la propia memoria."
    ],
    inc: [
      "Sobre las hipótesis en la evaluación|Se formulan después de aplicar todos los tests|Cada una predice un patrón distinto de resultados|Pueden incluir el efecto de un fármaco o la depresión|Las hipótesis se plantean antes, y las pruebas se eligen para distinguir entre ellas."
    ],
    seq: [
      "El recorrido de una evaluación|Pregunta>Hipótesis>Pruebas>Patrón>Vida diaria"
    ],
    cls: [
      "Inicio y curso|Brusco: ictus; traumatismo|Insidioso y progresivo: enfermedad neurodegenerativa|Años sin cambios: rasgo previo; trastorno del desarrollo"
    ] },
  { t: "Cribado y batería",
    tip: "Un cribado indica si hace falta estudiar más, pero no diagnostica. Si puntuar bajo indica problema, subir el corte aumenta la sensibilidad y las falsas alarmas, y bajarlo hace lo contrario. La batería recorre varias funciones, y conviene saber qué mide cada prueba y qué más exige. Las normas deben corresponder a personas parecidas en edad, estudios y lengua.",
    v: [
      "Cribado=Prueba breve que indica si conviene estudiar más",
      "Sensibilidad=Proporción de casos que la prueba detecta",
      "Especificidad=Proporción de personas sin el problema bien clasificadas",
      "Efecto techo=La prueba es tan fácil que no distingue los casos leves",
      "Batería=Conjunto de pruebas que recorre varias funciones",
      "NEURONORMA=Proyecto que obtuvo normas españolas para pruebas neuropsicológicas",
      "TAVEC=Prueba de memoria incluida en las baterías habituales en España",
      "TMT-B=Añade alternancia a la velocidad y la atención"
    ],
    g: [
      "El TMT-A se asocia sobre todo a la velocidad y la ___.|atención|alternancia|memoria",
      "El MMSE explora poco lo ___ y tiene efecto techo.|ejecutivo|verbal|temporal",
      "El Token Test evalúa el ___.|lenguaje|espacio|ánimo",
      "La copia de la Figura de Rey evalúa la función ___.|visoespacial|semántica verbal|conductual",
      "Con el ACE-R, el corte de ___ no dio ningún falso positivo en el estudio de Mioshi et al. (2006).|82|88|94"
    ],
    tf: [
      "Una persona con estudios altos y problemas iniciales puede sacar casi la máxima nota en el MMSE.|V",
      "Puntuar por debajo del corte en un cribado confirma el diagnóstico de demencia.|F|El cribado solo indica que conviene mirar más. No diagnostica.",
      "Usar normas de otro país puede crear déficits que no existen o esconder los que hay.|V",
      "Cuantas más horas dura una batería, más rigurosa es la evaluación.|F|Debe durar lo necesario para contestar la pregunta: noventa minutos bien elegidos pueden bastar."
    ],
    q: [
      "En un cribado donde puntuar bajo indica problema, un centro sube el corte de 82 a 88. ¿Qué ocurrirá?|Más casos detectados y más falsas alarmas|Menos casos detectados y más falsas alarmas|Más casos detectados y menos falsas alarmas|Al subir el corte aumenta la sensibilidad y baja la especificidad. Con el ACE-R se pasó del 84 % al 94 % de casos detectados.",
      "Una persona hace bien el TMT-A y se atasca en el TMT-B. ¿Qué componente añadido puede explicarlo?|La alternancia|La velocidad motora|El recuerdo demorado|El TMT-A se asocia a velocidad y atención, y el TMT-B añade alternancia. Conviene confirmarlo con otras pruebas.",
      "Una prueba clasifica bien al 89 % de las personas sin demencia. ¿Qué indica ese dato?|Su especificidad|Su sensibilidad|Su efecto techo|La especificidad es la proporción de personas sin el problema bien clasificadas. La sensibilidad se refiere a los casos detectados.",
      "¿Qué resultado obtuvo el ACE-III en español frente al MMSE?|Lo superó, sobre todo con más estudios|Lo superó, pero solo en personas sin estudios|Lo igualó, aunque con un mayor efecto techo|Superó al MMSE, sobre todo en personas con más estudios (Matías-Guiu et al., 2015)."
    ],
    inc: [
      "Sobre las pruebas y lo que miden|El FCSRT se usa para la función ejecutiva|El WCST se usa para la función ejecutiva|El índice de Barthel se usa para la vida diaria|El FCSRT es una prueba de memoria. Lo ejecutivo se explora con WCST, TMT-B, torres o fluidez con letras."
    ],
    seq: [],
    cls: [
      "Función y prueba|Memoria: TAVEC; FCSRT|Ejecutiva: WCST; TMT-B; torres|Vida diaria: Lawton; Barthel; FAQ"
    ] },
  { t: "Interpretar: normas, errores y validez",
    tip: "Puntuación baja no es déficit, y déficit no es lesión. En una batería larga, la gran mayoría de las personas sanas tiene alguna puntuación baja, así que se buscan patrones coherentes. Ningún test es puro, y hay que comparar con las normas y con el nivel premórbido. La validez se aborda siempre, pero fallar una prueba de validez no demuestra que se finja.",
    v: [
      "Nivel premórbido=Capacidad estimada antes de la lesión o enfermedad",
      "TAP=Leer palabras sin su tilde para estimar el nivel previo",
      "Efecto de práctica=Mejora por conocer ya la tarea",
      "Formas paralelas=Versiones equivalentes de un test, útiles al repetir la evaluación",
      "Impureza de la tarea=Todo test exige más funciones que la que quiere medir",
      "Validez del rendimiento=Grado en que el resultado refleja la capacidad real",
      "Simulación=Exige incentivo externo, incoherencias y descartar otras causas",
      "Deterioro=Término que se reserva para una conclusión clínica, no para un percentil"
    ],
    g: [
      "El TAP pide leer palabras a las que se ha quitado la ___.|tilde|vocal|sílaba",
      "Para afirmar un déficit hace falta más de una ___ y descartar explicaciones sencillas.|prueba|imagen|sesión",
      "Los índices de cambio ___ ayudan a saber si una diferencia entre evaluaciones es real.|fiable|premórbido|máximo",
      "Hablar de simulación exige, entre otras cosas, un incentivo ___.|externo|interno|afectivo",
      "Según Binder et al. (2009), tener alguna puntuación baja en una batería larga es ___ en personas sanas.|habitual|excepcional|patológico"
    ],
    tf: [
      "La validez del rendimiento debe abordarse de forma activa en toda evaluación.|V",
      "Fallar una prueba de validez demuestra que la persona está simulando.|F|Indica que el resultado puede no reflejar su capacidad, no por qué: puede haber dolor, ansiedad o cansancio.",
      "Un TMT-B lento prueba por sí solo un déficit de flexibilidad.|F|Puede deberse a la vista, la mano, el abecedario o la velocidad. Ningún test es puro.",
      "Una persona con pocos años de escuela puede tener 23 puntos en el MMSE y estar como siempre.|V"
    ],
    q: [
      "Un opositor sano hace 22 pruebas y en dos queda algo más de una desviación estándar por debajo de la media. ¿Cómo se interpreta?|Como un resultado esperable|Como un deterioro cognitivo leve|Como un indicio de simulación|Con 20 pruebas o más, la gran mayoría de las personas sanas obtiene al menos una puntuación baja (Binder et al., 2009).",
      "Un trabajador con dolor intenso y sin litigios ni incentivos falla una prueba de validez. ¿Qué se concluye?|Que el resultado puede no reflejar su capacidad|Que simula, porque la prueba detecta el engaño|Que su déficit es más grave de lo que parecía|Fallar indica que los datos pueden no ser válidos, no el motivo. Sin incentivo externo no cabe hablar de simulación.",
      "Seis meses después se repite la misma prueba y la puntuación mejora un poco. ¿Qué hay que considerar antes de hablar de recuperación?|El efecto de práctica|El efecto techo del test|El nivel premórbido|La segunda vez se conoce la tarea. También cuenta el error de medida, y ayudan las formas paralelas.",
      "¿Por qué el TAP informa del nivel previo?|Porque exige conocer ya las palabras|Porque mide el aprendizaje de palabras nuevas|Porque detecta el esfuerzo insuficiente|Para leer bien una palabra sin su tilde hay que haberla conocido antes."
    ],
    inc: [
      "Sobre la interpretación de las puntuaciones|Un percentil bajo basta para hablar de deterioro|Se buscan patrones coherentes con la vida diaria|Interesa comparar a la persona consigo misma|Se recomienda reservar «deterioro» para una conclusión clínica, no para un percentil (Guilmette et al., 2020)."
    ],
    seq: [],
    cls: [
      "Comparaciones y trampas|Nivel premórbido: estudios y oficio; TAP|Repetir la evaluación: efecto de práctica; error de medida; formas paralelas"
    ] },
  { t: "El informe",
    tip: "Un informe es una respuesta a la pregunta inicial. Presenta los resultados por funciones y no por tests, los integra con la historia, la observación y la imagen, e indica el grado de seguridad. Las recomendaciones deben ser concretas y poder cumplirse. Desde la Ley 8/2021 no se habla de incapacitar, sino de qué apoyos necesita la persona.",
    v: [
      "Motivo=Primer apartado del informe, junto con la pregunta que lo origina",
      "Resultados por funciones=Forma de ordenar los datos más clara que ir test a test",
      "Integración=Cómo encajan historia, observación, pruebas e imagen",
      "Impresión=Conclusión del informe, con su grado de seguridad",
      "Recomendación útil=Medida concreta que la persona puede cumplir",
      "Ley 8/2021=Norma española que sustituye la incapacitación por los apoyos",
      "Devolución=Explicar los resultados en persona, empezando por lo que se conserva",
      "Custodia de protocolos=Guardar con seguridad las hojas de las pruebas"
    ],
    g: [
      "Los resultados del informe se ordenan por ___.|funciones|tests|percentiles",
      "Desde 2021, en España se valora qué ___ necesita la persona para ejercer su capacidad jurídica.|apoyos|tutores|permisos",
      "La devolución empieza por lo que la persona ___.|conserva|pierde|niega",
      "El informe solo debe incluir los datos ___ para contestar a la pregunta.|necesarios|íntimos|numéricos",
      "La demencia exige pérdida de ___, algo que un cribado no demuestra.|autonomía|sensibilidad|audición"
    ],
    tf: [
      "Un informe que obliga a buscar la respuesta a la pregunta inicial ha fallado.|V",
      "Con la legislación actual, el informe debe declarar a la persona capaz o incapaz en bloque.|F|Debe describir en qué decisiones necesita ayuda. La Ley 8/2021 habla de apoyos.",
      "La impresión del informe debe indicar su grado de seguridad.|V",
      "Todo dato íntimo recogido en la entrevista debe constar en el informe para que sea completo.|F|Si no contesta a la pregunta, no tiene por qué aparecer: solo los datos necesarios."
    ],
    q: [
      "Un familiar pide que el informe «incapacite» a su padre, que gestiona bien la casa pero no el banco. ¿Qué debe hacer el informe?|Describir qué apoyos necesita con el dinero|Declararlo incapaz para todas las decisiones|Omitir el problema para proteger su intimidad|Desde la Ley 8/2021 se describe en qué decisiones necesita ayuda, sin declarar una incapacidad en bloque.",
      "¿Qué recomendación es más útil en un informe?|Dejar las llaves en una bandeja junto a la puerta|Realizar estimulación cognitiva de forma habitual|Mantener la mente activa y evitar los despistes|Es concreta y se puede cumplir y comprobar. Las otras dos no dicen qué hacer.",
      "¿Qué redacción orienta mejor a quien lee el informe?|«Aprende poco y lo olvida, aunque se le den pistas»|«Pc 4 en el recuerdo a largo plazo y Pc 50 en la copia»|«Rendimiento alterado en varios de los tests aplicados»|Describe la función en palabras corrientes. Las otras dejan al lector el trabajo de interpretar.",
      "¿Qué error contiene la frase «no ha pasado el MoCA, tiene demencia»?|Usar un cribado como diagnóstico|Usar una prueba ejecutiva como cribado|Usar normas de otra población|Un cribado no diagnostica, y la demencia exige además pérdida de autonomía."
    ],
    inc: [
      "Sobre la devolución y la privacidad|Los resultados se entregan sin comentarlos|La devolución se hace con palabras corrientes|Se necesita el consentimiento informado|La devolución se explica en persona, con palabras corrientes y empezando por lo que se conserva."
    ],
    seq: [
      "Estructura de un informe|Motivo y pregunta>Historia>Conducta durante la evaluación>Pruebas y validez>Resultados por funciones>Integración>Impresión>Recomendaciones"
    ],
    cls: [] }
] },
{ n: 7, t: "Dos hemisferios que trabajan juntos", cap: 4, pir: "alta", mods: [
  { t: "Qué significa dominancia",
    tip: "Hoy se prefiere hablar de especialización: cada hemisferio hace mejor algunas cosas, y casi todo lo importante exige a los dos. El izquierdo se asocia a sintaxis, praxias y cálculo exacto, y el derecho, a prosodia, atención al espacio y caras. No se cruza cada ojo, sino cada campo visual. Por eso una lesión visual derecha quita la mitad izquierda del campo en ambos ojos.",
    v: [
      "Lateralización=Reparto desigual de una función entre los hemisferios",
      "Campo visual=Lo que se ve a cada lado del punto de fijación",
      "Hemianopsia homónima=Pérdida de la misma mitad de la visión en ambos ojos",
      "Plano temporal=Zona ligada al lenguaje, mayor a la izquierda en la mayoría",
      "Prosodia=Entonación y tono emocional del habla, más ligados al lado derecho",
      "Praxias=Gestos aprendidos, más apoyados en el hemisferio izquierdo",
      "Geschwind y Levitsky (1968)=Describieron la asimetría anatómica del plano temporal",
      "Especialización hemisférica=Idea que hoy se prefiere a la de un lado dominante y otro ayudante"
    ],
    g: [
      "La información del campo visual izquierdo llega al hemisferio ___.|derecho|izquierdo|dominante",
      "El plano temporal era mayor a la izquierda en el ___ de los cerebros.|65 %|11 %|90 %",
      "El cálculo exacto y las tablas se apoyan más en el hemisferio ___.|izquierdo|derecho|menor",
      "La heminegligencia y la ___ son típicas de las lesiones derechas.|anosognosia|acalculia|alexia pura",
      "Una lesión de la corteza visual derecha quita la mitad izquierda del campo en ___.|ambos ojos|el ojo izquierdo|el ojo derecho"
    ],
    tf: [
      "El hemisferio derecho entiende muchas palabras.|V",
      "Lo que ve el ojo izquierdo llega solo al hemisferio derecho.|F|Se cruza cada campo visual, no cada ojo. Los dos ojos ven ambos campos.",
      "La prosodia emocional se apoya más en el hemisferio izquierdo, como la sintaxis.|F|Se apoya más en el derecho. Atribuirla al izquierdo es una trampa típica de examen.",
      "Una lesión derecha puede pasar desapercibida al principio porque la persona habla bien.|V"
    ],
    q: [
      "Tras un ictus, Andrés habla con normalidad, pero no capta las bromas, se ríe a destiempo y choca con los marcos. ¿Qué lado sugiere?|El hemisferio derecho|El hemisferio izquierdo|Ambos por igual|Captar la intención y atender al espacio se apoyan más en el derecho. Una lesión así puede pasar desapercibida al principio.",
      "Una mujer no ve la mitad derecha del campo con ninguno de los dos ojos. ¿Dónde es más probable la lesión?|En la corteza visual izquierda|En la corteza visual derecha|En el ojo derecho y su nervio|Es una hemianopsia homónima derecha: cada campo visual se procesa en el hemisferio contrario.",
      "¿Qué conjunto de alteraciones es propio de una lesión izquierda?|Afasia, apraxia y acalculia|Aprosodia, anosognosia y afasia|Heminegligencia, apraxia y aprosodia|Heminegligencia, anosognosia y aprosodia se asocian a lesiones derechas.",
      "El plano temporal de un paciente es mayor a la izquierda. ¿Qué se deduce sobre su lenguaje?|Que su lado sigue sin saberse con seguridad|Que está con certeza en el lado izquierdo|Que se reparte por igual entre ambos lados|La asimetría anatómica acompaña a la funcional, pero no permite deducirla en un caso. Antes de operar hay que comprobarlo."
    ],
    inc: [
      "Sobre la especialización hemisférica|El hemisferio izquierdo no procesa las caras|El derecho participa en captar la ironía|El izquierdo controla el movimiento del lado derecho|Son tendencias, no propiedades exclusivas: el izquierdo también procesa caras."
    ],
    seq: [],
    cls: [
      "Hemisferio en que más se apoya|Izquierdo: sintaxis; gestos aprendidos; cálculo exacto|Derecho: prosodia emocional; atención al espacio; reconocimiento de caras"
    ] },
  { t: "Lenguaje y mano dominante",
    tip: "Alrededor del 10,6 % de las personas son zurdas, y la mayoría de ellas tiene el lenguaje a la izquierda. Incluso entre los zurdos marcados, la dominancia derecha se queda en el 27 % (Knecht et al., 2000). La afasia cruzada aparece en una persona diestra tras una lesión derecha. El lado del lenguaje se averigua con escucha dicótica, Doppler transcraneal, fMRI o, en algunos casos, test de Wada.",
    v: [
      "Afasia cruzada=Alteración del lenguaje por lesión derecha en una persona diestra",
      "Escucha dicótica=Estímulos distintos en cada oído a la vez",
      "Doppler transcraneal=Mide el flujo de sangre en las arterias mientras se piensan palabras",
      "Test de Wada=Procedimiento invasivo que adormece un hemisferio",
      "Doreen Kimura=Popularizó la escucha dicótica",
      "Knecht et al. (2000)=Estudio de 326 personas sanas sobre mano y dominancia del lenguaje",
      "Mazoyer et al. (2014)=Hallaron que mano y lenguaje coincidían apenas por encima del azar",
      "Zurdería corregida=Cambio de mano forzado en la escuela, común en personas mayores"
    ],
    g: [
      "En el grupo de zurdos marcados, la dominancia derecha del lenguaje fue del ___.|27 %|73 %|50 %",
      "Según el mayor metaanálisis, son zurdas alrededor del ___ de las personas.|10,6 %|18,1 %|27 %",
      "En la escucha dicótica, la mayoría informa mejor de lo que llega al oído ___.|derecho|izquierdo|más agudo",
      "El test de ___ se reserva para algunos casos prequirúrgicos porque es invasivo.|Wada|Stroop|Boston",
      "La afasia cruzada aparece en personas ___ con una lesión derecha.|diestras|zurdas|ambidiestras"
    ],
    tf: [
      "La mayoría de las personas zurdas tiene el lenguaje en el hemisferio izquierdo.|V",
      "Una afasia en una persona zurda tras una lesión derecha es, por definición, una afasia cruzada.|F|La afasia cruzada se define en personas diestras con una lesión derecha.",
      "Ser zurdo influye más en la recuperación de una afasia que el tamaño de la lesión.|F|La recuperación depende mucho más del tamaño y el lugar de la lesión.",
      "La frecuencia estimada de zurdos varía según lo estricto que sea el criterio.|V"
    ],
    q: [
      "Una mujer zurda sufre un ictus izquierdo y apenas encuentra palabras. Un compañero descarta la afasia «porque es zurda». ¿Qué se le contesta?|Que lo habitual en zurdos es el lenguaje izquierdo|Que en zurdos la afasia solo surge por lesión derecha|Que sin un test de Wada no se puede explorar el habla|La mayoría de las personas zurdas tiene el lenguaje a la izquierda, así que no hay que descartar la afasia por la mano.",
      "¿Por qué suele haber ventaja del oído derecho para las sílabas?|Accede mejor al hemisferio izquierdo|Envía el sonido solo al hemisferio derecho|Oye mejor en las personas diestras|El oído derecho tiene mejor acceso al hemisferio izquierdo, donde la mayoría tiene el lenguaje.",
      "¿Qué método usaron Knecht et al. (2000) para conocer el lado del lenguaje?|Doppler transcraneal|Escucha dicótica|Test de Wada|Midieron el flujo de sangre en las arterias de cada lado mientras se pensaban palabras.",
      "¿Qué mostraron Mazoyer et al. (2014) en 297 personas?|Una relación débil entre mano y lenguaje|Una relación casi perfecta entre mano y lenguaje|Un predominio derecho del lenguaje en zurdos|Coincidían apenas por encima del azar, salvo en un grupo muy pequeño, menos del 1 % de la población."
    ],
    inc: [
      "Sobre la mano dominante y el lenguaje|Casi todos los zurdos marcados hablan con el derecho|La dominancia derecha aumenta cuanto más zurda es la persona|Conviene preguntar si obligaron a cambiar de mano|Casi tres de cada cuatro zurdos marcados no tienen el lenguaje a la derecha."
    ],
    seq: [],
    cls: [] },
  { t: "El cerebro dividido",
    tip: "La callosotomía corta el cuerpo calloso para controlar epilepsias muy graves. Lo que aparece en el campo izquierdo llega al hemisferio derecho: no se nombra, pero la mano izquierda puede elegirlo. El hemisferio izquierdo actúa como intérprete e inventa explicaciones razonables. Si hay una o dos conciencias sigue abierto, y el estudio de Pinto et al. (2017) incluye solo a dos personas.",
    v: [
      "Cuerpo calloso=Gran puente de fibras entre los hemisferios",
      "Callosotomía=Operación que corta ese puente para controlar una epilepsia",
      "Roger Sperry=Premio Nobel de 1981 por sus estudios con pacientes operados",
      "Intérprete=Tendencia del hemisferio izquierdo a dar explicaciones",
      "Pinto et al. (2017)=Defienden una percepción dividida con conciencia unificada",
      "Anomia táctil izquierda=Reconoce el objeto en la mano, pero no puede decir su nombre",
      "Mano ajena=La extremidad hace cosas que la persona vive como no queridas",
      "Síndrome de desconexión=Déficit por romperse las conexiones entre zonas conservadas"
    ],
    g: [
      "Lo que aparece en el campo visual ___ puede nombrarse tras una callosotomía.|derecho|izquierdo|inferior",
      "La idea del «intérprete» del hemisferio izquierdo la propuso ___.|Gazzaniga|Geschwind|Kimura",
      "Una lesión del cuerpo calloso puede causar agrafia de la mano ___ en una persona diestra.|izquierda|derecha|dominante",
      "Los pacientes de Pinto et al. (2017) no podían ___ lo que aparecía a ambos lados.|comparar|señalar|detectar",
      "El objetivo de la callosotomía es impedir que las ___ pasen de un lado a otro.|crisis|imágenes|órdenes"
    ],
    tf: [
      "Tras una callosotomía, la vida diaria suele parecer normal porque la persona mueve los ojos y la cabeza.|V",
      "En el cerebro dividido, la persona nombra lo que aparece a la izquierda, pero no puede cogerlo.|F|Es al revés: no lo nombra, pero puede elegirlo con la mano izquierda.",
      "Pinto et al. (2017) zanjaron el debate al demostrar que la conciencia sigue siendo única.|F|Estudiaron solo a dos personas, y la pregunta sigue abierta.",
      "En la anomia táctil izquierda, el objeto se reconoce, pero no se puede nombrar.|V"
    ],
    q: [
      "A una persona con callosotomía se le muestra un instante «pera» a la izquierda y «reloj» a la derecha. ¿Qué hará?|Dirá «reloj» y cogerá una pera con la izquierda|Dirá «pera» y cogerá un reloj con la izquierda|Dirá «pera» y «reloj» sin coger ninguno|El campo derecho llega al hemisferio que habla. El izquierdo llega al derecho, que controla la mano izquierda.",
      "Tras una callosotomía, una mujer elige con la mano izquierda una pera que solo vio su hemisferio derecho. Dice: «La he cogido porque tenía hambre». ¿Qué ilustra?|El intérprete izquierdo|El síndrome de la mano ajena|La anomia táctil izquierda|El hemisferio izquierdo, que no sabe el motivo, construye un relato coherente (Gazzaniga, 2000).",
      "Una mujer diestra con un ictus calloso no hace con la mano izquierda el gesto que se le pide de palabra, pero sí con la derecha. ¿Por qué?|La orden no llega al hemisferio derecho|La orden no se comprende en el izquierdo|La mano izquierda ha perdido la fuerza|La orden se entiende a la izquierda y no cruza al hemisferio que controla la mano izquierda: es una desconexión.",
      "¿Qué autor recibió el Nobel en 1981 por estos estudios?|Sperry|Gazzaniga|Bogen|Lo recibió Roger Sperry. Bogen y Gazzaniga trabajaron con él."
    ],
    inc: [
      "Sobre los experimentos con cerebro dividido|El hemisferio derecho suele nombrar lo que ve|Los estímulos se presentan una fracción de segundo|La persona mira un punto central durante la prueba|El hemisferio derecho no suele hablar, aunque puede responder con la mano izquierda."
    ],
    seq: [
      "De la llave a la explicación en el cerebro dividido|La persona mira el punto central>Aparece una llave a la izquierda>La información llega al hemisferio derecho>La mano izquierda elige la llave>El hemisferio izquierdo inventa un motivo"
    ],
    cls: [
      "Campo visual en el cerebro dividido|Campo izquierdo: llega al hemisferio derecho; no se nombra; lo elige la mano izquierda|Campo derecho: llega al hemisferio izquierdo; se nombra"
    ] },
  { t: "Lo que no dice la ciencia de los hemisferios",
    tip: "Hay funciones más apoyadas en un lado, pero no personas «de un hemisferio». En 1.011 cerebros en reposo, la lateralización era local, propia de cada función (Nielsen et al., 2013). Las diferencias de sexo en asimetría son pequeñas y no explican de forma convincente las cognitivas. Tampoco hay pruebas de que ciertos ejercicios «equilibren» los hemisferios.",
    v: [
      "Nielsen et al. (2013)=Analizaron la conectividad de 1.011 cerebros en reposo",
      "Hirnstein et al. (2019)=Revisaron 40 años de estudios sobre sexo y asimetría",
      "Lateralización local=Propia de cada función, no un estilo de todo el cerebro",
      "Persona de cerebro derecho=Etiqueta popular de creatividad sin respaldo en los escáneres",
      "Ejercicios de equilibrio hemisférico=Movimientos cruzados sin pruebas de que mejoren la lectura",
      "Origen del mito=Resultados reales con cerebros divididos, simplificados en exceso",
      "Atractivo del mito=Ofrece una identidad sencilla y suena a ciencia",
      "Coste del mito=Sirve de excusa para no aprender o para vender productos"
    ],
    g: [
      "En el estudio de Nielsen et al. (2013), la lateralización era ___.|local|global|inexistente",
      "Según Hirnstein et al. (2019), las diferencias de sexo en asimetría son ___.|pequeñas|grandes|nulas",
      "Nielsen et al. (2013) analizaron la conectividad de 1.011 cerebros en ___.|reposo|sueño|desarrollo",
      "El mito de los hemisferios deriva de estudios reales con cerebros ___.|divididos|infantiles|animales",
      "En una tarea real, como componer una canción, trabajan ___.|ambos hemisferios|solo zonas derechas|solo zonas izquierdas"
    ],
    tf: [
      "Que no haya personas «de cerebro derecho» implica que ninguna función está lateralizada.|F|Hay funciones más apoyadas en un lado. Lo que no hay son personas de un lado.",
      "En los cerebros analizados por Nielsen había conexiones más lateralizadas a cada lado.|V",
      "Las diferencias cognitivas entre sexos se explican bien por su distinta lateralización.|F|Las diferencias de asimetría son pequeñas y no las explican de forma convincente (Hirnstein et al., 2019).",
      "Los movimientos cruzados pueden sentar bien, aunque no haya pruebas de que sincronicen los hemisferios.|V"
    ],
    q: [
      "Un alumno dice que suspende matemáticas porque es «de hemisferio derecho». ¿Qué respuesta se ajusta a los datos?|No hay personas de un hemisferio|Debe entrenar el hemisferio izquierdo|Las matemáticas dependen del derecho|La lateralización es propia de cada función, no un estilo de la persona. En cualquier tarea real trabajan los dos.",
      "Un colegio compra un programa de gestos cruzados para «sincronizar los hemisferios» y mejorar la lectura. ¿Qué se sabe?|No hay pruebas de ese efecto en la lectura|Funciona en zurdos, pero no en los diestros|Funciona si se practica desde la infancia|Moverse sienta bien, pero no hay pruebas de que sincronice los hemisferios ni de que mejore la lectura.",
      "¿Qué hallazgo de Nielsen et al. (2013) contradice el mito?|No había cerebros enteros más izquierdos|No había conexiones lateralizadas a ningún lado|No había diferencias entre personas|Había conexiones lateralizadas a cada lado, pero no personas con todo el cerebro más izquierdo o más derecho.",
      "¿Qué afirmación es correcta sobre el origen del mito?|Simplifica resultados reales|Nace de datos inventados|Procede de estudios con zurdos|La división nació de resultados con cerebros divididos, simplificados hasta deformarse."
    ],
    inc: [
      "Sobre los mitos de los hemisferios|La creatividad es solo del lado derecho|Algunas funciones se apoyan más en un lado|El mito puede servir de excusa para no aprender|Crear exige tono, ritmo, palabras, memoria y planificación. No hay medio cerebro que lo haga solo."
    ],
    seq: [],
    cls: [
      "¿Dato o mito?|Respaldado: el lenguaje suele lateralizarse a la izquierda; cada función tiene su lateralización|Mito: personas de cerebro derecho; ejercicios que equilibran hemisferios"
    ] }
] },
{ n: 8, t: "Cuando falla el lenguaje: las afasias", cap: 4, pir: "alta", mods: [
  { t: "Explorar el lenguaje",
    tip: "La afasia es una alteración adquirida del lenguaje, distinta de la disartria, la apraxia del habla, el mutismo y la confusión. Se exploran siempre habla espontánea, comprensión, repetición, denominación, lectura y escritura. Tres preguntas en orden ayudan a clasificarla: si habla con fluidez, si comprende y si repite. Hablar mucho no es hablar bien: la fluidez no depende de que lo dicho tenga sentido.",
    v: [
      "Afasia=Alteración adquirida del lenguaje por lesión cerebral",
      "Disartria=Problema para articular, con lenguaje conservado",
      "Apraxia del habla=Fallo al programar los movimientos, con tanteo y errores variables",
      "Parafasia fonémica=Error de sonidos, como «mefa» por «mesa»",
      "Parafasia semántica=Error de significado, como «silla» por «mesa»",
      "Neologismo=Palabra inventada que no se reconoce",
      "Circunloquio=Rodeo para referirse a algo sin nombrarlo",
      "Agramatismo=Habla telegráfica, sin apenas artículos ni verbos conjugados"
    ],
    g: [
      "Decir «tenedor» por «cuchara» es una parafasia ___.|semántica|fonémica|neologística",
      "Quien pronuncia mal, pero escribe bien, tiene probablemente una ___.|disartria|afasia|anomia",
      "La ___ aparece en casi todas las afasias.|anomia|ecolalia|estereotipia",
      "El «tan» de Leborgne es un ejemplo de ___.|estereotipia|circunloquio|agramatismo",
      "Para valorar la fluidez se atiende al esfuerzo, la longitud de las frases y la ___.|melodía|coherencia|repetición"
    ],
    tf: [
      "En la disartria fallan los músculos del habla y el lenguaje está conservado.|V",
      "Un habla rápida y bien entonada, pero sin sentido, se considera no fluida.|F|La fluidez se valora por el esfuerzo, la longitud y la melodía, no por el sentido.",
      "En una persona bilingüe con afasia, las dos lenguas se recuperan siempre al mismo ritmo.|F|Pueden afectarse de forma distinta y recuperarse a ritmos diferentes. Hay que explorar las dos.",
      "Un inicio brusco de habla incomprensible es una urgencia neurológica.|V"
    ],
    q: [
      "Un hombre tantea con los labios al decir «paraguas» y cada vez que lo repite se equivoca de forma distinta. ¿Qué sugiere?|Una apraxia del habla|Una disartria por debilidad|Un cuadro confusional agudo|El tanteo y el error variable al repetir apuntan a un fallo en la programación de los movimientos del habla.",
      "En urgencias, una mujer habla de repente deprisa y con buena entonación, pero nadie la entiende. No ha bebido. ¿Qué procede?|Tratarlo como urgencia neurológica|Derivarla a psiquiatría sin más pruebas|Citarla para una evaluación del lenguaje|Puede ser una afasia de Wernicke, que a veces se confunde con un cuadro psiquiátrico o con una borrachera.",
      "Una persona pide «eso para cortar el pan» porque no le sale la palabra. ¿Qué recurso usa?|Un circunloquio|Un neologismo|Una estereotipia|El circunloquio es un rodeo que suple la palabra que no se encuentra.",
      "¿Qué distingue la confusión de la afasia?|Fluctúa y el lenguaje es incoherente|Es estable y el lenguaje es agramatical|Afecta a los músculos y no a la escritura|En la confusión fallan la atención y la orientación. El lenguaje es incoherente, no agramatical."
    ],
    inc: [
      "Sobre la exploración del lenguaje|Conviene acompañar las órdenes con gestos|Se exploran también la lectura y la escritura|La repetición se prueba de palabras a frases largas|Al valorar la comprensión hay que evitar los gestos, porque ayudan a la persona y esconden el fallo."
    ],
    seq: [
      "Tres preguntas para clasificar una afasia|¿Habla con fluidez?>¿Comprende?>¿Repite?"
    ],
    cls: [
      "Tipo de error|Parafasia fonémica: «mefa» por «mesa»; «gapo» por «gato»|Parafasia semántica: «silla» por «mesa»; «tenedor» por «cuchara»|Circunloquio: «eso para comer encima»; «lo que abre la puerta»"
    ] },
  { t: "Los síndromes clásicos",
    tip: "Con fluidez, comprensión y repetición se llega a los ocho síndromes clásicos. Las transcorticales y la anómica conservan la repetición. Broca y transcortical motora se separan por la repetición, y Wernicke y conducción, por la comprensión. Muchas personas no encajan en ninguna casilla, y el tipo puede cambiar con el tiempo.",
    v: [
      "Afasia de Broca=No fluida, comprende relativamente y no repite",
      "Afasia de Wernicke=Fluida, con jerga, no comprende y no repite",
      "Afasia de conducción=Fluida, comprende y no repite",
      "Afasia global=No habla con fluidez, no comprende y no repite",
      "Transcortical motora=No fluida, comprende, repite y le falta iniciativa",
      "Transcortical sensorial=Fluida, no comprende y repite, con ecolalia",
      "Transcortical mixta=No fluida, repite sin entender",
      "Afasia anómica=Fluida, comprende y repite, pero no encuentra la palabra"
    ],
    g: [
      "La afasia de Wernicke y la de conducción se separan por la ___.|comprensión|fluidez|repetición",
      "La afasia de Broca y la transcortical motora se separan por la ___.|repetición|comprensión|fluidez",
      "La ecolalia es una pista de la afasia transcortical ___.|sensorial|motora|anómica",
      "La afasia afecta al ___ de las personas en la fase aguda del ictus.|30 %|15 %|55 %",
      "En la muestra hispanohablante de Gonzalez et al. (2020), la afasia más común fue la ___.|anómica|global|de Broca"
    ],
    tf: [
      "Todas las afasias transcorticales conservan la repetición.|V",
      "En la afasia de Broca, la comprensión es normal también con frases complejas.|F|Es buena para conversar, pero falla con frases de sintaxis compleja.",
      "Una afasia global puede evolucionar a una afasia de Broca.|V",
      "Quien tiene una afasia de Wernicke suele darse cuenta de sus errores y corregirlos por aproximación.|F|En la de Wernicke hay poca conciencia. Corregirse por aproximación es propio de la de conducción."
    ],
    q: [
      "Ramón habla muy poco y le cuesta arrancar, entiende lo que se le dice y repite sin fallos una frase larga. ¿Qué afasia presenta?|Transcortical motora|De Broca|De conducción|No fluida, comprende y repite. Si no repitiera, sería una afasia de Broca.",
      "Lola conversa con frases largas y entiende todo, pero al repetir dice «mapi… mari… mariposa». ¿Qué afasia sugiere?|De conducción|De Wernicke|Anómica|Fluida, comprende y falla al repetir, con intentos sucesivos. En la de Wernicke fallaría la comprensión.",
      "Un hombre habla con fluidez y sin sentido, no entiende las preguntas, pero repite como un eco lo que oye. ¿Qué afasia es?|Transcortical sensorial|De Wernicke|Transcortical mixta|La repetición conservada la separa de la de Wernicke, y la fluidez, de la transcortical mixta.",
      "¿Qué dos afasias son no fluidas y no repiten?|Broca y global|Broca y transcortical motora|Global y transcortical mixta|Las dos carecen de fluidez y de repetición. Las separa la comprensión, conservada en parte en la de Broca."
    ],
    inc: [
      "Sobre los síndromes clásicos|La afasia anómica impide repetir palabras|La afasia global supone una lesión extensa|Muchas afasias terminan en una anómica|La anómica es fluida, comprende y repite. Su problema es encontrar la palabra."
    ],
    seq: [],
    cls: [
      "Fluidez|Fluidas: Wernicke; conducción; transcortical sensorial; anómica|No fluidas: Broca; global; transcortical motora; transcortical mixta"
    ] },
  { t: "Del modelo clásico a las dos vías",
    tip: "El modelo clásico une Broca y Wernicke con el fascículo arqueado, pero los datos lo han desbordado. Un infarto limitado al área de Broca causa un mutismo breve, no una afasia de Broca duradera (Mohr et al., 1978). Hickok y Poeppel (2007) proponen una vía ventral, del sonido al significado, y otra dorsal, del sonido a la articulación. Los nombres clásicos sirven como vocabulario clínico, no como mapa.",
    v: [
      "Fascículo arqueado=Haz que une las áreas de Broca y Wernicke en el modelo clásico",
      "Vía ventral=Del sonido al significado, por el lóbulo temporal y bastante bilateral",
      "Vía dorsal del lenguaje=Del sonido a la articulación, sobre todo izquierda",
      "Mohr et al. (1978)=Mostraron que un infarto limitado al área de Broca causa un mutismo breve",
      "Hickok y Poeppel (2007)=Autores del modelo de doble vía",
      "Tremblay y Dick (2016)=Sostienen que el modelo clásico ya no explica el lenguaje",
      "Fridriksson et al. (2018)=Estudio de lesiones que apoya la organización en dos vías",
      "Vocabulario clínico=Uso legítimo de los nombres clásicos, sin tomarlos como mapa"
    ],
    g: [
      "La vía ventral conecta el sonido con el ___.|significado|movimiento|tono emocional",
      "La vía dorsal es sobre todo ___.|izquierda|derecha|bilateral",
      "Repetir una palabra desconocida depende de la vía ___.|dorsal|ventral|visual",
      "Un infarto limitado al área de Broca produce un ___ breve.|mutismo|delírium|neologismo",
      "En la afasia de conducción, el significado llega, pero falla el paso del sonido al ___.|movimiento|significado|concepto"
    ],
    tf: [
      "Una lesión limitada al área de Broca basta para causar una afasia de Broca duradera.|F|Suele causar un mutismo breve con mejoría rápida. La afasia duradera exige una lesión mucho mayor (Mohr et al., 1978).",
      "Hay desacuerdo sobre dónde empiezan y acaban las áreas de Broca y de Wernicke.|V",
      "La vía ventral es exclusiva del hemisferio izquierdo, y la dorsal, bastante bilateral.|F|Es al revés: la ventral es bastante bilateral, y la dorsal, sobre todo izquierda.",
      "A partir de la imagen no se puede predecir con exactitud cómo hablará una persona.|V"
    ],
    q: [
      "La resonancia de Iker muestra un infarto pequeño, limitado al área de Broca. Hoy no habla. ¿Qué evolución es más probable?|Una mejoría rápida del habla|Una afasia de Broca permanente|Una pérdida progresiva de comprensión|Un infarto limitado a esa zona causa un mutismo breve con mejoría rápida (Mohr et al., 1978).",
      "Una paciente comprende bien, pero no logra repetir pseudopalabras. Según el modelo de doble vía, ¿qué falla?|La vía dorsal|La vía ventral|Ambas vías por igual|La vía dorsal lleva del sonido a la articulación y permite repetir palabras que no se conocen.",
      "¿Qué postura adopta el temario ante los nombres clásicos de las afasias?|Usarlos como vocabulario, no como mapa|Abandonarlos por completo en la clínica|Usarlos para localizar con precisión la lesión|Permiten que los profesionales se entiendan, pero no localizan la lesión con precisión.",
      "¿Qué crítica hacen Tremblay y Dick (2016) al modelo clásico?|Que ya no explica el lenguaje en el cerebro|Que concede demasiado peso a la vía ventral|Que olvida el papel del hemisferio dominante|Sostienen que no sirve para explicar el lenguaje y que ni siquiera hay acuerdo sobre los límites de sus áreas."
    ],
    inc: [
      "Sobre las consecuencias clínicas del debate|El tipo de afasia localiza con precisión la lesión|Conviene describir qué hace y qué no hace la persona|Comprender una palabra y una frase son procesos distintos|A partir del tipo de afasia no se puede localizar la lesión con precisión."
    ],
    seq: [],
    cls: [
      "Vías del lenguaje|Ventral: del sonido al significado; bastante bilateral; lóbulo temporal|Dorsal: del sonido a la articulación; sobre todo izquierda; repetir palabras desconocidas"
    ] },
  { t: "Recuperación y tratamiento",
    tip: "La recuperación va rápido al principio y más despacio después, y en el pronóstico pesan sobre todo la lesión y la gravedad inicial. La logopedia mejora la comunicación funcional, también en fase crónica, y a más intensidad hay más ganancia y más abandonos. La tDCS no ha demostrado mejorar la comunicación funcional. Los apoyos no vuelven vago al lenguaje, y enseñar a comunicarse al entorno es parte del tratamiento.",
    v: [
      "Brady et al. (2016)=Revisión de 57 ensayos sobre la logopedia tras un ictus",
      "RELEASE (2022)=Análisis exploratorio sobre horas y días de terapia",
      "Breitenstein et al. (2017)=Terapia intensiva de tres semanas en afasia crónica",
      "Elsner et al. (2019)=La tDCS no ha demostrado mejorar la comunicación funcional",
      "Fase crónica=Más de seis meses de evolución en el ensayo de terapia intensiva",
      "Comunicación funcional=Capacidad de hacerse entender en la vida diaria",
      "Gravedad inicial=Junto con la lesión, lo que más pesa en el pronóstico",
      "Apoyos a la comunicación=Dibujos, gestos, cuadernos o aplicaciones para participar"
    ],
    g: [
      "RELEASE relacionó las mayores ganancias con un total de ___ horas.|20 a 50|5 a 10|100 a 200",
      "A mayor intensidad de la logopedia hay más ganancia y más ___.|abandonos|recaídas|mutismo",
      "Después de los primeros días, en la recuperación domina el ___.|aprendizaje|riego sanguíneo|reposo",
      "RELEASE asoció las mayores ganancias a practicar entre ___ días por semana.|3 y 5|1 y 2|6 y 7",
      "Al hablar con una persona con afasia conviene ___ antes de terminarle la frase.|preguntar|corregirla|insistir"
    ],
    tf: [
      "La logopedia mejora la comunicación funcional tras un ictus frente a no recibirla.|V",
      "Pasados seis meses del ictus, la terapia intensiva ya no mejora la comunicación.|F|Tres semanas de terapia intensiva mejoraron la comunicación en afasias de más de seis meses (d de 0,58).",
      "La tDCS ha demostrado mejorar la comunicación funcional en la afasia.|F|No lo ha demostrado (Elsner et al., 2019).",
      "El beneficio de la logopedia en Brady et al. (2016) no se confirmó en el seguimiento.|V"
    ],
    q: [
      "La familia de Sara, con afasia, le retira el cuaderno de dibujos «para que se esfuerce en hablar». ¿Qué se les explica?|Que los apoyos permiten participar|Que el cuaderno retrasa la recuperación|Que solo debe usarlo en fase crónica|Usar apoyos no vuelve vago al lenguaje: permite participar mientras se recupera.",
      "Un hombre con afasia desde hace dos años pregunta si aún merece la pena la logopedia. ¿Qué dicen los datos?|Que puede mejorar con terapia intensiva|Que solo mejoraría si añade sesiones de tDCS|Que solo sirve en las primeras semanas|Breitenstein et al. (2017) hallaron mejoría en afasia de más de seis meses, en personas de hasta 70 años.",
      "¿Qué factores pesan más en el pronóstico de la afasia?|La lesión y la gravedad inicial|La mano dominante y la escolaridad|El tipo de afasia y la edad|Según Wilson et al. (2026), lo que más pesa es la lesión y la gravedad inicial.",
      "¿Cómo debe leerse el dato de 20 a 50 horas del proyecto RELEASE?|Como un análisis exploratorio|Como una receta para cada caso|Como un mínimo exigible|Relaciona dosis y ganancia de forma exploratoria. Qué dosis conviene a cada persona sigue en debate."
    ],
    inc: [
      "Sobre cómo hablar con una persona con afasia|Conviene hablarle más alto para que entienda|Conviene ofrecer papel y preguntas de sí o no|Conviene comprobar si se la ha entendido bien|No hay sordera, así que gritar no ayuda. Sirven esperar, usar frases cortas y ofrecer apoyos."
    ],
    seq: [],
    cls: [
      "Comunicarse con una persona con afasia|Ayuda: esperar en silencio; un tema cada vez; ofrecer papel y opciones|Dificulta: gritar; dejar la televisión puesta; fingir que se ha entendido"
    ] }
] }
);

// SAIMAP Psicología · Neuropsicología Adultos · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Leer, escribir y calcular tras una lesión", cap: 4, pir: "alta", mods: [
  { t: "Leer: dos rutas",
    tip: "El cerebro no evolucionó para leer: al aprender, recicla corteza que servía para reconocer objetos y caras. Una palabra escrita puede seguir la ruta léxica, que la reconoce entera, o la subléxica, que convierte cada letra en su sonido. El tipo de error informa más que el número de errores. En español, una lengua muy transparente, el fallo de la ruta léxica se nota poco y hay que buscarlo con homófonos y palabras extranjeras.",
    v: [
      "Ruta léxica=Reconoce la palabra entera, es rápida y lleva al significado",
      "Ruta subléxica=Convierte cada letra en su sonido y permite leer palabras nuevas",
      "Reciclaje neuronal=Uso para la lectura de corteza que servía para reconocer objetos y caras",
      "Surco occipitotemporal izquierdo=Localización del área visual de la forma de las palabras",
      "Lengua transparente=Aquella en la que casi siempre se lee bien letra a letra",
      "Homófonos=Palabras que suenan igual y significan cosas distintas",
      "Pseudopalabras=Estímulos inventados que nadie tiene memorizados",
      "Marshall y Newcombe (1973)=Introdujeron la idea de clasificar los fallos lectores por el tipo de error"
    ],
    g: [
      "Para explorar la ruta subléxica se piden sobre todo ___.|pseudopalabras|homófonos|extranjerismos",
      "La ruta léxica solo sirve para palabras ___.|conocidas|inventadas|regulares",
      "El área visual de la forma de las palabras se sitúa en el surco occipitotemporal ___.|izquierdo|derecho|bilateral",
      "Distinguir por escrito «hola» de «ola» obliga a usar la ruta ___.|léxica|subléxica|fonológica",
      "Según Dehaene y Cohen, al aprender a leer se recicla corteza dedicada a reconocer ___.|objetos y caras|voces y sonidos|gestos y posturas"
    ],
    tf: [
      "Leer correctamente en voz alta no garantiza, en español, que la ruta léxica esté conservada.|V",
      "La evolución dotó al cerebro humano de una zona específica para la lectura.|F|La escritura es demasiado reciente: al aprender a leer se recicla corteza que servía para objetos y caras.",
      "Una palabra extranjera de uso común, como «jazz», pone a prueba la ruta léxica.|V",
      "La ruta subléxica es la más rápida, porque no necesita reconocer la palabra entera.|F|Es más lenta: convierte cada letra en su sonido. La rápida es la ruta léxica."
    ],
    q: [
      "Una mujer lee en voz alta un texto sin errores tras un ictus, pero al ver «baca» explica que es un animal que da leche. ¿Qué ruta parece dañada?|La léxica|La subléxica|Las dos por igual|Lee bien letra a letra, pero confunde el significado de los homófonos: falla el reconocimiento de la palabra entera.",
      "¿Qué aporta clasificar los fallos de lectura por el tipo de error?|Orienta sobre la ruta que está dañada|Permite calcular la gravedad con exactitud|Evita tener que explorar la comprensión|Según el punto que se rompe aparece un error distinto. Por eso informa más que contar cuántos hay.",
      "¿Por qué las pseudopalabras son útiles para explorar la ruta subléxica?|Nadie las tiene memorizadas|Suenan igual que palabras reales|Se parecen a palabras extranjeras|Al no estar memorizadas, solo pueden leerse convirtiendo las letras en sonidos.",
      "Se quiere montar una batería mínima de lectura. ¿Qué conjunto se ajusta mejor a lo recomendado?|Palabras raras, pseudopalabras y homófonos|Palabras frecuentes, sinónimos y antónimos|Letras sueltas, números y signos de puntuación|Incluye palabras frecuentes y raras, pseudopalabras, homófonos, una frase con comprensión y un texto breve."
    ],
    inc: [
      "Sobre las dos rutas de la lectura|La ruta léxica permite leer palabras inventadas|La ruta subléxica es más lenta que la léxica|La ruta léxica reconoce la palabra como una cara conocida|Las palabras inventadas se leen por la ruta subléxica. La léxica solo sirve para las que ya se conocen."
    ],
    seq: [
      "Lectura en voz alta por la ruta subléxica|Se ve la palabra escrita>El área visual de las palabras procesa su forma>Cada letra se convierte en su sonido>Se pronuncia la palabra"
    ],
    cls: [
      "Ruta de lectura|Léxica: reconoce la palabra entera; distingue homófonos; rápida|Subléxica: letra a sonido; lee pseudopalabras; más lenta"
    ] },
  { t: "Las alexias",
    tip: "La alexia es la pérdida adquirida de la lectura en alguien que sabía leer, y no debe confundirse con la dislexia evolutiva. En la alexia pura o sin agrafia se escribe y no se lee: hay una lesión occipital izquierda, casi siempre de la cerebral posterior, y el esplenio dañado impide que lo que ve el hemisferio derecho llegue al lenguaje. En la superficial falla la ruta léxica, en la fonológica la subléxica y en la profunda aparecen errores de significado.",
    v: [
      "Alexia=Pérdida adquirida de la lectura en alguien que sabía leer",
      "Dislexia evolutiva=Dificultad para aprender a leer, sin lesión adquirida que la explique",
      "Alexia sin agrafia=No lee ni lo que ha escrito, con lesión occipital izquierda y del esplenio",
      "Alexia superficial=Regulariza y confunde homófonos porque falla la ruta léxica",
      "Alexia fonológica=Lee palabras conocidas, pero no pseudopalabras",
      "Alexia profunda=Las dos rutas fallan en parte y hay errores de significado",
      "Alexia por negligencia=Omite el principio de las palabras por un fallo de atención espacial",
      "Esplenio=Parte posterior del cuerpo calloso"
    ],
    g: [
      "La alexia sin agrafia la describió Jules ___ en 1892.|Dejerine|Liepmann|Lissauer",
      "La lesión de la alexia pura se debe casi siempre a la arteria cerebral ___.|posterior|anterior|media",
      "En la alexia con agrafia, la lesión suele estar en el giro ___ izquierdo.|angular|fusiforme|cingulado",
      "Leer «gato» donde pone «perro» es un error típico de la alexia ___.|profunda|superficial|fonológica",
      "Quien lee «asado» donde pone «casado» muestra el error típico de la alexia por ___.|negligencia|regularización|desconexión"
    ],
    tf: [
      "En la alexia pura, cuanto más larga es la palabra, más suele tardar en leerse letra a letra.|V",
      "La alexia superficial se caracteriza por no poder leer pseudopalabras.|F|Eso define a la fonológica. En la superficial falla la ruta léxica: se regulariza y se confunden homófonos.",
      "En la alexia pura, el hemisferio derecho ve mal las letras y por eso no llegan al lenguaje.|F|Las ve bien. No pueden cruzar hasta las áreas del lenguaje porque el esplenio también está dañado.",
      "Repasar las letras con el dedo puede ayudar, porque la información entra por el movimiento.|V"
    ],
    q: [
      "Un hombre redacta la lista de la compra y en el supermercado no consigue leerla. No ve el campo visual derecho. ¿Qué lesión lo explica mejor?|Occipital izquierda y del esplenio|Del giro angular izquierdo y su entorno|Occipitotemporal derecha o bilateral|Es una alexia sin agrafia: lo que ve el hemisferio derecho no puede cruzar hasta las áreas del lenguaje.",
      "Una persona lee bien «ventana» y «camino», pero se bloquea ante «plusido». ¿Qué alexia sugiere?|Fonológica|Superficial|Por negligencia|Falla la ruta subléxica: lee las palabras que ya conoce, pero no las inventadas.",
      "¿Qué se debe comprobar antes de diagnosticar una alexia?|Gafas, hemianopsia y negligencia|Lateralidad, edad y profesión|Audición, olfato y sensibilidad táctil|Un problema de vista, de campo visual o de atención espacial puede dificultar la lectura sin ser una alexia.",
      "¿Qué se sabe del tratamiento de las alexias, según Starrfelt et al. (2013)?|Que el apoyo es todavía tentativo|Que la relectura cura las formas graves|Que ningún método se ha probado aún|Hay pocos estudios buenos. Se ha probado la relectura en las formas leves y el tacto y el movimiento en las graves."
    ],
    inc: [
      "Sobre la alexia sin agrafia|La persona no puede escribir al dictado|Muchas personas leen letra a letra|Es un ejemplo de síndrome de desconexión|La escritura se conserva, porque sus zonas están intactas. Lo que se pierde es la lectura."
    ],
    seq: [
      "Camino que tendría que seguir la palabra en la alexia pura|Campo visual izquierdo>Corteza visual derecha>Esplenio del cuerpo calloso>Áreas del lenguaje izquierdas"
    ],
    cls: [
      "Tipo de alexia|Superficial: confunde homófonos; regulariza; solo falla la ruta léxica|Fonológica: solo falla la ruta subléxica; se bloquea únicamente con palabras inventadas|Profunda: errores de significado; las dos rutas fallan en parte"
    ] },
  { t: "Las agrafias",
    tip: "En las agrafias centrales falla saber qué letras van y el error aparece con cualquier medio: a mano, con teclado o deletreando. En las periféricas se conserva la ortografía y falla la ejecución. La pregunta que las separa es si puede deletrear la palabra o escribirla con el teclado. Antes de interpretar los errores hay que preguntar por la escolaridad y comparar con escritos antiguos.",
    v: [
      "Agrafia=Alteración adquirida de la escritura",
      "Agrafia central=Falla saber qué letras van, sea cual sea el medio empleado",
      "Agrafia periférica=Se conserva la ortografía y falla la ejecución",
      "Agrafia superficial=Se escribe como suena, por ejemplo «ielo» por «hielo»",
      "Agrafia profunda=Se dicta «silla» y se escribe «mesa»",
      "Agrafia apráxica=No se recuerda el trazado de las letras, aunque a veces se pueda teclear",
      "Agrafia espacial=Margen izquierdo enorme, renglones torcidos y trazos repetidos",
      "Micrografía=Letra que se va haciendo pequeña, típica del párkinson"
    ],
    g: [
      "La agrafia espacial suele deberse a lesiones ___.|derechas|izquierdas|cerebelosas",
      "La ortografía de las palabras se guarda con ayuda de la corteza temporal inferior posterior ___.|izquierda|derecha|bilateral",
      "Escribir palabras conocidas y no poder escribir al dictado una inventada define la agrafia ___.|fonológica|superficial|profunda",
      "Si se dicta «hoja» y se escribe «rama», hay que pensar en una agrafia ___.|profunda|superficial|apráxica",
      "La letra que se va haciendo pequeña es típica ___.|del párkinson|del alzhéimer|de la afasia"
    ],
    tf: [
      "Una agrafia central se manifiesta igual a mano, con teclado o al deletrear en voz alta.|V",
      "La agrafia apráxica es una agrafia central, porque se ha perdido la ortografía de las palabras.|F|Es periférica: la persona sabe qué letras van, pero no recuerda cómo se trazan.",
      "La micrografía se clasifica entre las agrafias periféricas.|V",
      "Las faltas de ortografía en una persona mayor bastan para sospechar una agrafia superficial.|F|Pueden venir de toda la vida. Hay que preguntar por la escolaridad y comparar con escritos antiguos."
    ],
    q: [
      "Tras un ictus, un administrativo traza garabatos al escribir a mano, pero redacta correos sin faltas con el ordenador. ¿Qué agrafia es más probable?|Apráxica|Fonológica|Superficial|Si puede teclear, conserva la ortografía. Falla el trazado de las letras: es una agrafia periférica.",
      "Una paciente escribe «uevo» y «aora», palabras que antes escribía bien. ¿Qué agrafia sugiere?|Superficial|Espacial|Profunda|Escribe como suena: ha perdido la ortografía que no se puede deducir por el sonido.",
      "¿Qué palabras se dañan sobre todo con la lesión temporal inferior posterior izquierda?|Las que no se deducen por el sonido|Las inventadas que se escriben al dictado|Las largas que exigen muchos trazos|Esa corteza participa en guardar la ortografía de las palabras (Rapcsak y Beeson, 2004).",
      "¿Cuándo ayuda menos el dictado por voz como apoyo para escribir?|Cuando la agrafia forma parte de una afasia|Cuando la agrafia es apráxica y deletrea bien|Cuando la letra es pequeña por un párkinson|El dictado por voz ayuda si el lenguaje está conservado, y en una afasia no lo está."
    ],
    inc: [
      "Sobre la agrafia espacial|Suele deberse a lesiones izquierdas|Deja un margen izquierdo muy amplio|Puede repetir trazos de una letra|Suele deberse a lesiones derechas. Es una agrafia periférica con renglones torcidos y trazos repetidos."
    ],
    seq: [
      "Pasos para escribir una palabra|Tener la idea>Encontrar la palabra>Saber cómo se escribe>Mover la mano"
    ],
    cls: [
      "Tipo de agrafia|Central: superficial; fonológica; profunda|Periférica: apráxica; espacial; micrografía"
    ] },
  { t: "Números y síndrome de Gerstmann",
    tip: "La acalculia es la pérdida adquirida del manejo de números. Hécaen distinguió la alexia y agrafia de números, la acalculia espacial y la anaritmetia. El lóbulo parietal reúne tres circuitos: cantidad, datos verbales y atención al espacio. El síndrome de Gerstmann suma agnosia digital, confusión derecha-izquierda, agrafia y acalculia, y se asocia al giro angular izquierdo. La afasia no es uno de sus signos.",
    v: [
      "Acalculia=Pérdida adquirida de la capacidad para manejar números",
      "Anaritmetia=Fallo del cálculo en sí mismo",
      "Acalculia espacial=Coloca mal las cifras en columnas, típica de lesiones derechas",
      "Acalculia secundaria=Dificultad numérica debida a un problema de lenguaje, atención, memoria o espacio",
      "Surco intraparietal=Circuito bilateral para comprender la cantidad",
      "Giro angular izquierdo=Circuito de los datos verbales memorizados, como las tablas",
      "Agnosia digital=No reconocer ni distinguir los dedos, propios o ajenos",
      "Síndrome de Gerstmann=Fallan los dedos, la derecha e izquierda, la escritura y el cálculo"
    ],
    g: [
      "El término acalculia lo introdujo Salomon ___.|Henschen|Hécaen|Gerstmann",
      "Saber que 9 está más cerca de 10 que de 5 depende del ___.|surco intraparietal|giro angular izquierdo|parietal superior posterior",
      "Moverse por la recta numérica se relaciona con el circuito parietal ___.|superior posterior|inferior anterior|medial anterior",
      "Colocar mal las cifras en columnas es propio de la acalculia ___.|espacial|primaria|verbal",
      "Rusconi (2018) explica los casos puros de Gerstmann por una ___ de fibras parietales.|desconexión|regeneración|inflamación"
    ],
    tf: [
      "Alguien puede recitar una tabla de multiplicar y no saber si un precio es razonable.|V",
      "La agnosia digital consiste en no poder mover los dedos por separado.|F|Los mueve bien. Lo que falla es reconocerlos y distinguir cuál es cuál.",
      "El síndrome de Gerstmann incluye la afasia como quinto signo.|F|Es una trampa típica. Los signos son cuatro: dedos, derecha-izquierda, escritura y cálculo.",
      "Perder el control de las cuentas puede ser una señal temprana en algunas demencias.|V"
    ],
    q: [
      "Una contable, tras una lesión, confunde el índice con el anular, duda entre derecha e izquierda, escribe mal y no calcula. ¿Dónde se espera la lesión?|En el giro angular izquierdo|En el esplenio del cuerpo calloso|En la corteza parietal superior derecha|Reúne los cuatro signos de Gerstmann, asociados al giro angular izquierdo y su entorno.",
      "Un paciente resuelve bien las sumas de cabeza, pero sobre el papel desalinea las columnas y se equivoca. ¿Qué forma de Hécaen encaja?|Acalculia espacial|Anaritmetia o fallo de cálculo|Alexia y agrafia de números|El cálculo se conserva y falla la colocación de las cifras, algo típico de lesiones derechas.",
      "¿Qué se discute sobre el síndrome de Gerstmann?|Si sus signos comparten un mecanismo|Si sus signos orientan la localización|Si la acalculia forma parte del cuadro|Los signos podrían aparecer juntos solo por vecindad. El valor localizador del conjunto se mantiene.",
      "Una persona sabe calcular, pero se equivoca con los números porque una afasia le hace confundir sus nombres. ¿Qué acalculia es?|Secundaria|Primaria|Espacial|Es consecuencia de otro problema, en este caso del lenguaje. En la primaria falla el cálculo en sí."
    ],
    inc: [
      "Sobre los tres circuitos parietales del número|El surco intraparietal guarda las tablas aprendidas|El circuito de la cantidad es bilateral|El parietal superior posterior aporta atención al espacio|Las tablas son datos verbales y dependen del giro angular izquierdo. El surco intraparietal comprende la cantidad."
    ],
    seq: [],
    cls: [
      "Circuito parietal|Surco intraparietal: comprender la cantidad; saber si un precio es alto|Giro angular izquierdo: datos verbales; tabla de multiplicar|Parietal superior posterior: atención al espacio; recorrer la recta numérica"
    ] }
] },
{ n: 10, t: "Recordar después de una lesión", cap: 5, pir: "alta", mods: [
  { t: "El mapa de la memoria",
    tip: "Lo habitual en la amnesia no es olvidar quién se es, sino no poder guardar lo que se vive ahora. La anterógrada afecta a lo posterior a la lesión, y la retrógrada, a lo anterior, normalmente según la ley de Ribot. El síndrome amnésico conserva la memoria inmediata, la inteligencia, el lenguaje y las habilidades. Si las pistas ayudan mucho, se piensa en recuperación, y si no ayudan y se olvida rápido, en almacenamiento.",
    v: [
      "Memoria inmediata=Mantiene algo unos segundos, como un número mientras se marca",
      "Memoria episódica=Recuerdo de experiencias propias, con lugar y momento",
      "Memoria semántica=Conocimiento general, sin recordar cuándo se aprendió",
      "Memoria no declarativa=Se demuestra haciendo, como un hábito o montar en bicicleta",
      "Amnesia anterógrada=Dificultad para aprender lo posterior a la lesión",
      "Amnesia retrógrada=Pérdida de recuerdos anteriores a la lesión",
      "Ley de Ribot=Lo reciente se pierde antes que lo antiguo",
      "Síndrome amnésico=Fallo grave para lo nuevo, con pérdida variable de lo previo e inteligencia conservada"
    ],
    g: [
      "Según la ley de Ribot, se pierden antes los recuerdos más ___.|recientes|antiguos|emotivos",
      "Recordar poco y mejorar mucho con pistas hace pensar en un fallo de ___.|recuperación|almacenamiento|codificación",
      "El olvido rápido sin beneficio de las pistas orienta hacia una lesión del ___.|hipocampo|cerebelo|lóbulo frontal",
      "Saber qué es una cena, sin recordar ninguna concreta, es memoria ___.|semántica|episódica|inmediata",
      "Aprender mal desde el primer intento, sin organizar, sugiere un problema de atención o de ___.|codificación|recuperación|almacenamiento"
    ],
    tf: [
      "Recordar lo ocurrido hace unos minutos ya se considera memoria a largo plazo.|V",
      "En el síndrome amnésico suele fallar la repetición inmediata de una serie corta de números.|F|La memoria inmediata se conserva. Lo que falla es pasar la información al largo plazo.",
      "La memoria semántica forma parte de la memoria no declarativa.|F|Es declarativa, como la episódica: se puede contar. La no declarativa se demuestra haciendo.",
      "Una lesión frontal también puede dar un recuerdo pobre con pistas.|V"
    ],
    q: [
      "Tras una lesión, Elena recuerda con detalle su boda, pero no las vacaciones del año anterior al daño. ¿Qué patrón muestra?|Retrógrado, según la ley de Ribot|Anterógrado, con identidad conservada|Retrógrado, contrario a la ley de Ribot|Pierde recuerdos anteriores a la lesión, y más los recientes que los antiguos: es la ley de Ribot.",
      "Un paciente evoca 3 de 16 palabras a los veinte minutos y, al darle las categorías, recupera 13. ¿Qué interpretación es más razonable?|La información se guardó y cuesta recuperarla|La información se perdió por un olvido rápido|La información no se codificó por falta de atención|La gran mejora con pistas orienta a un fallo de recuperación, de tipo frontal o subcortical.",
      "¿Qué rasgos conservados definen también el síndrome amnésico?|Inteligencia, lenguaje y habilidades|Memoria episódica y olvido lento|Aprendizaje de hechos y fechas nuevas|Se conservan la memoria inmediata, la inteligencia, el lenguaje y el aprendizaje de habilidades.",
      "¿Para qué se usan el FCSRT y el TAVEC en este contexto?|Para orientar sobre qué fase del recuerdo falla|Para medir la extensión de la amnesia retrógrada|Para demostrar que la lesión está en el hipocampo|Permiten observar si las pistas ayudan. Es una orientación, no una regla infalible."
    ],
    inc: [
      "Sobre la amnesia en la clínica|Lo más habitual es olvidar la propia identidad|La anterógrada grave define el síndrome amnésico|La retrógrada que la acompaña es variable|Lo habitual es saber quién se es y no poder guardar lo que se vive ahora."
    ],
    seq: [
      "Los tres pasos de recordar|Codificar>Almacenar>Recuperar"
    ],
    cls: [
      "Tipo de memoria a largo plazo|Episódica: tu última cena; el día de tu boda|Semántica: qué es una cena; significado de una palabra|No declarativa: montar en bicicleta; un hábito"
    ] },
  { t: "H. M. y el lóbulo temporal",
    tip: "En 1953, Scoville extirpó a Henry Molaison parte de los lóbulos temporales mediales de ambos lados para tratar una epilepsia muy grave. Dejó de formar recuerdos nuevos con normalidad, pero conservó la memoria inmediata, la inteligencia, el lenguaje y el aprendizaje de habilidades. La autopsia mostró que quedaba bastante hipocampo. Sigue en debate si los recuerdos episódicos antiguos dejan de depender de él o lo necesitan siempre.",
    v: [
      "Henry Molaison=Paciente operado en 1953 que no volvió a formar recuerdos nuevos con normalidad",
      "William Scoville=Cirujano que extirpó parte de ambos lóbulos temporales mediales",
      "Scoville y Milner (1957)=Artículo que cambió la psicología de la memoria",
      "Dibujo en espejo=Habilidad que H. M. mejoraba cada día sin recordar haberla practicado",
      "Consolidación estándar=Con los años, la corteza puede sostener el recuerdo sin el hipocampo",
      "Trazas múltiples=Los episodios ricos en detalle necesitan siempre el hipocampo",
      "Amnesia del desarrollo=Mala memoria episódica por lesión infantil del hipocampo, con lenguaje casi normal",
      "Annese et al. (2014)=Estudio del cerebro de H. M. que halló bastante hipocampo conservado"
    ],
    g: [
      "A H. M. le extirparon parte de los lóbulos ___ mediales de ambos lados.|temporales|frontales|parietales",
      "La operación pretendía tratar ___ muy grave.|una epilepsia|un tumor|una psicosis",
      "La autopsia de H. M. mostró además una pequeña lesión en la corteza ___ izquierda.|orbitofrontal|occipital|parietal",
      "La teoría de las trazas múltiples la propusieron Nadel y ___.|Moscovitch|Wixted|Corkin",
      "Los casos de amnesia del desarrollo de Vargha-Khadem tenían una memoria ___ muy mala.|episódica|semántica|inmediata"
    ],
    tf: [
      "H. M. mejoraba en el dibujo en espejo aunque aseguraba no haberlo hecho nunca.|V",
      "La autopsia confirmó que a H. M. le habían extirpado los dos hipocampos por completo.|F|Quedaba bastante hipocampo. La extirpación no fue tan limpia como se contaba (Annese et al., 2014).",
      "H. M. perdió también parte de los recuerdos de los años previos a la operación.|V",
      "Según la consolidación estándar, todo recuerdo episódico necesita siempre el hipocampo.|F|Eso lo sostiene la teoría de las trazas múltiples. En la estándar, la corteza puede bastar con los años."
    ],
    q: [
      "Una paciente con lesión temporal medial bilateral practica cada día un trazado difícil. ¿Qué se espera, si se parece a H. M.?|Que mejore sin recordar las sesiones|Que recuerde las sesiones sin mejorar|Que ni mejore ni recuerde las sesiones|Aprender a hacer y recordar haber aprendido dependen de sistemas distintos.",
      "¿Qué hallazgo encajaría mejor con las trazas múltiples que con la consolidación estándar?|Un hipocampo necesario para episodios muy antiguos|Una corteza capaz de sostener sola episodios antiguos|Un hipocampo necesario solo en los primeros meses|Para las trazas múltiples, los recuerdos episódicos ricos en detalle siempre necesitan el hipocampo.",
      "¿Qué llamó la atención en los tres casos de Vargha-Khadem et al. (1997)?|Sus conocimientos cercanos a la media|Su memoria episódica casi normal|Su pérdida grave del lenguaje|Con lesión del hipocampo en la infancia tenían mala memoria episódica, pero lenguaje y conocimientos casi medios.",
      "¿Qué exige hoy la ética al investigar con una persona que olvidará el estudio en minutos?|Informarla cada vez y respetar su rechazo|Informarla una vez y guardar el documento|Informar solo a la familia que la representa|Hay que informar cada vez, contar con quien la apoye y respetar cualquier gesto de rechazo."
    ],
    inc: [
      "Sobre lo que conservó H. M.|Reconocía a quienes conoció tras la operación|Repetía una serie corta de números|Mantenía la inteligencia y el lenguaje|No reconocía a las personas que conoció después, porque no formaba recuerdos nuevos con normalidad."
    ],
    seq: [],
    cls: [
      "H. M. tras la operación|Perdido: recuerdos nuevos de su vida; parte de los años previos; reconocer a gente nueva|Conservado: serie corta de números; inteligencia; lenguaje; dibujo en espejo"
    ] },
  { t: "Korsakoff y la confabulación",
    tip: "El hipocampo forma parte de un circuito con el fórnix, los cuerpos mamilares y el tálamo anterior. El síndrome de Korsakoff daña el diencéfalo, sobre todo tras una encefalopatía de Wernicke por falta de tiamina. Confabular no es mentir: la persona cree lo que cuenta. La confabulación espontánea se asocia a lesiones ventromediales y del prosencéfalo basal. El pronóstico del Korsakoff no siempre es fijo.",
    v: [
      "Síndrome de Korsakoff=Amnesia diencefálica, casi siempre por falta de tiamina",
      "Tiamina=Vitamina cuya falta causa la encefalopatía de Wernicke",
      "Confabulación=Relato falso que la persona cree, sin querer engañar",
      "Confabulación provocada=Relato falso que surge al contestar a una pregunta",
      "Confabulación espontánea=Surge sin que nadie pregunte y puede dirigir la conducta",
      "Diencéfalo=Región de los cuerpos mamilares y el tálamo",
      "Arteria comunicante anterior=Su aneurisma puede causar amnesia frontal y basal con relatos falsos",
      "Encefalopatía de Wernicke=Cuadro que suele preceder al Korsakoff"
    ],
    g: [
      "El síndrome de Korsakoff daña sobre todo el ___.|diencéfalo|hipocampo|cerebelo",
      "La confabulación del Korsakoff es más frecuente ___.|al principio|al final|a los años",
      "La confabulación espontánea se asocia a lesiones ventromediales y del ___ basal.|prosencéfalo|cerebelo|mesencéfalo",
      "Los cuerpos mamilares se conectan con el tálamo ___ dentro del circuito de la memoria.|anterior|posterior|lateral",
      "En la amnesia temporal medial, la confabulación es ___.|rara|constante|frecuente"
    ],
    tf: [
      "No hay unos criterios diagnósticos del síndrome de Korsakoff aceptados por todos.|V",
      "Quien confabula sabe que lo que cuenta es falso, pero intenta tapar su fallo de memoria.|F|La persona cree lo que cuenta y no tiene intención de engañar. Confabular no es mentir.",
      "En el Korsakoff, la pérdida de recuerdos se limita a lo posterior a la enfermedad.|F|También hay una amnesia retrógrada extensa, además de la anterógrada grave.",
      "La abstinencia, la nutrición y un entorno estructurado pueden mejorar el curso del Korsakoff.|V"
    ],
    q: [
      "Tras un aneurisma de la comunicante anterior, un jubilado se viste cada mañana para ir a la fábrica que dejó hace años. Nadie le ha preguntado nada. ¿Qué presenta?|Confabulación espontánea|Confabulación provocada|Simulación de una amnesia|Surge sin preguntas y dirige la conducta. Se asocia a lesiones ventromediales y del prosencéfalo basal.",
      "Una residente asegura angustiada que llega tarde a recoger a sus hijos, ya adultos. ¿Qué respuesta es más adecuada?|Reconocer su preocupación y orientarla con calma|Demostrarle con datos que su recuerdo es falso|Seguirle la historia y añadir detalles creíbles|Ni discutir ni inventar con ella: se reconoce la emoción y se orienta con calma y apoyos visibles.",
      "¿Qué diferencia mejor la amnesia diencefálica de la temporal medial?|La escasa conciencia del problema|La presencia de amnesia anterógrada|La conservación de la memoria inmediata|En la diencefálica la conciencia es escasa. En la temporal medial suele haberla. Las otras dos son comunes.",
      "¿Qué estructuras se dañan de forma característica en el Korsakoff?|Cuerpos mamilares y tálamo anterior|Hipocampo y corteza entorrinal|Corteza orbitofrontal y amígdala|También el tracto mamilotalámico. Es una amnesia diencefálica (Kopelman et al., 2009)."
    ],
    inc: [
      "Sobre el síndrome de Korsakoff|Su pronóstico es siempre fijo e irreversible|Suele incluir apatía y problemas ejecutivos|Aparece sobre todo tras una encefalopatía de Wernicke|El pronóstico no siempre es fijo: ayudan la abstinencia, la nutrición, el entorno estructurado y las rutinas."
    ],
    seq: [
      "Circuito de la memoria|Hipocampo>Fórnix>Cuerpos mamilares>Tálamo anterior"
    ],
    cls: [
      "Tipo de amnesia|Temporal medial: H. M.; herpes; anoxia|Diencefálica: Korsakoff; falta de tiamina; cuerpos mamilares|Frontal y basal: aneurisma de la comunicante anterior; prosencéfalo basal"
    ] },
  { t: "Amnesias transitorias, focales y disociativas",
    tip: "La amnesia global transitoria es brusca, dura menos de 24 horas y conserva la identidad, pero la primera vez exige ir a urgencias. La epiléptica transitoria da episodios más breves y repetidos, a menudo al despertar. En la disociativa el patrón se invierte: puede perderse la identidad y suele conservarse el aprendizaje de lo nuevo. Antes de diagnosticarla hay que descartar lo neurológico, y no equivale a fingir.",
    v: [
      "Amnesia global transitoria=Cuadro brusco de horas, con identidad conservada y preguntas repetidas",
      "Amnesia epiléptica transitoria=Episodios breves y repetidos, a menudo al despertar",
      "Amnesia disociativa=Puede perderse la identidad y suele conservarse el aprendizaje de lo nuevo",
      "CA1=Zona del hipocampo con pequeñas lesiones visibles en la resonancia de difusión",
      "Caso K. F.=Repite mal, pero aprende a largo plazo",
      "Demencia semántica=Se pierde el conocimiento de las cosas y se conserva mejor lo vivido hace poco",
      "Veinticuatro horas=Duración máxima de una amnesia global transitoria",
      "Fallo focal de memoria=Se daña un solo tipo, como el corto plazo verbal o el semántico"
    ],
    g: [
      "La amnesia global transitoria dura menos de ___ horas.|24|48|72",
      "La amnesia transitoria con episodios repetidos al despertar se trata como una ___.|epilepsia|migraña|depresión",
      "En la amnesia disociativa, la pérdida hacia atrás es sobre todo ___.|autobiográfica|semántica|inmediata",
      "En la amnesia global transitoria, la difusión puede mostrar pequeñas lesiones en ___.|CA1|V4|V5",
      "K. F. es un caso de fallo de la memoria a corto plazo ___.|verbal|visual|espacial"
    ],
    tf: [
      "Que haya un estrés intenso no demuestra que una amnesia sea disociativa.|V",
      "La amnesia global transitoria aumenta con claridad el riesgo de sufrir un ictus.|F|Recae pocas veces y no aumenta con claridad ese riesgo (Arena y Rabinstein, 2015).",
      "Durante una amnesia global transitoria, la persona suele olvidar quién es.|F|Conserva la identidad y reconoce a su familia. Perder la identidad orienta a una amnesia disociativa.",
      "Una persona con amnesia puede aprender un camino repetido aunque niegue haberlo hecho.|V"
    ],
    q: [
      "Un hombre de 60 años tiene desde hace meses episodios de amnesia de menos de una hora, casi siempre al despertar. ¿Qué hay que sospechar?|Una amnesia epiléptica transitoria|Una amnesia global transitoria|Una amnesia disociativa por estrés|La brevedad, la repetición y el despertar orientan a la forma epiléptica, que tiene tratamiento propio.",
      "Una mujer aparece en otra ciudad sin saber su nombre, pero aprende sin esfuerzo los de sus cuidadores. Las pruebas neurológicas son normales. ¿Qué patrón es?|El de una amnesia disociativa|El de un síndrome amnésico orgánico|El de una amnesia global transitoria|Pierde la identidad y aprende lo nuevo: es el patrón contrario al orgánico típico.",
      "En pleno primer episodio de preguntas repetidas y brusca pérdida de memoria, ¿qué debe hacer la familia?|Acudir a urgencias en ese momento|Esperar a que pase un día completo|Pedir cita con su médico de familia|El diagnóstico de amnesia global transitoria se hace después de descartar otras causas.",
      "¿Qué falla en la amnesia anterógrada?|El paso de la información al largo plazo|El mantenimiento de la información unos segundos|El acceso a los recuerdos de la infancia|La memoria inmediata funciona. Decir que falla el corto plazo es el error más repetido."
    ],
    inc: [
      "Sobre la amnesia disociativa|Equivale a fingir la pérdida de memoria|Exige descartar antes lo neurológico|Suele conservar el aprendizaje de lo nuevo|No equivale a fingir. Tampoco basta el estrés para diagnosticarla: hay que descartar lo neurológico."
    ],
    seq: [],
    cls: [
      "Patrón de amnesia|Orgánica típica: identidad conservada; aprendizaje nuevo muy dañado; se pierde más lo reciente|Disociativa: puede perderse la identidad; aprendizaje nuevo conservado; a menudo tras estrés o trauma"
    ] }
] },
{ n: 11, t: "Ver, oír y tocar sin reconocer", cap: 5, pir: "alta", mods: [
  { t: "Ver sin reconocer",
    tip: "La agnosia es no reconocer algo por un sentido, aunque la sensación, el lenguaje, la atención y la inteligencia sean suficientes. Lissauer distinguió la forma aperceptiva, que no construye la forma y no puede copiar, y la asociativa, que copia bien y no sabe qué es. La integrativa también puede copiar, así que una buena copia descarta la aperceptiva, pero no esta. Preguntar «¿para qué sirve?» ayuda a separar agnosia y anomia.",
    v: [
      "Agnosia=No reconocer por un sentido, con sensación suficiente",
      "Agnosia aperceptiva=No construye la forma y no puede copiar ni emparejar",
      "Agnosia asociativa=Percibe y copia bien, pero no sabe qué es",
      "Agnosia integrativa=Ve las partes, pero no las une en un todo",
      "Anomia=Reconoce el objeto y no encuentra el nombre",
      "Afasia óptica=No nombra por la vista, pero muestra el uso y nombra al tocar",
      "Ceguera cortical=No ver por una lesión occipital",
      "Heinrich Lissauer=Describió en 1890 las dos formas clásicas de no reconocer con la vista"
    ],
    g: [
      "El término agnosia procede de ___, en 1891.|Freud|Lissauer|Bodamer",
      "La agnosia integrativa la describieron Riddoch y ___ en 1987.|Humphreys|Goodale|Newcombe",
      "La prueba que mejor separa la forma aperceptiva de la asociativa es la ___.|copia|lectura|denominación",
      "La agnosia aperceptiva se asocia a lesiones ___ extensas de ambos lados.|occipitales|temporales|parietales",
      "Quien no reconoce un objeto por ningún sentido puede haber perdido el concepto, como en la ___.|demencia semántica|afasia óptica|agnosia integrativa"
    ],
    tf: [
      "Una buena copia descarta la agnosia aperceptiva, pero no la integrativa.|V",
      "En la agnosia asociativa, la copia del dibujo sale deshecha.|F|Copia bien y no sabe qué ha copiado. La copia es mala en la forma aperceptiva.",
      "Quien no reconoce los objetos con la vista tiene necesariamente un problema de agudeza visual.|F|En la agnosia, la vista y la inteligencia pueden ser suficientes. Al tocarlo u oírlo, lo reconoce.",
      "En la afasia óptica, la persona puede nombrar el objeto al tocarlo.|V"
    ],
    q: [
      "Rosa ve un peine y dice «no me sale la palabra», mientras hace el gesto de peinarse. ¿Qué presenta?|Una anomia|Una agnosia asociativa|Una agnosia aperceptiva|Ha reconocido el objeto, como muestra el gesto. Solo falla el nombre.",
      "Tras una anoxia, un paciente distingue luces y colores, pero no empareja dos dibujos iguales ni consigue copiarlos. ¿Qué agnosia sugiere?|Aperceptiva|Asociativa|Integrativa|No llega a construir la forma. Se asocia a lesiones occipitales extensas de ambos lados.",
      "Un hombre describe bien la forma de un silbato, no sabe qué es y, al oírlo sonar, lo reconoce. ¿Qué apoya la agnosia frente a la demencia semántica?|Que lo reconozca por otro sentido|Que describa su forma con detalle|Que no sepa decir para qué sirve|En la demencia semántica se ha perdido el concepto y no se reconoce por ningún sentido.",
      "¿Qué se aclara mejor preguntando «¿para qué sirve?» ante un objeto visto?|Si falta el nombre o el reconocimiento|Si la lesión es occipital o es temporal|Si el déficit es adquirido o del desarrollo|Quien tiene anomia muestra el uso. Quien tiene agnosia no puede hasta que toca u oye el objeto."
    ],
    inc: [
      "Sobre la agnosia visual|La aperceptiva permite copiar, pero no nombrar|La asociativa se asocia a lesiones occipitotemporales|La integrativa ve partes que no une en un todo|En la aperceptiva no se puede copiar ni emparejar, porque no se construye la forma."
    ],
    seq: [],
    cls: [
      "Forma clásica de agnosia visual|Aperceptiva: no puede copiar; no construye la forma; lesión occipital bilateral extensa|Asociativa: copia bien; no sabe qué ha copiado; lesión occipitotemporal"
    ] },
  { t: "Caras, colores y movimiento",
    tip: "Color, movimiento, caras y objetos se pueden perder por separado. La prosopagnosia impide saber de quién es una cara, no olvidar su nombre, y puede ser adquirida o del desarrollo. En el delirio de Capgras se reconoce la cara, pero falta la familiaridad. La acromatopsia cerebral se asocia a V4 y la acinetopsia, a V5/MT. La frecuencia de la prosopagnosia del desarrollo depende del corte elegido.",
    v: [
      "Prosopagnosia=Dificultad para reconocer caras conocidas",
      "Prosopagnosia del desarrollo=Problema con las caras desde siempre, sin lesión visible",
      "Delirio de Capgras=Creer que un impostor ha sustituido a una persona conocida",
      "Acromatopsia cerebral=Pérdida de la visión del color por lesión cortical",
      "Anomia de los colores=Los tonos se ven y se emparejan, pero no se nombran",
      "Acinetopsia=Pérdida de la visión del movimiento",
      "Zona V4=Área cortical asociada a la visión del color",
      "Zona V5/MT=Área cortical asociada a la visión del movimiento"
    ],
    g: [
      "El término prosopagnosia lo introdujo Joachim ___ en 1947.|Bodamer|Lissauer|Babinski",
      "La mujer que veía congelado el té al servirlo tenía una lesión bilateral cercana a ___.|V5/MT|V1|V4",
      "Con criterios estrictos, la prosopagnosia del desarrollo se halló en el ___ de 3.116 personas.|0,64 %|2,5 %|5 %",
      "La prosopagnosia adquirida se debe a una lesión occipitotemporal bilateral o ___.|derecha|izquierda|anterior",
      "En el delirio de Capgras falta la sensación de ___ ante la cara.|familiaridad|profundidad|movimiento"
    ],
    tf: [
      "Una persona con prosopagnosia puede distinguir si una cara sonríe y calcular su edad.|V",
      "Saludar a un compañero sin recordar cómo se llama es una forma leve de prosopagnosia.|F|Si lo saluda, lo ha reconocido. Solo ha fallado el nombre.",
      "La acromatopsia cerebral es otro nombre del daltonismo.|F|El daltonismo suele ser hereditario y de la retina. La acromatopsia se debe a una lesión cortical.",
      "La cifra de personas con prosopagnosia del desarrollo cambia mucho según el criterio elegido.|V"
    ],
    q: [
      "Desde un ictus, Marta no identifica a su hermano en la calle hasta que él habla. ¿Qué presenta?|Prosopagnosia adquirida|Delirio de Capgras|Prosopagnosia del desarrollo|No reconoce la cara, pero sí la voz, y el problema empezó tras una lesión.",
      "Un hombre con demencia dice que su hija «es idéntica a mi hija, pero la han cambiado por otra». ¿Qué ocurre?|Reconoce la cara sin sentirla familiar|No reconoce la cara, pero sí la voz|Reconoce la cara y olvida su nombre|Es un delirio de Capgras. Discutir no sirve: hay que valorar la seguridad y buscar atención.",
      "Una pintora, tras una lesión cortical, empareja bien fichas del mismo color, pero no acierta a decir sus nombres. ¿Qué tiene?|Anomia de los colores|Acromatopsia cerebral|Daltonismo hereditario|Si los empareja, los ve. Falla el nombre, no la visión del color.",
      "¿Qué conclusión se extrae de que color, caras y movimiento puedan perderse por separado?|Que la visión reúne muchos análisis a la vez|Que la visión depende de una sola área cortical|Que la visión se pierde siempre en el mismo orden|La escena única que sentimos es el resultado de muchos análisis que trabajan al mismo tiempo."
    ],
    inc: [
      "Sobre la prosopagnosia|La persona no distingue que hay una cara delante|La voz y la forma de andar sirven de apoyo|Puede fallar incluso con la propia foto|Ve que hay una cara, si sonríe y qué edad aparenta. Lo que no sabe es de quién es."
    ],
    seq: [],
    cls: [
      "Déficit visual|Acromatopsia cerebral: V4; mundo en grises|Acinetopsia: V5/MT; el té parece congelado; peligro al cruzar la calle|Prosopagnosia: caras conocidas; lesión occipitotemporal; reconoce por la voz"
    ] },
  { t: "Dos vías: saber qué es y saber actuar",
    tip: "La vía ventral, hacia el lóbulo temporal, informa de qué es algo. La dorsal, hacia el parietal, de dónde está y cómo actuar sobre ello. D. F. metía bien la tarjeta y no describía la ranura, y en la ataxia óptica ocurre lo contrario. En la visión ciega se dice no ver y se acierta por encima del azar, mientras que en el síndrome de Anton no se ve y se asegura que sí. Hoy se entiende que las dos vías cooperan.",
    v: [
      "Vía ventral=Corriente hacia el lóbulo temporal que informa de qué es",
      "Vía dorsal=Corriente hacia el lóbulo parietal que informa de dónde está y cómo actuar",
      "Caso D. F.=No reconocía formas, pero orientaba bien la tarjeta al meterla",
      "Ataxia óptica=Fallo al alcanzar con la mano lo que se ve",
      "Visión ciega=Acertar más que el azar en una zona donde se dice no ver nada",
      "Síndrome de Anton=Ceguera cortical sin conciencia de no ver",
      "Weiskrantz et al. (1974)=Estudiaron a un hombre que «adivinaba» dónde estaba una luz",
      "Goodale et al. (1991)=Describieron la separación entre ver para describir y ver para actuar"
    ],
    g: [
      "El daño de D. F. se produjo tras una intoxicación por ___.|monóxido de carbono|alcohol y fármacos|metales pesados",
      "La ataxia óptica se debe a una lesión ___.|parietal|temporal|frontal",
      "La vía ventral se dirige al lóbulo ___.|temporal|parietal|frontal",
      "El síndrome de Anton es una forma de ___.|anosognosia|visión ciega|ataxia óptica",
      "D. F. y los casos de ataxia óptica forman una ___ disociación.|doble|falsa|simple"
    ],
    tf: [
      "En la visión ciega, la información visual guía la respuesta sin llegar a la conciencia.|V",
      "La persona con síndrome de Anton miente para ocultar que no ve.|F|No miente: no es consciente de su ceguera. Es una forma de anosognosia.",
      "Las vías ventral y dorsal trabajan de manera totalmente independiente.|F|Hoy se entiende que cooperan constantemente. La separación es útil, no una frontera.",
      "En la ataxia óptica, la persona puede decir qué es el vaso y dónde está.|V"
    ],
    q: [
      "Un paciente con lesión occipital bilateral tropieza con los muebles, describe un cuadro que no existe y se queja de la mala luz. ¿Qué presenta?|Un síndrome de Anton|Una visión ciega|Una ataxia óptica|No ve y asegura que ve. En la visión ciega ocurre casi lo opuesto.",
      "Lucía nombra la taza y dice que está a su derecha, pero su mano se desvía al ir a cogerla. ¿Qué vía parece dañada?|La dorsal|La ventral|La del esplenio|Es una ataxia óptica por lesión parietal: reconoce y no atina al alcanzar.",
      "¿Qué hacía mal D. F. con la ranura inclinada?|Indicar su inclinación|Introducir la tarjeta|Acercar la mano hasta ella|Fallaba al indicar la inclinación y acertaba al meter la tarjeta: veía para actuar y no para describir.",
      "¿Cómo se explica probablemente la visión ciega?|Por rutas ajenas a la corteza visual primaria|Por la recuperación de la corteza visual primaria|Por el uso de pistas auditivas y táctiles sutiles|Habría rutas que no pasan por la corteza visual primaria y que guían la respuesta sin conciencia."
    ],
    inc: [
      "Sobre las dos vías visuales|La lesión de la vía dorsal impide saber qué es un objeto|La vía dorsal informa de cómo actuar sobre las cosas|D. F. conservaba la visión para la acción|Saber qué es depende de la vía ventral. Si falla la dorsal, se reconoce el objeto y no se atina."
    ],
    seq: [],
    cls: [
      "Ver y saber que se ve|Visión ciega: dice que no ve; acierta más que el azar|Síndrome de Anton: asegura que ve; no es consciente de su ceguera; culpa a la mala luz"
    ] },
  { t: "Oír y tocar sin reconocer",
    tip: "En la sordera verbal pura se oye hablar y no se entienden las palabras, pero, a diferencia de la afasia de Wernicke, se habla, se lee y se escribe bien. También hay agnosia para los sonidos y amusia. La asterognosia es no reconocer objetos con la mano, normalmente por una lesión parietal del lado contrario. Al explorar se comprueba primero el sentido y después se cambia de canal.",
    v: [
      "Sordera verbal pura=Se oye hablar sin entender las palabras, con lectura y escritura conservadas",
      "Agnosia para los sonidos=No reconocer un timbre, un ladrido o un motor",
      "Amusia=Dificultad para reconocer melodías o notar notas desafinadas",
      "Asterognosia=No reconocer objetos por el tacto",
      "Autotopagnosia=No localizar partes del propio cuerpo cuando se le pide",
      "Agnosia digital=No distinguir los dedos, uno de los signos de Gerstmann",
      "Audiograma=Prueba de audición que puede salir casi normal en estos cuadros",
      "Cambiar de sentido=Paso de la exploración en que se deja tocar, oír u oler el objeto"
    ],
    g: [
      "En la asterognosia, la lesión suele ser ___ y del lado contrario a la mano.|parietal|temporal|frontal",
      "Quien no localiza las partes de su cuerpo al pedírselo presenta ___.|autotopagnosia|asterognosia|prosopagnosia",
      "La dificultad para notar las notas desafinadas se llama ___.|amusia|anomia|afonía",
      "En la sordera verbal pura, lo más útil es comunicarse ___.|por escrito|más alto|por teléfono",
      "El primer paso al explorar una agnosia es comprobar que ___ funciona.|el sentido|la memoria|el lenguaje"
    ],
    tf: [
      "La amusia puede ser adquirida o de nacimiento.|V",
      "En la sordera verbal pura, la escritura se altera igual que en la afasia de Wernicke.|F|En la sordera verbal pura se habla, se lee y se escribe bien. Solo falla entender lo que se oye.",
      "En la asterognosia se ha perdido la sensación del tacto en la mano.|F|El tacto se nota. Lo que falla es reconocer el objeto con la mano, sin mirarlo.",
      "Las pruebas de que las funciones de reconocimiento se reentrenen son escasas.|V"
    ],
    q: [
      "Con un audiograma casi normal, Hugo dice que las conversaciones «suenan a otro idioma». Lee el periódico y escribe mensajes sin errores. ¿Qué presenta?|Sordera verbal pura|Afasia de Wernicke|Agnosia para los sonidos|Conserva el habla, la lectura y la escritura, algo que no ocurre en la afasia de Wernicke.",
      "Con los ojos cerrados, una paciente nota algo frío y duro en la mano izquierda, pero no sabe que es una llave. Al mirarla, la reconoce. ¿Dónde se espera la lesión?|En el parietal derecho|En el parietal izquierdo|En el occipital derecho|Es una asterognosia: suele deberse a una lesión parietal del lado contrario a la mano.",
      "¿Qué medida es más adecuada para apoyar a una persona con agnosia en casa?|Apoyarse en los sentidos que conserva|Entrenar cada día el sentido afectado|Cambiar los objetos de sitio a menudo|Lo práctico es usar lo conservado: texturas, etiquetas y cada cosa siempre en su sitio.",
      "¿Qué distingue la agnosia digital de la autotopagnosia?|Que se limita a distinguir los dedos|Que impide mover los dedos por separado|Que afecta a la sensibilidad de los dedos|La agnosia digital se refiere a los dedos. La autotopagnosia, a localizar partes del cuerpo."
    ],
    inc: [
      "Sobre las agnosias auditivas y táctiles|La asterognosia se explora con el objeto a la vista|La sordera verbal pura respeta la lectura|La agnosia para los sonidos afecta a timbres y ladridos|Se explora sin mirar, con una moneda, una llave o un clip dentro de una bolsa."
    ],
    seq: [
      "Exploración de una agnosia|Comprobar que el sentido funciona>Pedir que describa lo que percibe>Pedir que lo copie o lo empareje>Preguntar para qué sirve>Cambiar de sentido>Observar en su casa"
    ],
    cls: [
      "Tipo de agnosia|Auditiva: sordera verbal pura; amusia; no reconocer un timbre|Táctil: asterognosia; no reconocer una moneda en la mano|Del cuerpo: autotopagnosia; agnosia digital"
    ] }
] },
{ n: 12, t: "Espacio, gesto y conciencia del déficit", cap: 5, pir: "alta", mods: [
  { t: "Heminegligencia: medio mundo sin atender",
    tip: "La heminegligencia es la dificultad para atender, responder u orientarse hacia un lado, casi siempre el izquierdo. No es ceguera: en la hemianopsia falla la visión de medio campo y se aprende a compensar, mientras que en la negligencia no se busca, porque para la persona no falta nada. Es más frecuente tras una lesión derecha, y la observación de la vida diaria la detecta mejor que las pruebas de papel.",
    v: [
      "Heminegligencia=No atender a un lado del espacio, casi siempre el izquierdo",
      "Hemianopsia=Pérdida de la visión de medio campo, que suele compensarse",
      "Extinción=No percibir un lado cuando se estimulan los dos a la vez",
      "Negligencia personal=Se desatiende un lado del propio cuerpo",
      "Negligencia peripersonal=Se desatiende un lado de lo que está al alcance de la mano",
      "Negligencia extrapersonal=Se desatiende un lado de lo que está lejos",
      "Bisiach y Luzzatti (1978)=Mostraron que se puede desatender media imagen mental",
      "Rastreo visual=Entrenamiento recomendado por Cicerone et al. (2019)"
    ],
    g: [
      "La negligencia se observa en el ___ de los ictus con lesión derecha.|38 %|18 %|29 %",
      "Corbetta y Shulman proponen que el daño en la red ___ derecha desequilibra la otra red de atención.|ventral|dorsal|límbica",
      "En el estudio de Bisiach y Luzzatti se imaginaba la plaza del Duomo de ___.|Milán|Florencia|Roma",
      "Percibir cada estímulo por separado, pero solo el derecho si llegan a la vez, se llama ___.|extinción|hemianopsia|simultagnosia",
      "Entre los problemas no espaciales que se suman a la negligencia está un nivel de ___ bajo.|alerta|glucosa|hierro"
    ],
    tf: [
      "Una misma persona puede tener negligencia personal y no extrapersonal.|V",
      "La heminegligencia es un problema exclusivamente visual.|F|Puede afectar también al tacto, al oído y al cuerpo. La que es solo visual es la hemianopsia.",
      "La observación de la vida diaria detecta más del doble de casos que el lápiz y papel.|V",
      "La revisión Cochrane demostró que rehabilitar la negligencia no sirve.|F|No encontró pruebas suficientes de mejoría diaria. No demostrado no es lo mismo que demostrado que no sirve."
    ],
    q: [
      "Tras un ictus derecho, Teresa se maquilla solo media cara y, al decírselo, no entiende qué falta. ¿Qué es más probable?|Una heminegligencia|Una hemianopsia|Una prosopagnosia|No busca ni compensa, porque para ella no falta nada. En la hemianopsia suele aprenderse a girar la cabeza.",
      "Un conductor de autobús pierde el campo visual izquierdo y aprende a girar la cabeza para ver ese lado. ¿Qué presenta?|Hemianopsia|Extinción visual|Heminegligencia|Se da cuenta y compensa moviendo los ojos y la cabeza: falla la visión, no la atención.",
      "En la plaza imaginada, ¿qué probó que el recuerdo se conservaba?|Que nombraran lo omitido al cambiar de extremo|Que describieran los edificios de los dos lados|Que reconocieran en fotos los edificios omitidos|Desde el extremo opuesto nombraban lo que antes omitían. Fallaba atender a ese lado de la imagen.",
      "¿Cómo se concilian la revisión Cochrane de 2021 y la de Cicerone et al. (2019)?|Exigen tipos de mejoría diferentes|Estudian poblaciones sin ictus previo|Analizan lesiones de lados distintos|Una pide mejoría en la vida diaria con ensayos sólidos. La otra admite mejoría en tareas."
    ],
    inc: [
      "Sobre la frecuencia de la negligencia tras un ictus|Es más frecuente si la lesión es izquierda|Se observa en el 29 % de los ictus|La cifra depende de cómo se explore|Es del 38 % con lesión derecha y del 18 % con lesión izquierda (Esposito et al., 2021)."
    ],
    seq: [],
    cls: [
      "Negligencia o hemianopsia|Heminegligencia: falla la atención a un lado; no busca lo que falta; puede afectar al tacto|Hemianopsia: falla la visión de medio campo; mueve ojos y cabeza; solo visual"
    ] },
  { t: "Bálint y la vida en el espacio",
    tip: "El síndrome de Bálint aparece por lesiones parietooccipitales de ambos lados y reúne simultagnosia, ataxia óptica y apraxia ocular. No debe mezclarse con los cuatro signos de Gerstmann. La atrofia cortical posterior es una causa degenerativa de problemas parecidos, en la mayoría de los casos por enfermedad de Alzheimer, con la memoria bastante conservada al inicio. Las apraxias constructiva y del vestir se entienden hoy como fallos visoespaciales.",
    v: [
      "Síndrome de Bálint=Tríada por lesiones parietooccipitales de ambos lados",
      "Simultagnosia=Ver un objeto cada vez dentro de una escena",
      "Apraxia ocular=No poder dirigir la mirada a voluntad hacia un punto nuevo",
      "Ataxia óptica=Fallar al alcanzar lo que se ve",
      "Atrofia cortical posterior=Degeneración que empieza por la visión y el espacio",
      "Desorientación topográfica=Perderse en lugares conocidos",
      "Apraxia constructiva=No poder copiar dibujos ni montar piezas",
      "Apraxia del vestir=Ponerse la chaqueta del revés o no encontrar la manga"
    ],
    g: [
      "La mayoría de los casos de atrofia cortical posterior se debe a la enfermedad de ___.|Alzheimer|Parkinson|Huntington",
      "Con lesión izquierda, la copia en la apraxia constructiva tiende a ___.|simplificarse|desorganizarse|agrandarse",
      "La lesión del síndrome de Bálint es ___ y de ambos lados.|parietooccipital|frontotemporal|occipitotemporal",
      "Al inicio de la atrofia cortical posterior, la ___ está bastante conservada.|memoria|orientación espacial|lectura de textos",
      "Hoy, la apraxia del vestir se entiende sobre todo como un fallo ___.|visoespacial|gestual|motor"
    ],
    tf: [
      "Una persona con síndrome de Bálint puede tener buena agudeza visual.|V",
      "La agnosia digital y la acalculia forman parte de la tríada de Bálint.|F|Son signos de Gerstmann. La tríada de Bálint es simultagnosia, ataxia óptica y apraxia ocular.",
      "Con lesión derecha, la apraxia constructiva tiende a romper la organización general.|V",
      "La atrofia cortical posterior empieza por un fallo grave de memoria.|F|La memoria está bastante conservada al inicio. Empieza por problemas de visión y de espacio."
    ],
    q: [
      "Pilar, de 58 años, se salta renglones, ha rozado el coche varias veces y ha cambiado tres veces de gafas. El oculista no ve nada anormal y ella recuerda bien. ¿Qué se debe sospechar?|Una atrofia cortical posterior|Una prosopagnosia adquirida|Un síndrome de Korsakoff|Los ojos están bien y la memoria se conserva: el problema está en el procesamiento visual y espacial.",
      "Ante una foto de un cumpleaños, un paciente dice «una vela» y no menciona nada más. ¿Qué signo de Bálint muestra?|Simultagnosia|Apraxia ocular|Ataxia óptica|Ve un objeto cada vez, aunque la escena tenga muchos.",
      "Una persona se pierde en su barrio de siempre. ¿Qué conviene averiguar primero?|De qué modo se pierde|Cuántas calles recuerda|Desde cuándo vive allí|Puede no reconocer los edificios, no saber qué dirección tomar o no aprender rutas nuevas.",
      "¿Qué cambio en casa ayuda a una persona con problemas visoespaciales?|Un plato blanco sobre un mantel oscuro|Un plato blanco sobre un mantel claro|Una mesa con todo lo necesario a la vista|El contraste y las superficies despejadas ayudan. Muchos objetos juntos confunden más."
    ],
    inc: [
      "Sobre el síndrome de Bálint|Se debe a una lesión parietal unilateral derecha|Incluye fallos al alcanzar lo que se ve|Incluye dificultad para dirigir la mirada a voluntad|Aparece por lesiones parietooccipitales de ambos lados."
    ],
    seq: [],
    cls: [
      "Síndrome|Bálint: simultagnosia; ataxia óptica; apraxia ocular|Gerstmann: agnosia digital; confusión derecha-izquierda; agrafia; acalculia"
    ] },
  { t: "Apraxias: saber y no poder hacer el gesto",
    tip: "La apraxia impide realizar un gesto aprendido sin que lo expliquen la debilidad, la sensibilidad, la coordinación o la comprensión. En la ideomotora falla el cómo del gesto, en la ideatoria, la secuencia, y en la conceptual, el conocimiento del objeto. Se asocia a una red temporal, parietal y frontal izquierda y suele afectar a las dos manos. Lo más sensato es entrenar la actividad concreta que importa.",
    v: [
      "Apraxia=No poder realizar un gesto aprendido, sin debilidad ni falta de comprensión",
      "Apraxia ideomotora=Falla la ejecución del gesto, sobre todo por orden",
      "Apraxia ideatoria=Falla la secuencia de pasos de una acción",
      "Apraxia conceptual=Falla el conocimiento del objeto y se usa uno por otro",
      "Apraxia bucofacial=No poder soplar o hacer gestos con la boca por orden",
      "Apraxia del habla=Fallo al programar los sonidos, con tanteos y autocorrecciones",
      "Hugo Liepmann=Señaló hacia 1900 el papel del hemisferio izquierdo en el gesto",
      "Goldenberg (2009)=Propuso que el parietal izquierdo aporta relaciones espaciales entre cuerpo y objetos"
    ],
    g: [
      "La red de la apraxia es temporal, parietal y frontal ___.|izquierda|derecha|bilateral",
      "Colocar mal la mano al imitar un cepillado es propio de la apraxia ___.|ideomotora|ideatoria|conceptual",
      "No poder soplar por orden, sin parálisis de la boca, es una apraxia ___.|bucofacial|del habla|ideatoria",
      "Intentar peinarse con el cepillo de dientes es el ejemplo típico de apraxia ___.|conceptual|ideomotora|constructiva",
      "La disociación entre lo automático y lo ___ es muy característica de la apraxia ideomotora.|voluntario|emocional|inconsciente"
    ],
    tf: [
      "La apraxia por lesión izquierda suele verse también en la mano izquierda.|V",
      "Si alguien se despide con naturalidad al salir, su bloqueo ante la orden indica falta de colaboración.|F|Es la disociación automático-voluntaria, muy característica de la apraxia ideomotora.",
      "La apraxia ideatoria se define por colocar mal la mano al hacer un gesto simple.|F|Eso es la ideomotora. En la ideatoria falla el orden de los pasos.",
      "Las fronteras entre apraxia ideatoria y conceptual cambian según el autor.|V"
    ],
    q: [
      "Al preparar café, Ramón enciende la cafetera, después echa el agua en la taza y al final busca el filtro. Maneja bien cada objeto. ¿Qué apraxia sugiere?|Ideatoria|Ideomotora|Conceptual|Cada acción es correcta, pero falla la secuencia de pasos.",
      "Una mujer no consigue hacer el gesto de saludar cuando se lo piden, pero saluda sin problema a una vecina en el pasillo. ¿Qué presenta?|Apraxia ideomotora|Apraxia ideatoria|Falta de colaboración|El gesto falla por orden y aparece de forma automática: es la disociación típica de la ideomotora.",
      "¿Qué encontró la revisión de West et al. (2008) sobre el tratamiento de la apraxia?|Como mucho, un efecto pequeño y pasajero|Un efecto claro que se mantenía con el tiempo|Un efecto pequeño que crecía con los meses|En tres ensayos con 132 personas, el efecto pequeño no se mantenía. Las pruebas son insuficientes.",
      "¿Qué plan se ajusta mejor a lo recomendado para una persona con apraxia que quiere lavarse los dientes?|Practicar en su lavabo con su cepillo|Practicar el gesto en el aire sin objetos|Practicar gestos variados por imitación|Se entrena la actividad que importa, con el objeto real, en el sitio real y con pocos objetos a la vista."
    ],
    inc: [
      "Sobre la apraxia|Se explica por debilidad del brazo afectado|Afecta a gestos que ya se habían aprendido|Se explora por orden, por imitación y con objetos|Por definición, no se explica por debilidad, sensibilidad, coordinación ni falta de comprensión."
    ],
    seq: [
      "Exploración de la apraxia|Descartar parálisis y problemas de comprensión>Gesto por orden>Gesto por imitación>Uso real del objeto>Secuencia de acciones"
    ],
    cls: [
      "Tipo de apraxia|Ideomotora: falla el cómo del gesto; mano mal colocada al imitar|Ideatoria: falla el orden de los pasos; echar el agua antes de poner la taza|Conceptual: falla el conocimiento del objeto; peinarse con un cepillo de dientes"
    ] },
  { t: "Anosognosia: no saber que no se sabe",
    tip: "La anosognosia es la falta de conciencia de un déficit debida a la lesión cerebral. No es todo o nada y no es negación psicológica: el cerebro no proporciona la información. Se distingue de la anosodiaforia, en la que el déficit se conoce y no importa, y de la somatoparafrenia, en la que el miembro se cree ajeno. Ayuda probar juntos con seguridad, no discutir. Al recuperar la conciencia puede llegar la tristeza.",
    v: [
      "Anosognosia=Falta de conciencia de un déficit por lesión cerebral",
      "Anosodiaforia=Se conoce el déficit, pero no importa",
      "Somatoparafrenia=Creer que un miembro propio es de otra persona",
      "Negación psicológica=Saber algo doloroso y apartarlo",
      "Babinski=Introdujo en 1914 el término para la falta de conciencia de la parálisis",
      "Orfei et al. (2007)=Revisión con cifras del 7 al 77 % en la parálisis tras un ictus",
      "Conciencia parcial=Reconocer que se camina mal, pero no los fallos de memoria",
      "Probar juntos=Intentar la tarea con seguridad para que la persona compruebe el resultado"
    ],
    g: [
      "El término anosognosia se acuñó en 1914 para la falta de conciencia de la ___.|parálisis|ceguera|afasia",
      "Decir que el brazo paralizado «es de la enfermera» es una ___.|somatoparafrenia|anosodiaforia|autotopagnosia",
      "Tras un ictus, los estudios sitúan la anosognosia de la parálisis entre el 7 y el ___.|77 %|29 %|38 %",
      "Ese margen tan amplio refleja sobre todo diferencias en la forma de ___ el fenómeno.|medir|tratar|causar",
      "Al recuperar la conciencia del déficit puede aparecer ___.|tristeza|euforia|indiferencia"
    ],
    tf: [
      "Una persona puede admitir con palabras su parálisis y actuar como si no existiera.|V",
      "La anosognosia es una defensa psicológica ante una noticia dolorosa.|F|Eso es la negación. En la anosognosia, la lesión impide que llegue la información.",
      "La anosognosia se refiere hoy también a la afasia, la amnesia o los cambios de conducta.|V",
      "Si el ánimo empeora al recuperar la conciencia, la rehabilitación ha fracasado.|F|No es un fracaso: empieza a entender lo ocurrido y es momento de acompañar más de cerca."
    ],
    q: [
      "Tras un ictus, Joaquín dice tranquilo: «Sí, este brazo ya no se mueve, qué más da». ¿Qué presenta?|Anosodiaforia|Anosognosia|Somatoparafrenia|Conoce el déficit y no le importa. En la anosognosia no sabría que lo tiene.",
      "Una mujer con hemiplejia insiste en que puede llevar una bandeja con las dos manos. ¿Qué respuesta es más adecuada?|Proponer una prueba segura y verla juntos|Repetirle con firmeza que está paralizada|Dejar que la lleve para que se convenza|Probar juntos, con seguridad, ayuda más que discutir. Confrontar una y otra vez no la resuelve.",
      "¿Qué diferencia la anosognosia de la negación psicológica?|En la primera falta la información|En la primera se aparta lo doloroso|En la primera se finge no saberlo|En la negación se sabe algo doloroso y se aparta. En la anosognosia, el cerebro no da la información.",
      "¿Cómo conviene valorar la conciencia del déficit?|Comparando lo que dice, lo que opina la familia y lo que hace|Preguntando a la persona varias veces y anotando si cambia de opinión|Pidiendo a la familia que decida si la persona exagera sus problemas|Hay que medir la diferencia entre lo que dice la persona, lo que dice la familia y lo que hace."
    ],
    inc: [
      "Sobre la anosognosia|Confrontarla una y otra vez suele resolverla|Puede darse para un déficit y no para otro|Exige proteger la seguridad mientras dura|Confrontar no la resuelve, porque es consecuencia de la lesión. Ayuda probar juntos e informar poco a poco."
    ],
    seq: [],
    cls: [
      "Relación con el déficit|Anosognosia: no sabe que lo tiene; dice que puede mover el brazo paralizado|Anosodiaforia: lo sabe y no le importa; lo menciona con indiferencia|Somatoparafrenia: cree que el brazo es de otra persona; lo atribuye a la enfermera"
    ] }
] }
);

// SAIMAP Psicología · Neuropsicología Adultos · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Dirigir la conducta: la corteza prefrontal", cap: 5, pir: "alta", mods: [
  { t: "Anatomía y circuitos",
    tip: "La corteza prefrontal dirige la conducta hacia metas y se divide, para estudiarla, en tres regiones: dorsolateral, orbitofrontal y ventromedial, y medial con el cíngulo anterior. Cada una forma un circuito con el estriado, el pálido y el tálamo. Por eso una lesión del núcleo caudado o del tálamo puede dar un cuadro «frontal» con el lóbulo frontal intacto.",
    v: [
      "Corteza prefrontal=Parte anterior del lóbulo frontal que dirige la conducta hacia metas",
      "Región dorsolateral=Cara externa, dedicada a planificar, mantener y manipular información",
      "Región orbitofrontal y ventromedial=Zona inferior y central que valora consecuencias y regula la conducta social",
      "Región medial=Cara interna, que sostiene la iniciativa y la motivación y detecta conflictos",
      "Campos oculares frontales=Zona del lóbulo frontal que dirige la mirada",
      "Corteza motora primaria=Ejecuta los movimientos del lado contrario del cuerpo",
      "Corteza premotora=Junto con la motora suplementaria, prepara y ordena los movimientos",
      "Cerebelo=Sus lesiones pueden alterar la planificación, el lenguaje y el afecto"
    ],
    g: [
      "Los circuitos prefrontales bajan al estriado, pasan por el pálido y el ___ y vuelven a la corteza.|tálamo|hipocampo|cerebelo",
      "Una lesión del núcleo ___ puede producir un cuadro «frontal» con el lóbulo frontal intacto.|caudado|vestibular|coclear",
      "Los traumatismos dañan con facilidad los ___ frontales, que chocan contra el hueso.|polos|surcos|ventrículos",
      "Los aneurismas de la arteria ___ anterior son una causa de daño prefrontal.|comunicante|coroidea|espinal",
      "La corteza prefrontal sigue desarrollándose hasta bien entrada la ___.|veintena|adolescencia|cuarentena"
    ],
    tf: [
      "Muchos autores prefieren hablar de síndromes prefrontales, o de sus circuitos, antes que de «síndrome del lóbulo frontal».|V",
      "Todo el lóbulo frontal es corteza prefrontal.|F|También incluye la corteza motora, la premotora, los campos oculares frontales y el entorno del área de Broca.",
      "Un tumor frontal puede crecer mucho antes de dar señales claras.|V",
      "Como la corteza prefrontal madura tarde, una persona de 18 años no puede ser responsable de sus actos.|F|La maduración tardía significa que la región sigue afinándose, no que falte ni que no haya responsabilidad."
    ],
    q: [
      "Tras un pequeño ictus en el tálamo, Julia, de 62 años, planifica mal y está muy rígida. La resonancia muestra la corteza frontal intacta. ¿Qué lo explica mejor?|La interrupción de un circuito prefrontal|Una lesión frontal que la imagen no detecta|Una reacción emocional ajena a la lesión|Las regiones prefrontales trabajan en circuito con el estriado, el pálido y el tálamo. Dañar un eslabón puede dar un cuadro «frontal».",
      "¿Qué función corresponde sobre todo a la región dorsolateral?|Mantener y manipular información|Valorar las consecuencias sociales|Sostener la iniciativa y la motivación|Las consecuencias sociales se asocian a la región orbitofrontal y ventromedial, y la iniciativa, a la medial.",
      "Un hombre de 50 años, siempre cumplidor, lleva un año descuidando su trabajo sin que le importe y sin causa aparente. ¿Qué conviene hacer?|Pedir una exploración neurológica|Atribuirlo a una crisis de la edad|Esperar un año antes de estudiarlo|Un cambio de carácter claro, sostenido y sin explicación merece una exploración neurológica, aunque no siempre haya causa cerebral.",
      "¿Qué describe el síndrome cognitivo-afectivo cerebeloso?|Fallos de planificación, lenguaje y afecto|Fallos de equilibrio con cognición intacta|Pérdida de memoria con lenguaje intacto|Las lesiones del cerebelo pueden alterar la planificación, el lenguaje y el afecto (Hoche et al., 2018)."
    ],
    inc: [
      "Sobre la corteza prefrontal|Las tres regiones trabajan aisladas de lo subcortical|La región medial interviene al detectar conflictos|La demencia frontotemporal es una de sus amenazas|Cada región forma un circuito con el estriado, el pálido y el tálamo (Alexander et al., 1986). Nunca trabaja sola."
    ],
    seq: [
      "Recorrido de un circuito prefrontal|Corteza prefrontal>Estriado>Pálido>Tálamo>Regreso a la corteza"
    ],
    cls: [
      "Región prefrontal y función|Dorsolateral: planificar; mantener información; manipular información|Orbitofrontal y ventromedial: valorar consecuencias; regular la conducta social; decidir|Medial y cíngulo anterior: iniciativa; motivación; detectar conflictos"
    ] },
  { t: "Las funciones ejecutivas",
    tip: "Las funciones ejecutivas dirigen la conducta hacia una meta cuando no basta el piloto automático. Miyake et al. (2000) separaron cambio, actualización e inhibición, distintas pero relacionadas. Stuss y Alexander (2007) proponen tres procesos con localizaciones diferentes: energizar, fijar la tarea y supervisar. «Ejecutivo» nombra una función y «frontal», un lugar: no son sinónimos.",
    v: [
      "Funciones ejecutivas=Procesos que guían la conducta hacia metas cuando no basta el piloto automático",
      "Cambio=Pasar de una tarea o regla a otra",
      "Actualización=Renovar lo que se mantiene en la memoria de trabajo",
      "Inhibición=Frenar una respuesta dominante o automática",
      "Sistema atencional supervisor=Propuesta de Norman y Shallice: interviene cuando la rutina no sirve",
      "Ejecutivo central=En el modelo de Baddeley, coordina la memoria de trabajo",
      "Marcador somático=Hipótesis de Damasio: las señales del cuerpo ayudan a decidir",
      "Energizar=Arrancar y sostener la conducta, ligado a la región medial superior"
    ],
    g: [
      "Miyake et al. resumieron la relación entre las tres funciones como «unidad y ___».|diversidad|jerarquía|autonomía",
      "Para Stuss y Alexander, fijar la tarea depende de la región lateral ___.|izquierda|derecha|inferior",
      "Para Stuss y Alexander, si falla la ___, aparecen errores que la persona no detecta.|supervisión|energización|actualización",
      "En la tarea de Iowa, las personas con lesión ___ seguían eligiendo las barajas malas.|ventromedial|dorsolateral|parietal",
      "El estudio de Miyake et al. (2000) analizó el rendimiento de 137 ___.|universitarios|pacientes|jubilados"
    ],
    tf: [
      "Las tareas ejecutivas necesitan también regiones parietales y subcorticales.|V",
      "Energizar, fijar la tarea y supervisar son las tres funciones que separaron Miyake et al. (2000).|F|Son los procesos de Stuss y Alexander (2007). Miyake et al. separaron cambio, actualización e inhibición.",
      "Una persona con lesión ventromedial puede razonar bien sobre el papel y tomar decisiones ruinosas en su vida.|V",
      "En la tarea de Iowa, las barajas de ganancias altas son las más rentables a la larga.|F|Dan ganancias altas y pérdidas aún mayores. Las rentables son las más modestas."
    ],
    q: [
      "Tras una lesión, Andrés entiende las instrucciones, pero tarda mucho en arrancar y su ritmo decae enseguida. Según Stuss y Alexander, ¿qué proceso falla?|Energizar|Supervisar|Fijar la tarea|Energizar es arrancar y sostener. Si falla, aparecen lentitud y falta de impulso, y se asocia a la región medial superior.",
      "Alguien escribe una respuesta airada, se detiene y decide no enviarla. ¿Qué función básica de Miyake ha usado sobre todo?|Inhibición|Actualización|Cambio|Ha frenado la respuesta dominante. La actualización renueva la memoria de trabajo y el cambio alterna tareas o reglas.",
      "¿Qué mostró el estudio de Bechara et al. (1994)?|Insensibilidad a las consecuencias futuras|Incapacidad para comprender las reglas dadas|Pérdida de la memoria de trabajo verbal|Las personas con lesión ventromedial seguían eligiendo las barajas malas pese a sus pérdidas, como si el futuro no contara.",
      "¿Qué defienden Stuss y Alexander (2007) sobre el síndrome disejecutivo?|Que engloba varios procesos separables|Que es único y de origen dorsolateral|Que solo aparece con lesiones bilaterales|Distinguen tres procesos con localizaciones diferentes. Que haya un síndrome único o varios procesos sigue en debate."
    ],
    inc: [
      "Sobre lo ejecutivo y lo frontal|Un test ejecutivo bajo equivale a una lesión frontal|Las pruebas ejecutivas son sensibles, pero no específicas|«Función ejecutiva» nombra lo que se hace, no un lugar|La relación entre esas pruebas y el lóbulo frontal no es de uno a uno (Alvarez y Emory, 2006)."
    ],
    seq: [],
    cls: [
      "¿Quién propuso cada proceso?|Miyake et al. (2000): cambio; actualización; inhibición|Stuss y Alexander (2007): energizar; fijar la tarea; supervisar"
    ] },
  { t: "Phineas Gage sin leyenda",
    tip: "En 1848 una barra de hierro atravesó la cabeza de Phineas Gage, que sobrevivió casi doce años. Harlow describió un cambio de carácter, pero la imagen de psicópata incapaz de trabajar se añadió después: Gage trabajó con caballos y fue cochero en Chile. El caso ilustra que una lesión frontal puede cambiar la conducta y que cabe la adaptación. No demuestra ni predice lo que le pasará a otra persona.",
    v: [
      "Phineas Gage=Capataz de ferrocarril de 25 años herido por una barra de hierro en 1848",
      "John Harlow=Médico que publicó el caso en 1848 y describió el cambio de carácter veinte años después",
      "Vermont=Estado de Estados Unidos donde ocurrió la explosión",
      "Chile=País donde el protagonista del caso trabajó como cochero",
      "Van Horn et al. (2012)=Simularon el recorrido de la barra con el cráneo y cerebros actuales",
      "Daguerrotipo identificado en 2009=Retrato que muestra a un hombre erguido, no a un vagabundo",
      "Adaptación=Mejora a lo largo de los años con apoyo y rutina, posible tras una lesión",
      "Caso célebre=Relato que ilustra, pero que no demuestra ni predice"
    ],
    g: [
      "Van Horn et al. calcularon un daño en el lóbulo frontal ___ de Gage.|izquierdo|derecho|bilateral",
      "La simulación de 2012 estimó también un daño importante en la sustancia ___.|blanca|gris|negra",
      "Gage murió en 1860, tras sufrir ___.|convulsiones|hemorragias|infecciones",
      "Harlow describió a un Gage irregular, irreverente e ___.|impaciente|indiferente|inmóvil",
      "Gage vivió casi ___ años después del accidente.|doce|dos|treinta"
    ],
    tf: [
      "Las fuentes de primera mano sobre Gage son muy pocas.|V",
      "Tras el accidente, Gage se convirtió en un psicópata incapaz de trabajar.|F|Es una leyenda posterior. Trabajó con caballos y fue cochero en Chile, lo que sugiere una adaptación importante.",
      "La localización de la lesión de Gage se conoce con exactitud porque se conservó su cerebro.|F|Se conservó el cráneo, no el cerebro. Lo calculado por Van Horn et al. (2012) es una estimación.",
      "Una lesión frontal puede cambiar la conducta y conservar el habla, el movimiento y la memoria.|V"
    ],
    q: [
      "A la familia de Nuria, con una lesión frontal reciente, le han dicho que «será como Gage». ¿Qué respuesta es más rigurosa?|Un caso ilustra, pero no predice su evolución|El caso anuncia una conducta antisocial futura|El caso demuestra que recuperará su carácter|Un caso famoso no demuestra ni predice. No toda lesión frontal vuelve antisocial a alguien, y tampoco puede garantizarse la mejoría.",
      "¿Qué dato encaja peor con la leyenda de Gage?|Su empleo como cochero|Su cambio de carácter|Su muerte en 1860|Ser cochero exige horarios, trato con viajeros y rutas complicadas, algo difícil para alguien «incapaz de trabajar».",
      "Un documental cuenta un caso clínico célebre con detalles muy llamativos. ¿Qué conviene comprobar?|Qué se recogió en su momento|Qué test actual lo confirmaría|Qué opina hoy la mayoría|Hay que ver quién lo contó y cuándo, qué se recogió entonces, qué se añadió y si se ha visto en grupos de pacientes.",
      "¿Qué conclusión NO permite el caso de Gage?|Que el carácter esté en un punto cerebral|Que una lesión frontal cambie la conducta|Que haya adaptación con apoyo y rutina|El caso apoya las otras dos ideas, pero no que el carácter «esté» en un punto concreto del cerebro."
    ],
    inc: [
      "Sobre Phineas Gage|Harlow lo describió como un vagabundo violento|Sobrevivió a la lesión más de una década|Trabajó con caballos tras el accidente|Harlow habló de un hombre irregular, irreverente e impaciente. El retrato de vago o psicópata se añadió después."
    ],
    seq: [
      "La historia de Gage y su estudio|Accidente con la barra de hierro (1848)>Muerte de Gage (1860)>Harlow describe el cambio de carácter, veinte años después del accidente>Se identifica su daguerrotipo (2009)>Van Horn et al. simulan la lesión (2012)"
    ],
    cls: [
      "Phineas Gage|Documentado: cambio de carácter; trabajo como cochero; muerte en 1860|Leyenda: psicópata; borracho y vago; incapaz de trabajar"
    ] },
  { t: "Tres síndromes y cómo evaluarlos",
    tip: "La región dorsolateral se asocia al síndrome disejecutivo, la orbitofrontal al desinhibido y la medial con el cíngulo anterior al apático, cuyo extremo es el mutismo acinético. Los cuadros puros son poco frecuentes. Unos tests normales no descartan el daño prefrontal, sobre todo el orbitofrontal, porque en la consulta el profesional hace de lóbulo frontal. Un WCST bajo tampoco localiza la lesión.",
    v: [
      "Síndrome disejecutivo=Rigidez, mala planificación y perseveración, por daño dorsolateral",
      "Síndrome desinhibido=Impulsividad, falta de tacto y malas decisiones, por daño orbitofrontal",
      "Síndrome apático=Falta de iniciativa y pocas palabras, por daño medial o del cíngulo anterior",
      "Mutismo acinético=Grado extremo de la falta de iniciativa por daño medial",
      "Perseveración=Repetir una respuesta que ya no sirve",
      "Conducta de utilización=Usar los objetos cercanos sin motivo ni petición (Lhermitte, 1983)",
      "BADS=Batería ejecutiva más cercana a la vida que las pruebas de despacho",
      "DEX y FrSBe=Escalas que contestan la persona y alguien que la conozca"
    ],
    g: [
      "La apatía se asocia a la región ___ y al cíngulo anterior.|medial|orbitofrontal|dorsolateral",
      "En el síndrome ___, los tests pueden salir normales pese a graves problemas sociales.|desinhibido|disejecutivo|apático",
      "El WCST es sensible al daño frontal, sobre todo al ___.|dorsolateral|orbitofrontal|medial",
      "En el síndrome apático son típicas una ___ baja y la lentitud en los tests.|fluidez|repetición|denominación",
      "Shallice y Burgess estudiaron a tres personas con inteligencia conservada que fracasaban en tareas ___.|abiertas|motoras|automáticas"
    ],
    tf: [
      "Los cuadros prefrontales puros son poco frecuentes y lo habitual es que se mezclen.|V",
      "Unos tests ejecutivos normales permiten descartar un daño prefrontal.|F|El problema puede aparecer solo en situaciones abiertas y sociales, sobre todo con lesiones orbitofrontales.",
      "Un mal resultado en el WCST indica en qué lado del lóbulo frontal está la lesión.|F|No distingue el lado (Demakis, 2003), y muchas otras lesiones y trastornos también lo alteran.",
      "En la conducta de utilización, la persona usa lo que tiene delante aunque nadie se lo pida.|V"
    ],
    q: [
      "Desde un traumatismo, Hugo gasta sus ahorros en apuestas y hace comentarios groseros a los clientes. Su batería ejecutiva es normal. ¿Qué región se sospecha?|La orbitofrontal|La dorsolateral|El cíngulo anterior|La impulsividad, la falta de tacto y las malas decisiones con tests normales orientan al síndrome desinhibido.",
      "Una paciente explica con claridad que debe cambiar de criterio y sigue clasificando con el antiguo. ¿Qué dos signos muestra?|Perseveración y distancia entre decir y hacer|Conducta de utilización y mutismo acinético|Desinhibición social y pérdida de comprensión|Repite una respuesta que ya no sirve y explica la regla mientras la incumple.",
      "¿Por qué algunas personas con daño prefrontal van bien en la consulta y mal en casa?|El profesional aporta la estructura|El test mide una función sin relación|La familia exagera los problemas|Es la paradoja frontal: en la consulta, el profesional dice qué hacer, cuándo empezar y cuándo acabar, y quita distracciones.",
      "Quieres saber cómo se organiza una persona en situaciones abiertas. ¿Qué prueba se acerca más a ese objetivo?|Los recados múltiples|El test de Stroop|La fluidez con letras|Los recados múltiples, la BADS o preparar una comida se acercan más a la vida diaria que las pruebas de despacho."
    ],
    inc: [
      "Sobre los tres síndromes prefrontales|La apatía es el rasgo típico del daño orbitofrontal|La rigidez y la mala planificación son disejecutivas|El mutismo acinético es el extremo del cuadro apático|Cruzar apatía y región orbitofrontal es la trampa clásica: la apatía se asocia a la región medial y al cíngulo anterior."
    ],
    seq: [],
    cls: [
      "Síndromes prefrontales|Dorsolateral: rigidez; mala planificación; perseveración|Orbitofrontal: impulsividad; falta de tacto; riesgos económicos|Medial: falta de iniciativa; pocas palabras; mutismo acinético"
    ] }
] },
{ n: 14, t: "Del olvido cotidiano al alzhéimer", cap: 6, pir: "alta", mods: [
  { t: "Envejecer, deterioro leve y demencia",
    tip: "La frontera entre el deterioro cognitivo leve y la demencia es la autonomía. La demencia es un síndrome y el alzhéimer, una de sus causas. La mayoría de las personas con deterioro leve no desarrolla demencia en dos años. El delírium empieza en horas o días, fluctúa y altera mucho la atención: es una urgencia médica. La reserva cognitiva retrasa los síntomas, pero no hace inmune.",
    v: [
      "Demencia=Síndrome de deterioro adquirido que reduce la autonomía",
      "Deterioro cognitivo leve=Déficit objetivo con autonomía básicamente conservada",
      "Delírium=Confusión aguda y fluctuante, con la atención muy alterada",
      "Envejecimiento normal=Olvidos ocasionales, con pruebas normales para la edad y autonomía conservada",
      "Reserva cognitiva=Capacidad de adaptarse al daño usando mejor los recursos",
      "Reserva cerebral=Estructura de partida con la que cuenta cada persona",
      "Mantenimiento=Conservar el cerebro con menos cambios a lo largo de los años",
      "Pseudodemencia=Término que tranquiliza demasiado ante una depresión tardía"
    ],
    g: [
      "De cada 100 personas mayores de 65 años con deterioro leve, unas ___ desarrollan demencia en dos años.|15|45|75",
      "En el delírium, la función más alterada desde el principio es la ___.|atención|denominación|praxia",
      "Las quejas abundantes, del tipo «no sé, no puedo», son típicas de la ___.|depresión|demencia|confusión aguda",
      "La reserva cognitiva ___ la aparición de los síntomas.|retrasa|impide|acelera",
      "En la demencia, los problemas de memoria los suele contar la ___.|familia|persona afectada|enfermería"
    ],
    tf: [
      "Demencia y alzhéimer son dos nombres de la misma enfermedad.|F|La demencia es un síndrome. La enfermedad de Alzheimer es una de sus causas.",
      "Algunas personas con deterioro cognitivo leve vuelven a la normalidad.|V",
      "Una depresión que aparece por primera vez en edades avanzadas se trata y también se vigila.|V",
      "Quien ha estudiado muchos años está protegido por completo frente a la demencia.|F|Los estudios se asocian con más reserva, que retrasa los síntomas, pero no hace inmune."
    ],
    q: [
      "Ramón, de 79 años, ingresado por una infección, está desorientado desde esta madrugada, alterna ratos lúcidos y no sigue una frase. ¿Qué procede?|Tratarlo como una urgencia médica|Citarlo para estudio de demencia|Iniciar un plan de estimulación|El inicio en horas, la fluctuación y la falta de atención orientan a un delírium, que es una urgencia médica.",
      "Pilar rinde por debajo de lo esperado en memoria y su marido lo confirma, pero lleva sus cuentas y su medicación sin ayuda. ¿Qué sugiere?|Deterioro cognitivo leve|Trastorno neurocognitivo mayor|Envejecimiento normal|Hay un déficit objetivo con la autonomía básicamente conservada. Sin pérdida de autonomía no se habla de demencia.",
      "Dos personas con la misma lesión cerebral rinden de forma muy distinta. ¿Qué concepto lo explica por un mejor uso de los recursos?|La reserva cognitiva|La reserva cerebral|El mantenimiento|La reserva cerebral es la estructura de partida, y el mantenimiento, conservar el cerebro con menos cambios (Stern et al., 2020).",
      "¿En qué demencia puede estar alterada la atención desde el principio?|En la de cuerpos de Lewy|En la de tipo alzhéimer|En la semántica|En la demencia, la atención se conserva bastante al principio, salvo en los cuerpos de Lewy."
    ],
    inc: [
      "Sobre el deterioro cognitivo leve|Es la antesala inevitable de una demencia|Se vuelve más frecuente a medida que avanza la edad|Las quejas suelen ser persistentes y otros las confirman|En dos años, la mayoría no desarrolla demencia, y algunas personas vuelven a la normalidad (Petersen et al., 2018)."
    ],
    seq: [],
    cls: [
      "Las tres D|Demencia: inicio en meses o años; curso progresivo; pocas quejas|Delírium: inicio en horas o días; fluctúa en el día; atención muy alterada|Depresión: inicio en semanas; muchas quejas; bajo rendimiento por desinterés"
    ] },
  { t: "El perfil de la enfermedad de Alzheimer",
    tip: "En la enfermedad de Alzheimer se acumulan amiloide, en placas fuera de las neuronas, y tau, en ovillos dentro de ellas. La tau suele avanzar de la corteza entorrinal al hipocampo y al resto de la corteza, y los síntomas típicos siguen ese recorrido. Hay formas atípicas que empiezan por la visión, el lenguaje o la conducta. APOE ε4 aumenta el riesgo, pero no diagnostica.",
    v: [
      "Amiloide=Proteína que se acumula en placas fuera de las neuronas",
      "Tau=Proteína que se acumula en ovillos dentro de las neuronas",
      "Braak y Braak (1991)=Describieron seis estadios a partir de 83 cerebros",
      "APP, PSEN1 y PSEN2=Genes cuyas mutaciones causan formas hereditarias, raras y tempranas",
      "APOE ε4=Alelo que aumenta el riesgo, pero no es una prueba diagnóstica",
      "LATE=Enfermedad por TDP-43 que imita al alzhéimer en edades muy avanzadas",
      "CDR=Escala de gravedad que valora seis áreas y va de 0 a 3",
      "GDS de Reisberg=Escala de gravedad con siete estadios"
    ],
    g: [
      "La tau suele empezar por la corteza ___ antes de llegar al hipocampo.|entorrinal|occipital|motora",
      "En el alzhéimer típico, la fluidez ___ cae pronto.|semántica|motora|musical",
      "Una CDR de ___ indica un deterioro muy leve o dudoso.|0,5|1,5|3",
      "La escala ___ valora síntomas de conducta y de ánimo.|NPI|CDR|MMSE",
      "La atrofia cortical posterior es una forma atípica que empieza por la ___.|visión|memoria|conducta"
    ],
    tf: [
      "En el alzhéimer típico, las pistas ayudan poco a recordar lo reciente.|V",
      "Llevar el alelo ε4 de APOE confirma el diagnóstico de alzhéimer.|F|Aumenta el riesgo, pero hay portadores que nunca enferman y personas enfermas que no lo llevan.",
      "La LATE se debe al depósito de la proteína TDP-43 y suele avanzar más despacio que el alzhéimer.|V",
      "Las siglas GDS designan siempre la escala de Reisberg.|F|También son las de la escala de depresión geriátrica, y confundirlas es un error frecuente."
    ],
    q: [
      "Teresa, de 74 años, repite la misma pregunta varias veces, no mejora con pistas y al pedirle nombres de animales dice muy pocos. ¿Qué perfil sugiere?|Alzhéimer típico|Perfil subcortical|Variante frontal|El olvido rápido con pistas poco útiles y la caída temprana de la fluidez semántica son propios del alzhéimer típico.",
      "Un hombre sano pregunta si, por tener una copia de APOE ε4, «ya tiene alzhéimer». ¿Qué respuesta es correcta?|Tiene más riesgo, no un diagnóstico|Tiene una forma hereditaria temprana|Tiene un resultado sin ningún valor|APOE ε4 aumenta el riesgo. Las formas hereditarias se deben a mutaciones en APP, PSEN1 y PSEN2.",
      "¿Qué suele resistir más tiempo en la enfermedad de Alzheimer típica?|El trato afectuoso y los hábitos|El recuerdo de lo reciente|La búsqueda de palabras|La memoria antigua, los hábitos, la música y el trato afectuoso resisten más.",
      "¿Dónde se depositan las dos proteínas del alzhéimer?|El amiloide, fuera, y la tau, dentro|El amiloide, dentro, y la tau, fuera|Las dos, dentro de las neuronas|El amiloide forma placas fuera de las neuronas y la tau, ovillos dentro de ellas."
    ],
    inc: [
      "Sobre las formas de la enfermedad de Alzheimer|Todas empiezan por la memoria episódica|La forma logopénica empieza por el lenguaje|Hay una variante que afecta antes a la conducta|Hay formas atípicas: atrofia cortical posterior, afasia progresiva logopénica y variante frontal."
    ],
    seq: [
      "Orden típico de los síntomas en el alzhéimer|Memoria episódica>Lenguaje>Espacio y gestos>Funciones ejecutivas y conducta"
    ],
    cls: [
      "Genética del alzhéimer|Mutaciones causales: APP; PSEN1; PSEN2|Factor de riesgo: APOE ε4"
    ] },
  { t: "Biomarcadores: ¿quién tiene alzhéimer?",
    tip: "Hoy se detectan amiloide y tau en vida con PET, líquido cefalorraquídeo o sangre. Para la Alzheimer’s Association, un biomarcador principal alterado basta para el diagnóstico, aunque no haya síntomas. Para el International Working Group, quien no tiene síntomas está en riesgo. La p-tau217 en sangre es para personas con síntomas y dentro de una valoración especializada, no un cribado para personas sanas.",
    v: [
      "Alzheimer’s Association=Entiende el alzhéimer como un proceso biológico (Jack et al., 2024)",
      "International Working Group=Defiende una entidad clínica y biológica (Dubois et al., 2024)",
      "Criterios de 2011=Mantenían el núcleo clínico y usaban los biomarcadores como apoyo",
      "p-tau217=Marcador en sangre de la enfermedad de Alzheimer",
      "PiB=Marcador usado en la PET para ver el amiloide",
      "PET, líquido cefalorraquídeo y sangre=Vías para detectar amiloide y tau en vida",
      "Cribado=Búsqueda en personas sanas, un uso no recomendado del análisis de sangre",
      "Derecho a no saber=Posibilidad legítima de no querer conocer el resultado"
    ],
    g: [
      "La p-tau217 combinada con amiloide acierta en torno al ___ en personas con síntomas.|90 %|60 %|27 %",
      "Para el International Working Group, quien tiene el biomarcador alterado y ningún síntoma está en ___.|riesgo|remisión|fase leve",
      "La primera guía clínica recomienda el análisis de sangre en atención ___.|especializada|domiciliaria|primaria",
      "Los criterios de 2011 usaban los biomarcadores como ___.|apoyo|requisito|sustituto",
      "Para la Alzheimer’s Association, el alzhéimer es un proceso ___.|biológico|conductual|funcional"
    ],
    tf: [
      "Hay personas sin ningún síntoma cuyo PET de amiloide se parece al de alguien con alzhéimer.|V",
      "Un biomarcador de alzhéimer positivo equivale a tener una demencia.|F|La demencia exige un deterioro que reduzca la autonomía. Puede haber un biomarcador positivo sin ningún síntoma.",
      "La p-tau217 en sangre se recomienda como cribado para personas mayores sin síntomas.|F|Se reserva para personas con síntomas y como parte de una valoración especializada (Palmqvist et al., 2025).",
      "Un resultado positivo puede convivir con otras causas de los síntomas.|V"
    ],
    q: [
      "Marta, de 66 años y sin síntomas, tiene un biomarcador principal alterado tras participar en un estudio. ¿Qué diría la Alzheimer’s Association?|Que ya tiene la enfermedad|Que está solo en riesgo|Que padece una demencia leve|Para esta postura, un biomarcador principal alterado basta para diagnosticar, aunque no haya síntomas. Eso no equivale a demencia.",
      "Un hombre sano quiere comprar por internet un análisis de p-tau217 «por si acaso». ¿Qué es lo más correcto?|Explicarle que no es un cribado|Animarle a repetirlo cada año|Decirle que carece de utilidad|Es útil en personas con síntomas y en atención especializada, pero no como cribado para personas sanas.",
      "¿Qué argumento usa el International Working Group para no diagnosticar a quien no tiene síntomas?|La mayoría no los tendrá a corto plazo|El amiloide no puede detectarse en vida|Los biomarcadores no aportan información|Además, señala que ponerle el nombre de la enfermedad puede hacerle daño (Dubois et al., 2024).",
      "Antes de pedir un biomarcador, ¿qué pregunta conviene aclarar con la persona?|Qué hará con la respuesta|Qué técnica es más moderna|Qué familiar decidirá por ella|También qué quiere saber, a quién se lo dirá y cómo puede afectarle. Un resultado solo sirve si va a cambiar algo."
    ],
    inc: [
      "Sobre los biomarcadores del alzhéimer|Un positivo aclara por sí solo todos los síntomas|Las dos posturas difieren ante quien no tiene síntomas|El amiloide y la tau pueden detectarse hoy en vida|Un resultado positivo no explica todos los síntomas, porque puede haber más de una causa."
    ],
    seq: [],
    cls: [
      "Dos posturas sobre el diagnóstico|Alzheimer’s Association: proceso biológico; basta el biomarcador; Jack et al. (2024)|International Working Group: entidad clínica y biológica; sin síntomas hay riesgo; Dubois et al. (2024)"
    ] },
  { t: "Tratamientos y prevención",
    tip: "El donepezilo ofrece una ayuda pequeña y sintomática. El lecanemab retira amiloide: tras 18 meses, el grupo tratado empeoró 1,21 puntos en la CDR-SB y el de placebo, 1,66. Son 0,45 puntos de 18, el mismo dato que «un 27 % menos». El 45 % de casos asociados a 14 factores modificables es una estimación para poblaciones. Los hábitos saludables ayudan algo, sin garantías.",
    v: [
      "Donepezilo=Fármaco sintomático con una ayuda pequeña y sin efecto claro en la calidad de vida",
      "Memantina=Fármaco para los síntomas usado en fases moderadas y graves",
      "Lecanemab=Fármaco que retira amiloide del cerebro",
      "ARIA=Edema o pequeñas hemorragias cerebrales, riesgo de los antiamiloides",
      "CDR-SB=Suma de las seis áreas de la CDR, de 0 a 18 puntos",
      "Factores modificables=Catorce, como hipertensión, pérdida auditiva, tabaco o aislamiento",
      "FINGER=Programa de hábitos con 1.260 personas y una mejora pequeña a los dos años",
      "SPRINT MIND=Bajar más la tensión no redujo de forma significativa la demencia, pero sí el deterioro leve"
    ],
    g: [
      "En la CDR-SB, la diferencia entre lecanemab y placebo fue de ___ puntos sobre 18.|0,45|1,21|1,66",
      "Expresada en términos ___, la diferencia del lecanemab es de un 27 %.|relativos|absolutos|individuales",
      "La comisión de The Lancet asocia, en teoría, el ___ de los casos a 14 factores modificables.|45 %|27 %|90 %",
      "En el ensayo del lecanemab hubo ARIA con edema en el ___.|12,6 %|2,7 %|45 %",
      "La memantina se usa en fases ___ de la enfermedad.|moderadas y graves|leves e iniciales|sin síntomas"
    ],
    tf: [
      "Los juegos para entrenar la mente evitan el alzhéimer.|F|Se mejora sobre todo lo que se practica. No hay pruebas suficientes de que prevengan la demencia (Simons et al., 2016).",
      "En el ensayo del lecanemab, los dos grupos empeoraron, aunque el tratado algo menos.|V",
      "Que el 45 % de los casos se asocie a factores modificables significa que cada persona puede reducir su riesgo un 45 %.|F|Es una estimación para poblaciones, no para una persona, y tampoco culpa a quien enferma.",
      "En US POINTER mejoraron los dos grupos, pero no hubo ninguno sin intervención.|V"
    ],
    q: [
      "Una hija lee que un fármaco «frena un 27 % el deterioro» y entiende que su madre mejorará. ¿Qué aclaración es exacta?|Se empeora algo más despacio|Mejora una de cada cuatro personas|Se recupera el 27 % de lo perdido|La cifra compara el empeoramiento de los dos grupos: 1,21 puntos con lecanemab y 1,66 con placebo.",
      "Una persona con tensión alta pregunta si controlarla le garantiza no tener demencia. ¿Qué se le responde?|Que ayuda, pero no es una garantía|Que no tiene relación con la cognición|Que la evita si empieza antes de los 65|La hipertensión es uno de los 14 factores modificables. Cuidarla es buena idea por muchos motivos, pero no garantiza nada.",
      "¿Qué concluyó la revisión Cochrane de 2026 sobre los antiamiloides en la cognición y la gravedad?|Que su efecto es trivial|Que su efecto es moderado|Que aún no puede medirse|La calificó de trivial (Nonino et al., 2026). Sus críticos señalan que mezcla siete medicamentos distintos.",
      "¿Qué efecto demostró el donepezilo a los seis meses?|Una ventaja cognitiva pequeña|Una clara mejora en calidad de vida|Una retirada parcial del amiloide|Supuso 2,67 puntos sobre 70 en una escala cognitiva y 1,05 en el MMSE, sin efecto claro en la calidad de vida."
    ],
    inc: [
      "Sobre el lecanemab|Cura al 27 % de las personas que lo reciben|Puede causar edema o pequeñas hemorragias|Su efecto se midió en la CDR-SB a los 18 meses|El 27 % es la diferencia relativa en el empeoramiento. No indica curación ni mejoría."
    ],
    seq: [],
    cls: [
      "Tratamientos del alzhéimer|Para los síntomas: donepezilo; memantina|Contra el amiloide: lecanemab; donanemab"
    ] }
] },
{ n: 15, t: "Otras demencias", cap: 6, pir: "alta", mods: [
  { t: "Demencia frontotemporal y afasias progresivas",
    tip: "La división entre perfiles cortical y subcortical ayuda a estudiar, pero falla como mapa anatómico. La demencia frontotemporal conductual empieza por el carácter, no por la memoria, y los criterios piden tres de seis rasgos. En las afasias progresivas primarias, el lenguaje es lo primero: la no fluente cuesta esfuerzo, la semántica es fluida y vacía, y la logopénica tiene pausas, no repite frases y suele deberse al alzhéimer.",
    v: [
      "Perfil cortical=Olvido rápido con pistas poco útiles, más afasia, apraxia y agnosia",
      "Perfil subcortical=Lentitud y fallo de recuperación que mejora con pistas",
      "Demencia frontotemporal conductual=Empieza por el carácter, con memoria relativamente conservada",
      "Afasia progresiva primaria=El lenguaje es lo primero y, un tiempo, casi lo único que falla",
      "Variante no fluente=Habla con esfuerzo y agramatical, con apraxia del habla",
      "Variante semántica=Habla fluida y vacía, con pérdida de conceptos",
      "Variante logopénica=Habla con pausas y mala repetición de frases",
      "Rascovsky et al. (2011)=Criterios que exigen tres de seis rasgos de conducta y cognición"
    ],
    g: [
      "La división entre demencias corticales y subcorticales la plantearon Cummings y ___.|Benson|Braak|Reisberg",
      "En la variante logopénica, el amiloide es positivo en el ___ de los casos.|86 %|45 %|10 %",
      "La demencia frontotemporal es, en proporción, más frecuente ___ de los 65 años.|antes|después|a partir",
      "La variante semántica suele asociarse a la proteína ___.|TDP-43|amiloide|priónica",
      "En el perfil subcortical, los problemas ejecutivos son ___.|tempranos|tardíos|excepcionales"
    ],
    tf: [
      "Buscar comida dulce de forma compulsiva puede formar parte de la demencia frontotemporal conductual.|V",
      "Al inicio de la demencia frontotemporal conductual, lo esperable es un olvido rápido de lo reciente.|F|Empieza por el carácter. La memoria y el espacio están relativamente conservados.",
      "La variante logopénica se debe, casi siempre, a una degeneración frontotemporal.|F|Su causa más probable es la enfermedad de Alzheimer, con amiloide positivo en el 86 % de los casos.",
      "Entre el 20 y el 25 % de los casos de demencia frontotemporal tiene una causa genética.|V"
    ],
    q: [
      "Inés habla con fluidez, pero dice «la cosa esa» sin parar. Ante la palabra «martillo» pregunta: «¿Qué es un martillo?». ¿Qué variante sugiere?|La semántica|La logopénica|La no fluente|El habla fluida y vacía con pérdida de conceptos define la variante semántica. La logopénica tiene pausas y falla al repetir.",
      "Un hombre de 58 años se ha vuelto frío con sus hijos, cuenta chistes hirientes y sigue rituales nuevos. Recuerda bien su semana. ¿Qué se sospecha?|Demencia frontotemporal conductual|Demencia por enfermedad de Alzheimer|Depresión de inicio en edad madura|Suma pérdida de empatía, desinhibición y conductas rituales, tres de los seis rasgos, con la memoria conservada.",
      "¿Qué limitación tiene la división entre demencias corticales y subcorticales?|Falla como mapa anatómico|Confunde los perfiles de memoria|Carece de utilidad para estudiar|Sirve para ordenar perfiles, pero hay solapamiento y muchas personas tienen enfermedades mezcladas.",
      "¿Qué dato distingue mejor la variante no fluente de la logopénica?|La apraxia del habla|El inicio por el lenguaje|La reducción de palabras|La no fluente es esforzada, agramatical y con apraxia del habla. La logopénica se reconoce por las pausas y la mala repetición."
    ],
    inc: [
      "Sobre el perfil subcortical|Las pistas apenas ayudan a recordar|El movimiento se altera pronto|La velocidad de proceso es lenta|En el perfil subcortical falla la recuperación y las pistas ayudan. Son poco útiles en el perfil cortical."
    ],
    seq: [],
    cls: [
      "Variantes de afasia progresiva primaria|No fluente: habla con esfuerzo; agramatismo; apraxia del habla|Semántica: habla fluida y vacía; pérdida de conceptos; TDP-43|Logopénica: pausas; no repite frases; suele ser alzhéimer"
    ] },
  { t: "Cuerpos de Lewy y párkinson",
    tip: "La demencia con cuerpos de Lewy tiene cuatro rasgos centrales: fluctuaciones, alucinaciones visuales detalladas, trastorno de conducta del sueño REM y parkinsonismo. Los neurolépticos pueden causar reacciones graves. Por convenio, si la demencia llega antes o durante el primer año del parkinsonismo, se habla de cuerpos de Lewy, y si el párkinson lleva más de un año, de demencia asociada al párkinson.",
    v: [
      "Fluctuaciones=Ratos lúcidos y ratos ausentes, a veces en el mismo día",
      "Alucinaciones visuales detalladas=Ver, por ejemplo, niños en el salón o un perro en la cama",
      "Trastorno de conducta REM=Gritar o dar patadas mientras se sueña, a menudo años antes",
      "Parkinsonismo=Lentitud, rigidez y temblor",
      "Neurolépticos=Fármacos que pueden causar reacciones graves en los cuerpos de Lewy",
      "Regla del año=Convenio temporal que separa Lewy de la demencia por párkinson",
      "Demencia asociada al párkinson=Aparece tras más de un año de enfermedad motora",
      "Cíngulo posterior=En la PET, más conservado en los cuerpos de Lewy que en el alzhéimer"
    ],
    g: [
      "Lewy y demencia asociada al párkinson se separan por el ___ de aparición de los síntomas.|orden|tipo|número",
      "Al inicio de los cuerpos de Lewy, la ___ falla menos que la atención y lo ejecutivo.|memoria|percepción|planificación",
      "En los cuerpos de Lewy, la PET muestra un menor metabolismo ___.|occipital|frontal|cerebeloso",
      "En una cohorte internacional, la demencia por párkinson fue del ___ a los 10 años.|9 %|50 %|83 %",
      "La regla del año es una regla ___, no una frontera biológica.|práctica|genética|patológica"
    ],
    tf: [
      "El trastorno de conducta del sueño REM puede aparecer años antes que la demencia con cuerpos de Lewy.|V",
      "Lewy y demencia asociada al párkinson se distinguen por la presencia o ausencia de alucinaciones.|F|Por convenio las separa el orden temporal entre la demencia y el parkinsonismo, no los síntomas.",
      "La sospecha de cuerpos de Lewy debe constar en la historia clínica y comunicarse en urgencias.|V",
      "Los datos recientes confirman que casi todas las personas con párkinson tienen demencia a los 10 años.|F|Fue del 9 % en una cohorte internacional y del 27 % en otra hospitalaria (Gallagher et al., 2024)."
    ],
    q: [
      "Gonzalo tiene párkinson desde hace ocho años y en los últimos meses ha desarrollado una demencia. Según el convenio, ¿cómo se clasifica?|Demencia asociada al párkinson|Demencia con cuerpos de Lewy|Parálisis supranuclear progresiva|El párkinson llevaba más de un año cuando apareció la demencia. Si hubiera llegado antes o en el primer año, sería Lewy.",
      "Aurora, con cuerpos de Lewy, dice que hay un gato en la cocina. Está tranquila. ¿Qué respuesta ayuda más?|«Yo no lo veo. ¿Te molesta?»|«Ahí no hay ningún gato, fíjate»|«Sí, yo también lo estoy viendo»|Si no asusta, no hace falta combatirla. Se reconoce lo que vive sin mentir ni discutir, y se revisan luz, reflejos y vista.",
      "¿Qué fármacos exigen extremar la precaución ante una sospecha de cuerpos de Lewy?|Los neurolépticos|Los antihipertensivos|Los anticoagulantes|Pueden causar reacciones graves. Se dan para la agitación o las alucinaciones, así que el riesgo de recibirlos es real.",
      "Las cifras clásicas y las recientes sobre demencia en el párkinson difieren. ¿Qué conclusión es prudente?|No hay una única cifra para todos|La demencia es inevitable en todos|La demencia ha dejado de ser un riesgo|Las cohortes son distintas. El riesgo es real, pero la demencia parece menos frecuente, o más tardía, de lo que se decía."
    ],
    inc: [
      "Sobre la demencia con cuerpos de Lewy|La memoria es lo primero y lo más dañado|Las fluctuaciones pueden darse en un mismo día|Muchas personas callan sus alucinaciones por miedo|Al inicio fallan más la atención, el espacio y lo ejecutivo que la memoria."
    ],
    seq: [],
    cls: [
      "La regla del año|Cuerpos de Lewy: demencia antes del parkinsonismo; demencia a los seis meses del parkinsonismo|Demencia asociada al párkinson: demencia tras cinco años de párkinson; demencia tras quince años de párkinson"
    ] },
  { t: "Vascular y mixta",
    tip: "El deterioro cognitivo vascular puede deberse a varios infartos, a un infarto estratégico o a la enfermedad de pequeño vaso, la forma más frecuente. El curso «a escalones» solo aparece en una parte. Ver lesiones de sustancia blanca no basta para diagnosticar: hay que relacionarlas con los síntomas. En las personas mayores, la mezcla de enfermedades es lo habitual y tratar la parte vascular siempre tiene sentido.",
    v: [
      "Infarto estratégico=Lesión pequeña en un lugar clave, como el tálamo",
      "Enfermedad de pequeño vaso=Forma vascular más frecuente, con lentitud, apatía y mala marcha",
      "Curso a escalones=Pista vascular clásica que aparece solo en una parte de los casos",
      "Demencia mixta=Varias enfermedades cerebrales a la vez",
      "Schneider et al. (2007)=Estudio de autopsias de personas mayores que vivían en la comunidad",
      "Sachdev et al. (2025)=Criterios que distinguen formas preclínica, leve y mayor",
      "Alzhéimer con infartos=Combinación más frecuente en las autopsias",
      "Lesiones de sustancia blanca=Hallazgo muy común en la resonancia de personas mayores"
    ],
    g: [
      "La forma más frecuente de deterioro cognitivo vascular es la enfermedad de ___ vaso.|pequeño|mediano|gran",
      "En las autopsias de Schneider et al., solo el ___ de las personas con demencia tenía alzhéimer puro.|30 %|60 %|86 %",
      "Tener varias patologías a la vez casi ___ la probabilidad de demencia.|triplicaba|duplicaba|igualaba",
      "La enfermedad de pequeño vaso suele avanzar ___.|poco a poco|a escalones|en pocos días",
      "El ejemplo típico de infarto estratégico, pequeño pero en un lugar clave, es el del ___.|tálamo|cerebelo|bulbo"
    ],
    tf: [
      "Ver lesiones de sustancia blanca en la resonancia de una persona mayor basta para diagnosticar una demencia vascular.|F|Son muy comunes. Hay que ver las lesiones y, además, relacionarlas con los síntomas.",
      "Un biomarcador de alzhéimer positivo no excluye otras causas de demencia.|V",
      "Todo deterioro vascular avanza a escalones.|F|Es una pista clásica que solo aparece en una parte. La enfermedad de pequeño vaso suele avanzar poco a poco.",
      "Tratar la tensión, la diabetes o las arritmias tiene sentido aunque también haya alzhéimer.|V"
    ],
    q: [
      "Fermín, de 80 años, diabético, tiene olvido rápido que no mejora con pistas, y además lentitud y una marcha torpe con infartos antiguos. ¿Qué informe es más honesto?|Probable etiología mixta|Alzhéimer puro confirmado|Demencia vascular pura|El olvido sin ayuda de las pistas sugiere alzhéimer, y la marcha y la lentitud, daño vascular. La mezcla es lo habitual.",
      "Lentitud, fallos ejecutivos, apatía y problemas al caminar que avanzan poco a poco orientan a…|enfermedad de pequeño vaso|varios infartos corticales|un infarto estratégico|Es la forma vascular más frecuente y su curso gradual puede recordar al del alzhéimer.",
      "¿Qué combinación fue la más frecuente en las autopsias de Schneider et al.?|Alzhéimer con infartos|Alzhéimer con Lewy|Infartos con Lewy|Solo el 30 % tenía alzhéimer puro y el 12 %, enfermedad vascular pura.",
      "Un familiar pregunta si lo de su padre es «alzhéimer o vascular». ¿Qué respuesta refleja mejor los datos?|Pueden ser las dos cosas a la vez|El biomarcador positivo excluye lo vascular|La edad avanzada apunta solo a lo vascular|La pregunta suele estar mal planteada, porque en las personas mayores lo habitual es la mezcla."
    ],
    inc: [
      "Sobre las autopsias de Schneider et al. (2007)|La enfermedad vascular pura fue la más frecuente|Los cerebros eran de mayores que vivían en la comunidad|Varias patologías juntas aumentaban la probabilidad de demencia|La vascular pura era solo el 12 %. La combinación más frecuente era alzhéimer con infartos."
    ],
    seq: [],
    cls: [] },
  { t: "Subcorticales, rápidas y tratables",
    tip: "La enfermedad de Huntington es dominante y se debe a la repetición CAG. La parálisis supranuclear progresiva da caídas tempranas y dificultad para mirar arriba o abajo, y el síndrome corticobasal es muy asimétrico. En la hidrocefalia de presión normal, la válvula mejoró la marcha, no la cognición. Un deterioro de semanas o pocos meses es una alarma, y «tratable» no siempre significa «reversible».",
    v: [
      "Enfermedad de Huntington=Hereditaria y dominante, por la repetición de tres letras del ADN, CAG",
      "Parálisis supranuclear progresiva=Caídas tempranas y dificultad para mirar arriba o abajo",
      "Síndrome corticobasal=Rigidez y apraxia muy asimétricas, a veces con mano ajena",
      "Hidrocefalia de presión normal=Tríada de marcha alterada, incontinencia y deterioro cognitivo",
      "Creutzfeldt-Jakob=Demencia rápida con sacudidas musculares y problemas visuales",
      "RT-QuIC=Prueba que ha mejorado mucho el diagnóstico de Creutzfeldt-Jakob",
      "Encefalitis autoinmune=Causa rápida que en algunos casos se puede tratar",
      "Consejo previo=Requisito antes de hacer el test genético de Huntington"
    ],
    g: [
      "Cada hijo de una persona con Huntington tiene un ___ de probabilidad de heredarla.|50 %|25 %|75 %",
      "En el ensayo de 2025, la válvula mejoró la ___ a los tres meses.|marcha|memoria|incontinencia",
      "El síndrome corticobasal destaca por ser muy ___.|asimétrico|fluctuante|repentino",
      "Conviene revisar los fármacos con efecto ___, que pueden empeorar la cognición.|anticolinérgico|anticoagulante|antibiótico",
      "Tras una caída en alguien con anticoagulantes hay que descartar un hematoma ___.|subdural|muscular|articular"
    ],
    tf: [
      "En la enfermedad de Huntington puede haber cambios sutiles años antes del diagnóstico.|V",
      "Una causa tratable de deterioro es siempre reversible.|F|Corregir la B12, por ejemplo, puede no devolver lo perdido y, aun así, evita que empeore.",
      "En la hidrocefalia de presión normal, la válvula ha demostrado devolver la memoria.|F|En el ensayo con placebo mejoró la marcha, no la cognición ni la incontinencia (Luciano et al., 2025).",
      "Un deterioro cognitivo de semanas debe estudiarse sin esperar.|V"
    ],
    q: [
      "Concha, de 67 años, se cae a menudo desde hace meses, no consigue mirar hacia abajo y piensa muy despacio. ¿Qué cuadro sugiere?|Parálisis supranuclear progresiva|Hidrocefalia de presión normal|Síndrome corticobasal|Las caídas tempranas con dificultad para mirar arriba o abajo, lentitud y perfil frontal son típicas de la PSP.",
      "En cinco semanas, un hombre de 64 años pasa de llevar su negocio a no orientarse, con sacudidas musculares y problemas visuales. ¿Qué se hace?|Estudiarlo con urgencia|Repetir los tests al año|Empezar la estimulación|Un deterioro de semanas es una alarma. Puede ser Creutzfeldt-Jakob o una causa tratable, como algunas encefalitis autoinmunes.",
      "¿Qué tríada define la hidrocefalia de presión normal?|Marcha, incontinencia y cognición|Marcha, temblor y alucinaciones|Caídas, mirada vertical y apatía|Marcha con pasos cortos y pies pegados al suelo, incontinencia y deterioro cognitivo.",
      "Una mujer sana cuyo padre tiene Huntington pide el test genético. ¿Qué es imprescindible?|Ofrecer antes un consejo genético|Esperar a que aparezcan los síntomas|Informar también a sus hermanos|El test exige consejo previo, porque hay quien quiere saberlo y quien prefiere no hacerlo."
    ],
    inc: [
      "Sobre las causas que hay que buscar siempre|Una B12 corregida garantiza recuperar lo perdido|La apnea del sueño puede afectar a la cognición|Los sedantes y el alcohol deben revisarse siempre|Tratable no significa reversible: corregir la B12 puede evitar que empeore sin devolver lo perdido."
    ],
    seq: [],
    cls: [
      "Pista decisiva de cada cuadro|PSP: caídas tempranas; mirada vertical difícil|Síndrome corticobasal: asimetría marcada; mano ajena|Creutzfeldt-Jakob: evolución en semanas; sacudidas musculares; RT-QuIC"
    ] }
] },
{ n: 16, t: "Rehabilitar y acompañar", cap: 7, pir: "media", mods: [
  { t: "Restaurar, compensar, adaptar",
    tip: "Rehabilitar es ayudar a volver a hacer lo que importa: restaurando la función, compensando por otro camino o adaptando el entorno, a menudo a la vez. Una buena meta es concreta, importante y comprobable. Mejorar una función no garantiza la actividad ni la participación, porque generalizar no ocurre solo. La plasticidad es real y limitada: el esfuerzo no lo recupera todo.",
    v: [
      "Restaurar=Practicar para recuperar la función dañada",
      "Compensar=Llegar al mismo sitio de otra manera",
      "Adaptar el entorno=Hacer que el mundo exija menos",
      "Generalización=Paso de lo entrenado a la vida diaria, que hay que programar",
      "CIF=Modelo de la OMS que distingue función, actividad y participación",
      "Participación=Nivel de la vida social, como volver a quedar con los amigos",
      "Enfoque holístico=Atiende a la vez cognición, emoción, familia y trabajo",
      "Ben-Yishay, Prigatano y Wilson=Defensores de los programas que atienden a la persona entera"
    ],
    g: [
      "Usar un guion con palabras clave para dar una clase es un ejemplo de ___.|compensación|restauración|participación",
      "En la CIF, hacer la compra es un ejemplo de ___.|actividad|función|participación",
      "Una meta útil es concreta, importante para la persona y ___.|comprobable|ambiciosa|estandarizada",
      "La plasticidad cerebral es real y ___.|limitada|ilimitada|infantil",
      "Turner-Stokes et al. hallaron beneficio de los programas formales en el daño ___.|moderado o grave|leve o dudoso|degenerativo"
    ],
    tf: [
      "Mejorar mucho en un ejercicio de ordenador asegura una mejora en la cocina.|F|Generalizar no ocurre solo. Si se busca un cambio en la cocina, hay que practicar en la cocina.",
      "Restaurar, compensar y adaptar pueden aplicarse a la vez en la misma persona.|V",
      "Si una persona se esfuerza lo suficiente, el cerebro lo recupera todo.|F|Influyen el tamaño y el lugar de la lesión, la edad y lo que se practica. Prometerlo acaba culpando a quien no mejora.",
      "La rehabilitación conviene empezarla en cuanto sea seguro.|V"
    ],
    q: [
      "Tras un ictus, a Leo le cambian el puesto a una sala silenciosa y le reducen las interrupciones. ¿Qué camino se está usando?|Adaptar el entorno|Restaurar la función|Compensar el déficit|No se entrena la función ni se cambia su forma de hacerlo: se reduce lo que el entorno exige.",
      "¿Cuál de estas metas está mejor formulada?|Llamar cada domingo a su hermana sin ayuda|Mejorar la memoria de forma progresiva|Trabajar la planificación con más fichas|Es concreta, importante para la persona y comprobable. Las otras no dicen qué cambiará en su vida.",
      "Ana recuerda ya listas largas en la consulta, pero sigue sin quedar con sus amigos. Según la CIF, ¿qué nivel sigue afectado?|La participación|La función|La actividad|Ha mejorado la función, la memoria, pero eso no garantiza la participación, como volver a la vida social.",
      "¿Qué caracteriza al enfoque holístico?|Atender a la vez cognición, emoción y familia|Entrenar cada función cognitiva por separado|Dar prioridad a la restauración del lenguaje|Ben-Yishay, Prigatano y Wilson defendieron programas que atienden cognición, emoción, familia y trabajo."
    ],
    inc: [
      "Sobre los principios de la rehabilitación|Rehabilitar consiste en completar fichas graduadas|La generalización debe programarse de antemano|Al terminar un programa puede haber nuevas etapas|Rehabilitar es ayudar a la persona a volver a hacer lo que le importa, por el camino que sea posible."
    ],
    seq: [],
    cls: [
      "Tres caminos|Restaurar: ejercicios de denominación; practicar la función dañada|Compensar: guion con palabras clave; agenda en el móvil|Adaptar el entorno: clase con menos ruido; menos exigencias en el puesto"
    ] },
  { t: "Qué funciona, función por función",
    tip: "En los fallos leves de memoria sirven las estrategias internas y la agenda. En la amnesia grave van primero las ayudas externas, las rutinas y el aprendizaje sin errores. Cicerone et al. (2019) recomienda la rehabilitación en casi todas las áreas y Cochrane es más prudente porque exige ensayos aleatorizados. «Eficacia no demostrada» no significa «ineficaz».",
    v: [
      "Aprendizaje sin errores=Guiar para evitar fallos mientras se aprende, útil en la amnesia grave",
      "Ayudas externas=Alarmas, agendas o avisadores que se eligen y se practican con la persona",
      "Estrategias internas=Primera opción, junto con la agenda, en los fallos leves de memoria",
      "Análisis funcional=Estudiar qué ocurre antes y después de una conducta",
      "Rastreo visual=Una de las primeras opciones para la negligencia",
      "Cicerone et al. (2019)=Revisión amplia que recomienda la rehabilitación en casi todas las áreas",
      "Revisiones Cochrane=Exigen ensayos aleatorizados y resultan más prudentes",
      "INCOG 2.0=Guías para el traumatismo con 80 recomendaciones"
    ],
    g: [
      "En los fallos ___ de memoria, la primera opción son las estrategias internas y la agenda.|leves|graves|agudos",
      "En la demencia, enseñar tareas cotidianas funcionó ___ con errores que sin ellos.|igual|mejor|peor",
      "El estudio del avisador incluyó a ___ personas y aumentó las tareas cumplidas.|143|501|25",
      "Para la negligencia se recomienda poner una marca a la ___.|izquierda|derecha|altura de los ojos",
      "De las 80 recomendaciones INCOG 2.0, solo ___ alcanzan el nivel más alto.|25|45|60"
    ],
    tf: [
      "En la amnesia grave, los errores pueden grabarse sin que la persona recuerde que lo fueron.|V",
      "A una persona con amnesia profunda conviene enseñarle primero una regla mnemotécnica elaborada.|F|Ahí van primero las ayudas externas, las rutinas y el aprendizaje sin errores.",
      "Tras un ictus, los programas de memoria mejoran sobre todo los tests a largo plazo.|F|Mejora lo que la persona nota a corto plazo. No se demuestra en los tests ni a largo plazo (das Nair et al., 2016).",
      "Una ayuda externa tiene más posibilidades de usarse si se elige con la persona y se practica.|V"
    ],
    q: [
      "Elvira tiene una amnesia grave tras una encefalitis y debe aprender a usar un pastillero nuevo. ¿Qué técnica se adapta mejor?|Guiarla sin dejar que se equivoque|Dejar que descubra el uso por ensayo|Pedirle que asocie imágenes mentales|El aprendizaje sin errores tiene un efecto grande en la amnesia grave (Kessels y de Haan, 2003).",
      "Cochrane concluye que la eficacia en atención está «sin confirmar». ¿Qué significa?|Que faltan pruebas sólidas de que funcione|Que los ensayos prueban que no sirve|Que la técnica perjudica a los pacientes|La falta de pruebas no equivale a prueba en contra. «No está demostrado» no es «está demostrado que no funciona».",
      "Tras un traumatismo, Óscar insulta cuando le meten prisa para vestirse. Según el enfoque conductual, ¿qué se hace primero?|Analizar qué ocurre antes y después|Recordarle las normas de la casa|Retirarle un privilegio ese día|El análisis funcional busca los antecedentes y las consecuencias. Reducir la prisa puede bastar para que mejore.",
      "¿Por qué no coinciden del todo Cicerone et al. (2019) y Cochrane?|Aceptan estudios y medidas distintos|Analizan enfermedades que no se parecen|Una de las dos contiene datos erróneos|La primera acepta más tipos de estudio y cuenta la mejoría en tareas. Cochrane pide ensayos aleatorizados y cambios en la vida diaria."
    ],
    inc: [
      "Sobre las ayudas externas|Basta con entregar la agenda para que se use|Hoy el móvil hace la función de aquel avisador|Son prioritarias en los fallos graves de memoria|Hay que elegirlas con la persona, enseñarlas y practicarlas. Una agenda regalada acaba en un cajón."
    ],
    seq: [
      "Implantar una ayuda externa|Elegirla con la persona>Enseñar a usarla>Practicarla"
    ],
    cls: [
      "Primera opción práctica|Memoria, fallos graves: ayudas externas; rutinas; aprendizaje sin errores|Atención: menos distractores; pausas|Negligencia: rastreo visual; marca a la izquierda"
    ] },
  { t: "Demencia: estimular, entrenar, rehabilitar",
    tip: "No son sinónimos. La estimulación cognitiva ofrece actividades variadas en grupo y mejora la cognición un poco. El entrenamiento practica una función concreta y no supera con claridad a otra actividad. La rehabilitación trabaja metas personales y tiene un efecto grande sobre esas metas, pero apenas cambia lo no trabajado. Ninguna frena la enfermedad: mejoran cómo se vive con ella.",
    v: [
      "Estimulación cognitiva=Actividades variadas en grupo, con conversación, música o recuerdos",
      "Entrenamiento cognitivo=Práctica de una función concreta, a menudo con ordenador",
      "Rehabilitación cognitiva=Trabajo sobre metas personales de la vida diaria",
      "GREAT=Ensayo con 475 personas y mejoría en las metas mantenida a los nueve meses",
      "Woods et al. (2023)=Revisión de 37 ensayos con 1,99 puntos de mejora en el MMSE",
      "Kudlicka et al. (2023)=Revisión con un efecto grande, de 1,46, en las metas elegidas",
      "Bahar-Fuchs et al. (2019)=Revisión sobre la práctica de funciones concretas en la demencia",
      "Una instrucción cada vez=Pauta para comunicarse mejor con una persona con demencia"
    ],
    g: [
      "La estimulación cognitiva mejora la cognición un poco en la demencia leve y ___.|moderada|grave|terminal",
      "Comparado con ___, el entrenamiento cognitivo ya no muestra una ventaja clara.|otra actividad|la lista de espera|no hacer nada",
      "En la rehabilitación cognitiva, lo que no se ha trabajado ___ cambia.|apenas|siempre|pronto",
      "Ante una pregunta dolorosa, conviene responder antes a la ___ que al dato.|emoción|memoria|familia",
      "En el ensayo GREAT, la mejoría se mantenía a los ___ meses.|nueve|tres|dieciocho"
    ],
    tf: [
      "Estimulación, entrenamiento y rehabilitación cognitiva son sinónimos en la demencia.|F|Cambia lo que se hace y lo que se puede esperar: actividades en grupo, una función concreta o metas personales.",
      "Los programas cognitivos para la demencia no frenan la enfermedad, aunque mejoran cómo se vive con ella.|V",
      "Preguntar «¿a que no sabes quién soy?» ayuda a mantener activa la memoria de una persona con demencia.|F|Solo sirve para que fracase. Es mejor presentarse y no examinar.",
      "Si la meta es usar el cajero, lo más útil es practicar con el cajero.|V"
    ],
    q: [
      "Lola, con demencia leve, quiere volver a preparar su bizcocho. Una terapeuta lo ensaya con ella en su cocina, paso a paso. ¿Qué intervención es?|Rehabilitación cognitiva|Entrenamiento cognitivo|Estimulación cognitiva|Se trabaja una meta personal en el lugar donde hace falta. El entrenamiento practicaría una función concreta.",
      "Un grupo semanal comenta noticias, canta y recuerda viajes. ¿Qué puede esperarse en la demencia leve?|Una pequeña mejora cognitiva|Un freno de la enfermedad|Una gran mejora en metas propias|Es estimulación cognitiva: 1,99 puntos en el MMSE, con un efecto de 0,40, y además da compañía.",
      "Una persona con demencia repite que quiere irse a casa, aunque está en ella. ¿Qué respuesta atiende mejor a la emoción?|«Echas de menos tu casa. ¿Cómo era?»|«Esta es tu casa desde hace diez años»|«Luego vamos, ahora cena y no insistas»|Se responde a la emoción antes que al dato, sin confrontar ni prometer lo que no va a ocurrir.",
      "¿Qué efecto tiene la rehabilitación cognitiva según Kudlicka et al. (2023)?|Grande sobre las metas elegidas|Grande sobre la memoria general|Pequeño, igual que la estimulación|El efecto fue de 1,46 en las metas elegidas, y apenas cambió lo que no se había trabajado."
    ],
    inc: [
      "Sobre comunicarse con una persona con demencia|Conviene decidir por ella para evitarle tensión|Conviene ponerse delante y decir quién eres|Conviene dejar que haga lo que todavía puede|Hay que hablarle como a una persona adulta y no decidir por ella delante de ella."
    ],
    seq: [],
    cls: [
      "Tres intervenciones en la demencia|Estimulación: grupo con música y noticias; efecto de 0,40|Entrenamiento: función concreta; a menudo con ordenador|Rehabilitación: metas propias; practicar con el cajero; ensayo GREAT"
    ] },
  { t: "Familia, conducta y vuelta a la vida",
    tip: "La familia también necesita ayuda: puede vivir una pérdida ambigua, y la sobrecarga se mide con la escala de Zarit. Ante una conducta que altera, la primera pregunta no es qué medicamento, sino qué está pasando: dolor, miedo, ruido o un mensaje. La vuelta al trabajo es gradual, y para conducir los tests no bastan. Las decisiones se toman con apoyos mientras la persona puede decidir.",
    v: [
      "Pérdida ambigua=Duelo por alguien presente que ha cambiado (Pauline Boss)",
      "Escala de Zarit=Instrumento para medir la sobrecarga de quien cuida",
      "START=Programa que enseña a las familias a manejar situaciones difíciles y a cuidarse",
      "Regreso gradual=Vuelta al trabajo con menos horas, tareas claras y un compañero de referencia",
      "Valoración específica=Requisito para volver a conducir, porque los tests no bastan",
      "Voluntades anticipadas=Decisiones que se dejan escritas mientras la persona puede decidir",
      "CEAFA=Entidad de familiares de personas con alzhéimer",
      "Ley 39/2006=Norma española sobre la valoración de la dependencia"
    ],
    g: [
      "Seis años después del programa START, las familias seguían con menos ansiedad y ___.|depresión|gasto|insomnio",
      "Ante una conducta que altera, lo primero es comprobar si hay dolor u otro problema ___.|físico|legal|económico",
      "Las negligencias y las crisis epilépticas obligan a dejar de ___.|conducir|trabajar|cocinar",
      "La pérdida ambigua fue descrita por Pauline ___.|Boss|Zarit|Wilson",
      "La vuelta al trabajo conviene que sea ___.|gradual|inmediata|definitiva"
    ],
    tf: [
      "En la pérdida ambigua, la persona querida está y, a la vez, no está como antes.|V",
      "Unos buenos resultados en los tests bastan para autorizar la vuelta a la conducción.|F|Hace falta una valoración específica y, si se puede, práctica.",
      "Los fármacos para la conducta tienen un sitio cuando hay sufrimiento o peligro, con revisión médica.|V",
      "El programa START mejoró el ánimo de las familias a costa de aumentar el gasto en cuidados.|F|Redujo la ansiedad y la depresión sin que aumentara el gasto en cuidados (Livingston et al., 2020)."
    ],
    q: [
      "Julián, con demencia, lleva dos días gritando al sentarse y antes no lo hacía. ¿Qué se hace primero?|Comprobar si algo le duele|Pedir un tranquilizante|Cambiar su rutina diaria|La primera pregunta es qué está pasando. Se empieza por el dolor, una infección, el estreñimiento o la sed.",
      "Sara cuida a su madre, duerme mal, está irritable y ha dejado de ver a sus amigas. ¿Qué conviene valorar?|Su sobrecarga, con la escala de Zarit|Su memoria, con una batería completa|Su conducta, con una escala ejecutiva|El mal sueño, la irritabilidad y el aislamiento son señales de sobrecarga en quien cuida.",
      "Un hombre echa de menos a su esposa con demencia mientras cena con ella. ¿Qué concepto lo describe?|Pérdida ambigua|Sobrecarga del cuidador|Duelo resuelto|Pauline Boss llama así al duelo por alguien que está presente, pero ya no está como antes.",
      "Una persona con demencia leve quiere elegir quién la representará en el futuro. ¿Qué es lo adecuado?|Hacerlo ahora, con los apoyos que pida|Esperar a que ya no pueda decidir|Dejar que la familia lo decida entre sí|Las decisiones se toman con apoyos y mientras la persona puede decidir: poderes y voluntades anticipadas."
    ],
    inc: [
      "Sobre la vuelta a la vida diaria|La sexualidad conviene no mencionarla en consulta|El regreso al trabajo puede empezar con menos horas|Los plazos y ayudas varían según la comunidad autónoma|La sexualidad cambia y casi nadie pregunta. Basta con abrir la puerta con una pregunta sencilla."
    ],
    seq: [],
    cls: [] }
] }
);

SP.register(window.COURSE);
})({});
