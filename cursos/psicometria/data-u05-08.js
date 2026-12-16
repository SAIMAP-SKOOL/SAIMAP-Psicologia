// SAIMAP Psicología · Psicometría · Unidades 05–08
window.COURSE.units.push(
{ n: 5, t: "Escribir buenas preguntas", cap: 2, pir: "baja", mods: [
  { t: "Preguntas de respuesta seleccionada y construida",
    tip: "En la respuesta seleccionada se elige entre opciones dadas: la corrección es objetiva y se cubre mucho contenido, pero se puede acertar por azar. En la construida la persona elabora la respuesta, y hacen falta una rúbrica y datos de acuerdo entre jueces. Un ítem de elección múltiple tiene enunciado, clave y distractores, y un buen distractor recoge un error real. El formato se elige a partir de la inferencia que se quiere hacer.",
    v: [
      "Ítem=Cada unidad de un test ante la que se pide una respuesta que después se puntúa",
      "Respuesta seleccionada=Formato en el que se elige entre opciones ya dadas",
      "Respuesta construida=Formato en el que la persona elabora lo que contesta, como un ensayo",
      "Rúbrica=Guía que describe qué se exige para conceder cada puntuación",
      "Enunciado=Parte del ítem de elección múltiple que plantea el problema",
      "Clave=Opción correcta de un ítem de elección múltiple",
      "Distractor=Opción incorrecta y plausible que recoge un error real",
      "Emparejamiento=Formato que pide relacionar los elementos de dos listas"
    ],
    g: [
      "En la respuesta construida, la principal fuente de error añadida son las diferencias entre ___.|correctores|opciones|enunciados",
      "Con respuesta seleccionada, la mayor parte del trabajo está en la ___ de los ítems.|redacción|corrección|aplicación",
      "La cobertura del contenido suele ser más ___ con ítems de respuesta seleccionada.|amplia|reducida|irregular",
      "Los ítems de ordenación pertenecen a la familia de respuesta ___.|seleccionada|construida|ipsativa",
      "Para saber si alguien argumenta bien conviene un formato de respuesta ___.|construida|seleccionada|dicotómica"
    ],
    tf: [
      "Los ítems de elección múltiple solo pueden medir memoria.|F|Un ítem con un caso nuevo exige comprender y aplicar. Lo que no comprueban es si se sabe generar una respuesta propia.",
      "Los distractores más elegidos informan de qué contenidos hay que volver a explicar.|V",
      "Acotar la tarea de una pregunta abierta facilita su corrección.|V",
      "En la respuesta construida, la principal amenaza a la precisión es el acierto al azar.|F|Ese es el problema de la seleccionada. En la construida pesan las diferencias entre correctores."
    ],
    q: [
      "Una autoescuela quiere saber si sus alumnos conducen bien en ciudad. ¿Qué formato se ajusta mejor a esa inferencia?|Una prueba práctica con rúbrica|Un test de elección múltiple amplio|Un emparejamiento de señales y normas|El formato se elige según la inferencia: conocer las normas se comprueba con preguntas cerradas, y la destreza, observándola.",
      "Dos docentes ponen notas muy distintas a los mismos ensayos. ¿Qué falta con más probabilidad?|Una rúbrica compartida|Un enunciado más abierto|Un mayor número de opciones|Sin rúbrica ni acuerdo entre jueces, la nota depende tanto del corrector como del examen.",
      "¿Qué característica define a un buen distractor?|Recoge un error frecuente|Es claramente absurdo|Es más breve que la clave|Un buen distractor es un error que alguien comete de verdad, y por eso aporta información.",
      "¿Qué ventaja tiene la respuesta seleccionada frente a la construida?|Cubre más contenido en poco tiempo|Hace muy improbable acertar por azar|Comprueba si se organiza una idea propia|Permite muchos ítems en poco tiempo. Las otras dos son ventajas de la respuesta construida."
    ],
    inc: [
      "Sobre los formatos de respuesta|La respuesta construida se corrige rápido y sin rúbrica|El formato verdadero o falso es de respuesta seleccionada|Pueden combinarse preguntas cerradas y una tarea abierta|La corrección de la respuesta construida es lenta y necesita una rúbrica y datos de acuerdo entre jueces."
    ],
    seq: [],
    cls: [
      "Familia de respuesta|Seleccionada: verdadero o falso; emparejamiento; ordenación|Construida: ensayo; demostración práctica; entrevista simulada"
    ] },
  { t: "Likert, Osgood, Guttman y Thurstone: medir actitudes",
    tip: "Las cuatro escalas clásicas se distinguen por cómo se construyen y qué piden. Likert suma grados de acuerdo, Osgood sitúa un concepto entre adjetivos opuestos, Guttman ordena ítems de forma acumulativa y Thurstone asigna valores de escala mediante jueces. En Likert, la escala es el conjunto de ítems sumados. Cada ítem es ordinal, y tratar la suma como aproximadamente de intervalo es una convención útil, no una propiedad demostrada.",
    v: [
      "Escala de Likert=Suma de ítems en los que se indica el grado de acuerdo",
      "Diferencial semántico=Valoración de un concepto entre adjetivos opuestos, normalmente en siete posiciones",
      "Escala de Guttman=Escala acumulativa en la que aceptar lo más intenso implica aceptar lo más suave",
      "Intervalos aparentes=Método de Thurstone en el que unos jueces clasifican las afirmaciones",
      "Valor de escala=Número asignado a cada afirmación a partir de los juicios de los jueces",
      "Significado connotativo=Lo que un concepto evoca, captado por la técnica de Osgood",
      "Potencia=Dimensión de Osgood representada por el par fuerte-débil",
      "Ítem de tipo Likert=Pregunta con categorías graduadas que no mide acuerdo, sino frecuencia, por ejemplo"
    ],
    g: [
      "En el diferencial semántico, el par activo-pasivo corresponde a la dimensión de ___.|actividad|potencia|evaluación",
      "En el método de Thurstone, los ___ clasifican las afirmaciones sin decir si están de acuerdo.|jueces|participantes|entrevistadores",
      "Cada ítem de una escala de Likert proporciona una medida de nivel ___.|ordinal|nominal|de razón",
      "En la escala de Guttman, los ítems se ordenan por su ___.|intensidad|fiabilidad|frecuencia",
      "En la escala de Likert se escalan las ___.|personas|afirmaciones|connotaciones"
    ],
    tf: [
      "En una escala de Guttman perfecta, saber cuántas afirmaciones acepta alguien permite saber cuáles.|V",
      "Los jueces de Thurstone indican su grado de acuerdo personal con cada afirmación.|F|Clasifican las afirmaciones según lo favorables que son a la actitud, sin decir si ellos están de acuerdo.",
      "Una pregunta aislada con cinco categorías de acuerdo constituye ya una escala de Likert.|F|La escala es el conjunto de ítems sumados, no cada ítem suelto.",
      "Con cinco o más categorías y poca asimetría, suele ser aceptable tratar los ítems como continuos.|V"
    ],
    q: [
      "Un equipo pide valorar la palabra «hospital» en pares como frío-cálido y fuerte-débil, con siete posiciones. ¿Qué técnica usa?|El diferencial semántico|La escala de Likert|Los intervalos aparentes|Situar un concepto entre adjetivos opuestos es el diferencial semántico de Osgood.",
      "Quien acepta «Donaría un riñón» acepta también «Donaría sangre» y «La donación me parece bien». ¿Qué propiedad muestra esta escala?|Es acumulativa|Es ipsativa|Es bipolar|Aceptar un ítem intenso implica aceptar los más suaves: es la propiedad de la escala de Guttman.",
      "En el método de Thurstone, ¿qué se escala mediante los juicios previos de un grupo?|Los estímulos|Las personas|Las categorías de acuerdo|Los jueces dan un valor de escala a cada afirmación, es decir, a los estímulos.",
      "¿Qué dimensiones principales encontraron Osgood y sus colaboradores?|Evaluación, potencia y actividad|Acuerdo, intensidad y frecuencia|Evaluación, intensidad y acuerdo|Corresponden a pares como bueno-malo, fuerte-débil y activo-pasivo."
    ],
    inc: [
      "Sobre la escala de Likert|Está demostrado que su suma es de intervalo|Los ítems contrarios se invierten antes de sumar|Suele ofrecer cinco categorías de acuerdo|Tratar la suma como aproximadamente de intervalo es una convención útil, no una propiedad demostrada."
    ],
    seq: [
      "Método de los intervalos aparentes|Los jueces clasifican las afirmaciones>Se asigna un valor de escala a cada una>Se eliminan las que generan mucho desacuerdo>Las personas evaluadas marcan las que comparten>Se resumen los valores de las aceptadas"
    ],
    cls: [
      "Autor de la escala|Likert: grado de acuerdo; suma de ítems|Guttman: orden por intensidad; patrón acumulativo|Thurstone: jueces; valor de escala"
    ] },
  { t: "Reglas de redacción y número de opciones",
    tip: "Cada ítem debe plantear una sola idea, con lenguaje directo y sin negaciones innecesarias. En elección múltiple, el enunciado es completo, las opciones se parecen en longitud y estructura, y no hay pistas. Rodriguez (2005) concluyó que tres opciones suelen bastar, porque solo ayudan los distractores que alguien elige. En los ítems de actitud, entre 4 y 7 categorías suele funcionar bien, sin un óptimo universal.",
    v: [
      "Ítem doble=Pregunta que plantea dos ideas a la vez, como «Duermo mal y estoy triste»",
      "Doble negación=Defecto que obliga a descifrar la frase, como «No creo que no deba ir»",
      "Pista gramatical=Señal de la forma que delata la clave, como una concordancia de género",
      "Distractor funcional=Opción incorrecta que de verdad atrae a quien no sabe",
      "Rodriguez (2005)=Revisión que concluyó que tres opciones suelen bastar",
      "Punto central=Categoría intermedia que expresa neutralidad o sirve de refugio",
      "Enunciado completo=Permite a quien sabe dar la respuesta antes de leer las opciones",
      "Haladyna y colaboradores=Autores de recomendaciones de redacción de ítems publicadas en 2002"
    ],
    g: [
      "Con tres opciones que funcionan, la probabilidad de acertar a ciegas es del ___.|33 %|25 %|20 %",
      "La posición de la clave debe repartirse de forma ___.|equilibrada|alfabética|ascendente",
      "En los ítems de actitud suele funcionar bien un número de categorías entre ___.|4 y 7|2 y 3|8 y 11",
      "La opción correcta suele delatarse por ser la más ___.|larga|breve|ambigua",
      "Preguntar por los días de ejercicio de la semana pasada mejora la ___ del ítem frente a preguntar si se hace «con frecuencia».|precisión|deseabilidad|neutralidad"
    ],
    tf: [
      "Añadir una cuarta opción que nadie elige reduce de verdad el acierto por azar.|F|Si nadie la elige, el ítem sigue teniendo tres opciones reales y una línea más que leer.",
      "Con cuatro distractores de buena calidad, es legítimo usar un ítem de cinco opciones.|V",
      "Cumplir las reglas de redacción garantiza que el ítem funcione.|F|Solo reduce los fallos previsibles. La comprobación llega con el piloto y el análisis de ítems.",
      "El uso del punto central en las escalas de actitud sigue siendo objeto de debate.|V"
    ],
    q: [
      "Un cuestionario incluye «Mi jefa es justa y me escucha». ¿Qué defecto tiene el ítem?|Plantea dos ideas a la vez|Contiene una negación doble|Ofrece una pista gramatical|Es un ítem doble: la jefa puede ser justa y no escuchar, y no se sabría qué contestar.",
      "¿Qué ventaja tiene pasar de cinco a tres opciones si los distractores retirados no funcionaban?|Caben más ítems en el mismo tiempo|Baja la probabilidad teórica de azar|Se vuelve innecesario el piloto|Se lee menos por pregunta y se cubre más contenido, sin deterioro relevante de las puntuaciones.",
      "Un ítem termina en «una» y solo una de sus opciones está en femenino. ¿Qué regla incumple?|Evitar pistas gramaticales|Plantear una sola idea|Equilibrar la posición de la clave|El artículo delata la opción que concuerda, y se puede acertar sin saber.",
      "¿Qué supone el cálculo del 25 % de acierto al azar con cuatro opciones?|Que todos los distractores atraen|Que la clave cambia de posición|Que el enunciado es muy difícil|El cálculo solo vale si todos los distractores funcionan, es decir, si atraen a quien no sabe."
    ],
    inc: [
      "Sobre la redacción de ítems de elección múltiple|Conviene incluir «ninguna de las anteriores»|Los distractores deben recoger errores reales|Las opciones deben tener longitud parecida|Se recomienda evitar «todas las anteriores» y «ninguna de las anteriores»."
    ],
    seq: [],
    cls: [
      "Calidad de la redacción|Recomendable: una sola idea; lenguaje directo; distractores plausibles|Desaconsejable: doble negación; opción absurda; «todas las anteriores»"
    ] },
  { t: "Aquiescencia, deseabilidad social y otros sesgos de respuesta",
    tip: "Los sesgos de respuesta son tendencias a contestar de cierta manera por razones ajenas al contenido, e introducen varianza irrelevante para el constructo. La aquiescencia es estar de acuerdo con todo, y la deseabilidad social, dar una imagen favorable. La elección forzosa limita la deseabilidad, pero no la elimina, y suele dar puntuaciones ipsativas. Los ítems inversos frenan la aquiescencia, aunque pueden bajar la fiabilidad y crear factores de método.",
    v: [
      "Aquiescencia=Tendencia a mostrarse de acuerdo sea cual sea el contenido",
      "Deseabilidad social=Tendencia a dar una imagen favorable de uno mismo, no siempre consciente",
      "Tendencia central=Refugiarse en el punto medio de la escala",
      "Simulación=Fingir o exagerar problemas, por ejemplo para lograr una indemnización",
      "Disimulación=Ocultar o minimizar problemas, por ejemplo en un proceso de selección",
      "Puntuación ipsativa=Compara rasgos dentro de una persona, no entre personas",
      "Elección forzosa=Formato que pide elegir entre frases igual de atractivas",
      "Factor de método=Agrupación artificial de ítems por su redacción y no por su contenido"
    ],
    g: [
      "En una escala de 1 a 5, una respuesta de 4 en un ítem inverso se recodifica como ___.|2|1|3",
      "Contestar con la misma opción en toda la página y en muy poco tiempo indica ___.|descuido|aquiescencia|disimulación",
      "Los sesgos de respuesta introducen varianza ___ para el constructo.|irrelevante|verdadera|específica",
      "Suárez-Álvarez et al. (2018) hallaron que mezclar ítems directos e inversos ___ la fiabilidad.|empeoraba|mejoraba|mantenía",
      "Quien oculta sus síntomas para conseguir un empleo muestra ___.|disimulación|simulación|aquiescencia"
    ],
    tf: [
      "La deseabilidad social puede darse sin intención de mentir.|V",
      "Las puntuaciones ipsativas permiten comparar directamente a unas personas con otras.|F|Indican qué rasgo predomina dentro de una persona. Comparar entre personas exige modelos específicos.",
      "Para redactar un ítem inverso es mejor usar palabras propias que añadir un «no».|V",
      "La elección forzosa elimina por completo la deseabilidad social.|F|La limita, porque no se puede quedar bien en todo, pero no la elimina."
    ],
    q: [
      "Una persona marca «de acuerdo» en «Soy puntual» y en «Suelo llegar tarde». ¿Qué sesgo es más probable?|Aquiescencia|Deseabilidad social|Tendencia central|Acepta afirmaciones opuestas sin atender al contenido. Quien busca quedar bien rechazaría la segunda.",
      "¿Cómo debe interpretarse una puntuación alta en una escala de deseabilidad social?|Con prudencia, sin concluir que miente|Como prueba de falseamiento deliberado|Como señal de aquiescencia extrema|Quizá describe a una persona que de verdad cumple las normas.",
      "¿Para qué se mezclan ítems directos e inversos en un cuestionario?|Para contrarrestar la aquiescencia|Para elevar la consistencia interna|Para obtener puntuaciones ipsativas|Quien dice que sí a todo obtiene una puntuación media. El coste es que puede bajar la fiabilidad.",
      "En un cuestionario, casi todas las respuestas son unos y cincos. ¿De qué sesgo se trata?|De respuestas extremas|De tendencia central|De deseabilidad social|Se usan sobre todo los polos de la escala. La tendencia central es justo lo contrario."
    ],
    inc: [
      "Sobre los ítems inversos|Si están bien redactados, no hace falta recodificarlos|Pueden agruparse por su redacción y no por su contenido|Su inclusión en los cuestionarios sigue en debate|Siempre hay que recodificarlos antes de sumar. Si no, se mezclan puntuaciones de sentido opuesto."
    ],
    seq: [],
    cls: [
      "Sesgo de respuesta|Aquiescencia: decir que sí a todo; acuerdo con afirmaciones opuestas|Deseabilidad social: querer quedar bien; afirmar «Nunca he mentido»|Descuido: contestar sin leer; tiempos muy breves"
    ] }
] },
{ n: 6, t: "El modelo de Spearman: verdad más error", cap: 3, pir: "alta", mods: [
  { t: "X = V + E: qué supone la ecuación",
    tip: "La teoría clásica descompone la puntuación observada en una parte verdadera y un error aleatorio. La puntuación verdadera es la media esperada en ese test concreto, no el nivel real del atributo. De los supuestos se deduce que la media de los errores es 0 y que la varianza observada es la suma de la verdadera y la de error. El error sistemático queda dentro de V y daña la validez, no la fiabilidad.",
    v: [
      "Puntuación observada (X)=La que se obtiene en el test y lo único que vemos",
      "Puntuación verdadera (V)=Media esperada de una persona en infinitas aplicaciones del mismo test",
      "Error de medida (E)=Diferencia aleatoria entre lo observado y lo verdadero",
      "Error sistemático=Desviación constante que queda dentro de V y afecta a la validez",
      "Fiabilidad=Precisión o consistencia de las puntuaciones",
      "Fuente interna de error=Procede del propio instrumento, como las preguntas ambiguas",
      "Fuente externa de error=Procede de la situación o la persona, como el cansancio",
      "Covarianza entre X y V=Según el modelo, coincide con la varianza verdadera"
    ],
    g: [
      "Del modelo clásico se deduce que la media de los errores es ___.|0|1|V",
      "Los errores de medida ___ con las puntuaciones verdaderas.|no correlacionan|correlacionan de forma positiva|correlacionan de forma negativa",
      "Si la varianza verdadera es 36 y la de error 12, la varianza observada es ___.|48|24|432",
      "Un reloj que adelanta siempre cinco minutos ilustra el error ___.|sistemático|aleatorio|muestral",
      "La teoría clásica de los test parte de los trabajos de ___ a comienzos del siglo XX.|Spearman|Cronbach|Jöreskog"
    ],
    tf: [
      "La puntuación verdadera es el nivel real de la persona en el atributo, sea cual sea el test.|F|Es su puntuación media esperada en ese test concreto y no equivale al atributo psicológico.",
      "Un error sistemático puede pasar inadvertido al estudiar la fiabilidad.|V",
      "Según el modelo, los errores de dos aplicaciones distintas no correlacionan entre sí.|V",
      "La ecuación del modelo puede comprobarse directamente en los datos de una persona.|F|V y E no se observan por separado: hay una ecuación y dos incógnitas. Se contrastan las consecuencias."
    ],
    q: [
      "Por un fallo de corrección, todas las personas reciben tres puntos de más. Según el modelo clásico, ¿qué ocurre?|El error queda en V y la fiabilidad no baja|El error queda en E y la fiabilidad disminuye|El error se anula y la validez no se ve afectada|Es un error sistemático: desplaza la media, pero no cambia las varianzas. El daño es para la validez.",
      "¿Cuál de estos ejemplos es un error aleatorio?|Acertar una pregunta por azar|Unas instrucciones que sesgan a todos|Un cronómetro que siempre atrasa|El acierto por azar queda en E. Los otros dos actúan de forma regular y quedan en V.",
      "Una persona obtiene 34 puntos y su puntuación verdadera fuera de 37. ¿Cuál sería su error de medida?|−3|3|71|El error es la observada menos la verdadera: 34 − 37. Es negativo, como el que produce un despiste.",
      "¿Qué se deduce de los supuestos del modelo sobre las medias de un grupo?|Las de X y V coinciden|La de X supera a la de V|La de E coincide con la de V|Como la media de los errores es 0, la media observada y la verdadera son iguales."
    ],
    inc: [
      "Sobre el modelo clásico|Quien tiene una V alta recibe errores mayores|La varianza observada suma la verdadera y la de error|Una muestra escasa de ítems es una fuente interna de error|Los errores no correlacionan con las puntuaciones verdaderas: una V alta no conlleva errores mayores."
    ],
    seq: [],
    cls: [
      "Tipo de error|Aleatorio: un ruido; un despiste; queda en E; perjudica la fiabilidad|Sistemático: instrucciones que empujan a decir que sí; queda en V; perjudica la validez"
    ] },
  { t: "De los test paralelos a los congenéricos",
    tip: "Hay cuatro grados de equivalencia, de más a menos exigente: paralelos, tau-equivalentes, esencialmente tau-equivalentes y congenéricos. Los paralelos comparten puntuación verdadera y varianza de error. Cada modelo incluye al anterior como caso particular. Cada método de fiabilidad presupone uno: la correlación entre formas exige paralelismo, alfa pide equivalencia tau esencial y omega se conforma con ítems congenéricos.",
    v: [
      "Test paralelos=Iguales puntuaciones verdaderas e igual varianza de error",
      "Test tau-equivalentes=Iguales puntuaciones verdaderas y varianza de error que puede diferir",
      "Esencialmente tau-equivalentes=Sus puntuaciones verdaderas difieren en una constante",
      "Test congenéricos=Sus puntuaciones verdaderas se relacionan de forma lineal",
      "Tau=Letra griega con la que muchos textos designan la puntuación verdadera",
      "Jöreskog (1971)=Autor al que se asocia el modelo más general de equivalencia",
      "Huellas del paralelismo=Medias, varianzas y correlaciones iguales en la población",
      "Intercambiabilidad=Da igual cuál de los dos test se aplique, por ser paralelos"
    ],
    g: [
      "El coeficiente alfa pide que los ítems sean, como mínimo, ___.|esencialmente tau-equivalentes|estrictamente paralelos|estrictamente tau-equivalentes",
      "El coeficiente omega se conforma con que los ítems sean ___.|congenéricos|tau-equivalentes|paralelos",
      "El modelo de equivalencia más restrictivo es el de los test ___.|paralelos|congenéricos|tau-equivalentes",
      "En los test tau-equivalentes, las medias observadas en la población son ___.|iguales|distintas|nulas",
      "En la práctica, el modelo que suele resultar más realista para los ítems de un cuestionario es el ___.|congenérico|paralelo|tau-equivalente"
    ],
    tf: [
      "Todos los test paralelos son congenéricos.|V",
      "Dos test con medias poblacionales distintas pueden ser paralelos si tienen la misma varianza.|F|Los paralelos comparten puntuación verdadera, así que sus medias en la población deben ser iguales.",
      "Los test tau-equivalentes tienen siempre la misma varianza de error.|F|Comparten la puntuación verdadera, pero la varianza de error puede diferir. Igualarla es propio de los paralelos.",
      "En los test esencialmente tau-equivalentes, la covarianza entre cualquier par de medidas es la misma.|V"
    ],
    q: [
      "Las versiones A y B de un test tienen media 25 y DT 5. La versión C tiene media 22 y DT 5. ¿Qué puede afirmarse de C?|No puede ser paralela a A y B|No puede ser congenérica con A y B|Es paralela, porque tiene su misma DT|Su media es menor, lo que descarta el paralelismo, pero podría ser esencialmente tau-equivalente.",
      "Dos test dan la misma puntuación verdadera a cada persona, pero uno es más preciso. ¿Qué son?|Tau-equivalentes, no paralelos|Paralelos, no tau-equivalentes|Congenéricos, no tau-equivalentes|Comparten V, pero el paralelismo exige además la misma varianza de error.",
      "¿Qué distingue a los test congenéricos de los esencialmente tau-equivalentes?|La unidad de medida puede diferir|La varianza de error puede diferir|Las medias observadas pueden diferir|Los congenéricos se relacionan linealmente: pueden cambiar la constante y la unidad. Lo demás es común a ambos.",
      "Un test resulta tres puntos más fácil que otro para todas las personas. ¿Cuál es el modelo más restrictivo que pueden cumplir?|Equivalencia tau esencial|Equivalencia tau estricta|Paralelismo entre los test|Sus puntuaciones verdaderas difieren en una constante igual para todos."
    ],
    inc: [
      "Sobre los grados de equivalencia|Todos los test congenéricos son también paralelos|Cada método de fiabilidad presupone un grado|Los test paralelos son intercambiables|Es al revés: los paralelos son un caso particular de los congenéricos."
    ],
    seq: [
      "Grados de equivalencia, de más a menos exigente|Paralelos>Tau-equivalentes>Esencialmente tau-equivalentes>Congenéricos"
    ],
    cls: [
      "Relación entre las puntuaciones verdaderas|Iguales: paralelos; tau-equivalentes|Difieren en una constante: esencialmente tau-equivalentes|Relación lineal: congenéricos"
    ] },
  { t: "Coeficiente e índice: dos números que se confunden",
    tip: "El coeficiente de fiabilidad es la proporción de varianza observada que es verdadera y equivale a la correlación entre dos formas paralelas, así que no se eleva al cuadrado. El índice es la correlación entre las puntuaciones observadas y las verdaderas, y se obtiene con la raíz cuadrada del coeficiente. Nunca es menor que él y marca el techo de la correlación con un criterio. Ambos describen las puntuaciones de un grupo, no una cualidad fija del test.",
    v: [
      "Coeficiente de fiabilidad=Proporción de la varianza observada que es varianza verdadera",
      "Índice de fiabilidad=Correlación entre las puntuaciones observadas y las verdaderas",
      "ρXX′=Símbolo de la correlación entre dos formas paralelas",
      "ρXV=Símbolo de la correlación entre lo observado y lo verdadero",
      "Coeficiente de valor 0=Todas las diferencias observadas se deben al error",
      "Coeficiente de valor 1=Las puntuaciones observadas no contienen error",
      "Techo de la validez=El índice de fiabilidad, máximo de la correlación con un criterio",
      "Coeficiente al cuadrado=Parte de la varianza de una forma predecible con la otra"
    ],
    g: [
      "El índice de fiabilidad es la ___ del coeficiente de fiabilidad.|raíz cuadrada|mitad exacta|potencia cuadrada",
      "Si el coeficiente de fiabilidad es 0,49, el índice es ___.|0,70|0,24|0,51",
      "Con una varianza observada de 50 y una de error de 10, el coeficiente de fiabilidad es ___.|0,80|0,20|0,89",
      "Un coeficiente de fiabilidad de 0,90 indica que el ___ de la varianza observada es verdadera.|90 %|81 %|95 %",
      "Si el mismo test se aplica a un grupo de personas muy parecidas, el coeficiente de fiabilidad ___.|baja|sube|se mantiene"
    ],
    tf: [
      "El coeficiente de fiabilidad debe elevarse al cuadrado para obtener la proporción de varianza verdadera.|F|Ya es una proporción de varianza: 0,81 significa un 81 % de varianza verdadera, no un 66 %.",
      "El índice y el coeficiente de fiabilidad solo coinciden cuando valen 0 o 1.|V",
      "La fiabilidad es una cualidad fija del cuestionario, sea cual sea el grupo evaluado.|F|Describe las puntuaciones de un grupo en unas condiciones. Si cambia el grupo, puede cambiar el valor.",
      "La covarianza entre dos formas paralelas equivale a la varianza verdadera.|V"
    ],
    q: [
      "El coeficiente de fiabilidad de un test es 0,64. ¿Qué correlación máxima puede alcanzar con un criterio?|0,80|0,64|0,41|El techo es el índice de fiabilidad, la raíz de 0,64. El 0,41 resulta de elevar el coeficiente al cuadrado.",
      "Un manual informa de un índice de fiabilidad de 0,90. ¿Qué proporción de la varianza observada es verdadera?|81 %|90 %|95 %|El índice se eleva al cuadrado para obtener el coeficiente, 0,81. Leer 90 % confunde el índice con el coeficiente.",
      "¿Cómo conviene redactar un dato de fiabilidad en un informe?|Las puntuaciones tuvieron 0,85 en esta muestra|El test tiene una fiabilidad propia de 0,85|El cuestionario es fiable al 85 % en general|La fiabilidad es de las puntuaciones en un grupo y unas condiciones, no del test.",
      "¿Por qué el índice no puede ser menor que el coeficiente?|Porque la V no añade error propio|Porque usa una muestra más amplia|Porque corrige la longitud del test|X se parece más a su V, que no lleva error, que a otra puntuación observada, que añade el suyo."
    ],
    inc: [
      "Sobre el coeficiente y el índice de fiabilidad|El índice correlaciona dos formas paralelas|El coeficiente puede variar entre 0 y 1|El coeficiente es el cuadrado del índice|La correlación entre formas paralelas es el coeficiente. El índice correlaciona lo observado con lo verdadero."
    ],
    seq: [],
    cls: [
      "Coeficiente o índice|Coeficiente de fiabilidad: proporción de varianza verdadera; correlación entre formas paralelas|Índice de fiabilidad: correlación con la puntuación verdadera; techo de la correlación con un criterio"
    ] },
  { t: "El error típico de medida",
    tip: "El error típico de medida es la desviación típica de los errores y se expresa en puntos del test. Se obtiene multiplicando la DT por la raíz de uno menos la fiabilidad. El coeficiente sirve para comparar instrumentos, y el error típico, para interpretar a una persona. No debe confundirse con los errores de estimación, de sustitución y de predicción. La teoría clásica asigna un único error típico a todas las personas, lo que es poco realista.",
    v: [
      "Error típico de medida=Desviación típica de los errores, en las unidades del test",
      "Error de estimación de V=Diferencia entre la verdadera y la estimada por regresión",
      "Error de sustitución=Diferencia entre las puntuaciones de dos formas paralelas",
      "Error de predicción=Diferencia entre una forma paralela y su pronóstico a partir de la otra",
      "Fiabilidad 1=Caso extremo en el que el error típico de medida vale 0",
      "Fiabilidad 0=Caso extremo en el que el error típico iguala a la DT observada",
      "Banda de ±1,96 σE=Recoge alrededor del 95 % de las observadas si el error es normal",
      "Error único para todos=Simplificación de la teoría clásica que resuelve la teoría de respuesta al ítem"
    ],
    g: [
      "Con DT 10 y fiabilidad 0,91, el error típico de medida es de ___ puntos.|3|0,9|9,1",
      "Con errores normales, cerca del ___ de las puntuaciones observadas cae a menos de un error típico de V.|68 %|95 %|50 %",
      "El error típico de sustitución se obtiene multiplicando el de medida por ___.|√2|2|1,96",
      "Para comparar la precisión de dos test con escalas distintas conviene usar el ___.|coeficiente de fiabilidad|error típico de medida|error típico de sustitución",
      "Con una DT fija, el error típico de medida ___ al aumentar la fiabilidad.|disminuye|aumenta|no cambia"
    ],
    tf: [
      "Con una fiabilidad de 0,91 y DT 15, el error típico de medida es de 4,5 puntos.|V",
      "El error típico de estimación de V es mayor que el error típico de medida.|F|Es menor o igual: se obtiene multiplicando el de medida por el índice de fiabilidad, que no pasa de 1.",
      "Si un test tiene un error típico de 3 puntos y otro de 5, el primero es siempre más preciso.|F|Depende de la escala: 3 puntos son pocos si la DT es 15 y muchos si la DT es 5.",
      "La teoría de respuesta al ítem admite un error distinto para cada nivel del rasgo.|V"
    ],
    q: [
      "Un test tiene DT 20 y fiabilidad 0,75. ¿Cuál es su error típico de medida?|10 puntos|5 puntos|15 puntos|20 × √0,25 da 10. Quien responde 5 olvida la raíz, y quien responde 15 multiplica la DT por la fiabilidad.",
      "Dos personas obtienen 108 y 111 en una escala con DT 15 y fiabilidad 0,91. ¿Qué conclusión es prudente?|No pueden considerarse distintas sin más|La segunda es claramente superior a la primera|Son iguales, porque la fiabilidad es muy alta|El error típico es de 4,5 puntos, mayor que la diferencia de 3. Tampoco se demuestra que sean iguales.",
      "Se quiere describir la diferencia entre dos formas paralelas aplicadas a una persona. ¿Qué error típico corresponde?|El de sustitución|El de medida|El de estimación|Compara dos puntuaciones observadas, cada una con su error, y por eso es mayor que el de medida.",
      "Con DT 15 y fiabilidad 0,91, ¿cuál de estos errores típicos es el menor?|El de estimación de V|El de sustitución|El de predicción|Vale 4,29, frente a 6,36 y 6,22. Los dos últimos implican dos puntuaciones observadas."
    ],
    inc: [
      "Sobre el error típico de medida|No tiene unidades, igual que el coeficiente|Vale 0 cuando la fiabilidad es perfecta|Sirve para interpretar la puntuación de una persona|Se expresa en las unidades del test. El que no tiene unidades es el coeficiente de fiabilidad."
    ],
    seq: [
      "Cálculo del error típico de medida|Obtener la DT y la fiabilidad>Restar la fiabilidad a 1>Extraer la raíz cuadrada>Multiplicar por la DT"
    ],
    cls: [
      "Qué compara cada error|Con la puntuación verdadera: error de medida; error de estimación|Entre dos formas paralelas: error de sustitución; error de predicción"
    ] }
] },
{ n: 7, t: "Comprobar la precisión: repetir, comparar y partir", cap: 3, pir: "alta", mods: [
  { t: "Dos formas del mismo test",
    tip: "El método de las formas paralelas correlaciona dos versiones del test aplicadas a las mismas personas y da el coeficiente de equivalencia, que recoge el error de muestreo de contenido. Es el más fiel a la teoría, pero es costoso. Si la segunda forma se aplica semanas después, se suma el error debido al tiempo y se obtiene el coeficiente de equivalencia y estabilidad. No hay una única fiabilidad: el método debe corresponder al uso previsto.",
    v: [
      "Coeficiente de equivalencia=Correlación entre dos formas paralelas, sensible al error de contenido",
      "Equivalencia y estabilidad=Correlación entre dos formas aplicadas con semanas de separación",
      "Error de contenido=Parte de la puntuación debida a que toquen unas preguntas y no otras",
      "Contrabalanceo=La mitad del grupo empieza por la forma A y la otra mitad, por la B",
      "Error de tiempo=El que depende del día en que se mide",
      "Error de los jueces=El que depende de quién puntúa",
      "Consistencia interna=Indica si las partes del test van en la misma dirección",
      "Uso previsto=Criterio para elegir el método de estimación de la fiabilidad"
    ],
    g: [
      "Las dos formas se redactan a partir de la misma tabla de ___.|especificaciones|equivalencias|baremos",
      "Si las formas no son realmente paralelas, la correlación suele ___ la fiabilidad.|infraestimar|sobrestimar|igualar",
      "El coeficiente que suele dar el valor más bajo es el de ___.|equivalencia y estabilidad|consistencia interna|equivalencia",
      "Para estudiar varias fuentes de error en un mismo análisis existe la teoría de la ___.|generalizabilidad|respuesta al ítem|detección de señales",
      "Si una redacción la corrigen personas distintas, importa sobre todo el acuerdo entre ___.|jueces|formas|mitades"
    ],
    tf: [
      "Las formas paralelas reducen el efecto de la memoria respecto a repetir el mismo test.|V",
      "Las formas paralelas aplicadas en la misma sesión informan de la estabilidad temporal.|F|Recogen el error de contenido. Para sumar el del tiempo hay que aplicar la segunda forma en diferido.",
      "Un manual que solo ofrece un alfa deja sin responder varias preguntas sobre la precisión.|V",
      "Disponer de dos formas paralelas es habitual, porque resulta barato construirlas.|F|Construir dos formas casi idénticas es muy costoso, y por eso pocos test las tienen."
    ],
    q: [
      "Un grupo responde a la forma A y, seis semanas después, a la forma B. ¿Qué error recoge la correlación?|El de contenido y el de tiempo|El de tiempo, pero no el de contenido|El de contenido, pero no el de tiempo|Cambian las preguntas y la ocasión: es un coeficiente de equivalencia y estabilidad.",
      "Un test de aptitudes se usará para predecir el rendimiento dentro de un año. ¿Qué coeficiente interesa especialmente?|El de estabilidad|El de equivalencia|El de consistencia interna|El método debe corresponder al uso previsto, y aquí importa que el orden se mantenga en el tiempo.",
      "¿Por qué se contrabalancea el orden de las dos formas?|Para repartir la práctica y el cansancio|Para reducir el error de muestreo de ítems|Para que las dos formas tengan igual varianza|Así el cansancio o la práctica no favorecen siempre a la misma forma.",
      "¿A qué pregunta responde el coeficiente de equivalencia?|¿Saldría lo mismo con otras preguntas?|¿Saldría lo mismo con otro evaluador?|¿Saldría lo mismo en otro momento?|Recoge el error de contenido. Las otras preguntas corresponden al acuerdo entre jueces y a la estabilidad."
    ],
    inc: [
      "Sobre la estimación de la fiabilidad|Existe un coeficiente que es la verdadera fiabilidad del test|Cada procedimiento considera error cosas distintas|Las formas paralelas son el método más fiel a la teoría|No hay una única fiabilidad, sino estimaciones que recogen fuentes de error distintas."
    ],
    seq: [
      "Método de las formas paralelas|Redactar A y B con la misma tabla de especificaciones>Aplicarlas al mismo grupo contrabalanceando el orden>Comprobar que medias y varianzas son similares>Calcular la correlación"
    ],
    cls: [
      "Fuente de error que recoge|Contenido: formas paralelas en la misma sesión; dos mitades; alfa|Tiempo: test-retest; coeficiente de estabilidad|Evaluador: kappa; acuerdo entre jueces"
    ] },
  { t: "Repetir la medida: el test-retest",
    tip: "El test-retest correlaciona dos aplicaciones del mismo test a las mismas personas y da el coeficiente de estabilidad, que recoge el error debido al tiempo. Con un intervalo corto, la memoria infla la correlación, y con uno largo, el cambio real la baja. Conviene a rasgos estables, no a estados, y siempre hay que indicar el intervalo. Atiende al orden de las personas, no a la igualdad de sus puntuaciones.",
    v: [
      "Coeficiente de estabilidad=Correlación entre dos aplicaciones del mismo test a las mismas personas",
      "Efecto de la memoria=Repetir respuestas recordadas, lo que infla la correlación",
      "Efecto de la práctica=Mejora desigual que altera el orden y suele bajar la correlación",
      "Cambio real=Maduración, estudio o tratamiento que baja la correlación en un test preciso",
      "Rasgo=Característica duradera, como la extraversión, adecuada para el test-retest",
      "Estado=Característica pasajera, como el ánimo de esta mañana",
      "Intervalo entre aplicaciones=Dato sin el cual el coeficiente del test-retest queda incompleto",
      "Orden relativo=Aquello a lo que atiende Pearson, junto con las distancias entre personas"
    ],
    g: [
      "Un intervalo demasiado corto entre aplicaciones tiende a ___ la correlación.|inflar|reducir|anular",
      "El método test-retest es poco adecuado para medir ___.|estados|rasgos|aptitudes",
      "Si todas las personas suben cinco puntos en la segunda aplicación, la correlación de Pearson es ___.|1|0|0,5",
      "Que se recuerden las respuestas incumple el supuesto de que los errores no ___ entre sí.|correlacionan|se compensan|se anulan",
      "Según la EFPA (2025), un test-retest se considera excelente a partir de ___.|0,80|0,70|0,90"
    ],
    tf: [
      "Un test con alta consistencia interna es necesariamente estable en el tiempo.|F|Miran errores distintos: una escala de estado de ánimo puede ser muy consistente y poco estable.",
      "Un cuestionario puede ser estable aunque sus ítems correlacionen poco entre sí.|V",
      "El intervalo adecuado para un test-retest es el mismo para todos los test.|F|Depende de la edad, del constructo y del uso. No existe un intervalo válido para todos los casos.",
      "Una estabilidad muy alta en un cuestionario de estado puede resultar sospechosa.|V"
    ],
    q: [
      "Una escala de bienestar se aplica antes y después de un programa, y la correlación es 0,50. ¿Qué explicación es compatible con una escala precisa?|Unas personas mejoraron más que otras|Todas mejoraron el mismo número de puntos|Las personas recordaban sus respuestas|El cambio desigual altera el orden. Una mejora idéntica no cambiaría la correlación, y la memoria la inflaría.",
      "Un informe indica solo «estabilidad de 0,82». ¿Qué dato imprescindible falta?|El intervalo entre aplicaciones|La correlación entre los ítems|El porcentaje de varianza común|Sin el intervalo, un coeficiente de estabilidad es un dato incompleto.",
      "¿Qué debe permitir el intervalo entre las dos aplicaciones de un test-retest?|Olvidar sin que el atributo cambie|Recordar bien las respuestas dadas|Que el atributo tenga tiempo de cambiar|Debe ser lo bastante largo para olvidar las respuestas y lo bastante corto para que el atributo no cambie.",
      "¿Para cuál de estas medidas es más adecuado el test-retest?|La aptitud verbal en adultos|La ansiedad ante una entrevista|El ánimo en el momento actual|Conviene a características estables. Las otras dos son estados, que cambian en poco tiempo."
    ],
    inc: [
      "Sobre el método test-retest|Una estabilidad alta garantiza medias iguales|Exige que el atributo no cambie entre aplicaciones|Puede verse afectado por el abandono de participantes|La correlación no detecta que todos suban o bajen lo mismo. Conviene comparar también las medias."
    ],
    seq: [],
    cls: [
      "Efecto habitual sobre la correlación test-retest|La infla: recordar las respuestas; intervalo demasiado corto|La baja: cambio real desigual; aprendizaje desigual entre personas|No la cambia: subida idéntica para todos"
    ] },
  { t: "Partir el test en dos mitades",
    tip: "El método de las dos mitades usa una sola aplicación y mide consistencia interna. La correlación entre mitades corresponde a un test con la mitad de la longitud, y Spearman-Brown la corrige suponiendo mitades paralelas. Rulon y Guttman-Flanagan no exigen varianzas iguales y dan siempre el mismo resultado. Su punto débil es que el valor depende de la división elegida. La partición en pares e impares no sirve en test de velocidad.",
    v: [
      "Dos mitades=Método que divide un test aplicado una sola vez y compara sus partes",
      "Corrección de Spearman-Brown=Estima la fiabilidad del test completo a partir de la correlación entre partes",
      "Fórmula de Rulon=Usa la varianza de las diferencias y la varianza total",
      "Guttman-Flanagan=Fórmula que usa la varianza de cada mitad y la varianza total",
      "Pares e impares=División que reparte bien la dificultad y la fatiga",
      "Mitades por emparejamiento=Pares de ítems similares, con uno asignado a cada parte",
      "Varianza de las diferencias=En Rulon se interpreta como varianza de error",
      "Test de velocidad=Prueba en la que la división en pares e impares infla la correlación"
    ],
    g: [
      "Si las mitades correlacionan 0,60, la fiabilidad corregida con Spearman-Brown es ___.|0,75|0,36|0,30",
      "Con varianza de las diferencias 4 y varianza total 25, la fórmula de Rulon da ___.|0,84|0,16|0,92",
      "La fórmula de ___ supone que las dos mitades tienen la misma varianza.|Spearman-Brown|Rulon|Guttman-Flanagan",
      "La correlación entre mitades sin corregir ___ la fiabilidad del test completo.|infraestima|sobrestima|iguala",
      "Si las varianzas de las mitades difieren, Spearman-Brown da un valor algo ___ que Rulon.|más alto|más bajo|menos estable"
    ],
    tf: [
      "Rulon y Guttman-Flanagan dan siempre el mismo resultado.|V",
      "El método de las dos mitades informa de la estabilidad en el tiempo.|F|Usa una sola aplicación: mide consistencia interna, no estabilidad.",
      "Con los mismos datos, dos particiones distintas pueden dar valores de fiabilidad diferentes.|V",
      "En un test ordenado de fácil a difícil conviene comparar la primera mitad con la segunda.|F|No son comparables: una es más fácil y a la otra se llega con más cansancio."
    ],
    q: [
      "Las mitades de un test tienen varianzas 5 y 7, y la varianza total es 20. ¿Qué da Guttman-Flanagan?|0,80|0,40|0,60|2 × (1 − 12/20) da 0,80. Quien responde 0,40 olvida multiplicar por 2.",
      "Un manual informa como fiabilidad del test la correlación de 0,50 entre sus mitades. ¿Qué valor debería dar tras la corrección?|0,67|0,25|0,75|Con Spearman-Brown, 1,00/1,50 da 0,67. Sin corregir, 0,50 es la fiabilidad de medio test.",
      "Un test de velocidad se divide en pares e impares. ¿Qué cabe esperar?|Una correlación inflada|Una correlación negativa|Una correlación casi nula|Quien llega más lejos suma aciertos en ambas mitades. Sirven mejor las mitades cronometradas por separado.",
      "¿Qué inconveniente de las dos mitades evita el coeficiente alfa?|Depender de una división concreta|Ignorar el error debido al tiempo|Necesitar una única aplicación|Alfa trabaja con todos los ítems a la vez. Tampoco informa del error debido al tiempo."
    ],
    inc: [
      "Sobre las fórmulas de las dos mitades|Rulon exige varianzas iguales en las dos mitades|Guttman-Flanagan usa la varianza de cada mitad|Con varianzas iguales, las tres fórmulas coinciden|Rulon y Guttman-Flanagan no exigen varianzas iguales. Quien lo supone es Spearman-Brown."
    ],
    seq: [
      "Fiabilidad por dos mitades con Spearman-Brown|Aplicar el test una sola vez>Dividir los ítems en dos mitades comparables>Correlacionar las puntuaciones de las mitades>Corregir la correlación para la longitud completa"
    ],
    cls: [
      "Dato que necesita cada fórmula|Spearman-Brown: correlación entre las mitades|Rulon: varianza de las diferencias|Guttman-Flanagan: varianza de cada mitad"
    ] },
  { t: "Cuando puntúan personas: kappa y correlación intraclase",
    tip: "Si la puntuación depende de un evaluador, hay que estudiar el acuerdo entre jueces. Para categorías se usa kappa, que descuenta el acuerdo esperado por azar y depende de la prevalencia. Con categorías ordenadas, la kappa ponderada gradúa la gravedad del desacuerdo. Para puntuaciones se usa la correlación intraclase, una familia de índices que distingue consistencia y acuerdo absoluto. Una correlación de Pearson alta no significa acuerdo.",
    v: [
      "Kappa de Cohen=Acuerdo entre dos jueces en categorías, descontado el esperado por azar",
      "Kappa ponderada=Versión para categorías ordenadas que gradúa la gravedad del desacuerdo",
      "Correlación intraclase=Familia de índices de consistencia o acuerdo para puntuaciones cuantitativas",
      "Fiabilidad entre jueces=Cuantifica el error debido a quién evalúa",
      "Acuerdo absoluto=Exige que los jueces den la misma nota",
      "Consistencia entre jueces=Basta con que ordenen igual a las personas",
      "Landis y Koch (1977)=Autores de etiquetas muy citadas, pero arbitrarias, para interpretar kappa",
      "Medida media=Promedio de varios jueces, más fiable que la nota de uno solo"
    ],
    g: [
      "Si el acuerdo observado es 0,80 y el esperado por azar 0,60, kappa vale ___.|0,50|0,20|0,80",
      "Una kappa de 0 indica un acuerdo ___.|igual al esperado por azar|nulo en todos los casos|inferior al esperado por azar",
      "Para categorías como leve, moderado y grave conviene la kappa ___.|ponderada|simple|absoluta",
      "Si hay un aprobado en 5, interesa la correlación intraclase de ___.|acuerdo absoluto|consistencia|equivalencia",
      "Si casi todos los casos caen en una categoría, el acuerdo esperado por azar es muy ___.|alto|bajo|variable"
    ],
    tf: [
      "Kappa puede tomar valores negativos.|V",
      "Si las notas de dos jueces correlacionan 1, es que coinciden en todas.|F|Pearson ignora el nivel: un juez puede poner siempre dos puntos más y la correlación seguir siendo 1.",
      "Con un 92 % de coincidencia, kappa no puede ser baja.|F|Si la prevalencia es extrema, el acuerdo por azar es enorme y kappa puede ser baja, por ejemplo 0,29.",
      "Al informar de una correlación intraclase hay que indicar cuál de ellas se ha usado.|V"
    ],
    q: [
      "Dos psicólogos clasifican entrevistas y coinciden en el 85 % de los casos. El acuerdo esperado por azar es del 50 %. ¿Cuánto vale kappa?|0,70|0,35|0,85|(0,85 − 0,50) / (1 − 0,50) da 0,70. Quien responde 0,35 olvida dividir por el acuerdo posible más allá del azar.",
      "Una profesora puntúa siempre un punto por debajo de otra. ¿Qué índice penaliza esa diferencia?|La intraclase de acuerdo absoluto|La intraclase de consistencia|La correlación de Pearson|Con una diferencia constante, Pearson y la consistencia valen 1. El acuerdo absoluto la penaliza.",
      "Las notas de un tribunal solo se usarán para ordenar candidatos. ¿Qué tipo de intraclase puede bastar?|La de consistencia|La de acuerdo absoluto|La de equivalencia|Basta con que los jueces ordenen igual. El acuerdo absoluto hace falta si hay un punto de corte.",
      "¿Qué ventaja tiene kappa sobre el porcentaje de acuerdo?|Descuenta las coincidencias por azar|Es independiente de la prevalencia|Sirve para puntuaciones numéricas|Corrige el acuerdo esperado por azar, pero depende de la prevalencia y se aplica a categorías."
    ],
    inc: [
      "Sobre el acuerdo entre evaluadores|Los cortes de Landis y Koch tienen base empírica firme|Usar rúbricas y casos comunes mejora el acuerdo|Conviene dar kappa junto con la proporción de acuerdo|Esas etiquetas son convenciones arbitrarias, y se discute si tienen sentido los cortes fijos."
    ],
    seq: [
      "Cálculo de kappa en una tabla de acuerdo|Construir la tabla con los dos jueces>Obtener el acuerdo observado y el esperado por azar>Restar el azar al acuerdo observado>Dividir por uno menos el acuerdo por azar"
    ],
    cls: [
      "Índice adecuado según la variable|Kappa simple: presencia o ausencia de insomnio|Kappa ponderada: gravedad leve, moderada o grave|Correlación intraclase: notas numéricas de un ensayo"
    ] }
] },
{ n: 8, t: "Alfa, omega y la coherencia entre ítems", cap: 3, pir: "alta", mods: [
  { t: "Cómo se calcula alfa (y KR-20)",
    tip: "Alfa compara la suma de las varianzas de los ítems con la varianza del total: cuanto más covarían los ítems, más se acerca a 1. KR-20 es el mismo coeficiente con ítems dicotómicos, cuya varianza es p × q. KR-21 supone además que todos los ítems son igual de difíciles y nunca supera a KR-20. Todas las varianzas deben usar el mismo divisor, y los ítems inversos se invierten antes de calcular.",
    v: [
      "Coeficiente alfa=Compara la suma de las varianzas de los ítems con la varianza del total",
      "KR-20=Versión de alfa para ítems dicotómicos, sean o no de igual dificultad",
      "KR-21=Versión simplificada que supone ítems de igual dificultad",
      "Varianza de un ítem dicotómico=Producto de la proporción de aciertos por la de fallos",
      "Varianza del total=Suma de las varianzas de los ítems más el doble de sus covarianzas",
      "λ₃ de Guttman=Coeficiente de 1945 equivalente a alfa",
      "Cronbach (1951)=Autor y año a los que se asocia el coeficiente alfa",
      "Kuder y Richardson (1937)=Autores de las fórmulas para ítems de acierto o fallo"
    ],
    g: [
      "Si los ítems no covarían nada entre sí, alfa vale ___.|0|1|0,50",
      "Un ítem dicotómico que acierta el 80 % de las personas tiene una varianza de ___.|0,16|0,80|0,64",
      "KR-21 nunca supera a ___.|KR-20|omega|theta",
      "Los coeficientes de consistencia interna necesitan ___ del test.|una sola aplicación|dos aplicaciones|dos formas paralelas",
      "KR-21 solo necesita el número de ítems, la ___ y la varianza del total.|media|mediana|moda"
    ],
    tf: [
      "Con ítems de acierto o fallo, alfa y KR-20 dan exactamente el mismo valor.|V",
      "KR-20 solo puede usarse si todos los ítems tienen la misma dificultad.|F|Esa condición es la de KR-21. KR-20 admite ítems dicotómicos de dificultad distinta.",
      "Da igual calcular unas varianzas con N y otras con N − 1.|F|Deben calcularse todas con el mismo divisor. Mezclarlos altera el resultado.",
      "Cuanto más covarían los ítems, más supera la varianza del total a la suma de las varianzas de los ítems.|V"
    ],
    q: [
      "Un test de 5 ítems tiene una suma de varianzas de los ítems de 6 y una varianza total de 15. ¿Cuánto vale alfa?|0,75|0,60|0,40|5/4 × (1 − 6/15) da 0,75. Quien responde 0,60 olvida el factor k/(k − 1).",
      "En un test de 10 ítems dicotómicos, la suma de los productos p × q es 2 y la varianza total es 8. ¿Cuánto vale KR-20?|0,83|0,75|0,28|10/9 × (1 − 2/8) da 0,83. El 0,75 resulta de olvidar el factor k/(k − 1).",
      "Una investigadora obtiene un alfa muy bajo en una escala con ítems redactados en ambos sentidos. ¿Qué debe revisar primero?|Si invirtió los ítems contrarios|Si la muestra tenía dos grupos|Si el test admite dos mitades|Un solo ítem sin invertir puede hundir el coeficiente, y es lo primero que hay que comprobar.",
      "¿Por qué KR-21 puede quedar por debajo de KR-20?|Porque los ítems difieren en dificultad|Porque los ítems tienen varias categorías|Porque el test se ha aplicado dos veces|KR-21 supone igual dificultad. Si no se cumple, da un valor inferior al de KR-20."
    ],
    inc: [
      "Sobre alfa y KR-20|KR-20 es la versión para ítems de varias categorías|Alfa compara las varianzas de los ítems con la del total|La varianza del total incluye las covarianzas de los ítems|KR-20 es para ítems dicotómicos. Con varias categorías se usa alfa."
    ],
    seq: [
      "Cálculo del coeficiente alfa|Invertir los ítems de sentido contrario>Calcular las varianzas de los ítems y la del total>Dividir la suma de las varianzas de los ítems entre la del total>Restar a 1 ese cociente>Multiplicar por k/(k − 1)"
    ],
    cls: [
      "Coeficiente|KR-20: ítems dicotómicos de cualquier dificultad; suma de los productos p × q|KR-21: supone igual dificultad; le bastan el número de ítems, la media y la varianza del total"
    ] },
  { t: "Lo que alfa exige y lo que no demuestra",
    tip: "Alfa solo coincide con la fiabilidad si hay unidimensionalidad, equivalencia tau esencial y errores no correlacionados. Con ítems congenéricos la infraestima, y con errores correlacionados puede sobrestimarla, así que es un límite inferior solo si los errores no correlacionan. Un valor alto no demuestra que el test mida una sola cosa, porque alfa presupone la unidimensionalidad y sube al añadir ítems. Tampoco informa de la estabilidad.",
    v: [
      "Unidimensionalidad=Los ítems comparten un único atributo",
      "Equivalencia tau esencial=Todos los ítems reflejan el atributo con la misma intensidad",
      "Errores no correlacionados=Lo que falla en un ítem no tiene que ver con lo que falla en otro",
      "Límite inferior=Papel de alfa respecto a la fiabilidad si los errores son independientes",
      "Ítems congenéricos=Unos reflejan el atributo mejor que otros, y alfa infraestima la fiabilidad",
      "Errores correlacionados=Situación en la que alfa puede sobrestimar la fiabilidad",
      "Análisis factorial=Técnica con la que se comprueba la dimensionalidad de un test",
      "Longitud del test=Número de ítems, que eleva alfa con igual correlación media"
    ],
    g: [
      "Con 4 ítems estandarizados y una correlación media de 0,50, alfa vale ___.|0,80|0,50|0,67",
      "Alfa ___ la unidimensionalidad de los ítems.|presupone|comprueba|descarta",
      "Con ítems congenéricos y errores independientes, alfa ___ la fiabilidad.|infraestima|sobrestima|iguala",
      "Alfa es la media de todas las mitades posibles si se usa el coeficiente de ___.|Flanagan-Rulon|Spearman-Brown|Kuder-Richardson",
      "Alfa recoge el error debido al muestreo de los ___.|ítems|jueces|momentos"
    ],
    tf: [
      "Un alfa alto demuestra que el test es unidimensional.|F|Alfa presupone la unidimensionalidad. Un test largo con varias dimensiones puede tener un alfa alto.",
      "Alfa puede tomar valores negativos si hay ítems sin invertir.|V",
      "Alfa es siempre un límite inferior de la fiabilidad.|F|Solo si los errores no están correlacionados. Si lo están, puede sobrestimarla.",
      "Conviene acompañar alfa del número de ítems y de su correlación media.|V"
    ],
    q: [
      "Un cuestionario de 40 ítems con una correlación media de 0,20 obtiene un alfa de 0,91. ¿A qué se debe sobre todo ese valor?|A la longitud del test|A su unidimensionalidad|A su estabilidad temporal|Con la misma correlación media, 5 ítems darían 0,56. Alfa no informa de la dimensionalidad ni de la estabilidad.",
      "Un cuestionario reúne sueño, dieta y ejercicio, tres dimensiones independientes, y alfa vale 0,79. ¿Qué conclusión es correcta?|Alfa no detecta la multidimensionalidad|El valor prueba que hay un factor general|El cálculo es erróneo, pues debería ser 0|Dentro de cada dimensión los ítems correlacionan bien y basta para elevar alfa. Hace falta un análisis factorial.",
      "Una escala incluye dos ítems casi idénticos, con errores correlacionados. ¿Qué puede ocurrir con alfa?|Que sobrestime la fiabilidad|Que infraestime la fiabilidad|Que coincida con la fiabilidad|La infraestimación es propia de ítems congenéricos con errores independientes.",
      "¿Qué comportamiento tiene alfa si se añaden ítems y se mantiene su correlación media?|Aumenta|Disminuye|No varía|Con una correlación media de 0,20, pasa de 0,56 con 5 ítems a 0,83 con 20."
    ],
    inc: [
      "Sobre lo que informa alfa|Un alfa alto asegura resultados parecidos a los dos días|Alfa coincide con la fiabilidad si se cumplen sus supuestos|La dimensionalidad debe estudiarse antes de interpretar alfa|Alfa se calcula con una sola aplicación y no recoge el error debido al paso del tiempo."
    ],
    seq: [],
    cls: [
      "Comportamiento de alfa frente a la fiabilidad|Coincide: ítems esencialmente tau-equivalentes con errores independientes|La infraestima: ítems congenéricos con errores independientes|Puede sobrestimarla: ítems casi idénticos con errores correlacionados"
    ] },
  { t: "Omega, theta y otras alternativas",
    tip: "Omega parte de un modelo factorial y admite ítems con cargas distintas. Con cargas iguales coincide con alfa, y con cargas desiguales alfa queda algo por debajo. El omega jerárquico recoge solo la varianza del factor general. Theta usa el primer autovalor y crece cuando este explica más varianza. Beta de Raju corrige alfa con bloques de distinta longitud, y el alfa ordinal se refiere a las variables continuas supuestas, no a la suma directa.",
    v: [
      "Omega=Proporción de varianza del total debida al factor común, con cargas que pueden diferir",
      "Omega jerárquico=Proporción de varianza del total debida solo al factor general",
      "Coeficiente theta=Se basa en el primer autovalor de un análisis de componentes principales",
      "Beta de Raju=Corrección para calcular alfa sobre bloques de distinta longitud",
      "Alfa ordinal=Se calcula con correlaciones policóricas para categorías ordenadas",
      "Carga factorial=Indica cuánto refleja un ítem el factor común",
      "Primer autovalor=Resume cuánta varianza reúne el primer componente",
      "McDonald (1999)=Referencia a la que se asocia el coeficiente omega"
    ],
    g: [
      "Con cargas factoriales iguales, omega y alfa ___.|coinciden|difieren|se anulan",
      "Theta nunca es ___ que el alfa de los ítems estandarizados.|menor|mayor|distinto",
      "Si las cargas suman 3 y las varianzas de error suman 3, omega vale ___.|0,75|0,50|0,33",
      "El alfa ordinal se calcula con correlaciones ___.|policóricas|biseriales|intraclase",
      "Para decidir si se interpreta una única puntuación total ayuda el omega ___.|jerárquico|ordinal|ponderado"
    ],
    tf: [
      "El coeficiente theta aumenta con la varianza que el primer componente no explica.|F|Es al revés: crece con el primer autovalor, es decir, cuando el primer componente explica más varianza.",
      "Con cargas desiguales y errores independientes, alfa queda por debajo de omega.|V",
      "Omega exige que el modelo factorial se ajuste a los datos y una muestra suficiente.|V",
      "El alfa ordinal expresa la fiabilidad de la suma directa que obtiene la persona.|F|Se refiere a las variables continuas que se suponen detrás de las respuestas, no a la suma observada."
    ],
    q: [
      "Una escala de bienestar tiene un factor general y tres facetas. Se quiere saber cuánta varianza del total se debe solo al general. ¿Qué coeficiente conviene?|El omega jerárquico|El alfa ordinal|El beta de Raju|Es la proporción de varianza del total debida solo al factor general.",
      "Un test de 5 ítems tiene un primer autovalor de 2,5. ¿Cuánto vale theta?|0,75|0,60|0,50|5/4 × (1 − 1/2,5) da 0,75. Quien responde 0,60 olvida el factor k/(k − 1).",
      "Una prueba se divide en dos bloques de 10 y 30 ítems. ¿Qué problema tiene calcular alfa sobre los bloques?|Que se queda corto|Que sale inflado|Que resulta negativo|Con bloques de distinta longitud, alfa infraestima. Raju (1977) propuso una corrección, el coeficiente beta.",
      "Los ítems de una escala tienen calidad desigual y el modelo de un factor ajusta bien. ¿Qué coeficiente es más coherente?|Omega|KR-21|Alfa|Omega admite cargas distintas. Alfa exige que todos los ítems reflejen el atributo con la misma intensidad."
    ],
    inc: [
      "Sobre las alternativas a alfa|Theta equivale al nivel de rasgo de una persona|Omega parte de un modelo con cargas y errores|Ninguna de ellas sustituye al test-retest|El coeficiente theta no debe confundirse con la θ de la teoría de respuesta al ítem, que es el nivel de rasgo."
    ],
    seq: [],
    cls: [
      "Base de cada coeficiente|Omega: cargas factoriales; varianzas de error de los ítems|Theta: componentes principales; primer autovalor|Beta de Raju: bloques de ítems; proporción de ítems por bloque"
    ] },
  { t: "¿Qué valor es suficiente?",
    tip: "El 0,70 no vale para todo. Nunnally (1978) proponía 0,70 en las fases iniciales de una investigación, 0,80 en investigación básica y, en decisiones individuales importantes, 0,90 como mínimo y 0,95 como valor deseable. Los cortes de la EFPA (2025) son orientativos y dependen del método. Un alfa muy alto puede indicar ítems redundantes. Antes de aceptar un coeficiente hay que saber para qué, en quién, con qué método y con cuántos ítems se obtuvo.",
    v: [
      "Nunnally (1978)=Graduó la fiabilidad exigible según el uso de las puntuaciones",
      "Lance, Butts y Michels=Revisaron en 2006 el texto original sobre el corte de 0,70",
      "EFPA (2025)=Modelo europeo de evaluación de test con cortes orientativos",
      "Ítems redundantes=Preguntas casi iguales que elevan alfa sin ampliar la cobertura",
      "α-hacking=Selección de ítems tras ver los datos para alcanzar un valor deseado",
      "Hussey et al. (2025)=Hallaron un exceso de valores justo en 0,70 entre alfas publicadas",
      "Decisión individual importante=Uso que pide 0,90 como mínimo y 0,95 como valor deseable",
      "Fase inicial de investigación=Uso para el que se proponía un valor de 0,70"
    ],
    g: [
      "Según Nunnally (1978), en investigación básica la fiabilidad debería rondar ___.|0,80|0,70|0,90",
      "La EFPA (2025) es ___ exigente con el test-retest que con la consistencia interna.|menos|más|igual de",
      "Para la EFPA (2025), una consistencia interna de 0,65 es ___.|inadecuada|adecuada|buena",
      "Al comparar las medias de dos grupos grandes, los errores individuales se ___ en buena parte.|compensan|acumulan|duplican",
      "Para una medida que se repetirá en seis meses, además de alfa hace falta un dato de ___.|estabilidad|redundancia|prevalencia"
    ],
    tf: [
      "Nunnally propuso 0,70 como valor suficiente para cualquier uso.|F|Lo proponía para las fases iniciales de una investigación. Graduaba la exigencia según el uso.",
      "Un mismo 0,75 se valora de forma distinta en un test-retest y en un alfa según la EFPA (2025).|V",
      "Un alfa de 0,98 indica siempre un test mejor que uno de 0,88.|F|Un valor muy alto puede deberse a ítems redundantes, que cubren una parte más pequeña del constructo.",
      "El exceso de alfas en 0,70 es compatible tanto con la selección de ítems como con el sesgo de publicación.|V"
    ],
    q: [
      "Un cuestionario de ansiedad con un alfa de 0,80 se quiere usar para decidir si una paciente inicia tratamiento. ¿Qué es lo más prudente?|Usar un instrumento más preciso y otras fuentes|Aceptarlo, porque supera el corte de 0,70|Repetir ítems parecidos hasta llegar a 0,90|Una decisión individual pide 0,90 como mínimo. Añadir ítems redundantes sube alfa sin ampliar la cobertura.",
      "Una escala incluye «Estoy triste», «Me siento triste» y «La tristeza me acompaña», y su alfa es altísimo. ¿Qué problema sugiere?|Redundancia de ítems|Errores sin correlacionar|Multidimensionalidad|Son casi la misma pregunta: el coeficiente sube, pero se cubre una parte menor del constructo.",
      "Según la EFPA (2025), ¿cómo se valora un coeficiente test-retest de 0,75?|Bueno|Adecuado|Excelente|Entre 0,70 y 0,80 es bueno en test-retest. En consistencia interna, ese valor sería solo adecuado.",
      "¿Qué concluyeron Lance, Butts y Michels (2006) sobre el corte de 0,70?|Que se cita de forma incompleta|Que es válido para todos los usos|Que debe sustituirse por 0,60|El texto original de Nunnally graduaba la exigencia según el uso de las puntuaciones."
    ],
    inc: [
      "Sobre el valor suficiente de fiabilidad|Hay un corte fijo a partir del cual los ítems sobran|La exigencia crece con las consecuencias del uso|Un 0,75 con seis ítems no dice lo mismo que con cuarenta|No hay un corte fijo que señale la redundancia: hay que leer los ítems."
    ],
    seq: [
      "Usos de menor a mayor exigencia según Nunnally (1978)|Fases iniciales de una investigación>Investigación básica>Decisiones individuales importantes"
    ],
    cls: [
      "Consistencia interna según la EFPA (2025)|Adecuada: 0,72; 0,78|Buena: 0,83; 0,87|Excelente: 0,92; 0,95"
    ] }
] }
);
