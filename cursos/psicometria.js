(function(window){
// SAIMAP Psicología · Psicometría
// Contenido alineado con el temario SAIMAP «Psicometría» (v1.0, diciembre de 2026).
window.COURSE = {
  id: "psicometria",
  title: "Psicometría",
  short: "Psicometría",
  area: "Metodología y psicometría",
  rutas: { grado: { curso: 3 }, pir: { bloque: "Metodología" } },
  temario: "Psicometria_SAIMAP.pdf",
  capitulos: [
    { n: 1, t: "Medir lo que no se ve: qué estudia la psicometría y cómo llegó hasta aquí", from: 1, to: 2 },
    { n: 2, t: "Del concepto al cuestionario: tipos de test, diseño y redacción de preguntas", from: 3, to: 5 },
    { n: 3, t: "Puntuaciones con error: cuánto podemos fiarnos de un resultado", from: 6, to: 9 },
    { n: 4, t: "De cada pregunta a la interpretación: calidad de los ítems y pruebas de validez", from: 10, to: 13 },
    { n: 5, t: "Dar sentido a un resultado: baremos, equivalencias y equidad", from: 14, to: 14 },
    { n: 6, t: "Medir a la medida: rasgo latente, test adaptativos y buen uso", from: 15, to: 16 }
  ],
  units: []
};

// SAIMAP Psicología · Psicometría · Unidades 01–04
window.COURSE.units.push(
{ n: 1, t: "Medir en psicología: de la idea al número", cap: 1, pir: "baja", mods: [
  { t: "Constructos e indicadores: cómo se mide lo invisible",
    tip: "Un constructo no se observa: se define en una teoría y se infiere a partir de indicadores, que sí son observables. Conviene usar varios indicadores, porque cada uno lleva su propio error. La definición operativa concreta qué conductas se registran y cómo se puntúan, pero no agota el constructo.",
    v: [
      "Constructo=Variable no observable, definida en una teoría e inferida a partir de la conducta",
      "Indicador=Manifestación observable que se considera relacionada con la variable latente",
      "Definición operativa=Especificación de las conductas que se registran y de cómo se puntúan",
      "Definición teórica=Descripción conceptual de la variable, previa a decidir cómo se registrará",
      "Error del indicador=Parte de la respuesta que depende de cosas ajenas a lo que se quiere medir",
      "Inferencia=Paso de lo que alguien hace y cuenta a un atributo que no se ve",
      "Memoria de trabajo=Ejemplo de variable cognitiva que no se observa directamente",
      "Tiempo de reacción=Ejemplo de manifestación observable medida en milisegundos"
    ],
    g: [
      "La ansiedad no se observa, sino que se ___ a partir de lo que la persona hace y cuenta.|infiere|registra|cronometra",
      "En un esquema de medida, las flechas van del constructo a los ___.|indicadores|errores|baremos",
      "La suma de las respuestas a 20 preguntas sobre conductas concretas es una definición ___ de la ansiedad.|operativa|teórica|semántica",
      "La definición operativa es imprescindible, pero no ___ el constructo.|agota|refleja|concreta",
      "El insomnio aislado es una prueba débil de ansiedad porque puede tener otras ___.|causas|escalas|facetas"
    ],
    tf: [
      "Dos cuestionarios de ansiedad con preguntas distintas pueden ser dos conjuntos de indicadores del mismo constructo.|V",
      "La ansiedad es, por definición, lo que mide el cuestionario de ansiedad que se utiliza.|F|Identifica el constructo con su definición operativa e impide preguntarse si el cuestionario lo mide bien.",
      "En el esquema habitual, la preocupación y la tensión son las que producen la ansiedad.|F|Se supone lo contrario: es la ansiedad la que produce sus indicadores, y por eso las flechas parten de ella.",
      "Que varios indicadores coincidan refuerza la inferencia sobre el constructo.|V"
    ],
    q: [
      "En un estudio sobre soledad se anota cuántas veces por semana come acompañada cada persona. ¿Qué es ese dato?|Un indicador de la soledad|El constructo que se estudia|Una definición teórica de soledad|Es una manifestación observable de la que se infiere la soledad, que no se observa directamente.",
      "Un tutor dice que un alumno suspende «porque tiene poca motivación», y lo sabe «porque suspende». ¿Qué falla?|No ha medido la motivación aparte del suspenso|Ha utilizado demasiados indicadores de motivación|Ha confundido un indicador con su error de medida|El constructo solo explica algo si se ha definido y medido al margen de aquello que pretende explicar.",
      "¿Cuál de estas es una definición operativa de la ansiedad ante los exámenes?|La suma de 20 respuestas sobre conductas|La tendencia a reaccionar con preocupación|El temor excesivo a ser evaluado por otros|Indica qué conductas se registran y cómo se puntúan. Las otras dos describen el concepto en términos teóricos.",
      "¿Por qué conviene medir un constructo con varios indicadores?|Porque cada uno lleva su propio error|Porque así el constructo se observa|Porque cada uno mide un constructo|Un indicador aislado puede deberse a otras causas. La coincidencia de varios da fuerza a la inferencia."
    ],
    inc: [
      "Sobre constructos e indicadores|El constructo se observa si hay muchos indicadores|El constructo se define dentro de una teoría|Un acierto en una prueba puede ser un indicador|Ningún número de indicadores hace observable el constructo: siempre se infiere."
    ],
    seq: [
      "Del concepto a los datos|Definición teórica del constructo>Elección de los indicadores>Definición operativa con reglas de puntuación>Registro de las respuestas"
    ],
    cls: [
      "Constructo o indicador|Constructo: autoestima; satisfacción laboral; memoria de trabajo|Indicador: acierto en una pregunta; tiempo de reacción; respuesta en un cuestionario"
    ] },
  { t: "Cuatro escalas de medida y lo que permiten hacer",
    tip: "Stevens (1946) distinguió las escalas nominal, ordinal, de intervalo y de razón. Cada una conserva las propiedades de la anterior y añade otra: igualdad, orden, diferencias y cocientes. La clave para separar intervalo y razón es si el cero es arbitrario o absoluto. Una pregunta con grados de acuerdo es ordinal, y la suma de muchas suele tratarse como aproximadamente de intervalo.",
    v: [
      "Medir según Stevens=Asignar números a objetos o sucesos de acuerdo con reglas",
      "Escala nominal=Los números son etiquetas que solo indican si dos casos son iguales o distintos",
      "Escala ordinal=Informa de quién va antes, pero no de la distancia entre los casos",
      "Escala de intervalo=Las diferencias iguales significan lo mismo, pero el cero es arbitrario",
      "Escala de razón=Los cocientes admiten interpretación porque hay un cero absoluto",
      "Cero absoluto=Valor que significa ausencia de la propiedad medida",
      "Cero arbitrario=Valor de origen convencional, como el de los grados Celsius",
      "Joel Michell=Sostiene que seguir reglas numéricas no prueba que un atributo sea cuantitativo"
    ],
    g: [
      "La temperatura en grados Celsius es el ejemplo típico de escala ___.|de intervalo|de razón|ordinal",
      "En una escala ordinal, el resumen típico es la ___.|mediana|media|desviación típica",
      "El dorsal de una corredora corresponde a una escala ___.|nominal|ordinal|de intervalo",
      "En una escala de ___, la única transformación admisible es multiplicar por una constante positiva.|razón|intervalo|orden",
      "Un 0 en vocabulario no indica carecer de él, porque el test no tiene un cero ___.|absoluto|arbitrario|relativo"
    ],
    tf: [
      "Una persona con un CI de 140 es el doble de inteligente que otra con un CI de 70.|F|El CI no tiene cero absoluto, así que sus cocientes no se interpretan. Solo indica posición respecto al grupo.",
      "El paso de 10 a 20 °C equivale al de 20 a 30 °C, también si se expresa en Fahrenheit.|V",
      "Sumar muchas preguntas ordinales demuestra que la puntuación total es de intervalo.|F|Tratarla como aproximadamente de intervalo es una convención útil, no una propiedad demostrada por sumar.",
      "Cambiar los códigos de una escala ordinal respetando el orden puede alterar las medias.|V"
    ],
    q: [
      "Tres personas responden 1, 1 y 4 en una pregunta ordinal. Si la categoría más alta se codifica con 10 en vez de 4, ¿qué ocurre?|La media cambia y la mediana no|La mediana cambia y la media no|Cambian la media y la mediana|La media pasa de 2 a 4 y la mediana sigue en 1. La media depende de distancias que la escala ordinal no garantiza.",
      "Ana tarda 600 ms en responder y Luis, 300 ms. ¿Se puede decir que Ana tarda el doble?|Sí, porque el cero es absoluto|Sí, porque el cero es arbitrario|No, porque el orden es lo único fiable|El tiempo es una escala de razón: 0 ms significa ausencia de tiempo y los cocientes se pueden interpretar.",
      "¿En qué escala está una pregunta con las opciones «nulo, leve, moderado, intenso»?|Ordinal|Nominal|De intervalo|Hay orden entre las categorías, pero no se sabe si las distancias entre ellas son iguales.",
      "¿Qué transformación no altera una escala de intervalo?|Multiplicar por 2 y sumar 5|Elevar al cuadrado cada valor|Cambiar los valores por su rango|Admite multiplicar por una constante positiva y sumar otra. Las otras dos no conservan la igualdad entre diferencias."
    ],
    inc: [
      "Sobre las escalas de Stevens|La escala ordinal informa de la distancia entre casos|Cada escala conserva las propiedades de la anterior|La moda puede usarse con una variable nominal|La escala ordinal informa solo del orden. La distancia comparable aparece en la escala de intervalo."
    ],
    seq: [
      "Escalas de Stevens de menos a más propiedades|Nominal>Ordinal>Intervalo>Razón"
    ],
    cls: [
      "Escala de medida|Nominal: código de provincia; tipo de diagnóstico|Ordinal: puesto en la meta; grado de acuerdo en una pregunta|De razón: tiempo de reacción; tiempo de carrera en segundos"
    ] },
  { t: "Teoría y aplicación: el terreno de la psicometría",
    tip: "La psicometría se ocupa de los modelos, métodos e instrumentos para medir variables psicológicas y de justificar el uso de esas medidas. Su vertiente teórica produce modelos y coeficientes, y la aplicada construye, evalúa y adapta test concretos. No debe confundirse con la estadística, la evaluación psicológica ni la psicofísica.",
    v: [
      "Psicometría=Disciplina que mide variables psicológicas y justifica el uso de esas medidas",
      "Vertiente teórica=Desarrolla modelos, coeficientes y criterios generales de medida",
      "Vertiente aplicada=Construye, evalúa, adapta y usa test concretos",
      "Escalamiento=Estudio de cómo construir la escala en la que se colocan los elementos medidos",
      "Escalamiento de estímulos=Ordena frases u objetos en una dimensión, como hacía Thurstone",
      "Escalamiento de personas=Sitúa a quienes responden sumando sus grados de acuerdo, como Likert",
      "Enfoque de Guttman=Coloca personas y estímulos a la vez en la misma dimensión",
      "Evaluación psicológica=Proceso completo de conocer un caso para responder a una demanda"
    ],
    g: [
      "El escalamiento de Thurstone sitúa en la dimensión a los ___.|estímulos|participantes|jueces",
      "Deducir cómo cambia la precisión al alargar un test es propio de la vertiente ___.|teórica|aplicada|clínica",
      "La ___ estudia la relación entre la magnitud física de un estímulo y la sensación que produce.|psicofísica|psicometría|estadística",
      "No basta con producir una puntuación: hay que ___ lo que se concluye de ella.|justificar|estandarizar|multiplicar",
      "El escalamiento de personas, que suma grados de acuerdo, es el enfoque de ___.|Likert|Guttman|Thurstone"
    ],
    tf: [
      "La psicometría es la rama de la estadística que estudia la correlación y la distribución normal.|F|La estadística aporta las herramientas. La psicometría las aplica a la relación entre puntuaciones y constructos.",
      "La teoría psicológica necesita buenas medidas para comprobar si acierta.|V",
      "En el enfoque de Guttman, aceptar una frase intensa implica aceptar las más suaves.|V",
      "Elaborar los baremos de un cuestionario concreto pertenece a la vertiente teórica.|F|Los baremos, cuestionarios y manuales son productos de la vertiente aplicada."
    ],
    q: [
      "Un hospital quiere saber si su cuestionario de desgaste emocional necesita más preguntas. ¿De qué tarea se trata?|De psicometría aplicada|De psicometría teórica|De evaluación psicológica|Se decide sobre un instrumento concreto para un uso. Deducir la fórmula que relaciona longitud y precisión sería teórico.",
      "Una psicóloga integra entrevista, observación y test para responder a la demanda de una familia. ¿Qué está haciendo?|Una evaluación psicológica|Un escalamiento de personas|Un estudio psicométrico|La evaluación es el proceso completo. La psicometría permite juzgar la calidad de los instrumentos que se usan en él.",
      "¿Cuál de estos contenidos pertenece a la vertiente teórica?|La teoría de la generalizabilidad|La adaptación de un cuestionario|La redacción de un manual de uso|La generalizabilidad es un modelo general. Adaptar un test y redactar su manual son tareas aplicadas.",
      "¿Qué distingue a la psicometría de la psicofísica?|Que mide un atributo de la persona|Que utiliza funciones matemáticas|Que se ocupa de la sensación|La psicofísica relaciona estímulo físico y sensación. La psicometría mide atributos de quien responde."
    ],
    inc: [
      "Sobre la psicometría|Sustituye a la teoría psicológica al elegir las preguntas|Se ocupa también de justificar el uso de las medidas|Permite juzgar los instrumentos de la evaluación|Sin una definición teórica del atributo no hay forma de elegir las preguntas: ambas se necesitan."
    ],
    seq: [],
    cls: [
      "Vertiente de la psicometría|Teórica: teoría clásica de los test; teoría de respuesta al ítem; escalamiento|Aplicada: adaptar un cuestionario; elaborar baremos; redactar un manual de uso"
    ] },
  { t: "Cinco dificultades de toda medida psicológica",
    tip: "Crocker y Algina (1986) resumieron cinco problemas: no hay una única definición del constructo, solo se observa una muestra de conducta, toda medida contiene error, las unidades no están bien definidas y la medida no puede quedar aislada de otras variables. Suelen darse todas a la vez. El error no descalifica un test: lo exigible es estimarlo y comunicarlo.",
    v: [
      "Crocker y Algina (1986)=Resumieron en cinco los problemas comunes a las medidas de constructos",
      "Definición no única=Equipos distintos entienden el mismo constructo de formas razonables y diferentes",
      "Muestra limitada de conducta=Solo se registran algunas conductas y se confía en que representen el resto",
      "Error de medida=La puntuación varía por cansancio, despistes o preguntas mal entendidas",
      "Unidades poco definidas=No se sabe si de 10 a 15 puntos hay lo mismo que de 30 a 35",
      "Medida no aislada=Las puntuaciones deben relacionarse con otras variables como predice la teoría",
      "Grupo de comparación=Referencia que ayuda a dar sentido a una puntuación suelta",
      "Estimar y comunicar=Lo que se exige hacer con el error, ya que no puede suprimirse"
    ],
    g: [
      "Para saber si un cuestionario mide la procrastinación, hay que ver si sus puntuaciones se ___ con otras variables como predice la teoría.|relacionan|confunden|igualan",
      "Las dificultades de la medida psicológica suelen darse todas ___.|a la vez|por separado|en orden",
      "La respuesta a la falta de una definición única es hacerla ___ y planificar las facetas.|explícita|universal|intuitiva",
      "Ante una puntuación de 30 sin más datos, se recurre a un ___ de comparación.|grupo|error|constructo",
      "El error es una característica de ___ medida.|cualquier|alguna|ninguna"
    ],
    tf: [
      "Que las puntuaciones de un test contengan error indica que el test es malo.|F|El error está en cualquier medida. Lo exigible es estimarlo y comunicarlo.",
      "Definir la procrastinación como entregar tarde o como empezar tarde lleva a preguntas distintas.|V",
      "Cinco puntos de diferencia significan con seguridad lo mismo en cualquier zona de la escala de un test.|F|Las unidades no están bien definidas, así que no se sabe si de 10 a 15 hay lo mismo que de 30 a 35.",
      "La teoría también predice con qué variables debería relacionarse poco una medida.|V"
    ],
    q: [
      "Un cuestionario de procrastinación pregunta solo por trabajos escritos y omite trámites y citas. ¿Qué dificultad ilustra?|La muestra limitada de conducta|La presencia de error de medida|Las unidades poco definidas|Las preguntas elegidas dejan fuera otras conductas de aplazamiento y no representan el conjunto.",
      "Una estudiante puntúa 24 un lunes y 27 el viernes sin cambios reales en su forma de ser. ¿Qué dificultad refleja?|Toda medida contiene error|La definición no es única|La medida está aislada|El cansancio, una pregunta mal entendida o la semana que haya tenido hacen variar la puntuación.",
      "Tres equipos entienden la procrastinación como entregar tarde, como empezar tarde y como malestar al aplazar. ¿Qué dificultad aparece?|La definición no es única|Las unidades no son iguales|La muestra es demasiado pequeña|Las tres definiciones son razonables y llevan a preguntas distintas. Hay que hacer explícita la elegida.",
      "¿Qué hay que hacer con una medida para que no quede aislada?|Relacionarla con otras variables|Alargar el test con más ítems|Compararla con un grupo de edad|Las puntuaciones deben relacionarse con otros constructos y hechos observables como predice la teoría."
    ],
    inc: [
      "Sobre las dificultades de la medida|Hacen imposible medir en psicología|Suelen aparecer todas a la vez|Afectan a las medidas de constructos|No se sigue que medir sea imposible ni que todas las medidas valgan lo mismo: son problemas que hay que abordar."
    ],
    seq: [],
    cls: [
      "Dificultad y pregunta que plantea|Muestra limitada: si las preguntas representan el conjunto; cuántas preguntas bastan|Error: cuánto cambiaría el resultado al repetir; influencia del cansancio|Unidades poco definidas: qué significa un 30; si todos los puntos valen igual"
    ] }
] },
{ n: 2, t: "De los laboratorios sensoriales a los modelos matemáticos", cap: 1, pir: "baja", mods: [
  { t: "Umbrales y sensaciones: la herencia de la psicofísica",
    tip: "La psicofísica fue el primer intento sistemático de cuantificar algo psicológico. Para Weber, el cambio mínimo perceptible es una proporción del estímulo inicial. Fechner propuso una relación logarítmica entre intensidad y sensación, y Stevens, una función potencial. Dejó tres herencias: se puede cuantificar lo psicológico, importan las condiciones controladas y hacen falta modelos.",
    v: [
      "Psicofísica=Estudio de la relación entre el estímulo físico y la sensación que produce",
      "Umbral diferencial=Cambio mínimo de un estímulo que una persona detecta",
      "Ley de Weber=El incremento mínimo perceptible es proporcional a la intensidad inicial",
      "Ley de Fechner=La sensación crece con el logaritmo de la intensidad",
      "Ley de Stevens=Función potencial con un exponente propio de cada tipo de estímulo",
      "Exponente menor que 1=Indica que la sensación crece más despacio que el estímulo",
      "Leyes generales=Meta de los primeros laboratorios sensoriales, válida para cualquier observador",
      "Thurstone (1927)=Aplicó la comparación de estímulos a preferencias y actitudes"
    ],
    g: [
      "Weber halló que el umbral diferencial no es una cantidad fija, sino una ___ del estímulo de partida.|proporción|potencia|suma",
      "Según Fechner, para que la sensación suba en pasos iguales, el estímulo tiene que ___.|multiplicarse|sumarse|mantenerse",
      "Presentar los estímulos siempre del mismo modo es el antecedente de la ___ de los test.|estandarización|validación|baremación",
      "La psicofísica buscaba leyes generales, y la psicometría nació al interesarse por las ___ individuales.|diferencias|sensaciones|intensidades",
      "La teoría de respuesta al ítem conserva la idea de relacionar con una ___ el nivel y la probabilidad de acierto.|curva|media|suma"
    ],
    tf: [
      "La constante de Weber varía según el sentido estudiado.|V",
      "Fechner propuso que la sensación es una función potencial de la intensidad.|F|Fechner propuso una función logarítmica. La función potencial es de Stevens (1957).",
      "Con un exponente mayor que 1, la sensación crece más deprisa que el estímulo.|V",
      "Para Weber, el incremento que se nota es el mismo con una carga ligera que con una pesada.|F|Es proporcional a la intensidad inicial: con una carga pesada hace falta un incremento mayor."
    ],
    q: [
      "Con un peso de 300 g se nota un aumento mínimo de 12 g. Según Weber, ¿cuál será el aumento mínimo con 750 g?|30 g|12 g|48 g|La proporción es constante: 12 entre 300 da 0,04, y 0,04 × 750 da 30 g.",
      "En la ley de Fechner con k de valor 2 y logaritmos decimales, ¿qué sensación produce una intensidad de 1.000?|6|3|2.000|El logaritmo decimal de 1.000 es 3, y 2 × 3 da 6. El 3 olvida multiplicar por la constante.",
      "En la ley de Stevens con exponente 0,5, ¿qué ocurre con la sensación si la intensidad se multiplica por 9?|Se multiplica por 3|Se multiplica por 4,5|Se multiplica por 9|Elevar a 0,5 es hacer la raíz cuadrada, y √9 da 3. El 4,5 confunde la potencia con un producto.",
      "¿Qué idea de la psicofísica se conserva en la teoría de respuesta al ítem?|Vincular con un modelo lo registrado y lo buscado|Buscar una ley igual para todos los observadores|Medir la sensación ante estímulos físicos|Ambas usan una función explícita entre lo que se registra y lo que se quiere conocer."
    ],
    inc: [
      "Sobre la herencia de la psicofísica|Nació para estudiar las diferencias entre personas|Mostró que lo psicológico se puede cuantificar|Destacó la importancia de las condiciones controladas|Buscaba leyes generales válidas para cualquier observador. Las diferencias individuales son el interés de la psicometría."
    ],
    seq: [
      "Cronología de la psicofísica y su puente a la psicometría|Umbral diferencial de Weber>Ley logarítmica de Fechner>Juicio comparativo de Thurstone>Función potencial de Stevens"
    ],
    cls: [
      "Autor y ley|Weber: umbral diferencial; proporción constante|Fechner: relación logarítmica; multiplicar el estímulo suma sensación|Stevens: función potencial; exponente propio de cada estímulo"
    ] },
  { t: "Galton, Cattell y Binet: del tiempo de reacción a la edad mental",
    tip: "Galton estudió las diferencias individuales y propuso la idea de correlación. James McKeen Cattell acuñó «test mental» (1890) para pruebas sensoriales y motoras, que Wissler (1901) encontró poco relacionadas con las notas. Binet y Simon (1905) pasaron a tareas complejas para detectar necesidades de apoyo, y en 1908 agruparon las tareas por edades, de donde surge el nivel mental.",
    v: [
      "Galton=Abrió en Londres un laboratorio antropométrico en 1884 y propuso la idea de correlación",
      "James McKeen Cattell=Acuñó en 1890 la expresión «test mental»",
      "Raymond B. Cattell=Autor del 16PF y de la distinción entre inteligencia fluida y cristalizada",
      "Wissler (1901)=Halló que las pruebas sensoriales apenas se relacionaban con las notas",
      "Rango restringido=Muestra de personas muy parecidas entre sí, que rebaja las correlaciones",
      "Escala de 1905=Treinta tareas ordenadas por dificultad creciente, de Binet y Simon",
      "Nivel mental=Edad a la que corresponde el rendimiento de un niño en la escala de 1908",
      "Pearson (1896)=Formalizó en un coeficiente la idea de correlación"
    ],
    g: [
      "La expresión «test mental» apareció en 1890 en un artículo de la revista ___.|Mind|Science|Nature",
      "Las pruebas de James McKeen Cattell eran sobre todo sensoriales y ___.|motoras|verbales|proyectivas",
      "La versión de la escala de Binet y Simon que agrupó las tareas por edades es la de ___.|1908|1905|1911",
      "Agrupar las tareas por edades es el origen de la interpretación referida a un ___.|grupo|criterio|dominio",
      "Binet buscaba identificar a escolares que necesitaban ___ educativo.|apoyo|castigo|prestigio"
    ],
    tf: [
      "El resultado de Wissler se lee hoy con cautela porque su muestra era de rango restringido.|V",
      "James McKeen Cattell es el autor del cuestionario 16PF.|F|El 16PF es de Raymond B. Cattell, autor muy posterior. James McKeen acuñó «test mental».",
      "Binet concebía su escala como una medida de la inteligencia innata y fija.|F|La concebía como una ayuda para decidir qué apoyo necesitaba cada niño.",
      "Si una niña de 7 años resuelve lo que suelen resolver las de 9, su nivel mental es de 9.|V"
    ],
    q: [
      "Un investigador mide la rapidez de reacción de 50 alumnos de élite y halla poca relación con sus notas. ¿Qué cautela recuerda el caso de Wissler?|El rango restringido rebaja la correlación|El rango restringido eleva la correlación|El tiempo de reacción no puede medirse|Cuando las personas son muy parecidas entre sí en capacidad, la correlación obtenida es menor.",
      "¿Qué cambió Binet respecto a las pruebas de Galton?|Midió comprensión, memoria y juicio|Midió la vista, el oído y la fuerza|Midió a miles de adultos en grupo|Sustituyó los procesos simples por tareas complejas, más cercanas a lo que se entiende por inteligencia.",
      "¿Quién propuso la idea de correlación antes de que Pearson la formalizara?|Francis Galton|Charles Spearman|Clark Wissler|Galton la propuso en 1888 y Pearson la formalizó en el coeficiente que lleva su nombre, en 1896.",
      "¿Qué límite se señala al nivel mental?|No sirve bien para comparar a adultos|No tiene en cuenta tareas complejas|No permite ordenar a los niños|El nivel mental describe bien el desarrollo infantil, pero no sirve bien para comparar a personas adultas."
    ],
    inc: [
      "Sobre los inicios de los test|Binet inventó el cociente intelectual|Galton estudió la variación entre personas|Simon colaboró con Binet en la escala|Binet y Simon propusieron el nivel mental. Dividirlo entre la edad cronológica fue idea de Stern (1912)."
    ],
    seq: [
      "Primeros hitos de la medida de las diferencias individuales|Laboratorio de Galton>Expresión «test mental»>Estudio de Wissler>Primera escala de Binet y Simon>Agrupación de las tareas por edades"
    ],
    cls: [
      "Enfoque|Galton y James McKeen Cattell: procesos simples; tiempos de reacción; idea de correlación|Binet y Simon: procesos complejos; nivel mental; detección de necesidades educativas"
    ] },
  { t: "Del cociente intelectual a los test del ejército",
    tip: "Stern (1912) dividió la edad mental entre la cronológica, y Terman (1916) multiplicó por 100 y popularizó el CI. Esa cuenta falla con adultos, y Wechsler (1939) la sustituyó por el CI de desviación, con media 100 y desviación típica 15. En 1917, Yerkes dirigió los primeros test colectivos masivos: Army Alpha, verbal, y Army Beta, no verbal. Una diferencia de medias no dice cuál es su causa.",
    v: [
      "CI de razón=Edad mental dividida entre edad cronológica y multiplicada por 100",
      "CI de desviación=Posición respecto al grupo de edad, con media 100 y desviación típica 15",
      "Stern (1912)=Propuso dividir la edad mental entre la cronológica",
      "Terman (1916)=Adaptó la escala de Binet en Estados Unidos y popularizó el CI",
      "Wechsler (1939)=Cambió el cociente de edades por la posición en el grupo de edad",
      "Army Alpha=Prueba colectiva verbal para reclutas que leían inglés",
      "Army Beta=Prueba colectiva no verbal para quienes no leían o no dominaban el inglés",
      "Yerkes=Dirigió el equipo que preparó los test del ejército en 1917"
    ],
    g: [
      "La adaptación estadounidense de la escala de Binet hecha por Terman se llama ___.|Stanford-Binet|Army Alpha|Army Beta",
      "Los test del ejército se aplicaron a unos ___ millones de reclutas.|1,7|7,1|17",
      "La prueba Army Beta era ___.|no verbal|verbal|individual",
      "El CI de desviación conserva el nombre de cociente por ___.|tradición|cálculo|precisión",
      "La escala de Binet se aplicaba de forma ___, y los test del ejército, de forma colectiva.|individual|masiva|adaptativa"
    ],
    tf: [
      "El CI que se usa hoy es el cociente entre la edad mental y la cronológica.|F|El actual es el CI de desviación (Wechsler, 1939), que indica la posición respecto al grupo de edad.",
      "Una prueba sin palabras puede seguir dependiendo de la cultura.|V",
      "El CI de razón se vuelve inadecuado en adultos porque la edad cronológica sigue creciendo y el rendimiento no.|V",
      "Las diferencias de media entre grupos de reclutas demostraron diferencias innatas.|F|Los grupos diferían en escolarización, idioma y práctica. Una diferencia de medias no dice cuál es su causa."
    ],
    q: [
      "Una niña de 10 años obtiene una edad mental de 12. ¿Cuál es su CI de razón?|120|83|102|12 entre 10, por 100, da 120. El 83 invierte el cociente y el 102 suma la diferencia a 100.",
      "Una persona obtiene un CI de desviación de 70. ¿Qué indica?|Dos desviaciones típicas bajo la media|Un 70 % de aciertos en la prueba|El 70 % del rendimiento esperado|La media es 100 y la desviación típica, 15: 70 − 100 son −30 puntos, es decir, −2 desviaciones típicas.",
      "Con el CI de razón, alguien de 40 años que rinde igual que a los 20 vería su CI reducido a la mitad. ¿Por qué?|Porque el denominador se ha duplicado|Porque su edad mental ha descendido|Porque la media del grupo ha subido|La edad cronológica pasa de 20 a 40 y el numerador no cambia. No ha perdido ninguna capacidad.",
      "¿Qué pregunta responde el CI de desviación?|Qué posición ocupa en su grupo de edad|A qué edad corresponde su rendimiento|Qué parte del contenido ha dominado|Wechsler dejó de buscar una edad equivalente y pasó a situar a cada persona entre las de su edad."
    ],
    inc: [
      "Sobre el CI y los test del ejército|Army Alpha era la prueba para quienes no leían inglés|Terman multiplicó por 100 el cociente de edades|Los datos del ejército se usaron en argumentos racistas|Alpha era la prueba verbal para quienes leían inglés. La no verbal era Beta."
    ],
    seq: [
      "Historia del cociente intelectual|Nivel mental de Binet y Simon>Cociente de Stern>Popularización por Terman>CI de desviación de Wechsler"
    ],
    cls: [
      "Tipo de CI|De razón: Stern y Terman; edad mental entre cronológica; inadecuado con adultos|De desviación: Wechsler; media 100 y desviación típica 15; posición en el grupo de edad"
    ] },
  { t: "Spearman, Thurstone, Lord y Rasch: nacen los modelos",
    tip: "Spearman (1904) aportó la corrección por atenuación, la base de la teoría clásica de los test y el factor general. Entre 1937 y 1959 la teoría clásica maduró, con alfa (1951) y la validez de constructo (1955). La teoría de respuesta al ítem surgió para separar la dificultad del ítem del nivel de la persona, con Rasch (1960) y Lord y Novick (1968). No sustituyó a la clásica: ambas coexisten.",
    v: [
      "Atenuación=Descenso de la correlación entre medidas debido a que tienen error",
      "Teoría clásica de los test=Modelo en que la puntuación observada es la verdadera más el error",
      "Factor general (g)=Explica para Spearman las correlaciones positivas entre pruebas intelectuales",
      "Aptitudes mentales primarias=Varios factores con los que Thurstone describió la inteligencia en 1938",
      "Cronbach (1951)=Autor del coeficiente alfa, estimable con una sola aplicación",
      "Cronbach y Meehl (1955)=Formularon la validez de constructo y la red nomológica",
      "Rasch (1960)=Modelo en el que los ítems solo difieren en dificultad",
      "Standards=Documento de referencia sobre test de AERA, APA y NCME"
    ],
    g: [
      "La ley del juicio comparativo la formuló ___ en 1927.|Thurstone|Spearman|Gulliksen",
      "La matriz multirrasgo-multimétodo la propusieron Campbell y ___ en 1959.|Fiske|Meehl|Novick",
      "Los capítulos sobre modelos de TRI del libro de Lord y Novick son de ___.|Birnbaum|Rasch|Guttman",
      "La edición vigente de los «Standards» es la de ___.|2014|1999|1985",
      "En España, ___ introdujo el análisis factorial y la psicometría moderna.|Mariano Yela|José Muñiz|Paula Elosua"
    ],
    tf: [
      "La teoría de respuesta al ítem ha sustituido a la teoría clásica en los cuestionarios actuales.|F|Ambas coexisten: muchos cuestionarios se construyen con la clásica, y la TRI destaca en bancos de ítems.",
      "En la teoría clásica, la dificultad de un ítem depende de quién lo contesta.|V",
      "Spearman y Brown publicaron en 1910, por separado, la fórmula que relaciona longitud y fiabilidad.|V",
      "La teoría de la generalizabilidad trata el error como una fuente única e indivisible.|F|Distingue varias fuentes de error. La presentaron Cronbach, Gleser, Nanda y Rajaratnam en 1972."
    ],
    q: [
      "Un mismo ítem parece fácil en una muestra de ingenieros y difícil en otra de escolares. ¿Qué modelo surgió para separar ítem y persona?|La teoría de respuesta al ítem|La teoría clásica de los test|La teoría del factor general|En la teoría clásica, la dificultad depende de quién contesta. La TRI relaciona nivel en el rasgo y probabilidad de acierto.",
      "¿Qué dos ideas publicó Spearman en 1904?|La atenuación y el factor general|El coeficiente alfa y el factor general|La atenuación y el juicio comparativo|El alfa es de Cronbach (1951) y el juicio comparativo, de Thurstone (1927).",
      "¿Qué sigue en debate sobre el factor g?|Si es una capacidad real o un resumen estadístico|Si las pruebas intelectuales correlacionan entre sí|Si fue propuesto por Spearman o por Thurstone|Las correlaciones positivas y la autoría no se discuten. Se discute qué naturaleza tiene el factor común.",
      "¿Qué aportó la obra de Lord y Novick (1968)?|Una formulación rigurosa de la teoría clásica|La primera fórmula para alargar un test|El primer método para escalar actitudes|Además, incluyó los capítulos de Birnbaum sobre modelos de teoría de respuesta al ítem."
    ],
    inc: [
      "Sobre los modelos psicométricos|Thurstone defendió un único factor de inteligencia|Gulliksen sistematizó la teoría clásica en 1950|Likert propuso un método sencillo para medir actitudes|Thurstone describió varias aptitudes mentales primarias. El factor general es de Spearman."
    ],
    seq: [
      "Hitos de los modelos psicométricos|Factor general de Spearman>Juicio comparativo de Thurstone>Alfa de Cronbach>Validez de constructo>Modelo de Rasch>Obra de Lord y Novick>Teoría de la generalizabilidad"
    ],
    cls: [
      "Autor y aportación|Spearman: corrección por atenuación; factor general|Thurstone: juicio comparativo; aptitudes mentales primarias|Cronbach: coeficiente alfa; validez de constructo con Meehl"
    ] }
] },
{ n: 3, t: "Los test y sus variedades", cap: 2, pir: "baja", mods: [
  { t: "Una muestra de conducta en condiciones iguales para todos",
    tip: "Un test es un procedimiento estandarizado para obtener y puntuar una muestra de conducta y hacer inferencias a partir de ella. Estandarizar permite atribuir las diferencias a las personas y no al procedimiento, y es compatible con adaptaciones de accesibilidad previstas y documentadas. El test aporta datos a la evaluación psicológica, pero no la sustituye.",
    v: [
      "Test=Procedimiento estandarizado para puntuar una muestra de conducta y hacer inferencias",
      "Estandarización=Uniformidad en las instrucciones, la aplicación y la corrección de una prueba",
      "Muestra de conducta=Selección de ítems entre todos los que podrían haberse planteado",
      "Puntuación con reglas=Criterio fijado de antemano para convertir las respuestas en números",
      "Inferencia justificada=Conclusión sobre un rasgo o conducta futura que se apoya en pruebas",
      "Adaptación de accesibilidad=Cambio previsto que elimina un obstáculo ajeno a lo que se mide",
      "Evaluación psicológica=Proceso que integra varias fuentes de datos y acaba en una decisión",
      "Autoinforme=Prueba en la que alguien informa de sí mismo, como un cuestionario o inventario"
    ],
    g: [
      "La estandarización permite atribuir las diferencias entre puntuaciones a las ___ y no al procedimiento.|personas|preguntas|reglas",
      "Si los ítems de vocabulario están bien elegidos, las 40 palabras ___ a miles de palabras posibles.|representan|sustituyen|eliminan",
      "Las conclusiones que van más allá de las respuestas necesitan evidencias de ___.|validez|velocidad|dificultad",
      "El test es un instrumento, y la evaluación psicológica, un ___.|proceso|resultado|cuestionario",
      "Suele reservarse la palabra ___ para las tareas con aciertos.|«prueba»|«inventario»|«escala»"
    ],
    tf: [
      "Ampliar la letra a una persona con baja visión, de forma prevista y documentada, puede mejorar la medida.|V",
      "Una puntuación alta en un cuestionario de ansiedad basta para concluir que hay un problema de ansiedad.|F|También es compatible con exámenes, café o una mala noche. Hace falta el proceso completo de evaluación.",
      "Lo que convierte un instrumento en test es que se llame «test» y no «escala» o «inventario».|F|Los nombres tienen límites borrosos. Lo decisivo es que se cumplan los cuatro rasgos de la definición.",
      "Dos correctores que sigan las reglas de puntuación deberían llegar a resultados iguales o muy parecidos.|V"
    ],
    q: [
      "Dos orientadoras aplican la misma prueba de atención. Una añade «lo importante es ir rápido» y su grupo falla más. ¿Qué se ha roto?|La estandarización|El muestreo de ítems|La regla de corrección|Las instrucciones han sido distintas, así que la diferencia entre grupos ya no informa solo de su atención.",
      "¿Qué diferencia a la evaluación psicológica de un test?|Integra datos de varias fuentes|Prescinde de las puntuaciones|Da una puntuación más exacta|La evaluación reúne entrevista, observación, historia y test, y termina en una formulación del caso y una decisión.",
      "Un examinador, por iniciativa propia, da más tiempo a quienes ve nerviosos. ¿Cómo se valora?|Es una improvisación que introduce ruido|Es una adaptación de accesibilidad|Es un ajuste propio de la estandarización|Las adaptaciones legítimas están previstas y documentadas. Cambiar las condiciones sobre la marcha altera la comparación.",
      "¿Qué rasgo de la definición de test exige evidencias de validez?|La inferencia a partir de la puntuación|La uniformidad de las instrucciones|La existencia de reglas de corrección|Concluir algo sobre un rasgo, una competencia o una conducta futura va más allá de las respuestas y necesita pruebas."
    ],
    inc: [
      "Sobre los test|Observan toda la conducta relevante de la persona|Aportan solo una parte de los datos de la evaluación|Fijan de antemano cómo se puntúan las respuestas|Un test observa una muestra de conducta, y de ella se infiere algo más general."
    ],
    seq: [],
    cls: [
      "Test o evaluación psicológica|Test: instrumento; respuestas a los ítems; una o varias puntuaciones|Evaluación psicológica: proceso; entrevista y observación; formulación del caso"
    ] },
  { t: "Rendimiento máximo y comportamiento típico",
    tip: "Los test de rendimiento máximo piden hacerlo lo mejor posible y tienen respuestas correctas. Los de comportamiento típico preguntan por lo habitual y no tienen aciertos, de modo que no se habla de dificultad, sino de media o intensidad. La frontera depende de la tarea, no del tema. Esta clasificación se combina con otras, porque las categorías son etiquetas compatibles.",
    v: [
      "Rendimiento máximo=Pruebas que piden hacerlo lo mejor posible y tienen respuestas correctas",
      "Comportamiento típico=Pruebas que preguntan por lo habitual, sin aciertos ni errores",
      "Test psicométrico=Puntúa con reglas explícitas y somete sus resultados a análisis de precisión",
      "Técnica proyectiva=Presenta estímulos ambiguos y deja una respuesta muy abierta",
      "Test no verbal=Se basa en figuras, manipulación o imágenes, sin ser por ello libre de cultura",
      "Deseabilidad social=Amenaza de los cuestionarios por el deseo de dar buena imagen",
      "Media o intensidad=Lo que sustituye a la dificultad en los ítems de personalidad",
      "Azar y falta de esfuerzo=Amenazas principales de las pruebas con respuestas correctas"
    ],
    g: [
      "Un cuestionario de intereses es un test de ___.|comportamiento típico|rendimiento máximo|potencia",
      "En un ítem de extraversión no tiene sentido hablar de ___.|dificultad|intensidad|acuerdo",
      "Las técnicas ___ utilizan estímulos ambiguos, como manchas de tinta.|proyectivas|psicométricas|adaptativas",
      "En una prueba de rendimiento máximo es fácil hacerlo ___ de forma intencionada.|peor|mejor|igual",
      "La frontera entre rendimiento máximo y comportamiento típico depende de la ___, no del tema.|tarea|edad|finalidad"
    ],
    tf: [
      "Un cuestionario de comportamiento típico se puede falsear en ambos sentidos.|V",
      "Un test no verbal está, por definición, libre de influencia cultural.|F|La familiaridad con los dibujos, el papel o la pantalla también se aprende.",
      "La creatividad puede medirse con una prueba de rendimiento máximo o con una de comportamiento típico.|V",
      "Un test no puede ser a la vez psicométrico, colectivo y de finalidad educativa.|F|Son etiquetas compatibles: una misma prueba ocupa un lugar en cada clasificación."
    ],
    q: [
      "A una persona se le pide idear en cinco minutos el mayor número de usos para un ladrillo. ¿Qué tipo de test es?|De rendimiento máximo|De comportamiento típico|De técnica proyectiva|Pide hacerlo lo mejor posible. Un cuestionario sobre aficiones creativas sería de comportamiento típico.",
      "¿Qué instrucción es propia de un test de comportamiento típico?|«Responde con sinceridad»|«Responde lo mejor que puedas»|«Responde antes que los demás»|No hay respuestas buenas ni malas. Pedir el mejor resultado es propio del rendimiento máximo.",
      "¿Cuál es una amenaza propia de los cuestionarios de personalidad?|La aquiescencia|El acierto al azar|La falta de tiempo|Junto con la deseabilidad social y la falta de introspección. El azar amenaza a las pruebas con respuestas correctas.",
      "Un informe dice que «Me gusta conocer gente nueva» es un ítem muy fácil. ¿Cuál es el error?|Habla de dificultad donde no hay aciertos|Habla de intensidad donde hay aciertos|Usa una media en vez de un percentil|En un ítem de comportamiento típico no se acierta: se está más o menos de acuerdo. Se habla de media o intensidad."
    ],
    inc: [
      "Sobre los tipos de test|Puntuar alto en personalidad indica más capacidad|Las pruebas de memoria son de rendimiento máximo|Los test verbales exigen comprender el lenguaje|En los test de comportamiento típico, puntuar alto indica más presencia del rasgo, no más capacidad."
    ],
    seq: [],
    cls: [
      "Tipo de test|Rendimiento máximo: prueba de atención; examen de anatomía; test de inteligencia|Comportamiento típico: cuestionario de actitudes; inventario de personalidad; escala de síntomas"
    ] },
  { t: "Velocidad, potencia y formas de aplicación",
    tip: "En un test de velocidad los ítems son fáciles y el tiempo escaso, y cuenta cuántos se completan. En uno de potencia la dificultad crece y el tiempo es amplio, y cuenta hasta dónde se llega. Pares-impares y alfa inflan la fiabilidad en los test de velocidad, donde son preferibles el test-retest o las formas paralelas. Un test informatizado solo es adaptativo si elige los ítems según las respuestas.",
    v: [
      "Test de velocidad=Ítems fáciles y poco tiempo, donde cuenta cuántos se completan",
      "Test de potencia=Ítems de dificultad creciente y tiempo amplio, donde cuenta hasta cuál se llega",
      "Aplicación individual=Permite observar cómo trabaja la persona, pero es costosa",
      "Aplicación colectiva=Es económica, pero pierde información sobre el proceso",
      "Test informatizado=Se presenta y corrige con un dispositivo, aunque los ítems sean fijos",
      "Test adaptativo informatizado=Elige cada ítem según las respuestas anteriores",
      "Pares-impares=Método que infla la fiabilidad si los ítems son fáciles y el tiempo, escaso",
      "Prueba situacional=Simula una situación, como una reunión difícil con un cliente"
    ],
    g: [
      "Tachar todas las letras «d» de una página en dos minutos es un test de ___.|velocidad|potencia|personalidad",
      "En un test de velocidad pura, alfa ___ la fiabilidad.|infla|reduce|anula",
      "Para estimar la fiabilidad de un test de velocidad es preferible el método de ___.|test-retest|pares-impares|alfa",
      "En un test adaptativo, quien acierta recibe después un ítem más ___.|difícil|fácil|breve",
      "Antes de usar en pantalla los baremos del papel, hay que comprobar que las puntuaciones son ___.|equivalentes|normales|ipsativas"
    ],
    tf: [
      "Todo test que se hace con ordenador es un test adaptativo.|F|Puede presentar los mismos ítems y en el mismo orden a todos. Solo es adaptativo si los elige según las respuestas.",
      "La mayoría de las pruebas reales mezclan velocidad y potencia.|V",
      "En un test de potencia, los ítems son tan fáciles que casi cualquiera los resolvería.|F|Eso describe un test de velocidad. En el de potencia, los ítems tienen dificultad creciente.",
      "La aplicación colectiva hace más difícil detectar el desánimo o la confusión de una persona.|V"
    ],
    q: [
      "En una prueba de velocidad pura, Noa completa 60 ítems sin fallos y deja el resto en blanco. ¿Qué puntuará en pares y en impares?|30 y 30|60 y 0|60 y 60|Avanza por las dos mitades a la vez. Por eso la correlación entre ellas sale muy alta de forma artificial.",
      "Una empresa pasa a pantalla su test de papel, con los mismos ítems y orden para todos. ¿Qué tipo de test resulta?|Informatizado, no adaptativo|Adaptativo, no informatizado|Informatizado y adaptativo|Los ítems no se eligen según las respuestas. El soporte digital no convierte un test en adaptativo.",
      "Un examen de historia con tiempo muy ajustado perjudica a una alumna que domina la materia y lee despacio. ¿Por qué es un problema?|La velocidad no es lo que se quiere medir|La potencia no es lo que se quiere medir|La aplicación colectiva impide comparar|Le resta puntos por una razón ajena a su conocimiento, salvo que el ritmo forme parte de lo que se mide.",
      "¿Cuándo es más arriesgado aplicar una prueba en casa y sin supervisión?|En una selección de personal|En un cuestionario de intereses|En una encuesta de aficiones|No se garantiza quién responde ni con qué ayudas, lo que pesa mucho más si se decide un contrato."
    ],
    inc: [
      "Sobre las formas de aplicación|La individual es más barata que la colectiva|La individual permite motivar a la persona|La colectiva ofrece condiciones iguales a muchos|La individual es costosa y requiere entrenamiento de quien aplica. La económica es la colectiva."
    ],
    seq: [],
    cls: [
      "Velocidad o potencia|Velocidad: ítems muy fáciles; tiempo escaso; cuenta cuántos se completan|Potencia: dificultad creciente; tiempo amplio; cuenta la dificultad alcanzada"
    ] },
  { t: "Comparar con un grupo o con un nivel de dominio",
    tip: "La interpretación referida a la norma compara con un grupo normativo y usa percentiles o puntuaciones típicas. La referida al criterio compara con un dominio o un punto de corte (Glaser, 1963). Las dos pueden llevar a conclusiones distintas con la misma puntuación. Normativa o criterial es la interpretación, no el test, y el percentil no es el porcentaje de aciertos.",
    v: [
      "Referida a la norma=Interpretación que compara la puntuación con las de un grupo",
      "Referida al criterio=Interpretación que compara con un dominio o un nivel de competencia",
      "Grupo normativo=Conjunto de personas con cuyas puntuaciones se compara un resultado",
      "Punto de corte=Puntuación a partir de la cual se considera apta a una persona",
      "Porcentaje de aciertos=Describe cuánto del test ha resuelto la persona",
      "Percentil=Porcentaje del grupo con una puntuación igual o inferior a la obtenida",
      "Glaser (1963)=Autor al que se asocia la distinción entre norma y criterio",
      "Criterio externo=Variable ajena al test que este intenta predecir, como el rendimiento laboral"
    ],
    g: [
      "Las puntuaciones típicas son propias de la interpretación referida ___.|a la norma|al criterio|al dominio",
      "Para acreditar una competencia interesa la interpretación referida ___.|al criterio|a la norma|al percentil",
      "Quien quiere ordenar personas ___ los ítems que todo el mundo acierta.|descarta|conserva|duplica",
      "En una distribución normal, una z de +1 equivale aproximadamente al percentil ___.|84|68|95",
      "Lo que es normativo o criterial, estrictamente, es ___.|la interpretación|el test|el ítem"
    ],
    tf: [
      "Un mismo resultado puede ser alto según la norma e insuficiente según el criterio.|V",
      "Acertar el 80 % de las preguntas equivale a estar en el percentil 80.|F|El porcentaje describe cuánto del test se ha resuelto. El percentil depende del grupo con el que se compara.",
      "Un test referido al criterio es el que tiene validez referida a un criterio.|F|En el primer caso, el criterio es un dominio o estándar. En el segundo, una variable externa que se predice.",
      "En una prueba de seguridad referida al criterio puede convenir conservar un ítem que todos aciertan.|V"
    ],
    q: [
      "Eva obtiene 46 puntos en un grupo con media 52 y desviación típica 4. ¿Cuál es su puntuación z?|−1,5|+1,5|−6|46 − 52 da −6, y −6 entre 4 da −1,5. El −6 olvida dividir entre la desviación típica.",
      "Iván acierta 36 de 45 preguntas, está en el percentil 90 y el corte es de 38. ¿Qué se concluye?|Alto en la norma y no apto en el criterio|Bajo en la norma y apto en el criterio|Alto en la norma y apto en el criterio|Supera a la mayoría del grupo, pero se queda a dos aciertos del corte. Son lecturas distintas de la misma puntuación.",
      "«Laura conoce el 90 % de las señales exigidas y supera el corte.» ¿De qué interpretación se trata?|Referida al criterio|Referida a la norma|Basada en percentiles|Se compara con un dominio y un punto de corte, no con otras personas.",
      "¿Qué requisito es clave en la interpretación referida a la norma?|Un grupo adecuado y actual|Un dominio bien definido|Un punto de corte justificado|Los otros dos son los requisitos de la interpretación referida al criterio."
    ],
    inc: [
      "Sobre norma y criterio|Un test criterial busca los ítems que más diferencian|Una prueba puede admitir las dos interpretaciones|El percentil cambia si cambia el grupo normativo|En la referida al criterio se prefieren ítems que representen el dominio, aunque casi todos los acierten."
    ],
    seq: [],
    cls: [
      "Tipo de interpretación|Referida a la norma: percentil; puntuación típica; seleccionar a los mejores|Referida al criterio: apto o no apto; porcentaje de dominio; acreditar competencias"
    ] }
] },
{ n: 4, t: "Diseñar un instrumento desde cero", cap: 2, pir: "baja", mods: [
  { t: "Diez pasos: de la necesidad al manual",
    tip: "Antes de construir un test hay que preguntarse si hace falta uno nuevo. Muñiz y Fonseca-Pedrero (2019) describen diez fases, del marco general a la versión final, en un proceso que no es lineal. El propósito lo condiciona todo: decir «este test es bueno» está incompleto si no se aclara para qué y para quién. La variable se define antes de redactar los ítems.",
    v: [
      "Marco general=Primera fase, que aclara para qué, para quién y en qué contexto se usará el test",
      "Especificaciones=Fase que decide cuántos ítems habrá, de qué contenido y con qué formato",
      "Edición=Fase en la que se cuida que la presentación sea clara y cómoda",
      "Otros instrumentos=Medidas elegidas para relacionarlas con las puntuaciones del test nuevo",
      "Propiedades psicométricas=Fase que analiza la calidad de los ítems y de las puntuaciones",
      "Manual del test=Explica fundamento, aplicación, evidencias, muestras y usos no apoyados",
      "Restricciones=Tiempo disponible, nivel lector, soporte y presupuesto que limitan el diseño",
      "Muñiz y Fonseca-Pedrero (2019)=Referencia en español sobre las diez fases de construcción"
    ],
    g: [
      "La secuencia clásica de diez pasos que va del propósito a las guías de uso es de ___.|Crocker y Algina|Campbell y Fiske|Cronbach y Meehl",
      "Para detectar a estudiantes que necesitan ayuda interesa la máxima precisión alrededor del ___.|punto de corte|valor medio|valor máximo",
      "Para comprobar si un taller funciona, el test debe ser sensible al ___.|cambio|azar|formato",
      "El proceso de construcción no es ___, porque el piloto obliga a menudo a volver a los ítems.|lineal|empírico|teórico",
      "Los baremos del test se incluyen en la fase de ___.|versión final|marco general|edición"
    ],
    tf: [
      "Si hay un test con buenas evidencias para la misma población y uso, suele ser más sensato utilizarlo.|V",
      "La redacción de los ítems es el primer paso en la construcción de un test.|F|Antes van el marco general, la definición de la variable y las especificaciones.",
      "La frase «este test es bueno» está completa si se acompaña de un coeficiente alto.|F|Falta decir para qué y para quién: las evidencias apoyan usos concretos en poblaciones concretas.",
      "El manual debe indicar también qué usos del test no están apoyados.|V"
    ],
    q: [
      "Un equipo redacta 80 preguntas sobre «resiliencia» y después discute qué entiende por ese término. ¿Qué error comete?|Escribe los ítems antes de definir la variable|Define la variable antes de escribir los ítems|Redacta más ítems de los que va a necesitar|La definición de la variable es la segunda fase y la construcción de los ítems, la cuarta. Redactar de más es aconsejable.",
      "Se quiere estudiar la relación entre ansiedad y sueño en una investigación. ¿Qué cuestionario interesa?|Uno corto que ordene en todo el rango|Uno muy preciso en torno al corte|Uno que acredite un nivel mínimo|Para investigar conviene ordenar bien a todas las personas. La precisión en el corte interesa para detectar casos.",
      "Según Muñiz y Fonseca-Pedrero, ¿qué fase va justo después de la edición?|Los estudios piloto|La aplicación|Las especificaciones|La edición es la quinta fase y los estudios piloto, la sexta. La aplicación a la muestra principal es la octava.",
      "Un cuestionario para niños de ocho años exige veinte minutos de lectura. ¿Qué se ha descuidado?|Las restricciones del marco general|La selección de otros instrumentos|Las propiedades psicométricas|El tiempo y el nivel lector se anotan en el marco general. El diseño falla aunque las preguntas sean excelentes."
    ],
    inc: [
      "Sobre la construcción de un test|El propósito no influye en la longitud del test|Un instrumento anticuado puede justificar uno nuevo|Sin manual no se reproducen las condiciones|El propósito condiciona los ítems elegidos, la longitud y las evidencias necesarias."
    ],
    seq: [
      "Primeras fases de la construcción de un test|Marco general>Definición de la variable>Especificaciones>Construcción de los ítems>Edición>Estudios piloto"
    ],
    cls: [
      "Propósito del test|Investigar: cuestionario corto; ordenar en todo el rango|Detectar: precisión en torno al corte; decidir quién necesita ayuda|Evaluar un taller: sensibilidad al cambio; posibilidad de repetirlo"
    ] },
  { t: "Delimitar la variable sin dejar huecos ni añadir ruido",
    tip: "La variable se define en tres planos: semántico (qué es y qué facetas tiene), operativo (en qué conductas se manifiesta) y sintáctico (cómo se relacionan las facetas entre sí y con otras variables). Delimitarla protege de dos amenazas: infrarrepresentación, cuando falta algo del constructo, y varianza irrelevante, cuando sobra algo ajeno. Añadir ítems con el mismo defecto da estabilidad, no pertinencia.",
    v: [
      "Definición semántica=Descripción de qué es la variable y de las facetas que la componen",
      "Definición operativa=Conductas observables en las que se manifiesta cada faceta",
      "Definición sintáctica=Relaciones de las facetas entre sí y de la variable con otras",
      "Red nomológica=Entramado de relaciones esperadas entre la variable y otras",
      "Infrarrepresentación=El test deja fuera una parte importante del constructo",
      "Varianza irrelevante=Variación de las puntuaciones debida a algo ajeno al constructo",
      "Faceta=Cada uno de los componentes en que se divide una variable",
      "Lista de exclusiones=Relación de aspectos próximos que no forman parte de la variable"
    ],
    g: [
      "«Me sudan las manos al recibir el examen» corresponde al plano ___ de la definición.|operativo|semántico|sintáctico",
      "Predecir que la variable se relacionará poco con la timidez pertenece a la definición ___.|sintáctica|semántica|operativa",
      "En la infrarrepresentación ___ algo del constructo.|falta|sobra|mejora",
      "Añadir ítems con el mismo defecto hace la puntuación más estable, pero no más ___.|pertinente|precisa|larga",
      "El entramado de relaciones esperadas entre variables se llama red ___.|nomológica|semántica|operativa"
    ],
    tf: [
      "Las amenazas al constructo son errores aleatorios que se compensan al añadir ítems.|F|Son defectos sistemáticos: si los ítems comparten el defecto, sumar más no hace la medida más pertinente.",
      "Un mismo test puede sufrir a la vez infrarrepresentación y varianza irrelevante.|V",
      "La definición sintáctica es la que permite poner a prueba el test frente a lo que predice la teoría.|V",
      "La definición sintáctica recoge las reglas gramaticales para redactar los ítems.|F|Describe cómo se relacionan las facetas entre sí y la variable con otras, es decir, la red nomológica."
    ],
    q: [
      "Un cuestionario de ansiedad ante los exámenes solo pregunta por sudor, temblores y palpitaciones. ¿Qué amenaza sufre?|Infrarrepresentación|Varianza irrelevante|Error aleatorio|Falta una parte del constructo: no recoge a quien se bloquea por la preocupación sin notar nada en el cuerpo.",
      "Un problema de matemáticas lleva un texto largo y enrevesado que perjudica a quien lee con dificultad. ¿Qué amenaza aparece?|Varianza irrelevante|Infrarrepresentación|Definición operativa|Se cuela la comprensión lectora, que es ajena a lo que se quiere medir.",
      "Un test da puntuaciones muy estables, pero casi todos sus ítems miden comprensión lectora y no cálculo. ¿Qué ilustra?|Que ser fiable no garantiza ser válido|Que ser válido no garantiza ser fiable|Que la estabilidad asegura la validez|Se puede medir con gran precisión algo distinto de lo que se anuncia.",
      "Se define la ansiedad ante los exámenes con tres facetas: preocupación, tensión corporal y evitación. ¿Qué plano es?|El semántico|El operativo|El sintáctico|Dice qué es la variable y qué facetas la componen. Las conductas concretas serían el plano operativo."
    ],
    inc: [
      "Sobre la delimitación de la variable|Lo que se relaciona con la variable forma parte de ella|Conviene listar qué incluye y qué excluye la variable|La definición sintáctica suele olvidarse|El perfeccionismo o la falta de estudio pueden relacionarse con la ansiedad ante los exámenes sin ser parte de ella."
    ],
    seq: [],
    cls: [
      "Amenaza al constructo|Infrarrepresentación: examen de inglés sin expresión oral; ansiedad medida solo con síntomas corporales|Varianza irrelevante: enunciados enrevesados en matemáticas; vocabulario deportivo que premia a aficionados"
    ] },
  { t: "La tabla de especificaciones y el banco inicial",
    tip: "La tabla de especificaciones cruza contenidos o facetas con procesos o situaciones e indica cuántos ítems lleva cada celda. Sus pesos expresan una teoría y deben justificarse. Se aconseja redactar al menos el doble de los ítems previstos, con las mismas proporciones. Después revisan los jueces, y al seleccionar los ítems finales hay que volver a la tabla para no perder facetas.",
    v: [
      "Tabla de especificaciones=Cuadrícula de contenidos por procesos con el número de ítems por celda",
      "Filas de la tabla=Contenidos o facetas de la variable",
      "Columnas de la tabla=Procesos, momentos o situaciones en que aparece la conducta",
      "Peso de una faceta=Proporción de ítems del test que se le dedica",
      "Banco inicial=Conjunto amplio de ítems redactados de más para poder descartar",
      "Jueces=Especialistas ajenos a la redacción que valoran claridad, pertenencia y relevancia",
      "Revisión de equidad=Busca ítems que reflejen el nivel económico más que la variable",
      "Grupos de discusión=Fuente de situaciones y palabras reales de la población destinataria"
    ],
    g: [
      "Para el banco inicial, Muñiz y Fonseca-Pedrero (2019) aconsejan redactar al menos ___ de los ítems previstos.|el doble|la mitad|el triple",
      "Los pesos de la tabla de especificaciones expresan una ___ sobre qué es central en la variable.|teoría|norma|varianza",
      "Los jueces que valoran los ítems deben ser ___ a su redacción.|ajenos|previos|favorables",
      "Un ítem que menciona la piscina de casa debe detectarse en la revisión de ___.|equidad|fiabilidad|longitud",
      "La tabla servirá también como prueba de que el ___ del test es representativo.|contenido|formato|baremo"
    ],
    tf: [
      "Elegir solo los ítems con mejores índices estadísticos puede crear infrarrepresentación.|V",
      "Si se duplica el total de ítems del banco, el reparto entre facetas deja de importar.|F|Hay que mantener las proporciones, o la celda más difícil de redactar puede quedarse sin recambios.",
      "Los pesos de la tabla son neutros y no necesitan justificación.|F|Expresan una teoría y se justifican con la bibliografía, con especialistas o con el tiempo dedicado a cada tema.",
      "La teoría y los instrumentos anteriores son una fuente de ideas para los ítems, sin copiarlos.|V"
    ],
    q: [
      "En un test de 40 ítems, 12 miden evitación. ¿Qué peso tiene esa faceta?|30 %|12 %|48 %|12 entre 40 da 0,30, es decir, el 30 %. El 12 % confunde el número de ítems con el porcentaje.",
      "Un test final tendrá 25 ítems y el 40 % medirá preocupación. Si el banco inicial tiene el doble de ítems, ¿cuántos serán de preocupación?|20|10|40|El banco tiene 50 ítems, y el 40 % de 50 son 20. Los 10 corresponden al test final.",
      "Tras el análisis, de un test de ansiedad sobreviven diez ítems de preocupación y ninguno de evitación. ¿Qué debió hacerse?|Volver a la tabla al seleccionar|Subir la exigencia estadística|Reducir el número de jueces|Guiarse solo por los índices ha dejado fuera una faceta. Hay que equilibrar estadística y cobertura del contenido.",
      "¿Qué valora un grupo de jueces en cada ítem?|Si es claro y propio de su faceta|Si discrimina bien en la muestra|Si lo acierta la mitad del grupo|También valoran su relevancia. La discriminación y la proporción de aciertos se obtienen con datos de respuestas."
    ],
    inc: [
      "Sobre las especificaciones del test|Se redactan tras elegir los ítems definitivos|Fijan también el tiempo y las instrucciones|Indican el formato de respuesta y la longitud|Las especificaciones son el plan previo a la redacción y guían también la selección final de los ítems."
    ],
    seq: [
      "De la tabla al test definitivo|Elaborar la tabla de especificaciones>Redactar el banco inicial>Revisar los ítems con jueces>Seleccionar los ítems definitivos volviendo a la tabla"
    ],
    cls: [] },
  { t: "Pruebas piloto, muestra y adaptación a otras culturas",
    tip: "El piloto cualitativo explora cómo se entienden los ítems, y el cuantitativo calcula sus primeros estadísticos. La muestra debe parecerse a la población, y «diez personas por ítem» no es una ley. Adaptar un test no es solo traducirlo: debe conservar el significado psicológico y aportar datos en la nueva población. La traducción inversa ayuda, pero no garantiza la equivalencia, y los baremos no se heredan.",
    v: [
      "Estudio piloto=Ensayo del instrumento antes de aplicarlo a la muestra principal",
      "Piloto cualitativo=Un grupo pequeño responde y explica cómo ha entendido cada ítem",
      "Piloto cuantitativo=Una muestra mayor permite calcular los primeros estadísticos de los ítems",
      "Entrevista cognitiva=Conversación para saber cómo interpreta cada ítem quien responde",
      "Adaptación de un test=Ajuste lingüístico y cultural que conserva el significado psicológico",
      "Traducción inversa=Traducir, volver al idioma original y comparar las dos versiones",
      "Directrices de la ITC=Dieciocho recomendaciones en seis bloques para llevar un test a otra cultura",
      "Correlación policórica=La adecuada para ítems ordinales al analizar su estructura factorial"
    ],
    g: [
      "Pensar en voz alta es una técnica propia del piloto ___.|cualitativo|cuantitativo|factorial",
      "Según Ferrando et al. (2022), con correlaciones policóricas el mínimo admisible son ___ personas.|200|100|50",
      "Al adaptar un ítem debe conservarse su significado ___, no sus palabras.|psicológico|literal|gramatical",
      "Para comparar las medias de dos países hay que demostrar antes la ___ del test.|invarianza|brevedad|popularidad",
      "Las directrices de la ITC de 2017 reúnen ___ recomendaciones.|18|10|6"
    ],
    tf: [
      "Una traducción inversa que regresa bien al original garantiza la equivalencia del test.|F|Una traducción literal y forzada también regresa bien. Hacen falta un comité que concilie y datos empíricos.",
      "Una muestra muy grande de universitarios no compensa que el test sea para alumnos de bachillerato.|V",
      "La regla de «diez personas por ítem» vale para cualquier análisis factorial.|F|No hay un número universal: depende de los ítems por factor, la varianza compartida y el tipo de correlación.",
      "Los baremos del país de origen no se pueden usar sin más en la versión adaptada.|V"
    ],
    q: [
      "«Antes de un examen pierdo el apetito» da respuestas muy variadas. Al hablar, varias personas dicen «nunca» porque estudian tras cenar. ¿Qué lo aclaró?|La entrevista cognitiva|El análisis cuantitativo|La traducción inversa|Los datos avisaron de que algo pasaba, y el piloto cualitativo explicó qué.",
      "Un test extranjero pregunta a adolescentes si conducen para ir a clase. Se traduce sin errores para España. ¿Qué problema queda?|El ítem pierde su función|El ítem gana dificultad|El ítem resulta ambiguo|En España no se conduce a los 16 años. Una traducción impecable puede cambiar la medida.",
      "¿Qué información aporta el piloto cuantitativo?|Medias, variabilidad y discriminación|Palabras ambiguas y opciones que faltan|Motivos de cada respuesta elegida|También detecta valores perdidos y descarta los ítems que funcionan claramente mal. Lo demás es propio del cualitativo.",
      "Se analizan los factores con una mitad de la muestra y se quiere comprobar el resultado con la otra. ¿Qué implica?|El doble de muestra|La mitad de los ítems|El doble de baremos|Cada mitad debe tener por sí sola un tamaño suficiente, así que se necesita el doble de personas."
    ],
    inc: [
      "Sobre la adaptación de test|Basta con una buena traducción para usar el test|El constructo debe tener sentido en la nueva cultura|Hay que informar de los cambios realizados|Se piden también piloto, datos de equivalencia, precisión y validez, y baremos de la nueva población."
    ],
    seq: [
      "Bloques de las directrices de la ITC (2017)|Precondición>Desarrollo>Confirmación>Administración>Puntuación e interpretación>Documentación"
    ],
    cls: [
      "Tipo de piloto|Cualitativo: entrevista cognitiva; pensar en voz alta; detectar palabras ambiguas|Cuantitativo: medias de los ítems; discriminación; valores perdidos"
    ] }
] }
);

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

// SAIMAP Psicología · Psicometría · Unidades 09–12
window.COURSE.units.push(
{ n: 9, t: "Aplicar la precisión a personas y grupos", cap: 3, pir: "alta", mods: [
  { t: "Intervalos para la puntuación verdadera",
    tip: "Una puntuación debe acompañarse de un margen de error. El intervalo clásico se centra en la puntuación observada y suma y resta z veces el error típico de medida. El de regresión se centra en la puntuación verdadera estimada, más próxima a la media, y el de Chebychev no supone ninguna forma del error, pero es muy ancho. El 95 % describe el procedimiento, no la probabilidad de un intervalo concreto.",
    v: [
      "Intervalo clásico=Margen centrado en la puntuación observada que supone errores normales",
      "Regresión a la media=Acercamiento de la puntuación verdadera estimada al promedio del grupo",
      "Error típico de medida=Valor que se multiplica por z para obtener el margen del intervalo clásico",
      "Error de estimación=Error típico de medida multiplicado por la raíz del coeficiente de fiabilidad",
      "Desigualdad de Chebychev=Vía que no supone ninguna forma para los errores y da márgenes muy anchos",
      "Nivel de confianza=Porcentaje de intervalos que contendrían el valor verdadero al repetir el proceso",
      "Puntuación verdadera estimada=Centro del intervalo que se construye con el modelo de regresión",
      "Error sistemático=Desviación que el intervalo no recoge y que es un problema de validez"
    ],
    g: [
      "El intervalo construido con el modelo de regresión se centra en la puntuación ___.|verdadera estimada|observada directa|media del grupo",
      "Cuanto ___ es la fiabilidad, mayor es el desplazamiento de la estimación hacia la media.|menor|mayor|más estable",
      "Para garantizar el 95 % con Chebychev hay que alejarse ___ errores típicos.|4,47|1,96|2,58",
      "Si la fiabilidad fuera 0, la mejor estimación para cualquier persona sería ___.|la media del grupo|su puntuación observada|la puntuación máxima",
      "El intervalo de confianza de una puntuación cubre solo el error ___.|aleatorio|sistemático|de validez"
    ],
    tf: [
      "A una persona con un CI observado de 70 le corresponde, por regresión, una puntuación verdadera estimada algo mayor que 70.|V",
      "Un intervalo del 95 % ya calculado tiene un 95 % de probabilidad de contener la puntuación verdadera.|F|El 95 % describe el procedimiento: de muchos intervalos así construidos, unos 95 de cada 100 la contendrían.",
      "La regresión a la media solo corrige las puntuaciones altas, porque son las que se benefician de la suerte.|F|Actúa en las dos direcciones: las puntuaciones bajas también se acercan a la media.",
      "Con una fiabilidad de 1, la puntuación verdadera estimada por regresión coincide con la observada.|V"
    ],
    q: [
      "Una persona obtiene 130 en un test con media 100 y fiabilidad 0,80. ¿Cuál es su puntuación verdadera estimada por regresión?|124|104|126|0,80 × (130 − 100) + 100 da 124. La estimación se acerca a la media del grupo.",
      "Un paciente obtiene 60 en una escala con desviación típica 10 y fiabilidad 0,91. ¿Cuál es su intervalo clásico del 95 %?|De 54 a 66|De 57 a 63|De 40 a 80|El error típico de medida es 10 × √0,09, es decir, 3. Con 1,96 × 3 el margen es de 5,9 puntos.",
      "Un test tiene un error típico de medida de 5 y una fiabilidad de 0,64. ¿Cuánto vale el error de la puntuación verdadera estimada?|4,0|3,2|3,0|Se multiplica por la raíz de la fiabilidad: 5 × 0,80 da 4. Con 0,64 sin raíz saldría 3,2.",
      "¿Qué exige el intervalo de regresión que no exige el clásico?|Conocer la media del grupo de referencia|Asumir un error distinto por persona|Renunciar a la normalidad del error|La estimación se desplaza hacia la media, así que hay que decidir qué grupo se toma como referencia."
    ],
    inc: [
      "Sobre los intervalos para la puntuación verdadera|Un intervalo estrecho garantiza que el test mide bien el constructo|El de Chebychev es el más ancho porque no supone ninguna forma|El de regresión resulta más estrecho que el clásico del mismo nivel|El intervalo cubre el error aleatorio. Que el test mida el constructo es una cuestión de validez."
    ],
    seq: [
      "Intervalo de regresión, ya estimada la puntuación verdadera|Calcular el error típico de medida>Obtener con él el error de estimación>Multiplicar el error de estimación por el valor z>Sumar y restar ese margen a la puntuación estimada"
    ],
    cls: [
      "Tipo de intervalo|Clásico: centrado en la puntuación observada; margen con el error típico de medida|Regresión: desplazado hacia la media; exige un grupo de referencia|Chebychev: sin supuestos sobre la forma; 4,47 errores típicos para el 95 %"
    ] },
  { t: "Diferencias entre puntuaciones y cambio fiable",
    tip: "Al restar dos puntuaciones, sus errores se acumulan, de modo que una diferencia tiene más error que cada puntuación por separado. Su fiabilidad baja cuanto más correlacionan los dos test. El índice de cambio fiable de Jacobson y Truax (1991) indica si un cambio supera el error de medida. No prueba por sí solo que el cambio sea clínicamente significativo ni que se deba al tratamiento.",
    v: [
      "Error típico de la diferencia=Raíz de la suma de los cuadrados de los dos errores típicos de medida",
      "Índice de cambio fiable=Resta entre dos medidas de la misma persona dividida por su error típico",
      "Jacobson y Truax (1991)=Autores que propusieron un índice para valorar el cambio individual",
      "Cambio mínimo fiable=Puntos que hay que superar para descartar el error de medida como explicación",
      "Cambio clínicamente significativo=Además de fiable, lleva a la zona propia de la población sin el problema",
      "Diferencia infrecuente=La que se da en poca gente, según se consulta en los baremos",
      "Diferencia relevante=La que tiene consecuencias en la vida de la persona",
      "Fiabilidad de las diferencias=Precisión de una resta de test, menor cuanto más correlacionan entre sí"
    ],
    g: [
      "Al restar dos puntuaciones, sus errores de medida ___.|se acumulan|se compensan|se anulan",
      "Cuanto más correlacionan dos test, ___ fiable es la diferencia entre ellos.|menos|más|igual de",
      "Al 95 %, un cambio es fiable si el valor absoluto del índice supera ___.|1,96|1,64|2,58",
      "Para comparar dos puntuaciones de un perfil, ambas deben estar en la misma ___.|escala|muestra|ocasión",
      "Para saber si una diferencia es infrecuente hay que consultar ___.|los baremos|el error típico|la fiabilidad"
    ],
    tf: [
      "Dos test muy fiables pueden dar lugar a una diferencia poco fiable.|V",
      "Una diferencia estadísticamente significativa entre dos puntuaciones es, por ello, poco frecuente en la población.|F|Puede ser significativa y darse en mucha gente. La frecuencia se consulta en los baremos.",
      "Un índice de cambio fiable de −2,40 tras una terapia demuestra que la mejoría se debe al tratamiento.|F|Solo indica que el cambio supera el error de medida. Para atribuirlo a la terapia hace falta un diseño con comparación.",
      "Jacobson y Truax exigían que el cambio fuera fiable y que la persona pasara a una zona propia de la población sin el problema.|V"
    ],
    q: [
      "Una paciente baja de 40 a 25 en una escala de depresión con un error típico de medida de 5. ¿Qué se concluye al 95 %?|Que el cambio es fiable|Que el cambio no es fiable|Que la terapia es eficaz|El índice es −15 / (5 × √2), es decir, −2,12. Supera 1,96 en valor absoluto, pero no informa de la causa.",
      "Dos escalas de un perfil tienen errores típicos de medida de 3 y 4. ¿Qué diferencia hace falta al 95 %?|9,8 puntos|13,7 puntos|6,9 puntos|El error de la diferencia es √(9 + 16), es decir, 5. Por 1,96 da 9,8. Sumar 3 y 4 sin elevar al cuadrado daría 13,7.",
      "Dos test con varianzas iguales tienen fiabilidades de 0,90 y 0,80 y correlacionan 0,50. ¿Qué fiabilidad tiene su diferencia?|0,70|0,85|0,35|(0,85 − 0,50) / (1 − 0,50) da 0,70. La media de las dos fiabilidades, 0,85, no descuenta la correlación.",
      "Un paciente mejora 12 puntos y el cambio mínimo fiable de la escala es 12,4. ¿Qué interpretación es correcta?|No se puede descartar el error de medida|Se ha demostrado que no hay mejoría|La mejoría es fiable, pero no clínica|No alcanzar el umbral no demuestra ausencia de mejoría. El instrumento no permite descartar el error."
    ],
    inc: [
      "Sobre la comparación de puntuaciones|Restar dos test elimina el error y deja la varianza verdadera|El error de la diferencia supera al de cada puntuación|El cambio fiable no identifica la causa de la mejoría|Al restar desaparece la varianza verdadera común y queda sobre todo el error."
    ],
    seq: [
      "Comprobar si un cambio es fiable|Calcular el error típico de medida>Multiplicarlo por √2 para obtener el error de la diferencia>Dividir entre ese error la puntuación final menos la inicial>Comparar el resultado con ±1,96"
    ],
    cls: [] },
  { t: "Alargar el test y ampliar la muestra",
    tip: "Spearman-Brown predice la fiabilidad al multiplicar por k la longitud del test con ítems paralelos. La mejora tiene rendimientos decrecientes. El coeficiente también sube en grupos heterogéneos y baja en los homogéneos, aunque el error típico de medida no cambie. Tener más personas parecidas no hace más fiable el test: solo hace más precisa la estimación de su fiabilidad.",
    v: [
      "Spearman-Brown=Fórmula que predice la fiabilidad al cambiar la longitud del test",
      "k en Spearman-Brown=Número de veces que se multiplica la longitud del test",
      "Rendimientos decrecientes=Cada ampliación del test mejora la fiabilidad menos que la anterior",
      "Ítems paralelos=Condición que deben cumplir las preguntas nuevas para que valga la predicción",
      "Grupo heterogéneo=Mucha varianza verdadera, por lo que el coeficiente de fiabilidad sube",
      "Grupo homogéneo=Poca varianza verdadera, por lo que el coeficiente de fiabilidad baja",
      "Test de velocidad=Prueba en la que la consistencia interna sale inflada",
      "Corrección subjetiva=Forma de puntuar que introduce error y rebaja el coeficiente"
    ],
    g: [
      "Si el número de ítems necesario sale 41,1, se redondea a ___.|42|41|40",
      "Aplicar Spearman-Brown con k menor que 1 sirve para ___ el test.|acortar|alargar|equiparar",
      "La corrección de las dos mitades es el caso particular en que k vale ___.|2|1|0,5",
      "Reducir a la mitad un test con fiabilidad 0,90 la deja en ___.|0,82|0,45|0,95",
      "Con ítems más discriminativos y de dificultad ___, el coeficiente de fiabilidad sube.|media|extrema|muy baja"
    ],
    tf: [
      "Al duplicar su longitud, un test con fiabilidad 0,80 gana menos que uno con fiabilidad 0,50.|V",
      "Un grupo más homogéneo aumenta la fiabilidad, porque las personas responden de forma más parecida.|F|La reduce: hay menos varianza verdadera con el mismo error.",
      "Si el grupo es menos variable, en el modelo clásico aumenta el error típico de medida y por eso baja el coeficiente.|F|En el modelo, el error típico de medida se mantiene constante. Lo que cambia es el coeficiente.",
      "Añadir tantos ítems que la gente se canse puede impedir la mejora que predice Spearman-Brown.|V"
    ],
    q: [
      "Un test de 10 ítems tiene una fiabilidad de 0,60 y se quiere llegar a 0,90. ¿Cuántos ítems paralelos hay que añadir?|50|60|15|k es 0,90 × 0,40 / (0,60 × 0,10), es decir, 6. El total son 60 ítems, así que se añaden 50.",
      "Un test con fiabilidad 0,50 se alarga hasta el triple con ítems paralelos. ¿Qué fiabilidad se espera?|0,75|0,67|0,83|3 × 0,50 / (1 + 2 × 0,50) da 0,75. El valor 0,67 corresponde a duplicar el test.",
      "Un test con fiabilidad 0,90 y desviación típica 20 se aplica a un grupo con desviación típica 10. Si el error no cambia, ¿qué coeficiente se espera?|0,60|0,80|0,45|1 − 400 × 0,10 / 100 da 0,60. Con desviaciones típicas en lugar de varianzas saldría 0,80.",
      "Un equipo quiere mejorar la fiabilidad y pasa de 200 a 800 participantes del mismo perfil. ¿Qué conseguirá?|Una estimación más precisa|Un coeficiente más elevado|Un error de medida menor|Más personas parecidas no hacen más fiable el test. El coeficiente subiría si aportaran diversidad."
    ],
    inc: [
      "Sobre los factores que influyen en la fiabilidad|Duplicar el número de ítems duplica el coeficiente|Un grupo más diverso suele elevar el coeficiente|Las condiciones de aplicación variables la rebajan|Con una fiabilidad de 0,50, duplicar el test con ítems paralelos la lleva a 0,67, no a 1."
    ],
    seq: [],
    cls: [
      "Efecto sobre el coeficiente de fiabilidad|Sube: más ítems paralelos; grupo más heterogéneo; ítems más discriminativos|Baja: corrección subjetiva; grupo más homogéneo; acortar el test"
    ] },
  { t: "Generalizabilidad y test de dominio",
    tip: "La teoría de la generalizabilidad separa las fuentes de error, llamadas facetas. El estudio G estima los componentes de varianza y el estudio D decide cómo medir. El coeficiente G sirve para decisiones relativas, y Φ, para las absolutas, por lo que Φ nunca supera a G. En los test de dominio interesa la consistencia de la clasificación: si cada persona quedaría en el mismo lado del corte.",
    v: [
      "Faceta=Fuente de error que se estudia por separado, como jueces, temas u ocasiones",
      "Estudio G=Estima los componentes de varianza de personas, jueces y sus interacciones",
      "Estudio D=Usa los componentes de varianza para decidir cuántos jueces u ocasiones compensan",
      "Coeficiente G=Precisión para decisiones relativas, análoga al coeficiente de fiabilidad",
      "Coeficiente Φ=Precisión para decisiones absolutas, que cuenta como error la severidad de los jueces",
      "Proporción de acuerdo=Parte de las personas que reciben la misma clasificación en dos formas",
      "Kappa=Índice de acuerdo que descuenta las coincidencias debidas al azar",
      "Coeficiente de Livingston=Tiene en cuenta la distancia entre la media del grupo y el punto de corte"
    ],
    g: [
      "La teoría de la generalizabilidad estima la varianza de cada faceta con la lógica del análisis ___.|de varianza|factorial|de regresión",
      "En un concurso en el que solo cuenta el orden entre candidatos se usa el coeficiente ___.|G|Φ|kappa",
      "Si la media del grupo coincide con el corte, el coeficiente de Livingston equivale a ___.|la fiabilidad|la kappa|la unidad",
      "Decidir cuántos jueces compensan corresponde al estudio ___.|D|G|piloto",
      "La teoría de la generalizabilidad se debe a ___ y colaboradores (1972).|Cronbach|Livingston|Hambleton"
    ],
    tf: [
      "El coeficiente Φ puede superar a G cuando los jueces son muy severos.|F|Φ añade como error la severidad de los jueces, así que nunca es mayor que G.",
      "En un test de dominio, un coeficiente clásico bajo puede convivir con decisiones de apto o no apto acertadas.|V",
      "Si la media del grupo se aleja del corte, el coeficiente de Livingston aumenta.|V",
      "Un coeficiente de Livingston alto indica que el error de medida de cada persona es menor.|F|No reduce el error individual, y quienes quedan junto al corte siguen siendo los casos difíciles."
    ],
    q: [
      "Un examen práctico se aprueba con una nota mínima fija y lo puntúan varios jueces. ¿Qué coeficiente interesa?|El coeficiente Φ|El coeficiente G|El coeficiente alfa|Es una decisión absoluta: importa el nivel alcanzado y la severidad de los jueces también es error.",
      "Dos jueces puntúan a todos. Los componentes de varianza son 8 para personas, 2 para jueces y 4 para el residuo. ¿Cuánto vale G?|0,80|0,73|0,67|8 / (8 + 4/2) da 0,80. Al incluir también a los jueces se obtiene Φ, que es 0,73.",
      "De 100 aspirantes, 60 aprueban las dos formas de un test, 25 suspenden ambas y 15 cambian de resultado. ¿Qué proporción de acuerdo hay?|0,85|0,60|0,70|Se suman las dos clasificaciones coincidentes: (60 + 25) / 100. Para descontar el azar se añade kappa.",
      "Un test tiene fiabilidad 0,60 y varianza 25, y la media está a 5 puntos del corte. ¿Cuánto vale el coeficiente de Livingston?|0,80|0,60|0,90|(0,60 × 25 + 25) / (25 + 25) da 40 / 50, es decir, 0,80. Valdría 0,60 si la media coincidiera con el corte."
    ],
    inc: [
      "Sobre la generalizabilidad|Reúne todo el error en un único componente aleatorio|Distingue entre decisiones relativas y absolutas|Estima la varianza que aporta cada faceta|Reunir todo el error en un solo componente es propio de la teoría clásica. La generalizabilidad lo separa en facetas."
    ],
    seq: [],
    cls: [
      "Tipo de decisión|Relativa: orden en un concurso; coeficiente G|Absoluta: examen con nota mínima; coeficiente Φ; la severidad de los jueces es error"
    ] }
] },
{ n: 10, t: "Examinar los ítems uno a uno", cap: 4, pir: "alta", mods: [
  { t: "¿Fácil o difícil? La proporción de aciertos",
    tip: "El índice de dificultad p es la proporción de aciertos, de modo que un valor alto indica un ítem fácil. La varianza de un ítem dicotómico es p·q y alcanza su máximo, 0,25, cuando p vale 0,50. La corrección del azar descuenta los aciertos esperables por adivinación. El índice depende de la muestra y no tiene sentido en los test de comportamiento típico, donde se habla de intensidad.",
    v: [
      "Índice de dificultad=Proporción de personas que aciertan el ítem",
      "Varianza del ítem dicotómico=Producto de la proporción de aciertos por la de fallos",
      "Análisis cualitativo de ítems=Revisión de si cada pregunta es clara y pertinente",
      "Análisis cuantitativo de ítems=Estudio de cómo se comportan las preguntas con datos reales",
      "Corrección del azar=Descuento de los aciertos esperables por adivinación",
      "Intensidad del ítem=Término que sustituye a la dificultad en el comportamiento típico",
      "p de 0,50=Valor en el que la varianza de un ítem 0/1 es máxima",
      "Dificultad próxima al corte=La que interesa para decidir quién supera un nivel"
    ],
    g: [
      "La varianza máxima de un ítem dicotómico es ___.|0,25|0,50|1,00",
      "La fórmula clásica de corrección supone que todo error procede ___.|del azar|de la fatiga|de una idea equivocada",
      "Con cuatro opciones, la dificultad que más diferencia se sitúa en torno a ___.|0,625|0,500|0,250",
      "En las pruebas de rendimiento es habitual empezar con unos pocos ítems muy ___.|fáciles|difíciles|discriminativos",
      "En un ítem de ansiedad puntuado de 1 a 5 se estudian la ___ y la dispersión.|media|dificultad|facilidad"
    ],
    tf: [
      "Un ítem con un índice de dificultad de 0,90 es muy difícil.|F|Lo acierta el 90 % de las personas: es muy fácil en esa muestra.",
      "La corrección clásica del azar puede tratar como adivinación errores debidos a un conocimiento parcial.|V",
      "Como la varianza es máxima con p de 0,50, todos los ítems de un test deben tener esa dificultad.|F|Depende del uso: para seleccionar a unos pocos, por ejemplo, convienen dificultades próximas al corte.",
      "Un ítem que aciertan todas las personas tiene una varianza nula.|V"
    ],
    q: [
      "En un ítem de cuatro opciones hay 70 aciertos y 30 errores entre 100 personas. ¿Cuánto vale la p corregida?|0,60|0,70|0,40|(70 − 30/3) / 100 da 0,60. Restar todos los errores sin dividirlos entre 3 daría 0,40.",
      "Una alumna contesta un examen de 50 preguntas con tres opciones: 36 aciertos, 10 errores y 4 omisiones. ¿Cuál es su puntuación corregida?|31|26|29|36 − 10/2 da 31. Se divide entre el número de opciones menos una, y las omisiones no restan.",
      "Un ítem lo aciertan 180 de 200 personas. ¿Cuál es su varianza?|0,09|0,90|0,30|p es 0,90 y q es 0,10: su producto es 0,09. El valor 0,30 es la desviación típica.",
      "Se quiere seleccionar a unas pocas personas con un nivel muy alto. ¿Qué ítems convienen más?|Los de p baja, cerca del corte|Los de p alta, para dar confianza|Los de p media, por su varianza|Para decidir quién supera un nivel interesan dificultades próximas al corte, que aquí es exigente."
    ],
    inc: [
      "Sobre el índice de dificultad|Es una propiedad fija del ítem, igual en toda muestra|Funciona en realidad como un índice de facilidad|Se aplica en los test de rendimiento máximo|La p depende de la muestra: la misma pregunta puede ser difícil en primero y fácil en un máster."
    ],
    seq: [],
    cls: [] },
  { t: "¿Distingue a quien sabe de quien no?",
    tip: "La discriminación indica si aciertan más quienes tienen más nivel. El índice D resta las proporciones de acierto de los grupos superior e inferior, habitualmente el 27 % de cada extremo. La correlación ítem-total corregida excluye el propio ítem del total. Un valor negativo es una señal de alarma: clave errónea, enunciado ambiguo o ítem inverso sin recodificar.",
    v: [
      "Índice D=Resta entre las proporciones de acierto de los grupos superior e inferior",
      "Discriminación=Capacidad de un ítem para diferenciar a quienes tienen más y menos nivel",
      "Kelley (1939)=Recomendó formar los grupos extremos con el 27 % de las personas",
      "Ebel (1965)=Propuso los cortes orientativos más citados para interpretar D",
      "Correlación ítem-total corregida=Relación del ítem con la suma de los demás, sin contarlo a él",
      "Biserial puntual=Correlación de Pearson aplicada a una variable 0/1",
      "Biserial=Supone una variable continua y normal tras el acierto o el error",
      "Discriminación negativa=Aciertan más las personas con menos nivel"
    ],
    g: [
      "Según los cortes de Ebel, un ítem con una D inferior a ___ debe descartarse o rehacerse.|0,20|0,30|0,40",
      "La inflación de la correlación ítem-total sin corregir es mayor en los test ___.|cortos|largos|fáciles",
      "Con los mismos datos, la correlación biserial es, en valor absoluto, ___ que la biserial puntual.|mayor|menor|más estable",
      "Si todas las personas aciertan un ítem, su índice D vale ___.|0|1|−1",
      "Con 300 personas, cada grupo extremo formado según Kelley tiene ___.|81 personas|27 personas|150 personas"
    ],
    tf: [
      "Un ítem con D de −0,45 discrimina bien, porque lo que importa es el tamaño y no el signo.|F|El signo importa: aciertan más quienes tienen menos nivel, y el ítem trabaja en contra del test.",
      "Un ítem muy fácil situado al principio puede tener una D baja y, aun así, cumplir su función.|V",
      "La correlación ítem-total corregida se calcula con el total del test sin ese ítem.|V",
      "Un ítem con alta discriminación garantiza que el test mide el constructo que pretende.|F|Solo indica que va en la dirección del total. Si el total mide otra cosa, el ítem también la medirá."
    ],
    q: [
      "En grupos extremos de 50 personas, aciertan un ítem 35 del superior y 15 del inferior. ¿Cuánto vale D?|0,40|0,20|0,50|35/50 − 15/50 es 0,70 − 0,30, es decir, 0,40. Según Ebel, una discriminación muy buena.",
      "En una escala de ansiedad, «me siento tranquilo» correlaciona −0,50 con el total. ¿Qué conviene comprobar primero?|Si se recodificó antes de sumar|Si es demasiado fácil para la muestra|Si convendría eliminarlo del test|Es un ítem redactado en sentido contrario. Si se sumó sin invertir, puede ser excelente una vez recodificado.",
      "¿Qué coeficiente relaciona el total con un ítem de acierto o error tratado como dicotómico real?|Biserial puntual|Biserial|Tetracórica|La biserial supone, en cambio, un continuo normal partido en dos tras la respuesta.",
      "¿Por qué se prefiere la correlación ítem-total corregida a la no corregida?|Evita que el ítem se correlacione consigo|Descuenta los aciertos debidos al azar|Compensa la dificultad extrema del ítem|El ítem forma parte del total, y esa parte común infla la correlación, sobre todo en test cortos."
    ],
    inc: [
      "Sobre la discriminación de los ítems|El índice D va de 0 a 1 y no depende de la dificultad|Una clave mal puesta puede dar una D negativa|La correlación ítem-total usa a todas las personas|D va de −1 a +1 y depende de la dificultad: si todos aciertan o todos fallan, vale 0."
    ],
    seq: [
      "Cálculo del índice D|Ordenar a las personas por su puntuación total>Tomar el 27 % superior y el inferior>Calcular la proporción de aciertos de cada grupo>Restar la del inferior a la del superior"
    ],
    cls: [
      "Valoración de D según Ebel|Muy buena: 0,45; 0,52|Conviene revisar: 0,22; 0,27|Descartar o rehacer: 0,10; 0,15"
    ] },
  { t: "Qué aportan las opciones incorrectas",
    tip: "Un distractor funciona si lo elige más el grupo bajo que el alto, si atrae al menos a un 5 % de las personas y si no supera a la clave en el grupo alto. Los patrones anómalos sugieren hipótesis: una clave errónea, un enunciado ambiguo o una opción absurda. Según Rodriguez (2005), tres opciones suelen bastar. Con muestras pequeñas hay que interpretar los recuentos con prudencia.",
    v: [
      "Análisis de distractores=Recuento de quién elige cada opción en los grupos alto y bajo",
      "Distractor=Opción incorrecta que debe atraer sobre todo a quien no sabe",
      "Regla del 5 %=Porcentaje mínimo orientativo de personas que deben elegir cada opción incorrecta",
      "Recuentos de un piloto pequeño=Sirven para detectar problemas gruesos, no para dictar sentencia",
      "Opción que nadie elige=Suele ser absurda o delatarse por su redacción",
      "Muchas omisiones=Sugieren enunciado confuso, falta de tiempo o penalización",
      "Valor diagnóstico del distractor=Utilidad de una opción que recoge un error conceptual muy extendido",
      "Reparto del grupo alto=Elección dispersa que sugiere enunciado ambiguo o contenido no aprendido"
    ],
    g: [
      "Visto por separado, un distractor que funciona tiene una discriminación ___.|negativa|positiva|nula",
      "Si el grupo alto prefiere un distractor, hay que sospechar de ___.|una clave errónea|la falta de tiempo|un error muy extendido",
      "Como regla práctica, cada distractor debe elegirlo al menos un ___ de las personas.|5 %|27 %|15 %",
      "Ante un distractor que nadie elige, suele ser mejor ___ que buscar un sustituto forzado.|eliminarlo|invertirlo|duplicarlo",
      "Un ítem de cuatro opciones con un distractor absurdo funciona como uno de ___.|tres|cuatro|cinco"
    ],
    tf: [
      "Un distractor funciona bien cuando lo eligen por igual el grupo alto y el grupo bajo.|F|Debe elegirlo más el grupo bajo, lo contrario que la clave.",
      "Un distractor que atrae a casi todo el grupo bajo puede ser útil porque señala un error conceptual extendido.|V",
      "Pasar de tres a cinco opciones suele mejorar de forma relevante las puntuaciones.|F|Según Rodriguez (2005), tres opciones suelen bastar, y los distractores de más acaban a menudo en relleno.",
      "En un piloto con 30 personas, que nadie elija un distractor puede deberse a la casualidad.|V"
    ],
    q: [
      "Con 40 personas por grupo, la clave la eligen 12 del grupo alto y 10 del bajo, y la opción B, 25 del alto y 8 del bajo. ¿Qué se revisa primero?|Si B es la clave real|Si B resulta absurda|Si falta tiempo al grupo|El grupo alto prefiere B: puede haber una clave errónea o dos respuestas defendibles.",
      "Con 50 personas por grupo, ¿qué reparto corresponde al distractor que mejor funciona?|4 del alto y 18 del bajo|18 del alto y 4 del bajo|11 del alto y 11 del bajo|Un buen distractor atrae a bastantes personas y lo elige más el grupo bajo que el alto.",
      "En un ítem de cuatro opciones, un distractor lo elige el 1 % de 500 personas. ¿Qué decisión es más razonable?|Eliminarlo y dejar tres opciones|Conservarlo por su buena calidad|Convertirlo en una segunda clave|No llega al 5 % orientativo, y con tres opciones el ítem suele perder muy poco.",
      "Al analizar un ítem, el grupo alto se reparte entre todas las opciones. ¿Qué hipótesis es más plausible?|El enunciado es ambiguo|Un distractor es absurdo|El ítem es demasiado fácil|También puede ocurrir que el contenido no se haya aprendido. En ambos casos, quien más puntúa no identifica la clave."
    ],
    inc: [
      "Sobre el análisis de distractores|Deben repartirse siempre las respuestas en partes iguales|Deben resultar poco convincentes para quien sabe|Preguntar por qué se eligió cada opción ayuda a revisarlos|El reparto igual es solo un punto de partida. Importa más que atraigan a alguien y en la dirección correcta."
    ],
    seq: [],
    cls: [
      "Patrón observado y posible causa|Clave dudosa: el grupo alto prefiere un distractor; hay dos respuestas defendibles|Opción inútil: nadie la elige; se delata por su redacción|Error extendido: atrae a casi todo el grupo bajo; tiene valor diagnóstico"
    ] },
  { t: "Elegir ítems: aportación a la fiabilidad y a la validez",
    tip: "El índice de fiabilidad del ítem multiplica su desviación típica por su correlación con el total, y el de validez, por su correlación con un criterio externo. El cociente entre las sumas de validez y de fiabilidad da el coeficiente de validez del test. Según la paradoja de la atenuación (Loevinger, 1954), un test muy homogéneo puede predecir peor un criterio complejo. Ningún ítem se elimina solo por un número.",
    v: [
      "Índice de fiabilidad del ítem=Desviación típica del ítem por su correlación con el total",
      "Índice de validez del ítem=Desviación típica del ítem por su correlación con un criterio externo",
      "Criterio externo=Aquello que se quiere predecir con el test",
      "Paradoja de la atenuación=Aumentar mucho la homogeneidad puede reducir la validez",
      "Loevinger (1954)=Referencia del conflicto entre homogeneidad y validez",
      "Desviación típica dicotómica=Raíz del producto de las proporciones de aciertos y de fallos",
      "Suma de índices de fiabilidad=Equivale a la desviación típica del test si se usa el total completo",
      "Comprobación con datos nuevos=Protege de elegir ítems por las casualidades de una muestra"
    ],
    g: [
      "La suma de los índices de ___ de los ítems es la desviación típica del test.|fiabilidad|validez|dificultad",
      "Para predecir un criterio complejo conviene conservar ítems ___.|variados|idénticos|muy fáciles",
      "Para medir un único rasgo con precisión pesa más el índice de ___ del ítem.|fiabilidad|validez|dificultad",
      "Los ítems elegidos por sus índices en una muestra suelen rendir algo ___ en otra.|peor|mejor|más rápido",
      "En un ítem dicotómico, el índice de fiabilidad usa la ___ de p·q.|raíz|mitad|inversa"
    ],
    tf: [
      "Eliminar un ítem puede subir el alfa y, a la vez, bajar la correlación del test con el criterio.|V",
      "El índice de validez de un ítem se obtiene con su correlación con el total del test.|F|Se usa la correlación con un criterio externo. Con el total se obtiene el índice de fiabilidad.",
      "El ítem que menos se parece a los demás es siempre el que menos ayuda a predecir.|F|Puede recoger una parte del criterio que los demás no cubren y ser el que mejor predice.",
      "Si un ítem es el único que pregunta por una faceta, quitarlo deja un hueco en la tabla de especificaciones.|V"
    ],
    q: [
      "Un ítem dicotómico tiene una p de 0,50 y correlaciona 0,60 con el total. ¿Cuál es su índice de fiabilidad?|0,30|0,15|0,60|La desviación típica es √0,25, es decir, 0,50, y 0,50 × 0,60 da 0,30. Con la varianza saldría 0,15.",
      "En un test, los índices de validez de los ítems suman 0,60 y los de fiabilidad, 1,50. ¿Cuál es el coeficiente de validez?|0,40|0,90|0,25|Se divide la suma de índices de validez entre la de índices de fiabilidad: 0,60 / 1,50 da 0,40.",
      "Una empresa quiere predecir un desempeño complejo. Un ítem correlaciona poco con el total y mucho con el criterio. ¿Qué conviene?|Conservarlo por su aportación|Eliminarlo para subir el alfa|Duplicarlo con ítems idénticos|Si el objetivo es predecir, pesa más el índice de validez. Quitarlo puede subir alfa y bajar la predicción.",
      "Un ítem tiene una p de 0,80 y correlaciona 0,50 con el criterio. ¿Cuál es su índice de validez?|0,20|0,08|0,40|√(0,80 × 0,20) es 0,40, y 0,40 × 0,50 da 0,20. Con la varianza, 0,16, saldría 0,08."
    ],
    inc: [
      "Sobre la selección de ítems|Cuanto más homogéneo es un test, mejor predice un criterio|Antes de eliminar un ítem conviene ver qué faceta cubre|La elección de índices depende del propósito del test|La paradoja de la atenuación describe lo contrario: la homogeneidad excesiva puede reducir la validez."
    ],
    seq: [],
    cls: [
      "Índice que interesa|Fiabilidad del ítem: usa la correlación con el total; medir un único rasgo|Validez del ítem: usa la correlación con el criterio; predecir un resultado complejo"
    ] }
] },
{ n: 11, t: "Qué significa que una interpretación sea válida", cap: 4, pir: "alta", mods: [
  { t: "De «correlaciona con algo» al argumento de validez",
    tip: "La validez es de las interpretaciones y los usos, no del test. Es cuestión de grado y un proceso abierto. El concepto pasó por una etapa operacional (Guilford), una trinitaria (contenido, criterio y constructo), una unificada (Messick, 1989) y una argumental (Kane, 2013). La red nomológica es de Cronbach y Meehl (1955), no de Messick.",
    v: [
      "Validez=Grado en que pruebas y teoría apoyan una interpretación y un uso",
      "Etapa operacional=Un test vale para todo aquello con lo que correlaciona",
      "Etapa trinitaria=Distingue tres clases: contenido, criterio y constructo",
      "Red nomológica=Relaciones que la teoría predice entre constructos y conductas observables",
      "Cronbach y Meehl (1955)=Plantearon cómo validar un constructo sin un criterio perfecto",
      "Messick (1989)=Describió la validez como un juicio global unificado",
      "Kane (2013)=Propuso explicitar las inferencias y poner a prueba la más débil",
      "Loevinger (1957)=Defendió que la validez de constructo abarcaba a las demás"
    ],
    g: [
      "La idea de que un test es válido para todo aquello con lo que correlaciona es de ___ (1946).|Guilford|Messick|Loevinger",
      "Messick distinguió en 1995 ___ aspectos de una validez única.|seis|tres|cinco",
      "El enfoque ___ busca el eslabón más débil de una cadena de inferencias.|argumental|operacional|trinitario",
      "La red nomológica se planteó para constructos sin un ___ perfecto.|criterio|test|baremo",
      "La etapa trinitaria animó a tratar la validez como una lista de ___.|casillas|inferencias|consecuencias"
    ],
    tf: [
      "La validez es cuestión de grado, no de sí o no.|V",
      "La red nomológica es una aportación de Messick a la validez unificada.|F|La propusieron Cronbach y Meehl (1955).",
      "Una vez validado en una muestra amplia, un test puede usarse con cualquier población.|F|La evidencia vale para una interpretación, un uso y una población concretos.",
      "Los seis aspectos de Messick son facetas de una sola validez y no seis clases separadas.|V"
    ],
    q: [
      "Un centro asigna tutorías con un cuestionario muy estable, pero no sabe si la tutoría ayuda a quien puntúa bajo. ¿Qué falta, según Kane?|Probar otra inferencia de la cadena|Repetir el estudio de estabilidad|Hallar un criterio sin ningún error|Cada inferencia pide pruebas distintas. Un buen dato de estabilidad no dice nada sobre el beneficio de la tutoría.",
      "Una investigadora espera que su escala de soledad se relacione con tener poco apoyo social y apenas con la estatura. ¿Qué concepto aplica?|La red nomológica|La validez aparente|El enfoque operacional|La teoría predice con qué debe relacionarse el constructo y con qué no (Cronbach y Meehl, 1955).",
      "¿Cuál era el inconveniente de la etapa operacional?|No explicaba por qué predecía|No usaba datos de correlación|No servía para predecir|Si la prueba predecía, se daba por buena, pero no se sabía qué se estaba midiendo.",
      "Para Borsboom, Mellenbergh y van Heerden (2004), un test es válido si…|el atributo existe y causa las medidas|las consecuencias de su uso son positivas|correlaciona con un criterio externo|Es una idea más simple y exigente que la de Messick, y forma parte del debate actual."
    ],
    inc: [
      "Sobre el concepto actual de validez|Es una propiedad del test que se comprueba una sola vez|Nuevos datos pueden reforzar o debilitar el argumento|Un dato sobre una inferencia no sirve para las demás|La validez es de las interpretaciones y los usos, y validar es un proceso abierto."
    ],
    seq: [
      "Evolución del concepto de validez|Operacional>Trinitaria>Unificada>Argumental"
    ],
    cls: [
      "Autor y aportación|Cronbach y Meehl: red nomológica; constructos sin criterio perfecto|Messick: juicio global unificado; seis aspectos|Kane: cadena de inferencias; buscar el eslabón más débil"
    ] },
  { t: "Las cinco fuentes de evidencia",
    tip: "Desde 1999, los Standards de AERA, APA y NCME no hablan de tipos de validez, sino de cinco fuentes de evidencia: contenido, procesos de respuesta, estructura interna, relaciones con otras variables y consecuencias. La edición vigente es la de 2014. Ni la fiabilidad, que es necesaria pero no suficiente, ni la validez aparente son una fuente.",
    v: [
      "Fuente de contenido=Examina si los ítems representan bien lo que se quiere medir",
      "Procesos de respuesta=Examina si las personas contestan pensando en lo que se pretende",
      "Estructura interna=Examina si los ítems se agrupan como predice la teoría",
      "Relaciones con otras variables=Incluye las antiguas validez de criterio, convergente y discriminante",
      "Consecuencias=Examina qué efectos tiene usar el test",
      "Validez aparente=Que el test parezca medir lo que pretende a ojos de quien lo contesta",
      "Standards=Referencia internacional elaborada por AERA, APA y NCME",
      "Fiabilidad=Condición necesaria, pero no suficiente, para una interpretación válida"
    ],
    g: [
      "La edición vigente de los Standards es la de ___.|2014|1999|1985",
      "Los Standards dejaron de hablar de «tipos de validez» en la edición de ___.|1999|1985|2014",
      "El análisis factorial aporta evidencia sobre ___.|la estructura interna|el contenido|los procesos de respuesta",
      "La validez aparente influye sobre todo en ___ de quien responde.|la colaboración|la puntuación verdadera|la estabilidad",
      "En un examen de conocimientos, la fuente esencial es ___.|el contenido|la estructura interna|la validez aparente"
    ],
    tf: [
      "La fiabilidad es una de las cinco fuentes de evidencia de los Standards de 2014.|F|Es necesaria, pero no figura entre las cinco. Es una trampa típica del PIR.",
      "La antigua validez concurrente pertenece hoy a la fuente de relaciones con otras variables.|V",
      "A veces interesa que el objetivo de un test no sea evidente, para reducir las respuestas dirigidas a quedar bien.|V",
      "Una correlación alta con un criterio compensa que el cuestionario deje fuera la mitad del constructo.|F|Las fuentes no se compensan como las notas de un curso. Se valora la coherencia del conjunto."
    ],
    q: [
      "¿Cuál de estas es una fuente de evidencia de validez según los Standards de 2014?|Las consecuencias del uso|La fiabilidad de la medida|La validez aparente del test|Las otras cuatro son contenido, procesos de respuesta, estructura interna y relaciones con otras variables.",
      "Un equipo comprueba si una escala funciona igual en distintos países antes de comparar medias. ¿A qué fuente contribuye?|A la estructura interna|A las consecuencias|A los procesos de respuesta|La invarianza, como el análisis factorial, aporta evidencia sobre la estructura interna.",
      "Una báscula marca siempre tres kilos de más. ¿Qué ilustra este ejemplo?|Que lo consistente puede ser erróneo|Que lo erróneo nunca es consistente|Que la validez garantiza la precisión|Es muy consistente y se equivoca siempre: la fiabilidad es necesaria, pero no suficiente.",
      "En un cribado clínico, además de las consecuencias de los errores, interesa sobre todo…|la capacidad para distinguir casos|la apariencia de las preguntas|el número de ítems del cuestionario|Las fuentes que más pesan dependen de lo que se afirme y de lo que esté en juego."
    ],
    inc: [
      "Sobre las fuentes de evidencia|Todo test exige las cinco con la misma intensidad|Los Standards las describen en lugar de tipos de validez|Todas sirven a una interpretación y un uso|La evidencia necesaria depende de lo que se afirme y de lo que esté en juego."
    ],
    seq: [],
    cls: [
      "Fuente que aporta cada estudio|Estructura interna: análisis factorial; invarianza entre grupos|Relaciones con otras variables: correlación con otra escala; predicción de un criterio|Procesos de respuesta: pensar en voz alta; entrevista cognitiva"
    ] },
  { t: "El juicio de expertos sobre el contenido",
    tip: "La evidencia de contenido examina la relevancia de cada ítem y la representatividad del conjunto. La razón de validez de contenido de Lawshe va de −1 a +1 y vale 0 si la mitad de los jueces ve esencial el ítem. La V de Aiken y el I-CVI van de 0 a 1. Estos índices valoran ítem por ítem, así que también hay que preguntar qué falta.",
    v: [
      "Relevancia=Que cada ítem pertenezca al dominio que se mide",
      "Representatividad=Que el conjunto de ítems cubra el dominio sin huecos ni excesos",
      "CVR de Lawshe=Compara los votos de «esencial» con la mitad de los jueces",
      "V de Aiken=Índice de 0 a 1 basado en la puntuación de los jueces en una escala",
      "I-CVI=Proporción de jueces que consideran relevante el ítem",
      "Congruencia ítem-objetivo=Grado en que los jueces asignan el ítem a la faceta prevista",
      "Ayre y Scally (2014)=Recalcularon los valores críticos de la tabla original de Lawshe",
      "Infrarrepresentación del constructo=Fallo de representatividad: queda fuera parte del dominio"
    ],
    g: [
      "La congruencia ítem-objetivo se debe a Rovinelli y ___.|Hambleton|Lawshe|Beck",
      "El CVR de Lawshe vale 0 cuando ve esencial el ítem ___ de los jueces.|la mitad|ninguno|la totalidad",
      "El fallo de relevancia de un ítem se corresponde con la varianza ___ para el constructo.|irrelevante|verdadera|común",
      "Con pocos jueces se exige un CVR más alto porque coincidir por azar es más ___.|fácil|difícil|infrecuente",
      "El I-CVI es muy sencillo, pero no descuenta las coincidencias debidas ___.|al azar|a la dificultad|a la severidad"
    ],
    tf: [
      "Un índice de acuerdo excelente en todos los ítems asegura que el test cubre el dominio completo.|F|Los índices valoran ítem por ítem. El conjunto puede dejar fuera una faceta entera.",
      "Conviene contar también con personas de la población a la que se dirige el test.|V",
      "La V de Aiken puede tomar valores negativos si los jueces puntúan bajo.|F|Va de 0 a 1. El índice que puede ser negativo es el CVR de Lawshe.",
      "Los comentarios escritos de los jueces suelen ser más útiles para mejorar un ítem que su puntuación.|V"
    ],
    q: [
      "De 10 jueces, 8 consideran «esencial» un ítem. ¿Cuánto vale el CVR de Lawshe?|0,60|0,80|0,40|(8 − 5) / 5 da 0,60. El valor 0,80 es la proporción simple de jueces.",
      "Cinco jueces puntúan un ítem de 1 a 5 con 5, 5, 4, 4 y 4. ¿Cuánto vale la V de Aiken?|0,85|0,88|0,68|Al restar 1 quedan 4, 4, 3, 3 y 3, que suman 17. Entre 5 × 4 da 0,85. Sin restar 1 saldría 0,88 (22/25).",
      "Un examen final de cocina solo pregunta por postres, y los jueces ven relevante cada pregunta. ¿Qué falla?|La representatividad|La relevancia|La validez aparente|Cada ítem pertenece al dominio, pero el conjunto deja fuera el resto de la cocina.",
      "Con 10 jueces, el CVR de un ítem es −0,40. ¿Cuántos lo consideran esencial?|3 jueces|4 jueces|6 jueces|(3 − 5) / 5 da −0,40. Un valor negativo significa que lo ve esencial menos de la mitad."
    ],
    inc: [
      "Sobre los índices de validez de contenido|El CVR de Lawshe exige puntuar el ítem en una escala de 1 a 5|La V de Aiken indica qué parte del máximo posible se logra|El I-CVI es la proporción de jueces que lo ven relevante|En el CVR se pregunta si el ítem es esencial. La puntuación en una escala es propia de la V de Aiken."
    ],
    seq: [
      "Juicio de expertos|Definir el dominio y sus facetas>Elegir a las personas expertas>Pedir que valoren cada ítem sin influirse>Resumir el acuerdo y revisar los comentarios"
    ],
    cls: [
      "Índice de acuerdo|CVR de Lawshe: pregunta si es esencial; va de −1 a +1|V de Aiken: pide puntuar en una escala; resta el valor mínimo a cada puntuación|I-CVI: pregunta si es relevante; proporción simple de jueces"
    ] },
  { t: "Procesos de respuesta y consecuencias",
    tip: "Los procesos de respuesta se estudian pensando en voz alta, con entrevistas cognitivas, tiempos de respuesta y seguimiento ocular, y también importan los de quien puntúa. Una consecuencia negativa cuestiona la interpretación solo si procede de infrarrepresentación del constructo o de varianza irrelevante. Si el test mide bien, es un problema de política o de decisión sobre el uso.",
    v: [
      "Pensar en voz alta=La persona verbaliza sus pensamientos mientras contesta",
      "Entrevista cognitiva=Se pregunta después cómo se entendió el ítem y se eligió la opción",
      "Tiempos de respuesta=Permiten sospechar que no se ha leído el enunciado",
      "Seguimiento ocular=Muestra qué partes del ítem se miran y cuáles se ignoran",
      "Consecuencia prevista=Efecto buscado al usar un test",
      "Consecuencia no prevista=Efecto que no se buscaba, como dedicar las clases a entrenar la prueba",
      "Varianza irrelevante=Parte de la puntuación ajena al constructo",
      "Responsable del uso nuevo=Quien emplea el test para otra cosa y debe justificarlo"
    ],
    g: [
      "Para estudiar lo que ocurre ___ se pide a la persona que piense en voz alta.|mientras contesta|antes de contestar|al corregir la prueba",
      "Contestar en un segundo a un enunciado de tres líneas sugiere que ___.|no se ha leído|es muy claro|es muy relevante",
      "Si una prueba mide bien pero su uso tiene efectos indeseables, hay un problema de ___.|política|interpretación|fiabilidad",
      "Para los usos que recomienda, debe aportar pruebas ___.|quien construye el test|quien contesta el test|quien corrige el test",
      "Las entrevistas cognitivas resultan baratas y reveladoras en la fase ___.|piloto|de baremación|de equiparación"
    ],
    tf: [
      "Toda consecuencia negativa del uso de un test cuestiona la validez de sus puntuaciones.|F|Solo si procede de infrarrepresentación del constructo o de varianza irrelevante.",
      "Los procesos de respuesta incluyen también los de quien puntúa la prueba.|V",
      "Que los autores del test no previeran una consecuencia negativa demuestra un fallo de medida.|F|La falta de previsión importa para decidir el uso, pero no prueba por sí sola un fallo de medida.",
      "Los datos a favor de usar un cuestionario en investigación no lo legitiman para decidir una baja médica.|V"
    ],
    q: [
      "Una persona contesta que no le ha costado concentrarse porque está de vacaciones y no ha tenido que hacerlo. ¿Qué fuente revela el problema?|Los procesos de respuesta|La estructura interna|Las consecuencias del uso|La puntuación será baja por un motivo ajeno al constructo, y una entrevista cognitiva lo mostraría.",
      "Una prueba para telefonistas exige un vocabulario literario que el puesto no requiere, y perjudica a quienes aprendieron el idioma de adultos. ¿Qué ocurre?|Hay varianza irrelevante|Hay infrarrepresentación|Hay una diferencia real|La prueba mide algo ajeno al constructo, y eso cuestiona la interpretación de las puntuaciones.",
      "¿Qué distingue la entrevista cognitiva de pensar en voz alta?|Se indaga después de responder|Se mide el tiempo de respuesta|Se registra el movimiento ocular|Pensar en voz alta es simultáneo a la respuesta. La entrevista pregunta después cómo se entendió el ítem.",
      "Se implanta una prueba para ofrecer refuerzo de lectura, y el profesorado dedica las clases a entrenarla. ¿Qué tipo de consecuencia es?|Una no prevista|Una prevista|Una irrelevante|La prevista era que mejorase el alumnado con dificultades. Entrenar la prueba es un efecto no buscado."
    ],
    inc: [
      "Sobre los procesos de respuesta y las consecuencias|Son las dos fuentes más estudiadas en la práctica|Unas pocas entrevistas bastan para hallar malentendidos|La infrarrepresentación cuestiona la interpretación|Son las menos estudiadas en la práctica, aunque a menudo descubren los problemas más interesantes."
    ],
    seq: [],
    cls: [
      "Qué implica una consecuencia negativa|Cuestiona la interpretación: infrarrepresentación del constructo; varianza irrelevante|Problema de decisión sobre el uso: se mide bien con efectos indeseables; la diferencia entre grupos es real"
    ] }
] },
{ n: 12, t: "Predecir y decidir con test", cap: 4, pir: "alta", mods: [
  { t: "Correlación y regresión con un criterio",
    tip: "El coeficiente de validez es la correlación entre el test y un criterio externo, medido a la vez (concurrente), después (predictiva) o antes (retrospectiva). Con la recta de regresión se hace el pronóstico, y el error típico de estimación indica su margen. Incluso un coeficiente excelente para la EFPA, como 0,50, deja una predicción individual muy abierta.",
    v: [
      "Criterio=Variable externa que interesa pronosticar o que sirve de referencia",
      "Coeficiente de validez=Correlación entre el test y un criterio externo",
      "Evidencia concurrente=El test y el criterio se miden a la vez",
      "Evidencia predictiva=El criterio se mide después del test",
      "Error típico de estimación=Dispersión de los valores reales del criterio en torno a los pronosticados",
      "Coeficiente de determinación=Proporción de varianza del criterio asociada al test",
      "Validez incremental=Aumento de R² al añadir un test a los predictores ya usados",
      "Coeficiente de alienación=Parte de la incertidumbre que permanece tras el pronóstico"
    ],
    g: [
      "Si quien valora el criterio conoce el resultado del test, hay ___ del criterio.|contaminación|atenuación|restricción",
      "La correlación entre dos variables dicotómicas reales es el coeficiente ___.|phi|tetracórico|biserial",
      "Entre dos variables dicotomizadas a partir de un continuo se usa la correlación ___.|tetracórica|phi|biserial puntual",
      "Según la EFPA, un coeficiente de validez es inadecuado si es inferior a ___.|0,20|0,35|0,50",
      "Cuando el criterio se obtuvo antes que el test, la evidencia es ___.|retrospectiva|predictiva|concurrente"
    ],
    tf: [
      "Un coeficiente de validez de 0,50 permite pronósticos individuales muy precisos.|F|Aunque la EFPA lo considera excelente, solo explica el 25 % de la varianza y el margen individual es amplio.",
      "El coeficiente de valor predictivo indica cuánto se reduce el error respecto a pronosticar la media a todo el mundo.|V",
      "La validez diferencial es otro nombre de la evidencia discriminante.|F|La diferencial se refiere a relaciones entre test y criterio que cambian de un grupo a otro.",
      "La evidencia concurrente es útil para sustituir una evaluación larga por otra breve.|V"
    ],
    q: [
      "Un test tiene media 100 y desviación típica 15, y el criterio, media 50 y desviación típica 10. Con una validez de 0,60, ¿qué criterio se pronostica a quien obtiene 130?|62|70|68|50 + 0,60 × (10/15) × 30 da 62. Olvidar el cociente de desviaciones típicas daría 68.",
      "El criterio tiene una desviación típica de 10 y la validez del test es 0,80. ¿Cuánto vale el error típico de estimación?|6,0|3,6|2,0|10 × √(1 − 0,64) da 10 × 0,60, es decir, 6. Olvidar la raíz daría 3,6.",
      "Un test tiene una validez de 0,60. ¿Cuánto vale su coeficiente de valor predictivo?|0,20|0,36|0,80|La alienación es √(1 − 0,36), es decir, 0,80, y 1 − 0,80 da 0,20. El 0,36 es el coeficiente de determinación.",
      "Las notas previas explican el 30 % de la varianza del rendimiento y, al añadir un test, se llega al 38 %. ¿Qué expresan los 8 puntos?|La validez incremental|La validez diferencial|La validez concurrente|Es el aumento de R² que aporta el test sobre los predictores que ya se usaban."
    ],
    inc: [
      "Sobre el criterio y su medida|Un criterio de referencia no necesita ser fiable|Un buen criterio es relevante y accesible|En selección interesa la evidencia predictiva|Un buen criterio debe ser también fiable y estar libre de contaminación."
    ],
    seq: [],
    cls: [
      "Coeficiente según las variables|Con alguna dicotómica real: biserial puntual; phi|Con alguna dicotomizada: biserial; tetracórica|Con dos ordinales: Spearman; policórica"
    ] },
  { t: "Atenuación, longitud y restricción del rango",
    tip: "La fiabilidad pone techo a la validez: el máximo es el índice de fiabilidad, es decir, la raíz del coeficiente. La corrección por atenuación estima la correlación sin error de medida, y en decisiones prácticas suele corregirse solo el criterio. Alargar el test sube la validez mucho menos que la fiabilidad. La restricción del rango suele rebajar la correlación con el criterio.",
    v: [
      "Atenuación=Reducción de una correlación causada por el error de medida",
      "Índice de fiabilidad=Raíz del coeficiente, que actúa como tope de la validez",
      "Corrección por atenuación=Estimación de la correlación entre las puntuaciones verdaderas",
      "Spearman (1904)=Autor que propuso corregir la correlación por el error de medida",
      "Restricción del rango=Pérdida de variabilidad de la muestra que suele rebajar la correlación",
      "Caso 2 de Thorndike=Corrección aplicable si se seleccionó directamente con el test",
      "Corrección solo del criterio=La habitual en la práctica, porque el test se usará con su error",
      "Valor corregido superior a 1=Indicio de fiabilidades infraestimadas o supuestos incumplidos"
    ],
    g: [
      "La validez máxima teórica de un test es ___ de su coeficiente de fiabilidad.|la raíz cuadrada|el cuadrado|la mitad",
      "Al alargar el test con ítems paralelos, la validez sube ___ la fiabilidad.|menos que|igual que|más que",
      "Entre personas admitidas por su puntuación alta, la correlación con el criterio suele salir ___.|rebajada|inflada|negativa",
      "En la corrección de Thorndike, u es la desviación típica sin restringir dividida entre la ___.|restringida|del criterio|del error",
      "La corrección por atenuación no mejora el test: es una estimación ___.|teórica|empírica|individual"
    ],
    tf: [
      "Un test muy fiable puede carecer de validez para predecir un criterio.|V",
      "Corregir por atenuación el test y el criterio indica cómo predecirá el test al usarlo en la práctica.|F|El test se aplicará con su error. Por eso, en decisiones prácticas suele corregirse solo el criterio.",
      "Con suficientes ítems paralelos, un test puede alcanzar cualquier validez que se desee.|F|Hay un tope: con validez 0,40 y fiabilidad 0,70, no se puede superar 0,48.",
      "Aplicar la corrección por restricción del rango con un u supuesto sin datos puede inflar la validez.|V"
    ],
    q: [
      "Un test tiene una fiabilidad de 0,81 y el criterio, de 0,49. ¿Cuál es la correlación máxima teórica entre ambos?|0,63|0,90|0,40|√(0,81 × 0,49) da 0,90 × 0,70, es decir, 0,63. El 0,90 solo tiene en cuenta la fiabilidad del test.",
      "Un test y un criterio correlacionan 0,35, y ambos tienen una fiabilidad de 0,70. ¿Cuál es la correlación corregida por atenuación en ambas variables?|0,50|0,42|0,71|0,35 / √(0,70 × 0,70) da 0,50. Corregir solo una de las dos variables daría 0,42.",
      "Una empresa decide si usará un test con validez 0,40. La fiabilidad del criterio es 0,64 y la del test, 0,81. ¿Qué valor corregido interesa?|0,50|0,56|0,44|Se corrige solo el criterio: 0,40 / √0,64 da 0,50. El test se aplicará con el error que tiene.",
      "Una academia correlaciona su prueba de acceso con las notas solo entre los admitidos, y el valor es muy bajo. ¿Qué explicación encaja mejor con ese diseño?|La restricción del rango|La contaminación del criterio|La longitud de la prueba|Como todos puntuaron alto, hay poca variabilidad en la prueba y la correlación baja."
    ],
    inc: [
      "Sobre la relación entre fiabilidad y validez|Si la fiabilidad es alta, la validez también lo será|El error de medida limita la correlación con el criterio|Si falta validez, suele ser mejor medir algo distinto|La relación va en un solo sentido: la fiabilidad limita la validez, pero no la garantiza."
    ],
    seq: [],
    cls: [] },
  { t: "Seleccionar personas: aciertos, fallos y tasas base",
    tip: "Con un punto de corte en el test y otro en el criterio hay dos tipos de acierto y dos de error. La utilidad de un test depende a la vez de su validez, de la tasa base y de la razón de selección (Taylor y Russell, 1939). Subir el corte reduce los falsos positivos y aumenta los falsos negativos. Sackett et al. (2022) rebajaron la validez atribuida a varios predictores del desempeño, en un debate aún abierto.",
    v: [
      "Tasa base=Proporción de personas que rendirían bien sin usar el test",
      "Razón de selección=Número de plazas dividido entre el de aspirantes",
      "Tasa de éxito=Proporción de personas que rinden bien entre las admitidas",
      "Falso positivo=Persona admitida que no rendiría bien",
      "Falso negativo=Persona rechazada que habría rendido bien",
      "Modelo compensatorio=Los predictores se suman y un punto fuerte equilibra uno débil",
      "Modelo conjuntivo=Hay que superar un mínimo en todos los predictores",
      "Modelo disyuntivo=Basta con destacar en uno de los predictores"
    ],
    g: [
      "Al subir el punto de corte de admisión bajan los falsos ___ y aumenta el otro tipo de error.|positivos|negativos|aciertos",
      "Taylor y ___ (1939) mostraron de qué tres factores depende la utilidad de un test.|Russell|Hunter|Thorndike",
      "Si casi todos los aspirantes valen para el puesto, el test aporta ___.|poco|mucho|más validez",
      "En la revisión de Sackett et al. (2022), el predictor que queda primero es ___.|la entrevista estructurada|la capacidad cognitiva|la experiencia laboral",
      "Exigir un mínimo en cada una de las pruebas es propio del modelo ___.|conjuntivo|disyuntivo|compensatorio"
    ],
    tf: [
      "Con muchos candidatos por plaza, incluso un test de validez moderada puede ser útil.|V",
      "El porcentaje global de aciertos basta para juzgar si un test de selección es útil.|F|Aislado engaña: si la tasa base es baja, rechazar a todos también acierta mucho.",
      "Decidir qué error es peor, el falso positivo o el falso negativo, es una cuestión estadística.|F|Depende de las consecuencias de cada error, no de la estadística.",
      "Los años de experiencia apenas predicen el desempeño laboral según Sackett y colaboradores.|V"
    ],
    q: [
      "De 100 aspirantes se admite a 40, de los que 30 rinden bien. En total, 50 habrían rendido bien. ¿Cuál es la tasa de éxito?|0,75|0,60|0,50|Se calcula entre los admitidos: 30/40. El 0,60 divide entre los 50 buenos, y el 0,50 es la tasa base.",
      "Se presentan 200 personas a 30 plazas y 80 rendirían bien sin usar el test. ¿Cuál es la razón de selección?|0,15|0,40|0,38|Plazas entre aspirantes: 30/200. El 0,40 es la tasa base, 80/200.",
      "En un puesto de control aéreo, lo más grave es admitir a quien no rendirá bien. ¿Qué conviene hacer con el corte?|Subirlo, aunque crezcan los falsos negativos|Bajarlo, aunque crezcan los falsos positivos|Mantenerlo, porque los errores se compensan|Al subir el corte bajan los falsos positivos, que aquí son el error más grave.",
      "Una universidad permite que una nota excelente en matemáticas equilibre una floja en lengua. ¿Qué modelo aplica?|Compensatorio|Conjuntivo|Disyuntivo|Las puntuaciones se suman con sus pesos. En el disyuntivo bastaría con destacar en una prueba."
    ],
    inc: [
      "Sobre la validez de los predictores del desempeño|La capacidad cognitiva sube en la revisión de 2022|La entrevista no estructurada predice menos que la estructurada|La revisión de Sackett et al. ha recibido críticas|La capacidad cognitiva baja de 0,51 a 0,31 en la revisión de Sackett et al. (2022)."
    ],
    seq: [],
    cls: [
      "Resultado de la decisión|Acierto: admitir a quien rendiría bien; rechazar a quien no rendiría bien|Error: admitir a quien no rendiría bien; rechazar a quien rendiría bien"
    ] },
  { t: "Sensibilidad, especificidad y curvas ROC",
    tip: "La sensibilidad y la especificidad parten del diagnóstico, y los valores predictivos, del resultado del test. Estos últimos dependen de la prevalencia: con un trastorno raro, el valor predictivo positivo cae aunque el test sea el mismo. Si puntuar alto indica trastorno, bajar el corte sube la sensibilidad y baja la especificidad. La curva ROC representa todos los cortes posibles.",
    v: [
      "Sensibilidad=Proporción de personas con el trastorno que dan positivo",
      "Especificidad=Proporción de personas sin el trastorno que dan negativo",
      "Valor predictivo positivo=Proporción de resultados positivos que corresponden a casos reales",
      "Valor predictivo negativo=Proporción de resultados negativos que corresponden a personas sin trastorno",
      "Eficacia diagnóstica=Clasificaciones correctas entre el total de personas",
      "Índice de Youden=Suma de sensibilidad y especificidad menos 1",
      "Curva ROC=Gráfico de la sensibilidad frente a 1 − especificidad en todos los cortes",
      "Área bajo la curva=Probabilidad de que un caso al azar puntúe más que un no caso"
    ],
    g: [
      "Un área bajo la curva de ___ equivale a clasificar al azar.|0,50|0,00|1,00",
      "En un cribado interesa sobre todo una ___ alta.|sensibilidad|especificidad|prevalencia",
      "Un resultado positivo en un test muy ___ ayuda a confirmar el trastorno.|específico|sensible|fiable",
      "Cuando el trastorno es raro, el valor predictivo ___ se acerca a 1.|negativo|positivo|incremental",
      "El índice que descuenta el acuerdo por azar entre test y diagnóstico es ___.|kappa|Youden|la eficacia"
    ],
    tf: [
      "Sensibilidad y especificidad no dependen aritméticamente de la prevalencia.|V",
      "La sensibilidad es la probabilidad de tener el trastorno cuando se ha dado positivo.|F|Esa es la definición del valor predictivo positivo. La sensibilidad parte de quienes tienen el trastorno.",
      "Al bajar el corte en un test en el que puntuar alto indica trastorno, aumentan los falsos positivos.|V",
      "Con una sensibilidad de 0,90, al menos nueve de cada diez positivos tienen el trastorno.|F|Depende de la prevalencia: con un trastorno raro, la mayoría de los positivos pueden ser falsos."
    ],
    q: [
      "De 100 personas con un trastorno, 80 dan positivo, y de 300 sin él, dan positivo 60. ¿Cuánto vale el valor predictivo positivo?|0,57|0,80|0,35|80 / (80 + 60) da 0,57. El 0,80 es la sensibilidad, y el 0,35, la proporción total de positivos (140/400).",
      "Un paciente da positivo en un buen test para un trastorno muy raro y pregunta qué significa. ¿Qué respuesta es adecuada?|Conviene evaluarlo con más detalle|Tiene el trastorno casi con certeza|El test ha perdido sensibilidad|Con una prevalencia baja, muchos positivos son falsos, así que el resultado no equivale a un diagnóstico.",
      "Un test tiene una sensibilidad de 0,80 y una especificidad de 0,90. ¿Cuánto vale su razón de verosimilitud positiva?|8,00|0,70|0,22|0,80 / (1 − 0,90) da 8. El 0,70 es el índice de Youden, y el 0,22, la razón negativa.",
      "De 50 personas con depresión, 45 dan positivo, y de 150 sin ella, 120 dan negativo. ¿Cuánto vale la especificidad?|0,80|0,90|0,96|120 / 150 da 0,80. El 0,90 es la sensibilidad, 45/50, y el 0,96, el valor predictivo negativo, 120/125."
    ],
    inc: [
      "Sobre los índices diagnósticos|El valor predictivo positivo es igual en cualquier población|La eficacia incluye verdaderos positivos y negativos|La diagonal de la curva ROC equivale al azar|El valor predictivo positivo depende de la prevalencia: cae cuando el trastorno es raro."
    ],
    seq: [],
    cls: [
      "Punto de partida del índice|Desde el diagnóstico: sensibilidad; especificidad|Desde el resultado del test: valor predictivo positivo; valor predictivo negativo"
    ] }
] }
);

// SAIMAP Psicología · Psicometría · Unidades 13–16
window.COURSE.units.push(
{ n: 13, t: "Buscar la estructura que hay detrás", cap: 4, pir: "media", mods: [
  { t: "Rasgos y métodos: la matriz de Campbell y Fiske",
    tip: "Cada puntuación mezcla el rasgo que se quiere medir y el método con que se mide. Campbell y Fiske (1959) propusieron medir varios rasgos con varios métodos y ordenar las correlaciones en una matriz. Las de un mismo rasgo con métodos distintos dan evidencia convergente y deben superar a las de rasgos distintos, que informan de la discriminante. Si los rasgos se relacionan más al compartir método, hay un efecto de método.",
    v: [
      "Matriz multirrasgo-multimétodo=Tabla de correlaciones entre varios constructos, cada uno medido por varias vías",
      "Monorrasgo-monométodo=Coeficiente que informa de la fiabilidad",
      "Monorrasgo-heterométodo=Coeficiente que aporta evidencia convergente",
      "Heterorrasgo-monométodo=Coeficiente discriminante en el que también influye compartir procedimiento",
      "Heterorrasgo-heterométodo=Correlación entre constructos diferentes medidos con procedimientos diferentes",
      "Efecto de método=Parte de la correlación debida a compartir el procedimiento de medida",
      "Evidencia discriminante=Medidas de constructos distintos correlacionan menos que las del mismo",
      "Validez diferencial=La relación entre test y criterio cambia de un grupo a otro"
    ],
    g: [
      "En los nombres de los coeficientes de la matriz, el prefijo «hetero» significa ___.|distinto|mismo|varios",
      "En la matriz multirrasgo-multimétodo, las fiabilidades se colocan en la ___.|diagonal|primera fila|última columna",
      "Para comprobar bien si el patrón de relaciones entre rasgos se repite hacen falta al menos ___ rasgos.|tres|dos|cinco",
      "Un método poco fiable ___ todas sus correlaciones y distorsiona la comparación a simple vista.|rebaja|eleva|iguala",
      "Que test y criterio se midan a la vez define la validez ___.|concurrente|convergente|discriminante"
    ],
    tf: [
      "La evidencia discriminante exige que los rasgos distintos tengan una correlación nula.|F|Solo se pide que sea menor que la convergente. Rasgos como ansiedad y tristeza correlacionan en la vida real.",
      "Las correlaciones convergentes deben superar también a las de rasgos distintos medidos con el mismo método.|V",
      "Hoy la matriz suele analizarse con modelos confirmatorios que separan varianza de rasgo, de método y de error.|V",
      "Evidencia convergente y validez concurrente son dos nombres de la misma evidencia.|F|Convergente alude a medir el mismo constructo. Concurrente, a medir test y criterio al mismo tiempo."
    ],
    q: [
      "La impulsividad medida con autoinforme correlaciona 0,57 con la impulsividad valorada por el profesorado. ¿Qué evidencia aporta este dato?|Evidencia convergente|Evidencia discriminante|Evidencia de fiabilidad|Es el mismo rasgo medido con métodos distintos, es decir, un coeficiente monorrasgo-heterométodo.",
      "Timidez y tristeza correlacionan 0,48 si ambas se miden con autoinforme y 0,15 si cada una se mide con un método. ¿Qué sugiere la diferencia?|Un efecto de método|Una validez diferencial|Una falta de convergencia|Parte del 0,48 procede de compartir procedimiento, no de la relación entre los dos rasgos.",
      "En una matriz, las correlaciones convergentes son 0,30 y 0,28, y las heterorrasgo-monométodo, 0,52 y 0,49. ¿Qué criterio se incumple?|Que lo convergente supere a lo discriminante|Que las fiabilidades superen a lo convergente|Que haya el mismo número de rasgos y métodos|Las medidas del mismo rasgo se relacionan menos que los rasgos distintos que comparten método.",
      "¿Por qué no basta con correlacionar dos autoinformes para saber si dos rasgos van unidos?|Porque rasgo y método quedan confundidos|Porque el autoinforme carece de fiabilidad|Porque hacen falta muestras de dos países|Con un solo método no se puede separar la relación entre los rasgos de la que crea el procedimiento compartido."
    ],
    inc: [
      "Sobre la matriz multirrasgo-multimétodo|Un coeficiente heterorrasgo-monométodo estima la fiabilidad|Las correlaciones convergentes deben ser significativas y altas|Fiabilidades desiguales pueden distorsionar la comparación|La fiabilidad la da el coeficiente monorrasgo-monométodo. El heterorrasgo-monométodo aporta evidencia discriminante."
    ],
    seq: [],
    cls: [
      "Qué informa cada correlación|Evidencia convergente: ira en autoinforme e ira según un observador; timidez en entrevista y timidez en cuestionario|Evidencia discriminante: ira y ansiedad en autoinforme; ira en autoinforme y ansiedad según un observador|Fiabilidad: ira en autoinforme consigo misma; coeficiente monorrasgo-monométodo"
    ] },
  { t: "Explorar factores",
    tip: "El análisis factorial exploratorio explica las correlaciones entre muchos ítems con unos pocos factores latentes cuando no hay una hipótesis firme. Con factores ortogonales, la comunalidad es la suma de las cargas al cuadrado, y la unicidad, el resto hasta 1. Para decidir cuántos factores retener, el análisis paralelo funciona mejor que la regla de Kaiser. Componentes principales no es análisis factorial, porque no separa el error.",
    v: [
      "Factor=Variable latente que explica las correlaciones entre varios ítems",
      "Carga factorial=Coeficiente que expresa la relación entre un ítem y una variable latente",
      "Comunalidad=Proporción de varianza de un ítem explicada por los factores comunes",
      "Unicidad=Varianza del ítem que no explican los factores comunes",
      "Estructura simple=Cada ítem carga alto en un factor y casi nada en los demás",
      "Análisis paralelo=Retiene los factores que explican más que los obtenidos con datos aleatorios",
      "Regla de Kaiser=Retiene los factores con autovalor superior a 1",
      "Rotación oblicua=Giro de la solución que permite que los factores correlacionen"
    ],
    g: [
      "El índice ___ indica si las correlaciones entre ítems son lo bastante compartidas.|KMO|RMSEA|CFI",
      "Con ítems ordinales de pocas categorías se prefieren las correlaciones ___.|policóricas|parciales|biseriales",
      "La rotación varimax es un ejemplo de rotación ___.|ortogonal|oblicua|paralela",
      "La regla de Kaiser tiende a retener ___ factores.|demasiados|muy pocos|los mismos",
      "La idea de estructura simple procede de ___ (1947).|Thurstone|Spearman|Horn"
    ],
    tf: [
      "La prueba de Bartlett contrasta la hipótesis de que los ítems no correlacionen entre sí.|V",
      "El análisis de componentes principales es un tipo de análisis factorial que modela solo la varianza común.|F|Resume la varianza total sin separar el error. El que modela la varianza común es el análisis factorial.",
      "Al rotar una solución, la opción ortogonal es la habitual en psicología porque los rasgos suelen ser independientes.|F|En psicología los factores suelen correlacionar, y por eso lo habitual es la rotación oblicua.",
      "Poner nombre a un factor no prueba que exista: el análisis solo reorganiza las correlaciones de los ítems incluidos.|V"
    ],
    q: [
      "Con factores ortogonales, un ítem carga 0,70 en el primer factor y 0,20 en el segundo. ¿Cuál es su comunalidad?|0,53|0,90|0,47|0,70² + 0,20² da 0,49 + 0,04, es decir, 0,53. El 0,90 suma las cargas sin elevarlas al cuadrado y el 0,47 es la unicidad.",
      "Con factores ortogonales, un ítem carga 0,80 en un factor y 0,10 en otro. ¿Cuál es su unicidad?|0,35|0,65|0,10|La comunalidad es 0,64 + 0,01, es decir, 0,65. La unicidad es el resto hasta 1, o sea, 0,35.",
      "Un equipo obtiene seis autovalores mayores que 1, pero solo dos superan a los de datos aleatorios. ¿Cuántos factores apoya el análisis paralelo?|Dos|Cuatro|Seis|El análisis paralelo conserva los que superan a los datos aleatorios. Retener seis sería aplicar la regla de Kaiser.",
      "En una solución de dos factores, un ítem carga 0,46 en uno y 0,49 en el otro. ¿Qué conviene hacer?|Leer su contenido antes de decidir|Eliminarlo sin más por su ambigüedad|Asignarlo al factor de mayor carga|Rompe la estructura simple. Puede ser ambiguo o reflejar ambas cosas, y la decisión exige leer el ítem."
    ],
    inc: [
      "Sobre el análisis factorial exploratorio|Cada ítem solo puede cargar en el factor previsto|Conviene disponer de al menos tres ítems por factor|La teoría también cuenta al decidir el número de factores|En el exploratorio todos los ítems pueden cargar en todos los factores. Solo el confirmatorio limita las relaciones."
    ],
    seq: [
      "Pasos de un análisis factorial exploratorio|Comprobar que los datos son adecuados>Elegir la matriz de correlaciones>Extraer los factores>Decidir cuántos factores retener>Rotar la solución>Interpretar y nombrar los factores"
    ],
    cls: [] },
  { t: "Confirmar un modelo",
    tip: "En el análisis factorial confirmatorio se fija antes cuántos factores hay, qué ítems dependen de cada uno y qué factores correlacionan, y después se contrasta si el modelo reproduce las relaciones observadas. El ajuste se juzga combinando índices, residuos, cargas y modelos alternativos. Un buen ajuste indica compatibilidad con los datos, no que el modelo sea el verdadero. Confirmar con los mismos datos que se exploraron no confirma nada.",
    v: [
      "Análisis factorial confirmatorio=Contraste de una estructura de factores especificada antes de ver los datos",
      "CFI=Mejora del modelo respecto a otro sin relaciones, con referencia de 0,95 o más",
      "RMSEA=Error de aproximación por grado de libertad, con referencia de 0,06 o menos",
      "SRMR=Tamaño medio de los residuos tipificados, con referencia de 0,08 o menos",
      "Modelos equivalentes=Estructuras distintas con idéntico ajuste a los datos",
      "Varianza media extraída=Resume cuánta varianza de los ítems recoge su factor",
      "Modelo bifactor=Combina un factor general con otros específicos",
      "ESEM=Enfoque que admite cargas cruzadas dentro de un marco confirmatorio"
    ],
    g: [
      "El estadístico χ² es muy sensible al ___.|tamaño muestral|número de índices|orden de los ítems",
      "Los cortes orientativos de CFI, RMSEA y SRMR proceden de ___ (1999).|Hu y Bentler|McNeish y Wolf|Cheung y Rensvold",
      "McNeish y Wolf (2023) proponen cortes ___, calculados para cada modelo.|dinámicos|universales|paralelos",
      "La fiabilidad ___ se calcula con las cargas del modelo, como omega.|compuesta|temporal|paralela",
      "Cuantas más relaciones se fijan en cero, ___ grados de libertad tiene el modelo.|más|menos|iguales"
    ],
    tf: [
      "Si el análisis factorial confirmatorio ajusta bien, queda demostrado que el modelo es verdadero.|F|Indica que el modelo es compatible con los datos. Puede haber modelos equivalentes con idéntico ajuste.",
      "Un modelo puede presentar buenos índices globales y, a la vez, cargas pobres.|V",
      "Modificar el modelo hasta que ajuste mantiene intacto el carácter confirmatorio del análisis.|F|Si se modifica el modelo hasta que ajusta, el análisis vuelve a ser exploratorio y debe decirse así.",
      "La evidencia de estructura interna no dice por sí sola qué constructo miden los factores.|V"
    ],
    q: [
      "Con seis ítems hay 21 varianzas y covarianzas. Si un modelo estima 13 parámetros, ¿cuántos grados de libertad tiene?|8|34|13|Los grados de libertad son los datos disponibles menos los parámetros estimados: 21 − 13 da 8.",
      "Un equipo hace un análisis exploratorio con 300 personas y después un confirmatorio con las mismas 300. ¿Cuál es el problema?|Los datos confirman lo que ellos sugirieron|Con 300 personas no se puede calcular el CFI|El confirmatorio debe hacerse siempre antes|Hay que usar otra muestra o dividir al azar una grande en dos mitades.",
      "Un modelo de un factor da un CFI de 0,83 y un RMSEA de 0,13. Otro de dos factores, 0,97 y 0,05. ¿Qué conclusión es correcta?|El de dos es preferible y compatible|El de dos queda demostrado del todo|El de uno es preferible por sencillo|El segundo describe mejor los datos, pero el ajuste no demuestra que sea el único modelo posible.",
      "¿Qué decide entre dos modelos equivalentes?|La teoría o un diseño distinto|El CFI más próximo a 1|La prueba χ² de cada modelo|Los modelos equivalentes tienen idéntico ajuste, así que ningún índice permite elegir entre ellos."
    ],
    inc: [
      "Sobre cómo se juzga el ajuste de un modelo|Un RMSEA más alto señala un ajuste mejor|Conviene revisar los residuos además de los índices|Es útil comparar con modelos alternativos|El RMSEA valora el error de aproximación: cuanto más bajo, mejor. La referencia orientativa es 0,06 o menos."
    ],
    seq: [],
    cls: [
      "Tipo de análisis factorial|Exploratorio: sin hipótesis firme previa; todas las cargas se estiman; modelo modificado hasta que ajusta|Confirmatorio: estructura fijada de antemano; solo las relaciones previstas; contraste en una muestra nueva"
    ] },
  { t: "¿Mide lo mismo en todos los grupos? La invarianza",
    tip: "Antes de comparar grupos hay que comprobar que el instrumento funciona igual en todos: eso es la invarianza de medida. Se estudia con un confirmatorio en varios grupos, añadiendo igualdades: estructura (configural), cargas (métrica), interceptos o umbrales (escalar) y varianzas residuales (estricta). La métrica permite comparar relaciones, pero para comparar medias latentes hace falta la escalar.",
    v: [
      "Invarianza de medida=Propiedad de un instrumento que funciona igual en grupos distintos",
      "Invarianza configural=Igual número de factores y mismos ítems en cada uno",
      "Invarianza métrica=Igualdad de cargas entre grupos, que permite comparar relaciones",
      "Invarianza escalar=Igualdad de cargas e interceptos, que permite comparar medias latentes",
      "Invarianza estricta=Añade la igualdad de las varianzas residuales",
      "Intercepto=Punto de partida de la recta que une la respuesta con el factor",
      "Umbrales=Sustituyen a los interceptos cuando los ítems se tratan como ordinales",
      "Cheung y Rensvold (2002)=Criterio de una caída máxima del CFI de 0,01"
    ],
    g: [
      "Como orientación, al añadir igualdades se acepta que el CFI baje como máximo ___.|0,01|0,05|0,15",
      "Según Chen (2007), el ___ debe subir menos de 0,015 al imponer igualdades.|RMSEA|CFI|TLI",
      "La ___ indica cuánto sube la respuesta al ítem cuando sube el factor.|carga|unicidad|media",
      "Hussey y Hughes (2020) revisaron cuestionarios de uso habitual. Al exigir, además de consistencia interna, estabilidad, estructura e invarianza, solo parecía adecuado el ___.|4 %|40 %|88 %",
      "El funcionamiento diferencial plantea el problema de la equivalencia ___.|ítem a ítem|test a test|factor a factor"
    ],
    tf: [
      "La invarianza también puede estudiarse entre momentos, por ejemplo, antes y después de una terapia.|V",
      "Un alfa alto en los dos grupos garantiza que el cuestionario mide lo mismo en ambos.|F|La consistencia interna no responde a esa pregunta. Hay que comprobar la invarianza de medida.",
      "Dos grupos con el mismo nivel en el rasgo pueden dar respuestas medias distintas a un ítem.|V",
      "Si falla la invarianza escalar, queda probado que el test está sesgado.|F|Es un hallazgo estadístico. Para hablar de sesgo hay que mostrar que se debe a algo ajeno al constructo."
    ],
    q: [
      "Un cuestionario de tristeza alcanza invarianza métrica entre dos países, pero no escalar. ¿Qué comparación está justificada?|Su relación con el insomnio|Su media latente en cada país|Su media observada en cada país|Con cargas iguales pueden compararse relaciones. Las medias latentes exigen además interceptos iguales.",
      "Dos grupos tienen el mismo nivel latente, 2, y la misma carga, 0,7, con interceptos de 0,4 y 0,9. ¿Qué diferencia habrá en el ítem?|0,5 puntos|1,0 puntos|0,0 puntos|Las respuestas esperadas son 1,8 y 2,3. La diferencia de 0,5 viene solo del intercepto, no del rasgo.",
      "Al pasar del modelo configural al métrico, el CFI baja de 0,960 a 0,957. Al pasar al escalar, baja a 0,925. ¿Qué nivel se sostiene?|El métrico|El escalar|El estricto|La primera caída es de 0,003 y la segunda, de 0,032, por encima del máximo orientativo de 0,01.",
      "¿Qué se hace después de comprobar que falla la invarianza escalar?|Localizar los ítems responsables|Comparar las medias con cautela|Pasar a contrastar la estricta|Los ítems responsables pueden ser pocos, y conviene examinar por qué funcionan de otro modo."
    ],
    inc: [
      "Sobre los niveles de invarianza|La métrica basta para comparar medias latentes|Cada nivel incluye las igualdades de los anteriores|La configural indica que la estructura es la misma|Es una trampa típica: para comparar medias latentes hace falta la invarianza escalar."
    ],
    seq: [
      "Niveles de invarianza, del menos al más exigente|Configural>Métrica>Escalar>Estricta"
    ],
    cls: [] }
] },
{ n: 14, t: "De la puntuación directa a una comparación justa", cap: 5, pir: "alta", mods: [
  { t: "Percentiles y baremos",
    tip: "La puntuación directa no significa nada por sí sola: necesita una referencia. El baremo la relaciona con una puntuación transformada en un grupo normativo definido. El percentil es el porcentaje del grupo con puntuación igual o inferior. No es un porcentaje de aciertos y es ordinal, así que no se suma ni se promedia sin más. Un baremo vale lo que valga su grupo: pertinente, representativo y actualizado.",
    v: [
      "Puntuación directa=Suma de los puntos obtenidos, sin significado por sí sola",
      "Baremo=Tabla que relaciona puntuaciones directas y transformadas en un grupo definido",
      "Percentil=Porcentaje del grupo con puntuación igual o inferior",
      "Grupo normativo=Conjunto de personas con cuyos resultados se compara a alguien",
      "Frecuencia acumulada=Número de personas con una puntuación determinada o menor",
      "Efecto Flynn=Aumento del rendimiento medio en inteligencia entre generaciones",
      "Edad equivalente=Expresión del tipo «lee como un niño de 8 años»",
      "Normas locales=Baremo obtenido con personas del entorno cercano y no de todo el país"
    ],
    g: [
      "El percentil es una escala ___, porque ordena sin que sus unidades sean iguales.|ordinal|de intervalo|de razón",
      "En un baremo, pasar de 5 a 6 puntos puede suponer 25 percentiles y pasar de 9 a 10, solo 3, porque las unidades del percentil son ___.|desiguales|constantes|negativas",
      "Las distintas convenciones para calcular el percentil difieren sobre todo en los test ___.|cortos|largos|fiables",
      "Para situar a alguien en su grupo, las puntuaciones típicas son ___ a las edades equivalentes.|preferibles|inferiores|idénticas",
      "La convención de percentil usada en un test debe consultarse en su ___.|manual|baremo|cuadernillo"
    ],
    tf: [
      "Estar en el percentil 80 es compatible con haber acertado solo la mitad de las preguntas.|V",
      "Una muestra normativa grande de voluntarios es siempre mejor que otra menor bien seleccionada.|F|Puede ser peor: lo que importa es que represente a la población, no solo el tamaño.",
      "Que una niña de 11 años obtenga la media de los de 8 significa que razona como ellos.|F|Solo iguala su puntuación media. No significa que lea, piense o se equivoque como ellos.",
      "Una misma puntuación directa puede corresponder a percentiles distintos según el grupo de comparación.|V"
    ],
    q: [
      "En un grupo de 120 personas, 90 obtienen 15 puntos o menos. ¿Qué percentil corresponde a 15 puntos?|75|90|25|100 × 90 / 120 da 75. El 90 es la frecuencia acumulada y el 25, el porcentaje que puntúa por encima.",
      "En un grupo de 50 personas, 20 puntúan por debajo de 8 y 10 obtienen justo 8. Si el percentil cuenta las puntuaciones iguales o inferiores, ¿cuál corresponde a 8?|60|40|50|100 × 30 / 50 da 60. Contar solo a quienes quedan por debajo daría 40, y sumar la mitad de los empates, 50.",
      "Un alumno pasa del percentil 50 al 60 y otro, del 85 al 95. ¿Puede decirse que han mejorado lo mismo?|No, porque las unidades no son iguales|Sí, porque ambos suben diez percentiles|No, porque el segundo tenía más aciertos|El percentil es ordinal: la misma diferencia en percentiles no equivale a la misma diferencia en puntos.",
      "Un centro evalúa a adolescentes actuales con normas de inteligencia de hace 40 años. ¿Qué riesgo hay?|Sobrestimar su posición|Subestimar su posición|Reducir su fiabilidad|Por el efecto Flynn, con un baremo antiguo las personas parecen más capaces respecto a sus contemporáneos."
    ],
    inc: [
      "Sobre los percentiles|Se pueden promediar como cualquier medida de intervalo|Se entienden sin formación estadística|Dependen del grupo normativo elegido|El percentil es una escala ordinal con unidades desiguales, así que no se suma ni se promedia sin más."
    ],
    seq: [
      "Cálculo del percentil con un baremo propio|Contar cuántas personas obtienen cada puntuación>Acumular las frecuencias desde la puntuación más baja>Dividir la frecuencia acumulada entre el total>Multiplicar el cociente por 100"
    ],
    cls: [] },
  { t: "Escalas típicas y normalizadas",
    tip: "Las puntuaciones típicas expresan la distancia a la media en desviaciones típicas. Escalas como T (50 y 10), CI (100 y 15), eneatipos (5 y 2) o decatipos (5,5 y 2) expresan la misma posición con otras unidades. Las transformaciones lineales conservan la forma de la distribución. Las normalizadas pasan por el percentil y la curva normal, y por eso la cambian. Normalizar no crea fiabilidad ni validez.",
    v: [
      "Puntuación z=Distancia a la media medida en desviaciones típicas",
      "Escala T=Puntuación con media 50 y desviación típica 10",
      "Escala CI=Puntuación con media 100 y desviación típica 15",
      "Escalares de Wechsler=Puntuaciones con media 10 y desviación típica 3",
      "Eneatipos=Escala de 1 a 9 con media 5 y desviación típica 2",
      "Decatipos=Escala de 1 a 10 con media 5,5 y desviación típica 2",
      "Transformación lineal=Cambia las unidades y conserva la forma de la distribución",
      "Puntuación normalizada=Se obtiene pasando el percentil real a la z de la curva normal"
    ],
    g: [
      "En una distribución normal, a una z de +1 le corresponde el percentil ___.|84|68|98",
      "En una distribución normal, a un CI de 70 le corresponde el percentil ___.|2|16|30",
      "Un eneatipo de 3 equivale a una z de ___.|−1|−2|+1",
      "La quinta edición del Stanford-Binet usa una desviación típica de ___.|15|16|10",
      "En una curva normal, los percentiles se aprietan en ___ de la distribución.|el centro|los extremos|la cola derecha"
    ],
    tf: [
      "Pasar las puntuaciones directas a z convierte una distribución asimétrica en normal.|F|La transformación a z es lineal: cambia la media y la desviación típica, pero no la forma.",
      "Normalizar tiene sentido si se supone que el rasgo es normal y la asimetría procede del test o de la muestra.|V",
      "En una curva normal, de z +1 a z +2 hay tantos percentiles como de la media a z +1.|F|De la media a +1 hay 34 percentiles y de +1 a +2, solo 14, aunque la distancia sea la misma.",
      "Los eneatipos y decatipos pierden detalle porque se redondean al entero y se truncan en los extremos.|V"
    ],
    q: [
      "En un test con media 40 y desviación típica 10, una persona obtiene 48 puntos. ¿Qué CI lineal le corresponde?|112|108|58|La z es 8 / 10, es decir, 0,8, y 100 + 15 × 0,8 da 112. El 58 es su puntuación T.",
      "Una persona tiene un CI de 130. ¿Qué puntuación T expresa la misma posición?|70|80|65|La z es 30 / 15, es decir, 2, y 50 + 10 × 2 da 70.",
      "En un test de media 24 y desviación típica 4, alguien obtiene 18 puntos. ¿Cuál es su eneatipo?|2|3|8|La z es −6 / 4, es decir, −1,5, y 5 + 2 × (−1,5) da 2. El 8 resulta de equivocar el signo.",
      "En un cuestionario de síntomas muy asimétrico, 12 puntos dan una T de 57 por un método y de 60 por otro. ¿A qué se debe?|Una es lineal y la otra, normalizada|Una es ordinal y la otra, de intervalo|Una usa el CI y la otra, el eneatipo|Con distribuciones asimétricas, la T lineal y la normalizada no coinciden. El manual debe aclarar cuál es."
    ],
    inc: [
      "Sobre la normalización de puntuaciones|Mejora la fiabilidad y la validez de un mal test|Da una distribución aproximadamente normal|Parte del percentil real de cada puntuación|Normalizar cambia la forma de la distribución, pero no crea fiabilidad ni validez."
    ],
    seq: [
      "Cálculo de una T normalizada|Calcular el percentil real de la puntuación>Buscar la z que deja por debajo ese porcentaje en la curva normal>Multiplicar esa z por 10>Sumar 50"
    ],
    cls: [
      "Tipo de transformación|Lineal: pasar de directa a z; pasar de z a CI; calcular 50 + 10z con la z observada|No lineal: pasar de directa a percentil; calcular una T normalizada"
    ] },
  { t: "Formas intercambiables y puntos de corte",
    tip: "Equiparar es establecer una correspondencia que hace intercambiables las puntuaciones de dos formas. Exige mismo constructo, igual fiabilidad, simetría, equidad e invarianza poblacional, y por eso la regresión no sirve. Los métodos igualan medias, puntuaciones z (lineal) o percentiles (equipercentil). Los puntos de corte se fijan juzgando ítems, como en Angoff, o comparando personas, y siempre incluyen un juicio de valor.",
    v: [
      "Equiparación=Correspondencia que hace intercambiables las puntuaciones de dos formas",
      "Simetría=Si 26 en X equivale a 32 en Y, 32 en Y debe equivaler a 26 en X",
      "Ítems de anclaje=Preguntas comunes a dos formas, representativas del test completo",
      "Método lineal=Hace corresponder las puntuaciones que tienen la misma z",
      "Método equipercentil=Hace corresponder las puntuaciones con la misma posición relativa en su grupo",
      "Escalamiento vertical=Enlaza pruebas de distinta dificultad para cursos sucesivos",
      "Método de Angoff=Expertos estiman la probabilidad de acierto con la competencia mínima",
      "Grupos contrastados=Corte que mejor separa a quienes dominan la materia de quienes no"
    ],
    g: [
      "La regresión no sirve para equiparar porque incumple el requisito de ___.|simetría|fiabilidad|contenido",
      "En el método ___ para fijar el corte, los ítems se ordenan por dificultad.|bookmark|de Nedelsky|de Angoff",
      "En el diseño de un solo grupo conviene ___ el orden de las dos formas.|contrabalancear|mantener fijo|ocultar",
      "El método ___ es útil cuando las distribuciones de las dos formas son distintas.|equipercentil|de la media|de regresión",
      "El método de grupo ___ usa la puntuación típica de quienes están justo en la frontera.|límite|focal|contrastado"
    ],
    tf: [
      "Los ítems de anclaje deben ser los más fáciles, para que todos los grupos puedan contestarlos.|F|Deben representar al test completo en contenido y dificultad. Si no, la estimación sale deformada.",
      "La equidad al equiparar supone que a la persona le dé igual qué forma le toque.|V",
      "Distintos métodos para fijar un punto de corte pueden llevar a resultados distintos.|V",
      "Relacionar las puntuaciones de dos test de constructos parecidos es una forma de equiparación.|F|Eso es concordancia. Equiparar exige que las formas midan el mismo constructo con igual fiabilidad."
    ],
    q: [
      "La forma X tiene media 40 y desviación típica 10. La forma Y, media 60 y desviación típica 15. Con el método lineal, 46 puntos en X equivalen en Y a…|69|66|75|La z es 6 / 10, es decir, 0,6, y 60 + 15 × 0,6 da 69. El 66 solo suma la diferencia de medias.",
      "En cuatro ítems, los expertos estiman probabilidades de acierto de 0,80, 0,60, 0,50 y 0,30 con la competencia mínima. ¿Qué corte da Angoff?|2,2 aciertos|0,55 aciertos|3,0 aciertos|El corte para ese bloque es la suma de las probabilidades. El 0,55 es su media.",
      "Dos turnos de una oposición hacen exámenes distintos, con 15 preguntas comunes. Los grupos no se formaron al azar. ¿Qué diseño es?|Grupos no equivalentes con anclaje|Grupos equivalentes sin anclaje|Un solo grupo contrabalanceado|Las preguntas comunes permiten separar la dificultad de las formas de la capacidad de los grupos.",
      "La forma X tiene media 30 y la forma Y, media 34. Con el método de la media, ¿a cuánto equivalen en Y 25 puntos de X?|29|21|28|Este método suma una constante, la diferencia de medias: 25 + 4 da 29."
    ],
    inc: [
      "Sobre los puntos de corte|Un buen procedimiento elimina el juicio de valor|Angoff se basa en juicios sobre los ítems|Hay que documentar quién decidió y cómo|Ningún método elimina el juicio de valor. Lo correcto es documentar quién decidió, cómo y con qué consecuencias."
    ],
    seq: [],
    cls: [
      "Base del método para fijar el corte|En los ítems: Angoff; Nedelsky; Ebel; bookmark|En las personas: grupos contrastados; grupo límite"
    ] },
  { t: "Equidad entre grupos: impacto, DIF y sesgo",
    tip: "El impacto es una diferencia real entre grupos en lo que se mide. El DIF aparece cuando personas con el mismo nivel, pero de grupos distintos, tienen distinta probabilidad de respuesta. El sesgo exige además que la causa sea irrelevante para el constructo. Si la ventaja es constante, el DIF es uniforme, y si cambia con el nivel, no uniforme. Mantel-Haenszel detecta bien el uniforme, y la regresión logística, ambos.",
    v: [
      "Impacto=Diferencia real entre grupos en aquello que se mide",
      "DIF=Distinta probabilidad de respuesta en personas de igual nivel y distinto grupo",
      "Sesgo del ítem=DIF cuya causa es irrelevante para el constructo",
      "Grupo focal=El que se quiere proteger de un posible perjuicio",
      "DIF uniforme=La ventaja es del mismo grupo en todos los niveles del rasgo",
      "DIF no uniforme=La ventaja de un grupo cambia según el nivel del rasgo",
      "Mantel-Haenszel=Analiza tablas de grupo por acierto en cada nivel de puntuación",
      "Purificación=Excluir del total los ítems con DIF y repetir el análisis"
    ],
    g: [
      "Cuando el DIF es uniforme, las curvas de los dos grupos ___.|no se cruzan|se cruzan|coinciden",
      "La razón de ventajas común de Mantel-Haenszel vale ___ cuando no hay DIF.|1|0|0,5",
      "La distinción entre DIF uniforme y no uniforme se debe a ___ (1982).|Mellenbergh|Swaminathan|Holland",
      "En la regresión logística, el DIF no uniforme se refleja en la ___ entre grupo y nivel.|interacción|igualdad|correlación",
      "El DIF es un hallazgo estadístico, y el sesgo exige además una ___.|explicación|réplica|purificación"
    ],
    tf: [
      "Si dos grupos obtienen la misma media, todos los ítems del test son equitativos.|F|Medias iguales no garantizan que todos los ítems funcionen igual en ambos grupos.",
      "Todos los métodos de detección del DIF comparan a personas igualadas en nivel.|V",
      "Si un grupo obtiene una media más baja que otro, el test está sesgado.|F|Puede ser impacto, una diferencia real. Para hablar de DIF hay que comparar a personas del mismo nivel.",
      "Eliminar un ítem con DIF de causa desconocida puede empobrecer el contenido del test.|V"
    ],
    q: [
      "Un problema de cálculo con vocabulario de vela resulta más difícil a quien nunca ha navegado, a igual capacidad de cálculo. ¿Qué indica?|Un posible sesgo del ítem|Un impacto entre los grupos|Una falta de fiabilidad|Hay DIF a igual nivel y su causa, el vocabulario náutico, es ajena al constructo medido.",
      "En Mantel-Haenszel, el numerador de la razón de ventajas suma 12 y el denominador, 6. ¿Qué indica el resultado?|Que perjudica al grupo focal|Que perjudica al de referencia|Que no hay indicios de DIF|La razón vale 2. Por encima de 1, el ítem perjudica al grupo focal.",
      "A igual nivel, un ítem favorece al grupo de referencia entre quienes tienen mucho nivel y al focal entre quienes tienen poco. ¿Qué método lo detecta mejor?|La regresión logística|El de Mantel-Haenszel|La diferencia de medias|Es DIF no uniforme. Mantel-Haenszel detecta bien el uniforme, y la regresión logística, ambos.",
      "Un ítem obtiene un ΔMH significativo de −1,2. Según la regla del Educational Testing Service, su DIF es…|moderado (B)|despreciable (A)|grande (C)|En valor absoluto, por debajo de 1 es despreciable, entre 1 y 1,5, moderado, y desde 1,5, grande."
    ],
    inc: [
      "Sobre el funcionamiento diferencial del ítem|Todo ítem con DIF es un ítem sesgado|Se compara un grupo de referencia con uno focal|El total usado para igualar puede estar contaminado|El DIF es un indicio estadístico. Solo hay sesgo si su causa es irrelevante para el constructo."
    ],
    seq: [
      "Del indicio al sesgo|Igualar a las personas en nivel>Comparar la probabilidad de respuesta entre grupos>Detectar DIF en un ítem>Buscar la causa con expertos en el contenido>Concluir sesgo si la causa es ajena al constructo"
    ],
    cls: [
      "Impacto, DIF o sesgo|Impacto: diferencia real en el rasgo; un grupo recibió más horas de clase|DIF: distinta probabilidad a igual nivel; hallazgo estadístico por explicar|Sesgo: causa ajena al constructo; jerga náutica en un ítem de cálculo"
    ] }
] },
{ n: 15, t: "El rasgo latente y la probabilidad de acertar", cap: 6, pir: "alta", mods: [
  { t: "Lo que la teoría clásica no resuelve",
    tip: "En la teoría clásica, los estadísticos del ítem dependen de la muestra, la puntuación depende del test y el error típico es único para todos. La teoría de respuesta al ítem (TRI) relaciona el rasgo latente θ con la probabilidad de cada respuesta y sitúa a personas e ítems en la misma escala. Su propiedad más valorada es la invarianza, que exige buen ajuste y se cumple salvo una transformación lineal. Las dos teorías son complementarias.",
    v: [
      "Rasgo latente (θ)=Nivel no observable de la persona que explica sus respuestas",
      "Teoría clásica=Enfoque centrado en la puntuación total, con la relación lineal entre X, V y E",
      "Teoría de respuesta al ítem=Modela la probabilidad de cada respuesta según el nivel del rasgo",
      "Invarianza de los parámetros=No dependen del grupo con que se estiman si el modelo ajusta",
      "Escala de θ=Suele fijarse con media 0 y desviación típica 1",
      "Transformación lineal de escala=Cambio de origen y unidad, como de Celsius a Fahrenheit",
      "Rasch (1960)=Trabajo pionero junto a los de Lord (1952) y Birnbaum (1968)",
      "Samejima (1969)=El más tardío de los cuatro trabajos que pusieron las bases de la TRI"
    ],
    g: [
      "La unidad de análisis de la teoría de respuesta al ítem es ___.|el ítem|el test|el grupo",
      "La relación entre el rasgo y la probabilidad de respuesta en la TRI es ___.|no lineal|lineal|inversa",
      "En la teoría clásica, el error típico de medida es ___ para todas las personas.|el mismo|distinto|nulo",
      "Comparada con la teoría clásica, la TRI exige ___ supuestos.|más|menos|los mismos",
      "Casi todos los valores de θ quedan entre ___.|−3 y +3|0 y 1|−1 y +1"
    ],
    tf: [
      "En la TRI, el nivel de una persona y la dificultad de un ítem se expresan en la misma escala.|V",
      "Con la TRI, los parámetros de los ítems son siempre iguales, sea cual sea la muestra y el ajuste.|F|La invarianza exige que el modelo ajuste y se cumple salvo una transformación lineal. Hay que comprobarla.",
      "Las puntuaciones obtenidas con la teoría clásica y con la TRI suelen correlacionar mucho.|V",
      "La TRI ha sustituido a la teoría clásica, que ya no se considera adecuada.|F|Son complementarias. Con un cuestionario breve y una muestra modesta, la teoría clásica puede ser suficiente."
    ],
    q: [
      "Una pregunta tiene una proporción de aciertos de 0,90 en un máster y de 0,40 en primer curso. ¿Qué limitación de la teoría clásica muestra?|El estadístico depende de la muestra|La puntuación depende del test aplicado|El error típico es igual para todos|La pregunta es la misma, pero su proporción de aciertos cambia con el grupo que la responde.",
      "Dos equipos estiman por separado los mismos ítems y obtienen valores distintos, aunque el modelo ajusta en ambos. ¿Qué hay que hacer antes de comparar?|Enlazar las dos escalas|Promediar los dos valores|Descartar esos ítems|La invarianza se cumple salvo una transformación lineal: origen y unidad pueden diferir.",
      "Ana acierta 18 de 20 en un examen fácil y Luis, 12 de 20 en otro difícil. ¿Por qué la teoría clásica no permite decir quién sabe más?|La puntuación depende de las preguntas|Los dos exámenes tienen distinta longitud|El modelo clásico ignora el error de medida|Con preguntas más fáciles la puntuación sube, aunque la persona sepa lo mismo.",
      "¿Para qué tarea ofrece la TRI una ventaja más clara sobre la teoría clásica?|Para crear un banco de ítems|Para sumar los puntos de un test|Para aplicar una escala breve|La TRI destaca en bancos de ítems, test adaptativos y equiparaciones."
    ],
    inc: [
      "Sobre las limitaciones de la teoría clásica|Su error típico cambia con el nivel de la persona|Su modelo se centra en la puntuación total|Su índice de discriminación depende del grupo|En la teoría clásica el error típico es único. En la TRI, cambia con el nivel del rasgo."
    ],
    seq: [
      "Autores que pusieron las bases de la TRI, por la fecha de su trabajo|Lord>Rasch>Birnbaum>Samejima"
    ],
    cls: [
      "Qué teoría lo caracteriza|Teoría clásica: error de medida único; relación lineal; análisis del test completo|Teoría de respuesta al ítem: error que cambia con θ; relación no lineal; personas e ítems en la misma escala"
    ] },
  { t: "Supuestos y curva característica",
    tip: "La TRI supone una dimensionalidad especificada, independencia local, una curva de acierto creciente en forma de S y buen ajuste. La independencia local se refiere a personas con el mismo θ: en la muestra total los ítems sí correlacionan. La curva característica relaciona θ con la probabilidad de acertar. Su posición es la dificultad b, su pendiente la discriminación a y su altura por la izquierda el pseudoazar c.",
    v: [
      "Unidimensionalidad=Un solo rasgo explica las respuestas a los ítems",
      "Independencia local=Fijado θ, acertar un ítem no cambia la probabilidad de acertar otro",
      "Curva característica del ítem=Función que relaciona el nivel del rasgo con la probabilidad de acertar",
      "Parámetro a=Discriminación, lo empinada que es la curva en la zona de la dificultad",
      "Parámetro b=Dificultad, la posición de la curva en el eje del rasgo",
      "Parámetro c=Pseudoazar, altura a la que tiende la curva con un nivel muy bajo",
      "Ítems encadenados=Para resolver uno hace falta el resultado del anterior",
      "S-X²=Índice que se usa para estudiar el ajuste del modelo a los datos"
    ],
    g: [
      "Al aumentar la dificultad del ítem, su curva característica se desplaza hacia ___.|la derecha|la izquierda|arriba",
      "En los modelos de Rasch, el ajuste se examina con los índices infit y ___.|outfit|CFI|KMO",
      "En un cuestionario de síntomas, el parámetro b se interpreta como ___ necesaria para respaldar el ítem.|la intensidad|la frecuencia|la sinceridad",
      "Un enunciado muy largo en un problema de matemáticas pone en peligro la ___.|unidimensionalidad|normalidad|simetría",
      "El supuesto que permite multiplicar las probabilidades de los ítems, fijado θ, es la ___.|independencia local|invarianza métrica|curva creciente"
    ],
    tf: [
      "La independencia local implica que los ítems no correlacionan en el conjunto de la muestra.|F|En la muestra sí correlacionan, porque comparten el rasgo. No se relacionan una vez fijado θ.",
      "Un valor alto de b indica un ítem difícil, y un valor alto de p, un ítem fácil.|V",
      "La curva característica indica si una persona concreta acertará el ítem.|F|Predice probabilidades, no respuestas seguras de una persona concreta.",
      "Varias preguntas sobre un mismo texto pueden incumplir la independencia local.|V"
    ],
    q: [
      "Con su nivel de θ, una persona acierta un ítem con probabilidad 0,70 y otro con 0,50. ¿Qué probabilidad tiene de acertar ambos?|0,35|0,60|0,20|Por la independencia local, las probabilidades se multiplican: 0,70 × 0,50 da 0,35. El 0,60 es la media.",
      "Un examen pide calcular el lado de un cuadrado y, en el siguiente ítem, su área con ese lado. ¿Qué supuesto se incumple?|La independencia local|La forma de la curva|La invarianza de la escala|Son ítems encadenados: acertar el segundo depende de haber resuelto el primero, incluso a igual nivel.",
      "En θ igual a 1, la curva característica de un ítem tiene una altura de 0,85. ¿Cómo se interpreta?|Acertarán unas 85 de cada 100 con ese nivel|El 85 % de la muestra tiene un nivel inferior|Con ese nivel se acierta el 85 % del test|La altura es la probabilidad de acertar ese ítem con ese nivel, no un percentil ni un porcentaje del test.",
      "Una curva es mucho más empinada que otra en la zona de su dificultad. ¿Qué distingue a ese ítem?|Discrimina mejor en esa zona|Resulta más difícil para todos|Tiene un pseudoazar mayor|La pendiente es el parámetro a: separa mejor a quienes están algo por debajo de b de quienes están algo por encima."
    ],
    inc: [
      "Sobre el parámetro b|Es una proporción que va de 0 a 1|Puede tomar valores negativos|Se expresa en la escala de θ|La que va de 0 a 1 es la p de la teoría clásica. La b está en la escala de θ y puede ser negativa."
    ],
    seq: [],
    cls: [
      "Índice de dificultad|Proporción de aciertos p: un valor alto indica ítem fácil; va de 0 a 1; teoría clásica|Parámetro b: un valor alto indica ítem difícil; puede ser negativo; escala de θ"
    ] },
  { t: "De Rasch al modelo de tres parámetros",
    tip: "El modelo de tres parámetros incluye dificultad, discriminación y pseudoazar. El de dos elimina c, y el de uno iguala además las pendientes, así que solo varía b. Rasch equivale matemáticamente al de uno, con una filosofía propia: estadístico suficiente y objetividad específica. Sin pseudoazar, b es el nivel con probabilidad 0,50. Con pseudoazar, esa probabilidad es (1 + c) / 2. Para ítems de más de dos categorías hay modelos politómicos.",
    v: [
      "Modelo de un parámetro=Los ítems solo difieren en dificultad",
      "Modelo de dos parámetros=Los ítems difieren en dificultad y discriminación, sin pseudoazar",
      "Modelo de tres parámetros=Incluye dificultad, discriminación y pseudoazar",
      "Estadístico suficiente=La puntuación total resume toda la información del patrón sobre θ",
      "Objetividad específica=Comparar personas con independencia de los ítems usados",
      "Modelos politómicos=Se aplican a ítems con más de dos categorías de respuesta",
      "Máxima verosimilitud=Busca los valores que hacen más probables las respuestas observadas",
      "EAP y MAP=Métodos que añaden información previa sobre la distribución de θ"
    ],
    g: [
      "Con una constante D de ___, la curva logística casi coincide con la ojiva normal.|1,7|1,0|2,7",
      "El modelo de respuesta graduada se debe a ___ (1969).|Samejima|Masters|Andrich",
      "El modelo nominal de ___ (1972) sirve para categorías sin orden.|Bock|Muraki|Rasch",
      "El modelo de cuatro parámetros añade una asíntota ___ menor que 1.|superior|inferior|central",
      "En el modelo de un parámetro, todos los ítems tienen la misma ___.|pendiente|dificultad|proporción de aciertos"
    ],
    tf: [
      "El parámetro c es la probabilidad de acertar cuando θ vale 0.|F|Es el valor al que tiende la curva cuando θ es muy bajo, no la probabilidad en θ igual a 0.",
      "Si una persona acierta todos los ítems, la máxima verosimilitud no da un valor finito de θ.|V",
      "El parámetro c no tiene por qué coincidir con uno dividido por el número de opciones.|V",
      "Existe un mínimo universal de 300 personas para estimar cualquier modelo de la TRI.|F|No hay un mínimo universal. Esa cifra procede de una simulación con dos modelos politómicos concretos."
    ],
    q: [
      "Un ítem tiene a igual a 1, b igual a 0,8 y c igual a 0,30. ¿Qué probabilidad de acierto tiene una persona con θ igual a 0,8?|0,65|0,50|0,30|Como θ coincide con b, la probabilidad es (1 + 0,30) / 2, es decir, 0,65. Sería 0,50 sin pseudoazar.",
      "En un ítem del modelo de dos parámetros con a igual a 2 y b igual a 1, ¿qué probabilidad de acierto tiene quien está en θ igual a 1?|0,50|0,85|0,60|Sin pseudoazar, b es el nivel en el que la probabilidad vale 0,50, sea cual sea la discriminación.",
      "Un equipo quiere analizar con la TRI una escala Likert de cinco opciones ordenadas. ¿Qué modelo encaja?|El de respuesta graduada|El nominal de categorías|El de tres parámetros|La respuesta graduada es un modelo politómico ordenado. El nominal es para categorías sin orden, y el 3PL, para acierto o error.",
      "¿Por qué el pseudoazar puede quedar por debajo de lo esperable al responder al azar?|Porque hay distractores atractivos|Porque la discriminación es alta|Porque el ítem resulta muy fácil|Quien no sabe no siempre responde al azar: puede caer en una opción incorrecta que le parece correcta."
    ],
    inc: [
      "Sobre el modelo de Rasch|Permite que cada ítem tenga su propia discriminación|Usa la puntuación total como estadístico suficiente|Equivale matemáticamente al de un parámetro|En Rasch todos los ítems tienen la misma pendiente. La discriminación varía desde el modelo de dos parámetros."
    ],
    seq: [
      "Qué incorpora cada modelo, del más simple al más complejo|Solo varía la dificultad>Varía también la discriminación>Se añade el pseudoazar>Se añade una asíntota superior menor que 1"
    ],
    cls: [
      "Tipo de modelo|Dicotómicos: Rasch; dos parámetros; tres parámetros|Politómicos: respuesta graduada; crédito parcial; escala de clasificación; modelo nominal"
    ] },
  { t: "Información y error en cada nivel del rasgo",
    tip: "La función de información indica cuánta precisión aporta un ítem en cada nivel de θ. Con uno y dos parámetros es máxima en θ igual a b. Con tres, algo por encima de b. Crece con el cuadrado de a y disminuye con el pseudoazar. La información del test es la suma de la de sus ítems, y el error típico es 1 dividido por su raíz cuadrada. Por eso un mismo test mide con distinta precisión a cada persona.",
    v: [
      "Función de información=Precisión que aporta un ítem o un test en cada nivel del rasgo",
      "Información del test=Suma de la que aportan sus ítems, gracias a la independencia local",
      "Error típico de θ=Uno dividido por la raíz cuadrada de la información",
      "Máximo sin pseudoazar=Se alcanza en el nivel que coincide con la dificultad",
      "Máximo con pseudoazar=Se alcanza algo por encima de la dificultad del ítem",
      "Test de cribado=Necesita ítems con dificultad próxima al punto de corte",
      "Test para población general=Necesita ítems con dificultades repartidas",
      "Fiabilidad aproximada=Uno menos el inverso de la información, si el rasgo tiene varianza 1"
    ],
    g: [
      "Sin pseudoazar, un ítem informa más cuando la probabilidad de acertarlo es ___.|0,50|1,00|0,85",
      "La información de un ítem crece con el ___ de su discriminación.|cuadrado|logaritmo|doble",
      "Con pseudoazar, la información del ítem ___, porque un acierto puede deberse a la suerte.|disminuye|aumenta|se mantiene",
      "Una información de 10 equivale a una fiabilidad aproximada de ___.|0,90|0,70|0,10",
      "Para seleccionar a estudiantes excelentes convienen preguntas ___.|difíciles|fáciles|intermedias"
    ],
    tf: [
      "Un mismo test puede ser preciso para una persona y poco preciso para otra.|V",
      "La curva de información de un ítem muestra cuántas personas hay en cada nivel del rasgo.|F|Muestra cuánto se aprende de cada persona con esa pregunta. Aunque tenga forma de campana, no es una distribución normal.",
      "En todos los modelos de la TRI, la información de un ítem es máxima cuando θ coincide con b.|F|Solo es exacto con uno y dos parámetros. Con tres, el máximo queda algo por encima de b.",
      "Un ítem que se va a acertar con toda seguridad apenas informa sobre esa persona.|V"
    ],
    q: [
      "La información de un test en θ igual a 2 es 25. ¿Cuál es el error típico de la estimación en ese nivel?|0,20|0,04|5,00|Es 1 dividido por √25, es decir, 0,20. El 0,04 olvida la raíz y el 5,00 olvida el inverso.",
      "Tres ítems aportan en un nivel de θ informaciones de 1,5, 2 y 0,5. ¿Cuál es el error típico del test en ese nivel?|0,50|0,25|2,00|La información del test es la suma, 4, y 1 / √4 da 0,50.",
      "Sin pseudoazar, un ítem tiene una discriminación de 3 y otro, de 1. ¿Cuánta más información da el primero en su máximo?|Nueve veces más|Tres veces más|Seis veces más|La información crece con el cuadrado de la discriminación, y 3² da 9.",
      "Un test de dificultad media se aplica a una persona con un nivel muy bajo. ¿Qué cabe esperar de su estimación?|Un error típico mayor|Un error típico nulo|Un error igual al del resto|Casi todos los ítems le resultan demasiado difíciles e informan poco. Harían falta ítems más fáciles."
    ],
    inc: [
      "Sobre la información en la TRI|Al aumentar la información, aumenta el error típico|La información del test se obtiene sumando la de sus ítems|La información depende del nivel del rasgo|Más información equivale a menos error, porque el error típico es el inverso de su raíz cuadrada."
    ],
    seq: [
      "Cálculo del error típico de θ en una persona|Calcular la probabilidad de acierto en cada ítem>Obtener la información de cada ítem>Sumar las informaciones>Hallar la raíz cuadrada de la suma>Dividir 1 entre esa raíz"
    ],
    cls: [] }
] },
{ n: 16, t: "Test a medida, uso responsable y futuro", cap: 6, pir: "baja", mods: [
  { t: "Cómo funciona un test adaptativo",
    tip: "Un test adaptativo informatizado elige cada ítem según las respuestas anteriores. Necesita un banco calibrado, una regla de inicio, un método para estimar θ, una regla de selección (normalmente, la máxima información) y una regla de parada. Logra una precisión similar con menos ítems y mide mejor en los extremos si el banco lo permite. A cambio, exige un banco amplio y controlar la exposición de los ítems.",
    v: [
      "Test adaptativo informatizado=Elige cada ítem según las respuestas anteriores de la persona",
      "Banco de ítems=Conjunto amplio de preguntas calibradas en una misma escala",
      "Máxima información=Regla que elige el ítem que más informa en el nivel estimado",
      "Criterio de parada=Regla que termina el test por error típico, número de ítems o tiempo",
      "Control de la exposición=Límite a la frecuencia con que aparece un ítem, para proteger el banco",
      "Test multietapa=Adapta la dificultad por bloques y no ítem a ítem",
      "eCAT=Prueba adaptativa de inglés desarrollada en España por Olea, Abad, Ponsoda y colaboradores",
      "CAT-DI=Prueba adaptativa de síntomas depresivos de Gibbons et al. (2012)"
    ],
    g: [
      "La regla de inicio de un test adaptativo suele ser un ítem de dificultad ___.|media|alta|baja",
      "El sustento teórico de los test adaptativos es la teoría ___.|de respuesta al ítem|clásica de los test|de la generalizabilidad",
      "Sympson y ___ (1985) propusieron un método de control de la exposición.|Hetter|Gibbons|Ponsoda",
      "El CAT-DI aplicó una media de ___ ítems de un banco de 389.|12|20|40",
      "El eCAT usa el modelo de ___ y la regla de máxima información.|tres parámetros|un parámetro|respuesta graduada"
    ],
    tf: [
      "Dos personas que han respondido a ítems distintos de un test adaptativo no son comparables.|F|Sí lo son: los ítems están calibrados en la misma escala que el rasgo.",
      "Un test adaptativo termina siempre tras el mismo número de ítems.|F|La parada también puede depender de alcanzar un error típico fijado o un tiempo máximo.",
      "En algunos test adaptativos no se pueden revisar las respuestas ya dadas.|V",
      "Un test adaptativo solo mide bien en los extremos si su banco tiene ítems muy fáciles y muy difíciles.|V"
    ],
    q: [
      "Una academia pasa su examen al ordenador: todos reciben las mismas 40 preguntas en el mismo orden. ¿Qué tipo de test es?|Informatizado fijo|Adaptativo|Multietapa|Solo es adaptativo si los ítems se eligen según las respuestas. Aplicarlo por ordenador no basta.",
      "En un test adaptativo por máxima información y sin pseudoazar, el nivel estimado es 1,2. Con igual discriminación, ¿qué ítem se elige?|El de dificultad 1,1|El de dificultad 0,2|El de dificultad 2,4|Con igual discriminación y sin pseudoazar, informa más el ítem cuya dificultad está más cerca del nivel estimado.",
      "¿Qué ocurriría si un test adaptativo eligiera siempre el ítem más informativo, sin ninguna otra restricción?|Unos pocos ítems se usarían en exceso|El error típico aumentaría sin parar|Las personas dejarían de ser comparables|Esos ítems acabarían circulando. Por eso se aplican métodos de control de la exposición.",
      "El CAT-DI alcanzó una sensibilidad de 0,92 y una especificidad de 0,88 para la depresión mayor. ¿Por qué conviene la cautela?|Se comparó con controles sanos|Se aplicó sin un banco calibrado|Se midió con demasiados ítems|La comparación con personas sanas suele dar resultados optimistas."
    ],
    inc: [
      "Sobre los test adaptativos|Suelen necesitar más ítems para igual precisión|Requieren un banco de ítems calibrado|Pueden detenerse al alcanzar un error típico fijado|Su principal ventaja es lograr una precisión similar con menos ítems que un test fijo."
    ],
    seq: [
      "Ciclo de un test adaptativo|Estimar el nivel>Elegir el ítem más informativo>Responder al ítem>Actualizar la estimación>Comprobar el criterio de parada"
    ],
    cls: [] },
  { t: "Derechos, competencias y errores de uso",
    tip: "El buen uso de los test se apoya en un instrumento de calidad, un profesional competente y un contexto adecuado. La persona evaluada tiene derecho al consentimiento informado, la confidencialidad, una devolución comprensible y pruebas adecuadas y accesibles. Moreland et al. (1995) agruparon en siete factores las competencias de quien usa test. Una decisión importante no debe basarse en una sola puntuación.",
    v: [
      "Consentimiento informado=Aceptación libre de la evaluación tras conocer su fin y su destino",
      "Categoría especial=Datos con protección reforzada en el artículo 9 del reglamento europeo, como los de salud",
      "Devolución=Explicación de los resultados sin jerga y con sus límites",
      "Moreland et al. (1995)=Identificaron las competencias mínimas de los usuarios de test",
      "Integridad=Competencia de no entrenar a la persona con los ítems del test",
      "Exactitud=Competencia de revisar la corrección y el registro de las respuestas",
      "Uso de normas=Competencia de elegir el baremo adecuado a la persona",
      "ITC=Organismo que publica directrices internacionales sobre el uso de los test"
    ],
    g: [
      "Explicar los resultados de forma que se entiendan corresponde al factor de ___.|retroalimentación|integridad|exactitud",
      "Las competencias de Moreland et al. se agrupan en ___ factores.|siete|cinco|nueve",
      "Integrar el test con la entrevista y la historia de la persona es la competencia de evaluación ___.|global|inicial|normativa",
      "La segunda edición de las directrices de la ITC sobre adaptación de test es de ___.|2017|2001|2012",
      "Tener en cuenta el error típico de medida corresponde al factor de conocimiento ___.|psicométrico|normativo|clínico"
    ],
    tf: [
      "Fotocopiar un test solo plantea un problema de derechos de autor.|F|Además, difundir los ítems los inutiliza para futuras evaluaciones.",
      "Con un test excelente, un uso inadecuado puede hacer tanto daño como un test malo.|V",
      "Si el cuestionario clínico tiene evidencias de validez, puede usarse también para seleccionar personal.|F|Las evidencias apoyan usos concretos. Ese fin necesitaría las suyas propias.",
      "La falta de formación está detrás de muchos de los demás errores en el uso de los test.|V"
    ],
    q: [
      "Una empresa pide aplicar un test de personalidad para decidir a quién despedir. El instrumento es correcto. ¿Qué es lo más profesional?|Negarse a ese uso y proponer otra vía|Aplicarlo si la plantilla firma antes|Aplicarlo y avisar del error típico|Falla el contexto: no hay evidencia para ese uso, el consentimiento difícilmente será libre y se decide con una sola medida.",
      "¿Qué redacción evita el error de etiquetar a la persona evaluada?|«Puntúa alto en síntomas depresivos»|«Es una persona claramente depresiva»|«Es un depresivo según el cuestionario»|Se describe el resultado obtenido, no a la persona. Las otras dos convierten una puntuación en una etiqueta.",
      "Un informe recoge «CI de 112» sin ningún otro dato sobre la precisión. ¿Qué falta?|El intervalo de confianza|El percentil de aciertos|El consentimiento de la familia|Informar de una puntuación sin su intervalo de confianza es uno de los errores de uso más habituales.",
      "Un orientador ensaya con una alumna las preguntas del test que le aplicará después. ¿Qué competencia vulnera?|Integridad|Exactitud|Uso de normas|La integridad incluye no entrenar a la persona con los ítems del test."
    ],
    inc: [
      "Sobre los derechos de la persona evaluada|Una sola puntuación basta para una decisión importante|La devolución debe ser comprensible y señalar los límites|Las pruebas deben ser apropiadas para su lengua y cultura|Uno de los principios es precisamente no depender de un único número para decidir."
    ],
    seq: [
      "Directrices de la ITC por orden de publicación|Uso de los test>Test por ordenador e internet>Control de calidad en la puntuación>Adaptación de test, 2.ª edición>Poblaciones diversas"
    ],
    cls: [
      "Pilares del buen uso|Instrumento de calidad: puntuaciones fiables; materiales bien elaborados|Profesional competente: formación en psicometría; integridad con los ítems|Contexto adecuado: consentimiento libre; finalidad legítima"
    ] },
  { t: "La calidad de los test en España",
    tip: "El modelo español de revisión independiente parte de Prieto y Muñiz (2000) y hoy aplica el CET-R, que puntúa cada aspecto de 1 a 5, con un 0 si falta información. En la decimotercera evaluación destacaron los materiales y quedó en último lugar la estructura interna, aunque solo se revisaron seis test. Comparando test anteriores y posteriores al sistema, hoy se informa de más aspectos, pero la calidad media no ha mejorado de forma significativa.",
    v: [
      "CET-R=Cuestionario español para revisar la calidad de los test, con puntuaciones de 1 a 5",
      "Prieto y Muñiz (2000)=Propuesta de la que parte el modelo español de revisión",
      "Puntuación 0=Se asigna a un aspecto cuando el test no aporta información",
      "EFPA=Organismo europeo cuyo modelo de revisión tiene una versión 5 de 2025",
      "Prácticas cuestionables de medida=Las que ocultan decisiones sobre cómo se midió",
      "Flake y Fried (2020)=Piden definir el constructo, justificar la medida y describirla por completo",
      "Guillera y Barrios (2025)=Compararon test anteriores y posteriores al sistema de revisión",
      "Revisión independiente=Valoración de un test hecha por alguien distinto de quien lo vende"
    ],
    g: [
      "En la decimotercera evaluación de test en España, la media más alta fue la de ___.|los materiales|el análisis del DIF|la estructura interna",
      "En una encuesta a 1.248 psicólogos colegiados, solo el ___ conocía las revisiones de test.|22,5 %|64,0 %|38,5 %",
      "Entre los test anteriores al sistema y los posteriores, la proporción que informa sobre el DIF pasó del 10,3 % al ___.|30,0 %|64,0 %|90,0 %",
      "En una revisión de 433 escalas, el ___ no citaba ninguna fuente.|40 %|19 %|5 %",
      "La propuesta inicial del modelo español fue impulsada por el ___.|Colegio Oficial de Psicólogos|Ministerio de Universidades|Educational Testing Service"
    ],
    tf: [
      "Desde que hay revisiones, la calidad media de los test españoles ha mejorado de forma significativa.|F|Se informa más sobre DIF y estabilidad, pero no se observó una mejora significativa de la calidad media.",
      "En la decimotercera evaluación de test en España, la baja media de la estructura interna se debe en parte a test sin información, que recibieron un 0.|V",
      "Los resultados de la decimotercera evaluación describen el conjunto del mercado español de test.|F|Se revisaron solo seis test: el resultado describe esa edición, no todo el mercado.",
      "Las preguntas para elegir un test sirven también para elegir una medida en investigación.|V"
    ],
    q: [
      "Un test recibe un 4,5 en materiales y un 2 en estabilidad. ¿Para qué uso es menos adecuado?|Para valorar cambios a los seis meses|Para describir el momento actual|Para comparar a alguien con un baremo|Sin puntuaciones estables, no se distingue un cambio real de la variación de la medida.",
      "Al revisar un manual con el CET-R no se encuentra ningún dato sobre el DIF. ¿Qué puntuación recibe ese aspecto?|0|1|3|El 0 se reserva para cuando no se aporta información. El 1 significa que lo aportado es inadecuado.",
      "¿Qué aspecto obtuvo la media más baja en la decimotercera evaluación de test en España?|La estructura interna|La consistencia interna|La estabilidad temporal|Obtuvo un 1,8, frente al 3,9 de la consistencia interna y al 3,6 de la estabilidad.",
      "¿Por qué no basta con leer el manual para juzgar la calidad de un test?|Porque lo escribe quien lo vende|Porque suele carecer de baremos|Porque solo describe los materiales|El manual ayuda, pero la parte interesada es su autora. De ahí el valor de una revisión independiente."
    ],
    inc: [
      "Sobre cómo elegir un test|Una puntuación media alta en la revisión es suficiente|Hay que preguntarse para qué decisión se usará|El baremo debe ser representativo, reciente y apropiado|Una media alta no basta: puede ocultar un punto débil decisivo para el uso previsto."
    ],
    seq: [],
    cls: [
      "Resultado en la decimotercera evaluación de test en España|Media cercana a 4: materiales; fundamentación; baremos; consistencia interna|Media inferior a 3: validez de contenido; análisis del DIF; estructura interna"
    ] },
  { t: "Tecnología e inteligencia artificial",
    tip: "Pasar un test a formato digital no garantiza que equivalga al original, y un test informatizado no es por ello adaptativo. La generación automática de ítems, la corrección de textos, los datos de proceso y la medida pasiva abren posibilidades, pero deben cumplir las exigencias de siempre: validez, precisión, equidad y privacidad, además de transparencia. Los ítems generados por inteligencia artificial necesitan revisión experta y calibración empírica.",
    v: [
      "Test informatizado=Se aplica o corrige por ordenador, aunque los ítems sean iguales para todos",
      "Generación automática de ítems=Producción de muchos borradores de preguntas mediante programas",
      "Corrección automática de textos=Puntuación de redacciones a gran escala mediante programas",
      "Datos de proceso=Tiempo de respuesta, cambios de opción o recorrido por la pantalla",
      "Medida pasiva=Registro de conductas con el móvil sin preguntar nada a la persona",
      "Transparencia=Poder explicar por qué un sistema asigna una puntuación",
      "ITC y ATP (2022)=Directrices sobre evaluación basada en tecnología, actualizadas en 2025",
      "Calibración empírica=Comprobación de los ítems con datos de personas reales"
    ],
    g: [
      "Al corregir redacciones, un programa puede premiar rasgos superficiales como la ___.|longitud|coherencia|originalidad",
      "La medida pasiva con el móvil plantea dudas serias sobre la ___.|privacidad|rapidez|motivación",
      "Un algoritmo entrenado con datos ___ puede reproducir sus desigualdades.|desequilibrados|anónimos|recientes",
      "En un test multietapa, la dificultad cambia ___ según el rendimiento previo.|por bloques|uno a uno|al azar",
      "Que la versión digital de un test equivalga a la de papel es algo que hay que ___.|comprobar|suponer|evitar"
    ],
    tf: [
      "Un test aplicado por internet es más válido que su versión en papel porque evita errores de transcripción.|F|Lo digital no es más válido por serlo: necesita sus propias evidencias de validez.",
      "El tamaño de la pantalla o la conexión pueden introducir diferencias ajenas al constructo.|V",
      "Un tiempo de respuesta largo indica que el ítem resultó difícil a la persona.|F|La interpretación no es evidente: puede deberse a dificultad, cuidado o una interrupción.",
      "Un ítem generado por un programa puede estar bien redactado y tener dos respuestas correctas.|V"
    ],
    q: [
      "Una aplicación promete detectar la depresión por la voz con un 90 % de acierto. Además de la muestra y del criterio, ¿qué conviene conocer?|El valor predictivo con la prevalencia real|El número de descargas de la aplicación|El alfa de Cronbach de las grabaciones|Con una prevalencia baja, muchos positivos pueden ser falsos aunque el porcentaje global de acierto sea alto.",
      "Un modelo de lenguaje obtiene una puntuación alta en un cuestionario de extraversión para adultos. ¿Qué puede concluirse?|No hay garantía de medir lo mismo|El modelo posee un rasgo extravertido|El cuestionario carece de fiabilidad|Las evidencias apoyan una interpretación en una población. Un programa no pertenece a ella.",
      "Un programa genera 200 ítems de vocabulario bien redactados. ¿Qué falta antes de usarlos?|Revisión experta y calibración|Corrección ortográfica y maquetación|Traducción y control de la exposición|La buena redacción no garantiza que un ítem mida lo previsto ni permite saber su dificultad.",
      "Un sistema puntúa a los candidatos, pero nadie puede explicar cómo llega al resultado. ¿Qué exigencia incumple de forma directa?|Transparencia|Privacidad|Accesibilidad|Sin explicación, es difícil defender la decisión o que la persona pueda discutirla."
    ],
    inc: [
      "Sobre las novedades tecnológicas en evaluación|Las exigencias de validez se relajan con la inteligencia artificial|Los datos de proceso pueden ayudar a entender cómo se responde|La medida pasiva reduce el esfuerzo de responder|Las herramientas nuevas deben cumplir las mismas exigencias de validez, precisión, equidad y privacidad."
    ],
    seq: [],
    cls: [
      "Tipo de test|Informatizado fijo: mismas preguntas para todos; aplicación en pantalla sin cambios|Multietapa: asigna bloques según el rendimiento|Adaptativo: elige ítem a ítem; selección por máxima información"
    ] }
] }
);

SP.register(window.COURSE);
})({});
